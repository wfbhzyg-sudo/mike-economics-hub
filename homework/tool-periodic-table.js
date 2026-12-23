import {escapeHTML as h} from './search-text.js';

export const ELEMENT_CATEGORIES = Object.freeze({
  nm: '非金属',
  ng: '稀有气体',
  alk: '碱金属',
  ae: '碱土金属',
  ml: '类金属',
  hal: '卤素',
  tm: '过渡金属',
  ptm: '后过渡金属',
  lan: '镧系元素',
  act: '锕系元素',
});

const FILTER_GROUPS = Object.freeze([
  ['all', '全部', null],
  ['main-nm', '非金属·类金属', new Set(['nm', 'ml'])],
  ['alkali', '碱·碱土', new Set(['alk', 'ae'])],
  ['trans', '过渡·后过渡', new Set(['tm', 'ptm'])],
  ['hal-ng', '卤素·稀有', new Set(['hal', 'ng'])],
  ['f-block', '镧系·锕系', new Set(['lan', 'act'])],
]);

// [z, symbol, zhName, enName, massDisplay, row, col, category]
const RAW_ELEMENTS = [
  [1, 'H', '氢', 'Hydrogen', '1.008', 1, 1, 'nm'],
  [2, 'He', '氦', 'Helium', '4.003', 1, 18, 'ng'],

  [3, 'Li', '锂', 'Lithium', '6.94', 2, 1, 'alk'],
  [4, 'Be', '铍', 'Beryllium', '9.012', 2, 2, 'ae'],
  [5, 'B', '硼', 'Boron', '10.81', 2, 13, 'ml'],
  [6, 'C', '碳', 'Carbon', '12.01', 2, 14, 'nm'],
  [7, 'N', '氮', 'Nitrogen', '14.01', 2, 15, 'nm'],
  [8, 'O', '氧', 'Oxygen', '16.00', 2, 16, 'nm'],
  [9, 'F', '氟', 'Fluorine', '19.00', 2, 17, 'hal'],
  [10, 'Ne', '氖', 'Neon', '20.18', 2, 18, 'ng'],

  [11, 'Na', '钠', 'Sodium', '22.99', 3, 1, 'alk'],
  [12, 'Mg', '镁', 'Magnesium', '24.31', 3, 2, 'ae'],
  [13, 'Al', '铝', 'Aluminum', '26.98', 3, 13, 'ptm'],
  [14, 'Si', '硅', 'Silicon', '28.09', 3, 14, 'ml'],
  [15, 'P', '磷', 'Phosphorus', '30.97', 3, 15, 'nm'],
  [16, 'S', '硫', 'Sulfur', '32.06', 3, 16, 'nm'],
  [17, 'Cl', '氯', 'Chlorine', '35.45', 3, 17, 'hal'],
  [18, 'Ar', '氩', 'Argon', '39.95', 3, 18, 'ng'],

  [19, 'K', '钾', 'Potassium', '39.10', 4, 1, 'alk'],
  [20, 'Ca', '钙', 'Calcium', '40.08', 4, 2, 'ae'],
  [21, 'Sc', '钪', 'Scandium', '44.96', 4, 3, 'tm'],
  [22, 'Ti', '钛', 'Titanium', '47.87', 4, 4, 'tm'],
  [23, 'V', '钒', 'Vanadium', '50.94', 4, 5, 'tm'],
  [24, 'Cr', '铬', 'Chromium', '52.00', 4, 6, 'tm'],
  [25, 'Mn', '锰', 'Manganese', '54.94', 4, 7, 'tm'],
  [26, 'Fe', '铁', 'Iron', '55.85', 4, 8, 'tm'],
  [27, 'Co', '钴', 'Cobalt', '58.93', 4, 9, 'tm'],
  [28, 'Ni', '镍', 'Nickel', '58.69', 4, 10, 'tm'],
  [29, 'Cu', '铜', 'Copper', '63.55', 4, 11, 'tm'],
  [30, 'Zn', '锌', 'Zinc', '65.38', 4, 12, 'tm'],
  [31, 'Ga', '镓', 'Gallium', '69.72', 4, 13, 'ptm'],
  [32, 'Ge', '锗', 'Germanium', '72.63', 4, 14, 'ml'],
  [33, 'As', '砷', 'Arsenic', '74.92', 4, 15, 'ml'],
  [34, 'Se', '硒', 'Selenium', '78.97', 4, 16, 'nm'],
  [35, 'Br', '溴', 'Bromine', '79.90', 4, 17, 'hal'],
  [36, 'Kr', '氪', 'Krypton', '83.80', 4, 18, 'ng'],

  [37, 'Rb', '铷', 'Rubidium', '85.47', 5, 1, 'alk'],
  [38, 'Sr', '锶', 'Strontium', '87.62', 5, 2, 'ae'],
  [39, 'Y', '钇', 'Yttrium', '88.91', 5, 3, 'tm'],
  [40, 'Zr', '锆', 'Zirconium', '91.22', 5, 4, 'tm'],
  [41, 'Nb', '铌', 'Niobium', '92.91', 5, 5, 'tm'],
  [42, 'Mo', '钼', 'Molybdenum', '95.95', 5, 6, 'tm'],
  [43, 'Tc', '锝', 'Technetium', '[98]', 5, 7, 'tm'],
  [44, 'Ru', '钌', 'Ruthenium', '101.07', 5, 8, 'tm'],
  [45, 'Rh', '铑', 'Rhodium', '102.91', 5, 9, 'tm'],
  [46, 'Pd', '钯', 'Palladium', '106.42', 5, 10, 'tm'],
  [47, 'Ag', '银', 'Silver', '107.87', 5, 11, 'tm'],
  [48, 'Cd', '镉', 'Cadmium', '112.41', 5, 12, 'tm'],
  [49, 'In', '铟', 'Indium', '114.82', 5, 13, 'ptm'],
  [50, 'Sn', '锡', 'Tin', '118.71', 5, 14, 'ptm'],
  [51, 'Sb', '锑', 'Antimony', '121.76', 5, 15, 'ml'],
  [52, 'Te', '碲', 'Tellurium', '127.60', 5, 16, 'ml'],
  [53, 'I', '碘', 'Iodine', '126.90', 5, 17, 'hal'],
  [54, 'Xe', '氙', 'Xenon', '131.29', 5, 18, 'ng'],

  [55, 'Cs', '铯', 'Cesium', '132.91', 6, 1, 'alk'],
  [56, 'Ba', '钡', 'Barium', '137.33', 6, 2, 'ae'],
  [57, 'La', '镧', 'Lanthanum', '138.91', 9, 4, 'lan'],
  [58, 'Ce', '铈', 'Cerium', '140.12', 9, 5, 'lan'],
  [59, 'Pr', '镨', 'Praseodymium', '140.91', 9, 6, 'lan'],
  [60, 'Nd', '钕', 'Neodymium', '144.24', 9, 7, 'lan'],
  [61, 'Pm', '钷', 'Promethium', '[145]', 9, 8, 'lan'],
  [62, 'Sm', '钐', 'Samarium', '150.36', 9, 9, 'lan'],
  [63, 'Eu', '铕', 'Europium', '151.96', 9, 10, 'lan'],
  [64, 'Gd', '钆', 'Gadolinium', '157.25', 9, 11, 'lan'],
  [65, 'Tb', '铽', 'Terbium', '158.93', 9, 12, 'lan'],
  [66, 'Dy', '镝', 'Dysprosium', '162.50', 9, 13, 'lan'],
  [67, 'Ho', '钬', 'Holmium', '164.93', 9, 14, 'lan'],
  [68, 'Er', '铒', 'Erbium', '167.26', 9, 15, 'lan'],
  [69, 'Tm', '铥', 'Thulium', '168.93', 9, 16, 'lan'],
  [70, 'Yb', '镱', 'Ytterbium', '173.05', 9, 17, 'lan'],
  [71, 'Lu', '镥', 'Lutetium', '174.97', 9, 18, 'lan'],
  [72, 'Hf', '铪', 'Hafnium', '178.49', 6, 4, 'tm'],
  [73, 'Ta', '钽', 'Tantalum', '180.95', 6, 5, 'tm'],
  [74, 'W', '钨', 'Tungsten', '183.84', 6, 6, 'tm'],
  [75, 'Re', '铼', 'Rhenium', '186.21', 6, 7, 'tm'],
  [76, 'Os', '锇', 'Osmium', '190.23', 6, 8, 'tm'],
  [77, 'Ir', '铱', 'Iridium', '192.22', 6, 9, 'tm'],
  [78, 'Pt', '铂', 'Platinum', '195.08', 6, 10, 'tm'],
  [79, 'Au', '金', 'Gold', '196.97', 6, 11, 'tm'],
  [80, 'Hg', '汞', 'Mercury', '200.59', 6, 12, 'tm'],
  [81, 'Tl', '铊', 'Thallium', '204.38', 6, 13, 'ptm'],
  [82, 'Pb', '铅', 'Lead', '207.2', 6, 14, 'ptm'],
  [83, 'Bi', '铋', 'Bismuth', '208.98', 6, 15, 'ptm'],
  [84, 'Po', '钋', 'Polonium', '[209]', 6, 16, 'ptm'],
  [85, 'At', '砹', 'Astatine', '[210]', 6, 17, 'hal'],
  [86, 'Rn', '氡', 'Radon', '[222]', 6, 18, 'ng'],

  [87, 'Fr', '钫', 'Francium', '[223]', 7, 1, 'alk'],
  [88, 'Ra', '镭', 'Radium', '[226]', 7, 2, 'ae'],
  [89, 'Ac', '锕', 'Actinium', '[227]', 10, 4, 'act'],
  [90, 'Th', '钍', 'Thorium', '232.04', 10, 5, 'act'],
  [91, 'Pa', '镤', 'Protactinium', '231.04', 10, 6, 'act'],
  [92, 'U', '铀', 'Uranium', '238.03', 10, 7, 'act'],
  [93, 'Np', '镎', 'Neptunium', '[237]', 10, 8, 'act'],
  [94, 'Pu', '钚', 'Plutonium', '[244]', 10, 9, 'act'],
  [95, 'Am', '镅', 'Americium', '[243]', 10, 10, 'act'],
  [96, 'Cm', '锔', 'Curium', '[247]', 10, 11, 'act'],
  [97, 'Bk', '锫', 'Berkelium', '[247]', 10, 12, 'act'],
  [98, 'Cf', '锎', 'Californium', '[251]', 10, 13, 'act'],
  [99, 'Es', '锿', 'Einsteinium', '[252]', 10, 14, 'act'],
  [100, 'Fm', '镄', 'Fermium', '[257]', 10, 15, 'act'],
  [101, 'Md', '钔', 'Mendelevium', '[258]', 10, 16, 'act'],
  [102, 'No', '锘', 'Nobelium', '[259]', 10, 17, 'act'],
  [103, 'Lr', '铹', 'Lawrencium', '[266]', 10, 18, 'act'],
  [104, 'Rf', '钅卢', 'Rutherfordium', '[267]', 7, 4, 'tm'],
  [105, 'Db', '钅杜', 'Dubnium', '[268]', 7, 5, 'tm'],
  [106, 'Sg', '钅喜', 'Seaborgium', '[269]', 7, 6, 'tm'],
  [107, 'Bh', '钅波', 'Bohrium', '[270]', 7, 7, 'tm'],
  [108, 'Hs', '钅黑', 'Hassium', '[277]', 7, 8, 'tm'],
  [109, 'Mt', '钅麦', 'Meitnerium', '[278]', 7, 9, 'tm'],
  [110, 'Ds', '钅达', 'Darmstadtium', '[281]', 7, 10, 'tm'],
  [111, 'Rg', '钅仑', 'Roentgenium', '[282]', 7, 11, 'tm'],
  [112, 'Cn', '钅哥', 'Copernicium', '[285]', 7, 12, 'tm'],
  [113, 'Nh', '钅尔', 'Nihonium', '[286]', 7, 13, 'ptm'],
  [114, 'Fl', '钅夫', 'Flerovium', '[289]', 7, 14, 'ptm'],
  [115, 'Mc', '钅莫', 'Moscovium', '[290]', 7, 15, 'ptm'],
  [116, 'Lv', '钅立', 'Livermorium', '[293]', 7, 16, 'ptm'],
  [117, 'Ts', '石田', 'Tennessine', '[294]', 7, 17, 'hal'],
  [118, 'Og', '气奥', 'Oganesson', '[294]', 7, 18, 'ng'],
];

export const ELEMENTS = Object.freeze(RAW_ELEMENTS.map(([z, symbol, zh, en, massText, row, col, category]) => {
  const numeric = Number(massText.replace(/[\[\]]/g, ''));
  const period = row === 9 ? 6 : row === 10 ? 7 : row;
  const group = row >= 9 ? null : col;
  return Object.freeze({
    z,
    symbol,
    zh,
    en,
    massText,
    mass: Number.isFinite(numeric) ? numeric : 0,
    exactMass: !massText.startsWith('['),
    row,
    col,
    period,
    group,
    category,
    categoryLabel: ELEMENT_CATEGORIES[category] || category,
  });
}));

const BY_SYMBOL = new Map(ELEMENTS.map(el => [el.symbol, el]));

export function computeMolarMass(formulaInput) {
  const cleaned = String(formulaInput ?? '').trim().replace(/\s+/g, '');
  if (!cleaned || cleaned.length > 60) throw new Error('请输入有效化学式，如 H2SO4 或 Ca(OH)2');

  const parts = cleaned.split(/[·.•*]/);
  const totalCounts = new Map();

  function parseSegment(seg, outerMult) {
    let i = 0;
    const stack = [new Map()], brackets=[];
    while (i < seg.length) {
      const ch = seg[i];
      if (ch === '(' || ch === '[') {
        brackets.push(ch);stack.push(new Map());
        i++;
      } else if (ch === ')' || ch === ']') {
        if (stack.length < 2 || brackets.pop() !== (ch===')'?'(':'[') || !stack.at(-1).size) throw new Error('括号不匹配');
        i++;
        let numStr = '';
        while (i < seg.length && /\d/.test(seg[i])) numStr += seg[i++];
        const mult = numStr ? Number(numStr) : 1;
        if (!mult || mult > 999) throw new Error('原子个数超出范围');
        const popped = stack.pop();
        const top = stack[stack.length - 1];
        for (const [sym, cnt] of popped) top.set(sym, (top.get(sym) || 0) + cnt * mult);
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        while (i < seg.length && /[a-z]/.test(seg[i])) sym += seg[i++];
        if (!BY_SYMBOL.has(sym)) throw new Error('未知元素符号：' + sym);
        let numStr = '';
        while (i < seg.length && /\d/.test(seg[i])) numStr += seg[i++];
        const cnt = numStr ? Number(numStr) : 1;
        if (!cnt || cnt > 999) throw new Error('原子个数超出范围');
        const top = stack[stack.length - 1];
        top.set(sym, (top.get(sym) || 0) + cnt);
      } else {
        throw new Error('无法解析字符：' + ch);
      }
    }
    if (stack.length !== 1) throw new Error('请补全右括号');
    for (const [sym, cnt] of stack[0]) {
      totalCounts.set(sym, (totalCounts.get(sym) || 0) + cnt * outerMult);
    }
  }

  for (const rawPart of parts) {
    if (!rawPart) throw new Error('化学式格式不完整');
    const m = /^(\d+)?(.+)$/.exec(rawPart);
    if (!m) throw new Error('化学式格式无效');
    const coeff = m[1] ? Number(m[1]) : 1;
    if (!coeff || coeff > 99) throw new Error('系数超出范围');
    parseSegment(m[2], coeff);
  }

  if (!totalCounts.size) throw new Error('请输入有效化学式');
  let mass = 0;
  const breakdown = [];
  for (const [sym, count] of totalCounts) {
    if (!Number.isSafeInteger(count)) throw new Error('原子个数超出范围');
    const el = BY_SYMBOL.get(sym);
    const sub = el.mass * count;
    mass += sub;
    breakdown.push(`${sym}×${count} (${el.massText})`);
  }
  const rounded = Number(mass.toFixed(3));
  return {
    mass: rounded,
    massText: String(rounded),
    breakdown,
  };
}

export function mountPeriodicTablePane(container, {
  mode = 'practice',
  allowMolarMass = true,
  canCalculate = () => true,
  toast = () => {},
  onSendToCalc = () => {},
} = {}) {
  let selectedZ = 1; // Keep the initial selection in view on narrow screens.
  let activeFilter = 'all';
  let query = '';

  const practiceMolarHtml = mode !== 'exam' && allowMolarMass && canCalculate()
    ? `<div class="pt-mm-bar" data-pt-mm>
        <label for="pt-mm-input">摩尔质量速算</label>
        <input id="pt-mm-input" type="text" maxlength="48" autocomplete="off" spellcheck="false" placeholder="如 H2SO4">
        <span class="pt-mm-result" data-mm-out>输入化学式自动计算 g/mol</span>
        <button type="button" class="is-primary" data-mm-send hidden>送入速算</button>
      </div>`
    : '';

  let gridCellsHtml = '<div class="pt-col-head"></div>';
  for (let c = 1; c <= 18; c++) {
    gridCellsHtml += `<div class="pt-col-head" style="grid-row:1;grid-column:${c + 1}">${c}</div>`;
  }
  for (let r = 1; r <= 7; r++) {
    gridCellsHtml += `<div class="pt-row-head" style="grid-row:${r + 1};grid-column:1">${r}</div>`;
  }
  // Placeholders in rows 6 & 7 col 3 + gap row + labels for rows 9 & 10
  gridCellsHtml += `<div class="pt-series-tag" style="grid-row:7;grid-column:4">57–71</div>`;
  gridCellsHtml += `<div class="pt-series-tag" style="grid-row:8;grid-column:4">89–103</div>`;
  gridCellsHtml += `<div class="pt-gap-row" style="grid-row:9"></div>`;
  gridCellsHtml += `<div class="pt-series-tag" style="grid-row:10;grid-column:2 / span 3">57–71 镧系</div>`;
  gridCellsHtml += `<div class="pt-series-tag" style="grid-row:11;grid-column:2 / span 3">89–103 锕系</div>`;

  for (const el of ELEMENTS) {
    const cssRow = el.row + 1;
    const cssCol = el.col + 1;
    gridCellsHtml += `<button type="button" class="pt-cell" data-z="${el.z}" data-cat="${el.category}" aria-pressed="${el.z === selectedZ}" style="grid-row:${cssRow};grid-column:${cssCol}" title="${el.z} ${el.symbol} ${el.zh} (${el.en}) · ${el.massText}">
      <span class="pt-z">${el.z}</span>
      <span class="pt-sym">${el.symbol}</span>
      <span class="pt-mass">${el.massText}</span>
    </button>`;
  }

  container.innerHTML = `
    <div class="pt-toolbar">
      <input type="search" class="pt-search" data-pt-search autocomplete="off" spellcheck="false" aria-label="搜索元素" placeholder="搜元素（如 Fe / 26 / 铁）">
      <div class="pt-cats" role="group" aria-label="按元素类别筛选">
        ${FILTER_GROUPS.map(([id, label]) => `<button type="button" data-pt-cat="${id}" aria-pressed="${id === activeFilter}">${h(label)}</button>`).join('')}
      </div>
    </div>
    <div class="pt-scroll">
      <div class="pt-grid" role="grid" aria-label="AP 化学元素周期表">${gridCellsHtml}</div>
    </div>
    <div class="pt-inspector" data-pt-inspector aria-live="polite"></div>
    ${practiceMolarHtml}
  `;

  const searchInput = container.querySelector('[data-pt-search]');
  const inspector = container.querySelector('[data-pt-inspector]');
  const cellMap = new Map([...container.querySelectorAll('.pt-cell')].map(btn => [Number(btn.dataset.z), btn]));

  function matchesElement(el) {
    const groupEntry = FILTER_GROUPS.find(([id]) => id === activeFilter);
    const catSet = groupEntry?.[2];
    if (catSet && !catSet.has(el.category)) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return String(el.z) === q
      || el.symbol.toLowerCase().includes(q)
      || el.zh.includes(q)
      || el.en.toLowerCase().includes(q);
  }

  function updateGridHighlights(clicked=false) {
    let firstMatch = null;
    for (const el of ELEMENTS) {
      const btn = cellMap.get(el.z);
      if (!btn) continue;
      const ok = matchesElement(el);
      btn.classList.toggle('is-dimmed', !ok);
      btn.setAttribute('aria-pressed', String(el.z === selectedZ));
      if (ok && !firstMatch) firstMatch = el;
    }
    const exact = query && ELEMENTS.find(el=>el.symbol.toLowerCase()===query.toLowerCase() && matchesElement(el));
    if (exact) firstMatch=exact;
    if (!firstMatch) {inspector.textContent='没有匹配的元素';return;}
    if ((!clicked && exact) || !matchesElement(ELEMENTS[selectedZ - 1])) {
      selectedZ = firstMatch.z;
      for (const [z, btn] of cellMap) btn.setAttribute('aria-pressed', String(z === selectedZ));
    }
    if (query) cellMap.get(selectedZ)?.scrollIntoView({block:'nearest',inline:'nearest'});
    renderInspector();
  }

  function renderInspector() {
    const el = ELEMENTS[selectedZ - 1] || ELEMENTS[5];
    const groupLoc = el.group ? `第 ${el.period} 周期 · 第 ${el.group} 族` : `第 ${el.period} 周期 · ${el.categoryLabel}`;
    const massVal = String(el.mass);
    inspector.innerHTML = `
      <div class="pt-inspector-main">
        <strong>${el.z} ${h(el.symbol)} · ${h(el.zh)}</strong>
        <span>${h(el.en)}</span>
        <span>${h(groupLoc)} · ${h(el.categoryLabel)}</span>
        <span>相对原子质量：<b>${h(el.massText)}</b></span>
      </div>
      <div class="pt-inspector-actions">
        <button type="button" data-pt-copy="${h(massVal)}">复制 ${h(massVal)}</button>
        <button type="button" class="is-primary" ${canCalculate()?'':'hidden'} data-pt-send="${h(massVal)}">送入速算</button>
      </div>
    `;
  }

  container.addEventListener('click', async event => {
    const cell = event.target.closest('.pt-cell');
    if (cell) {
      selectedZ = Number(cell.dataset.z) || 6;
      if (!matchesElement(ELEMENTS[selectedZ-1])) {
        query = searchInput.value = '';
        activeFilter='all';
        for (const b of container.querySelectorAll('[data-pt-cat]')) b.setAttribute('aria-pressed',String(b.dataset.ptCat===activeFilter));
      }
      updateGridHighlights(true);
      return;
    }
    const catBtn = event.target.closest('[data-pt-cat]');
    if (catBtn) {
      activeFilter = catBtn.dataset.ptCat;
      for (const b of container.querySelectorAll('[data-pt-cat]')) {
        b.setAttribute('aria-pressed', String(b === catBtn));
      }
      updateGridHighlights();
      return;
    }
    const copyBtn = event.target.closest('[data-pt-copy]');
    if (copyBtn) {
      const val = copyBtn.dataset.ptCopy;
      try { await navigator.clipboard.writeText(val); } catch { toast('无法复制，请手动输入');return; }
      toast('已复制原子量：' + val);
      return;
    }
    const sendBtn = event.target.closest('[data-pt-send]');
    if (sendBtn) {
      onSendToCalc(sendBtn.dataset.ptSend);
      return;
    }
    const mmSend = event.target.closest('[data-mm-send]');
    if (mmSend && mmSend.dataset.val) {
      onSendToCalc(mmSend.dataset.val);
    }
  });

  searchInput.addEventListener('input', () => {
    query = searchInput.value.trim();
    updateGridHighlights();
  });

  const mmInput = container.querySelector('#pt-mm-input');
  const mmOut = container.querySelector('[data-mm-out]');
  const mmSendBtn = container.querySelector('[data-mm-send]');
  if (mmInput && mmOut && mmSendBtn) {
    mmInput.addEventListener('input', () => {
      const v = mmInput.value.trim();
      if (!v) {
        delete mmSendBtn.dataset.val;
        mmOut.textContent = '输入化学式自动计算 g/mol';
        mmSendBtn.hidden = true;
        return;
      }
      try {
        const res = computeMolarMass(v);
        mmOut.textContent = `${res.massText} g/mol（${res.breakdown.join(' + ')}）`;
        mmSendBtn.dataset.val = res.massText;
        mmSendBtn.hidden = !canCalculate();
      } catch (err) {
        delete mmSendBtn.dataset.val;
        mmOut.textContent = err.message;
        mmSendBtn.hidden = true;
      }
    });
  }

  updateGridHighlights();
  return {
    selectElement(z) {
      if (z >= 1 && z <= ELEMENTS.length) {
        selectedZ = z;
        updateGridHighlights();
      }
    },
  };
}
