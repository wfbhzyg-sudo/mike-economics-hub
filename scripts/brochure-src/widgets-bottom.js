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
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#526273;flex-wrap:wrap;gap:6px">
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

          <div class="stw-pane active" data-stw-pane="periodic"></div>

          <div class="stw-pane" data-stw-pane="formula">
            <div class="fs-subject-bar" role="group" aria-label="切换公式表学科">
              <button type="button" class="fs-subj-pill active" data-fs-subj="chemistry">AP 化学</button>
              <button type="button" class="fs-subj-pill" data-fs-subj="physics-1">AP 物理 1</button>
              <button type="button" class="fs-subj-pill" data-fs-subj="physics-c-em">AP 物理 C 电磁</button>
            </div>
            <div class="fs-host" data-fs-mount></div>
          </div>

          <div class="stw-pane" data-stw-pane="calc">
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

          <div class="stw-pane" data-stw-pane="pdf">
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

    <!-- BEAT 1: Dual-Mode AI Safe Grading -->
    <div class="wf-panel" data-panel="1">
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
    <div class="wf-panel" data-panel="2">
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
    <div class="wf-panel" data-panel="3">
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
    wrap.querySelectorAll('[data-stw-pane]').forEach((p) => p.classList.toggle('active', p.dataset.stwPane === id));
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

  function setBeat(idx) {
    const next = clamp(idx, 0, 3);
    if (next === activeBeat) return;
    activeBeat = next;
    wrap.querySelectorAll('[data-beat]').forEach((b, i) => {
      const on = i === next;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    wrap.querySelectorAll('[data-panel]').forEach((p, i) => p.classList.toggle('active', i === next));
    wrap.querySelector('[data-wf-bar]').style.width = `${(next + 1) * 25}%`;
  }

  wrap.addEventListener('click', (e) => {
    const beatBtn = e.target.closest('[data-beat]');
    if (beatBtn) {
      const b = Number(beatBtn.dataset.beat);
      setBeat(b);
      const stage = document.querySelector('[data-scroll-stage="workflow"]');
      if (stage && window.innerWidth > 860 && !prefersReducedMotion()) {
        const rect = stage.getBoundingClientRect();
        const scrollable = Math.max(0, rect.height - window.innerHeight);
        window.scrollTo({ top: window.scrollY + rect.top + (b / 3) * scrollable * 0.92, behavior: 'smooth' });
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
      if (window.innerWidth <= 860 || prefersReducedMotion()) return;
      setBeat(Math.min(3, Math.floor(p * 3.99)));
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

  function render() {
    const cur = stages[stageIdx];
    grid.innerHTML = `
      <div class="mk-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:12px;min-width:0">
            <img src="${cur.img}" alt="${cur.name}" width="64" height="64" style="border-radius:14px;box-shadow:0 6px 16px rgba(16,32,51,0.12);flex:none" />
            <div style="min-width:0">
              <strong style="font-size:17px;color:#0b1f3a;display:block">${cur.name} · ${cur.prop}</strong>
              <small style="color:#526273;font-size:12.5px">与 EconQuest 探险衣橱及全站阅读记录实时互通</small>
            </div>
          </div>
          <span class="demo-badge tabular">${points} / 100 好感度</span>
        </div>

        <div class="mk-bar"><i style="width:${points}%"></i></div>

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
              <circle cx="152" cy="96" r="10.5" fill="${activeSpot === 'A' ? '#2563eb' : '#0b1f3a'}"/>
              <text x="152" y="100" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">A</text>
            </g>
            <g style="cursor:pointer" data-spot="B">
              <circle cx="152" cy="60" r="10.5" fill="${activeSpot === 'B' ? '#2563eb' : '#0b1f3a'}"/>
              <text x="152" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">B</text>
            </g>
            <g style="cursor:pointer" data-spot="C">
              <circle cx="176" cy="78" r="10.5" fill="${activeSpot === 'C' ? '#d97706' : '#b45309'}"/>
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
              <small style="color:#526273;font-size:12px" data-mk-sub>${activeSpot === 'LOCK' ? '考试策略锁定中' : '启发式读图 · 按近期错因推荐同章练习'}</small>
            </div>
          </div>
          <button type="button" class="fs-subj-pill${activeSpot === 'LOCK' ? ' active' : ''}" data-spot="LOCK">测试模考自动锁屏</button>
        </div>

        <div class="mk-chat-log" role="log" aria-live="polite">
          <div class="mk-msg user" data-mk-user>${spots[activeSpot].user}</div>
          <div class="mk-msg bot" data-mk-bot>${spots[activeSpot].bot}</div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:auto">
          <button type="button" class="fs-subj-pill${activeSpot === 'A' ? ' active' : ''}" data-spot="A">问点 A：MR = MC 产量</button>
          <button type="button" class="fs-subj-pill${activeSpot === 'B' ? ' active' : ''}" data-spot="B">问点 B：需求线定价与利润</button>
          <button type="button" class="fs-subj-pill${activeSpot === 'C' ? ' active' : ''}" data-spot="C">问阴影 C：无谓损失推导</button>
        </div>
      </div>
    `;
  }

  function streamReply(text) {
    clearInterval(streamTimer);
    const botEl = grid.querySelector('[data-mk-bot]');
    if (!botEl || prefersReducedMotion()) return;
    let i = 0;
    botEl.textContent = '';
    streamTimer = setInterval(() => {
      i += 4;
      botEl.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(streamTimer);
    }, 20);
  }

  grid.addEventListener('click', (e) => {
    const stBtn = e.target.closest('[data-stage]');
    if (stBtn) {
      stageIdx = Number(stBtn.dataset.stage);
      points = Math.max(stages[stageIdx].at, stageIdx === 4 ? 92 : stages[stageIdx].at + 8);
      render();
      return;
    }
    const sp = e.target.closest('[data-spot]');
    if (sp) {
      activeSpot = sp.dataset.spot;
      if (activeSpot !== 'LOCK') {
        points = Math.min(100, points + 5);
        stageIdx = stages.filter((s) => points >= s.at).length - 1;
      }
      render();
      streamReply(spots[activeSpot].bot);
    }
  });

  render();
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

  function bandClass(val) {
    if (val === null) return 'band-pending';
    const b = scoreBand(val);
    return `band-${b ? b.level : 1}`;
  }

  function render() {
    if (role === 'teacher') {
      const visibleRows = roster
        .map((r, idx) => ({ ...r, idx }))
        .filter((r) => filter === 'all' || r.flags.some((f) => f === '待订正' || f === '待复核'));
      const curRow = roster[selRow] || roster[0];
      const curVal = curRow.scores[selCol];
      const curBand = curVal !== null ? scoreBand(curVal) : null;

      shell.innerHTML = `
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
          <div class="tw-box">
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

            <div style="margin-top:14px;padding:13px 15px;border-radius:12px;background:rgba(255,255,255,0.06);font-size:13px;line-height:1.6">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:4px">
                <strong style="color:#93c5fd">${curRow.name} · ${cols[selCol]}</strong>
                <span class="tabular" style="color:#6ee7b7">${curVal === null ? '状态：AI 初批转教师人工复核' : `得分率 ${curVal}% · 课堂参考 AP ${curBand.level}`}</span>
              </div>
              <span style="color:#cbd5e1">${curRow.note}</span>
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
            <svg viewBox="0 0 320 92" style="width:100%;height:auto;background:#f4f1e8;border-radius:10px;padding:6px">
              <path d="M24 72 L92 64 L160 52 L228 43 L296 26" stroke="#2563eb" stroke-width="2.6" fill="none" stroke-linecap="round"/>
              <path d="M24 78 L92 70 L160 65 L228 58 L296 49" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
              <circle cx="296" cy="26" r="4.5" fill="#10b981"/>
              <text x="28" y="18" fill="#1e3a5f" font-size="10.5" font-weight="700">实线：订正后掌握率 · 虚线：首次作答均值</text>
            </svg>
          </div>
        </div>
      `;
    } else {
      const targetSubj = subjects.find((s) => s.id === stuCourseId) || subjects[0];
      const sampleRates = [88, 81, 73, 64, 77];

      shell.innerHTML = `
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
            <div style="display:flex;flex-direction:column;gap:11px">
              ${targetSubj.skills
                .map((sk, idx) => {
                  const r = sampleRates[idx % sampleRates.length];
                  return `
                  <div style="padding:10px 12px;border-radius:11px;background:rgba(255,255,255,0.06)">
                    <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px">
                      <strong>${sk.id}. ${sk.name} <small style="color:#93c5fd;font-weight:500">(${sk.english})</small></strong>
                      <b class="tabular" style="color:${r >= 75 ? '#6ee7b7' : '#fcd34d'}">${r}%</b>
                    </div>
                    <div class="lc-bar-track" style="height:8px;margin-bottom:6px"><i style="width:${r}%;background:${r >= 75 ? '#34d399' : '#f59e0b'}"></i></div>
                    <small style="color:#cbd5e1;font-size:11.5px">练习建议：${sk.practice}</small>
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
  }

  shell.addEventListener('click', (e) => {
    const rbtn = e.target.closest('[data-role]');
    if (rbtn) {
      role = rbtn.dataset.role;
      render();
      return;
    }
    const fbtn = e.target.closest('[data-filter]');
    if (fbtn) {
      filter = fbtn.dataset.filter;
      render();
      return;
    }
    const cell = e.target.closest('[data-cell]');
    if (cell) {
      const [r, c] = cell.dataset.cell.split(':').map(Number);
      selRow = r;
      selCol = c;
      render();
      return;
    }
    const sc = e.target.closest('[data-stu-course]');
    if (sc) {
      stuCourseId = sc.dataset.stuCourse;
      render();
    }
  });

  render();
}

/* =====================================================================
   8. ECOSYSTEM PLAYABLE CARDS & 28-SUBJECT INSPECTOR (#ecosystem)
   ===================================================================== */
export function mountEcosystemInspector(host, cssText, sharedSheet) {
  if (!host) return;
  const root = createClosedRoot(host, cssText, sharedSheet);

  let bookTab = 2;
  let ropeAns = null;
  let activeCat = 'all';
  let searchQ = '';
  let selectedSubjId = 'micro';

  const bookTabs = [
    ['1 Concept', '先用一个直觉生活锚点提出核心冲突，不堆砌术语定义。'],
    ['2 Read', '中英双语精读段落，随时点击展开前置概念回顾与页边批注。'],
    ['3 Explain', '左文右图同屏对照：在真实数据表与供需曲线上验证市场出清。'],
    ['4 Check', '嵌入式理解检验小问，答错即时定位回对应推导步骤。'],
    ['5 Think', '开放式延伸思辨题，连接真实宏观政策与产业案例。'],
  ];

  function catOf(s) {
    if (s.family === 'economics') return 'economics';
    if (s.family === 'math') return 'math';
    if (['science', 'psychology', 'environmental-science'].includes(s.family)) return 'science';
    if (s.family === 'cs') return 'cs';
    if (s.family === 'history') return 'history';
    return 'lang';
  }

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

  const container = document.createElement('div');
  root.append(container);

  function render() {
    const sel = subjects.find((s) => s.id === selectedSubjId) || subjects[0];
    const filtered = subjects.filter((s) => {
      if (activeCat !== 'all' && catOf(s) !== activeCat) return false;
      if (!searchQ) return true;
      const q = searchQ.toLowerCase();
      return [s.label, s.full, s.english, ...(s.aliases || [])].some((t) => t.toLowerCase().includes(q));
    });

    container.innerHTML = `
      <div class="eco-showcase">
        <article class="eco-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 10px">
            <h3>${handdrawnIcon('book')} Bookself 交互式电子教材</h3>
            <span class="demo-badge">微观 · 宏观 · 数理经济</span>
          </div>
          <img src="/brochure/media/reader-equilibrium-9faac146.webp" alt="Bookself 真实双栏阅读与供需均衡界面" class="bookself-shot" loading="lazy" decoding="async" />
          <div style="display:flex;flex-wrap:wrap;gap:5px">
            ${bookTabs
              .map(([name], i) => `<button type="button" class="fs-subj-pill${i === bookTab ? ' active' : ''}" data-btab="${i}">${name}</button>`)
              .join('')}
          </div>
          <p style="font-size:13px;color:#1e3a5f;font-weight:500">${bookTabs[bookTab][1]}</p>
        </article>

        <article class="eco-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 10px">
            <h3>${handdrawnIcon('game')} EconQuest 三绳推导闯关</h3>
            <span class="demo-badge">游戏证据直通教师端</span>
          </div>
          <div class="quest-stage">
            <img src="/brochure/media/scene-mobile-1db46873.webp" alt="" class="quest-bg" loading="lazy" decoding="async" />
            <div class="quest-inner">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <img src="/brochure/media/econ-quest-logo-816e8870.webp" alt="EconQuest" width="112" height="36" style="object-fit:contain" loading="lazy" decoding="async" />
                <span style="font-size:11.5px;color:#fde68a;font-weight:700">试玩一题：拉动正确木牌</span>
              </div>
              <p style="color:#ffffff;font-size:13.5px;font-weight:600">芯片制造工艺突破降低了边际生产成本，在同一市场价格下厂商会：</p>
              <div class="rope-btns">
                <button type="button" class="rope-btn${ropeAns === 0 ? ' try' : ''}" data-rope="0">面对更大需求量</button>
                <button type="button" class="rope-btn${ropeAns === 1 ? ' win' : ''}" data-rope="1">供给更多产出</button>
                <button type="button" class="rope-btn${ropeAns === 2 ? ' try' : ''}" data-rope="2">供给更少产出</button>
              </div>
              <small style="color:${ropeAns === 1 ? '#6ee7b7' : '#e2e8f0'};font-size:12px">
                ${
                  ropeAns === null
                    ? '点击上方三块木牌之一验证传导方向。'
                    : ropeAns === 1
                      ? '通关成功！技术进步使供给曲线向右移动，同一价格下供给量增加。'
                      : '再想一步：技术进步改变的是生产成本（供给曲线平移），而非消费者偏好。'
                }
              </small>
            </div>
          </div>
        </article>
      </div>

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
          <input type="search" class="mat-search" placeholder="搜索科目（如 经济 / 化学 / 电磁 / 0455）" value="${searchQ.replaceAll('"', '&quot;')}" data-mat-search aria-label="搜索课程" />
        </div>

        <div class="mat-cats" role="tablist" aria-label="按学科门类筛选" style="margin-bottom:16px">
          ${categories
            .map(([id, label]) => `<button type="button" class="mat-cat${activeCat === id ? ' active' : ''}" data-cat="${id}">${label}</button>`)
            .join('')}
        </div>

        <div class="mat-inspector" aria-live="polite">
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
        </div>

        <div class="mat-grid">
          ${filtered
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
            .join('')}
        </div>
      </div>
    `;
  }

  container.addEventListener('click', (e) => {
    const btab = e.target.closest('[data-btab]');
    if (btab) {
      bookTab = Number(btab.dataset.btab);
      render();
      return;
    }
    const rope = e.target.closest('[data-rope]');
    if (rope) {
      ropeAns = Number(rope.dataset.rope);
      render();
      return;
    }
    const cat = e.target.closest('[data-cat]');
    if (cat) {
      activeCat = cat.dataset.cat;
      render();
      return;
    }
    const subj = e.target.closest('[data-subj]');
    if (subj) {
      selectedSubjId = subj.dataset.subj;
      render();
    }
  });

  container.addEventListener('input', (e) => {
    if (e.target.matches('[data-mat-search]')) {
      searchQ = e.target.value.trim();
      const pos = e.target.selectionStart;
      render();
      const nextInput = container.querySelector('[data-mat-search]');
      if (nextInput) {
        nextInput.focus({ preventScroll: true });
        try { nextInput.setSelectionRange(pos, pos); } catch {}
      }
    }
  });

  render();
}
