# NEBS Simulator · 校长模式

学生以校长身份从空地规划学校，在 3 米网格绘制楼层和房间，管理师资、课程和收支。 登录一页通后，学生和教师都可点击首页的「NEBS Simulator」卡片。在学生作业页和教师工作台，也可从账户菜单打开游戏。[在线入口](https://econbymike.com/nebs/) 复用一页通的登录会话。主菜单可进入 8 个目标的独立实习，或只读参观新纪元校园。示范校按校区平面图与照片简化，室内布置和经营数据为游戏设定。

## 新手教程与经营对照

[校园养成设计书](docs/growth.md) 包含本次体验审查、同类游戏资料、17 组校日对照与下一阶段的开发建议。第 9 节起的 R1–R4 为后续提案。[Gemini 美术任务单](docs/gemini-art.md) 按同样的顺序拆分。

「新手教程」打开一所独立的练习学校。亲自选工具、拖画、确认，再安排招生、教师和一班课程。想练铺路可以分段连到一楼入口，也可以选择走草地。点实习卡左侧可收起，提示里有重练入口。结束实习即返回主菜单，只有正式校园保存进度。

- `src/ui/guide.js` 仅读取已确认的校园、可达性和课表。目标随撤销、拆除和提前建设重新判断。实习界面没有修改存档或施工的权限，所有编辑走正式命令。
- `tests/browser/workshop.cjs` 由 landscape 调用，使用两种布局、两位教师、两个人数和两种排课路径验证真实报告。player 检查实习重开及退出不会改动游客档或发起账号写入。
- 在 campus 目录运行 `node scripts/balance.mjs > balance.csv` 可复算 17 个方案各 30 天的经营结果。未接入任何学生数据，数值不是玩家行为统计。脚本不进入游戏包。

## 游客与校长名

[直接游玩](https://econbymike.com/nebs/) 或点击一页通公开首页底部的 NEBS Simulator。旧的 /campus/ 自动跳转到 /nebs/。游客可以玩完整的建造、经营和校日模拟。系统会在确认操作和结算时自动保存，完成的进度下次可继续，未确认的草稿和未结束的校日不保存。主菜单底部可点击铅笔修改校长名，在游戏内点击校名可重命名学校。

- 游客的校长名和学校保存在当前浏览器当前站点的 localStorage 键 nebs.guest.v1。清除网站数据、使用无痕窗口或换设备会导致该进度不可用。同一浏览器资料共用一个游客档，请避免同时在多个标签编辑。离线单文件仍使用独立旧键。
- 登录一页通后自动使用账号的云存档，校长名默认使用账号姓名。可自定义，或点「使用账号姓名」再保存。不会修改一页通资料。游客档不上传、不合并，也不计入排行榜。退出账号再打开游戏可继续本地游客档。

## 视图与操作

主菜单和工具栏共用入口的制图网格与校舍插画。触屏手机默认收起左侧工具，点「建造」切换基础、设施和地标。相机旁的四角图标或 F 可切换净屏，净屏时只能查看和移动视角，Esc 或再次点击恢复工具和草稿。右侧校务面板关闭后恢复打开前的视角。

## 四季与配乐

首页拖动校园或按方向键左右旋转，拖动上下调整俯角。春夏秋冬每 16 秒切换一次，选季后重新计时。暂停按钮控制环绕和换季，仍可拖动。跟随系统减少动态效果的设置。季节只影响首页，校日天气和经营规则不变。

进入学校、教程、参观或选择季节时开始播放。音符按钮与 M 键可静音，选择保存在本机。切入后台时暂停。音乐采用 [Kimiko Ishizaka 演奏的巴赫 BWV 846](src/assets/audio/README.md)，CC0 录音，网页按需请求，离线内嵌。

- src/assets/living.js 管理流水、草坪、树冠、旗帜与书页的批量材质。src/scene/seasons.js 控制飘落粒子和光照。
- src/ui/showcase.js 负责首页相机与换季，src/ui/music.js 负责媒体播放。server/music.js 支持游客与登录玩家读取该录音与字节范围请求。

## 运行和验证

在 campus 目录下使用 Node.js 22 或更高版本。

```sh
npm ci
npm run build
npm test
npm run check
node tests/browser/player.cjs
node tests/browser/player.cjs --webkit
node tests/browser/workspace.cjs
node tests/browser/showcase.cjs
node tests/browser/showcase.cjs --webkit
```

- 双击上一级的「NEBS Simulator-横屏校长版.html」即可离线建校。旧版离线存档沿用 nebs.principal.v1，浏览器会按文件路径或来源隔离存储。在线学校单独保存，不能将本机存档直接导入排行榜。
- npm run web 只构建线上 dist。由 Portal 同源提供，普通静态服务器缺少登录与存档接口。npm run build -- --legacy 可同时重建早期双院和固定地块版。
- npm test 执行规则与服务端用例。集成用例需要完全独立的临时 PostgreSQL，端口 57953，Unix 套接字目录通过 NEBS_TEST_SOCKET 传递，须匹配 /tmp/nebsdb.*。缺少时自动跳过数据库用例。禁止在正式数据库执行测试。
- 浏览器用例需要本机 Chrome 和可解析的 Playwright。未安装时可用 npm install --no-save --package-lock=false playwright。可选安装 WebKit 并用 npm run check -- --webkit 验证。workspace.cjs 也可加 --webkit。线上复用首页的 /assets/bento/campus-model.webp，离线包从 src/assets/ui/ 内嵌同一插画。tests/browser 中七组 *-check.cjs 回归可加 --touch，facade-check 同时需要两份旧版构建。截图在 checks。
- 电脑使用 WASD 或方向键平移，Q/E 旋转，＋/− 缩放，H 全校，PageUp/PageDown 切层。触屏单指画图，选择模式下可单指平移，双指平移、缩放或旋转。竖屏暂停。

## 代码归属

|目录|职责|
|---|---|
|src/assets|所有在用的 3D 资产、校园建筑生成、材质、图标与人物。Gemini 优先在这里工作。architecture.js 读取网络与格子数据，不改存档。|
|src/game|无 DOM 的游戏规则、天气、财务、积分、示范校和寻路。浏览器与服务端共用。|
|src/scene|Three.js 相机、预览、合批场景生命周期和落成效果。|
|src/controls|键盘与多点指针手势。|
|src/ui、src/styles|面板、教程、排行与样式，横屏断点集中在 landscape.css 和 menu.css，纸面和图纸材质在 paper.css，操作窗通用样式在 panels.css，workspace.js 管理分组与收起状态。|
|src/online、server|客户端顺序保存，服务端授权、持久化、操作校验、增量撤销、模拟工作线程。|
|src/principal.html、src/principal.js|页面和主流程，连接输入、视图与规则。|
|scripts、tests、docs|构建和历史资料脚本、自动化用例、[玩法备查](docs/gameplay.md)。|
|legacy|固定地块和早期双院模式。people.js 的早期路线兼容层仍引用其中的 game.js。|

## 联机边界

同一个 Railway production 和 Portal 服务。普通页面按需加载游戏模块，游戏使用单独数据库 nebs_campus、角色 nebs_campus_app 和一张 campus 表。会话提供身份、显示姓名及所有者和演示身份判断。游戏库保存不可逆映射的玩家编号、随机展示编号、布局与经营状态、积分和版本信息。只有自定义昵称写入 nickname，确认开放校园后才将玩家确认展示的校长名存入 listed_name。关闭参观、清空学校时清除展示名。平台 ID、账号密码、班级、教学数据及会话不写入游戏库。演示身份仍为临时局。

首次正式会话请求由安装逻辑使用现有连接的主机信息及管理凭据连接维护库 postgres，创建专用角色和数据库。日常游戏读写使用游戏角色，连接池上限 2。CAMPUS_SECRET 为独立的 32 字节随机十六进制密钥，仅保留在生产机密管理中。它同时派生游戏账号映射和独立角色口令，必须和游戏库一同备份，迁移前勿直接更换。所有者从 Portal 现有配置识别，只在没有游戏存档时初始化示范校。

学生完成首日后可选择开放校园并加入排行，关闭会立即撤销访问。校内玩家可见确认分享的校长名，游客只见校园编号、分数和开放的布局。旧的匿名开放记录仍仅对校内玩家可见，重新开放后生效。个人校名与收支保密。示范校单列。每日计分最多 1000，按最近五日累计，客户端只发送操作，服务端重算。云端每校上限 420 项、8 层、12 次增量撤销、100 份日报。并发写入用版本号和操作 ID 防止覆盖或重复扣款。模拟只在游戏请求时启用一个工作线程，空闲一分钟释放。

GET /api/campus/start 供入口识别会话，未登录只返回 guest 标记，不建立游戏数据库连接。/api/campus/public/board 和 /api/campus/public/visit/ 只读，游客主动打开排行或参观时才请求，查询不读取名字列。同路线并发查询共用进行中的请求，完成后不留缓存。/api/campus/me、普通排行与参观需要有效账号，所有写入均保留会话、来源、CSRF、学校归属和版本校验。
