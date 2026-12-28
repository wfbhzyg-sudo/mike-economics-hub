# Mike 的经济一页通

[访问网站](https://mike-economics-hub-production.up.railway.app/)

Bookself、Econquest、资料库、NEBS 模拟股票大赛与四个 AP 宏观／微观作业和学习材料入口。新增电子作业工作台，九个真实场景组成连续画廊，保留原始字体、品牌素材、黑白转彩色及桌面 60% 展开。

## 浏览方式

电脑横向拖动、滚轮或触控板连续浏览，停止输入后保留当前速度，把减速、展开和吸附连成一次柔和收稳，首尾受轨道边界限制；手机保留原生纵向滚动，并在松手后的低速惯性阶段平滑接入吸附。透明悬浮标题位于顶部中央；菜单在桌面底部、手机右侧，可点击或按住拖选，以松手位置确认入口。标记在桌面标题下方、手机标题右侧；内容展开、同色液态细颈与 Dock 标题缩放共用收稳时钟，反向或连续改选时保持衔接，停稳后融入圆点。标题连续缩放 0.92–1.18 倍，当前标题变蓝，点击范围固定。选择与“进入网页”分开，支持键盘和减少动态效果。

## 运行与发布

Node.js 22，执行 `npm start`，默认端口 8080，支持 `PORT` 环境变量。完整源码目录执行 `npm ci --include=dev` 安装依赖并自动生成静态文件。若跳过安装脚本，启动前另跑 `npm run build`。

Railway 连接本仓库 `main` 分支，推送自动部署。健康检查 `/health`，超时 60 秒，失败重启最多 3 次。设置保存在 Railway 控制台。

`apps.js` 配置入口，`hub.js` 控制画廊与导航，`motion.js` 提供惯性与液态形变数学；`floating.css` 是最终响应式布局，其他样式保留原有场景。字体与品牌素材位于 `assets/`。Dockerfile 仅复制公开网页与运行文件，以 node 普通用户启动网页与作业服务。

Noto Serif SC 和 Instrument Serif 按 SIL OFL 许可自托管，许可原文在 `assets/`。NEBS 地址来自用户提供海报的二维码；此页仅导航，不执行报名。

## 电子作业

[打开作业工作台](https://mike-economics-hub-production.up.railway.app/homework/)。教师参考答案确认、学生图片/PDF/文字提交、本地 Mac 初批与教师复核发布；使用及部署细节见 [HOMEWORK.md](HOMEWORK.md)。生产需要 PostgreSQL 和私有 S3，凭据只通过环境变量配置。

### Railway 服务间通信

同一 Production Environment 内，Portal 的 `CORE_INTERNAL_ORIGIN` 可设为 `http://econquest.railway.internal:8080`。先从运行容器确认目标端口与 `/health`；公开登录地址与 SSO 配置保持原值。

云端 Worker 支持单独设置 `MIKE_WORKER_INTERNAL_ORIGIN=http://mike-portal-homework.railway.internal:8080`，仅 `MIKE_WORKER_MODE=cloud` 时使用。保留原有 `MIKE_WORKER_ORIGIN` 和设备密钥；本机 Worker 仍使用公网 HTTPS。部署镜像与 Mac 安装器都必须带上 `local-worker/origin.mjs`。内网地址不接受路径、凭据或跳转，任务鉴权、租约、重试规则不变。

发布顺序为先部署兼容代码，再逐项切换地址并检查登录、附件、领取任务与续租。回滚时先恢复原地址，再回退代码。此改动无数据库结构迁移，应用回滚不应恢复旧数据快照。

模考调度每轮只获取已到期 ID，每页 200 条、最多五页、四个并发学生事务；积压分轮接续，单个错误会在下一轮回访。列表只读取本人最近 30 条摘要。数据库筛选仍有 CPU 开销，上线后需同时观察数据库出站、CPU、应用 RAM、自动交卷延迟与请求 p95。

### 面向教师和学生的功能更新

发布面向用户的功能时，在同一提交的 `homework-server/companion-profile.mjs` 的
`releases` 首位添加一版说明。使用新且稳定的 id、实际日期、标题，并为每项改进指定
teacher、student 或 all，写清用户从哪里进入和操作后会看到什么。art 对应
companion.js 中的简图。保留旧条目供回看。用一个教师和一个学生测试首次提示、
阅读后跨入口消除提示及新版本重新提醒。更新不需要批量写入账号。

## 互动课件与构建

- 每个主题的内容在 `slides/{micro,macro}/<主题>.json`。主题内的 theme、controls、engine 对应 `slides/shared/` 下的样式、工具栏片段与放映逻辑。常用组合由 `scripts/slide-templates.mjs` 组装。修改前先查主题名和复用范围。单课改版可添加具名组合或重新导入独立课件。新片段若不匹配已知组合，导入器按内容生成独立编号。styleGap 保留历史样式末尾的空行数。
- `scripts/slide-components.mjs` 定义情境、对照、逐步卡片、选择题、写作题和普通 markup。双语片段写成 `{{English|中文}}`。选项按 A 到 E 排列，answer 同时生成正误标记和解析字母。自定义页面可保留完整 html 字段。导入时逐页还原比对，任何无法无损转换的页面保留原文。
- 浏览器 PDF.js、截图组件从锁定的开发依赖本地复制。服务端继续使用独立的 PDF 解析版本。全新工作区运行 `npm ci --include=dev` 和 `npm run build`。升级时复核 `scripts/build-client-libs.mjs` 中的文件摘要与许可。
- 修改后运行 `npm run build:slides`。生成的 HTML 完整内嵌脚本和样式，仍走原 URL。增减主题要同步 `homework/interactive-slides-map.js`，增减步骤要同步 `homework-server/live-deck-steps.json`。两者和源文件不一致会中止构建。运行 `node scripts/build-slides.mjs --check` 只核对结果。
- 从独立教材重新导入时先保存本地编辑，再执行 `node scripts/sync-interactive-slides.mjs <含 apmicro 和 apmacro 的目录>`。全量导入会更新受版本控制的课件源和步数表。缺失主题或无法无损还原会报错。只有显式加 `--update-source` 才会写外部原件。
- `npm test` 先生成文件再检查。若有意更新课件导致 `tests/slide-sources.test.mjs` 中的摘要变化，逐套审阅实际差异、双语讲授步骤和投屏后才能更新摘要。不要通过改摘要跳过检查。
- `npm run build` 还生成教师作业样式、宣传册和笔记本场景。Docker 在构建阶段安装开发依赖并先生成以上文件，再执行原有打戳、压缩和分包。只把运行所需文件复制至最终阶段。已打包目录不要再次运行源码构建。
