import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { detectRecommendedMode, readStoredDeviceMode, DEVICE_MODE_STORAGE_KEY } from '../homework/device-mode.js';
import { handdrawnIcon, BRAND_LOGO_SVG } from '../homework/handdrawn-icons.js';

function fakeEnv({ ua = '', platform = 'MacIntel', maxTouchPoints = 0, coarse = false, vw = 1440, vh = 900, sw = vw, sh = vh } = {}) {
  return {
    innerWidth: vw,
    innerHeight: vh,
    screen: { width: sw, height: sh },
    navigator: { userAgent: ua, platform, maxTouchPoints },
    matchMedia: query => ({ matches: query.includes('coarse') ? coarse : false }),
  };
}

test('detectRecommendedMode distinguishes phones, iPad desktop-class Safari, Split View, and half-screen laptops', () => {
  // 1. Standard iPhone portrait & landscape
  assert.equal(detectRecommendedMode(fakeEnv({
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
    platform: 'iPhone', maxTouchPoints: 5, coarse: true, vw: 390, vh: 844,
  })), 'phone');
  assert.equal(detectRecommendedMode(fakeEnv({
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148',
    platform: 'iPhone', maxTouchPoints: 5, coarse: true, vw: 844, vh: 390,
  })), 'phone');

  // 2. iPhone with Safari "Request Desktop Website" (reports MacIntel + touchPoints 5 + 980px viewport, physical screen 393x852)
  assert.equal(detectRecommendedMode(fakeEnv({
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15',
    platform: 'MacIntel', maxTouchPoints: 5, coarse: true, vw: 980, vh: 1680, sw: 393, sh: 852,
  })), 'phone');

  // 3. iPad Pro 11" default Safari (reports MacIntel + touchPoints 5, physical screen 820x1180)
  assert.equal(detectRecommendedMode(fakeEnv({
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15',
    platform: 'MacIntel', maxTouchPoints: 5, coarse: true, vw: 1180, vh: 820, sw: 1180, sh: 820,
  })), 'tablet');

  // 4. iPad Pro in narrow Split View (viewport 500x820, physical screen 820x1180) stays tablet
  assert.equal(detectRecommendedMode(fakeEnv({
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15',
    platform: 'MacIntel', maxTouchPoints: 5, coarse: true, vw: 500, vh: 820, sw: 820, sh: 1180,
  })), 'tablet');

  // 5. Android Tablet
  assert.equal(detectRecommendedMode(fakeEnv({
    ua: 'Mozilla/5.0 (Linux; Android 14; Pixel Tablet) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',
    platform: 'Linux armv8l', maxTouchPoints: 5, coarse: true, vw: 1280, vh: 800,
  })), 'tablet');

  // 6. MacBook / Windows Desktop full screen AND 680px half-screen next to Zoom
  assert.equal(detectRecommendedMode(fakeEnv({
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36',
    platform: 'MacIntel', maxTouchPoints: 0, coarse: false, vw: 1440, vh: 900,
  })), 'desktop');
  assert.equal(detectRecommendedMode(fakeEnv({
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36',
    platform: 'MacIntel', maxTouchPoints: 0, coarse: false, vw: 680, vh: 900, sw: 1440, sh: 900,
  })), 'desktop');
});

test('readStoredDeviceMode accepts only valid modes and tolerates blocked storage', () => {
  const mem = new Map();
  const store = { getItem: k => mem.get(k) };
  assert.equal(readStoredDeviceMode(store), null);
  for (const mode of ['phone', 'tablet', 'desktop']) {
    mem.set(DEVICE_MODE_STORAGE_KEY, mode);
    assert.equal(readStoredDeviceMode(store), mode);
  }
  mem.set(DEVICE_MODE_STORAGE_KEY, 'tv');
  assert.equal(readStoredDeviceMode(store), null);
  assert.equal(readStoredDeviceMode({ getItem() { throw new Error('SecurityError'); } }), null);
});

test('workspace source files remain 100% emoji-free and use 2D hand-drawn SVG marks', async () => {
  assert.ok(BRAND_LOGO_SVG.includes('<svg') && BRAND_LOGO_SVG.includes('#DCE6F1'));
  for (const key of ['phone', 'tablet', 'desktop', 'home', 'projector', 'book', 'layers', 'work', 'pen', 'pdf', 'image']) {
    const svg = handdrawnIcon(key);
    assert.ok(svg.startsWith('<svg ') && svg.endsWith('</svg>'), `Missing SVG for ${key}`);
  }
  for (const folder of ['homework', 'teacher']) {
    const dir = new URL(`../${folder}/`, import.meta.url);
    for (const name of await readdir(dir)) {
      if (!/\.(?:js|mjs|css|html)$/.test(name) || name.startsWith('html2canvas')) continue;
      const text = await readFile(new URL(name, dir), 'utf8');
      for (const ch of text) {
        const cp = ch.codePointAt(0);
        assert.ok(!(cp >= 0x1F000 && cp <= 0x1FAFF), `Found emoji U+${cp.toString(16)} in ${folder}/${name}`);
      }
    }
  }
});

test('device-mode stylesheet preserves the Grade Matrix (#lo-matrix) visual contract untouched', async () => {
  const raw = await readFile(new URL('../homework/device-mode.css', import.meta.url), 'utf8');
  const css = raw.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!/@import\b/i.test(css), 'device-mode.css must not use @import');
  assert.ok(!/#lo-matrix\b|\.lo-cell\b|\.lo-spark\b|\.lo-trend\b|\.lo-ap\b/.test(css),
    'device-mode.css must never alter #lo-matrix internal presentation');
});
