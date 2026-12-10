// Precision SVG economic diagrams aligned with Cambridge IGCSE Economics 0455 (2027–2029 Syllabus).
// Designed for zero box or viewBox text overflow across Chromium and WebKit.

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const C = {
  ink: '#17324a',
  muted: '#526677',
  grid: '#e6edf2',
  blue: '#1e5788',
  teal: '#1c6b5e',
  rust: '#a64834',
  amber: '#94621b',
  slate: '#5c6c7a',
  blueFill: 'rgba(30,87,136,0.14)',
  tealFill: 'rgba(28,107,94,0.15)',
  rustFill: 'rgba(166,72,52,0.16)',
  amberFill: 'rgba(196,142,46,0.20)',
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
    `<text x="${Math.max(10, x0 - 12)}" y="${y0 - 12}" font-size="11.2" font-weight="650" fill="${C.ink}">${esc(yLabel)}</text>` +
    `<text x="${x1}" y="${y1 + 31}" text-anchor="end" font-size="11.2" font-weight="650" fill="${C.ink}">${esc(xLabel)}</text>`;
}

function guide(x0, y1, px, py, pText = '', qText = '', color = C.muted) {
  return `<path d="M${x0} ${py}H${px}V${y1}" fill="none" stroke="${color}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    (pText ? `<text x="${x0 - 6}" y="${py + 4}" text-anchor="end" font-size="10.6" font-weight="600" fill="${C.ink}">${esc(pText)}</text>` : '') +
    (qText ? `<text x="${px}" y="${y1 + 15}" text-anchor="middle" font-size="10.6" font-weight="600" fill="${C.ink}">${esc(qText)}</text>` : '');
}

function pt(x, y, label = '', dx = 7, dy = -7, color = C.ink, anchor = 'start') {
  return `<circle cx="${x}" cy="${y}" r="3.5" fill="${color}" stroke="#fff" stroke-width="1.2"/>` +
    (label ? `<text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-size="10.8" font-weight="700" fill="${color}" stroke="${C.paper}" stroke-width="3" paint-order="stroke">${esc(label)}</text>` : '');
}

function txt(x, y, s, color = C.ink, size = 11, anchor = 'start', weight = 650) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" stroke="${C.paper}" stroke-width="2.6" paint-order="stroke">${esc(s)}</text>`;
}

function arrow(x1, y1, x2, y2, color = C.amber) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const a1 = ang + Math.PI * 0.82, a2 = ang - Math.PI * 0.82, L = 6.5;
  return `<g stroke="${color}" stroke-width="1.8" fill="none">` +
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` +
    `<path d="M${(x2 + L * Math.cos(a1)).toFixed(1)} ${(y2 + L * Math.sin(a1)).toFixed(1)}L${x2} ${y2}L${(x2 + L * Math.cos(a2)).toFixed(1)} ${(y2 + L * Math.sin(a2)).toFixed(1)}"/>` +
    `</g>`;
}

function mbox(x, y, w, h, lines, fill, stroke) {
  const items = lines.filter(Boolean).map((item, idx) =>
    typeof item === 'string'
      ? { t: item, size: idx === 0 ? 10.8 : 9.6, weight: idx === 0 ? 700 : 500, color: idx === 0 ? C.ink : C.muted }
      : { size: 10.2, weight: 600, color: C.ink, ...item }
  );
  const gap = 14.5;
  const totalSpan = (items.length - 1) * gap;
  const startY = y + h / 2 - totalSpan / 2 + 3.8;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` +
    items.map((it, idx) =>
      `<text x="${x + w / 2}" y="${(startY + idx * gap).toFixed(1)}" text-anchor="middle" font-size="${it.size}" font-weight="${it.weight}" fill="${it.color}">${esc(it.t)}</text>`
    ).join('');
}

export const IGCSE_TOPIC_MODELS = {
  // === SECTION 1: THE BASIC ECONOMIC PROBLEM ===
  'igcse-scarcity-choice': () => svgWrap(560, 240, 'The basic economic problem: finite resources and infinite wants create scarcity, choice, three allocation questions, and economic vs free goods',
    mbox(16, 16, 152, 68, ['Finite Resources', '有限资源 (FOP)', '+ Infinite Wants', '无限欲望'], '#eef4fa', C.blue) +
    arrow(172, 50, 198, 50, C.amber) +
    mbox(202, 16, 134, 68, ['SCARCITY', '稀缺性', 'Forces Choice', '必须作出选择'], '#fdf4e3', C.amber) +
    arrow(340, 50, 366, 50, C.rust) +
    mbox(370, 16, 174, 68, ['3 Allocation Questions', '1. What to produce?', '2. How to produce?', '3. Who to produce for?'], '#fbeee9', C.rust) +
    mbox(16, 114, 256, 108, [
      'Economic Goods · 经济物品',
      'Require scarce resources to produce',
      'Have an Opportunity Cost (有机会成本)',
      'Usually command a price (e.g. food, cars)',
      'Note: State healthcare is STILL an economic good!'
    ], '#e8f4ef', C.teal) +
    mbox(288, 114, 256, 108, [
      'Free Goods · 免费物品',
      'Abundant in nature, zero resources used',
      'Zero Opportunity Cost (无机会成本)',
      'No price charged (e.g. sunlight, sea air)',
      '易错：免费发放≠Free Good（耗资源仍属经济品）'
    ], '#f4f7fa', C.slate)
  ),

  'igcse-fop-rewards': () => svgWrap(560, 242, 'Four factors of production, their factor rewards, and causes of changes in quantity and quality',
    mbox(16, 14, 126, 86, ['Land · 土地', 'Natural resources', '自然资源', 'Reward: Rent 地租'], '#e8f4ef', C.teal) +
    mbox(150, 14, 126, 86, ['Labour · 劳动力', 'Human effort', '体力与脑力劳动', 'Reward: Wages 工资'], '#eef4fa', C.blue) +
    mbox(284, 14, 126, 86, ['Capital · 资本', 'Human-made goods', '机器厂房设备', 'Reward: Interest 利息'], '#fdf4e3', C.amber) +
    mbox(418, 14, 126, 86, ['Enterprise · 企业家', 'Risk & organisation', '承担风险与决策', 'Reward: Profit 利润'], '#fbeee9', C.rust) +
    mbox(16, 118, 256, 108, [
      'Quantity of Factors ↑ · 要素数量增加',
      'Land: Reclamation, new mineral discovery',
      'Labour: Population growth, higher retirement age',
      'Capital: Net investment > depreciation',
      'Enterprise: Lower business taxes, deregulation'
    ], '#f6faf8', C.teal) +
    mbox(288, 118, 256, 108, [
      'Quality of Factors ↑ · 要素质量提升',
      'Land: Fertilisers, irrigation, less pollution',
      'Labour: Better education, training, healthcare',
      'Capital: Advances in technology & automation',
      'Enterprise: Management skills & experience'
    ], '#f5f8fc', C.blue)
  ),

  'igcse-opp-cost-agents': () => svgWrap(560, 238, 'Opportunity cost as the next best alternative foregone across consumers, workers, firms, and governments',
    mbox(116, 14, 328, 44, [
      'Opportunity Cost = Next Best Alternative Foregone',
      '机会成本 = 做出选择时所放弃的【唯一次优选项】的价值'
    ], '#fdf4e3', C.amber) +
    mbox(16, 76, 256, 68, ['Consumers · 消费者', 'Limited income & time', 'Buy a laptop → forego a smartphone'], '#eef4fa', C.blue) +
    mbox(288, 76, 256, 68, ['Workers · 劳动者', 'Choice of occupation / leisure', 'Work overtime → forego family leisure'], '#e8f4ef', C.teal) +
    mbox(16, 156, 256, 68, ['Producers / Firms · 企业', 'Limited budget & factory capacity', 'Build EV line → forego hybrid model'], '#fbeee9', C.rust) +
    mbox(288, 156, 256, 68, ['Governments · 政府', 'Limited tax revenue & resources', 'Spend on hospitals → forego new roads'], '#f4f6f9', C.slate)
  ),

  'igcse-ppc-model': () => svgWrap(560, 260, 'Production possibility curve showing efficient points on curve, inefficient point inside, unattainable point outside, movement along curve, and outward shift',
    axes(78, 36, 444, 210, 'Consumer Goods (消费品)', 'Capital Goods (资本品)') +
    `<path d="M78 68 C 190 72, 286 122, 344 210" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<path d="M78 46 C 228 50, 342 110, 412 210" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
    guide(78, 210, 188.8, 88.8, 'Y₁', 'X₁') +
    guide(78, 210, 277.4, 137.5, 'Y₂', 'X₂') +
    arrow(204, 96, 260, 126, C.amber) +
    arrow(272, 112, 304, 94, C.teal) +
    pt(188.8, 88.8, 'A', 7, -7, C.blue) +
    pt(277.4, 137.5, 'B', 9, 4, C.amber) +
    txt(222, 130, 'OC = Y₁−Y₂', C.amber, 9.8, 'middle') +
    pt(138, 174, 'U (Inefficient 闲置)', 8, 4, C.slate) +
    pt(382, 86, 'W (Unattainable on PPC₁)', 8, -5, C.rust) +
    txt(348, 204, 'PPC₁', C.blue, 11) +
    txt(416, 204, 'PPC₂ (Growth 增长)', C.teal, 11)
  ),

  // === SECTION 2: THE ALLOCATION OF RESOURCES ===
  'igcse-market-allocation': () => svgWrap(560, 232, 'How markets allocate resources via interaction of buyers, sellers, and the price mechanism',
    mbox(16, 22, 146, 86, ['Buyers (Consumers)', '需求方 · 消费者', 'Express wants via', 'Willingness & Ability'], '#eef4fa', C.blue) +
    arrow(166, 65, 198, 65, C.blue) +
    mbox(202, 16, 156, 98, ['MARKET · 市场', 'Physical or Online', 'Price Mechanism', '价格机制（信号+激励）', 'Sets Equilibrium Price'], '#fdf4e3', C.amber) +
    arrow(394, 65, 362, 65, C.teal) +
    mbox(398, 22, 146, 86, ['Sellers (Producers)', '供给方 · 企业', 'Respond to profit', 'incentives & costs'], '#e8f4ef', C.teal) +
    arrow(280, 118, 280, 140, C.ink) +
    mbox(16, 144, 168, 70, ['What to produce?', 'High demand → P↑', 'Profit↑ → More output'], '#f6faf8', C.teal) +
    mbox(196, 144, 168, 70, ['How to produce?', 'Cost-minimising mix', 'Labour vs Capital'], '#f5f8fc', C.blue) +
    mbox(376, 144, 168, 70, ['Who to produce for?', 'Those willing & able', 'to pay market price'], '#fbeee9', C.rust)
  ),

  'igcse-demand-shift': () => svgWrap(560, 260, 'Distinction between extension or contraction along a demand curve due to price versus shift of the demand curve due to non-price factors',
    txt(144, 20, 'Movement Along D · 沿线移动 (自身价格变)', C.blue, 11, 'middle', 700) +
    axes(44, 46, 244, 206, 'Price', 'Quantity') +
    `<path d="M72 64 L224 190" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    guide(44, 206, 114, 99, 'P₁', 'Q₁') +
    guide(44, 206, 174, 149, 'P₂', 'Q₂') +
    pt(114, 99, 'A', 8, -5, C.blue) + pt(174, 149, 'B', 8, -5, C.teal) +
    arrow(124, 108, 162, 139, C.teal) +
    txt(146, 176, 'P↓ → Extension 扩张', C.teal, 10, 'middle') +
    txt(420, 20, 'Shift of D · 整线平移 (非价格因素变)', C.rust, 11, 'middle', 700) +
    axes(320, 46, 526, 206, 'Price', 'Quantity') +
    `<path d="M368 62 L478 188" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    `<path d="M412 58 L516 178" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="5 3"/>` +
    `<path d="M332 76 L432 192" fill="none" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
    arrow(418, 114, 456, 114, C.teal) + arrow(406, 134, 372, 134, C.rust) +
    txt(482, 192, 'D₁', C.slate, 10.5) + txt(520, 182, 'D₂↑', C.teal, 10.5) + txt(436, 198, 'D₃↓', C.rust, 10.5)
  ),

  'igcse-supply-shift': () => svgWrap(560, 260, 'Distinction between extension or contraction along a supply curve due to price versus shift of the supply curve due to non-price factors',
    txt(144, 20, 'Movement Along S · 沿线移动 (自身价格变)', C.teal, 11, 'middle', 700) +
    axes(44, 46, 244, 206, 'Price', 'Quantity') +
    `<path d="M72 190 L224 64" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    guide(44, 206, 114, 155, 'P₁', 'Q₁') +
    guide(44, 206, 174, 105, 'P₂', 'Q₂') +
    pt(114, 155, 'A', -8, -8, C.teal, 'end') + pt(174, 105, 'B', -8, -8, C.blue, 'end') +
    arrow(124, 146, 162, 115, C.blue) +
    txt(152, 180, 'P↑ → Extension 扩张', C.blue, 10, 'middle') +
    txt(420, 20, 'Shift of S · 整线平移 (成本/技术/税补)', C.rust, 11, 'middle', 700) +
    axes(320, 46, 526, 206, 'Price', 'Quantity') +
    `<path d="M358 188 L474 62" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    `<path d="M402 192 L516 68" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="5 3"/>` +
    `<path d="M326 168 L430 56" fill="none" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
    arrow(416, 126, 456, 126, C.teal) + arrow(402, 104, 366, 104, C.rust) +
    txt(478, 62, 'S₁', C.slate, 10.5) + txt(520, 68, 'S₂↑', C.teal, 10.5) + txt(434, 56, 'S₃↓', C.rust, 10.5)
  ),

  'igcse-market-equilibrium': () => svgWrap(560, 260, 'Market equilibrium price and quantity versus disequilibrium surplus above equilibrium and shortage below equilibrium',
    axes(76, 36, 444, 210, 'Price ($)', 'Quantity (Q)') +
    `<path d="M108 54 L416 196" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M108 196 L416 54" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    `<line x1="76" y1="86" x2="366" y2="86" stroke="${C.rust}" stroke-width="1.5" stroke-dasharray="5 3"/>` +
    `<line x1="76" y1="164" x2="366" y2="164" stroke="${C.amber}" stroke-width="1.5" stroke-dasharray="5 3"/>` +
    guide(76, 210, 262, 125, 'Pe', 'Qe') +
    txt(70, 90, 'P_high', C.rust, 10.2, 'end') + txt(70, 168, 'P_low', C.amber, 10.2, 'end') +
    arrow(262, 88, 262, 114, C.rust) + arrow(262, 162, 262, 136, C.amber) +
    txt(262, 78, 'Surplus / Excess Supply (Qs > Qd) → P↓', C.rust, 10.2, 'middle') +
    txt(262, 180, 'Shortage / Excess Demand (Qd > Qs) → P↑', C.amber, 10.2, 'middle') +
    pt(262, 125, 'Equilibrium E', 10, 4, C.ink) +
    txt(420, 56, 'S', C.teal, 12) + txt(420, 198, 'D', C.blue, 12)
  ),

  'igcse-price-changes': () => svgWrap(560, 260, 'How an increase in demand raises price and quantity while an increase in supply lowers price and raises quantity',
    txt(144, 20, 'Demand Increase (D₁ → D₂): P↑, Q↑', C.blue, 11, 'middle', 700) +
    axes(44, 46, 248, 206, 'Price', 'Quantity') +
    `<path d="M68 188 L224 62" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
    `<path d="M68 76 L192 186" fill="none" stroke="${C.slate}" stroke-width="2.1"/>` +
    `<path d="M112 58 L236 168" fill="none" stroke="${C.blue}" stroke-width="2.4" stroke-dasharray="5 3"/>` +
    guide(44, 206, 134.1, 134.6, 'P₁', 'Q₁') + guide(44, 206, 167.7, 107.4, 'P₂', 'Q₂') +
    pt(134.1, 134.6, 'E₁', -10, -4, C.slate, 'end') + pt(167.7, 107.4, 'E₂', 8, -4, C.blue) +
    txt(228, 62, 'S', C.teal, 11) + txt(196, 190, 'D₁', C.slate, 10.5) + txt(240, 170, 'D₂', C.blue, 10.5) +
    txt(420, 20, 'Supply Increase (S₁ → S₂): P↓, Q↑', C.teal, 11, 'middle', 700) +
    axes(320, 46, 526, 206, 'Price', 'Quantity') +
    `<path d="M348 60 L504 188" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
    `<path d="M346 168 L466 56" fill="none" stroke="${C.slate}" stroke-width="2.1"/>` +
    `<path d="M392 192 L512 80" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="5 3"/>` +
    guide(320, 206, 408.5, 109.7, 'P₁', 'Q₁') + guide(320, 206, 446.7, 141, 'P₂', 'Q₂') +
    pt(408.5, 109.7, 'E₁', -10, -4, C.slate, 'end') + pt(446.7, 141, 'E₂', 8, 5, C.teal) +
    txt(508, 190, 'D', C.blue, 11) + txt(470, 56, 'S₁', C.slate, 10.5) + txt(516, 80, 'S₂', C.teal, 10.5)
  ),

  'igcse-ped-five-cases': () => {
    const cards = [
      { x: 13, fill: '#fbeee9', stroke: C.rust, title: 'Perfectly Inelastic', val: 'PED = 0', zh: '完全无弹性', tSize: 9.2,
        curve: x => `<line x1="${x + 53}" y1="76" x2="${x + 53}" y2="130" stroke="${C.rust}" stroke-width="2.6"/>` },
      { x: 121, fill: '#fdf4e3', stroke: C.amber, title: 'Inelastic', val: '0 < |PED| < 1', zh: '缺乏弹性', tSize: 10.2,
        curve: x => `<line x1="${x + 41}" y1="76" x2="${x + 65}" y2="130" stroke="${C.amber}" stroke-width="2.6"/>` },
      { x: 229, fill: '#f4f6f9', stroke: C.slate, title: 'Unitary Elastic', val: '|PED| = 1', zh: '单位弹性', tSize: 10.0,
        curve: x => `<path d="M${x + 26} 76 Q ${x + 36} 120 ${x + 82} 128" fill="none" stroke="${C.slate}" stroke-width="2.6"/>` },
      { x: 337, fill: '#eef4fa', stroke: C.blue, title: 'Elastic', val: '|PED| > 1', zh: '富有弹性', tSize: 10.2,
        curve: x => `<line x1="${x + 26}" y1="90" x2="${x + 82}" y2="118" stroke="${C.blue}" stroke-width="2.6"/>` },
      { x: 445, fill: '#e8f4ef', stroke: C.teal, title: 'Perfectly Elastic', val: 'PED = ∞', zh: '完全弹性', tSize: 9.3,
        curve: x => `<line x1="${x + 24}" y1="104" x2="${x + 82}" y2="104" stroke="${C.teal}" stroke-width="2.6"/>` },
    ];
    const topPanels = cards.map(c =>
      `<rect x="${c.x}" y="12" width="102" height="140" rx="6" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.4"/>` +
      `<text x="${c.x + 51}" y="27" text-anchor="middle" font-size="${c.tSize}" font-weight="700" fill="${C.ink}">${esc(c.title)}</text>` +
      `<text x="${c.x + 51}" y="42" text-anchor="middle" font-size="9.6" font-weight="650" fill="${c.stroke}">${esc(c.val)}</text>` +
      `<text x="${c.x + 51}" y="56" text-anchor="middle" font-size="9.4" font-weight="500" fill="${C.muted}">${esc(c.zh)}</text>` +
      `<line x1="${c.x + 8}" y1="64" x2="${c.x + 94}" y2="64" stroke="${c.stroke}" stroke-opacity="0.25" stroke-width="1"/>` +
      `<path d="M${c.x + 19} 72 V134 H${c.x + 87}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>` +
      `<text x="${c.x + 13}" y="78" text-anchor="middle" font-size="8.2" font-weight="650" fill="${C.muted}">P</text>` +
      `<text x="${c.x + 87}" y="144" text-anchor="middle" font-size="8.2" font-weight="650" fill="${C.muted}">Q</text>` +
      c.curve(c.x)
    ).join('');
    return svgWrap(560, 250, 'Five official CIE 0455 categories of Price Elasticity of Demand from perfectly inelastic to perfectly elastic',
      topPanels +
      mbox(13, 164, 534, 74, [
        'Total Revenue / Consumer Expenditure Rule (TR = P × Q):',
        'Inelastic (|PED| < 1):  P ↑ → TR ↑  (Same direction 同向)   |   Unitary (|PED| = 1):  TR unchanged',
        'Elastic (|PED| > 1):  P ↑ → TR ↓,  P ↓ → TR ↑  (Opposite direction 反向)'
      ], '#f8fbfe', C.blue)
    );
  },

  'igcse-pes-five-cases': () => svgWrap(560, 272, 'Five official CIE 0455 categories of Price Elasticity of Supply from perfectly inelastic to perfectly elastic',
    axes(76, 36, 444, 184, 'Price ($)', 'Quantity Supplied (Qs)') +
    `<line x1="168" y1="50" x2="168" y2="184" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<line x1="216" y1="184" x2="314" y2="54" stroke="${C.amber}" stroke-width="2.4"/>` +
    `<line x1="76" y1="184" x2="366" y2="68" stroke="${C.slate}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
    `<line x1="76" y1="138" x2="394" y2="96" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<line x1="76" y1="158" x2="424" y2="158" stroke="${C.teal}" stroke-width="2.4"/>` +
    txt(168, 44, 'PES=0', C.rust, 10.2, 'middle') +
    txt(318, 56, 'PES<1 (cuts Q-axis)', C.amber, 10.2) +
    txt(370, 72, 'PES=1 (origin)', C.slate, 10.2) +
    txt(398, 98, 'PES>1 (cuts P-axis)', C.blue, 10.2) +
    txt(428, 161, 'PES=∞', C.teal, 10.2) +
    mbox(22, 224, 516, 36, ['PES Determinants: Time period · Spare capacity · Stocks/perishability · Factor mobility'], '#fdf4e3', C.amber)
  ),

  'igcse-market-system': () => svgWrap(560, 238, 'Market economic system advantages versus disadvantages comparison',
    mbox(116, 12, 328, 42, ['Market Economic System · 市场经济体制', 'Private ownership + Price mechanism allocates resources'], '#eef4fa', C.blue) +
    mbox(16, 68, 256, 154, [
      'Advantages · 核心优势',
      '1. Consumer sovereignty (消费者主权)',
      '2. Profit motive drives efficiency & low costs',
      '3. Competition boosts innovation & choice',
      '4. Rapid automatic response to demand shifts',
      '5. Freedom of choice for workers & firms'
    ], '#e8f4ef', C.teal) +
    mbox(288, 68, 256, 154, [
      'Disadvantages · 固有缺陷',
      '1. Public goods omitted (free-rider problem)',
      '2. Merit under-consumed; demerit over-used',
      '3. External costs ignored (pollution / climate)',
      '4. Monopolies restrict supply & raise prices',
      '5. Wide income & wealth inequality'
    ], '#fbeee9', C.rust)
  ),

  'igcse-market-failure': () => svgWrap(560, 254, 'Market failure conceptual map: social costs, social benefits, and four forms of resource misallocation (no D&S diagram required)',
    mbox(16, 12, 256, 52, ['Social Cost (SC) = PC + EC', 'Private Cost + External Cost', '社会成本 = 私人成本 + 外部成本'], '#fbeee9', C.rust) +
    mbox(288, 12, 256, 52, ['Social Benefit (SB) = PB + EB', 'Private Benefit + External Benefit', '社会收益 = 私人收益 + 外部收益'], '#e8f4ef', C.teal) +
    mbox(16, 78, 256, 72, ['Demerit Goods & External Costs', 'Over-consumed / Over-produced', 'e.g. cigarettes, coal pollution (环境损害)'], '#fdf4e3', C.amber) +
    mbox(288, 78, 256, 72, ['Merit Goods & External Benefits', 'Under-consumed / Under-produced', 'e.g. healthcare, education, renewables'], '#eef4fa', C.blue) +
    mbox(16, 162, 256, 76, ['Public Goods · 公共物品', 'Non-rival & Non-excludable → Free riders', 'Non-provision by private markets (街灯/国防)'], '#f4f6f9', C.slate) +
    mbox(288, 162, 256, 76, ['Abuse of Monopoly Power · 垄断滥用', 'Single seller restricts supply → Higher price', 'Lower output & reduced consumer choice'], '#fbeee9', C.rust)
  ),

  'igcse-govt-intervention': () => svgWrap(560, 272, 'Four required CIE 0455 government intervention diagrams: maximum price, minimum price, indirect taxation, and subsidies',
    // Top-Left: Maximum Price
    txt(144, 16, '1. Maximum Price 最高限价 (< Pe)', C.rust, 10.5, 'middle', 700) +
    `<path d="M40 26V122H248" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<path d="M62 34 L224 114" fill="none" stroke="${C.blue}" stroke-width="2"/><path d="M62 114 L224 34" fill="none" stroke="${C.teal}" stroke-width="2"/>` +
    `<line x1="40" y1="94" x2="236" y2="94" stroke="${C.rust}" stroke-width="2"/>` +
    txt(36, 98, 'Pmax', C.rust, 9.5, 'end') + txt(143, 108, 'Shortage 短缺', C.rust, 9.5, 'middle') +
    // Top-Right: Minimum Price
    txt(420, 16, '2. Minimum Price 最低限价 (> Pe)', C.amber, 10.5, 'middle', 700) +
    `<path d="M316 26V122H524" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<path d="M338 34 L500 114" fill="none" stroke="${C.blue}" stroke-width="2"/><path d="M338 114 L500 34" fill="none" stroke="${C.teal}" stroke-width="2"/>` +
    `<line x1="316" y1="54" x2="512" y2="54" stroke="${C.amber}" stroke-width="2"/>` +
    txt(312, 58, 'Pmin', C.amber, 9.5, 'end') + txt(419, 46, 'Surplus 过剩', C.amber, 9.5, 'middle') +
    // Bottom-Left: Indirect Tax
    txt(144, 152, '3. Indirect Tax 间接税 (S₁ → S₂ 左上移)', C.rust, 10.5, 'middle', 700) +
    `<path d="M40 162V256H248" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<path d="M64 170 L226 246" fill="none" stroke="${C.blue}" stroke-width="2"/>` +
    `<path d="M72 248 L224 172" fill="none" stroke="${C.slate}" stroke-width="1.8"/>` +
    `<path d="M56 226 L194 158" fill="none" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="4 3"/>` +
    arrow(158, 206, 130, 192, C.rust) + txt(228, 174, 'S₁', C.slate, 9.5) + txt(198, 164, 'S₂(Tax)', C.rust, 9.5) +
    // Bottom-Right: Subsidy
    txt(420, 152, '4. Subsidy 政府补贴 (S₁ → S₂ 右下移)', C.teal, 10.5, 'middle', 700) +
    `<path d="M316 162V256H524" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<path d="M340 170 L502 246" fill="none" stroke="${C.blue}" stroke-width="2"/>` +
    `<path d="M336 228 L474 160" fill="none" stroke="${C.slate}" stroke-width="1.8"/>` +
    `<path d="M362 250 L508 178" fill="none" stroke="${C.teal}" stroke-width="2.2" stroke-dasharray="4 3"/>` +
    arrow(412, 192, 444, 206, C.teal) + txt(478, 164, 'S₁', C.slate, 9.5) + txt(510, 180, 'S₂(Sub)', C.teal, 9.5)
  ),

  // === SECTION 3: MICROECONOMIC DECISION-MAKERS ===
  'igcse-money-banking': () => svgWrap(560, 254, 'Functions and characteristics of money plus roles of central banks versus commercial banks',
    mbox(16, 12, 528, 68, [
      '4 Functions of Money · 货币四大职能',
      'Medium of Exchange · Measure of Value · Store of Value · Standard of Deferred Payment',
      'Characteristics: Generally acceptable · Portable · Divisible · Durable · Scarce · Homogeneous'
    ], '#fdf4e3', C.amber) +
    mbox(16, 94, 256, 146, [
      'Central Bank · 中央银行',
      '1. Issues notes & coins (发行法定货币)',
      '2. Sets interest rates & monetary policy',
      '3. Banker to the government & national debt',
      '4. Banker to banks (Lender of last resort)',
      '5. Holds gold & foreign currency reserves',
      '6. Regulates & supervises the banking system'
    ], '#eef4fa', C.blue) +
    mbox(288, 94, 256, 146, [
      'Commercial Banks · 商业银行',
      '1. Accept deposits from households & firms',
      '2. Make loans, mortgages & overdrafts',
      '3. Enable payments (cards, transfers, cheques)',
      '4. Foreign currency exchange & safe custody',
      '5. Financial advice & insurance services',
      'Goal: Profit maximisation for shareholders'
    ], '#e8f4ef', C.teal)
  ),

  'igcse-households-decisions': () => svgWrap(560, 238, 'Five official CIE 0455 influences on households spending, saving, and borrowing',
    mbox(16, 14, 168, 62, ['1. Income · 收入', 'Disposable income ↑', 'Spending ↑ & Saving ↑'], '#eef4fa', C.blue) +
    mbox(196, 14, 168, 62, ['2. Interest Rate · 利率', 'Rate ↑ → Saving ↑', 'Borrowing ↓ & Spending ↓'], '#e8f4ef', C.teal) +
    mbox(376, 14, 168, 62, ['3. Confidence · 信心', 'Optimism ↑ → Spending ↑', 'Borrowing ↑, Saving ↓'], '#fdf4e3', C.amber) +
    mbox(96, 90, 174, 62, ['4. Age · 年龄结构', 'Young borrow/spend; Mid-age', 'save; Retired dissave'], '#fbeee9', C.rust) +
    mbox(290, 90, 174, 62, ['5. Culture · 文化观念', 'Social norms on thrift vs', 'debt & family support'], '#f4f6f9', C.slate) +
    mbox(16, 168, 528, 54, [
      'Household Budget:   Disposable Income = Spending (Consumption) + Saving',
      'Savings Ratio = (Saving ÷ Disposable Income) × 100%   ｜   Higher Income → Higher Saving'
    ], '#f8fbfe', C.blue)
  ),

  'igcse-labour-nmw': () => svgWrap(560, 260, 'Labour market equilibrium and effect of a National Minimum Wage set above equilibrium creating excess supply of labour',
    axes(82, 36, 444, 210, 'Wage Rate ($/hr)', 'Quantity of Labour (L)') +
    `<path d="M112 56 L414 196" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M112 196 L414 56" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    `<line x1="82" y1="88" x2="424" y2="88" stroke="${C.rust}" stroke-width="2.4"/>` +
    guide(82, 210, 263, 126, 'We', 'Qe') +
    `<line x1="181" y1="88" x2="181" y2="210" stroke="${C.rust}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    `<line x1="345" y1="88" x2="345" y2="210" stroke="${C.rust}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    txt(76, 92, 'NMW', C.rust, 10.8, 'end', 700) +
    txt(181, 224, 'Qd', C.rust, 10.5, 'middle') + txt(345, 224, 'Qs', C.rust, 10.5, 'middle') +
    arrow(190, 74, 336, 74, C.rust) +
    txt(263, 66, 'Excess Supply of Labour / Unemployment (Qs − Qd)', C.rust, 10.2, 'middle', 700) +
    pt(263, 126, 'E', 9, 4, C.ink) + pt(181, 88, '', 0, 0, C.rust) + pt(345, 88, '', 0, 0, C.rust) +
    txt(418, 56, 'S_L', C.teal, 11.5) + txt(418, 198, 'D_L', C.blue, 11.5)
  ),

  'igcse-atc-eos': () => svgWrap(560, 282, 'U-shaped average total cost curve illustrating economies of scale, optimum output, and diseconomies of scale',
    axes(76, 36, 444, 192, 'Average Total Cost ($)', 'Output (Q)') +
    `<path d="M108 60 Q 258 206 416 66" fill="none" stroke="${C.blue}" stroke-width="2.8"/>` +
    guide(76, 192, 258.5, 134.5, 'ATC_min', 'Q_opt') +
    arrow(132, 78, 206, 118, C.teal) +
    arrow(314, 118, 388, 78, C.rust) +
    txt(166, 60, 'Economies of Scale', C.teal, 10.8, 'middle', 700) +
    txt(166, 74, '规模经济 (ATC ↓)', C.teal, 10, 'middle') +
    txt(342, 58, 'Diseconomies of Scale', C.rust, 10.6, 'middle', 700) +
    txt(342, 72, '规模不经济 (ATC ↑)', C.rust, 9.8, 'middle') +
    pt(258.5, 134.5, 'Optimum Output 最优产量', 0, -18, C.ink, 'middle') +
    txt(424, 72, 'ATC', C.blue, 11.5) +
    mbox(22, 232, 516, 40, [
      'Types of Mergers · 三大并购类型',
      'Horizontal (同业横向) · Vertical Forward/Backward (上下游纵向) · Conglomerate (跨业混合)'
    ], '#fdf4e3', C.amber)
  ),

  'igcse-production-productivity': () => svgWrap(560, 238, 'Difference between production and productivity plus labour-intensive versus capital-intensive choices and investment impact',
    mbox(16, 14, 256, 78, [
      'Production · 总产量 (Total Output)',
      'Total goods & services produced in a period',
      'Can rise simply by hiring MORE inputs',
      '(即使单人效率不变，多雇人也能增加总产量)'
    ], '#eef4fa', C.blue) +
    mbox(288, 14, 256, 78, [
      'Productivity · 生产率 (Efficiency)',
      'Output per input (e.g. Output / Worker)',
      'Rises via Investment, Tech & Training',
      'Productivity ↑ → ATC ↓ → Competitiveness ↑'
    ], '#e8f4ef', C.teal) +
    mbox(16, 108, 256, 114, [
      'Labour-Intensive · 劳动密集型',
      'High proportion of labour relative to capital',
      'Pros: Flexible, personalised, creates jobs',
      'Cons: Human error, lower speed, training cost',
      'Common when labour is abundant & cheap'
    ], '#fdf4e3', C.amber) +
    mbox(288, 108, 256, 114, [
      'Capital-Intensive · 资本密集型',
      'High proportion of machinery & automation',
      'Pros: High speed, 24/7 consistency, low unit cost',
      'Cons: High fixed setup cost, maintenance, job loss',
      'Investment ↑ → Modern Capital ↑ → Productivity ↑'
    ], '#fbeee9', C.rust)
  ),

  'igcse-costs-curves': () => svgWrap(560, 260, 'Firms total cost curves (TC, VC, FC) and average cost curves (ATC, AVC, AFC) required for CIE 0455',
    txt(144, 20, 'Total Costs · 总成本曲线 (TC = FC + VC)', C.blue, 11, 'middle', 700) +
    axes(44, 46, 246, 206, 'Cost ($)', 'Output (Q)') +
    `<line x1="44" y1="166" x2="232" y2="166" stroke="${C.slate}" stroke-width="2.2"/>` +
    `<path d="M44 206 Q 130 164 226 98" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
    `<path d="M44 166 Q 130 124 226 58" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
    txt(230, 60, 'TC', C.rust, 11) + txt(230, 102, 'VC', C.teal, 11) + txt(236, 170, 'FC', C.slate, 11) +
    txt(420, 20, 'Average Costs · 平均成本曲线 (ATC = AFC + AVC)', C.teal, 11, 'middle', 700) +
    axes(320, 46, 524, 206, 'Cost/Unit', 'Output (Q)') +
    `<path d="M338 66 Q 368 176 508 194" fill="none" stroke="${C.slate}" stroke-width="2"/>` +
    `<path d="M346 142 Q 416 176 508 122" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
    `<path d="M346 74 Q 422 146 508 88" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    txt(512, 90, 'ATC', C.blue, 10.8) + txt(512, 124, 'AVC', C.teal, 10.8) + txt(512, 196, 'AFC', C.slate, 10.8)
  ),

  'igcse-market-types': () => svgWrap(560, 254, 'Comparison of competitive markets versus monopoly markets across price, quality, choice, and profit (no diagrams required)',
    mbox(16, 14, 256, 174, [
      'Competitive Markets · 竞争市场',
      'Many firms · Low barriers to entry & exit',
      'Price: Low (firms compete to attract buyers)',
      'Quality: High incentive to improve quality',
      'Choice: Wide variety for consumers',
      'Profit: Low in the long run (competed away)',
      'Risk: Small firms may lack economies of scale'
    ], '#e8f4ef', C.teal) +
    mbox(288, 14, 256, 174, [
      'Monopoly Markets · 垄断市场',
      'Single dominant firm · High barriers to entry',
      'Price: High (price maker, restricted supply)',
      'Quality: Risk of complacency (or high R&D)',
      'Choice: Very limited / no close substitutes',
      'Profit: High (can be reinvested in R&D)',
      'Advantage: Can enjoy huge economies of scale'
    ], '#fbeee9', C.rust) +
    mbox(16, 200, 528, 42, [
      '2027–2029 考纲边界 Note:',
      'Perfect/imperfect competition & monopoly diagrams are NOT required in CIE 0455!'
    ], '#fdf4e3', C.amber)
  ),

  // === SECTION 4: GOVERNMENT AND THE MACROECONOMY ===
  'igcse-macro-aims-conflicts': () => svgWrap(560, 250, 'Six official CIE 0455 macroeconomic aims including environmental sustainability and three policy conflicts',
    mbox(16, 12, 168, 48, ['1. Economic Growth', '经济增长 (Real GDP ↑)'], '#eef4fa', C.blue) +
    mbox(196, 12, 168, 48, ['2. Full Employment', '充分就业 / 低失业'], '#e8f4ef', C.teal) +
    mbox(376, 12, 168, 48, ['3. Stable Prices', '物价稳定 / 低通胀'], '#fdf4e3', C.amber) +
    mbox(16, 68, 168, 48, ['4. BOP Stability', '国际收支平衡'], '#f4f6f9', C.slate) +
    mbox(196, 68, 168, 48, ['5. Income Redistribution', '缩小收入差距'], '#fbeee9', C.rust) +
    mbox(376, 68, 168, 48, ['6. Env. Sustainability', '环境可持续性 (新考纲)'], '#e8f4ef', C.teal) +
    mbox(16, 132, 528, 106, [
      'Three Official Macroeconomic Aim Conflicts · 三大官方目标冲突',
      '① Full Employment vs. Stable Prices:  Jobs↑ → Wages & Total Demand↑ → Demand-Pull Inflation↑',
      '② Economic Growth vs. Environmental Sustainability:  Output↑ → Resource depletion & Emissions↑',
      '③ Full Employment vs. BOP Stability:  Incomes↑ → Import spending↑ → Current Account Deficit↑'
    ], '#fdf8ef', C.amber)
  ),

  'igcse-fiscal-policy': () => svgWrap(560, 258, 'Fiscal policy budget balance, expansionary versus contractionary measures, and tax classifications',
    mbox(16, 12, 528, 46, [
      'Government Budget Balance = Tax Revenue (T) − Government Spending (G)',
      'T > G: Budget Surplus (预算盈余)   ｜   G > T: Budget Deficit (预算赤字)'
    ], '#f4f6f9', C.ink) +
    mbox(16, 70, 256, 84, [
      'Expansionary Fiscal Policy · 扩张性财政',
      'G ↑ and/or Taxes ↓',
      'Disposable income & Total Demand ↑',
      'Target: Boost Growth & Cut Unemployment'
    ], '#e8f4ef', C.teal) +
    mbox(288, 70, 256, 84, [
      'Contractionary Fiscal Policy · 紧缩性财政',
      'G ↓ and/or Taxes ↑',
      'Disposable income & Total Demand ↓',
      'Target: Control Demand-Pull Inflation & CA Deficit'
    ], '#fbeee9', C.rust) +
    mbox(16, 168, 256, 78, [
      'Direct vs. Indirect Taxes · 直接税 vs 间接税',
      'Direct: On income/profit (Income, Corporation tax)',
      'Indirect: On spending (VAT/GST, Excise duties)'
    ], '#eef4fa', C.blue) +
    mbox(288, 168, 256, 78, [
      'Progressive / Proportional / Regressive',
      'Progressive: Higher % paid as income rises',
      'Regressive: Lower % of income paid by rich (VAT)'
    ], '#fdf4e3', C.amber)
  ),

  'igcse-monetary-policy': () => svgWrap(560, 240, 'Monetary policy instruments (interest rates, money supply, exchange rate) and transmission to macroeconomic aims',
    mbox(16, 14, 168, 64, ['1. Interest Rate (r)', '中央银行基准利率', 'Cost of borrowing &', 'reward for saving'], '#eef4fa', C.blue) +
    mbox(196, 14, 168, 64, ['2. Money Supply', '货币供应量', 'Total stock of money', 'circulating in economy'], '#e8f4ef', C.teal) +
    mbox(376, 14, 168, 64, ['3. Exchange Rate', '外汇汇率调节', 'Buying/selling currency', 'affects X & M prices'], '#fdf4e3', C.amber) +
    arrow(100, 82, 140, 108, C.teal) + arrow(280, 82, 280, 108, C.ink) + arrow(460, 82, 420, 108, C.rust) +
    mbox(16, 112, 256, 112, [
      'Expansionary Monetary Policy · 宽松货币',
      'Interest rate ↓ / Money supply ↑ / Currency ↓',
      '→ Borrowing ↑, Saving ↓, Investment ↑, Exports ↑',
      '→ Total Demand ↑ → Real GDP ↑ & Jobs ↑',
      'Risk: Demand-pull inflation & higher imports'
    ], '#e8f4ef', C.teal) +
    mbox(288, 112, 256, 112, [
      'Contractionary Monetary Policy · 紧缩货币',
      'Interest rate ↑ / Money supply ↓ / Currency ↑',
      '→ Borrowing ↓, Saving ↑, Investment ↓, Exports ↓',
      '→ Total Demand ↓ → Demand-Pull Inflation ↓',
      'Risk: Slower growth & higher unemployment'
    ], '#fbeee9', C.rust)
  ),

  'igcse-supply-side-policy': () => svgWrap(560, 246, 'Seven official CIE 0455 supply-side policy measures and their long-run effects on productive capacity and macroeconomic aims',
    mbox(16, 12, 168, 50, ['Education & Training', '教育与职业培训 (技能↑)'], '#eef4fa', C.blue) +
    mbox(196, 12, 168, 50, ['Infrastructure Spending', '基础设施投资 (2027新增)'], '#e8f4ef', C.teal) +
    mbox(376, 12, 168, 50, ['Labour Market Reforms', '劳动力市场改革 (流动性↑)'], '#fdf4e3', C.amber) +
    mbox(16, 72, 126, 50, ['Lower Direct Tax', '降低直接税'], '#f4f6f9', C.slate) +
    mbox(150, 72, 126, 50, ['Deregulation', '放松行业管制'], '#f4f6f9', C.slate) +
    mbox(284, 72, 126, 50, ['Work & Invest', '激励就业与投资'], '#f4f6f9', C.slate) +
    mbox(418, 72, 126, 50, ['Privatisation', '国企私有化'], '#f4f6f9', C.slate) +
    arrow(280, 126, 280, 146, C.teal) +
    mbox(16, 150, 528, 84, [
      'Long-Run Effects · 长期供给侧效应 (Productive Capacity & Total Supply ↑)',
      '✓ Sustainable Economic Growth ↑   ✓ Lower Cost-Push Inflation   ✓ Lower Structural Unemployment',
      '✓ Stronger Export Competitiveness (BOP↑)   ｜   Evaluation: Long time lags & high fiscal cost!'
    ], '#e8f4ef', C.teal)
  ),

  'igcse-growth-recession': () => svgWrap(560, 256, 'Real GDP trajectory showing economic growth versus recession and the three official CIE 0455 causes',
    axes(76, 36, 444, 164, 'Real GDP', 'Time (Quarters)') +
    `<path d="M84 150 Q 152 104 218 82 Q 266 66 306 112 Q 344 134 428 56" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<rect x="252" y="76" width="74" height="88" fill="${C.rustFill}"/>` +
    txt(154, 88, 'Growth 经济增长', C.teal, 10.5, 'middle', 700) +
    txt(289, 68, 'Recession 衰退', C.rust, 10.5, 'middle', 700) +
    txt(289, 152, '≥2 Qtrs ↓', C.rust, 9.6, 'middle') +
    txt(394, 54, 'Recovery 复苏', C.blue, 10.5, 'middle', 700) +
    mbox(16, 200, 528, 46, [
      '3 Official Causes of Growth (or Recession if falling):',
      '① Total Demand (C+I+G+X−M)   ｜   ② Quantity of Resources (要素数量)   ｜   ③ Quality of Resources (要素质量)'
    ], '#fdf4e3', C.amber)
  ),

  'igcse-unemployment-types': () => svgWrap(560, 246, 'Unemployment rate measurement via Labour Force Survey and four official 2027-2029 types of unemployment',
    mbox(16, 12, 528, 44, [
      'Measured via Labour Force Survey (ILO) — Note: Claimant Count REMOVED in 2027–2029!',
      'Unemployment Rate = (Number of Unemployed ÷ Labour Force) × 100%'
    ], '#eef4fa', C.blue) +
    mbox(16, 68, 256, 76, [
      '1. Frictional · 摩擦性失业',
      'Short-term job search between roles',
      'Policy: Better job info & lower benefits'
    ], '#f4f6f9', C.slate) +
    mbox(288, 68, 256, 76, [
      '2. Structural · 结构性失业',
      'Skills mismatch / industry decline / tech',
      'Policy: Retraining, education & mobility'
    ], '#fdf4e3', C.amber) +
    mbox(16, 156, 256, 76, [
      '3. Cyclical · 周期性失业',
      'Lack of Total Demand during a recession',
      'Policy: Expansionary fiscal & monetary'
    ], '#fbeee9', C.rust) +
    mbox(288, 156, 256, 76, [
      '4. Seasonal · 季节性失业 (2027 新增)',
      'Periodic fall in demand (tourism, farming)',
      'Policy: Off-season diversification & skills'
    ], '#e8f4ef', C.teal)
  ),

  'igcse-inflation-causes': () => svgWrap(560, 252, 'CPI inflation measurement, demand-pull versus cost-push causes, and winners vs losers',
    mbox(16, 12, 528, 46, [
      'Inflation: Sustained rise in general price level (Measured by weighted CPI)',
      'Deflation (definition only): Sustained fall in the general price level over time'
    ], '#f4f6f9', C.ink) +
    mbox(16, 70, 256, 84, [
      'Demand-Pull Inflation · 需求拉动型',
      'Total Demand rises faster than Total Supply',
      'Causes: Low interest rates, tax cuts, export boom',
      'Control: Contractionary fiscal/monetary policy'
    ], '#fbeee9', C.rust) +
    mbox(288, 70, 256, 84, [
      'Cost-Push Inflation · 成本推动型',
      'Rising production costs push firms to raise prices',
      'Causes: Higher wages, raw materials, tax',
      'Control: Supply-side policies & productivity ↑'
    ], '#fdf4e3', C.amber) +
    mbox(16, 168, 528, 70, [
      'Distributional & Economic Consequences · 通胀后果',
      'Hurt: Savers & Lenders (real value falls), Fixed-income groups, Exporters (loss of competitiveness)',
      'Benefit: Borrowers (repay loans with money of lower real purchasing power)'
    ], '#eef4fa', C.blue)
  ),

  // === SECTION 5: ECONOMIC DEVELOPMENT ===
  'igcse-living-standards': () => svgWrap(560, 246, 'Comparison of Real GDP per head and Human Development Index (HDI) indicators of living standards',
    mbox(16, 14, 256, 156, [
      'Real GDP per Head · 人均实际 GDP',
      'Formula: Real GDP ÷ Total Population',
      '✓ Easy to calculate & compare internationally',
      '✓ Captures average material output/income',
      '✕ Ignores income distribution (inequality)',
      '✕ Ignores leisure, hours & shadow economy',
      '✕ Ignores pollution & health/education quality'
    ], '#eef4fa', C.blue) +
    mbox(288, 14, 256, 156, [
      'Human Development Index (HDI · 0 to 1)',
      '3 Official Components 三大维度:',
      '① Health: Life expectancy at birth (预期寿命)',
      '② Education: Mean & expected years of schooling',
      '③ Income: GNI per head (PPP adjusted)',
      '✓ Broader measure of human wellbeing',
      '✕ Still omits inequality, environment & freedom'
    ], '#e8f4ef', C.teal) +
    mbox(16, 184, 528, 48, [
      'Why Living Standards Differ Within & Between Countries:',
      'Productivity · Education & Skills · Healthcare · Income Distribution · Capital/Tech · Stability'
    ], '#fdf4e3', C.amber)
  ),

  'igcse-poverty-policies': () => svgWrap(560, 260, 'Absolute versus relative poverty, five causes including environmental factors, and six official alleviation policies',
    mbox(16, 12, 256, 62, [
      'Absolute Poverty · 绝对贫困',
      'Unable to afford basic survival needs',
      '(Food, clean water, shelter, basic clothing)'
    ], '#fbeee9', C.rust) +
    mbox(288, 12, 256, 62, [
      'Relative Poverty · 相对贫困',
      'Income significantly below society average',
      'Cannot afford normal standard of living'
    ], '#fdf4e3', C.amber) +
    mbox(16, 86, 528, 60, [
      '5 Official Causes of Poverty · 五大官方成因:',
      'Unemployment (失业) · Low Wages (低薪) · Illness (疾病)',
      'Age (年老) · Environmental Factors (气候灾害/环境恶化)'
    ], '#f4f6f9', C.slate) +
    mbox(16, 158, 528, 88, [
      '6 Official Policies to Alleviate Poverty & Redistribute Income · 六大减贫政策:',
      '1. Promoting Economic Growth (促增长创就业)   ｜   2. Improved Education (教育提技能)',
      '3. Improved Healthcare Provision (医疗提健康 — 新考纲)   ｜   4. More Generous State Benefits (社会福利)',
      '5. Progressive Taxation (累进税再分配)   ｜   6. National Minimum Wage (法定最低工资)'
    ], '#e8f4ef', C.teal)
  ),

  'igcse-optimum-population': () => svgWrap(560, 280, 'Optimum population curve showing output per head rising in under-population, peaking at optimum population, and falling in over-population',
    axes(80, 36, 444, 184, 'Output per Head (人均产出)', 'Population Size (人口规模)') +
    `<path d="M96 172 Q 258 32 420 172" fill="none" stroke="${C.blue}" stroke-width="2.8"/>` +
    guide(80, 184, 258, 102, 'Max', 'P*') +
    pt(258, 102, 'Optimum Population 最适人口', 0, -14, C.teal, 'middle') +
    pt(167.3, 124, '', 0, 0, C.amber) +
    pt(348.7, 124, '', 0, 0, C.rust) +
    txt(186, 152, 'Under-populated', C.amber, 10.2, 'middle', 700) +
    txt(186, 166, '(Resources underused)', C.amber, 9.0, 'middle', 550) +
    txt(330, 152, 'Over-populated', C.rust, 10.2, 'middle', 700) +
    txt(330, 166, '(Resource strain)', C.rust, 9.0, 'middle', 550) +
    mbox(16, 226, 528, 42, [
      'Population Change = (Birth Rate − Death Rate) + Net Migration',
      'Net Migration = Immigration − Emigration   [Note: Population Pyramids removed in 2027–2029]'
    ], '#fdf4e3', C.amber)
  ),

  'igcse-dev-differences': () => svgWrap(560, 250, 'Eight official dimensions explaining differences in economic development between countries',
    mbox(16, 14, 126, 86, ['1. Income', 'Real GDP/head', 'Purchasing power'], '#eef4fa', C.blue) +
    mbox(150, 14, 126, 86, ['2. Productivity', 'Output per worker', 'Tech & capital'], '#e8f4ef', C.teal) +
    mbox(284, 14, 126, 86, ['3. Pop. Growth', 'High dependency', 'ratio strains funds'], '#fdf4e3', C.amber) +
    mbox(418, 14, 126, 86, ['4. Sector Mix', 'Primary → Secondary', '→ Tertiary shift'], '#fbeee9', C.rust) +
    mbox(16, 114, 126, 86, ['5. Saving & Inv.', 'Low income → Low', 'saving/investment'], '#f4f6f9', C.slate) +
    mbox(150, 114, 126, 86, ['6. Education', 'Literacy & skills', 'Human capital'], '#eef4fa', C.blue) +
    mbox(284, 114, 126, 86, ['7. Healthcare', 'Life expectancy', 'Worker health'], '#e8f4ef', C.teal) +
    mbox(418, 114, 126, 86, ['8. Natural Res.', 'Resource endowment', '& management'], '#fdf4e3', C.amber) +
    txt(280, 228, 'Vicious Cycle of Poverty: Low Income → Low Saving → Low Investment → Low Productivity', C.rust, 9.8, 'middle', 650)
  ),

  // === SECTION 6: INTERNATIONAL TRADE AND GLOBALISATION ===
  'igcse-specialisation-trade': () => svgWrap(560, 252, 'Specialisation by country and free trade: basis, advantages, and disadvantages',
    mbox(16, 12, 528, 50, [
      'Specialisation by Country: Focusing on lowest-cost / best-resource-allocation output',
      'Free Trade: Cross-border exchange without tariffs, quotas, or artificial barriers'
    ], '#eef4fa', C.blue) +
    mbox(16, 76, 256, 160, [
      'Advantages · 专业化与自贸优势',
      '1. Higher global output & efficiency',
      '2. Lower prices & wider consumer choice',
      '3. Economies of scale from larger world markets',
      '4. Faster spread of ideas & technology',
      '5. Export revenue boosts jobs & living standards'
    ], '#e8f4ef', C.teal) +
    mbox(288, 76, 256, 160, [
      'Disadvantages · 风险与代价',
      '1. Over-dependency on a few export products',
      '2. Structural unemployment in weak sectors',
      '3. Risk of supply chain disruption / trade wars',
      '4. Non-renewable resource depletion',
      '5. Infant domestic industries struggle to survive'
    ], '#fbeee9', C.rust)
  ),

  'igcse-globalisation-protection': () => svgWrap(560, 256, 'Causes of globalisation, role of MNCs, and four methods of trade protection',
    mbox(16, 12, 256, 102, [
      'Drivers of Globalisation · 全球化动因',
      '1. Lower trade restrictions (WTO / FTAs)',
      '2. Falling transport costs (containerisation)',
      '3. Falling communication costs (Internet)',
      '4. Expansion of MNCs across borders'
    ], '#eef4fa', C.blue) +
    mbox(288, 12, 256, 102, [
      'MNCs · 跨国公司利弊 (Host Country)',
      'Pros: FDI, jobs, tax revenue, tech transfer',
      'Cons: Profit repatriation, local firms pushed out',
      'Risk: Environmental damage & worker exploitation'
    ], '#e8f4ef', C.teal) +
    mbox(16, 128, 126, 68, ['Tariffs · 关税', 'Tax on imports', 'Raises import P', '& govt revenue'], '#fbeee9', C.rust) +
    mbox(150, 128, 126, 68, ['Import Quotas', '进口配额', 'Physical limit on', 'import quantity'], '#fdf4e3', C.amber) +
    mbox(284, 128, 126, 68, ['Subsidies · 补贴', 'Grants to home', 'firms → lower P', 'vs imports'], '#e8f4ef', C.teal) +
    mbox(418, 128, 126, 68, ['Embargoes · 禁运', 'Complete ban on', 'specific goods', 'or countries'], '#f4f6f9', C.slate) +
    txt(280, 222, 'Reasons: Infant / Declining / Strategic industries · Anti-dumping · CA Deficit', C.ink, 9.8, 'middle', 600) +
    txt(280, 238, 'Tax revenue · Restrict demerit goods · Promote environmental sustainability', C.muted, 9.6, 'middle', 550)
  ),

  'igcse-forex-floating': () => svgWrap(560, 282, 'Floating foreign exchange market showing currency appreciation from increased demand and impact on export and import prices',
    axes(82, 36, 444, 188, 'Price of £ in $ ($/£)', 'Quantity of £ (Q£)') +
    `<path d="M108 64 L352 176" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    `<path d="M184 46 L428 158" fill="none" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    `<path d="M108 176 L394 54" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    guide(82, 188, 234.5, 122.1, 'e₁', 'Q₁') +
    guide(82, 188, 294.2, 96.6, 'e₂↑', 'Q₂') +
    arrow(194, 92, 248, 92, C.blue) +
    pt(234.5, 122.1, 'E₁', -10, -4, C.slate, 'end') +
    pt(294.2, 96.6, 'E₂', 0, -10, C.blue, 'middle') +
    txt(296, 48, 'D£↑ → £ Appreciates (升值)', C.blue, 10.2, 'middle', 700) +
    txt(398, 56, 'S£', C.teal, 11.5) + txt(356, 178, 'D£₁', C.slate, 11) + txt(432, 160, 'D£₂', C.blue, 11) +
    mbox(16, 230, 528, 42, [
      'SPICED / WPIDEC: Appreciation → Exports Dearer (X↓), Imports Cheaper (M↑)',
      '2027–2029 Syllabus Note: Floating exchange rate only (Fixed rate system removed)'
    ], '#fdf4e3', C.amber)
  ),

  'igcse-current-account': () => svgWrap(560, 256, 'Structure of the Current Account of the Balance of Payments with its four official components and deficit consequences',
    mbox(16, 14, 126, 86, [{ t: '1. Trade in Goods', size: 10.0, weight: 700, color: C.ink }, '货物贸易 (Visible)', 'Exports − Imports', 'of physical goods'], '#eef4fa', C.blue) +
    mbox(150, 14, 126, 86, [{ t: '2. Trade in Services', size: 10.0, weight: 700, color: C.ink }, '服务贸易 (Invisible)', 'Tourism, banking,', 'shipping, education'], '#e8f4ef', C.teal) +
    mbox(284, 14, 126, 86, [{ t: '3. Primary Income', size: 10.0, weight: 700, color: C.ink }, '初次收入 (要素)', 'Wages, profits,', 'interest, dividends'], '#fdf4e3', C.amber) +
    mbox(418, 14, 126, 86, [{ t: '4. Secondary Income', size: 9.8, weight: 700, color: C.ink }, '二次收入 (转移)', 'Remittances, aid,', 'charity transfers'], '#f4f6f9', C.slate) +
    mbox(16, 114, 528, 46, [
      'Current Account Balance Formula · 经常账户余额',
      '(Goods X − M) + (Services X − M) + Net Primary Income + Net Secondary Income'
    ], '#fdf4e3', C.amber) +
    mbox(16, 172, 256, 70, [
      'Current Account Deficit (< 0 · 逆差)',
      'Lower GDP & Jobs; Downward pressure on',
      'exchange rate; Lower demand-pull inflation'
    ], '#fbeee9', C.rust) +
    mbox(288, 172, 256, 70, [
      'Current Account Surplus (> 0 · 顺差)',
      'Higher GDP & Jobs; Currency appreciates;',
      'Risk of demand-pull inflation if near full emp.'
    ], '#e8f4ef', C.teal)
  ),
};

// Exact quantitative & graphical Paper 1 MCQ stimulus figures for CIE IGCSE 0455.
export function igcseStimulusFigure(key) {
  switch (key) {
    case 'igcse-fig-ppc-shift':
      return svgWrap(420, 235, 'PPC diagram with Consumer Goods on vertical axis and Capital Goods on horizontal axis. PPC1 passes through Y(30, 35) and Z(50, 15), X(15, 20) is inside PPC1, and W(45, 40) lies on outward-shifted PPC2.',
        axes(68, 34, 352, 186, 'Consumer Goods', 'Capital Goods') +
        `<path d="M68 74 A 203.2 112.0 0 0 1 271.2 186" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
        `<path d="M68 43.8 A 256.5 142.2 0 0 1 324.5 186" fill="none" stroke="${C.teal}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
        guide(68, 186, 182, 93.3, '35', '30') +
        guide(68, 186, 258, 146.3, '15', '50') +
        pt(125, 133, 'X(15,20)', 7, 4, C.amber) +
        pt(182, 93.3, 'Y(30,35)', 7, 14, C.blue) +
        pt(258, 146.3, 'Z(50,15)', 8, -4, C.blue) +
        pt(239, 80, 'W(45,40)', 8, -6, C.teal) +
        txt(275, 180, 'PPC₁', C.blue, 10.5) + txt(328, 180, 'PPC₂', C.teal, 10.5),
        'lf-figure');
    case 'igcse-fig-market-eq':
      return svgWrap(420, 235, 'Market supply and demand intersecting at Pe=$12 and Qe=500. At P=$16, Qd=300 and Qs=700; at P=$8, Qs=300 and Qd=700.',
        axes(68, 34, 352, 186, 'Price ($)', 'Quantity') +
        `<path d="M88 48 L334 176" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M88 176 L334 48" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<line x1="68" y1="74" x2="340" y2="74" stroke="${C.rust}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
        `<line x1="68" y1="150" x2="340" y2="150" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
        guide(68, 186, 211, 112, '12', '500') +
        `<line x1="138" y1="74" x2="138" y2="186" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        `<line x1="284" y1="74" x2="284" y2="186" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        txt(62, 78, '16', C.rust, 10.5, 'end') + txt(62, 154, '8', C.amber, 10.5, 'end') +
        txt(138, 201, '300', C.ink, 10.5, 'middle') + txt(284, 201, '700', C.ink, 10.5, 'middle') +
        pt(211, 112) + txt(338, 50, 'S', C.teal, 11.5) + txt(338, 178, 'D', C.blue, 11.5),
        'lf-figure');
    case 'igcse-fig-ped-rev':
      return svgWrap(420, 235, 'Linear demand curve showing price falling from $20 at quantity 100 to $16 at quantity 150.',
        axes(68, 34, 352, 186, 'Price ($)', 'Quantity Demanded') +
        `<path d="M96 52 L326 172" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        guide(68, 186, 166, 89, '20', '100') +
        guide(68, 186, 234, 124, '16', '150') +
        pt(166, 89, 'A', 7, -6, C.blue) + pt(234, 124, 'B', 7, -6, C.teal) +
        arrow(176, 95, 224, 119, C.teal) +
        txt(330, 174, 'D', C.blue, 12),
        'lf-figure');
    case 'igcse-fig-max-price':
      return svgWrap(420, 235, 'Market equilibrium Pe=$30, Qe=400; maximum price set at Pmax=$20 where Qs=250 and Qd=550.',
        axes(68, 34, 352, 186, 'Price ($)', 'Quantity') +
        `<path d="M88 46 L334 176" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M88 176 L334 46" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<line x1="68" y1="146" x2="342" y2="146" stroke="${C.rust}" stroke-width="2.2"/>` +
        guide(68, 186, 211, 111, '30', '400') +
        `<line x1="145" y1="146" x2="145" y2="186" stroke="${C.rust}" stroke-dasharray="3 3"/>` +
        `<line x1="277" y1="146" x2="277" y2="186" stroke="${C.rust}" stroke-dasharray="3 3"/>` +
        txt(62, 150, '20', C.rust, 10.5, 'end') + txt(346, 150, 'Pmax', C.rust, 10.2) +
        txt(145, 201, '250', C.ink, 10.5, 'middle') + txt(277, 201, '550', C.ink, 10.5, 'middle') +
        pt(211, 111) + pt(145, 146, '', 0, 0, C.rust) + pt(277, 146, '', 0, 0, C.rust) +
        txt(338, 48, 'S', C.teal, 11.5) + txt(338, 178, 'D', C.blue, 11.5),
        'lf-figure');
    case 'igcse-fig-indirect-tax':
      return svgWrap(420, 235, 'Indirect tax shifts supply from S1 to S2: initial Pe=$10, Qe=100; after tax P2=$13, Q2=80, and S1 at Q=80 is $8.',
        axes(68, 34, 352, 186, 'Price ($)', 'Quantity') +
        `<rect x="68" y="88" width="114" height="50" fill="${C.amberFill}"/>` +
        `<path d="M102 50.5 L334 159.3" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M86 168 L334 90.5" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<path d="M86 118 L302 50.5" fill="none" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
        guide(68, 186, 182, 88, '13', '80') +
        guide(68, 186, 246, 118, '10', '100') +
        `<line x1="68" y1="138" x2="182" y2="138" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        txt(62, 142, '8', C.ink, 10.5, 'end') +
        pt(182, 88) + pt(182, 138) + pt(246, 118) +
        txt(306, 52, 'S₂(Tax)', C.rust, 10.5) + txt(338, 92, 'S₁', C.teal, 11) + txt(338, 162, 'D', C.blue, 11.5),
        'lf-figure');
    case 'igcse-fig-nmw-labour':
      return svgWrap(420, 235, 'Labour market equilibrium We=$10/hr, Qe=60,000; National Minimum Wage set at $14/hr gives Qd=45,000 and Qs=75,000.',
        axes(70, 34, 350, 186, 'Wage ($/hr)', 'Workers (000s)') +
        `<path d="M90 48 L332 174" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M90 174 L332 48" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<line x1="70" y1="78" x2="340" y2="78" stroke="${C.rust}" stroke-width="2.2"/>` +
        guide(70, 186, 211, 111, '10', '60') +
        `<line x1="148" y1="78" x2="148" y2="186" stroke="${C.rust}" stroke-dasharray="3 3"/>` +
        `<line x1="274" y1="78" x2="274" y2="186" stroke="${C.rust}" stroke-dasharray="3 3"/>` +
        txt(64, 82, '14', C.rust, 10.5, 'end') + txt(344, 82, 'NMW', C.rust, 10.2) +
        txt(148, 201, '45', C.ink, 10.5, 'middle') + txt(274, 201, '75', C.ink, 10.5, 'middle') +
        pt(211, 111) + pt(148, 78, '', 0, 0, C.rust) + pt(274, 78, '', 0, 0, C.rust) +
        txt(336, 50, 'S_L', C.teal, 11) + txt(336, 176, 'D_L', C.blue, 11),
        'lf-figure');
    case 'igcse-fig-atc-scale':
      return svgWrap(420, 235, 'U-shaped ATC curve passing through (Q=200, ATC=$18), minimum (Q=500, ATC=$10), and (Q=800, ATC=$15).',
        axes(68, 34, 352, 186, 'ATC ($)', 'Output (Q)') +
        `<path d="M104 42.3 Q 159 147 214 147 Q 272 147 330 82.2" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
        guide(68, 186, 126, 80, '18', '200') +
        guide(68, 186, 214, 147, '10', '500') +
        guide(68, 186, 304, 108, '15', '800') +
        pt(126, 80) + pt(214, 147, 'Min', 0, -12, C.teal, 'middle') + pt(304, 108) +
        txt(334, 84, 'ATC', C.blue, 11),
        'lf-figure');
    case 'igcse-fig-total-costs':
      return svgWrap(420, 235, 'Firm total cost curves showing horizontal FC=$200, VC rising from $0 to $300 at Q=50, and TC rising from $200 to $500 at Q=50.',
        axes(68, 34, 352, 186, 'Cost ($)', 'Output (Q)') +
        `<line x1="68" y1="142" x2="322" y2="142" stroke="${C.slate}" stroke-width="2.1"/>` +
        `<path d="M68 186 L285.1 100.2" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<path d="M68 142 L285.1 56.2" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
        guide(68, 186, 235, 76, '500', '50') +
        `<line x1="68" y1="120" x2="235" y2="120" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        txt(62, 124, '300', C.teal, 10.2, 'end') + txt(62, 146, '200', C.slate, 10.2, 'end') +
        pt(235, 76, '', 0, 0, C.rust) + pt(235, 120, '', 0, 0, C.teal) + pt(235, 142, '', 0, 0, C.slate) +
        txt(290, 58, 'TC', C.rust, 11) + txt(290, 102, 'VC', C.teal, 11) + txt(326, 145, 'FC', C.slate, 11),
        'lf-figure');
    case 'igcse-fig-opt-pop':
      return svgWrap(420, 235, 'Optimum population curve peaking at 40 million with point A at 25 million (under-populated) and point B at 60 million (over-populated).',
        axes(72, 34, 352, 186, 'Output / Head', 'Population (M)') +
        `<path d="M88 168 Q 208 26 328 168" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
        guide(72, 186, 208, 97, '', '40') +
        `<line x1="145.6" y1="116.2" x2="145.6" y2="186" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        `<line x1="275.2" y1="119.3" x2="275.2" y2="186" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        txt(145.6, 201, '25', C.ink, 10.5, 'middle') + txt(275.2, 201, '60', C.ink, 10.5, 'middle') +
        pt(145.6, 116.2, 'A', -8, -8, C.amber, 'end') +
        pt(208, 97, 'Optimum', 0, -11, C.teal, 'middle') +
        pt(275.2, 119.3, 'B', 8, -8, C.rust),
        'lf-figure');
    case 'igcse-fig-forex-apprec':
      return svgWrap(420, 235, 'Foreign exchange market for British Pounds (£) priced in US Dollars ($/£): D1 shifts right to D2, raising rate from $1.20/£ (Q=40B) to $1.35/£ (Q=52B).',
        axes(72, 34, 352, 186, '$/£', 'Quantity of £ (B)') +
        `<path d="M96 62 L298 172" fill="none" stroke="${C.slate}" stroke-width="2.1"/>` +
        `<path d="M154 48 L356 158" fill="none" stroke="${C.blue}" stroke-width="2.3" stroke-dasharray="5 3"/>` +
        `<path d="M96 172 L322 50" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        guide(72, 186, 197.4, 117.2, '1.20', '40') + guide(72, 186, 239.5, 94.5, '1.35', '52') +
        pt(197.4, 117.2) + pt(239.5, 94.5) + arrow(178, 82, 224, 82, C.blue) +
        txt(326, 52, 'S£', C.teal, 11.5) + txt(302, 174, 'D₁', C.slate, 11) + txt(360, 160, 'D₂', C.blue, 11),
        'lf-figure');
    default:
      return '';
  }
}
