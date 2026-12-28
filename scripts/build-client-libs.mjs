// Copy only the reviewed browser entries. Keep the server PDF parser independent.
import {createHash} from 'node:crypto';
import {readFile, writeFile, mkdir} from 'node:fs/promises';

const root = new URL('../', import.meta.url);
async function copy(input, sha256, ...destinations) {
  const bytes = await readFile(new URL('node_modules/' + input, root));
  if (createHash('sha256').update(bytes).digest('hex') !== sha256) {
    throw new Error('Review browser bundle before updating: ' + input);
  }
  for (const dest of destinations) {
    const path = new URL(dest, root);
    await mkdir(new URL('.', path), {recursive: true});
    await writeFile(path, bytes);
  }
}

await copy('pdfjs-browser/build/pdf.mjs',
  'cbabeebf4df66f3fe736f2fa2792d332e019a878b0aa88d5e2be17d439079de4',
  'assets/pdfjs/pdf.mjs');
await copy('pdfjs-browser/build/pdf.worker.mjs',
  '43710009ea26bfbcb615524946e46e3aaf8ad927514f5e465e8ff6d18044ffe9',
  'assets/pdfjs/pdf.worker.mjs');
await copy('pdfjs-browser/wasm/jbig2_nowasm_fallback.js',
  '70150223396487e1ccfef7eac61fc780074ad7fcc9e843b702a8a3bc23107494',
  'assets/pdfjs/wasm/jbig2_nowasm_fallback.js');
await copy('pdfjs-browser/wasm/openjpeg_nowasm_fallback.js',
  '2855f1590e7fd7abbbf204cd13a5c09d30c92fe2c9313fb72b64aa763fe8b4f3',
  'assets/pdfjs/wasm/openjpeg_nowasm_fallback.js');
await copy('pdfjs-browser/wasm/quickjs-eval.js',
  'fe7930418e869791ce892567dbd0bc4698152b7e550b5cefa553992c56ddc325',
  'assets/pdfjs/wasm/quickjs-eval.js');
await copy('html2canvas/dist/html2canvas.min.js',
  'e87e550794322e574a1fda0c1549a3c70dae5a93d9113417a429016838eab8cb',
  'assets/companion/html2canvas-1.4.1.min.js', 'teacher/html2canvas-1.4.1.js');
