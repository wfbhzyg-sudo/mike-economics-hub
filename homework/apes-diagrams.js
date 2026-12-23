// Precision SVG environmental science diagrams aligned with the official AP Environmental Science (APES) CED (9 Units, 99 Topics + 12 MCQ Stimulus Figures).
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
    `<text x="${Math.max(10, x0 - 10)}" y="${y0 - 12}" font-size="10.6" font-weight="650" fill="${C.ink}">${esc(yLabel)}</text>` +
    `<text x="${x1}" y="${y1 + 28}" text-anchor="end" font-size="10.6" font-weight="650" fill="${C.ink}">${esc(xLabel)}</text>`;
}

function pt(x, y, label = '', dx = 7, dy = -7, color = C.ink, anchor = 'start') {
  return `<circle cx="${x}" cy="${y}" r="3.4" fill="${color}" stroke="#fff" stroke-width="1.2"/>` +
    (label ? `<text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-size="10" font-weight="700" fill="${color}" stroke="${C.paper}" stroke-width="2.6" paint-order="stroke">${fmtSvg(label)}</text>` : '');
}

function txt(x, y, s, color = C.ink, size = 10.2, anchor = 'start', weight = 650) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" stroke="${C.paper}" stroke-width="2.4" paint-order="stroke">${fmtSvg(s)}</text>`;
}

function arrow(x1, y1, x2, y2, color = C.amber) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const a1 = ang + Math.PI * 0.82, a2 = ang - Math.PI * 0.82, L = 6;
  return `<g stroke="${color}" stroke-width="1.7" fill="none">` +
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` +
    `<path d="M${(x2 + L * Math.cos(a1)).toFixed(1)} ${(y2 + L * Math.sin(a1)).toFixed(1)}L${x2} ${y2}L${(x2 + L * Math.cos(a2)).toFixed(1)} ${(y2 + L * Math.sin(a2)).toFixed(1)}"/>` +
    `</g>`;
}

function approxWidth(s, size) {
  let units = 0;
  for (const ch of String(s)) units += ch.charCodeAt(0) > 127 ? 1.04 : (/[A-Z0-9MW@#%&]/.test(ch) ? 0.68 : /[ilI1.,:;|!' ]/.test(ch) ? 0.34 : 0.56);
  return units * size;
}

function wrapLine(text, maxW, size) {
  if (approxWidth(text, size) <= maxW) return [text];
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const cand = cur ? cur + ' ' + w : w;
    if (cur && approxWidth(cand, size) > maxW) {
      lines.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function mbox(x, y, w, h, lines, fill, stroke) {
  const rawItems = lines.filter(Boolean).map((item, idx) =>
    typeof item === 'string'
      ? { t: item, size: idx === 0 ? 9.9 : 8.7, weight: idx === 0 ? 700 : 500, color: idx === 0 ? C.ink : C.muted }
      : { size: 9.0, weight: 600, color: C.ink, ...item }
  );
  const maxW = Math.max(40, w - 28);
  const items = [];
  for (const it of rawItems) {
    const parts = wrapLine(it.t, maxW, it.size);
    for (const p of parts) items.push({...it, t: p});
  }
  const gap = Math.min(13.2, items.length > 1 ? Math.max(10.8, (h - 14) / (items.length - 1)) : 13.2);
  const totalSpan = (items.length - 1) * gap;
  const startY = y + h / 2 - totalSpan / 2 + 3.2;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` +
    items.map((it, idx) =>
      `<text x="${x + w / 2}" y="${(startY + idx * gap).toFixed(1)}" text-anchor="middle" font-size="${it.size}" font-weight="${it.weight}" fill="${it.color}">${fmtSvg(it.t)}</text>`
    ).join('');
}

export const FIGURE_KEYS = [
  'apes-fig-energy-pyramid',
  'apes-fig-island-biogeo',
  'apes-fig-survivorship',
  'apes-fig-age-pyramid',
  'apes-fig-dtm',
  'apes-fig-soil-triangle',
  'apes-fig-rain-shadow',
  'apes-fig-half-life',
  'apes-fig-smog-diurnal',
  'apes-fig-oxygen-sag',
  'apes-fig-dose-response',
  'apes-fig-keeling-co2',
];

export const APES_TOPIC_MODELS = {
  // === UNIT 1: THE LIVING WORLD: ECOSYSTEMS (11) ===
  'apes-ecosystems-symbiosis': () => svgWrap(560, 244, 'Species interactions matrix: Mutualism (+/+), Commensalism (+/0), Parasitism/Predation (+/-), Competition (-/-) and Resource Partitioning',
    txt(280, 18, 'Community Species Interactions & Resource Partitioning · 种间关系', C.ink, 10.8, 'middle', 700) +
    mbox(14, 30, 128, 104, [{ t: 'Mutualism (+/+)', size: 9.8, weight: 700, color: C.teal }, 'Both benefit', 'Coral + Algae,', 'Bees + Flowers,', 'Lichens'], '#e8f4ef', C.teal) +
    mbox(148, 30, 130, 104, [{ t: 'Commensalism (+/0)', size: 9.5, weight: 700, color: C.blue }, 'One benefits,', 'other unaffected', 'Barnacles on', 'whale'], '#eef4fa', C.blue) +
    mbox(284, 30, 130, 104, [{ t: 'Predation / Paras.', size: 9.6, weight: 700, color: C.rust }, '(+ / −) One gains,', 'prey/host harmed', 'Parasite usually', 'keeps host alive'], '#fbeee9', C.rust) +
    mbox(420, 30, 126, 104, [{ t: 'Competition (−/−)', size: 9.6, weight: 700, color: C.amber }, 'Shared limited', 'resource harms', 'both species’', 'fitness'], '#fdf4e3', C.amber) +
    mbox(14, 148, 532, 82, [
      { t: 'Resource Partitioning (资源分配) Reduces Competition!', size: 10, weight: 700, color: C.purple },
      'Species evolve to divide resources by SPACE (different tree heights — warblers), TIME (day vs night), or MORPHOLOGY',
      '(beak sizes) so both coexist instead of Competitive Exclusion eliminating one!'
    ], '#f4effa', C.purple)
  ),

  'apes-terrestrial-biomes': () => svgWrap(560, 250, 'Terrestrial biomes organized by temperature and precipitation: Tundra, Taiga, Temperate Forest, Grassland, Desert, Savanna, and Tropical Rainforest',
    txt(280, 18, 'Major Terrestrial Biomes: Climate (Temp × Precip) → Vegetation · 陆地生物群系', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 170, 96, [{ t: 'Cold Biomes · 寒带', size: 9.8, weight: 700, color: C.blue }, 'Tundra: Permafrost, low precip', 'Taiga (Boreal): Conifers, acidic', 'nutrient-poor soil, cold winters'], '#eef4fa', C.blue) +
    mbox(195, 30, 170, 96, [{ t: 'Temperate · 温带', size: 9.8, weight: 700, color: C.teal }, 'Seasonal (Deciduous) &', 'Temp. Rainforest (Coastal)', 'Grassland: Rich soil · Shrubland'], '#e8f4ef', C.teal) +
    mbox(376, 30, 170, 96, [{ t: 'Tropical & Arid · 热带/干旱', size: 9.8, weight: 700, color: C.rust }, 'Rainforest: High NPP, POOR soil!', 'Savanna: Seasonal rain & fire', 'Desert: <25 cm/yr, succulent plants'], '#fbeee9', C.rust) +
    mbox(14, 140, 532, 94, [
      { t: 'High-Yield Biome Soil & Climate Traps · 群系高频考点', size: 10, weight: 700, color: C.amber },
      '• Tropical Rainforest soil is NUTRIENT-POOR (rapid leaching + fast uptake into biomass, NOT stored in soil!)',
      '• Temperate Grassland (Prairie) has the MOST FERTILE deep topsoil (ideal for global grain agriculture).',
      '• Biome boundaries are shifting poleward & upslope due to climate change!'
    ], '#fdf4e3', C.amber)
  ),

  'apes-aquatic-biomes': () => svgWrap(560, 246, 'Freshwater and marine aquatic biomes organized by salinity, depth, light penetration (photic vs aphotic), and flow',
    mbox(14, 14, 260, 128, [
      { t: 'Freshwater Biomes · 淡水生态 (<0.5 ppt salt)', size: 9.8, weight: 700, color: C.blue },
      '• Streams/Rivers: High flow → High DO',
      '• Lakes: Littoral (shore) · Limnetic (sunlit)',
      '  Profundal (dark) · Benthic (bottom)',
      '• Wetlands: Filter water, store floodwater'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 128, [
      { t: 'Marine Biomes · 海洋生态 (~3.5% salt)', size: 10, weight: 700, color: C.teal },
      '• Estuaries: Fresh + Salt mix → HIGHEST NPP ★',
      '• Coral Reefs: Warm shallow photic, biodiversity',
      '• Intertidal: Wave action & tide exposure',
      '• Open Ocean: Huge total NPP, low per m²'
    ], '#e8f4ef', C.teal) +
    mbox(14, 156, 532, 74, [
      { t: 'Key Limiting Factors in Water · 水生生态核心限制因子', size: 10, weight: 700, color: C.amber },
      'Light (Photic zone photosynthesis), Nutrients (P in freshwater; N in marine), Salinity, Temperature & Dissolved O₂!'
    ], '#fdf4e3', C.amber)
  ),

  'apes-carbon-cycle': () => svgWrap(560, 248, 'Carbon cycle comparing fast biological photosynthesis/respiration fluxes against slow geological limestone/fossil fuel sinks and human combustion',
    mbox(184, 14, 192, 48, [{ t: 'Atmosphere (CO₂ / CH₄)', size: 10, weight: 700, color: C.blue }, 'Fast exchange · Greenhouse gas'], '#eef4fa', C.blue) +
    arrow(180, 44, 108, 86, C.teal) + txt(110, 56, 'Photosynthesis (Sink)', C.teal, 8.6, 'middle', 700) +
    arrow(132, 92, 200, 62, C.amber) + txt(198, 88, 'Respiration', C.amber, 8.6, 'start', 700) +
    arrow(378, 44, 452, 86, C.blue) + txt(452, 56, 'Ocean Dissolve (CO₂→H₂CO₃)', C.blue, 8.4, 'middle', 700) +
    mbox(14, 92, 168, 60, [{ t: 'Biosphere & Soil', size: 9.8, weight: 700, color: C.teal }, 'Plants, animals, humus', '(Short-term fast cycle)'], '#e8f4ef', C.teal) +
    mbox(378, 92, 168, 60, [{ t: 'Oceans (Largest Active)', size: 9.8, weight: 700, color: C.blue }, 'Dissolved HCO₃⁻, shells', '→ CaCO₃ Limestone'], '#eef4fa', C.blue) +
    mbox(194, 108, 172, 52, [{ t: 'Fossil Fuels & Rocks', size: 9.8, weight: 700, color: C.rust }, 'Coal/Oil/Gas (Slow sink)', 'Combustion → Fast CO₂ ↑!'], '#fbeee9', C.rust) +
    arrow(280, 106, 280, 64, C.rust) +
    mbox(14, 170, 532, 64, [
      { t: 'Fast vs Slow Carbon Cycle · 快慢碳循环对比 (APES 必考)', size: 9.9, weight: 700, color: C.amber },
      'Fossil fuel combustion & deforestation rapidly transfer buried SLOW geological carbon into the FAST atmospheric pool!'
    ], '#fdf4e3', C.amber)
  ),

  'apes-nitrogen-cycle': () => svgWrap(560, 252, 'Nitrogen cycle five bacterial steps: Fixation (N2->NH3), Nitrification (NH4+->NO2-->NO3-), Assimilation, Ammonification, and Denitrification',
    txt(280, 18, 'The Nitrogen Cycle: 5 Steps Driven by Bacteria · 氮循环五步曲', C.ink, 10.8, 'middle', 700) +
    mbox(14, 30, 128, 74, [{ t: '1. N-Fixation 固氮', size: 9.6, weight: 700, color: C.teal }, 'N₂ → NH₃ / NH₄⁺', 'Rhizobium (legumes)', '& Lightning'], '#e8f4ef', C.teal) +
    arrow(144, 67, 154, 67, C.amber) +
    mbox(156, 30, 128, 74, [{ t: '2. Nitrification 硝化', size: 9.6, weight: 700, color: C.blue }, 'NH₄⁺ → NO₂⁻ → NO₃⁻', 'Nitrifying bacteria', '(Aerobic soil)'], '#eef4fa', C.blue) +
    arrow(286, 67, 296, 67, C.amber) +
    mbox(298, 30, 118, 74, [{ t: '3. Assimilation', size: 9.6, weight: 700, color: C.purple }, 'Roots absorb NO₃⁻', 'or NH₄⁺ → DNA &', 'plant proteins'], '#f4effa', C.purple) +
    arrow(418, 67, 428, 67, C.amber) +
    mbox(430, 30, 116, 74, [{ t: '4. Ammonification', size: 9.5, weight: 700, color: C.amber }, 'Decomposers turn', 'dead waste back', 'into NH₄⁺'], '#fdf4e3', C.amber) +
    mbox(14, 112, 260, 56, [{ t: '5. Denitrification · 反硝化 (返回大气)', size: 9.8, weight: 700, color: C.rust }, 'NO₃⁻ → N₂O / N₂ gas (Anaerobic wetlands/soil)'], '#fbeee9', C.rust) +
    mbox(286, 112, 260, 56, [{ t: 'Largest Reservoir: Atmosphere (78% N₂!)', size: 9.8, weight: 700, color: C.blue }, 'Plants CANNOT use N₂ directly (triple bond)!'], '#eef4fa', C.blue) +
    mbox(14, 180, 532, 58, [
      { t: 'Human Disruptions · 人类干扰氮循环', size: 9.8, weight: 700, color: C.rust },
      'Synthetic Haber-Bosch fertilizer runoff → Eutrophication & Algal Blooms; Fossil fuel burning → NOₓ smog & acid rain!'
    ], '#fbeee9', C.rust)
  ),

  'apes-phosphorus-cycle': () => svgWrap(560, 238, 'Phosphorus cycle with NO atmospheric gas phase: rock weathering -> soil/water PO4^3- -> assimilation -> sediment uplift',
    txt(280, 19, 'The Phosphorus Cycle: NO Atmospheric Gas Phase! · 磷循环 (无气相)', C.ink, 10.8, 'middle', 700) +
    mbox(14, 34, 124, 86, [{ t: '1. Sedimentary Rock', size: 9.6, weight: 700, color: C.slate }, 'LARGEST sink!', 'Weathering slowly', 'releases PO₄³⁻'], '#f4f6f8', C.slate) +
    arrow(140, 77, 152, 77, C.amber) +
    mbox(154, 34, 124, 86, [{ t: '2. Soil & Water', size: 9.6, weight: 700, color: C.blue }, 'Dissolved PO₄³⁻', 'Limits freshwater', 'plant growth!'], '#eef4fa', C.blue) +
    arrow(280, 77, 292, 77, C.amber) +
    mbox(294, 34, 122, 86, [{ t: '3. Food Web', size: 9.6, weight: 700, color: C.teal }, 'Assimilation into', 'DNA, ATP, bones', '→ Decomposition'], '#e8f4ef', C.teal) +
    arrow(418, 77, 430, 77, C.amber) +
    mbox(432, 34, 114, 86, [{ t: '4. Sedimentation', size: 9.5, weight: 700, color: C.purple }, 'Ocean floor →', 'Geologic uplift', '(Millions of yrs)'], '#f4effa', C.purple) +
    mbox(14, 138, 532, 84, [
      { t: 'Why Phosphorus Is So Often Limiting · 为何磷是淡水限制因子', size: 10, weight: 700, color: C.rust },
      '• NO gaseous atmospheric phase → Slowest biogeochemical cycle; easily washes away into ocean sediments.',
      '• Human phosphate mining, fertilizers & detergents cause rapid freshwater EUTROPHICATION!'
    ], '#fbeee9', C.rust)
  ),

  'apes-hydrologic-cycle': () => svgWrap(560, 240, 'Hydrologic water cycle powered by solar energy and gravity: evaporation, transpiration, condensation, precipitation, infiltration, and runoff',
    mbox(184, 14, 192, 46, [{ t: 'Atmosphere (Water Vapor)', size: 10, weight: 700, color: C.blue }, 'Condensation → Clouds'], '#eef4fa', C.blue) +
    arrow(102, 102, 182, 42, C.amber) + txt(96, 62, 'Evaporation /', C.amber, 8.6, 'middle', 700) + txt(96, 73, 'Transpiration ↑', C.amber, 8.6, 'middle', 700) +
    arrow(378, 42, 454, 102, C.blue) + txt(452, 66, 'Precipitation ↓', C.blue, 8.8, 'middle', 700) +
    mbox(14, 104, 168, 56, [{ t: 'Oceans (97% of Water)', size: 9.8, weight: 700, color: C.blue }, 'Largest reservoir', 'Powered by Solar Energy'], '#eef4fa', C.blue) +
    mbox(196, 104, 168, 56, [{ t: 'Groundwater & Glaciers', size: 9.6, weight: 700, color: C.teal }, 'Infiltration & Percolation', 'Icecaps ≈ 69% of freshwater'], '#e8f4ef', C.teal) +
    mbox(378, 104, 168, 56, [{ t: 'Land Surface Runoff', size: 9.8, weight: 700, color: C.rust }, 'Pavement ↑ Runoff,', '↓ Infiltration & Recharge!'], '#fbeee9', C.rust) +
    arrow(374, 132, 366, 132, C.teal) +
    mbox(14, 174, 532, 52, [
      { t: 'Human Impacts: Deforestation ↓ Evapotranspiration; Impervious pavement ↑ Flooding & ↓ Aquifer recharge!', size: 9.1, weight: 650, color: C.ink }
    ], '#fdf4e3', C.amber)
  ),

  'apes-primary-productivity': () => svgWrap(560, 236, 'Gross Primary Productivity (GPP), Cellular Respiration (R), and Net Primary Productivity (NPP = GPP - R) across biomes',
    mbox(14, 14, 532, 66, [
      { t: 'Primary Productivity Master Equation · 初级生产力公式', size: 10.2, weight: 700, color: C.teal },
      'NPP = GPP − R     (Units: kcal / m² / yr   or   g C / m² / yr)',
      'GPP = Total solar energy captured by photosynthesis  |  R = Energy plants burn in respiration  |  NPP = Available to consumers!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 94, 260, 126, [
      { t: 'Highest NPP Ecosystems · 最高 NPP', size: 10, weight: 700, color: C.blue },
      '• Tropical Rainforests (warm + wet)',
      '• Swamps, Marshes & Estuaries ★',
      '• Coral Reefs & Algal Beds',
      'Only ~1% of sunlight is captured as GPP!'
    ], '#eef4fa', C.blue) +
    mbox(286, 94, 260, 126, [
      { t: 'Lowest NPP Ecosystems · 最低 NPP', size: 10, weight: 700, color: C.amber },
      '• Open Ocean (low per m², huge area!)',
      '• Extreme Deserts (water-limited)',
      '• Arctic Tundra (cold + short summer)',
      'Light/Dark Bottle Lab measures aquatic O₂!'
    ], '#fdf4e3', C.amber)
  ),

  'apes-trophic-levels': () => svgWrap(560, 240, 'Trophic levels and First/Second Laws of Thermodynamics governing one-way energy flow vs cyclic matter recycling',
    mbox(14, 16, 260, 134, [
      { t: 'Energy Flows ONE WAY (Sun → Heat)', size: 10, weight: 700, color: C.rust },
      '1st Law: Energy conserved (light → chemical)',
      '2nd Law: Every transfer loses ~90% as HEAT',
      '(Entropy ↑) → Energy CANNOT be recycled!',
      'Requires continuous solar input!'
    ], '#fbeee9', C.rust) +
    mbox(286, 16, 260, 134, [
      { t: 'Matter CYCLES Continuously (C, N, P, H₂O)', size: 10, weight: 700, color: C.teal },
      'Producers (Autotrophs) → Primary (Herbivores)',
      '→ Secondary → Tertiary Consumers',
      'Decomposers (Fungi/Bacteria) return inorganic',
      'nutrients back to soil for producers!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 164, 532, 60, [
      { t: 'Why Food Chains Rarely Exceed 4–5 Trophic Levels · 为何营养级不超过 5 级', size: 9.8, weight: 700, color: C.amber },
      'Because ~90% of usable energy is lost as metabolic heat at each step, insufficient energy remains to sustain top carnivores!'
    ], '#fdf4e3', C.amber)
  ),

  'apes-ten-percent-rule': () => svgWrap(560, 248, 'Ecological energy pyramid illustrating the 10% Rule across four trophic levels from 10,000 kcal producers to 10 kcal tertiary consumers',
    // Draw clean 4-tier pyramid on left
    `<polygon points="154,28 190,70 118,70" fill="${C.rustFill}" stroke="${C.rust}" stroke-width="1.5"/>` +
    `<polygon points="118,74 190,74 218,116 90,116" fill="${C.amberFill}" stroke="${C.amber}" stroke-width="1.5"/>` +
    `<polygon points="90,120 218,120 246,162 62,162" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="1.5"/>` +
    `<polygon points="62,166 246,166 274,208 34,208" fill="${C.tealFill}" stroke="${C.teal}" stroke-width="1.5"/>` +
    txt(154, 60, '10 kcal', C.rust, 9.2, 'middle', 700) +
    txt(154, 100, '100 kcal (2° Cons.)', C.amber, 9.4, 'middle', 700) +
    txt(154, 146, '1,000 kcal (1° Consumers)', C.blue, 9.4, 'middle', 700) +
    txt(154, 192, '10,000 kcal (Producers · 生产者)', C.teal, 9.6, 'middle', 700) +
    mbox(292, 24, 254, 194, [
      { t: 'The 10% Rule · 十分之一能量传递规律', size: 10, weight: 700, color: C.ink },
      '• Only ~10% of energy moves UP 1 level',
      '• ~90% lost as metabolic HEAT & waste',
      '• Moving UP k levels: Multiply by (0.10)ᵏ',
      '• Moving DOWN k levels: Multiply by 10ᵏ',
      { t: 'Dietary Efficiency Link · 饮食生态足迹', size: 9.8, weight: 700, color: C.teal },
      'Eating 1 trophic level LOWER (plants vs',
      'beef) supports ~10× MORE people with',
      'the SAME land and solar energy!'
    ], '#f4f6f8', C.slate)
  ),

  'apes-food-web-cascade': () => svgWrap(560, 240, 'Food web arrow direction convention (prey to predator) and trophic cascade triggered by removing a keystone predator',
    mbox(14, 14, 260, 122, [
      { t: 'Arrow Direction Rule · 食物网箭头方向', size: 10, weight: 700, color: C.blue },
      'Arrow points FROM food TO eater!',
      '(Shows direction of ENERGY FLOW!)',
      'Grass → Rabbit → Fox (Rabbit gets grass E)',
      'Complex webs have higher resilience!'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 122, [
      { t: 'Trophic Cascade · 营养级联效应', size: 10, weight: 700, color: C.rust },
      'Remove Keystone Predator (e.g., Sea Otters)',
      '→ Prey explodes (Sea Urchins ↑↑)',
      '→ Producers collapse (Kelp Forest ↓↓)',
      'Top-down control reshapes whole biome!'
    ], '#fbeee9', C.rust) +
    mbox(14, 150, 532, 74, [
      { t: 'Positive vs Negative Feedback Loops · 正负反馈区分', size: 10, weight: 700, color: C.amber },
      'Negative Feedback stabilizes (Predator-Prey cycles); Positive Feedback amplifies change (Ice-Albedo melting → more warming!).'
    ], '#fdf4e3', C.amber)
  ),

  // === UNIT 2: BIODIVERSITY (7) ===
  'apes-biodiversity-levels': () => svgWrap(560, 240, 'Three scales of biodiversity (Genetic, Species, Ecosystem), species richness vs evenness, and bottleneck vulnerability',
    txt(280, 19, 'Three Scales of Biodiversity & Population Resilience · 生物多样性三层次', C.ink, 10.8, 'middle', 700) +
    mbox(14, 34, 170, 114, [{ t: '1. Genetic Diversity', size: 9.8, weight: 700, color: C.purple }, 'Gene variation inside', 'a species; cushions', 'against disease &', 'bottleneck extinction'], '#f4effa', C.purple) +
    mbox(195, 34, 170, 114, [{ t: '2. Species Diversity', size: 9.8, weight: 700, color: C.teal }, 'Richness (# species)', '+ Evenness (relative', 'abundance balance)', 'Higher → Resilient'], '#e8f4ef', C.teal) +
    mbox(376, 34, 170, 114, [{ t: '3. Ecosystem Diversity', size: 9.8, weight: 700, color: C.blue }, 'Variety of habitats,', 'niches & processes', 'across a region', '(Forest/Wetland/Reef)'], '#eef4fa', C.blue) +
    mbox(14, 162, 532, 62, [
      { t: 'Bottleneck Effect (瓶颈效应): Severe population crash slashes genetic diversity → high inbreeding & low adaptability!', size: 9.1, weight: 650, color: C.rust }
    ], '#fbeee9', C.rust)
  ),

  'apes-ecosystem-services': () => svgWrap(560, 246, 'Four categories of Ecosystem Services: Provisioning, Regulating, Cultural, and Supporting',
    txt(280, 18, 'Four Categories of Ecosystem Services · 生态系统服务四大类', C.ink, 11, 'middle', 700) +
    mbox(14, 30, 260, 96, [{ t: '1. Provisioning · 供给服务 (Direct Goods)', size: 10, weight: 700, color: C.teal }, 'Harvestable physical products with market value:', 'Food, timber, fresh water, medicine, fibers, fuel'], '#e8f4ef', C.teal) +
    mbox(286, 30, 260, 96, [{ t: '2. Regulating · 调节服务 (Natural Control)', size: 10, weight: 700, color: C.blue }, 'Nature buffers climate & ecosystems for free:', 'Carbon reg., flood control, water filtration, pollination'], '#eef4fa', C.blue) +
    mbox(14, 138, 260, 94, [{ t: '3. Cultural · 文化服务 (Non-Material)', size: 10, weight: 700, color: C.purple }, 'Aesthetic, spiritual, educational & recreational:', 'Ecotourism, national parks, scientific study'], '#f4effa', C.purple) +
    mbox(286, 138, 260, 94, [{ t: '4. Supporting · 支持服务 (Foundation)', size: 10, weight: 700, color: C.amber }, 'Underlying processes enabling ALL other 3:', 'Photosynthesis, soil formation, nutrient & H₂O cycling'], '#fdf4e3', C.amber)
  ),

  'apes-island-biogeography': () => svgWrap(560, 256, 'MacArthur-Wilson Theory of Island Biogeography showing higher equilibrium species richness on large islands near mainland vs small distant islands',
    axes(62, 34, 326, 178, 'Rate (Imm. / Ext.)', 'Number of Species (S)') +
    // Immigration curves (downward): Near (high), Far (low)
    `<path d="M68 48 Q168 124 316 174" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
    `<path d="M68 104 Q158 148 316 176" fill="none" stroke="${C.teal}" stroke-width="2" stroke-dasharray="5 3"/>` +
    // Extinction curves (upward): Small (high), Large (low)
    `<path d="M68 176 Q178 134 294 46" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    `<path d="M68 176 Q216 154 318 96" fill="none" stroke="${C.rust}" stroke-width="2" stroke-dasharray="5 3"/>` +
    pt(152.8, 137.2, 'W', -8, 13, C.slate, 'end') +
    pt(184.4, 119.7, 'X', 0, -9, C.blue, 'middle') +
    pt(192.2, 148.8, 'Y', 0, 14, C.amber, 'middle') +
    pt(224.1, 138.4, 'Z (Large+Near)', 8, -9, C.teal) +
    txt(106, 56, 'Imm (Near)', C.teal, 8.6, 'start', 700) +
    txt(92, 128, 'Imm (Far)', C.teal, 8.2, 'start', 650) +
    txt(274, 52, 'Ext (Small)', C.rust, 8.6, 'end', 700) +
    txt(314, 112, 'Ext (Large)', C.rust, 8.2, 'end', 650) +
    mbox(342, 22, 204, 198, [
      { t: 'Island Biogeography Rules ★', size: 9.9, weight: 700, color: C.blue },
      '• CLOSER to mainland →',
      '  Higher Immigration → S ↑',
      '• LARGER island area →',
      '  More niches, Lower Ext. → S ↑',
      '• Highest Diversity: LARGE + NEAR',
      '• Lowest Diversity: SMALL + FAR',
      { t: 'Conservation Application', size: 9.7, weight: 700, color: C.teal },
      'Habitat fragments act as "islands"!',
      'Wildlife Corridors boost immigration!'
    ], '#eef4fa', C.blue)
  ),

  'apes-ecological-tolerance': () => svgWrap(560, 250, 'Bell-shaped ecological tolerance curve showing Optimal Range, Zone of Physiological Stress, and Zone of Intolerance',
    axes(54, 34, 366, 174, 'Population Size', 'Abiotic Factor (Temp / pH / Salinity)') +
    `<path d="M84 174 C126 174, 156 54, 210 54 C264 54, 294 174, 336 174" fill="${C.tealFill}" stroke="${C.teal}" stroke-width="2.5"/>` +
    `<line x1="164" y1="68" x2="164" y2="174" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    `<line x1="256" y1="68" x2="256" y2="174" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    txt(210, 108, 'Optimal Zone', C.teal, 9.6, 'middle', 700) +
    txt(210, 122, '(Growth & Reprod.)', C.teal, 8.6, 'middle') +
    txt(138, 152, 'Stress', C.amber, 8.8, 'middle', 700) +
    txt(282, 152, 'Stress', C.amber, 8.8, 'middle', 700) +
    txt(78, 134, 'Intolerance', C.rust, 8.4, 'middle', 700) +
    txt(340, 134, 'Intolerance', C.rust, 8.4, 'middle', 700) +
    mbox(380, 24, 166, 186, [
      { t: 'Three Tolerance Zones', size: 9.8, weight: 700, color: C.ink },
      '1. Optimal Range: Thrive',
      '   & reproduce freely',
      '2. Stress Zone: Survive,',
      '   but reduced growth,',
      '   infertility & disease',
      '3. Intolerance: Death!',
      '• Generalists = WIDE curve',
      '• Specialists = NARROW'
    ], '#f4f6f8', C.slate)
  ),

  'apes-natural-disruptions': () => svgWrap(560, 236, 'Periodic, episodic, and random natural disruptions across Earth history driving migration and ecosystem change',
    txt(280, 19, 'Natural Disruptions Across Time Scales · 自然干扰三分类', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 116, [{ t: 'Periodic · 周期性', size: 10, weight: 700, color: C.blue }, 'Regular predictable cycle:', 'Tides, Seasons, Glacial', 'Milankovitch cycles', '(Earth’s orbit tilt)'], '#eef4fa', C.blue) +
    mbox(195, 34, 170, 116, [{ t: 'Episodic · 偶发周期', size: 10, weight: 700, color: C.amber }, 'Occurs occasionally,', 'irregular intervals:', 'El Niño (ENSO), Droughts,', 'Periodic wildfires'], '#fdf4e3', C.amber) +
    mbox(376, 34, 170, 116, [{ t: 'Random · 随机突发', size: 10, weight: 700, color: C.rust }, 'No regular pattern:', 'Volcanic eruptions,', 'Asteroid impacts,', 'Earthquakes, Tsunamis'], '#fbeee9', C.rust) +
    mbox(14, 164, 532, 56, [
      { t: 'Ecological Responses: Species either MIGRATE, ADAPT over generations, or face LOCAL EXTINCTION!', size: 9.3, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-adaptations-evolution': () => svgWrap(560, 236, 'Natural selection mechanism: genetic variation -> environmental selection pressure -> differential survival/reproduction -> population adaptation',
    mbox(14, 24, 116, 86, [{ t: '1. Genetic Variation', size: 9.5, weight: 700, color: C.purple }, 'Random mutations', '& recombination', 'exist BEFORE shift!'], '#f4effa', C.purple) +
    arrow(132, 67, 146, 67, C.amber) +
    mbox(148, 24, 122, 86, [{ t: '2. Selection Pressure', size: 9.5, weight: 700, color: C.rust }, 'Environment changes', '(climate, pesticide,', 'new predator)'], '#fbeee9', C.rust) +
    arrow(272, 67, 286, 67, C.amber) +
    mbox(288, 24, 122, 86, [{ t: '3. Differential Fitness', size: 9.5, weight: 700, color: C.blue }, 'Favorable traits', 'survive & leave', 'MORE offspring'], '#eef4fa', C.blue) +
    arrow(412, 67, 426, 67, C.amber) +
    mbox(428, 24, 118, 86, [{ t: '4. Population Evolves', size: 9.5, weight: 700, color: C.teal }, 'Allele frequency', 'shifts over many', 'generations!'], '#e8f4ef', C.teal) +
    mbox(14, 128, 532, 92, [
      { t: 'APES Evolution Red-Line Misconceptions · 进化高频扣分陷阱', size: 10, weight: 700, color: C.rust },
      '• POPULATIONS evolve over generations — individual organisms DO NOT evolve genetically during their lifetime!',
      '• Short-generation species (bacteria, insects) adapt FAST; slow-reproducing K-species struggle with rapid climate change.'
    ], '#fbeee9', C.rust)
  ),

  'apes-ecological-succession': () => svgWrap(560, 248, 'Primary succession starting from bare rock with pioneer lichens/mosses vs Secondary succession starting from intact soil after fire or farming',
    mbox(14, 14, 532, 88, [
      { t: 'Primary Succession · 初生演替 (NO SOIL! · Hundreds–Thousands of Years)', size: 10, weight: 700, color: C.blue },
      'Bare Rock (Volcano / Glacier) → Pioneer Species (Lichens & Mosses break rock into soil!) → Grasses → Shrubs → Climax Forest',
      'Key: Lichens secrete weak acids to weather rock into the very first layer of soil!'
    ], '#eef4fa', C.blue) +
    mbox(14, 112, 532, 82, [
      { t: 'Secondary Succession · 次生演替 (SOIL REMAINS INTACT! · Much FASTER)', size: 10, weight: 700, color: C.teal },
      'Wildfire / Hurricane / Abandoned Farm → Soil & seed bank intact → Annual Weeds → Grasses → Fast Pines → Hardwood Climax',
      'Trends over time: Biomass ↑ · Biodiversity ↑ · Soil depth & organic matter ↑ · NPP peaks mid-succession!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 204, 532, 32, [
      { t: 'Keystone Species (关键种): Disproportionate role (sea otter/wolf) · Indicator Species (指示种): Early warning (amphibians/lichens)!', size: 8.9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  // === UNIT 3: POPULATIONS (9) ===
  'apes-generalist-specialist': () => svgWrap(560, 232, 'Generalist species (broad niche, adaptable) vs Specialist species (narrow niche, high vulnerability to habitat change)',
    mbox(14, 16, 258, 134, [
      { t: 'Generalist Species · 广适物种', size: 10.2, weight: 700, color: C.teal },
      'BROAD ecological niche & wide tolerance',
      'Eats many foods, lives in many habitats',
      'Thrives in changing/disturbed environments',
      'Ex: Raccoons, cockroaches, mice, coyotes'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 134, [
      { t: 'Specialist Species · 狭适物种', size: 10.2, weight: 700, color: C.rust },
      'NARROW ecological niche & strict diet/climate',
      'Advantage in STABLE undisturbed habitats',
      'HIGH extinction risk when habitat changes!',
      'Ex: Giant panda (bamboo), koala, spotted owl'
    ], '#fbeee9', C.rust) +
    mbox(14, 164, 532, 54, [
      { t: 'Invasive species are almost always GENERALISTS (broad tolerance + high reproduction)!', size: 9.4, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-k-vs-r-selected': () => svgWrap(560, 242, 'Comparison of K-selected species (large, few young, high parental care, near K) vs r-selected species (small, many young, little care, boom-bust)',
    mbox(14, 14, 260, 146, [
      { t: 'K-Selected Species (e.g., Elephants, Whales)', size: 10, weight: 700, color: C.blue },
      '• Large body size, long lifespan, late maturity',
      '• FEW offspring, HIGH parental care',
      '• Stable population near Carrying Capacity (K)',
      '• Type I or II curve · High competition',
      '• Vulnerable to overharvesting & extinction!'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 146, [
      { t: 'r-Selected Species (e.g., Mice, Insects, Weeds)', size: 10, weight: 700, color: C.teal },
      '• Small body size, short life, early maturity',
      '• MANY offspring, LITTLE/NO parental care',
      '• High biotic potential (r) → Boom-and-bust',
      '• Type III survivorship · Good pioneers',
      '• Many invasive species & pests are r-selected!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 174, 532, 54, [
      { t: 'Spectrum Note: Many species (e.g., sea turtles: long-lived yet lay 100s of uncared-for eggs) show MIXED r/K traits!', size: 9.1, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-survivorship-curves': () => svgWrap(560, 252, 'Log-scale Survivorship Curves contrasting Type I (late loss, K-selected), Type II (constant loss), and Type III (early loss, r-selected)',
    axes(66, 34, 336, 182, 'Survivors (Log Scale)', 'Relative Age (0% → 100%)') +
    // Type I (convex high then drops late)
    `<path d="M70 48 C180 50, 268 62, 324 176" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
    // Type II (straight diagonal)
    `<line x1="70" y1="48" x2="324" y2="176" stroke="${C.amber}" stroke-width="2.4"/>` +
    // Type III (steep drop early then flat low)
    `<path d="M70 48 C86 146, 128 168, 324 176" fill="none" stroke="${C.rust}" stroke-width="2.6"/>` +
    txt(252, 62, 'Type I (K)', C.blue, 9.6, 'start', 700) +
    txt(196, 102, 'Type II', C.amber, 9.6, 'start', 700) +
    txt(126, 152, 'Type III (r)', C.rust, 9.6, 'start', 700) +
    mbox(354, 22, 192, 194, [
      { t: 'Three Survivorship Curves', size: 10, weight: 700, color: C.ink },
      { t: 'Type I (Late Loss):', size: 9.4, weight: 700, color: C.blue },
      'High parental care; most die old',
      '(Humans, elephants, whales)',
      { t: 'Type II (Constant Loss):', size: 9.4, weight: 700, color: C.amber },
      'Equal death risk at every age',
      '(Songbirds, lizards, rodents)',
      { t: 'Type III (Early Loss):', size: 9.4, weight: 700, color: C.rust },
      'Massive infant mortality',
      '(Trees, frogs, oysters, insects)'
    ], '#f4f6f8', C.slate)
  ),

  'apes-carrying-capacity': () => svgWrap(560, 252, 'Exponential J-curve vs Logistic S-curve approaching carrying capacity K with overshoot and dieback oscillation',
    axes(62, 34, 340, 182, 'Population (N)', 'Time (t)') +
    `<line x1="62" y1="86" x2="336" y2="86" stroke="${C.rust}" stroke-width="1.6" stroke-dasharray="5 3"/>` +
    txt(332, 78, 'Carrying Capacity (K)', C.rust, 9.4, 'end', 700) +
    // S-curve with overshoot & dieback
    `<path d="M68 176 C116 172, 148 134, 178 86 C198 54, 222 58, 240 106 C258 124, 274 74, 294 86 C310 92, 320 84, 334 86" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    // J-curve dashed going off top
    `<path d="M68 176 C116 172, 148 130, 166 42" fill="none" stroke="${C.teal}" stroke-width="2" stroke-dasharray="4 3"/>` +
    txt(160, 50, 'J-Curve', C.teal, 9, 'end', 700) +
    txt(214, 52, 'Overshoot', C.rust, 9, 'middle', 700) +
    txt(248, 128, 'Dieback', C.amber, 9, 'middle', 700) +
    mbox(354, 22, 192, 194, [
      { t: 'Growth Models & Overshoot', size: 9.9, weight: 700, color: C.blue },
      '• J-Curve (Exponential):',
      '  Unlimited resources (early)',
      '• S-Curve (Logistic):',
      '  Limiting factors slow growth',
      '  as N approaches K',
      '• Overshoot (N > K):',
      '  Resource depletion →',
      '  Sharp Dieback (famine/',
      '  disease) & degrades K!'
    ], '#eef4fa', C.blue)
  ),

  'apes-pop-growth-factors': () => svgWrap(560, 236, 'Density-dependent limiting factors (disease, competition, predation) vs Density-independent factors (drought, wildfire, flood)',
    mbox(14, 16, 258, 134, [
      { t: 'Density-Dependent Factors · 密度制约', size: 10, weight: 700, color: C.blue },
      'Impact intensifies as population density ↑',
      '• Competition for food, water, territory',
      '• Infectious disease & parasites',
      '• Predation (Biotic factors primarily!)'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 134, [
      { t: 'Density-Independent Factors · 非密度制约', size: 10, weight: 700, color: C.rust },
      'Kills same fraction regardless of density!',
      '• Hurricanes, floods, wildfires, freezes',
      '• Volcanic eruptions, toxic chemical spills',
      '(Abiotic disasters primarily!)'
    ], '#fbeee9', C.rust) +
    mbox(14, 164, 532, 56, [
      { t: 'Biotic Potential vs Environmental Resistance: K is set where limiting factors balance max reproductive rate!', size: 9.1, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-age-structure': () => svgWrap(560, 248, 'Three Age Structure Diagram shapes: Expanding pyramid (rapid growth), Column (stable/zero growth), and Inverted top-heavy (declining population)',
    txt(280, 18, 'Age Structure Diagrams & Population Momentum · 年龄金字塔', C.ink, 11, 'middle', 700) +
    // Rapid Growth Triangle (left)
    `<rect x="14" y="30" width="170" height="142" rx="6" fill="#fbeee9" stroke="${C.rust}" stroke-width="1.4"/>` +
    txt(99, 46, 'Rapid Growth · 快速增长', C.rust, 9.6, 'middle', 700) +
    `<polygon points="99,56 154,132 44,132" fill="${C.rustFill}" stroke="${C.rust}" stroke-width="1.6"/>` +
    txt(99, 148, 'Wide Base (High TFR)', C.ink, 8.9, 'middle', 600) +
    txt(99, 161, 'e.g., Nigeria, Kenya', C.muted, 8.6, 'middle') +
    // Stable Column (middle)
    `<rect x="195" y="30" width="170" height="142" rx="6" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.4"/>` +
    txt(280, 46, 'Slow / Stable · 稳定型', C.blue, 9.6, 'middle', 700) +
    `<polygon points="256,56 304,56 318,132 242,132" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="1.6"/>` +
    txt(280, 148, 'Even Column (TFR ≈ 2.1)', C.ink, 8.9, 'middle', 600) +
    txt(280, 161, 'e.g., USA, France', C.muted, 8.6, 'middle') +
    // Declining Top-Heavy (right)
    `<rect x="376" y="30" width="170" height="142" rx="6" fill="#e8f4ef" stroke="${C.teal}" stroke-width="1.4"/>` +
    txt(461, 46, 'Declining · 负增长/老龄化', C.teal, 9.6, 'middle', 700) +
    `<polygon points="434,56 488,56 500,94 480,132 442,132 422,94" fill="${C.tealFill}" stroke="${C.teal}" stroke-width="1.6"/>` +
    txt(461, 148, 'Narrow Base (TFR < 2.1)', C.ink, 8.9, 'middle', 600) +
    txt(461, 161, 'e.g., Japan, Germany', C.muted, 8.6, 'middle') +
    mbox(14, 184, 532, 50, [
      { t: 'Population Momentum (人口惯性): Even if TFR drops to 2.1 today, a wide pre-reproductive (0–14) base keeps growing for decades!', size: 8.9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-total-fertility-rate': () => svgWrap(560, 238, 'Total Fertility Rate (TFR), Replacement-Level Fertility (2.1), Infant Mortality Rate, and socio-economic drivers lowering TFR',
    mbox(14, 14, 260, 122, [
      { t: 'Key Fertility Metrics · 生育核心指标', size: 10.1, weight: 700, color: C.blue },
      'TFR = Avg children per woman in lifetime',
      'Replacement-Level Fertility (RLF) ≈ 2.1',
      '(Slightly > 2.0 to offset pre-reprod. deaths)',
      'High Infant Mortality (IMR) → Higher TFR'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 122, [
      { t: 'Top Drivers Lowering TFR (FRQ ★)', size: 10.1, weight: 700, color: C.teal },
      '1. Women’s Education & Career access ★',
      '2. Access to Family Planning / Contraception',
      '3. Delayed Age at First Marriage/Child',
      '4. Urbanization & Lower Infant Mortality'
    ], '#e8f4ef', C.teal) +
    mbox(14, 150, 532, 72, [
      { t: 'APES FRQ Writing Rule · 人口政策得分要点', size: 9.9, weight: 700, color: C.amber },
      'Always connect women’s education → economic independence & delayed childbearing → LOWER TFR → slower population growth!'
    ], '#fdf4e3', C.amber)
  ),

  'apes-human-pop-rule70': () => svgWrap(560, 240, 'Human population math equations: Natural Growth Rate r = (CBR - CDR)/10, Global Growth with Migration, and Rule of 70 Doubling Time',
    mbox(14, 14, 260, 126, [
      { t: 'Growth Rate Formulas · 人口增长率', size: 10.1, weight: 700, color: C.blue },
      'CBR & CDR are per 1,000 people!',
      'Global r (%) = (CBR − CDR) / 10',
      'National r (%) = [(CBR+Imm)−(CDR+Em)] / 10',
      'Ex: CBR=25, CDR=5 → r = 20/10 = 2.0%'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 126, [
      { t: 'Rule of 70 (Doubling Time) ★', size: 10.1, weight: 700, color: C.rust },
      'Doubling Time (yrs) = 70 / r  (Keep r in %!)',
      'NEVER convert r=2% to 0.02!!',
      'Ex: r = 2.0% → 70 / 2 = 35 years!',
      'Ex: Doubles in 14 yrs → r = 70 / 14 = 5.0%'
    ], '#fbeee9', C.rust) +
    mbox(14, 154, 532, 70, [
      { t: 'Malthusian Theory vs Modern Reality · 马尔萨斯与承载力', size: 9.9, weight: 700, color: C.amber },
      'Malthus warned exponential population outruns linear food; technology (Green Revolution) raised K but ecological overshoot looms.'
    ], '#fdf4e3', C.amber)
  ),

  'apes-demographic-transition': () => svgWrap(560, 256, '4-Stage Demographic Transition Model plotting CBR, CDR, and Total Population from Pre-Industrial to Post-Industrial stages',
    axes(54, 34, 356, 178, 'Rate / Pop.', 'Industrialization Stage (1 → 4)') +
    // Stage vertical dividers at x=128, 206, 284
    `<line x1="128" y1="38" x2="128" y2="178" stroke="${C.grid}" stroke-width="1.4"/>` +
    `<line x1="206" y1="38" x2="206" y2="178" stroke="${C.grid}" stroke-width="1.4"/>` +
    `<line x1="284" y1="38" x2="284" y2="178" stroke="${C.grid}" stroke-width="1.4"/>` +
    // CBR (Blue): high S1-S2, drops steeply S3, low S4
    `<path d="M58 64 H194 C228 64, 252 134, 294 148 H350" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    // CDR (Rust): high S1, drops steeply S2, stays low S3-S4
    `<path d="M58 70 H118 C148 70, 168 136, 212 146 H350" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
    // Total Pop (Teal dashed): low S1, rockets S2-S3, levels S4
    `<path d="M58 166 H124 C178 162, 232 104, 294 56 H350" fill="none" stroke="${C.teal}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
    txt(92, 48, 'Stage 1', C.slate, 9, 'middle', 700) + txt(168, 48, 'Stage 2', C.rust, 9, 'middle', 700) +
    txt(245, 48, 'Stage 3', C.amber, 9, 'middle', 700) + txt(320, 48, 'Stage 4', C.teal, 9, 'middle', 700) +
    txt(186, 78, 'CBR', C.blue, 9, 'middle', 700) + txt(150, 134, 'CDR↓', C.rust, 9, 'end', 700) +
    txt(332, 68, 'Total Pop', C.teal, 8.8, 'end', 700) +
    mbox(370, 22, 176, 198, [
      { t: 'DTM 4 Stages Summary', size: 9.8, weight: 700, color: C.ink },
      '• Stage 1 (Pre-Ind): High CBR',
      '  & High CDR → Slow growth',
      '• Stage 2 (Transitional):',
      '  Sanitation/meds drop CDR ★',
      '  ⇒ RAPID POP EXPLOSION!',
      '• Stage 3 (Industrial):',
      '  Women ed/urban drop CBR',
      '• Stage 4 (Post-Ind):',
      '  Low CBR ≈ Low CDR (ZPG)'
    ], '#eef4fa', C.blue)
  ),

  // === UNIT 4: EARTH SYSTEMS AND RESOURCES (9) ===
  'apes-plate-tectonics': () => svgWrap(560, 240, 'Three tectonic plate boundaries: Convergent (subduction/mountains), Divergent (rift/mid-ocean ridge), and Transform (fault earthquakes)',
    txt(280, 19, 'Tectonic Plate Boundaries & Geological Features · 板块边界三类型', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 132, [
      { t: 'Convergent (→ ←)', size: 10, weight: 700, color: C.rust },
      'Plates collide:',
      '• Ocean-Cont: Subduction',
      '  trench + Volcanic arc',
      '• Cont-Cont: Mountains',
      '  (Himalayas) + Quakes'
    ], '#fbeee9', C.rust) +
    mbox(195, 34, 170, 132, [
      { t: 'Divergent (← →)', size: 10, weight: 700, color: C.blue },
      'Plates pull apart:',
      '• Seafloor spreading',
      '• Mid-ocean ridges',
      '• Rift valleys (E. Africa)',
      '• Rising magma volcanoes'
    ], '#eef4fa', C.blue) +
    mbox(376, 34, 170, 132, [
      { t: 'Transform (↑ ↓)', size: 10, weight: 700, color: C.amber },
      'Plates slide sideways:',
      '• Friction locks & snaps',
      '• Strong EARTHQUAKES!',
      '• Ex: San Andreas Fault',
      '(Usually NO volcanoes!)'
    ], '#fdf4e3', C.amber) +
    mbox(14, 180, 532, 46, [
      { t: 'Driven by Mantle Convection Currents; Ring of Fire marks Pacific subduction zones (volcanoes + tsunamis).', size: 9.1, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-soil-horizons': () => svgWrap(560, 250, 'Soil profile horizons O, A (topsoil), E (leaching), B (subsoil), C (weathered parent rock), and R (bedrock) plus erosion causes',
    `<rect x="16" y="18" width="218" height="32" fill="#e8f4ef" stroke="${C.teal}" stroke-width="1.3"/>` +
    txt(125, 38, 'O Horizon · Organic Leaf Litter / Humus', C.teal, 9.2, 'middle', 700) +
    `<rect x="16" y="50" width="218" height="36" fill="#fdf4e3" stroke="${C.amber}" stroke-width="1.3"/>` +
    txt(125, 72, 'A Horizon · Topsoil (Minerals + Humus ★)', C.amber, 9.2, 'middle', 700) +
    `<rect x="16" y="86" width="218" height="30" fill="#f4f6f8" stroke="${C.slate}" stroke-width="1.3"/>` +
    txt(125, 105, 'E Horizon · Zone of Leaching (Eluviation)', C.slate, 9, 'middle', 650) +
    `<rect x="16" y="116" width="218" height="38" fill="#fbeee9" stroke="${C.rust}" stroke-width="1.3"/>` +
    txt(125, 139, 'B Horizon · Subsoil (Clay & Leached Ions)', C.rust, 9.1, 'middle', 700) +
    `<rect x="16" y="154" width="218" height="36" fill="#eef4fa" stroke="${C.blue}" stroke-width="1.3"/>` +
    txt(125, 176, 'C Horizon · Weathered Parent Material', C.blue, 9.1, 'middle', 700) +
    `<rect x="16" y="190" width="218" height="36" fill="#e4eaf0" stroke="${C.ink}" stroke-width="1.3"/>` +
    txt(125, 212, 'R Horizon · Solid Unweathered Bedrock', C.ink, 9.1, 'middle', 700) +
    mbox(250, 18, 296, 102, [
      { t: 'Soil Formation Factors · 成土因素', size: 10, weight: 700, color: C.teal },
      '• Parent Material weathering (Physical + Chemical)',
      '• Climate (warm/wet speeds weathering & leaching)',
      '• Organisms (decomposers build O & A humus)',
      '• Topography (steep slopes erode faster) & Time'
    ], '#e8f4ef', C.teal) +
    mbox(250, 130, 296, 96, [
      { t: 'Soil Erosion & Water Quality · 水土流失', size: 10, weight: 700, color: C.rust },
      '• Removing plant roots (tilling/clearcutting) exposes',
      '  A-horizon topsoil to wind & rain erosion!',
      '• Soil filters water; erosion causes river turbidity &',
      '  silts up fish spawning habitats.'
    ], '#fbeee9', C.rust)
  ),

  'apes-soil-texture-triangle': () => svgWrap(560, 250, 'USDA Soil Texture Triangle plotting % Clay, % Silt, and % Sand alongside Sand, Silt, Clay, and Loam physical properties',
    // Left half: True equilateral USDA ternary soil texture triangle: Top=(144,28), BL=(54,184), BR=(234,184)
    `<polygon points="144,28 54,184 234,184" fill="#f7faf9" stroke="${C.ink}" stroke-width="1.7"/>` +
    [0.2, 0.4, 0.6, 0.8].map(f => {
      const y = (184 - 156 * f).toFixed(1);
      const xL = (54 + 90 * f).toFixed(1), xR = (234 - 90 * f).toFixed(1);
      const b1 = (234 - 180 * f).toFixed(1), b2 = (54 + 180 * f).toFixed(1);
      return `<line x1="${xL}" y1="${y}" x2="${xR}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>` +
        `<line x1="${b1}" y1="184" x2="${xL}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>` +
        `<line x1="${b2}" y1="184" x2="${xR}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>` +
        txt(Number(xL) - 5, Number(y) + 3, `${Math.round(f*100)}`, C.rust, 8, 'end') +
        txt(Number(xR) + 5, Number(y) + 3, `${Math.round((1-f)*100)}`, C.blue, 8, 'start') +
        txt(Number(b1), 196, `${Math.round(f*100)}`, C.amber, 8, 'middle');
    }).join('') +
    txt(144, 19, '100% Clay', C.rust, 9, 'middle', 700) +
    txt(44, 108, '%Clay↑', C.rust, 8.4, 'end', 700) +
    txt(244, 108, '%Silt↓', C.blue, 8.4, 'start', 700) +
    txt(144, 212, '← % Sand (0 to 100%)', C.amber, 8.8, 'middle', 700) +
    // Soil A (80/10/10), Soil B = Loam (40/40/20), Soil C (15/20/65)
    pt(81.0, 168.4, 'A (Sandy)', 7, -4, C.amber, 'start') +
    pt(144.0, 152.8, 'B (Loam ★)', 7, 4, C.teal, 'start') +
    pt(148.5, 82.6, 'C (Clay)', -4, -9, C.rust, 'middle') +
    mbox(284, 16, 262, 218, [
      { t: 'Soil Particles & Permeability · 质地对比', size: 9.8, weight: 700, color: C.ink },
      '• Sand (0.05–2 mm): Largest pores →',
      '  HIGHEST Permeability, LOWEST H₂O hold',
      '• Silt (0.002–0.05 mm): Moderate both',
      '• Clay (<0.002 mm): Tiny pores → LOWEST',
      '  Permeability, HIGHEST H₂O hold & CEC',
      { t: 'Loam (~40% Sand / 40% Silt / 20% Clay) ★', size: 9.4, weight: 700, color: C.teal },
      'Balances drainage + aeration + moisture',
      '& nutrient retention (Sand+Silt+Clay=100%)'
    ], '#e8f4ef', C.teal)
  ),

  'apes-atmosphere-layers': () => svgWrap(560, 250, 'Five layers of Earth atmosphere (Troposphere, Stratosphere with Ozone, Mesosphere, Thermosphere, Exosphere) and temperature inversion profile',
    mbox(14, 16, 252, 42, [{ t: 'Thermosphere (Aurora / ISS · Temp ↑↑)', size: 9.5, weight: 700, color: C.purple }, 'Absorbs X-rays & extreme UV'], '#f4effa', C.purple) +
    mbox(14, 62, 252, 40, [{ t: 'Mesosphere (Coldest Layer · Meteors burn)', size: 9.5, weight: 700, color: C.slate }, 'Temp ↓ with altitude to −90°C'], '#f4f6f8', C.slate) +
    mbox(14, 106, 252, 48, [{ t: 'Stratosphere (Good O₃ Ozone Layer! ★)', size: 9.6, weight: 700, color: C.teal }, 'Temp ↑ with altitude (O₃ absorbs UV-B/C!)'], '#e8f4ef', C.teal) +
    mbox(14, 158, 252, 54, [{ t: 'Troposphere (0–12 km · Weather & Life)', size: 9.6, weight: 700, color: C.blue }, 'Temp ↓ with altitude · Densest air (75% mass)'], '#eef4fa', C.blue) +
    mbox(282, 16, 264, 114, [
      { t: 'Dry Atmosphere Composition · 大气成分', size: 10, weight: 700, color: C.blue },
      '• Nitrogen (N₂): ~78%',
      '• Oxygen (O₂): ~21%',
      '• Argon (Ar): ~0.93%',
      '• Carbon Dioxide (CO₂): ~0.04% (~420 ppm)',
      '• Water Vapor (H₂O): Variable 0–4%'
    ], '#eef4fa', C.blue) +
    mbox(282, 140, 264, 72, [
      { t: 'Mnemonic: "Try Surfing More Than Exercise"', size: 9.5, weight: 700, color: C.amber },
      'Troposphere → Stratosphere → Mesosphere →',
      'Thermosphere → Exosphere (Temp flips at each!)'
    ], '#fdf4e3', C.amber) +
    txt(280, 234, 'Good Ozone = Stratosphere (blocks UV)   |   Bad Ozone = Troposphere (photochemical smog pollutant!)', C.rust, 9.2, 'middle', 700)
  ),

  'apes-global-winds-coriolis': () => svgWrap(560, 248, 'Hadley, Ferrel, and Polar convection cells plus Coriolis deflection generating Trade Winds, Westerlies, and 30° deserts',
    txt(280, 18, 'Global Atmospheric Convection Cells & Coriolis Effect · 全球风带与科氏力', C.ink, 10.6, 'middle', 700) +
    mbox(14, 32, 260, 128, [
      { t: 'Hadley Cell (0° Equator ↔ 30° N/S) ★', size: 10, weight: 700, color: C.rust },
      '• 0° Equator: Warm moist air RISES, cools,',
      '  condenses → Tropical Rainforests (Rainy!)',
      '• 30° N & S: Cool DRY air SINKS, warms →',
      '  Major World Deserts (Sahara, Outback)!',
      '• Ferrel (30°–60°) · Polar (60°–90°)'
    ], '#fbeee9', C.rust) +
    mbox(286, 32, 260, 128, [
      { t: 'Coriolis Effect (Earth Rotation) · 偏转规律', size: 10, weight: 700, color: C.blue },
      '• Northern Hemisphere: Deflects RIGHT',
      '• Southern Hemisphere: Deflects LEFT',
      '• 0°–30°: Trade Winds (blow East → West)',
      '• 30°–60°: Prevailing Westerlies (West → East)',
      '• 60°–90°: Polar Easterlies (East → West)'
    ], '#eef4fa', C.blue) +
    mbox(14, 174, 532, 58, [
      { t: 'Why Deserts Band at 30° Latitude (FRQ Classic!): Descending dry Hadley-cell air warms adiabatically, preventing clouds!', size: 9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-watersheds': () => svgWrap(560, 236, 'Watershed drainage basin characteristics (area, slope, soil, vegetation) controlling runoff speed, infiltration, and pollutant loading',
    mbox(14, 16, 258, 128, [
      { t: 'Watershed · 流域定义与地形影响', size: 10.1, weight: 700, color: C.blue },
      'All land draining into a single river/bay',
      '• Steeper slope → Faster runoff, ↑ erosion',
      '• Clay/Pavement → Low infiltration, ↑ floods',
      '• Forests/Wetlands → Slow flow, filter N/P!'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 128, [
      { t: 'Chesapeake Bay Case Study (APES Classic)', size: 9.9, weight: 700, color: C.teal },
      '6-state watershed drains farms & cities',
      'Excess N & P fertilizer + manure runoff',
      '→ Algal blooms → Hypoxic Dead Zones!',
      'Fix: Riparian buffer strips & wetlands!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 158, 532, 62, [
      { t: 'Riparian Buffers (河岸缓冲植被带): Planted trees/grasses along streambanks trap sediment & absorb fertilizer before entering water!', size: 8.9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-solar-seasons': () => svgWrap(560, 236, 'Earth 23.5-degree axial tilt causing seasonal changes in insolation angle and day length (NOT distance from Sun)',
    mbox(14, 16, 258, 128, [
      { t: 'What ACTUALLY Causes Seasons · 四季成因', size: 10, weight: 700, color: C.amber },
      'Earth’s 23.5° AXIAL TILT as it orbits Sun!',
      '• June Solstice: N. Hem tilts TOWARD Sun',
      '  (Direct rays + longest day = Summer)',
      '• Dec Solstice: N. Hem tilts AWAY (Winter)'
    ], '#fdf4e3', C.amber) +
    mbox(288, 16, 258, 128, [
      { t: 'Angle of Insolation & Latitude · 太阳高度角', size: 10, weight: 700, color: C.blue },
      '• Equator (90° rays): Concentrated energy/m²',
      '• Poles (low oblique angle): Spread over larger',
      '  area + thicker atmosphere + high snow Albedo',
      '• Equinoxes (Mar/Sep): 12h day everywhere'
    ], '#eef4fa', C.blue) +
    mbox(14, 158, 532, 62, [
      { t: 'Classic Trap: Distance to Sun does NOT cause seasons! (Northern Hemisphere is actually CLOSEST to the Sun in January!)', size: 9.1, weight: 650, color: C.rust }
    ], '#fbeee9', C.rust)
  ),

  'apes-rain-shadow-climate': () => svgWrap(560, 248, 'Rain shadow effect: moist ocean air rises and cools on windward mountain slope causing rain, then descends warm and dry on leeward side',
    // Mountain polygon
    `<polygon points="108,184 268,54 438,184" fill="#e8eef3" stroke="${C.ink}" stroke-width="1.8"/>` +
    // Ocean on far left
    `<rect x="14" y="168" width="96" height="16" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="1.2"/>` +
    txt(62, 180, 'Ocean 海洋', C.blue, 8.8, 'middle', 700) +
    // Rising moist air arrows on windward
    arrow(102, 152, 186, 84, C.blue) +
    txt(126, 98, 'Windward 迎风坡', C.blue, 9.6, 'middle', 700) +
    txt(126, 112, 'Air rises, cools', C.teal, 8.8, 'middle', 650) +
    txt(126, 124, '→ Heavy RAIN!', C.teal, 9, 'middle', 700) +
    // Descending dry air arrows on leeward
    arrow(320, 84, 412, 152, C.rust) +
    txt(434, 98, 'Leeward 背风坡', C.rust, 9.6, 'middle', 700) +
    txt(434, 112, 'Air sinks, warms', C.amber, 8.8, 'middle', 650) +
    txt(434, 124, '→ DRY Rain Shadow!', C.rust, 9, 'middle', 700) +
    mbox(14, 194, 532, 42, [
      { t: 'Adiabatic Cooling (Rising air expands & rains on windward) → Dry air sinks & warms on leeward (e.g., Sierra Nevada → Mojave Desert)!', size: 8.8, weight: 650, color: C.ink }
    ], '#fdf4e3', C.amber)
  ),

  'apes-enso-elnino-lanina': () => svgWrap(560, 250, 'El Nino Southern Oscillation (ENSO) comparing Normal Pacific trade winds and Peru upwelling vs El Nino weakened trades and La Nina strengthened upwelling',
    txt(280, 18, 'El Niño–Southern Oscillation (ENSO) in Tropical Pacific · 厄尔尼诺与拉尼娜', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 170, 134, [
      { t: 'Normal Conditions · 常态', size: 9.8, weight: 700, color: C.teal },
      'Trade winds blow E → W',
      'Warm water piles in Asia',
      'Cold nutrient UPWELLING',
      'off Peru/S. America ★',
      '→ Rich anchovy fisheries!'
    ], '#e8f4ef', C.teal) +
    mbox(195, 30, 170, 134, [
      { t: 'El Niño · 厄尔尼诺 ★', size: 9.8, weight: 700, color: C.rust },
      'Trade winds WEAKEN/reverse',
      'Warm water sloshes EAST',
      'SUPPRESSES Peru upwelling!',
      '→ Fisheries crash; S. US/',
      'Peru floods; Aus/Asia drought'
    ], '#fbeee9', C.rust) +
    mbox(376, 30, 170, 134, [
      { t: 'La Niña · 拉尼娜', size: 9.8, weight: 700, color: C.blue },
      'Trade winds EXTRA STRONG',
      'Stronger cold UPWELLING',
      'off South America!',
      '→ Cooler E. Pacific; Wetter',
      'Asia/Aus; Drier S. US'
    ], '#eef4fa', C.blue) +
    mbox(14, 178, 532, 56, [
      { t: 'Thermocline Rule: During El Niño, the eastern Pacific thermocline DEEPENS, blocking cold nutrient-rich deep water from rising!', size: 9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  // === UNIT 5: LAND AND WATER USE (17) ===
  'apes-tragedy-commons': () => svgWrap(560, 236, 'Tragedy of the Commons mechanism showing individual self-interest overexploiting shared unregulated resources and policy solutions',
    mbox(14, 16, 258, 128, [
      { t: 'The Tragedy Mechanism (Hardin) · 悲剧机制', size: 9.9, weight: 700, color: C.rust },
      'Shared, open-access, UNREGULATED resource',
      'Individual gets 100% benefit of extra use,',
      'while depletion cost is SHARED by everyone!',
      'Ex: Overfishing, overgrazing, CO₂ in air'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 128, [
      { t: 'Solutions to Prevent Depletion · 解决对策', size: 9.9, weight: 700, color: C.teal },
      '1. Government Regulation (quotas, permits)',
      '2. Private Property Rights / Ownership',
      '3. Community Self-Governance (Ostrom)',
      '4. Pigouvian Taxes / Cap-and-Trade'
    ], '#e8f4ef', C.teal) +
    mbox(14, 158, 532, 62, [
      { t: 'APES FRQ Tip: Always explain BOTH why the resource is shared/unregulated AND how short-term self-interest depletes it!', size: 9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-clearcutting': () => svgWrap(560, 236, 'Environmental impacts of clearcutting forests: soil erosion, stream warming, carbon release, and flooding vs economic timber yield',
    mbox(14, 16, 170, 128, [{ t: 'Soil & Water Impacts', size: 9.8, weight: 700, color: C.rust }, 'No roots → Erosion ↑', 'Runoff & Flooding ↑', 'Stream turbidity ↑', 'No shade → Water T ↑'], '#fbeee9', C.rust) +
    mbox(195, 16, 170, 128, [{ t: 'Climate & Biodiversity', size: 9.8, weight: 700, color: C.amber }, 'Less CO₂ absorbed', 'Burning slash → CO₂ ↑', 'Habitat loss &', 'fragmentation!'], '#fdf4e3', C.amber) +
    mbox(376, 16, 170, 128, [{ t: 'Why Used (Trade-Off)', size: 9.8, weight: 700, color: C.blue }, 'Cheapest/fastest timber', 'harvest; creates', 'sunlit open areas for', 'shade-intolerant trees'], '#eef4fa', C.blue) +
    mbox(14, 158, 532, 62, [
      { t: 'Note: Tree Plantations (Monocultures) have LOW biodiversity & high pest vulnerability compared to natural old-growth forests!', size: 9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-green-revolution': () => svgWrap(560, 238, 'The Green Revolution pillars (mechanization, HYV/GMOs, synthetic fertilizer, irrigation, pesticides) and environmental trade-offs',
    mbox(14, 14, 260, 134, [
      { t: 'Green Revolution Innovations · 绿色革命核心', size: 9.9, weight: 700, color: C.teal },
      '• High-Yield Varieties (HYV) & GMOs',
      '• Heavy Synthetic Fertilizers (N, P, K)',
      '• Chemical Pesticides & Herbicides',
      '• Mechanized Fossil-Fuel Machinery & Irrigation',
      '✓ Massively boosted global food per hectare!'
    ], '#e8f4ef', C.teal) +
    mbox(286, 14, 260, 134, [
      { t: 'Environmental Trade-Offs · 环境代价', size: 9.9, weight: 700, color: C.rust },
      '• Monoculture → Low genetic diversity!',
      '• Fertilizer runoff → Aquatic Eutrophication',
      '• Soil erosion, salinization & aquifer depletion',
      '• Pesticide treadmill (pest resistance ↑)',
      '• High fossil fuel CO₂ emissions!'
    ], '#fbeee9', C.rust) +
    mbox(14, 162, 532, 60, [
      { t: 'GMO Trade-Offs: Drought/pest resistance (Bt crops ↓ insecticide) vs loss of genetic diversity & superweed cross-pollination.', size: 9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-ag-impacts': () => svgWrap(560, 236, 'Agricultural soil degradation pathways: tilling erosion, slash-and-burn, synthetic vs organic fertilizer, and soil salinization',
    mbox(14, 16, 170, 128, [{ t: 'Tilling & Slash-Burn', size: 9.8, weight: 700, color: C.rust }, 'Plowing breaks root', 'structure → wind/rain', 'topsoil erosion &', 'soil CO₂ release!'], '#fbeee9', C.rust) +
    mbox(195, 16, 170, 128, [{ t: 'Synthetic vs Organic', size: 9.8, weight: 700, color: C.blue }, 'Synthetic: Fast NPK,', 'fossil-fuel energy,', 'leaches easily!', 'Organic: Builds humus'], '#eef4fa', C.blue) +
    mbox(376, 16, 170, 128, [{ t: 'Desertification & Salt', size: 9.8, weight: 700, color: C.amber }, 'Overgrazing + drought', 'turns arid grassland', 'into desert; salts', 'crust topsoil!'], '#fdf4e3', C.amber) +
    mbox(14, 158, 532, 62, [
      { t: 'Soil Salinization Mechanism: Repeated irrigation water evaporates → dissolved salts stay behind → toxic to crop roots!', size: 9, weight: 650, color: C.rust }
    ], '#fbeee9', C.rust)
  ),

  'apes-irrigation-methods': () => svgWrap(560, 248, 'Four irrigation methods compared by water efficiency, cost, and waterlogging/salinization risk: Furrow, Flood, Spray, and Drip',
    txt(280, 18, 'Four Irrigation Methods: Efficiency vs Cost & Impact · 灌溉方式对比', C.ink, 10.8, 'middle', 700) +
    mbox(14, 30, 128, 124, [{ t: '1. Furrow · 沟灌', size: 9.6, weight: 700, color: C.slate }, '~65% efficient', 'Trenches between', 'crop rows; cheap', 'High runoff/evap'], '#f4f6f8', C.slate) +
    mbox(148, 30, 130, 124, [{ t: '2. Flood · 漫灌', size: 9.6, weight: 700, color: C.rust }, '~70–80% efficient', 'Floods whole field', 'High WATERLOGGING', '& salinization risk!'], '#fbeee9', C.rust) +
    mbox(284, 30, 130, 124, [{ t: '3. Spray · 喷灌', size: 9.6, weight: 700, color: C.blue }, '~75–85% efficient', 'Overhead nozzles', 'Needs energy/pumps', 'Wind evaporation'], '#eef4fa', C.blue) +
    mbox(420, 30, 126, 124, [{ t: '4. Drip · 滴灌 ★', size: 9.6, weight: 700, color: C.teal }, '>95% efficient!', 'Hoses right at roots', 'Minimal evaporation', 'High upfront cost'], '#e8f4ef', C.teal) +
    mbox(14, 168, 532, 64, [
      { t: 'Ogallala Aquifer Depletion (APES Classic!): Pumping groundwater faster than recharge → Water table drops & saltwater intrusion near coasts!', size: 8.8, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-pest-control': () => svgWrap(560, 238, 'The Pesticide Treadmill showing artificial selection for resistant pests and genetically engineered pest-resistant crops',
    mbox(14, 24, 118, 84, [{ t: '1. Spray Pesticide', size: 9.6, weight: 700, color: C.blue }, 'Kills 95% of', 'susceptible pests', '(and predators!)'], '#eef4fa', C.blue) +
    arrow(134, 66, 148, 66, C.amber) +
    mbox(150, 24, 122, 84, [{ t: '2. Resistant Survive', size: 9.5, weight: 700, color: C.rust }, 'Few pests with', 'pre-existing gene', 'mutation survive'], '#fbeee9', C.rust) +
    arrow(274, 66, 288, 66, C.amber) +
    mbox(290, 24, 122, 84, [{ t: '3. Reproduce Fast', size: 9.5, weight: 700, color: C.amber }, 'Pass resistance', 'allele to next', 'generation!'], '#fdf4e3', C.amber) +
    arrow(414, 66, 428, 66, C.amber) +
    mbox(430, 24, 116, 84, [{ t: '4. Treadmill Loop', size: 9.5, weight: 700, color: C.purple }, 'Need HIGHER dose', 'or NEW toxic', 'chemical!'], '#f4effa', C.purple) +
    mbox(14, 128, 532, 92, [
      { t: 'Natural Selection Drives Pesticide Resistance · 抗药性进化本质', size: 10, weight: 700, color: C.rust },
      'Pesticides do NOT "cause" mutations — they SELECT for already-present resistant individuals (classic evolution link)!',
      'Also watch non-target harm: broad-spectrum insecticides wipe out pollinators (bees) and natural predator insects.'
    ], '#fbeee9', C.rust)
  ),

  'apes-meat-production': () => svgWrap(560, 240, 'Comparison of CAFOs (concentrated animal feeding operations) vs Free-Range Grazing and ecological footprint of beef vs plant protein',
    mbox(14, 14, 260, 134, [
      { t: 'CAFOs / Feedlots · 集约化养殖场', size: 9.9, weight: 700, color: C.rust },
      '✓ High meat output, low land area, cheap',
      '✕ Manure lagoons → N/P runoff & pathogens',
      '✕ Routine antibiotics → Resistant bacteria!',
      '✕ Massive CH₄ & CO₂ + crowded disease risk'
    ], '#fbeee9', C.rust) +
    mbox(286, 14, 260, 134, [
      { t: 'Free-Range Grazing · 放牧养殖', size: 9.9, weight: 700, color: C.teal },
      '✓ Less antibiotics, organic manure fertilizer',
      '✓ No concentrated toxic manure lagoons',
      '✕ Requires MUCH MORE land (higher cost)',
      '✕ Overgrazing → Soil compaction & erosion!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 162, 532, 62, [
      { t: '10% Rule Link: Producing 1 kg of beef takes ~20× more land/water & emits far more CH₄ than 1 kg of beans or chicken!', size: 9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-overfishing': () => svgWrap(560, 236, 'Commercial overfishing methods (bottom trawling, longlines, drift nets), bycatch, fishery collapse, and sustainable regulations',
    mbox(14, 16, 258, 128, [
      { t: 'Destructive Fishing Practices · 破坏性捕捞', size: 9.9, weight: 700, color: C.rust },
      '• Bottom Trawling: Scrapes seafloor corals!',
      '• Drift/Purse-Seine Nets: Massive BYCATCH',
      '  (unintended turtles, dolphins, sharks killed)',
      '• Fishing down the food web → Collapse!'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 128, [
      { t: 'Sustainable Fishery Solutions · 可持续管理', size: 9.9, weight: 700, color: C.teal },
      '• Individual Transferable Quotas (ITQs)',
      '• Marine Protected Areas (No-take zones)',
      '• Turtle Excluder Devices (TEDs) ↓ bycatch',
      '• Catch limits set at/below MSY (K/2)!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 158, 532, 62, [
      { t: 'Open ocean fisheries are a textbook TRAGEDY OF THE COMMONS requiring international treaties & catch quotas!', size: 9.1, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-mining-impacts': () => svgWrap(560, 240, 'Surface mining (open-pit, strip, mountaintop removal) vs subsurface mining, overburden/tailings, acid mine drainage, and SMCRA reclamation',
    mbox(14, 14, 260, 130, [
      { t: 'Surface Mining (Strip / Open-Pit / MTR)', size: 9.9, weight: 700, color: C.rust },
      'Removes soil & rock OVERBURDEN (spoils)',
      '• Mountaintop Removal buries valley streams!',
      '• Huge habitat loss, dust & soil erosion',
      '• Safer & cheaper than underground mining'
    ], '#fbeee9', C.rust) +
    mbox(286, 14, 260, 130, [
      { t: 'Acid Mine Drainage & Tailings · 酸性矿山废水', size: 9.8, weight: 700, color: C.amber },
      'Sulfur rock (FeS₂) + Air + Water → H₂SO₄!',
      'Lowers stream pH & leaches toxic heavy metals',
      'Slag/Tailings ponds leak cyanide/mercury',
      'Subsurface: Cave-ins, black lung, methane'
    ], '#fdf4e3', C.amber) +
    mbox(14, 158, 532, 66, [
      { t: 'SMCRA Reclamation (矿区复垦): Law requires coal mines to restore land contour, replace topsoil, replant native species & treat water!', size: 8.8, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-urbanization-sprawl': () => svgWrap(560, 238, 'Impacts of urbanization and urban sprawl: impervious surfaces, urban heat island, saltwater intrusion, and smart growth solutions',
    mbox(14, 14, 260, 130, [
      { t: 'Environmental Impacts of Urbanization', size: 9.9, weight: 700, color: C.rust },
      '• Impervious Pavement → Flash flooding &',
      '  polluted runoff; aquifer recharge DROPS!',
      '• Urban Heat Island (dark asphalt = low albedo)',
      '• Coastal pumping → Saltwater Intrusion!',
      '• Urban Sprawl → Highway CO₂ & habitat loss'
    ], '#fbeee9', C.rust) +
    mbox(286, 14, 260, 130, [
      { t: 'Smart Growth & Sustainable Cities · 精明增长', size: 9.9, weight: 700, color: C.teal },
      '• Mixed-use walkable high-density zoning',
      '• Public transit & bike lanes (↓ car VMT)',
      '• Urban Growth Boundaries & greenbelts',
      '• Green roofs & trees (↑ shade & albedo)',
      '• Infill development on brownfields'
    ], '#e8f4ef', C.teal) +
    mbox(14, 158, 532, 64, [
      { t: 'Urban Heat Island Fix: Plant shade trees (evapotranspiration cooling) + light-colored high-albedo roofs/pavement!', size: 9.1, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-ecological-footprint': () => svgWrap(560, 232, 'Ecological footprint (global hectares per capita) comparing developed vs developing nations and IPAT equation',
    mbox(14, 16, 258, 126, [
      { t: 'Ecological Footprint · 生态足迹 (gha)', size: 10, weight: 700, color: C.blue },
      'Land & water area required to supply a',
      'person’s resources AND absorb CO₂ waste!',
      'Developed nations (US) = MUCH higher per',
      'capita footprint than developing nations!'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 126, [
      { t: 'IPAT Equation · 环境压力方程', size: 10, weight: 700, color: C.purple },
      'I = P × A × T',
      'Impact = Population × Affluence × Tech',
      '• Affluence (consumption/meat/cars) ↑ I',
      '• Green Tech (solar/efficiency) can ↓ I!'
    ], '#f4effa', C.purple) +
    mbox(14, 156, 532, 60, [
      { t: 'Overshoot: Humanity’s global footprint exceeds Earth’s biocapacity (~1.7 Earths) — living off natural capital!', size: 9.1, weight: 650, color: C.rust }
    ], '#fbeee9', C.rust)
  ),

  'apes-sustainability-msy': () => svgWrap(560, 236, 'Three pillars of sustainability, environmental indicators, and Maximum Sustainable Yield (MSY) at half carrying capacity K/2',
    mbox(14, 16, 258, 128, [
      { t: 'Maximum Sustainable Yield (MSY) ★', size: 10, weight: 700, color: C.teal },
      'Max harvest rate without depleting stock',
      'Occurs at N = K / 2 (steepest slope on',
      'logistic S-curve = fastest growth rate!)',
      'Harvesting > MSY causes population crash!'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 128, [
      { t: 'Five Global Sustainability Indicators', size: 10, weight: 700, color: C.blue },
      '1. Biological Diversity (extinction rate)',
      '2. Food Production per capita',
      '3. Avg Global Surface Temp & CO₂',
      '4. Human Population · 5. Resource Depletion'
    ], '#eef4fa', C.blue) +
    mbox(14, 158, 532, 62, [
      { t: 'Sustainability Core Rule: Never harvest renewable resources faster than they naturally replenish!', size: 9.2, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-urban-runoff': () => svgWrap(560, 234, 'Green infrastructure methods to reduce urban stormwater runoff: permeable pavement, rain gardens, green roofs, and urban tree canopy',
    txt(280, 19, 'Methods to Reduce Urban Stormwater Runoff · 缓解城市径流四招', C.ink, 10.8, 'middle', 700) +
    mbox(14, 34, 128, 114, [{ t: 'Permeable Pavement', size: 9.5, weight: 700, color: C.blue }, 'Porous concrete/', 'pavers let rain', 'infiltrate into', 'soil & aquifers!'], '#eef4fa', C.blue) +
    mbox(148, 34, 130, 114, [{ t: 'Green Roofs · 绿屋顶', size: 9.5, weight: 700, color: C.teal }, 'Soil + plants on', 'rooftops absorb', 'rain & cool urban', 'heat island!'], '#e8f4ef', C.teal) +
    mbox(284, 34, 130, 114, [{ t: 'Rain Gardens / Swales', size: 9.4, weight: 700, color: C.purple }, 'Planted basins', 'capture street', 'runoff & filter', 'oil/heavy metals'], '#f4effa', C.purple) +
    mbox(420, 34, 126, 114, [{ t: 'Trees & Vertical Build', size: 9.4, weight: 700, color: C.amber }, 'Building UP saves', 'open green soil;', 'roots slow &', 'absorb rainfall'], '#fdf4e3', C.amber) +
    mbox(14, 162, 532, 56, [
      { t: 'Key Hydrologic Goal: Convert fast polluted SURFACE RUNOFF back into slow filtered GROUNDWATER INFILTRATION!', size: 9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-ipm-strategies': () => svgWrap(560, 240, 'Integrated Pest Management (IPM) pyramid combining biocontrol, crop rotation, intercropping, mechanical traps, and minimal targeted chemical use',
    mbox(14, 14, 260, 132, [
      { t: 'IPM Toolkit (Minimize Toxic Chemicals) ★', size: 9.9, weight: 700, color: C.teal },
      '1. Biological Control: Natural predators (ladybugs)',
      '2. Cultural: Crop rotation & intercropping',
      '3. Mechanical: Pheromone traps, hand-weeding',
      '4. Targeted narrow-spectrum pesticide ONLY as',
      '   LAST RESORT when damage > economic threshold!'
    ], '#e8f4ef', C.teal) +
    mbox(286, 14, 260, 132, [
      { t: 'IPM Pros & Trade-Offs · 利弊权衡', size: 9.9, weight: 700, color: C.amber },
      '✓ Slashes chemical runoff, toxicity & resistance',
      '✓ Protects pollinators & human health',
      '✕ More labor-intensive & complex to manage',
      '✕ Risk: Non-native biocontrol can turn INVASIVE',
      '  (e.g., Cane Toads in Australia!)'
    ], '#fdf4e3', C.amber) +
    mbox(14, 160, 532, 64, [
      { t: 'IPM Goal: Manage pests below economic injury level — NOT 100% total eradication (which triggers pesticide treadmill)!', size: 9, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-sustainable-ag': () => svgWrap(560, 246, 'Soil conservation methods: contour plowing, terracing, no-till farming, strip cropping, windbreaks, cover crops, and rotational grazing',
    txt(280, 18, 'Sustainable Agriculture & Soil Conservation · 可持续农业保土方法', C.ink, 10.8, 'middle', 700) +
    mbox(14, 30, 170, 96, [{ t: 'Slope Erosion Fixes', size: 9.8, weight: 700, color: C.teal }, 'Contour Plowing: Across slope', 'Terracing: Flat steps on hills', 'Slows runoff velocity!'], '#e8f4ef', C.teal) +
    mbox(195, 30, 170, 96, [{ t: 'Wind & Cover Fixes', size: 9.8, weight: 700, color: C.blue }, 'Windbreaks (Shelterbelts): Trees', 'No-Till: Leave roots intact ★', 'Cover Crops: Winter soil shield'], '#eef4fa', C.blue) +
    mbox(376, 30, 170, 96, [{ t: 'Soil Fertility Fixes', size: 9.8, weight: 700, color: C.purple }, 'Crop Rotation (Legumes fix N!)', 'Green Manure / Compost', 'Limestone (CaCO₃) raises pH'], '#f4effa', C.purple) +
    mbox(14, 140, 532, 92, [
      { t: 'Rotational Grazing & Strip Cropping · 轮牧与条带间作', size: 9.9, weight: 700, color: C.amber },
      '• Rotational Grazing moves livestock across pastures periodically so grass roots recover → prevents overgrazing & erosion!',
      '• Strip/Intercropping alternates tall & dense cover crops → slows water, blocks pests & boosts soil biodiversity.'
    ], '#fdf4e3', C.amber)
  ),

  'apes-aquaculture': () => svgWrap(560, 232, 'Aquaculture (fish farming) benefits for food security and wild stocks vs environmental risks of waste, disease, and escaped non-natives',
    mbox(14, 16, 258, 134, [
      { t: 'Aquaculture Benefits · 水产养殖优势', size: 10, weight: 700, color: C.teal },
      '✓ High protein efficiency in small space',
      '✓ Low fuel cost vs ocean trawling fleets',
      '✓ Reduces fishing pressure on wild stocks',
      '✓ Reliable year-round food supply'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 134, [
      { t: 'Environmental Risks · 养殖环境风险', size: 10, weight: 700, color: C.rust },
      '✕ Concentrated fish waste → Eutrophication',
      '✕ Crowded pens → Disease & sea lice spread',
      '✕ Escaped farmed/GMO fish compete w/ wild',
      '✕ Clearing coastal mangroves for shrimp ponds!'
    ], '#fbeee9', C.rust) +
    mbox(14, 164, 532, 52, [
      { t: 'Sustainable Fix: Closed-loop recirculating tanks + herbivorous fish (tilapia/carp) instead of wild-fish-fed salmon!', size: 9, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-sustainable-forestry': () => svgWrap(560, 236, 'Sustainable forestry practices: selective cutting, reforestation, prescribed burns, and integrated forest pest management',
    txt(280, 19, 'Sustainable Forestry & Prescribed Burns · 可持续林业管理', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 170, 114, [{ t: 'Selective Cutting', size: 9.8, weight: 700, color: C.teal }, 'Harvest only mature/', 'selected trees; keeps', 'canopy, roots &', 'uneven-aged habitat'], '#e8f4ef', C.teal) +
    mbox(195, 34, 170, 114, [{ t: 'Prescribed Burns ★', size: 9.8, weight: 700, color: C.amber }, 'Controlled low fires', 'clear dry dead brush', '→ Prevents massive', 'crown wildfires!'], '#fdf4e3', C.amber) +
    mbox(376, 34, 170, 114, [{ t: 'Reforestation & FSC', size: 9.8, weight: 700, color: C.blue }, 'Replant native mixed', 'species; buy FSC-', 'certified lumber;', 'remove infected trees'], '#eef4fa', C.blue) +
    mbox(14, 162, 532, 58, [
      { t: 'Fire Ecology Insight: Decades of total fire suppression builds up huge dead fuel loads → catastrophic megafires!', size: 9.1, weight: 650, color: C.rust }
    ], '#fbeee9', C.rust)
  ),

  // === UNIT 6: ENERGY RESOURCES AND CONSUMPTION (13) ===
  'apes-renewable-nonrenew': () => svgWrap(560, 234, 'Renewable vs Nonrenewable energy classification based on human replenishment timescales',
    mbox(14, 16, 258, 134, [
      { t: 'Nonrenewable Resources · 不可再生', size: 10.1, weight: 700, color: C.rust },
      'Finite stocks formed over millions of years',
      'Depleted MUCH faster than replenished',
      '• Fossil Fuels: Coal, Oil (Petroleum), Nat. Gas',
      '• Nuclear Fuel: Uranium-235 (Fission ★)'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 134, [
      { t: 'Renewable Resources · 可再生能源', size: 10.1, weight: 700, color: C.teal },
      'Replenished naturally on human timescales',
      '• Perpetual: Solar, Wind, Geothermal, Hydro',
      '• Potentially Renewable: Biomass / Wood',
      '  (Can still be depleted if overharvested!)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 164, 532, 54, [
      { t: 'Classic Trap: Nuclear power emits ZERO direct CO₂, yet it is NONRENEWABLE because U-235 ore is finite!', size: 9.1, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-global-energy-use': () => svgWrap(560, 236, 'Global energy consumption disparities between developed and developing nations and transition from wood to fossil fuels',
    mbox(14, 16, 258, 132, [
      { t: 'Developed vs Developing Nations · 能耗差异', size: 9.9, weight: 700, color: C.blue },
      '• Developed: FAR HIGHER per-capita energy',
      '  (dominated by Oil, Natural Gas, Coal, Nuclear)',
      '• Developing: Lower per-capita; relies more on',
      '  subsistence Biomass (wood, dung, charcoal)'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 132, [
      { t: 'Industrialization Shift · 工业化转型', size: 9.9, weight: 700, color: C.amber },
      'As developing economies industrialize:',
      'Commercial fossil fuel demand rockets ↑',
      'Worldwide dominant fuel: Fossil Fuels (~80%)',
      'Energy Units: 1 kWh = 3.6 MJ; 1 MW = 1,000 kW'
    ], '#fdf4e3', C.amber) +
    mbox(14, 162, 532, 58, [
      { t: 'APES Math Must-Know: Energy (kWh) = Power (kW) × Time (h)  |  Efficiency = (Useful Output / Total Input) × 100%', size: 9.1, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-fuel-types-cogeneration': () => svgWrap(560, 246, 'Coal formation stages (Peat->Lignite->Bituminous->Anthracite), crude oil fractional distillation, natural gas, and cogeneration',
    txt(280, 18, 'Fossil Fuel Grades, Uses & Cogeneration (CHP) · 燃料类型与热电联产', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 532, 56, [
      { t: 'Coal Rank Progression (More Heat & Pressure over Millions of Years → Higher Carbon & Energy Density)', size: 9.5, weight: 700, color: C.ink },
      'Peat (Precursor)  →  Lignite (Lowest)  →  Bituminous (Most abundant, high S)  →  Anthracite (Highest heat, cleanest coal!)'
    ], '#f4f6f8', C.slate) +
    mbox(14, 98, 260, 132, [
      { t: 'Oil, Natural Gas & Tar Sands · 油气资源', size: 9.9, weight: 700, color: C.blue },
      '• Crude Oil: Refined by boiling point into',
      '  gasoline, diesel, jet fuel (Transport #1)',
      '• Natural Gas (CH₄): Cleanest fossil fuel',
      '  (~½ CO₂ of coal; little SO₂/PM — watch leaks!)',
      '• Tar Sands (Bitumen): High energy/water cost'
    ], '#eef4fa', C.blue) +
    mbox(286, 98, 260, 132, [
      { t: 'Cogeneration (CHP) · 热电联产 ★', size: 9.9, weight: 700, color: C.teal },
      'Uses ONE fuel source to generate BOTH:',
      '1. Electricity (spinning turbine)',
      '2. Useful Space/Water Heating (waste steam!)',
      'Boosts overall thermal efficiency from',
      '~35% (normal plant) up to ~80–90%!'
    ], '#e8f4ef', C.teal)
  ),

  'apes-energy-distribution': () => svgWrap(560, 232, 'Uneven geological distribution of fossil fuels and uranium across continents driving global trade and energy security',
    mbox(14, 16, 258, 128, [
      { t: 'Why Reserves Are Uneven · 地质分布不均', size: 10, weight: 700, color: C.amber },
      '• Coal: Ancient swampy terrestrial forests',
      '  (US, China, Russia, India, Australia)',
      '• Oil & Gas: Ancient marine plankton buried',
      '  under sediment (Middle East, US, Russia)'
    ], '#fdf4e3', C.amber) +
    mbox(288, 16, 258, 128, [
      { t: 'Economic & Geopolitical Effects', size: 10, weight: 700, color: C.blue },
      '• Heavy international fuel trade & tankers',
      '  (Oil spill risks during ocean transport)',
      '• Price volatility & supply disruptions',
      '• Drives shift to domestic renewables!'
    ], '#eef4fa', C.blue) +
    mbox(14, 158, 532, 58, [
      { t: 'Proven Reserves (探明储量): Economically & technologically extractable deposits — expands with fracking/new tech!', size: 9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-fossil-fuels-fracking': () => svgWrap(560, 248, 'Thermoelectric fossil fuel power plant workflow (Burn -> Boil -> Steam -> Turbine -> Generator) and hydraulic fracturing (fracking) impacts',
    txt(280, 18, 'Fossil Fuel Electricity Generation & Hydraulic Fracturing · 火电与水力压裂', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 120, 62, [{ t: '1. Combustion', size: 9.5, weight: 700, color: C.rust }, 'Coal/Gas burns', '→ Releases CO₂,', 'SO₂, NOₓ, Hg, PM'], '#fbeee9', C.rust) +
    arrow(136, 61, 148, 61, C.amber) +
    mbox(150, 30, 120, 62, [{ t: '2. Boiler Steam', size: 9.5, weight: 700, color: C.amber }, 'Heat boils water', 'into high-P steam'], '#fdf4e3', C.amber) +
    arrow(272, 61, 284, 61, C.amber) +
    mbox(286, 30, 120, 62, [{ t: '3. Turbine Spin', size: 9.5, weight: 700, color: C.blue }, 'Steam spins', 'turbine blades'], '#eef4fa', C.blue) +
    arrow(408, 61, 420, 61, C.amber) +
    mbox(422, 30, 124, 62, [{ t: '4. Generator', size: 9.5, weight: 700, color: C.teal }, 'Electromagnetic', 'induction → Grid!'], '#e8f4ef', C.teal) +
    mbox(14, 106, 532, 126, [
      { t: 'Hydraulic Fracturing ("Fracking") for Shale Gas/Oil · 水力压裂环境影响 ★', size: 10, weight: 700, color: C.rust },
      'High-pressure water + sand + proprietary chemicals injected deep into shale rock to fracture & release CH₄/oil.',
      '• Groundwater contamination (fracking fluids & leaking methane into drinking wells)',
      '• Huge freshwater consumption & toxic flowback wastewater disposal → Induced earthquakes!',
      '• Fugitive CH₄ methane leaks (powerful greenhouse gas) + VOC air emissions!'
    ], '#fbeee9', C.rust)
  ),

  'apes-nuclear-fission': () => svgWrap(560, 248, 'Nuclear fission chain reaction (U-235 + neutron), control rods, half-life decay formula, and Three Mile Island/Chernobyl/Fukushima risks',
    mbox(14, 14, 260, 134, [
      { t: 'Nuclear Fission · 核裂变发电', size: 10, weight: 700, color: C.blue },
      'Neutron splits U-235 → Heat → Steam → Turbine',
      'Control Rods (Boron/Cadmium) absorb neutrons',
      '✓ ZERO direct CO₂, SO₂, NOₓ, or smog!',
      '✓ Huge energy density (1 g U-235 ≈ tons coal)',
      '✕ NONRENEWABLE · Thermal water pollution!'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 134, [
      { t: 'Radioactive Waste & Accidents · 核废料与事故', size: 9.9, weight: 700, color: C.rust },
      'High-level spent rods stay lethal for 10,000+ yrs!',
      'Stored in cooling pools → dry casks (no permanent',
      'US repository; Yucca Mountain stalled).',
      'Accidents: Three Mile Island (partial), Chernobyl',
      '(graphite explosion), Fukushima (tsunami cooling)!'
    ], '#fbeee9', C.rust) +
    mbox(14, 162, 532, 70, [
      { t: 'Half-Life Formula (APES Math Favorite!) · 半衰期计算', size: 10, weight: 700, color: C.purple },
      'Remaining = Initial × (1/2)ⁿ   where n = (Total Time) / (Half-Life t₁/₂)   |   Ex: 4 half-lives leaves (1/2)⁴ = 1/16 (6.25%)!'
    ], '#f4effa', C.purple)
  ),

  'apes-biomass-energy': () => svgWrap(560, 236, 'Solid biomass (wood/charcoal) vs liquid biofuels (corn/sugarcane ethanol, biodiesel) comparing carbon neutrality with indoor air pollution and land use',
    mbox(14, 16, 258, 128, [
      { t: 'Solid Biomass (Wood, Charcoal, Dung)', size: 9.9, weight: 700, color: C.amber },
      'Cheap & widely available in developing nations',
      '✕ Deforestation & soil erosion if overcut',
      '✕ Indoor burning releases CO, PM₂.₅ & NOₓ',
      '  (major respiratory killer indoors!)'
    ], '#fdf4e3', C.amber) +
    mbox(288, 16, 258, 128, [
      { t: 'Liquid Biofuels (Ethanol & Biodiesel)', size: 9.9, weight: 700, color: C.teal },
      'Fermented corn/sugarcane or algae/veggie oil',
      '✓ "Modern Carbon" (plants recently took CO₂)',
      '✕ Corn ethanol has LOW EROI (heavy fossil',
      '  fertilizer, water & land competing w/ food!)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 158, 532, 62, [
      { t: 'Algae & Cellulosic (Switchgrass) Biofuels are far more sustainable than corn ethanol (higher yield, non-food land)!', size: 9, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-solar-pv-thermal': () => svgWrap(560, 240, 'Three solar technologies: Passive Solar Heating, Active Solar Thermal/CST, and Photovoltaic (PV) Semiconductor Cells with trade-offs',
    txt(280, 18, 'Solar Energy Systems: Passive, Active Thermal & PV · 太阳能三类技术', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 170, 126, [{ t: '1. Passive Solar 被动', size: 9.8, weight: 700, color: C.amber }, 'NO moving parts/pumps!', 'South-facing windows', '(N. Hem) + stone thermal', 'mass + roof overhangs'], '#fdf4e3', C.amber) +
    mbox(195, 30, 170, 126, [{ t: '2. Active / CST 热发电', size: 9.8, weight: 700, color: C.rust }, 'Pumps heated fluid OR', 'mirrors focus sunlight', 'to boil water → steam', 'turbine (desert arrays)'], '#fbeee9', C.rust) +
    mbox(376, 30, 170, 126, [{ t: '3. Photovoltaic (PV)', size: 9.8, weight: 700, color: C.blue }, 'Semiconductor (Si) turns', 'sunlight DIRECTLY into', 'DC electricity (No', 'turbine/water needed!)'], '#eef4fa', C.blue) +
    mbox(14, 170, 532, 56, [
      { t: 'Trade-Offs: Zero operating CO₂ vs INTERMITTENCY (needs battery storage), high upfront cost & toxic mining/e-waste for PV panels!', size: 8.8, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-hydroelectric-dam': () => svgWrap(560, 240, 'Hydroelectric dam impoundment mechanics vs run-of-river and tidal power with ecological impacts on fish migration and sediment',
    mbox(14, 14, 260, 134, [
      { t: 'How Hydro Works & Benefits · 水电优势', size: 9.9, weight: 700, color: C.blue },
      'Falling water kinetic E → Spins turbine → Grid',
      '✓ ZERO combustion air pollution / low O&M',
      '✓ Flood control, irrigation water & recreation',
      '✓ High EROI & dispatchable on demand',
      'Also: Run-of-river (low impact) & Tidal power'
    ], '#eef4fa', C.blue) +
    mbox(286, 14, 260, 134, [
      { t: 'Major Ecological Drawbacks · 水坝代价 ★', size: 9.9, weight: 700, color: C.rust },
      '✕ Blocks migrating fish (Salmon — fix: fish ladder)',
      '✕ Traps nutrient-rich SILT behind dam (starves',
      '  downstream floodplains & erodes river deltas!)',
      '✕ Floods valleys & homes; rotting submerged',
      '  plants emit METHANE (CH₄)!'
    ], '#fbeee9', C.rust) +
    mbox(14, 162, 532, 62, [
      { t: 'Silting (泥沙淤积) gradually fills the reservoir over decades, reducing both storage capacity and turbine lifespan!', size: 9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-geothermal-energy': () => svgWrap(560, 232, 'Geothermal power tapping Earth internal radioactive decay heat at tectonic boundaries vs ground-source heat pumps',
    mbox(14, 16, 258, 128, [
      { t: 'Geothermal Electricity · 地热发电', size: 10, weight: 700, color: C.rust },
      'Earth’s radioactive decay heats deep water',
      '→ Steam spins turbine (24/7 baseload power!)',
      '✓ Reliable (not weather-dependent!), low CO₂',
      '✕ Limited to tectonic/volcanic zones (Iceland)'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 128, [
      { t: 'Drawbacks & Ground Heat Pumps', size: 10, weight: 700, color: C.teal },
      '✕ Can release toxic H₂S gas (rotten egg smell)',
      '✕ High drilling cost; can deplete local steam',
      '• Ground-Source Heat Pumps work ANYWHERE',
      '  (use steady ~12°C shallow soil to heat/cool!)'
    ], '#e8f4ef', C.teal) +
    mbox(14, 158, 532, 58, [
      { t: 'Key Distinction: Geothermal is NOT solar-derived — it comes from internal radioactive decay & primordial planetary heat!', size: 9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-hydrogen-fuel-cell': () => svgWrap(560, 236, 'Hydrogen fuel cell electrochemical reaction 2H2 + O2 -> 2H2O + Electricity and the upstream H2 production bottleneck',
    mbox(14, 16, 258, 128, [
      { t: 'Fuel Cell Operation · 氢燃料电池反应', size: 10, weight: 700, color: C.teal },
      '2 H₂ + O₂  →  2 H₂O + Electricity + Heat',
      '✓ ONLY tailpipe emission is WATER VAPOR!',
      '✓ High efficiency (~60% vs ~25% gas engine)',
      '✓ Fast refueling & quiet operation'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 128, [
      { t: 'The Critical Bottleneck · 制氢与储存瓶颈 ★', size: 9.9, weight: 700, color: C.rust },
      'H₂ is an ENERGY CARRIER, not a mined fuel!',
      '• Steam Reforming of CH₄ emits CO₂ ("Gray H₂")',
      '• Electrolysis of H₂O takes HUGE electricity',
      '  (Clean ONLY if powered by solar/wind = Green H₂!)'
    ], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 62, [
      { t: 'Also requires high-pressure cryogenic storage tanks, platinum catalysts, and nationwide refueling infrastructure!', size: 9, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-wind-energy': () => svgWrap(560, 234, 'Wind turbine kinetic energy conversion, onshore/offshore pros, intermittency, and bird/bat wildlife mitigation',
    mbox(14, 16, 258, 130, [
      { t: 'Wind Power Advantages · 风电优势', size: 10, weight: 700, color: C.teal },
      'Wind kinetic E → Blades → Gearbox → Generator',
      '✓ ZERO air pollution, ZERO CO₂, ZERO water!',
      '✓ Fastest-growing, very low cost per kWh',
      '✓ Farmland underneath can STILL grow crops!'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 130, [
      { t: 'Drawbacks & Mitigation · 局限与对策', size: 10, weight: 700, color: C.amber },
      '✕ Intermittent (requires battery / smart grid)',
      '✕ Bird & bat collisions (Fix: paint 1 blade black,',
      '  avoid migration flyways, shut off at low wind)',
      '✕ Noise, aesthetic NIMBY & transmission lines'
    ], '#fdf4e3', C.amber) +
    mbox(14, 160, 532, 58, [
      { t: 'Offshore Wind: Stronger, steadier ocean winds near coastal cities, though higher installation & maintenance costs!', size: 9, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-energy-conservation': () => svgWrap(560, 240, 'Home and grid-scale energy conservation strategies: LED lighting, ENERGY STAR, CAFE vehicle standards, transit, and LEED green building',
    txt(280, 18, 'Energy Conservation & Efficiency Strategies · 节能与提效双路径', C.ink, 10.8, 'middle', 700) +
    mbox(14, 32, 260, 126, [
      { t: 'Individual & Building Scale · 个人与建筑', size: 9.9, weight: 700, color: C.teal },
      '• Smart thermostat (lower heat / raise AC)',
      '• LED bulbs (~80% less kWh than incandescent)',
      '• ENERGY STAR appliances & wall insulation',
      '• Double-pane windows & LEED Green Buildings',
      '• Unplug phantom/vampire standby loads!'
    ], '#e8f4ef', C.teal) +
    mbox(286, 32, 260, 126, [
      { t: 'Transportation & Utility Scale · 交通与电网', size: 9.9, weight: 700, color: C.blue },
      '• CAFE Standards (higher MPG fuel economy)',
      '• Hybrid / Electric Vehicles (EVs) & Public Transit',
      '• Peak-Demand Pricing (tiered utility rates)',
      '• Smart Grid & Cogeneration (CHP)',
      '• Conservation = Cheapest, cleanest "fuel"!'
    ], '#eef4fa', C.blue) +
    mbox(14, 172, 532, 54, [
      { t: 'Conservation (使用更少能源，如调高空调) vs Efficiency (用更少能源干同样的活，如换 LED 或高 MPG 车)!', size: 9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  // === UNIT 7: ATMOSPHERIC POLLUTION (8) ===
  'apes-air-pollutants-caa': () => svgWrap(560, 248, 'Clean Air Act six criteria air pollutants (SO2, NOx, CO, PM, O3, Pb) and distinction between primary and secondary pollutants',
    txt(280, 18, 'Clean Air Act (CAA) Criteria Pollutants: Primary vs Secondary · 六大常规大气污染物', C.ink, 10.4, 'middle', 700) +
    mbox(14, 30, 260, 132, [
      { t: 'Primary Pollutants (Emitted Directly) · 一次', size: 9.8, weight: 700, color: C.rust },
      '• SO₂: Coal power plants (→ Acid rain, asthma)',
      '• NOₓ (NO/NO₂): Cars & power plants (→ Smog/Acid)',
      '• CO: Incomplete combustion (blocks O₂ in blood!)',
      '• PM₁₀ / PM₂.₅: Coal, diesel, wildfire (deep lungs!)',
      '• Lead (Pb): Phased out of gasoline (neurotoxin!)'
    ], '#fbeee9', C.rust) +
    mbox(286, 30, 260, 132, [
      { t: 'Secondary Pollutants (Formed in Air) · 二次 ★', size: 9.8, weight: 700, color: C.purple },
      'Primary + Sunlight / H₂O / O₂ → Secondary!',
      '• Tropospheric O₃ (Ozone): NOₓ + VOC + UV',
      '• PANs: Peroxyacyl nitrates (eye irritant)',
      '• H₂SO₄ & HNO₃: Acid precipitation from SO₂/NOₓ',
      '• Sulfate & Nitrate fine aerosols (PM₂.₅)'
    ], '#f4effa', C.purple) +
    mbox(14, 176, 532, 58, [
      { t: 'Clean Air Act (1970) EPA NAAQS: Set enforceable limits on all 6 criteria pollutants (Pb dropped >98% after unleaded gas)!', size: 8.9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-photochemical-smog': () => svgWrap(560, 248, 'Photochemical smog formation chemistry: Morning NO + VOCs + Sunlight UV -> Afternoon Tropospheric Ozone O3 and PANs',
    mbox(14, 14, 152, 92, [{ t: 'Morning Rush Hour', size: 9.8, weight: 700, color: C.blue }, 'Vehicle exhaust emits', 'Primary NOₓ (NO)', '+ VOCs (gasoline', '& trees/solvents)'], '#eef4fa', C.blue) +
    arrow(170, 60, 206, 60, C.amber) + txt(188, 48, '+ UV Light', C.amber, 8.8, 'middle', 700) +
    mbox(210, 14, 152, 92, [{ t: 'Photochemical Rxn', size: 9.8, weight: 700, color: C.amber }, 'NO₂ + UV → NO + O', 'O + O₂ → O₃ (Ozone!)', 'VOCs prevent O₃', 'from breaking down!'], '#fdf4e3', C.amber) +
    arrow(366, 60, 392, 60, C.rust) +
    mbox(396, 14, 150, 92, [{ t: 'Afternoon Peak ★', size: 9.8, weight: 700, color: C.rust }, 'Tropospheric O₃ ↑↑', '+ PANs (brown haze)', 'Worse on HOT,', 'SUNNY summer days!'], '#fbeee9', C.rust) +
    mbox(14, 122, 532, 110, [
      { t: 'Photochemical (Los Angeles) Smog vs Industrial (Sulfurous) Smog · 两类烟雾区分', size: 9.9, weight: 700, color: C.ink },
      '• Photochemical Smog: NOₓ + VOCs + Sunlight → O₃ & PANs (Cars; warm sunny cities; damages lungs & plant leaves).',
      '• Industrial Smog: Coal burning → SO₂ + PM (Cool humid industrial regions).',
      '• Solutions: Catalytic converters (↓ NOₓ/CO/VOC), EVs, public transit, vapor-recovery gas nozzles!'
    ], '#f4f6f8', C.slate)
  ),

  'apes-thermal-inversion': () => svgWrap(560, 246, 'Normal atmospheric temperature lapse allowing smoke dispersion contrasted with Thermal Inversion warm cap trapping smog in valley',
    mbox(14, 14, 258, 150, [
      { t: 'Normal Troposphere · 正常扩散', size: 10, weight: 700, color: C.teal },
      'Top: Cooler Air (Low density above)',
      'Middle: Cool Air',
      'Ground: Warm Polluted Air RISES ↑',
      '→ Pollutants disperse & dilute upward!'
    ], '#e8f4ef', C.teal) +
    mbox(288, 14, 258, 150, [
      { t: 'Thermal Inversion · 逆温层锁污 ★', size: 10, weight: 700, color: C.rust },
      'Top: Cooler Air',
      'CAP: WARM INVERSION LAYER (Lid!)',
      'Ground: Dense COOL Air TRAPPED below!',
      '→ Smog, PM & CO concentrate at street level!'
    ], '#fbeee9', C.rust) +
    mbox(14, 178, 532, 54, [
      { t: 'Classic Geography: Coastal mountain valleys (Los Angeles, Mexico City, Salt Lake City) trap cool air beneath warm sea/subsiding air!', size: 8.8, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-co2-particulates': () => svgWrap(560, 232, 'Natural sources of CO2 and particulate matter (volcanoes, wildfires, respiration) vs anthropogenic combustion and PM2.5 vs PM10 health impact',
    mbox(14, 16, 258, 128, [
      { t: 'Natural Air Pollution Sources · 自然源', size: 10, weight: 700, color: C.teal },
      '• Respiration & Decomposition (CO₂)',
      '• Volcanoes (CO₂, SO₂, ash PM)',
      '• Wildfires (CO₂, CO, NOₓ, PM₂.₅)',
      '• Sea salt, pollen, dust storms & trees (VOCs)'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 128, [
      { t: 'PM₁₀ vs PM₂.₅ Health Risk · 颗粒物粒径', size: 10, weight: 700, color: C.rust },
      '• PM₁₀ (<10 μm): Dust/pollen → upper airway',
      '• PM₂.₅ (<2.5 μm): Combustion/smoke → MORE',
      '  DANGEROUS! Penetrates deep lung alveoli &',
      '  bloodstream → heart/lung disease & asthma!'
    ], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 58, [
      { t: 'Note: CO₂ is a primary greenhouse gas driving climate change, NOT a direct toxic smog irritant like O₃ or CO.', size: 9, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-indoor-air-pollutants': () => svgWrap(560, 250, 'Six major indoor air pollutants: Radon-222, Carbon Monoxide, Asbestos, Formaldehyde VOCs, Mold/Lead, and developing-world Biomass Smoke',
    txt(280, 18, 'Major Indoor Air Pollutants: Sources & Health Effects · 室内空气污染物', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 170, 100, [{ t: 'Radon-222 (Rn) ★', size: 9.8, weight: 700, color: C.purple }, 'Radioactive decay of U', 'in bedrock/soil → seeps', 'through basement cracks', '#2 cause of LUNG CANCER!'], '#f4effa', C.purple) +
    mbox(195, 30, 170, 100, [{ t: 'Carbon Monoxide (CO)', size: 9.8, weight: 700, color: C.rust }, 'Malfunctioning furnaces/', 'indoor biomass stoves', 'Colorless/odorless;', 'binds hemoglobin (asphyx)'], '#fbeee9', C.rust) +
    mbox(376, 30, 170, 100, [{ t: 'VOCs (Formaldehyde)', size: 9.8, weight: 700, color: C.amber }, 'Plywood furniture, carpets,', 'glues, paints ("new smell")', 'Irritates eyes/throat &', 'linked to cancer'], '#fdf4e3', C.amber) +
    mbox(14, 140, 170, 96, [{ t: 'Asbestos · 石棉', size: 9.8, weight: 700, color: C.slate }, 'Old pipe/ceiling insulation', 'Disturbed fibers cause', 'mesothelioma & asbestosis', 'Fix: Seal or pro abate'], '#f4f6f8', C.slate) +
    mbox(195, 140, 170, 96, [{ t: 'Lead & Mold/Dust', size: 9.8, weight: 700, color: C.blue }, 'Pre-1978 paint & pipes →', 'Neurotoxin in kids!', 'Damp walls → Mold', 'triggers severe asthma'], '#eef4fa', C.blue) +
    mbox(376, 140, 170, 96, [{ t: 'Developing World ★', size: 9.8, weight: 700, color: C.teal }, 'Unvented indoor wood/', 'dung cooking fires →', 'PM₂.₅ & CO kill millions!', 'Fix: Clean cookstoves!'], '#e8f4ef', C.teal)
  ),

  'apes-air-pollution-control': () => svgWrap(560, 246, 'Air pollution control technologies: Catalytic Converters, Wet/Dry Scrubbers, Electrostatic Precipitators, Baghouse Filters, and Vapor Recovery',
    txt(280, 18, 'Air Pollution Control Technologies (Match Device → Pollutant!) · 治污设备', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 260, 96, [{ t: 'Catalytic Converter (Vehicles) ★', size: 9.9, weight: 700, color: C.blue }, 'Converts NOₓ → N₂ + O₂; CO → CO₂; VOC → H₂O+CO₂', 'Does NOT reduce CO₂! (Needs unleaded fuel!)'], '#eef4fa', C.blue) +
    mbox(286, 30, 260, 96, [{ t: 'Wet / Dry Scrubbers (Coal Plants) ★', size: 9.9, weight: 700, color: C.teal }, 'Sprays alkaline limestone slurry (CaCO₃) on exhaust', 'Neutralizes SO₂ gas → solid gypsum (Stops acid rain!)'], '#e8f4ef', C.teal) +
    mbox(14, 138, 260, 94, [{ t: 'Electrostatic Precipitator & Baghouse', size: 9.9, weight: 700, color: C.purple }, 'Removes PARTICULATE MATTER (PM / fly ash)!', 'ESP charges particles onto plates; Baghouse filters dust'], '#f4effa', C.purple) +
    mbox(286, 138, 260, 94, [{ t: 'Vapor Recovery & Fluidized Bed', size: 9.9, weight: 700, color: C.amber }, 'Gas-pump nozzles capture escaping VOC fumes;', 'Fluidized bed burns coal w/ limestone at lower T (↓ NOₓ/SO₂)'], '#fdf4e3', C.amber)
  ),

  'apes-acid-rain': () => svgWrap(560, 242, 'Acid deposition formation from SO2 and NOx into H2SO4 and HNO3, soil Al3+ leaching, and limestone CaCO3 natural buffering',
    mbox(14, 14, 170, 96, [{ t: '1. Emissions', size: 9.8, weight: 700, color: C.rust }, 'Coal plants → SO₂', 'Vehicles/Power → NOₓ', 'Winds carry 100s km', 'downwind!'], '#fbeee9', C.rust) +
    arrow(186, 62, 194, 62, C.amber) +
    mbox(196, 14, 170, 96, [{ t: '2. Acid Formation', size: 9.8, weight: 700, color: C.amber }, 'SO₂ + H₂O/O₂ → H₂SO₄', 'NOₓ + H₂O → HNO₃', 'Normal rain pH ≈ 5.6', 'Acid rain pH < 5.6!'], '#fdf4e3', C.amber) +
    arrow(368, 62, 376, 62, C.rust) +
    mbox(378, 14, 168, 96, [{ t: '3. Ecosystem Harm', size: 9.8, weight: 700, color: C.purple }, 'Leaches Ca²⁺/Mg²⁺ out', 'Mobilizes TOXIC Al³⁺', 'into lakes (kills fish', 'gills) & corrodes marble'], '#f4effa', C.purple) +
    mbox(14, 126, 532, 100, [
      { t: 'Bedrock Buffering Capacity (APES FRQ Classic!) · 岩层缓冲能力', size: 10, weight: 700, color: C.teal },
      '• LIMESTONE (CaCO₃) bedrock NEUTRALIZES acid rain (CO₃²⁻ + 2H⁺ → H₂O + CO₂) → Lakes stay healthy!',
      '• GRANITE bedrock has NO buffering capacity → Lakes rapidly acidify (e.g., Adirondacks, Scandinavia).',
      '• Mitigation: Wet scrubbers, switch coal → wind/solar, CAA SO₂ cap-and-trade!'
    ], '#e8f4ef', C.teal)
  ),

  'apes-noise-pollution': () => svgWrap(560, 232, 'Anthropogenic noise pollution sources on land and in oceans affecting human health and marine mammal echolocation',
    mbox(14, 16, 258, 128, [
      { t: 'Terrestrial & Human Impacts · 陆地噪声', size: 10, weight: 700, color: C.amber },
      'Sources: Highways, airports, construction, industry',
      '• Human: Hearing loss, stress hormones, high BP',
      '• Wildlife: Masks bird mating calls & predator',
      '  warnings → alters migration & nesting!'
    ], '#fdf4e3', C.amber) +
    mbox(288, 16, 258, 128, [
      { t: 'Marine Noise Pollution · 海洋声学干扰 ★', size: 10, weight: 700, color: C.blue },
      'Sources: Cargo ships, naval SONAR, seismic airguns',
      'Sound travels FARTHER & FASTER in water!',
      '• Disrupts whale & dolphin ECHOLOCATION,',
      '  navigation, feeding & causes strandings!'
    ], '#eef4fa', C.blue) +
    mbox(14, 158, 532, 58, [
      { t: 'Solutions: Highway sound walls, quieter ship propellers, speed limits in whale migration corridors & zoning buffers!', size: 9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  // === UNIT 8: AQUATIC AND TERRESTRIAL POLLUTION (15) ===
  'apes-point-nonpoint': () => svgWrap(560, 234, 'Point source pollution from identifiable single discharge pipes vs Nonpoint source diffuse watershed runoff',
    mbox(14, 16, 258, 134, [
      { t: 'Point Source · 点源污染', size: 10.1, weight: 700, color: C.blue },
      'SINGLE, identifiable discharge location',
      'Ex: Factory smokestack, sewage outfall pipe,',
      'leaking oil tanker, CAFO discharge ditch',
      '✓ Easier to monitor, permit & regulate (CWA)!'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 134, [
      { t: 'Nonpoint Source · 面源污染', size: 10.1, weight: 700, color: C.rust },
      'DIFFUSE across wide landscape / watershed',
      'Ex: Agricultural fertilizer runoff, urban road',
      'oil/salt stormwater, acid rain deposition',
      '✕ Harder to trace & control (needs land policy)!'
    ], '#fbeee9', C.rust) +
    mbox(14, 164, 532, 54, [
      { t: 'Clean Water Act (CWA): Regulates point-source permits & wetland protection; Agriculture is the #1 nonpoint water polluter!', size: 8.9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-human-ecosystem-impacts': () => svgWrap(560, 240, 'Coral reef bleaching, oil spill environmental impacts, ocean plastic dead zones, and heavy metal toxicity (Mercury & Lead)',
    mbox(14, 14, 260, 102, [{ t: 'Coral Reefs & Oil Spills · 珊瑚与漏油', size: 9.9, weight: 700, color: C.rust }, 'Warming + sediment + toxic runoff → Coral bleaching!', 'Oil coats bird feathers/gills, blocks light & sinks', 'to poison benthic organisms (dispersants toxic too!)'], '#fbeee9', C.rust) +
    mbox(286, 14, 260, 102, [{ t: 'Ocean Plastics & Heavy Metals · 塑料与重金属', size: 9.9, weight: 700, color: C.purple }, 'Plastics choke/starve seabirds & turtles (microplastics)', 'Coal burning → Hg → bacteria make Methylmercury', '(neurotoxin!) · Mining/pipes → Lead (Pb), Arsenic'], '#f4effa', C.purple) +
    mbox(14, 130, 532, 94, [
      { t: 'Tolerance Range & Dead Zone Connection · 生态耐受与缺氧区', size: 9.9, weight: 700, color: C.blue },
      'Pollutants push aquatic species outside their physiological tolerance range (T, pH, DO, turbidity).',
      'Oil Spill Cleanup: Containment booms + skimmers (physical), bioremediation bacteria (biological), controlled burning.'
    ], '#eef4fa', C.blue)
  ),

  'apes-endocrine-disruptors': () => svgWrap(560, 234, 'Endocrine disruptors (BPA, phthalates, atrazine, DDT) mimicking or blocking natural hormones causing reproductive and developmental defects',
    mbox(14, 16, 258, 128, [
      { t: 'Mechanism of Action · 内分泌干扰机制', size: 10, weight: 700, color: C.purple },
      'Synthetic chemicals MIMIC or BLOCK natural',
      'hormones (estrogen/testosterone/thyroid)!',
      '• Even at TINY ppb concentrations!',
      '• Interferes with receptor signaling'
    ], '#f4effa', C.purple) +
    mbox(288, 16, 258, 128, [
      { t: 'Key Examples & Effects · 典型物质与危害', size: 10, weight: 700, color: C.rust },
      '• Atrazine (herbicide): Feminizes male frogs ★',
      '• BPA & Phthalates (plastics/cans)',
      '• DDT, PCBs & synthetic estrogens in sewage',
      '→ Birth defects, infertility, skewed sex ratios!'
    ], '#fbeee9', C.rust) +
    mbox(14, 158, 532, 58, [
      { t: 'Amphibians (frogs) are classic INDICATOR SPECIES because their permeable skin absorbs waterborne endocrine disruptors!', size: 8.9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-wetlands-mangroves': () => svgWrap(560, 236, 'Ecosystem services of freshwater wetlands and coastal mangroves vs threats of draining, damming, and coastal development',
    mbox(14, 16, 258, 132, [
      { t: 'Wetland & Mangrove Services · 湿地生态服务 ★', size: 9.9, weight: 700, color: C.teal },
      '• Natural Sponge: Absorbs storm surges & floods',
      '• Kidneys of Nature: Filters N, P & heavy metals',
      '• Aquifer Recharge & Carbon Sequestration',
      '• High-NPP nursery for juvenile fish & birds!'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 132, [
      { t: 'Major Human Threats · 主要破坏原因', size: 9.9, weight: 700, color: C.rust },
      '• Draining/filling for commercial development',
      '• Clearing coastal mangroves for shrimp farms',
      '• Dam construction starving coastal sediment',
      '• Overfishing, invasive species & runoff pollution'
    ], '#fbeee9', C.rust) +
    mbox(14, 162, 532, 58, [
      { t: 'Coastal Mangroves buffer hurricanes & tsunamis — clearing them exposes coastal cities to catastrophic flooding & erosion!', size: 8.9, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-eutrophication-bod': () => svgWrap(560, 256, 'Cultural eutrophication chain and Dissolved Oxygen / BOD sag curve downstream from nutrient or sewage input',
    axes(54, 34, 326, 174, 'DO / BOD (mg/L)', 'Distance Downstream →') +
    `<line x1="108" y1="38" x2="108" y2="174" stroke="${C.rust}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
    txt(114, 46, 'Runoff/Sewage', C.rust, 8.8, 'start', 700) +
    // DO curve (Blue): high -> drops sharply in septic zone -> recovers
    `<path d="M58 64 H108 C132 70, 152 152, 186 156 C224 156, 254 80, 316 68" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
    // BOD curve (Rust): low -> spikes at outfall -> decays downstream
    `<path d="M58 156 H108 L120 62 C156 76, 210 140, 316 154" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
    txt(80, 56, 'DO', C.blue, 9.2, 'middle', 700) + txt(146, 62, 'BOD Spike', C.rust, 9, 'start', 700) +
    txt(186, 168, 'Hypoxic Dead Zone', C.rust, 8.8, 'middle', 700) +
    mbox(342, 20, 204, 198, [
      { t: 'Eutrophication 5-Step Chain ★', size: 9.8, weight: 700, color: C.teal },
      '1. Excess N & P runoff enters water',
      '2. Massive ALGAL BLOOM forms',
      '   (blocks sunlight to bottom plants!)',
      '3. Algae die & sink to bottom',
      '4. Aerobic BACTERIA decompose',
      '   dead algae → BOD spikes ↑↑!',
      '5. Dissolved Oxygen (DO) crashes',
      '   → HYPOXIA (<2 mg/L) kills fish!',
      'Oligotrophic = Clear, low N/P, high DO'
    ], '#e8f4ef', C.teal)
  ),

  'apes-thermal-pollution': () => svgWrap(560, 232, 'Inverse relationship between water temperature and dissolved oxygen causing thermal shock near power plant cooling discharge',
    mbox(14, 16, 258, 128, [
      { t: 'Thermal Pollution Mechanism · 热污染机制', size: 9.9, weight: 700, color: C.rust },
      'Power plants & factories dump warm cooling H₂O',
      '1. Warm water holds LESS Dissolved O₂ (DO ↓)!',
      '2. Warm water speeds fish metabolism → Fish',
      '   NEED MORE O₂ right when DO drops! (Suffocate!)'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 128, [
      { t: 'Other Causes & Solutions · 缓解对策', size: 9.9, weight: 700, color: C.teal },
      '• Clearcutting riparian shade trees warms rivers',
      '• Hot urban asphalt stormwater runoff',
      '✓ Solutions: Cooling Towers / Cooling Ponds',
      '  (cool water BEFORE river discharge) & shade!'
    ], '#e8f4ef', C.teal) +
    mbox(14, 158, 532, 58, [
      { t: 'Gas Solubility Law: Unlike most solids, GAS solubility (O₂, CO₂) DECREASES as water temperature INCREASES!', size: 9.1, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-pops-persistent': () => svgWrap(560, 234, 'Persistent Organic Pollutants (POPs: DDT, PCBs, dioxins, PFAS) resisting breakdown, dissolving in fat, and traveling globally',
    mbox(14, 16, 258, 130, [
      { t: 'Three Hallmarks of POPs · 持久性有机污染物', size: 9.8, weight: 700, color: C.purple },
      '1. PERSISTENT: Synthetic C–Cl/C–F bonds resist',
      '   natural bacterial/UV breakdown for decades!',
      '2. FAT-SOLUBLE (Lipophilic): Stored in body fat!',
      '3. LONG-RANGE: Carried by wind/water to Arctic!'
    ], '#f4effa', C.purple) +
    mbox(288, 16, 258, 130, [
      { t: 'Major POP Examples (APES Must-Know)', size: 9.8, weight: 700, color: C.rust },
      '• DDT (insecticide → thin eagle eggshells!)',
      '• PCBs (industrial electrical coolants/plastics)',
      '• Dioxins (waste incineration byproduct)',
      '• PFAS ("forever chemicals" in nonstick/foam)'
    ], '#fbeee9', C.rust) +
    mbox(14, 160, 532, 58, [
      { t: 'Because POPs are fat-soluble and non-biodegradable, they BIOACCUMULATE in individuals & BIOMAGNIFY up food webs!', size: 8.9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-bioaccum-biomagnif': () => svgWrap(560, 244, 'Side-by-side distinction between Bioaccumulation (within 1 organism lifetime) and Biomagnification (amplification up trophic levels to apex predators)',
    mbox(14, 16, 258, 146, [
      { t: 'Bioaccumulation · 生物富集 (1 Organism)', size: 9.9, weight: 700, color: C.blue },
      'Toxin builds up inside ONE INDIVIDUAL’S',
      'fat tissues over its LIFETIME faster than',
      'it can be excreted or broken down!',
      '• Happens at ANY trophic level',
      '(Older, larger fish have more mercury!)'
    ], '#eef4fa', C.blue) +
    mbox(288, 16, 258, 146, [
      { t: 'Biomagnification · 生物放大 (Up Food Chain)', size: 9.9, weight: 700, color: C.rust },
      'Toxin CONCENTRATION multiplies dramatically',
      'at EACH HIGHER TROPHIC LEVEL!',
      'Water (0.00005 ppm) → Plankton → Small Fish',
      '→ Large Fish → Eagle / Human (25 ppm!)',
      '★ Top apex predators suffer WORST toxicity!'
    ], '#fbeee9', C.rust) +
    mbox(14, 176, 532, 54, [
      { t: 'APES Classic Pair: Methylmercury (from coal burning) & DDT (Rachel Carson’s Silent Spring → bald eagle eggshell thinning)!', size: 8.9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-solid-waste-landfill': () => svgWrap(560, 248, 'Sanitary municipal landfill anatomy (clay/plastic liner, leachate collection, methane capture, clay cap) vs incineration and e-waste',
    txt(280, 18, 'Sanitary Landfill Design & Solid Waste Disposal · 卫生填埋场结构', C.ink, 10.8, 'middle', 700) +
    mbox(14, 30, 260, 134, [
      { t: 'Modern Sanitary Landfill (RCRA) ★', size: 9.9, weight: 700, color: C.teal },
      '• Bottom Clay + HDPE Plastic Liner (blocks leaks)',
      '• Leachate Collection Pipes → Wastewater plant',
      '• Methane (CH₄) Capture Pipes → Burn for power!',
      '• Daily soil cover & final clay/vegetation cap',
      '• Groundwater monitoring wells around site'
    ], '#e8f4ef', C.teal) +
    mbox(286, 30, 260, 134, [
      { t: 'Incineration & E-Waste · 焚烧与电子垃圾', size: 9.9, weight: 700, color: C.rust },
      '• Incineration: Cuts volume ~90% & makes power,',
      '  BUT emits CO₂, dioxins & toxic heavy-metal ash!',
      '• E-Waste (phones/TVs): Contains Pb, Hg, Cd →',
      '  Leaches into groundwater if landfilled!',
      '• Open ocean dumping → Pacific Garbage Patch'
    ], '#fbeee9', C.rust) +
    mbox(14, 178, 532, 56, [
      { t: 'Landfill Pitfalls: Anaerobic burial slows decomposition (even paper lasts decades!) and old unlined landfills leak toxic leachate!', size: 8.8, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-waste-reduction-3r': () => svgWrap(560, 236, 'Waste management hierarchy from most sustainable (Reduce, Reuse, Recycle, Compost) to waste-to-energy and landfill',
    txt(280, 19, 'Waste Reduction Hierarchy (Best → Last Resort) · 减废优先级', C.ink, 11, 'middle', 700) +
    mbox(14, 34, 126, 110, [{ t: '1. REDUCE ★', size: 9.8, weight: 700, color: C.teal }, 'BEST option!', 'Use less packaging,', 'avoid single-use', 'Zero waste energy'], '#e8f4ef', C.teal) +
    arrow(142, 89, 150, 89, C.teal) +
    mbox(152, 34, 126, 110, [{ t: '2. REUSE', size: 9.8, weight: 700, color: C.blue }, 'Use item again', 'without melting/', 'reprocessing', '(Refillable glass)'], '#eef4fa', C.blue) +
    arrow(280, 89, 288, 89, C.blue) +
    mbox(290, 34, 126, 110, [{ t: '3. RECYCLE', size: 9.8, weight: 700, color: C.purple }, 'Closed-loop (Al', 'cans save 95% E!)', 'vs Downcycling', '(plastic → fleece)'], '#f4effa', C.purple) +
    arrow(418, 89, 426, 89, C.amber) +
    mbox(428, 34, 118, 110, [{ t: '4. COMPOST', size: 9.8, weight: 700, color: C.amber }, 'Food/yard waste', '→ Nutrient soil!', 'Prevents landfill', 'CH₄ methane!'], '#fdf4e3', C.amber) +
    mbox(14, 158, 532, 62, [
      { t: 'Recycling Trade-Offs: Saves virgin ore & landfill space, BUT costs sorting energy/money & fails if contaminated!', size: 9, weight: 650, color: C.rust }
    ], '#fbeee9', C.rust)
  ),

  'apes-sewage-treatment': () => svgWrap(560, 246, 'Municipal wastewater treatment four stages: Primary physical screening/settling, Secondary biological aeration, Tertiary nutrient removal, and Disinfection',
    txt(280, 18, 'Municipal Sewage Treatment Pipeline (4 Stages) · 污水处理四阶段', C.ink, 10.8, 'middle', 700) +
    mbox(14, 32, 124, 118, [{ t: '1. Primary · 一级', size: 9.7, weight: 700, color: C.slate }, 'PHYSICAL ONLY', 'Bar screens catch', 'trash + Grit &', 'settling tank', 'removes sludge'], '#f4f6f8', C.slate) +
    arrow(140, 91, 150, 91, C.amber) +
    mbox(152, 32, 126, 118, [{ t: '2. Secondary · 二级 ★', size: 9.5, weight: 700, color: C.teal }, 'BIOLOGICAL!', 'Aeration tank +', 'aerobic bacteria', 'break down organic', 'waste (BOD ↓↓!)'], '#e8f4ef', C.teal) +
    arrow(280, 91, 290, 91, C.amber) +
    mbox(292, 32, 124, 118, [{ t: '3. Tertiary · 三级', size: 9.7, weight: 700, color: C.purple }, 'CHEMICAL/ADV.', 'Removes N & P', '(stops downstream', 'eutrophication!)', 'Expensive/optional'], '#f4effa', C.purple) +
    arrow(418, 91, 428, 91, C.amber) +
    mbox(430, 32, 116, 118, [{ t: '4. Disinfection', size: 9.7, weight: 700, color: C.blue }, 'Kills pathogens', 'via Chlorine, UV', 'light, or Ozone', 'before river', 'release!'], '#eef4fa', C.blue) +
    mbox(14, 166, 532, 64, [
      { t: 'Exam Favorite: Primary = Physical; Secondary = Biological (Bacteria eat BOD); Tertiary = Removes N & P nitrates/phosphates!', size: 8.9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-ld50-toxicity': () => svgWrap(560, 234, 'Lethal Dose 50% (LD50) comparison rule showing LOWER LD50 equals HIGHER acute toxicity plus body-mass scaling calculation',
    mbox(14, 16, 258, 128, [
      { t: 'LD₅₀ Inverse Rule (MOST TESTED!) ★', size: 9.9, weight: 700, color: C.rust },
      'LD₅₀ = Dose (mg/kg body weight) that',
      'kills 50% of a test population!',
      '• LOWER LD₅₀ = MORE TOXIC! (Less kills!)',
      'Ex: 5 mg/kg is 10× MORE toxic than 50 mg/kg'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 128, [
      { t: 'Toxicity Math & Types · 剂量换算', size: 9.9, weight: 700, color: C.blue },
      'Total Lethal Dose = LD₅₀ (mg/kg) × Mass (kg)',
      '• Acute (short high dose) vs Chronic (long low)',
      '• Synergistic Interaction: A + B > sum alone',
      '  (e.g., Radon + Smoking multiplies lung risk!)'
    ], '#eef4fa', C.blue) +
    mbox(14, 158, 532, 58, [
      { t: 'Safe Human Limit: Scientists typically divide animal LD₅₀ by 100 (or 1,000) to set conservative human safety thresholds!', size: 8.9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-dose-response-curve': () => svgWrap(560, 254, 'S-shaped Dose-Response curve plotting % Mortality vs Dose (mg/kg) identifying Threshold Dose, LD50 at 50% mortality, and ED50',
    axes(60, 34, 340, 180, '% Mortality', 'Dose (mg/kg body mass)') +
    // S-curve: flat 0 until threshold x=122, rises steeply through (204, 108) [50%], plateaus 100% at y=46
    `<path d="M64 178 H122 C154 178, 178 134, 204 108 C230 82, 254 48, 294 46 H334" fill="none" stroke="${C.rust}" stroke-width="2.6"/>` +
    `<path d="M60 108 H204 V180" fill="none" stroke="${C.blue}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    txt(54, 49, '100', C.ink, 9.2, 'end') + txt(54, 112, '50%', C.blue, 9.4, 'end', 700) + txt(54, 180, '0', C.ink, 9.2, 'end') +
    pt(122, 178, 'Threshold', 0, -10, C.teal, 'middle') +
    pt(204, 108, 'LD₅₀', 10, 4, C.blue) +
    txt(204, 194, 'LD₅₀ Dose', C.blue, 9.4, 'middle', 700) +
    mbox(354, 22, 192, 194, [
      { t: 'Reading Dose-Response Curves', size: 9.8, weight: 700, color: C.ink },
      '1. Threshold Dose: Lowest dose',
      '   producing ANY measurable harm',
      '2. Find 50% on y-axis → drop',
      '   down to x-axis = LD₅₀!',
      '3. Curve further LEFT = LOWER',
      '   LD₅₀ = MORE TOXIC chemical!',
      '4. ED₅₀ = Effective dose (50%',
      '   show non-lethal effect)',
      '5. Note: Often log scale x-axis!'
    ], '#eef4fa', C.blue)
  ),

  'apes-pollution-human-health': () => svgWrap(560, 232, 'Environmental pollution pathways to human disease: Dysentery/cholera (untreated sewage), Mesothelioma (asbestos), and Tropospheric O3 asthma',
    txt(280, 19, 'Key Pollutant–Disease Links (APES Topic 8.14) · 污染与人类健康', C.ink, 10.8, 'middle', 700) +
    mbox(14, 34, 170, 116, [{ t: 'Waterborne Sewage', size: 9.8, weight: 700, color: C.blue }, 'Untreated fecal waste', '→ Dysentery 痢疾,', 'Cholera & Typhoid', '(Diarrhea/dehydration)'], '#eef4fa', C.blue) +
    mbox(195, 34, 170, 116, [{ t: 'Air & Fibers', size: 9.8, weight: 700, color: C.rust }, 'Tropospheric O₃ & PM₂.₅', '→ Asthma, bronchitis', 'Asbestos → Mesothelioma', 'Radon → Lung cancer'], '#fbeee9', C.rust) +
    mbox(376, 34, 170, 116, [{ t: 'Exposure Challenge', size: 9.8, weight: 700, color: C.purple }, 'Hard to prove single', 'chemical caused disease', 'due to multiple daily', 'synergistic exposures!'], '#f4effa', C.purple) +
    mbox(14, 164, 532, 52, [
      { t: 'Routes of Exposure: Inhalation (air), Ingestion (water/food), and Dermal Absorption (skin) — children are most vulnerable!', size: 8.9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-pathogens-vectors': () => svgWrap(560, 248, 'Climate warming expanding tropical vector ranges and major infectious diseases tested in APES Topic 8.15',
    txt(280, 18, 'Pathogens, Vectors & Climate Expansion (Topic 8.15) · 病原体与媒介', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 260, 128, [
      { t: 'Mosquito-Borne Diseases (Warm/Wet) ★', size: 9.8, weight: 700, color: C.rust },
      '• Malaria (Plasmodium parasite · Anopheles)',
      '• Zika Virus (microcephaly birth defects)',
      '• West Nile Virus (birds → mosquitoes → humans)',
      '• Climate Change expands mosquito range',
      '  POLEWARD & to HIGHER ELEVATIONS!'
    ], '#fbeee9', C.rust) +
    mbox(286, 30, 260, 128, [
      { t: 'Other Required APES Pathogens', size: 9.8, weight: 700, color: C.blue },
      '• Cholera (bacteria in sewage-polluted water)',
      '• Tuberculosis (TB: airborne bacteria, lungs)',
      '• Plague (bacteria via rat fleas)',
      '• SARS / MERS (respiratory coronaviruses)',
      '• Poverty & poor sanitation ↑ infectious spread!'
    ], '#eef4fa', C.blue) +
    mbox(14, 172, 532, 60, [
      { t: 'Low-income nations suffer more infectious diseases (poor sanitation/vaccines), regardless of climate; warming amplifies vectors!', size: 8.8, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  // === UNIT 9: GLOBAL CHANGE (10) ===
  'apes-ozone-depletion': () => svgWrap(560, 244, 'Stratospheric ozone depletion catalytic cycle by CFC chlorine radicals over Antarctica polar stratospheric clouds and UV-B harm',
    mbox(14, 14, 260, 134, [
      { t: 'Catalytic Cl Cycle (Stratosphere) ★', size: 9.9, weight: 700, color: C.purple },
      '1. UV light breaks CFC → releases Cl radical!',
      '2. Cl + O₃ → ClO + O₂  (Destroys Ozone!)',
      '3. ClO + O → Cl + O₂   (Cl REGENERATED!)',
      '★ ONE Cl atom destroys ~100,000 O₃ molecules!',
      'Worst in Antarctic SPRING (polar vortex clouds)'
    ], '#f4effa', C.purple) +
    mbox(286, 14, 260, 134, [
      { t: 'Harm from Increased UV-B Radiation', size: 9.9, weight: 700, color: C.rust },
      '• Human Skin Cancer (melanoma) & Cataracts',
      '• Suppressed human immune function',
      '• Damages DNA & chloroplasts in crops and',
      '  marine phytoplankton (base of ocean web!)',
      '✕ DO NOT confuse w/ Global Warming (CO₂)!'
    ], '#fbeee9', C.rust) +
    mbox(14, 162, 532, 66, [
      { t: 'APES #1 Golden Distinction: Ozone Depletion = CFCs + UV-B (Stratosphere)  ≠  Climate Change = CO₂/CH₄ + Infrared Heat (Troposphere)!', size: 8.7, weight: 700, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-montreal-protocol': () => svgWrap(560, 234, 'Montreal Protocol (1987) global CFC phase-out, HFC replacements trade-off (0 ozone harm but high GWP), and ozone layer recovery',
    mbox(14, 16, 258, 128, [
      { t: 'Montreal Protocol (1987) · 蒙特利尔议定书', size: 9.8, weight: 700, color: C.teal },
      'Most successful global environmental treaty!',
      'Phased out CFCs & Halons in AC/refrigerants',
      '& aerosol spray cans worldwide.',
      '✓ Stratospheric O₃ layer slowly healing (~2065)!'
    ], '#e8f4ef', C.teal) +
    mbox(288, 16, 258, 128, [
      { t: 'Substitute Trade-Off: CFC → HCFC → HFC', size: 9.8, weight: 700, color: C.amber },
      '• HFCs contain NO chlorine → Zero O₃ damage!',
      '• HOWEVER, HFCs have HUGE Global Warming',
      '  Potential (GWP > 1,000× CO₂)!',
      '→ Kigali Amendment now phases down HFCs!'
    ], '#fdf4e3', C.amber) +
    mbox(14, 158, 532, 58, [
      { t: 'Why Slow Recovery? CFCs have atmospheric lifetimes of 50–100+ years, so legacy molecules still destroy O₃ today!', size: 8.9, weight: 650, color: C.blue }
    ], '#eef4fa', C.blue)
  ),

  'apes-greenhouse-effect': () => svgWrap(560, 244, 'Natural vs Enhanced Greenhouse Effect showing incoming shortwave solar UV/visible passing through atmosphere and outgoing longwave infrared absorbed by GHGs',
    mbox(14, 14, 170, 108, [{ t: '1. Incoming Sunlight', size: 9.8, weight: 700, color: C.amber }, 'Shortwave visible/UV', 'passes through GHGs', '& warms Earth surface', '(Some reflected: Albedo)'], '#fdf4e3', C.amber) +
    arrow(186, 68, 194, 68, C.amber) +
    mbox(196, 14, 170, 108, [{ t: '2. Outgoing Infrared', size: 9.8, weight: 700, color: C.rust }, 'Warm Earth radiates', 'LONGWAVE INFRARED', '(IR heat) back upward', 'toward space'], '#fbeee9', C.rust) +
    arrow(368, 68, 376, 68, C.rust) +
    mbox(378, 14, 168, 108, [{ t: '3. GHG Heat Trapping', size: 9.8, weight: 700, color: C.blue }, 'CO₂, CH₄, H₂O, N₂O,', 'CFCs absorb & re-emit', 'IR back to surface →', 'Keeps Earth ~15°C!'], '#eef4fa', C.blue) +
    mbox(14, 136, 532, 92, [
      { t: 'Natural Greenhouse Effect (Essential!) vs Anthropogenic Warming · 自然与人为温室效应', size: 9.9, weight: 700, color: C.teal },
      '• Without the NATURAL greenhouse effect, Earth would average −18°C (frozen & uninhabitable!).',
      '• Water vapor (H₂O) is the most abundant GHG (short residence time, feedback amplifier); CO₂ & CH₄ drive warming!'
    ], '#e8f4ef', C.teal)
  ),

  'apes-ghg-gwp': () => svgWrap(560, 242, 'Comparison of greenhouse gases by Global Warming Potential (GWP) and primary human sources: CO2, CH4, N2O, and CFCs/HFCs',
    txt(280, 18, 'Greenhouse Gases: GWP & Anthropogenic Sources · 温室气体增温潜势', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 128, 118, [{ t: 'CO₂ (GWP = 1)', size: 9.7, weight: 700, color: C.blue }, 'Reference baseline', '#1 total warming', 'Fossil fuels,', 'deforestation,', 'cement'], '#eef4fa', C.blue) +
    mbox(148, 30, 130, 118, [{ t: 'CH₄ (GWP ~28)', size: 9.7, weight: 700, color: C.amber }, 'Methane (potent!)', 'Cattle/CAFOs,', 'landfills, rice', 'paddies, fracking', 'leaks & permafrost'], '#fdf4e3', C.amber) +
    mbox(284, 30, 130, 118, [{ t: 'N₂O (GWP ~265)', size: 9.7, weight: 700, color: C.teal }, 'Nitrous Oxide', 'Synthetic N soil', 'fertilizers,', 'manure, fossil', 'fuel combustion'], '#e8f4ef', C.teal) +
    mbox(420, 30, 126, 118, [{ t: 'CFC / HFC', size: 9.6, weight: 700, color: C.rust }, 'GWP 1,000–10,000!', 'Highest GWP per', 'molecule! AC,', 'refrigerants &', 'industrial foams'], '#fbeee9', C.rust) +
    mbox(14, 162, 532, 64, [
      { t: 'Keeling Curve Pattern: Atmospheric CO₂ climbs steadily every year PLUS oscillates seasonally (drops in N. Hem summer photosynthesis)!', size: 8.8, weight: 650, color: C.purple }
    ], '#f4effa', C.purple)
  ),

  'apes-global-climate-change': () => svgWrap(560, 250, 'Climate change impacts and positive feedback loops: Ice-Albedo feedback, Permafrost CH4 thaw, Thermal Sea-Level Rise, and Polar Amplification',
    txt(280, 18, 'Global Climate Change Impacts & Positive Feedbacks · 气候变化与正反馈', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 260, 112, [
      { t: 'Two Positive Feedback Amplifiers ★', size: 9.9, weight: 700, color: C.rust },
      '1. Ice-Albedo Feedback: Warming melts white ice',
      '   (high albedo) → dark ocean absorbs heat → T ↑↑',
      '2. Permafrost Thaw: Melting Arctic tundra',
      '   releases trapped CH₄ & CO₂ → T ↑↑!'
    ], '#fbeee9', C.rust) +
    mbox(286, 30, 260, 112, [
      { t: 'Two Causes of Sea-Level Rise ★', size: 9.9, weight: 700, color: C.blue },
      '1. THERMAL EXPANSION of warming ocean water!',
      '2. Melting LAND ICE (Greenland/Antarctic glaciers)',
      '✕ Floating sea ice melting does NOT raise sea',
      '  level directly (already displaces water)!'
    ], '#eef4fa', C.blue) +
    mbox(14, 154, 532, 82, [
      { t: 'Climate Evidence & Global Disruption · 证据与全球影响', size: 9.9, weight: 700, color: C.teal },
      '• Ice Cores (Antarctica/Greenland): Trapped air bubbles measure past CO₂ & oxygen isotopes (¹⁸O/¹⁶O) for past T!',
      '• Shifts Hadley cells, weakens ocean thermohaline circulation, intensifies heatwaves/droughts & shifts biomes poleward.'
    ], '#e8f4ef', C.teal)
  ),

  'apes-ocean-warming-coral': () => svgWrap(560, 234, 'Ocean warming impacts on marine life: coral bleaching expulsion of zooxanthellae, lower DO, and poleward species migration',
    mbox(14, 16, 258, 128, [
      { t: 'Coral Bleaching Mechanism · 珊瑚白化 ★', size: 9.9, weight: 700, color: C.rust },
      'Coral polyps & photosynthetic Zooxanthellae algae',
      'have a MUTUALISTIC relationship (+/+).',
      'High ocean T stresses coral → expels algae →',
      'Coral turns WHITE & starves if heat persists!'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 128, [
      { t: 'Broader Marine Impacts · 海洋变暖影响', size: 9.9, weight: 700, color: C.blue },
      '• Oceans absorb >90% of excess trapped heat!',
      '• Warm water holds LESS Dissolved O₂ (DO ↓)',
      '• Alters marine metabolism & reproductive timing',
      '• Fish & whales migrate poleward toward cool water'
    ], '#eef4fa', C.blue) +
    mbox(14, 158, 532, 58, [
      { t: 'Coral reefs support ~25% of all marine species — warming + acidification together threaten entire reef ecosystems!', size: 9, weight: 650, color: C.teal }
    ], '#e8f4ef', C.teal)
  ),

  'apes-ocean-acidification': () => svgWrap(560, 240, 'Ocean acidification chemistry: CO2 + H2O -> H2CO3 -> H+ + HCO3-, lowering ocean pH and stripping carbonate CO3^2- needed for CaCO3 shells',
    mbox(14, 14, 532, 74, [
      { t: 'Ocean Acidification Chemical Chain (APES Must-Know!) · 海洋酸化化学方程', size: 9.9, weight: 700, color: C.purple },
      'CO₂(g) + H₂O(l)  ⇌  H₂CO₃ (Carbonic Acid)  ⇌  H⁺ + HCO₃⁻',
      'Extra H⁺ grabs Carbonate ions:  H⁺ + CO₃²⁻  →  HCO₃⁻   (Steals CO₃²⁻ away from shell-building organisms!)'
    ], '#f4effa', C.purple) +
    mbox(14, 102, 260, 122, [
      { t: 'Impact on Calcifying Organisms ★', size: 9.9, weight: 700, color: C.rust },
      'Corals, oysters, clams & pteropods need',
      'Ca²⁺ + CO₃²⁻ → CaCO₃ (Calcium Carbonate shells)',
      'Lower pH (~8.2 → 8.1 = ~30% MORE H⁺!) makes',
      'shells thin, fragile & slows reef growth!'
    ], '#fbeee9', C.rust) +
    mbox(286, 102, 260, 122, [
      { t: 'Cause & Solutions · 根源与对策', size: 9.9, weight: 700, color: C.teal },
      'Direct cause: Excess atmospheric CO₂ from',
      'burning fossil fuels (NOT acid rain SO₂!)',
      'Fix: Cut CO₂ via renewables, energy efficiency,',
      'and restoring coastal seagrass/kelp sinks!'
    ], '#e8f4ef', C.teal)
  ),

  'apes-invasive-species': () => svgWrap(560, 236, 'Traits of invasive species (r-selected, generalists, no natural predators) and control strategies',
    mbox(14, 16, 258, 128, [
      { t: 'Why Invasive Species Explode · 入侵物种特征', size: 9.9, weight: 700, color: C.rust },
      '• Non-native introduced by ships/trade/pets',
      '• Typically r-SELECTED GENERALISTS (fast reprod.)',
      '• NO natural predators or diseases in new home',
      '• Outcompete native specialists → Diversity ↓!'
    ], '#fbeee9', C.rust) +
    mbox(288, 16, 258, 128, [
      { t: 'Classic APES Examples & Control · 经典案例', size: 9.9, weight: 700, color: C.teal },
      '• Zebra Mussels (ballast water), Kudzu vine,',
      '  Burmese Pythons (Everglades), Cane Toads',
      '• Best Fix: PREVENTION (inspect cargo/ballast)!',
      '• Removal: Physical, targeted traps, careful bio'
    ], '#e8f4ef', C.teal) +
    mbox(14, 158, 532, 62, [
      { t: 'Islands are MOST vulnerable to invasives because native island species evolved in isolation without mammalian predators!', size: 8.9, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-endangered-hippco': () => svgWrap(560, 246, 'HIPPCO six main drivers of biodiversity loss and traits making species prone to extinction',
    txt(280, 18, 'HIPPCO Drivers of Extinction & Vulnerable Species Traits · 濒危原因 HIPPCO', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 316, 146, [
      { t: 'HIPPCO Acronym (Ranked Roughly by Impact) ★', size: 9.8, weight: 700, color: C.rust },
      'H · Habitat Loss / Fragmentation (#1 Cause!)',
      'I  · Invasive Species (outcompete natives)',
      'P · Population Growth (human land & resource use)',
      'P · Pollution (pesticides, oil, plastic, acid)',
      'C · Climate Change (shifts tolerance zones fast)',
      'O · Overexploitation (poaching, overfishing)'
    ], '#fbeee9', C.rust) +
    mbox(342, 30, 204, 146, [
      { t: 'Extinction-Prone Traits', size: 9.8, weight: 700, color: C.purple },
      '• Specialist (narrow niche)',
      '• K-selected (slow reprod.)',
      '• Small isolated range (island)',
      '• High trophic level (apex)',
      '• Requires large territory',
      '• Valuable horns/fur/meat'
    ], '#f4effa', C.purple) +
    mbox(14, 188, 532, 46, [
      { t: 'Edge Effect (边缘效应): Fragmenting 1 big forest into small pieces increases exposed edges → predators, heat & invasives invade!', size: 8.8, weight: 650, color: C.amber }
    ], '#fdf4e3', C.amber)
  ),

  'apes-conservation-laws': () => svgWrap(560, 248, 'Biodiversity protection strategies (wildlife corridors, hotspots, captive breeding) and key legislation (ESA, CITES, Kyoto, CERCLA)',
    txt(280, 18, 'Protecting Biodiversity & Core Environmental Laws · 生物保护与核心法案', C.ink, 10.6, 'middle', 700) +
    mbox(14, 30, 260, 118, [
      { t: 'Habitat & Species Conservation · 保护手段', size: 9.9, weight: 700, color: C.teal },
      '• Wildlife Corridors: Connect fragments → ↑ gene',
      '  flow & migration (Island Biogeography!)',
      '• Biodiversity Hotspots (high endemic species)',
      '• Sustainable Land Use & Captive Breeding',
      '• Debt-for-Nature Swaps & National Parks'
    ], '#e8f4ef', C.teal) +
    mbox(286, 30, 260, 118, [
      { t: 'Key Biodiversity Treaties & Acts ★', size: 9.9, weight: 700, color: C.blue },
      '• ESA (US Endangered Species Act): Protects',
      '  listed species AND their critical habitats!',
      '• CITES (International): Bans cross-border',
      '  trade in endangered wildlife/ivory/products!',
      '• Lacey Act: Bans US trafficking illegal wildlife'
    ], '#eef4fa', C.blue) +
    mbox(14, 160, 532, 74, [
      { t: 'APES 10 Required Laws Quick Reference · 考纲必背十大环保法案', size: 9.8, weight: 700, color: C.purple },
      'Air/Climate: CAA · Montreal Protocol · Kyoto Protocol   |   Water: CWA · SDWA (Drinking Water)',
      'Waste/Toxics: RCRA (cradle-to-grave) · CERCLA (Superfund cleanup) · Delaney Clause (food)   |   Bio: ESA · CITES'
    ], '#f4effa', C.purple)
  ),
};

// Exact quantitative & graphical stimulus figures referenced by item.figure in APES MCQs.
export function apesStimulusFigure(key) {
  switch (key) {
    case 'apes-fig-energy-pyramid':
      return svgWrap(420, 232, 'Ecological energy pyramid showing Producers 25,000 kcal/m2/yr, Primary Consumers 2,500, Secondary 250, and Tertiary ? kcal/m2/yr.',
        `<polygon points="210,24 252,66 168,66" fill="${C.rustFill}" stroke="${C.rust}" stroke-width="1.5"/>` +
        `<polygon points="168,70 252,70 286,112 134,112" fill="${C.amberFill}" stroke="${C.amber}" stroke-width="1.5"/>` +
        `<polygon points="134,116 286,116 320,158 100,158" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="1.5"/>` +
        `<polygon points="100,162 320,162 356,204 64,204" fill="${C.tealFill}" stroke="${C.teal}" stroke-width="1.5"/>` +
        txt(210, 54, '? kcal', C.rust, 9.6, 'middle', 700) +
        txt(210, 96, 'Secondary Consumers (250)', C.amber, 9.5, 'middle', 700) +
        txt(210, 142, 'Primary Consumers (2,500)', C.blue, 9.6, 'middle', 700) +
        txt(210, 188, 'Producers (25,000 kcal/m²/yr)', C.teal, 9.8, 'middle', 700),
        'lf-figure');

    case 'apes-fig-island-biogeo':
      return svgWrap(420, 232, 'Island biogeography model plotting immigration curves (Near vs Far) and extinction curves (Small vs Large) with four equilibrium points W, X, Y, and Z.',
        axes(58, 32, 370, 182, 'Rate', 'Number of Species (S)') +
        // Immigration Near (high) & Far (low)
        `<path d="M64 46 Q180 120 356 174" fill="none" stroke="${C.teal}" stroke-width="2.4"/>` +
        `<path d="M64 106 Q168 152 356 176" fill="none" stroke="${C.teal}" stroke-width="2" stroke-dasharray="5 3"/>` +
        // Extinction Small (high) & Large (low)
        `<path d="M64 176 Q190 132 324 46" fill="none" stroke="${C.rust}" stroke-width="2.4"/>` +
        `<path d="M64 176 Q236 154 358 96" fill="none" stroke="${C.rust}" stroke-width="2" stroke-dasharray="5 3"/>` +
        pt(156.8, 138.3, 'W', -9, 12, C.slate, 'end') +
        pt(200.3, 117.3, 'X', 0, -10, C.blue, 'middle') +
        pt(204.4, 150.0, 'Y', 0, 15, C.amber, 'middle') +
        pt(249.5, 137.5, 'Z', 10, -8, C.teal) +
        txt(104, 52, 'Imm (Near)', C.teal, 8.6, 'start', 700) +
        txt(90, 128, 'Imm (Far)', C.teal, 8.3, 'start', 650) +
        txt(312, 50, 'Ext (Small)', C.rust, 8.6, 'end', 700) +
        txt(354, 112, 'Ext (Large)', C.rust, 8.3, 'end', 650),
        'lf-figure');

    case 'apes-fig-survivorship':
      return svgWrap(420, 232, 'Survivorship curves plotting log survivors vs relative lifespan: Curve I (convex late loss), Curve II (linear constant), Curve III (concave early loss).',
        axes(62, 32, 368, 182, 'Survivors (Log)', 'Percent of Max Lifespan') +
        `<path d="M66 46 C192 48, 294 64, 356 176" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        `<line x1="66" y1="46" x2="356" y2="176" stroke="${C.amber}" stroke-width="2.3"/>` +
        `<path d="M66 46 C86 146, 136 168, 356 176" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
        txt(274, 62, 'Curve I', C.blue, 10, 'start', 700) +
        txt(214, 102, 'Curve II', C.amber, 10, 'start', 700) +
        txt(136, 150, 'Curve III', C.rust, 10, 'start', 700),
        'lf-figure');

    case 'apes-fig-age-pyramid':
      return svgWrap(420, 232, 'Two side-by-side age structure diagrams comparing Male and Female age cohorts (0-14, 15-44, 45-64, 65+) for Country X and Country Y.',
        `<rect x="14" y="20" width="174" height="192" rx="6" fill="#fbeee9" stroke="${C.rust}" stroke-width="1.4"/>` +
        txt(101, 38, 'Country X', C.rust, 10.6, 'middle', 700) +
        `<line x1="101" y1="52" x2="101" y2="174" stroke="${C.rust}" stroke-width="1" stroke-dasharray="3 2"/>` +
        `<polygon points="101,52 162,174 40,174" fill="${C.rustFill}" stroke="${C.rust}" stroke-width="1.8"/>` +
        txt(101, 196, 'Male  |  Female (%)', C.ink, 8.8, 'middle', 650) +
        txt(210, 62, '65+', C.muted, 8.5, 'middle', 700) +
        txt(210, 100, '45–64', C.muted, 8.5, 'middle', 700) +
        txt(210, 136, '15–44', C.muted, 8.5, 'middle', 700) +
        txt(210, 170, '0–14', C.muted, 8.5, 'middle', 700) +
        `<rect x="232" y="20" width="174" height="192" rx="6" fill="#e8f4ef" stroke="${C.teal}" stroke-width="1.4"/>` +
        txt(319, 38, 'Country Y', C.teal, 10.6, 'middle', 700) +
        `<line x1="319" y1="52" x2="319" y2="174" stroke="${C.teal}" stroke-width="1" stroke-dasharray="3 2"/>` +
        `<polygon points="292,52 346,52 362,102 338,174 300,174 276,102" fill="${C.tealFill}" stroke="${C.teal}" stroke-width="1.8"/>` +
        txt(319, 196, 'Male  |  Female (%)', C.ink, 8.8, 'middle', 650),
        'lf-figure');

    case 'apes-fig-dtm':
      return svgWrap(420, 232, 'Four-stage Demographic Transition Model showing Birth Rate (CBR), Death Rate (CDR), and Total Population curves across Stages 1, 2, 3, and 4.',
        axes(52, 32, 372, 182, 'Rate / 1000', 'Demographic Stage') +
        [132, 212, 292].map(x => `<line x1="${x}" y1="36" x2="${x}" y2="182" stroke="${C.grid}" stroke-width="1.3"/>`).join('') +
        `<path d="M56 62 H202 C236 62, 260 134, 304 148 H366" fill="none" stroke="${C.blue}" stroke-width="2.5"/>` +
        `<path d="M56 68 H122 C154 68, 174 136, 222 146 H366" fill="none" stroke="${C.rust}" stroke-width="2.5"/>` +
        `<path d="M56 168 H128 C184 164, 240 104, 306 54 H366" fill="none" stroke="${C.teal}" stroke-width="2.1" stroke-dasharray="5 3"/>` +
        txt(92, 46, 'Stage 1', C.slate, 9.2, 'middle', 700) + txt(172, 46, 'Stage 2', C.rust, 9.2, 'middle', 700) +
        txt(252, 46, 'Stage 3', C.amber, 9.2, 'middle', 700) + txt(332, 46, 'Stage 4', C.teal, 9.2, 'middle', 700) +
        txt(196, 78, 'CBR', C.blue, 9.4, 'middle', 700) + txt(156, 134, 'CDR', C.rust, 9.4, 'end', 700) +
        txt(354, 68, 'Total Pop', C.teal, 9, 'end', 700),
        'lf-figure');

    case 'apes-fig-soil-triangle':
      return svgWrap(420, 232, 'Soil texture triangle plotting three samples: Soil A (80% sand, 10% silt, 10% clay), Soil B (40% sand, 40% silt, 20% clay), and Soil C (15% sand, 20% silt, 65% clay).',
        // Equilateral ternary triangle: Top (100% Clay)=(210,28), Bottom-Left (100% Sand)=(114,194), Bottom-Right (100% Silt)=(306,194)
        `<polygon points="210,28 114,194 306,194" fill="#f7faf9" stroke="${C.ink}" stroke-width="1.7"/>` +
        // Subtle 20/40/60/80% Clay horizontal & Sand/Silt diagonal gridlines
        [0.2, 0.4, 0.6, 0.8].map(f => {
          const y = (194 - 166 * f).toFixed(1);
          const xL = (114 + 96 * f).toFixed(1), xR = (306 - 96 * f).toFixed(1);
          const b1 = (306 - 192 * f).toFixed(1), b2 = (114 + 192 * f).toFixed(1);
          return `<line x1="${xL}" y1="${y}" x2="${xR}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>` +
            `<line x1="${b1}" y1="194" x2="${xL}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>` +
            `<line x1="${b2}" y1="194" x2="${xR}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>` +
            txt(Number(xL) - 6, Number(y) + 3, `${Math.round(f*100)}`, C.rust, 8.2, 'end') +
            txt(Number(xR) + 6, Number(y) + 3, `${Math.round((1-f)*100)}`, C.blue, 8.2, 'start') +
            txt(Number(b1), 206, `${Math.round(f*100)}`, C.amber, 8.2, 'middle');
        }).join('') +
        txt(210, 19, '100% Clay', C.rust, 9.2, 'middle', 700) +
        txt(92, 114, '% Clay ↑', C.rust, 9, 'end', 700) +
        txt(328, 114, '% Silt ↓', C.blue, 9, 'start', 700) +
        txt(210, 222, '← % Sand (0 to 100%)', C.amber, 9.2, 'middle', 700) +
        // Exact barycentric points: x = s*114 + si*306 + cl*210, y = 194 - 166*cl
        pt(142.8, 177.4, 'Soil A', 8, -5, C.amber, 'start') +
        pt(210.0, 160.8, 'Soil B', 9, 4, C.teal, 'start') +
        pt(214.8, 86.1, 'Soil C', 9, 4, C.rust, 'start'),
        'lf-figure');

    case 'apes-fig-rain-shadow':
      return svgWrap(420, 232, 'Coastal mountain cross-section showing prevailing ocean wind rising at Point A (windward) and descending dry at Point B (leeward rain shadow).',
        `<polygon points="78,186 210,54 342,186" fill="#e8eef3" stroke="${C.ink}" stroke-width="1.8"/>` +
        `<rect x="14" y="170" width="66" height="16" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="1.2"/>` +
        txt(47, 182, 'Ocean', C.blue, 8.8, 'middle', 700) +
        arrow(74, 152, 144, 86, C.blue) +
        arrow(266, 86, 344, 152, C.rust) +
        pt(118, 146, 'Site A (Windward)', -6, -12, C.blue, 'end') +
        pt(302, 146, 'Site B (Leeward)', 8, -12, C.rust, 'start') +
        txt(210, 36, 'Prevailing Wind (W → E)', C.ink, 9.8, 'middle', 700),
        'lf-figure');

    case 'apes-fig-half-life':
      return svgWrap(420, 232, 'Radioactive decay curve of Cesium-137 starting at 160 g at year 0, 80 g at 30 yr, 40 g at 60 yr, and 20 g at 90 yr.',
        axes(62, 32, 368, 182, 'Mass Remaining (g)', 'Time (Years)') +
        // y: 160->46, 80->114, 40->148, 20->165, 0->182; x: 0->66, 30->156, 60->246, 90->336
        txt(56, 50, '160', C.ink, 9.2, 'end') + txt(56, 118, '80', C.ink, 9.2, 'end') +
        txt(56, 152, '40', C.ink, 9.2, 'end') + txt(56, 182, '0', C.ink, 9.2, 'end') +
        [[66,'0'],[156,'30'],[246,'60'],[336,'90']].map(([x,l]) => txt(x, 196, l, C.ink, 9.2, 'middle')).join('') +
        `<path d="M66 46 Q116 94 156 114 T246 148 T336 165" fill="none" stroke="${C.purple}" stroke-width="2.5"/>` +
        pt(66, 46, '', 0, 0, C.purple) + pt(156, 114, '(30, 80)', 8, -8, C.purple) +
        pt(246, 148, '(60, 40)', 8, -8, C.purple) + pt(336, 165, '(90, 20)', -6, -10, C.purple, 'end'),
        'lf-figure');

    case 'apes-fig-smog-diurnal':
      return svgWrap(420, 232, 'Diurnal concentration graph over 24 hours showing primary NO peaking in the morning and secondary Ozone (O3) peaking around 2 PM.',
        axes(54, 32, 372, 182, 'Conc. (ppb)', 'Time of Day') +
        [[74,'6 AM'],[164,'10 AM'],[254,'2 PM'],[344,'6 PM']].map(([x,l]) => txt(x, 196, l, C.ink, 9, 'middle')).join('') +
        // NO peak early (x=104)
        `<path d="M60 166 C82 152, 92 78, 108 78 C126 78, 146 154, 210 168 H360" fill="none" stroke="${C.blue}" stroke-width="2.3"/>` +
        // O3 peak afternoon (x=254)
        `<path d="M60 174 C132 172, 192 56, 254 56 C304 56, 332 146, 364 166" fill="none" stroke="${C.rust}" stroke-width="2.6"/>` +
        txt(112, 70, 'NO (Morning)', C.blue, 9.4, 'start', 700) +
        txt(254, 48, 'Ozone O₃ (Afternoon Peak)', C.rust, 9.4, 'middle', 700),
        'lf-figure');

    case 'apes-fig-oxygen-sag':
      return svgWrap(420, 232, 'Stream oxygen sag curve plotting Dissolved Oxygen (DO) and Biochemical Oxygen Demand (BOD) across Sites A, B, C, and D downstream of a sewage pipe.',
        axes(56, 32, 370, 182, 'DO / BOD (mg/L)', 'Distance Downstream') +
        `<line x1="112" y1="36" x2="112" y2="182" stroke="${C.rust}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
        txt(120, 44, 'Sewage Pipe', C.rust, 8.8, 'start', 700) +
        `<path d="M60 62 H112 C142 74, 168 158, 214 162 C264 162, 304 82, 362 68" fill="none" stroke="${C.blue}" stroke-width="2.6"/>` +
        `<path d="M60 162 H112 L126 58 C176 76, 234 146, 362 158" fill="none" stroke="${C.rust}" stroke-width="2.2" stroke-dasharray="5 3"/>` +
        txt(358, 62, 'DO', C.blue, 9.2, 'end', 700) +
        txt(156, 68, 'BOD', C.rust, 9.2, 'start', 700) +
        pt(84, 62, 'A', 0, -9, C.teal, 'middle') +
        pt(152.3, 108.1, 'B', -10, 6, C.amber, 'end') +
        pt(214, 162, 'C', 0, -10, C.rust, 'middle') +
        pt(336, 72, 'D', 0, -9, C.teal, 'middle'),
        'lf-figure');

    case 'apes-fig-dose-response':
      return svgWrap(420, 232, 'S-shaped dose-response curve plotting percent mortality (0 to 100%) against chemical dose in mg/kg.',
        axes(58, 32, 368, 182, '% Mortality', 'Dose (mg/kg)') +
        txt(52, 48, '100', C.ink, 9.2, 'end') + txt(52, 114, '50', C.blue, 9.4, 'end', 700) + txt(52, 182, '0', C.ink, 9.2, 'end') +
        // x: 0->62, 10->100, 40->214, 70->328, 80->364 (3.8 px per mg/kg)
        [[62,'0'],[100,'10'],[214,'40'],[328,'70'],[360,'80']].map(([x,l]) => txt(x, 196, l, C.ink, 9, 'middle')).join('') +
        `<path d="M62 180 H100 C144 180, 178 140, 214 114 C250 88, 286 48, 328 46 H362" fill="none" stroke="${C.rust}" stroke-width="2.6"/>` +
        `<path d="M58 114 H214 V182" fill="none" stroke="${C.blue}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
        pt(100, 180, '', 0, 0, C.teal) +
        pt(214, 114, '', 0, 0, C.blue),
        'lf-figure');

    case 'apes-fig-keeling-co2':
      return svgWrap(420, 232, 'Mauna Loa Keeling Curve showing rising atmospheric CO2 from 315 ppm in 1960 to 420 ppm in 2024 with annual seasonal sawtooth oscillations.',
        axes(60, 32, 368, 182, 'CO₂ (ppm)', 'Year (1960 → 2024)') +
        txt(54, 48, '420', C.rust, 9.2, 'end') + txt(54, 114, '365', C.ink, 9.2, 'end') + txt(54, 178, '315', C.blue, 9.2, 'end') +
        // Rising sawtooth curve
        `<path d="M66 174 L78 166 L90 171 L106 160 L118 165 L136 151 L148 156 L168 140 L180 145 L200 128 L212 133 L234 114 L246 119 L268 98 L280 103 L304 80 L316 85 L340 60 L352 65 L364 48" fill="none" stroke="${C.rust}" stroke-width="2.3"/>` +
        txt(164, 98, 'Annual Sawtooth Cycle', C.blue, 9.2, 'middle', 700),
        'lf-figure');

    default:
      return '';
  }
}

