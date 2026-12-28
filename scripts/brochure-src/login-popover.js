const ERROR_MAP = {
  'Username or password is incorrect.': '用户名或密码不正确。',
  'Username or recovery code is incorrect.': '用户名或恢复码不正确。',
  'Too many sign-in attempts. Try again in 15 minutes.': '尝试次数较多，请 15 分钟后再试。',
  'Use a password with 12–128 characters.': '密码需为 12–128 位。',
  'This username is unavailable. Please choose another.': '这个用户名已被使用，请换一个。',
};

const MODE_TITLES = {
  login: ['欢迎回来', '使用 Mike 通用账号直接进入一页通工作台'],
  register: ['加入你的班级', '注册后，一页通、Bookself 与 EconQuest 共用此账号'],
  recover: ['找回密码', '使用注册或上次改密时保存的恢复码重设密码'],
  password: ['首次登录安全改密', '请先修改初始密码后再进入个人工作台'],
};

const SUBMIT_LABELS = {
  login: '登录并进入工作台',
  register: '创建账号',
  recover: '重设密码',
  password: '更新密码并进入',
};

export function mountLoginPopover(host, { onBeforeOpen } = {}) {
  if (!host) return null;

  let isOpen = false;
  let anchorMode = 'nav'; // 'nav' | 'center'
  let authMode = 'login'; // 'login' | 'register' | 'recover' | 'password' | 'recovery-code'
  let mountedSlotMode = '';
  let csrf = '';
  let sessionUser = null;
  let accountRole = null;
  let notebookEnabled = true;
  let recoveryCode = '';
  let signedAfterRecovery = false;
  let busy = false;
  let showPwd = false;
  let lastTrigger = null;
  let draftName = '';
  let draftClassCode = '';
  let draftConsent = false;

  // Mount in Light DOM with a pure 2-input (username + current-password) <form> by default
  // so Safari/iCloud Keychain, Chrome Password Manager, Edge, Firefox, 1Password, and Bitwarden
  // pair both fields and autofill username + password together in one click.
  const overlay = document.createElement('div');
  overlay.className = 'lp-overlay is-nav-anchored';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.inert = true;
  overlay.innerHTML = `
    <div class="lp-backdrop" data-lp-backdrop></div>
    <section class="lp-card" data-surface="auth" role="dialog" aria-modal="true" aria-labelledby="lp-title">
      <div class="lp-top-row">
        <div class="lp-tabs" data-el="tabs" role="tablist" aria-label="账号操作模式">
          <button type="button" class="lp-tab active" data-lp-mode="login" role="tab" aria-selected="true">账号登录</button>
          <button type="button" class="lp-tab" data-lp-mode="register" role="tab" aria-selected="false">加入班级</button>
          <button type="button" class="lp-tab" data-lp-mode="recover" role="tab" aria-selected="false">找回密码</button>
        </div>
        <span class="lp-badge" data-el="badge" hidden>安全验证</span>
        <button type="button" class="lp-close" data-lp-close aria-label="关闭登录菜单">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>

      <div class="lp-pane" data-view="auth">
        <div class="lp-title-block">
          <h3 id="lp-title" data-el="heading">欢迎回来</h3>
          <p class="lp-sub" data-el="subtitle">使用 Mike 通用账号直接进入一页通工作台</p>
        </div>

        <form id="lp-auth-form" class="lp-form" data-lp-form method="post" action="/api/portal/login" novalidate>
          <div class="lp-slot" data-slot="top-extra" hidden></div>

          <div class="lp-field" data-el="user-field">
            <label class="lp-label" for="lp-username">用户名</label>
            <input
              id="lp-username"
              name="username"
              type="text"
              autocomplete="username"
              autocapitalize="none"
              autocorrect="off"
              spellcheck="false"
              minlength="3"
              maxlength="32"
              placeholder="Mike 通用用户名"
              required
            />
          </div>

          <div class="lp-slot" data-slot="mid-extra" hidden></div>

          <div class="lp-field">
            <label class="lp-label" for="lp-password" data-el="pwd-label">密码</label>
            <div class="lp-pwd-wrap">
              <input
                id="lp-password"
                name="password"
                type="password"
                autocomplete="current-password"
                minlength="1"
                placeholder="输入密码"
                required
              />
              <button type="button" class="lp-peek" data-lp-peek aria-label="显示密码" aria-pressed="false">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          <div class="lp-slot" data-slot="bottom-extra">
            <div class="lp-row-between">
              <label class="lp-check" for="lp-remember">
                <input id="lp-remember" type="checkbox" name="remember" />
                <span>保持登录</span>
              </label>
              <button type="button" class="lp-text-link" data-lp-mode="recover">忘记密码？</button>
            </div>
          </div>

          <div class="lp-bottom-pin">
            <p class="lp-error" data-lp-error role="alert" aria-live="polite"></p>
            <button type="submit" class="lp-submit" data-el="submit">登录并进入工作台</button>
          </div>
        </form>

        <div class="lp-foot" data-el="auth-foot">
          <span>免账号快速试用：</span>
          <a href="/demo/?from=brochure">一键师生实景体验 →</a>
        </div>
        <div class="lp-foot" data-el="pwd-foot" hidden>
          <button type="button" class="lp-text-link" data-lp-pwd-back>返回我的工作台</button>
          <button type="button" class="lp-text-link" data-lp-logout>切换其他账号（退出登录）</button>
        </div>
      </div>

      <div class="lp-pane" data-view="signed" hidden>
        <div class="lp-user-chip">
          <span class="lp-avatar" data-el="avatar">M</span>
          <div>
            <strong data-el="signed-name">你好</strong>
            <small data-el="signed-role">通用账号 · 已保持登录</small>
          </div>
        </div>
        <div class="lp-signed-actions">
          <a class="lp-submit lp-link-btn" href="/">进入我的工作台 →</a>
          <div class="lp-quick-views">
            <a href="/?view=desk" data-el="desk-link">3D 书桌笔记本</a>
            <a href="/?view=list">经典列表画廊</a>
            <a href="/board">教室大屏</a>
          </div>
          <button type="button" class="lp-secondary" data-lp-logout>切换其他账号（退出登录）</button>
        </div>
      </div>

      <div class="lp-pane" data-view="recovery" hidden>
        <div class="lp-title-block">
          <h3 data-el="rec-heading">账号已创建</h3>
          <p class="lp-sub">忘记密码时需要此恢复码，请妥善保存。</p>
        </div>
        <code class="lp-recovery-box" data-el="rec-code" data-allow-copy></code>
        <div class="lp-signed-actions" style="margin-top:auto">
          <button type="button" class="lp-secondary" data-lp-download-code>下载恢复码 (.txt)</button>
          <button type="button" class="lp-submit" data-lp-finish-recovery>已保存，进入一页通 →</button>
        </div>
      </div>
    </section>
  `;
  host.replaceChildren(overlay);

  const el = (k) => overlay.querySelector(`[data-el="${k}"]`);
  const view = (k) => overlay.querySelector(`[data-view="${k}"]`);
  const slot = (k) => overlay.querySelector(`[data-slot="${k}"]`);
  const form = overlay.querySelector('[data-lp-form]');
  const errEl = overlay.querySelector('[data-lp-error]');
  const userField = el('user-field');
  const userInput = form.querySelector('#lp-username');
  const pwdInput = form.querySelector('#lp-password');
  const peekBtn = overlay.querySelector('[data-lp-peek]');
  mountedSlotMode = 'login';

  function captureRegisterDrafts() {
    const nameEl = form.querySelector('input[name="name"]');
    const codeEl = form.querySelector('input[name="classCode"]');
    const consentEl = form.querySelector('input[name="consent"]');
    if (nameEl) draftName = nameEl.value;
    if (codeEl) draftClassCode = codeEl.value;
    if (consentEl) draftConsent = consentEl.checked;
  }

  function syncFormModeSlots(mode) {
    if (mountedSlotMode === mode) return;
    captureRegisterDrafts();

    const topExtra = slot('top-extra');
    const midExtra = slot('mid-extra');
    const bottomExtra = slot('bottom-extra');

    topExtra.replaceChildren();
    topExtra.hidden = true;
    midExtra.replaceChildren();
    midExtra.hidden = true;
    bottomExtra.replaceChildren();
    bottomExtra.hidden = true;

    if (mode === 'login') {
      bottomExtra.hidden = false;
      bottomExtra.innerHTML = `
        <div class="lp-row-between">
          <label class="lp-check" for="lp-remember">
            <input id="lp-remember" type="checkbox" name="remember" />
            <span>保持登录</span>
          </label>
          <button type="button" class="lp-text-link" data-lp-mode="recover">忘记密码？</button>
        </div>
      `;
    } else if (mode === 'register') {
      topExtra.hidden = false;
      topExtra.innerHTML = `
        <div class="lp-pair">
          <div class="lp-field">
            <label class="lp-label" for="lp-reg-name">姓名</label>
            <input id="lp-reg-name" name="name" type="text" autocomplete="name" maxlength="32" placeholder="真实姓名" required />
          </div>
          <div class="lp-field">
            <label class="lp-label" for="lp-reg-class">通用班级码</label>
            <input id="lp-reg-class" name="classCode" type="text" autocomplete="off" autocapitalize="characters" maxlength="40" placeholder="老师提供的班级码" required />
          </div>
        </div>
      `;
      topExtra.querySelector('#lp-reg-name').value = draftName;
      topExtra.querySelector('#lp-reg-class').value = draftClassCode;

      bottomExtra.hidden = false;
      bottomExtra.innerHTML = `
        <label class="lp-check lp-consent" for="lp-consent">
          <input id="lp-consent" type="checkbox" name="consent" required />
          <span>同意将学习进度保存到账号，并加入对应班级</span>
        </label>
      `;
      bottomExtra.querySelector('#lp-consent').checked = draftConsent;
    } else if (mode === 'recover') {
      midExtra.hidden = false;
      midExtra.innerHTML = `
        <div class="lp-field">
          <label class="lp-label" for="lp-recovery-code">恢复码</label>
          <input id="lp-recovery-code" name="recoveryCode" type="text" autocomplete="one-time-code" spellcheck="false" maxlength="100" placeholder="输入保存的恢复码" required />
        </div>
      `;
    } else if (mode === 'password') {
      midExtra.hidden = false;
      midExtra.innerHTML = `
        <div class="lp-field">
          <label class="lp-label" for="lp-current-password">当前密码</label>
          <input id="lp-current-password" name="currentPassword" type="password" autocomplete="current-password" placeholder="输入当前初始密码" required />
        </div>
      `;
    }

    mountedSlotMode = mode;
  }

  function resolvePostAuthTarget() {
    const params = new URLSearchParams(location.search);
    const authz = params.get('authorize');
    if (authz && authz.startsWith('/sso/authorize?') && !/[\\\r\n]/.test(authz)) {
      return authz;
    }
    const next = params.get('next');
    if (
      next &&
      next.startsWith('/') &&
      !next.startsWith('//') &&
      !/[\\\r\n]/.test(next) &&
      !next.startsWith('/api/') &&
      !next.startsWith('/sso/')
    ) {
      return next;
    }
    const viewParam = params.get('view');
    const dpParam = params.get('deskPage');
    if (viewParam === 'desk' || viewParam === 'list' || dpParam !== null) {
      const dest = new URL('/', location.origin);
      if (viewParam === 'desk' || viewParam === 'list') dest.searchParams.set('view', viewParam);
      if (dpParam !== null) dest.searchParams.set('deskPage', dpParam);
      return dest.pathname + dest.search;
    }
    return '/';
  }

  function clearAuthUrlHints() {
    if (!location.search) return;
    const params = new URLSearchParams(location.search);
    let changed = false;
    for (const k of ['login', 'account', 'next', 'authorize', 'view', 'deskPage']) {
      if (params.has(k)) {
        params.delete(k);
        changed = true;
      }
    }
    if (changed) {
      const qs = params.toString();
      history.replaceState(null, '', location.pathname + (qs ? `?${qs}` : '') + location.hash);
    }
  }

  const loginTriggers = Array.from(document.querySelectorAll('[data-open-login="nav"]'),
    button => ({ button, label: button.textContent }));

  function syncTriggerLabels() {
    for (const { button, label } of loginTriggers) {
      button.textContent = sessionUser && !sessionUser.mustChangePassword ? '进入工作台' : label;
    }
  }

  async function fetchSession() {
    try {
      const res = await fetch('/api/portal/session', {
        cache: 'no-store',
        credentials: 'same-origin',
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) return false;
      const data = await res.json();
      if (data.csrf) csrf = data.csrf;
      if (typeof data.notebookEnabled === 'boolean') notebookEnabled = data.notebookEnabled;
      sessionUser = data.user || null;
      if (sessionUser?.role) accountRole = sessionUser.role;
      syncTriggerLabels();
      return true;
    } catch {
      return false;
    }
  }

  void (async () => {
    const params = new URLSearchParams(location.search);
    const wantsPassword = params.get('account') === 'password';
    const wantsAutoOpen =
      wantsPassword ||
      params.has('login') ||
      params.has('next') ||
      params.has('authorize') ||
      params.has('view') ||
      params.has('deskPage');

    await fetchSession();

    if (sessionUser && (sessionUser.mustChangePassword || wantsPassword)) {
      authMode = 'password';
      open('center');
    } else if (!sessionUser && wantsAutoOpen) {
      authMode = 'login';
      open('center');
    } else if (sessionUser && !sessionUser.mustChangePassword && (params.has('authorize') || params.has('next'))) {
      location.replace(resolvePostAuthTarget());
    }
  })();

  function setPwdVisibility(visible) {
    showPwd = visible;
    pwdInput.type = visible ? 'text' : 'password';
    peekBtn.setAttribute('aria-pressed', String(visible));
    peekBtn.setAttribute('aria-label', visible ? '隐藏密码' : '显示密码');
  }

  function syncOverlayPosition() {
    const useNavAnchor = anchorMode === 'nav' && window.innerWidth > 720;
    overlay.classList.toggle('is-nav-anchored', useNavAnchor);
    overlay.classList.toggle('is-centered', !useNavAnchor);
  }

  function updateStateInPlace({ resetPasswordField = false } = {}) {
    syncOverlayPosition();
    errEl.textContent = '';

    const isSignedView = Boolean(sessionUser && !sessionUser.mustChangePassword && authMode !== 'password' && authMode !== 'recovery-code');
    const isRecoveryView = authMode === 'recovery-code';
    const isAuthView = !isSignedView && !isRecoveryView;
    const card = overlay.querySelector('.lp-card');
    card.dataset.surface = isSignedView ? 'signed' : isRecoveryView ? 'recovery' : 'auth';

    view('auth').hidden = !isAuthView;
    view('signed').hidden = !isSignedView;
    view('recovery').hidden = !isRecoveryView;

    const showTabs = isAuthView && authMode !== 'password';
    el('tabs').hidden = !showTabs;
    el('badge').hidden = showTabs;
    if (isSignedView) {
      el('badge').textContent = '已登录';
      const displayName = sessionUser.name || sessionUser.username || '已登录用户';
      el('avatar').textContent = Array.from(displayName)[0] || 'M';
      el('signed-name').textContent = `你好，${displayName}`;
      el('signed-role').textContent = `${sessionUser.role === 'teacher' ? '教师通用账号' : '学生通用账号'} · 已保持登录`;
      el('desk-link').hidden = !notebookEnabled;
      const logoutBtn = view('signed').querySelector('[data-lp-logout]');
      logoutBtn.disabled = busy;
      logoutBtn.textContent = busy ? '正在退出…' : '切换其他账号（退出登录）';
      return;
    }

    if (isRecoveryView) {
      el('badge').textContent = '保存恢复码';
      el('rec-heading').textContent = signedAfterRecovery ? '账号已创建' : '密码已更新';
      el('rec-code').textContent = recoveryCode;
      return;
    }

    syncFormModeSlots(authMode);
    form.action = `/api/portal/${authMode}`;

    el('badge').textContent = '安全验证';
    overlay.querySelectorAll('[data-lp-mode]').forEach((btn) => {
      if (!btn.classList.contains('lp-tab')) return;
      const active = btn.dataset.lpMode === authMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const [hText, sText] = MODE_TITLES[authMode] || MODE_TITLES.login;
    const isVoluntaryPwd = authMode === 'password' && Boolean(sessionUser && !sessionUser.mustChangePassword);
    el('heading').textContent = isVoluntaryPwd ? '修改通用账号密码' : hText;
    el('subtitle').textContent =
      authMode === 'password'
        ? isVoluntaryPwd
          ? '修改后，其他设备需要重新登录'
          : accountRole === 'teacher'
            ? '首次登录，请设置你的专属登录密码'
            : '首次登录，请先将初始密码修改为至少 12 位新密码'
        : sText;

    if (authMode === 'password') {
      userField.classList.add('is-sr-only');
      userInput.readOnly = true;
      userInput.required = false;
      userInput.tabIndex = -1;
      if (sessionUser?.username) userInput.value = sessionUser.username;
    } else {
      userField.classList.remove('is-sr-only');
      userInput.readOnly = false;
      userInput.required = true;
      userInput.tabIndex = 0;
    }

    el('auth-foot').hidden = authMode === 'password';
    el('pwd-foot').hidden = authMode !== 'password';
    overlay.querySelector('[data-lp-pwd-back]').hidden = !isVoluntaryPwd;

    if (resetPasswordField) {
      pwdInput.value = '';
      const recInput = form.querySelector('input[name="recoveryCode"]');
      if (recInput) recInput.value = '';
      const curInput = form.querySelector('input[name="currentPassword"]');
      if (curInput) curInput.value = '';
      setPwdVisibility(false);
    }

    const studentNewPwd = authMode === 'register' || authMode === 'recover' || (authMode === 'password' && accountRole !== 'teacher');
    el('pwd-label').textContent = authMode === 'recover' || authMode === 'password' ? '新密码' : '密码';
    pwdInput.autocomplete = authMode === 'login' ? 'current-password' : 'new-password';
    pwdInput.minLength = studentNewPwd ? 12 : 1;
    if (studentNewPwd) pwdInput.maxLength = 128;
    else pwdInput.removeAttribute('maxlength');
    pwdInput.placeholder = studentNewPwd ? '至少 12 位字符' : '输入密码';

    const submitBtn = el('submit');
    submitBtn.disabled = busy;
    submitBtn.textContent = busy
      ? authMode === 'login'
        ? '正在登录…'
        : '正在保存…'
      : isVoluntaryPwd
        ? '更新密码'
        : SUBMIT_LABELS[authMode] || SUBMIT_LABELS.login;
  }

  function open(anchor = 'nav', triggerEl = null) {
    onBeforeOpen?.();
    lastTrigger = triggerEl?.closest('.mobile-nav-drawer')
      ? document.querySelector('.nav-menu-toggle')
      : triggerEl;
    overlay.querySelectorAll('.lp-pane').forEach((pane) => { pane.scrollTop = 0; });
    anchorMode = anchor;
    const wasOpen = isOpen;
    isOpen = true;
    const resetPwd = authMode === 'recovery-code';
    if (authMode === 'recovery-code') authMode = 'login';
    // Never wipe pwdInput.value when opening login mode so pre-autofilled credentials stay intact.
    updateStateInPlace({ resetPasswordField: resetPwd });
    if (!wasOpen) {
      const card = overlay.querySelector('.lp-card');
      const backdrop = overlay.querySelector('.lp-backdrop');
      card.classList.add('is-entering');
      backdrop.classList.add('is-entering');
      overlay.inert = false;
      overlay.removeAttribute('aria-hidden');
      overlay.classList.add('is-open');
      setTimeout(() => {
        card.classList.remove('is-entering');
        backdrop.classList.remove('is-entering');
      }, 240);
    }
    if (!csrf) void fetchSession();
    requestAnimationFrame(() => {
      const firstInput = overlay.querySelector(
        'div[data-view]:not([hidden]) input:not([disabled]):not([readonly]):not([type="checkbox"]), div[data-view]:not([hidden]) .lp-submit',
      );
      firstInput?.focus({ preventScroll: true });
    });
  }

  function close() {
    if (!isOpen) return;
    const params = new URLSearchParams(location.search);
    if (authMode === 'password' && sessionUser && !sessionUser.mustChangePassword && params.get('account') === 'password') {
      location.replace(resolvePostAuthTarget());
      return;
    }
    if (authMode === 'password' && sessionUser?.mustChangePassword) {
      return;
    }
    isOpen = false;
    busy = false;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.inert = true;
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  overlay.addEventListener('click', async (e) => {
    if (e.target.closest('[data-lp-pwd-back]')) {
      location.replace(resolvePostAuthTarget());
      return;
    }
    if (
      e.target.closest('[data-lp-close]') ||
      (e.target.hasAttribute('data-lp-backdrop') && authMode !== 'recovery-code' && !(authMode === 'password' && sessionUser?.mustChangePassword))
    ) {
      close();
      return;
    }
    const modeBtn = e.target.closest('[data-lp-mode]');
    if (modeBtn && !busy) {
      const nextMode = modeBtn.dataset.lpMode;
      if (nextMode !== authMode) {
        view('auth').scrollTop = 0;
        authMode = nextMode;
        updateStateInPlace({ resetPasswordField: true });
      }
      return;
    }
    if (e.target.closest('[data-lp-peek]')) {
      setPwdVisibility(!showPwd);
      pwdInput.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('[data-lp-download-code]')) {
      const blob = new Blob([`Mike 通用账号恢复码\n${recoveryCode}\n请妥善保存，不要与他人分享。`], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Mike通用账号-恢复码.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
    if (e.target.closest('[data-lp-finish-recovery]')) {
      if (signedAfterRecovery) {
        location.replace(resolvePostAuthTarget());
      } else {
        authMode = 'login';
        updateStateInPlace({ resetPasswordField: true });
      }
      return;
    }
    if (e.target.closest('[data-lp-logout]')) {
      if (busy) return;
      busy = true;
      updateStateInPlace();
      try {
        if (!csrf) await fetchSession();
        const res = await fetch('/api/portal/logout', {
          method: 'POST',
          headers: { 'X-CSRF-Token': csrf },
          credentials: 'same-origin',
          signal: AbortSignal.timeout(10000),
        });
        if (!res.ok) throw new Error('退出失败，请重试');
        sessionUser = null;
        authMode = 'login';
        clearAuthUrlHints();
        syncTriggerLabels();
        await fetchSession();
      } catch {
        // Allow retry
      } finally {
        busy = false;
        updateStateInPlace({ resetPasswordField: true });
      }
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    errEl.textContent = '';

    if (!form.reportValidity()) return;

    const body = Object.fromEntries(new FormData(form));
    if (authMode === 'password') delete body.username;
    body.remember = body.remember === 'on';
    body.consent = body.consent === 'on';

    busy = true;
    const submitBtn = el('submit');
    submitBtn.disabled = true;
    submitBtn.textContent = authMode === 'login' ? '正在登录…' : '正在保存…';

    try {
      if (!csrf) await fetchSession();
      const res = await fetch(`/api/portal/${authMode}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrf,
        },
        body: JSON.stringify(body),
        credentials: 'same-origin',
        signal: AbortSignal.timeout(35000),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(ERROR_MAP[data.error] || data.error || '暂时无法登录，请检查输入后重试。');
      }

      if (data.recoveryCode) {
        recoveryCode = data.recoveryCode;
        signedAfterRecovery = authMode === 'register' || authMode === 'password';
        busy = false;
        authMode = 'recovery-code';
        draftName = '';
        draftClassCode = '';
        draftConsent = false;
        form.reset();
        updateStateInPlace();
        return;
      }

      if (
        (data.user?.mustChangePassword || new URLSearchParams(location.search).get('account') === 'password') &&
        authMode === 'login'
      ) {
        accountRole = data.user?.role || accountRole;
        await fetchSession();
        busy = false;
        authMode = 'password';
        updateStateInPlace({ resetPasswordField: true });
        form.querySelector('input[name="currentPassword"]')?.focus({ preventScroll: true });
        return;
      }

      submitBtn.textContent = authMode === 'password' ? '密码已更新，正在返回…' : '登录成功，正在进入工作台…';
      location.replace(resolvePostAuthTarget());
    } catch (err) {
      busy = false;
      errEl.textContent =
        err.name === 'TimeoutError'
          ? '连接较慢，请稍后重试。'
          : err.message === 'Failed to fetch'
            ? '网络暂时不可用，请检查连接后重试。'
            : err.message;
      submitBtn.disabled = false;
      submitBtn.textContent = SUBMIT_LABELS[authMode] || SUBMIT_LABELS.login;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && isOpen) {
      const items = [...overlay.querySelectorAll('input,button,a[href],[tabindex]')]
        .filter((el) => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
      const target = e.shiftKey ? items.at(-1) : items[0];
      if (target && (!overlay.contains(document.activeElement) ||
          document.activeElement === (e.shiftKey ? items[0] : items.at(-1)))) {
        e.preventDefault();
        target.focus();
      }
    }
    if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      close();
    }
  });

  window.addEventListener('resize', () => {
    if (isOpen) syncOverlayPosition();
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-login]');
    if (!trigger) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (typeof e.button === 'number' && e.button !== 0)) return;
    e.preventDefault();
    const requestedAnchor = trigger.dataset.openLogin || 'center';
    if (isOpen && lastTrigger === trigger) {
      close();
      return;
    }
    open(requestedAnchor, trigger);
  });

  return { open, close };
}
