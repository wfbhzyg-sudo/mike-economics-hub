// VRAM-Resident Dual-Model Blind Verifier (qwen3-vl:4b-instruct + qwen3-vl:8b-instruct via local Ollama).
// Runs all 4B calls contiguously first, then all 8B calls contiguously, eliminating GPU model-swap thrashing.
import fs from 'node:fs/promises';

const OLLAMA_URL = process.env.OLLAMA_CHAT_URL || 'http://127.0.0.1:11434/api/chat';
const MODEL_FAST = process.env.AP_BANK_VLM_FAST || 'qwen3-vl:4b-instruct';
const MODEL_STRONG = process.env.AP_BANK_VLM_STRONG || 'qwen3-vl:8b-instruct';

export async function callOllamaVision({ model, prompt, imageBuffers = [], schema, maxTokens = 280, timeoutMs = 90000 }) {
  const images = imageBuffers.map(b => b.toString('base64'));
  const res = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(timeoutMs),
    body: JSON.stringify({
      model,
      stream: false,
      think: false,
      ...(schema ? { format: schema } : {}),
      options: { temperature: 0, num_predict: maxTokens },
      messages: [{ role: 'user', content: prompt, images }],
    }),
  });
  if (!res.ok) throw new Error(`Ollama ${model} HTTP ${res.status}`);
  const data = await res.json();
  const content = (data?.message?.content || '').trim();
  if (!schema) return content;
  const fenced = content.match(/^```(?:json)?\s*\n([\s\S]*?)\n```$/i);
  return JSON.parse(fenced ? fenced[1] : content);
}

export async function readAnswerKeyPageWithModel(model, pageBuffer, maxQuestion = 60) {
  const schema = {
    type: 'object',
    properties: {
      isAnswerKeyPage: { type: 'boolean' },
      items: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            number: { type: 'integer' },
            answer: { type: 'string' },
          },
          required: ['number', 'answer'],
        },
      },
    },
    required: ['isAnswerKeyPage', 'items'],
  };
  try {
    const out = await callOllamaVision({
      model,
      imageBuffers: [pageBuffer],
      schema,
      maxTokens: 1100,
      timeoutMs: 120000,
      prompt: `Read ONLY explicitly printed Multiple-Choice Answer Key or Question Descriptors (Question -> Key letter A-E or *) from this AP exam page. Ignore prose explanations or FRQ rubrics. Valid question numbers are 1..${maxQuestion} (or 76..92 for Calculus Part B). If this page has no MCQ answer key letters, return isAnswerKeyPage:false and items:[].`,
    });
    if (!out?.isAnswerKeyPage || !Array.isArray(out.items)) return new Map();
    const map = new Map();
    for (const row of out.items) {
      const n = Number(row?.number);
      const a = String(row?.answer || '').trim().toUpperCase();
      if (Number.isInteger(n) && n >= 1 && n <= 120 && /^[A-E*]$/.test(a)) {
        map.set(n, a);
      }
    }
    return map;
  } catch {
    return new Map();
  }
}

export async function blindSolveQuestionWithModel(model, slicePaths, optionLabels = ['A', 'B', 'C', 'D'], courseLabel = 'AP Mathematics') {
  // Put "derivation" FIRST in property order so autoregressive decoding computes the math BEFORE choosing the option letter!
  const schema = {
    type: 'object',
    properties: {
      derivation: { type: 'string' },
      answer: { type: 'string', enum: optionLabels },
    },
    required: ['derivation', 'answer'],
  };
  const buffers = [];
  const chosenSlices = slicePaths.length <= 3 ? slicePaths : [slicePaths[0], slicePaths[1], slicePaths.at(-1)];
  for (const p of chosenSlices) {
    buffers.push(await fs.readFile(p));
  }
  try {
    const out = await callOllamaVision({
      model,
      imageBuffers: buffers,
      schema,
      maxTokens: 260,
      timeoutMs: 90000,
      prompt: `You are an expert ${courseLabel} exam solver. Look carefully at the question image(s) (any earlier image(s) are the shared passage/map/table/stimulus, and the last image is the question with options). First write a concise evidence-based reasoning step (under 40 words) in "derivation", verifying every historical/geographic/rhetorical detail carefully, then select the single best option from [${optionLabels.join(', ')}] in "answer".`,
    });
    const ans = String(out?.answer || '').trim().toUpperCase();
    if (optionLabels.includes(ans)) {
      return { answer: ans, derivation: String(out?.derivation || '').trim().slice(0, 220) };
    }
  } catch {}
  return { answer: '', derivation: '' };
}

// Execute VRAM-grouped Dual-Model Blind Verification across a list of question items:
// Each task: { questionRecord, sliceFilePaths, optionLabels, courseLabel, printedKey }
export async function runDualModelBlindVerificationBatch(tasks, { concurrency = 2, onProgress } = {}) {
  if (!tasks.length) return;

  const res4b = new Array(tasks.length);
  const res8b = new Array(tasks.length);

  // Pass 1: Keep MODEL_FAST (qwen3-vl:4b-instruct) resident in VRAM for all tasks!
  let idx1 = 0;
  async function workerFast() {
    while (idx1 < tasks.length) {
      const i = idx1++;
      const t = tasks[i];
      res4b[i] = await blindSolveQuestionWithModel(MODEL_FAST, t.sliceFilePaths, t.optionLabels, t.courseLabel);
      if (onProgress && (i + 1) % 10 === 0) onProgress('pass1_4b', i + 1, tasks.length);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => workerFast()));

  // Pass 2: Load MODEL_STRONG (qwen3-vl:8b-instruct) ONCE into VRAM for all tasks!
  let idx2 = 0;
  async function workerStrong() {
    while (idx2 < tasks.length) {
      const i = idx2++;
      const t = tasks[i];
      res8b[i] = await blindSolveQuestionWithModel(MODEL_STRONG, t.sliceFilePaths, t.optionLabels, t.courseLabel);
      if (onProgress && (i + 1) % 10 === 0) onProgress('pass2_8b', i + 1, tasks.length);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => workerStrong()));

  // Reconcile printedKey vs 4B vs 8B & populate answerSuggestion + reviewFlags -> status: 'needs_review'
  const nowIso = new Date().toISOString();
  let consensus3Way = 0;
  let consensus2WayBlind = 0;
  let conflicts = 0;

  for (let i = 0; i < tasks.length; i++) {
    const q = tasks[i].questionRecord;
    const printed = tasks[i].printedKey || q.answer || '';
    const a4 = res4b[i]?.answer || '';
    const a8 = res8b[i]?.answer || '';
    const reason8 = res8b[i]?.derivation || res4b[i]?.derivation || '';

    const flags = new Set(q.reviewFlags || []);
    if (printed && a4 === printed && a8 === printed) {
      consensus3Way++;
      q.answer = printed;
      q.answerProvenance = 'dual_blind_3way_consensus';
      flags.add(`dual_blind_3way_verified:${printed}`);
    } else if (!printed && a4 && a4 === a8) {
      consensus2WayBlind++;
      // Section 四.2: Keep model prediction strictly in answerSuggestion when source has no key!
      q.answer = '';
      q.answerProvenance = 'dual_blind_2way_no_key';
      flags.add('no_reliable_key');
      flags.add(`dual_blind_inferred_no_source_key:${a8}`);
    } else {
      conflicts++;
      // Section 四.2 & 四.4: Preserve source key (if valid option) without overwriting by model majority vote; leave '' if no source key!
      if (printed && tasks[i].optionLabels.includes(printed)) {
        q.answer = printed;
      } else {
        q.answer = '';
        flags.add('no_reliable_key');
      }
      q.answerProvenance = 'dual_blind_disagreement_needs_teacher';
      flags.add(`dual_blind_disagreement:key=${printed || 'NONE'},8b=${a8 || '?'},4b=${a4 || '?'}`);
    }

    if (a8 || a4) {
      q.answerSuggestion = {
        answer: a8 || a4,
        reason: `[双盲核验 8B=${a8 || '?'} | 4B=${a4 || '?'}${printed ? ' | 原卷答案=' + printed : ''}] ${reason8}`.slice(0, 200),
        model: `${MODEL_STRONG}+${MODEL_FAST}`,
        at: nowIso,
      };
    }

    // User mandate: ALL third-party / scanned / unverified-key items go to teacher #bank/crop review queue!
    q.status = 'needs_review';
    q.reviewFlags = [...flags];
  }

  return { total: tasks.length, consensus3Way, consensus2WayBlind, conflicts };
}
