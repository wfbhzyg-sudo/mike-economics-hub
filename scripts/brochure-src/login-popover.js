import { createClosedRoot } from './widgets-top.js';

const ERROR_MAP = {
  'Username or password is incorrect.': '用户名或密码不正确。',
  'Username or recovery code is incorrect.': '用户名或恢复码不正确。',
  'Too many sign-in attempts. Try again in 15 minutes.': '尝试次数较多，请 15 分钟后再试。',
  'Use a password with 12–128 characters.': '密码需为 12–128 位。',
  'This username is unavailable. Please choose another.': '这个用户名已被使用，请换一个。',
};

function safeText(v) {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

export function mountLoginPopover(host, cssText, sharedSheet, { onBeforeOpen } = {}) {
  if (!host) return null;
  const root = createClosedRoot(host, cssText, sharedSheet);

  let isOpen = false;
  let anchorMode = 'nav'; // 'nav' | 'center'
  let authMode = 'login'; // 'login' | 'register' | 'recover' | 'password' | 'recovery-code'
  let csrf = '';
  let sessionUser = null;
  let accountRole = null;
  let notebookEnabled = true;
  let recoveryCode = '';
  let signedAfterRecovery = false;
  let busy = false;
  let showPwd = false;
  let lastTrigger = null;

  const overlay = document.createElement('div');
  overlay.className = 'lp-overlay';
  overlay.hidden = true;
  root.append(overlay);

  function syncTriggerLabels() {
    const navBtn = document.querySelector('[data-open-login="nav"]');
    if (navBtn) {
      navBtn.textContent = sessionUser && !sessionUser.mustChangePassword ? '进入工作台' : '立即登录';
    }
  }

  async function fetchSession() {
    try {
      const res = await fetch('/api/portal/session', {
        cache: 'no-store',
        credentials: 'same-origin',
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.csrf) csrf = data.csrf;
      if (typeof data.notebookEnabled === 'boolean') notebookEnabled = data.notebookEnabled;
      sessionUser = data.user || null;
      if (sessionUser?.role) accountRole = sessionUser.role;
      syncTriggerLabels();
    } catch {
      // Offline or static preview; handled gracefully on submit
    }
  }

  void fetchSession();

  function render() {
    const useNavAnchor = anchorMode === 'nav' && window.innerWidth > 720;
    overlay.className = `lp-overlay ${useNavAnchor ? 'is-nav-anchored' : 'is-centered'}`;

    if (sessionUser && !sessionUser.mustChangePassword && authMode !== 'password' && authMode !== 'recovery-code') {
      const displayName = safeText(sessionUser.name || sessionUser.username || '已登录用户');
      const initial = safeText(Array.from(sessionUser.name || sessionUser.username || 'M')[0]);
      const roleLabel = sessionUser.role === 'teacher' ? '教师通用账号' : '学生通用账号';
      overlay.innerHTML = `
        <div class="lp-backdrop" data-lp-close></div>
        <section class="lp-card" role="dialog" aria-modal="true" aria-label="已登录账号菜单">
          <div class="lp-head">
            <div class="lp-user-chip">
              <span class="lp-avatar">${initial}</span>
              <div>
                <strong>你好，${displayName}</strong>
                <small>${roleLabel} · 已保持登录</small>
              </div>
            </div>
            <button type="button" class="lp-close" data-lp-close aria-label="关闭菜单">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
          </div>
          <div class="lp-signed-actions">
            <a class="lp-submit lp-link-btn" href="/">进入我的工作台 →</a>
            <div class="lp-quick-views">
              ${notebookEnabled ? '<a href="/?view=desk">3D 书桌笔记本</a>' : ''}
              <a href="/?view=list">经典列表画廊</a>
              <a href="/board">教室大屏</a>
            </div>
            <button type="button" class="lp-secondary" data-lp-logout ${busy ? 'disabled' : ''}>
              ${busy ? '正在退出…' : '切换其他账号（退出登录）'}
            </button>
          </div>
        </section>
      `;
      return;
    }

    if (authMode === 'recovery-code') {
      overlay.innerHTML = `
        <div class="lp-backdrop"></div>
        <section class="lp-card" role="dialog" aria-modal="true" aria-label="请保存你的恢复码">
          <div class="lp-head">
            <div>
              <h3>${signedAfterRecovery ? '账号已创建' : '密码已更新'}</h3>
              <p class="lp-sub">忘记密码时需要此恢复码，请妥善保存。</p>
            </div>
          </div>
          <code class="lp-recovery-box">${safeText(recoveryCode)}</code>
          <div class="lp-signed-actions">
            <button type="button" class="lp-secondary" data-lp-download-code>下载恢复码 (.txt)</button>
            <button type="button" class="lp-submit" data-lp-finish-recovery>已保存，进入一页通 →</button>
          </div>
        </section>
      `;
      return;
    }

    const titles = {
      login: ['欢迎回来', '使用 Mike 通用账号直接进入一页通工作台'],
      register: ['加入你的班级', '注册后，一页通、Bookself 与 EconQuest 共用此账号'],
      recover: ['找回密码', '使用注册或上次改密时保存的恢复码重设密码'],
      password: ['首次登录安全改密', accountRole === 'teacher' ? '请设置你的专属登录密码' : '请先将初始密码修改为至少 12 位新密码'],
    };
    const [heading, subtitle] = titles[authMode] || titles.login;
    const studentNewPwd = authMode === 'register' || authMode === 'recover' || (authMode === 'password' && accountRole !== 'teacher');

    overlay.innerHTML = `
      <div class="lp-backdrop" data-lp-close></div>
      <section class="lp-card" role="dialog" aria-modal="true" aria-labelledby="lp-title">
        <div class="lp-top-row">
          ${
            authMode !== 'password'
              ? `
            <div class="lp-tabs" role="tablist" aria-label="账号操作模式">
              <button type="button" class="lp-tab${authMode === 'login' ? ' active' : ''}" data-lp-mode="login" role="tab" aria-selected="${authMode === 'login'}">账号登录</button>
              <button type="button" class="lp-tab${authMode === 'register' ? ' active' : ''}" data-lp-mode="register" role="tab" aria-selected="${authMode === 'register'}">加入班级</button>
              <button type="button" class="lp-tab${authMode === 'recover' ? ' active' : ''}" data-lp-mode="recover" role="tab" aria-selected="${authMode === 'recover'}">找回密码</button>
            </div>`
              : '<span class="demo-badge">安全验证</span>'
          }
          <button type="button" class="lp-close" data-lp-close aria-label="关闭登录菜单">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>

        <div class="lp-title-block">
          <h3 id="lp-title">${heading}</h3>
          <p class="lp-sub">${subtitle}</p>
        </div>

        <form class="lp-form" data-lp-form novalidate>
          ${
            authMode === 'register'
              ? `
            <div class="lp-pair">
              <label class="lp-field">
                <span>姓名</span>
                <input name="name" type="text" autocomplete="name" maxlength="32" placeholder="真实姓名" required />
              </label>
              <label class="lp-field">
                <span>通用班级码</span>
                <input name="classCode" type="text" autocomplete="off" autocapitalize="characters" maxlength="40" placeholder="老师提供的班级码" required />
              </label>
            </div>`
              : ''
          }

          ${
            authMode !== 'password'
              ? `
            <label class="lp-field">
              <span>用户名</span>
              <input name="username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" minlength="3" maxlength="32" placeholder="Mike 通用用户名" required />
            </label>`
              : `
            <label class="lp-field">
              <span>当前密码</span>
              <input name="currentPassword" type="password" autocomplete="current-password" placeholder="输入当前初始密码" required />
            </label>`
          }

          ${
            authMode === 'recover'
              ? `
            <label class="lp-field">
              <span>恢复码</span>
              <input name="recoveryCode" type="text" autocomplete="off" spellcheck="false" maxlength="100" placeholder="输入保存的恢复码" required />
            </label>`
              : ''
          }

          <label class="lp-field">
            <span>${authMode === 'recover' || authMode === 'password' ? '新密码' : '密码'}</span>
            <span class="lp-pwd-wrap">
              <input
                name="password"
                type="${showPwd ? 'text' : 'password'}"
                autocomplete="${authMode === 'login' ? 'current-password' : 'new-password'}"
                ${studentNewPwd ? 'minlength="12" maxlength="128"' : 'minlength="1"'}
                placeholder="${studentNewPwd ? '至少 12 位字符' : '输入密码'}"
                required
              />
              <button type="button" class="lp-peek" data-lp-peek aria-label="${showPwd ? '隐藏密码' : '显示密码'}" aria-pressed="${showPwd}">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </span>
          </label>

          ${
            authMode === 'login'
              ? `
            <div class="lp-row-between">
              <label class="lp-check"><input type="checkbox" name="remember" /><span>保持登录</span></label>
              <button type="button" class="lp-text-link" data-lp-mode="recover">忘记密码？</button>
            </div>`
              : ''
          }

          ${
            authMode === 'register'
              ? `
            <label class="lp-check lp-consent">
              <input type="checkbox" name="consent" required />
              <span>同意将学习进度保存到账号，并加入对应班级</span>
            </label>`
              : ''
          }

          <p class="lp-error" data-lp-error role="alert" aria-live="polite"></p>

          <button type="submit" class="lp-submit" ${busy ? 'disabled' : ''}>
            ${
              busy
                ? authMode === 'login'
                  ? '正在登录…'
                  : '正在保存…'
                : { login: '登录并进入工作台', register: '创建账号', recover: '重设密码', password: '更新密码并进入' }[authMode]
            }
          </button>
        </form>

        <div class="lp-foot">
          <span>免账号快速试用：</span>
          <a href="/demo/?from=brochure">一键师生实景体验 →</a>
        </div>
      </section>
    `;
  }

  function open(anchor = 'nav', triggerEl = null) {
    onBeforeOpen?.();
    lastTrigger = triggerEl;
    anchorMode = anchor;
    isOpen = true;
    showPwd = false;
    if (authMode === 'recovery-code') authMode = 'login';
    render();
    overlay.hidden = false;
    if (!csrf) void fetchSession();
    requestAnimationFrame(() => {
      const firstInput = overlay.querySelector('input[name="username"], input[name="name"], input[name="currentPassword"], .lp-submit');
      firstInput?.focus({ preventScroll: true });
    });
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    busy = false;
    overlay.hidden = true;
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  overlay.addEventListener('click', async (e) => {
    if (e.target.closest('[data-lp-close]')) {
      close();
      return;
    }
    const modeBtn = e.target.closest('[data-lp-mode]');
    if (modeBtn && !busy) {
      authMode = modeBtn.dataset.lpMode;
      showPwd = false;
      render();
      overlay.querySelector('input')?.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('[data-lp-peek]')) {
      showPwd = !showPwd;
      const pwdInput = overlay.querySelector('input[name="password"]');
      const peekBtn = overlay.querySelector('[data-lp-peek]');
      if (pwdInput && peekBtn) {
        pwdInput.type = showPwd ? 'text' : 'password';
        peekBtn.setAttribute('aria-pressed', String(showPwd));
        peekBtn.setAttribute('aria-label', showPwd ? '隐藏密码' : '显示密码');
        pwdInput.focus({ preventScroll: true });
      }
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
      location.assign(signedAfterRecovery ? '/' : '/login');
      return;
    }
    if (e.target.closest('[data-lp-logout]')) {
      if (busy) return;
      busy = true;
      render();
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
        syncTriggerLabels();
        await fetchSession();
      } catch {
        // Ignore and allow retry
      } finally {
        busy = false;
        render();
      }
    }
  });

  overlay.addEventListener('submit', async (e) => {
    const form = e.target.closest('[data-lp-form]');
    if (!form) return;
    e.preventDefault();
    if (busy) return;

    const errEl = overlay.querySelector('[data-lp-error]');
    errEl.textContent = '';

    if (!form.reportValidity()) return;

    const body = Object.fromEntries(new FormData(form));
    body.remember = body.remember === 'on';
    body.consent = body.consent === 'on';

    busy = true;
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = authMode === 'login' ? '正在登录…' : '正在保存…';
    }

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
        render();
        return;
      }

      if (data.user?.mustChangePassword && authMode === 'login') {
        accountRole = data.user.role;
        await fetchSession();
        busy = false;
        authMode = 'password';
        showPwd = false;
        render();
        overlay.querySelector('input[name="currentPassword"]')?.focus({ preventScroll: true });
        return;
      }

      if (submitBtn) submitBtn.textContent = '登录成功，正在进入工作台…';
      location.assign('/');
    } catch (err) {
      busy = false;
      const msg =
        err.name === 'TimeoutError'
          ? '连接较慢，请稍后重试。'
          : err.message === 'Failed to fetch'
            ? '网络暂时不可用，请检查连接后重试。'
            : err.message;
      if (errEl) errEl.textContent = msg;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = { login: '登录并进入工作台', register: '创建账号', recover: '重设密码', password: '更新密码并进入' }[authMode];
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      close();
    }
  });

  window.addEventListener('resize', () => {
    if (isOpen) {
      const useNavAnchor = anchorMode === 'nav' && window.innerWidth > 720;
      overlay.className = `lp-overlay ${useNavAnchor ? 'is-nav-anchored' : 'is-centered'}`;
    }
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
