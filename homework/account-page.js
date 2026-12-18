export function showAccountPage({state, main, head, h, link, field, formHandler, post, render, toast, logout, click}) {
  const $ = selector => main.querySelector(selector);
  const teacher = state.user.role === "teacher";
  main.innerHTML = `<section class="paper">${head("ACCOUNT / 通用账号与班级", state.user.name, teacher ? "教师账户" : "学生账户", `<button id="logout" class="secondary">退出登录</button>`)}<div class="split"><section><h2>我的班级</h2><div class="class-list">${state.classes.map((c) => `<div class="class-line"><span>${h(c.name)}</span>${teacher ? `<div><span class="hint">${c.source === "bookself" ? "注册班级码" : "原作业班级码"}</span><code>${h(c.invite)}</code></div>` : ""}</div>`).join("") || `<p class="muted">${state.user.unified ? (teacher ? '尚无可用班级，请在教师端确认。' : '暂未关联到班级，请联系老师核对注册信息。') : '尚未加入班级'}</p>`}</div>${state.user.unified ? `<p class="hint">${teacher ? "与 Mike 通用账号共用班级和班级码。班级调整请在教师工作台的“班级与学生”完成。" : "已沿用注册时的班级，无需再次加入。需要转班时，请联系老师。"}</p>` : `<hr class="rule"><form id="class-form" class="stack">${field(teacher ? "新班级名称" : "加入另一个班级", "value", "", "text", `required placeholder="${teacher ? "例如：AP 宏观 2026 A 班" : "输入班级邀请码"}"`)}<p class="form-error" role="alert"></p><button type="submit" class="primary">${teacher ? "创建班级" : "加入班级"}</button></form>${teacher ? '<p class="hint" style="margin-top:20px">学生使用 Mike 通用账号登录，再通过此邀请码加入作业班级。</p>' : ""}`}</section><section><h2>修改密码</h2><form id="password-form" class="stack" style="margin-top:24px">${field("当前密码", "current", "", "password", 'required autocomplete="current-password"')}${field("新密码", "password", "", "password", 'required minlength="10" maxlength="200" autocomplete="new-password"')}${field("确认新密码", "confirm", "", "password", 'required minlength="10" maxlength="200" autocomplete="new-password"')}<p class="hint">使用至少 10 位密码。修改后，其他设备需要重新登录。</p><p class="form-error" role="alert"></p><button type="submit" class="secondary">更新密码</button></form></section></div></section>`;
  if(state.user.unified){
    const passwordForm=$('#password-form');
    passwordForm.parentElement.innerHTML='<h2>统一账号</h2><p class="muted">使用 Mike 通用账号，班级与学习进度保持同步。</p><p class="hint">新作业、提交记录与成绩直接保存到当前账号。</p><details class="action-disclosure"><summary>账号安全</summary><a class="secondary" href="/?account=password&amp;next=%2Fhomework%2F%23account">修改通用账号密码</a></details>';
    const accountColumn=$('.split > section:last-child');if(state.user.canManageGrading)accountColumn.insertAdjacentHTML('beforeend','<div class="section-gap">'+link('device','批改设置')+'</div>');
  }
  click("#logout",logout);
  if($("#class-form"))formHandler($("#class-form"), async (b) => {
    if (teacher) await post("classes", { name: b.value });
    else {
      const data = await post("join", { invite: b.value });
      state.user = data.user;
    }
    await render();
    toast(teacher ? "班级已创建" : "已加入班级");
  });
  if($("#password-form"))formHandler($("#password-form"), async (b) => {
    if (b.password !== b.confirm) throw new Error("两次新密码不一致");
    const result = await post("password", b);
    state.csrf = result.csrf;
    $("#password-form").reset();
    toast("密码已更新");
  });
}
