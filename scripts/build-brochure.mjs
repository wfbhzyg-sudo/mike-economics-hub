import { build, transform } from 'esbuild';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = resolve(root, 'scripts/brochure-src');
const outDir = resolve(root, 'brochure');

const ALLOWED_WORKSPACE_MODULES = new Set([
  'homework/tool-periodic-table.js',
  'homework/tool-formula-sheets.js',
  'homework/calculator.js',
  'homework/search-text.js',
  'homework/handdrawn-icons.js',
  'homework/subject-definitions.js',
  'homework/subject-catalog.js',
  'homework/score-bands.js',
]);

await mkdir(outDir, { recursive: true });

// Remove any raw unbundled source files or sourcemaps from public brochure/
for (const legacy of ['brochure.js', 'demos.js', 'motion-engine.js', 'brochure.css', 'app.min.js.map', 'app.min.css.map']) {
  await rm(resolve(outDir, legacy), { force: true });
}

// 1. Minify closed-Shadow-DOM stylesheet
const rawShadowCss = await readFile(resolve(srcDir, 'widget-shadow.css'), 'utf8');
const { code: minShadowCss } = await transform(rawShadowCss, {
  loader: 'css',
  minify: true,
  legalComments: 'none',
  charset: 'utf8',
});

// 2. Minify main brochure stylesheet
const rawMainCss = await readFile(resolve(srcDir, 'brochure.css'), 'utf8');
const { code: minMainCss } = await transform(rawMainCss, {
  loader: 'css',
  minify: true,
  legalComments: 'none',
  charset: 'utf8',
});
await writeFile(resolve(outDir, 'app.min.css'), minMainCss);

// 3. Bundle & minify client JS into a single private IIFE closure with strict module whitelist
const result = await build({
  absWorkingDir: root,
  entryPoints: [resolve(srcDir, 'entry.js')],
  outfile: resolve(outDir, 'app.min.js'),
  bundle: true,
  format: 'iife',
  target: 'es2022',
  minify: true,
  sourcemap: false,
  legalComments: 'none',
  drop: ['debugger', 'console'],
  charset: 'utf8',
  write: true,
  metafile: true,
  plugins: [
    {
      name: 'brochure-isolation-boundary',
      setup(ctx) {
        ctx.onResolve({ filter: /widget-shadow\.css$/ }, () => ({
          path: 'virtual:widget-shadow.css',
          namespace: 'brochure-shadow-css',
        }));
        ctx.onLoad({ filter: /.*/, namespace: 'brochure-shadow-css' }, () => ({
          contents: `export default ${JSON.stringify(minShadowCss)};`,
          loader: 'js',
        }));
        ctx.onResolve({ filter: /.*/ }, (args) => {
          if (args.kind === 'entry-point' || args.namespace === 'brochure-shadow-css') return null;
          const resolved = resolve(dirname(args.importer), args.path);
          const rel = relative(root, resolved).replaceAll('\\', '/');
          if (rel.startsWith('scripts/brochure-src/')) return { path: resolved };
          if (ALLOWED_WORKSPACE_MODULES.has(rel)) return { path: resolved };
          throw new Error(`Brochure isolation boundary blocked unauthorized module import: ${rel}`);
        });
      },
    },
  ],
});

// 4. Strip HTML comments and excess whitespace for clean production output
const rawHtml = await readFile(resolve(srcDir, 'index.html'), 'utf8');
const cleanHtml = rawHtml
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\n\s*\n+/g, '\n')
  .trim() + '\n';
await writeFile(resolve(outDir, 'index.html'), cleanHtml);

const inputs = Object.keys(result.metafile.inputs);
console.log(`Built brochure/app.min.js from ${inputs.length} verified inputs, zero sourcemaps.`);
