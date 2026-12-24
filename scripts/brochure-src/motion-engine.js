const REDUCED_MOTION_QUERY = window.matchMedia('(prefers-reduced-motion: reduce)');
export const prefersReducedMotion = () => REDUCED_MOTION_QUERY.matches;

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function projectMomentum(initialVelocityPxPerSec, decelerationRate = 0.998) {
  return ((initialVelocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

export function rubberband(overshoot, dimension, constant = 0.55) {
  if (!dimension) return 0;
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

export class SpringValue {
  constructor(initial = 0, { response = 0.36, damping = 1.0 } = {}) {
    this.value = initial;
    this.target = initial;
    this.velocity = 0;
    this.response = response;
    this.damping = damping;
    this._raf = 0;
    this._lastTime = 0;
    this._listeners = new Set();
  }

  onChange(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  _emit() {
    for (const fn of this._listeners) fn(this.value);
  }

  setImmediate(val) {
    this.cancel();
    this.value = val;
    this.target = val;
    this.velocity = 0;
    this._emit();
  }

  animateTo(target, { velocity = this.velocity, response = this.response, damping = this.damping } = {}) {
    this.target = target;
    this.velocity = velocity;
    this.response = response;
    this.damping = damping;

    if (prefersReducedMotion()) {
      this.setImmediate(target);
      return;
    }

    if (!this._raf) {
      this._lastTime = performance.now();
      this._raf = requestAnimationFrame(this._step);
    }
  }

  cancel() {
    if (this._raf) {
      cancelAnimationFrame(this._raf);
      this._raf = 0;
    }
  }

  _step = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - this._lastTime) / 1000));
    this._lastTime = now;

    const omega = (2 * Math.PI) / Math.max(0.08, this.response);
    const stiffness = omega * omega;
    const dampCoeff = 2 * this.damping * omega;
    const displacement = this.value - this.target;
    const acceleration = -stiffness * displacement - dampCoeff * this.velocity;

    this.velocity += acceleration * dt;
    this.value += this.velocity * dt;

    if (Math.abs(this.value - this.target) < 0.08 && Math.abs(this.velocity) < 1.2) {
      this.value = this.target;
      this.velocity = 0;
      this._raf = 0;
      this._emit();
      return;
    }

    this._emit();
    this._raf = requestAnimationFrame(this._step);
  };
}

export function observeVisibility(element, callback, rootMargin = '120px 0px') {
  if (!element || !('IntersectionObserver' in window)) {
    callback(true);
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) callback(entry.isIntersecting);
    },
    { rootMargin, threshold: 0.01 },
  );
  io.observe(element);
  return () => io.disconnect();
}

export function initMotionEngine({ onStageProgress } = {}) {
  const nav = document.getElementById('local-nav');
  const progressBar = document.getElementById('nav-progress-bar');
  const navLinks = [...document.querySelectorAll('[data-nav-link]')];
  const bands = [...document.querySelectorAll('[data-band-theme]')];
  const stages = [...document.querySelectorAll('[data-scroll-stage]')];
  const reveals = [...document.querySelectorAll('[data-reveal]')];

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealIO.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );
    reveals.forEach((el) => revealIO.observe(el));
  }

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let targetY = window.scrollY;
  let currentY = window.scrollY;
  let smoothRaf = 0;

  function stepSmoothScroll() {
    const diff = targetY - currentY;
    if (Math.abs(diff) < 0.6) {
      window.scrollTo({ top: targetY, behavior: 'auto' });
      currentY = targetY;
      smoothRaf = 0;
      return;
    }
    currentY += diff * 0.18;
    window.scrollTo({ top: currentY, behavior: 'auto' });
    smoothRaf = requestAnimationFrame(stepSmoothScroll);
  }

  function isDiscreteMouseWheel(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return false;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) * 0.4) return false;
    if (event.deltaMode === 1) return true;
    return Math.abs(event.deltaY) >= 88 && Number.isInteger(event.deltaY);
  }

  function hasScrollablePath(event) {
    const path = event.composedPath ? event.composedPath() : [];
    for (const node of path) {
      if (!(node instanceof Element) || node === document.body || node === document.documentElement) continue;
      const style = getComputedStyle(node);
      if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 2) {
        return true;
      }
    }
    return false;
  }

  window.addEventListener(
    'wheel',
    (event) => {
      if (prefersReducedMotion() || !finePointer.matches) return;
      if (!isDiscreteMouseWheel(event) || hasScrollablePath(event)) return;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!smoothRaf) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      const delta = event.deltaMode === 1 ? event.deltaY * 32 : event.deltaY;
      targetY = clamp(targetY + delta, 0, maxScroll);
      event.preventDefault();
      if (!smoothRaf) smoothRaf = requestAnimationFrame(stepSmoothScroll);
    },
    { passive: false },
  );

  window.addEventListener(
    'pointerdown',
    () => {
      if (smoothRaf) {
        cancelAnimationFrame(smoothRaf);
        smoothRaf = 0;
      }
    },
    { passive: true },
  );

  let scrollTick = 0;
  function evaluateScroll() {
    scrollTick = 0;
    const vh = window.innerHeight;
    const maxDoc = Math.max(1, document.documentElement.scrollHeight - vh);
    const pageProgress = clamp(window.scrollY / maxDoc, 0, 1);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${pageProgress.toFixed(4)})`;
    }

    for (const stage of stages) {
      const name = stage.dataset.scrollStage;
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - vh);
      const progress = clamp(-rect.top / scrollable, 0, 1);
      stage.style.setProperty('--p', progress.toFixed(4));
      if (name === 'hero') {
        const fade = progress <= 0.35 ? 1 : clamp(1 - (progress - 0.35) / 0.65, 0.25, 1);
        stage.style.setProperty('--fade', fade.toFixed(4));
      }
      onStageProgress?.(name, progress, rect);
    }

    const navMid = 27;
    let activeBand = bands[0];
    for (const band of bands) {
      const rect = band.getBoundingClientRect();
      if (rect.top <= navMid && rect.bottom > navMid) {
        activeBand = band;
        break;
      }
    }
    if (activeBand) {
      const theme = activeBand.dataset.bandTheme || 'dark';
      if (nav && nav.dataset.theme !== theme) {
        nav.dataset.theme = theme;
      }
      const id = activeBand.id;
      for (const link of navLinks) {
        const active = link.dataset.navLink === id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
    }
  }

  function scheduleEvaluate() {
    if (!scrollTick) scrollTick = requestAnimationFrame(evaluateScroll);
  }

  window.addEventListener('scroll', scheduleEvaluate, { passive: true });
  window.addEventListener('resize', scheduleEvaluate, { passive: true });
  evaluateScroll();

  return {
    scrollToElement(target, offset = 0) {
      if (smoothRaf) {
        cancelAnimationFrame(smoothRaf);
        smoothRaf = 0;
      }
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: Math.max(0, y),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    },
    refresh: scheduleEvaluate,
  };
}
