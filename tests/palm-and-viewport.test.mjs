import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  PALM_CONTACT_PX,
  PEN_PALM_COOLDOWN_MS,
  resolvePenOnly,
  isPalmTouch,
  classifyInkPointerDown,
  shouldPreventCanvasTouchStart,
} from '../homework/ink-geometry.js';
import {
  isHardwareKeyEvent,
  isEditableElement,
  computeSafeViewport,
} from '../homework/phone-layout.js';
import { readNotabilityPrefs } from '../homework/writing-desk.js';

function withMockStorage(initial, fn) {
  const map = new Map(Object.entries(initial || {}));
  const prev = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: k => map.delete(k),
  };
  try {
    return fn();
  } finally {
    globalThis.localStorage = prev;
  }
}

test('readNotabilityPrefs defaults palm mode to auto and validates persisted modes', () => {
  withMockStorage({}, () => {
    assert.equal(readNotabilityPrefs().palm.mode, 'auto');
  });
  withMockStorage({ 'mike-notability-prefs-v1': JSON.stringify({ palm: { mode: 'pen-only' } }) }, () => {
    assert.equal(readNotabilityPrefs().palm.mode, 'pen-only');
  });
  withMockStorage({ 'mike-notability-prefs-v1': JSON.stringify({ palm: { mode: 'all' } }) }, () => {
    assert.equal(readNotabilityPrefs().palm.mode, 'all');
  });
  withMockStorage({ 'mike-notability-prefs-v1': JSON.stringify({ palm: { mode: 'invalid' } }) }, () => {
    assert.equal(readNotabilityPrefs().palm.mode, 'auto');
  });
});

test('resolvePenOnly honors auto/pen-only/all modes', () => {
  assert.equal(resolvePenOnly({ mode: 'pen-only', stylusDetected: false }), true);
  assert.equal(resolvePenOnly({ mode: 'all', stylusDetected: true }), false);
  assert.equal(resolvePenOnly({ mode: 'auto', stylusDetected: false }), false);
  assert.equal(resolvePenOnly({ mode: 'auto', stylusDetected: true }), true);
});

test('classifyInkPointerDown enforces pen priority, palm rejection, cooldown, and finger fallback', () => {
  const baseState = {
    active: null,
    activePointerType: '',
    penOnly: false,
    lastPenAt: 0,
    now: 1000,
    pinching: false,
    activeTouchCount: 0,
    pinchCooldownUntil: 0,
  };

  // Pre-stylus normal primary finger touch draws
  assert.deepEqual(
    classifyInkPointerDown({ pointerType: 'touch', isPrimary: true, width: 12, height: 12, button: 0 }, baseState),
    { action: 'draw', reason: 'touch' }
  );

  // Palm-sized touch ignored
  assert.deepEqual(
    classifyInkPointerDown({ pointerType: 'touch', isPrimary: true, width: PALM_CONTACT_PX, height: 12, button: 0 }, baseState),
    { action: 'ignore', reason: 'palm-size' }
  );
  assert.deepEqual(
    classifyInkPointerDown({ pointerType: 'touch', isPrimary: true, width: 12, height: 44, button: 0 }, baseState),
    { action: 'ignore', reason: 'palm-size' }
  );

  // Secondary finger/palm ignored
  assert.deepEqual(
    classifyInkPointerDown({ pointerType: 'touch', isPrimary: false, width: 10, height: 10, button: 0 }, baseState),
    { action: 'ignore', reason: 'secondary-touch' }
  );

  // Pen always draws even if isPrimary is omitted or false
  assert.deepEqual(
    classifyInkPointerDown({ pointerType: 'pen', isPrimary: false, width: 1, height: 1, button: 0 }, baseState),
    { action: 'draw', reason: 'pen' }
  );

  // Pen preempts in-flight touch stroke immediately
  assert.deepEqual(
    classifyInkPointerDown(
      { pointerType: 'pen', isPrimary: true, button: 0 },
      { ...baseState, active: 7, activePointerType: 'touch' }
    ),
    { action: 'preempt', reason: 'pen-priority' }
  );

  // Post-pen cooldown blocks touch even when penOnly is false
  assert.deepEqual(
    classifyInkPointerDown(
      { pointerType: 'touch', isPrimary: true, width: 10, height: 10, button: 0 },
      { ...baseState, lastPenAt: 1000, now: 1000 + PEN_PALM_COOLDOWN_MS - 1 }
    ),
    { action: 'ignore', reason: 'pen-cooldown' }
  );
  assert.deepEqual(
    classifyInkPointerDown(
      { pointerType: 'touch', isPrimary: true, width: 10, height: 10, button: 0 },
      { ...baseState, lastPenAt: 1000, now: 1000 + PEN_PALM_COOLDOWN_MS + 1 }
    ),
    { action: 'draw', reason: 'touch' }
  );

  // pen-only rejects touch completely while allowing pen and mouse
  const penOnlyState = { ...baseState, penOnly: true };
  assert.deepEqual(
    classifyInkPointerDown({ pointerType: 'touch', isPrimary: true, width: 10, height: 10, button: 0 }, penOnlyState),
    { action: 'ignore', reason: 'pen-only' }
  );
  assert.deepEqual(
    classifyInkPointerDown({ pointerType: 'pen', button: 0 }, penOnlyState),
    { action: 'draw', reason: 'pen' }
  );
  assert.deepEqual(
    classifyInkPointerDown({ pointerType: 'mouse', button: 0 }, penOnlyState),
    { action: 'draw', reason: 'mouse' }
  );
});

test('isPalmTouch and shouldPreventCanvasTouchStart protect canvas without blocking scroll in pen-only mode', () => {
  assert.equal(isPalmTouch({ pointerType: 'pen', width: 40, height: 40 }, { penOnly: true }), false);
  assert.equal(isPalmTouch({ pointerType: 'mouse', width: 40, height: 40 }, { penOnly: true }), false);
  assert.equal(isPalmTouch({ pointerType: 'touch', isPrimary: true, width: 10, height: 10 }, { penOnly: true }), true);
  assert.equal(isPalmTouch({ pointerType: 'touch', isPrimary: true, width: 32, height: 10 }, { penOnly: false }), true);
  assert.equal(isPalmTouch({ pointerType: 'touch', isPrimary: true, width: 12, height: 12 }, { penOnly: false, lastPenAt: 500, now: 800 }), true);
  assert.equal(isPalmTouch({ pointerType: 'touch', isPrimary: true, width: 12, height: 12 }, { penOnly: false, lastPenAt: 500, now: 1200 }), false);

  // In pen-only mode, single direct finger touch must stay scrollable, while stylus touch and 2-finger pinch are prevented
  assert.equal(shouldPreventCanvasTouchStart({ hasStylusTouch: false, mode: 'write', penOnly: true, touchCount: 1 }), false);
  assert.equal(shouldPreventCanvasTouchStart({ hasStylusTouch: true, mode: 'write', penOnly: true, touchCount: 1 }), true);
  assert.equal(shouldPreventCanvasTouchStart({ hasStylusTouch: false, mode: 'write', penOnly: true, touchCount: 2 }), true);
  assert.equal(shouldPreventCanvasTouchStart({ hasStylusTouch: false, mode: 'write', penOnly: false, touchCount: 1 }), true);
  assert.equal(shouldPreventCanvasTouchStart({ hasStylusTouch: false, mode: 'hand', penOnly: false, touchCount: 1 }), false);
});

test('isHardwareKeyEvent distinguishes physical/Bluetooth keyboards from touch IMEs', () => {
  for (const code of ['Space', 'Backspace', 'Enter', 'Tab', 'ArrowDown', 'ShiftLeft', 'MetaLeft']) {
    assert.equal(isHardwareKeyEvent({code, key:code}),false,code);
  }
  assert.equal(isHardwareKeyEvent({code:'KeyA',isComposing:true}),false);
  for (const code of ['KeyA','Digit1','Numpad1']) {
    assert.equal(isHardwareKeyEvent({ code, key: 'a', keyCode: 65 }), true, code);
  }
  assert.equal(isHardwareKeyEvent({ code: '', key: 'a', keyCode: 229 }), false);
  assert.equal(isHardwareKeyEvent({ code: 'KeyA', key: 'Unidentified', keyCode: 229 }), false);
  assert.equal(isHardwareKeyEvent({ code: '', key: 'Enter', keyCode: 13 }), false);
});

test('isEditableElement checks text inputs, textareas, contenteditable, and skips non-text inputs', () => {
  assert.equal(isEditableElement({ tagName: 'TEXTAREA', disabled: false, readOnly: false }), true);
  assert.equal(isEditableElement({ tagName: 'TEXTAREA', disabled: true, readOnly: false }), false);
  assert.equal(isEditableElement({ tagName: 'INPUT', type: 'text', disabled: false, readOnly: false }), true);
  assert.equal(isEditableElement({ tagName: 'INPUT', type: 'checkbox', disabled: false, readOnly: false }), false);
  assert.equal(isEditableElement({ tagName: 'INPUT', type: 'file', disabled: false, readOnly: false }), false);
  assert.equal(isEditableElement({ tagName: 'DIV', isContentEditable: true }), true);
  assert.equal(isEditableElement({ tagName: 'CANVAS' }), false);
});

test('computeSafeViewport eliminates phantom half-screen gaps on Bluetooth keyboards while preserving genuine soft keyboards', () => {
  // Unfocused with stuck half-screen visualViewport
  assert.deepEqual(
    computeSafeViewport({ innerHeight: 844, clientHeight: 844, viewportHeight: 420, viewportOffsetTop: 200, viewportScale: 1, editableFocused: false, hardwareKeyboard: false }),
    { fullHeight: 844, room: 844, inset: 0, offsetTop: 0, virtualKeyboardOpen: false }
  );

  // Focused + Bluetooth keyboard with phantom half-screen shrink
  assert.deepEqual(
    computeSafeViewport({ innerHeight: 844, clientHeight: 844, viewportHeight: 420, viewportOffsetTop: 220, viewportScale: 1, editableFocused: true, hardwareKeyboard: true }),
    { fullHeight: 844, room: 844, inset: 0, offsetTop: 0, virtualKeyboardOpen: false }
  );

  // Focused + Bluetooth keyboard with tiny 52px iPadOS QuickType shortcut bar
  assert.deepEqual(
    computeSafeViewport({ innerHeight: 844, clientHeight: 844, viewportHeight: 792, viewportOffsetTop: 0, viewportScale: 1, editableFocused: true, hardwareKeyboard: true }),
    { fullHeight: 844, room: 792, inset: 52, offsetTop: 0, virtualKeyboardOpen: false }
  );

  // Zero VK height alone does not rule out a real visual viewport resize
  assert.deepEqual(
    computeSafeViewport({ innerHeight: 844, clientHeight: 844, viewportHeight: 450, viewportOffsetTop: 0, viewportScale: 1, editableFocused: true, hardwareKeyboard: false, virtualKeyboardRectHeight: 0 }),
    { fullHeight: 844, room: 450, inset: 394, offsetTop: 0, virtualKeyboardOpen: true }
  );

  // Focused + genuine touch virtual keyboard still reports real inset and room
  assert.deepEqual(
    computeSafeViewport({ innerHeight: 844, clientHeight: 844, viewportHeight: 480, viewportOffsetTop: 0, viewportScale: 1, editableFocused: true, hardwareKeyboard: false }),
    { fullHeight: 844, room: 480, inset: 364, offsetTop: 0, virtualKeyboardOpen: true }
  );
});

test('HTML viewports use resizes-visual and FRQ CSS blocks whole-page selection on notebook surfaces', async () => {
  const root = new URL('../', import.meta.url);
  for (const file of ['homework/index.html', 'teacher/index.html', 'desk.html', 'desk-login.html']) {
    const html = await readFile(new URL(file, root), 'utf8');
    assert.match(html, /interactive-widget=resizes-visual/, file + ' must use interactive-widget=resizes-visual');
    assert.doesNotMatch(html, /interactive-widget=resizes-content/, file + ' must not use interactive-widget=resizes-content');
  }
  const css = await readFile(new URL('homework/frq-studio.css', root), 'utf8');
  assert.match(css, /\.ink-canvas[\s\S]*?-webkit-user-select\s*:\s*none/);
  assert.match(css, /\.ink-canvas[\s\S]*?-webkit-touch-callout\s*:\s*none/);
  assert.match(css, /\.writing-ink\s*:is\(textarea,input,\[contenteditable="true"\]\)[\s\S]*?user-select\s*:\s*text/);
});

test('visible keyboard evidence wins after a hardware switch and viewport pan',()=>{
  const vp={innerHeight:844,clientHeight:844,viewportHeight:500,editableFocused:true};
  for(const hardwareKeyboard of [true,false]){
    assert.equal(computeSafeViewport({...vp,hardwareKeyboard,virtualKeyboardRectHeight:344}).room,500);
    assert.equal(computeSafeViewport({...vp,viewportHeight:844,hardwareKeyboard,virtualKeyboardRectHeight:344}).room,500);
  }
  assert.deepEqual(computeSafeViewport({...vp,viewportOffsetTop:250}),
    {fullHeight:844,room:500,inset:94,offsetTop:250,virtualKeyboardOpen:true});
});

test('finger override allows large primary fingers but cannot displace a pen',()=>{
  const touch={pointerType:'touch',isPrimary:true,width:32,height:44};
  assert.equal(classifyInkPointerDown(touch,{allowFinger:true}).action,'draw');
  assert.equal(classifyInkPointerDown(touch,{allowFinger:true,activePointerType:'pen'}).action,'ignore');
  assert.equal(classifyInkPointerDown({...touch,isPrimary:false},{allowFinger:true}).action,'ignore');
});
