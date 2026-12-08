import {rgb} from 'pdf-lib';

function hexColor(value) {
  if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)) {
    const [r, g, b] = value.slice(1).match(/../g).map(v => parseInt(v, 16) / 255);
    return rgb(r, g, b);
  }
  return rgb(.07, .16, .25);
}

// Keep overflow in labelled continuation pages rather than clipping a student's answer.
export function drawTypedAnnotations(pdf, font, annotations) {
  const originalPages = pdf.getPages();
  for (const annotation of annotations || []) {
    let page = originalPages[annotation.page];
    const size=annotation.size||11;
    const textColor=hexColor(annotation.color);
    let x = 25 + annotation.x * 545;
    let y = 790 - annotation.y * 755 - (annotation.kind==='answer-text'?size:0);
    let width = Math.max(40, Math.min(annotation.width * 545, 570 - x));
    let line = '';
    const flush = () => {
      if (y < 35) {
        page = pdf.addPage([595, 842]);
        page.drawText(`Text annotation continued from page ${annotation.page + 1}`, {x:25,y:815,size:10});
        x = 25; y = 785; width = 545;
      }
      if (line) page.drawText(line, {x,y,font,size,color:textColor});
      line = ''; y -= size*1.35;
    };
    for (const char of annotation.text.replace(/\r/g, '')) {
      if (char === '\n') { flush(); continue; }
      if (char.charCodeAt(0) < 32) continue;
      if (line && font.widthOfTextAtSize(line + char, size) > width) flush();
      line += char;
    }
    if (line) flush();
  }
}
