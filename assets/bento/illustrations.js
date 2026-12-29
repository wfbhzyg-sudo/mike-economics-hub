'use strict';
const app = document.querySelector('#app');
const icons = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  up: 'M6 18 18 6M6 6h12v12',
  clock: 'M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  pin: 'M15 9v11a5 5 0 0 1-10 0V3a4 4 0 0 1 8 0v15a2 2 0 0 1-4 0V6',
  settings: 'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  down: 'M6 9l6 6 6-6',
};
const icon = (k) => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[k] + '"/></svg>';
const btn = (id, label, c = '', attrs = '') =>
  '<button class="' + c + '" data-act="' + id + '" type="button" ' + attrs + '>' + label + '</button>';
// Explicit view boxes keep absolutely positioned WebP art from collapsing in WebKit.
const artSizes = {
  homework: [380, 286], live: [324, 273], packs: [324, 363], materials: [324, 388],
  bookself: [380, 298], econquest: [380, 380], resources: [324, 269], nebs: [324, 280],
};
const art = (name) => {
  const src = '/assets/bento/' + name + '.webp';
  const [w, h] = artSizes[name];
  const im = '<image id="im-' + name + '" href="' + src + '" width="' + w + '" height="' + h + '"/>';
  let layers = '';
  if (name === 'bookself') {
    // The diagonal hinge follows the gutter of the illustrated spread.
    layers =
      '<g transform="translate(154 61) rotate(-30)"><g class="page-turn"><path d="M0 0 Q27 -12 58 -7 T146 16 L152 138 Q75 122 51 139 Q23 144 0 158Z" fill="#e4d2b1" stroke="#bfa57c" stroke-width="1"/><path d="M0 0 Q29 -14 61 -9 T145 14 L149 134 Q77 119 51 135 Q26 141 0 158Z" fill="#fffbee"/><path d="M18 27Q46 13 122 30M18 46Q49 28 131 46M18 65Q46 48 99 60M17 110Q78 55 123 78" stroke="#879bad" opacity=".66" stroke-width="2"/></g></g>';
  } else if (name === 'econquest') {
    layers =
      '<g class="needle"><path d="M190 59L201 188L190 177L179 188Z" fill="#ad4b31" stroke="#6d3a25"/><path d="M190 59L190 177L179 188Z" fill="#de9669"/><path d="M190 319L201 192L190 204L179 192Z" fill="#243752"/><circle cx="190" cy="190" r="14" fill="#bc8544" stroke="#7f5322" stroke-width="3"/><circle cx="187" cy="186" r="7" fill="#f3d99a"/></g>';
  } else if (name === 'resources') {
    layers =
      '<defs><clipPath id="drawer"><path d="M92 119L247 65 255 97 292 49 311 58 301 101 322 119 319 203 186 266 92 211Z"/></clipPath></defs><g class="drawer"><path d="M93 121L215 95 192 254 92 210Z" fill="#90593a"/><path d="M99 127L197 111 186 228 98 206Z" fill="#774129"/><g class="pull"><use href="#im-resources" clip-path="url(#drawer)"/></g></g>';
  } else if (name === 'nebs') {
    layers =
      '<defs><clipPath id="metal"><path d="M28 121 Q28 59 88 56 Q152 59 165 118 Q120 162 28 121Z"/></clipPath></defs><g clip-path="url(#metal)"><path class="glint" d="M-53 42h26l-49 129h-26z" fill="#fff8d7" opacity=".58"/></g>';
  }
  return (
    '<svg aria-hidden="true" focusable="false" class="art diorama" viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '" width="' +
    w +
    '" height="' +
    h +
    '" preserveAspectRatio="xMaxYMid meet">' +
    im +
    layers +
    '</svg>'
  );
};
const tile = (id, cls, title, subtitle, image, extra = '') =>
  btn(
    id,
    '<span class="ttext"><strong>' +
      title +
      '</strong><span>' +
      subtitle +
      '</span></span>' +
      extra +
      art(image),
    'tile ' + cls,
  );
const book = tile('book', 'book', 'Bookself', '交互教材', 'bookself', '<span class="ribbon">翻开</span>');
const quest = tile(
  'quest',
  'quest',
  'EconQuest',
  '在冒险中理解经济学',
  'econquest',
  '<span class="starfield" aria-hidden="true"><svg viewBox="0 0 140 140"><path opacity=".55" d="M9 87 35 65 68 77 96 35 129 24M35 65 30 13M68 77l15 34"/><g fill="#edcc8f"><circle cx="9" cy="87" r="2"/><circle cx="35" cy="65" r="2.7"/><circle cx="68" cy="77" r="1.8"/><circle cx="96" cy="35" r="2.4"/><circle cx="129" cy="24" r="1.5"/><circle cx="30" cy="13" r="1.5"/><circle cx="83" cy="111" r="1.8"/><path d="m42 102 1.6 5 5 1.5-5 1-1.6 6-1.5-6-5-1 5-1.5z"/></g></svg></span><span class="explore">启程 ' +
    icon('arrow') +
    '</span>',
);
const library = tile(
  'library',
  'library',
  '资料库',
  '历年真题 · 竞赛',
  'resources',
  '<span class="handle">打开目录 ' + icon('arrow') + '</span>',
);
const nebs = tile(
  'nebs',
  'nebs',
  'NEBS',
  '模拟股票大赛',
  'nebs',
  '<span class="bond"></span><span class="open-stock">查看行情 ' + icon('arrow') + '</span>',
);
// Signed-in activities stay independent of subject enrolment and course refreshes.
function activities(role) {
  const emblem = (drawing) =>
    '<svg class="engraving" viewBox="0 0 100 100" aria-hidden="true">' + drawing + '</svg>';
  const plan = emblem(
    '<circle cx="44" cy="51" r="29"/><circle cx="44" cy="51" r="36" stroke-dasharray="1 4"/>' +
    '<path d="M3 51H95M44 6v89M11 83l70-70M15 20l65 67M26 84l18-53 18 53M38 33l6-7 6 7-6 5Z"/>',
  );
  const scales = emblem(
    '<path d="M50 13v66m-8-60 8-11 8 11-8 5ZM17 30q7-6 15-3t18-3q9 6 18 3t15 3M17 30 4 58h26ZM83 30 70 58h26ZM4 58q13 17 26 0M70 58q13 17 26 0M47 34l-2 39-10 7h30l-10-7-2-39M31 84h38M25 88h50"/>' +
    '<circle cx="50" cy="28" r="4"/>',
  );
  const cover = (title, action, artwork, motif) =>
    '<span class="inlay" aria-hidden="true"></span>' + motif +
    '<img class="miniature" src="/assets/bento/' + artwork + '.webp" width="380" height="380" alt="" decoding="async" loading="lazy" fetchpriority="low">' +
    '<strong>' + title + '</strong><span class="start">' + action + icon('arrow') + '</span>';
  const campus = '<a class="tile activity campus" href="/campus/" aria-label="NEBS Simulator">' +
    cover('NEBS Simulator', '经营校园', 'campus-model', plan) + '</a>';
  const court = role === 'student'
    ? btn('court', cover('NEBS 小法庭', '进入法庭', 'court-gavel', scales),
        'tile activity court', 'aria-label="NEBS 小法庭"')
    : '';
  return '<nav class="activities" aria-label="校园活动">' + campus + court + '</nav>';
}
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const mouse = matchMedia('(hover:hover) and (pointer:fine)');
let transit = [],
  compassFrame;
function motionAllowed() {
  return !reduced.matches && !document.hidden && !navigator.connection?.saveData;
}
function stopTravel() {
  for (const effect of transit) effect.cancel();
  transit = [];
}
function welcome(desk) {
  if (!motionAllowed() || innerWidth < 700 || !Element.prototype.animate) return;
  // Match the notebook, textbooks and compass with their destination slots.
  for (const [cls, x, y, rot] of [
    ['.mid', 0.47, 0.65, -7],
    ['.book', 0.36, 0.39, 5],
    ['.quest', 0.81, 0.83, -16],
  ]) {
    const slot = document.querySelector(cls + ' .art');
    if (!slot) continue;
    const rect = slot.getBoundingClientRect();
    if (rect.y > innerHeight) continue;
    const dx = desk.left + x * desk.width - rect.left - rect.width / 2;
    const dy = desk.top + y * desk.height - rect.top - rect.height / 2;
    const base = getComputedStyle(slot).transform;
    const last = base === 'none' ? '' : base;
    transit.push(
      slot.animate(
        [
          {
            transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + rot + 'deg) scale(.64) ' + last,
            opacity: 0.18,
          },
          { opacity: 0.7, offset: 0.65 },
          { transform: base, opacity: 1 },
        ],
        { duration: 450, easing: 'cubic-bezier(.22,.72,.2,1)' },
      ),
    );
  }
}
function resetMotion() {
  stopTravel();
  cancelAnimationFrame(compassFrame);
  document.querySelectorAll('.needle').forEach((el) => el.style.removeProperty('transform'));
  document.body.classList.toggle('still', !motionAllowed());
}
reduced.addEventListener('change', resetMotion);
document.addEventListener('visibilitychange', resetMotion);
window.addEventListener('resize', resetMotion);
function pointCompass(e) {
  if (!mouse.matches || !motionAllowed() || e.pointerType === 'touch') return;
  const needle = e.target.closest('.quest')?.querySelector('.needle');
  if (!needle) return;
  const x = e.clientX,
    y = e.clientY;
  cancelAnimationFrame(compassFrame);
  compassFrame = requestAnimationFrame(() => {
    if (!needle.isConnected) return;
    const r = needle.ownerSVGElement.getBoundingClientRect();
    const delta =
      (Math.atan2(x - r.right + Math.min(r.width, r.height) / 2, r.top + r.height / 2 - y) * 180) / Math.PI;
    const last = parseFloat(needle.dataset.angle) || 0;
    const angle = last + (delta - last + 540 - 360 * Math.floor((delta - last + 540) / 360)) - 180;
    needle.style.transform = 'rotate(' + angle + 'deg)';
    needle.dataset.angle = String(angle);
  });
}
app.addEventListener('pointermove', pointCompass);
app.addEventListener('pointerout', (e) => {
  const card = e.target.closest('.quest');
  if (!card || card.contains(e.relatedTarget)) return;
  cancelAnimationFrame(compassFrame);
  const needle = card.querySelector('.needle');
  if (needle) {
    const a = 360 * Math.round((+needle.dataset.angle || 0) / 360);
    needle.dataset.angle = String(a);
    needle.style.transform = 'rotate(' + a + 'deg)';
  }
});

resetMotion();
export { btn, art, icon, book, quest, library, nebs, activities, welcome };
