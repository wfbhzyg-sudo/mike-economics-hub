# Chapterize tooling

`tools/chapterize.mjs` turns a PPTX or PDF into <=20-page chapter PDFs for the
library reader, with a manifest that keeps every chapter page mapped back to its
canonical source page.

```sh
node tools/chapterize.mjs \
  --source "/path/Unit.pptx" \
  --chapters chapters.json \
  --out outputs/chapter-bundles/<run>/<unit> \
  --title "AP Macro 2.1" \
  --unit macro-unit-2 \
  --python /path/to/python-with-pptx \
  --compress web
```

`chapters.json` uses 1-based source pages:

```json
[{"id":"ch-01","title":"Demand","from":1,"to":16}]
```

Behavior:

- PPTX hidden slides (`show="0"`) are made visible in a temporary copy before
  LibreOffice converts it, so hidden slides are retained and page numbers keep
  matching slide numbers.
- Every chapter must be <=20 pages (the upload limit enforced by
  `homework-server/files.mjs`).
- `--compress web` rewrites each chapter with Ghostscript at 72 dpi photos,
  78% JPEG and preserved annotations; vector text stays searchable. Other
  profiles: `none`, `screen`, `ebook`, `printer`.
- Outputs: `chapters/*.pdf`, `manifest.json`, `chapter-validation.json`,
  `library-unit.json` (resources carry `pageMap`).
- The reader selects a resource whose `topicId` matches the open topic first,
  then falls back to the unit's first resource of that kind. This lets one unit
  hold one compressed chapter per topic while annotations stay canonical.

## 复习课件导入

课程维护时使用下列命令生成原件、放映版和清单。需要本机安装 LibreOffice，macOS 可传入
`--office /Applications/LibreOffice.app/Contents/MacOS/soffice`。支持 PPT 和 PPTX。

```sh
node tools/prepare-presentation.mjs --source /path/to/review.pptx \
  --unit macro-unit-3 --topic 3.1 --title "3.1 专题复习" --out /private/new-bundle
```

省略 `--topic` 则全单元共享。默认转换可见页，动画会合并。字体、公式或叠图异常时，可传
`--pdf` 指定经教师核对的 PowerPoint 导出可见页 PDF。检查隐藏页、答案、批注和讲者备注后再发布。

命令只准备材料。导入时将两份文件按清单 id 写入私有存储并校验 SHA-256，
在同一事务内为 files 补齐单元 owner 和 createdAt，新增 file 记录，将 resources
追加到目标单元，校验主题、重复 deckId 和旧版本。保留已有开放班级。
放映版的 originalKey 指向自身，不得用 sourceFileId 链接教师原件。
同一主题下新增课件会自动出现在「复习」，原教学课件和页码保持独立。
