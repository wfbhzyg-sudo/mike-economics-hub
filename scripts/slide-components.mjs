// Only the authoring format is compact. Keep the original inline markup,
// including whitespace, data attributes and the order of the slide fields.
const bilingual = /<span class="t-en">((?:(?!<\/?span\b)[^|{}])*)<\/span><span class="t-zh">((?:(?!<\/?span\b)[^|{}])*)<\/span>/g;
const translate = html => html.replace(/{{([^|{}]*)\|([^|{}]*)}}/g, (_, en, zh) =>
  '<span class="t-en">' + en + '</span><span class="t-zh">' + zh + '</span>');

const practiceBar = '<div class="qa-tools"><strong>{{AP-style practice ·|AP 风格练习 ·}} MCQ ';
const coach = '</strong><button data-toggle-coach>{{Coach Hint|解题提示}}</button></div>\n ';
const explanation = '<div class="mcq-exp"><strong>{{Explanation|解析}} · ';
const rubric = '</div><div class="frq-col"><div><button class="nav-btn primary" data-toggle-rubric>{{Scoring Rubric|参考评分要点}}</button></div><textarea class="frq-input" aria-label="FRQ"></textarea><div class="frq-rubric">';
const end = '</div></div></div>';
const letters = 'ABCDE';
// The exporter joins three optional class names with literal spaces.
const questionLayouts = new Map([
  ['standard', '  '], ['wide', '  wide'], ['stimulus', ' stim wide'],
  ['side', 'side stim '], ['sideWide', 'side stim wide'],
]);

function practice({number, layout, question, choices, hint, answer, reason}) {
  if (!/^\d{2}$/.test(number) || !/^[A-E]$/.test(answer) || !questionLayouts.has(layout) ||
      !Array.isArray(choices) || choices.length !== letters.length ||
      choices.some(choice => !choice) || !question || !reason) throw Error('Invalid practice question');
  const options = choices.map((choice, i) => {
    const letter = letters[i];
    return '<button class="mcq-opt" data-correct="' + Number(letter === answer) +
      '"><b>' + letter + '</b><span>' + choice + '</span></button>';
  });
  return practiceBar + number + coach + '<div class="mcq ' + questionLayouts.get(layout) + '">' + question +
    '<div class="options">' + options.join('') + (hint || '') + explanation + answer + '</strong>　' + reason + end;
}

// Fixed inner spacing belongs to the original standalone deck.
const layouts = {
  story: `
      <div class="eyebrow">[[chapter]]</div>
      <h1 class="slide-title">[[title]]</h1>
      <div class="story-card step-item" data-step="1">[[context]]</div>
      <div class="ask-card step-item" data-step="2">
        <div class="ask-badge">{{ASK THE CLASS · PREDICT FIRST!|全班先猜 · 先想再点！}}</div><br>
        [[prediction]]
      </div>
      <div class="reveal-card step-item" data-step="3">
        <div class="aha-badge">{{DISCOVERY|发现}}</div><br>
        [[discovery]]
      </div>
      <div class="story-card step-item" data-step="4" style="border-left-color:var(--accent);">[[conclusion]]</div>
` + '    ',
  comparison: `
      <div class="eyebrow">{{Think it through|对照思考}}</div>
      <h1 class="slide-title">[[title]]</h1>
      <div class="compare-grid">
        <div class="compare-col left">
          <h2 style="color:var(--accent);">[[left]]</h2>
          <div class="compare-item step-item" data-step="1" style="background:var(--accent-soft);">[[first]]</div>
          <div class="compare-item step-item" data-step="2" style="background:var(--green-soft);">[[second]]</div>
        </div>
        <div class="compare-col right">
          <h2 style="color:var(--warm);">[[right]]</h2>
          <div class="compare-item step-item" data-step="3" style="background:var(--accent-soft);">[[third]]</div>
          <div class="compare-item step-item" data-step="4" style="background:var(--warm-soft);">[[fourth]]</div>
        </div>
      </div>
` + '    ',
};

function render(layout, fields) {
  return layout.replace(/\[\[(\w+)\]\]/g, (_, key) => {
    if (typeof fields[key] !== 'string') throw Error('Missing slide field: ' + key);
    return fields[key];
  });
}

function extract(layout, html) {
  const [start, ...parts] = layout.split(/\[\[(\w+)\]\]/);
  if (!html.startsWith(start)) return;
  let cursor = start.length;
  const fields = {};
  for (let i = 0; i < parts.length; i += 2) {
    const stop = html.indexOf(parts[i + 1], cursor);
    if (stop < 0) return;
    fields[parts[i]] = html.slice(cursor, stop);
    cursor = stop + parts[i + 1].length;
  }
  if (cursor === html.length) return fields;
}

function component(slide) {
  for (const [name, layout] of Object.entries(layouts)) {
    if (slide[name]) return render(layout, slide[name]);
  }
  if (slide.practice) return practice(slide.practice);
  if (slide.cards) {
    return '<h1>' + slide.title + '</h1>' + slide.cards.map((text, i) =>
      '<div class="line-card" data-step="' + (i + 1) + '"><b>' + String(i + 1).padStart(2, '0') +
      '</b><div>' + text + '</div></div>').join('');
  }
  if (slide.writing) {
    const {title, prompt, scoring} = slide.writing;
    return '<h1>' + title + '</h1><div class="frq"><div class="frq-prompt">' + prompt + rubric + scoring + end;
  }
  return slide.markup;
}

export function expandSlide(slide) {
  if (Object.hasOwn(slide, 'html')) return slide;
  const {badge, badgeZh, steps} = slide;
  return {badge, badgeZh, steps, html: translate(component(slide))};
}

function recognize(html) {
  for (const [name, layout] of Object.entries(layouts)) {
    const fields = extract(layout, html);
    if (fields) return {[name]: fields};
  }
  if (html.startsWith(practiceBar) && html.endsWith(end)) {
    const match = html.slice(practiceBar.length).match(/^(\d{2}).*?\n <div class="mcq ([^"]*)">(.*?)<div class="options">/s);
    const options = [...html.matchAll(/<button class="mcq-opt" data-correct="[01]"><b>[A-E]<\/b><span>(.*?)<\/span><\/button>/gs)];
    const [answer] = html.slice(html.indexOf(explanation) + explanation.length);
    const reason = html.split(explanation + answer + '</strong>　')[1]?.slice(0, -end.length);
    const hint = html.slice(html.lastIndexOf('</button>') + '</button>'.length, html.indexOf(explanation));
    const layout = [...questionLayouts].find(([, classes]) => classes === match?.[2])?.[0];
    if (layout && match?.[3] && options.length === 5 && options.every(m => m[1]) && reason && /^[A-E]$/.test(answer)) {
      const [, number, , question] = match;
      return {practice: {number, layout, question, choices: options.map(m => m[1]), ...(hint && {hint}), answer, reason}};
    }
  }
  const heading = html.match(/^<h1>(.*?)<\/h1>/s);
  if (heading && html.includes('class="line-card"')) {
    const cards = [...html.matchAll(/<div class="line-card" data-step="\d+"><b>\d+<\/b><div>(.*?)<\/div><\/div>/gs)];
    return {title: heading[1], cards: cards.map(m => m[1])};
  }
  const writing = html.match(/^<h1>(.*?)<\/h1><div class="frq"><div class="frq-prompt">(.*)$/s);
  if (writing && html.includes(rubric)) {
    const [prompt, scoring] = writing[2].slice(0, -end.length).split(rubric);
    return {writing: {title: writing[1], prompt, scoring}};
  }
  return {markup: html};
}

// A custom layout, unexpected answer key, literal delimiter or extra field
// stays lossless. Never guess which content an author meant to keep.
export function compactSlide(slide) {
  const {badge, badgeZh, steps, html} = slide;
  if (html.includes('{{')) return slide;
  const markup = html.replace(bilingual, '{{$1|$2}}');
  const candidate = {badge, badgeZh, steps, ...recognize(markup)};
  if (JSON.stringify(expandSlide(candidate)) === JSON.stringify(slide)) return candidate;
  return slide;
}
