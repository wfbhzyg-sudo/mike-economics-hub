import {workspaceAssets,workspaceFileResolver} from './auth/workspace-assets.mjs';
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { resolve, dirname, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createHomework } from "./homework-server/api.mjs";

const homework = await createHomework();

const root = resolve(
  process.env.STATIC_DIR || dirname(fileURLToPath(import.meta.url)),
);
const workspaceFile=workspaceFileResolver(root);
const types = {
  ".mjs": "text/javascript; charset=utf-8",
  ".wasm": "application/wasm",
  ".bcmap": "application/octet-stream",
  ".pfb": "application/octet-stream",
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
};
const pages = new Set([
  'homework/frq-inline.js','homework/frq-feedback.js','homework/frq-pin-layer.js','homework/frq-feedback.css',
  'brochure/index.html','brochure/app.min.css','brochure/app.min.js',
  "index.html",
  "apps.js",
  "hub.js",
  "hub.css",
  "premium.css",
  "mobile.css",
  "courses.css",
  "floating.css",
  "motion.js",
  "artwork.css",
  "使用说明.txt",
]);
for(const f of ['homework/minimal-polish.css','homework/mobile-compact.css','homework/workspace-colors.css','homework/platform-feedback.js','homework/frq-studio.css','homework/answer-workspace.js','homework/exam-visibility.js','homework/answer-workspace.css','homework/ink-geometry.js','homework/writing-desk.js','homework/paper-text.js','homework/upload-writing.js','homework/workspace-controls.js','homework/workspace-controls.css','companion.js','companion.css','homework/lesson-panel.js','homework/closed-book.js','homework/lesson-diagrams.js','homework/igcse-diagrams.js','homework/psych-diagrams.js','homework/chem-diagrams.js','homework/apes-diagrams.js','homework/latex-math.js','homework/lesson-examples.js','homework/mistake-navigation.js','homework/lesson-review.css','homework/mcq.js','homework/reading-positions.js','homework/mcq-import.js','homework/mcq.css'])pages.add(f);
pages.add('homework/assessment-category.js');
pages.add('homework/student-start.js');
for (const path of workspaceAssets) pages.add(path);
pages.add('homework/late-window.js');
pages.add('homework/exam-groups.js');
pages.add('homework/correction-return.js');
pages.add('homework/weighted-performance.js');
pages.add('homework/handdrawn-icons.js');
pages.add('homework/cambridge-evidence.js');
pages.add('homework/device-mode.js');
pages.add('homework/device-mode.css');
pages.add('assets/site-shield.js');
pages.add('assets/site-shield.css');
pages.add('teacher/homeroom-links.html');
const compressed = new Map();
const server = createServer(async (request, response) => {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  if (await homework(request, response)) return;
  if (!["GET", "HEAD"].includes(request.method)) {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  try {
    const pathname = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
    if (pathname.endsWith(".map") || (/\.(?:m?js|css)$/i.test(pathname) && !pathname.startsWith("/api/") && (request.headers["sec-fetch-dest"] === "document" || request.headers["sec-fetch-mode"] === "navigate"))) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }).end("Not Found");
      return;
    }
    if (pathname === "/health") {
      response
        .writeHead(200, {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        })
        .end(request.method === "HEAD" ? undefined : '{"ok":true}');
      return;
    }
    const brochureMedia = {
      "/brochure/media/AP-Yiyetong.svg": "assets/bento/AP-Yiyetong.svg",
      "/brochure/media/favicon.svg": "assets/bento/favicon.svg",
      "/brochure/media/instrument-serif.woff2": "assets/instrument-serif.woff2",
      "/brochure/media/study.webp": "assets/bento/study.webp",
      "/brochure/media/live.webp": "assets/bento/live.webp",
      "/brochure/media/packs.webp": "assets/bento/packs.webp",
      "/brochure/media/homework.webp": "assets/bento/homework.webp",
      "/brochure/media/materials.webp": "assets/bento/materials.webp",
      "/brochure/media/bookself.webp": "assets/bento/bookself.webp",
      "/brochure/media/econquest.webp": "assets/bento/econquest.webp",
      "/brochure/media/resources.webp": "assets/bento/resources.webp",
      "/brochure/media/nebs.webp": "assets/bento/nebs.webp",
      "/brochure/media/reader-equilibrium-9faac146.webp": "assets/reader-equilibrium-9faac146.webp",
      "/brochure/media/teacher-studio.webp": "assets/workspace-art/teacher-studio.webp",
      "/brochure/media/student-study.webp": "assets/workspace-art/student-study.webp",
      "/brochure/media/lecture-folio.webp": "assets/workspace-art/lecture-folio.webp",
      "/brochure/media/cover-v1.webp": "assets/notebook/cover-v1.webp",
      "/brochure/media/micro-v1-640-1ed9d14e.webp": "assets/micro-v1-640-1ed9d14e.webp",
      "/brochure/media/macro-v1-640-dba44291.webp": "assets/macro-v1-640-dba44291.webp",
      "/brochure/media/scene-mobile-1db46873.webp": "assets/scene-mobile-1db46873.webp",
      "/brochure/media/econ-quest-logo-816e8870.webp": "assets/econ-quest-logo-816e8870.webp",
      "/brochure/media/wood-plaque-15081fcd.webp": "assets/wood-plaque-15081fcd.webp",
      "/brochure/media/teachers-34cadd1a.webp": "assets/teachers-34cadd1a.webp",
      "/brochure/media/quest-display-20261108.woff2": "assets/quest-display-20261108.woff2",
      "/brochure/media/nebs-competition-578851f6.webp": "assets/nebs-competition-578851f6.webp",
    };
    const relative = Object.hasOwn(brochureMedia, pathname)
      ? brochureMedia[pathname]
      : ["/brochure", "/brochure/"].includes(pathname)
        ? "brochure/index.html"
        : ["/login", "/login/"].includes(pathname)
          ? "login.html"
          : ["/homeroom","/homeroom/"].includes(pathname) ? "assets/homeroom/index.html" :
      pathname === "/"
        ? "index.html"
        : ["/homework", "/homework/"].includes(pathname)
          ? "homework/index.html"
          : pathname.slice(1);
    const file = workspaceFile(relative);
    const homeworkAsset = [
      "homework/index.html",
      "homework/class-learning-report.js","homework/app.js","homework/grade-journey.js","homework/grade-heatmap.js","homework/grade-journey-model.js","homework/grade-journey.css","homework/score-bands.js","homework/fit-panels.js","homework/score-grid.js","homework/answer-paper.js","homework/paper-entry-grid.js","homework/score-entry.js","homework/offline-question-entry.js","homework/view-memory.js","homework/correction-workspace.js","homework/student-correction-history.js","homework/flow.css","homework/form-feedback.js","homework/form-feedback.css",
      "homework/style.css", "homework/workspace.css", "homework/workspace-ui.js","homework/submission-preview.js","homework/library-draft.js","homework/draft-question-editor.js",
      "homework/study-report-markup.js","homework/submission-poll.js","homework/nav.js","homework/learning-model.js","homework/learning-ui.js","homework/search-text.js","homework/assignment-roster.js","homework/question-marker.js","homework/question-view.js","homework/question-slices.js","homework/paper-download.js","homework/result-badge.js","homework/offline-answers.js","homework/topic-grid.js","homework/pdf-reader.js","homework/review-studio.js","homework/review-gallery.js","homework/review-save.js","homework/review-studio.css",
    ].includes(relative);
    if (
      !(
        pages.has(relative) ||
        homeworkAsset || /^homework\/(?:entry-[a-f0-9]{16}|part-[A-Z0-9]{8})\.js$/.test(relative) || /^homework\/layout-[a-f0-9]{16}\.css$/.test(relative) ||
        (relative.startsWith("assets/") &&
          !relative.split("/").some((part) => part.startsWith(".")))
      ) ||
      !file.startsWith(root + sep) ||
      !types[extname(file)]
    ) {
      response.writeHead(404).end();
      return;
    }
    const info = await stat(file);
    if (!info.isFile()) {
      response.writeHead(404).end();
      return;
    }
    const etag = `W/"${info.size.toString(16)}-${Math.trunc(info.mtimeMs).toString(16)}"`;
    response.setHeader("ETag", etag);
    if (relative.startsWith("assets/interactive-slides/") && relative.endsWith(".html")) {
      response.setHeader("X-Frame-Options", "SAMEORIGIN");
      response.setHeader(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self' data:; connect-src 'none'; frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'none'",
      );
    }
    response.setHeader(
      "Cache-Control",
      /-[a-f0-9]{8}\.webp$/.test(relative)
        ? "public, max-age=31536000, immutable"
        : relative.startsWith("assets/")
          ? "public, max-age=300, must-revalidate"
          : "no-cache",
    );
    const htmlShieldSnippet = '<link rel="stylesheet" href="/assets/site-shield.css?v=shield-1224"><script type="module" src="/assets/site-shield.js?v=shield-1224"></script>';
    let htmlBytes = null;
    if (file.endsWith(".html") && !relative.startsWith("brochure/")) {
      const rawHtml = await readFile(file, "utf8");
      htmlBytes = Buffer.from(
        !rawHtml.includes("/assets/site-shield.js") && rawHtml.includes("</head>")
          ? rawHtml.replace("</head>", () => htmlShieldSnippet + "</head>")
          : rawHtml,
      );
    }
    const payloadSize = htmlBytes ? htmlBytes.length : info.size;
    const compressible =
      /\.(html|css|m?js|svg|txt)$/.test(file) && payloadSize > 512;
    if (compressible) response.setHeader("Vary", "Accept-Encoding");
    if (request.headers["if-none-match"] === etag) {
      response.writeHead(304).end();
      return;
    }
    const acceptsGzip = (request.headers["accept-encoding"] || "")
      .split(",")
      .some((value) => {
        const [encoding, ...params] = value.trim().toLowerCase().split(";");
        const quality = params.find((param) => param.trim().startsWith("q="));
        return (
          encoding === "gzip" &&
          (!quality || Number(quality.trim().slice(2)) > 0)
        );
      });
    if (compressible && acceptsGzip) {
      let cached = compressed.get(file);
      if (cached?.etag !== etag) {
        cached = { etag, body: gzipSync(htmlBytes || (await readFile(file))) };
        compressed.set(file, cached);
      }
      response.writeHead(200, {
        "Content-Type": types[extname(file)],
        "Content-Encoding": "gzip",
        "Content-Length": cached.body.length,
      });
      response.end(request.method === "HEAD" ? undefined : cached.body);
      return;
    }
    response.writeHead(200, {
      "Content-Type": types[extname(file)],
      "Content-Length": payloadSize,
    });
    if (request.method === "HEAD") response.end();
    else if (htmlBytes) response.end(htmlBytes);
    else
      createReadStream(file)
        .on("error", () => response.destroy())
        .pipe(response);
  } catch (error) {
    response.writeHead(error instanceof URIError ? 400 : 404).end();
  }
});
server.listen(Number(process.env.PORT || 8080), "0.0.0.0", () =>
  console.log(
    `Mike economics hub listening on port ${process.env.PORT || 8080}`,
  ),
);
process.on("SIGTERM", () => server.close(() => process.exit(0)));
