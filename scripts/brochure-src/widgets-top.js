
const closedRoots = new WeakMap();

export function getClosedRoot(host) {
  return host ? closedRoots.get(host) || null : null;
}

export function createClosedRoot(host, cssText, sharedSheet) {
  const shadow = host.attachShadow({ mode: 'closed' });
  closedRoots.set(host, shadow);
  if (sharedSheet && 'adoptedStyleSheets' in shadow) {
    shadow.adoptedStyleSheets = [sharedSheet];
  } else {
    const style = document.createElement('style');
    style.textContent = cssText;
    shadow.append(style);
  }
  return shadow;
}
