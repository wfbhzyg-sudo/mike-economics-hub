// Precision SVG psychology diagrams aligned with the 2024–2025+ Redesigned AP Psychology CED (5 Units + Unit 0).
// Engineered for exact geometry and zero box/viewBox text overflow across Chromium and WebKit.

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function fmtSvg(raw) {
  const str = String(raw ?? '');
  if (!/[_^]/.test(str)) return esc(str);
  const re = /_([A-Za-z0-9+-]+)|\^\(([^)]+)\)|\^([A-Za-z0-9+-]+)/g;
  let out = '', last = 0, shift = 0;
  for (const m of str.matchAll(re)) {
    const pre = str.slice(last, m.index);
    if (pre) {
      out += shift ? `<tspan dy="${-shift}">${esc(pre)}</tspan>` : esc(pre);
      shift = 0;
    }
    const isSub = m[1] !== undefined;
    const val = m[1] ?? m[2] ?? m[3];
    const target = isSub ? 2.2 : -3.2;
    const dy = +(target - shift).toFixed(1);
    out += `<tspan dy="${dy}" font-size="76%">${esc(val)}</tspan>`;
    shift = target;
    last = m.index + m[0].length;
  }
  const tail = str.slice(last);
  if (tail) out += shift ? `<tspan dy="${-shift}">${esc(tail)}</tspan>` : esc(tail);
  return out;
}

const C = {
  ink: '#17324a',
  muted: '#526677',
  grid: '#e6edf2',
  blue: '#1e5788',
  teal: '#1c6b5e',
  rust: '#a64834',
  amber: '#94621b',
  purple: '#5d3e8a',
  slate: '#5c6c7a',
  blueFill: 'rgba(30,87,136,0.14)',
  tealFill: 'rgba(28,107,94,0.15)',
  rustFill: 'rgba(166,72,52,0.15)',
  amberFill: 'rgba(196,142,46,0.18)',
  purpleFill: 'rgba(93,62,138,0.13)',
  paper: '#fcfcfa',
};

function svgWrap(w, h, alt, inner, cls = 'lf-diagram-svg') {
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}">` +
    `<rect width="${w}" height="${h}" rx="8" fill="${C.paper}"/>` +
    inner + `</svg>`;
}

function axes(x0, y0, x1, y1, yLabel, xLabel) {
  return `<g stroke="${C.grid}" stroke-width="1">` +
    [0.25, 0.5, 0.75].map(t => `<line x1="${x0}" y1="${Math.round(y0 + (y1 - y0) * t)}" x2="${x1}" y2="${Math.round(y0 + (y1 - y0) * t)}"/>`).join('') +
    [0.25, 0.5, 0.75].map(t => `<line x1="${Math.round(x0 + (x1 - x0) * t)}" y1="${y0}" x2="${Math.round(x0 + (x1 - x0) * t)}" y2="${y1}"/>`).join('') +
    `</g><path d="M${x0} ${y0 - 4}V${y1}H${x1 + 6}" fill="none" stroke="${C.ink}" stroke-width="1.8"/>` +
    `<path d="M${x0 - 3.5} ${y0 + 2}L${x0} ${y0 - 5}L${x0 + 3.5} ${y0 + 2} M${x1} ${y1 - 3.5}L${x1 + 7} ${y1}L${x1} ${y1 + 3.5}" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<text x="${Math.max(10, x0 - 10)}" y="${y0 - 12}" font-size="11" font-weight="650" fill="${C.ink}">${esc(yLabel)}</text>` +
    `<text x="${x1}" y="${y1 + 30}" text-anchor="end" font-size="11" font-weight="650" fill="${C.ink}">${esc(xLabel)}</text>`;
}

function guide(x0, y1, px, py, pText = '', qText = '', color = C.muted) {
  return `<path d="M${x0} ${py}H${px}V${y1}" fill="none" stroke="${color}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    (pText ? `<text x="${x0 - 6}" y="${py + 4}" text-anchor="end" font-size="10.2" font-weight="600" fill="${C.ink}">${esc(pText)}</text>` : '') +
    (qText ? `<text x="${px}" y="${y1 + 15}" text-anchor="middle" font-size="10.2" font-weight="600" fill="${C.ink}">${esc(qText)}</text>` : '');
}

function pt(x, y, label = '', dx = 7, dy = -7, color = C.ink, anchor = 'start') {
  return `<circle cx="${x}" cy="${y}" r="3.5" fill="${color}" stroke="#fff" stroke-width="1.2"/>` +
    (label ? `<text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-size="10.4" font-weight="700" fill="${color}" stroke="${C.paper}" stroke-width="3" paint-order="stroke">${fmtSvg(label)}</text>` : '');
}

function txt(x, y, s, color = C.ink, size = 10.6, anchor = 'start', weight = 650) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" stroke="${C.paper}" stroke-width="2.6" paint-order="stroke">${fmtSvg(s)}</text>`;
}

function arrow(x1, y1, x2, y2, color = C.amber) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const a1 = ang + Math.PI * 0.82, a2 = ang - Math.PI * 0.82, L = 6.2;
  return `<g stroke="${color}" stroke-width="1.7" fill="none">` +
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` +
    `<path d="M${(x2 + L * Math.cos(a1)).toFixed(1)} ${(y2 + L * Math.sin(a1)).toFixed(1)}L${x2} ${y2}L${(x2 + L * Math.cos(a2)).toFixed(1)} ${(y2 + L * Math.sin(a2)).toFixed(1)}"/>` +
    `</g>`;
}

function mbox(x, y, w, h, lines, fill, stroke) {
  const items = lines.filter(Boolean).map((item, idx) =>
    typeof item === 'string'
      ? { t: item, size: idx === 0 ? 10.4 : 9.3, weight: idx === 0 ? 700 : 500, color: idx === 0 ? C.ink : C.muted }
      : { size: 9.8, weight: 600, color: C.ink, ...item }
  );
  const gap = 14;
  const totalSpan = (items.length - 1) * gap;
  const startY = y + h / 2 - totalSpan / 2 + 3.6;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` +
    items.map((it, idx) =>
      `<text x="${x + w / 2}" y="${(startY + idx * gap).toFixed(1)}" text-anchor="middle" font-size="${it.size}" font-weight="${it.weight}" fill="${it.color}">${fmtSvg(it.t)}</text>`
    ).join('');
}

// Helper for Gaussian normal curve path
function normalPath(x0, x1, yBase, height, mu, sigma) {
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const x = x0 + (x1 - x0) * (i / 60);
    const z = (x - mu) / sigma;
    const y = yBase - height * Math.exp(-0.5 * z * z);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export const PSYCH_TOPIC_MODELS = {
  // === UNIT 0 & UNIT 1: BIOLOGICAL BASES OF BEHAVIOR ===
  'psych-research-methods': () => svgWrap(560, 256, 'Psychological research methods comparison: Experimental, Correlational, Descriptive, and APA Ethics',
    txt(280, 20, 'AP Psychology Research Methods & Statistical Logic · 研究方法对比', C.ink, 11.4, 'middle', 700) +
    mbox(14, 30, 170, 128, [
      { t: 'Experimental 实验法', size: 10.5, weight: 700, color: C.teal },
      'Manipulate IV → Measure DV',
      'Random Assignment 随机分组',
      'Controls Confoundings',
      'Double-Blind 减少偏差',
      { t: '✓ ONLY establishes causation', size: 9.3, weight: 700, color: C.teal }
    ], '#e8f4ef', C.teal) +
    mbox(195, 30, 170, 128, [
      { t: 'Correlational 相关法', size: 10.5, weight: 700, color: C.blue },
      'Coefficient r ∈ [-1.0, +1.0]',
      '|r| = Strength 强度',
      'Sign (+/-) = Direction 方向',
      'Third-Variable 第三变量',
      { t: '✕ Predicts; NO causation', size: 9.3, weight: 700, color: C.rust }
    ], '#eef4fa', C.blue) +
    mbox(376, 30, 170, 128, [
      { t: 'Descriptive 描述法', size: 10.5, weight: 700, color: C.purple },
      'Case Study / Observation',
      'Survey (Random Sample)',
      'Watch Social Desirability',
      'Meta-Analysis 元分析整合',
      { t: 'Generalizes via sample', size: 9.3, weight: 700, color: C.purple }
    ], '#f4effa', C.purple) +
    mbox(14, 170, 258, 76, [
      { t: 'Statistical Inference · 统计推断', size: 10.1, weight: 700, color: C.amber },
      'p < 0.05 → Significant · Skew → Median',
      'Effect Size: ≤0.2 S · 0.3–0.7 M · ≥0.8 L'
    ], '#fdf4e3', C.amber) +
    mbox(284, 170, 262, 76, [
      { t: 'APA Ethics · 伦理准则', size: 10.2, weight: 700, color: C.rust },
      'IRB Review · Informed Consent / Assent',
      'Protect from Harm · Confidentiality · Debriefing'
    ], '#fbeee9', C.rust)
  ),

  'psych-heredity-environment': () => svgWrap(560, 244, 'Interaction of heredity, environment, behavioral genetics, and family/twin/adoption studies',
    txt(280, 20, 'Nature × Nurture Interaction & Behavioral Genetics · 遗传与环境交互', C.ink, 11.4, 'middle', 700) +
    mbox(16, 34, 162, 72, [
      { t: 'Heredity · 先天遗传', size: 10.4, weight: 700, color: C.blue },
      'Evolutionary Selection',
      'Genetic Predispositions'
    ], '#eef4fa', C.blue) +
    mbox(382, 34, 162, 72, [
      { t: 'Environment · 环境经验', size: 10.4, weight: 700, color: C.teal },
      'Prenatal, Stress, Culture',
      'Shared vs Non-Shared'
    ], '#e8f4ef', C.teal) +
    arrow(182, 70, 210, 70, C.blue) + arrow(378, 70, 350, 70, C.teal) +
    mbox(214, 34, 132, 72, [
      { t: 'Nature × Nurture', size: 10.1, weight: 700, color: C.purple },
      'Reciprocal Interaction',
      'Reject Eugenics 警惕优生'
    ], '#f4effa', C.purple) +
    arrow(280, 110, 280, 130, C.amber) +
    mbox(16, 134, 256, 94, [
      { t: 'Twin & Family Studies · 双生子与家系', size: 10.2, weight: 700, color: C.amber },
      'Identical (MZ) vs Fraternal (DZ) Twins',
      'Family Studies track trait aggregation',
      'MZ similarity > DZ ⇒ Genetic influence'
    ], '#fdf4e3', C.amber) +
    mbox(288, 134, 256, 94, [
      { t: 'Adoption Studies · 收养研究', size: 10.4, weight: 700, color: C.rust },
      'Resembles Biological Parents ⇒ Nature 遗传',
      'Resembles Adoptive Parents ⇒ Nurture 环境',
      'Heritability = Group variation (NOT individual %)'
    ], '#fbeee9', C.rust)
  ),

  'psych-nervous-system': () => svgWrap(560, 256, 'Human nervous system hierarchy showing CNS, PNS, somatic, autonomic, sympathetic and parasympathetic divisions',
    mbox(184, 12, 192, 34, [{ t: 'Human Nervous System · 神经系统', size: 10.6, weight: 700, color: C.ink }], '#f4f6f8', C.ink) +
    arrow(235, 46, 130, 70, C.blue) + arrow(325, 46, 400, 70, C.teal) +
    mbox(20, 74, 212, 62, [
      { t: 'CNS · 中枢神经系统', size: 10.5, weight: 700, color: C.blue },
      'Brain + Spinal Cord 脑与脊髓',
      'Interneurons & Reflex Arc 反射弧'
    ], '#eef4fa', C.blue) +
    mbox(296, 74, 244, 48, [
      { t: 'PNS · 周围神经系统', size: 10.5, weight: 700, color: C.teal },
      'Sensory (Afferent) + Motor (Efferent)'
    ], '#e8f4ef', C.teal) +
    arrow(360, 122, 310, 144, C.teal) + arrow(455, 122, 468, 144, C.amber) +
    mbox(210, 148, 160, 46, [
      { t: 'Somatic · 躯体神经', size: 10.2, weight: 700, color: C.teal },
      'Voluntary skeletal muscles'
    ], '#e8f4ef', C.teal) +
    mbox(384, 148, 160, 46, [
      { t: 'Autonomic · 自主神经', size: 10.2, weight: 700, color: C.amber },
      'Involuntary glands & organs'
    ], '#fdf4e3', C.amber) +
    arrow(425, 194, 342, 206, C.rust) + arrow(495, 194, 495, 206, C.purple) +
    mbox(20, 152, 174, 88, [
      { t: 'Spinal Reflex Arc 脊髓反射', size: 10, weight: 700, color: C.blue },
      '1. Sensory (Afferent) 传入',
      '2. Spinal Interneuron 中间',
      '3. Motor (Efferent) 传出'
    ], '#eef4fa', C.blue) +
    mbox(210, 208, 166, 38, [
      { t: 'Sympathetic 交感', size: 9.8, weight: 700, color: C.rust },
      'Arouses (Fight-or-Flight)'
    ], '#fbeee9', C.rust) +
    mbox(384, 208, 160, 38, [
      { t: 'Parasympathetic 副交感', size: 9.8, weight: 700, color: C.purple },
      'Calms (Rest-and-Digest)'
    ], '#f4effa', C.purple)
  ),

  'psych-action-potential': () => svgWrap(560, 260, 'Action potential membrane voltage graph showing resting potential -70mV, threshold -55mV, Na+ depolarization to +40mV, K+ repolarization, and refractory period',
    axes(74, 36, 420, 208, 'Membrane Potential (mV)', 'Time (ms)') +
    // Reference voltage lines: +40 -> y=56, 0 -> y=104, -55 -> y=170, -70 -> y=188, -85 -> y=206
    `<line x1="74" y1="170" x2="416" y2="170" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="5 3"/>` +
    txt(68, 60, '+40', C.rust, 10, 'end') +
    txt(68, 108, '0', C.muted, 10, 'end') +
    txt(68, 173, '-55', C.amber, 10, 'end') +
    txt(68, 191, '-70', C.blue, 10, 'end') +
    txt(68, 206, '-85', C.purple, 9.5, 'end') +
    // Action potential curve
    `<path d="M76 188 L138 188 L162 170 L204 56 L246 188 L268 202 C284 205, 304 190, 332 188 L412 188" fill="none" stroke="${C.blue}" stroke-width="2.7"/>` +
    pt(110, 188, 'Resting', 0, 14, C.slate, 'middle') +
    pt(162, 170, 'Threshold 阈限', -8, -10, C.amber, 'end') +
    pt(204, 56, 'Peak +40 mV', 10, 4, C.rust) +
    pt(268, 202, 'Refractory', 8, -2, C.purple) +
    txt(84, 112, 'Depolarization', C.teal, 9.6, 'start', 700) +
    txt(84, 125, '(Na+ rushes in)', C.teal, 9.1, 'start', 600) +
    txt(244, 112, 'Repolarization', C.rust, 9.6, 'start', 700) +
    txt(244, 125, '(K+ flows out)', C.rust, 9.1, 'start', 600) +
    mbox(428, 36, 120, 168, [
      { t: 'All-or-None Law', size: 10.2, weight: 700, color: C.ink },
      '全或无定律',
      '达 -55mV 即触发',
      '强度靠发放频率',
      { t: 'Synapse 突触', size: 10, weight: 700, color: C.teal },
      'Agonist 激动剂 ↑',
      'Antagonist 拮抗 ↓',
      'Reuptake 再摄取'
    ], '#f4f6f8', C.slate)
  ),

  'psych-brain-structures': () => svgWrap(560, 256, 'Brain architecture across cerebral cortex four lobes, limbic system, brainstem, and neuroimaging methods',
    txt(280, 19, 'Brain Architecture: Cortex Lobes, Limbic System & Brainstem · 脑功能分区', C.ink, 11.2, 'middle', 700) +
    mbox(14, 30, 126, 84, [
      { t: 'Frontal Lobe 额叶', size: 10, weight: 700, color: C.blue },
      'Prefrontal 执行决策',
      'Motor Cortex 运动',
      'Broca 语音产生'
    ], '#eef4fa', C.blue) +
    mbox(148, 30, 126, 84, [
      { t: 'Parietal Lobe 顶叶', size: 10, weight: 700, color: C.teal },
      'Somatosensory 体感',
      'Spatial orientation',
      'Touch & pain 触痛'
    ], '#e8f4ef', C.teal) +
    mbox(282, 30, 130, 84, [
      { t: 'Temporal Lobe 颞叶', size: 10, weight: 700, color: C.purple },
      'Auditory Cortex 听觉',
      'Wernicke 语言理解',
      'Face recognition'
    ], '#f4effa', C.purple) +
    mbox(420, 30, 126, 84, [
      { t: 'Occipital Lobe 枕叶', size: 10, weight: 700, color: C.amber },
      'Primary Visual 视觉',
      'Contralateral field',
      '对侧视觉皮层投射'
    ], '#fdf4e3', C.amber) +
    mbox(14, 124, 174, 120, [
      { t: 'Limbic & Forebrain · 边缘系', size: 10, weight: 700, color: C.rust },
      'Thalamus 丘脑: Sensory (≠Smell)',
      'Amygdala 杏仁核: Fear/Emotion',
      'Hippocampus 海马: Explicit LTM',
      'Hypothalamus & Pituitary 垂体'
    ], '#fbeee9', C.rust) +
    mbox(198, 124, 170, 120, [
      { t: 'Brainstem & Cerebellum', size: 10, weight: 700, color: C.teal },
      'Medulla 延髓: Heart/Breathing',
      'RAS 网状激活: Alertness/Arousal',
      'Cerebellum: Balance & Implicit',
      'Reward Center: Dopamine'
    ], '#e8f4ef', C.teal) +
    mbox(378, 124, 168, 120, [
      { t: 'Neuroimaging · 脑研究法', size: 10, weight: 700, color: C.blue },
      'EEG: Electrical brain waves',
      'fMRI: Blood-oxygen activity',
      'Lesion Case Studies 脑损个案',
      'Split-Brain: Corpus Callosum'
    ], '#eef4fa', C.blue)
  ),

  'psych-sleep-cycles': () => svgWrap(560, 256, 'Sleep hypnogram across 8 hours showing 90-minute cycles from NREM-1/2/3 deep delta sleep to longer REM episodes',
    axes(76, 36, 524, 186, 'Sleep Stage', 'Hours of Sleep (90-min Cycles)') +
    // Stage labels on y-axis: Awake=46, REM=72, N1=102, N2=134, N3=168
    txt(70, 50, 'Awake', C.ink, 9.6, 'end') +
    txt(70, 76, 'REM', C.rust, 9.8, 'end', 700) +
    txt(70, 106, 'NREM-1', C.slate, 9.4, 'end') +
    txt(70, 138, 'NREM-2', C.blue, 9.4, 'end') +
    txt(70, 172, 'NREM-3', C.purple, 9.6, 'end', 700) +
    // Hypnogram polyline across 8 hours (x=82 to 514, 54px/hour)
    `<path d="M82 46 H96 V102 H112 V134 H128 V168 H164 V134 H176 V72 H190 V134 H212 V168 H242 V134 H260 V72 H286 V134 H316 V168 H328 V134 H352 V72 H388 V134 H432 V72 H478 V102 H496 V46 H514" fill="none" stroke="${C.blue}" stroke-width="2.2"/>` +
    // Highlight REM blocks
    `<rect x="176" y="66" width="14" height="12" rx="2" fill="${C.rust}"/>` +
    `<rect x="260" y="66" width="26" height="12" rx="2" fill="${C.rust}"/>` +
    `<rect x="352" y="66" width="36" height="12" rx="2" fill="${C.rust}"/>` +
    `<rect x="432" y="66" width="46" height="12" rx="2" fill="${C.rust}"/>` +
    // Hour ticks
    [1,2,3,4,5,6,7,8].map(hr => txt(82 + hr * 54, 200, `${hr}h`, C.muted, 9.5, 'middle')).join('') +
    txt(168, 180, 'Delta Waves (Deep)', C.purple, 9.3, 'middle', 700) +
    txt(406, 56, 'REM lengthens toward morning (Paradoxical)', C.rust, 9.6, 'middle', 700) +
    mbox(18, 218, 524, 30, [
      { t: 'NREM-2: Spindles · NREM-3: Delta (Restorative) · REM: Active Brain + Muscle Atonia (Consolidation)', size: 9.2, weight: 600, color: C.ink }
    ], '#fdf4e3', C.amber)
  ),

  'psych-sensation-transduction': () => svgWrap(560, 252, 'Sensation transduction pathway, thresholds, vision trichromatic and opponent-process theories, hearing theories, and pain gate-control',
    mbox(14, 14, 166, 74, [
      { t: 'Thresholds · 感觉阈限', size: 10.2, weight: 700, color: C.blue },
      'Absolute: Detected 50% time',
      'JND (Weber): ΔI / I = k',
      'Sensory Adaptation 适应'
    ], '#eef4fa', C.blue) +
    arrow(184, 51, 204, 51, C.amber) +
    mbox(208, 14, 144, 74, [
      { t: 'Transduction · 换能', size: 10.2, weight: 700, color: C.amber },
      'Stimulus → Neural Impulse',
      'Rods/Cones · Hair Cells',
      'Smell skips Thalamus'
    ], '#fdf4e3', C.amber) +
    arrow(356, 51, 376, 51, C.teal) +
    mbox(380, 14, 166, 74, [
      { t: 'Interaction · 感官交互', size: 10.1, weight: 700, color: C.teal },
      'Sensory Interaction (味+嗅)',
      'Synesthesia 联觉跨感官体验',
      'Habituation ≠ Adaptation'
    ], '#e8f4ef', C.teal) +
    mbox(14, 102, 172, 136, [
      { t: 'Vision · 视觉系统', size: 10.2, weight: 700, color: C.purple },
      'Cones (Fovea): Color/Detail',
      'Rods (Periphery): Dim light',
      'Trichromatic (RGB Cones)',
      'Opponent-Process (R-G/B-Y)',
      'Explains Afterimages 后像'
    ], '#f4effa', C.purple) +
    mbox(196, 102, 172, 136, [
      { t: 'Audition · 听觉理论', size: 10.2, weight: 700, color: C.blue },
      'Cochlea Basilar Membrane',
      'Place Theory: High pitch',
      'Freq: Low · Volley: Mid-High',
      'Conduction vs Sensorineural',
      'Deafness 传导性 vs 神经性'
    ], '#eef4fa', C.blue) +
    mbox(378, 102, 168, 136, [
      { t: 'Chemical & Body Senses', size: 10.2, weight: 700, color: C.rust },
      'Gate-Control Theory (Pain)',
      'Vestibular 前庭: Semicircular',
      'Kinesthesis 动觉: Joints',
      'Olfaction → Olfactory Bulb',
      'Gustation: 6 tastes (+Fat)'
    ], '#fbeee9', C.rust)
  ),

  // === UNIT 2: COGNITION ===
  'psych-perception-gestalt': () => svgWrap(560, 248, 'Bottom-up vs top-down perception, Gestalt grouping laws, binocular and monocular depth cues, and perceptual constancies',
    mbox(14, 14, 258, 66, [
      { t: 'Bottom-Up Processing · 自下而上', size: 10.3, weight: 700, color: C.blue },
      'Sensory Features → Whole Perception',
      '数据驱动（初见陌生刺激时主导）'
    ], '#eef4fa', C.blue) +
    mbox(288, 14, 258, 66, [
      { t: 'Top-Down Processing · 自上而下', size: 10.3, weight: 700, color: C.purple },
      'Schemas / Expectations → Interpret Input',
      'Perceptual Set 知觉定势 & Context Effect'
    ], '#f4effa', C.purple) +
    mbox(14, 94, 172, 140, [
      { t: 'Gestalt Principles 格式塔', size: 10.2, weight: 700, color: C.teal },
      'Figure-Ground 图底分离',
      'Proximity 接近性',
      'Similarity 相似性',
      'Closure 闭合性',
      '(Whole ≠ Sum of Parts)'
    ], '#e8f4ef', C.teal) +
    mbox(196, 94, 172, 140, [
      { t: 'Depth Cues · 深度线索', size: 10.2, weight: 700, color: C.amber },
      'Binocular: Retinal Disparity',
      '& Convergence 辐合 (Near)',
      'Monocular 单眼 (5 CED cues):',
      'Interposition · Relative Size',
      'Clarity · Linear Persp. · Texture'
    ], '#fdf4e3', C.amber) +
    mbox(378, 94, 168, 140, [
      { t: 'Attention & Constancy', size: 10.2, weight: 700, color: C.rust },
      'Selective Attention 选择注意',
      'Cocktail Party Effect',
      'Inattentional Blindness',
      'Change Blindness 变化盲视',
      'Size/Shape/Color Constancy'
    ], '#fbeee9', C.rust)
  ),

  'psych-cognition-heuristics': () => svgWrap(560, 248, 'Algorithms vs heuristics, cognitive biases, mental set, functional fixedness, and convergent vs divergent creativity',
    mbox(14, 14, 258, 98, [
      { t: 'Algorithms vs Heuristics · 算法 vs 启发法', size: 10.2, weight: 700, color: C.blue },
      'Algorithm 算法: Step-by-step, 100% accurate',
      'Representativeness: Judge by prototype 原型',
      'Availability 可得性: Judge by vivid memory',
      'Gambler’s & Sunk-Cost Fallacies 谬误'
    ], '#eef4fa', C.blue) +
    mbox(288, 14, 258, 98, [
      { t: 'Obstacles to Problem-Solving · 思维障碍', size: 10.2, weight: 700, color: C.rust },
      'Mental Set 心理定势: Repeat old solution habit',
      'Functional Fixedness 功能固着: Only typical use',
      'Confirmation Bias 证实偏差: Seek supporting data',
      'Belief Perseverance & Framing Effect 框架效应'
    ], '#fbeee9', C.rust) +
    mbox(14, 126, 258, 108, [
      { t: 'Concepts & Schemas · 概念与图式', size: 10.2, weight: 700, color: C.teal },
      'Prototype 原型: Best mental example of a category',
      'Assimilation 同化: Fit new info into existing schema',
      'Accommodation 顺应: Modify schema for new info',
      'Executive Functions: Planning & inhibiting impulses'
    ], '#e8f4ef', C.teal) +
    mbox(288, 126, 258, 108, [
      { t: 'Creativity & Thinking · 创造力思维', size: 10.2, weight: 700, color: C.purple },
      'Convergent 聚合思维: Narrow down to 1 right answer',
      'Divergent 发散思维: Generate many novel solutions',
      'Priming 启动效应 & Metacognition 元认知监控',
      'Overconfidence 过度自信 & Hindsight Bias 后见之明'
    ], '#f4effa', C.purple)
  ),

  'psych-memory-models': () => svgWrap(560, 256, 'Atkinson-Shiffrin multi-store memory model, Baddeley working memory components, and explicit vs implicit long-term memory',
    mbox(14, 16, 122, 74, [
      { t: 'Sensory Memory', size: 10, weight: 700, color: C.slate },
      'Iconic (<1s 图像)',
      'Echoic (3-4s 声像)'
    ], '#f4f6f8', C.slate) +
    arrow(140, 53, 178, 53, C.amber) +
    txt(159, 44, 'Attention', C.amber, 8.8, 'middle', 700) +
    mbox(182, 16, 174, 74, [
      { t: 'Working / STM · 工作记忆', size: 10, weight: 700, color: C.blue },
      'Central Executive 中央执行',
      'Phonological Loop + Visuospatial'
    ], '#eef4fa', C.blue) +
    arrow(360, 44, 404, 44, C.teal) +
    txt(382, 36, 'Encode', C.teal, 8.8, 'middle', 700) +
    arrow(404, 64, 360, 64, C.purple) +
    txt(382, 78, 'Retrieve', C.purple, 8.8, 'middle', 700) +
    mbox(408, 16, 138, 74, [
      { t: 'Long-Term (LTM)', size: 10, weight: 700, color: C.teal },
      'Unlimited Capacity',
      'Long-term storage'
    ], '#e8f4ef', C.teal) +
    arrow(477, 94, 150, 122, C.blue) + arrow(477, 94, 412, 122, C.rust) +
    mbox(14, 126, 260, 114, [
      { t: 'Explicit & Prospective · 外显与前瞻', size: 10.1, weight: 700, color: C.blue },
      'Explicit (Hippocampus & Frontal Lobe):',
      '• Episodic 情景记忆: Personal life events',
      '• Semantic 语义记忆: Facts & concepts',
      'Prospective 前瞻记忆: Future intentions ★'
    ], '#eef4fa', C.blue) +
    mbox(286, 126, 260, 114, [
      { t: 'Implicit (Non-Declarative) · 内隐记忆', size: 10.2, weight: 700, color: C.rust },
      'Unconscious · Cerebellum & Basal Ganglia',
      '• Procedural 程序记忆: Motor skills (riding bike)',
      '• Classically Conditioned responses (Amygdala)',
      '• Automatic Processing (space, time, frequency)'
    ], '#fbeee9', C.rust)
  ),

  'psych-encoding-levels': () => svgWrap(560, 248, 'Craik and Lockhart Levels of Processing hierarchy from shallow structural to deep semantic encoding plus spacing and mnemonic strategies',
    txt(280, 19, 'Levels of Processing & Effective Encoding Strategies · 记忆编码深度', C.ink, 11.2, 'middle', 700) +
    mbox(16, 34, 244, 54, [
      { t: '1. Structural (Shallow 浅层 · 字形)', size: 10, weight: 700, color: C.slate },
      'Appearance / Capital letters → Weakest retention'
    ], '#f4f6f8', C.slate) +
    arrow(138, 88, 138, 104, C.blue) +
    mbox(16, 108, 244, 54, [
      { t: '2. Phonemic (Intermediate · 语音)', size: 10, weight: 700, color: C.blue },
      'Sound / Rhyming → Moderate retention'
    ], '#eef4fa', C.blue) +
    arrow(138, 162, 138, 178, C.teal) +
    mbox(16, 182, 244, 54, [
      { t: '3. Semantic (Deep 深层 · 语义)', size: 10, weight: 700, color: C.teal },
      'Meaning & Self-Reference Effect → Strongest!'
    ], '#e8f4ef', C.teal) +
    mbox(280, 34, 264, 96, [
      { t: 'Mnemonics & Organization · 编码策略', size: 10.2, weight: 700, color: C.purple },
      'Chunking 组块: Expand STM capacity (7±2)',
      'Method of Loci 地点记忆法: Spatial imagery',
      'Hierarchies & Categories 概念层级归类',
      'Elaborative Rehearsal 精细复述 > Maintenance'
    ], '#f4effa', C.purple) +
    mbox(280, 142, 264, 94, [
      { t: 'Spacing vs Massed Practice · 分散效应', size: 10.2, weight: 700, color: C.amber },
      'Distributed Practice 分散学习 >> Cramming 突击',
      'Testing Effect 测试效应: Active retrieval beats',
      'passive rereading for long-term consolidation'
    ], '#fdf4e3', C.amber)
  ),

  'psych-memory-storage': () => svgWrap(560, 244, 'Memory storage consolidation across hippocampus, cortex, cerebellum, amygdala, and long-term potentiation',
    txt(280, 19, 'Memory Storage, Consolidation & Long-Term Potentiation (LTP) · 记忆存储', C.ink, 11.2, 'middle', 700) +
    mbox(14, 34, 168, 92, [
      { t: 'Long-Term Potentiation', size: 10.2, weight: 700, color: C.teal },
      'LTP 长时程增强',
      'Repeated firing strengthens',
      'synaptic efficiency',
      '("Fire together, wire together")'
    ], '#e8f4ef', C.teal) +
    arrow(186, 80, 206, 80, C.amber) +
    mbox(210, 34, 152, 92, [
      { t: 'Consolidation · 巩固', size: 10.2, weight: 700, color: C.blue },
      'Hippocampus temporarily',
      'indexes new explicit LTM',
      '→ Transfers to Cortex',
      '(especially during sleep)'
    ], '#eef4fa', C.blue) +
    arrow(366, 80, 386, 80, C.purple) +
    mbox(390, 34, 156, 92, [
      { t: 'Brain Storage Sites', size: 10.2, weight: 700, color: C.purple },
      'Cortex: Long-term Explicit',
      'Cerebellum: Motor Implicit',
      'Basal Ganglia: Habits',
      'Amygdala: Flashbulb Emotion'
    ], '#f4effa', C.purple) +
    mbox(14, 140, 260, 90, [
      { t: 'Maintenance vs Elaborative Rehearsal', size: 10.1, weight: 700, color: C.amber },
      'Maintenance 机械复述: Keeps info in STM briefly',
      'Elaborative 精细复述: Links to meaning → LTM',
      'Autobiographical Memory: Self + Episodic + Semantic'
    ], '#fdf4e3', C.amber) +
    mbox(286, 140, 260, 90, [
      { t: 'Storage Disorders · 遗忘症区分', size: 10.1, weight: 700, color: C.rust },
      'Anterograde 顺行性: Cannot form NEW explicit LTM',
      'Retrograde 逆行性: Loses OLD memories before injury',
      'Infantile Amnesia: Immature hippocampus (< age 3)'
    ], '#fbeee9', C.rust)
  ),

  'psych-retrieval-cues': () => svgWrap(560, 256, 'Serial position curve showing primacy and recency effects plus recall vs recognition and context/state/mood-dependent retrieval cues',
    axes(64, 34, 324, 178, '% Recalled', 'Word Position (1 → 15)') +
    // Immediate recall U-curve: (74,54) -> (110,96) -> (184,148) -> (260,128) -> (312,60)
    `<path d="M74 54 C98 92, 134 150, 194 150 C252 150, 286 100, 312 60" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    // Delayed recall (recency drops): (74,58) -> (194,150) -> (312,146)
    `<path d="M74 58 C100 96, 136 150, 194 152 C248 154, 286 150, 312 146" fill="none" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
    pt(82, 66, 'Primacy (LTM)', 8, -2, C.teal) +
    pt(306, 68, 'Recency (STM)', -8, -8, C.blue, 'end') +
    pt(308, 146, '30s Delay ↓', -8, 14, C.rust, 'end') +
    txt(194, 166, 'Middle (Lowest)', C.muted, 9.5, 'middle') +
    mbox(344, 24, 204, 114, [
      { t: 'Retrieval Cues · 提取线索', size: 10.2, weight: 700, color: C.purple },
      'Context-Dependent 情境依赖 (同教室)',
      'State-Dependent 状态依赖 (同生理)',
      'Mood-Congruent 心境一致记忆',
      'Recall 自由回忆 < Recognition 再认',
      'Tip-of-the-Tongue 舌尖现象'
    ], '#f4effa', C.purple) +
    mbox(344, 148, 204, 94, [
      { t: 'Testing & Metacognition', size: 10.2, weight: 700, color: C.teal },
      'Testing Effect 检索练习强化记忆',
      'Interleaving 交叉练习胜过单一刷题',
      'Relearning 再学节省时间 (Ebbinghaus)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 214, 320, 28, [
      { t: 'Encoding Specificity: Cues matching encoding aid recall.', size: 9.2, weight: 600, color: C.ink }
    ], '#fdf4e3', C.amber)
  ),

  'psych-forgetting-curve': () => svgWrap(560, 256, 'Ebbinghaus forgetting curve showing rapid initial decay plus proactive vs retroactive interference and misinformation effect',
    axes(66, 34, 306, 180, '% Retained', 'Elapsed Time') +
    // Rapid exponential decay then plateau
    `<path d="M70 46 C86 122, 126 148, 186 154 C236 158, 274 159, 298 160" fill="none" stroke="${C.rust}" stroke-width="2.6"/>` +
    pt(70, 46, '100%', 8, 4, C.ink) +
    pt(112, 134, 'Rapid Drop 急剧遗忘', 8, -4, C.rust) +
    pt(258, 159, 'Plateau 趋稳', 0, -10, C.slate, 'middle') +
    txt(184, 195, 'Hours → Days → Weeks', C.muted, 9.5, 'middle') +
    mbox(324, 20, 222, 108, [
      { t: 'Interference · 干扰效应 (PORN 口诀)', size: 10.1, weight: 700, color: C.blue },
      'Proactive (前摄干扰): OLD blocks NEW',
      '  (旧密码干扰记新密码)',
      'Retroactive (倒摄干扰): NEW blocks OLD',
      '  (新学法语干扰忘旧西班牙语)'
    ], '#eef4fa', C.blue) +
    mbox(324, 138, 222, 104, [
      { t: 'Memory Distortion · 记忆重构偏差', size: 10.1, weight: 700, color: C.purple },
      'Misinformation Effect (Loftus 误导信息)',
      'Source Amnesia 来源遗忘 (记错出处)',
      'Imagination Inflation 想象膨胀',
      'Encoding Failure 编码失败 (从未入脑)'
    ], '#f4effa', C.purple) +
    mbox(14, 216, 300, 26, [
      'Memory is RECONSTRUCTIVE, not a video recorder.'
    ], '#fdf4e3', C.amber)
  ),

  'psych-intelligence-curve': () => svgWrap(560, 256, 'Normal distribution curve of IQ scores with Mean 100 and SD 15 showing 68-95-99.7 empirical rule plus reliability, validity and Flynn effect',
    axes(44, 34, 356, 174, 'Frequency', 'IQ Score (μ = 100, σ = 15)') +
    // Shaded ±1SD (152..248)
    `<path d="M152 174 L152 103 ${normalPath(152, 248, 174, 118, 200, 48).replace(/^M/, 'L')} L248 174 Z" fill="${C.blueFill}"/>` +
    `<path d="${normalPath(56, 344, 174, 118, 200, 48)}" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    // Vertical lines at mean and ±1σ, ±2σ
    `<line x1="200" y1="56" x2="200" y2="174" stroke="${C.ink}" stroke-width="1.3" stroke-dasharray="3 3"/>` +
    `<line x1="152" y1="103" x2="152" y2="174" stroke="${C.blue}" stroke-width="1.1" stroke-dasharray="3 3"/>` +
    `<line x1="248" y1="103" x2="248" y2="174" stroke="${C.blue}" stroke-width="1.1" stroke-dasharray="3 3"/>` +
    `<line x1="104" y1="158" x2="104" y2="174" stroke="${C.slate}" stroke-width="1.1" stroke-dasharray="3 3"/>` +
    `<line x1="296" y1="158" x2="296" y2="174" stroke="${C.slate}" stroke-width="1.1" stroke-dasharray="3 3"/>` +
    txt(58, 188, '55', C.muted, 9.2, 'middle') +
    txt(104, 188, '70', C.ink, 9.6, 'middle') +
    txt(152, 188, '85', C.blue, 9.6, 'middle') +
    txt(200, 188, '100', C.ink, 10, 'middle', 700) +
    txt(248, 188, '115', C.blue, 9.6, 'middle') +
    txt(296, 188, '130', C.ink, 9.6, 'middle') +
    txt(342, 188, '145', C.muted, 9.2, 'middle') +
    txt(200, 134, '68% (±1σ)', C.blue, 9.8, 'middle', 700) +
    txt(200, 46, '95% within 70–130 (±2σ)', C.teal, 9.6, 'middle', 700) +
    mbox(372, 22, 174, 106, [
      { t: 'Psychometrics · 测量学三要素', size: 10, weight: 700, color: C.teal },
      'Standardization 标准化常模',
      'Reliability 信度: Consistency',
      '  (Test-Retest / Split-Half)',
      'Validity 效度: Accuracy',
      '  (Construct / Predictive)'
    ], '#e8f4ef', C.teal) +
    mbox(372, 138, 174, 104, [
      { t: 'Key CED Concepts', size: 10, weight: 700, color: C.purple },
      'Spearman g (General Intel.)',
      'Fluid (推理) vs Crystallized',
      'Flynn Effect: Scores rise/gen',
      'Stereotype Threat & Lift',
      'Growth vs Fixed Mindset'
    ], '#f4effa', C.purple) +
    mbox(14, 214, 346, 28, [
      'Achievement Test (已学知识) vs Aptitude Test (未来潜力预测)'
    ], '#fdf4e3', C.amber)
  ),

  // === UNIT 3: DEVELOPMENT AND LEARNING ===
  'psych-dev-designs': () => svgWrap(560, 240, 'Developmental psychology research designs comparing cross-sectional vs longitudinal studies and three core developmental themes',
    mbox(14, 14, 258, 106, [
      { t: 'Cross-Sectional · 横断研究', size: 10.4, weight: 700, color: C.blue },
      'Compare DIFFERENT ages at ONE time',
      '✓ Fast, inexpensive, low attrition',
      '✕ Cohort Effect 队列效应 (时代代沟混淆)',
      '例：2025年同时测 20岁 vs 70岁人群'
    ], '#eef4fa', C.blue) +
    mbox(288, 14, 258, 106, [
      { t: 'Longitudinal · 纵向研究', size: 10.4, weight: 700, color: C.teal },
      'Follow SAME individuals across YEARS',
      '✓ Eliminates cohort effect; tracks real change',
      '✕ Expensive, slow, high attrition 流失偏差',
      '例：追踪同一批人从 20岁 到 70岁'
    ], '#e8f4ef', C.teal) +
    txt(280, 142, 'Three Core Themes in Developmental Psychology · 发展心理学三大议题', C.ink, 10.8, 'middle', 700) +
    mbox(14, 154, 172, 72, [
      { t: 'Stability vs Change', size: 10, weight: 700, color: C.purple },
      '稳定性 vs 可变性',
      'Temperament vs Traits'
    ], '#f4effa', C.purple) +
    mbox(194, 154, 172, 72, [
      { t: 'Nature vs Nurture', size: 10, weight: 700, color: C.amber },
      '遗传 vs 环境交互',
      'Genes × Experience'
    ], '#fdf4e3', C.amber) +
    mbox(374, 154, 172, 72, [
      { t: 'Continuous vs Stages', size: 10, weight: 700, color: C.rust },
      '连续渐变 vs 阶段跃迁',
      'Gradual vs Qualitative'
    ], '#fbeee9', C.rust)
  ),

  'psych-physical-lifespan': () => svgWrap(560, 248, 'Physical development across the lifespan from prenatal teratogens and infant reflexes to adolescence and aging',
    txt(280, 19, 'Physical & Neural Development Across the Lifespan · 毕生生理发展', C.ink, 11.2, 'middle', 700) +
    mbox(14, 34, 126, 124, [
      { t: '1. Prenatal 产前', size: 10, weight: 700, color: C.rust },
      'Maternal Nutrition',
      '& Illness Factors',
      'Teratogens 致畸剂',
      '(Alcohol → FAS)',
      'Genetic/Hormonal'
    ], '#fbeee9', C.rust) +
    arrow(142, 96, 154, 96, C.amber) +
    mbox(156, 34, 126, 124, [
      { t: '2. Infancy 婴儿', size: 10, weight: 700, color: C.teal },
      'Rooting / Grasping',
      'Fine & Gross Motor',
      'Visual Cliff Depth',
      'Synaptic Pruning',
      'Critical Periods'
    ], '#e8f4ef', C.teal) +
    arrow(284, 96, 296, 96, C.amber) +
    mbox(298, 34, 126, 124, [
      { t: '3. Adolescence', size: 10, weight: 700, color: C.blue },
      'Growth Spurt',
      'Menarche/Sperm.',
      '1° & 2° Sex Char.',
      'Limbic > Prefrontal',
      '(Risk-taking gap)'
    ], '#eef4fa', C.blue) +
    arrow(426, 96, 438, 96, C.amber) +
    mbox(440, 34, 108, 124, [
      { t: '4. Adulthood', size: 10, weight: 700, color: C.purple },
      'Peak in 20s',
      'Menopause',
      'Sensory Acuity ↓',
      'Reaction Time ↑',
      'Mobility ↓ (Var.)'
    ], '#f4effa', C.purple) +
    mbox(14, 174, 534, 58, [
      { t: 'Critical / Sensitive Periods & Motor Sequence · 关键期与运动顺序', size: 10.2, weight: 700, color: C.amber },
      'Motor sequence (Roll → Sit → Crawl → Walk) is universal via biological maturation; timing varies with practice.'
    ], '#fdf4e3', C.amber)
  ),

  'psych-gender-development': () => svgWrap(560, 238, 'Gender and sexual orientation development showing biological, social-learning, and gender-schema influences',
    txt(280, 19, 'Gender Roles, Socialization & Development · 性别发展与社会化', C.ink, 11.2, 'middle', 700) +
    mbox(14, 34, 170, 108, [
      { t: 'Biological Factors', size: 10.2, weight: 700, color: C.blue },
      'Anatomy & Genetics 生理特征',
      'Prenatal Hormones',
      '(Androgens / Estrogens)',
      'Brain & pubertal shifts'
    ], '#eef4fa', C.blue) +
    mbox(195, 34, 170, 108, [
      { t: 'Social Learning Theory', size: 10.2, weight: 700, color: C.teal },
      'Observation & Imitation',
      'Reinforcement / Praise',
      'of gender-typed play',
      'Peers, Family & Media'
    ], '#e8f4ef', C.teal) +
    mbox(376, 34, 170, 108, [
      { t: 'Gender Schema Theory', size: 10.2, weight: 700, color: C.purple },
      'Cognitive Frameworks',
      'Children actively organize',
      'cultural norms into',
      'gender categories'
    ], '#f4effa', C.purple) +
    mbox(14, 156, 532, 68, [
      { t: 'CED Research Focus · 2024+ 考纲核心辨析', size: 10.2, weight: 700, color: C.amber },
      'Distinguish Biological Sex (生理性别) vs Gender Roles (文化期望) vs Sexual Orientation (持久情感与性吸引取向).',
      'Research evaluates interaction of biological predispositions and sociocultural expectations without stereotyping.'
    ], '#fdf4e3', C.amber)
  ),

  'psych-piaget-vygotsky': () => svgWrap(560, 256, 'Piaget four cognitive development stages vs Vygotsky Zone of Proximal Development and scaffolding',
    txt(280, 18, 'Piaget’s 4 Stages vs Vygotsky’s Sociocultural Theory · 认知发展双模型', C.ink, 11.2, 'middle', 700) +
    mbox(14, 30, 128, 102, [
      { t: '1. Sensorimotor', size: 9.8, weight: 700, color: C.blue },
      '0–2 yrs 感知运动',
      'Object Permanence',
      '客体永存性',
      'Stranger Anxiety'
    ], '#eef4fa', C.blue) +
    mbox(148, 30, 130, 102, [
      { t: '2. Preoperational', size: 9.8, weight: 700, color: C.teal },
      '2–7 yrs 前运算',
      'Egocentrism / Animism',
      'Lacks Conservation',
      'Theory of Mind forms'
    ], '#e8f4ef', C.teal) +
    mbox(284, 30, 130, 102, [
      { t: '3. Concrete Op.', size: 9.8, weight: 700, color: C.amber },
      '7–11 yrs 具体运算',
      'Conservation 守恒',
      'Reversibility 可逆性',
      'Concrete logic only'
    ], '#fdf4e3', C.amber) +
    mbox(420, 30, 126, 102, [
      { t: '4. Formal Op.', size: 9.8, weight: 700, color: C.purple },
      '12+ yrs 形式运算',
      'Abstract Reasoning',
      'Hypothetical Logic',
      '抽象假设演绎推理'
    ], '#f4effa', C.purple) +
    mbox(14, 146, 260, 96, [
      { t: 'Piaget Core Mechanisms · 皮亚杰机制', size: 10.1, weight: 700, color: C.blue },
      'Assimilation 同化: Fit new object into schema',
      'Accommodation 顺应: Revise schema to fit',
      'Critique: Underestimated infants; continuous shift'
    ], '#eef4fa', C.blue) +
    mbox(286, 146, 260, 96, [
      { t: 'Vygotsky Sociocultural · 维果茨基', size: 10.1, weight: 700, color: C.rust },
      'ZPD 最近发展区: Gap between solo vs guided',
      'Scaffolding 脚手架: Temporary mentor support',
      'Social dialogue & language drive cognition'
    ], '#fbeee9', C.rust)
  ),

  'psych-language-milestones': () => svgWrap(560, 248, 'Language structure hierarchy from phonemes to grammar and developmental milestones from cooing to telegraphic speech',
    txt(280, 19, 'Language Structure & Developmental Milestones · 语言结构与习得阶段', C.ink, 11.2, 'middle', 700) +
    mbox(14, 32, 120, 62, [{ t: 'Phonemes 音素', size: 10, weight: 700, color: C.blue }, 'Smallest sounds', '/b/, /æ/, /t/'], '#eef4fa', C.blue) +
    arrow(136, 63, 152, 63, C.amber) +
    mbox(154, 32, 126, 62, [{ t: 'Morphemes 词素', size: 10, weight: 700, color: C.teal }, 'Smallest meaning', 'bat, -s, un-, -ed'], '#e8f4ef', C.teal) +
    arrow(282, 63, 298, 63, C.amber) +
    mbox(300, 32, 120, 62, [{ t: 'Semantics 语义', size: 10, weight: 700, color: C.purple }, 'Word & phrase', 'meaning rules'], '#f4effa', C.purple) +
    arrow(422, 63, 438, 63, C.amber) +
    mbox(440, 32, 106, 62, [{ t: 'Syntax 句法', size: 10, weight: 700, color: C.rust }, 'Word order', 'in sentences'], '#fbeee9', C.rust) +
    mbox(14, 112, 124, 68, [{ t: 'Cooing → Babbling', size: 9.5, weight: 700, color: C.slate }, 'Gestures · 2–6m', 'Universal phonemes'], '#f4f6f8', C.slate) +
    arrow(140, 146, 152, 146, C.teal) +
    mbox(154, 112, 124, 68, [{ t: 'One-Word Stage', size: 9.8, weight: 700, color: C.blue }, '~12 mos 单词句', 'Holophrase "Doggy!"'], '#eef4fa', C.blue) +
    arrow(280, 146, 292, 146, C.teal) +
    mbox(294, 112, 128, 68, [{ t: 'Telegraphic Speech', size: 9.4, weight: 700, color: C.teal }, '~18–24m 电报式双词', '2-Word "Go car"'], '#e8f4ef', C.teal) +
    arrow(424, 146, 436, 146, C.teal) +
    mbox(438, 112, 108, 68, [{ t: 'Overgeneralization', size: 9.5, weight: 700, color: C.rust }, '过度规则化', '"I goed / foots"'], '#fbeee9', C.rust) +
    mbox(14, 194, 532, 42, [
      { t: 'Critical / Sensitive Period: Early language exposure is vital for native grammar acquisition.', size: 9.4, weight: 650, color: C.ink },
      'Receptive language (理解) develops earlier than Productive language (表达).'
    ], '#fdf4e3', C.amber)
  ),

  'psych-erikson-attachment': () => svgWrap(560, 256, 'Ainsworth attachment styles, Baumrind 4 parenting styles matrix, and Erikson 8 psychosocial stages',
    mbox(14, 14, 260, 110, [
      { t: 'Ainsworth Strange Situation · 依恋类型', size: 10.1, weight: 700, color: C.teal },
      'Secure 安全型: Distressed leaving; easily soothed',
      'Avoidant 回避型: Indifferent to parent return',
      'Anxious/Ambivalent 焦虑型: Clingy, hard to soothe',
      'Disorganized 混乱型: Confused/fearful behavior',
      'Harlow Monkeys: Contact Comfort > Nourishment'
    ], '#e8f4ef', C.teal) +
    mbox(286, 14, 260, 110, [
      { t: 'Baumrind Parenting Styles · 教养风格', size: 10.1, weight: 700, color: C.blue },
      'Authoritative 权威型: High Warmth + High Rules ★',
      'Authoritarian 专制型: Low Warmth + Rigid Rules',
      'Permissive 放任型: High Warmth + Few Rules',
      'Neglectful 忽视型: Low Warmth + Low Rules',
      '★ Correlates with highest resilience & competence'
    ], '#eef4fa', C.blue) +
    mbox(14, 136, 532, 108, [
      { t: 'Erikson’s 8 Psychosocial Stages & Identity · 埃里克森心理社会发展', size: 10.2, weight: 700, color: C.purple },
      'Infancy: Trust vs Mistrust  →  Toddler: Autonomy vs Shame  →  Preschool: Initiative vs Guilt',
      'School: Industry vs Inferiority  →  Adolescence: Identity vs Role Confusion (Marcia: 4 Statuses)',
      'Young Adult: Intimacy vs Isolation  →  Mid: Generativity vs Stagnation  →  Late: Integrity vs Despair',
      'Emerging Adulthood (18–25): Transitional independence; Bronfenbrenner Ecological Systems'
    ], '#f4effa', C.purple)
  ),

  'psych-classical-conditioning': () => svgWrap(560, 254, 'Pavlov classical conditioning stages from NS+UCS to CS->CR and acquisition, extinction, spontaneous recovery curve',
    mbox(14, 14, 252, 62, [
      { t: '1. Before Conditioning · 条件前', size: 10, weight: 700, color: C.slate },
      'UCS (Food) → UCR (Salivation 自动反射)',
      'NS (Tone) → No Salivation 无关刺激'
    ], '#f4f6f8', C.slate) +
    arrow(140, 78, 140, 92, C.amber) +
    mbox(14, 94, 252, 62, [
      { t: '2. Acquisition · 习得期 (配对)', size: 10, weight: 700, color: C.blue },
      'NS (Tone) immediately precedes UCS (Food)',
      'Repeated pairing → UCR (Salivation)'
    ], '#eef4fa', C.blue) +
    arrow(140, 158, 140, 172, C.teal) +
    mbox(14, 174, 252, 66, [
      { t: '3. After Conditioning · 条件后', size: 10, weight: 700, color: C.teal },
      'CS (Tone alone) → CR (Salivation)',
      'Generalization 泛化 vs Discrimination 辨别'
    ], '#e8f4ef', C.teal) +
    axes(316, 36, 536, 178, 'CR Strength', 'Trials') +
    // Acquisition rise -> Extinction fall -> Rest gap -> Spontaneous recovery bump
    `<path d="M320 174 C344 166, 364 62, 396 54 C424 54, 444 148, 470 168" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M484 114 C498 128, 512 162, 530 172" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<line x1="477" y1="54" x2="477" y2="178" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
    txt(358, 48, 'Acquisition', C.blue, 9.2, 'middle', 700) +
    txt(406, 128, 'Extinction', C.amber, 9.2, 'end', 700) +
    txt(508, 100, 'Spont. Recov.', C.rust, 9, 'middle', 700) +
    mbox(282, 214, 264, 26, [
      { t: 'Taste Aversion (Garcia): Biological preparedness!', size: 9.2, weight: 650, color: C.rust }
    ], '#fbeee9', C.rust)
  ),

  'psych-operant-conditioning': () => svgWrap(560, 258, 'Operant conditioning 2x2 reinforcement vs punishment matrix and 4 partial reinforcement schedules',
    txt(148, 19, '2×2 Operant Matrix · 强化与惩罚矩阵', C.ink, 10.6, 'middle', 700) +
    mbox(14, 28, 128, 72, [
      { t: 'Positive Reinforce (+)', size: 9.6, weight: 700, color: C.teal },
      'ADD pleasant stimulus',
      '→ Behavior ↑ (奖励)'
    ], '#e8f4ef', C.teal) +
    mbox(148, 28, 128, 72, [
      { t: 'Negative Reinforce (−)', size: 9.6, weight: 700, color: C.blue },
      'REMOVE aversive',
      '→ Behavior ↑ (免除痛苦)'
    ], '#eef4fa', C.blue) +
    mbox(14, 106, 128, 72, [
      { t: 'Positive Punish (+)', size: 9.6, weight: 700, color: C.rust },
      'ADD aversive stimulus',
      '→ Behavior ↓ (体罚/罚款)'
    ], '#fbeee9', C.rust) +
    mbox(148, 106, 128, 72, [
      { t: 'Negative Punish (−)', size: 9.6, weight: 700, color: C.amber },
      'REMOVE pleasant',
      '→ Behavior ↓ (没收手机)'
    ], '#fdf4e3', C.amber) +
    axes(326, 36, 536, 178, 'Responses', 'Time') +
    // VR steep straight + diagonal reinforcement ticks
    `<path d="M330 174 L414 48" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
    [[351,142],[379,100],[400,69]].map(([x,y]) => `<line x1="${x-3}" y1="${y-4}" x2="${x+4}" y2="${y+3}" stroke="${C.teal}" stroke-width="1.8"/>`).join('') +
    // FR stair step + diagonal ticks at step peaks
    `<path d="M330 174 L356 142 H368 L394 110 H406 L432 78 H444 L460 58" fill="none" stroke="${C.blue}" stroke-width="2.2"/>` +
    [[356,142],[394,110],[432,78]].map(([x,y]) => `<line x1="${x-3}" y1="${y-4}" x2="${x+4}" y2="${y+3}" stroke="${C.blue}" stroke-width="1.8"/>`).join('') +
    // VI moderate straight + irregular ticks
    `<path d="M330 174 L520 96" fill="none" stroke="${C.purple}" stroke-width="2.2"/>` +
    [[378,154],[444,127],[496,106]].map(([x,y]) => `<line x1="${x-3}" y1="${y-4}" x2="${x+4}" y2="${y+3}" stroke="${C.purple}" stroke-width="1.8"/>`).join('') +
    // FI scalloped + fixed-interval ticks
    `<path d="M330 174 Q366 174 378 148 Q414 148 426 122 Q462 122 474 96" fill="none" stroke="${C.rust}" stroke-width="2.2"/>` +
    [[378,148],[426,122],[474,96]].map(([x,y]) => `<line x1="${x-3}" y1="${y-4}" x2="${x+4}" y2="${y+3}" stroke="${C.rust}" stroke-width="1.8"/>`).join('') +
    txt(418, 46, 'VR (Fastest)', C.teal, 9.2, 'start', 700) +
    txt(464, 62, 'FR', C.blue, 9.2, 'start', 700) +
    txt(522, 92, 'VI', C.purple, 9.2, 'end', 700) +
    txt(480, 140, 'FI (Scallop)', C.rust, 9.2, 'start', 700) +
    mbox(14, 192, 532, 54, [
      { t: 'Core Exam Distinctions · 必考辨析', size: 10, weight: 700, color: C.ink },
      'Reinforcement ALWAYS increases behavior; Negative Reinforcement ≠ Punishment! (系安全带停报警 = 负强化)',
      'VR (slot machines) has highest resistance to extinction; Shaping uses successive approximations.'
    ], '#f4f6f8', C.slate)
  ),

  'psych-cognitive-social-learning': () => svgWrap(560, 246, 'Observational learning (Bandura), latent learning cognitive maps (Tolman), insight learning (Köhler), and biological preparedness',
    txt(280, 19, 'Social, Cognitive & Biological Factors in Learning · 观察与认知学习', C.ink, 11.2, 'middle', 700) +
    mbox(14, 32, 260, 100, [
      { t: 'Bandura Observational Learning · 观察学习', size: 10.1, weight: 700, color: C.blue },
      'Bobo Doll Study: Modeling + Vicarious Reinforce',
      'Attention → Retention → Reproduction → Motiv.',
      'Prosocial 亲社会榜样 vs Antisocial 攻击模仿'
    ], '#eef4fa', C.blue) +
    mbox(286, 32, 260, 100, [
      { t: 'Tolman Latent Learning · 潜伏学习', size: 10.1, weight: 700, color: C.teal },
      'Rats build Cognitive Maps 认知地图 without reward',
      'Learning occurs unseen → Performance jumps when',
      'incentive appears (Refutes strict behaviorism!)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 144, 260, 88, [
      { t: 'Insight & Learned Helplessness', size: 10.1, weight: 700, color: C.purple },
      'Insight Learning (Köhler): Sudden "Aha!" solution',
      'Learned Helplessness (Seligman): Uncontrollable',
      'aversive events → Passive resignation'
    ], '#f4effa', C.purple) +
    mbox(286, 144, 260, 88, [
      { t: 'Biological Limits · 生物学限制', size: 10.1, weight: 700, color: C.rust },
      'Instinctive Drift 本能漂移: Reverts to instinct',
      'Preparedness: Easier to fear snakes/spiders',
      'or associate taste with nausea than lights'
    ], '#fbeee9', C.rust)
  ),

  // === UNIT 4: SOCIAL PSYCHOLOGY AND PERSONALITY ===
  'psych-attribution-biases': () => svgWrap(560, 248, 'Attribution theory comparing dispositional vs situational attributions, fundamental attribution error, actor-observer bias, self-serving bias, and locus of control',
    txt(280, 19, 'Attribution Theory & Perceptual Biases · 归因理论与认知偏差', C.ink, 11.2, 'middle', 700) +
    mbox(14, 34, 258, 72, [
      { t: 'Dispositional Attribution · 内部/特质归因', size: 10.1, weight: 700, color: C.rust },
      'Blame/credit personality, effort, or traits',
      '("She failed because she is lazy.")'
    ], '#fbeee9', C.rust) +
    mbox(288, 34, 258, 72, [
      { t: 'Situational Attribution · 外部/情境归因', size: 10.1, weight: 700, color: C.teal },
      'Blame/credit external environment or luck',
      '("I failed because the exam was unfair.")'
    ], '#e8f4ef', C.teal) +
    mbox(14, 120, 170, 114, [
      { t: 'FAE 基本归因错误', size: 10, weight: 700, color: C.blue },
      'For OTHERS’ behavior:',
      'Overestimate traits ↑',
      'Underestimate situation ↓',
      'Stronger in Individualist'
    ], '#eef4fa', C.blue) +
    mbox(195, 120, 170, 114, [
      { t: 'Actor-Observer & Self', size: 10, weight: 700, color: C.purple },
      'Actor-Observer: Self=Situ,',
      'Others=Dispositional',
      'Self-Serving Bias:',
      'Success=Me, Failure=Luck'
    ], '#f4effa', C.purple) +
    mbox(376, 120, 170, 114, [
      { t: 'Expectancies & Control', size: 10, weight: 700, color: C.amber },
      'Internal vs External Locus',
      'Self-Fulfilling Prophecy',
      'Mere Exposure 单纯曝光',
      'Social Comparison (Up/Down)'
    ], '#fdf4e3', C.amber)
  ),

  'psych-attitudes-persuasion': () => svgWrap(560, 252, 'Stereotypes, prejudice, discrimination, implicit attitudes, belief perseverance, confirmation bias, and cognitive dissonance',
    mbox(14, 14, 258, 98, [
      { t: 'Implicit Attitudes · 内隐态度认知', size: 10.1, weight: 700, color: C.purple },
      'Just-World Phenomenon 公正世界信念',
      'In-Group Bias & Out-Group Homogeneity',
      'Ethnocentrism 民族中心主义 · Implicit Bias'
    ], '#f4effa', C.purple) +
    mbox(288, 14, 258, 98, [
      { t: 'Belief Resistance · 信念维持偏差', size: 10.1, weight: 700, color: C.amber },
      'Confirmation Bias 证实偏差 (Seek support)',
      'Belief Perseverance 信念固着 (Cling to',
      'discredited belief even after refutation!)'
    ], '#fdf4e3', C.amber) +
    mbox(14, 124, 258, 114, [
      { t: 'Cognitive Dissonance · 认知失调 (Festinger)', size: 10.1, weight: 700, color: C.rust },
      'Attitude ≠ Behavior → Mental Discomfort',
      'People often change ATTITUDE to justify',
      'behavior (e.g., $1 vs $20 boring task study).',
      'Insufficient external reward → Larger shift!'
    ], '#fbeee9', C.rust) +
    mbox(288, 124, 258, 114, [
      { t: 'Stereotype → Prejudice → Discrimination', size: 10.1, weight: 700, color: C.teal },
      'Stereotype (Cognitive 认知图式)',
      'Prejudice (Negative Affect 负面情绪态度)',
      'Discrimination (Unjust Behavior 歧视行为)',
      'Superordinate Goals / Contact reduce bias'
    ], '#e8f4ef', C.teal)
  ),

  'psych-social-situations': () => svgWrap(560, 254, 'Social influence dynamics: ELM persuasion, compliance techniques, conformity, obedience, group dynamics, and bystander effect',
    txt(280, 18, 'Social Influence, Persuasion, Group Dynamics & Helping · 社会情境效应', C.ink, 11, 'middle', 700) +
    mbox(14, 30, 170, 98, [
      { t: 'Persuasion & Compliance', size: 9.8, weight: 700, color: C.amber },
      'ELM Central vs Peripheral',
      'Halo Effect 光环效应',
      'Foot-in-the-Door 登门槛',
      'Door-in-the-Face 留面子'
    ], '#fdf4e3', C.amber) +
    mbox(195, 30, 170, 98, [
      { t: 'Conformity & Obedience', size: 9.8, weight: 700, color: C.blue },
      'Normative vs Informational',
      'Asch Unanimity / Dissenter',
      'Milgram Legitimate Authority',
      'Cultural Collectivism/Indiv.'
    ], '#eef4fa', C.blue) +
    mbox(376, 30, 170, 98, [
      { t: 'Presence of Others · 他人在场', size: 9.8, weight: 700, color: C.teal },
      'Social Facilitation: Easy ↑',
      'Complex/Unfamiliar ↓',
      'Social Loafing 社会懈怠',
      'Deindividuation 去个性化'
    ], '#e8f4ef', C.teal) +
    mbox(14, 140, 260, 100, [
      { t: 'Group Decision Traps · 群体决策偏差', size: 10.1, weight: 700, color: C.purple },
      'Group Polarization 群体极化: Pre-existing view',
      'becomes MORE extreme after like-minded talk',
      'Groupthink 群体思维: Harmony overrides dissent'
    ], '#f4effa', C.purple) +
    mbox(286, 140, 260, 100, [
      { t: 'Helping & Prosocial · 利他与旁观者效应', size: 10.1, weight: 700, color: C.rust },
      'Bystander Effect: More witnesses → Less help',
      'Driven by Diffusion of Responsibility 责任分散',
      'Altruism · Social Reciprocity & Responsibility Norms'
    ], '#fbeee9', C.rust)
  ),

  'psych-psychodynamic-humanistic': () => svgWrap(560, 248, 'Psychodynamic unconscious id-ego-superego and defense mechanisms contrasted with Humanistic unconditional positive regard and self-actualization',
    mbox(14, 14, 260, 220, [
      { t: 'Psychodynamic Theory · 心理动力学', size: 10.2, weight: 700, color: C.purple },
      'Unconscious conflicts drive personality',
      '• Id 本我: Pleasure · Ego 自我: Reality',
      '• Superego 超我: Moral conscience ideals',
      { t: '8 Ego Defense Mechanisms · 防御机制', size: 9.7, weight: 700, color: C.rust },
      'Repression 压抑 · Denial 否认 · Projection 投射',
      'Displacement 转移 · Regression 退行',
      'Rationalization 合理化 · Reaction Formation',
      'Sublimation 升华 (Socially adaptive)',
      'Projective Tests (Low reliability & validity)'
    ], '#f4effa', C.purple) +
    mbox(286, 14, 260, 220, [
      { t: 'Humanistic Theory · 人本主义 (Rogers)', size: 10.2, weight: 700, color: C.teal },
      'People are inherently good & growth-oriented',
      '• Self-Actualization 自我实现: Fulfill potential',
      '• Self-Concept 自我概念: "Who am I?"',
      '• Congruence 一致性: Real Self ≈ Ideal Self',
      { t: 'Growth-Promoting Climate · 成长条件', size: 9.8, weight: 700, color: C.blue },
      '1. Unconditional Positive Regard 无条件积极关注',
      '2. Empathy 共情理解',
      '3. Genuineness 真诚一致',
      'Critique: Vague concepts, hard to test empirically'
    ], '#e8f4ef', C.teal)
  ),

  'psych-trait-social-cognitive': () => svgWrap(560, 250, 'Bandura Reciprocal Determinism triangle and Big Five OCEAN personality traits with objective personality inventories',
    txt(144, 19, 'Reciprocal Determinism · 交互决定论', C.ink, 10.6, 'middle', 700) +
    mbox(78, 30, 134, 42, [{ t: 'Personal / Cognitive', size: 9.8, weight: 700, color: C.purple }, 'Self-Efficacy & Beliefs'], '#f4effa', C.purple) +
    mbox(14, 132, 118, 44, [{ t: 'Behavior · 行为', size: 9.8, weight: 700, color: C.blue }, 'Actions & Choices'], '#eef4fa', C.blue) +
    mbox(154, 132, 122, 44, [{ t: 'Environment 环境', size: 9.8, weight: 700, color: C.teal }, 'Social Rewards/Context'], '#e8f4ef', C.teal) +
    arrow(114, 74, 78, 128, C.amber) + arrow(88, 128, 124, 74, C.amber) +
    arrow(174, 74, 210, 128, C.amber) + arrow(200, 128, 164, 74, C.amber) +
    arrow(134, 150, 152, 150, C.amber) + arrow(152, 160, 134, 160, C.amber) +
    mbox(14, 188, 262, 48, [
      { t: 'Self-Concept & Self-Efficacy (Bandura)', size: 9.8, weight: 700, color: C.amber },
      'Self-Efficacy = Belief in one’s ability to succeed'
    ], '#fdf4e3', C.amber) +
    mbox(290, 14, 256, 222, [
      { t: 'Big Five Trait Model (OCEAN) · 大五人格', size: 10.2, weight: 700, color: C.blue },
      'O · Openness 开放性 (Imaginative ↔ Routine)',
      'C · Conscientiousness 尽责性 (Organized ↔ Careless)',
      'E · Extraversion 外向性 (Sociable ↔ Reserved)',
      'A · Agreeableness 宜人性 (Trusting ↔ Suspicious)',
      'N · Neuroticism / Emotional Stability 神经质',
      { t: 'Trait Measurement · 特质测量', size: 9.8, weight: 700, color: C.teal },
      'Factor Analysis identifies core clusters',
      'Objective Inventories (Likert) > Projective Tests',
      'High reliability & cross-cultural stability'
    ], '#eef4fa', C.blue)
  ),

  'psych-motivation-arousal': () => svgWrap(560, 256, 'Yerkes-Dodson arousal-performance inverted-U curve plus drive-reduction, incentive, self-determination and Lewin conflict types',
    axes(54, 34, 294, 174, 'Performance', 'Arousal Level (Low → High)') +
    // Difficult task peaks left (x=136)
    `<path d="M62 168 Q136 28 228 168" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    // Easy task peaks right (x=218)
    `<path d="M126 168 Q218 28 290 156" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
    pt(142, 98, 'Difficult Task', -6, -12, C.rust, 'end') +
    pt(214, 96, 'Simple Task', 8, -10, C.teal) +
    txt(176, 44, 'Yerkes-Dodson Law', C.ink, 10, 'middle', 700) +
    mbox(312, 20, 234, 114, [
      { t: 'Motivation Theories · 动机核心理论', size: 10, weight: 700, color: C.blue },
      'Drive-Reduction: Need → Drive → Balance',
      'Arousal Theory: Seek optimal stimulation',
      'SDT: Autonomy, Competence, Relatedness',
      'Intrinsic 内在 > Extrinsic (Overjustification)'
    ], '#eef4fa', C.blue) +
    mbox(312, 144, 234, 100, [
      { t: 'Lewin Conflict Types · 动机冲突', size: 10, weight: 700, color: C.purple },
      'Approach-Approach 双趋 (两好选一)',
      'Avoidance-Avoidance 双避 (两害择轻)',
      'Approach-Avoidance 趋避 (一事兼具利弊)',
      'Hunger: Ghrelin ↑ · Leptin ↑ satiety'
    ], '#f4effa', C.purple) +
    mbox(14, 212, 286, 32, [
      { t: 'Sensation-Seeking: Thrill seekers prefer higher arousal.', size: 9.1, weight: 600, color: C.ink }
    ], '#fdf4e3', C.amber)
  ),

  'psych-emotion-theories': () => svgWrap(560, 254, 'Comparison of sequential physiological-first, simultaneous processing, cognitive-labeling appraisal, and facial-feedback emotion models',
    txt(280, 19, 'Emotion Processing Pathways (2024+ CED Models) · 情绪通路对比', C.ink, 11.2, 'middle', 700) +
    mbox(14, 32, 532, 42, [
      { t: '1. Physiological-First Pathway · 生理唤醒先行模型', size: 9.9, weight: 700, color: C.blue },
      'Event (Bear)  →  Physiological Arousal (Heart races)  →  Conscious Emotion ("I feel afraid")'
    ], '#eef4fa', C.blue) +
    mbox(14, 82, 532, 42, [
      { t: '2. Simultaneous Processing Pathway · 生理与情绪同步模型', size: 9.9, weight: 700, color: C.teal },
      'Event (Bear)  →  Brain routes SIMULTANEOUS signals  →  Bodily Arousal + Conscious Emotion together'
    ], '#e8f4ef', C.teal) +
    mbox(14, 132, 532, 44, [
      { t: '3. Cognitive-Labeling / Appraisal Pathway · 认知标签评估模型', size: 9.9, weight: 700, color: C.purple },
      'Event  →  Arousal + Cognitive Appraisal ("Danger!")  →  Emotion (Explains Spillover Effect 情绪溢出)'
    ], '#f4effa', C.purple) +
    mbox(14, 186, 260, 56, [
      { t: 'Facial Feedback Hypothesis 面部反馈', size: 9.8, weight: 700, color: C.amber },
      'Expressions → Emotion (Mixed replications!)'
    ], '#fdf4e3', C.amber) +
    mbox(286, 186, 260, 56, [
      { t: 'Display Rules & Broaden-and-Build', size: 9.8, weight: 700, color: C.rust },
      'Culture sets display; Positive mood broadens thought'
    ], '#fbeee9', C.rust)
  ),

  // === UNIT 5: MENTAL AND PHYSICAL HEALTH ===
  'psych-stress-gas': () => svgWrap(560, 256, 'Selye General Adaptation Syndrome three phases (Alarm, Resistance, Exhaustion) plus HPA axis and coping strategies',
    axes(66, 36, 344, 174, 'Resistance to Stress', 'Time Under Stressor') +
    // Baseline dashed line at y=118
    `<line x1="66" y1="118" x2="340" y2="118" stroke="${C.slate}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    txt(60, 122, 'Normal', C.slate, 9.2, 'end') +
    // GAS curve: baseline -> alarm dip -> resistance high plateau -> exhaustion drop
    `<path d="M68 118 L92 138 L128 66 L252 68 L328 164" fill="none" stroke="${C.rust}" stroke-width="2.6"/>` +
    `<line x1="112" y1="40" x2="112" y2="174" stroke="${C.grid}" stroke-width="1.4"/>` +
    `<line x1="254" y1="40" x2="254" y2="174" stroke="${C.grid}" stroke-width="1.4"/>` +
    txt(90, 52, '1. Alarm', C.amber, 9.5, 'middle', 700) +
    txt(183, 52, '2. Resistance', C.teal, 9.5, 'middle', 700) +
    txt(296, 52, '3. Exhaustion', C.rust, 9.5, 'middle', 700) +
    txt(92, 154, 'Shock', C.amber, 8.8, 'middle') +
    txt(183, 86, 'Cortisol & Coping', C.teal, 8.8, 'middle') +
    txt(266, 158, 'Illness Risk ↑', C.rust, 8.8, 'middle') +
    mbox(360, 20, 186, 108, [
      { t: 'Stress Physiology · 生理机制', size: 10, weight: 700, color: C.blue },
      'Eustress (良性) vs Distress',
      'Sympathetic: Epinephrine',
      'HPA Axis: Cortisol 皮质醇',
      'Chronic stress suppresses',
      'immune system & heart'
    ], '#eef4fa', C.blue) +
    mbox(360, 138, 186, 104, [
      { t: 'Coping Strategies · 应对方式', size: 10, weight: 700, color: C.teal },
      'Problem-Focused: Fix source',
      '(when controllable 可控)',
      'Emotion-Focused: Soothe',
      '(when uncontrollable 不可控)',
      'Tend-and-Befriend 照料结盟'
    ], '#e8f4ef', C.teal) +
    mbox(14, 212, 334, 30, [
      { t: 'Adverse Childhood Experiences (ACEs) raise lifelong health risks.', size: 9.2, weight: 600, color: C.ink }
    ], '#fdf4e3', C.amber)
  ),

  'psych-positive-psychology': () => svgWrap(560, 244, 'Positive psychology pillars: subjective well-being, gratitude, signature strengths, resilience, and posttraumatic growth',
    txt(280, 19, 'Positive Psychology & Subjective Well-Being · 积极心理学框架', C.ink, 11.2, 'middle', 700) +
    mbox(14, 34, 170, 94, [
      { t: 'Positive Emotions', size: 10.2, weight: 700, color: C.teal },
      'Subjective Well-Being',
      'Gratitude 感恩练习',
      'Broaden-and-Build 拓展建构'
    ], '#e8f4ef', C.teal) +
    mbox(195, 34, 170, 94, [
      { t: 'Character Strengths', size: 10.2, weight: 700, color: C.blue },
      '6 Virtues & 24 Strengths',
      'Wisdom · Courage · Humanity',
      'Justice · Temperance · Transc.'
    ], '#eef4fa', C.blue) +
    mbox(376, 34, 170, 94, [
      { t: 'Resilience & Growth', size: 10.2, weight: 700, color: C.purple },
      'Posttraumatic Growth 创伤后成长',
      'Optimistic Explanatory Style',
      'Social Support & Meaning'
    ], '#f4effa', C.purple) +
    mbox(14, 144, 532, 84, [
      { t: 'Scientific Focus of Positive Psychology · 考纲核心辨析', size: 10.2, weight: 700, color: C.amber },
      'Positive psychology complements—does NOT replace—clinical psychology; it empirically studies optimal',
      'functioning, flow, gratitude, mindfulness, and resilience rather than merely "ignoring negative emotions."'
    ], '#fdf4e3', C.amber)
  ),

  'psych-biopsychosocial-dsm': () => svgWrap(560, 250, 'Biopsychosocial model, diathesis-stress interaction, and DSM-5-TR / ICD classification principles',
    txt(280, 19, 'Biopsychosocial & Diathesis-Stress Models + DSM-5-TR · 障碍解释与分类', C.ink, 11.2, 'middle', 700) +
    mbox(14, 34, 170, 76, [
      { t: 'Biological · 生物因素', size: 10, weight: 700, color: C.blue },
      'Genetics, Neurotransmitters,',
      'Brain structure, Epigenetics'
    ], '#eef4fa', C.blue) +
    mbox(195, 34, 170, 76, [
      { t: 'Psychological · 心理因素', size: 10, weight: 700, color: C.purple },
      'Maladaptive thoughts, Trauma,',
      'Learned patterns, Stress coping'
    ], '#f4effa', C.purple) +
    mbox(376, 34, 170, 76, [
      { t: 'Sociocultural · 社会文化', size: 10, weight: 700, color: C.teal },
      'Cultural norms, Poverty,',
      'Stigma, Social support'
    ], '#e8f4ef', C.teal) +
    arrow(99, 112, 230, 134, C.blue) + arrow(280, 112, 280, 134, C.purple) + arrow(461, 112, 330, 134, C.teal) +
    mbox(14, 138, 260, 98, [
      { t: 'Diathesis-Stress Model · 素质-压力模型', size: 10.1, weight: 700, color: C.rust },
      'Genetic/Bio Vulnerability (Diathesis)',
      '  × Environmental Stressor (Trigger)',
      '  → Disorder Expression 障碍发作',
      'Explains why identical twins can differ!'
    ], '#fbeee9', C.rust) +
    mbox(286, 138, 260, 98, [
      { t: 'DSM-5-TR / ICD · 诊断与伦理考量', size: 10.1, weight: 700, color: C.amber },
      'Criteria: Dysfunction, Distress, Deviance',
      'Standardizes diagnosis & guides treatment',
      'Watch: Diagnostic Labeling Stigma 污名化',
      'Consider cultural context & comorbidity 共病'
    ], '#fdf4e3', C.amber)
  ),

  'psych-disorder-categories': () => svgWrap(560, 256, 'Overview of major DSM-5-TR psychological disorder categories tested in AP Psychology CED',
    txt(280, 18, 'DSM-5-TR Major Categories of Psychological Disorders · 核心障碍分类', C.ink, 11.2, 'middle', 700) +
    mbox(14, 28, 172, 102, [
      { t: 'Anxiety (+Culture-Bound)', size: 9.7, weight: 700, color: C.amber },
      'Phobia · Panic · GAD · Agoraph.',
      'Social Anx. · Taijin Kyofusho',
      'Ataque de Nervios 文化综合征',
      '(Separate from OCD & PTSD!)'
    ], '#fdf4e3', C.amber) +
    mbox(194, 28, 172, 102, [
      { t: 'Depressive & Bipolar', size: 9.9, weight: 700, color: C.blue },
      'MDD: ≥2 wks low mood/anhedonia',
      'Persistent Depressive Disorder',
      'Bipolar I: Mania + Depression',
      'Bipolar II: Hypomania + MDD'
    ], '#eef4fa', C.blue) +
    mbox(374, 28, 172, 102, [
      { t: 'Schizophrenia Spectrum', size: 9.9, weight: 700, color: C.purple },
      'Positive (+): Delusions 妄想,',
      '  Hallucinations 幻觉, Disorg.',
      'Negative (−): Flat affect, Avolition',
      'Dopamine hypothesis + genetics'
    ], '#f4effa', C.purple) +
    mbox(14, 140, 172, 102, [
      { t: 'Neurodevelopmental', size: 9.9, weight: 700, color: C.teal },
      'ADHD: Inattention / Hyperact.',
      'Autism Spectrum (ASD):',
      '  Social communication +',
      '  restricted/repetitive behaviors'
    ], '#e8f4ef', C.teal) +
    mbox(194, 140, 172, 102, [
      { t: 'OCD, Trauma, Dissoc, Eat.', size: 9.5, weight: 700, color: C.slate },
      'OCD & Hoarding (Obsess/Comp.)',
      'PTSD: Intrusion/Avoid/Arousal',
      'Dissociative Amnesia & DID',
      'Eating: Anorexia / Bulimia'
    ], '#f4f6f8', C.slate) +
    mbox(374, 140, 172, 102, [
      { t: 'Personality Disorders', size: 9.9, weight: 700, color: C.rust },
      'Cluster A (Odd): Paranoid/Schiz.',
      'Cluster B: Antisocial, Borderline,',
      '  Histrionic, Narcissistic',
      'Cluster C: Avoid., Depend., OCPD'
    ], '#fbeee9', C.rust)
  ),

  'psych-therapy-comparison': () => svgWrap(560, 256, 'Comparison of psychological therapies (CBT, Behavioral, Psychodynamic, Humanistic) and biomedical treatments (SSRIs, Antipsychotics, Mood Stabilizers, ECT/TMS)',
    txt(280, 18, 'Psychological Therapies vs Biomedical Treatments · 心理与生物疗法对比', C.ink, 11.2, 'middle', 700) +
    mbox(14, 28, 260, 114, [
      { t: 'Cognitive & Behavioral · 认知行为疗法', size: 10.1, weight: 700, color: C.teal },
      'CBT: Reframe maladaptive thoughts + behaviors',
      'Cognitive Triad · REBT · DBT · Group Therapy',
      'Exposure / Systematic Desensitization (Phobias)',
      'Applied Behavior Analysis · Hypnosis (Pain ✓, Mem ✕)'
    ], '#e8f4ef', C.teal) +
    mbox(286, 28, 260, 114, [
      { t: 'Psychodynamic & Humanistic · 领悟与人本', size: 10.1, weight: 700, color: C.purple },
      'Psychodynamic: Unconscious insight & free assoc.',
      'Person-Centered (Rogers): Active listening,',
      '  empathy & unconditional positive regard',
      'APA Ethics: Nonmaleficence · Fidelity · Respect'
    ], '#f4effa', C.purple) +
    mbox(14, 152, 344, 92, [
      { t: 'Biomedical Treatments · 生物医学疗法', size: 10.1, weight: 700, color: C.blue },
      'SSRIs (Antidepressants): Block 5-HT reuptake → MDD/OCD',
      'Antipsychotics: Dopamine antagonists → Schiz. (TD risk)',
      'Mood Stabilizers (Lithium): Bipolar · Benzos: GABA ↑',
      'Brain Stimulation: ECT (severe MDD) · TMS (magnetic)'
    ], '#eef4fa', C.blue) +
    mbox(368, 152, 178, 92, [
      { t: 'Evidence-Based Care', size: 10, weight: 700, color: C.amber },
      'Meta-Analysis proves therapy',
      'beats no treatment',
      'Therapeutic Alliance 治疗联盟',
      'Cultural Humility 文化谦逊'
    ], '#fdf4e3', C.amber)
  ),
};

// Exact quantitative & graphical stimulus figures referenced by item.figure in AP Psychology MCQs.
export function psychStimulusFigure(key) {
  switch (key) {
    case 'psych-fig-scatter-corr':
      return svgWrap(420, 232, 'Scatterplot showing a strong negative correlation (r = -0.82) between hours of sleep deprivation (0 to 12) and reaction accuracy percentage (40% to 100%).',
        axes(66, 32, 366, 182, 'Accuracy (%)', 'Sleep Deprivation (Hours)') +
        // y: 100%->44, 40%->176 (2.2 px per %); x: 0->76, 12->352 (23 px per hour)
        txt(60, 48, '100', C.ink, 9.6, 'end') + txt(60, 92, '80', C.ink, 9.6, 'end') +
        txt(60, 136, '60', C.ink, 9.6, 'end') + txt(60, 180, '40', C.ink, 9.6, 'end') +
        [0,3,6,9,12].map(h => txt(76 + h * 23, 196, String(h), C.ink, 9.6, 'middle')).join('') +
        // Trend line
        `<line x1="84" y1="54" x2="346" y2="168" stroke="${C.rust}" stroke-width="1.6" stroke-dasharray="5 3"/>` +
        // Scatter points around trend (exact Pearson r = -0.82)
        [[0.5,96],[1,83],[1.5,98],[2,76],[2.5,92],[3,70],[3.5,90],[4,83],[4.5,65],[5,87],[5.5,74],[6,60],[6.5,81],[7,71],[7.5,54],[8,78],[8.5,60],[9,50],[9.5,70],[10,48],[10.5,63],[11,45],[11.5,56],[11.8,43]].map(([h,acc]) =>
          `<circle cx="${(76 + h * 23).toFixed(1)}" cy="${(44 + (100 - acc) * 2.2).toFixed(1)}" r="3.3" fill="${C.blue}" stroke="#fff" stroke-width="1"/>`
        ).join('') +
        txt(348, 52, 'r = −0.82', C.rust, 11, 'end', 700),
        'lf-figure');

    case 'psych-fig-action-pot':
      return svgWrap(420, 232, 'Action potential graph with Point A at resting -70mV, Point B rising depolarization at -30mV, Point C peak at +40mV, and Point D hyperpolarization at -85mV.',
        axes(66, 32, 376, 186, 'Voltage (mV)', 'Time (ms)') +
        // +40->44, 0->88, -30->121, -55->144, -70->162, -85->176
        `<line x1="66" y1="144" x2="368" y2="144" stroke="${C.amber}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
        txt(60, 48, '+40', C.ink, 9.5, 'end') + txt(60, 92, '0', C.muted, 9.5, 'end') +
        txt(60, 147, '-55', C.amber, 9.3, 'end') + txt(60, 163, '-70', C.ink, 9.3, 'end') + txt(60, 178, '-85', C.purple, 9.1, 'end') +
        `<path d="M70 162 L126 162 L148 144 L184 44 L224 162 L248 175 C266 177, 286 164, 314 162 L366 162" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
        pt(98, 162, 'A', 0, -8, C.slate, 'middle') +
        pt(156.3, 121, 'B', -9, 4, C.teal, 'end') +
        pt(184, 44, 'C', 10, 4, C.rust) +
        pt(248, 175, 'D', 10, -4, C.purple) +
        txt(364, 138, 'Threshold', C.amber, 9.4, 'end', 650),
        'lf-figure');

    case 'psych-fig-serial-pos':
      return svgWrap(420, 232, 'Serial position curve comparing immediate recall (high primacy and high recency) vs 30-second delayed recall (high primacy, low recency).',
        axes(62, 32, 368, 182, '% Recalled', 'List Position (1 → 15)') +
        txt(56, 46, '100', C.ink, 9.5, 'end') + txt(56, 114, '50', C.ink, 9.5, 'end') + txt(56, 182, '0', C.ink, 9.5, 'end') +
        [1,5,10,15].map(p => txt(76 + (p - 1) * 20, 196, String(p), C.ink, 9.5, 'middle')).join('') +
        // Immediate recall
        `<path d="M76 58 C108 104, 146 146, 206 148 C272 150, 320 104, 356 64" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        // 30-sec delay recall
        `<path d="M76 64 C108 108, 146 150, 206 152 C268 154, 318 150, 356 146" fill="none" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
        pt(76, 58, 'Immediate', 10, -4, C.blue) +
        pt(356, 64, 'Recency', -8, -8, C.blue, 'end') +
        pt(356, 146, '30s Delay', -8, -8, C.rust, 'end'),
        'lf-figure');

    case 'psych-fig-iq-bell':
      return svgWrap(420, 232, 'Normal bell curve of IQ scores with mean 100 and standard deviation 15, showing tick marks at 55, 70, 85, 100, 115, 130, and 145.',
        axes(44, 32, 384, 178, 'Freq.', 'IQ Score (Mean = 100, SD = 15)') +
        `<path d="M168 178 L168 108 ${normalPath(168, 260, 178, 116, 214, 46).replace(/^M/, 'L')} L260 178 Z" fill="${C.blueFill}"/>` +
        `<path d="${normalPath(76, 352, 178, 116, 214, 46)}" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        `<line x1="214" y1="62" x2="214" y2="178" stroke="${C.ink}" stroke-width="1.2" stroke-dasharray="3 3"/>` +
        [[76,'55'],[122,'70'],[168,'85'],[214,'100'],[260,'115'],[306,'130'],[352,'145']].map(([x,lbl]) =>
          `<line x1="${x}" y1="174" x2="${x}" y2="181" stroke="${C.ink}" stroke-width="1.2"/>` +
          txt(x, 193, lbl, lbl === '100' ? C.ink : C.muted, 9.5, 'middle', lbl === '100' ? 700 : 600)
        ).join('') +
        txt(214, 134, '68%', C.blue, 10.5, 'middle', 700) +
        txt(214, 48, '95% between 70 and 130', C.teal, 9.8, 'middle', 700),
        'lf-figure');

    case 'psych-fig-schedules':
      return svgWrap(420, 232, 'Cumulative response curves for four partial reinforcement schedules: I (steep steady VR), II (high stair-step with pause FR), III (scalloped FI), and IV (moderate steady VI).',
        axes(60, 32, 368, 182, 'Cumulative Resp.', 'Time') +
        // I: VR steep straight + diagonal reinforcement hatch marks
        `<path d="M64 178 L168 44" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
        [[90,145],[124,101],[150,67]].map(([x,y]) => `<line x1="${x-3.5}" y1="${y-4.5}" x2="${x+4.5}" y2="${y+3.5}" stroke="${C.teal}" stroke-width="2"/>`).join('') +
        // II: FR step with pause + diagonal hatch marks at step completions
        `<path d="M64 178 L98 140 H114 L148 102 H164 L198 64 H214 L230 48" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        [[98,140],[148,102],[198,64]].map(([x,y]) => `<line x1="${x-3.5}" y1="${y-4.5}" x2="${x+4.5}" y2="${y+3.5}" stroke="${C.blue}" stroke-width="2"/>`).join('') +
        // IV: VI moderate steady + irregular-interval hatch marks
        `<path d="M64 178 L314 84" fill="none" stroke="${C.purple}" stroke-width="2.3"/>` +
        [[114,159],[204,125],[274,99]].map(([x,y]) => `<line x1="${x-3.5}" y1="${y-4.5}" x2="${x+4.5}" y2="${y+3.5}" stroke="${C.purple}" stroke-width="2"/>`).join('') +
        // III: FI scalloped + fixed-interval hatch marks at scallop peaks
        `<path d="M64 178 Q128 178 144 156 Q208 156 224 134 Q288 134 304 112" fill="none" stroke="${C.rust}" stroke-width="2.3"/>` +
        [[144,156],[224,134],[304,112]].map(([x,y]) => `<line x1="${x-3.5}" y1="${y-4.5}" x2="${x+4.5}" y2="${y+3.5}" stroke="${C.rust}" stroke-width="2"/>`).join('') +
        txt(174, 46, 'Curve I', C.teal, 10.4, 'start', 700) +
        txt(236, 52, 'Curve II', C.blue, 10.4, 'start', 700) +
        txt(320, 86, 'Curve IV', C.purple, 10.4, 'start', 700) +
        txt(310, 118, 'Curve III', C.rust, 10.4, 'start', 700),
        'lf-figure');

    case 'psych-fig-yerkes-dodson':
      return svgWrap(420, 232, 'Yerkes-Dodson Law showing Performance vs Arousal with Difficult Task peaking at low-moderate arousal and Simple Task peaking at high arousal.',
        axes(60, 32, 368, 182, 'Performance', 'Arousal Level (Low → High)') +
        `<path d="M74 176 Q160 20 264 176" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
        `<path d="M150 176 Q266 20 356 164" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
        pt(164, 98, 'Peak X (Difficult)', -8, -10, C.rust, 'end') +
        pt(262, 95, 'Peak Y (Simple)', 8, -10, C.teal) +
        txt(106, 196, 'Low', C.muted, 9.5, 'middle') +
        txt(214, 196, 'Moderate', C.muted, 9.5, 'middle') +
        txt(332, 196, 'High', C.muted, 9.5, 'middle'),
        'lf-figure');

    default:
      return '';
  }
}
