# 学校正式成绩同步

以教师、学校课程及一页通作业为单位启用。在生产数据库执行 schema.sql，再登记经过核对的绑定。Portal 服务从私有变量 SCHOOL_GPA_PILOT 读取 token、teacherId 两个 JSON 字段，仅轮询该教师已启用的绑定。每五分钟检查一次，重启会从 PostgreSQL 的 state 继续。将 enabled 设为 false 即暂停该列。

config 必填 assignmentId、teacherId、classId、courseId（字符串）和 maximum（学校满分）。学校类别为 Homework，普通权重为 1。学校已有列应核对后绑定数字 itemId 和原列名 title。无截止时间的作业需要显式设置 onPublication 才会在发布成绩时同步。个人课需要指定相应的 individual 类型账号映射。历史作业使用 correctionsOnly 和 itemId，首次运行只建立基线，之后仅处理新增的实际补分。旧版 409 作业须按原回执独立续办。新绑定只在确认过学校满分和作业范围后启用。

成绩来自当前有效的正式提交，经一页通原有订正补分模型核对。存在人工改分、缺少逐题依据或学校已手动改分时，查看 result 中的 held、conflicts 计数。学校备注、目标格之外的学生和课程类别均保留。遇到两次版本冲突，查看绑定状态并核对发生冲突的学校列后再恢复。第一次建列或写单元格前保存原请求编号，读取回执并对照整列后才确认成功。

独立运行器使用 SCHOOL_GPA_BINDINGS（绑定配置 JSON 数组的路径）、SCHOOL_GPA_STATE_DIR（私有持久目录）、DATABASE_URL 与 SCHOOL_GPA_TOKEN。用 node scripts/school-gpa/worker.mjs --preview 预检，--once 单次运行。不要同时使用云端与文件运行器管理同一学校列。正式运行时由 Portal 内置的云端任务持有唯一有效状态。测试命令为 node --test tests/school-gpa.test.mjs。
