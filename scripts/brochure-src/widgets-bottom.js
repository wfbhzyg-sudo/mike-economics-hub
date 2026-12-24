import { mountPeriodicTablePane } from '../../homework/tool-periodic-table.js';
import { mountFormulaSheetPane } from '../../homework/tool-formula-sheets.js';
import { evaluateExpression } from '../../homework/calculator.js';
import { handdrawnIcon } from '../../homework/handdrawn-icons.js';
import { subjects } from '../../homework/subject-definitions.js';
import { scoreBand } from '../../homework/score-bands.js';
import { createClosedRoot } from './widgets-top.js';
import { prefersReducedMotion, clamp } from './motion-engine.js';

/* =====================================================================
   5. STICKY 4-BEAT WORKFLOW & REAL SUBJECT TOOLS (#workflow)
   ===================================================================== */
export function mountWorkflowStudio(host, cssText, sharedSheet) {
  if (!host) return null;
  const root = createClosedRoot(host, cssText, sharedSheet);

  let activeBeat = 0;
  let activeTool = 'periodic';
  let activeSheetSubject = 'chemistry';
  let calcGraphMode = false;
  let aiSample = 'clean';
  let activePin = 0;
  let voicePlaying = false;
  let selectedMistakes = new Set([0, 1, 2]);
  let mistakeMode = 'pdf';

  const wrap = document.createElement('div');
  wrap.className = 'wf-root';
  root.append(wrap);

  wrap.innerHTML = `
    <div class="wf-tabs" role="tablist" aria-label="电子作业四拍闭环">
      <button type="button" class="wf-tab active" data-beat="0" role="tab" aria-selected="true">${handdrawnIcon('tablet')} 1. 手写作答与真工具</button>
      <button type="button" class="wf-tab" data-beat="1" role="tab" aria-selected="false">${handdrawnIcon('layers')} 2. 双模 AI 安全初批</button>
      <button type="button" class="wf-tab" data-beat="2" role="tab" aria-selected="false">${handdrawnIcon('pen')} 3. 同页勾叉与语音批注</button>
      <button type="button" class="wf-tab" data-beat="3" role="tab" aria-selected="false">${handdrawnIcon('pdf')} 4. PDF 错题册与同伴</button>
    </div>

    <div class="wf-stage-stack">
    <!-- BEAT 0: Real Handwriting Canvas + Real Homework Subject Tools -->
    <div class="wf-panel active" data-panel="0">
      <div class="wf-card">
        <div class="wf-card-head">
          <span>${handdrawnIcon('pen')} FRQ 手写作答画布（直接在下方网格手绘曲线）</span>
          <span class="demo-badge">${handdrawnIcon('palmLock')} 防手掌误触</span>
        </div>
        <div class="wf-card-body">
          <div class="frq-toolbar">
            <button type="button" class="ink-tool active" data-ink="#1d4ed8">深蓝钢笔</button>
            <button type="button" class="ink-tool" data-ink="#c2410c">赤陶位移笔</button>
            <button type="button" class="ink-tool" data-ink="rgba(250,204,21,0.45)">荧光高亮</button>
            <button type="button" class="ink-tool" data-frq-undo>撤销</button>
            <button type="button" class="ink-tool" data-frq-preset>重绘标准均衡图</button>
            <button type="button" class="ink-tool" data-frq-clear>清空</button>
          </div>
          <div class="frq-pad-wrap">
            <canvas width="500" height="256" data-frq-canvas></canvas>
            <span class="palm-pill">连笔增量保存 · 蓝牙键盘视口保护</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;min-height:20px;font-size:12px;color:#526273;flex-wrap:wrap;gap:6px">
            <span>同时支持：选择题排除删除线 · 语音口述 FRQ · 拍照与 PDF 20 页混合交卷</span>
            <strong data-tool-toast style="color:#1d4ed8"></strong>
          </div>
        </div>
      </div>

      <div class="wf-card">
        <div class="wf-card-head">
          <span>${handdrawnIcon('toolbox')} 一页通原生考场学科工具箱（真实组件直装）</span>
          <span class="demo-badge">点「送入速算」跨工具联动</span>
        </div>
        <div class="wf-card-body">
          <div class="stw-tabs" role="tablist" aria-label="切换真实学科工具">
            <button type="button" class="stw-tab active" data-stw="periodic">${handdrawnIcon('periodicTable')} 118 元素周期表</button>
            <button type="button" class="stw-tab" data-stw="formula">${handdrawnIcon('formulaSheet')} 官方公式常数表</button>
            <button type="button" class="stw-tab" data-stw="calc">${handdrawnIcon('sciCalc')} 分步速算 &amp; 图像</button>
            <button type="button" class="stw-tab" data-stw="pdf">${handdrawnIcon('pdf')} PDF 题纸定位</button>
          </div>

          <div class="stw-stack">
          <div class="stw-pane active" data-stw-pane="periodic"></div>

          <div class="stw-pane" data-stw-pane="formula" inert>
            <div class="fs-subject-bar" role="group" aria-label="切换公式表学科">
              <button type="button" class="fs-subj-pill active" data-fs-subj="chemistry">AP 化学</button>
              <button type="button" class="fs-subj-pill" data-fs-subj="physics-1">AP 物理 1</button>
              <button type="button" class="fs-subj-pill" data-fs-subj="physics-c-em">AP 物理 C 电磁</button>
            </div>
            <div class="fs-host" data-fs-mount></div>
          </div>

          <div class="stw-pane" data-stw-pane="calc" inert>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-size:12px;font-weight:600;color:#334e63">支持科学记数法（如 6.022e23*0.5）与分步记录</span>
              <button type="button" class="fs-subj-pill" data-toggle-cg50>切换 CG50 函数图像</button>
            </div>
            <div class="calc-wrap" data-calc-basic>
              <div class="calc-left">
                <div class="calc-input-row">
                  <input type="text" data-calc-in value="(98.076 * 0.25) / 2" aria-label="输入四则或科学记数算式" />
                  <button type="button" class="calc-eq-btn" data-calc-go>=</button>
                </div>
                <div class="calc-pad" data-calc-pad></div>
              </div>
              <div class="calc-right" data-calc-hist></div>
            </div>
            <div data-calc-graph hidden style="background:#071426;border-radius:12px;padding:12px;color:#e2e8f0;flex:1">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:12px;margin-bottom:6px">
                <strong style="color:#93c5fd">CG50 Pro Max 函数交点求解</strong>
                <span class="tabular">Y1 = 10+0.5X · Y2 = 52−0.5X → X=42, Y=31</span>
              </div>
              <svg viewBox="0 0 420 175" style="width:100%;height:auto">
                <path d="M36 14V152H396" stroke="rgba(255,255,255,0.4)" fill="none"/>
                <path d="M46 138L362 34" stroke="#60a5fa" stroke-width="2.4" fill="none"/>
                <path d="M46 34L362 138" stroke="#6ee7b7" stroke-width="2.4" fill="none"/>
                <line x1="204" y1="14" x2="204" y2="152" stroke="#f59e0b" stroke-dasharray="4 3"/>
                <circle cx="204" cy="86" r="5" fill="#f59e0b"/>
                <text x="212" y="80" fill="#fde68a" font-size="11.5" font-weight="700">ROOT / ISCT (42, 31)</text>
              </svg>
            </div>
          </div>

          <div class="stw-pane" data-stw-pane="pdf" inert>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div style="display:flex;gap:5px">
                <button type="button" class="fs-subj-pill active" data-pdf-q="1">跳至 Q1 (P.2)</button>
                <button type="button" class="fs-subj-pill" data-pdf-q="2">跳至 Q2 (P.5)</button>
                <button type="button" class="fs-subj-pill" data-pdf-q="3">跳至 Q3 (P.8)</button>
              </div>
              <span style="font-size:12px;color:#475569" class="tabular" data-pdf-meta>缩放 125% · 已保存账号阅读位置</span>
            </div>
            <div class="a4-sheet" style="flex:1;justify-content:center" data-pdf-sheet>
              <div class="a4-head"><span>2026 AP Microeconomics Free-Response Booklet</span><span class="tabular" data-pdf-page>Page 2 of 12</span></div>
              <p style="margin:4px 0;font-size:13px;color:#1e293b;line-height:1.6" data-pdf-text>
                <b>Question 1 (10 points):</b> Assume a perfectly competitive constant-cost industry is initially in long-run equilibrium. Draw side-by-side graphs for the <mark style="background:#fef08a;padding:0 3px">market and a representative firm</mark>…
              </p>
              <small style="color:#64748b">原生按需加载 PDF.js · 支持 65%–400% 双指缩放、文字层检索与整卷离线导出</small>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>

    <!-- BEAT 1: Dual-Mode AI Safe Grading -->
    <div class="wf-panel" data-panel="1" inert>
      <div class="wf-card">
        <div class="wf-card-head">
          <span>本地 Mac (Ollama) + 云端 (DeepSeek) 双轨批改引擎</span>
          <span class="demo-badge">AES-256-GCM 密钥保护</span>
        </div>
        <div class="wf-card-body">
          <p style="margin:0;font-size:14px;color:#334155;line-height:1.65">
            教师上传私密评分标准后，Mac 本地视觉模型或云端服务按题号、分值与图像证据逐项核验。<b>绝不因字迹潦草、阴影反光或超长截断而静默误判零分</b>——任何存疑样本自动进入教师人工复核队列。
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="ink-tool active" data-ai-sample="clean">样本 A：标准清晰手写卷</button>
            <button type="button" class="ink-tool" data-ai-sample="blur">样本 B：局部涂改/反光卷（安全转人工）</button>
          </div>
          <div class="wf-meta-grid tabular">
            <div><small style="display:block;color:#64748b">设备租约与续租</small><b>120s / 30s 心跳</b></div>
            <div><small style="display:block;color:#64748b">答案原件隔离</small><b>全程服务端私密</b></div>
            <div><small style="display:block;color:#64748b">离线容错队列</small><b>断网重排最多 3 次</b></div>
          </div>
        </div>
      </div>

      <div class="wf-card">
        <div class="wf-card-head">
          <span data-ai-title>评分点逐项证据核验 · 样本 A</span>
          <span class="demo-badge" data-ai-status>初批通过 · 待教师确认发布</span>
        </div>
        <div class="wf-card-body ai-sample-switch" data-ai-list></div>
      </div>
    </div>

    <!-- BEAT 2: Inline Pin Feedback & Teacher Voice Note -->
    <div class="wf-panel" data-panel="2" inert>
      <div class="wf-card">
        <div class="wf-card-head">
          <span>学生原卷同页逐点勾叉（点击卷面圆点切换评语）</span>
          <span class="demo-badge">首次 3.0 / 4 · 订正补回 +0.5</span>
        </div>
        <div class="wf-card-body">
          <div class="paper-review-stage">
            <div class="review-row">
              <p><b>(a)</b> 正常品收入增加使需求曲线从 D₀ 向右平移至 D₁，均衡产量 Q* 上升。</p>
              <button type="button" class="pin-dot rb-ok active" data-pin="0" aria-label="批注 1">✓</button>
            </div>
            <div class="review-row">
              <p><b>(b)</b> 若政府设定最高限价 Pc 低于新均衡价格，消费者剩余一定全部增加且无效率损失。</p>
              <button type="button" class="pin-dot rb-err" data-pin="1" aria-label="批注 2">×</button>
            </div>
            <div class="review-row">
              <p><b>(c)</b> 图中已标出短缺区间 Qd − Qs，但纵轴漏标价格符号 Pc。</p>
              <button type="button" class="pin-dot rb-warn" data-pin="2" aria-label="批注 3">!</button>
            </div>
          </div>
          <div class="voice-bar" data-voice-bar>
            <button type="button" class="ink-tool active" data-voice-toggle>试听教师语音批注</button>
            <span class="wave-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
            <span class="tabular" data-voice-time>0:15 · 点击播放</span>
          </div>
        </div>
      </div>

      <div class="wf-card">
        <div class="wf-card-head">
          <span>右侧同步批注详情与版本回溯</span>
          <span class="demo-badge">保留历史题纸快照</span>
        </div>
        <div class="wf-card-body" data-pin-detail></div>
      </div>
    </div>

    <!-- BEAT 3: Printable A4 Mistake Book & Peer Solutions -->
    <div class="wf-panel" data-panel="3" inert>
      <div class="wf-card">
        <div class="wf-card-head">
          <span>按 Topic 勾选生成错题册 &amp; 首答正确率筛难题</span>
          <div style="display:flex;gap:5px">
            <button type="button" class="fs-subj-pill active" data-m-mode="pdf">PDF 错题册</button>
            <button type="button" class="fs-subj-pill" data-m-mode="peer">同伴思路审核</button>
          </div>
        </div>
        <div class="wf-card-body" data-mistake-left></div>
      </div>

      <div class="wf-card">
        <div class="wf-card-head">
          <span data-mistake-rtitle>A4 整卷打印预览（写完拍照交回核验题签）</span>
          <span class="demo-badge tabular" data-mistake-count>已选 3 / 30 题</span>
        </div>
        <div class="wf-card-body" data-mistake-right></div>
      </div>
    </div>
    </div>

    <div class="wf-progress" aria-hidden="true"><i data-wf-bar style="width:25%"></i></div>
  `;

  const toastEl = wrap.querySelector('[data-tool-toast]');
  function showToolToast(msg) {
    toastEl.textContent = msg;
    setTimeout(() => {
      if (toastEl.textContent === msg) toastEl.textContent = '';
    }, 3200);
  }

  // 1) Mount REAL FRQ Drawing Canvas
  const fCanvas = wrap.querySelector('[data-frq-canvas]');
  const fCtx = fCanvas.getContext('2d');
  let inkColor = '#1d4ed8';
  let userStrokes = [];
  let activeStroke = null;

  function drawFrqPaper(includePreset = true) {
    const w = fCanvas.width;
    const h = fCanvas.height;
    fCtx.clearRect(0, 0, w, h);

    // Subtle coordinate grid
    fCtx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    fCtx.lineWidth = 1;
    for (let x = 24; x < w; x += 24) { fCtx.beginPath(); fCtx.moveTo(x, 0); fCtx.lineTo(x, h); fCtx.stroke(); }
    for (let y = 24; y < h; y += 24) { fCtx.beginPath(); fCtx.moveTo(0, y); fCtx.lineTo(w, y); fCtx.stroke(); }

    // Axes
    fCtx.strokeStyle = '#0f172a';
    fCtx.lineWidth = 2;
    fCtx.beginPath();
    fCtx.moveTo(58, 22);
    fCtx.lineTo(58, 222);
    fCtx.lineTo(446, 222);
    fCtx.stroke();
    fCtx.fillStyle = '#0f172a';
    fCtx.font = '600 13px system-ui, sans-serif';
    fCtx.fillText('Price (P)', 12, 20);
    fCtx.fillText('Quantity (Q)', 378, 244);

    if (includePreset) {
      // Supply
      fCtx.strokeStyle = '#334155';
      fCtx.lineWidth = 2.4;
      fCtx.beginPath(); fCtx.moveTo(86, 202); fCtx.lineTo(368, 46); fCtx.stroke();
      fCtx.fillText('S = MC', 374, 48);

      // D0 & shifted D1
      fCtx.strokeStyle = '#1d4ed8';
      fCtx.beginPath(); fCtx.moveTo(86, 48); fCtx.lineTo(356, 202); fCtx.stroke();
      fCtx.fillText('D₀', 362, 206);

      fCtx.strokeStyle = '#c2410c';
      fCtx.setLineDash([6, 4]);
      fCtx.beginPath(); fCtx.moveTo(146, 42); fCtx.lineTo(414, 196); fCtx.stroke();
      fCtx.setLineDash([]);
      fCtx.fillStyle = '#c2410c';
      fCtx.fillText('D₁', 418, 198);
    }

    for (const s of userStrokes) {
      if (s.pts.length < 2) continue;
      fCtx.strokeStyle = s.color;
      fCtx.lineWidth = s.color.startsWith('rgba') ? 10 : 2.8;
      fCtx.lineCap = 'round';
      fCtx.lineJoin = 'round';
      fCtx.beginPath();
      s.pts.forEach(([x, y], i) => (i === 0 ? fCtx.moveTo(x, y) : fCtx.lineTo(x, y)));
      fCtx.stroke();
    }
  }
  let showPreset = true;
  drawFrqPaper(showPreset);

  function canvasCoords(e) {
    const r = fCanvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * fCanvas.width, ((e.clientY - r.top) / r.height) * fCanvas.height];
  }
  fCanvas.addEventListener('pointerdown', (e) => {
    activeStroke = { color: inkColor, pts: [canvasCoords(e)] };
    userStrokes.push(activeStroke);
    fCanvas.setPointerCapture(e.pointerId);
  });
  fCanvas.addEventListener('pointermove', (e) => {
    if (!activeStroke) return;
    activeStroke.pts.push(canvasCoords(e));
    drawFrqPaper(showPreset);
  });
  fCanvas.addEventListener('pointerup', () => (activeStroke = null));
  fCanvas.addEventListener('pointercancel', () => (activeStroke = null));

  // 2) Mount REAL Calculator (`evaluateExpression` from homework/calculator.js)
  const calcIn = wrap.querySelector('[data-calc-in]');
  const calcPad = wrap.querySelector('[data-calc-pad]');
  const calcHist = wrap.querySelector('[data-calc-hist]');
  const historyRows = [];

  function runCalc() {
    const expr = calcIn.value.trim();
    if (!expr) return;
    try {
      const res = evaluateExpression(expr);
      historyRows.unshift({ expr, ...res });
      renderCalcHistory();
      showToolToast(`计算完成：${expr} = ${res.value}`);
    } catch (err) {
      showToolToast(err.message);
    }
  }

  function renderCalcHistory() {
    calcHist.innerHTML = historyRows
      .slice(0, 6)
      .map(
        (r) => `
      <button type="button" class="calc-hist-item tabular" data-reuse="${r.expr.replaceAll('"', '&quot;')}">
        <span>${r.expr}</span><strong>= ${r.value}</strong>
        <div class="calc-hist-steps">${r.steps.map((s) => `<span>${s}</span>`).join('')}</div>
      </button>`,
      )
      .join('');
  }

  const keys = ['(', ')', '%', '⌫', 'AC', '7', '8', '9', '×', '÷', '4', '5', '6', '+', '−', '1', '2', '3', '0', '.'];
  calcPad.innerHTML = keys
    .map((k) => `<button type="button" class="${/[()×÷+−%AC⌫]/.test(k) ? 'op' : ''}" data-ckey="${k}">${k}</button>`)
    .join('');

  runCalc();

  function sendValueToCalculator(val) {
    switchToolTab('calc');
    if (calcGraphMode) {
      calcGraphMode = false;
      wrap.querySelector('[data-calc-basic]').hidden = false;
      wrap.querySelector('[data-calc-graph]').hidden = true;
    }
    const cur = calcIn.value.trim();
    calcIn.value = cur && /[\d)]$/.test(cur) ? `${cur} * ${val}` : String(val);
    runCalc();
  }

  // 3) Mount REAL 118-Element Periodic Table (`mountPeriodicTablePane` from homework/tool-periodic-table.js)
  mountPeriodicTablePane(wrap.querySelector('[data-stw-pane="periodic"]'), {
    mode: 'practice',
    toast: showToolToast,
    onSendToCalc: sendValueToCalculator,
  });

  // 4) Mount REAL Official Formula Sheets (`mountFormulaSheet` from homework/tool-formula-sheets.js)
  const fsMount = wrap.querySelector('[data-fs-mount]');
  function reloadFormulaSheet(sheetId) {
    activeSheetSubject = sheetId;
    mountFormulaSheetPane(fsMount, {
      sheetId,
      toast: showToolToast,
      onSendToCalc: sendValueToCalculator,
    });
  }
  reloadFormulaSheet(activeSheetSubject);

  function switchToolTab(id) {
    activeTool = id;
    wrap.querySelectorAll('[data-stw]').forEach((b) => b.classList.toggle('active', b.dataset.stw === id));
    wrap.querySelectorAll('[data-stw-pane]').forEach((p) => {
      const on = p.dataset.stwPane === id;
      p.classList.toggle('active', on);
      p.inert = !on;
    });
  }

  // Beat 1 AI Sample Renderer
  function renderAiSample() {
    const clean = aiSample === 'clean';
    wrap.querySelector('[data-ai-title]').textContent = clean ? '评分点逐项证据核验 · 样本 A（清晰手写卷）' : '安全边界拦截 · 样本 B（局部涂改/反光卷）';
    wrap.querySelector('[data-ai-status]').textContent = clean ? '3/3 证据对齐 · 待教师一键发布' : '已拦截自动判分 · 转入教师人工复核';
    const items = clean
      ? [
          ['ok', '✓', '1. 正确标注 P/Q 坐标轴与初始均衡 E₀', '视觉定位：左上象限 · 置信度 0.98', '1 / 1'],
          ['ok', '✓', '2. 画出需求曲线向右平移 D₀ → D₁', '视觉定位：赤陶虚线箭头 · 置信度 0.96', '1 / 1'],
          ['ok', '✓', '3. 完整说明短缺推动均衡价格上升', '文字层因果链完整 · 置信度 0.95', '1 / 1'],
        ]
      : [
          ['ok', '✓', '1. 正确标注 P/Q 坐标轴与供给曲线 S', '视觉定位：主坐标系 · 置信度 0.94', '1 / 1'],
          ['warn', '!', '2. 曲线平移方向存在双线涂改痕迹', '保守边界触发：禁止猜测学生意图，交由教师裁定', '转人工'],
          ['warn', '!', '3. 右下角推导文字受台灯反光遮挡', '未静默判 0 分 · 已在教师复核台高亮原图切片', '转人工'],
        ];
    wrap.querySelector('[data-ai-list]').innerHTML = items
      .map(
        ([kind, sym, title, sub, score]) => `
      <div class="rubric-card">
        <span class="rubric-badge rb-${kind}">${sym}</span>
        <div style="flex:1"><b style="display:block;font-size:13.5px;color:#0f2338">${title}</b><small style="color:#5b6b7c;font-size:12px">${sub}</small></div>
        <strong class="tabular" style="font-size:13px;color:${kind === 'ok' ? '#15803d' : '#b45309'}">${score}</strong>
      </div>`,
      )
      .join('');
  }
  renderAiSample();

  // Beat 2 Pin Feedback Renderer
  const pinDetails = [
    {
      badge: '✓ 第 (a) 问 · 得分 +1.0',
      color: '#15803d',
      body: '准确区分了“外生收入变化导致整条需求曲线右移”与“沿供给曲线向上移动”，逻辑链条非常规范。',
      meta: '关联考点：AP Micro 2.1 Demand · 对应语音评语 0:00–0:05',
    },
    {
      badge: '× 第 (b) 问 · 失分 0 / 1（可订正补回 +0.5）',
      color: '#b91c1c',
      body: '有效最高限价使成交量萎缩至 Qs，原本能买到商品的部分消费者被迫退出市场，因此会产生三角形无谓损失 (DWL)，并非全部增加。',
      meta: '已自动加入你的「Unit 2 待订正清单」· 支持提交推理验收补分',
    },
    {
      badge: '! 第 (c) 问 · 绘图规范提醒',
      color: '#b45309',
      body: '短缺区间标注正确（+1.0），但请务必在纵轴写出限价符号 Pc，AP 阅卷对漏标轴值扣分严格。',
      meta: '关联技能：技能 4 绘图规范 (Graphing and Visuals)',
    },
  ];
  function renderPinDetail() {
    const p = pinDetails[activePin];
    wrap.querySelector('[data-pin-detail]').innerHTML = `
      <div style="padding:14px;border-radius:12px;background:#f7f5ef;border:1px solid rgba(16,32,51,0.1)">
        <strong style="color:${p.color};font-size:14.5px;display:block;margin-bottom:6px">${p.badge}</strong>
        <p style="margin:0 0 10px;font-size:13.5px;line-height:1.65;color:#1e293b">${p.body}</p>
        <small style="color:#64748b;font-size:12px">${p.meta}</small>
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:auto" class="tabular">
        <div style="padding:11px;border-radius:10px;background:#f3f6fa"><small style="display:block;color:#64748b;font-size:11.5px">首次正式得分（永久保留）</small><strong style="font-size:18px;color:#0b1f3a">3.0 / 4.0</strong></div>
        <div style="padding:11px;border-radius:10px;background:#ecfdf5"><small style="display:block;color:#047857;font-size:11.5px">订正验收补分（独立核算）</small><strong style="font-size:18px;color:#065f46">+0.5 分</strong></div>
      </div>
    `;
  }
  renderPinDetail();

  // Beat 3 Mistake Book & Peer Solutions Renderer
  const mistakeBank = [
    { topic: 'Unit 2.3', title: '中点法需求价格弹性与总收益方向判断', rate: '首答正确率 34%' },
    { topic: 'Unit 2.8', title: '从量税 (Per-Unit Tax) 税负归宿与 DWL 面积计算', rate: '首答正确率 28%' },
    { topic: 'Unit 3.5', title: '短期亏损但 P > AVC 时的继续生产条件', rate: '首答正确率 19%' },
    { topic: 'Unit 4.2', title: '单一定价垄断厂商 MR=MC 产量与需求线定价', rate: '首答正确率 41%' },
  ];

  function renderMistakeSection() {
    const left = wrap.querySelector('[data-mistake-left]');
    const right = wrap.querySelector('[data-mistake-right]');
    const countEl = wrap.querySelector('[data-mistake-count]');
    const rTitle = wrap.querySelector('[data-mistake-rtitle]');

    if (mistakeMode === 'pdf') {
      rTitle.textContent = 'A4 整卷打印预览（写完拍照交回核验题签）';
      countEl.textContent = `已选 ${selectedMistakes.size} / 30 题`;
      left.innerHTML = `
        <p style="margin:0;font-size:13px;color:#475569">勾选错题或按全班首答正确率（&lt;20% / &lt;40%）筛选高频失分题：</p>
        ${mistakeBank
          .map(
            (m, i) => `
          <button type="button" class="btask" data-toggle-m="${i}" style="background:${selectedMistakes.has(i) ? '#e8eff7' : '#f6f4ee'}">
            <span style="font-weight:700;color:#2563eb">${selectedMistakes.has(i) ? '☑' : '☐'}</span>
            <div class="btask-info"><b>${m.topic} · ${m.title}</b><small>${m.rate}</small></div>
          </button>`,
          )
          .join('')}
      `;
      const picked = mistakeBank.filter((_, i) => selectedMistakes.has(i));
      right.innerHTML = `
        <div class="a4-sheet">
          <div class="a4-head"><span>AP 一页通 · 个人定制纸笔错题册</span><span class="tabular">题签核验码 #M206</span></div>
          ${
            picked.length
              ? picked
                  .map(
                    (m, idx) => `
                <div class="a4-q-item">
                  <span><b>第 ${idx + 1} 题 [${m.topic}]</b> ${m.title}</span>
                  <small class="tabular" style="color:#b45309;white-space:nowrap">${m.rate}</small>
                </div>`,
                  )
                  .join('')
              : '<p style="font-size:12.5px;color:#64748b;margin:12px 0">请在左侧至少勾选 1 道错题以生成排版预览。</p>'
          }
          <small style="color:#526273;margin-top:4px">导出标准 PDF 打印重做 → 拍照上传至「我的错题册」→ 教师同屏对照验收并计入补分</small>
        </div>
      `;
    } else {
      rTitle.textContent = '同班同伴思路交流（经 AI 审核后对本班可见）';
      countEl.textContent = '防抄袭机制：须先提交本人尝试';
      left.innerHTML = `
        <div style="padding:13px;border-radius:12px;background:#f6f4ee;font-size:13px;line-height:1.65;color:#1e293b">
          <b>审核与开放机制：</b><br/>
          1. 仅在教师开启交流的作业中开放，且学生必须先保存本人作答尝试；<br/>
          2. 同学提交的推导文字先经 DeepSeek 审核学术规范（过滤纯报答案或无关内容）后才向同班展示；<br/>
          3. 被退回的思路可修改重提。
        </div>
      `;
      right.innerHTML = `
        <div class="a4-sheet">
          <div class="a4-head"><span>微观一班 · Unit 2.8 税负归宿同伴解法</span><span style="color:#15803d">✓ 审核通过</span></div>
          <p style="margin:4px 0;font-size:13px;line-height:1.6;color:#1e293b">
            <b>林同学的推导捷径：</b>不用死记哪方承担更多，直接比较斜率绝对值——谁的曲线更陡（更缺乏弹性，走投无路），谁就承担更大比例的税负矩形面积！
          </p>
          <small style="color:#64748b">同班 14 位同学标记「有启发」 · 教师已置顶该思路</small>
        </div>
      `;
    }
  }
  renderMistakeSection();

  let manualLockUntil = 0;

  function setBeat(idx) {
    const next = clamp(idx, 0, 3);
    if (next === activeBeat) return;
    activeBeat = next;
    wrap.querySelectorAll('[data-beat]').forEach((b, i) => {
      const on = i === next;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    wrap.querySelectorAll('[data-panel]').forEach((p, i) => {
      const on = i === next;
      p.classList.toggle('active', on);
      p.inert = !on;
    });
    wrap.querySelector('[data-wf-bar]').style.width = `${(next + 1) * 25}%`;
  }

  wrap.addEventListener('click', (e) => {
    const beatBtn = e.target.closest('[data-beat]');
    if (beatBtn) {
      const b = Number(beatBtn.dataset.beat);
      setBeat(b);
      const stage = document.querySelector('[data-scroll-stage="workflow"]');
      if (stage && window.innerWidth > 920 && window.innerHeight > 790 && !prefersReducedMotion()) {
        manualLockUntil = performance.now() + 720;
        const rect = stage.getBoundingClientRect();
        const scrollable = Math.max(0, rect.height - window.innerHeight);
        const anchors = [0.06, 0.375, 0.625, 0.9];
        window.scrollTo({ top: window.scrollY + rect.top + anchors[b] * scrollable, behavior: 'smooth' });
      }
      return;
    }
    const inkBtn = e.target.closest('[data-ink]');
    if (inkBtn) {
      inkColor = inkBtn.dataset.ink;
      wrap.querySelectorAll('[data-ink]').forEach((b) => b.classList.toggle('active', b === inkBtn));
      return;
    }
    if (e.target.closest('[data-frq-undo]')) {
      userStrokes.pop();
      drawFrqPaper(showPreset);
      return;
    }
    if (e.target.closest('[data-frq-clear]')) {
      userStrokes = [];
      showPreset = false;
      drawFrqPaper(false);
      return;
    }
    if (e.target.closest('[data-frq-preset]')) {
      showPreset = true;
      drawFrqPaper(true);
      return;
    }
    const stwBtn = e.target.closest('[data-stw]');
    if (stwBtn) {
      switchToolTab(stwBtn.dataset.stw);
      return;
    }
    const fsSubj = e.target.closest('[data-fs-subj]');
    if (fsSubj) {
      wrap.querySelectorAll('[data-fs-subj]').forEach((b) => b.classList.toggle('active', b === fsSubj));
      reloadFormulaSheet(fsSubj.dataset.fsSubj);
      return;
    }
    if (e.target.closest('[data-calc-go]')) {
      runCalc();
      return;
    }
    const ckey = e.target.closest('[data-ckey]');
    if (ckey) {
      const k = ckey.dataset.ckey;
      if (k === 'AC') calcIn.value = '';
      else if (k === '⌫') calcIn.value = calcIn.value.slice(0, -1);
      else calcIn.value += k;
      return;
    }
    const reuse = e.target.closest('[data-reuse]');
    if (reuse) {
      calcIn.value = reuse.dataset.reuse;
      return;
    }
    if (e.target.closest('[data-toggle-cg50]')) {
      calcGraphMode = !calcGraphMode;
      wrap.querySelector('[data-calc-basic]').hidden = calcGraphMode;
      wrap.querySelector('[data-calc-graph]').hidden = !calcGraphMode;
      e.target.closest('[data-toggle-cg50]').textContent = calcGraphMode ? '返回四则分步速算' : '切换 CG50 函数图像';
      return;
    }
    const pdfQ = e.target.closest('[data-pdf-q]');
    if (pdfQ) {
      wrap.querySelectorAll('[data-pdf-q]').forEach((b) => b.classList.toggle('active', b === pdfQ));
      const pages = {
        1: ['Page 2 of 12', '<b>Question 1 (10 points):</b> Assume a perfectly competitive constant-cost industry is initially in long-run equilibrium. Draw side-by-side graphs for the <mark style="background:#fef08a;padding:0 3px">market and a representative firm</mark>…'],
        2: ['Page 5 of 12', '<b>Question 2 (5 points):</b> Use the table of marginal utility per dollar for Goods X and Y to determine the <mark style="background:#fef08a;padding:0 3px">utility-maximizing bundle</mark> given a $26 budget constraint…'],
        3: ['Page 8 of 12', '<b>Question 3 (5 points):</b> The payoff matrix below shows strategies for two oligopoly airlines. Identify any <mark style="background:#fef08a;padding:0 3px">dominant strategies and Nash equilibrium</mark>…'],
      };
      const [pg, txt] = pages[pdfQ.dataset.pdfQ];
      wrap.querySelector('[data-pdf-page]').textContent = pg;
      wrap.querySelector('[data-pdf-text]').innerHTML = txt;
      return;
    }
    const aiBtn = e.target.closest('[data-ai-sample]');
    if (aiBtn) {
      aiSample = aiBtn.dataset.aiSample;
      wrap.querySelectorAll('[data-ai-sample]').forEach((b) => b.classList.toggle('active', b === aiBtn));
      renderAiSample();
      return;
    }
    const pinBtn = e.target.closest('[data-pin]');
    if (pinBtn) {
      activePin = Number(pinBtn.dataset.pin);
      wrap.querySelectorAll('[data-pin]').forEach((b, i) => b.classList.toggle('active', i === activePin));
      renderPinDetail();
      return;
    }
    if (e.target.closest('[data-voice-toggle]')) {
      voicePlaying = !voicePlaying;
      const bar = wrap.querySelector('[data-voice-bar]');
      bar.classList.toggle('playing', voicePlaying);
      wrap.querySelector('[data-voice-time]').textContent = voicePlaying ? '正在播放：注意区分有效限价下的无谓损失三角形…' : '0:15 · 点击播放';
      return;
    }
    const toggleM = e.target.closest('[data-toggle-m]');
    if (toggleM) {
      const idx = Number(toggleM.dataset.toggleM);
      if (selectedMistakes.has(idx)) selectedMistakes.delete(idx);
      else selectedMistakes.add(idx);
      renderMistakeSection();
      return;
    }
    const mMode = e.target.closest('[data-m-mode]');
    if (mMode) {
      mistakeMode = mMode.dataset.mMode;
      wrap.querySelectorAll('[data-m-mode]').forEach((b) => b.classList.toggle('active', b === mMode));
      renderMistakeSection();
    }
  });

  calcIn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCalc();
    }
  });

  return {
    syncProgress(p) {
      if (window.innerWidth <= 920 || window.innerHeight <= 790 || prefersReducedMotion()) return;
      if (performance.now() < manualLockUntil) return;
      const deadband = 0.032;
      let next = activeBeat;
      while (next < 3 && p >= (next + 1) * 0.25 + deadband) next += 1;
      while (next > 0 && p <= next * 0.25 - deadband) next -= 1;
      setBeat(next);
    },
  };
}

/* =====================================================================
   6. MIKE AI COMPANION & 5-STAGE WARDROBE (#mike)
   ===================================================================== */
export function mountMikeCompanion(host, cssText, sharedSheet) {
  if (!host) return;
  const root = createClosedRoot(host, cssText, sharedSheet);

  const stages = [
    { at: 0, name: '初识', prop: '经典课堂', img: '/assets/companion/quest-mike-0.webp' },
    { at: 20, name: '好奇同桌', prop: '图书馆学者', img: '/assets/companion/quest-mike-1.webp' },
    { at: 40, name: '学习搭档', prop: '峡谷探险家', img: '/assets/companion/quest-mike-2.webp' },
    { at: 65, name: '研究伙伴', prop: '星空观测者', img: '/assets/companion/quest-mike-3.webp' },
    { at: 85, name: '经济学挚友', prop: '地底寻宝者', img: '/assets/companion/quest-mike-4.webp' },
  ];

  let points = 65;
  let stageIdx = 3;
  let activeSpot = 'A';
  let streamTimer = 0;

  const spots = {
    A: {
      user: '【已引用当前题图 · 点 A】为什么垄断厂商先在点 A (MR = MC) 确定产量 Qm，而不是直接找需求曲线交点？',
      bot: '观察很准！点 A 是边际收益 (Marginal Revenue, MR) 与边际成本 (Marginal Cost, MC) 的交点：只要 MR > MC，多生产一单位就能增加总利润；一旦越过点 A，MC > MR 就会侵蚀利润。先在点 A 锁定最优产量 Qm，再向上投影到需求曲线 D 的点 B，才能读出消费者愿意支付的最高价格 Pm。',
    },
    B: {
      user: '【已引用当前题图 · 点 B】点 B 对应的价格 Pm 为什么高于边际成本，利润矩形怎么找？',
      bot: '因为单一定价垄断厂商面对向下倾斜的市场需求曲线，降价必须对所有前序产量一起降，所以 D 线始终位于 MR 线上方。从点 B 读出 Pm，再垂直向下找到同一产量 Qm 对应的平均总成本 (ATC) 点，(Pm − ATC) × Qm 这块矩形就是经济利润 (Economic Profit)。',
    },
    C: {
      user: '【已引用当前题图 · 阴影 C】这块黄色三角形 C 为什么代表无谓损失 (Deadweight Loss)？',
      bot: '对比社会最优产量 Qc（即 D = MC 的交点）：在 Qm 到 Qc 之间，消费者的支付意愿（D 线高度）其实一直高于社会生产的边际成本（MC 线高度），但垄断厂商为了维持高价人为限产在 Qm，导致这部分本可双赢的交易消失，形成了阴影三角形 C 的无谓损失。',
    },
    LOCK: {
      user: '正在参加限时自主模考（剩余 18:40），尝试唤起 Mike 询问第 4 题…',
      bot: '检测到你正处于限时考核模式（mikeExam 策略生效中）。为保障测评真实有效，考试期间已自动锁定对话与实时课堂；交卷后我将立即恢复，随时陪你逐题复盘失分点。',
    },
  };

  const grid = document.createElement('div');
  grid.className = 'mk-grid';
  root.append(grid);

  grid.innerHTML = `
    <div class="mk-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:12px;min-width:0">
          <img data-mk-avatar src="${stages[stageIdx].img}" alt="${stages[stageIdx].name}" width="64" height="64" style="border-radius:14px;box-shadow:0 6px 16px rgba(16,32,51,0.12);flex:none" />
          <div style="min-width:0">
            <strong data-mk-title style="font-size:17px;color:#0b1f3a;display:block"></strong>
            <small style="color:#526273;font-size:12.5px">与 EconQuest 探险衣橱及全站阅读记录实时互通</small>
          </div>
        </div>
        <span class="demo-badge tabular" data-mk-points></span>
      </div>

      <div class="mk-bar"><i data-mk-bar-fill style="width:${points}%"></i></div>

      <div class="mk-stages" role="tablist" aria-label="点击预览五阶伙伴装扮">
        ${stages
          .map(
            (s, i) => `
          <button type="button" class="mk-stage-btn${i === stageIdx ? ' active' : ''}" data-stage="${i}">
            <img src="${s.img}" alt="${s.name}" loading="lazy" decoding="async" />
            <span>${s.name}</span>
          </button>`,
          )
          .join('')}
      </div>

      <div class="mk-graph-picker">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:12px;font-weight:600;color:#102033;margin-bottom:6px">
          <span>＋ 已勾选「引用当前题面」· 点击图中 A / B / C 热点直接提问</span>
          <span style="color:#2563eb">读图模式</span>
        </div>
        <svg viewBox="0 0 400 165" style="width:100%;height:auto;display:block">
          <polygon points="152,60 197,78 152,96" fill="rgba(245,158,11,0.42)" />
          <path d="M46 14V146H368" stroke="#334155" stroke-width="1.6" fill="none"/>
          <path d="M62 132L332 24" stroke="#0f766e" stroke-width="2.3" fill="none"/>
          <text x="336" y="27" fill="#0f766e" font-size="11" font-weight="700">MC</text>
          <path d="M62 24L342 136" stroke="#1d4ed8" stroke-width="2.3" fill="none"/>
          <text x="346" y="139" fill="#1d4ed8" font-size="11" font-weight="700">D</text>
          <path d="M62 24L202 136" stroke="#6366f1" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
          <text x="206" y="140" fill="#6366f1" font-size="11" font-weight="700">MR</text>
          <path d="M46 60H152V146" stroke="#64748b" stroke-dasharray="3 3" fill="none"/>
          <text x="24" y="64" fill="#475569" font-size="10.5" font-weight="600">Pm</text>
          <text x="152" y="159" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600">Qm</text>

          <g style="cursor:pointer" data-spot="A">
            <circle data-mk-circle="A" cx="152" cy="96" r="10.5" fill="#2563eb"/>
            <text x="152" y="100" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">A</text>
          </g>
          <g style="cursor:pointer" data-spot="B">
            <circle data-mk-circle="B" cx="152" cy="60" r="10.5" fill="#0b1f3a"/>
            <text x="152" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">B</text>
          </g>
          <g style="cursor:pointer" data-spot="C">
            <circle data-mk-circle="C" cx="176" cy="78" r="10.5" fill="#b45309"/>
            <text x="176" y="82" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">C</text>
          </g>
        </svg>
      </div>
    </div>

    <div class="mk-card">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;border-bottom:1px solid rgba(16,32,51,0.08);padding-bottom:10px">
        <div style="display:flex;align-items:center;gap:10px">
          <img src="/assets/mike-companion-sketch.svg" alt="" width="34" height="34" />
          <div>
            <strong style="font-size:15px;display:block">Mike 经济学伙伴</strong>
            <small style="color:#526273;font-size:12px" data-mk-sub></small>
          </div>
        </div>
        <button type="button" class="fs-subj-pill" data-mk-pill="LOCK" data-spot="LOCK">测试模考自动锁屏</button>
      </div>

      <div class="mk-chat-log" role="log" aria-live="polite">
        <div class="mk-msg user" data-mk-user></div>
        <div class="mk-msg bot" data-mk-bot></div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:auto">
        <button type="button" class="fs-subj-pill" data-mk-pill="A" data-spot="A">问点 A：MR = MC 产量</button>
        <button type="button" class="fs-subj-pill" data-mk-pill="B" data-spot="B">问点 B：需求线定价与利润</button>
        <button type="button" class="fs-subj-pill" data-mk-pill="C" data-spot="C">问阴影 C：无谓损失推导</button>
      </div>
    </div>
  `;

  const avatarEl = grid.querySelector('[data-mk-avatar]');
  const titleEl = grid.querySelector('[data-mk-title]');
  const pointsEl = grid.querySelector('[data-mk-points]');
  const barFillEl = grid.querySelector('[data-mk-bar-fill]');
  const subEl = grid.querySelector('[data-mk-sub]');
  const userEl = grid.querySelector('[data-mk-user]');
  const botEl = grid.querySelector('[data-mk-bot]');

  function syncState({ updateMessages = true } = {}) {
    const cur = stages[stageIdx];
    if (avatarEl.getAttribute('src') !== cur.img) avatarEl.src = cur.img;
    avatarEl.alt = cur.name;
    titleEl.textContent = `${cur.name} · ${cur.prop}`;
    pointsEl.textContent = `${points} / 100 好感度`;
    barFillEl.style.width = `${points}%`;
    grid.querySelectorAll('[data-stage]').forEach((btn, i) => btn.classList.toggle('active', i === stageIdx));
    grid.querySelector('[data-mk-circle="A"]').setAttribute('fill', activeSpot === 'A' ? '#2563eb' : '#0b1f3a');
    grid.querySelector('[data-mk-circle="B"]').setAttribute('fill', activeSpot === 'B' ? '#2563eb' : '#0b1f3a');
    grid.querySelector('[data-mk-circle="C"]').setAttribute('fill', activeSpot === 'C' ? '#d97706' : '#b45309');
    grid.querySelectorAll('[data-mk-pill]').forEach((btn) => btn.classList.toggle('active', btn.dataset.mkPill === activeSpot));
    subEl.textContent = activeSpot === 'LOCK' ? '考试策略锁定中' : '启发式读图 · 按近期错因推荐同章练习';
    if (updateMessages) {
      userEl.textContent = spots[activeSpot].user;
      botEl.style.minHeight = '';
      botEl.textContent = spots[activeSpot].bot;
    }
  }

  function streamReply(text) {
    clearInterval(streamTimer);
    userEl.textContent = spots[activeSpot].user;
    botEl.style.minHeight = '';
    botEl.textContent = text;
    if (prefersReducedMotion()) return;
    const lockedHeight = botEl.offsetHeight;
    if (lockedHeight > 0) botEl.style.minHeight = `${lockedHeight}px`;
    let i = 0;
    botEl.textContent = '';
    streamTimer = setInterval(() => {
      i += 4;
      botEl.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(streamTimer);
        botEl.style.minHeight = '';
      }
    }, 20);
  }

  grid.addEventListener('click', (e) => {
    const stBtn = e.target.closest('[data-stage]');
    if (stBtn) {
      stageIdx = Number(stBtn.dataset.stage);
      points = Math.max(stages[stageIdx].at, stageIdx === 4 ? 92 : stages[stageIdx].at + 8);
      syncState({ updateMessages: false });
      return;
    }
    const sp = e.target.closest('[data-spot]');
    if (sp) {
      activeSpot = sp.dataset.spot;
      if (activeSpot !== 'LOCK') {
        points = Math.min(100, points + 5);
        stageIdx = stages.filter((s) => points >= s.at).length - 1;
      }
      syncState({ updateMessages: false });
      streamReply(spots[activeSpot].bot);
    }
  });

  syncState({ updateMessages: true });
}

/* =====================================================================
   7. TEACHER GRADE MATRIX (REAL SCORE BANDS) & LONG-IMAGE REPORT (#teacher)
   ===================================================================== */
export function mountAnalyticsWorkspace(host, cssText, sharedSheet) {
  if (!host) return;
  const root = createClosedRoot(host, cssText, sharedSheet);

  let role = 'teacher';
  let filter = 'all';
  let selRow = 1;
  let selCol = 2;
  let stuCourseId = 'micro';

  const roster = [
    { name: '陈知行', uid: 'chenzhixing', scores: [92, 88, 95, 84], flags: ['', '', '', ''], note: '四项核心技能均衡，模考连续三次稳定在 AP 5 档。' },
    { name: '林书瑶', uid: 'linshuyao', scores: [85, 76, 54, 78], flags: ['', '', '待订正', 'v2'], note: 'Unit 2.6 价格管制 FRQ 首次 54%，已完成线上推理订正（版本 v2 补回 +12%）。' },
    { name: '周子昂', uid: 'zhouziang', scores: [74, 62, null, 68], flags: ['', '迟', '待复核', ''], note: 'Unit 2.6 手写卷第 (b) 问存在局部涂改，AI 已拦截并转入教师复核队列。' },
    { name: '王嘉禾', uid: 'wangjiahe', scores: [68, 45, 58, 72], flags: ['', '待订正', '', '线下'], note: '期中线下纸笔测验 72% 已统一录入成绩册，建议优先补练弹性计算。' },
  ];
  const cols = ['U1 稀缺与贸易', 'U2.3 弹性计算', 'U2.6 限价 FRQ', '期中综合模考'];

  const shell = document.createElement('div');
  shell.className = 'tw-root';
  root.append(shell);

  shell.innerHTML = `
    <div class="tw-stage-stack">
      <div class="tw-view active" data-tw-view="teacher"></div>
      <div class="tw-view" data-tw-view="student" inert></div>
    </div>
  `;
  const teacherViewEl = shell.querySelector('[data-tw-view="teacher"]');
  const studentViewEl = shell.querySelector('[data-tw-view="student"]');

  function bandClass(val) {
    if (val === null) return 'band-pending';
    const b = scoreBand(val);
    return `band-${b ? b.level : 1}`;
  }

  function syncRoleViews() {
    teacherViewEl.classList.toggle('active', role === 'teacher');
    teacherViewEl.inert = role !== 'teacher';
    studentViewEl.classList.toggle('active', role === 'student');
    studentViewEl.inert = role !== 'student';
  }

  function renderTeacherView() {
    const visibleRows = roster
      .map((r, idx) => ({ ...r, idx }))
      .filter((r) => filter === 'all' || r.flags.some((f) => f === '待订正' || f === '待复核'));
    const curRow = roster[selRow] || roster[0];
    const curVal = curRow.scores[selCol];
    const curBand = curVal !== null ? scoreBand(curVal) : null;

    teacherViewEl.innerHTML = `
      <div class="tw-topbar">
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${['今日工作导航', '课堂讲评', '课程教学包', '题库按正确率组卷', '作业批阅', '订正核对', '五色成绩矩阵', '班级与账号', '自主模考统计', '长图学情报告']
            .map((m, i) => `<span class="demo-badge dark" style="${i === 6 ? 'background:#2563eb;color:#fff' : ''}">${m}</span>`)
            .join('')}
        </div>
        <div class="tw-role-switch" role="tablist">
          <button type="button" class="tw-role-btn active" data-role="teacher">教师工作台视角</button>
          <button type="button" class="tw-role-btn" data-role="student">学生多科学情视角</button>
        </div>
      </div>

      <div class="tw-grid-2">
        <div class="tw-box" style="display:flex;flex-direction:column">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px">
            <div>
              <strong style="font-size:16px;display:block">班级五色成绩矩阵（点击任意单元格追溯原卷与版本）</strong>
              <small style="color:rgba(235,241,248,0.68);font-size:12px">平均分仅计已发布成绩；未交与待复核绝不静默折算为零分</small>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="sp-tool-btn" data-filter="all" aria-pressed="${filter === 'all'}">全部学生 (4)</button>
              <button type="button" class="sp-tool-btn" data-filter="attn" aria-pressed="${filter === 'attn'}">有待处理 (3)</button>
            </div>
          </div>

          <div class="gj-table-wrap">
            <table class="gj-table tabular">
              <thead>
                <tr>
                  <th>学生 / 账号</th>
                  <th>已出均分</th>
                  ${cols.map((c) => `<th>${c}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${visibleRows
                  .map((r) => {
                    const valid = r.scores.filter((x) => x !== null);
                    const avg = Math.round(valid.reduce((a, b) => a + b, 0) / valid.length);
                    const avgB = scoreBand(avg);
                    return `
                    <tr>
                      <td><strong style="color:#fff">${r.name}</strong><small style="display:block;color:#94a3b8;font-size:11px">@${r.uid}</small></td>
                      <td><span class="band-cell band-${avgB.level}">${avg}% · AP ${avgB.level}</span></td>
                      ${r.scores
                        .map(
                          (sc, ci) => `
                        <td>
                          <button type="button" class="band-cell ${bandClass(sc)}${r.idx === selRow && ci === selCol ? ' selected' : ''}" data-cell="${r.idx}:${ci}">
                            ${sc === null ? '待复核' : `${sc}%`}
                            ${r.flags[ci] && sc !== null ? `<small style="font-size:10px;opacity:0.88">${r.flags[ci]}</small>` : ''}
                          </button>
                        </td>`,
                        )
                        .join('')}
                    </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>

          <div style="margin-top:auto;padding-top:14px">
            <div style="padding:13px 15px;border-radius:12px;background:rgba(255,255,255,0.06);font-size:13px;line-height:1.6">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:4px">
                <strong style="color:#93c5fd">${curRow.name} · ${cols[selCol]}</strong>
                <span class="tabular" style="color:#6ee7b7">${curVal === null ? '状态：AI 初批转教师人工复核' : `得分率 ${curVal}% · 课堂参考 AP ${curBand.level}`}</span>
              </div>
              <span style="color:#cbd5e1">${curRow.note}</span>
            </div>
          </div>
        </div>

        <div class="long-report-card">
          <div class="lr-header">
            <div>
              <h4>AP 微观一班 · 阶段学情长图报告</h4>
              <small>一键导出高清 PNG 长图 · 支持匿名班均对比（演示数据）</small>
            </div>
            <span class="demo-badge">长图排版预览</span>
          </div>
          <div class="lr-kpis tabular">
            <div class="lr-kpi"><small>班级已出均分</small><strong>76.4%</strong></div>
            <div class="lr-kpi"><small>订正完成率</small><strong>91.2%</strong></div>
            <div class="lr-kpi"><small>近期模考中位</small><strong>AP 4 档</strong></div>
          </div>
          <div>
            <strong style="font-size:12.5px;display:block;margin-bottom:6px;color:#0b1f3a">全班共性薄弱 Topic（点击在题库按 &lt;60% 正确率一键组补练卷）</strong>
            <div style="display:flex;flex-direction:column;gap:6px;font-size:12px">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:7px 10px;border-radius:8px;background:#f4efe4"><span><b>2.6</b> 有效最高限价与无谓损失 DWL</span><b class="tabular" style="color:#b45309">首答 52%</b></div>
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:7px 10px;border-radius:8px;background:#f4efe4"><span><b>3.5</b> 边际收益 MR=MC 利润最大化</span><b class="tabular" style="color:#b45309">首答 61%</b></div>
            </div>
          </div>
          <svg viewBox="0 0 320 92" style="width:100%;height:auto;margin-top:auto;background:#f4f1e8;border-radius:10px;padding:6px">
            <path d="M24 72 L92 64 L160 52 L228 43 L296 26" stroke="#2563eb" stroke-width="2.6" fill="none" stroke-linecap="round"/>
            <path d="M24 78 L92 70 L160 65 L228 58 L296 49" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
            <circle cx="296" cy="26" r="4.5" fill="#10b981"/>
            <text x="28" y="18" fill="#1e3a5f" font-size="10.5" font-weight="700">实线：订正后掌握率 · 虚线：首次作答均值</text>
          </svg>
        </div>
      </div>
    `;
  }

  function renderStudentView() {
    const targetSubj = subjects.find((s) => s.id === stuCourseId) || subjects[0];
    const sampleRates = [88, 81, 73, 64, 77];
    const isDense = targetSubj.skills.length > 4;

    studentViewEl.innerHTML = `
      <div class="tw-topbar">
        <div style="display:flex;flex-wrap:wrap;gap:6px" role="group" aria-label="切换查看学生不同学科学情">
          ${[
            ['micro', 'AP 微观经济学'],
            ['chemistry', 'AP 化学'],
            ['calculus-bc', 'AP 微积分 BC'],
            ['world-history', 'AP 世界历史'],
          ]
            .map(([id, label]) => `<button type="button" class="sp-tool-btn" data-stu-course="${id}" aria-pressed="${stuCourseId === id}">${label}</button>`)
            .join('')}
        </div>
        <div class="tw-role-switch" role="tablist">
          <button type="button" class="tw-role-btn" data-role="teacher">教师工作台视角</button>
          <button type="button" class="tw-role-btn active" data-role="student">学生多科学情视角</button>
        </div>
      </div>

      <div class="tw-grid-2">
        <div class="tw-box">
          <strong style="font-size:16px;display:block;margin-bottom:4px">${targetSubj.full} · 官方考纲技能维度诊断</strong>
          <small style="color:rgba(235,241,248,0.68);font-size:12px;display:block;margin-bottom:14px">直接读取一页通考纲定义库（subject-definitions），每项技能均附针对性改进建议</small>
          <div class="tw-skills-grid${isDense ? ' is-dense' : ''}">
            ${targetSubj.skills
              .map((sk, idx) => {
                const r = sampleRates[idx % sampleRates.length];
                return `
                <div style="padding:10px 12px;border-radius:11px;background:rgba(255,255,255,0.06)">
                  <div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-bottom:5px">
                    <strong>${sk.id}. ${sk.name} <small style="color:#93c5fd;font-weight:500">(${sk.english})</small></strong>
                    <b class="tabular" style="color:${r >= 75 ? '#6ee7b7' : '#fcd34d'}">${r}%</b>
                  </div>
                  <div class="lc-bar-track" style="height:8px;margin-bottom:6px"><i style="width:${r}%;background:${r >= 75 ? '#34d399' : '#f59e0b'}"></i></div>
                  <small style="color:#cbd5e1;font-size:11.5px;display:block">练习建议：${sk.practice}</small>
                </div>`;
              })
              .join('')}
          </div>
        </div>

        <div class="tw-box" style="display:flex;flex-direction:column;gap:12px">
          <strong style="font-size:16px">三类学习证据独立呈现（不合成失真总分）</strong>
          <div style="padding:12px;border-radius:12px;background:rgba(96,165,250,0.13)">
            <b style="color:#93c5fd;font-size:13.5px;display:block">1. 正式作业与限时自主模考</b>
            <small style="color:#e2e8f0;font-size:12.5px">首次作答均分 78% → 错题订正后掌握度 89%，保留每次题纸快照。</small>
          </div>
          <div style="padding:12px;border-radius:12px;background:rgba(110,231,183,0.12)">
            <b style="color:#6ee7b7;font-size:13.5px;display:block">2. 课程包学习重点与 Bookself 阅读</b>
            <small style="color:#e2e8f0;font-size:12.5px">已完成 24 / 36 节互动课件自测，标记 7 处双语段落高亮笔记。</small>
          </div>
          <div style="padding:12px;border-radius:12px;background:rgba(245,158,11,0.14)">
            <b style="color:#fcd34d;font-size:13.5px;display:block">3. EconQuest 课堂闯关证据</b>
            <small style="color:#e2e8f0;font-size:12.5px">已通关「弹性峡谷」与「市场失灵迷宫」，未尝试概念自动折叠便于教师查漏。</small>
          </div>
        </div>
      </div>
    `;
  }

  shell.addEventListener('click', (e) => {
    const rbtn = e.target.closest('[data-role]');
    if (rbtn) {
      if (role !== rbtn.dataset.role) {
        role = rbtn.dataset.role;
        syncRoleViews();
      }
      return;
    }
    const fbtn = e.target.closest('[data-filter]');
    if (fbtn) {
      filter = fbtn.dataset.filter;
      renderTeacherView();
      return;
    }
    const cell = e.target.closest('[data-cell]');
    if (cell) {
      const [r, c] = cell.dataset.cell.split(':').map(Number);
      selRow = r;
      selCol = c;
      renderTeacherView();
      return;
    }
    const sc = e.target.closest('[data-stu-course]');
    if (sc) {
      stuCourseId = sc.dataset.stuCourse;
      renderStudentView();
    }
  });

  renderTeacherView();
  renderStudentView();
  syncRoleViews();
}

/* =====================================================================
   8. ECOSYSTEM PLAYABLE CARDS & 28-SUBJECT INSPECTOR (#ecosystem)
   ===================================================================== */
export function mountEcosystemInspector(host, cssText, sharedSheet) {
  if (!host) return;
  const root = createClosedRoot(host, cssText, sharedSheet);

  // --- Interactive Bookself Dual-Page Reader State ---
  let bsChapter = 'micro'; // 'micro' | 'macro' | 'math'
  let bsStep = 2; // 0: Concept, 1: Read, 2: Explain, 3: Check, 4: Think
  let bsPrice = 20; // Micro: 15..45 (rows 20, 30, 40); Macro: 90..110 (rows 90, 100, 110); Math: 20..60 (rows 25, 40, 55)
  let bsRevisitOpen = false;
  let bsZhOpen = true;
  let bsSaved = false;
  let bsFontIdx = 1; // 0: 12.5px, 1: 13.5px, 2: 14.8px
  let bsTermKey = '';
  let bsQuizChoice = null;
  let bsThinkOpen = false;

  const bsFontScales = ['12.5px', '13.5px', '14.8px'];

  const bsChapters = {
    micro: {
      pill: 'Micro 1.4 · 供需均衡',
      unit: 'Unit 1 / Topic 4 / Idea 1/6 · Intersection',
      title: 'Equilibrium & competing changes',
      headingLeft: 'Where buying plans meet selling plans',
      sliderLabel: '试切市场价格 P',
      min: 16,
      max: 44,
      step: 2,
      eqVal: 30,
      presets: [20, 30, 40],
      cols: ['P', 'Qd', 'Qs', '状态 / 调整方向'],
      evalAt(p) {
        const qd = Math.round(80 - p);
        const qs = Math.round(3 * p - 40);
        const diff = qd - qs;
        const state =
          Math.abs(p - 30) <= 1
            ? '市场出清均衡 ✓'
            : p < 30
              ? `短缺 ${diff} · 涨价 ↑`
              : `过剩 ${-diff} · 降价 ↓`;
        return { p, qd, qs, diff, state };
      },
      revisit: '需求定律（Law of Demand）刻画买方在各价格下的计划购买量 Qd；供给定律（Law of Supply）刻画卖方的计划出售量 Qs。外生因素改变时整条曲线平移，价格本身变化时沿曲线移动。',
      zhNote: '在某一价格下，买方想买的数量可能超过卖方愿意提供的数量（短缺）；在另一价格下，商品可能滞销积压（过剩）。市场出清均衡（Equilibrium）正是买卖双方计划数量恰好相等的一致性条件。',
      terms: {
        qd: ['Quantity demanded · 需求量', '在特定时期与给定价格下，买方愿意且能够购买的数量（沿需求曲线读取单点，而非整条需求曲线）。'],
        qs: ['Quantity supplied · 供给量', '在给定价格下，卖方愿意且能够出售的数量；价格从 20 升至 30 时，供给量沿虚线从 20 扩张至 50。'],
        shortage: ['Shortage · 超额需求（短缺）', '当现行价格低于均衡价（P < 30）时 Qd > Qs，买方竞价会推动价格向均衡点回升。'],
        surplus: ['Surplus · 超额供给（过剩）', '当现行价格高于均衡价（P > 30）时 Qs > Qd，库存积压促使卖方降价出清。'],
      },
      conceptHook: '早晨 8 点的校园咖啡馆：如果美式定价 $1.5，8:20 就排起长队并售罄（短缺）；如果定价 $7，打烊时冷柜里还剩半盘牛角包（过剩）。无需中央计划员指挥，买卖双方的计划会在哪个价格自行咬合？',
      checkQ: '对照左侧价格计划表：当市场价格暂处于 P = 20（低于均衡价格 30）时，市场会出现什么失衡与自发调整？',
      checkOpts: [
        '出现 40 单位过剩（Surplus），卖方竞争性降价',
        '出现 40 单位短缺（Shortage: Qd=60 > Qs=20），推动价格向 30 上升',
        '需求曲线向左平移，直到在 P = 20 处达成新均衡',
      ],
      checkAns: 1,
      checkExp: '正确！在 P = 20 时，买方计划购买 60 而卖方仅愿供给 20，40 单位短缺产生向上的价格压力（沿两条曲线向 P=30, Q=50 收敛，而非曲线平移）。',
      thinkPrompt: '演唱会门票官方定价往往显著低于二级市场出清价（P < P*）。既然价格被锁定无法上浮，市场会通过哪些“非价格配给机制”来决定谁拿到门票？',
      thinkRubric: 'Bookself 思辨要点：① 排队抢票的时间机会成本替代了货币价格；② 黄牛溢价套利反映真实边际支付意愿与官方限价的楔子；③ 抽签摇号虽改善公平感，但无法保证门票流向估值最高的观众（配置效率损失）。',
    },
    macro: {
      pill: 'Macro 3.6 · AD-AS 均衡',
      unit: 'Unit 3 / Topic 6 / Idea 2/5 · Macro Adjustment',
      title: 'Aggregate demand, SRAS & output gaps',
      headingLeft: 'When total spending diverges from capacity',
      sliderLabel: '试切物价指数 PL',
      min: 88,
      max: 112,
      step: 2,
      eqVal: 100,
      presets: [90, 100, 110],
      cols: ['PL', 'Yᵈ', 'Yˢ', '宏观状态'],
      evalAt(pl) {
        const qd = Math.round(700 - 2 * pl);
        const qs = Math.round(3 * pl + 200);
        const diff = qd - qs;
        const state =
          Math.abs(pl - 100) <= 1
            ? '充分就业 Y*=500 ✓'
            : pl < 100
              ? `超额需求 +${diff} ↑`
              : `超额供给 +${-diff} ↓`;
        return { p: pl, qd, qs, diff, state };
      },
      revisit: '总需求曲线 AD 由 C + I + G + NX 构成（财富效应、利率效应与汇率效应使其向右下方倾斜）；短期总供给 SRAS 因名义工资黏性而向右上方倾斜。',
      zhNote: '宏观短期均衡要求总支出计划（AD）与厂商短期总产出意愿（SRAS）在同一物价水平 PL 上相等；若同时落在长期潜在产出 LRAS (Yf = 500) 上，则实现充分就业均衡。',
      terms: {
        qd: ['Aggregate Demand (AD) · 总需求量', '在给定一般物价水平下，家庭、企业、政府与外国部门计划购买的本国最终产品与服务总量。'],
        qs: ['Short-Run AS (SRAS) · 短期总供给', '名义工资与要素合同尚未完全调整时，实际产出随物价水平上升而扩张的短期供给关系。'],
        shortage: ['Upward Price Pressure · 物价上行压力', '当物价偏低导致总支出超过短期供给意愿时，库存超预期消耗将推升整体物价指数。'],
        surplus: ['Inventory Accumulation · 被动库存积累', '当物价偏高抑制消费、投资与净出口时，非计划库存增加迫使厂商放缓涨价或降价。'],
      },
      conceptHook: '把单个市场的价格换成全社会物价指数 PL，把单一商品数量换成实际 GDP：当全社会总支出热潮撞上短期产能瓶颈时，价格水平与产出如何共同寻找平衡？',
      checkQ: '在给定 AD 与 SRAS 曲线不变时，若当前物价指数为 PL = 90（低于均衡物价 100），经济将发生：',
      checkOpts: [
        '总需求量 Yᵈ=520 大于短期总供给 Yˢ=470，库存下降推升物价向 100 收敛',
        '长期潜在产出 LRAS 自动向右移动以消化超额需求',
        '出现衰退缺口并触发通货紧缩螺旋',
      ],
      checkAns: 0,
      checkExp: '正确！PL = 90 时计划总支出（520）高于短期产出（470），非计划库存减少促使企业上调价格并增产，沿 AD 与 SRAS 移向 (500, 100)。',
      thinkPrompt: '为什么石油等大宗商品价格暴涨（负向供给冲击）会让央行陷入“保增长”与“控通胀”的两难？',
      thinkRubric: 'Bookself 思辨要点：① SRAS 左移同时推高物价 PL↑ 并压低产出 Y↓（滞胀 Stagflation）；② 货币政策只能移动 AD：紧缩控通胀会加剧失业，宽松保就业则会进一步推高通胀预期。',
    },
    math: {
      pill: 'Math Econ · 边际与弹性',
      unit: 'Ch. 2 / Sec 3 · Calculus of Total Revenue',
      title: 'Marginal revenue & point elasticity',
      headingLeft: 'Derivative of total revenue along linear demand',
      sliderLabel: '试切产出数量 Q',
      min: 15,
      max: 65,
      step: 5,
      eqVal: 40,
      presets: [25, 40, 55],
      cols: ['Q', 'P(Q)', 'MR', '总收益与弹性'],
      evalAt(q) {
        const p = 80 - q;
        const mr = 80 - 2 * q;
        const tr = p * q;
        const ed = q === 0 ? 99 : (p / q).toFixed(2);
        const state =
          q === 40
            ? `TR峰值 ${tr} · |Ed|=1 ✓`
            : q < 40
              ? `TR=${tr} ↑ (|Ed|=${ed})`
              : `TR=${tr} ↓ (|Ed|=${ed})`;
        return { p: q, qd: p, qs: mr, diff: tr, state };
      },
      revisit: '给定线性反需求函数 P(Q) = 80 − Q，总收益函数为 TR(Q) = P(Q)·Q = 80Q − Q²。对其求一阶导数即得边际收益 MR(Q) = 80 − 2Q，斜率恰为反需求曲线的两倍。',
      zhNote: '微积分一阶条件 d(TR)/dQ = 0 直接锁定总收益峰值点 Q* = 40（此时 P = 40, TR = 1600, 需求点弹性 |Ed| = 1）。在 Q < 40 富有弹性区间 MR > 0，扩产降价使总收益递增。',
      terms: {
        qd: ['Inverse Demand P(Q) · 反需求函数', 'P(Q) = 80 − Q，表示市场吸收 Q 单位产出时消费者边际支付意愿的上限。'],
        qs: ['Marginal Revenue MR(Q) · 边际收益导数', 'MR(Q) = d(TR)/dQ = P + Q·(dP/dQ) = 80 − 2Q；因降价需作用于全部前序销量，故 MR 恒低于 P。'],
        shortage: ['Elastic Region (MR > 0) · 富有弹性区', '当 Q < 40 时 |Ed| > 1，销量扩张效应超过降价损失，一阶导数 MR > 0，总收益严格递增。'],
        surplus: ['Inelastic Region (MR < 0) · 缺乏弹性区', '当 Q > 40 时 |Ed| < 1，继续降价扩产导致 MR < 0，总收益从峰值 1600 回落。'],
      },
      conceptHook: '为什么线性需求曲线对应的边际收益线 MR 总是“同截距、两倍斜率”，且 MR 穿过零点的位置恰好对应总收益抛物线的最高点？用一次求导即可彻底看穿。',
      checkQ: '在线性反需求 P(Q) = 80 − Q 下，当厂商把产量从 Q = 25 提高到 Q = 40 时：',
      checkOpts: [
        'MR 从 +30 降至 0，总收益从 1375 攀升至全局最大值 1600',
        'MR 变为负值，总收益开始下降',
        '点弹性从缺乏弹性变为富有弹性',
      ],
      checkAns: 0,
      checkExp: '正确！在 (25, 40) 区间内一阶导数 MR = 80 − 2Q > 0，二阶导数 d²TR/dQ² = −2 < 0，故 Q = 40 处 MR = 0 取得严格全局总收益极大值 1600。',
      thinkPrompt: '如果某数字软件的边际生产成本恒为零（MC = 0），利润最大化厂商会选择什么产量与弹性点？',
      thinkRubric: 'Bookself 思辨要点：利润最大化条件 MR = MC 在 MC = 0 时退化为 MR = 0，即厂商恰好选在单位弹性点 |Ed| = 1（Q = 40, P = 40）实现收益与利润同步最大化！',
    },
  };

  // --- Playable Multi-Stage EconQuest 3-Rope Wooden-Plaque Adventure State ---
  let eqLevel = 0;
  let eqHearts = 3;
  let eqCoins = 120;
  let eqStreak = 1;
  let eqPulled = null; // 0 | 1 | 2 | null
  // Per-level mastery record mirrored live to Teacher Telemetry panel
  const eqRecords = ['unattempted', 'unattempted', 'unattempted']; // 'unattempted' | 'first-try' | 'retried' | 'struggling'
  const eqHadError = [false, false, false];

  const eqLevels = [
    {
      tag: '第 1 / 3 关 · 供给峡谷 (AP Micro 2.2)',
      topic: 'Micro 2.2 · 供给移动 vs 沿线移动',
      q: '芯片制造工艺突破大幅降低了边际生产成本，在同一市场价格下厂商会……',
      plaques: ['面对更大的需求量', '供给更多产出', '供给更少产出'],
      ans: 1,
      winTitle: '✓ 拉绳正确！供给曲线向右平移（S₀ → S₁）',
      winBody: '工艺突破降低边际成本 MC↓，同一价格下厂商供给量增加（供给右移，而非需求曲线移动）。金币 +100！',
      errTitle: '× 木牌卡住了！区分“成本驱动”与“买方偏好”',
      errBody: '再想一步：生产工艺改变的是卖方边际成本（决定供给曲线位置），买方在同价下的需求曲线并未改变。再拉另一根绳索试试！',
    },
    {
      tag: '第 2 / 3 关 · 税负吊桥 (AP Micro 2.8)',
      topic: 'Micro 2.8 · 从量税归宿与弹性斜率',
      q: '政府对缺乏需求弹性的必需药品征收从量税，税负矩形的大头将落在……',
      plaques: ['消费者一侧', '生产者一侧', '买卖双方严格平分'],
      ans: 0,
      winTitle: '✓ 吊桥放行！谁更缺乏弹性，谁承担更大税负份额',
      winBody: '必需品需求曲线陡峭（|Ed| < |Es|），消费者难以寻找替代品“逃离市场”，因此承担大部分税负面积。',
      errTitle: '× 绳索晃动！回想“谁更缺乏退路”法则',
      errBody: '提示：法定向谁收税不决定经济归宿；比较供需双方弹性——更陡峭、缺乏弹性的一方承担更大比例税负。',
    },
    {
      tag: '第 3 / 3 关 · 央行神殿 (AP Macro 4.6)',
      topic: 'Macro 4.6 · 充足准备金框架货币政策',
      q: '经济出现衰退缺口（Y < Yf）且失业率攀升，央行为恢复充分就业应当……',
      plaques: ['上调准备金利率加息', '下调政策利率刺激投资', '提高法定所得税率'],
      ans: 1,
      winTitle: '✓ 神殿通关！政策利率下行 → I↑ → AD 右移',
      winBody: '在充足准备金框架下，央行下调管理利率带动市场利率下降，刺激利率敏感型投资与消费，推动 AD 向 Yf 恢复！',
      errTitle: '× 方向反了！注意当前是衰退缺口 (Y < Yf)',
      errBody: '提示：衰退缺口需要扩张性货币政策降低借贷成本（且所得税率属于财政政策，并非央行货币政策工具）。',
    },
  ];

  function catOf(s) {
    if (s.family === 'economics') return 'economics';
    if (s.family === 'math') return 'math';
    if (['science', 'psychology', 'environmental-science'].includes(s.family)) return 'science';
    if (s.family === 'cs') return 'cs';
    if (s.family === 'history') return 'history';
    return 'lang';
  }

  let activeCat = 'all';
  let searchQ = '';
  let selectedSubjId = 'micro';

  const countCat = (id) => subjects.filter((s) => catOf(s) === id).length;
  const categories = [
    ['all', `全部 ${subjects.length} 科`],
    ['economics', `经济学标杆 (${countCat('economics')})`],
    ['math', `数学与统计 (${countCat('math')})`],
    ['science', `理化生环与心理 (${countCat('science')})`],
    ['cs', `计算机 (${countCat('cs')})`],
    ['history', `历史与社科 (${countCat('history')})`],
    ['lang', `英语、艺术与多语种 (${countCat('lang')})`],
  ];

  function toolsForSubject(s) {
    const list = ['统一电子作业与批阅', '错题本与双面打印套卷'];
    if (s.id === 'micro') list.unshift('36 节 HTML 互动课件', 'Bookself 教材', 'EconQuest 闯关');
    else if (s.id === 'macro') list.unshift('42 节 HTML 互动课件', 'Bookself 教材', '充足准备金双框架');
    else if (s.id === 'igcse-0455') list.unshift('CIE 0455 考纲图解', 'AO1–AO3 评价训练');
    else if (['psychology', 'chemistry', 'environmental-science'].includes(s.id)) list.unshift('全套 CED 学习重点与自测');
    else list.unshift('AP 终审题库与 CED 技能筛选');

    if (s.id === 'chemistry') list.push('118 元素周期表', '摩尔质量速算', '化学公式常数表', 'CG50 计算器');
    else if (s.id.startsWith('physics-')) list.push('物理官方公式常数表', 'CG50 计算器');
    else if (s.family === 'math') list.push('CG50 科学图形计算器', '四则分步速算');
    else if (s.family === 'language') list.push('听力音频流式播放', '口语录音 FRQ 作答');
    if (['english-lang', 'english-lit', 'physics-c-em'].includes(s.id)) list.push('逐题核验原卷选择题');
    return list;
  }

  const microUnits = ['基本经济概念', '供给与需求', '生产、成本与完全竞争模型', '不完全竞争市场', '要素市场', '市场失灵与政府角色'];
  const macroUnits = ['基本经济概念', '经济指标与商业周期', '国民收入与价格决定', '金融部门', '稳定政策的长期结果', '开放经济：国际贸易与金融'];
  const igcseUnits = ['基本经济问题', '资源配置与市场机制', '微观经济决策者', '政府与宏观经济', '经济发展', '国际贸易与全球化'];

  function unitsFor(s) {
    if (s.unitLabels?.length) return s.unitLabels;
    if (s.id === 'micro') return microUnits;
    if (s.id === 'macro') return macroUnits;
    if (s.id === 'igcse-0455') return igcseUnits;
    return Array.from({ length: s.units }, (_, i) => `Unit ${i + 1}`);
  }

  function renderBookselfGraph(ch, val) {
    if (bsChapter === 'micro') {
      const ev = ch.evalAt(val);
      const gx = (q) => 46 + (q / 100) * 304;
      const gy = (p) => 186 - (p / 80) * 156;
      const xQd = gx(ev.qd);
      const xQs = gx(ev.qs);
      const yP = gy(val);
      const isEq = Math.abs(val - 30) <= 1;
      const hudText = isEq
        ? 'Equilibrium: Qd = Qs = 50'
        : val < 30
          ? `Shortage = ${ev.diff} (Qs=${ev.qs}, Qd=${ev.qd})`
          : `Surplus = ${-ev.diff} (Qd=${ev.qd}, Qs=${ev.qs})`;
      return `
        <svg viewBox="0 0 380 216" style="width:100%;height:auto;display:block">
          <line x1="46" y1="${gy(40)}" x2="350" y2="${gy(40)}" stroke="rgba(255,255,255,0.07)"/>
          <line x1="${gx(50)}" y1="26" x2="${gx(50)}" y2="186" stroke="rgba(255,255,255,0.07)"/>
          <path d="M46 26 V186 H354" stroke="rgba(230,236,230,0.55)" stroke-width="1.4" fill="none"/>
          <path d="M${gx(0)} ${gy(80)} L${gx(80)} ${gy(0)}" stroke="#7cb4e8" stroke-width="2.5" fill="none"/>
          <path d="M${gx(0)} ${gy(13.33)} L${gx(100)} ${gy(46.67)}" stroke="#d99b7c" stroke-width="2.4" stroke-dasharray="6 4" fill="none"/>
          <path d="M46 ${gy(30)} H${gx(50)} V186" stroke="rgba(255,255,255,0.25)" stroke-dasharray="3 3" fill="none"/>
          <circle cx="${gx(50)}" cy="${gy(30)}" r="4.5" fill="#d8e2dc"/>
          <text x="${gx(50) + 8}" y="${gy(30) - 5}" fill="#e6ece6" font-size="10.5" font-weight="600">${isEq ? 'Equilibrium (50, 30)' : 'E* (50, 30)'}</text>

          <rect x="192" y="24" width="160" height="22" rx="6" fill="rgba(16,29,22,0.94)" stroke="rgba(134,239,172,0.28)"/>
          <text x="272" y="38.5" text-anchor="middle" fill="${isEq ? '#86efac' : val < 30 ? '#fde68a' : '#bfdbfe'}" font-size="10" font-weight="700">${hudText}</text>

          ${
            !isEq
              ? `
            <line x1="46" y1="${yP}" x2="${Math.max(xQd, xQs)}" y2="${yP}" stroke="#6ee7b7" stroke-dasharray="4 3" stroke-width="1.5"/>
            <line x1="${xQs}" y1="${yP}" x2="${xQs}" y2="186" stroke="rgba(255,255,255,0.32)" stroke-dasharray="3 3"/>
            <line x1="${xQd}" y1="${yP}" x2="${xQd}" y2="186" stroke="rgba(255,255,255,0.32)" stroke-dasharray="3 3"/>
            <line x1="${Math.min(xQd, xQs)}" y1="${yP}" x2="${Math.max(xQd, xQs)}" y2="${yP}" stroke="${val < 30 ? '#fbbf24' : '#60a5fa'}" stroke-width="3.2"/>
            <circle cx="${xQs}" cy="${yP}" r="5" fill="#f8fafc" stroke="#d99b7c" stroke-width="2"/>
            <circle cx="${xQd}" cy="${yP}" r="5" fill="#f8fafc" stroke="#7cb4e8" stroke-width="2"/>`
              : ''
          }
          <text x="38" y="${gy(80) + 4}" text-anchor="end" fill="#9eb3a3" font-size="10.5">80</text>
          <text x="38" y="${yP + 4}" text-anchor="end" fill="#6ee7b7" font-size="10.5" font-weight="700">P=${val}</text>
          <text x="38" y="188" text-anchor="end" fill="#9eb3a3" font-size="10.5">0</text>
          <text x="${gx(50)}" y="202" text-anchor="middle" fill="#cbd5e1" font-size="10">Q*=50</text>
          <text x="348" y="202" text-anchor="end" fill="#9eb3a3" font-size="10">Q (100)</text>
        </svg>
      `;
    }
    if (bsChapter === 'macro') {
      const ev = ch.evalAt(val);
      const gx = (y) => 46 + ((y - 420) / 160) * 300;
      const gy = (pl) => 186 - ((pl - 84) / 32) * 156;
      const xAd = gx(ev.qd);
      const xAs = gx(ev.qs);
      const yPl = gy(val);
      const isEq = Math.abs(val - 100) <= 1;
      const hudText = isEq ? 'Equilibrium: Y* = Yf = 500' : `Yᵈ = ${ev.qd} vs Yˢ = ${ev.qs}`;
      return `
        <svg viewBox="0 0 380 216" style="width:100%;height:auto;display:block">
          <path d="M46 26 V186 H354" stroke="rgba(230,236,230,0.55)" stroke-width="1.4" fill="none"/>
          <line x1="${gx(500)}" y1="26" x2="${gx(500)}" y2="186" stroke="rgba(255,255,255,0.32)" stroke-width="1.8" stroke-dasharray="4 4"/>
          <text x="${gx(500)}" y="20" text-anchor="middle" fill="#cbd5e1" font-size="10">LRAS (Yf=500)</text>
          <path d="M${gx(524)} ${gy(88)} L${gx(476)} ${gy(112)}" stroke="#7cb4e8" stroke-width="2.6" fill="none"/>
          <path d="M${gx(464)} ${gy(88)} L${gx(536)} ${gy(112)}" stroke="#d99b7c" stroke-width="2.5" stroke-dasharray="6 4" fill="none"/>
          <circle cx="${gx(500)}" cy="${gy(100)}" r="4.5" fill="#d8e2dc"/>

          <rect x="54" y="26" width="128" height="22" rx="6" fill="rgba(16,29,22,0.94)" stroke="rgba(134,239,172,0.28)"/>
          <text x="118" y="40.5" text-anchor="middle" fill="${isEq ? '#86efac' : '#fde68a'}" font-size="10" font-weight="700">${hudText}</text>

          ${
            !isEq
              ? `
            <line x1="46" y1="${yPl}" x2="${Math.max(xAd, xAs)}" y2="${yPl}" stroke="#6ee7b7" stroke-dasharray="4 3"/>
            <line x1="${Math.min(xAd, xAs)}" y1="${yPl}" x2="${Math.max(xAd, xAs)}" y2="${yPl}" stroke="${val < 100 ? '#fbbf24' : '#60a5fa'}" stroke-width="3.2"/>
            <circle cx="${xAd}" cy="${yPl}" r="4.8" fill="#fff" stroke="#7cb4e8" stroke-width="2"/>
            <circle cx="${xAs}" cy="${yPl}" r="4.8" fill="#fff" stroke="#d99b7c" stroke-width="2"/>`
              : `<text x="${gx(500) + 10}" y="${gy(100) - 6}" fill="#6ee7b7" font-size="10.5" font-weight="700">Y* = 500</text>`
          }
          <text x="40" y="${yPl + 4}" text-anchor="end" fill="#6ee7b7" font-size="10" font-weight="700">PL=${val}</text>
          <text x="348" y="202" text-anchor="end" fill="#9eb3a3" font-size="10">Real GDP (Y)</text>
        </svg>
      `;
    }
    // Math Econ: Demand P(Q)=80-Q and MR(Q)=80-2Q
    const ev = ch.evalAt(val);
    const gx = (q) => 46 + (q / 80) * 296;
    const gy = (p) => 144 - (p / 85) * 116;
    return `
      <svg viewBox="0 0 380 216" style="width:100%;height:auto;display:block">
        <path d="M46 22 V198 M46 144 H352" stroke="rgba(230,236,230,0.55)" stroke-width="1.4" fill="none"/>
        <path d="M${gx(0)} ${gy(80)} L${gx(80)} ${gy(0)}" stroke="#7cb4e8" stroke-width="2.5" fill="none"/>
        <path d="M${gx(0)} ${gy(80)} L${gx(64)} ${gy(-48)}" stroke="#d99b7c" stroke-width="2.4" stroke-dasharray="6 4" fill="none"/>
        <line x1="${gx(val)}" y1="${gy(ev.qd)}" x2="${gx(val)}" y2="${Math.max(144, gy(ev.qs))}" stroke="#6ee7b7" stroke-dasharray="3 3"/>
        <circle cx="${gx(val)}" cy="${gy(ev.qd)}" r="4.8" fill="#fff" stroke="#7cb4e8" stroke-width="2"/>
        <circle cx="${gx(val)}" cy="${gy(ev.qs)}" r="4.8" fill="#6ee7b7"/>
        <circle cx="${gx(40)}" cy="144" r="4.5" fill="#fbbf24"/>
        <text x="${gx(40) + 7}" y="138" fill="#fde68a" font-size="10" font-weight="700">MR=0 (Q*=40, TR=1600)</text>

        <rect x="196" y="24" width="156" height="22" rx="6" fill="rgba(16,29,22,0.94)" stroke="rgba(134,239,172,0.28)"/>
        <text x="274" y="38.5" text-anchor="middle" fill="#bfdbfe" font-size="10" font-weight="700">Q=${val} · P=${ev.qd} · MR=${ev.qs}</text>

        <text x="38" y="147" text-anchor="end" fill="#9eb3a3" font-size="10">0</text>
        <text x="348" y="158" text-anchor="end" fill="#9eb3a3" font-size="10">Output Q</text>
      </svg>
    `;
  }

  function renderBookselfRight(ch) {
    if (bsStep === 3) {
      // 4 Check
      return `
        <span class="demo-badge dark" style="align-self:flex-start;background:#1d3126;color:#a7f3d0">Step 4 · Embedded Understanding Check</span>
        <h4 class="bs-h4">即读即测：检验推导链条</h4>
        <div class="bs-check-card">
          <p class="bs-prose" style="color:#f1f7f2;font-weight:600">${ch.checkQ}</p>
          ${ch.checkOpts
            .map((opt, idx) => {
              const cls = bsQuizChoice === null ? '' : idx === ch.checkAns ? ' ok' : bsQuizChoice === idx ? ' err' : '';
              return `<button type="button" class="bs-opt${cls}" data-bs-qopt="${idx}"><b>${['A', 'B', 'C'][idx]}.</b> ${opt}</button>`;
            })
            .join('')}
          ${
            bsQuizChoice !== null
              ? `<p class="bs-prose" style="font-size:12px;color:${bsQuizChoice === ch.checkAns ? '#86efac' : '#fecaca'}">${
                  bsQuizChoice === ch.checkAns ? ch.checkExp : '再对照左侧计划表核对当前价格下的供需差额方向，或点击下方按钮回图定位。'
                }</p>`
              : ''
          }
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
            <button type="button" class="bs-chap-pill active" data-bs-locate>← 回到 3 Explain 在图上定位该点</button>
            <button type="button" class="bs-chap-pill" data-bs-step="4">进入 5 Think 延伸思辨 →</button>
          </div>
        </div>
      `;
    }

    if (bsStep === 4) {
      // 5 Think
      return `
        <span class="demo-badge dark" style="align-self:flex-start;background:#1d3126;color:#fde68a">Step 5 · Open Economic Inquiry</span>
        <h4 class="bs-h4">真实世界思辨与案例延伸</h4>
        <div class="bs-check-card">
          <p class="bs-prose" style="color:#f1f7f2">${ch.thinkPrompt}</p>
          <button type="button" class="bs-drawer-btn" data-bs-toggle="think">
            <span>${bsThinkOpen ? '▾ 收起 Bookself 参考分析维度' : '▸ 展开 Bookself 参考分析维度'}</span>
            <small style="color:#86efac">不设唯一标准模板</small>
          </button>
          ${bsThinkOpen ? `<div class="bs-drawer-body">${ch.thinkRubric}</div>` : ''}
          <div style="display:flex;gap:8px;margin-top:4px">
            <button type="button" class="bs-chap-pill active" data-bs-step="2">← 返回双栏图解模型</button>
          </div>
        </div>
      `;
    }

    const ev = ch.evalAt(bsPrice);
    return `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
        <h4 class="bs-h4">How the idea works</h4>
        <span class="bs-unit-chip" style="padding:3px 9px;color:#86efac">${ev.state}</span>
      </div>
      <p class="bs-prose" style="font-size:12.5px">
        ${
          bsStep === 0
            ? ch.conceptHook
            : `点击左侧数据表行或拖动下方滑块切换 <button type="button" class="bs-term" data-bs-term="qd">${bsChapter === 'micro' ? 'quantity demanded' : bsChapter === 'macro' ? 'aggregate demand' : 'inverse demand P(Q)'}</button> 与 <button type="button" class="bs-term" data-bs-term="qs">${bsChapter === 'micro' ? 'quantity supplied' : bsChapter === 'macro' ? 'short-run AS' : 'marginal revenue MR'}</button>，实时比对 <button type="button" class="bs-term" data-bs-term="shortage">${bsChapter === 'math' ? 'elastic MR>0' : 'shortage'}</button> 与 <button type="button" class="bs-term" data-bs-term="surplus">${bsChapter === 'math' ? 'inelastic MR<0' : 'surplus'}</button>。`
        }
      </p>
      ${
        bsTermKey && ch.terms[bsTermKey]
          ? `<div class="bs-term-card"><b>${ch.terms[bsTermKey][0]}：</b>${ch.terms[bsTermKey][1]}</div>`
          : ''
      }
      <div class="bs-graph-frame">
        <div class="bs-graph-head">
          <span>Match the plans in the table with the live diagram</span>
          <span class="tabular" style="color:#86efac">${ch.presets
            .map((v) => `<button type="button" class="bs-chap-pill${bsPrice === v ? ' active' : ''}" style="height:24px;padding:0 8px;margin-left:4px" data-bs-val="${v}">${bsChapter === 'micro' ? 'P=' : bsChapter === 'macro' ? 'PL=' : 'Q='}${v}</button>`)
            .join('')}</span>
        </div>
        ${renderBookselfGraph(ch, bsPrice)}
        <div class="bs-price-bar">
          <small style="color:#bfd2c3;font-weight:600">${ch.sliderLabel}：<b class="tabular" style="color:#86efac">${bsPrice}</b></small>
          <input type="range" min="${ch.min}" max="${ch.max}" step="${ch.step}" value="${bsPrice}" data-bs-slider aria-label="${ch.sliderLabel}" />
        </div>
        <div class="bs-legend">
          <span>— Solid: ${bsChapter === 'math' ? 'Demand P(Q)' : 'Demand / AD'} · -- Dashed: ${bsChapter === 'math' ? 'Marginal Revenue MR' : 'Supply / SRAS'}</span>
          <button type="button" class="bs-chap-pill active" style="height:26px" data-bs-step="3">Check your understanding →</button>
        </div>
      </div>
    `;
  }

  const container = document.createElement('div');
  root.append(container);

  // Build isolated sub-shells ONCE so interacting with Bookself, EconQuest, or Subject Matrix never re-renders sibling widgets or flashes background images!
  container.innerHTML = `
    <article class="bs-shell" data-eco-bs aria-label="Bookself 双页交互式电子教材实际体验"></article>

    <article class="eq-shell" data-eco-eq aria-label="EconQuest 三绳木牌闯关实际游玩体验">
      <div class="eq-canyon">
        <img src="/brochure/media/scene-mobile-1db46873.webp" alt="" class="eq-bg" loading="lazy" decoding="async" />
        <div class="eq-wash"></div>

        <div class="eq-layer eq-hud">
          <div class="eq-hud-left">
            <img src="/brochure/media/econ-quest-logo-816e8870.webp" alt="EconQuest" width="118" height="38" style="object-fit:contain" loading="lazy" decoding="async" />
            <span class="demo-badge dark" style="background:rgba(250,204,21,0.18);color:#fde68a">点击拉动下方真木牌闯关</span>
          </div>
          <div class="eq-stats tabular" data-eq-stats></div>
        </div>

        <div class="eq-layer eq-prompt-box" data-eq-prompt></div>
        <div class="eq-layer eq-ropes-stage" data-eq-ropes></div>

        <div class="eq-layer eq-bottom-bar">
          <img src="/brochure/media/teachers-34cadd1a.webp" alt="EconQuest 探险小队" width="96" height="70" class="eq-party-img" loading="lazy" decoding="async" />
          <div class="eq-dialogue" data-eq-dialogue aria-live="polite"></div>
          <div data-eq-next-slot></div>
        </div>
      </div>

      <aside class="eq-telemetry" data-eq-telemetry aria-label="教师端实时同步游戏学习证据"></aside>
    </article>

    <div class="eco-sub-row">
      <article class="eco-box" style="flex-direction:row;align-items:center;gap:16px">
        <img src="/brochure/media/resources.webp" alt="资料库插画" width="82" height="72" style="object-fit:contain;flex:none" loading="lazy" decoding="async" />
        <div style="min-width:0">
          <h3>2027 竞赛与历年真题资料库</h3>
          <p>集中整理 AP 宏微观白皮书、IGCSE 0455 单元讲义、历年真题卷以及 NEC &amp; IEO 经济学竞赛备赛档案。</p>
        </div>
      </article>
      <article class="eco-box" style="flex-direction:row;align-items:center;gap:16px">
        <img src="/brochure/media/nebs.webp" alt="NEBS 模拟股票大赛插画" width="82" height="72" style="object-fit:contain;flex:none" loading="lazy" decoding="async" />
        <div style="min-width:0">
          <h3>NEBS 第三期模拟股票交易大赛</h3>
          <p>连接真实证券市场模拟撮合平台，把宏观利率预期、行业供需分析转化为可检验的持仓决策。</p>
        </div>
      </article>
    </div>

    <div class="mat-box">
      <div class="mat-controls">
        <div>
          <h3 style="margin:0;font-size:20px;color:#102033">${subjects.length} 门已接入课程考纲与工具检视器</h3>
          <small style="color:#5b6b7c;font-size:12.5px">点击任意科目卡片，实时展开该科在系统内的官方单元目录、核心技能与随堂工具</small>
        </div>
        <input type="search" class="mat-search" placeholder="搜索科目（如 经济 / 化学 / 电磁 / 0455）" data-mat-search aria-label="搜索课程" />
      </div>
      <div class="mat-cats" role="tablist" aria-label="按学科门类筛选" style="margin-bottom:16px" data-mat-cats></div>
      <div class="mat-inspector" aria-live="polite" data-mat-inspector></div>
      <div class="mat-grid" data-mat-grid></div>
    </div>
  `;

  const bsHost = container.querySelector('[data-eco-bs]');
  const eqStatsEl = container.querySelector('[data-eq-stats]');
  const eqPromptEl = container.querySelector('[data-eq-prompt]');
  const eqRopesEl = container.querySelector('[data-eq-ropes]');
  const eqDialogueEl = container.querySelector('[data-eq-dialogue]');
  const eqNextSlotEl = container.querySelector('[data-eq-next-slot]');
  const eqTeleEl = container.querySelector('[data-eq-telemetry]');
  const matCatsEl = container.querySelector('[data-mat-cats]');
  const matInspectorEl = container.querySelector('[data-mat-inspector]');
  const matGridEl = container.querySelector('[data-mat-grid]');

  function renderBookself() {
    const ch = bsChapters[bsChapter];
    bsHost.style.setProperty('--bs-font', bsFontScales[bsFontIdx]);
    bsHost.innerHTML = `
      <div class="bs-topbar">
        <div class="bs-chapters" role="tablist" aria-label="切换 Bookself 教材章节">
          <span class="bs-brand-tag">bookself</span>
          ${Object.entries(bsChapters)
            .map(([id, item]) => `<button type="button" class="bs-chap-pill${bsChapter === id ? ' active' : ''}" data-bs-chap="${id}">${item.pill}</button>`)
            .join('')}
        </div>
        <div class="bs-controls">
          <div class="bs-steps" role="tablist" aria-label="Bookself 五步阅读流">
            ${['1 Concept', '2 Read', '3 Explain', '4 Check', '5 Think']
              .map((lbl, idx) => `<button type="button" class="bs-step-btn${bsStep === idx ? ' active' : ''}" data-bs-step="${idx}">${lbl}</button>`)
              .join('')}
          </div>
          <button type="button" class="bs-icon-btn" data-bs-font title="切换阅读字号" aria-label="切换阅读字号">Aa</button>
          <button type="button" class="bs-icon-btn${bsSaved ? ' saved' : ''}" data-bs-save aria-pressed="${bsSaved}" title="收藏当前教材书签">${bsSaved ? '★ 已存书签' : '☆ 书签'}</button>
        </div>
      </div>

      <div class="bs-spread">
        <div class="bs-page-left">
          <div class="bs-unit-chip">
            <span>${ch.unit}</span>
            <strong>${ch.title}</strong>
          </div>
          <h4 class="bs-h4">${ch.headingLeft}</h4>
          <p class="bs-prose">
            At one level, buyers' plans and sellers' plans diverge; at equilibrium, planned quantities match cleanly on the same axes without anyone designing the outcome centrally.
          </p>

          <button type="button" class="bs-drawer-btn" data-bs-toggle="revisit" aria-expanded="${bsRevisitOpen}">
            <span>${bsRevisitOpen ? '▾' : '▸'} Revisit earlier ideas / 回顾前置概念</span>
            <small style="color:#86efac">先修锚点</small>
          </button>
          ${bsRevisitOpen ? `<div class="bs-drawer-body">${ch.revisit}</div>` : ''}

          <button type="button" class="bs-drawer-btn" data-bs-toggle="zh" aria-expanded="${bsZhOpen}">
            <span>${bsZhOpen ? '▾' : '▸'} 中文精读释义</span>
            <small style="color:#86efac">双语对照</small>
          </button>
          ${bsZhOpen ? `<div class="bs-drawer-body">${ch.zhNote}</div>` : ''}

          <div class="bs-table-wrap">
            <table class="bs-table tabular">
              <thead>
                <tr>${ch.cols.map((c) => `<th>${c}</th>`).join('')}</tr>
              </thead>
              <tbody data-bs-tbody>
                ${ch.presets
                  .map((v) => {
                    const row = ch.evalAt(v);
                    const active = Math.abs(bsPrice - v) <= ch.step / 2;
                    return `
                    <tr class="bs-row-btn${active ? ' active' : ''}" data-bs-val="${v}" role="button" tabindex="0" aria-label="切换至数值 ${v}">
                      <td>${row.p}</td>
                      <td>${row.qd}</td>
                      <td>${row.qs}</td>
                      <td>${row.state}</td>
                    </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="bs-page-right" data-bs-right>
          ${renderBookselfRight(ch)}
        </div>
      </div>
    `;
  }

  function syncBookselfSliderFast() {
    const ch = bsChapters[bsChapter];
    const ev = ch.evalAt(bsPrice);
    bsHost.querySelectorAll('tr[data-bs-val]').forEach((tr) => {
      const v = Number(tr.dataset.bsVal);
      tr.classList.toggle('active', Math.abs(bsPrice - v) <= ch.step / 2);
    });
    const rightEl = bsHost.querySelector('[data-bs-right]');
    if (!rightEl) return;
    const stateChip = rightEl.querySelector('.bs-unit-chip');
    if (stateChip) stateChip.textContent = ev.state;
    rightEl.querySelectorAll('button[data-bs-val]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.bsVal) === bsPrice);
    });
    const priceReadout = rightEl.querySelector('.bs-price-bar b.tabular');
    if (priceReadout) priceReadout.textContent = String(bsPrice);
    const svgEl = rightEl.querySelector('.bs-graph-frame svg');
    if (svgEl) svgEl.outerHTML = renderBookselfGraph(ch, bsPrice);
  }

  function renderEconQuest() {
    const lvl = eqLevels[eqLevel];
    const ropeDropA = eqPulled === 0 ? 18 : 0;
    const ropeDropB = eqPulled === 1 ? 18 : 0;
    const ropeDropC = eqPulled === 2 ? 18 : 0;
    const ropePath = `M90 0 Q96 ${56 + ropeDropA} 252 136 M270 0 V${136 + ropeDropB} M450 0 Q446 ${56 + ropeDropC} 288 136`;

    eqStatsEl.innerHTML = `
      <span class="eq-stat-pill" aria-label="剩余生命值">
        <span class="eq-hearts">
          ${[0, 1, 2]
            .map(
              (h) =>
                `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${h < eqHearts ? '#f43f5e' : 'rgba(255,255,255,0.22)'}" d="M12 21s-7.2-4.6-9.5-9C.7 8.4 2.8 4.5 6.8 4.5c2.2 0 3.9 1.2 5.2 2.8 1.3-1.6 3-2.8 5.2-2.8 4 0 6.1 3.9 4.3 7.5-2.3 4.4-9.5 9-9.5 9Z"/></svg>`,
            )
            .join('')}
        </span>
      </span>
      <span class="eq-stat-pill">连胜 ×${eqStreak}</span>
      <span class="eq-stat-pill">${eqCoins} 金币</span>
    `;

    eqPromptEl.innerHTML = `
      <span class="eq-level-tag">${lvl.tag}</span>
      <p class="eq-question">${lvl.q}</p>
    `;

    eqRopesEl.innerHTML = `
      <svg class="eq-ropes-svg" viewBox="0 0 540 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="${ropePath}" fill="none" stroke="#49301f" stroke-width="8" stroke-linecap="round"/>
        <path d="${ropePath}" fill="none" stroke="#c79454" stroke-width="4.5" stroke-linecap="round"/>
        <path d="${ropePath}" fill="none" stroke="#eed294" stroke-width="1.8" stroke-dasharray="3 5" stroke-linecap="round"/>
      </svg>
      <div class="eq-plaques" role="group" aria-label="拉动木牌选择正确答案">
        ${lvl.plaques
          .map((txt, idx) => {
            const isPulled = eqPulled === idx;
            const isWin = isPulled && idx === lvl.ans;
            const isTry = isPulled && idx !== lvl.ans;
            const tilt = ['tilt-a', 'tilt-b', 'tilt-c'][idx];
            return `
            <button type="button" class="eq-plaque ${tilt}${isWin ? ' pulled-win' : ''}${isTry ? ' pulled-try' : ''}" data-eq-pull="${idx}">
              <img src="/brochure/media/wood-plaque-15081fcd.webp" alt="" loading="lazy" decoding="async" />
              <span>${txt}</span>
              ${isWin ? '<small class="eq-plaque-tag">✓ 通关</small>' : isTry ? '<small class="eq-plaque-tag err">再试一次</small>' : ''}
            </button>`;
          })
          .join('')}
      </div>
    `;

    eqDialogueEl.innerHTML =
      eqPulled === null
        ? `<strong>探险向导 Mike：</strong>点击上方三块悬挂木牌之一拉动绳索，右侧将同步展示回传给教师端的真实学习证据！`
        : eqPulled === lvl.ans
          ? `<strong>${lvl.winTitle}</strong>${lvl.winBody}`
          : `<strong class="warn">${lvl.errTitle}</strong>${lvl.errBody}`;

    eqNextSlotEl.innerHTML =
      eqPulled === lvl.ans
        ? eqLevel < eqLevels.length - 1
          ? `<button type="button" class="eq-next-btn" data-eq-next>下一关 →</button>`
          : `<button type="button" class="eq-next-btn" data-eq-reset>全部通关 · 再玩一轮</button>`
        : '';

    eqTeleEl.innerHTML = `
      <div class="eq-tele-head">
        <strong>教师端 · 游戏学习证据实时流</strong>
        <small>与正式作业分数独立呈现 · 未尝试概念自动折叠</small>
      </div>
      <div class="eq-level-pills" role="tablist" aria-label="自由切换体验关卡">
        ${eqLevels
          .map(
            (_, idx) =>
              `<button type="button" class="eq-lvl-pill${eqLevel === idx ? ' active' : ''}" data-eq-lvl="${idx}">关卡 ${idx + 1}</button>`,
          )
          .join('')}
        <button type="button" class="eq-lvl-pill" data-eq-reset>重置状态</button>
      </div>
      <div class="eq-log-list">
        ${eqLevels
          .map((item, idx) => {
            const st = eqRecords[idx];
            const badge =
              st === 'first-try'
                ? '<span style="color:#6ee7b7">★ 一次通关</span>'
                : st === 'retried'
                  ? '<span style="color:#fcd34d">↻ 试错后掌握</span>'
                  : st === 'struggling'
                    ? '<span style="color:#fca5a5">! 存在概念混淆</span>'
                    : '<span style="color:#94a3b8">待尝试 (折叠)</span>';
            const detail =
              st === 'first-try'
                ? '因果链推导稳固，课堂讲评可快速略过。'
                : st === 'retried'
                  ? '经苏格拉底提示后修正，建议课后巩固同源选择题。'
                  : st === 'struggling'
                    ? '已记录干扰项选择倾向，提醒教师课堂追问区分点。'
                    : '学生尚未游玩此节点，教师端默认收在计数折叠目录中。';
            return `
            <div class="eq-log-card">
              <b><span>${item.topic}</span>${badge}</b>
              <small>${detail}</small>
            </div>`;
          })
          .join('')}
      </div>
    `;
  }

  function renderSubjectMatrix() {
    const sel = subjects.find((s) => s.id === selectedSubjId) || subjects[0];
    const filtered = subjects.filter((s) => {
      if (activeCat !== 'all' && catOf(s) !== activeCat) return false;
      if (!searchQ) return true;
      const q = searchQ.toLowerCase();
      return [s.label, s.full, s.english, ...(s.aliases || [])].some((t) => t.toLowerCase().includes(q));
    });

    matCatsEl.innerHTML = categories
      .map(([id, label]) => `<button type="button" class="mat-cat${activeCat === id ? ' active' : ''}" data-cat="${id}">${label}</button>`)
      .join('');

    matInspectorEl.innerHTML = `
      <div>
        <span class="demo-badge dark">${sel.english} · 共 ${sel.units} 个官方单元</span>
        <h4 style="margin-top:8px">${sel.full}</h4>
        <small style="color:#93c5fd;font-size:12px">已配置官方单元目录：</small>
        <div class="mat-unit-tags">
          ${unitsFor(sel)
            .map((u, idx) => `<span>U${idx + 1} · ${u}</span>`)
            .join('')}
        </div>
        <div class="mat-tool-tags" style="margin-top:12px">
          ${toolsForSubject(sel)
            .map((t) => `<span>${t}</span>`)
            .join('')}
        </div>
      </div>
      <div>
        <small style="color:#93c5fd;font-size:12px;display:block;margin-bottom:8px">学情追踪核心技能维度（共 ${sel.skills.length} 项）：</small>
        <div class="mat-skills">
          ${sel.skills
            .slice(0, 4)
            .map(
              (sk) => `
            <div class="mat-skill-item">
              <b>${sk.id}. ${sk.name} (${sk.english})</b>
              <small>${sk.practice}</small>
            </div>`,
            )
            .join('')}
        </div>
      </div>
    `;

    matGridEl.innerHTML = filtered
      .map((s) => {
        const tier = ['micro', 'macro'].includes(s.id) ? 'flagship' : ['igcse-0455', 'psychology', 'chemistry', 'environmental-science'].includes(s.id) ? 'focus' : '';
        const subNote =
          s.id === 'micro'
            ? '36 节互动课件 · 全闭环标杆'
            : s.id === 'macro'
              ? '42 节互动课件 · 全闭环标杆'
              : tier === 'focus'
                ? `${s.units} 单元 · 重点自测与题库`
                : `${s.units} 单元 · ${s.skills.length} 项技能与题库`;
        return `
        <button type="button" class="mat-chip ${tier}${s.id === sel.id ? ' selected' : ''}" data-subj="${s.id}">
          <strong>${s.label}</strong>
          <small>${subNote}</small>
        </button>`;
      })
      .join('');
  }

  container.addEventListener('click', (e) => {
    const chapBtn = e.target.closest('[data-bs-chap]');
    if (chapBtn) {
      bsChapter = chapBtn.dataset.bsChap;
      bsPrice = bsChapters[bsChapter].presets[0];
      bsTermKey = '';
      bsQuizChoice = null;
      bsThinkOpen = false;
      renderBookself();
      return;
    }
    const stepBtn = e.target.closest('[data-bs-step]');
    if (stepBtn) {
      bsStep = Number(stepBtn.dataset.bsStep);
      renderBookself();
      return;
    }
    if (e.target.closest('[data-bs-font]')) {
      bsFontIdx = (bsFontIdx + 1) % bsFontScales.length;
      renderBookself();
      return;
    }
    if (e.target.closest('[data-bs-save]')) {
      bsSaved = !bsSaved;
      renderBookself();
      return;
    }
    const togBtn = e.target.closest('[data-bs-toggle]');
    if (togBtn) {
      const k = togBtn.dataset.bsToggle;
      if (k === 'revisit') bsRevisitOpen = !bsRevisitOpen;
      else if (k === 'zh') bsZhOpen = !bsZhOpen;
      else if (k === 'think') bsThinkOpen = !bsThinkOpen;
      renderBookself();
      return;
    }
    const termBtn = e.target.closest('[data-bs-term]');
    if (termBtn) {
      const k = termBtn.dataset.bsTerm;
      bsTermKey = bsTermKey === k ? '' : k;
      renderBookself();
      return;
    }
    const valRow = e.target.closest('[data-bs-val]');
    if (valRow) {
      bsPrice = Number(valRow.dataset.bsVal);
      if (bsStep > 2) bsStep = 2;
      renderBookself();
      return;
    }
    const qopt = e.target.closest('[data-bs-qopt]');
    if (qopt) {
      bsQuizChoice = Number(qopt.dataset.bsQopt);
      renderBookself();
      return;
    }
    if (e.target.closest('[data-bs-locate]')) {
      bsStep = 2;
      bsPrice = bsChapters[bsChapter].presets[0];
      renderBookself();
      return;
    }
    const pullBtn = e.target.closest('[data-eq-pull]');
    if (pullBtn) {
      const idx = Number(pullBtn.dataset.eqPull);
      eqPulled = idx;
      const lvl = eqLevels[eqLevel];
      if (idx === lvl.ans) {
        if (eqRecords[eqLevel] !== 'first-try' && eqRecords[eqLevel] !== 'retried') {
          eqCoins += eqHadError[eqLevel] ? 60 : 100;
          eqStreak += 1;
        }
        eqRecords[eqLevel] = eqHadError[eqLevel] ? 'retried' : 'first-try';
      } else {
        eqHadError[eqLevel] = true;
        eqRecords[eqLevel] = 'struggling';
        eqStreak = 0;
        eqHearts = Math.max(1, eqHearts - 1);
      }
      renderEconQuest();
      return;
    }
    if (e.target.closest('[data-eq-next]')) {
      eqLevel = (eqLevel + 1) % eqLevels.length;
      eqPulled = null;
      renderEconQuest();
      return;
    }
    const lvlBtn = e.target.closest('[data-eq-lvl]');
    if (lvlBtn) {
      eqLevel = Number(lvlBtn.dataset.eqLvl);
      eqPulled = null;
      renderEconQuest();
      return;
    }
    if (e.target.closest('[data-eq-reset]')) {
      eqLevel = 0;
      eqHearts = 3;
      eqCoins = 120;
      eqStreak = 1;
      eqPulled = null;
      for (let i = 0; i < 3; i++) {
        eqRecords[i] = 'unattempted';
        eqHadError[i] = false;
      }
      renderEconQuest();
      return;
    }
    const cat = e.target.closest('[data-cat]');
    if (cat) {
      activeCat = cat.dataset.cat;
      renderSubjectMatrix();
      return;
    }
    const subj = e.target.closest('[data-subj]');
    if (subj) {
      selectedSubjId = subj.dataset.subj;
      renderSubjectMatrix();
    }
  });

  container.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('tr[data-bs-val]')) {
      e.preventDefault();
      bsPrice = Number(e.target.dataset.bsVal);
      renderBookself();
    }
  });

  container.addEventListener('input', (e) => {
    if (e.target.matches('[data-bs-slider]')) {
      bsPrice = Number(e.target.value);
      syncBookselfSliderFast();
      return;
    }
    if (e.target.matches('[data-mat-search]')) {
      searchQ = e.target.value.trim();
      renderSubjectMatrix();
    }
  });

  renderBookself();
  renderEconQuest();
  renderSubjectMatrix();
}
