// Generates the idempotent, zero-dependency, context-aware bilingual
// AP Economics Abbreviation Expander (CSS + JS) for each interactive slide deck.

export const ABBR_CSS_START = '/* === ECON_ABBR_CSS_START === */';
export const ABBR_CSS_END = '/* === ECON_ABBR_CSS_END === */';
export const ABBR_JS_START = '/* === ECON_ABBR_JS_START === */';
export const ABBR_JS_END = '/* === ECON_ABBR_JS_END === */';

export function buildAbbrCssBlock() {
  return `${ABBR_CSS_START}
.abbr-full {
  font-size: 16px;
  font-weight: 500;
  opacity: 0.80;
  margin-left: 0.16em;
  text-transform: none;
  letter-spacing: 0;
  font-style: normal;
  white-space: normal;
}
h1 .abbr-full, .hero-eq .abbr-full, .big-eq .abbr-full, .eq-box .abbr-full {
  font-size: max(16px, 0.48em);
  vertical-align: middle;
  opacity: 0.84;
}
.abbr-svg-key {
  margin-top: 6px;
  padding: 5px 12px;
  border-radius: 8px;
  font-size: 16px;
  line-height: 1.45;
  color: var(--muted, #94a3b8);
  background: rgba(127, 127, 127, 0.09);
  text-align: center;
  max-width: 100%;
  flex-shrink: 0;
}
.abbr-svg-key strong {
  color: var(--ink, inherit);
  font-weight: 600;
}
${ABBR_CSS_END}`;
}

export function inferDeckContext(course, fileName) {
  const m = String(fileName).match(/(\d+)\./);
  const unit = m ? Number(m[1]) : 1;
  return { course, unit, file: fileName };
}

export function buildAbbrJsBlock(ctx) {
  const ctxJson = JSON.stringify(ctx);
  return `${ABBR_JS_START}
(function initEconAbbrExpander() {
  const CTX = ${ctxJson};
  const HAS_BILINGUAL = Boolean(document.getElementById('langBtn') || document.querySelector('.t-en, .t-zh'));

  // [pattern, canonKey, enFull, zhFull]
  const ENTRIES = [
    // Demand, supply & market quantities / prices
    ['Qd', 'Qd', 'Quantity Demanded', '需求量'],
    ['QD', 'Qd', 'Quantity Demanded', '需求量'],
    ['Q_d', 'Qd', 'Quantity Demanded', '需求量'],
    ['Qs', 'Qs', 'Quantity Supplied', '供给量'],
    ['QS', 'Qs', 'Quantity Supplied', '供给量'],
    ['Q_s', 'Qs', 'Quantity Supplied', '供给量'],
    ['Q_e', 'Qe', 'Equilibrium Quantity', '均衡数量'],
    ['Qe', 'Qe', 'Equilibrium Quantity', '均衡数量'],
    ['P_e', 'Pe', 'Equilibrium Price', '均衡价格'],
    ['Pe', 'Pe', 'Equilibrium Price', '均衡价格'],
    ['P_w', 'Pw', 'World Price', '世界价格'],
    ['P_d', 'Pd', 'Domestic Price', '国内价格'],
    ['P_LR', 'PLR', 'Long-Run Equilibrium Price', '长期均衡价格'],
    ['Q_mkt', 'Qmkt', 'Market Quantity', '市场产量'],
    ['Q_soc', 'Qsoc', 'Socially Optimal Quantity', '社会最优产量'],
    ['Q_opt', 'Qopt', 'Optimal Quantity', '最优产量'],
    ['Q_minATC', 'QminATC', 'Minimum-ATC Output', '最低平均总成本产量'],
    ['Q_m', 'Qm', 'Monopoly Quantity', '垄断产量'],
    ['P_m', 'Pm', 'Monopoly Price', '垄断价格'],
    ['WTP', 'WTP', 'Willingness to Pay', '支付意愿'],
    ['WTA', 'WTA', 'Willingness to Accept', '接受意愿'],

    // Scarcity, PPC & Trade
    ['OC', 'OC', 'Opportunity Cost', '机会成本'],
    ['PPC', 'PPC', 'Production Possibilities Curve', '生产可能性曲线'],
    ['PPF', 'PPC', 'Production Possibilities Frontier', '生产可能性边界'],
    ['ToT', 'ToT', 'Terms of Trade', '贸易条件'],
    ['TOT', 'ToT', 'Terms of Trade', '贸易条件'],

    // Cost-benefit, Utility & Surplus
    ['TB', 'TB', 'Total Benefit', '总收益'],
    ['TC', 'TC', 'Total Cost', '总成本'],
    ['MB', 'MB', 'Marginal Benefit', '边际收益'],
    ['MC', 'MC', 'Marginal Cost', '边际成本'],
    ['TU', 'TU', 'Total Utility', '总效用'],
    ['MUₓ', 'MUx', 'Marginal Utility of X', '商品 X 边际效用'],
    ['MU_x', 'MUx', 'Marginal Utility of X', '商品 X 边际效用'],
    ['MUᵧ', 'MUy', 'Marginal Utility of Y', '商品 Y 边际效用'],
    ['MU_y', 'MUy', 'Marginal Utility of Y', '商品 Y 边际效用'],
    ['MU', 'MU', 'Marginal Utility', '边际效用'],
    ['CS', 'CS', 'Consumer Surplus', '消费者剩余'],
    ['PS', 'PS', 'Producer Surplus', '生产者剩余'],
    ['TS', 'TS', 'Total Surplus', '总剩余'],
    ['DWL', 'DWL', 'Deadweight Loss', '无谓损失'],

    // Elasticities
    ['PED', 'PED', 'Price Elasticity of Demand', '需求价格弹性'],
    ['PES', 'PES', 'Price Elasticity of Supply', '供给价格弹性'],
    ['XED', 'XED', 'Cross-Price Elasticity of Demand', '需求交叉价格弹性'],
    ['YED', 'YED', 'Income Elasticity of Demand', '需求收入弹性'],

    // Production, Costs, Profit & Competition
    ['LRATC', 'LRATC', 'Long-Run Average Total Cost', '长期平均总成本'],
    ['TFC', 'TFC', 'Total Fixed Cost', '总固定成本'],
    ['TVC', 'TVC', 'Total Variable Cost', '总变动成本'],
    ['AFC', 'AFC', 'Average Fixed Cost', '平均固定成本'],
    ['AVC', 'AVC', 'Average Variable Cost', '平均变动成本'],
    ['ATC', 'ATC', 'Average Total Cost', '平均总成本'],
    ['MES', 'MES', 'Minimum Efficient Scale', '最小有效规模'],
    ['TP', 'TP', 'Total Product', '总产量'],
    ['TR', 'TR', 'Total Revenue', '总收入'],
    ['MR', 'MR', 'Marginal Revenue', '边际收益'],

    // Factor Markets & Externalities
    ['MRP', 'MRP', 'Marginal Revenue Product', '边际收益产品'],
    ['MRC', 'MRC', 'Marginal Resource Cost', '边际要素成本'],
    ['MFC', 'MFC', 'Marginal Factor Cost', '边际要素成本'],
    ['MPB', 'MPB', 'Marginal Private Benefit', '边际私人收益'],
    ['MSB', 'MSB', 'Marginal Social Benefit', '边际社会收益'],
    ['MSC', 'MSC', 'Marginal Social Cost', '边际社会成本'],
    ['MEC', 'MEC', 'Marginal External Cost', '边际外部成本'],
    ['MEB', 'MEB', 'Marginal External Benefit', '边际外部收益'],

    // Macroeconomic Indicators, AD-AS, Monetary & International
    ['RGDP', 'RGDP', 'Real GDP', '实际国内生产总值'],
    ['rGDP', 'RGDP', 'Real GDP', '实际国内生产总值'],
    ['NGDP', 'NGDP', 'Nominal GDP', '名义国内生产总值'],
    ['nGDP', 'NGDP', 'Nominal GDP', '名义国内生产总值'],
    ['GDP', 'GDP', 'Gross Domestic Product', '国内生产总值'],
    ['CPI', 'CPI', 'Consumer Price Index', '消费者物价指数'],
    ['SRAS', 'SRAS', 'Short-Run Aggregate Supply', '短期总供给'],
    ['LRAS', 'LRAS', 'Long-Run Aggregate Supply', '长期总供给'],
    ['SRPC', 'SRPC', 'Short-Run Phillips Curve', '短期菲利普斯曲线'],
    ['LRPC', 'LRPC', 'Long-Run Phillips Curve', '长期菲利普斯曲线'],
    ['AD', 'AD', 'Aggregate Demand', '总需求'],
    ['Y_f', 'Yf', 'Full-Employment Output', '充分就业产出'],
    ['Yf', 'Yf', 'Full-Employment Output', '充分就业产出'],
    ['MPS', 'MPS', 'Marginal Propensity to Save', '边际储蓄倾向'],
    ['NRU', 'NRU', 'Natural Rate of Unemployment', '自然失业率'],
    ['LFPR', 'LFPR', 'Labor Force Participation Rate', '劳动力参与率'],
    ['NILF', 'NILF', 'Not in the Labor Force', '非劳动力人口'],
    ['IORB', 'IORB', 'Interest on Reserve Balances', '准备金余额利率'],
    ['IOR', 'IOR', 'Interest on Reserves', '准备金利率'],
    ['OMO', 'OMO', 'Open Market Operations', '公开市场操作'],
    ['RRR', 'RRR', 'Required Reserve Ratio', '法定存款准备金率'],
    ['D_R', 'DR_res', 'Demand for Reserves', '准备金需求'],
    ['S_R', 'SR_res', 'Supply of Reserves', '准备金供给'],
    ['D_LF', 'DLF', 'Demand for Loanable Funds', '可贷资金需求'],
    ['S_LF', 'SLF', 'Supply of Loanable Funds', '可贷资金供给'],
    ['M1', 'M1', 'Narrow Money', '狭义货币'],
    ['M2', 'M2', 'Broad Money', '广义货币'],
    ['MV', 'MV', 'Money Supply × Velocity', '货币供给×流通速度'],
    ['PY', 'PY', 'Price Level × Real Output', '物价水平×实际产出'],
    ['FOREX', 'FX', 'Foreign Exchange Market', '外汇市场'],
    ['FX', 'FX', 'Foreign Exchange', '外汇'],
    ['BOP', 'BOP', 'Balance of Payments', '国际收支平衡表'],
    ['CFA', 'CFA', 'Capital & Financial Account', '资本与金融账户'],
    ['NX', 'NX', 'Net Exports', '净出口'],
    ['NCO', 'NCO', 'Net Capital Outflow', '净资本流出'],
    ['SR', 'SR', 'Short Run', '短期'],
    ['LR', 'LR', 'Long Run', '长期'],
  ];

  // Context-dependent economics abbreviations (course & unit accurate)
  if (CTX.course === 'micro') {
    ENTRIES.push(
      ['MPC', 'MPC', 'Marginal Private Cost', '边际私人成本'],
      ['PC', 'PC', 'Perfect Competition', '完全竞争'],
      ['MP', 'MP', 'Marginal Product', '边际产量'],
      ['AR', 'AR', 'Average Revenue', '平均收益'],
    );
    if (CTX.unit === 1) {
      ENTRIES.push(
        ['CA', 'CA', 'Comparative Advantage', '比较优势'],
        ['OOO', 'OOO', 'Output: Other Goes Over', '产出法：对方放分子'],
        ['IOU', 'IOU', 'Input: Other Goes Under', '投入法：对方放分母'],
      );
    }
    if (CTX.unit === 3) {
      ENTRIES.push(
        ['FC', 'FC', 'Fixed Cost', '固定成本'],
        ['VC', 'VC', 'Variable Cost', '变动成本'],
      );
    }
    if (CTX.unit === 3 && ['3.1.html', '3.2.html', '3.3.html', '3.1-3.3.html'].includes(CTX.file)) {
      ENTRIES.push(['AP', 'AP_prod', 'Average Product', '平均产量']);
    }
    if (CTX.unit === 4) {
      ENTRIES.push(['PD', 'PD', 'Price Discrimination', '价格歧视']);
    }
  } else {
    ENTRIES.push(
      ['MPC', 'MPC', 'Marginal Propensity to Consume', '边际消费倾向'],
      ['PC', 'PC', 'Phillips Curve', '菲利普斯曲线'],
      ['PL', 'PL', 'Price Level', '总体物价水平'],
      ['MS', 'MS', 'Money Supply', '货币供给'],
      ['MD', 'MD', 'Money Demand', '货币需求'],
      ['RR', 'RR', 'Required Reserves', '法定准备金'],
      ['ER', 'ER', 'Excess Reserves', '超额准备金'],
      ['AS', 'AS', 'Aggregate Supply', '总供给'],
    );
    if (CTX.unit === 1) {
      ENTRIES.push(
        ['CA', 'CA', 'Comparative Advantage', '比较优势'],
        ['OOO', 'OOO', 'Output: Other Goes Over', '产出法：对方放分子'],
        ['IOU', 'IOU', 'Input: Other Goes Under', '投入法：对方放分母'],
      );
    }
    if (CTX.unit <= 3) {
      ENTRIES.push(['LF', 'LF', 'Labor Force', '劳动力']);
    } else {
      ENTRIES.push(['LF', 'LF', 'Loanable Funds', '可贷资金']);
    }
    if (CTX.unit === 4) {
      ENTRIES.push(['DR', 'DR', 'Discount Rate', '贴现率']);
    }
    if (CTX.unit === 6) {
      ENTRIES.push(['CA', 'CA', 'Current Account', '经常账户']);
    }
  }

  if (CTX.course==='macro' && CTX.unit>=2) ENTRIES.push(['MB','MB','Monetary Base','基础货币'],['TR','TR','Transfer Payments','转移支付']);
  ENTRIES.push(['SRATC','SRATC','Short-run average total cost','短期平均总成本'],['D_€','D_€','Demand for euros','欧元需求'],['S_€','S_€','Supply of euros','欧元供给'],['D_L','D_L','Labor demand','劳动需求'],['S_L','S_L','Labor supply','劳动供给'],['P_c','P_c','Price ceiling','最高限价'],['P_f','P_f','Price floor','最低限价'],['P_t','P_t','Price with tariff','含税价格'],['S_tax','S_tax','Supply after tax','税后供给']);
  const DICT = new Map();
  for (const [tok, key, en, zh] of ENTRIES) DICT.set(tok, { tok, key, en, zh });

  const escRe = (s) => s.replace(/[.*+?^()|[\\]{}\\\\]/g, '\\\\$&').replace(/\\$/g, '\\\\$');
  const sortedTokens = [...DICT.keys()].sort((a, b) => b.length - a.length);
  const TOKEN_RE = new RegExp('(?<![A-Za-z0-9_])(' + sortedTokens.map(escRe).join('|') + ')(?![A-Za-z0-9_ₓᵧ])', 'g');
  const AP_EXAM_FOLLOW_RE = /^(?:-style|风格)|^\\s*(?:Micro|Macro|Practice|Distinction|Exam|FRQ|MCQ|Trap|Capstone|Drill|Score|Bank|CED|Econ|Course|Test|Question)/i;
  const AD_BEFORE_AS_RE = /AD\\s*(?:[–—\\-/&]|and|与|和)?\\s*$/;
  const CJK_RE = /[\\u4e00-\\u9fff]/;

  function detectLangMode(el, text) {
    if (el.closest('.t-en')) return 'en';
    if (el.closest('.t-zh')) return 'zh';
    if (HAS_BILINGUAL && !CJK_RE.test(text)) return 'bi';
    return CJK_RE.test(text) ? 'zh' : 'en';
  }

  function alreadyHasFull(text, info, langMode) {
    const low = text.toLowerCase();
    if (langMode !== 'zh' && low.includes(info.en.toLowerCase())) return true;
    if (langMode !== 'en' && text.includes(info.zh)) return true;
    return false;
  }

  function isDefinitionInParens(text, startIdx, endIdx) {
    const before = text.slice(0, startIdx);
    const after = text.slice(endIdx);
    const openMatch = before.match(/([(\uff08])\\s*$/);
    const closeMatch = after.match(/^\\s*([)\uff09])/);
    if (!openMatch || !closeMatch) return false;
    // Only treat as definition if there is descriptive text before the opening paren
    return /[A-Za-z\\u4e00-\\u9fff]{2,}\\s*$/.test(before.slice(0, openMatch.index));
  }

  function isInsideParens(text, startIdx) {
    let depth = 0;
    for (let i = 0; i < startIdx; i++) {
      const ch = text[i];
      if (ch === '(' || ch === '\uff08') depth++;
      else if ((ch === ')' || ch === '\uff09') && depth > 0) depth--;
    }
    return depth > 0;
  }

  function makeFullSpan(info, langMode, inParens) {
    const span = document.createElement('span');
    span.className = 'abbr-full';
    span.dataset.abbr = info.key;
    span.dataset.lang = langMode;
    const fmtEn = (s) => inParens ? ': ' + s : '(' + s + ')';
    const fmtZh = (s) => inParens ? '\uff1a' + s : '\uff08' + s + '\uff09';
    if (langMode === 'bi') {
      const sEn = document.createElement('span');
      sEn.className = 't-en';
      sEn.textContent = fmtEn(info.en);
      const sZh = document.createElement('span');
      sZh.className = 't-zh';
      sZh.textContent = fmtZh(info.zh);
      span.append(sEn, sZh);
    } else if (langMode === 'zh') {
      span.textContent = fmtZh(info.zh);
    } else {
      span.textContent = fmtEn(info.en);
    }
    return span;
  }

  function shouldSkipElement(el) {
    if (!el || el.nodeType !== 1) return true;
    const tag = el.tagName;
    if (['SCRIPT', 'STYLE', 'SVG', 'SUB', 'SUP', 'OPTION', 'TEXTAREA', 'INPUT', 'SELECT', 'NOSCRIPT'].includes(tag)) return true;
    if (el.closest('svg, button, .lab-btn, .cls-btn, th, td, textarea, .mcq, .frq, .metric-grid, h1, h2, header.hud, footer, .abbr-full, .abbr-svg-key, .kicker, .eyebrow, .jump-bar, .jump-tabs, .hud-jumps, .controls, .readout, .slider-val')) return true;
    return false;
  }

  function expandSlide(slideEl) {
    if (!slideEl) return;
    const seenEn = new Set();
    const seenZh = new Set();

    // Seed already-expanded tokens on this slide so re-runs are 100% idempotent
    slideEl.querySelectorAll('.abbr-full[data-abbr]').forEach((el) => {
      const key = el.dataset.abbr;
      const lang = el.dataset.lang;
      if (lang === 'en' || lang === 'bi') seenEn.add(key);
      if (lang === 'zh' || lang === 'bi') seenZh.add(key);
    });

    const walker = document.createTreeWalker(slideEl, NodeFilter.SHOW_TEXT);
    const baseNodes = [];
    const calloutGroups = new Map();
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || shouldSkipElement(parent)) continue;
      if (!node.nodeValue || !node.nodeValue.trim()) continue;
      const callout = parent.closest('.callout, .callout-float');
      if (callout) {
        if (!calloutGroups.has(callout)) calloutGroups.set(callout, []);
        calloutGroups.get(callout).push(node);
      } else {
        baseNodes.push(node);
      }
    }

    function processNodes(nodes, sEn, sZh) {
      for (const textNode of nodes) {
        const text = textNode.nodeValue;
        const parent = textNode.parentElement;
        if (!parent || !parent.isConnected) continue;
        const langMode = detectLangMode(parent, text);

        TOKEN_RE.lastIndex = 0;
        const matches = [];
        let m;
        while ((m = TOKEN_RE.exec(text)) !== null) {
          const tok = m[1];
          const info = DICT.get(tok);
          if (!info) continue;
          if (tok === 'AP' && AP_EXAM_FOLLOW_RE.test(text.slice(m.index + tok.length))) continue;
          if (tok === 'AS' && !AD_BEFORE_AS_RE.test(text.slice(0, m.index))) continue;
          if (tok === 'PC' && /^\\s*\\d/.test(text.slice(m.index + tok.length))) continue;
          if (langMode === 'en' && sEn.has(info.key)) continue;
          if (langMode === 'zh' && sZh.has(info.key)) continue;
          if (langMode === 'bi' && sEn.has(info.key) && sZh.has(info.key)) continue;
          if (isDefinitionInParens(text, m.index, m.index + tok.length) && alreadyHasFull(parent.textContent || text, info, langMode)) {
            if (langMode !== 'zh') sEn.add(info.key);
            if (langMode !== 'en') sZh.add(info.key);
            continue;
          }
          const scopeText = parent.textContent || text;
          if (alreadyHasFull(scopeText, info, langMode)) {
            if (langMode !== 'zh') sEn.add(info.key);
            if (langMode !== 'en') sZh.add(info.key);
            continue;
          }
          const nextFrag = text.slice(m.index + tok.length);
          if (/^\\s*[(\uff08]/.test(nextFrag) && alreadyHasFull(nextFrag.slice(0, 48), info, langMode)) {
            if (langMode !== 'zh') sEn.add(info.key);
            if (langMode !== 'en') sZh.add(info.key);
            continue;
          }
          const effectiveLang = langMode === 'bi'
            ? (sEn.has(info.key) ? 'zh' : sZh.has(info.key) ? 'en' : 'bi')
            : langMode;
          if (effectiveLang !== 'zh') sEn.add(info.key);
          if (effectiveLang !== 'en') sZh.add(info.key);
          matches.push({ start: m.index, end: m.index + tok.length, info, effectiveLang, inParens: isInsideParens(text, m.index) });
        }

        if (!matches.length) continue;
        const frag = document.createDocumentFragment();
        let cursor = 0;
        for (const hit of matches) {
          if (hit.end > cursor) frag.append(document.createTextNode(text.slice(cursor, hit.end)));
          frag.append(makeFullSpan(hit.info, hit.effectiveLang, hit.inParens));
          cursor = hit.end;
        }
        if (cursor < text.length) frag.append(document.createTextNode(text.slice(cursor)));
        textNode.replaceWith(frag);
      }
    }

    processNodes(baseNodes, seenEn, seenZh);
    for (const [calloutEl, nodes] of calloutGroups.entries()) {
      const cEn = new Set(seenEn);
      const cZh = new Set(seenZh);
      calloutEl.querySelectorAll('.abbr-full[data-abbr]').forEach((el) => {
        const key = el.dataset.abbr, lang = el.dataset.lang;
        if (lang === 'en' || lang === 'bi') cEn.add(key);
        if (lang === 'zh' || lang === 'bi') cZh.add(key);
      });
      processNodes(nodes, cEn, cZh);
    }

    // Add a clean compact legend below SVG diagrams for SVG-only abbreviations not yet expanded in prose
    const svgs = slideEl.querySelectorAll('svg');
    for (const svg of svgs) {
      if (svg.dataset.abbrKeyed === '1') continue;
      const vb = (svg.getAttribute('viewBox') || '').split(/[\\s,]+/).map(Number);
      if (vb.length === 4 && vb[2] < 180) continue;
      const svgMissing = [];
      const localSeen = new Set();
      svg.querySelectorAll('text').forEach((tEl) => {
        const raw = (tEl.dataset.label || tEl.textContent || '').replace(/_[0-9]+|[0-9]+$/g,'').trim();
        if (!raw) return;
        TOKEN_RE.lastIndex = 0;
        let m;
        while ((m = TOKEN_RE.exec(raw)) !== null) {
          const tok = m[1];
          const info = DICT.get(tok);
          if (!info) continue;
          if (tok === 'AP' && AP_EXAM_FOLLOW_RE.test(raw.slice(m.index + tok.length))) continue;
          if (tok === 'AS' && !AD_BEFORE_AS_RE.test(raw.slice(0, m.index))) continue;
          if (tok === 'PC' && /^\\s*\\d/.test(raw.slice(m.index + tok.length))) continue;
          if (seenEn.has(info.key) && seenZh.has(info.key)) continue;
          if (localSeen.has(info.key)) continue;
          localSeen.add(info.key);
          svgMissing.push(info);
        }
      });
      svg.dataset.abbrKeyed = '1';
      if (!svgMissing.length) continue;
      const items = svgMissing.slice(0, 7);
      const keyBar = document.createElement('div');
      keyBar.className = 'abbr-svg-key';
      if (HAS_BILINGUAL) {
        const enSpan = document.createElement('span');
        enSpan.className = 't-en';
        enSpan.innerHTML = '<strong>Key:</strong> ' + items.map((x) => x.tok.replace(/_([a-zA-Z0-9€]+)/g,'<sub>$1</sub>') + ' (' + x.en + ')').join(' · ');
        const zhSpan = document.createElement('span');
        zhSpan.className = 't-zh';
        zhSpan.innerHTML = '<strong>图示简写：</strong>' + items.map((x) => x.tok.replace(/_([a-zA-Z0-9€]+)/g,'<sub>$1</sub>') + '\uff08' + x.zh + '\uff09').join(' · ');
        keyBar.append(enSpan, zhSpan);
      } else {
        keyBar.innerHTML = '<strong>简写对照：</strong>' + items.map((x) => x.tok.replace(/_([a-zA-Z0-9€]+)/g,'<sub>$1</sub>') + ' (' + x.en + ' / ' + x.zh + ')').join(' · ');
      }
      for (const x of items) { seenEn.add(x.key); seenZh.add(x.key); }
      svg.insertAdjacentElement('afterend', keyBar);
    }
  }

  window.refreshDeckKey = expandSlide;
  let mutating = false;
  function expandAllSlides() {
    if (mutating) return;
    mutating = true;
    try {
      document.querySelectorAll('.slide').forEach(expandSlide);
    } finally {
      mutating = false;
    }
  }

  expandAllSlides();
  window.remeasureDeck?.();

  const stageEl = document.getElementById('stage') || document.body;
  let queued = false;
  const observer = new MutationObserver(() => {
    if (mutating || queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const active = document.querySelector('.slide.active');
      if (active) {
        mutating = true;
        try { expandSlide(active); } finally { mutating = false; }
      }
    });
  });
  observer.observe(stageEl, { childList: true, subtree: true });
})();
${ABBR_JS_END}`;
}

export function stripExistingAbbr(html) {
  // Remove both wrapper line breaks. Re-importing an injected deck must not add a blank line.
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let out = html.replace(new RegExp(`\\n?${esc(ABBR_CSS_START)}[\\s\\S]*?${esc(ABBR_CSS_END)}\\n?`, 'g'), '');
  out = out.replace(new RegExp(`\\n?${esc(ABBR_JS_START)}[\\s\\S]*?${esc(ABBR_JS_END)}\\n?`, 'g'), '');
  return out;
}

export function injectAbbrExpander(html, ctx) {
  const clean = stripExistingAbbr(html);
  const styleClose = clean.lastIndexOf('</style>');
  const scriptClose = clean.lastIndexOf('</script>');
  if (styleClose < 0 || scriptClose < 0) {
    throw new Error(`Missing </style> or </script> in ${ctx.course}/${ctx.file}`);
  }
  const withCss = clean.slice(0, styleClose) + '\n' + buildAbbrCssBlock() + '\n' + clean.slice(styleClose);
  const newScriptClose = withCss.lastIndexOf('</script>');
  return withCss.slice(0, newScriptClose) + '\n' + buildAbbrJsBlock(ctx) + '\n' + withCss.slice(newScriptClose);
}
