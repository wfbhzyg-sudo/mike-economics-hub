// Lightweight, zero-dependency LaTeX-to-W3C-MathML & inline economic notation renderer.
// CSP-safe ('self' only, no external CDN fonts or scripts), compatible with Chromium, Safari/WebKit, and Firefox.

const esc = value => String(value ?? '').replace(/[&<>"']/g, ch =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

const SYMBOLS = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', eta: 'η', theta: 'θ',
  kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ',
  phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Delta: 'Δ', Gamma: 'Γ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
  circ: '°', degree: '°',
  times: '×', div: '÷', cdot: '·', pm: '±', mp: '∓', ast: '∗', land: '∧', lor: '∨',
  approx: '≈', equiv: '≡', neq: '≠', ne: '≠', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  ll: '≪', gg: '≫', subset: '⊂', subseteq: '⊆', in: '∈', notin: '∉', propto: '∝',
  to: '→', rightarrow: '→', leftarrow: '←', leftrightarrow: '↔', rightleftharpoons: '⇌',
  longrightarrow: '⟶', longleftarrow: '⟵', longleftrightarrow: '⟷',
  Rightarrow: '⟹', Longrightarrow: '⟹', implies: '⟹', nRightarrow: '⇏', nrightarrow: '↛',
  Leftarrow: '⟸', Longleftarrow: '⟸',
  Leftrightarrow: '⟺', Longleftrightarrow: '⟺', iff: '⟺', mapsto: '↦',
  uparrow: '↑', downarrow: '↓', upuparrows: '↑↑', downdownarrows: '↓↓',
  infty: '∞', partial: '∂', nabla: '∇', forall: '∀', exists: '∃',
  dots: '…', ldots: '…', cdots: '⋯',
  sum: '∑', prod: '∏', int: '∫',
};

const OPERATORS = new Set([
  '+', '-', '−', '=', '≠', '<', '>', '≤', '≥', '≈', '≡', '±', '∓',
  '×', '÷', '·', '→', '←', '↔', '⇌', '⟶', '⟵', '⟷', '⟹', '⟸', '⟺', '↦',
  '↑', '↓', '↑↑', '↓↓', '⊂', '⊆', '∈', '∝', ',', ';', ':', '!', '?', '/', '|', '‖',
]);

const SPACES = {
  quad: '1em',
  qquad: '1.8em',
  ';': '0.28em',
  ':': '0.22em',
  ',': '0.17em',
  ' ': '0.25em',
};

// Multi-letter economic symbols rendered as upright/roman variable tokens rather than split single letters.
const ECON_IDENTS = new Set([
  'PED','PES','XED','YED','MPC','MPS','APC','APS',
  'TR','TC','TFC','TVC','TB','TNB','TP','TU','MU',
  'MR','MC','AR','ATC','AVC','AFC','LRATC','LRTC','MES',
  'MP','AP','MPL','MPK','APL','MRP','MRPL','MRPK','VMP','VMPL','MFC','MRC',
  'MSB','MPB','MEB','MSC','MEC','CS','PS','TS','DWL','WTP','WTA','OC',
  'GDP','NGDP','RGDP','CPI','PPI','NRU','LF','LFPR','UR','Pop','YD',
  'AD','AS','SRAS','LRAS','SRPC','LRPC','PPC','APF',
  'MD','MS','MB','RR','ER','RRR','rr','IOR','IORB','DR','FFR','OMO',
  'SLF','DLF','QLF','NCI','CA','CFA','BOP','NX','Xn',
  'HDI','GNI','NMW','FOP','MNC','MNCs','PC','EC','SC','PB','EB','SB','FC','VC','VAT','GST',
  'ATR','Gini','Area','Tax','Rev','Profit','Loss','Income','Wealth',
  'max','min','Max','Min',
  // AP Chemistry upright symbols & units
  'pH','pOH','pKa','pKb','pKw','Ka','Kb','Kw','Ksp','Kp','Kc','Keq','EMF','STP',
  'VSEPR','IMF','IMFs','PES','IE','EN','EA','BE','KE','PE','RMS','Rate','rate',
  'mol','atm','torr','mmHg','cal','kcal','kJ','nm','pm','amu','aq','ln','log','exp',
  // AP Psychology upright symbols
  'CNS','PNS','ANS','SNS','PSNS','LTP','REM','NREM','EEG','fMRI','PET','CT','MRI',
  'IQ','SD','SEM','df','APA','IRB','DSM','OCD','PTSD','MDD','GAD','ADHD','ASD',
  'CBT','ECT','TMS','SSRI','SSRIs','GAS','UCS','UCR','CS','CR','NS','STM','LTM','WM','JND','SDT','IV','DV','AAQ','EBQ',
  // AP Environmental Science upright symbols
  'GPP','NPP','BOD','DO','TFR','CBR','CDR','IMR','RLF','RNI','ZPG',
  'CFC','CFCs','HCFC','HFC','NOx','SOx','VOC','VOCs','PAN','PANs','PM','AQI',
  'POP','POPs','PCB','PCBs','DDT','BPA','PFAS','LD50','ED50','IPM','GMO','GMOs',
  'CAFO','CAFOs','MSW','EIS','EPA','CITES','ESA','CERCLA','RCRA','CAA','CWA','SDWA',
  'NAAQS','LEED','PV','CHP','EROI','kWh','MW','GW','ppm','ppb','ppt','ha',
]);

function readBraced(src, pos) {
  while (pos < src.length && src[pos] === ' ') pos++;
  if (src[pos] !== '{') {
    if (src[pos] === '\\') {
      let end = pos + 1;
      if (end < src.length && /[A-Za-z]/.test(src[end])) {
        while (end < src.length && /[A-Za-z]/.test(src[end])) end++;
      } else if (end < src.length) {
        end++;
      }
      return [src.slice(pos, end), end];
    }
    return [src[pos] || '', Math.min(src.length, pos + 1)];
  }
  let depth = 0, i = pos;
  for (; i < src.length; i++) {
    if (src[i] === '\\') { i++; continue; }
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) return [src.slice(pos + 1, i), i + 1];
    }
  }
  return [src.slice(pos + 1), src.length];
}

function tokenizeAndBuild(src) {
  let nodes = [];
  const leftStack = [];
  let i = 0;

  const pushAtom = html => { nodes.push(html); };

  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) { i++; continue; }

    // Subscript / Superscript attachment to previous atom
    if ((ch === '_' || ch === '^') && nodes.length > 0) {
      const base = nodes.pop();
      let sub = null, sup = null;
      while (i < src.length && (src[i] === '_' || src[i] === '^')) {
        const kind = src[i];
        const [arg, nextPos] = readBraced(src, i + 1);
        i = nextPos;
        if (kind === '_') sub = parseGroup(arg);
        else sup = parseGroup(arg);
        while (i < src.length && src[i] === ' ') i++;
      }
      const isBigOp = base === '<mo>∑</mo>' || base === '<mo>∏</mo>' || base.startsWith('<munder accentunder="true">');
      if (sub !== null && sup !== null) {
        pushAtom(isBigOp ? `<munderover>${base}${sub}${sup}</munderover>` : `<msubsup>${base}${sub}${sup}</msubsup>`);
      } else if (sub !== null) {
        pushAtom(isBigOp ? `<munder>${base}${sub}</munder>` : `<msub>${base}${sub}</msub>`);
      } else if (sup !== null) {
        pushAtom(isBigOp ? `<mover>${base}${sup}</mover>` : `<msup>${base}${sup}</msup>`);
      }
      continue;
    }

    if (ch === '{') {
      const [inner, nextPos] = readBraced(src, i);
      i = nextPos;
      pushAtom(parseGroup(inner));
      continue;
    }

    if (ch === '\\') {
      const next = src[i + 1] || '';
      // Escaped literal punctuation: \%, \$, \&, \_, \{, \}
      if (['%', '$', '&', '_', '{', '}'].includes(next)) {
        const tag = next === '%' || next === '$' ? 'mo' : 'mtext';
        pushAtom(`<${tag}>${esc(next)}</${tag}>`);
        i += 2;
        continue;
      }
      if (Object.hasOwn(SPACES, next)) {
        pushAtom(`<mspace width="${SPACES[next]}"/>`);
        i += 2;
        continue;
      }
      if (next === '!') {
        i += 2;
        continue;
      }
      let end = i + 1;
      while (end < src.length && /[A-Za-z]/.test(src[end])) end++;
      const cmd = src.slice(i + 1, end);
      i = end;

      if (cmd === 'not') {
        while (i < src.length && src[i] === ' ') i++;
        let negSym = '≠';
        if (src[i] === '=') {
          negSym = '≠';
          i++;
        } else if (src[i] === '\\') {
          let ne = i + 1;
          while (ne < src.length && /[A-Za-z]/.test(src[ne])) ne++;
          const ncmd = src.slice(i + 1, ne);
          i = ne;
          if (['Rightarrow', 'Longrightarrow', 'implies'].includes(ncmd)) negSym = '⇏';
          else if (['rightarrow', 'longrightarrow', 'to'].includes(ncmd)) negSym = '↛';
          else if (ncmd === 'in') negSym = '∉';
          else if (ncmd === 'equiv') negSym = '≢';
        }
        const isNegArrow = negSym === '⇏' || negSym === '↛';
        pushAtom(isNegArrow
          ? `<mspace width="0.24em"/><mo lspace="0em" rspace="0em">${negSym}</mo><mspace width="0.24em"/>`
          : `<mo>${negSym}</mo>`);
        continue;
      }
      if (cmd === 'begin') {
        const [env, p1] = readBraced(src, i);
        const endToken = `\\end{${env}}`;
        const endIdx = src.indexOf(endToken, p1);
        if (endIdx !== -1 && (env === 'cases' || env === 'aligned' || env === 'matrix')) {
          const body = src.slice(p1, endIdx);
          i = endIdx + endToken.length;
          const rows = body.split(/\\\\/).map(r => r.trim()).filter(Boolean).map(row => {
            const cells = row.split(/(?<!\\)&/).map(c => `<mtd>${parseGroup(c.trim())}</mtd>`).join('');
            return `<mtr>${cells}</mtr>`;
          }).join('');
          const table = `<mtable columnalign="left" rowspacing="0.25em" columnspacing="0.8em">${rows}</mtable>`;
          pushAtom(env === 'cases'
            ? `<mrow><mo stretchy="true" form="prefix" lspace="0.06em" rspace="0.16em">{</mo>${table}</mrow>`
            : table);
          continue;
        }
        i = p1;
        continue;
      }
      if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
        const [num, p1] = readBraced(src, i);
        const [den, p2] = readBraced(src, p1);
        i = p2;
        const mfrac = `<mfrac>${parseGroup(num)}${parseGroup(den)}</mfrac>`;
        pushAtom(cmd === 'dfrac' ? `<mstyle displaystyle="true">${mfrac}</mstyle>` :
                 cmd === 'tfrac' ? `<mstyle displaystyle="false">${mfrac}</mstyle>` : mfrac);
        continue;
      }
      if (cmd === 'sqrt') {
        const [rad, p1] = readBraced(src, i);
        i = p1;
        pushAtom(`<msqrt>${parseGroup(rad)}</msqrt>`);
        continue;
      }
      if (cmd === 'bar' || cmd === 'overline') {
        const [inner, p1] = readBraced(src, i);
        i = p1;
        pushAtom(`<mover accent="true">${parseGroup(inner)}<mo>¯</mo></mover>`);
        continue;
      }
      if (cmd === 'underbrace') {
        const [inner, p1] = readBraced(src, i);
        i = p1;
        pushAtom(`<munder accentunder="true">${parseGroup(inner)}<mo stretchy="true">⏟</mo></munder>`);
        continue;
      }
      if (cmd === 'overset' || cmd === 'underset') {
        const [annot, p1] = readBraced(src, i);
        const [base, p2] = readBraced(src, p1);
        i = p2;
        const tag = cmd === 'overset' ? 'mover' : 'munder';
        pushAtom(`<${tag}>${parseGroup(base)}<mstyle mathsize="75%">${parseGroup(annot)}</mstyle></${tag}>`);
        continue;
      }
      if (cmd === 'xrightarrow' || cmd === 'xleftarrow') {
        // Optional subscript [...] skipped cleanly if present
        while (i < src.length && src[i] === ' ') i++;
        let below = '';
        if (src[i] === '[') {
          const close = src.indexOf(']', i + 1);
          if (close > i) { below = src.slice(i + 1, close); i = close + 1; }
        }
        const [above, p1] = readBraced(src, i);
        i = p1;
        const arr = cmd === 'xleftarrow' ? '⟵' : '⟶';
        const aboveNode = `<mstyle mathsize="75%">${parseGroup(above)}</mstyle>`;
        const core = below
          ? `<munderover><mo stretchy="true">${arr}</mo><mstyle mathsize="75%">${parseGroup(below)}</mstyle>${aboveNode}</munderover>`
          : `<mover><mo stretchy="true">${arr}</mo>${aboveNode}</mover>`;
        pushAtom(`<mspace width="0.24em"/>${core}<mspace width="0.24em"/>`);
        continue;
      }
      if (cmd === 'text' || cmd === 'textrm' || cmd === 'textbf') {
        const [txt, p1] = readBraced(src, i);
        i = p1;
        const weight = cmd === 'textbf' ? ' style="font-weight:700"' : '';
        // Unescape LaTeX punctuation/spaces inside \text{...} and turn -- into en-dash while preserving edge spaces.
        const unescaped = txt.replace(/\\([&%$_#{} ])/g, '$1').replace(/--/g, '–');
        const preserved = unescaped.replace(/^ +| +$/g, m => '\u00A0'.repeat(m.length));
        pushAtom(`<mtext${weight}>${esc(preserved)}</mtext>`);
        continue;
      }
      if (cmd === 'mathrm' || cmd === 'operatorname') {
        const [txt, p1] = readBraced(src, i);
        i = p1;
        if (/[\\^_{}]/.test(txt)) {
          pushAtom(`<mstyle mathvariant="normal">${parseGroup(txt)}</mstyle>`);
        } else {
          pushAtom(`<mi mathvariant="normal">${esc(txt)}</mi>`);
        }
        continue;
      }
      if (cmd === 'mathbf') {
        const [txt, p1] = readBraced(src, i);
        i = p1;
        if (/[\\^_{}]/.test(txt)) {
          pushAtom(`<mstyle mathvariant="bold">${parseGroup(txt)}</mstyle>`);
        } else {
          pushAtom(`<mi mathvariant="bold">${esc(txt)}</mi>`);
        }
        continue;
      }
      if (cmd === 'left' || cmd === 'right') {
        while (i < src.length && src[i] === ' ') i++;
        let delim = src[i] || '';
        if (delim === '\\') {
          const d2 = src[i + 1] || '';
          if (d2 === '{' || d2 === '}' || d2 === '|') { delim = d2; i += 2; }
          else {
            let de = i + 1;
            while (de < src.length && /[A-Za-z]/.test(src[de])) de++;
            const dcmd = src.slice(i + 1, de);
            delim = dcmd === 'lvert' || dcmd === 'rvert' ? '|' : dcmd === 'lVert' || dcmd === 'rVert' ? '‖' : '';
            i = de;
          }
        } else {
          i++;
        }
        if (cmd === 'left') {
          leftStack.push({outerNodes: nodes, openDelim: delim});
          nodes = [];
        } else {
          const openTag = leftStack.length && leftStack.at(-1).openDelim && leftStack.at(-1).openDelim !== '.'
            ? `<mo stretchy="true" form="prefix" lspace="0.04em" rspace="0.05em">${esc(leftStack.at(-1).openDelim)}</mo>` : '';
          const closeTag = delim && delim !== '.'
            ? `<mo stretchy="true" form="postfix" lspace="0.05em" rspace="0.04em">${esc(delim)}</mo>` : '';
          const inner = `<mrow>${openTag}${nodes.join('')}${closeTag}</mrow>`;
          if (leftStack.length) {
            const frame = leftStack.pop();
            nodes = frame.outerNodes;
            pushAtom(inner);
          } else if (closeTag) {
            pushAtom(closeTag);
          }
        }
        continue;
      }
      if (Object.hasOwn(SPACES, cmd)) {
        pushAtom(`<mspace width="${SPACES[cmd]}"/>`);
        continue;
      }
      if (Object.hasOwn(SYMBOLS, cmd)) {
        const sym = SYMBOLS[cmd];
        const isUpperGreek = /^[Α-Ω]$/.test(sym);
        const isLowerGreek = /^[α-ω]$/.test(sym);
        const nonStretchy = ['↑', '↓', '↑↑', '↓↓'].includes(sym) ? ' stretchy="false"' : '';
        const isArrow = ['→', '←', '↔', '⇌', '⟶', '⟵', '⟷', '⟹', '⟸', '⟺', '↦', '⇏', '↛'].includes(sym);
        if (isUpperGreek) pushAtom(`<mi mathvariant="normal">${sym}</mi>`);
        else if (isLowerGreek) pushAtom(`<mi>${sym}</mi>`);
        else if (isArrow) pushAtom(`<mspace width="0.24em"/><mo lspace="0em" rspace="0em">${esc(sym)}</mo><mspace width="0.24em"/>`);
        else pushAtom(`<mo${nonStretchy}>${esc(sym)}</mo>`);
        continue;
      }
      if (cmd) {
        pushAtom(`<mi mathvariant="normal">${esc(cmd)}</mi>`);
      }
      continue;
    }

    // Numbers (including decimals like 0.5, 1,000, 100)
    if (/\d/.test(ch)) {
      let end = i;
      while (end < src.length && (/\d/.test(src[end]) || ((src[end] === '.' || src[end] === ',') && /\d/.test(src[end + 1] || '')))) end++;
      pushAtom(`<mn>${esc(src.slice(i, end))}</mn>`);
      i = end;
      continue;
    }

    // ASCII Letters / Economic Identifiers
    if (/[A-Za-z]/.test(ch)) {
      let end = i;
      while (end < src.length && /[A-Za-z]/.test(src[end])) end++;
      const word = src.slice(i, end);
      i = end;
      if (word.length === 1) {
        pushAtom(`<mi>${esc(word)}</mi>`);
      } else if (ECON_IDENTS.has(word) || /^[A-Z0-9]{2,6}$/.test(word)) {
        pushAtom(`<mi mathvariant="normal">${esc(word)}</mi>`);
      } else {
        // Multi-letter word such as "Import", "Slope", "or", "and"
        pushAtom(`<mi mathvariant="normal">${esc(word)}</mi>`);
      }
      continue;
    }

    // Brackets & fences (plain brackets without \left/\right stay normal text height)
    if ('()[]'.includes(ch)) {
      pushAtom(`<mo stretchy="false">${esc(ch)}</mo>`);
      i++;
      continue;
    }

    // Minus sign normalization
    if (ch === '-') {
      pushAtom('<mo>−</mo>');
      i++;
      continue;
    }

    // Currency or percent or operators
    if (ch === '$' || ch === '€' || ch === '¥' || ch === '£' || ch === '%') {
      pushAtom(`<mo>${esc(ch)}</mo>`);
      i++;
      continue;
    }

    if (ch === '|' || ch === '‖') {
      pushAtom(`<mo stretchy="false" lspace="0.06em" rspace="0.06em">${esc(ch)}</mo>`);
      i++;
      continue;
    }

    if (OPERATORS.has(ch)) {
      const nonStretchy = ['↑', '↓', '/'].includes(ch) ? ' stretchy="false"' : '';
      pushAtom(`<mo${nonStretchy}>${esc(ch)}</mo>`);
      i++;
      continue;
    }

    // CJK or Unicode text run (e.g., ①, ②, 中文注释)
    if (ch.charCodeAt(0) > 127) {
      let end = i;
      while (end < src.length && src.charCodeAt(end) > 127 && !OPERATORS.has(src[end]) && !'{}()[]_^\\'.includes(src[end])) {
        end++;
      }
      if (end > i) {
        pushAtom(`<mtext>${esc(src.slice(i, end))}</mtext>`);
        i = end;
        continue;
      }
    }

    pushAtom(`<mo>${esc(ch)}</mo>`);
    i++;
  }

  while (leftStack.length) {
    const frame = leftStack.pop();
    const openTag = frame.openDelim && frame.openDelim !== '.'
      ? `<mo stretchy="true" form="prefix" lspace="0.04em" rspace="0.05em">${esc(frame.openDelim)}</mo>` : '';
    const inner = `<mrow>${openTag}${nodes.join('')}</mrow>`;
    nodes = frame.outerNodes;
    nodes.push(inner);
  }
  return nodes;
}

function parseGroup(src) {
  const nodes = tokenizeAndBuild(src);
  if (nodes.length === 0) return '<mrow></mrow>';
  if (nodes.length === 1) return nodes[0];
  return `<mrow>${nodes.join('')}</mrow>`;
}

export function renderLatex(tex, {display = true} = {}) {
  const clean = String(tex ?? '').trim();
  if (!clean) return '';
  const body = parseGroup(clean);
  return `<math xmlns="http://www.w3.org/1998/Math/MathML"${display ? ' display="block"' : ''} class="${display ? 'lf-math-display' : 'lf-math-inline'}">${body}</math>`;
}

// Convert fallback plain `expr` string into clean LaTeX segments if `f.latex` is absent.
export function fallbackExprToLatexList(expr) {
  const raw = String(expr ?? '').trim();
  if (!raw) return [];
  return raw.split(/\s*[｜‖]\s*/).filter(Boolean).map(seg =>
    seg
      .replace(/½/g, '\\frac{1}{2}')
      .replace(/×/g, '\\times ')
      .replace(/÷/g, '\\div ')
      .replace(/−/g, '-')
      .replace(/≤/g, '\\le ')
      .replace(/≥/g, '\\ge ')
      .replace(/≠/g, '\\ne ')
      .replace(/≈/g, '\\approx ')
      .replace(/≡/g, '\\equiv ')
      .replace(/⟺|⇔|↔/g, '\\Longleftrightarrow ')
      .replace(/⟹|⇒/g, '\\Longrightarrow ')
      .replace(/→/g, '\\rightarrow ')
      .replace(/⟷/g, '\\longleftrightarrow ')
      .replace(/↑↑/g, '\\upuparrows ')
      .replace(/↓↓/g, '\\downdownarrows ')
      .replace(/↑/g, '\\uparrow ')
      .replace(/↓/g, '\\downarrow ')
      .replace(/∑|Σ/g, '\\sum ')
      .replace(/Δ/g, '\\Delta ')
      .replace(/π/g, '\\pi ')
      .replace(/∞/g, '\\infty ')
      .replace(/%/g, '\\%')
      .replace(/\$/g, '\\$')
      .replace(/_([A-Za-z0-9+-]{2,})/g, '_{$1}')
  );
}

// Format prose (notes, mechanisms, pitfalls, steps, MCQ explanations):
// 1) Safely escapes HTML (with optional primary-term bold/underline highlight)
// 2) Renders explicit \( ... \) inline LaTeX via <math> and **...** bold spans
// 3) Converts subscript/superscript tokens like MU_X, [A]_eq, [Cl₂]^(1/2), e^(−kt), 10^(−0.300), M^(1−3), K^n into clean typographic <var>/<sub>/<sup>!
const SUB_TOKEN_RE = /\*\*([^*\n]+)\*\*|\\\((.+?)\\\)|(\[[^\]\n]+\]|\([^()\n]{1,18}\))(?=[_^])(?:_(?:\{([^}]+)\}|\(([^)]+)\)|([A-Za-z0-9\u4e00-\u9fff+−-]+)))?(?:\^(?:\{([^}]+)\}|\(([^)]+)\)|([A-Za-z0-9Α-Ωα-ωΔ+−-]+)))?|([0-9]+(?:\.[0-9]+)?)\^(?:\{([^}]+)\}|\(([^)]+)\)|([A-Za-z0-9Α-Ωα-ωΔ+−-]+))|([A-Za-zΑ-Ωα-ωΔπ′°]+)_\{([^}]+)\}|([A-Za-zΑ-Ωα-ωΔπ′°]+)_\(([^)]+)\)|([A-Za-zΑ-Ωα-ωΔπ′°]+)_([A-Za-z0-9\u4e00-\u9fff]+(?:_[A-Za-z0-9\u4e00-\u9fff]+)*)(?:\^(?:\{([^}]+)\}|\(([^)]+)\)|([A-Za-z0-9Α-Ωα-ωΔ+−-]+)))?|([A-Za-zΑ-Ωα-ωΔπ′°]+)\^(?:\{([^}]+)\}|\(([^)]+)\)|([A-Za-z0-9Α-Ωα-ωΔ+−-]+))/g;

function renderProseSegment(seg) {
  let out = '', last = 0;
  for (const m of seg.matchAll(SUB_TOKEN_RE)) {
    // Bracketed group [3] with neither sub nor sup is just normal bracketed text — emit as plain escaped text!
    if (m[3] !== undefined && m[4] === undefined && m[5] === undefined && m[6] === undefined && m[7] === undefined && m[8] === undefined && m[9] === undefined) {
      continue;
    }
    out += esc(seg.slice(last, m.index));
    if (m[1] !== undefined) {
      out += `<strong>${renderProseSegment(m[1])}</strong>`;
    } else if (m[2] !== undefined) {
      out += renderLatex(m[2], {display: false});
    } else if (m[3] !== undefined) {
      const sub = m[4] ?? m[5] ?? m[6];
      const sup = m[7] ?? m[8] ?? m[9];
      out += `<span class="lf-sym">${esc(m[3])}${sub ? `<sub>${esc(sub)}</sub>` : ''}${sup ? `<sup>${esc(sup)}</sup>` : ''}</span>`;
    } else if (m[10] !== undefined) {
      const sup = m[11] ?? m[12] ?? m[13];
      out += `<span class="lf-sym">${esc(m[10])}<sup>${esc(sup)}</sup></span>`;
    } else if (m[14] !== undefined) {
      out += `<span class="lf-sym"><var>${esc(m[14])}</var><sub>${esc(m[15])}</sub></span>`;
    } else if (m[16] !== undefined) {
      out += `<span class="lf-sym"><var>${esc(m[16])}</var><sub>${esc(m[17])}</sub></span>`;
    } else if (m[18] !== undefined) {
      const sup = m[20] ?? m[21] ?? m[22];
      out += `<span class="lf-sym"><var>${esc(m[18])}</var><sub>${esc(m[19].replace(/_/g, ' '))}</sub>${sup ? `<sup>${esc(sup)}</sup>` : ''}</span>`;
    } else if (m[23] !== undefined) {
      const sup = m[24] ?? m[25] ?? m[26];
      out += `<span class="lf-sym"><var>${esc(m[23])}</var><sup>${esc(sup)}</sup></span>`;
    }
    last = m.index + m[0].length;
  }
  out += esc(seg.slice(last));
  return out;
}

export function formatEconText(value = '', {primaryTerm = ''} = {}) {
  const str = String(value ?? '');
  if (!str) return '';
  const pos = primaryTerm ? str.toLowerCase().indexOf(primaryTerm.toLowerCase()) : -1;
  if (pos === -1) return renderProseSegment(str);
  const end = pos + primaryTerm.length;
  return renderProseSegment(str.slice(0, pos)) +
    '<strong><u>' + esc(str.slice(pos, end)) + '</u></strong>' +
    renderProseSegment(str.slice(end));
}

// Split a mixed bilingual rule string "English statement（中文总结）。" into clean {en, zh} parts for editorial display.
export function splitBilingualRule(rule = '') {
  const s = String(rule ?? '').trim();
  const m = s.match(/^([\s\S]+?)（([^（）]{8,})）[。.]?$/);
  if (!m) return {en: s, zh: ''};
  return {en: m[1].trim(), zh: m[2].trim()};
}
