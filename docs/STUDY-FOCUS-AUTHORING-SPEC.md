# 学习重点界面（Study Focus）制作与验收完整规范

> **适用范围**：为 `mike-economics-hub / portal`（及同类学科课程包）新建或重写任意学科的「学习重点与自测精练（Study Focus）」界面、原创 SVG 学科图解、LaTeX 公式排版与考纲对齐题库。
> **实践基准**：本规范沉淀自 **AP 微观/宏观经济学（78 章 / 234 题）** 与 **CIE IGCSE 经济学 0455（2027–2029 新考纲，36 章 / 108 题 / 46 图）** 的完整制作、双浏览器视觉复核与工程集成经验，可直接交给其他 AI Agent 端到端复用。

---

## 0. 给其他 Agent 的快速启动指令模板（可直接复制使用）

将以下提示词与本文档路径一并交给新的 Agent：

```markdown
请严格阅读并执行《学习重点界面制作与验收完整规范》：
/Users/yaoguangzhao/Desktop/一页通最新源码/portal/docs/STUDY-FOCUS-AUTHORING-SPEC.md

本次任务参数：
- 目标学科与考纲版本：<例如：CIE A-Level Economics 9708 (2026–2028) / IB Economics (2022–2028)>
- 本地参考资料目录：<例如：/Users/yaoguangzhao/Desktop/xxx>
- Portal 源码仓库：/Users/yaoguangzhao/Desktop/一页通最新源码/portal
- 交付模式：先集成到 Portal 并启动本地预览与全套自动化/双浏览器视觉验收，未经我明确确认前**不要**推送 GitHub 或部署上线。

执行要求：
1. 先核对最新官方考纲（含新增/删减/明确不考项）并与我确认考纲版本、题型与交付范围；
2. 严格按规范分批编写 Canonical JSON → 编译生成源码模块 → 绘制零越界精确几何 SVG；
3. 必须完成全部 6 道 QA 验收门禁（含 Chromium + WebKit `getBBox()` 边界检查、全部 SVG 高清拼图逐图肉眼核验、5 档视口 MathML 检查与 Portal 全量单测）。
```

---

## 1. 第一阶段：开工前必须对齐的 4 项前置决策

在编写任何章节正文或代码前，Agent 必须先核清以下 4 项（若用户未明示，主动用结构化选择题确认）：

1. **官方考纲版本与生效年份**
   - 必须检索并核对**最新版官方考纲（Syllabus / CED）**，重点标出与旧版相比的**新增考点、删除考点、明确声明不考作图或计算的边界（Exclusions）**。
   - **绝对禁止**盲目照搬本地旧教材或旧年份笔记中的已删考点。
2. **本地资料提取与权威优先级**
   - 优先解析用户提供的本地资料（PDF / DOCX / PPTX / 词汇表 / 历年真题），提取高频定义、例题风格与考官评分框架。
   - 权威优先级：**官方最新版考纲（Syllabus/CED） > 官方指定教材/评分标准（Mark Scheme） > 本地整理复习资料**。
3. **练习题与考法规格**
   - 明确每章自测题数量（标准：**每章 3 题**）、选项数量（如 AP 为 5 选 1 `A–E`，CIE IGCSE 为 4 选 1 `A–D`）、能力维度标签（如 AP `1.A–3.C`，CIE `AO1/AO2`），以及主观题/大题框架（如 FRQ / Paper 2 `Define / Explain / Analyse / Discuss`）融入 `04 解题步骤` 的方式。
4. **交付与上线策略**
   - 默认策略：**直接集成进 Portal → 本地预览 + 完整测试 + 双浏览器视觉复核 → 待用户确认后再推送/部署生产**。未经用户明确指示“上线”，禁止执行 `git push` 或生产部署。

---

## 2. 第二阶段：教学内容与自学友好度标准

### 2.1 考纲忠实度与零超纲红线

- **完整覆盖**：官方考纲的每一个单元（Unit/Section）、章节（Topic）及二级子考点必须逐一映射到 `goals`、`terms`、`formulas`、`mechanisms`、`applySteps` 与自测题中，覆盖率须达 **100%**。
- **严禁跨考系串味**：
  - 例如 CIE IGCSE 0455 中严禁出现 AP/A-Level 的中点弹性公式、`MR = MC`、`APC/APS`、`normal/abnormal profit`、市场失灵 `MSC/MPC/MSB` 供求图、垄断死重损失图、菲利普斯曲线等；
  - 若官方考纲明注 `diagrams are not required`（如 0455 的市场失灵、市场结构、财政/货币/供给侧政策），对应插图必须设计为**结构化概念/因果对照图**，不得强画超纲曲线图。
- **旧考纲防踩坑提示**：若某旧考点在最新考纲中已删除（如 0455 2027–2029 删除 `Claimant count`、`Population pyramids`、`Fixed exchange rates`、`Canons of taxation`），不得将其作为正考点教授或出题，但建议在 `05 易错辨析` 中用 1 句话提醒使用旧版教材的学生勿浪费时间。

### 2.2 中英双语与自学可读性规范

- **学生自学定位**：假设学生没有老师在旁讲解，仅凭该页面就能完成「看懂概念 → 背会英文得分词 → 掌握公式推导 → 看懂图形 → 按步骤做题 → 避开常见扣分点 → 完成自测排错」闭环。
- **强制双语对照位置**：
  - 章节标题：`titleEn`（官方英文标题）+ `titleZh`（准确中文标题）。
  - 导语：`concept`（英文核心定义句）+ `conceptZh`（通俗精炼中文导读）。
  - 核心原理 `rule`：必须严格遵循 **`"English statement（中文总结）。"`** 格式，以便 `splitBilingualRule()` 自动拆分为英文主句 + 中文译注两行排版。
  - 关键术语 `terms`：必须为三元组 `[English Term, 中文译名, 双语精准定义]`，每章 **5–8 个**；第 1 个主术语会自动在正文与原理卡片中加粗加下划线高亮。
  - 图表与选项：图内关键经济术语与坐标轴优先采用「英文主词 + 简洁中文」对照；选择题题干、选项、表格与图形使用考场标准英文，**审题抓手（`coach`）与答案/干扰项解析（`why` / `wrong`）采用中英双语**（核心术语保留英文原词）。

### 2.3 单章学习重点 7 大结构模块标准

页面由 [lesson-panel.js](file:///Users/yaoguangzhao/Desktop/一页通最新源码/portal/homework/lesson-panel.js) 渲染，固定包含以下模块：

| 区块 | 界面标题 | 对应字段 | 内容要求 |
| :--- | :--- | :--- | :--- |
| **Hero 导览** | 章节抬头 + 快速定位栏 | `unitBadge`, `titleEn`, `titleZh`, `concept`, `conceptZh` | 清晰标明考系与单元编号；导语点明本章核心问题与考法地位 |
| **01** | 考纲学习目标 · Learning Goals | `goals[]` | 3–4 条，带官方子编号（如 `2.6.1` / `MKT-3.A`）与可考核动作动词 |
| **02** | 核心经济关键词中英对照 · Key Terms | `terms[]` | 5–8 个 `[en, zh, def]` 卡片，定义严格贴合考纲/教材得分表述 |
| **03** | 核心原理、公式与因果机制 · Core Principles & Formulas | `rule`, `formulas[]`, `mechanisms[]` | 1 条核心原理卡 + 1–4 张独立 LaTeX 公式卡 + 2–3 条分步因果传导机制 |
| **图解** | 标准图解 · Standard Diagram | `diagram` (`model`, `title`, `caption`, `takeaways[]`) | 1 幅精准 SVG 图 + 1 句图注 + 3 条读图/画图得分要点 |
| **04** | 解题步骤与实战应用 · Exam Technique | `apply`, `applySteps[]` | 1 句总领策略 + 4–5 步编号实操流程（含命令词/画图步骤/正反权衡框架） |
| **05** | 高频易错点与概念辨析 · Common Pitfalls | `pitfalls[]` | 3–4 条具体失分陷阱（指出错误做法 + 正确写法 + 原因） |
| **Part II** | 自测精练 · Self-Check Practice | `examples[]` | 每章 3 道考纲对齐选择题（即选即评 + 高亮线索 + 审题抓手 + 逐项排错） |

### 2.4 自测选择题（MCQ）命题与验算标准

- **每章固定 3 题**，能力层次须有梯度（例如 1 题概念辨识 + 1 题数值/图表/情境分析 + 1 题因果推演或政策权衡）。
- **多模态题干**：整门课程中合理配置**数据表格题（`table`）**与**原创图形题（`figure`）**，还原真实考卷结构。
- **线索与辅导字段**：
  - `clue`：必须为 `stem` 英文题干中的**精确连续子串**（渲染时会自动 `<mark>` 高亮，若不匹配则静默降级）。
  - `coach`：给出读题切入点与排错抓手（不直接剧透答案字母）。
  - `why`：清晰给出正确选项的完整中英逻辑或数学计算步骤。
  - `wrong`：数组长度必须与 `options` 一致，正确答案索引处留空串 `""`，其余每个干扰项均写明**为何错误**。
- **答案分布均衡**：全课程正确选项（`0..3` 或 `0..4`）应近似均匀分布，避免连续或过度偏向某单一选项。
- **定量题 100% 逐题验算**：所有涉及数值、表格、曲线读数的题目，必须通过脚本或人工逐题复算公式与结果，确保 **0 算术错误、0 图文数据不一致**。

---

## 3. 第三阶段：核心原理与 LaTeX MathML 排版硬标准

Portal 使用零外部依赖、CSP `'self'` 安全的原生 W3C MathML 渲染器 [latex-math.js](file:///Users/yaoguangzhao/Desktop/一页通最新源码/portal/homework/latex-math.js)，兼容 Chromium、Safari/WebKit 与 Firefox。

### 3.1 `formulas[]` 编写规范

每张公式卡片的数据结构如下：

```json
{
  "label": "需求价格弹性公式 (PED Initial-Value Formula)",
  "expr": "PED = %ΔQd ÷ %ΔP",
  "latex": [
    "\\text{PED} = \\frac{\\%\\Delta Q_{d}}{\\%\\Delta P}",
    "\\%\\Delta Q_{d} = \\frac{Q_{2} - Q_{1}}{Q_{1}} \\times 100\\%, \\quad \\%\\Delta P = \\frac{P_{2} - P_{1}}{P_{1}} \\times 100\\%"
  ],
  "note": "CIE 0455 严格使用初始值（Q_1、P_1）作为分母计算百分比变化，绝不使用中点公式。"
}
```

### 3.2 LaTeX 语法硬规则

1. **必须分行编写 `latex[]`**：每张卡片 1–3 行独立公式，**严禁**把长串文字和多条公式拼接为单行纯文本（避免桌面端出现滚动条或排版混乱）。
2. **禁止裸非 ASCII 符号与伪空格**：
   - 使用 `\infty`（禁止 `\text{∞}`）、`\Delta`、`\times`、`\div`、`\le`、`\ge`、`\ne`、`\approx`、`\%`、`\$`。
   - 并列子式间距统一使用 `\quad` 或 `\qquad`，**严禁**使用 `\text{   }` 拼空格。
3. **分式必须垂直堆叠**：所有除法比率公式优先使用 `\frac{分子}{分母}`，不要用 `/` 凑成扁平行内公式。
4. **因果箭头规范**：统一使用 `\rightarrow`、` \Longrightarrow`、`\Longleftrightarrow`；渲染器已自动在箭头两侧注入 `<mspace width="0.24em"/>`，确保与 `\text{...}` 邻接时依然留白清晰。
5. **学科专用正体符号登记**：若新学科包含多字母缩写（如 `HDI`、`NMW`、`CPI`、`GNI`、`LRATC`），应将其补充至 [latex-math.js](file:///Users/yaoguangzhao/Desktop/一页通最新源码/portal/homework/latex-math.js#L41-L54) 的 `ECON_IDENTS` 集合（或用 `\text{...}` 包裹），避免被拆分为斜体单字母相乘。
6. **正文内行内公式与上下标**：在 `note`、`mechanisms`、`pitfalls`、`applySteps`、`why` 等散文段落中，可直接写 `\( ... \)` 行内 LaTeX，或写 `Q_{d2}`、`D_L`、`P_1`、`π^e`，`formatEconText()` 会自动美化为规范排版标签。

---

## 4. 第四阶段：原创 SVG 插图与零越界精确几何规范

所有插图以纯代码矢量 SVG 实现（参考 [igcse-diagrams.js](file:///Users/yaoguangzhao/Desktop/一页通最新源码/portal/homework/igcse-diagrams.js) 与 [lesson-diagrams.js](file:///Users/yaoguangzhao/Desktop/一页通最新源码/portal/homework/lesson-diagrams.js)），不依赖外部位图，确保任意缩放清晰且适配深浅打印与移动端。

### 4.1 画布与视觉设计规范

- **标准尺寸**：
  - 知识点模型图：`viewBox="0 0 560 H"`（`H` 一般为 `232–282`）。
  - 选择题题干刺激图：`viewBox="0 0 420 235"`，class 设为 `lf-figure`。
- **统一色板**：底板 `#fcfcfa`（圆角 `rx="8"`），坐标轴与主文字 `#17324a`，辅助网格 `#e6edf2`，主曲线/语义色仅从 `blue (#1e5788)`、`teal (#1c6b5e)`、`rust (#a64834)`、`amber (#94621b)`、`slate (#5c6c7a)` 中选用，保持整站视觉统一。
- **防压线白描边**：曲线点标签与坐标内注释文字统一使用 `stroke="#fcfcfa" stroke-width="2.6~3" paint-order="stroke"`，确保可读性。

### 4.2 零越界与内边距红线（Chromium + WebKit 双引擎强制达标）

> **核心教训**：Safari/WebKit 的中英文字体度量通常比 Chromium 偏宽 3%–8%，仅凭目测估算文字长度必然导致框内文字贴边或越界！因此必须同时在 Chromium 与 WebKit 中执行 `getBBox()` 校验：

1. **内容框内留白**：任意 `<text>` 位于 `<rect>` 框内时：
   - **左、右内边距均 ≥ 5.0px**（`mL >= 5 && mR >= 5`）；
   - **上、下内边距均 ≥ 3.0px**（`mT >= 3 && mB >= 3`）。
   - 若单行过长，必须拆分为两行并加高矩形框，或精炼表述 / 微调字号（不低于 `9.0px`）。
2. **画布边界留白**：任意 `<text>` 距 SVG `viewBox` 左右边缘 ≥ `4.0px`，距上下边缘 ≥ `3.0px`。
3. **零文本重叠**：任意两个 `<text>` 元素的包围盒重叠宽、高不得同时 `> 1.5px`。
4. **严禁图文混叠**：若卡片内同时包含文字与小型图形（如 5 种弹性卡片 `igcse-ped-five-cases`），**禁止**使用自动垂直居中的 `mbox()` 叠画线条；必须明确划分为「顶部标题区 + 水平分隔线 + 底部独立迷你坐标轴与曲线区」。

### 4.3 数学几何精确落点红线（0.0px 偏差）

> **核心教训**：肉眼估画曲线极易出现“数据点浮在曲线外”、“虚线辅助线悬空”、“税后供给线未穿过均衡点”等教学事故！

1. **直线交点解析化**：所有双线交点（供求均衡 `E₁/E₂`、税收/补贴前后均衡、汇率均衡、最低工资 `Qd/Qs`）必须用**二元线性方程交点公式**算出精确坐标，或以目标交点为基准用斜率反推直线两端点，确保点到直线距离 `< 0.5px`。
2. **定量比例尺一致**：凡带真实数值坐标的图形（如 `TC/FC/VC` 总成本图、间接税矩形阴影图、最高/最低限价图），必须先定义统一像素比例尺（如 `y(Cost) = 186 - 0.22 * Cost`），使每一条线、虚线、阴影框高度严格符合数值比例。
3. **曲线解析化**：
   - **凹向原点 PPC 曲线**（需精确经过多个给定坐标点如 `Y(30,35)`、`Z(50,15)`）：使用椭圆弧方程 `(K/a)^2 + (C/b)^2 = 1` 解出半轴 `a, b`，以 SVG 椭圆弧 `A rx ry 0 0 1 x2 y2` 绘制，实现 **0.00px 误差**。
   - **非对称 U 形 ATC 曲线**（如左侧高、右侧低且有给定最低点）：使用左右两段在最低点水平相切的 `C¹` 连续二次贝塞尔抛物线（控制点位于端点与顶点横坐标中点、纵坐标等于顶点），精确穿过左、中、右三点。
   - **贝塞尔曲线上标注点**：必须直接代入二次/三次贝塞尔公式 `B(t)` 取点坐标，绝不手猜坐标。
4. **标签避让**：数据点标签（如 `Y(30,35)`、`E₂`、`Under-populated`、`Optimum Output`）必须避开所有曲线、虚线和坐标轴刻度，禁止出现文字压线或贴点。

---

## 5. 第五阶段：Canonical 数据 Schema 与 Portal 工程集成清单

### 5.1 推荐生产流水线：Canonical Batch JSON → 编译脚本 → 源码模块

为便于大规模章节并行撰写（可拆分 3–4 个子 Agent 按单元并行）与反复审计，建议先在工作目录维护标准化的分批 JSON 文件，再通过确定性编译脚本（参考 `compile_and_audit_igcse.mjs` 模式）校验并一次性生成 Portal 所需的 3 份模块文件 + 1 份课程目录导入清单：

```json
{
  "<subject>:<topicId>": {
    "curriculum": "<curriculum-code, e.g. cie-0455>",
    "unitBadge": "<Section/Unit 徽章，如 CIE 0455 · Section 2 · Topic 2.6>",
    "titleEn": "Price elasticity of demand (PED)",
    "titleZh": "需求价格弹性 (PED)",
    "concept": "English one-sentence core definition...",
    "conceptZh": "中文精炼导语...",
    "goals": ["2.6.1 ...", "2.6.2 ...", "2.6.3 ..."],
    "terms": [
      ["Price elasticity of demand (PED)", "需求价格弹性", "精准双语定义..."]
    ],
    "rule": "English core principle sentence（中文核心定律总结）。",
    "formulas": [
      {
        "label": "公式中英标题",
        "expr": "备用纯文本表达式",
        "latex": ["\\text{PED} = \\frac{\\%\\Delta Q_{d}}{\\%\\Delta P}"],
        "note": "公式使用条件与高频陷阱说明"
      }
    ],
    "mechanisms": [
      { "title": "因果机制标题", "detail": "完整因果传导链说明..." }
    ],
    "diagram": {
      "model": "igcse-ped-five-cases",
      "title": "图解中英标题",
      "caption": "图解说明与考纲边界注记",
      "takeaways": ["读图/画图要点 1", "要点 2", "要点 3"]
    },
    "apply": "总领解题策略（英文或双语）",
    "applySteps": ["步骤 1 ...", "步骤 2 ...", "步骤 3 ...", "步骤 4 ..."],
    "pitfalls": ["⚠️ 易错点 1 ...", "⚠️ 易错点 2 ...", "⚠️ 易错点 3 ..."],
    "examples": [
      {
        "term": "PED & Total Revenue",
        "translation": "需求价格弹性与总收益",
        "skill": "AO2",
        "rule": "一句话判断口诀",
        "stem": "Full English exam-style question stem...",
        "clue": "exact substring from stem",
        "figure": "optional-svg-figure-key",
        "table": { "columns": ["Col1", "Col2"], "rows": [["r1c1", "r1c2"]] },
        "coach": "审题抓手（中英双语提示，不直接泄露答案）",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correct": 1,
        "explanation": "正确选项的完整中英推导、算式及各干扰项排错说明"
      }
    ]
  }
}
```

### 5.2 Portal 工程集成修改清单

每接入一门新学科的学习重点界面，按以下顺序完成代码对接：

| 序号 | 文件路径（相对于 `portal/`） | 职责与修改要点 |
| :---: | :--- | :--- |
| 1 | `homework/subject-definitions.js` | 注册新学科 `id`、`label`、`short`、`full`、`english`、`aliases`、`units`、`skills`、`tone`（ID 永久不变） |
| 2 | `homework/<subid>-lesson-focus.js` | 编译生成客户端重点数据（含 `curriculum`, `unitBadge`, `titleEn/Zh`, `concept/Zh`, `terms`, `goals`, `pitfalls`） |
| 3 | `homework-server/<subid>-focus-data.mjs` | 编译生成服务端扩展重点（含 `rule`, `formulas`, `mechanisms`, `diagram`, `apply`, `applySteps`） |
| 4 | `homework-server/<subid>-mcq-data.mjs` | 编译生成服务端自测题库（含 `examples[]`、正确索引与解析） |
| 5 | `homework/<subid>-diagrams.js` + `homework/lesson-diagrams.js` | 新建学科专属 SVG 模块，并在 `lesson-diagrams.js` 中合并注册到 `TOPIC_MODELS` 与 `stimulusFigure()` |
| 6 | `homework-server/lesson-content.mjs` | 在 `topicLesson()` 中按 `course:topicId` 合并 client focus + server expanded focus + examples |
| 7 | `homework/lesson-panel.js` & `homework/lesson-examples.js` | 按 `focus.curriculum` 适配核心原理 eyebrow、Section `04`/`05` 标题、Part II 练习徽章及技能标签映射 |
| 8 | `homework/latex-math.js` | 如新学科有专属多字母变量，补入 `ECON_IDENTS` 集合 |
| 9 | `homework/library-ui.js` & `homework/lesson-review.css` | ① 检查目录单元名称前缀剥离正则是否兼容新学科；② 核查 `.lib-course-tabs` 多学科切换按钮在窄侧边栏内采用自适应 Grid 布局（注意防范 `device-mode.css` 高权重选择器覆盖导致第 3/4 个标签被裁切） |
| 10 | `unified-server.mjs`、`legacy-server.mjs`、`scripts/ui-preview/server.mjs` | 确保前端新增 `.js` 静态模块可被正确托管，并在本地预览服务器的 `bankUnits` 中挂载新学科全部单元与章节 |
| 11 | `tests/<subid>-lesson.test.mjs` | 编写专属自动化测试：验证章节数量、字段完整性、全部 SVG key 有效、全部 MCQ 选项数与答案索引合法、无超纲术语泄露、`topicLesson()` 组装正常 |
| 12 | 课程库导入清单 `<subid>_library_units_batch.json` | 生成符合 `scripts/check-curriculum.mjs` 标准的 `units` 导入 JSON 并跑通校验 |

---

## 6. 第六阶段：强制验收门禁（6 道 QA 闸门，缺一不可）

在向用户交付或声明完成前，Agent **必须全部执行并通过**以下 6 道验收，任何一项存在告警或错误都必须修复后重跑直至清零：

### Gate 1：考纲覆盖与边界合规静态扫描
- 逐章比对官方最新考纲核心知识点清单：**概念缺口 = 0**。
- 全文（含客户端重点、服务端重点、MCQ、全部 SVG 文本）扫描该考纲排除/超纲黑名单词汇：**正考点及插图超纲泄露 = 0**。
- 检查 `clue` 为 `stem` 精确子串、`wrong.length === options.length`、`wrong[answer] === ""`、答案字母分布均衡。

### Gate 2：定量 / 表格 / 读图选择题 100% 逐题验算
- 抽取所有含数字、表格或图形的 MCQ，逐题核对公式、单位、图形数值与正确选项是否严丝合缝：**数学错误 = 0，图文矛盾 = 0**。

### Gate 3：双浏览器（Chromium + WebKit）SVG `getBBox()` 几何与边距审计
使用 Playwright 同时启动本机 Chrome 与 WebKit 渲染**全部 SVG**，自动检测：
- `viewBox` 边界留白：左右 ≥ `4.0px`，上下 ≥ `3.0px`；
- `<rect>` 框内文本留白：左右 ≥ `5.0px`，上下 ≥ `3.0px`；
- 文本重叠：重叠面积 `> 1.5px × 1.5px` 的冲突对 = **0**。
- **双引擎 `svgIssues` 必须严格为 `[]`（0 条）**。

### Gate 4：全部 SVG 高清拼图逐图肉眼目视复核（不可省略！）
- 将全部 SVG 按每张 12 图（3 列 × 4 行）渲染为高清 PNG 拼图（Contact Sheets），并使用图像读取工具**逐张肉眼审视每一幅图**。
- 重点核查自动化脚本抓不到的视觉问题：
  - 数据点圆点是否**精准落在线/曲线中心**？
  - 虚线辅助线、阴影框是否与曲线交点对齐？
  - 文字标签是否**压在曲线、虚线或箭头上**？
  - 箭头方向与经济学因果移动方向是否一致？

### Gate 5：双浏览器 LaTeX MathML 与 5 档响应式视口审计
使用真实 `focusMarkup(...)` 渲染全部章节（展开所有题卡），在 **Chromium 与 WebKit** 中测试 `1440px / 820px / 440px / 390px / 320px` 五档视口：
- 页面横向溢出（`documentElement.scrollWidth - innerWidth`）在 5 档视口下均为 **`0`**；
- 桌面端（`≥820px`）宽公式溢出数量 = **`0`**；
- 所有 `<mfrac>` 均正确垂直堆叠（分子底边在分母顶边之上），未堆叠数 = **`0`**；
- 截取典型含复杂分式、不等式与因果箭头的章节 Section `03` 桌面/移动端截图，肉眼确认排版清晰、箭头留白均匀、中英文层级分明。

### Gate 6：Portal 全量测试套件与本地预览服务联调
在 `portal/` 目录下执行（macOS 环境注意使用 Node 22，如 `/opt/homebrew/bin/node`）：

```bash
node scripts/scope-homework.mjs --check
node scripts/check-curriculum.mjs
node --test tests/*.test.mjs
```

- 全部测试必须 **0 fail**；
- 修改任何编译数据模块或服务端文件后，**务必重启本地预览服务** `node scripts/ui-preview/server.mjs <PORT>`（因为数据模块在进程启动时加载到内存），并实测 `/api/homework/library/catalog`、`/api/homework/library/focus` 及真实界面切换标签无 `console error`、无侧边栏标签裁切。

---

## 7. 常见踩坑速查表（Lessons Learned）

| 常见坑点 | 根因 | 标准避坑方案 |
| :--- | :--- | :--- |
| SVG 在 Chrome 正常但在 Safari 压框 | WebKit 字体字宽比 Chrome 更宽 | 双引擎均以 **框内左右留白 ≥ 5px** 作为硬门禁 |
| 卡片内同时放文字和图形导致重叠 | `mbox()` 默认将文字整体垂直居中 | 图文卡片采用手写上下分区 + 分隔线，绝不复用 `mbox()` 叠画曲线 |
| 曲线上的数据点“看起来偏了一点” | 手写贝塞尔控制点与点坐标脱节 | 直线用解析交点，PPC 用椭圆弧 `A`，ATC 用 `C¹` 双抛物线，贝塞尔用 `B(t)` 取点 |
| Chromium MathML 因果箭头紧贴英文单词 | `<mtext>` 与 `<mo>` 邻接时 `lspace/rspace` 可能失效 | 在 `latex-math.js` 中对箭头统一包裹 `<mspace width="0.24em"/>` |
| 新增第 3 个学科标签在侧边栏被裁切 | `device-mode.css` 高权重 `:is(#review-hub ...)` 覆盖了 `flex` | 在 `lesson-review.css` 中使用更高特异性 `:is(#main, #homework-main) ... [data-subject-switch]` 强制自适应 CSS Grid |
| 更新内容后本地预览页面仍是旧版 | `scripts/ui-preview/server.mjs` 启动时将 `.mjs/.js` 模块常驻内存 | 每次重编数据模块后必须重启预览进程再刷新页面 |
| 单元目录标题未去掉冗长学科前缀 | `library-ui.js` 前缀正则仅匹配旧学科名或硬编码双空格 | 扩展正则以兼容新学科标准前缀并写单测验证 |
