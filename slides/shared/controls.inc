      <span id="slideBadge"></span>
      <div class="jump-bar">
        <button type="button" class="jump-btn active" data-jump="0"><span class="t-en">Start</span><span class="t-zh">情境</span></button><button type="button" class="jump-btn" data-jump="2"><span class="t-en">Model</span><span class="t-zh">模型</span></button><button type="button" class="jump-btn" data-jump="{{lab}}"><span class="t-en">Lab</span><span class="t-zh">实验</span></button><button type="button" class="jump-btn" data-jump="{{practice}}"><span class="t-en">Practice</span><span class="t-zh">练习</span></button>
      </div>
    </div>
    <div class="hud-right controls">
      <button type="button" class="ctrl-btn" id="penBtn"><span class="t-en">Pen (D)</span><span class="t-zh">画笔 (D)</span></button>
      <button type="button" class="ctrl-btn" id="langBtn" aria-label="EN / ZH">EN / ZH<span class="key-tip"> (L)</span></button>
      <button type="button" class="ctrl-btn" id="themeBtn"><span class="t-en">Dark<span class="key-tip"> (T)</span></span><span class="t-zh">黑板<span class="key-tip"> (T)</span></span></button>
      <button type="button" class="ctrl-btn" id="fsBtn"><span class="t-en">Full (F)</span><span class="t-zh">全屏 (F)</span></button>
    </div>
  </header>

  <main id="stage"></main>
  <canvas id="penCanvas"></canvas>

  <footer class="dock">
    <button type="button" class="nav-btn" id="prevBtn"><span class="t-en">← Prev</span><span class="t-zh">← 上一步</span></button>
    <button type="button" class="nav-btn primary" id="nextBtn"><span class="t-en">Next Step →</span><span class="t-zh">下一步 →</span></button>
    <button id="partBtn" type="button" hidden></button>
    <div class="prog-track"><div id="progFill"></div></div>
    <span id="stepHint"></span>
  </footer>
</div>
