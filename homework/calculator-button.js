// The keypad and its styles load only when the student opens the tool.
let stylesheet;
function loadStyles() {
  return stylesheet ??= new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('./calculator.css', import.meta.url).href;
    link.onload = resolve;
    link.onerror = () => {
      link.remove();
      stylesheet = undefined;
      reject(new Error('计算器样式加载失败'));
    };
    document.head.append(link);
  });
}

export function mountCalculatorButton(tools, {scope, number, toast, place = panel => tools.after(panel)}) {
  const calculator = createCalculatorTool({scope, toast});
  calculator.mount(tools, {number, place});
  return calculator.destroy;
}

export function createCalculatorTool({scope, toast}) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'student-calculator-trigger';
  button.setAttribute('aria-expanded', 'false');
  button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8 7h8m-8 6h3m2 0h3m-8 4h3m2 0h3"/></svg><span>计算器</span>';
  let panel, question, disposed = false, loading = false;
  button.onclick = async () => {
    if (loading || disposed) return;
    loading = true;
    button.setAttribute('aria-busy', 'true');
    try {
      if (!panel) {
        const [{createCalculator}] = await Promise.all([import('./calculator.js'), loadStyles()]);
        if (disposed || !button.isConnected || button.disabled) return;
        panel = createCalculator(button, {scope});
        panel.mount(question);
      }
      panel.toggle();
    } catch {
      if (!disposed && button.isConnected) toast('暂时无法打开计算器，请重试');
    } finally {
      loading = false;
      button.removeAttribute('aria-busy');
    }
  };
  return {
    mount(tools, {number, place}) {
      question = {number, place};
      tools.append(button);
      panel?.mount(question);
    },
    destroy() {
      disposed = true;
      panel?.destroy();
      button.remove();
    }
  };
}
