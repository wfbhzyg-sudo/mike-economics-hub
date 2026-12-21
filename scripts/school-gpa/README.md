# 学校正式成绩同步

以教师、学校课程及一页通作业为单位启用。在生产数据库执行 schema.sql，再登记经过核对的绑定。Portal 服务从私有变量 SCHOOL_GPA_PILOT 读取 token、teacherId 两个 JSON 字段，仅轮询该教师已启用的绑定。每五分钟检查一次，重启会从 PostgreSQL 的 state 继续。将 enabled 设为 false 即暂停该列。

config 必填 assignmentId、teacherId、classId、courseId（字符串）和 maximum（学校满分）。学校类别为 Homework，普通权重为 1。学校已有列应核对后绑定数字 itemId 和原列名 title。无截止时间的作业需要显式设置 onPublication 才会在发布成绩时同步。个人课需要指定相应的 individual 类型账号映射。历史作业使用 correctionsOnly 和 itemId，首次运行只建立基线，之后仅处理新增的实际补分。旧版 409 作业须按原回执独立续办。新绑定只在确认过学校满分和作业范围后启用。

成绩来自当前有效的正式提交，经一页通原有订正补分模型核对。存在人工改分、缺少逐题依据或学校已手动改分时，查看 result 中的 held、conflicts 计数。学校备注、目标格之外的学生和课程类别均保留。遇到两次版本冲突，查看绑定状态并核对发生冲突的学校列后再恢复。第一次建列或写单元格前保存原请求编号，读取回执并对照整列后才确认成功。

独立运行器使用 SCHOOL_GPA_BINDINGS（绑定配置 JSON 数组的路径）、SCHOOL_GPA_STATE_DIR（私有持久目录）、DATABASE_URL 与 SCHOOL_GPA_TOKEN。用 node scripts/school-gpa/worker.mjs --preview 预检，--once 单次运行。不要同时使用云端与文件运行器管理同一学校列。正式运行时由 Portal 内置的云端任务持有唯一有效状态。测试命令为 node --test tests/school-gpa.test.mjs。

## 自动接入和学校停写

先执行 schema.sql 和 intake.sql。按教师建立 school_score_policy，capture_from 为接管时刻，writes_allowed 默认为 false。作业首次发布和验收决定与业务事务同时留存。云端每五分钟为已发布的普通作业按教学班或指定的个人课程登记；找不到唯一学校课程、缺满分等情况记录在 school_score_publication.result。课程之间按 ID 隔离。考试、仅计 bonus、期中 FRQ 合分项目不登记为普通作业。

暂停期间，云端处理本地登记后即返回。它不查询或写入学校成绩。事件主键为原始验收事件 ID，之后的退回也独立留存。已对齐的历史列保留学校列 ID、暂停时整列分数及备注、每个学生当时已补回的分数。只有出现新验收事件的历史列才需要再次核对。分数按最新有效作答重新计算后写绝对值，按绑定和事件分别记录已核对回执。

**恢复前**先验证校方已修复旧列的版本冲突，核对当前学校列、满分和本地基线，并单独处理 history-held；此前旧回执不得重放。由授权管理员按教师打开 writes_allowed，并恢复之前独立启用的试点绑定。new 和 history 自动参与同步，history-held 始终排除。新作业首次建列前会检查学校是否已有同名或近似列。默认满分取发布时的题目总分；需要扣除超纲题时，应在首登前确认学校满分。无截止日期的作业沿用 onPublication 明确启用的规则。独立文件运行器只允许对已接管教师做预览。

## 教师布置的自主模考

仅云端试点教师可单独启用。SCHOOL_GPA_ASSIGNED_MOCK 为 JSON，teacherId 必须与试点教师一致，from 为包含毫秒的 UTC ISO 时间。起点取 from 和学校政策 capture_from 的较晚值。保留原起点，移除该变量可暂停模考自动登分。writes_allowed 仍是全局停写开关。无须变更数据库或启用文件运行器。

只处理起点后教师发布的 assigned-mock，按北京时间布置日生成「学科自主模考 YYYY-MM-DD」，同教学班同日多卷按发布顺序加序号。到截止时间后，按教学班唯一的学校选课映射和学校 Homework 模块登记。未交卷留空，已交卷按题目分与回执复核。已交补考取补考，获准但未开始补考时沿用首卷，仍在作答的试卷待交卷后再处理。零分保持零分，非零沿用普通作业奖励并封顶为满分加 2。没有跨卷进步加分。

未关联课程不会写入。重复映射、学科不符、分数不符或人工操作冲突须先核查。学校成绩写入与普通作业共用课程锁、幂等请求、版本检查和整列回读。已结清的列跳过后续轮询。用 npm run test:school-sync 在隔离 PostgreSQL 和模拟学校成绩服务上复验。
