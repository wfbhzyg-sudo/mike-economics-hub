// Precision SVG economic diagrams aligned with the College Board AP Micro & Macro CED and Cambridge IGCSE 0455.
// Geometry verified via headless browser getBBox() to guarantee zero box or viewBox text overflow.
import {formatEconText} from './latex-math.js';
import {IGCSE_TOPIC_MODELS, igcseStimulusFigure} from './igcse-diagrams.js';
import {PSYCH_TOPIC_MODELS, psychStimulusFigure} from './psych-diagrams.js';
import {CHEM_TOPIC_MODELS, chemStimulusFigure} from './chem-diagrams.js';
import {APES_TOPIC_MODELS, apesStimulusFigure} from './apes-diagrams.js';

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
    `<text x="${Math.max(10, x0 - 12)}" y="${y0 - 12}" font-size="11.5" font-weight="650" fill="${C.ink}">${esc(yLabel)}</text>` +
    `<text x="${x1}" y="${y1 + 32}" text-anchor="end" font-size="11.5" font-weight="650" fill="${C.ink}">${esc(xLabel)}</text>`;
}

function guide(x0, y1, px, py, pText = '', qText = '', color = C.muted) {
  return `<path d="M${x0} ${py}H${px}V${y1}" fill="none" stroke="${color}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    (pText ? `<text x="${x0 - 6}" y="${py + 4}" text-anchor="end" font-size="10.8" font-weight="600" fill="${C.ink}">${esc(pText)}</text>` : '') +
    (qText ? `<text x="${px}" y="${y1 + 15}" text-anchor="middle" font-size="10.8" font-weight="600" fill="${C.ink}">${esc(qText)}</text>` : '');
}

function pt(x, y, label = '', dx = 7, dy = -7, color = C.ink, anchor = 'start') {
  return `<circle cx="${x}" cy="${y}" r="3.5" fill="${color}" stroke="#fff" stroke-width="1.2"/>` +
    (label ? `<text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-size="11" font-weight="700" fill="${color}" stroke="${C.paper}" stroke-width="3" paint-order="stroke">${esc(label)}</text>` : '');
}

function txt(x, y, s, color = C.ink, size = 11.2, anchor = 'start', weight = 650) {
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

// Multi-line content box with automatic vertical centering and safe interior padding.
function mbox(x, y, w, h, lines, fill, stroke) {
  const items = lines.filter(Boolean).map((item, idx) =>
    typeof item === 'string'
      ? { t: item, size: idx === 0 ? 11.2 : 10, weight: idx === 0 ? 700 : 500, color: idx === 0 ? C.ink : C.muted }
      : { size: 10.5, weight: 600, color: C.ink, ...item }
  );
  const gap = 15;
  const totalSpan = (items.length - 1) * gap;
  const startY = y + h / 2 - totalSpan / 2 + 4;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` +
    items.map((it, idx) =>
      `<text x="${x + w / 2}" y="${(startY + idx * gap).toFixed(1)}" text-anchor="middle" font-size="${it.size}" font-weight="${it.weight}" fill="${it.color}">${esc(it.t)}</text>`
    ).join('');
}

const TOPIC_MODELS = {
  'fop-scarcity': () => svgWrap(560, 236, 'Factors of production, scarcity, choice, and opportunity cost',
    mbox(14, 14, 168, 42, ['Land · 土地', 'Return: Rent 地租'], '#eef6f1', C.teal) +
    mbox(14, 62, 168, 42, ['Labor · 劳动力', 'Return: Wages 工资'], '#eef4fa', C.blue) +
    mbox(14, 110, 168, 42, ['Physical Capital · 实物资本', 'Machines/Tools → Interest'], '#fdf4e3', C.amber) +
    mbox(14, 158, 168, 42, ['Entrepreneurship · 企业家', 'Risk & Innovation → Profit'], '#fbeee9', C.rust) +
    arrow(186, 48, 222, 92, C.slate) + arrow(186, 84, 222, 100, C.slate) +
    arrow(186, 130, 222, 112, C.slate) + arrow(186, 174, 222, 120, C.slate) +
    mbox(226, 74, 132, 66, ['Scarcity · 稀缺性', 'Limited Inputs vs.', 'Unlimited Wants'], '#f4f6f8', C.ink) +
    arrow(362, 95, 392, 62, C.teal) + arrow(362, 118, 392, 152, C.rust) +
    mbox(396, 28, 150, 62, ['Chosen Option A', '入选方案（实际配置）'], '#e8f4ef', C.teal) +
    mbox(396, 122, 150, 66, ['Next-Best Option B', 'Opportunity Cost', '放弃的最高单一价值'], '#fbece8', C.rust) +
    txt(280, 222, 'Note: Cash, stocks & bonds are financial assets（金融资产）, NOT physical capital.', C.muted, 10.3, 'middle', 500)
  ),

  'econ-systems': () => svgWrap(560, 212, 'Command, mixed, and market economic systems spectrum',
    `<line x1="56" y1="48" x2="504" y2="48" stroke="${C.ink}" stroke-width="2.5"/>` +
    `<circle cx="98" cy="48" r="6" fill="${C.rust}"/><circle cx="280" cy="48" r="6" fill="${C.amber}"/><circle cx="462" cy="48" r="6" fill="${C.teal}"/>` +
    txt(98, 30, 'Command · 计划经济', C.rust, 11.8, 'middle', 700) +
    txt(280, 30, 'Mixed · 混合经济', C.amber, 11.8, 'middle', 700) +
    txt(462, 30, 'Free Market · 市场经济', C.teal, 11.8, 'middle', 700) +
    mbox(16, 70, 166, 120, [
      'Central Planner',
      '政府指令决定产什么/怎么产',
      { t: 'Public ownership 公有为主', size: 9.8, color: C.rust, weight: 600 }
    ], '#fbeee9', C.rust) +
    mbox(197, 70, 166, 120, [
      'Prices + Public Policy',
      '市场价格主导 + 政府纠偏',
      { t: 'Most real economies 现实主流', size: 9.8, color: C.amber, weight: 600 }
    ], '#fdf4e3', C.amber) +
    mbox(378, 70, 166, 120, [
      'Price Signals',
      '("Invisible Hand" 看不见的手)',
      '私人产权 + 供求价格配置',
      { t: 'Private property 私有产权', size: 9.8, color: C.teal, weight: 600 }
    ], '#e8f4ef', C.teal)
  ),

  'ppc-bowed': () => svgWrap(560, 260, 'Bowed-out Production Possibilities Curve showing efficiency, unemployment, and growth',
    axes(76, 36, 446, 210, 'Capital Goods 资本品', 'Consumer Goods 消费品') +
    `<path d="M76 64 Q 256 76 362 210" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<path d="M76 44 Q 302 56 420 210" fill="none" stroke="${C.teal}" stroke-width="2" stroke-dasharray="6 4"/>` +
    guide(76, 210, 190, 92, '24', '10') +
    guide(76, 210, 272, 133, '16', '18') +
    pt(190, 92, 'A (Efficient 有效)', 7, -8, C.blue) +
    pt(272, 133, 'B (Increasing OC)', 8, -4, C.blue) +
    pt(158, 160, 'U (Inefficient / 失业)', 8, 4, C.amber) +
    pt(372, 74, 'X (Unattainable 不可达)', 8, -4, C.rust) +
    arrow(308, 140, 354, 118, C.teal) +
    txt(322, 196, 'PPC₁', C.blue, 11.5, 'start', 700) +
    txt(424, 196, 'PPC₂ (Growth 增长)', C.teal, 11.2, 'start', 700)
  ),

  'comparative-advantage-ppc': () => svgWrap(560, 260, 'Linear PPC and consumption possibilities beyond PPC with specialization and trade',
    axes(76, 36, 446, 210, 'Good Y (Wheat 小麦)', 'Good X (Cloth 布匹)') +
    `<path d="M76 86 L348 210" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M76 56 L348 210" fill="none" stroke="${C.teal}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
    txt(68, 90, '60', C.ink, 11, 'end') + txt(68, 60, '80', C.teal, 11, 'end') +
    txt(348, 225, '40', C.ink, 11, 'middle') +
    pt(348, 210, 'Specialize in X (40, 0)', 8, -8, C.blue) +
    pt(212, 148, 'A (Autarky 自给 20, 30)', -12, 18, C.slate, 'end') +
    pt(212, 133, 'T (With Trade 贸易后)', 10, -7, C.teal) +
    arrow(212, 146, 212, 136, C.teal) +
    txt(238, 78, 'Terms of Trade Line (贸易条件线)', C.teal, 11, 'start', 650) +
    txt(116, 118, 'Domestic PPC', C.blue, 11.2, 'start', 700)
  ),

  'marginal-cost-benefit': () => svgWrap(560, 260, 'Marginal benefit and marginal cost intersection at optimal quantity',
    axes(76, 36, 446, 210, 'MB & MC ($)', 'Quantity of Activity (Q)') +
    `<polygon points="76,58 262,126 76,194" fill="${C.tealFill}"/>` +
    `<polygon points="262,126 388,78 388,172" fill="${C.rustFill}"/>` +
    `<path d="M76 58 L416 182" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M76 194 L416 64" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
    guide(76, 210, 262, 126, 'MB=MC', 'Q* (Optimal)') +
    pt(262, 126, 'Max Net Benefit', 8, -9, C.teal) +
    txt(106, 130, 'MB > MC (Expand 增加)', C.teal, 10.8, 'start', 650) +
    txt(314, 128, 'MC > MB (Overdone)', C.rust, 10.5, 'start', 650) +
    txt(422, 66, 'MC', C.rust, 12) + txt(422, 186, 'MB', C.blue, 12)
  ),

  'utility-maximization': () => svgWrap(560, 224, 'Utility maximization rule equating marginal utility per dollar across goods',
    mbox(24, 18, 226, 64, ['Good X:  MUx / Px', '每花 $1 在 X 上获得的边际效用'], '#eef4fa', C.blue) +
    mbox(310, 18, 226, 64, ['Good Y:  MUy / Py', '每花 $1 在 Y 上获得的边际效用'], '#eef6f1', C.teal) +
    txt(280, 56, '=', C.ink, 22, 'middle', 700) +
    mbox(36, 98, 488, 52, [
      'If MUx / Px > MUy / Py  →  Buy MORE X & LESS Y',
      '随着 X 消费增加，边际效用递减（MUx ↓），直至两商品每美元边际效用相等'
    ], '#fdf4e3', C.amber) +
    mbox(36, 164, 488, 42, [
      'Optimal Bundle:   MUx / Px = MUy / Py    AND    Px·Qx + Py·Qy = Income'
    ], '#f4f6f8', C.ink)
  ),

  'demand-move-vs-shift': () => svgWrap(560, 260, 'Movement along demand curve versus shift of the demand curve',
    axes(76, 36, 446, 210, 'Price ($)', 'Quantity') +
    `<path d="M110 54 L326 192" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M194 54 L410 192" fill="none" stroke="${C.teal}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    pt(172, 94, 'A', -14, -4, C.blue) + pt(246, 141, 'B (ΔQd 沿线点移)', -12, 16, C.blue, 'end') +
    arrow(180, 99, 236, 135, C.blue) +
    arrow(234, 108, 306, 108, C.teal) +
    txt(330, 198, 'D₀', C.blue, 11.8) + txt(414, 198, 'D₁ (Shift 整线右移)', C.teal, 11.2) +
    txt(274, 94, 'Non-price shifters (TRIBE)', C.teal, 10.8, 'start', 650) +
    txt(118, 66, 'Own-price P↓ → Qd↑', C.blue, 10.8, 'start', 650)
  ),

  'supply-move-vs-shift': () => svgWrap(560, 260, 'Movement along supply curve versus shift of the supply curve',
    axes(76, 36, 446, 210, 'Price ($)', 'Quantity') +
    `<path d="M110 190 L312 56" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M196 190 L398 56" fill="none" stroke="${C.teal}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    pt(164, 154, 'A', -15, 4, C.blue) + pt(238, 105, 'B (ΔQs 沿线点移)', -10, -8, C.blue, 'end') +
    arrow(172, 149, 228, 112, C.blue) +
    arrow(244, 136, 318, 136, C.teal) +
    txt(316, 54, 'S₀', C.blue, 11.8) + txt(402, 54, 'S₁ (Cost↓ / Tech↑)', C.teal, 11.2) +
    txt(272, 154, 'Shift of Supply 整线移动', C.teal, 10.8)
  ),

  'ped-tr-test': () => svgWrap(560, 280, 'Price elasticity along a linear demand curve and total revenue curve below',
    `<path d="M76 24V132H446 M76 158V254H446" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` +
    `<line x1="250" y1="26" x2="250" y2="254" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    `<path d="M76 34 L424 132" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M76 254 Q 250 124 424 254" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    pt(250, 83, '|PED| = 1 (Unit 单位弹性)', 8, -8, C.amber) +
    pt(250, 189, 'Max TR 总收益最大', 8, -8, C.teal) +
    txt(106, 54, '|PED| > 1 (Elastic 富有弹性)', C.blue, 10.8) +
    txt(296, 116, '|PED| < 1 (Inelastic 缺乏弹性)', C.rust, 10.8) +
    txt(116, 228, 'P↓ → TR↑', C.teal, 11) + txt(334, 228, 'P↓ → TR↓', C.rust, 11) +
    txt(68, 28, 'Price', C.ink, 11, 'end') + txt(68, 164, 'TR', C.ink, 11, 'end') +
    txt(452, 136, 'Q', C.ink, 11.5) + txt(452, 258, 'Q', C.ink, 11.5)
  ),

  'pes-curves': () => svgWrap(560, 260, 'Price elasticity of supply curves from perfectly inelastic to elastic',
    axes(76, 36, 446, 210, 'Price ($)', 'Quantity Supplied') +
    `<line x1="146" y1="44" x2="146" y2="210" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M110 204 L268 48" fill="none" stroke="${C.amber}" stroke-width="2.4"/>` +
    `<path d="M88 158 L418 88" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    txt(146, 38, 'PES = 0 (垂直无弹性)', C.rust, 10.5, 'middle') +
    txt(274, 52, 'PES < 1 (Short Run 短期)', C.amber, 10.8) +
    txt(334, 82, 'PES > 1 (Long Run 长期)', C.teal, 10.8)
  ),

  'elasticity-sign-map': () => svgWrap(560, 224, 'Sign and magnitude rules for cross-price elasticity and income elasticity',
    txt(280, 24, 'Cross-Price Elasticity (XED = %ΔQx / %ΔPy) — 必须保留正负号！', C.ink, 11.8, 'middle', 700) +
    `<line x1="48" y1="60" x2="512" y2="60" stroke="${C.ink}" stroke-width="2"/>` +
    `<circle cx="280" cy="60" r="4" fill="${C.ink}"/>` +
    mbox(44, 72, 210, 42, ['XED < 0 : Complements', '互补品（Py↑ → Qx↓）'], '#fbeee9', C.rust) +
    mbox(306, 72, 210, 42, ['XED > 0 : Substitutes', '替代品（Py↑ → Qx↑）'], '#e8f4ef', C.teal) +
    txt(280, 50, '0 (Unrelated 无关品)', C.muted, 10.3, 'middle') +
    txt(280, 140, 'Income Elasticity (YED = %ΔQd / %ΔIncome) — 区分劣等品与正常品！', C.ink, 11.8, 'middle', 700) +
    `<line x1="48" y1="168" x2="512" y2="168" stroke="${C.ink}" stroke-width="2"/>` +
    `<circle cx="206" cy="168" r="4" fill="${C.ink}"/><circle cx="364" cy="168" r="4" fill="${C.amber}"/>` +
    txt(206, 158, '0', C.ink, 10.5, 'middle') + txt(364, 158, '1', C.amber, 10.5, 'middle') +
    mbox(34, 178, 164, 34, ['YED < 0 · Inferior 劣等品'], '#fbeee9', C.rust) +
    mbox(210, 178, 148, 34, ['0 < YED < 1 · 必需品'], '#eef4fa', C.blue) +
    mbox(370, 178, 156, 34, ['YED > 1 · 奢侈正常品'], '#e8f4ef', C.teal)
  ),

  'market-surplus-eq': () => svgWrap(560, 260, 'Market equilibrium with shaded consumer surplus and producer surplus',
    axes(76, 36, 446, 210, 'Price ($)', 'Quantity') +
    `<polygon points="76,54 256,124 76,124" fill="${C.blueFill}"/>` +
    `<polygon points="76,124 256,124 76,194" fill="${C.tealFill}"/>` +
    `<path d="M76 54 L414 185" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M76 194 L414 63" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    guide(76, 210, 256, 124, 'Pe', 'Qe') +
    pt(256, 124, 'E (MB = MC)', 8, -8, C.ink) +
    txt(102, 102, 'CS 消费者剩余', C.blue, 11.2) +
    txt(102, 152, 'PS 生产者剩余', C.teal, 11.2) +
    txt(418, 64, 'S (MC)', C.teal, 11.5) + txt(418, 188, 'D (MB)', C.blue, 11.5)
  ),

  'disequilibrium-and-shifts': () => svgWrap(560, 260, 'Market surplus above equilibrium and shortage below equilibrium',
    axes(76, 36, 446, 210, 'Price ($)', 'Quantity') +
    `<path d="M98 52 L406 194" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M98 194 L406 52" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    `<line x1="162" y1="82" x2="342" y2="82" stroke="${C.amber}" stroke-width="2" stroke-dasharray="5 3"/>` +
    `<line x1="162" y1="164" x2="342" y2="164" stroke="${C.rust}" stroke-width="2" stroke-dasharray="5 3"/>` +
    guide(76, 210, 252, 123, 'Pe', 'Qe') +
    txt(252, 74, 'Surplus 过剩 (Qs > Qd → P↓)', C.amber, 10.8, 'middle') +
    txt(252, 180, 'Shortage 短缺 (Qd > Qs → P↑)', C.rust, 10.8, 'middle') +
    pt(252, 123, 'E', 8, -5, C.ink) +
    txt(410, 54, 'S', C.teal, 12) + txt(410, 196, 'D', C.blue, 12)
  ),

  'price-controls-and-tax': () => svgWrap(560, 255, 'Binding price ceiling and per-unit excise tax wedge with deadweight loss',
    `<path d="M56 34V206H252 M318 34V206H518" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` +
    txt(154, 22, 'A. Binding Ceiling 有效价格上限', C.ink, 11.2, 'middle', 700) +
    txt(418, 22, 'B. Per-Unit Excise Tax 从量税楔子', C.ink, 11.2, 'middle', 700) +
    `<polygon points="122,92 168,120 122,148" fill="${C.rustFill}"/>` +
    `<path d="M68 58 L240 166" fill="none" stroke="${C.blue}" stroke-width="2.2"/>` +
    `<path d="M68 182 L240 74" fill="none" stroke="${C.teal}" stroke-width="2.2"/>` +
    `<line x1="56" y1="148" x2="244" y2="148" stroke="${C.rust}" stroke-width="2"/>` +
    txt(50, 152, 'Pc', C.rust, 10.5, 'end') + txt(50, 123, 'Pe', C.muted, 10.5, 'end') +
    txt(130, 124, 'DWL', C.rust, 10) + txt(166, 164, 'Shortage 短缺', C.rust, 10.2, 'middle') +
    `<rect x="318" y="92" width="72" height="56" fill="${C.amberFill}"/>` +
    `<polygon points="390,92 434,120 390,148" fill="${C.rustFill}"/>` +
    `<path d="M330 58 L502 166" fill="none" stroke="${C.blue}" stroke-width="2.2"/>` +
    `<path d="M330 182 L502 74" fill="none" stroke="${C.teal}" stroke-width="2.2"/>` +
    `<path d="M330 126 L468 40" fill="none" stroke="${C.rust}" stroke-width="2" stroke-dasharray="5 3"/>` +
    guide(318, 206, 390, 92, 'Pb', 'Qt') +
    `<line x1="318" y1="148" x2="390" y2="148" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
    txt(312, 152, 'Ps', C.ink, 10.5, 'end') +
    txt(354, 123, 'Tax Rev', C.amber, 10, 'middle') + txt(398, 124, 'DWL', C.rust, 10) +
    txt(472, 44, 'S+Tax', C.rust, 10.5)
  ),

  'international-trade-tariff': () => svgWrap(560, 260, 'Domestic market with world price, tariff revenue, and two deadweight loss triangles',
    axes(76, 36, 446, 210, 'Price ($)', 'Quantity') +
    `<rect x="200" y="138" width="122" height="32" fill="${C.amberFill}"/>` +
    `<polygon points="160,170 200,138 200,170" fill="${C.rustFill}"/>` +
    `<polygon points="322,138 362,170 322,170" fill="${C.rustFill}"/>` +
    `<path d="M96 46 L410 198" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M96 198 L410 46" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
    `<line x1="76" y1="170" x2="438" y2="170" stroke="${C.slate}" stroke-width="1.8" stroke-dasharray="5 3"/>` +
    `<line x1="76" y1="138" x2="438" y2="138" stroke="${C.rust}" stroke-width="2"/>` +
    txt(70, 142, 'Pw+T', C.rust, 10.5, 'end') + txt(70, 174, 'Pw', C.slate, 10.5, 'end') +
    txt(261, 158, 'Tariff Revenue 关税', C.amber, 10.4, 'middle') +
    txt(180, 184, 'DWL', C.rust, 9.8, 'middle') + txt(342, 184, 'DWL', C.rust, 9.8, 'middle') +
    txt(261, 202, 'Post-Tariff Imports 税后进口量', C.ink, 10.3, 'middle') +
    txt(414, 50, 'Sd', C.teal, 11.5) + txt(414, 200, 'Dd', C.blue, 11.5)
  ),

  'production-tp-mp-ap': () => svgWrap(560, 280, 'Short-run total product curve above and marginal and average product curves below',
    `<path d="M76 22V130H446 M76 156V252H446" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` +
    `<line x1="186" y1="24" x2="186" y2="252" stroke="${C.amber}" stroke-dasharray="4 3"/>` +
    `<line x1="358" y1="24" x2="358" y2="252" stroke="${C.slate}" stroke-dasharray="4 3"/>` +
    `<path d="M76 130 C 130 120, 162 76, 186 62 C 242 32, 316 28, 358 28 C 388 28, 412 34, 432 44" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<line x1="76" y1="230" x2="444" y2="230" stroke="${C.grid}" stroke-width="1.4"/>` +
    `<path d="M88 218 Q 154 152 186 160 L 358 230 L 406 248" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M88 222 Q 202 172 250 180 Q 324 192 416 216" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
    pt(186, 160, 'Diminishing Returns 递减起点', 8, -7, C.amber) +
    pt(246, 180, 'MP = max AP', 8, 14, C.teal) +
    pt(358, 28, 'Max TP (MP = 0)', -10, 16, C.blue, 'end') +
    txt(68, 28, 'TP', C.ink, 11, 'end') + txt(68, 164, 'MP, AP', C.ink, 10.5, 'end') +
    txt(420, 212, 'AP', C.teal, 11) + txt(412, 246, 'MP', C.rust, 11) +
    txt(446, 270, 'Labor Input (L)', C.ink, 11, 'end')
  ),

  'short-run-cost-curves': () => svgWrap(560, 260, 'Short-run marginal cost intersecting minimum AVC and minimum ATC',
    axes(76, 36, 446, 210, 'Cost per Unit ($)', 'Output (Q)') +
    `<path d="M114 162 Q 208 198 244 166 Q 304 122 378 52" fill="none" stroke="${C.rust}" stroke-width="2.6"/>` +
    `<path d="M114 80 Q 238 154 280 136 Q 342 114 416 74" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M114 140 Q 216 184 244 166 Q 314 140 416 102" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
    pt(244, 166, 'min AVC', 8, 14, C.teal) +
    pt(280, 136, 'min ATC', 8, -8, C.blue) +
    `<line x1="164" y1="111" x2="164" y2="160" stroke="${C.amber}" stroke-width="1.8"/>` +
    txt(170, 138, 'AFC = ATC − AVC', C.amber, 10.2) +
    txt(382, 52, 'MC', C.rust, 12) + txt(420, 74, 'ATC', C.blue, 11.5) + txt(420, 104, 'AVC', C.teal, 11.5)
  ),

  'long-run-atc-scale': () => svgWrap(560, 260, 'Long-run average total cost curve showing economies and diseconomies of scale',
    axes(76, 36, 446, 210, 'LRATC ($)', 'Output (Q)') +
    `<line x1="204" y1="44" x2="204" y2="210" stroke="${C.grid}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    `<line x1="324" y1="44" x2="324" y2="210" stroke="${C.grid}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    `<path d="M92 64 Q 154 146 204 150 L 324 150 Q 378 146 432 66" fill="none" stroke="${C.blue}" stroke-width="2.8"/>` +
    txt(140, 188, 'Economies of Scale', C.teal, 10.8, 'middle') +
    txt(140, 202, '规模经济', C.teal, 10.5, 'middle') +
    txt(264, 188, 'Constant Returns', C.amber, 10.8, 'middle') +
    txt(264, 202, '规模报酬不变', C.amber, 10.5, 'middle') +
    txt(386, 188, 'Diseconomies', C.rust, 10.8, 'middle') +
    txt(386, 202, '规模不经济', C.rust, 10.5, 'middle') +
    txt(436, 64, 'LRATC', C.blue, 11.5)
  ),

  'profit-accounting-economic': () => svgWrap(560, 214, 'Comparison of total revenue, explicit costs, implicit costs, accounting profit, and economic profit',
    mbox(24, 22, 512, 38, ['Total Revenue 总收益  (TR = P × Q = $100,000)'], '#eef4fa', C.blue) +
    mbox(24, 74, 286, 48, ['Explicit Costs 显性成本 ($60k)', 'Wages, rent, materials 直接现金支出'], '#fbeee9', C.rust) +
    mbox(316, 74, 220, 48, ['Accounting Profit ($40k)', '会计利润 = TR − Explicit'], '#e8f4ef', C.teal) +
    mbox(24, 136, 286, 52, ['Explicit Costs ($60k)', '直接货币支出'], '#fbeee9', C.rust) +
    mbox(316, 136, 124, 52, ['Implicit ($25k)', '隐性机会成本'], '#fdf4e3', C.amber) +
    mbox(446, 136, 90, 52, ['Econ ($15k)', '经济利润'], '#e8f4ef', C.teal)
  ),

  'mr-mc-rule': () => svgWrap(560, 260, 'Profit-maximizing rule where marginal revenue equals marginal cost',
    axes(76, 36, 446, 210, 'Price & Cost ($)', 'Output (Q)') +
    `<rect x="76" y="96" width="198" height="36" fill="${C.tealFill}"/>` +
    `<line x1="76" y1="96" x2="420" y2="96" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M112 170 Q 214 190 274 96 L 336 46" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
    `<path d="M112 88 Q 222 150 274 132 Q 338 112 410 78" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    guide(76, 210, 274, 96, 'P=MR', 'Q*') +
    `<line x1="76" y1="132" x2="274" y2="132" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
    txt(70, 136, 'ATC', C.slate, 10.5, 'end') +
    pt(274, 96, 'MR = MC', 8, -8, C.rust) +
    txt(175, 118, 'Economic Profit 经济利润', C.teal, 10.8, 'middle') +
    txt(340, 48, 'MC', C.rust, 12) + txt(414, 80, 'ATC', C.slate, 11.5) + txt(424, 99, 'P = MR', C.blue, 11)
  ),

  'shutdown-vs-exit': () => svgWrap(560, 260, 'Short-run shutdown point at minimum AVC versus break-even point at minimum ATC',
    axes(76, 36, 446, 210, 'Price & Cost ($)', 'Output (Q)') +
    `<path d="M114 168 Q 208 200 240 164" fill="none" stroke="${C.rust}" stroke-width="2" stroke-dasharray="4 3"/>` +
    `<path d="M240 164 Q 298 122 372 50" fill="none" stroke="${C.rust}" stroke-width="3"/>` +
    `<path d="M114 82 Q 238 152 282 130 Q 342 106 416 72" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
    `<path d="M114 142 Q 214 182 240 164 Q 312 136 416 100" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
    guide(76, 210, 282, 130, 'P₂=ATC', 'Q₂') +
    guide(76, 210, 240, 164, 'P₁=AVC', 'Q₁') +
    pt(282, 130, 'Break-Even 盈亏平衡', 8, -8, C.blue) +
    pt(240, 164, 'Shutdown 停产点', 8, 14, C.teal) +
    txt(376, 52, 'MC (SR Supply)', C.rust, 11) +
    txt(420, 74, 'ATC', C.blue, 11.5) + txt(420, 102, 'AVC', C.teal, 11.5)
  ),

  'perfect-comp-side-by-side': () => svgWrap(560, 255, 'Side-by-side perfectly competitive market and representative firm in long-run equilibrium',
    `<path d="M56 34V206H246 M318 34V206H516" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` +
    txt(151, 22, 'Market · 市场供求', C.ink, 11.5, 'middle', 700) +
    txt(417, 22, 'Representative Firm · 单个厂商', C.ink, 11.5, 'middle', 700) +
    `<path d="M72 56 L230 184" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
    `<path d="M72 184 L230 56" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
    `<line x1="56" y1="120" x2="510" y2="120" stroke="${C.teal}" stroke-width="1.6" stroke-dasharray="5 3"/>` +
    `<line x1="318" y1="120" x2="510" y2="120" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M340 164 Q 394 186 418 120 L 464 50" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M340 74 Q 408 138 418 120 Q 460 104 500 74" fill="none" stroke="${C.slate}" stroke-width="2.3"/>` +
    guide(56, 206, 151, 120, 'Pm', 'Qm') +
    guide(318, 206, 418, 120, 'Pf', 'qf') +
    pt(151, 120, 'E', 6, -6) + pt(418, 120, 'P = MC = min ATC', -10, -14, C.ink, 'middle') +
    txt(234, 58, 'S', C.teal, 11.5) + txt(234, 186, 'D', C.blue, 11.5) +
    txt(440, 138, 'MR = D = AR = P', C.blue, 10.3) + txt(468, 52, 'MC', C.rust, 11.5) + txt(502, 72, 'ATC', C.slate, 11)
  ),

  'imperfect-mr-demand': () => svgWrap(560, 260, 'Downward-sloping demand curve with marginal revenue below price',
    axes(76, 36, 446, 210, 'Price & MR ($)', 'Output (Q)') +
    `<line x1="252" y1="42" x2="252" y2="210" stroke="${C.amber}" stroke-dasharray="4 3"/>` +
    `<path d="M76 54 L424 210" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<path d="M76 54 L252 210 L280 234" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    pt(252, 132, 'Unit Elastic (MR = 0)', 8, -7, C.amber) +
    txt(116, 68, 'Elastic Region (MR > 0)', C.teal, 11) +
    txt(300, 150, 'Inelastic (MR < 0)', C.muted, 10.8) +
    txt(420, 196, 'D (P = AR)', C.blue, 11.5) + txt(200, 198, 'MR < P', C.rust, 11.5)
  ),

  'monopoly-profit-dwl': () => svgWrap(560, 260, 'Single-price monopoly choosing MR=MC quantity, charging demand price, earning profit, and creating DWL',
    axes(76, 36, 446, 210, 'Price & Cost ($)', 'Output (Q)') +
    `<rect x="76" y="98" width="132" height="34" fill="${C.tealFill}"/>` +
    `<polygon points="208,98 286,136 208,156" fill="${C.rustFill}"/>` +
    `<path d="M76 38 L420 204" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M76 38 L250 210" fill="none" stroke="${C.amber}" stroke-width="2.2"/>` +
    `<path d="M104 174 Q 176 184 208 156 L 332 54" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M104 88 Q 212 146 262 132 Q 338 112 408 88" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    guide(76, 210, 208, 98, 'Pm', 'Qm') +
    `<line x1="76" y1="132" x2="208" y2="132" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
    txt(70, 136, 'ATC', C.slate, 10.2, 'end') +
    pt(208, 156, 'MR = MC', -10, 16, C.rust, 'end') + pt(208, 98, 'Pm', 7, -7, C.blue) +
    pt(286, 136, 'P = MC (Alloc. Eff.)', 10, 14, C.teal) +
    txt(142, 119, 'Profit 利润', C.teal, 10.5, 'middle') + txt(226, 134, 'DWL', C.rust, 10) +
    txt(424, 204, 'D', C.blue, 12) + txt(254, 204, 'MR', C.amber, 11.5) + txt(336, 56, 'MC', C.rust, 12) + txt(412, 88, 'ATC', C.slate, 11.2)
  ),

  'perfect-price-discrim': () => svgWrap(560, 260, 'Perfectly price-discriminating monopoly producing where P=MC with zero consumer surplus and zero DWL',
    axes(76, 36, 446, 210, 'Price & Cost ($)', 'Output (Q)') +
    `<polygon points="76,46 302,152 76,152" fill="${C.tealFill}"/>` +
    `<path d="M76 46 L420 208" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<line x1="76" y1="152" x2="422" y2="152" stroke="${C.rust}" stroke-width="2.4"/>` +
    guide(76, 210, 302, 152, 'MC', 'Qd = Qc') +
    pt(302, 152, 'P = MC (DWL = 0)', 8, -9, C.teal) +
    txt(104, 126, '100% Captured as Profit (CS = 0)', C.teal, 10.8) +
    txt(374, 180, 'D = MR (逐客定价)', C.blue, 11.2) + txt(426, 155, 'MC = ATC', C.rust, 11)
  ),

  'monopolistic-comp-tangency': () => svgWrap(560, 260, 'Monopolistic competition long-run equilibrium with demand tangent to ATC and excess capacity',
    axes(76, 36, 446, 210, 'Price & Cost ($)', 'Output (Q)') +
    `<path d="M88 56 L396 202" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M88 56 L224 210" fill="none" stroke="${C.amber}" stroke-width="2.2"/>` +
    `<path d="M102 60 Q 192 142 292 136 Q 362 130 418 82" fill="none" stroke="${C.slate}" stroke-width="2.4"/>` +
    `<path d="M118 180 Q 186 188 292 136 L 364 54" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    guide(76, 210, 194, 106, 'P=ATC', 'Qmc') +
    `<line x1="292" y1="136" x2="292" y2="210" stroke="${C.teal}" stroke-dasharray="4 3"/>` +
    txt(292, 225, 'Q(min ATC)', C.teal, 10.5, 'middle') +
    pt(194, 106, 'Tangency (Profit = 0)', 8, -8, C.blue) +
    pt(194, 176, 'MR = MC', -10, 14, C.rust, 'end') +
    txt(254, 172, '← Excess Capacity →', C.teal, 9.8) +
    txt(254, 185, '（过剩产能）', C.teal, 9.8) +
    txt(368, 56, 'MC', C.rust, 12) + txt(422, 82, 'ATC', C.slate, 11.5) + txt(400, 202, 'D', C.blue, 12) + txt(226, 206, 'MR', C.amber, 11)
  ),

  'game-theory-payoff': () => svgWrap(560, 232, 'Two-by-two game theory payoff matrix showing dominant strategies and Nash equilibrium',
    txt(318, 22, 'Firm B (Column Player · 列玩家)', C.teal, 12, 'middle', 700) +
    txt(224, 44, 'High Price 高价', C.teal, 11.2, 'middle') + txt(412, 44, 'Low Price 低价', C.teal, 11.2, 'middle') +
    txt(66, 94, 'Firm A', C.blue, 12, 'middle', 700) +
    txt(66, 112, 'High 高价', C.blue, 11, 'middle') + txt(66, 168, 'Low 低价', C.blue, 11, 'middle') +
    `<rect x="130" y="54" width="188" height="60" fill="#f7fafc" stroke="${C.ink}"/>` +
    `<rect x="318" y="54" width="188" height="60" fill="#f7fafc" stroke="${C.ink}"/>` +
    `<rect x="130" y="114" width="188" height="60" fill="#f7fafc" stroke="${C.ink}"/>` +
    `<rect x="318" y="114" width="188" height="60" fill="${C.amberFill}" stroke="${C.amber}" stroke-width="2.2"/>` +
    txt(224, 88, 'A: $7M  ,  B: $7M', C.slate, 11.5, 'middle') +
    txt(412, 88, 'A: $2M  ,  B: $10M ✓', C.teal, 11.5, 'middle') +
    txt(224, 148, 'A: $10M ✓ ,  B: $2M', C.blue, 11.5, 'middle') +
    txt(412, 140, 'A: $4M ✓ ,  B: $4M ✓', C.ink, 11.5, 'middle', 700) +
    txt(412, 160, 'Nash Equilibrium 纳什均衡', C.rust, 10.5, 'middle', 700) +
    txt(296, 204, '✓ = Best Response 最优反应 ｜ 同一格双方均有标记即为 Nash Equilibrium', C.muted, 10.6, 'middle')
  ),

  'derived-mrp-demand': () => svgWrap(560, 260, 'Derived labor demand curve equal to marginal revenue product and shift to MRP2',
    axes(76, 36, 446, 210, 'Wage Rate (W)', 'Quantity of Labor (L)') +
    `<path d="M98 60 L352 196" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M174 60 L428 196" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
    `<line x1="76" y1="126" x2="434" y2="126" stroke="${C.amber}" stroke-width="2.2"/>` +
    guide(76, 210, 221, 126, 'W=MFC', 'L₁') +
    `<line x1="297" y1="126" x2="297" y2="210" stroke="${C.teal}" stroke-dasharray="4 3"/>` +
    txt(297, 225, 'L₂', C.teal, 10.8, 'middle') +
    arrow(230, 96, 296, 96, C.teal) +
    pt(221, 126, 'MRP₁ = W', -10, -10, C.blue, 'end') + pt(297, 126, 'MRP₂ = W', 8, -10, C.teal) +
    txt(244, 82, 'Output P↑ or MPL↑', C.teal, 10.8) +
    txt(356, 198, 'DL₁ = MRP₁', C.blue, 10.8) + txt(432, 198, 'DL₂ = MRP₂', C.teal, 10.8)
  ),

  'comp-labor-side-by-side': () => svgWrap(560, 255, 'Side-by-side perfectly competitive labor market and wage-taking firm hiring where MRP equals MFC',
    `<path d="M56 34V206H246 M318 34V206H516" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` +
    txt(151, 22, 'Labor Market · 劳动市场', C.ink, 11.5, 'middle', 700) +
    txt(417, 22, 'Hiring Firm · 单个雇主', C.ink, 11.5, 'middle', 700) +
    `<path d="M72 58 L228 184" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
    `<path d="M72 184 L228 58" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
    `<line x1="56" y1="121" x2="508" y2="121" stroke="${C.teal}" stroke-width="1.6" stroke-dasharray="5 3"/>` +
    `<line x1="318" y1="121" x2="508" y2="121" stroke="${C.teal}" stroke-width="2.5"/>` +
    `<path d="M338 58 L488 184" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
    guide(56, 206, 150, 121, 'We', 'Le') +
    guide(318, 206, 413, 121, 'We', 'Lf*') +
    pt(150, 121, 'E', 6, -6) + pt(413, 121, 'MRP = MFC', -10, -10, C.ink, 'end') +
    txt(232, 60, 'SL', C.teal, 11.5) + txt(232, 186, 'DL', C.blue, 11.5) +
    txt(442, 112, 'SL = MFC = We', C.teal, 10.3) + txt(492, 186, 'MRP', C.blue, 11)
  ),

  'monopsony-market': () => svgWrap(560, 260, 'Monopsony labor market showing MFC above labor supply, lower employment, and lower wage',
    axes(76, 36, 446, 210, 'Wage & Cost ($)', 'Labor (L)') +
    `<polygon points="210,104 282,134 210,158" fill="${C.rustFill}"/>` +
    `<path d="M88 50 L410 192" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M88 198 L410 88" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    `<path d="M88 198 L316 40" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
    guide(76, 210, 210, 156, 'Wm', 'Lm') +
    `<line x1="210" y1="104" x2="210" y2="156" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="3 3"/>` +
    pt(210, 104, '1. MRP = MFC', -10, -8, C.rust, 'end') +
    pt(210, 156, '2. Wage on SL', 8, 14, C.teal) +
    pt(280, 134, 'Competitive (Lc, Wc)', 10, -6, C.slate) +
    txt(224, 136, 'DWL', C.rust, 10) +
    txt(320, 44, 'MFC (MRC)', C.rust, 11.5) + txt(414, 90, 'SL', C.teal, 12) + txt(414, 194, 'DL = MRP', C.blue, 11.2)
  ),

  'externality-neg-pos': () => svgWrap(560, 255, 'Negative production externality overproduction and positive consumption externality underproduction',
    `<path d="M54 34V206H250 M316 34V206H516" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` +
    txt(152, 22, 'A. Negative Prod. · 负生产外部性', C.rust, 11, 'middle', 700) +
    txt(416, 22, 'B. Positive Cons. · 正消费外部性', C.teal, 11, 'middle', 700) +
    `<polygon points="132,102 172,76 172,128" fill="${C.rustFill}"/>` +
    `<path d="M66 60 L236 170" fill="none" stroke="${C.blue}" stroke-width="2.2"/>` +
    `<path d="M66 182 L236 72" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    `<path d="M66 140 L202 52" fill="none" stroke="${C.rust}" stroke-width="2.3"/>` +
    guide(54, 206, 132, 102, '', 'Qopt') + `<line x1="172" y1="128" x2="172" y2="206" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
    txt(172, 221, 'Qm', C.slate, 10.5, 'middle') +
    pt(132, 102, 'Opt', -8, -6, C.rust, 'end') + pt(172, 128, 'Mkt', 6, 4, C.slate) +
    txt(206, 52, 'MSC', C.rust, 10.5) + txt(240, 74, 'MPC', C.slate, 10.5) + txt(240, 174, 'MSB', C.blue, 10.5) +
    `<polygon points="392,128 434,102 392,76" fill="${C.tealFill}"/>` +
    `<path d="M328 100 L486 190" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    `<path d="M328 52 L504 154" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
    `<path d="M328 182 L494 72" fill="none" stroke="${C.blue}" stroke-width="2.2"/>` +
    guide(316, 206, 434, 102, '', 'Qopt') + `<line x1="392" y1="128" x2="392" y2="206" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
    txt(392, 221, 'Qm', C.slate, 10.5, 'middle') +
    pt(392, 128, 'Mkt', -8, 12, C.slate, 'end') + pt(434, 102, 'Opt', 6, -6, C.teal) +
    txt(498, 72, 'MSC', C.blue, 10.5) + txt(508, 156, 'MSB', C.teal, 10.5) + txt(490, 194, 'MPB', C.slate, 10.5)
  ),

  'goods-matrix-public': () => svgWrap(560, 234, 'Two-by-two classification of goods by rivalry and excludability',
    txt(322, 22, 'Rivalry in Consumption · 消费竞争性', C.ink, 12, 'middle', 700) +
    txt(218, 44, 'Rival · 竞争性', C.blue, 11.2, 'middle') + txt(430, 44, 'Nonrival · 非竞争性', C.teal, 11.2, 'middle') +
    txt(58, 94, 'Excludable', C.ink, 11, 'middle', 700) + txt(58, 110, '可排他', C.muted, 10.5, 'middle') +
    txt(58, 168, 'Nonexcludable', C.rust, 10.8, 'middle', 700) + txt(58, 184, '非排他', C.muted, 10.5, 'middle') +
    mbox(116, 54, 204, 72, ['Private Goods · 私人物品', 'Food, clothing, cars', '市场供求可有效配置'], '#eef4fa', C.blue) +
    mbox(328, 54, 208, 72, ['Club Goods · 俱乐部物品', '(Artificially Scarce)', 'Streaming, toll roads'], '#f4f6f8', C.slate) +
    mbox(116, 136, 204, 76, ['Common Resources · 公共资源', 'Ocean fish, clean water', '公地悲剧 → 过度消耗'], '#fdf4e3', C.amber) +
    mbox(328, 136, 208, 76, ['Public Goods · 纯公共物品', 'National defense, streetlights', '搭便车 (Free-Rider) → 供给不足'], '#fbeee9', C.rust)
  ),

  'tax-lump-vs-perunit': () => svgWrap(560, 255, 'Comparison of per-unit tax shifting MC and reducing output versus lump-sum tax shifting only ATC',
    `<path d="M54 34V206H250 M316 34V206H516" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` +
    txt(152, 22, 'A. Per-Unit Tax 从量税 (MC↑ → Q↓)', C.rust, 11, 'middle', 700) +
    txt(416, 22, 'B. Lump-Sum Tax 总付税 (Q不变!)', C.teal, 11, 'middle', 700) +
    `<path d="M66 52 L238 182" fill="none" stroke="${C.blue}" stroke-width="2"/>` +
    `<path d="M66 52 L164 206" fill="none" stroke="${C.amber}" stroke-width="1.8"/>` +
    `<line x1="54" y1="148" x2="240" y2="148" stroke="${C.slate}" stroke-width="2"/>` +
    `<line x1="54" y1="118" x2="240" y2="118" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
    `<line x1="127" y1="148" x2="127" y2="206" stroke="${C.slate}" stroke-dasharray="3 3"/>` +
    `<line x1="108" y1="118" x2="108" y2="206" stroke="${C.rust}" stroke-dasharray="3 3"/>` +
    txt(104, 221, 'Q₂', C.rust, 10.5, 'middle') + txt(131, 221, 'Q₁', C.slate, 10.5, 'middle') +
    txt(214, 112, 'MC+Tax', C.rust, 10) + txt(218, 143, 'MC₁', C.slate, 10) +
    `<path d="M328 52 L500 182" fill="none" stroke="${C.blue}" stroke-width="2"/>` +
    `<path d="M328 52 L426 206" fill="none" stroke="${C.amber}" stroke-width="1.8"/>` +
    `<line x1="316" y1="148" x2="504" y2="148" stroke="${C.teal}" stroke-width="2.3"/>` +
    `<path d="M340 98 Q 414 140 498 110" fill="none" stroke="${C.slate}" stroke-width="2"/>` +
    `<path d="M340 70 Q 414 112 498 82" fill="none" stroke="${C.rust}" stroke-width="2" stroke-dasharray="5 3"/>` +
    guide(316, 206, 389, 148, '', 'Q* (Unchanged)') +
    txt(474, 76, 'ATC+Tax', C.rust, 10) + txt(484, 106, 'ATC₁', C.slate, 10) + txt(468, 142, 'MC 不动', C.teal, 10)
  ),

  'lorenz-gini': () => svgWrap(560, 260, 'Lorenz curve with 45-degree line of equality and Gini coefficient areas A and B',
    axes(82, 36, 442, 210, '% of Income 收入累计%', '% of Households 家庭累计%') +
    `<polygon points="82,210 442,36 346,142 242,184" fill="${C.amberFill}"/>` +
    `<polygon points="82,210 242,184 346,142 442,36 442,210" fill="${C.blueFill}"/>` +
    `<line x1="82" y1="210" x2="442" y2="36" stroke="${C.teal}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
    `<path d="M82 210 Q 290 198 442 36" fill="none" stroke="${C.rust}" stroke-width="2.6"/>` +
    txt(254, 138, 'Area A', C.amber, 12, 'middle', 700) +
    txt(368, 174, 'Area B', C.blue, 12, 'middle', 700) +
    txt(222, 104, '45° Line of Equality 均等线', C.teal, 10.8) +
    txt(336, 120, 'Lorenz Curve', C.rust, 11.2) +
    txt(74, 40, '100%', C.ink, 10.5, 'end') + txt(442, 225, '100%', C.ink, 10.5, 'middle') +
    txt(162, 60, 'Gini = A / (A + B)', C.ink, 11.8, 'start', 700)
  ),

  'circular-flow-gdp': () => svgWrap(560, 240, 'Circular flow of expenditure and income between households, firms, government, and rest of world',
    mbox(176, 14, 208, 48, ['Product Market · 产品市场', 'Final Goods & Services (C+I+G+Xn)'], '#eef4fa', C.blue) +
    mbox(16, 90, 142, 60, ['Households · 家庭', 'Supply Land, Labor,', 'Physical Capital'], '#e8f4ef', C.teal) +
    mbox(402, 90, 142, 60, ['Firms · 企业', 'Produce Final Goods', '& Hire Factors'], '#fdf4e3', C.amber) +
    mbox(176, 178, 208, 48, ['Factor Market · 要素市场', 'Wages + Rent + Interest + Profit'], '#fbeee9', C.rust) +
    mbox(190, 92, 180, 56, ['Gov & World · 政府与国外', 'Leakages: S + T + M', 'Injections: I + G + X'], '#f4f6f8', C.slate) +
    arrow(88, 88, 172, 40, C.blue) + arrow(388, 40, 472, 88, C.blue) +
    arrow(472, 154, 388, 200, C.rust) + arrow(172, 200, 88, 154, C.rust) +
    txt(92, 54, 'Spending C', C.blue, 10.5) + txt(422, 54, 'Revenue GDP', C.blue, 10.5) +
    txt(420, 188, 'Factor Costs', C.rust, 10.5) + txt(90, 188, 'Income Y', C.rust, 10.5)
  ),

  'unemployment-breakdown': () => svgWrap(560, 232, 'Working-age population breakdown into labor force, employed, unemployed, and NRU types',
    mbox(155, 12, 250, 44, ['Working-Age Population · 适龄人口', 'LFPR = (Labor Force ÷ Pop) × 100%'], '#f4f6f8', C.ink) +
    arrow(220, 58, 150, 80, C.blue) + arrow(340, 58, 420, 80, C.slate) +
    mbox(26, 82, 240, 46, ['Labor Force · 劳动力 (E + U)', 'UR = (Unemployed ÷ LF) × 100%'], '#eef4fa', C.blue) +
    mbox(302, 82, 232, 46, ['Not in Labor Force · 非劳动力', 'Retirees, students, Discouraged 丧志者'], '#f4f6f8', C.slate) +
    arrow(102, 130, 84, 154, C.teal) + arrow(196, 130, 256, 154, C.amber) +
    mbox(16, 156, 148, 60, ['Employed · 就业 (E)', 'Full-time & Part-time', '(兼职均计入就业!)'], '#e8f4ef', C.teal) +
    mbox(178, 156, 202, 60, ['NRU · 自然失业 (at Yf)', 'Frictional 摩擦 + Structural 结构'], '#fdf4e3', C.amber) +
    mbox(394, 156, 150, 60, ['Cyclical · 周期性失业', 'Recession gap (0 at Yf!)'], '#fbeee9', C.rust)
  ),

  'cpi-inflation-fisher': () => svgWrap(560, 234, 'CPI fixed basket formula, GDP deflator comparison, and unexpected inflation redistribution',
    mbox(16, 14, 256, 62, ['CPI = (Basket_t ÷ Basket_base) × 100', '固定基期消费篮子（含进口消费品）', '基期 CPI ≡ 100'], '#eef4fa', C.blue) +
    mbox(288, 14, 256, 62, ['Deflator = (Nom GDP ÷ Real GDP) × 100', '当期本国全部最终产出', '（含资本品与出口，不含进口）'], '#eef6f1', C.teal) +
    mbox(16, 90, 528, 46, ['Fisher: Real r ≈ Nominal i − Inflation π', 'Inflation Rate = [(CPI₂ − CPI₁) ÷ CPI₁] × 100%'], '#fdf4e3', C.amber) +
    mbox(16, 150, 256, 66, ['Unexpected π_actual > π^e', '超预期通胀 → Real r 下降', 'Borrowers 借款人获益, Lenders 受损'], '#fbeee9', C.rust) +
    mbox(288, 150, 256, 66, ['Unexpected π_actual < π^e', '低于预期 / 通缩 → Real r 上升', 'Lenders 贷款人获益, Borrowers 受损'], '#f4f6f8', C.slate)
  ),

  'business-cycle-gaps': () => svgWrap(560, 260, 'Business cycle showing actual real GDP fluctuating around upward-sloping potential output',
    axes(76, 36, 446, 210, 'Real GDP (Y)', 'Time (Years)') +
    `<line x1="88" y1="176" x2="432" y2="74" stroke="${C.teal}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
    `<path d="M88 176 C 132 88, 176 88, 222 138 C 266 186, 308 184, 352 110 C 380 62, 408 50, 432 62" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    pt(152, 102, 'Peak 波峰 (Y > Yf)', -16, -10, C.rust, 'middle') +
    pt(286, 172, 'Trough 波谷 (Recession Gap)', 0, 18, C.amber, 'middle') +
    txt(100, 136, 'Expansion', C.teal, 10.5) + txt(212, 118, 'Contraction', C.rust, 10.5) +
    txt(436, 76, 'Potential Yf', C.teal, 11) + txt(436, 60, 'Actual GDP', C.blue, 11)
  ),

  'ad-downward-shifts': () => svgWrap(560, 260, 'Aggregate demand downward slope effects and rightward/leftward shifts',
    axes(76, 36, 446, 210, 'Price Level (PL)', 'Real GDP (Y)') +
    `<path d="M114 54 L334 192" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M196 54 L416 192" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
    arrow(234, 120, 308, 120, C.teal) +
    txt(338, 198, 'AD₀', C.blue, 11.8) + txt(420, 198, 'AD₁ (C, I, G, Xn ↑)', C.teal, 11.2) +
    txt(104, 180, 'Slope: 1. Wealth 财富   2. Interest 利率   3. Exchange Rate 汇率', C.muted, 10.2)
  ),

  'multipliers-stabilizers': () => svgWrap(560, 236, 'Spending multiplier versus tax multiplier and automatic stabilizers cushion',
    mbox(16, 14, 256, 64, ['Spending Multiplier = 1 / (1 − MPC)', 'ΔG 首轮 100% 直接计入 AD', '例：MPC = 0.8  →  k_E = 5'], '#eef4fa', C.blue) +
    mbox(288, 14, 256, 64, ['Tax Multiplier = −MPC / (1 − MPC)', '首轮部分被储蓄，绝对值小 1', '例：MPC = 0.8  →  k_T = −4'], '#fbeee9', C.rust) +
    mbox(16, 92, 528, 54, [
      'Multiplier Rounds (MPC = 0.8, ΔG = +$100):  +$100 + $80 + $64 + … = +$500',
      'Balanced-Budget Multiplier（ΔG = ΔT 同幅变动）恒等于 1'
    ], '#fdf4e3', C.amber) +
    mbox(16, 160, 528, 60, [
      'Automatic Stabilizers · 自动稳定器（无需新立法：累进税 + 失业救济转移支付）',
      '衰退时自动减税增救济托底消费；过热时自动增税减救济给 AD 降温'
    ], '#e8f4ef', C.teal)
  ),

  'sras-and-lras': () => svgWrap(560, 260, 'Upward-sloping short-run aggregate supply and vertical long-run aggregate supply at full employment',
    axes(76, 36, 446, 210, 'Price Level (PL)', 'Real GDP (Y)') +
    `<line x1="264" y1="44" x2="264" y2="210" stroke="${C.rust}" stroke-width="2.6"/>` +
    `<path d="M112 188 L402 58" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    `<path d="M112 58 L402 188" fill="none" stroke="${C.blue}" stroke-width="2.2" stroke-dasharray="4 3"/>` +
    guide(76, 210, 264, 120, 'PLe', 'Yf') +
    pt(264, 120, 'Long-Run Eq. (u = NRU)', 10, -8, C.ink) +
    txt(264, 36, 'LRAS (Flexible W)', C.rust, 11, 'middle', 700) +
    txt(406, 60, 'SRAS (Sticky W)', C.teal, 11) + txt(406, 192, 'AD', C.blue, 11.5)
  ),

  'adas-output-gaps': () => svgWrap(560, 255, 'Recessionary gap with equilibrium left of LRAS versus inflationary gap right of LRAS',
    `<path d="M54 34V206H250 M316 34V206H516" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` +
    txt(152, 22, 'A. Recessionary Gap 衰退缺口 (u>NRU)', C.amber, 10.8, 'middle', 700) +
    txt(416, 22, 'B. Inflationary Gap 通胀缺口 (u<NRU)', C.rust, 10.8, 'middle', 700) +
    `<line x1="188" y1="44" x2="188" y2="206" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M68 70 L218 184" fill="none" stroke="${C.blue}" stroke-width="2.2"/>` +
    `<path d="M68 184 L230 60" fill="none" stroke="${C.teal}" stroke-width="2.2"/>` +
    guide(54, 206, 146, 129, 'PL₁', 'Y₁') + txt(188, 221, 'Yf', C.rust, 10.5, 'middle') +
    txt(188, 40, 'LRAS', C.rust, 10.5, 'middle') + pt(146, 129, 'E₁', -10, -6, C.ink, 'end') +
    `<line x1="392" y1="44" x2="392" y2="206" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M348 52 L502 174" fill="none" stroke="${C.blue}" stroke-width="2.2"/>` +
    `<path d="M334 184 L496 56" fill="none" stroke="${C.teal}" stroke-width="2.2"/>` +
    guide(316, 206, 432, 114, 'PL₁', 'Y₁') + txt(392, 221, 'Yf', C.rust, 10.5, 'middle') +
    txt(392, 40, 'LRAS', C.rust, 10.5, 'middle') + pt(432, 114, 'E₁', 8, -5)
  ),

  'adas-shocks-stagflation': () => svgWrap(560, 260, 'Adverse supply shock shifting SRAS left and causing stagflation with higher price level and lower output',
    axes(76, 36, 446, 210, 'Price Level (PL)', 'Real GDP (Y)') +
    `<line x1="282" y1="44" x2="282" y2="210" stroke="${C.slate}" stroke-width="2"/>` +
    `<path d="M108 56 L402 194" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M136 196 L410 66" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
    `<path d="M92 164 L358 38" fill="none" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    guide(76, 210, 282, 138, 'PL₁', 'Yf') +
    guide(76, 210, 222, 110, 'PL₂↑', 'Y₂↓') +
    arrow(304, 106, 252, 80, C.rust) +
    pt(282, 138, 'E₁', 8, 13, C.teal) + pt(222, 110, 'E₂ (Stagflation 滞胀)', -10, -8, C.rust, 'end') +
    txt(414, 66, 'SRAS₁', C.teal, 11) + txt(362, 42, 'SRAS₂ (Cost↑)', C.rust, 11) + txt(406, 196, 'AD', C.blue, 11.5)
  ),

  'adas-self-adjustment': () => svgWrap(560, 260, 'Long-run self-adjustment from a recessionary gap via falling nominal wages shifting SRAS right',
    axes(76, 36, 446, 210, 'Price Level (PL)', 'Real GDP (Y)') +
    `<line x1="294" y1="44" x2="294" y2="210" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M104 60 L398 198" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M98 180 L350 52" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    `<path d="M162 198 L420 66" fill="none" stroke="${C.teal}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    guide(76, 210, 228, 118, 'PL₁', 'Y₁') +
    guide(76, 210, 294, 149, 'PL₂↓', 'Yf') +
    arrow(268, 96, 330, 114, C.teal) +
    pt(228, 118, 'E₁ (u > NRU)', -10, -8, C.slate, 'end') +
    pt(294, 149, 'E₂ (Wages↓ → SRAS₂)', 10, 5, C.teal) +
    txt(294, 36, 'LRAS', C.rust, 11, 'middle', 700) + txt(354, 52, 'SRAS₁', C.slate, 11) + txt(424, 66, 'SRAS₂', C.teal, 11) + txt(402, 198, 'AD', C.blue, 11.5)
  ),

  'adas-fiscal-policy': () => svgWrap(560, 260, 'Expansionary fiscal policy shifting aggregate demand right to close a recessionary gap',
    axes(76, 36, 446, 210, 'Price Level (PL)', 'Real GDP (Y)') +
    `<line x1="298" y1="44" x2="298" y2="210" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M92 76 L346 196" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
    `<path d="M166 58 L420 180" fill="none" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    `<path d="M108 192 L404 56" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
    guide(76, 210, 224, 139, 'PL₁', 'Y₁') +
    guide(76, 210, 298, 106, 'PL₂', 'Yf') +
    arrow(224, 100, 290, 100, C.blue) +
    pt(224, 139, 'E₁', -12, -5, C.slate, 'end') + pt(298, 106, 'E₂ (G↑ or T↓)', 10, -6, C.blue) +
    txt(298, 36, 'LRAS', C.rust, 11, 'middle', 700) + txt(350, 198, 'AD₁', C.slate, 11) + txt(424, 182, 'AD₂', C.blue, 11.5) + txt(408, 58, 'SRAS', C.teal, 11)
  ),

  'bond-price-yield': () => svgWrap(560, 262, 'Inverse relationship between bond prices and interest rate yields plus Fisher equation',
    axes(76, 34, 446, 174, 'Bond Price ($)', 'Market Interest Rate / Yield (i)') +
    `<path d="M106 54 Q 216 144 416 162" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    pt(158, 90, 'Low i → High Bond Price', 10, -8, C.teal) +
    pt(344, 152, 'High i → Low Bond Price', -10, -12, C.rust, 'end') +
    mbox(64, 216, 432, 34, ['Fisher Equation:   Nominal Rate i  ≈  Real Rate r  +  Expected Inflation πᵉ'], '#fdf4e3', C.amber)
  ),

  'money-m0-m1-m2': () => svgWrap(560, 238, 'Latest AP CED monetary aggregates showing savings deposits included in M1 and M2',
    `<rect x="16" y="14" width="528" height="210" rx="10" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.6"/>` +
    txt(34, 36, 'M2 = M1 + Small Time Deposits (CDs 定期存单) + Retail Money Market Funds', C.blue, 11.2, 'start', 700) +
    `<rect x="34" y="48" width="492" height="142" rx="8" fill="#e8f4ef" stroke="${C.teal}" stroke-width="1.8"/>` +
    txt(50, 70, 'M1 (Most Liquid 狭义货币 — 最新 AP 大纲已包含 Savings Deposits!)', C.teal, 11.2, 'start', 700) +
    mbox(50, 84, 146, 56, ['Currency 流通现金', 'Coins & Paper Bills'], '#fff', C.teal) +
    mbox(208, 84, 152, 56, ['Checkable Deposits', 'Demand 活期支票存款'], '#fff', C.teal) +
    mbox(372, 84, 138, 56, ['Savings Deposits', '储蓄存款 (归入 M1)'], '#fdf4e3', C.amber) +
    txt(280, 172, '注：Bank Reserves 银行准备金仅计入 M0；Credit Cards 信用卡是短期贷款，不计入货币！', C.rust, 10.2, 'middle', 650) +
    txt(280, 212, 'M0 (Monetary Base 基础货币) = Currency in Circulation + Total Bank Reserves', C.ink, 10.4, 'middle', 600)
  ),

  't-account-multiplier': () => svgWrap(560, 236, 'Commercial bank T-account balance sheet and money multiplier loan expansion',
    txt(280, 22, 'Bank A Balance Sheet (T-Account, Required Reserve Ratio rr = 10%)', C.ink, 12, 'middle', 700) +
    `<rect x="24" y="34" width="256" height="118" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<rect x="280" y="34" width="256" height="118" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<line x1="24" y1="60" x2="536" y2="60" stroke="${C.ink}" stroke-width="1.4"/>` +
    txt(152, 52, 'Assets · 资产 (Uses)', C.teal, 11.5, 'middle', 700) +
    txt(408, 52, 'Liabilities · 负债 (Claims)', C.blue, 11.5, 'middle', 700) +
    txt(38, 84, 'Required Reserves 法定准备金: $100', C.ink, 10.8) +
    txt(38, 108, 'Excess Reserves 超额准备金: $900', C.teal, 10.8) +
    txt(38, 132, 'Loans / Bonds 贷款与债券: $0', C.muted, 10.8) +
    txt(296, 84, 'Demand Deposits 活期存款: $1,000', C.blue, 10.8) +
    txt(296, 132, 'Total Assets = Total Liabilities ($1,000)', C.muted, 10.3) +
    mbox(24, 166, 512, 54, [
      'Money Multiplier = 1 / rr = 10   ｜   System Max New Loans from ER = $900 × 10 = $9,000',
      '若央行公开市场买债 $1,000 注入新准备金，则 ΔMS 最大 = $1,000 × 10 = $10,000'
    ], '#fdf4e3', C.amber)
  ),

  'money-market-graph': () => svgWrap(560, 260, 'Money market equilibrium with vertical money supply and downward money demand setting nominal interest rate',
    axes(76, 36, 446, 210, 'Nominal Interest Rate (i)', 'Quantity of Money (M)') +
    `<line x1="204" y1="44" x2="204" y2="210" stroke="${C.slate}" stroke-width="2.4"/>` +
    `<line x1="302" y1="44" x2="302" y2="210" stroke="${C.teal}" stroke-width="2.6"/>` +
    `<path d="M108 60 L414 192" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    guide(76, 210, 204, 101, 'i₁', 'M₁') +
    guide(76, 210, 302, 144, 'i₂↓', 'M₂') +
    arrow(214, 68, 290, 68, C.teal) +
    pt(204, 101, 'E₁', 7, -7, C.slate) + pt(302, 144, 'E₂', 8, -7, C.teal) +
    txt(204, 38, 'MS₁', C.slate, 11, 'middle') + txt(302, 38, 'MS₂ (Buy Bonds)', C.teal, 11, 'middle') +
    txt(418, 194, 'MD', C.blue, 12)
  ),

  'reserve-market-ample': () => svgWrap(560, 260, 'AP Macro CED Reserve Market graph showing Discount Rate ceiling, sloped limited-reserves region, and Interest on Reserves ample-reserves floor',
    axes(86, 36, 452, 210, 'Policy Rate / FFR (i)', 'Quantity of Reserves (R)') +
    `<path d="M86 64 H172 L274 140 H444" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<path d="M86 88 H172 L274 168 H444" fill="none" stroke="${C.teal}" stroke-width="2.3" stroke-dasharray="6 4"/>` +
    `<line x1="362" y1="44" x2="362" y2="210" stroke="${C.rust}" stroke-width="2.6"/>` +
    txt(80, 68, 'Disc.₁', C.blue, 10.5, 'end') + txt(80, 92, 'Disc.₂', C.teal, 10.2, 'end') +
    txt(80, 144, 'IOR₁', C.blue, 10.5, 'end') + txt(80, 172, 'IOR₂↓', C.teal, 10.5, 'end') +
    txt(362, 225, 'R_ample', C.rust, 10.5, 'middle') +
    txt(362, 36, 'S_R (Ample 充足准备金)', C.rust, 10.8, 'middle', 700) +
    arrow(396, 143, 396, 165, C.teal) +
    pt(362, 140, 'E₁', -12, -8, C.blue, 'end') + pt(362, 168, 'E₂ (Cut IOR 降息)', 8, 15, C.teal) +
    txt(186, 94, 'Limited 有限区 (OMO有效)', C.slate, 10) +
    txt(450, 142, 'Demand D_R1', C.blue, 10.5) + txt(450, 170, 'Demand D_R2', C.teal, 10.5)
  ),

  'loanable-funds-crowding': () => svgWrap(560, 260, 'Loanable funds market showing real interest rate rising from deficit borrowing and crowding out private investment',
    axes(76, 36, 446, 210, 'Real Interest Rate (r)', 'Quantity of Loanable Funds') +
    `<path d="M104 64 L374 192" fill="none" stroke="${C.slate}" stroke-width="2.3"/>` +
    `<path d="M168 52 L428 174" fill="none" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    `<path d="M104 192 L402 56" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    guide(76, 210, 240, 128, 'r₁', 'Q₁') +
    guide(76, 210, 278, 111, 'r₂↑', 'Q₂') +
    arrow(226, 86, 280, 86, C.rust) +
    pt(240, 128, 'E₁', -12, -5, C.slate, 'end') + pt(278, 111, 'E₂ (Crowding Out 挤出)', 8, -8, C.rust) +
    txt(406, 58, 'SLF (Saving)', C.teal, 11) + txt(378, 196, 'DLF₁', C.slate, 11) + txt(432, 178, 'DLF₂ (Deficit)', C.rust, 10.8)
  ),

  'policy-mix-grid': () => svgWrap(560, 232, 'Two-by-two matrix of fiscal and monetary policy combinations and their effects on AD and interest rates',
    txt(322, 22, 'Monetary Policy · 货币政策', C.teal, 12, 'middle', 700) +
    txt(218, 44, 'Expansionary 扩张 (i↓)', C.teal, 11, 'middle') + txt(430, 44, 'Contractionary 紧缩 (i↑)', C.rust, 11, 'middle') +
    txt(58, 92, 'Fiscal 财政', C.blue, 11, 'middle', 700) + txt(58, 108, '扩张 (G↑/T↓)', C.blue, 10.5, 'middle') +
    txt(58, 168, 'Fiscal 财政', C.rust, 11, 'middle', 700) + txt(58, 184, '紧缩 (G↓/T↑)', C.rust, 10.5, 'middle') +
    mbox(116, 54, 204, 70, ['AD ↑ ,  Y ↑ ,  PL ↑ ,  u ↓', 'Interest Rate: Indeterminate', '（利率变化不确定）'], '#e8f4ef', C.teal) +
    mbox(328, 54, 208, 70, ['Interest Rate r ↑ (必升!)', 'Private Investment I ↓', 'AD & Y: Indeterminate'], '#fdf4e3', C.amber) +
    mbox(116, 134, 204, 70, ['Interest Rate r ↓ (必降!)', 'Private Investment I ↑', 'AD & Y: Indeterminate'], '#eef4fa', C.blue) +
    mbox(328, 134, 208, 70, ['AD ↓ ,  Y ↓ ,  PL ↓ ,  u ↑', 'Interest Rate: Indeterminate', '（利率变化不确定）'], '#fbeee9', C.rust)
  ),

  'phillips-srpc-lrpc': () => svgWrap(560, 260, 'Short-run and long-run Phillips curves showing movements from AD shocks versus shifts from SRAS shocks',
    axes(76, 36, 446, 210, 'Inflation Rate π (%)', 'Unemployment Rate u (%)') +
    `<line x1="248" y1="44" x2="248" y2="210" stroke="${C.rust}" stroke-width="2.5"/>` +
    `<path d="M112 64 L382 192" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M174 52 L428 172" fill="none" stroke="${C.amber}" stroke-width="2.3" stroke-dasharray="6 4"/>` +
    guide(76, 210, 248, 128, 'π₁', 'NRU') +
    pt(248, 128, 'A (Full Emp.)', -10, 16, C.ink, 'end') +
    pt(178, 95, 'B (AD↑ 沿线左上移)', 8, -7, C.blue) +
    arrow(240, 124, 188, 99, C.blue) + arrow(280, 134, 322, 114, C.amber) +
    txt(248, 36, 'LRPC', C.rust, 11.5, 'middle', 700) +
    txt(386, 196, 'SRPC₁', C.blue, 11) + txt(432, 174, 'SRPC₂ (SRAS↓)', C.amber, 10.8)
  ),

  'qtm-and-growth': () => svgWrap(560, 262, 'Quantity Theory of Money MV=PY and Aggregate Production Function upward shift for long-run growth',
    mbox(24, 12, 512, 38, ['Quantity Theory:  M × V = P × Y   (Long Run V & Yf fixed  →  %ΔM = π 货币中性)'], '#fdf4e3', C.amber) +
    axes(76, 82, 434, 214, 'Real GDP / Worker (Y/L)', 'Physical Capital / Worker (K/L)') +
    `<path d="M76 214 Q 186 130 416 118" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M76 214 Q 186 98 416 84" fill="none" stroke="${C.teal}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    arrow(272, 130, 272, 100, C.teal) +
    txt(420, 122, 'APF₁', C.blue, 11) + txt(420, 88, 'APF₂ (Tech / H ↑)', C.teal, 11)
  ),

  'bop-accounts-balance': () => svgWrap(560, 224, 'Balance of payments accounting identity where Current Account plus Capital and Financial Account equals zero',
    mbox(18, 16, 236, 122, [
      'Current Account (CA) · 经常账户',
      '1. Net Exports (X − M 贸易差额)',
      '2. Net Factor Income 净要素收入',
      '3. Net Unilateral Transfers 净转移'
    ], '#eef4fa', C.blue) +
    txt(280, 82, '+', C.ink, 22, 'middle', 700) +
    mbox(306, 16, 236, 122, [
      'Capital & Financial (CFA) · 金融账户',
      'Foreign buys Domestic Assets (流入 +)',
      '− Domestic buys Foreign Assets (流出 −)',
      'FDI & Portfolio Stocks/Bonds'
    ], '#e8f4ef', C.teal) +
    mbox(36, 156, 488, 50, [
      'BOP Accounting Identity:   CA + CFA = 0   (CA = −CFA)',
      '例：经常账户逆差 (CA < 0) 必伴随等额资本与金融账户净流入顺差 (CFA > 0)'
    ], '#fdf4e3', C.amber)
  ),

  'forex-market-graph': () => svgWrap(560, 260, 'Foreign exchange market for Euros showing increased demand causing Euro appreciation and Dollar depreciation',
    axes(78, 36, 446, 210, 'Dollars per Euro ($/€)', 'Quantity of Euros (Q€)') +
    `<path d="M104 64 L366 192" fill="none" stroke="${C.slate}" stroke-width="2.3"/>` +
    `<path d="M168 52 L426 178" fill="none" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    `<path d="M104 192 L396 56" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    guide(78, 210, 238, 129, 'e₁', 'Q₁') +
    guide(78, 210, 276, 112, 'e₂↑', 'Q₂') +
    arrow(224, 86, 278, 86, C.blue) +
    pt(238, 129, 'E₁', -12, -5, C.slate, 'end') + pt(276, 112, 'E₂ (€ Appreciates / $ Depreciates)', 8, -8, C.blue) +
    txt(400, 58, 'S€', C.teal, 12) + txt(370, 196, 'D€₁', C.slate, 11) + txt(430, 182, 'D€₂', C.blue, 11.5)
  ),
  ...IGCSE_TOPIC_MODELS,
  ...PSYCH_TOPIC_MODELS,
  ...CHEM_TOPIC_MODELS,
  ...APES_TOPIC_MODELS,
};

// Exact quantitative & graphical stimulus figures referenced by item.figure in MCQs.
export function stimulusFigure(key) {
  if (typeof key === 'string') {
    if (key.startsWith('igcse-fig-')) return igcseStimulusFigure(key);
    if (key.startsWith('psych-fig-')) return psychStimulusFigure(key);
    if (key.startsWith('chem-fig-')) return chemStimulusFigure(key);
    if (key.startsWith('apes-fig-')) return apesStimulusFigure(key);
  }
  switch (key) {
    case 'market-surplus':
      return svgWrap(420, 232, 'Linear supply starts at $2 and demand starts at $10. They intersect at quantity 8 and price $6.',
        axes(64, 34, 354, 184, 'Price ($)', 'Quantity') +
        `<polygon points="64,50 198,117 64,184" fill="${C.tealFill}"/>` +
        `<path d="M64 184 L332 50" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<path d="M64 50 L332 184" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        guide(64, 184, 198, 117, '6', '8') +
        txt(58, 54, '10', C.ink, 11, 'end') + txt(58, 186, '2', C.ink, 11, 'end') +
        txt(64, 199, '0', C.ink, 10.5, 'middle') +
        pt(198, 117) + txt(336, 52, 'S', C.teal, 12) + txt(336, 186, 'D', C.blue, 12),
        'lf-figure');
    case 'output-gap':
      return svgWrap(420, 232, 'AD and SRAS intersect at real GDP 80 billion. A vertical LRAS line crosses the Real GDP axis at 100 billion.',
        axes(68, 34, 354, 184, 'Price Level', 'Real GDP ($B)') +
        `<line x1="266" y1="42" x2="266" y2="184" stroke="${C.rust}" stroke-width="2.4"/>` +
        `<path d="M106 54 L316 170" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M106 170 L316 54" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        guide(68, 184, 211, 112, '100', '80') +
        txt(266, 199, '100', C.rust, 11, 'middle') + txt(266, 36, 'LRAS', C.rust, 11.2, 'middle') +
        pt(211, 112) + txt(320, 56, 'SRAS', C.teal, 11.5) + txt(320, 172, 'AD', C.blue, 11.5),
        'lf-figure');
    case 'ppc-bowed-points':
      return svgWrap(420, 235, 'Bowed-out PPC with points A(0,30), B(10,24), C(20,14), D(30,0) on curve, U(10,12) inside, and W(25,20) outside.',
        axes(68, 34, 354, 186, 'Capital Goods', 'Consumer Goods') +
        `<path d="M68 48 C 166 52, 252 100, 322 186" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        guide(68, 186, 152, 76, '24', '10') + guide(68, 186, 238, 122, '14', '20') +
        txt(62, 52, '30', C.ink, 10.5, 'end') + txt(322, 201, '30', C.ink, 10.5, 'middle') +
        pt(68, 48, 'A', 7, -4, C.blue) + pt(152, 76, 'B', 6, -5, C.blue) +
        pt(238, 122, 'C', 6, -5, C.blue) + pt(322, 186, 'D', 7, -5, C.blue) +
        pt(152, 132, 'U(10,12)', 7, 4, C.amber) + pt(276, 94, 'W(25,20)', 7, -4, C.rust),
        'lf-figure');
    case 'price-ceiling-calc':
      return svgWrap(420, 235, 'Market equilibrium Pe=$8, Qe=40; binding price ceiling Pc=$5 gives Qs=20, Qd=60, and demand price $11 at Q=20.',
        axes(68, 34, 354, 186, 'Price ($)', 'Quantity') +
        `<polygon points="146,82 210,118 146,154" fill="${C.rustFill}"/>` +
        `<path d="M82 46 L334 186" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M82 186 L334 50" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<line x1="68" y1="154" x2="342" y2="154" stroke="${C.rust}" stroke-width="2"/>` +
        guide(68, 186, 146, 82, '11', '20') + guide(68, 186, 210, 118, '8', '40') +
        `<line x1="274" y1="154" x2="274" y2="186" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        txt(62, 158, '5', C.rust, 11, 'end') + txt(274, 201, '60', C.ink, 11, 'middle') +
        txt(346, 157, 'Pc=$5', C.rust, 10.5) + txt(338, 52, 'S', C.teal, 11.5) + txt(338, 186, 'D', C.blue, 11.5) +
        pt(210, 118) + pt(146, 82) + pt(146, 154) + pt(274, 154),
        'lf-figure');
    case 'excise-tax-calc':
      return svgWrap(420, 235, 'Per-unit tax shifts supply up: initial Pe=$10, Qe=50; after tax Qt=30, buyer price Pb=$13, seller price Ps=$8.',
        axes(68, 34, 354, 186, 'Price ($)', 'Quantity') +
        `<rect x="68" y="88" width="110" height="54" fill="${C.amberFill}"/>` +
        `<polygon points="178,88 252,120 178,142" fill="${C.rustFill}"/>` +
        `<path d="M82 46 L338 158" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M82 180 L338 82" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<path d="M82 126 L298 43" fill="none" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
        guide(68, 186, 178, 88, '13', '30') + guide(68, 186, 252, 120, '10', '50') +
        `<line x1="68" y1="142" x2="178" y2="142" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        txt(62, 146, '8', C.ink, 11, 'end') + txt(302, 46, 'S_tax', C.rust, 10.5) + txt(342, 84, 'S', C.teal, 11.5) + txt(342, 162, 'D', C.blue, 11.5),
        'lf-figure');
    case 'world-tariff-calc':
      return svgWrap(420, 235, 'Domestic Pe=$12, Qe=50; world price Pw=$6 gives Qs=20, Qd=80; tariff raises price to Pt=$8 with Qs=30, Qd=70.',
        axes(68, 34, 354, 186, 'Price ($)', 'Quantity') +
        `<rect x="166" y="134" width="104" height="24" fill="${C.amberFill}"/>` +
        `<polygon points="140,158 166,134 166,158" fill="${C.rustFill}"/><polygon points="270,134 296,158 270,158" fill="${C.rustFill}"/>` +
        `<path d="M88 44 L338 180" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M88 180 L338 44" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<line x1="68" y1="158" x2="344" y2="158" stroke="${C.slate}" stroke-width="1.7" stroke-dasharray="4 3"/>` +
        `<line x1="68" y1="134" x2="344" y2="134" stroke="${C.rust}" stroke-width="2"/>` +
        txt(62, 114, '12', C.ink, 10.5, 'end') + txt(62, 138, '8', C.rust, 10.5, 'end') + txt(62, 162, '6', C.slate, 10.5, 'end') +
        `<line x1="140" y1="158" x2="140" y2="186" stroke="${C.muted}" stroke-dasharray="2 2"/>` +
        `<line x1="166" y1="134" x2="166" y2="186" stroke="${C.muted}" stroke-dasharray="2 2"/>` +
        `<line x1="270" y1="134" x2="270" y2="186" stroke="${C.muted}" stroke-dasharray="2 2"/>` +
        `<line x1="296" y1="158" x2="296" y2="186" stroke="${C.muted}" stroke-dasharray="2 2"/>` +
        txt(136, 201, '20', C.muted, 10, 'middle') + txt(168, 201, '30', C.ink, 10.5, 'middle') +
        txt(268, 201, '70', C.ink, 10.5, 'middle') + txt(300, 201, '80', C.muted, 10, 'middle') +
        txt(342, 46, 'Sd', C.teal, 11) + txt(342, 182, 'Dd', C.blue, 11),
        'lf-figure');
    case 'cost-shutdown-calc':
      return svgWrap(420, 235, 'Competitive firm cost curves: min AVC = $6 at Q=10, min ATC = $10 at Q=15, MC=$14 and ATC=$11 at Q=20.',
        axes(68, 34, 354, 186, 'Cost & Price ($)', 'Output (Q)') +
        `<path d="M102 158 Q 148 174 172 152 Q 226 112 276 72" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
        `<path d="M102 76 Q 182 128 224 116 Q 252 108 276 100 Q 306 90 332 82" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M102 134 Q 152 162 172 152 Q 248 128 332 104" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        guide(68, 186, 172, 152, '6', '10') + guide(68, 186, 224, 116, '10', '15') + guide(68, 186, 276, 72, '14', '20') +
        `<line x1="68" y1="100" x2="276" y2="100" stroke="${C.blue}" stroke-width="1.2" stroke-dasharray="3 3"/>` +
        txt(62, 104, '11', C.blue, 10.5, 'end') +
        pt(172, 152) + pt(224, 116) + pt(276, 72) + pt(276, 100, '', 0, 0, C.blue) +
        txt(282, 70, 'MC', C.rust, 11.5) + txt(336, 82, 'ATC', C.blue, 11) + txt(336, 106, 'AVC', C.teal, 11),
        'lf-figure');
    case 'monopoly-profit-calc':
      return svgWrap(420, 235, 'Single-price monopoly with horizontal MC=$8, MR=MC at Q=10, demand price Pm=$18, ATC=$12 at Q=10, and D=MC at Q=20.',
        axes(68, 34, 354, 186, 'Price & Cost ($)', 'Output (Q)') +
        `<rect x="68" y="80" width="112" height="38" fill="${C.tealFill}"/>` +
        `<polygon points="180,80 292,142 180,142" fill="${C.rustFill}"/>` +
        `<path d="M68 38 L330 162" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
        `<path d="M68 38 L224 186" fill="none" stroke="${C.amber}" stroke-width="2.1"/>` +
        `<line x1="68" y1="142" x2="340" y2="142" stroke="${C.rust}" stroke-width="2.3"/>` +
        `<path d="M100 88 Q 184 130 328 114" fill="none" stroke="${C.slate}" stroke-width="2.1"/>` +
        guide(68, 186, 180, 80, '18', '10') + `<line x1="68" y1="118" x2="180" y2="118" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        `<line x1="292" y1="142" x2="292" y2="186" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        txt(62, 121, '12', C.slate, 10.5, 'end') + txt(62, 146, '8', C.rust, 10.5, 'end') + txt(292, 201, '20', C.ink, 10.5, 'middle') +
        pt(180, 80) + pt(180, 142) + pt(292, 142) +
        txt(334, 116, 'ATC', C.slate, 10.5) + txt(344, 144, 'MC', C.rust, 11) + txt(334, 166, 'D', C.blue, 11.5) + txt(228, 182, 'MR', C.amber, 11),
        'lf-figure');
    case 'monopsony-wage-calc':
      return svgWrap(420, 235, 'Monopsony labor market: MRP=MFC at L=20 (MFC=$24), wage on SL at L=20 is $14; SL intersects MRP at L=30, W=$18.',
        axes(68, 34, 354, 186, 'Wage & Cost ($)', 'Labor (L)') +
        `<path d="M82 52 L334 168" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M82 176 L334 92" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        `<path d="M82 176 L266 44" fill="none" stroke="${C.rust}" stroke-width="2.3"/>` +
        guide(68, 186, 180, 97, '24', '20') + `<line x1="68" y1="143" x2="180" y2="143" stroke="${C.muted}" stroke-dasharray="3 3"/>` +
        guide(68, 186, 240, 124, '18', '30') +
        txt(62, 147, '14', C.teal, 10.5, 'end') + pt(180, 97) + pt(180, 143) + pt(240, 124) +
        txt(270, 48, 'MFC', C.rust, 11) + txt(338, 94, 'SL', C.teal, 11.5) + txt(338, 170, 'MRP', C.blue, 11),
        'lf-figure');
    case 'externality-msc-calc':
      return svgWrap(420, 235, 'Negative production externality: MSC is $6 above MPC; market Qm=50 at Pm=$14 (MSC=$20), socially optimal Qopt=35 at Popt=$18.',
        axes(68, 34, 354, 186, 'Price & Cost ($)', 'Quantity') +
        `<polygon points="182,92 254,120 254,64" fill="${C.rustFill}"/>` +
        `<path d="M84 56 L334 150" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        `<path d="M84 182 L334 90" fill="none" stroke="${C.slate}" stroke-width="2.2"/>` +
        `<path d="M84 128 L296 48" fill="none" stroke="${C.rust}" stroke-width="2.3"/>` +
        guide(68, 186, 182, 92, '18', '35') + guide(68, 186, 254, 120, '14', '50') +
        `<line x1="68" y1="64" x2="254" y2="64" stroke="${C.rust}" stroke-width="1.1" stroke-dasharray="3 3"/>` +
        txt(62, 68, '20', C.rust, 10.5, 'end') +
        `<line x1="182" y1="92" x2="182" y2="146" stroke="${C.amber}" stroke-width="1.8"/>` +
        txt(174, 132, 'MEC=$6', C.amber, 10, 'end') + pt(182, 92) + pt(254, 120) + pt(254, 64, '', 0, 0, C.rust) +
        txt(300, 50, 'MSC', C.rust, 11) + txt(338, 92, 'MPC', C.slate, 11) + txt(338, 154, 'MSB=D', C.blue, 10.5),
        'lf-figure');
    case 'lorenz-gini-calc':
      return svgWrap(420, 235, 'Lorenz curves for Country A passing through (60% households, 35% income) and Country B passing through (60% households, 15% income).',
        axes(74, 34, 344, 186, 'Cum. % Income', 'Cum. % Households') +
        `<line x1="74" y1="186" x2="344" y2="34" stroke="${C.slate}" stroke-width="1.8" stroke-dasharray="4 3"/>` +
        `<path d="M74 186 Q 198 158 236 133 T 344 34" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
        `<path d="M74 186 Q 214 184 236 163 T 344 34" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
        guide(74, 186, 236, 133, '35%', '60%') +
        `<line x1="74" y1="163" x2="236" y2="163" stroke="${C.rust}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
        txt(68, 167, '15%', C.rust, 10.2, 'end') +
        pt(236, 133, 'Country A', -10, -8, C.teal, 'end') +
        pt(236, 163, 'Country B', 10, 4, C.rust) +
        txt(68, 38, '100%', C.ink, 10.2, 'end') + txt(344, 201, '100%', C.ink, 10.2, 'middle'),
        'lf-figure');
    case 'reserve-market-ample-fig':
      return svgWrap(420, 235, 'Reserve Market with Discount Rate 5.5%, Interest on Reserves 4.0%, and vertical supply SR at $3,200B in the flat ample-reserves zone.',
        axes(86, 34, 354, 186, 'Policy Rate (%)', 'Reserves ($B)') +
        `<path d="M86 62 H158 L236 136 H346" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        `<line x1="296" y1="42" x2="296" y2="186" stroke="${C.rust}" stroke-width="2.4"/>` +
        txt(80, 66, '5.5% Disc.', C.ink, 10.2, 'end') + txt(80, 140, '4.0% IOR', C.blue, 10.2, 'end') +
        txt(296, 201, '3,200', C.rust, 10.5, 'middle') + txt(296, 36, 'S_R', C.rust, 11, 'middle', 700) +
        pt(296, 136) + txt(350, 139, 'D_R', C.blue, 11),
        'lf-figure');
    case 'phillips-curve-points':
      return svgWrap(420, 235, 'LRPC vertical at NRU = 5%; SRPC with A(3%, 6%), B(5%, 3%), C(8%, 1%), and D(8%, 6%) shifted to upper right.',
        axes(68, 34, 352, 186, 'Inflation π (%)', 'Unemployment u (%)') +
        `<line x1="196" y1="42" x2="196" y2="186" stroke="${C.rust}" stroke-width="2.3"/>` +
        `<path d="M102 52 L326 172" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
        guide(68, 186, 140, 72, '6%', '3%') + guide(68, 186, 196, 102, '3%', '5%') + guide(68, 186, 276, 145, '1%', '8%') +
        pt(140, 72, 'A', 6, -5, C.blue) + pt(196, 102, 'B', 7, -5, C.ink) +
        pt(276, 145, 'C', 6, -5, C.blue) + pt(276, 72, 'D', 7, -5, C.amber) +
        txt(196, 36, 'LRPC', C.rust, 11, 'middle') + txt(330, 174, 'SRPC', C.blue, 11),
        'lf-figure');
    case 'forex-euro-shift':
      return svgWrap(420, 235, 'Foreign exchange market for Euros: D1 shifts right to D2, raising exchange rate from $1.10/€ (Q=50B) to $1.25/€ (Q=65B).',
        axes(72, 34, 352, 186, '$/€', 'Quantity of Euros (B)') +
        `<path d="M96 62 L298 172" fill="none" stroke="${C.slate}" stroke-width="2.1"/>` +
        `<path d="M146 50 L338 156" fill="none" stroke="${C.blue}" stroke-width="2.3" stroke-dasharray="5 3"/>` +
        `<path d="M96 172 L322 50" fill="none" stroke="${C.teal}" stroke-width="2.3"/>` +
        guide(72, 186, 198, 117, '1.10', '50') + guide(72, 186, 230, 99, '1.25', '65') +
        pt(198, 117) + pt(230, 99) + arrow(184, 80, 228, 80, C.blue) +
        txt(326, 52, 'S€', C.teal, 11.5) + txt(302, 174, 'D₁', C.slate, 11) + txt(342, 158, 'D₂', C.blue, 11),
        'lf-figure');
    default:
      return '';
  }
}

export function diagramMarkup(diagram) {
  if (!diagram || !TOPIC_MODELS[diagram.type]) return '';
  const svg = TOPIC_MODELS[diagram.type]();
  const steps = Array.isArray(diagram.steps) ? diagram.steps : [];
  return `<section class="lf-diagram-card" aria-label="${esc(diagram.title || '标准图解')}">
    <header class="lf-diagram-head">
      <div class="lf-diagram-title-row">
        <span class="lf-section-badge">${esc(diagram.badge || 'CED 标准图解 · Visual Model')}</span>
        <h3>${formatEconText(diagram.title)}</h3>
      </div>
      ${diagram.axes ? `<p class="lf-diagram-axes">${formatEconText(diagram.axes)}</p>` : ''}
    </header>
    <div class="lf-diagram-stage">${svg}</div>
    ${steps.length ? `<ol class="lf-diagram-steps">${steps.map(s => `<li>${formatEconText(s.replace(/^\d+\.\s*/, ''))}</li>`).join('')}</ol>` : ''}
    ${diagram.caption ? `<p class="lf-diagram-caption">${formatEconText(diagram.caption)}</p>` : ''}
  </section>`;
}
