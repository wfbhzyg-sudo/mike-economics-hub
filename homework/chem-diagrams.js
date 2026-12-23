// Precision SVG chemistry diagrams aligned with the Fall 2024+ AP Chemistry CED (9 Units, 91 Topics + 12 MCQ Stimulus Figures).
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
    `<text x="${Math.max(10, x0 - 10)}" y="${y0 - 12}" font-size="10.8" font-weight="650" fill="${C.ink}">${esc(yLabel)}</text>` +
    `<text x="${x1}" y="${y1 + 29}" text-anchor="end" font-size="10.8" font-weight="650" fill="${C.ink}">${esc(xLabel)}</text>`;
}

function pt(x, y, label = '', dx = 7, dy = -7, color = C.ink, anchor = 'start') {
  return `<circle cx="${x}" cy="${y}" r="3.4" fill="${color}" stroke="#fff" stroke-width="1.2"/>` +
    (label ? `<text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-size="10.2" font-weight="700" fill="${color}" stroke="${C.paper}" stroke-width="2.8" paint-order="stroke">${fmtSvg(label)}</text>` : '');
}

function txt(x, y, s, color = C.ink, size = 10.4, anchor = 'start', weight = 650) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" stroke="${C.paper}" stroke-width="2.5" paint-order="stroke">${fmtSvg(s)}</text>`;
}

function arrow(x1, y1, x2, y2, color = C.amber) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const a1 = ang + Math.PI * 0.82, a2 = ang - Math.PI * 0.82, L = 6;
  return `<g stroke="${color}" stroke-width="1.7" fill="none">` +
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` +
    `<path d="M${(x2 + L * Math.cos(a1)).toFixed(1)} ${(y2 + L * Math.sin(a1)).toFixed(1)}L${x2} ${y2}L${(x2 + L * Math.cos(a2)).toFixed(1)} ${(y2 + L * Math.sin(a2)).toFixed(1)}"/>` +
    `</g>`;
}

function mbox(x, y, w, h, lines, fill, stroke) {
  const items = lines.filter(Boolean).map((item, idx) =>
    typeof item === 'string'
      ? { t: item, size: idx === 0 ? 10.1 : 9.1, weight: idx === 0 ? 700 : 500, color: idx === 0 ? C.ink : C.muted }
      : { size: 9.4, weight: 600, color: C.ink, ...item }
  );
  const gap = 13.6;
  const totalSpan = (items.length - 1) * gap;
  const startY = y + h / 2 - totalSpan / 2 + 3.4;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` +
    items.map((it, idx) =>
      `<text x="${x + w / 2}" y="${(startY + idx * gap).toFixed(1)}" text-anchor="middle" font-size="${it.size}" font-weight="${it.weight}" fill="${it.color}">${fmtSvg(it.t)}</text>`
    ).join('');
}

export const FIGURE_KEYS = [
  'chem-fig-mass-spec',
  'chem-fig-pes',
  'chem-fig-potential-well',
  'chem-fig-mb-dist',
  'chem-fig-beer-lambert',
  'chem-fig-rate-linear',
  'chem-fig-energy-profile',
  'chem-fig-heating-curve',
  'chem-fig-eq-conc',
  'chem-fig-titration',
  'chem-fig-gibbs-table',
  'chem-fig-galvanic',
];

export const CHEM_TOPIC_MODELS = {
  // === UNIT 1: ATOMIC STRUCTURE AND PROPERTIES ===
  'chem-moles-map': () => svgWrap(560, 240, 'Mole conversion hub linking Mass (g), Moles (n), Particles (NA), Gas Volume, and Solution Molarity',
    txt(280, 19, 'The Mole Hub: Central Conversion Bridge · 摩尔换算枢纽', C.ink, 11, 'middle', 700) +
    mbox(214, 86, 132, 64, [
      { t: 'MOLES (n)', size: 11, weight: 700, color: C.blue },
      'Central Bridge',
      '化学计量核心桥梁'
    ], '#eef4fa', C.blue) +
    mbox(14, 34, 152, 54, [{ t: 'Mass (g) · 质量', size: 10, weight: 700, color: C.teal }, 'm = n × M (g/mol)'], '#e8f4ef', C.teal) +
    mbox(394, 34, 152, 54, [{ t: 'Particles · 微粒数', size: 10, weight: 700, color: C.purple }, 'N = n × 6.022×10²³'], '#f4effa', C.purple) +
    mbox(14, 146, 152, 54, [{ t: 'Solution · 溶液', size: 10, weight: 700, color: C.amber }, 'n = M × V (L)'], '#fdf4e3', C.amber) +
    mbox(394, 146, 152, 54, [{ t: 'Ideal Gas · 气体', size: 10, weight: 700, color: C.rust }, 'n = PV / (RT)'], '#fbeee9', C.rust) +
    arrow(170, 68, 210, 98, C.teal) + arrow(210, 108, 170, 78, C.teal) +
    arrow(390, 68, 350, 98, C.purple) + arrow(350, 108, 390, 78, C.purple) +
    arrow(170, 162, 210, 132, C.amber) + arrow(210, 142, 170, 172, C.amber) +
    arrow(390, 162, 350, 132, C.rust) + arrow(350, 142, 390, 172, C.rust) +
    mbox(14, 208, 532, 24, [{ t: 'Always convert given units → MOLES first before comparing stoichiometry or particles.', size: 9.1, weight: 600, color: C.ink }], '#f4f6f8', C.slate)
  ),

  'chem-mass-spec': () => svgWrap(560, 248, 'Mass spectrum of Zirconium/Boron isotopes illustrating relative abundance vs mass-to-charge ratio (m/z) and weighted average atomic mass',
    axes(66, 34, 336, 186, 'Relative Abundance (%)', 'Mass / Charge (m/z)') +
    // Example Boron-like spectrum: m/z=10 (20%), m/z=11 (80%)
    `<rect x="148" y="154" width="24" height="32" fill="${C.blue}" rx="2"/>` +
    `<rect x="234" y="58" width="24" height="128" fill="${C.teal}" rx="2"/>` +
    txt(160, 148, '20%', C.blue, 9.8, 'middle', 700) +
    txt(246, 52, '80%', C.teal, 9.8, 'middle', 700) +
    txt(160, 200, '10', C.ink, 10, 'middle', 700) +
    txt(246, 200, '11', C.ink, 10, 'middle', 700) +
    txt(60, 62, '80', C.ink, 9.5, 'end') + txt(60, 122, '40', C.ink, 9.5, 'end') + txt(60, 186, '0', C.ink, 9.5, 'end') +
    // Weighted mean marker at 10.8
    `<line x1="228" y1="168" x2="228" y2="186" stroke="${C.rust}" stroke-width="2"/>` +
    txt(196, 108, 'Avg = 10.8 amu', C.rust, 9.4, 'middle', 700) +
    txt(196, 121, '(closer to 11)', C.rust, 8.8, 'middle', 600) +
    mbox(354, 26, 192, 114, [
      { t: 'Reading Mass Spectra · 质谱图', size: 10, weight: 700, color: C.blue },
      'Peak count = # of Isotopes',
      'x-position = Isotope Mass (m/z)',
      'Peak height = Relative Abundance',
      'Weighted Avg = Σ(mass × frac)',
      '10(0.20) + 11(0.80) = 10.8'
    ], '#eef4fa', C.blue) +
    mbox(354, 150, 192, 82, [
      { t: 'Quick Identification Trick', size: 9.8, weight: 700, color: C.amber },
      'Estimate average mass visually:',
      'Pulls toward the TALLEST peak!',
      'Then match to Periodic Table.'
    ], '#fdf4e3', C.amber)
  ),

  'chem-empirical-formula': () => svgWrap(560, 236, 'Four-step empirical and molecular formula determination workflow from mass percent or combustion analysis',
    txt(280, 19, 'Empirical & Molecular Formula Workflow · 实验式与分子式推导', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 116, 86, [{ t: '1. Assume 100 g', size: 9.8, weight: 700, color: C.blue }, '% → grams', 'Combustion:', 'CO₂→C, H₂O→H'], '#eef4fa', C.blue) +
    arrow(132, 77, 146, 77, C.amber) +
    mbox(148, 34, 122, 86, [{ t: '2. Convert Moles', size: 9.8, weight: 700, color: C.teal }, 'n = m / M', 'Divide each g by', 'molar mass'], '#e8f4ef', C.teal) +
    arrow(272, 77, 286, 77, C.amber) +
    mbox(288, 34, 122, 86, [{ t: '3. Divide Smallest', size: 9.8, weight: 700, color: C.purple }, 'Find mole ratio', 'Scale ×2/×3 if', '.5 or .33 appears'], '#f4effa', C.purple) +
    arrow(412, 77, 426, 77, C.amber) +
    mbox(428, 34, 118, 86, [{ t: '4. Molecular Form', size: 9.8, weight: 700, color: C.rust }, 'k = M_mol / M_emp', 'Multiply subscripts', 'by integer k'], '#fbeee9', C.rust) +
    mbox(14, 138, 532, 82, [
      { t: 'Law of Definite Proportions & Combustion Trap · 定比定律与燃烧分析', size: 10, weight: 700, color: C.amber },
      'In CₓHᵧOz combustion: Find g C (from CO₂) & g H (from H₂O), then g O = m_sample − m_C − m_H!',
      'Never obtain O directly from CO₂/H₂O because excess O₂ gas supplied oxygen during combustion.'
    ], '#fdf4e3', C.amber)
  ),

  'chem-mixture-purity': () => svgWrap(560, 238, 'Elemental analysis of pure substances vs mixtures and mass percent purity logic',
    mbox(14, 16, 258, 108, [
      { t: 'Pure Substance · 纯净物', size: 10.2, weight: 700, color: C.teal },
      'Fixed mass % composition (Constant ratio)',
      'Same % everywhere in sample',
      'Example: Pure CaCO₃ is always 40.0% Ca'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 108, [
      { t: 'Mixture · 混合物与纯度分析', size: 10.2, weight: 700, color: C.blue },
      'Variable composition of 2+ substances',
      '% Purity = (m_pure / m_mixture) × 100%',
      'Impurity shifts measured % higher or lower!'
    ], '#eef4fa', C.blue) +
    mbox(14, 138, 532, 84, [
      { t: 'AP Exam Impurity Logic · 杂质方向判断', size: 10, weight: 700, color: C.rust },
      'If impure KCl (47.6% Cl) has measured 52% Cl → Contaminant must have HIGHER % Cl (e.g., NaCl = 60.7% Cl).',
      'If measured % Cl is LOWER (e.g., 40% Cl) → Contaminant has lower % Cl (e.g., KBr = 0% Cl or inert sand).'
    ], '#fbeee9', C.rust)
  ),

  'chem-electron-config': () => svgWrap(560, 250, 'Aufbau orbital filling order, Pauli exclusion, Hund rule, and Coulomb Law governing electron binding',
    txt(280, 19, 'Electron Configuration, Hund’s Rule & Coulomb’s Law · 电子排布', C.ink, 11, 'middle', 700) +
    mbox(14, 32, 260, 110, [
      { t: 'Subshell Energy Order (Aufbau)', size: 10, weight: 700, color: C.blue },
      '1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p',
      's: 1 orbital (2 e⁻) · p: 3 orbitals (6 e⁻)',
      'd: 5 orbitals (10 e⁻) · f: 7 orbitals (14 e⁻)',
      'Hund’s Rule: Fill singly with parallel spin first!'
    ], '#eef4fa', C.blue) +
    mbox(286, 32, 260, 110, [
      { t: 'Cation Ionization Trap · 过渡金属失电子', size: 10, weight: 700, color: C.rust },
      'Transition metals lose HIGHEST-n (4s) e⁻ FIRST!',
      'Fe: [Ar] 4s² 3d⁶  →  Fe²⁺: [Ar] 3d⁶ (NOT 4s²3d⁴)',
      'Core e⁻ shield nuclear charge Z → Z_eff = Z − S',
      'Paramagnetic (unpaired e⁻) vs Diamagnetic'
    ], '#fbeee9', C.rust) +
    mbox(14, 154, 532, 82, [
      { t: 'Coulomb’s Law Foundation · 库仑定律核心逻辑 (AP Chem #1 得分依据)', size: 10.1, weight: 700, color: C.amber },
      'F_elec ∝ (q₁ · q₂) / r²   —   Higher Z_eff (more protons) ↑ attraction; Larger distance r (more shells) ↓ attraction.',
      'Note: Quantum numbers (n, l, m_l, m_s) are EXCLUDED from AP Chemistry exam testing!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-pes-spectrum': () => svgWrap(560, 256, 'Photoelectron spectrum (PES) of Oxygen showing reversed binding energy x-axis from high (1s) to low (2p) and relative peak heights 2:2:4',
    axes(64, 34, 356, 178, 'Relative # of e⁻', 'Binding Energy (MJ/mol)  ← HIGH | LOW →') +
    // Oxygen 1s2 (52.6 MJ/mol), 2s2 (3.12 MJ/mol), 2p4 (1.31 MJ/mol) -> x reversed: high on left!
    // yBase=178; height 2e = 54px (y=124), height 4e = 108px (y=70)
    `<path d="M98 178 L106 124 L114 178" fill="${C.rustFill}" stroke="${C.rust}" stroke-width="2.2"/>` +
    `<path d="M238 178 L246 124 L254 178" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="2.2"/>` +
    `<path d="M300 178 L308 70 L316 178" fill="${C.tealFill}" stroke="${C.teal}" stroke-width="2.2"/>` +
    txt(106, 114, '1s² (2e⁻)', C.rust, 9.6, 'middle', 700) +
    txt(246, 114, '2s² (2e⁻)', C.blue, 9.6, 'middle', 700) +
    txt(308, 60, '2p⁴ (4e⁻)', C.teal, 9.6, 'middle', 700) +
    txt(106, 193, '52.6', C.rust, 9.2, 'middle') +
    txt(246, 193, '3.12', C.blue, 9.2, 'middle') +
    txt(308, 193, '1.31', C.teal, 9.2, 'middle') +
    txt(58, 128, '2', C.ink, 9.4, 'end') + txt(58, 74, '4', C.ink, 9.4, 'end') +
    mbox(372, 24, 174, 156, [
      { t: 'Decoding Any PES · 读谱口诀', size: 10, weight: 700, color: C.blue },
      '1. Check x-axis direction!',
      '   (Often HIGH → LOW left→right)',
      '2. Highest BE = 1s² core e⁻',
      '   (Closest to nucleus)',
      '3. Peak Height = # of e⁻',
      '   in that subshell (2:2:4)',
      '4. More protons (Z ↑) shifts',
      '   ALL peaks to higher BE!'
    ], '#eef4fa', C.blue) +
    mbox(14, 214, 532, 28, [{ t: 'Oxygen (1s² 2s² 2p⁴): Huge gap between 1s and 2s proves inner core vs outer valence shell!', size: 9.1, weight: 600, color: C.ink }], '#fdf4e3', C.amber)
  ),

  'chem-periodic-trends': () => svgWrap(560, 248, 'Periodic table trends showing across-period Z_eff increase and down-group shell increase driving radius, ionization energy, and electronegativity',
    txt(280, 18, 'Periodic Trends & Coulomb’s Law Justification · 元素周期律', C.ink, 11, 'middle', 700) +
    // Mini periodic grid box
    `<rect x="28" y="54" width="224" height="114" rx="8" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.6"/>` +
    txt(140, 88, 'ACROSS A PERIOD →', C.blue, 10.2, 'middle', 700) +
    txt(140, 104, 'Same shell · Protons (Z_eff) ↑', C.ink, 9.2, 'middle', 600) +
    txt(140, 120, 'Radius ↓ · IE₁ ↑ · EN ↑', C.teal, 9.6, 'middle', 700) +
    txt(140, 142, '↓ DOWN A GROUP', C.rust, 10.2, 'middle', 700) +
    txt(140, 158, 'More shells (n ↑, r ↑) → Radius ↑, IE ↓', C.rust, 9.2, 'middle', 600) +
    arrow(56, 38, 224, 38, C.teal) + txt(140, 34, 'IE₁ ↑ , Electronegativity ↑', C.teal, 9.2, 'middle', 700) +
    arrow(16, 62, 16, 162, C.rust) +
    mbox(268, 34, 278, 134, [
      { t: 'FRQ Mandatory Justification Rules · 阅卷铁律', size: 10, weight: 700, color: C.rust },
      '✕ NEVER say "because it is further right/down"!',
      '✓ Across period: Higher Z_eff pulls same-shell e⁻ closer.',
      '✓ Down group: More occupied energy levels (larger r).',
      '• IE₁ dips (Be→B: 2p higher E; N→O: e⁻-e⁻ repulsion in 2p⁴).',
      '• Huge jump in successive IE (e.g. IE₂→IE₃) = Core shell!'
    ], '#fbeee9', C.rust) +
    mbox(14, 180, 532, 54, [
      { t: 'Isoelectronic Species (Same # e⁻, e.g., N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺)', size: 9.8, weight: 700, color: C.purple },
      'More protons (Z ↑) = Stronger nuclear pull = SMALLER ionic radius (Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻).'
    ], '#f4effa', C.purple)
  ),

  'chem-valence-ionic': () => svgWrap(560, 236, 'Group valence electrons, common ionic charges, and neutral ionic formula stoichiometry',
    txt(280, 19, 'Valence Electrons & Predictable Ionic Charges · 价电子与离子电荷', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 84, 72, [{ t: 'Group 1', size: 9.8, weight: 700, color: C.blue }, '1 val e⁻', '→ +1 (Na⁺)'], '#eef4fa', C.blue) +
    mbox(104, 34, 84, 72, [{ t: 'Group 2', size: 9.8, weight: 700, color: C.teal }, '2 val e⁻', '→ +2 (Mg²⁺)'], '#e8f4ef', C.teal) +
    mbox(194, 34, 84, 72, [{ t: 'Group 13', size: 9.8, weight: 700, color: C.purple }, '3 val e⁻', '→ +3 (Al³⁺)'], '#f4effa', C.purple) +
    mbox(284, 34, 84, 72, [{ t: 'Group 15', size: 9.8, weight: 700, color: C.amber }, '5 val e⁻', '→ -3 (N³⁻)'], '#fdf4e3', C.amber) +
    mbox(374, 34, 84, 72, [{ t: 'Group 16', size: 9.8, weight: 700, color: C.rust }, '6 val e⁻', '→ -2 (O²⁻)'], '#fbeee9', C.rust) +
    mbox(464, 34, 82, 72, [{ t: 'Group 17', size: 9.8, weight: 700, color: C.rust }, '7 val e⁻', '→ -1 (Cl⁻)'], '#fbeee9', C.rust) +
    mbox(14, 122, 532, 98, [
      { t: 'Same Group = Same Valence e⁻ = Similar Reactivity & Formulas', size: 10.1, weight: 700, color: C.ink },
      'Metals lose valence e⁻ (cations +) · Nonmetals gain e⁻ (anions −) to achieve stable octet.',
      'Neutral compound charge sum = 0 (e.g., Al³⁺ + O²⁻ → Al₂O₃; Ca²⁺ + PO₄³⁻ → Ca₃(PO₄)₂).',
      'Must recognize common polyatomic ions: NH₄⁺, OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, PO₄³⁻, CH₃COO⁻.'
    ], '#f4f6f8', C.slate)
  ),

  // === UNIT 2: COMPOUND STRUCTURE AND PROPERTIES ===
  'chem-bond-types': () => svgWrap(560, 236, 'Bonding continuum from nonpolar covalent to polar covalent to ionic based on electronegativity difference ΔEN',
    txt(280, 20, 'Bonding Continuum Based on Electronegativity Difference (ΔEN) · 化学键连续谱', C.ink, 11, 'middle', 700) +
    `<line x1="48" y1="54" x2="512" y2="54" stroke="${C.ink}" stroke-width="2.6"/>` +
    `<circle cx="106" cy="54" r="6" fill="${C.teal}"/><circle cx="280" cy="54" r="6" fill="${C.blue}"/><circle cx="454" cy="54" r="6" fill="${C.rust}"/>` +
    txt(106, 39, 'Nonpolar Covalent', C.teal, 10.4, 'middle', 700) +
    txt(280, 39, 'Polar Covalent', C.blue, 10.4, 'middle', 700) +
    txt(454, 39, 'Ionic Bond', C.rust, 10.4, 'middle', 700) +
    mbox(14, 72, 170, 146, [
      { t: 'Equal e⁻ Sharing', size: 10, weight: 700, color: C.teal },
      'ΔEN ≈ 0 (e.g., Cl₂, C–H)',
      'No permanent bond dipole',
      'Two identical nonmetals',
      'or nearly equal EN'
    ], '#e8f4ef', C.teal) +
    mbox(195, 72, 170, 146, [
      { t: 'Unequal e⁻ Sharing', size: 10, weight: 700, color: C.blue },
      'Intermediate ΔEN (H–Cl)',
      'Higher EN atom gets δ−',
      'Lower EN atom gets δ+',
      'Dipole arrow: +→ toward δ−'
    ], '#eef4fa', C.blue) +
    mbox(376, 72, 170, 146, [
      { t: 'Electron Transfer', size: 10, weight: 700, color: C.rust },
      'Large ΔEN (Metal + Nonm.)',
      'Electrostatic cation/anion',
      'No sharp cutoff: check',
      'properties (mp, conduct.)!'
    ], '#fbeee9', C.rust)
  ),

  'chem-potential-well': () => svgWrap(560, 256, 'Morse potential energy vs internuclear distance graph showing bond length at minimum potential energy and bond energy depth',
    axes(72, 34, 354, 186, 'Potential Energy (kJ/mol)', 'Internuclear Distance (r)') +
    // Zero PE line at y=104
    `<line x1="72" y1="104" x2="350" y2="104" stroke="${C.slate}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    txt(66, 108, '0', C.ink, 9.8, 'end', 700) +
    // Potential well curve: steep repulsion on left, minimum at (172, 168), asymptote y=104 on right
    `<path d="M114 42 C122 108, 142 168, 172 168 C206 168, 240 112, 344 106" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<path d="M72 168 H172 V186" fill="none" stroke="${C.rust}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    arrow(172, 106, 172, 164, C.teal) + arrow(172, 164, 172, 106, C.teal) +
    pt(172, 168, 'Min PE', 8, 10, C.blue) +
    txt(172, 200, 'r₀ (Bond Length)', C.rust, 9.6, 'middle', 700) +
    txt(182, 138, 'Bond Energy', C.teal, 9.6, 'start', 700) +
    txt(126, 60, 'Repulsion', C.rust, 9.2, 'start', 700) +
    txt(272, 96, 'Atoms separated (PE=0)', C.muted, 9.2, 'middle') +
    mbox(368, 24, 178, 198, [
      { t: 'Bond Order & Radius Rules', size: 10, weight: 700, color: C.blue },
      '• Triple > Double > Single:',
      '  Shorter r₀ (left shift),',
      '  Deeper well (higher BE)!',
      '• Smaller atoms (e.g. H₂):',
      '  Shorter r₀ & stronger bond.',
      '• Too close (r < r₀):',
      '  Nuclear repulsion → PE ↑↑',
      '• Bottom of well:',
      '  Attraction = Repulsion!'
    ], '#eef4fa', C.blue)
  ),

  'chem-ionic-lattice': () => svgWrap(560, 244, '3D alternating cation-anion ionic crystal lattice illustrating Coulomb lattice energy, brittleness, and conductivity states',
    // Draw clean 4x3 alternating ion grid on left
    `<rect x="18" y="24" width="212" height="148" rx="8" fill="#f4f6f8" stroke="${C.slate}" stroke-width="1.4"/>` +
    [0,1,2].flatMap(r => [0,1,2,3].map(c => {
      const isCat = (r + c) % 2 === 0;
      const cx = 50 + c * 48, cy = 54 + r * 44;
      return `<circle cx="${cx}" cy="${cy}" r="${isCat ? 12 : 16}" fill="${isCat ? C.blue : C.tealFill}" stroke="${isCat ? C.blue : C.teal}" stroke-width="1.6"/>` +
        `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="${isCat ? '#fff' : C.teal}">${isCat ? '+' : '−'}</text>`;
    })).join('') +
    txt(124, 190, 'Alternating 3D Lattice (No discrete molecules!)', C.ink, 9.5, 'middle', 700) +
    mbox(246, 18, 300, 108, [
      { t: 'Lattice Energy via Coulomb’s Law · 晶格能比较', size: 10.1, weight: 700, color: C.rust },
      'E_lattice ∝ (q₁ · q₂) / r  (Higher = Higher Melting Point!)',
      '1. Check IONIC CHARGES first: MgO (+2/−2) >> NaF (+1/−1)',
      '2. If charges equal, check IONIC RADII: NaF > NaCl (smaller r)'
    ], '#fbeee9', C.rust) +
    mbox(246, 136, 300, 92, [
      { t: 'Ionic Solid Properties · 宏观性质解释', size: 10.1, weight: 700, color: C.teal },
      '• Solid: Does NOT conduct (ions locked in lattice)',
      '• Molten (l) or Aqueous (aq): CONDUCTS (free mobile ions)',
      '• Brittle: Shifting layer aligns like charges → repulsion!'
    ], '#e8f4ef', C.teal)
  ),

  'chem-metals-alloys': () => svgWrap(560, 242, 'Electron sea model of metallic bonding plus substitutional vs interstitial alloys',
    mbox(14, 14, 172, 130, [
      { t: 'Pure Metal · 电子海模型', size: 10, weight: 700, color: C.blue },
      'Cation cores in delocalized',
      'valence "sea of electrons"',
      '✓ High conductivity (solid/l)',
      '✓ Malleable & ductile',
      '(layers slide smoothly)'
    ], '#eef4fa', C.blue) +
    mbox(194, 14, 172, 130, [
      { t: 'Substitutional · 置换合金', size: 10, weight: 700, color: C.teal },
      'Similar atomic radii replace',
      'host metal atoms (e.g., Brass:',
      'Cu + Zn; Sterling Silver)',
      'Maintains malleability &',
      'similar density'
    ], '#e8f4ef', C.teal) +
    mbox(374, 14, 172, 130, [
      { t: 'Interstitial · 间隙合金', size: 10, weight: 700, color: C.rust },
      'Much SMALLER atoms fit',
      'in holes between host atoms',
      '(e.g., Steel: Fe + tiny C)',
      'Blocks layer sliding →',
      'Harder, less malleable!'
    ], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 68, [
      { t: 'Visual Particulate Recognition Rule · 合金微粒图判别', size: 10, weight: 700, color: C.amber },
      'Compare radii: Similar spheres swapping sites = Substitutional; Tiny spheres in gaps = Interstitial.'
    ], '#fdf4e3', C.amber)
  ),

  'chem-lewis-octet': () => svgWrap(560, 240, 'Five-step Lewis diagram drawing algorithm with octet rule and allowed AP exceptions',
    txt(280, 19, 'Drawing Accurate Lewis Diagrams · 路易斯结构标准步骤', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 126, 84, [{ t: '1. Total Valence e⁻', size: 9.8, weight: 700, color: C.blue }, 'Sum group valence', '+ charge: subtract', '− charge: add e⁻'], '#eef4fa', C.blue) +
    arrow(142, 76, 152, 76, C.amber) +
    mbox(154, 34, 126, 84, [{ t: '2. Skeleton Bonds', size: 9.8, weight: 700, color: C.teal }, 'Least EN atom in', 'center (never H/F);', 'single bonds (2e⁻)'], '#e8f4ef', C.teal) +
    arrow(282, 76, 292, 76, C.amber) +
    mbox(294, 34, 126, 84, [{ t: '3. Outer Octets', size: 9.8, weight: 700, color: C.purple }, 'Complete outer', 'atoms (8e⁻, H=2e⁻);', 'leftovers → center'], '#f4effa', C.purple) +
    arrow(422, 76, 432, 76, C.amber) +
    mbox(434, 34, 112, 84, [{ t: '4. Multiple Bonds', size: 9.8, weight: 700, color: C.rust }, 'If center < 8e⁻,', 'convert lone pair', 'to = or ≡ bond'], '#fbeee9', C.rust) +
    mbox(14, 134, 532, 90, [
      { t: 'Allowed Octet Exceptions in AP Chemistry · 考纲常见八隅体例外', size: 10, weight: 700, color: C.amber },
      '• Incomplete Octet: H (2 e⁻), Be (4 e⁻), B / Al (6 e⁻, e.g., BF₃)',
      '• Expanded Octet: Period 3+ central atoms ONLY (P, S, Cl, Xe → 10 or 12 e⁻, e.g., SF₆, XeF₄); NEVER C, N, O, F!',
      '• Always place brackets [ ... ]ⁿ± with charge on polyatomic ion Lewis structures.'
    ], '#fdf4e3', C.amber)
  ),

  'chem-resonance-fc': () => svgWrap(560, 242, 'Resonance delocalization showing fractional equal bond orders and formal charge minimization rules',
    mbox(14, 14, 260, 114, [
      { t: 'Resonance Hybrid · 共振杂化体', size: 10.2, weight: 700, color: C.purple },
      'True structure is a SINGLE average hybrid',
      '(NOT flipping back and forth!)',
      'Ex: NO₃⁻ (3 structures) → All 3 N–O bonds',
      'are EQUAL length, Bond Order = 4/3 = 1.33'
    ], '#f4effa', C.purple) +
    mbox(286, 14, 260, 114, [
      { t: 'Formal Charge Formula · 形式电荷', size: 10.2, weight: 700, color: C.blue },
      'FC = Valence e⁻ − (Nonbonding e⁻ + Bonds)',
      'Sum of all FCs = Overall charge of species',
      'Best structure has FC closest to 0 AND',
      'negative FC on the MOST electronegative atom!'
    ], '#eef4fa', C.blue) +
    mbox(14, 142, 532, 84, [
      { t: 'Bond Order vs Bond Length & Strength · 键级、键长与键能', size: 10, weight: 700, color: C.teal },
      'Bond Order = (Total bonding pairs) / (Number of bonding domains) — e.g. O₃: 1.5, CO₃²⁻: 1.33, NO₂⁻: 1.5.',
      'Higher Bond Order → Shorter Bond Length → Stronger Bond (Higher Bond Energy).'
    ], '#e8f4ef', C.teal)
  ),

  'chem-vsepr-hybrid': () => svgWrap(560, 256, 'VSEPR electron domains, molecular geometries, ideal bond angles, and sp/sp2/sp3 hybridization table',
    txt(280, 18, 'VSEPR Geometry, Bond Angles & Hybridization (AP CED Scope) · 分子构型', C.ink, 10.8, 'middle', 700) +
    mbox(14, 28, 172, 102, [
      { t: '2 Domains · sp (180°)', size: 9.8, weight: 700, color: C.blue },
      'Linear 直线形 (CO₂, HCN)',
      '1 σ + 2 π (triple) or',
      '2 double bonds',
      'Nonpolar if symmetric'
    ], '#eef4fa', C.blue) +
    mbox(194, 28, 172, 102, [
      { t: '3 Domains · sp² (120°)', size: 9.8, weight: 700, color: C.teal },
      '0 LP: Trigonal Planar (BF₃)',
      '1 LP: Bent (<120°, SO₂/O₃)',
      'Double bond = 1 σ + 1 π',
      'LP compresses angle slightly'
    ], '#e8f4ef', C.teal) +
    mbox(374, 28, 172, 102, [
      { t: '4 Domains · sp³ (109.5°)', size: 9.8, weight: 700, color: C.purple },
      '0 LP: Tetrahedral (CH₄)',
      '1 LP: Trig. Pyramidal (~107°)',
      '2 LP: Bent (~104.5°, H₂O)',
      'LP–LP > LP–BP > BP–BP rep.'
    ], '#f4effa', C.purple) +
    mbox(14, 140, 260, 102, [
      { t: '5 & 6 Domains (No d-hybridization on AP!)', size: 9.6, weight: 700, color: C.amber },
      '5 Dom: Trig. Bipyramidal, Seesaw, T-shaped, Linear',
      '6 Dom: Octahedral (90°), Sq. Pyramidal, Sq. Planar',
      'CED Exclusion: sp³d / sp³d² is NOT tested!'
    ], '#fdf4e3', C.amber) +
    mbox(286, 140, 260, 102, [
      { t: 'Molecular Polarity Check · 分子极性判断', size: 9.8, weight: 700, color: C.rust },
      '1. Polar bonds exist (ΔEN > 0)?',
      '2. Do dipoles CANCEL by symmetry?',
      'Symmetric (CO₂, BF₃, CCl₄, XeF₄) → Nonpolar!',
      'Asymmetric 3D dipoles (NH₃, H₂O, SF₄) → Polar!'
    ], '#fbeee9', C.rust)
  ),

  // === UNIT 3: PROPERTIES OF SUBSTANCES AND MIXTURES ===
  'chem-imf-hierarchy': () => svgWrap(560, 252, 'Intermolecular forces hierarchy: Ion-Dipole, Hydrogen Bonding, Dipole-Dipole, and London Dispersion Forces linked to boiling point and vapor pressure',
    txt(280, 18, 'Intermolecular Forces (IMFs) & Physical Properties · 分子间作用力', C.ink, 11, 'middle', 700) +
    mbox(14, 30, 128, 114, [{ t: '1. LDF 色散力', size: 9.8, weight: 700, color: C.slate }, 'ALL molecules', 'Temporary dipole', 'More e⁻ / larger', 'polarizability →', 'Stronger LDF!'], '#f4f6f8', C.slate) +
    arrow(144, 87, 152, 87, C.amber) +
    mbox(154, 30, 128, 114, [{ t: '2. Dipole-Dipole', size: 9.8, weight: 700, color: C.blue }, 'Polar molecules', 'Permanent δ+/δ−', 'Higher dipole', 'moment → stronger', 'attraction'], '#eef4fa', C.blue) +
    arrow(284, 87, 292, 87, C.amber) +
    mbox(294, 30, 128, 114, [{ t: '3. H-Bonding 氢键', size: 9.8, weight: 700, color: C.teal }, 'H directly bonded', 'to F, O, or N', 'attracted to lone', 'pair on F, O, N', '(IMF, NOT covalent!)'], '#e8f4ef', C.teal) +
    arrow(424, 87, 432, 87, C.amber) +
    mbox(434, 30, 112, 114, [{ t: '4. Ion-Dipole', size: 9.8, weight: 700, color: C.rust }, 'Ions + Polar', 'solvent (NaCl in', 'H₂O hydration)', 'Higher q / small r', '→ stronger'], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 80, [
      { t: 'Macroscopic Effects of STRONGER IMFs · 强 IMF 导致的宏观趋势', size: 10, weight: 700, color: C.amber },
      'Stronger IMFs → Boiling Point ↑ · Melting Point ↑ · ΔH_vap ↑ · Viscosity ↑ · Surface Tension ↑ · Vapor Pressure ↓!',
      'FRQ Rule: Name ALL IMFs in BOTH molecules; large nonpolar molecules can beat small polar ones via LDF!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-solid-types': () => svgWrap(560, 250, 'Four classes of crystalline solids: Ionic, Covalent Network, Molecular, and Metallic compared by particles, forces, melting point, and conductivity',
    txt(280, 18, 'Four Types of Solids: Structure → Properties · 四类固体对比', C.ink, 11, 'middle', 700) +
    mbox(14, 30, 260, 96, [
      { t: 'Ionic Solids · 离子晶体 (NaCl, MgO)', size: 10, weight: 700, color: C.rust },
      'Units: Cations & Anions · Force: Electrostatic Lattice',
      'High MP, hard & brittle · Conducts ONLY (l) or (aq)'
    ], '#fbeee9', C.rust) +
    mbox(286, 30, 260, 96, [
      { t: 'Covalent Network · 共价网状 (C-diamond, SiO₂)', size: 10, weight: 700, color: C.purple },
      'Units: Atoms in 3D covalent network (Si, C, SiC)',
      'VERY High MP, hard · Insulator (Graphite conducts!)'
    ], '#f4effa', C.purple) +
    mbox(14, 138, 260, 96, [
      { t: 'Molecular Solids · 分子晶体 (I₂, Ice, Sugar)', size: 10, weight: 700, color: C.teal },
      'Units: Discrete molecules held by weak IMFs',
      'LOW MP, soft · Nonconductor (no mobile ions/e⁻)'
    ], '#e8f4ef', C.teal) +
    mbox(286, 138, 260, 96, [
      { t: 'Metallic Solids · 金属晶体 (Fe, Cu, Alloys)', size: 10, weight: 700, color: C.blue },
      'Units: Metal cations in delocalized sea of valence e⁻',
      'High MP, malleable · Conducts (solid & liquid)!'
    ], '#eef4fa', C.blue)
  ),

  'chem-states-particle': () => svgWrap(560, 236, 'Particulate diagrams of solid, liquid, and gas showing spacing, motion, compressibility, and intermolecular attraction vs kinetic energy',
    mbox(14, 16, 170, 136, [
      { t: 'Solid · 固态', size: 10.2, weight: 700, color: C.blue },
      'Fixed shape & volume',
      'Close-packed ordered lattice',
      'Particles vibrate in place',
      'IMFs >> Kinetic Energy'
    ], '#eef4fa', C.blue) +
    mbox(195, 16, 170, 136, [
      { t: 'Liquid · 液态', size: 10.2, weight: 700, color: C.teal },
      'Fixed volume, flows to fit',
      'Close spacing, random order',
      'Particles slide past neighbors',
      'IMFs ≈ Kinetic Energy'
    ], '#e8f4ef', C.teal) +
    mbox(376, 16, 170, 136, [
      { t: 'Gas · 气态', size: 10.2, weight: 700, color: C.rust },
      'Fills container, compressible',
      'Huge spacing between particles',
      'Rapid constant random motion',
      'Kinetic Energy >> IMFs'
    ], '#fbeee9', C.rust) +
    mbox(14, 166, 532, 56, [
      { t: 'Phase Change Golden Rule · 物态变化核心原则', size: 10, weight: 700, color: C.amber },
      'Melting/Boiling molecular substances breaks IMFs ONLY — covalent bonds inside H₂O or CO₂ stay INTACT!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-ideal-gas-laws': () => svgWrap(560, 246, 'Ideal Gas Law PV=nRT, Dalton Law of Partial Pressures, and density/molar mass derivations',
    mbox(14, 14, 260, 108, [
      { t: 'Ideal Gas Law · 理想气体方程', size: 10.2, weight: 700, color: C.blue },
      'PV = nRT   (R = 0.08206 L·atm / mol·K)',
      'T MUST be in Kelvin (K = °C + 273.15)!',
      'Combined: P₁V₁ / (n₁T₁) = P₂V₂ / (n₂T₂)',
      'At STP (0°C, 1 atm): 1 mol gas = 22.4 L'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 108, [
      { t: 'Dalton’s Partial Pressures · 分压定律', size: 10.2, weight: 700, color: C.teal },
      'P_total = P_A + P_B + P_C',
      'P_A = X_A · P_total  (X_A = n_A / n_total)',
      'Gas over water: P_gas = P_atm − P_H₂O',
      'Equal V, T, P → Equal moles n (Avogadro)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 136, 532, 94, [
      { t: 'Gas Density & Molar Mass · 气体密度与摩尔质量变形', size: 10.1, weight: 700, color: C.amber },
      'M = (d · R · T) / P   and   d = (P · M) / (R · T)   (Memory aid: "Molar mass = dRT over P")',
      'At constant T & P, denser gas has HIGHER molar mass M; at constant V & T, P ∝ n regardless of gas identity!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-maxwell-boltzmann': () => svgWrap(560, 256, 'Maxwell-Boltzmann speed distribution comparing cooler T1 (tall narrow peak) vs hotter T2 (lower broader curve shifted right)',
    axes(62, 34, 348, 178, '# of Molecules', 'Molecular Speed (v)') +
    // T1 (300K, tall narrow left peak at x=142)
    `<path d="M62 178 C84 178, 114 48, 144 48 C176 48, 206 168, 276 178" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="2.5"/>` +
    // T2 (600K, lower wider right peak at x=212)
    `<path d="M62 178 C98 178, 166 96, 214 96 C262 96, 294 166, 344 177" fill="${C.rustFill}" stroke="${C.rust}" stroke-width="2.5"/>` +
    txt(144, 42, 'Low T (or Heavy M)', C.blue, 9.4, 'middle', 700) +
    txt(250, 86, 'High T (or Light M)', C.rust, 9.4, 'middle', 700) +
    mbox(364, 22, 182, 158, [
      { t: 'KMT Key Laws · 分子动理论', size: 10, weight: 700, color: C.ink },
      'KE_avg = ½mv² ∝ T (Kelvin)',
      'Same T → SAME avg KE for',
      'ALL gases (H₂ = O₂)!',
      'Lighter gas (smaller M) →',
      'HIGHER average speed v!',
      'Area under curve = Total n',
      '(Constant if same moles)'
    ], '#f4f6f8', C.slate) +
    mbox(14, 214, 532, 28, [{ t: 'Higher T shifts peak RIGHT and FLATTENS it — more particles exceed activation energy Ea!', size: 9.1, weight: 600, color: C.ink }], '#fdf4e3', C.amber)
  ),

  'chem-real-gas-dev': () => svgWrap(560, 240, 'Deviations from the Ideal Gas Law at high pressure and low temperature due to finite molecular volume and intermolecular attractions',
    mbox(14, 14, 260, 114, [
      { t: '1. Intermolecular Attractions · 分子间引力', size: 10.1, weight: 700, color: C.blue },
      'Dominates at LOW T & Moderate P',
      'Molecules pull neighbors back before wall hit',
      '→ Measured P_real < P_ideal (PV/nRT < 1)',
      'Stronger for polar / H-bonding gases (NH₃, H₂O)'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 114, [
      { t: '2. Finite Molecular Volume · 分子自身体积', size: 10.1, weight: 700, color: C.rust },
      'Dominates at VERY HIGH Pressure (small V)',
      'Gas particles occupy nonzero space → less free V',
      '→ Measured V_real > V_ideal (PV/nRT > 1)',
      'Stronger for large bulky molecules (e.g. C₄H₁₀)'
    ], '#fbeee9', C.rust) +
    mbox(14, 142, 532, 82, [
      { t: 'Most Ideal Conditions · 最接近理想气体的条件', size: 10, weight: 700, color: C.teal },
      'HIGH Temperature (high KE overcomes IMFs) + LOW Pressure (huge spacing makes particle volume negligible).',
      'Most ideal gases: Small, nonpolar with tiny LDF — He and H₂!'
    ], '#e8f4ef', C.teal)
  ),

  'chem-molarity-dilution': () => svgWrap(560, 236, 'Molarity concentration formula, dilution conservation of moles M1V1=M2V2, and volumetric glassware steps',
    mbox(14, 16, 258, 108, [
      { t: 'Molarity & Ion Concentration · 摩尔浓度', size: 10.1, weight: 700, color: C.blue },
      'M = n_solute / V_solution (L)',
      'Watch dissociation stoichiometry!',
      '0.20 M CaCl₂ → [Ca²⁺]=0.20 M, [Cl⁻]=0.40 M'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 108, [
      { t: 'Dilution Law · 稀释守恒', size: 10.1, weight: 700, color: C.teal },
      'M₁V₁ = M₂V₂  (Moles of solute unchanged!)',
      'V_water added = V₂ − V₁ (NOT V₂)',
      'Prepare in Volumetric Flask (mark = total V)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 138, 532, 82, [
      { t: 'Lab Error Analysis (AP FRQ Favorite) · 配制溶液误差分析', size: 10, weight: 700, color: C.amber },
      '• Fill water ABOVE volumetric mark → V too large → Measured M is TOO LOW.',
      '• Rinse pipet with distilled water instead of stock solution → Dilutes stock → n too low → M TOO LOW.'
    ], '#fdf4e3', C.amber)
  ),

  'chem-solution-particulate': () => svgWrap(560, 240, 'Particulate model of aqueous NaCl showing ion-dipole hydration shells with O(δ-) facing Na+ and H(δ+) facing Cl-',
    `<rect x="16" y="18" width="234" height="198" rx="8" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.5"/>` +
    txt(133, 38, 'Hydration Shell Orientation · 水合壳取向', C.blue, 10, 'middle', 700) +
    // Na+ center at (80, 114) surrounded by O(red/rust) facing inward
    `<circle cx="80" cy="114" r="14" fill="${C.purple}"/><text x="80" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Na⁺</text>` +
    [[80,76],[80,152],[42,114],[118,114]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${C.rust}"/><text x="${x}" y="${y+3}" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">O</text>`).join('') +
    txt(80, 184, 'O (δ−) faces Na⁺', C.rust, 9.2, 'middle', 700) +
    // Cl- center at (186, 114) surrounded by H(teal) facing inward
    `<circle cx="186" cy="114" r="16" fill="${C.teal}"/><text x="186" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Cl⁻</text>` +
    [[186,74],[186,154],[146,114],[226,114]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${C.blue}"/><text x="${x}" y="${y+3}" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">H</text>`).join('') +
    txt(186, 184, 'H (δ+) faces Cl⁻', C.blue, 9.2, 'middle', 700) +
    mbox(266, 18, 280, 198, [
      { t: 'Particulate Drawing Checklist · 微粒画图得分点', size: 10.1, weight: 700, color: C.ink },
      '1. Correct Ion-Dipole Orientation:',
      '   • Negative O (δ−) of H₂O points at Cation (+)',
      '   • Positive H (δ+) of H₂O points at Anion (−)',
      '2. Stoichiometry & Charge Balance:',
      '   • CaCl₂ shows 1 Ca²⁺ for every 2 Cl⁻ ions',
      '3. Relative Ionic Size:',
      '   • Anions (Cl⁻) drawn larger than small cations (Na⁺)',
      '4. Nonelectrolytes (sugar/ethanol):',
      '   • Stay intact molecules — NO ions!'
    ], '#f4f6f8', C.slate)
  ),

  'chem-chromatography-distill': () => svgWrap(560, 248, 'Paper chromatography showing Rf retention factor calculation and fractional distillation by boiling point difference',
    `<rect x="16" y="18" width="166" height="212" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/>` +
    txt(99, 35, 'Chromatography · 色谱', C.ink, 9.8, 'middle', 700) +
    `<line x1="26" y1="54" x2="172" y2="54" stroke="${C.blue}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    txt(168, 49, 'Solvent Front', C.blue, 8.6, 'end', 650) +
    `<line x1="26" y1="196" x2="172" y2="196" stroke="${C.slate}" stroke-width="1.3"/>` +
    txt(168, 210, 'Origin (Baseline)', C.slate, 8.6, 'end') +
    `<circle cx="66" cy="84" r="7" fill="${C.teal}"/><text x="66" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="${C.teal}">Dye A</text>` +
    `<circle cx="128" cy="148" r="7" fill="${C.rust}"/><text x="128" y="136" text-anchor="middle" font-size="9" font-weight="700" fill="${C.rust}">Dye B</text>` +
    mbox(196, 18, 350, 102, [
      { t: 'Chromatography: Separates by POLARITY / IMFs · 色谱法', size: 10, weight: 700, color: C.teal },
      'Rf = (Distance moved by spot) / (Distance moved by solvent front)',
      'Stronger IMF with Mobile Phase → Moves FARTHER (Higher Rf)!',
      'Stronger IMF with Stationary Phase (paper) → Moves LESS (Lower Rf).'
    ], '#e8f4ef', C.teal) +
    mbox(196, 130, 350, 100, [
      { t: 'Distillation: Separates by BOILING POINT / IMFs · 蒸馏法', size: 10, weight: 700, color: C.amber },
      'Weaker-IMF liquid has LOWER boiling point & higher vapor pressure',
      '→ Vaporizes and distills OVER FIRST into condenser!',
      'Filtration separates insoluble solid from liquid (particle size).'
    ], '#fdf4e3', C.amber)
  ),

  'chem-solubility-polarity': () => svgWrap(560, 232, 'Like dissolves like rule comparing polar/ionic solutes in polar water vs nonpolar solutes in hexane',
    mbox(14, 16, 258, 114, [
      { t: 'Polar / Ionic Solute + Polar Solvent', size: 10.1, weight: 700, color: C.blue },
      'H₂O forms strong Ion-Dipole or H-bonds',
      'with solute → Comparable to broken IMFs',
      '✓ Soluble / Miscible (NaCl, ethanol in H₂O)'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 114, [
      { t: 'Nonpolar Solute + Nonpolar Solvent', size: 10.1, weight: 700, color: C.teal },
      'LDF–LDF interactions match in strength',
      '✓ Soluble (I₂ or oil in hexane C₆H₁₄)',
      '✕ Oil + Water immiscible: water H-bonds!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 144, 532, 72, [
      { t: 'Carbon Chain Effect on Alcohol Solubility · 碳链长度对溶解度的影响', size: 10, weight: 700, color: C.amber },
      'Short-chain alcohols (CH₃OH, C₂H₅OH) are miscible in H₂O via –OH H-bonding; long nonpolar hydrocarbon',
      'chains (e.g., 1-octanol) disrupt water’s H-bond network → sharply LOWER water solubility!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-em-spectroscopy': () => svgWrap(560, 240, 'Electromagnetic spectrum regions mapped to molecular transitions: Microwave rotation, Infrared vibration, UV-Vis electronic transition',
    txt(280, 19, 'Electromagnetic Spectrum & Molecular Transitions · 光谱类型与跃迁', C.ink, 11, 'middle', 700) +
    mbox(14, 36, 170, 114, [
      { t: 'Microwave · 微波', size: 10.2, weight: 700, color: C.amber },
      'Lowest Energy (Longest λ)',
      'Causes MOLECULAR',
      'ROTATION 分子转动',
      '(Requires polar dipole)'
    ], '#fdf4e3', C.amber) +
    arrow(186, 93, 194, 93, C.ink) +
    mbox(196, 36, 170, 114, [
      { t: 'Infrared (IR) · 红外', size: 10.2, weight: 700, color: C.rust },
      'Medium Energy',
      'Causes COVALENT BOND',
      'VIBRATION 化学键振动',
      '(Identifies functional groups)'
    ], '#fbeee9', C.rust) +
    arrow(368, 93, 376, 93, C.ink) +
    mbox(378, 36, 168, 114, [
      { t: 'UV / Visible · 紫外可见', size: 10.2, weight: 700, color: C.purple },
      'Highest Energy (Shortest λ)',
      'Causes ELECTRONIC',
      'TRANSITIONS 电子跃迁',
      '(Color & Beer-Lambert)'
    ], '#f4effa', C.purple) +
    mbox(14, 164, 532, 60, [
      { t: 'Energy Ordering · 能量与波长反比', size: 9.8, weight: 700, color: C.blue },
      'Energy & Frequency ↑ (Microwave < IR < Visible < UV < X-ray)  ⟺  Wavelength λ ↓'
    ], '#eef4fa', C.blue)
  ),

  'chem-photoelectric-uv': () => svgWrap(560, 236, 'Photon energy equations E=hv=hc/lambda and discrete atomic energy level absorption/emission',
    mbox(14, 16, 260, 118, [
      { t: 'Photon Equations · 光子能量公式', size: 10.2, weight: 700, color: C.purple },
      'c = λ · ν   (c = 2.998×10⁸ m/s)',
      'E = h · ν = h · c / λ',
      'h = 6.626×10⁻³⁴ J·s',
      'Convert λ from nm → m (1 nm = 10⁻⁹ m)!'
    ], '#f4effa', C.purple) +
    mbox(286, 16, 260, 118, [
      { t: 'Absorption vs Emission · 吸收与发射', size: 10.2, weight: 700, color: C.blue },
      'Absorb photon → e⁻ jumps LOW → HIGH level',
      'Emit photon → e⁻ drops HIGH → LOW level',
      'ΔE_atom = E_photon (Quantized 量子化)',
      '1 mole of photons: Multiply E by N_A (6.022×10²³)!'
    ], '#eef4fa', C.blue) +
    mbox(14, 148, 532, 72, [
      { t: 'Unit Trap Warning · AP 化学高频单位陷阱', size: 10, weight: 700, color: C.rust },
      'E = hc/λ gives Joules per PHOTON! To get kJ/mol, multiply by N_A (6.022×10²³) and divide by 1,000!'
    ], '#fbeee9', C.rust)
  ),

  'chem-beer-lambert': () => svgWrap(560, 256, 'Beer-Lambert Law linear calibration curve Absorbance vs Concentration A = epsilon b c with lab error directions',
    axes(66, 34, 326, 184, 'Absorbance (A)', 'Concentration c (M)') +
    // Linear calibration through origin: (66,184) -> (314,52)
    `<line x1="66" y1="184" x2="314" y2="52" stroke="${C.blue}" stroke-width="2.6"/>` +
    pt(128, 151, '', 0, 0, C.blue) + pt(190, 118, 'Unknown', 8, -8, C.rust) + pt(252, 85, '', 0, 0, C.blue) + pt(302, 58, '', 0, 0, C.blue) +
    `<path d="M66 118 H190 V184" fill="none" stroke="${C.rust}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    txt(60, 122, '0.45', C.rust, 9.5, 'end', 700) + txt(190, 199, '0.050 M', C.rust, 9.5, 'middle', 700) +
    txt(236, 72, 'Slope = ε·b', C.blue, 9.8, 'end', 700) +
    mbox(344, 20, 202, 114, [
      { t: 'Beer-Lambert Law · 比尔-朗伯定律', size: 10, weight: 700, color: C.blue },
      'A = ε · b · c   (Linear through 0,0)',
      'ε = Molar absorptivity (at λ_max)',
      'b = Path length (cuvette width, 1 cm)',
      'Choose λ_max (highest A, ≠ solute color)'
    ], '#eef4fa', C.blue) +
    mbox(344, 144, 202, 96, [
      { t: 'Cuvette Lab Errors · 误差方向', size: 9.9, weight: 700, color: C.rust },
      '• Fingerprints on cuvette → A ↑ → c HIGH',
      '• Water droplets inside cuvette →',
      '  Dilutes sample → A ↓ → c TOO LOW!',
      '• Wrong λ (not λ_max) → Lower slope ε'
    ], '#fbeee9', C.rust)
  ),

  // === UNIT 4: CHEMICAL REACTIONS ===
  'chem-rxn-evidence': () => svgWrap(560, 232, 'Macroscopic observable evidence of chemical reactions linked to bond breaking and formation',
    txt(280, 19, 'Observable Evidence of a Chemical Reaction · 化学反应宏观证据', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 126, 86, [{ t: 'Gas Evolution', size: 9.8, weight: 700, color: C.blue }, 'Bubbles / fizzing', '(Not just boiling!)', 'e.g. CO₂ from acid'], '#eef4fa', C.blue) +
    mbox(148, 34, 126, 86, [{ t: 'Precipitate (s)', size: 9.8, weight: 700, color: C.teal }, 'Insoluble solid', 'forms from 2 clear', 'aqueous solutions'], '#e8f4ef', C.teal) +
    mbox(282, 34, 126, 86, [{ t: 'Color Change', size: 9.8, weight: 700, color: C.purple }, 'New species with', 'different light', 'absorption (λ_max)'], '#f4effa', C.purple) +
    mbox(416, 34, 130, 86, [{ t: 'Energy / Temp Δ', size: 9.8, weight: 700, color: C.rust }, 'Heat absorbed or', 'released / light', '(Exothermic/Endo)'], '#fbeee9', C.rust) +
    mbox(14, 136, 532, 80, [
      { t: 'Conservation of Mass & Atoms · 质量守恒与原子配平', size: 10, weight: 700, color: C.amber },
      'Reactions rearrange atoms by breaking/forming chemical bonds; both atoms & total charge stay conserved.'
    ], '#fdf4e3', C.amber)
  ),

  'chem-net-ionic': () => svgWrap(560, 244, 'Three-step conversion from balanced molecular equation to complete ionic and net ionic equation removing spectator ions',
    mbox(14, 14, 532, 54, [
      { t: '1. Balanced Molecular Equation · 分子方程式', size: 9.9, weight: 700, color: C.slate },
      'Pb(NO₃)₂(aq)  +  2 KI(aq)  →  PbI₂(s)  +  2 KNO₃(aq)'
    ], '#f4f6f8', C.slate) +
    arrow(280, 70, 280, 84, C.amber) +
    mbox(14, 86, 532, 56, [
      { t: '2. Complete Ionic Equation (Split ONLY strong soluble electrolytes!)', size: 9.9, weight: 700, color: C.blue },
      'Pb²⁺(aq) + [2 NO₃⁻(aq)] + [2 K⁺(aq)] + 2 I⁻(aq)  →  PbI₂(s) + [2 K⁺(aq)] + [2 NO₃⁻(aq)]'
    ], '#eef4fa', C.blue) +
    arrow(280, 144, 280, 158, C.teal) +
    mbox(14, 160, 532, 70, [
      { t: '3. Net Ionic Equation (Cancel Spectator Ions K⁺ and NO₃⁻!) · 净离子方程', size: 10, weight: 700, color: C.teal },
      'Pb²⁺(aq)  +  2 I⁻(aq)  →  PbI₂(s)',
      'SNAP always soluble (Na⁺,K⁺,NH₄⁺,NO₃⁻) | NEVER split solids (s), liquids (l), gases (g), or WEAK acids!'
    ], '#e8f4ef', C.teal)
  ),

  'chem-particulate-stoich': () => svgWrap(560, 240, 'Particulate reaction box showing exact atom conservation: 2 H2 + 2 O2 -> 2 H2O + 1 excess O2',
    `<rect x="16" y="34" width="212" height="126" rx="8" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.5"/>` +
    txt(122, 26, 'Before: 2 H₂ + 2 O₂ (4 H, 4 O)', C.blue, 9.8, 'middle', 700) +
    // 2 H2 pairs (teal) + 2 O2 pairs (rust)
    [[74,70],[166,70]].map(([x,y]) => `<circle cx="${x-6}" cy="${y}" r="6" fill="${C.teal}"/><circle cx="${x+6}" cy="${y}" r="6" fill="${C.teal}"/>`).join('') +
    [[74,124],[166,124]].map(([x,y]) => `<circle cx="${x-9}" cy="${y}" r="9" fill="${C.rust}"/><circle cx="${x+9}" cy="${y}" r="9" fill="${C.rust}"/>`).join('') +
    arrow(236, 97, 294, 97, C.amber) + txt(265, 86, '2H₂+O₂→2H₂O', C.amber, 8.6, 'middle', 700) +
    `<rect x="302" y="34" width="242" height="126" rx="8" fill="#e8f4ef" stroke="${C.teal}" stroke-width="1.5"/>` +
    txt(423, 26, 'After: 2 H₂O + 1 Excess O₂ (4 H, 4 O)', C.teal, 9.6, 'middle', 700) +
    [[370,74],[476,74]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.rust}"/><circle cx="${x-9}" cy="${y+9}" r="6" fill="${C.teal}"/><circle cx="${x+9}" cy="${y+9}" r="6" fill="${C.teal}"/>`).join('') +
    `<circle cx="414" cy="130" r="9" fill="${C.rust}"/><circle cx="432" cy="130" r="9" fill="${C.rust}"/>` +
    txt(423, 152, 'Unreacted Excess O₂', C.rust, 8.8, 'middle', 700) +
    mbox(14, 174, 532, 54, [
      { t: 'Atom-Count Conservation Check · 微粒图验算规则', size: 10, weight: 700, color: C.amber },
      'Count EVERY atom before & after! Limiting H₂ disappears completely; 1 excess O₂ remains unchanged.'
    ], '#fdf4e3', C.amber)
  ),

  'chem-phys-vs-chem': () => svgWrap(560, 232, 'Physical changes breaking intermolecular forces vs chemical changes breaking and forming intramolecular bonds',
    mbox(14, 16, 258, 128, [
      { t: 'Physical Change · 物理变化', size: 10.2, weight: 700, color: C.blue },
      'Breaks/forms INTERmolecular forces (IMFs)',
      'Identity of molecules stays IDENTICAL',
      'Ex: Boiling H₂O(l) → H₂O(g),',
      'Chromatography, Distillation, Melting'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 128, [
      { t: 'Chemical Change · 化学变化', size: 10.2, weight: 700, color: C.rust },
      'Breaks/forms INTRAmolecular chemical bonds',
      'Produces NEW chemical substances',
      'Ex: Electrolysis 2H₂O → 2H₂ + O₂,',
      'Combustion, Rusting, Neutralization'
    ], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 58, [
      { t: 'Borderline Case: Dissolving Ionic Salts (NaCl(s) → Na⁺(aq) + Cl⁻(aq))', size: 9.8, weight: 700, color: C.purple },
      'Breaks ionic bonds & forms ion-dipole hydration (AP CED notes it has both physical & chemical aspects).'
    ], '#f4effa', C.purple)
  ),

  'chem-stoich-limiting': () => svgWrap(560, 240, 'Stoichiometry roadmap with limiting reactant BCA table and percent yield equation',
    mbox(14, 14, 122, 68, [{ t: 'Given A', size: 9.9, weight: 700, color: C.blue }, 'g, L, or M·V', '→ Moles n_A'], '#eef4fa', C.blue) +
    arrow(138, 48, 162, 48, C.amber) +
    mbox(164, 14, 152, 68, [{ t: 'Limiting Check', size: 9.9, weight: 700, color: C.rust }, 'Compare n / coeff', 'Smallest = Limiting!'], '#fbeee9', C.rust) +
    arrow(318, 48, 342, 48, C.amber) +
    mbox(344, 14, 202, 68, [{ t: 'Target Product B', size: 9.9, weight: 700, color: C.teal }, 'n_B = n_LR × (coeff B / coeff LR)', '→ Theoretical Yield (g or L)'], '#e8f4ef', C.teal) +
    mbox(14, 100, 260, 124, [
      { t: 'BCA Table (Moles ONLY!) · 反应前后表', size: 10, weight: 700, color: C.purple },
      'B (Before): Initial moles of all species',
      'C (Change): −x·coeff (reactants), +x·coeff (prod)',
      'A (After): Limiting = 0; Excess = leftover!',
      'Divide leftover moles by TOTAL volume for [M].'
    ], '#f4effa', C.purple) +
    mbox(286, 100, 260, 124, [
      { t: 'Percent Yield & Atom Economy · 产率', size: 10, weight: 700, color: C.amber },
      '% Yield = (Actual / Theoretical) × 100%',
      '• Yield < 100%: Incomplete rxn, side rxn, loss',
      '• Yield > 100%: Wet precipitate (not dried!)',
      '  or coprecipitated impurity in solid!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-titration-setup': () => svgWrap(560, 248, 'Buret titration apparatus defining titrant, analyte, equivalence point, endpoint, and lab error effects',
    mbox(14, 16, 176, 128, [
      { t: 'Buret · 滴定管 (Titrant)', size: 10, weight: 700, color: C.blue },
      'Known concentration (M)',
      'Read bottom of meniscus',
      'to 0.01 mL (2 decimals!)',
      'V_delivered = V_final − V_init'
    ], '#eef4fa', C.blue) +
    arrow(194, 80, 218, 80, C.teal) +
    mbox(222, 16, 164, 128, [
      { t: 'Flask · 锥形瓶 (Analyte)', size: 10, weight: 700, color: C.teal },
      'Known V, UNKNOWN M',
      'Equivalence Point:',
      'Stoichiometric moles match',
      'Endpoint: Indicator color Δ'
    ], '#e8f4ef', C.teal) +
    mbox(398, 16, 148, 128, [
      { t: 'Core Math', size: 10, weight: 700, color: C.purple },
      'Use balanced ratio!',
      'Ex: H₂SO₄ + 2 NaOH',
      'n_NaOH = 2 · n_H₂SO₄',
      '(Don’t blindly M₁V₁!)'
    ], '#f4effa', C.purple) +
    mbox(14, 158, 532, 76, [
      { t: 'AP Titration Error Analysis · 滴定误差分析', size: 10, weight: 700, color: C.rust },
      '• Overshoot endpoint (dark pink) → V_titrant TOO HIGH → Calculated [Analyte] TOO HIGH.',
      '• Rinse buret with water (not titrant) → Dilutes titrant → Needs MORE V_titrant → Calculated [Analyte] TOO HIGH.'
    ], '#fbeee9', C.rust)
  ),

  'chem-rxn-classes': () => svgWrap(560, 236, 'Three primary AP Chemistry reaction classes: Precipitation, Acid-Base proton transfer, and Redox electron transfer',
    txt(280, 19, 'Three Core AP Chemistry Reaction Classes · 三大化学反应类型', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 134, [
      { t: '1. Precipitation · 沉淀', size: 10, weight: 700, color: C.teal },
      'No oxidation number Δ',
      '2 aqueous ionic solutions',
      'combine → insoluble solid',
      'Ex: Ag⁺ + Cl⁻ → AgCl(s)'
    ], '#e8f4ef', C.teal) +
    mbox(195, 34, 170, 134, [
      { t: '2. Acid-Base · 酸碱质子', size: 10, weight: 700, color: C.blue },
      'Transfer of PROTON (H⁺)',
      'No oxidation number Δ',
      'Acid donates H⁺; Base takes',
      'Ex: HF + OH⁻ → F⁻ + H₂O'
    ], '#eef4fa', C.blue) +
    mbox(376, 34, 170, 134, [
      { t: '3. Redox · 氧化还原', size: 10, weight: 700, color: C.rust },
      'Transfer of ELECTRONS (e⁻)',
      'Oxidation numbers CHANGE!',
      'Combustion, single replac.,',
      'synthesis/decomp w/ elements'
    ], '#fbeee9', C.rust) +
    mbox(14, 180, 532, 42, [
      { t: 'Fast Diagnostic: Any free element (O₂, Zn, Cl₂) turning into a compound = ALWAYS REDOX!', size: 9.4, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'chem-bronsted-lowry': () => svgWrap(560, 238, 'Brønsted-Lowry proton transfer linking conjugate acid-base pairs and amphiprotic water',
    txt(280, 20, 'Brønsted-Lowry Acid-Base & Conjugate Pairs · 共轭酸碱对', C.ink, 11, 'middle', 700) +
    mbox(18, 42, 116, 56, [{ t: 'HA (Acid)', size: 10.2, weight: 700, color: C.rust }, 'H⁺ Donor 质子给体'], '#fbeee9', C.rust) +
    txt(148, 74, '+', C.ink, 16, 'middle', 700) +
    mbox(162, 42, 116, 56, [{ t: 'B (Base)', size: 10.2, weight: 700, color: C.blue }, 'H⁺ Acceptor 受体'], '#eef4fa', C.blue) +
    txt(296, 74, '⇌', C.ink, 18, 'middle', 700) +
    mbox(314, 42, 110, 56, [{ t: 'A⁻ (Conj. Base)', size: 9.8, weight: 700, color: C.rust }, 'Lost 1 H⁺'], '#fbeee9', C.rust) +
    txt(434, 74, '+', C.ink, 16, 'middle', 700) +
    mbox(444, 42, 102, 56, [{ t: 'HB⁺ (Conj. Acid)', size: 9.5, weight: 700, color: C.blue }, 'Gained 1 H⁺'], '#eef4fa', C.blue) +
    // Pair arcs
    `<path d="M76 100 Q222 132 368 100" fill="none" stroke="${C.rust}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
    `<path d="M220 100 Q358 144 494 100" fill="none" stroke="${C.blue}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
    mbox(14, 144, 532, 78, [
      { t: 'Conjugate Pair Rules · 共轭酸碱核心规律', size: 10, weight: 700, color: C.teal },
      '• Conjugate pair differs by EXACTLY ONE H⁺ (e.g., H₂PO₄⁻ / HPO₄²⁻; NOT H₃PO₄ / PO₄³⁻!).',
      '• Amphiprotic (Amphoteric) species like H₂O and HCO₃⁻ can act as EITHER acid or base depending on partner.'
    ], '#e8f4ef', C.teal)
  ),

  'chem-redox-oxidation': () => svgWrap(560, 248, 'OIL RIG redox mnemonic, oxidation number rules, and acidic half-reaction balancing checklist',
    mbox(14, 14, 260, 108, [
      { t: 'OIL RIG / LEO GER · 氧化还原辨析', size: 10.1, weight: 700, color: C.rust },
      'Oxidation: LOSES e⁻ → Ox. # ↑ (Reducing Agent)',
      'Reduction: GAINS e⁻ → Ox. # ↓ (Oxidizing Agent)',
      'Ex: Zn → Zn²⁺ + 2e⁻ (Ox) | Cu²⁺ + 2e⁻ → Cu (Red)'
    ], '#fbeee9', C.rust) +
    mbox(286, 14, 260, 108, [
      { t: 'Key Oxidation Number Rules · 氧化数规则', size: 10.1, weight: 700, color: C.blue },
      'Pure element = 0 · Monatomic ion = charge',
      'F = −1 always · Group 1 = +1 · Group 2 = +2',
      'O = −2 (peroxide −1) · H = +1 (metal hydride −1)'
    ], '#eef4fa', C.blue) +
    mbox(14, 136, 532, 98, [
      { t: 'Acidic Half-Reaction Balancing (5 Steps) · 酸性半反应配平五步法', size: 10.1, weight: 700, color: C.teal },
      '1. Split into Oxidation & Reduction half-reactions  →  2. Balance atoms other than O and H',
      '3. Balance O by adding H₂O, then balance H by adding H⁺',
      '4. Balance CHARGE by adding e⁻ to the MORE POSITIVE side',
      '5. Multiply to equalize e⁻ lost = e⁻ gained, then add & cancel common terms!'
    ], '#e8f4ef', C.teal)
  ),

  // === UNIT 5: KINETICS ===
  'chem-rate-stoich': () => svgWrap(560, 242, 'Reaction rate curve of reactant decay vs product growth linked by stoichiometric rate coefficients',
    axes(66, 34, 316, 180, 'Concentration [M]', 'Time (t)') +
    // Reactant [A] decays, Product [B] grows (for A -> 2B, B grows twice as fast!)
    `<path d="M70 112 Q144 148 308 166" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M70 176 Q144 96 308 58" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    txt(312, 152, '[A] Reactant', C.rust, 9.4, 'end', 700) +
    txt(312, 52, '[B] Product (2× slope)', C.teal, 9.4, 'end', 700) +
    mbox(336, 22, 210, 198, [
      { t: 'Stoichiometric Rate · 速率关系', size: 10, weight: 700, color: C.blue },
      'For  aA + bB → cC + dD:',
      'Rate = −(1/a)Δ[A]/Δt',
      '     = +(1/c)Δ[C]/Δt',
      '• Overall rate is ALWAYS > 0',
      '• Slope flattens as [A] drops',
      '• Factors increasing rate:',
      '  [Reactant] ↑, T ↑, Surface',
      '  Area ↑, Catalyst added!'
    ], '#eef4fa', C.blue)
  ),

  'chem-rate-law-method': () => svgWrap(560, 242, 'Method of initial rates determining reaction orders m and n experimentally and rate constant k units',
    txt(280, 19, 'Method of Initial Rates & Rate Constant Units · 初始速率法', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 260, 112, [
      { t: 'Finding Order m (Hold [B] Constant)', size: 10, weight: 700, color: C.blue },
      'Double [A] (×2) → Rate ×1  ⇒  Order m = 0',
      'Double [A] (×2) → Rate ×2  ⇒  Order m = 1',
      'Double [A] (×2) → Rate ×4  ⇒  Order m = 2',
      '(Rate₂/Rate₁) = ([A]₂/[A]₁)ᵐ'
    ], '#eef4fa', C.blue) +
    mbox(286, 34, 260, 112, [
      { t: 'Rate Constant k Units · 速率常数单位', size: 10, weight: 700, color: C.teal },
      'General formula:  M^(1−n) · s⁻¹ (n = total order)',
      '• 0th order:  M·s⁻¹',
      '• 1st order:  s⁻¹',
      '• 2nd order:  M⁻¹·s⁻¹   |   3rd: M⁻²·s⁻¹'
    ], '#e8f4ef', C.teal) +
    mbox(14, 160, 532, 66, [
      { t: 'Critical AP Rule · 速率方程铁律', size: 10, weight: 700, color: C.rust },
      'Rate law orders (m, n) MUST be found EXPERIMENTALLY (never copied from overall coefficients!),',
      'and k changes ONLY with Temperature or a Catalyst — NEVER when changing concentrations!'
    ], '#fbeee9', C.rust)
  ),

  'chem-integrated-orders': () => svgWrap(560, 256, 'Three linear integrated rate law plots for 0th order [A] vs t, 1st order ln[A] vs t, and 2nd order 1/[A] vs t with half-life rules',
    txt(280, 18, 'Linear Plots for 0th, 1st, and 2nd Order Kinetics · 积分速率线性图', C.ink, 11, 'middle', 700) +
    // Mini plot 1: 0th order
    `<rect x="14" y="30" width="170" height="140" rx="6" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.4"/>` +
    txt(99, 46, 'Zero Order (0级)', C.blue, 9.8, 'middle', 700) +
    `<path d="M44 62 V130 H164" fill="none" stroke="${C.ink}" stroke-width="1.4"/>` +
    `<line x1="50" y1="70" x2="154" y2="122" stroke="${C.blue}" stroke-width="2.3"/>` +
    txt(40, 68, '[A]', C.ink, 8.6, 'end') + txt(160, 142, 't', C.ink, 8.8, 'end') +
    txt(99, 158, 'Slope = −k', C.blue, 9.2, 'middle', 700) +
    // Mini plot 2: 1st order
    `<rect x="195" y="30" width="170" height="140" rx="6" fill="#e8f4ef" stroke="${C.teal}" stroke-width="1.4"/>` +
    txt(280, 46, 'First Order (1级 ★)', C.teal, 9.8, 'middle', 700) +
    `<path d="M232 62 V130 H345" fill="none" stroke="${C.ink}" stroke-width="1.4"/>` +
    `<line x1="238" y1="70" x2="335" y2="122" stroke="${C.teal}" stroke-width="2.3"/>` +
    txt(228, 68, 'ln[A]', C.ink, 8.4, 'end') + txt(341, 142, 't', C.ink, 8.8, 'end') +
    txt(280, 158, 'Slope = −k', C.teal, 9.2, 'middle', 700) +
    // Mini plot 3: 2nd order
    `<rect x="376" y="30" width="170" height="140" rx="6" fill="#fbeee9" stroke="${C.rust}" stroke-width="1.4"/>` +
    txt(461, 46, 'Second Order (2级)', C.rust, 9.8, 'middle', 700) +
    `<path d="M412 62 V130 H526" fill="none" stroke="${C.ink}" stroke-width="1.4"/>` +
    `<line x1="418" y1="122" x2="518" y2="70" stroke="${C.rust}" stroke-width="2.3"/>` +
    txt(408, 68, '1/[A]', C.ink, 8.4, 'end') + txt(522, 142, 't', C.ink, 8.8, 'end') +
    txt(461, 158, 'Slope = +k', C.rust, 9.2, 'middle', 700) +
    mbox(14, 182, 532, 60, [
      { t: 'Half-Life Signature (AP Shortcut!) · 半衰期秒杀判别', size: 10, weight: 700, color: C.amber },
      'FIRST-ORDER ONLY has CONSTANT half-life: t₁/₂ = 0.693/k (independent of [A]₀; also radioactive decay!).'
    ], '#fdf4e3', C.amber)
  ),

  'chem-elementary-mol': () => svgWrap(560, 232, 'Elementary step molecularity (unimolecular, bimolecular, termolecular) directly defining elementary rate laws',
    txt(280, 19, 'Elementary Reactions & Molecularity · 基元反应与反应分子数', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 112, [{ t: 'Unimolecular · 单分子', size: 10, weight: 700, color: C.blue }, 'A → Products', 'Rate = k[A]', '1 molecule rearranges', 'or decomposes'], '#eef4fa', C.blue) +
    mbox(195, 34, 170, 112, [{ t: 'Bimolecular · 双分子', size: 10, weight: 700, color: C.teal }, 'A + B → P  or  2A → P', 'Rate = k[A][B] or k[A]²', '2 particles collide', '(Most common step!)'], '#e8f4ef', C.teal) +
    mbox(376, 34, 170, 112, [{ t: 'Termolecular · 三分子', size: 10, weight: 700, color: C.rust }, 'A + B + C → P', 'Rate = k[A][B][C]', '3-body simultaneous', 'hit: EXTREMELY RARE!'], '#fbeee9', C.rust) +
    mbox(14, 160, 532, 58, [
      { t: 'Crucial Distinction · 关键区分', size: 9.9, weight: 700, color: C.amber },
      'ONLY for an ELEMENTARY step can you write the rate law directly from its reactant stoichiometric coefficients!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-collision-mb': () => svgWrap(560, 252, 'Collision theory requirements and Maxwell-Boltzmann distribution showing larger fraction of molecules exceeding Ea at higher temperature',
    axes(58, 34, 326, 178, '# Molecules', 'Kinetic Energy (KE)') +
    // T1 and T2 curves
    `<path d="M58 178 C84 178, 112 56, 140 56 C172 56, 206 164, 280 177" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
    `<path d="M58 178 C98 178, 152 96, 198 96 C244 96, 280 158, 322 174" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    // Ea vertical threshold at x=242
    `<line x1="242" y1="42" x2="242" y2="178" stroke="${C.teal}" stroke-width="2" stroke-dasharray="5 3"/>` +
    txt(242, 36, 'Ea Threshold', C.teal, 9.4, 'middle', 700) +
    txt(136, 48, 'T₁ (Cool)', C.blue, 9.2, 'middle', 700) +
    txt(198, 86, 'T₂ (Hot)', C.rust, 9.2, 'middle', 700) +
    txt(288, 146, 'More ≥ Ea', C.rust, 9.2, 'middle', 700) +
    mbox(344, 22, 202, 204, [
      { t: 'Effective Collision Needs 2 Things', size: 9.8, weight: 700, color: C.ink },
      '1. Sufficient Energy (KE ≥ Ea)',
      '   to break reactant bonds',
      '2. Proper Spatial Orientation',
      '   (correct atoms collide)',
      { t: 'Why T ↑ Accelerates Rate ★', size: 9.8, weight: 700, color: C.rust },
      '• Higher fraction of collisions',
      '  have KE ≥ Ea (MAIN factor!)',
      '• Also slightly higher collision',
      '  frequency. Ea does NOT change!'
    ], '#fbeee9', C.rust)
  ),

  'chem-rxn-energy-profile': () => svgWrap(560, 256, 'Single-step exothermic reaction energy profile showing Reactants, Transition State (Activated Complex), Ea(fwd), Ea(rev), and negative ΔH',
    axes(66, 34, 346, 186, 'Potential Energy', 'Reaction Progress') +
    // Reactants at y=104, TS peak at (204, 48), Products at y=156
    `<path d="M74 104 H126 C158 104, 174 48, 204 48 C234 48, 252 156, 286 156 H338" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<line x1="126" y1="104" x2="286" y2="104" stroke="${C.slate}" stroke-width="1.1" stroke-dasharray="4 3"/>` +
    arrow(182, 102, 182, 52, C.rust) +
    arrow(254, 106, 254, 152, C.teal) +
    pt(204, 48, 'Transition State ‡', 0, -10, C.rust, 'middle') +
    txt(100, 96, 'Reactants', C.ink, 9.4, 'middle', 700) +
    txt(312, 148, 'Products', C.ink, 9.4, 'middle', 700) +
    txt(174, 80, 'Ea(fwd)', C.rust, 9.4, 'end', 700) +
    txt(262, 134, 'ΔH < 0', C.teal, 9.6, 'start', 700) +
    mbox(362, 22, 184, 198, [
      { t: 'Reading Energy Profiles', size: 10, weight: 700, color: C.blue },
      '• Ea(fwd) = E_TS − E_reactants',
      '• Ea(rev) = E_TS − E_products',
      '• ΔH = E_prod − E_react',
      '  = Ea(fwd) − Ea(rev)',
      '• Exothermic: Products LOWER',
      '  (ΔH < 0, heat released)',
      '• Endothermic: Products HIGHER',
      '  (ΔH > 0, heat absorbed)',
      '• Arrhenius: k = A·e^(−Ea/RT)'
    ], '#eef4fa', C.blue)
  ),

  'chem-mechanism-steps': () => svgWrap(560, 238, 'Multistep reaction mechanism contrasting Reaction Intermediate vs Catalyst in elementary steps',
    mbox(14, 14, 532, 82, [
      { t: 'Sample Two-Step Mechanism · 两步机理示例', size: 10, weight: 700, color: C.ink },
      'Step 1 (Slow):   NO₂ + NO₂ → NO₃ + NO     |     Step 2 (Fast):   NO₃ + CO → NO₂ + CO₂',
      'Overall Balanced Sum:   NO₂ + CO → NO + CO₂   (Notice: NO₃ cancels as INTERMEDIATE!)'
    ], '#f4f6f8', C.slate) +
    mbox(14, 110, 260, 112, [
      { t: 'Reaction Intermediate · 中间体', size: 10.2, weight: 700, color: C.purple },
      '• PRODUCED in an earlier step',
      '• CONSUMED in a later step',
      '• Absent from overall balanced equation',
      '• Appears as a VALLEY in energy profile'
    ], '#f4effa', C.purple) +
    mbox(286, 110, 260, 112, [
      { t: 'Catalyst · 催化剂', size: 10.2, weight: 700, color: C.teal },
      '• CONSUMED in an earlier step',
      '• REGENERATED in a later step',
      '• Absent from overall balanced equation',
      '• Lowers Ea via alternative pathway!'
    ], '#e8f4ef', C.teal)
  ),

  'chem-rds-rate-law': () => svgWrap(560, 236, 'Rate-determining step (bottleneck) logic when Step 1 is slow and two validity criteria for a valid mechanism',
    mbox(14, 14, 260, 128, [
      { t: 'Slow First Step · 慢步在第一步', size: 10.2, weight: 700, color: C.blue },
      'Rate-Determining Step (RDS) = Bottleneck',
      'Rate law = Elementary rate law of Step 1!',
      'Later fast steps do NOT affect rate law',
      '(Even if those reactants appear in overall eq!)'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 128, [
      { t: 'Two Tests for a Valid Mechanism · 机理验证', size: 10.2, weight: 700, color: C.teal },
      '1. Elementary steps MUST sum to overall',
      '   balanced equation.',
      '2. Mechanism-predicted rate law MUST match',
      '   EXPERIMENTAL rate law! (Proves consistency)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 156, 532, 64, [
      { t: 'AP Scientific Claim Caution · 科学论证措辞', size: 9.9, weight: 700, color: C.amber },
      'Matching data shows a mechanism is CONSISTENT with evidence — never claim a mechanism is "100% proven"!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-fast-eq-steady': () => svgWrap(560, 244, 'Fast pre-equilibrium step before slow RDS showing substitution of intermediate to derive experimental rate law',
    mbox(14, 14, 532, 68, [
      { t: 'When Step 1 is FAST Equilibrium & Step 2 is SLOW (RDS) · 快速前平衡', size: 10, weight: 700, color: C.purple },
      'Step 1 (Fast Eq.):  A + B ⇌ I   (Rate_fwd = Rate_rev  ⇒  k₁[A][B] = k₋₁[I])',
      'Step 2 (Slow RDS):  I + B → C   (Rate = k₂[I][B]  — contains intermediate I!)'
    ], '#f4effa', C.purple) +
    arrow(280, 84, 280, 100, C.amber) +
    mbox(14, 102, 532, 60, [
      { t: 'Substitute Intermediate [I] = (k₁/k₋₁)[A][B] into Slow Step Rate Law:', size: 10, weight: 700, color: C.teal },
      'Rate = k₂ · (k₁/k₋₁)[A][B] · [B]  =  k_obs [A][B]²   (Intermediates NEVER remain in final rate law!)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 174, 532, 56, [
      { t: 'Shortcut Check · 速判法则', size: 9.8, weight: 700, color: C.blue },
      'Effective rate law uses ALL reactants entering up through the slow step (minus any product formed before RDS).'
    ], '#eef4fa', C.blue)
  ),

  'chem-multistep-profile': () => svgWrap(560, 256, 'Two-step reaction energy profile showing two transition state humps, intermediate valley, and highest activation barrier as slow RDS',
    axes(66, 34, 346, 186, 'Potential Energy', 'Reaction Progress') +
    // Reactants y=132 -> Peak 1 (154, 48) -> Valley Intermediate (214, 114) -> Peak 2 (266, 76) -> Products (322, 162)
    `<path d="M74 132 H106 C126 132, 136 48, 154 48 C176 48, 190 114, 214 114 C238 114, 248 76, 266 76 C286 76, 298 162, 318 162 H340" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    pt(154, 48, 'TS₁ (Highest Ea!)', 0, -10, C.rust, 'middle') +
    pt(214, 114, 'Intermediate', 0, 16, C.purple, 'middle') +
    pt(266, 76, 'TS₂', 8, -6, C.teal) +
    txt(88, 124, 'R', C.ink, 10, 'middle', 700) +
    txt(330, 154, 'P', C.ink, 10, 'middle', 700) +
    mbox(362, 22, 184, 198, [
      { t: 'Multistep Profile Rules', size: 10, weight: 700, color: C.blue },
      '• # of Peaks = # of Elementary',
      '  Steps (2 peaks = 2 steps)',
      '• # of Valleys = # of',
      '  Intermediates (1 valley)',
      '• HIGHEST Ea barrier from',
      '  reactants/valley = SLOW',
      '  Rate-Determining Step!',
      '• Overall ΔH = E_P − E_R',
      '  (Independent of pathway!)'
    ], '#eef4fa', C.blue)
  ),

  'chem-catalysis-profile': () => svgWrap(560, 256, 'Catalyzed vs uncatalyzed energy profile showing lower Ea alternative pathway while Reactants, Products, and ΔH stay identical',
    axes(66, 34, 346, 186, 'Potential Energy', 'Reaction Progress') +
    // Uncatalyzed single high peak at (204, 46)
    `<path d="M74 116 H122 C154 116, 174 46, 204 46 C234 46, 254 158, 288 158 H338" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    // Catalyzed lower two-step pathway peaking at y=86 and y=92
    `<path d="M122 116 C146 116, 162 84, 182 84 C198 84, 204 108, 214 108 C226 108, 232 90, 246 90 C262 90, 272 158, 288 158" fill="none" stroke="${C.teal}" stroke-width="2.6" stroke-dasharray="6 3"/>` +
    txt(204, 38, 'Uncatalyzed (High Ea)', C.rust, 9.4, 'middle', 700) +
    txt(214, 68, 'Catalyzed (Lower Ea)', C.teal, 9.4, 'middle', 700) +
    txt(96, 108, 'Reactants', C.ink, 9.3, 'middle', 700) +
    txt(314, 150, 'Products', C.ink, 9.3, 'middle', 700) +
    mbox(362, 22, 184, 198, [
      { t: 'How a Catalyst Works · 催化', size: 10, weight: 700, color: C.teal },
      '• Provides ALTERNATIVE',
      '  mechanism with LOWER Ea',
      '• Speeds up BOTH fwd & rev',
      '  reactions equally!',
      '• ΔH, ΔG, and K DO NOT',
      '  CHANGE!',
      '• Types: Homogeneous,',
      '  Heterogeneous (surface),',
      '  Enzymes (acid-base/binding)'
    ], '#e8f4ef', C.teal)
  ),

  // === UNIT 6: THERMOCHEMISTRY ===
  'chem-endo-exo-system': () => svgWrap(560, 236, 'Endothermic vs Exothermic heat flow between system and surroundings and thermometer temperature change',
    mbox(14, 16, 258, 134, [
      { t: 'Exothermic · 放热 (ΔH < 0, q_sys < 0)', size: 10, weight: 700, color: C.rust },
      'Heat flows: SYSTEM → SURROUNDINGS',
      'Solution / Thermometer T RISES ↑ (Feels HOT)',
      'Energy released forming bonds > breaking',
      'Ex: Combustion, Neutralization, Freezing'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 134, [
      { t: 'Endothermic · 吸热 (ΔH > 0, q_sys > 0)', size: 10, weight: 700, color: C.blue },
      'Heat flows: SURROUNDINGS → SYSTEM',
      'Solution / Thermometer T DROPS ↓ (Feels COLD)',
      'Energy needed to break bonds > forming',
      'Ex: Cold pack (NH₄NO₃), Melting, Boiling'
    ], '#eef4fa', C.blue) +
    mbox(14, 164, 532, 56, [
      { t: 'Conservation Sign Rule · 系统与环境符号相反', size: 9.9, weight: 700, color: C.amber },
      'q_rxn (system) = −q_solution (surroundings)! If water warms (+q_soln), the reaction itself LOST heat (−q_rxn)!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-enthalpy-diagram': () => svgWrap(560, 244, 'Side-by-side enthalpy level diagrams comparing Exothermic downhill ΔH < 0 vs Endothermic uphill ΔH > 0',
    `<rect x="14" y="16" width="260" height="162" rx="8" fill="#fbeee9" stroke="${C.rust}" stroke-width="1.4"/>` +
    txt(144, 34, 'Exothermic (ΔH < 0 · 放热)', C.rust, 10.2, 'middle', 700) +
    `<line x1="42" y1="68" x2="118" y2="68" stroke="${C.ink}" stroke-width="2.4"/>` +
    `<line x1="162" y1="142" x2="246" y2="142" stroke="${C.ink}" stroke-width="2.4"/>` +
    arrow(140, 72, 140, 138, C.rust) +
    txt(80, 60, 'Reactants (High H)', C.ink, 9.1, 'middle', 700) +
    txt(204, 134, 'Products (Low H)', C.ink, 9.1, 'middle', 700) +
    txt(150, 108, 'ΔH < 0', C.rust, 9.6, 'start', 700) +
    `<rect x="286" y="16" width="260" height="162" rx="8" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.4"/>` +
    txt(416, 34, 'Endothermic (ΔH > 0 · 吸热)', C.blue, 10.2, 'middle', 700) +
    `<line x1="314" y1="142" x2="390" y2="142" stroke="${C.ink}" stroke-width="2.4"/>` +
    `<line x1="434" y1="68" x2="518" y2="68" stroke="${C.ink}" stroke-width="2.4"/>` +
    arrow(412, 138, 412, 72, C.blue) +
    txt(352, 134, 'Reactants (Low H)', C.ink, 9.1, 'middle', 700) +
    txt(476, 60, 'Products (High H)', C.ink, 9.1, 'middle', 700) +
    txt(422, 108, 'ΔH > 0', C.blue, 9.6, 'start', 700) +
    mbox(14, 190, 532, 42, [
      { t: 'Products at LOWER potential energy have STRONGER bonds & release net heat (Exothermic)!', size: 9.3, weight: 650, color: C.ink }
    ], '#fdf4e3', C.amber)
  ),

  'chem-thermal-eq': () => svgWrap(560, 236, 'Heat transfer from hot object to cool object until reaching thermal equilibrium with equal average kinetic energy',
    mbox(14, 24, 152, 92, [{ t: 'Hot Metal (T_hot)', size: 10, weight: 700, color: C.rust }, 'High avg KE', 'Loses heat (−q)', 'q_metal = m·c·(T_f−T_i)'], '#fbeee9', C.rust) +
    arrow(170, 70, 214, 70, C.amber) + txt(192, 58, 'Collisions', C.amber, 9, 'middle', 700) +
    mbox(218, 24, 146, 92, [{ t: 'Cool Water (T_cold)', size: 10, weight: 700, color: C.blue }, 'Lower avg KE', 'Gains heat (+q)', 'q_water = m·c·(T_f−T_i)'], '#eef4fa', C.blue) +
    arrow(368, 70, 396, 70, C.teal) +
    mbox(400, 24, 146, 92, [{ t: 'Thermal Eq. (T_f)', size: 10, weight: 700, color: C.teal }, 'Same final T_f!', 'Same avg KE!', 'No net heat flow'], '#e8f4ef', C.teal) +
    mbox(14, 134, 532, 86, [
      { t: 'First Law Conservation · 热平衡守恒方程', size: 10.1, weight: 700, color: C.ink },
      'q_lost + q_gained = 0   ⇒   −m_metal · c_metal · (T_f − T_hot) = +m_water · c_water · (T_f − T_cold)',
      'Because water has a HUGE specific heat (4.184 J/g·°C), T_f ends up MUCH closer to water’s initial T!'
    ], '#f4f6f8', C.slate)
  ),

  'chem-calorimetry-coffee': () => svgWrap(560, 244, 'Coffee-cup constant-pressure calorimetry calculations linking q = mcΔT to molar ΔH_rxn = −q_soln / n_LR',
    mbox(14, 14, 260, 122, [
      { t: 'Step 1: Heat of Solution (q_soln)', size: 10.1, weight: 700, color: C.blue },
      'q_soln = m_TOTAL · c · ΔT',
      '• m_TOTAL = mass of ALL water + solute!',
      '• ΔT = T_final − T_initial (Watch sign!)',
      '• c_water = 4.184 J/(g·°C)'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 122, [
      { t: 'Step 2: Molar ΔH_rxn (kJ/mol_rxn)', size: 10.1, weight: 700, color: C.rust },
      'q_rxn = −q_soln  (Convert J → kJ ÷ 1000!)',
      'ΔH_rxn = q_rxn / moles_limiting_reactant',
      'Watch stoichiometry if coeff ≠ 1!',
      'Ex: 2A → B: divide by (n_A / 2)'
    ], '#fbeee9', C.rust) +
    mbox(14, 150, 532, 80, [
      { t: 'Calorimetry Error Analysis (FRQ Classic!) · 量热误差分析', size: 10, weight: 700, color: C.amber },
      '• Heat escapes to air / cup absorbs heat → Measured ΔT TOO SMALL → |ΔH| is UNDERESTIMATED (less negative)!',
      '• Doubling both reactants & solution volume (2× moles, 2× mass) → ΔT STAYS THE SAME!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-heating-curve': () => svgWrap(560, 256, 'Heating curve of water Temperature vs Heat Added showing sloped sensible heating (mcΔT) and flat phase change plateaus (nΔH_fus, nΔH_vap)',
    axes(62, 34, 356, 184, 'Temp (°C)', 'Heat Added (q)') +
    // Solid slope (68,176)->(106,144), Melt plateau ->(162,144), Liquid slope ->(228,78), Boil plateau ->(322,78), Gas slope ->(348,46)
    `<path d="M68 176 L106 144 H162 L228 78 H322 L348 46" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    txt(56, 148, '0°', C.ink, 9.2, 'end') + txt(56, 82, '100°', C.ink, 9.2, 'end') +
    txt(134, 136, 'Melting (ΔH_fus)', C.teal, 9, 'middle', 700) +
    txt(254, 70, 'Boiling (ΔH_vap >> ΔH_fus)', C.rust, 8.9, 'middle', 700) +
    txt(198, 118, 'Liquid', C.blue, 9, 'start', 700) +
    txt(80, 154, 'Solid', C.slate, 8.8, 'start', 700) +
    mbox(372, 22, 174, 198, [
      { t: 'Slopes vs Plateaus · 斜线与平台', size: 9.8, weight: 700, color: C.ink },
      '• Sloped segments:',
      '  T ↑ → Avg KE ↑',
      '  Use q = m · c · ΔT',
      '• Flat plateaus (Phase Δ):',
      '  T CONSTANT → KE const!',
      '  Heat increases PE',
      '  (breaking IMFs!)',
      '  Use q = n · ΔH_fus/vap',
      '• ΔH_vap >> ΔH_fus (all IMFs)'
    ], '#eef4fa', C.blue)
  ),

  'chem-rxn-enthalpy-stoich': () => svgWrap(560, 232, 'Enthalpy of reaction stoichiometric scaling with limiting reactant moles and sign reversal for reverse reactions',
    mbox(14, 16, 532, 74, [
      { t: 'Thermochemical Stoichiometry · 热化学方程式计量', size: 10.2, weight: 700, color: C.blue },
      '2 H₂(g) + O₂(g) → 2 H₂O(l)    ΔH°_rxn = −572 kJ/mol_rxn',
      'Means: −572 kJ per 2 mol H₂ = −286 kJ per 1 mol H₂ = −572 kJ per 1 mol O₂!'
    ], '#eef4fa', C.blue) +
    mbox(14, 104, 260, 112, [
      { t: 'Scaling Rule · 倍数与方向', size: 10, weight: 700, color: C.teal },
      '• Reverse reaction → FLIP SIGN of ΔH°',
      '• Multiply equation by k → Multiply ΔH° by k',
      '• q_released = n_LR × (ΔH°_rxn / coeff_LR)'
    ], '#e8f4ef', C.teal) +
    mbox(286, 104, 260, 112, [
      { t: 'State Symbols Matter! · 物态影响焓变', size: 10, weight: 700, color: C.rust },
      'H₂O(l) vs H₂O(g) differ by ΔH_vap (44 kJ/mol)!',
      'Forming liquid water releases MORE heat than',
      'forming water vapor (more exothermic).'
    ], '#fbeee9', C.rust)
  ),

  'chem-bond-enthalpy': () => svgWrap(560, 236, 'Bond enthalpy estimation ΔH_rxn = Σ(Bonds Broken, Reactants) − Σ(Bonds Formed, Products)',
    mbox(14, 16, 252, 104, [
      { t: 'Step 1: Break Reactant Bonds', size: 10.2, weight: 700, color: C.rust },
      'ALWAYS Endothermic (+ Energy IN)',
      'Draw Lewis structures first to count',
      'EXACT single, double (=), triple (≡)!'
    ], '#fbeee9', C.rust) +
    txt(280, 74, '−', C.ink, 24, 'middle', 700) +
    mbox(294, 16, 252, 104, [
      { t: 'Step 2: Form Product Bonds', size: 10.2, weight: 700, color: C.teal },
      'ALWAYS Exothermic (− Energy OUT)',
      'Stronger product bonds → More',
      'negative ΔH_rxn (more exothermic)!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 134, 532, 86, [
      { t: 'WARNING: OPPOSITE ORDER from ΔH°_f! · 切勿与生成焓公式搞反！', size: 10.1, weight: 700, color: C.amber },
      'Bond Enthalpies:  ΔH°_rxn ≈ Σ(Bonds Broken / REACTANTS) − Σ(Bonds Formed / PRODUCTS)',
      'Only approximate because tabulated bond energies are average gas-phase values (not exact for liquids/solids).'
    ], '#fdf4e3', C.amber)
  ),

  'chem-enthalpy-formation': () => svgWrap(560, 236, 'Standard enthalpy of formation formula ΔH°_rxn = Σ nΔH°_f(Products) − Σ mΔH°_f(Reactants) with elements in standard state = 0',
    mbox(14, 16, 532, 72, [
      { t: 'Standard Enthalpy of Formation Equation · 标准生成焓公式', size: 10.2, weight: 700, color: C.blue },
      'ΔH°_rxn = Σ n · ΔH°_f(Products)  −  Σ m · ΔH°_f(Reactants)',
      'Order: PRODUCTS minus REACTANTS (Same order as ΔS° and ΔG°!)'
    ], '#eef4fa', C.blue) +
    mbox(14, 102, 260, 118, [
      { t: 'Definition of ΔH°_f · 定义要点', size: 10, weight: 700, color: C.teal },
      'Forming EXACTLY 1 MOLE of compound',
      'from elements in their standard states',
      '(298 K, 1 atm / 1 M). Fractions allowed!',
      'Ex: ½N₂(g) + 3/2 H₂(g) → NH₃(g)'
    ], '#e8f4ef', C.teal) +
    mbox(286, 102, 260, 118, [
      { t: 'Zero Reference Rule · 零基准陷阱', size: 10, weight: 700, color: C.rust },
      'ΔH°_f = 0 for ANY element in its most',
      'stable standard state: O₂(g), N₂(g), Br₂(l),',
      'I₂(s), C(graphite), Fe(s).',
      'Watch: O₃(g) ≠ 0, C(diamond) ≠ 0, Br₂(g) ≠ 0!'
    ], '#fbeee9', C.rust)
  ),

  'chem-hess-cycle': () => svgWrap(560, 240, 'Hess Law state-function enthalpy cycle demonstrating path independence ΔH_total = ΔH1 + ΔH2',
    mbox(18, 22, 168, 54, [{ t: 'Initial Reactants (A)', size: 10, weight: 700, color: C.blue }, 'e.g., C(s) + O₂(g)'], '#eef4fa', C.blue) +
    arrow(192, 49, 366, 49, C.teal) + txt(279, 39, 'Direct Path: ΔH_total = ΔH₁ + ΔH₂', C.teal, 9.5, 'middle', 700) +
    mbox(372, 22, 170, 54, [{ t: 'Final Products (C)', size: 10, weight: 700, color: C.teal }, 'e.g., CO₂(g)'], '#e8f4ef', C.teal) +
    arrow(102, 78, 214, 126, C.amber) + txt(124, 114, 'Step 1 (ΔH₁)', C.amber, 9.2, 'end', 700) +
    mbox(218, 104, 148, 50, [{ t: 'Intermediate (B)', size: 9.8, weight: 700, color: C.purple }, 'CO(g) + ½O₂(g)'], '#f4effa', C.purple) +
    arrow(370, 126, 456, 78, C.amber) + txt(444, 114, 'Step 2 (ΔH₂)', C.amber, 9.2, 'start', 700) +
    mbox(14, 168, 532, 58, [
      { t: 'Hess’s Law Manipulation Rules · 盖斯定律配凑法则', size: 10, weight: 700, color: C.ink },
      'State Function! Reverse → flip ΔH sign; Multiply by n → multiply ΔH by n; Add equations → ADD ΔH!'
    ], '#fdf4e3', C.amber)
  ),

  // === UNIT 7: EQUILIBRIUM (FALL 2024 CED: 7.1-7.12) ===
  'chem-dynamic-eq': () => svgWrap(560, 250, 'Dynamic chemical equilibrium showing forward and reverse reaction rates becoming equal while concentrations remain constant (not necessarily equal)',
    axes(62, 34, 306, 174, 'Reaction Rate', 'Time (t)') +
    // Forward rate drops, reverse rate rises, meet at x=196, y=106
    `<path d="M66 52 Q122 104 196 106 H298" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M66 172 Q122 108 196 106 H298" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
    `<line x1="196" y1="40" x2="196" y2="174" stroke="${C.teal}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
    txt(110, 62, 'Rate_fwd', C.blue, 9.4, 'start', 700) +
    txt(106, 158, 'Rate_rev', C.rust, 9.4, 'start', 700) +
    txt(248, 96, 'Rate_fwd = Rate_rev', C.teal, 9.3, 'middle', 700) +
    txt(196, 190, 't_eq', C.teal, 9.4, 'middle', 700) +
    mbox(324, 22, 222, 198, [
      { t: 'Dynamic Equilibrium · 动态平衡铁律', size: 10, weight: 700, color: C.teal },
      '✓ Rate_forward = Rate_reverse > 0',
      '✓ Macroscopic [A], [B] CONSTANT',
      '✓ Both reactions keep running!',
      '✕ Concentrations are NOT',
      '  necessarily EQUAL ([R] ≠ [P])!',
      '• Occurs in a CLOSED system',
      '  at constant temperature T.'
    ], '#e8f4ef', C.teal)
  ),

  'chem-reversible-rates': () => svgWrap(560, 236, 'Reversible reaction direction governed by relative forward vs reverse rates before reaching equilibrium',
    mbox(14, 16, 170, 128, [
      { t: 'Rate_fwd > Rate_rev', size: 10.1, weight: 700, color: C.blue },
      'Net shift RIGHT (→)',
      '[Reactants] ↓',
      '[Products] ↑',
      '(Equivalent to Q < K)'
    ], '#eef4fa', C.blue) +
    mbox(195, 16, 170, 128, [
      { t: 'Rate_fwd = Rate_rev', size: 10.1, weight: 700, color: C.teal },
      'AT EQUILIBRIUM (⇌)',
      'No net change in',
      '[Reactants] or [Products]',
      '(Equivalent to Q = K)'
    ], '#e8f4ef', C.teal) +
    mbox(376, 16, 170, 128, [
      { t: 'Rate_rev > Rate_fwd', size: 10.1, weight: 700, color: C.rust },
      'Net shift LEFT (←)',
      '[Products] ↓',
      '[Reactants] ↑',
      '(Equivalent to Q > K)'
    ], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 62, [
      { t: 'Physical & Chemical Reversibility · 可逆性基础', size: 9.9, weight: 700, color: C.amber },
      'Applies to evaporation/condensation, salt dissolution/precipitation, weak acid ionization, and gas reactions.'
    ], '#fdf4e3', C.amber)
  ),

  'chem-q-vs-k-line': () => svgWrap(560, 240, 'Reaction quotient Q vs Equilibrium constant K number line predicting shift direction and pure solid/liquid omission rule',
    txt(280, 20, 'Comparing Q vs K (Alphabetical Arrow Trick!) · 反应商 Q 与 K 判别', C.ink, 11, 'middle', 700) +
    `<line x1="48" y1="68" x2="512" y2="68" stroke="${C.ink}" stroke-width="2.4"/>` +
    `<circle cx="280" cy="68" r="7" fill="${C.teal}"/>` +
    txt(280, 52, 'K (Equilibrium)', C.teal, 10.2, 'middle', 700) +
    `<circle cx="132" cy="68" r="6" fill="${C.blue}"/>` +
    arrow(144, 68, 264, 68, C.blue) +
    txt(132, 52, 'Q < K', C.blue, 10.2, 'middle', 700) +
    txt(204, 88, 'Shifts RIGHT (→)', C.blue, 9.5, 'middle', 700) +
    `<circle cx="428" cy="68" r="6" fill="${C.rust}"/>` +
    arrow(416, 68, 296, 68, C.rust) +
    txt(428, 52, 'Q > K', C.rust, 10.2, 'middle', 700) +
    txt(356, 88, 'Shifts LEFT (←)', C.rust, 9.5, 'middle', 700) +
    mbox(14, 108, 260, 116, [
      { t: 'Law of Mass Action · 质量作用表达式', size: 10, weight: 700, color: C.blue },
      'aA(g) + bB(g) ⇌ cC(g) + dD(g)',
      'K_c = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)',
      'K_p = (P_Cᶜ · P_Dᵈ) / (P_Aᵃ · P_Bᵇ)',
      'K is unitless & depends ONLY on T!'
    ], '#eef4fa', C.blue) +
    mbox(286, 108, 260, 116, [
      { t: 'Heterogeneous Rule · 纯固纯液不写入！', size: 10, weight: 700, color: C.rust },
      'OMIT pure solids (s) & pure liquids (l)!',
      'Include ONLY gases (g) and aqueous (aq)!',
      'Ex: CaCO₃(s) ⇌ CaO(s) + CO₂(g)',
      '    ⇒  K_p = P_CO₂   (NO solids!)'
    ], '#fbeee9', C.rust)
  ),

  'chem-calc-k-ice': () => svgWrap(560, 238, 'ICE table setup to calculate K from initial concentrations and one known equilibrium measurement',
    txt(280, 19, 'Calculating K via ICE Table · 用 ICE 表求解平衡常数', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 116, [
      { t: 'I · Initial 初始值', size: 10, weight: 700, color: C.blue },
      'Enter Molarity [M] or',
      'Partial Pressure (atm)',
      '(Convert moles ÷ V_L!)',
      'Zero if not added initially'
    ], '#eef4fa', C.blue) +
    arrow(186, 92, 194, 92, C.amber) +
    mbox(196, 34, 170, 116, [
      { t: 'C · Change 变化量', size: 10, weight: 700, color: C.amber },
      'Use BALANCED coeffs!',
      'Reactants: −a·x',
      'Products: +c·x',
      'Solve x from 1 given eq val'
    ], '#fdf4e3', C.amber) +
    arrow(368, 92, 376, 92, C.teal) +
    mbox(378, 34, 168, 116, [
      { t: 'E · Equilibrium 平衡', size: 10, weight: 700, color: C.teal },
      'E = I + C for all species',
      'Plug E values into K_c/K_p',
      'Watch exponents (a,b,c,d)!',
      'No units on final K!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 164, 532, 58, [
      { t: 'Critical Mistake Check · 常见失分点', size: 9.9, weight: 700, color: C.rust },
      'NEVER plug raw moles into K_c without dividing by container Volume (L) first! (Unless Δn_gas = 0 and V cancels.)'
    ], '#fbeee9', C.rust)
  ),

  'chem-k-magnitude': () => svgWrap(560, 234, 'Scale of equilibrium constant K showing reactant-favored K << 1 vs intermediate K ≈ 1 vs product-favored K >> 1',
    txt(280, 20, 'Magnitude of K & Equilibrium Extent · K 的数量级含义', C.ink, 11, 'middle', 700) +
    mbox(14, 38, 170, 118, [
      { t: 'K << 1 (e.g. 10⁻⁸)', size: 10.2, weight: 700, color: C.rust },
      'REACTANT-FAVORED',
      'Mostly reactants at eq.',
      'Barely proceeds forward',
      '(Weak acids, low Ksp)'
    ], '#fbeee9', C.rust) +
    mbox(195, 38, 170, 118, [
      { t: 'K ≈ 1 (0.01 to 100)', size: 10.2, weight: 700, color: C.amber },
      'COMPARABLE MIXTURE',
      'Significant amounts of',
      'BOTH reactants and',
      'products at equilibrium'
    ], '#fdf4e3', C.amber) +
    mbox(376, 38, 170, 118, [
      { t: 'K >> 1 (e.g. 10⁺⁸)', size: 10.2, weight: 700, color: C.teal },
      'PRODUCT-FAVORED',
      'Goes nearly to completion',
      'Mostly products at eq.',
      '(Strong acid + strong base)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 170, 532, 48, [
      { t: 'K Tells EXTENT (Thermodynamics), NOT SPEED (Kinetics)! Large K can still be super slow if Ea is huge.', size: 9.2, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'chem-k-manipulations': () => svgWrap(560, 236, 'Algebraic properties of K contrasted side-by-side with Hess Law rules for ΔH',
    txt(280, 19, 'Manipulating K vs Manipulating ΔH · K 与 ΔH 运算法则对比', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 126, [
      { t: '1. Reverse Reaction', size: 10, weight: 700, color: C.blue },
      'K_rev = 1 / K',
      '(Reciprocal 取倒数!)',
      'vs ΔH: flip sign (−ΔH)'
    ], '#eef4fa', C.blue) +
    mbox(195, 34, 170, 126, [
      { t: '2. Multiply by n', size: 10, weight: 700, color: C.purple },
      'K_new = Kⁿ',
      '(Raise to POWER n!)',
      'Half eq → √K = K^(1/2)'
    ], '#f4effa', C.purple) +
    mbox(376, 34, 170, 126, [
      { t: '3. Add 2 Equations', size: 10, weight: 700, color: C.teal },
      'K_overall = K₁ × K₂',
      '(MULTIPLY K values!)',
      'vs ΔH: ADD ΔH₁ + ΔH₂'
    ], '#e8f4ef', C.teal) +
    mbox(14, 174, 532, 48, [
      { t: 'Why? Because ΔG° = −RT ln K — adding logs (ΔG°) corresponds to MULTIPLYING equilibrium constants (K)!', size: 9.2, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'chem-ice-table-solve': () => svgWrap(560, 240, 'Solving equilibrium concentrations from K using ICE table, perfect squares, and the 5% small-x approximation',
    mbox(14, 14, 260, 124, [
      { t: 'Method A: Perfect Square · 完全平方', size: 10, weight: 700, color: C.blue },
      'When K = (2x)² / (0.50 − x)²:',
      'Take √ of BOTH sides immediately!',
      'Avoids quadratic formula completely!'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 124, [
      { t: 'Method B: 5% Small-x Rule · 5% 近似法', size: 10, weight: 700, color: C.teal },
      'When K is VERY SMALL (< 10⁻⁴ × [I]):',
      'Approximate ([I] − x) ≈ [I] to solve x fast!',
      'Check validity: (x / [I]) × 100% < 5% ✓'
    ], '#e8f4ef', C.teal) +
    mbox(14, 152, 532, 74, [
      { t: 'Always Check Direction FIRST via Q vs K! · 先判断正逆再设 x', size: 10, weight: 700, color: C.rust },
      'If reactants & products both start present, check Q vs K first! If Q > K, products lose (−x) & reactants gain (+x).'
    ], '#fbeee9', C.rust)
  ),

  'chem-eq-particulate': () => svgWrap(560, 250, 'Concentration vs Time graph showing equilibrium establishment and disturbance spike followed by Le Chatelier re-equilibration',
    axes(62, 34, 336, 178, 'Concentration [M]', 'Time (t)') +
    // Flat eq -> spike in [A] at x=186 -> decays partially while [B] rises -> new flat eq
    `<path d="M68 122 H186 V54 C216 86, 254 96, 328 96" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    `<path d="M68 148 H186 C214 146, 252 124, 328 124" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
    `<line x1="186" y1="40" x2="186" y2="178" stroke="${C.rust}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    txt(186, 34, 'Add A (Spike!)', C.rust, 9.2, 'middle', 700) +
    txt(328, 78, '[A] ends HIGHER than before', C.blue, 9, 'end', 700) +
    txt(324, 140, '[B] rises smoothly', C.teal, 9, 'end', 700) +
    mbox(352, 22, 194, 198, [
      { t: 'Reading Stress Graphs · 读图判扰动', size: 9.9, weight: 700, color: C.ink },
      '1. Vertical SPIKE in ONE line:',
      '   Added/removed that species!',
      '2. Vertical JUMP in ALL gases:',
      '   Volume compressed (P ↑)!',
      '3. NO vertical jump (smooth):',
      '   TEMPERATURE changed!',
      '   (ONLY T changes K!)',
      '4. System PARTIALLY offsets:',
      '   [A]_new > [A]_original!'
    ], '#f4f6f8', C.slate)
  ),

  'chem-le-chatelier-grid': () => svgWrap(560, 250, 'Le Chatelier Principle response matrix for concentration, pressure/volume, temperature, inert gas, and catalyst stresses',
    txt(280, 18, 'Le Châtelier’s Principle Stress Matrix · 勒夏特列原理速查', C.ink, 11, 'middle', 700) +
    mbox(14, 30, 260, 96, [
      { t: 'Concentration & Volume/Pressure', size: 10, weight: 700, color: C.blue },
      '• Add (g)/(aq) species → Shifts AWAY to consume it',
      '• Add pure solid (s) / liquid (l) → NO SHIFT!',
      '• V ↓ (P ↑) → Shifts toward FEWER moles of GAS!'
    ], '#eef4fa', C.blue) +
    mbox(286, 30, 260, 96, [
      { t: 'Temperature (ONLY Stress Changing K!)', size: 10, weight: 700, color: C.rust },
      '• Endo (ΔH>0): Heat on left → T↑ shifts →, K↑',
      '• Exo (ΔH<0): Heat on right → T↑ shifts ←, K↓',
      '• Cooling (T ↓) shifts toward exothermic side!'
    ], '#fbeee9', C.rust) +
    mbox(14, 138, 260, 96, [
      { t: 'Catalyst & Inert Gas at Constant V', size: 10, weight: 700, color: C.teal },
      '• Catalyst: NO shift in eq; reaches eq FASTER!',
      '• Inert gas (He/Ar) at constant V: Partial pressures',
      '  of reacting gases unchanged → NO SHIFT!'
    ], '#e8f4ef', C.teal) +
    mbox(286, 138, 260, 96, [
      { t: 'Dilution (Adding Water to Aqueous Eq.)', size: 10, weight: 700, color: C.purple },
      'All aqueous [M] drop (like increasing volume V ↑)',
      '→ Shifts toward side with MORE aqueous particles!',
      'Always verify mathematically using Q vs K!'
    ], '#f4effa', C.purple)
  ),

  'chem-q-shift-predict': () => svgWrap(560, 236, 'Quantitative Q vs K justification protocol required by AP Chemistry FRQ rubrics for equilibrium shifts',
    txt(280, 19, 'AP FRQ Gold-Standard Q vs K Justification · Q 与 K 精准论证', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 168, 102, [
      { t: '1. Write Q Formula', size: 10, weight: 700, color: C.blue },
      'Identify numerator',
      '(products) & denom.',
      '(reactants) powers'
    ], '#eef4fa', C.blue) +
    arrow(184, 85, 194, 85, C.amber) +
    mbox(196, 34, 170, 102, [
      { t: '2. Compute New Q', size: 10, weight: 700, color: C.amber },
      'Ex: V halved → all',
      'P double (×2)',
      'Check if Q > K or Q < K'
    ], '#fdf4e3', C.amber) +
    arrow(368, 85, 378, 85, C.teal) +
    mbox(380, 34, 166, 102, [
      { t: '3. State Direction', size: 10, weight: 700, color: C.teal },
      'Q < K → Forward (→)',
      'Q > K → Reverse (←)',
      'until Q = K again!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 150, 532, 70, [
      { t: 'Why Q vs K Beats Vague Hand-Waving · 阅卷加分要点', size: 9.9, weight: 700, color: C.purple },
      'Stating "halving V makes Q = ½K < K, so the reaction proceeds forward until Q = K" earns full credit every time!'
    ], '#f4effa', C.purple)
  ),

  'chem-ksp-solubility': () => svgWrap(560, 242, 'Solubility product Ksp expressions for 1:1, 1:2, and 1:3 salts and Qsp vs Ksp precipitation criterion',
    mbox(14, 14, 260, 130, [
      { t: 'Ksp ↔ Molar Solubility (s) · 溶度积换算', size: 10, weight: 700, color: C.blue },
      '• 1:1 Salt (AgCl):  Ksp = s²',
      '• 1:2 Salt (PbI₂):  Ksp = (s)(2s)² = 4s³ ★',
      '• 1:3 Salt (Fe(OH)₃):  Ksp = (s)(3s)³ = 27s⁴',
      'NEVER compare Ksp directly unless salts',
      'have the SAME ion stoichiometry!'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 130, [
      { t: 'Precipitation Test (Qsp vs Ksp) · 沉淀判别', size: 10, weight: 700, color: C.rust },
      '1. Calculate diluted ion [M] after mixing V_tot!',
      '2. Compute Qsp = [M⁺]ᵃ[X⁻]ᵇ',
      '• Qsp > Ksp → PRECIPITATE forms (Supersat.)',
      '• Qsp = Ksp → Saturated (at equilibrium)',
      '• Qsp < Ksp → No precipitate (Unsaturated)'
    ], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 68, [
      { t: 'Pure Solid Trap · 固体过量陷阱', size: 9.9, weight: 700, color: C.amber },
      'Adding extra undissolved solid AgCl(s) to a saturated solution does NOT change [Ag⁺], [Cl⁻], or Ksp!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-common-ion': () => svgWrap(560, 236, 'Common-ion effect suppressing molar solubility of sparingly soluble salts without altering Ksp',
    mbox(14, 16, 258, 126, [
      { t: 'Pure Water · 纯水溶解', size: 10.1, weight: 700, color: C.blue },
      'AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)',
      'Initial [Ag⁺]=0, [Cl⁻]=0',
      'Ksp = s² = 1.8×10⁻¹⁰',
      's = 1.34×10⁻⁵ M'
    ], '#eef4fa', C.blue) +
    arrow(274, 79, 286, 79, C.rust) +
    mbox(288, 16, 258, 126, [
      { t: 'In 0.10 M NaCl (Common Ion Cl⁻)', size: 10.1, weight: 700, color: C.rust },
      'Initial [Cl⁻] = 0.10 M (Q > K → Shift LEFT)',
      'Ksp = (s)(0.10 + s) ≈ 0.10·s',
      's_new = 1.8×10⁻⁹ M (7,000× LESS soluble!)',
      '★ Ksp itself stays UNCHANGED (same T)!'
    ], '#fbeee9', C.rust) +
    mbox(14, 156, 532, 64, [
      { t: 'Key Conceptual Distinction · 核心概念辨析', size: 9.9, weight: 700, color: C.teal },
      'Common ion DECREASES molar solubility (s ↓), while Ksp stays CONSTANT at constant temperature T!'
    ], '#e8f4ef', C.teal)
  ),

  // === UNIT 8: ACIDS AND BASES (FALL 2024 CED: 8.1-8.11) ===
  'chem-kw-ph-scale': () => svgWrap(560, 240, 'Water autoionization Kw = [H3O+][OH-], pH-pOH square conversions, and endothermic temperature effect on neutral pH',
    mbox(14, 14, 260, 128, [
      { t: 'pH / pOH Conversion Box (25°C)', size: 10.1, weight: 700, color: C.blue },
      'Kw = [H₃O⁺][OH⁻] = 1.0×10⁻¹⁴ (at 25°C)',
      'pH = −log[H₃O⁺]   |   [H₃O⁺] = 10^(−pH)',
      'pOH = −log[OH⁻]  |   pH + pOH = 14.00',
      'Each 1 pH unit = 10× change in [H₃O⁺]!'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 128, [
      { t: 'Temperature Effect on Pure Water ★', size: 10.1, weight: 700, color: C.rust },
      '2 H₂O + Heat ⇌ H₃O⁺ + OH⁻  (ENDOTHERMIC!)',
      'At T > 25°C: Kw ↑ → [H₃O⁺] = [OH⁻] > 10⁻⁷',
      '⇒ Neutral pH DROPS below 7 (e.g. 6.5)!',
      'Still NEUTRAL because [H₃O⁺] = [OH⁻]!'
    ], '#fbeee9', C.rust) +
    mbox(14, 156, 532, 68, [
      { t: 'Significant Figures Rule for Logs · 对数有效数字规则', size: 9.9, weight: 700, color: C.amber },
      'Only digits AFTER the decimal point in pH count as sig figs! ([H⁺] = 2.5×10⁻³ M [2 sf] → pH = 2.60 [2 decimals]!)'
    ], '#fdf4e3', C.amber)
  ),

  'chem-strong-acid-base': () => svgWrap(560, 236, 'Six strong acids and strong hydroxides showing 100% dissociation stoichiometry and Group 2 2x OH- trap',
    mbox(14, 16, 258, 126, [
      { t: '6 Strong Acids (100% Ionized)', size: 10.1, weight: 700, color: C.rust },
      'HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (1st H⁺)',
      '[H₃O⁺] = [Strong Acid]₀ (No ICE table!)',
      'Negligible conjugate bases (Cl⁻, NO₃⁻)',
      'Watch: HF is a WEAK acid!'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 126, [
      { t: 'Strong Bases (100% Dissociated)', size: 10.1, weight: 700, color: C.blue },
      'Group 1 OH⁻: LiOH, NaOH, KOH',
      'Heavy Group 2: Ca(OH)₂, Sr(OH)₂, Ba(OH)₂',
      'TRAP: 0.05 M Ba(OH)₂ → [OH⁻] = 0.10 M (×2)!',
      'pOH = −log[OH⁻]  →  pH = 14 − pOH'
    ], '#eef4fa', C.blue) +
    mbox(14, 156, 532, 64, [
      { t: 'Neutralization Excess Rule · 强酸强碱混合计算', size: 9.9, weight: 700, color: C.teal },
      'Find moles H⁺ & OH⁻ → Subtract smaller from larger → Divide excess moles by TOTAL V (L) → pH!'
    ], '#e8f4ef', C.teal)
  ),

  'chem-weak-acid-ice': () => svgWrap(560, 240, 'Weak acid Ka and weak base Kb equilibrium ICE calculation, Ka x Kb = Kw, and percent ionization',
    mbox(14, 14, 260, 128, [
      { t: 'Weak Acid HA ⇌ H₃O⁺ + A⁻', size: 10.1, weight: 700, color: C.rust },
      'Ka = x² / ([HA]₀ − x)  ≈  x² / [HA]₀',
      'x = [H₃O⁺] = √(Ka · [HA]₀)',
      '% Ionization = (x / [HA]₀) × 100%',
      'Diluting weak acid → % Ionization INCREASES!'
    ], '#fbeee9', C.rust) +
    mbox(286, 14, 260, 128, [
      { t: 'Weak Base B + H₂O ⇌ HB⁺ + OH⁻', size: 10.1, weight: 700, color: C.blue },
      'Kb = x² / ([B]₀ − x)  ≈  x² / [B]₀',
      'x = [OH⁻] = √(Kb · [B]₀) → pOH → pH!',
      'Conjugate Link (25°C):  Ka · Kb = Kw = 10⁻¹⁴',
      'Stronger Acid (Ka ↑) ⇔ Weaker Conj. Base (Kb ↓)'
    ], '#eef4fa', C.blue) +
    mbox(14, 156, 532, 68, [
      { t: 'Most Frequent AP Mistake · 弱碱求 pH 经典陷阱', size: 9.9, weight: 700, color: C.amber },
      'For weak base B (e.g. NH₃), x = [OH⁻], so −log(x) gives pOH — ALWAYS subtract from 14.00 to get pH!'
    ], '#fdf4e3', C.amber)
  ),

  'chem-acid-base-rxn-types': () => svgWrap(560, 242, 'Four acid-base mixing outcomes determining final pH: excess strong, buffer, conjugate salt hydrolysis, and neutral salt',
    txt(280, 18, 'Acid-Base Mixing Outcomes (Use BCA Moles First!) · 酸碱混合判别', C.ink, 10.8, 'middle', 700) +
    mbox(14, 30, 260, 96, [
      { t: '1. Strong Acid + Strong Base', size: 10, weight: 700, color: C.teal },
      'Equal moles → Neutral salt (NaCl), pH = 7.00',
      'Excess H⁺ or OH⁻ → Divide leftover mol by V_tot'
    ], '#e8f4ef', C.teal) +
    mbox(286, 30, 260, 96, [
      { t: '2. Weak Acid + Limiting Strong Base', size: 10, weight: 700, color: C.purple },
      'Leftover HA + Created A⁻ → BUFFER SOLUTION!',
      'Use Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA])'
    ], '#f4effa', C.purple) +
    mbox(14, 138, 260, 92, [
      { t: '3. Weak Acid + Equal Strong Base (Eq. Pt)', size: 9.8, weight: 700, color: C.blue },
      'Only conjugate base A⁻ remains (hydrolyzes H₂O)!',
      'A⁻ + H₂O ⇌ HA + OH⁻ → Use Kb = Kw/Ka ⇒ pH > 7!'
    ], '#eef4fa', C.blue) +
    mbox(286, 138, 260, 92, [
      { t: '4. Weak Base + Equal Strong Acid (Eq. Pt)', size: 9.8, weight: 700, color: C.rust },
      'Only conjugate acid BH⁺ remains (donates H⁺)!',
      'BH⁺ + H₂O ⇌ B + H₃O⁺ → Use Ka = Kw/Kb ⇒ pH < 7!'
    ], '#fbeee9', C.rust)
  ),

  'chem-titration-curves': () => svgWrap(560, 256, 'Weak acid titrated with strong base pH curve marking initial pH, buffer zone, half-equivalence point (pH=pKa), and basic equivalence point (pH>7)',
    axes(58, 34, 348, 182, 'pH', 'Volume Strong Base Added (mL)') +
    // pH 0..14 -> y=182..42 (10px/pH unit). pH=3 -> y=152; pKa=4.7 -> y=135; Eq at V=20 (x=218), pH=8.8 -> y=94; plateau pH=12.5 -> y=57
    `<line x1="58" y1="112" x2="344" y2="112" stroke="${C.grid}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    txt(52, 116, '7', C.muted, 9.4, 'end') + txt(52, 182, '0', C.muted, 9.2, 'end') + txt(52, 46, '14', C.muted, 9.2, 'end') +
    `<path d="M62 152 C92 140, 128 136, 168 132 C196 128, 210 116, 218 94 C226 68, 248 60, 338 56" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    `<path d="M58 135 H140 V182" fill="none" stroke="${C.teal}" stroke-width="1.2" stroke-dasharray="3 3"/>` +
    `<path d="M58 94 H218 V182" fill="none" stroke="${C.rust}" stroke-width="1.2" stroke-dasharray="3 3"/>` +
    pt(140, 135, '½-Eq: pH=pKa', 0, -11, C.teal, 'middle') +
    pt(218, 94, 'Eq. Pt (pH>7)', 10, 4, C.rust) +
    txt(140, 196, '½ V_eq', C.teal, 9.2, 'middle', 700) +
    txt(218, 196, 'V_eq', C.rust, 9.2, 'middle', 700) +
    mbox(362, 22, 184, 200, [
      { t: '4 Key Points on Weak Acid Curve', size: 9.7, weight: 700, color: C.blue },
      '1. Initial: Weak acid ICE (pH≈3)',
      '2. Buffer Zone: Flat middle',
      '   At ½ V_eq: [HA]=[A⁻]',
      '   ⇒ pH = pKa ★ (Instant Ka!)',
      '3. Equivalence Point (Steep):',
      '   Only A⁻ left → pH > 7!',
      '4. Past Eq: Excess OH⁻ (pH>12)',
      '• Indicator: Choose pKa_ind',
      '  closest to Eq. Point pH!'
    ], '#eef4fa', C.blue)
  ),

  'chem-acid-strength-struct': () => svgWrap(560, 240, 'Molecular structure determinants of acid strength: binary acid bond strength down group, electronegativity across period, and oxyacid extra oxygens',
    txt(280, 19, 'Molecular Structure & Acid Strength · 分子结构决定酸性强弱', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 126, [
      { t: 'Binary: Down a Group', size: 10, weight: 700, color: C.blue },
      'HF < HCl < HBr < HI',
      'Larger atom → Longer,',
      'WEAKER H–X bond →',
      'Easier H⁺ release!'
    ], '#eef4fa', C.blue) +
    mbox(195, 34, 170, 126, [
      { t: 'Oxyacids: More O Atoms', size: 10, weight: 700, color: C.rust },
      'HClO < HClO₂ < HClO₃ < HClO₄',
      'More electronegative O',
      'atoms pull e⁻ density →',
      'Polarizes O–H & stabilizes A⁻'
    ], '#fbeee9', C.rust) +
    mbox(376, 34, 170, 126, [
      { t: 'Same # O: Central EN ↑', size: 10, weight: 700, color: C.teal },
      'HOI < HOBr < HOCl',
      'Higher EN central atom',
      '(Cl > Br > I) weakens',
      'O–H bond → Stronger acid!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 174, 532, 50, [
      { t: 'Carboxylic Acids (–COOH): Resonance stabilizes –COO⁻; nearby –F/–Cl inductive pull raises Ka!', size: 9, weight: 650, color: C.purple }
    ], '#f4effa', C.purple)
  ),

  'chem-ph-pka-species': () => svgWrap(560, 232, 'pH vs pKa dominance number line determining protonated HA vs deprotonated A- species and indicator color',
    txt(280, 20, 'Comparing Solution pH to pKa: Dominant Species · 优势型体判别', C.ink, 11, 'middle', 700) +
    `<line x1="44" y1="68" x2="516" y2="68" stroke="${C.ink}" stroke-width="2.6"/>` +
    `<circle cx="280" cy="68" r="7" fill="${C.purple}"/>` +
    txt(280, 50, 'pH = pKa', C.purple, 10.4, 'middle', 700) +
    txt(280, 90, '[HA] = [A⁻] (50% / 50%)', C.purple, 9.6, 'middle', 700) +
    mbox(14, 106, 250, 108, [
      { t: 'pH < pKa (More Acidic)', size: 10.2, weight: 700, color: C.rust },
      'Abundant H⁺ keeps species PROTONATED',
      '⇒ [HA] > [A⁻]  (Acid form dominates!)',
      'Indicator shows its ACID color (HIn)'
    ], '#fbeee9', C.rust) +
    mbox(296, 106, 250, 108, [
      { t: 'pH > pKa (More Basic)', size: 10.2, weight: 700, color: C.blue },
      'Low H⁺ strips proton off acid',
      '⇒ [A⁻] > [HA]  (Conjugate base dominates!)',
      'Indicator shows its BASE color (In⁻)'
    ], '#eef4fa', C.blue)
  ),

  'chem-buffer-action': () => svgWrap(560, 240, 'Buffer system resisting pH change by neutralizing added strong acid with conjugate base A- and added strong base with weak acid HA',
    txt(280, 19, 'How a Buffer Resists pH Changes · 缓冲溶液抗酸碱机制', C.ink, 11, 'middle', 700) +
    mbox(184, 34, 192, 62, [
      { t: 'Buffer Mixture (Weak Pair)', size: 10.2, weight: 700, color: C.purple },
      'Significant [HA] + [A⁻] together',
      '(Ratio 0.1 ≤ [A⁻]/[HA] ≤ 10)'
    ], '#f4effa', C.purple) +
    arrow(180, 66, 140, 108, C.rust) + arrow(380, 66, 420, 108, C.blue) +
    mbox(14, 112, 256, 112, [
      { t: 'Add Strong Acid (+H₃O⁺)', size: 10.1, weight: 700, color: C.rust },
      'A⁻ neutralizes H₃O⁺ completely:',
      'H₃O⁺ + A⁻ → HA + H₂O',
      '[A⁻] ↓ slightly, [HA] ↑ slightly',
      '⇒ pH drops ONLY slightly!'
    ], '#fbeee9', C.rust) +
    mbox(290, 112, 256, 112, [
      { t: 'Add Strong Base (+OH⁻)', size: 10.1, weight: 700, color: C.blue },
      'HA neutralizes OH⁻ completely:',
      'OH⁻ + HA → A⁻ + H₂O',
      '[HA] ↓ slightly, [A⁻] ↑ slightly',
      '⇒ pH rises ONLY slightly!'
    ], '#eef4fa', C.blue)
  ),

  'chem-henderson-hasselbalch': () => svgWrap(560, 236, 'Henderson-Hasselbalch equation pH = pKa + log([A-]/[HA]) and dilution invariance property',
    mbox(14, 16, 532, 72, [
      { t: 'Henderson-Hasselbalch Equation · 缓冲 pH 核心方程', size: 10.2, weight: 700, color: C.purple },
      'pH = pKa + log( [A⁻] / [HA] )   =   pKa + log( moles A⁻ / moles HA )',
      'Because V_total cancels in the ratio, you can plug MOLES directly after a BCA table!'
    ], '#f4effa', C.purple) +
    mbox(14, 102, 260, 118, [
      { t: 'Designing a Target pH Buffer', size: 10, weight: 700, color: C.teal },
      '1. Pick weak acid with pKa ≈ target pH',
      '   (Effective range: pKa ± 1.0)',
      '2. Adjust [A⁻]/[HA] ratio to fine-tune:',
      '   [A⁻] > [HA] → pH > pKa!'
    ], '#e8f4ef', C.teal) +
    mbox(286, 102, 260, 118, [
      { t: 'Dilution Effect on a Buffer ★', size: 10, weight: 700, color: C.amber },
      'Adding pure water dilutes [A⁻] and [HA]',
      'by the SAME factor → Ratio UNCHANGED!',
      '⇒ Buffer pH STAYS CONSTANT on dilution',
      '(but buffer capacity DECREASES!).'
    ], '#fdf4e3', C.amber)
  ),

  'chem-buffer-capacity': () => svgWrap(560, 234, 'Comparing buffer capacity between concentrated 1.0 M vs dilute 0.1 M buffers at the same pH',
    mbox(14, 16, 258, 130, [
      { t: 'Low-Capacity Buffer (0.10 M / 0.10 M)', size: 10, weight: 700, color: C.amber },
      'pH = pKa + log(0.10/0.10) = pKa',
      'Same initial pH!',
      'Small moles of HA & A⁻ → Exhausted',
      'quickly if strong acid/base is added.'
    ], '#fdf4e3', C.amber) +
    mbox(288, 16, 258, 130, [
      { t: 'High-Capacity Buffer (1.0 M / 1.0 M)', size: 10, weight: 700, color: C.teal },
      'pH = pKa + log(1.0/1.0) = pKa',
      'Same initial pH, 10× HIGHER CAPACITY!',
      'Neutralizes 10× more added H⁺ or OH⁻',
      'before pH shifts sharply!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 160, 532, 58, [
      { t: 'Two Keys to Max Buffer Capacity · 缓冲容量两要素', size: 9.9, weight: 700, color: C.blue },
      '1. HIGHER concentrations of [HA] and [A⁻]  |  2. Ratio [A⁻]/[HA] ≈ 1:1 (balances resistance to BOTH acid & base).'
    ], '#eef4fa', C.blue)
  ),

  'chem-ph-solubility': () => svgWrap(560, 236, 'Fall 2024 CED Topic 8.11 showing pH effect on solubility of salts with basic anions vs neutral strong-acid anions',
    mbox(14, 16, 258, 130, [
      { t: 'Basic Anion Salt (e.g., CaCO₃, Mg(OH)₂, CaF₂)', size: 9.8, weight: 700, color: C.teal },
      'Anion is conjugate base of a WEAK acid!',
      'Lowering pH (Add H⁺) consumes OH⁻/CO₃²⁻/F⁻',
      '→ Qsp < Ksp → Equilibrium shifts RIGHT!',
      '★ Solubility INCREASES in acidic solution!'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 130, [
      { t: 'Neutral Anion Salt (e.g., AgCl, AgBr, AgI)', size: 9.8, weight: 700, color: C.slate },
      'Anion is conjugate base of a STRONG acid!',
      'Cl⁻, Br⁻, I⁻ do NOT react with added H⁺',
      '→ [Cl⁻] unaffected → Qsp = Ksp',
      '★ Solubility is UNAFFECTED by lowering pH!'
    ], '#f4f6f8', C.slate) +
    mbox(14, 160, 532, 60, [
      { t: 'Fall 2024 CED Topic 8.11 (Moved from old 7.13) · 酸碱与溶解度联动', size: 9.8, weight: 700, color: C.purple },
      'Always test whether the salt’s anion is a weak base (F⁻, CO₃²⁻, PO₄³⁻, OH⁻, S²⁻, C₂O₄²⁻) — if yes, Acid ↑ Solubility!'
    ], '#f4effa', C.purple)
  ),

  // === UNIT 9: THERMODYNAMICS & ELECTROCHEMISTRY (FALL 2024 CED: 9.1-9.11) ===
  'chem-entropy-microstates': () => svgWrap(560, 236, 'Entropy S as dispersal of matter and energy across microstates increasing from solid to liquid to gas and with higher temperature or volume',
    txt(280, 19, 'Entropy (S): Dispersal of Matter & Energy · 熵与微观状态数', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 114, [{ t: 'Phase Order', size: 10, weight: 700, color: C.blue }, 'S(solid) < S(liquid)', '<< S(gas) ★', 'Huge jump on', 'vaporization!'], '#eef4fa', C.blue) +
    mbox(195, 34, 170, 114, [{ t: 'Gas Moles (Δn_gas)', size: 10, weight: 700, color: C.teal }, 'More gas molecules', 'produced (Δn_gas > 0)', '⇒ ΔS > 0', '(Strongest predictor!)'], '#e8f4ef', C.teal) +
    mbox(376, 34, 170, 114, [{ t: 'Temp, Vol & Complexity', size: 10, weight: 700, color: C.purple }, 'T ↑ → More KE states', 'V ↑ (gas) → More pos.', 'Larger/more complex', 'molecules → Higher S°'], '#f4effa', C.purple) +
    mbox(14, 162, 532, 58, [
      { t: 'AP FRQ Phrasing Tip · 避免模糊用词', size: 9.9, weight: 700, color: C.amber },
      'Use "greater dispersal of matter/energy" or "more microstates" rather than vague "messier/more chaos."'
    ], '#fdf4e3', C.amber)
  ),

  'chem-delta-s-calc': () => svgWrap(560, 232, 'Standard entropy change ΔS°_rxn = Σ nS°(Products) − Σ mS°(Reactants) with J/(mol·K) unit warning',
    mbox(14, 16, 532, 74, [
      { t: 'Standard Reaction Entropy Change · 标准反应熵变', size: 10.2, weight: 700, color: C.teal },
      'ΔS°_rxn = Σ n · S°(Products)  −  Σ m · S°(Reactants)',
      'Unlike ΔH°_f, ALL elements at 298 K have S° > 0 (Third Law: S = 0 ONLY for perfect crystal at 0 K)!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 104, 532, 112, [
      { t: 'THE #1 AP THERMODYNAMICS UNIT TRAP! · kJ 与 J 单位陷阱', size: 10.2, weight: 700, color: C.rust },
      '• ΔH° and ΔG° are tabulated in kJ / mol_rxn',
      '• ΔS° is tabulated in J / (mol_rxn · K) — 1,000× SMALLER unit!',
      '• BEFORE plugging into ΔG° = ΔH° − TΔS°, ALWAYS divide ΔS° by 1,000 (J → kJ) and convert T to KELVIN!'
    ], '#fbeee9', C.rust)
  ),

  'chem-gibbs-signs': () => svgWrap(560, 250, '2x2 Gibbs free energy sign matrix of ΔH and ΔS determining thermodynamic favorability across temperatures',
    txt(316, 18, 'Entropy Change (ΔS°)', C.teal, 10.8, 'middle', 700) +
    txt(214, 38, 'ΔS° > 0 (Favorable)', C.teal, 9.8, 'middle', 700) +
    txt(430, 38, 'ΔS° < 0 (Unfavorable)', C.rust, 9.8, 'middle', 700) +
    txt(58, 92, 'ΔH° < 0', C.teal, 10, 'middle', 700) + txt(58, 106, '(Exothermic)', C.teal, 9.1, 'middle') +
    txt(58, 176, 'ΔH° > 0', C.rust, 10, 'middle', 700) + txt(58, 190, '(Endothermic)', C.rust, 9.1, 'middle') +
    mbox(112, 48, 206, 76, [
      { t: 'ΔG° < 0 AT ALL T', size: 10.2, weight: 700, color: C.teal },
      'ALWAYS Thermodynamically',
      'Favorable (Both drive!)'
    ], '#e8f4ef', C.teal) +
    mbox(328, 48, 214, 76, [
      { t: 'Favorable at LOW T', size: 10.2, weight: 700, color: C.blue },
      'Enthalpy-driven (|ΔH| > |TΔS|)',
      'Flips at T = ΔH° / ΔS°'
    ], '#eef4fa', C.blue) +
    mbox(112, 134, 206, 76, [
      { t: 'Favorable at HIGH T', size: 10.2, weight: 700, color: C.amber },
      'Entropy-driven (TΔS > ΔH)',
      'Flips at T = ΔH° / ΔS°'
    ], '#fdf4e3', C.amber) +
    mbox(328, 134, 214, 76, [
      { t: 'ΔG° > 0 AT ALL T', size: 10.2, weight: 700, color: C.rust },
      'NEVER Favorable on its own',
      '(Needs external work/coupling)'
    ], '#fbeee9', C.rust) +
    txt(280, 234, 'ΔG° = ΔH° − TΔS°   |   AP CED Term: Use "Thermodynamically Favorable" (ΔG° < 0)!', C.ink, 9.4, 'middle', 700)
  ),

  'chem-thermo-vs-kinetic': () => svgWrap(560, 240, 'Thermodynamic favorability (ΔG° < 0) vs Kinetic control (high activation barrier Ea causing negligible reaction rate)',
    mbox(14, 16, 258, 128, [
      { t: 'Thermodynamically Favorable (ΔG° < 0)', size: 9.9, weight: 700, color: C.teal },
      'Products lower in free energy than reactants',
      'Equilibrium favors products (K > 1)',
      'Ex: C(diamond) → C(graphite), ΔG° = −2.9 kJ',
      'Ex: 2H₂(g) + O₂(g) → 2H₂O(l) at 25°C'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 128, [
      { t: 'Under Kinetic Control (Huge Ea!)', size: 9.9, weight: 700, color: C.rust },
      'Despite ΔG° < 0, NO measurable reaction!',
      'Reason: VERY HIGH Activation Energy (Ea)',
      'Only tiny fraction of collisions reach Ea',
      'Fix: Add spark (T ↑) or Catalyst (lowers Ea)!'
    ], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 66, [
      { t: 'AP FRQ Standard Explanation · 动力学控制标准得分句', size: 9.9, weight: 700, color: C.blue },
      '"Although ΔG° < 0 (favorable), the reaction is under KINETIC CONTROL due to a high activation energy Ea."'
    ], '#eef4fa', C.blue)
  ),

  'chem-delta-g-k': () => svgWrap(560, 236, 'Exact thermodynamic bridge ΔG° = -RT ln K linking negative/zero/positive ΔG° with K > 1, K = 1, and K < 1',
    mbox(14, 14, 532, 64, [
      { t: 'Thermodynamic Bridge · 自由能与平衡常数核心方程', size: 10.2, weight: 700, color: C.purple },
      'ΔG° = −R · T · ln(K)     ⟺     K = e^(−ΔG° / RT)     [Use R = 8.314 J/(mol·K) & ΔG° in JOULES!]'
    ], '#f4effa', C.purple) +
    mbox(14, 92, 170, 126, [{ t: 'ΔG° < 0', size: 10.4, weight: 700, color: C.teal }, 'ln K > 0  ⇒  K > 1', 'Product-favored', 'Favorable under', 'standard conditions'], '#e8f4ef', C.teal) +
    mbox(195, 92, 170, 126, [{ t: 'ΔG° = 0', size: 10.4, weight: 700, color: C.amber }, 'ln K = 0  ⇒  K = 1', 'Standard state IS', 'already at', 'equilibrium!'], '#fdf4e3', C.amber) +
    mbox(376, 92, 170, 126, [{ t: 'ΔG° > 0', size: 10.4, weight: 700, color: C.rust }, 'ln K < 0  ⇒  K < 1', 'Reactant-favored', 'Reverse reaction', 'is favored!'], '#fbeee9', C.rust)
  ),

  'chem-dissolution-thermo': () => svgWrap(560, 240, 'Fall 2024 CED Topic 9.6 Free Energy of Dissolution decomposing ΔH_soln and ΔS_soln into solute separation, solvent separation, and hydration',
    txt(280, 18, 'Free Energy of Dissolution (Fall 2024 Topic 9.6) · 溶解过程热力学', C.ink, 10.8, 'middle', 700) +
    mbox(14, 32, 170, 100, [{ t: '1. Break Solute Lattice', size: 9.8, weight: 700, color: C.rust }, 'ΔH₁ > 0 (Endo)', 'Overcome ionic', 'or solute IMFs'], '#fbeee9', C.rust) +
    mbox(195, 32, 170, 100, [{ t: '2. Expand Solvent', size: 9.8, weight: 700, color: C.amber }, 'ΔH₂ > 0 (Endo)', 'Separate water', 'H-bonds'], '#fdf4e3', C.amber) +
    mbox(376, 32, 170, 100, [{ t: '3. Hydration (Ion-Dipole)', size: 9.8, weight: 700, color: C.teal }, 'ΔH₃ < 0 (Exo)', 'Ions surrounded', 'by H₂O shells'], '#e8f4ef', C.teal) +
    mbox(14, 146, 532, 80, [
      { t: 'Why Cold Packs (NH₄NO₃) Dissolve Spontaneously Despite ΔH_soln > 0!', size: 10, weight: 700, color: C.blue },
      'ΔG°_soln = ΔH°_soln − TΔS°_soln < 0 because dispersing crystal ions into aqueous solution gives LARGE ΔS° > 0!',
      'Note: Highly charged small ions (Al³⁺, Mg²⁺) can tightly order water hydration shells → sometimes ΔS°_soln < 0!'
    ], '#eef4fa', C.blue)
  ),

  'chem-coupled-rxns': () => svgWrap(560, 236, 'Thermodynamic coupling of an unfavorable reaction (ΔG°1 > 0) with a strongly favorable reaction (ΔG°2 << 0) sharing a common intermediate',
    mbox(14, 16, 258, 102, [
      { t: 'Unfavorable Step (ΔG°₁ > 0)', size: 10, weight: 700, color: C.rust },
      'Cu₂S(s) → 2 Cu(s) + S(s)',
      'ΔG°₁ = +86.2 kJ/mol (K << 1)',
      'Cannot proceed alone!'
    ], '#fbeee9', C.rust) +
    txt(280, 72, '+', C.ink, 18, 'middle', 700) +
    mbox(290, 16, 256, 102, [
      { t: 'Driving Step (ΔG°₂ << 0)', size: 10, weight: 700, color: C.teal },
      'S(s) + O₂(g) → SO₂(g)',
      'ΔG°₂ = −300.1 kJ/mol',
      'Shares intermediate S(s)!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 134, 532, 86, [
      { t: 'Net Coupled Process:  Cu₂S(s) + O₂(g) → 2 Cu(s) + SO₂(g)   (ΔG°_net = −213.9 kJ < 0!)', size: 9.8, weight: 700, color: C.blue },
      'Rule: Coupled steps MUST share a common intermediate (or external energy like light, voltage, or ATP).',
      'ΔG°_net = ΔG°₁ + ΔG°₂ < 0   and   K_net = K₁ × K₂ > 1!'
    ], '#eef4fa', C.blue)
  ),

  'chem-galvanic-vs-electrolytic': () => svgWrap(560, 256, 'Galvanic (Voltaic) cell schematic with anode, cathode, external wire electron flow, salt bridge ion migration, contrasted with Electrolytic cell',
    // Draw galvanic schematic on top left
    `<rect x="14" y="18" width="286" height="162" rx="8" fill="#f4f6f8" stroke="${C.slate}" stroke-width="1.4"/>` +
    txt(157, 32, 'Galvanic Cell (AN OX · RED CAT · e⁻ A→C)', C.ink, 9.5, 'middle', 700) +
    // Left beaker (Anode) & Right beaker (Cathode)
    `<rect x="30" y="96" width="96" height="72" rx="4" fill="#fbeee9" stroke="${C.rust}" stroke-width="1.3"/>` +
    `<rect x="188" y="96" width="96" height="72" rx="4" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.3"/>` +
    // Electrodes
    `<rect x="52" y="74" width="14" height="68" fill="${C.rust}" rx="2"/>` +
    `<rect x="248" y="74" width="14" height="68" fill="${C.blue}" rx="2"/>` +
    // Wire & e- arrow
    `<path d="M59 74 V52 H255 V74" fill="none" stroke="${C.ink}" stroke-width="1.8"/>` +
    arrow(112, 52, 202, 52, C.amber) + txt(157, 45, 'e⁻ flow (Anode → Cathode)', C.amber, 8.5, 'middle', 700) +
    // Salt bridge
    `<path d="M104 114 V84 H210 V114" fill="none" stroke="${C.teal}" stroke-width="6" stroke-linecap="round"/>` +
    txt(157, 74, 'Salt Bridge: Anions→A, Cations→C', C.teal, 8.2, 'middle', 700) +
    txt(78, 158, 'Anode (−): Ox', C.rust, 8.8, 'middle', 700) +
    txt(236, 158, 'Cathode (+): Red', C.blue, 8.8, 'middle', 700) +
    mbox(312, 18, 234, 162, [
      { t: 'Galvanic vs Electrolytic · 对比', size: 10, weight: 700, color: C.blue },
      '• Galvanic (Voltaic 原电池):',
      '  Favorable (E° > 0, ΔG° < 0)',
      '  Generates electricity!',
      '• Electrolytic (电解池):',
      '  Unfavorable (E° < 0, ΔG° > 0)',
      '  External battery drives rxn!',
      '• ALWAYS TRUE in BOTH cells:',
      '  Anode = Oxidation · Cathode = Red.',
      '  e⁻ flow Anode → Cathode via wire!'
    ], '#eef4fa', C.blue) +
    mbox(14, 192, 532, 50, [
      { t: 'Salt Bridge Purpose: Maintains electrical neutrality by migrating anions (−) to Anode & cations (+) to Cathode!', size: 9.2, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'chem-e-cell-gibbs': () => svgWrap(560, 240, 'Standard cell potential calculation E°_cell = E°_red(cathode) - E°_red(anode) and thermodynamic triangle linking ΔG°, E°, and K',
    mbox(14, 14, 260, 128, [
      { t: 'Standard Cell Potential · 标准电动势', size: 10.1, weight: 700, color: C.blue },
      'E°_cell = E°_red(Cathode) − E°_red(Anode)',
      'More POSITIVE E°_red → Reduced (Cathode)!',
      '★ INTENSIVE PROPERTY: NEVER multiply E°',
      'by stoichiometric coefficients when balancing!'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 128, [
      { t: 'Electrochem ↔ Thermo Bridge · 联动', size: 10.1, weight: 700, color: C.teal },
      'ΔG° = −n · F · E°_cell',
      'F = 96,485 C / mol e⁻  (1 V = 1 J/C)',
      'n = Total moles of e⁻ transferred in balanced eq',
      'E° > 0  ⟺  ΔG° < 0  ⟺  K > 1 (Favorable!)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 156, 532, 68, [
      { t: 'Unit Check: Joules vs Kilojoules · 焦耳转千焦！', size: 9.9, weight: 700, color: C.rust },
      '−n · F · E° yields JOULES/mol_rxn! Divide by 1,000 to report ΔG° in kJ/mol_rxn!'
    ], '#fbeee9', C.rust)
  ),

  'chem-nonstandard-q-e': () => svgWrap(560, 240, 'Qualitative Nernst reasoning predicting cell potential E under nonstandard Q vs K conditions and concentration cells',
    mbox(14, 14, 532, 62, [
      { t: 'Nernst Equation (Qualitative Focus on AP Exam) · 非标准电动势', size: 10.1, weight: 700, color: C.purple },
      'E_cell = E°_cell − (RT / nF) ln(Q)     |     At Equilibrium (Dead Battery): Q = K  ⇒  E_cell = 0 V!'
    ], '#f4effa', C.purple) +
    mbox(14, 90, 170, 134, [
      { t: 'Q < 1 (More Reactants)', size: 9.9, weight: 700, color: C.teal },
      'ln(Q) < 0 → Subtracts neg.',
      '⇒ E_cell > E°_cell (Higher!)',
      'Stronger driving force',
      'toward equilibrium!'
    ], '#e8f4ef', C.teal) +
    mbox(195, 90, 170, 134, [
      { t: 'Q > 1 (More Products)', size: 9.9, weight: 700, color: C.rust },
      'ln(Q) > 0 → Subtracts pos.',
      '⇒ E_cell < E°_cell (Lower!)',
      'As battery runs, Q ↑',
      'until Q = K and E = 0!'
    ], '#fbeee9', C.rust) +
    mbox(376, 90, 170, 134, [
      { t: 'Concentration Cell', size: 9.9, weight: 700, color: C.blue },
      'Same electrodes (E° = 0)',
      'Dilute [Mⁿ⁺] = Anode (↑)',
      'Conc. [Mⁿ⁺] = Cathode (↓)',
      'Stops when [dil] = [conc]!'
    ], '#eef4fa', C.blue)
  ),

  'chem-faraday-electrolysis': () => svgWrap(560, 240, 'Faraday Law of Electrolysis dimensional analysis pipeline from Current (I) and Time (t) to Charge (q), moles e-, moles metal, and grams plated',
    txt(280, 19, 'Faraday’s Law of Electrolysis Stoichiometry Chain · 法拉第电解计算链', C.ink, 11, 'middle', 700) +
    mbox(14, 38, 108, 76, [{ t: '1. Charge (C)', size: 9.8, weight: 700, color: C.blue }, 'q = I · t', 'I in Amps (C/s)', 't in SECONDS!'], '#eef4fa', C.blue) +
    arrow(124, 76, 136, 76, C.amber) +
    mbox(138, 38, 122, 76, [{ t: '2. Moles e⁻', size: 9.8, weight: 700, color: C.purple }, 'n(e⁻) = q / F', 'F = 96,485', 'C / mol e⁻'], '#f4effa', C.purple) +
    arrow(262, 76, 274, 76, C.amber) +
    mbox(276, 38, 130, 76, [{ t: '3. Moles Species', size: 9.8, weight: 700, color: C.teal }, 'Divide by ion charge!', 'Cu²⁺+2e⁻→Cu: ÷2', 'Al³⁺+3e⁻→Al: ÷3'], '#e8f4ef', C.teal) +
    arrow(408, 76, 420, 76, C.amber) +
    mbox(422, 38, 124, 76, [{ t: '4. Mass or Vol', size: 9.8, weight: 700, color: C.rust }, 'm = n × Molar Mass', 'or gas V = nRT/P', 'plated at Cathode!'], '#fbeee9', C.rust) +
    mbox(14, 132, 532, 92, [
      { t: 'Faraday Exam Shortcuts & Classic Traps · 电解高频陷阱', size: 10, weight: 700, color: C.amber },
      '• Always convert time from minutes or hours into SECONDS (×60 or ×3600) first!',
      '• Same charge q plates MORE moles of Ag⁺ (1 e⁻) than Cu²⁺ (2 e⁻) or Al³⁺ (3 e⁻) — ratio 1 : 1/2 : 1/3!',
      '• Mass is GAINED at Cathode (metal reduction plating) and LOST at active metal Anode (oxidation).'
    ], '#fdf4e3', C.amber)
  ),
};

// Exact quantitative & graphical stimulus figures referenced by item.figure in AP Chemistry MCQs.
export function chemStimulusFigure(key) {
  switch (key) {
    case 'chem-fig-mass-spec':
      return svgWrap(420, 232, 'Mass spectrum of a sample element showing two peaks: m/z = 63 at 70% abundance and m/z = 65 at 30% abundance (average 63.6 amu, Copper).',
        axes(62, 32, 368, 182, 'Rel. Abundance (%)', 'Mass / Charge (m/z)') +
        txt(56, 46, '80', C.ink, 9.4, 'end') + txt(56, 114, '40', C.ink, 9.4, 'end') + txt(56, 182, '0', C.ink, 9.4, 'end') +
        // 70% -> height = 119px (y=63); 30% -> height = 51px (y=131)
        `<rect x="148" y="63" width="32" height="119" fill="${C.blue}" rx="2"/>` +
        `<rect x="252" y="131" width="32" height="51" fill="${C.teal}" rx="2"/>` +
        txt(164, 55, '70%', C.blue, 10, 'middle', 700) +
        txt(268, 123, '30%', C.teal, 10, 'middle', 700) +
        txt(164, 197, '63', C.ink, 10, 'middle', 700) +
        txt(268, 197, '65', C.ink, 10, 'middle', 700),
        'lf-figure');

    case 'chem-fig-pes':
      return svgWrap(420, 232, 'Photoelectron spectrum (PES) with reversed binding energy x-axis showing 3 peaks of relative heights 2, 2, and 3 (Nitrogen 1s2 2s2 2p3).',
        axes(58, 32, 372, 182, 'Rel. # of e⁻', 'Binding Energy (MJ/mol) ← High | Low →') +
        txt(52, 142, '1', C.ink, 9.2, 'end') + txt(52, 102, '2', C.ink, 9.2, 'end') + txt(52, 62, '3', C.ink, 9.2, 'end') +
        `<path d="M98 182 L106 102 L114 182" fill="${C.rustFill}" stroke="${C.rust}" stroke-width="2.2"/>` +
        `<path d="M236 182 L244 102 L252 182" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="2.2"/>` +
        `<path d="M312 182 L320 62 L328 182" fill="${C.tealFill}" stroke="${C.teal}" stroke-width="2.2"/>` +
        txt(106, 196, '39.6', C.rust, 9.4, 'middle') +
        txt(244, 196, '2.45', C.blue, 9.4, 'middle') +
        txt(320, 196, '1.40', C.teal, 9.4, 'middle') +
        txt(106, 94, 'Peak X', C.rust, 9.4, 'middle', 700) +
        txt(244, 94, 'Peak Y', C.blue, 9.4, 'middle', 700) +
        txt(320, 54, 'Peak Z', C.teal, 9.4, 'middle', 700),
        'lf-figure');

    case 'chem-fig-potential-well':
      return svgWrap(420, 232, 'Potential energy curves for two diatomic molecules X2 (shorter r0=110 pm, deeper well -945 kJ/mol) and Y2 (longer r0=199 pm, shallower well -243 kJ/mol).',
        axes(62, 32, 372, 182, 'PE (kJ/mol)', 'Internuclear Distance (pm)') +
        `<line x1="62" y1="88" x2="366" y2="88" stroke="${C.slate}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
        txt(56, 92, '0', C.ink, 9.4, 'end') +
        // Curve X2 (N2-like, deep left)
        `<path d="M96 42 C106 104, 122 172, 146 172 C174 172, 206 94, 356 89" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
        // Curve Y2 (Cl2-like, shallower right)
        `<path d="M168 42 C178 96, 196 124, 224 124 C252 124, 278 92, 362 89" fill="none" stroke="${C.rust}" stroke-width="2.4" stroke-dasharray="5 3"/>` +
        pt(146, 172, 'X₂ (110 pm)', 8, 4, C.blue) +
        pt(224, 124, 'Y₂ (199 pm)', 8, 12, C.rust),
        'lf-figure');

    case 'chem-fig-mb-dist':
      return svgWrap(420, 232, 'Maxwell-Boltzmann speed distributions at 300 K for two gases: Curve A (peaking at lower speed, heavier molar mass) and Curve B (peaking at higher speed, lighter molar mass).',
        axes(58, 32, 370, 182, 'Fraction of Molecules', 'Molecular Speed (m/s)') +
        `<path d="M58 182 C88 182, 114 48, 146 48 C180 48, 210 166, 286 181" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="2.5"/>` +
        `<path d="M58 182 C104 182, 174 96, 230 96 C284 96, 324 166, 364 180" fill="${C.tealFill}" stroke="${C.teal}" stroke-width="2.5"/>` +
        txt(146, 42, 'Gas A (300 K)', C.blue, 9.8, 'middle', 700) +
        txt(256, 88, 'Gas B (300 K)', C.teal, 9.8, 'middle', 700),
        'lf-figure');

    case 'chem-fig-beer-lambert':
      return svgWrap(420, 232, 'Beer-Lambert calibration line through origin with points (0.020 M, 0.16), (0.040 M, 0.32), (0.060 M, 0.48), and (0.080 M, 0.64).',
        axes(62, 32, 366, 182, 'Absorbance (A)', 'Concentration c (M)') +
        `<line x1="62" y1="182" x2="342" y2="54" stroke="${C.blue}" stroke-width="2.5"/>` +
        [[132,150,'0.020','0.16'],[202,118,'0.040','0.32'],[272,86,'0.060','0.48'],[342,54,'0.080','0.64']].map(([x,y,c,a]) =>
          pt(x, y, '', 0, 0, C.blue) +
          txt(x, 196, c, C.ink, 9.2, 'middle') +
          txt(56, y + 4, a, C.ink, 9.2, 'end')
        ).join('') +
        `<path d="M62 102 H237 V182" fill="none" stroke="${C.rust}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
        pt(237, 102, 'Unknown (A=0.40)', -8, -8, C.rust, 'end'),
        'lf-figure');

    case 'chem-fig-rate-linear':
      return svgWrap(420, 232, 'Side-by-side kinetic plots: curved [X] vs t on left and straight line with negative slope for ln[X] vs t on right, indicating first-order kinetics.',
        `<rect x="16" y="24" width="184" height="186" rx="6" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.3"/>` +
        txt(108, 42, '[X] vs Time (Curved)', C.blue, 9.6, 'middle', 700) +
        `<path d="M44 58 V176 H184" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
        `<path d="M48 66 Q88 148 178 168" fill="none" stroke="${C.blue}" stroke-width="2.4"/>` +
        `<rect x="220" y="24" width="184" height="186" rx="6" fill="#e8f4ef" stroke="${C.teal}" stroke-width="1.3"/>` +
        txt(312, 42, 'ln[X] vs Time (Linear!)', C.teal, 9.6, 'middle', 700) +
        `<path d="M248 58 V176 H388" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
        `<line x1="252" y1="68" x2="380" y2="164" stroke="${C.teal}" stroke-width="2.5"/>` +
        txt(342, 92, 'Slope = −0.035 s⁻¹', C.teal, 9.1, 'middle', 700),
        'lf-figure');

    case 'chem-fig-energy-profile':
      return svgWrap(420, 232, 'Two-step reaction profile: Reactants at 40 kJ, Peak 1 at 110 kJ, Intermediate at 60 kJ, Peak 2 at 85 kJ, Products at 20 kJ.',
        axes(62, 32, 370, 182, 'PE (kJ/mol)', 'Reaction Progress') +
        // Scale: 0->182, 120->44 (1.15 px/kJ): 40->136, 110->56, 60->113, 85->84, 20->159
        txt(56, 59, '110', C.ink, 9, 'end') + txt(56, 88, '85', C.ink, 9, 'end') +
        txt(56, 117, '60', C.ink, 9, 'end') + txt(56, 140, '40', C.ink, 9, 'end') + txt(56, 163, '20', C.ink, 9, 'end') +
        `<path d="M68 136 H102 C122 136, 134 56, 156 56 C180 56, 198 113, 224 113 C248 113, 260 84, 282 84 C306 84, 318 159, 340 159 H364" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        pt(156, 56, 'TS₁ (110)', 0, -9, C.rust, 'middle') +
        pt(224, 113, 'Int (60)', 0, 14, C.purple, 'middle') +
        pt(282, 84, 'TS₂ (85)', 0, -9, C.teal, 'middle'),
        'lf-figure');

    case 'chem-fig-heating-curve':
      return svgWrap(420, 232, 'Heating curve with segments A (solid slope), B (melting plateau at 45°C), C (liquid slope), D (boiling plateau at 120°C), and E (gas slope).',
        axes(60, 32, 370, 182, 'Temp (°C)', 'Heat Added (kJ)') +
        `<path d="M66 174 L106 144 H168 L234 80 H330 L360 46" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
        txt(54, 148, '45', C.ink, 9.2, 'end') + txt(54, 84, '120', C.ink, 9.2, 'end') +
        txt(82, 150, 'A', C.slate, 10, 'middle', 700) +
        txt(137, 136, 'B', C.teal, 10, 'middle', 700) +
        txt(194, 106, 'C', C.blue, 10, 'middle', 700) +
        txt(282, 72, 'D', C.rust, 10, 'middle', 700) +
        txt(340, 56, 'E', C.purple, 10, 'middle', 700),
        'lf-figure');

    case 'chem-fig-eq-conc':
      return svgWrap(420, 232, 'Concentration vs time graph for A(g) ⇌ 2 B(g) starting at [A]=0.80 M, [B]=0 M, reaching equilibrium at [A]=0.50 M and [B]=0.60 M.',
        axes(60, 32, 368, 182, 'Conc. [M]', 'Time (s)') +
        // Scale: 0.80->46, 0.60->80, 0.50->97, 0->182 (170 px per M)
        txt(54, 50, '0.80', C.ink, 9, 'end') + txt(54, 84, '0.60', C.teal, 9, 'end') + txt(54, 101, '0.50', C.blue, 9, 'end') + txt(54, 182, '0.00', C.ink, 9, 'end') +
        `<path d="M64 46 C114 78, 166 96, 224 97 H358" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        `<path d="M64 182 C114 114, 166 82, 224 80 H358" fill="none" stroke="${C.teal}" stroke-width="2.5"/>` +
        `<line x1="224" y1="40" x2="224" y2="182" stroke="${C.slate}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
        txt(354, 72, '[B] = 0.60 M', C.teal, 9.4, 'end', 700) +
        txt(354, 112, '[A] = 0.50 M', C.blue, 9.4, 'end', 700) +
        txt(224, 196, 't_eq', C.slate, 9.4, 'middle', 700),
        'lf-figure');

    case 'chem-fig-titration':
      return svgWrap(420, 232, 'Titration curve of 25.0 mL weak acid HA with 0.10 M NaOH showing half-equivalence at 12.5 mL (pH=4.8) and equivalence point at 25.0 mL (pH=8.7).',
        axes(56, 32, 370, 182, 'pH', 'Volume 0.10 M NaOH (mL)') +
        // pH 0..14 -> y=182..42 (10px/pH). V: 0->60, 12.5->145, 25->230, 37.5->315
        txt(50, 182, '0', C.muted, 9, 'end') + txt(50, 112, '7', C.muted, 9, 'end') + txt(50, 46, '14', C.muted, 9, 'end') +
        `<path d="M60 154 C96 140, 130 136, 174 130 C206 126, 222 114, 230 95 C238 68, 260 60, 356 56" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        `<path d="M56 134 H145 V182" fill="none" stroke="${C.teal}" stroke-width="1.2" stroke-dasharray="3 3"/>` +
        `<path d="M56 95 H230 V182" fill="none" stroke="${C.rust}" stroke-width="1.2" stroke-dasharray="3 3"/>` +
        pt(145, 134, 'P (12.5, 4.8)', 0, -10, C.teal, 'middle') +
        pt(230, 95, 'Q (25.0, 8.7)', 10, 4, C.rust) +
        txt(145, 196, '12.5', C.teal, 9.2, 'middle', 700) +
        txt(230, 196, '25.0', C.rust, 9.2, 'middle', 700),
        'lf-figure');

    case 'chem-fig-gibbs-table':
      return svgWrap(420, 232, 'Graph of ΔG° vs Temperature T (K) showing a straight line starting positive at 0 K (+40 kJ) and crossing zero at T = 400 K with negative slope (−0.10 kJ/K).',
        axes(64, 32, 368, 182, 'ΔG° (kJ/mol)', 'Temperature T (K)') +
        // y: +40->56, 0->116, -40->176; x: 0->64, 400->214, 800->364
        `<line x1="64" y1="116" x2="366" y2="116" stroke="${C.slate}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
        txt(58, 60, '+40', C.rust, 9.4, 'end') + txt(58, 120, '0', C.ink, 9.4, 'end') + txt(58, 178, '−40', C.teal, 9.4, 'end') +
        `<line x1="64" y1="56" x2="364" y2="176" stroke="${C.blue}" stroke-width="2.6"/>` +
        pt(214, 116, 'T = 400 K', 8, -10, C.purple) +
        txt(214, 196, '400', C.purple, 9.4, 'middle', 700) +
        txt(354, 196, '800', C.ink, 9.4, 'middle'),
        'lf-figure');

    case 'chem-fig-galvanic':
      return svgWrap(420, 232, 'Zn/Cu galvanic cell with Zn(s) in 1.0 M Zn2+ on left, Cu(s) in 1.0 M Cu2+ on right, KNO3 salt bridge, and voltmeter showing +1.10 V.',
        `<rect x="34" y="96" width="124" height="104" rx="6" fill="#fbeee9" stroke="${C.rust}" stroke-width="1.4"/>` +
        `<rect x="262" y="96" width="124" height="104" rx="6" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.4"/>` +
        `<rect x="64" y="66" width="16" height="92" fill="${C.rust}" rx="2"/>` +
        `<rect x="340" y="66" width="16" height="92" fill="${C.blue}" rx="2"/>` +
        `<path d="M72 66 V36 H348 V66" fill="none" stroke="${C.ink}" stroke-width="2"/>` +
        `<circle cx="210" cy="36" r="18" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>` +
        txt(210, 40, '+1.10V', C.teal, 8.6, 'middle', 700) +
        arrow(120, 36, 178, 36, C.amber) +
        `<path d="M126 124 V78 H294 V124" fill="none" stroke="${C.teal}" stroke-width="8" stroke-linecap="round"/>` +
        txt(210, 72, 'KNO₃(aq) Salt Bridge', C.teal, 9.4, 'middle', 700) +
        txt(96, 184, 'Zn(s) | 1.0 M Zn²⁺', C.rust, 9.4, 'middle', 700) +
        txt(324, 184, 'Cu(s) | 1.0 M Cu²⁺', C.blue, 9.4, 'middle', 700),
        'lf-figure');

    default:
      return '';
  }
}

