import {readFile} from 'node:fs/promises';
import fontkit from '@pdf-lib/fontkit';

let compactFont, fullFont;
export async function embedPaperFont(doc,texts,{literalDigits=false}={}){
  doc.registerFontkit(fontkit);
  compactFont ||= readFile(new URL('./fonts/PaperText.ttf', import.meta.url)).then(bytes => ({bytes, face:fontkit.create(bytes)}));
  const compact = await compactFont;
  const rare = texts.some(text => Array.from(text).some(ch => ch.codePointAt(0)>31 && !compact.face.hasGlyphForCodePoint(ch.codePointAt(0))));
  if (rare) fullFont ||= readFile(new URL('./fonts/NotoSansSC-Regular.ttf', import.meta.url));
  // In Latin runs Noto's locl substitutes digit glyphs without a Unicode
  // mapping in pdf-lib. Preserve the actual digits beside student subscripts.
  const features={liga:false,clig:false};
  if(literalDigits)features.locl=false;
  return doc.embedFont(rare ? await fullFont : compact.bytes, {subset:false,features});
}
