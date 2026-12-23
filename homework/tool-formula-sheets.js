import {escapeHTML as h} from './search-text.js';

function sheet(title,groups) {
  return {title,sections:Object.entries(groups).map(([name,equations],i)=>({id:'section-'+i,title:name,equations}))};
}

export const FORMULA_SHEETS = Object.freeze({
  statistics: sheet('统计公式', {
    '描述统计': [
      ['x̄ = Σxᵢ / n','样本均值'], ['s² = Σ(xᵢ − x̄)² / (n − 1)','样本方差'],
      ['z = (x − μ) / σ','标准化'], ['ŷ = ȳ + r(sᵧ/sₓ)(x − x̄)','最小二乘回归线'], ['e = y − ŷ','残差']
    ],
    '概率与分布': [
      ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)','加法法则'], ['P(A | B) = P(A ∩ B) / P(B)','条件概率，P(B) > 0'],
      ['E(X) = Σ xᵢpᵢ','离散期望'], ['μ = np，σ² = np(1 − p)','二项分布'], ['P(X = k) = (1 − p)ᵏ⁻¹ p','几何分布，首次成功']
    ],
    '推断': [
      ['估计值 ± 临界值 × SE','双侧置信区间'], ['SE = s / √n','单样本均值'],
      ['SE = √[p̂(1 − p̂)/n]','单样本比例区间'], ['z = (p̂ − p₀) / √[p₀(1 − p₀)/n]','单样本比例检验'],
      ['χ² = Σ (O − E)² / E','卡方统计量'], ['df = (r − 1)(c − 1)','双向列联表自由度']
    ]
  }),
  biology: sheet('生物公式', {
    '生物统计': [
      ['x̄ = Σxᵢ / n','样本均值'], ['s = √[Σ(xᵢ − x̄)² / (n − 1)]','样本标准差'],
      ['SE = s / √n','均值标准误'], ['χ² = Σ (O − E)² / E','卡方检验，观察数 O，期望数 E']
    ],
    '水势与遗传': [
      ['Ψ = Ψₚ + Ψₛ','水势，压力势加溶质势'], ['Ψₛ = −iCRT','T 用 K，R = 0.0831 L·bar/(mol·K)'],
      ['p + q = 1','两个等位基因频率'], ['p² + 2pq + q² = 1','Hardy-Weinberg 平衡下基因型频率']
    ],
    '种群生态': [
      ['dN/dt = rₘₐₓ N','指数增长'], ['dN/dt = rₘₐₓ N (1 − N/K)','逻辑斯蒂增长，K 为环境容纳量'],
      ['1 − Σ(nᵢ/N)²','Simpson 多样性指数，nᵢ 为物种 i 个体数']
    ]
  }),
  csa: sheet('Java 速查', {
    'Object 与 String': [
      ['obj.equals(other)','按类定义判断相等'], ['obj.toString()','返回字符串表示'],
      ['s.length()','字符串长度'], ['s.substring(i, j)','从 i 到 j 前一位'], ['s.substring(i)','从 i 到末尾'],
      ['s.indexOf(str)','首次匹配下标，未找到返回 −1'], ['s.compareTo(t)','按字典顺序比较，结果可正、零或负']
    ],
    'ArrayList': [
      ['list.size()','元素数'], ['list.add(x)','追加元素'], ['list.add(i, x)','在 i 处插入'],
      ['list.get(i)','读取下标 i'], ['list.set(i, x)','替换并返回旧值'], ['list.remove(i)','按 int 下标移除并返回元素']
    ],
    'Math': [
      ['Math.abs(x)','绝对值'], ['Math.sqrt(x)','平方根'], ['Math.pow(x, y)','x 的 y 次方'], ['Math.random()','返回 [0, 1) 内的 double']
    ]
  }),
  csp: sheet('CSP 伪代码', {
    '表达式': [
      ['x ← expression','赋值'], ['DISPLAY(x) / INPUT()','输出 / 读取输入'], ['a MOD b','非负整数相除的余数，b > 0'],
      ['RANDOM(a, b)','包含两端的随机整数'], ['NOT / AND / OR','逻辑非、与、或']
    ],
    '控制与过程': [
      ['IF (condition) { … } ELSE { … }','条件分支'], ['REPEAT n TIMES { … }','固定次数循环'],
      ['REPEAT UNTIL (condition) { … }','条件为真时停止，可能执行零次'], ['PROCEDURE f(x) { RETURN(value) }','过程与返回值']
    ],
    '列表与移动': [
      ['L[i] / LENGTH(L)','从 1 开始的下标 / 列表长度'], ['INSERT(L, i, v) / APPEND(L, v)','按位置插入 / 追加'],
      ['REMOVE(L, i)','删除位置 i 的值'], ['FOR EACH x IN L { … }','按顺序遍历'],
      ['CAN_MOVE(direction) / MOVE_FORWARD()','判断能否移动 / 前进一步'], ['ROTATE_LEFT() / ROTATE_RIGHT()','原地向左 / 右转 90°']
    ]
  }),
  calculus: sheet('微积分公式', {
    '导数': [
      ['(xⁿ)′ = nxⁿ⁻¹','幂函数，在可导区间内'], ['(eˣ)′ = eˣ，(ln x)′ = 1/x','指数与自然对数，ln 要求 x > 0'],
      ['(sin x)′ = cos x，(cos x)′ = −sin x','弧度制'], ['(uv)′ = u′v + uv′','乘积法则'],
      ['(u/v)′ = (u′v − uv′)/v²','商法则，v ≠ 0'], ['[f(g(x))]′ = f′(g(x))g′(x)','链式法则']
    ],
    '积分': [
      ['∫xⁿ dx = xⁿ⁺¹/(n + 1) + C','n ≠ −1'], ['∫dx/x = ln|x| + C','x ≠ 0'],
      ['∫eˣ dx = eˣ + C','指数函数'], ['∫cos x dx = sin x + C','余弦'], ['∫sin x dx = −cos x + C','正弦'],
      ['∫ₐᵇ f(x) dx = F(b) − F(a)','f 连续，F′ = f']
    ]
  }),
  micro: sheet('微观经济公式', {
    '弹性': [
      ['Eᴅ = %ΔQᴅ / %ΔP','需求价格弹性，比较大小用绝对值'], ['Eₛ = %ΔQₛ / %ΔP','供给价格弹性'],
      ['%ΔX = 100 × (X₂ − X₁) / [(X₁ + X₂)/2]','中点法百分比变化'],
      ['Eₓᵧ = %ΔQₓ / %ΔPᵧ','交叉价格弹性'], ['Eᵢ = %ΔQᴅ / %ΔI','收入弹性']
    ],
    '收益与成本': [
      ['TR = P × Q','总收益'], ['π = TR − TC','经济利润，成本含隐性成本'], ['MC = ΔTC / ΔQ','边际成本'],
      ['MR = ΔTR / ΔQ','边际收益'], ['ATC = AFC + AVC','平均总成本']
    ]
  }),
  macro: sheet('宏观经济公式', {
    '乘数': [
      ['MPC + MPS = 1','边际消费倾向与边际储蓄倾向'], ['kᴳ = 1 / MPS','简单支出乘数，忽略进口与比例税'],
      ['kᵀ = −MPC / MPS','简单定额税乘数'], ['m = 1 / rr','简单货币乘数上限，准备金率为正、无现金漏损和超额准备金']
    ],
    '宏观指标': [
      ['GDP = C + I + G + (X − M)','支出法'], ['GDP deflator = 100 × 名义 GDP / 实际 GDP','GDP 平减指数'],
      ['π = 100 × (CPIₜ − CPIₜ₋₁) / CPIₜ₋₁','CPI 通胀率（%）'], ['r ≈ i − π','实际利率近似值'],
      ['100 × 失业人数 / 劳动力人数','失业率（%）']
    ]
  }),

  'chemistry': {
    title: 'AP 化学公式与常数表',
    sections: [
      {
        id: 'atomic',
        title: '原子结构 (Atomic Structure)',
        equations: [
          ['E = hν', '光子能量'],
          ['c = λν', '光速、波长与频率'],
        ],
      },
      {
        id: 'eq',
        title: '化学平衡与酸碱 (Equilibrium & Acids/Bases)',
        equations: [
          ['K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / ([A]<sup>a</sup>[B]<sup>b</sup>)', '浓度平衡常数 (aA + bB ⇌ cC + dD)'],
          ['K<sub>p</sub> = (P<sub>C</sub>)<sup>c</sup>(P<sub>D</sub>)<sup>d</sup> / ((P<sub>A</sub>)<sup>a</sup>(P<sub>B</sub>)<sup>b</sup>)', '分压平衡常数'],
          ['K<sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>] / [HA]', '弱酸电离常数'],
          ['K<sub>b</sub> = [OH<sup>−</sup>][HB<sup>+</sup>] / [B]', '弱碱电离常数'],
          ['K<sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.0 × 10<sup>−14</sup> (25°C) = K<sub>a</sub> · K<sub>b</sub>', '水的离子积'],
          ['pH = −log[H<sup>+</sup>] ， pOH = −log[OH<sup>−</sup>]', 'pH 与 pOH 定义'],
          ['14 = pH + pOH (25°C)', '常温酸碱关系'],
          ['pH = pK<sub>a</sub> + log([A<sup>−</sup>] / [HA])', 'Henderson-Hasselbalch 缓冲方程'],
          ['pK<sub>a</sub> = −log K<sub>a</sub> ， pK<sub>b</sub> = −log K<sub>b</sub>', '电离常数负对数'],
        ],
      },
      {
        id: 'kinetics',
        title: '化学动力学 (Kinetics)',
        equations: [
          ['[A]<sub>t</sub> − [A]<sub>0</sub> = −kt', '零级反应积分速率方程'],
          ['ln[A]<sub>t</sub> − ln[A]<sub>0</sub> = −kt', '一级反应积分速率方程'],
          ['1/[A]<sub>t</sub> − 1/[A]<sub>0</sub> = kt', '二级反应积分速率方程'],
          ['t<sub>1/2</sub> = 0.693 / k', '一级反应半衰期'],
        ],
      },
      {
        id: 'gas',
        title: '气体、液体与溶液 (Gases, Liquids & Solutions)',
        equations: [
          ['PV = nRT', '理想气体状态方程'],
          ['P<sub>A</sub> = P<sub>total</sub> · X<sub>A</sub> ， X<sub>A</sub> = n<sub>A</sub> / n<sub>total</sub>', '道尔顿分压与摩尔分数'],
          ['P<sub>total</sub> = P<sub>A</sub> + P<sub>B</sub> + P<sub>C</sub> + …', '混合气体总压'],
          ['n = m / M', '物质的量 (质量 / 摩尔质量)'],
          ['K = °C + 273.15', '热力学温度换算'],
          ['D = m / V', '密度'],
          ['KE = ½mv<sup>2</sup>', '分子动能'],
          ['M = n<sub>solute</sub> / L<sub>solution</sub>', '物质的量浓度 (Molarity)'],
          ['A = εbc', 'Beer-Lambert 吸光度定律'],
        ],
      },
      {
        id: 'thermo',
        title: '热力学与电化学 (Thermodynamics & Electrochemistry)',
        equations: [
          ['q = mcΔT', '比热容热量计算'],
          ['ΔS° = ∑S°<sub>products</sub> − ∑S°<sub>reactants</sub>', '标准反应熵变'],
          ['ΔH° = ∑ΔH°<sub>f,products</sub> − ∑ΔH°<sub>f,reactants</sub>', '标准反应焓变'],
          ['ΔG° = ∑ΔG°<sub>f,products</sub> − ∑ΔG°<sub>f,reactants</sub>', '标准吉布斯自由能变'],
          ['ΔG° = ΔH° − TΔS°', '标准反应自由能与焓、熵的关系'],
          ['ΔG° = −RT ln K', '自由能与平衡常数'],
          ['ΔG° = −nFE°', '自由能与标准电池电动势'],
          ['I = q / t', '电流定义 (电荷量 / 时间)'],
          ['E<sub>cell</sub> = E°<sub>cell</sub> − (RT / nF) ln Q', 'Nernst 能斯特方程'],
        ],
      },
      {
        id: 'constants',
        title: '官方常数与换算 (Constants & Conversions)',
        constants: [
          ['N_A = 6.022 × 10²³ mol⁻¹', '阿伏伽德罗常数 (Avogadro)', '6.022e23'],
          ['R = 8.314 J·mol⁻¹·K⁻¹', '气体常数 (能量单位)', '8.314'],
          ['R = 0.08206 L·atm·mol⁻¹·K⁻¹', '气体常数 (L·atm)', '0.08206'],
          ['R = 62.36 L·torr·mol⁻¹·K⁻¹', '气体常数 (L·torr)', '62.36'],
          ['F = 96485 C·mol⁻¹', '法拉第常数 (Faraday)', '96485'],
          ['h = 6.626 × 10⁻³⁴ J·s', '普朗克常数 (Planck)', '6.626e-34'],
          ['c = 2.998 × 10⁸ m·s⁻¹', '真空光速', '2.998e8'],
          ['1 atm = 101325 Pa = 760 torr', '标准大气压换算 (Pa)', '101325'],
          ['V_m (STP) = 22.4 L·mol⁻¹', 'STP 摩尔体积 (273.15 K, 1 atm)', '22.4'],
        ],
      },
    ],
  },

  'physics-1': {
    title: 'AP 物理 1 公式与常数表',
    sections: [
      {
        id: 'kinematics',
        title: '运动学与牛顿力学 (Mechanics)',
        equations: [
          ['v<sub>x</sub> = v<sub>x0</sub> + a<sub>x</sub>t', '匀变速速度公式'],
          ['x = x<sub>0</sub> + v<sub>x0</sub>t + ½a<sub>x</sub>t<sup>2</sup>', '匀变速位移公式'],
          ['v<sub>x</sub><sup>2</sup> = v<sub>x0</sub><sup>2</sup> + 2a<sub>x</sub>(x − x<sub>0</sub>)', '速度-位移关系'],
          ['a<sub>sys</sub> = ∑F / m<sub>sys</sub>', '牛顿第二定律'],
          ['|F<sub>f</sub>| ≤ μ|F<sub>n</sub>|', '滑动与最大静摩擦力'],
          ['a<sub>c</sub> = v<sup>2</sup> / r', '向心加速度'],
          ['|F<sub>g</sub>| = G m<sub>1</sub>m<sub>2</sub> / r<sup>2</sup>', '万有引力定律'],
        ],
      },
      {
        id: 'energy-momentum',
        title: '功、能量与动量 (Energy & Momentum)',
        equations: [
          ['ΔE = W = F<sub>∥</sub>d = Fd cos θ', '恒力做功'],
          ['K = ½mv<sup>2</sup>', '平动动能'],
          ['ΔU<sub>g</sub> = mgΔy', '近地重力势能变化'],
          ['U<sub>g</sub> = −G m<sub>1</sub>m<sub>2</sub> / r', '万有引力势能'],
          ['U<sub>s</sub> = ½k(Δx)<sup>2</sup> ， |F<sub>s</sub>| = k|Δx|', '弹性势能与胡克定律'],
          ['P<sub>avg</sub> = ΔE / Δt ， P = F<sub>∥</sub>v', '平均功率与瞬时功率'],
          ['p = mv', '线动量'],
          ['J = F<sub>avg</sub>Δt = Δp', '动量定理与冲量'],
          ['v<sub>cm</sub> = ∑m<sub>i</sub>v<sub>i</sub> / ∑m<sub>i</sub>', '质心速度'],
        ],
      },
      {
        id: 'rotation-shm',
        title: '转动与简谐振动 (Rotation & SHM)',
        equations: [
          ['ω = ω<sub>0</sub> + αt', '角速度公式'],
          ['θ = θ<sub>0</sub> + ω<sub>0</sub>t + ½αt<sup>2</sup>', '角位移公式'],
          ['ω<sup>2</sup> = ω<sub>0</sub><sup>2</sup> + 2α(θ − θ<sub>0</sub>)', '角速度-角位移关系'],
          ['v = rω ， a<sub>T</sub> = rα', '线量与角量关系'],
          ['τ = r<sub>⊥</sub>F = rF sin θ', '力矩定义'],
          ['α<sub>sys</sub> = ∑τ / I<sub>sys</sub>', '转动牛顿第二定律'],
          ['I = I<sub>cm</sub> + Md<sup>2</sup>', '平行轴定理'],
          ['K<sub>rot</sub> = ½Iω<sup>2</sup> ， W = τΔθ', '转动动能与力矩做功'],
          ['L = Iω = rmv sin θ ， ΔL = τΔt', '角动量与角冲量'],
          ['T = 1 / f', '周期与频率'],
          ['T<sub>s</sub> = 2π√(m / k)', '弹簧振子周期'],
          ['T<sub>p</sub> = 2π√(ℓ / g)', '单摆周期'],
          ['x(t) = A cos(2πft)', '简谐振动位移'],
        ],
      },
      {
        id: 'fluids',
        title: '流体力学 (Fluids)',
        equations: [
          ['ρ = m / V', '流体密度'],
          ['P = F<sub>⊥</sub> / A', '压强定义'],
          ['P = P<sub>0</sub> + ρgh', '静止流体压强与深度关系'],
          ['F<sub>b</sub> = ρVg', '阿基米德浮力定律'],
          ['A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub>', '不可压缩流体连续性方程'],
          ['P<sub>1</sub> + ρgy<sub>1</sub> + ½ρv<sub>1</sub><sup>2</sup> = P<sub>2</sub> + ρgy<sub>2</sub> + ½ρv<sub>2</sub><sup>2</sup>', '伯努利方程 (Bernoulli)'],
        ],
      },
      {
        id: 'constants',
        title: '物理常数 (Physical Constants)',
        constants: [
          ['g = 9.8 m·s⁻²', '地球表面重力加速度', '9.8'],
          ['G = 6.67 × 10⁻¹¹ N·m²·kg⁻²', '万有引力常数', '6.67e-11'],
          ['c = 3.00 × 10⁸ m·s⁻¹', '真空光速', '3.00e8'],
          ['P₀ = 1.0 × 10⁵ Pa', '大气压近似值 (约 1 atm)', '1.0e5'],
        ],
      },
    ],
  },

  'physics-2': {
    title: 'AP 物理 2 公式与常数表',
    sections: [
      {
        id: 'thermo',
        title: '热力学与分子动理论 (Thermodynamics)',
        equations: [
          ['PV = nRT = Nk<sub>B</sub>T', '理想气体状态方程'],
          ['K<sub>avg</sub> = (3/2)k<sub>B</sub>T', '单原子分子平均平动动能'],
          ['v<sub>rms</sub> = √(3RT / M) = √(3k<sub>B</sub>T / m)', '方均根速率'],
          ['W = −PΔV', '等压过程中外界对气体做功'],
          ['ΔU = Q + W', '热力学第一定律'],
          ['Q / Δt = kAΔT / L', '热传导速率'],
          ['e = |W| / |Q<sub>H</sub>| ， e<sub>ideal</sub> = (T<sub>H</sub> − T<sub>C</sub>) / T<sub>H</sub>', '热机效率与卡诺效率'],
        ],
      },
      {
        id: 'elec',
        title: '静电场与直流电路 (Electricity & Circuits)',
        equations: [
          ['|F<sub>E</sub>| = k|q<sub>1</sub>q<sub>2</sub>| / r<sup>2</sup> = (1 / 4πε<sub>0</sub>)|q<sub>1</sub>q<sub>2</sub>| / r<sup>2</sup>', '库仑定律'],
          ['E = F<sub>E</sub> / q', '电场强度'],
          ['U<sub>E</sub> = k q<sub>1</sub>q<sub>2</sub> / r ， ΔV = ΔU<sub>E</sub> / q', '电势能与电势差'],
          ['|E<sub>avg</sub>| = |ΔV / Δr|', '匀强电场与电势差'],
          ['C = Q / ΔV = κε<sub>0</sub>A / d', '平行板电容器电容'],
          ['U<sub>C</sub> = ½QΔV = ½C(ΔV)<sup>2</sup>', '电容器储能'],
          ['I = Δq / Δt ， R = ρℓ / A', '电流与电阻定律'],
          ['I = ΔV / R ， P = IΔV = I<sup>2</sup>R = (ΔV)<sup>2</sup> / R', '欧姆定律与电功率'],
          ['R<sub>s</sub> = ∑R<sub>i</sub> ， 1/R<sub>p</sub> = ∑(1/R<sub>i</sub>)', '串并联等效电阻'],
          ['C<sub>p</sub> = ∑C<sub>i</sub> ， 1/C<sub>s</sub> = ∑(1/C<sub>i</sub>)', '串并联等效电容'],
        ],
      },
      {
        id: 'mag',
        title: '磁场与电磁感应 (Magnetism & Induction)',
        equations: [
          ['|F<sub>B</sub>| = |q|vB sin θ', '洛伦兹力'],
          ['|F<sub>B</sub>| = IℓB sin θ', '安培力'],
          ['B = μ<sub>0</sub>I / (2πr)', '长直导线磁场'],
          ['Φ<sub>B</sub> = BA cos θ', '磁通量'],
          ['|ε| = |ΔΦ<sub>B</sub> / Δt| ， ε = Bℓv', '法拉第电磁感应与动生电动势'],
        ],
      },
      {
        id: 'optics-modern',
        title: '光学、波动与近代物理 (Optics & Modern)',
        equations: [
          ['v = λf ， n = c / v', '波速与折射率'],
          ['n<sub>1</sub> sin θ<sub>1</sub> = n<sub>2</sub> sin θ<sub>2</sub>', '斯涅尔折射定律 (Snell)'],
          ['1/s<sub>i</sub> + 1/s<sub>o</sub> = 1/f ， |M| = |h<sub>i</sub>/h<sub>o</sub>| = |s<sub>i</sub>/s<sub>o</sub>|', '球面镜与薄透镜成像公式'],
          ['ΔL = mλ ， d sin θ = mλ', '双缝/光栅干涉明纹条件'],
          ['E = hf ， K<sub>max</sub> = hf − φ', '光子能量与光电效应方程'],
          ['λ = h / p', '德布罗意物质波波长'],
          ['E = mc<sup>2</sup>', '质能方程'],
          ['N(t) = N<sub>0</sub>e<sup>−λt</sup> ， t<sub>1/2</sub> = ln 2 / λ', '放射性衰变定律'],
        ],
      },
      {
        id: 'constants',
        title: '物理 2 常用常数 (Constants)',
        constants: [
          ['e = 1.60 × 10⁻¹⁹ C', '元电荷', '1.60e-19'],
          ['k = 8.99 × 10⁹ N·m²·C⁻²', '静电力常数 (1/4πε₀)', '8.99e9'],
          ['ε₀ = 8.85 × 10⁻¹² C²·N⁻¹·m⁻²', '真空介电常数', '8.85e-12'],
          ['μ₀ = 1.257 × 10⁻⁶ T·m·A⁻¹', '真空磁导率 (4π×10⁻⁷)', '1.257e-6'],
          ['k_B = 1.38 × 10⁻²³ J·K⁻¹', '玻尔兹曼常数', '1.38e-23'],
          ['h = 6.63 × 10⁻³⁴ J·s', '普朗克常数', '6.63e-34'],
          ['c = 3.00 × 10⁸ m·s⁻¹', '真空光速', '3.00e8'],
          ['m_e = 9.11 × 10⁻³¹ kg', '电子静止质量', '9.11e-31'],
          ['m_p = 1.67 × 10⁻²⁷ kg', '质子静止质量', '1.67e-27'],
        ],
      },
    ],
  },

  'physics-c-mech': {
    title: 'AP 物理 C：力学公式与常数表',
    sections: [
      {
        id: 'calc-kinematics',
        title: '微积分运动学与动力学 (Kinematics & Dynamics)',
        equations: [
          ['v<sub>x</sub> = dx / dt ， a<sub>x</sub> = dv<sub>x</sub> / dt = d<sup>2</sup>x / dt<sup>2</sup>', '瞬时速度与加速度微分'],
          ['v<sub>x</sub> = v<sub>x0</sub> + ∫ a<sub>x</sub> dt ， x = x<sub>0</sub> + ∫ v<sub>x</sub> dt', '运动学积分关系'],
          ['F<sub>net</sub> = dp / dt = ma', '牛顿第二定律微分形式'],
          ['|F<sub>f</sub>| ≤ μ|F<sub>n</sub>| ， a<sub>c</sub> = v<sup>2</sup> / r = ω<sup>2</sup>r', '摩擦力与向心加速度'],
        ],
      },
      {
        id: 'work-energy',
        title: '变力做功、势能与动量 (Work, Energy & Momentum)',
        equations: [
          ['W = ∫ F · dr', '变力沿路径做功线积分'],
          ['K = ½mv<sup>2</sup> ， P = dW / dt = F · v', '动能与瞬时功率'],
          ['F<sub>x</sub> = −dU / dx ， ΔU = −∫ F<sub>cons</sub> · dr', '保守力与势能负梯度'],
          ['U<sub>s</sub> = ½k(Δx)<sup>2</sup> ， ΔU<sub>g</sub> = mgΔh', '弹性势能与近地重力势能'],
          ['p = mv ， J = ∫ F dt = Δp', '变力冲量与动量定理'],
          ['r<sub>cm</sub> = (1 / M) ∫ r dm = ∑m<sub>i</sub>r<sub>i</sub> / ∑m<sub>i</sub>', '连续体与质点系质心'],
        ],
      },
      {
        id: 'rotation-grav',
        title: '刚体转动、振动与引力 (Rotation, SHM & Gravitation)',
        equations: [
          ['I = ∫ r<sup>2</sup> dm = ∑m<sub>i</sub>r<sub>i</sub><sup>2</sup>', '转动惯量积分定义'],
          ['I = I<sub>cm</sub> + Md<sup>2</sup>', '平行轴定理'],
          ['τ = r × F ， ∑τ = Iα = dL / dt', '力矩叉乘与转动定律'],
          ['L = r × p = Iω ， K<sub>rot</sub> = ½Iω<sup>2</sup>', '角动量与转动动能'],
          ['d<sup>2</sup>x / dt<sup>2</sup> = −ω<sup>2</sup>x ， T = 2π / ω = 1 / f', '简谐振动微分方程'],
          ['T<sub>s</sub> = 2π√(m / k) ， T<sub>p</sub> = 2π√(ℓ / g) ， T<sub>phys</sub> = 2π√(I / mgd)', '弹簧、单摆与复摆周期'],
          ['|F<sub>g</sub>| = G m<sub>1</sub>m<sub>2</sub> / r<sup>2</sup> ， U<sub>g</sub> = −G m<sub>1</sub>m<sub>2</sub> / r', '万有引力与引力势能'],
        ],
      },
      {
        id: 'constants',
        title: '物理常数 (Constants)',
        constants: [
          ['g = 9.8 m·s⁻²', '重力加速度', '9.8'],
          ['G = 6.67 × 10⁻¹¹ N·m²·kg⁻²', '万有引力常数', '6.67e-11'],
          ['c = 3.00 × 10⁸ m·s⁻¹', '真空光速', '3.00e8'],
        ],
      },
    ],
  },

  'physics-c-em': {
    title: 'AP 物理 C：电磁学公式与常数表',
    sections: [
      {
        id: 'electrostatics',
        title: '静电学与高斯定理 (Electrostatics & Gauss’s Law)',
        equations: [
          ['|F<sub>E</sub>| = (1 / 4πε<sub>0</sub>)|q<sub>1</sub>q<sub>2</sub>| / r<sup>2</sup>', '库仑定律'],
          ['∮ E · dA = Q<sub>enc</sub> / ε<sub>0</sub>', '高斯定理 (Gauss’s Law)'],
          ['ΔV = −∫ E · dr ， E<sub>x</sub> = −dV / dx', '电势积分与电场负梯度'],
          ['V = (1 / 4πε<sub>0</sub>) ∫ dq / r = (1 / 4πε<sub>0</sub>) ∑ q<sub>i</sub> / r<sub>i</sub>', '连续电荷分布电势'],
          ['U<sub>E</sub> = qV = (1 / 4πε<sub>0</sub>) q<sub>1</sub>q<sub>2</sub> / r', '静电势能'],
        ],
      },
      {
        id: 'cap-circuits',
        title: '电容器、电介质与电路 (Capacitors & Circuits)',
        equations: [
          ['C = Q / ΔV = κε<sub>0</sub>A / d', '电容定义与平行板电容'],
          ['U<sub>C</sub> = ½QΔV = ½C(ΔV)<sup>2</sup> = Q<sup>2</sup> / (2C)', '电容器静电能'],
          ['u<sub>E</sub> = ½ε<sub>0</sub>E<sup>2</sup>', '电场能量密度'],
          ['I = dQ / dt = ∫ J · dA', '电流与电流密度通量'],
          ['E = ρJ ， R = ρℓ / A ， ΔV = IR', '微观与宏观欧姆定律'],
          ['P = IΔV = I<sup>2</sup>R = (ΔV)<sup>2</sup> / R ， τ<sub>RC</sub> = RC', '电功率与 RC 时间常数'],
        ],
      },
      {
        id: 'mag-maxwell',
        title: '恒定磁场与麦克斯韦电磁感应 (Magnetism & Induction)',
        equations: [
          ['F<sub>B</sub> = q(v × B) ， F<sub>B</sub> = ∫ I(dℓ × B)', '洛伦兹力与导线安培力积分'],
          ['dB = (μ<sub>0</sub> / 4π) (I dℓ × r̂) / r<sup>2</sup>', '毕奥-萨伐尔定律 (Biot-Savart)'],
          ['∮ B · dℓ = μ<sub>0</sub>I<sub>enc</sub>', '安培环路定理 (Ampere’s Law)'],
          ['B<sub>solenoid</sub> = μ<sub>0</sub>nI', '理想螺线管内部磁感应强度'],
          ['Φ<sub>B</sub> = ∫ B · dA', '磁通量面积分'],
          ['ε = ∮ E · dℓ = −dΦ<sub>B</sub> / dt', '法拉第电磁感应定律'],
          ['ε<sub>L</sub> = −L (dI / dt) ， U<sub>L</sub> = ½LI<sup>2</sup>', '自感电动势与电感磁能'],
          ['τ<sub>RL</sub> = L / R ， ω<sub>LC</sub> = 1 / √(LC)', 'RL 时间常数与 LC 振荡角频率'],
        ],
      },
      {
        id: 'constants',
        title: '电磁学常数 (Constants)',
        constants: [
          ['e = 1.60 × 10⁻¹⁹ C', '元电荷', '1.60e-19'],
          ['k = 8.99 × 10⁹ N·m²·C⁻²', '静电力常数 (1/4πε₀)', '8.99e9'],
          ['ε₀ = 8.85 × 10⁻¹² C²·N⁻¹·m⁻²', '真空介电常数', '8.85e-12'],
          ['μ₀ = 1.257 × 10⁻⁶ T·m·A⁻¹', '真空磁导率 (4π×10⁻⁷)', '1.257e-6'],
          ['c = 3.00 × 10⁸ m·s⁻¹', '真空光速', '3.00e8'],
          ['m_e = 9.11 × 10⁻³¹ kg', '电子质量', '9.11e-31'],
          ['m_p = 1.67 × 10⁻²⁷ kg', '质子质量', '1.67e-27'],
        ],
      },
    ],
  },
});

const FONT_SIZES = [12, 13.5, 15.5, 17.5];

export function mountFormulaSheetPane(container, {
  sheetId = 'chemistry',
  canCalculate = () => true,
  toast = () => {},
  onSendToCalc = () => {},
} = {}) {
  if (!Object.hasOwn(FORMULA_SHEETS,sheetId)) throw Error('找不到学科参考表');
  const sheet = FORMULA_SHEETS[sheetId];
  let activeSection = 'all';
  let query = '';
  let sizeIdx = 1;

  container.innerHTML = `
    <div class="fs-toolbar">
      <input type="search" class="fs-search" data-fs-search autocomplete="off" spellcheck="false" aria-label="搜索公式或常数" placeholder="搜索公式、名称或常数…">
      <div class="fs-font-btns" role="group" aria-label="调节公式字号">
        <button type="button" data-fs-font="-1" aria-label="缩小公式字号">A−</button>
        <button type="button" data-fs-font="1" aria-label="放大公式字号">A+</button>
      </div>
    </div>
    <div class="fs-sections-nav" role="group" aria-label="按模块筛选">
      <button type="button" data-fs-sec="all" aria-pressed="true">全部</button>
      ${sheet.sections.map(sec => `<button type="button" data-fs-sec="${h(sec.id)}" aria-pressed="false">${h(sec.title.split(' (')[0])}</button>`).join('')}
    </div>
    <div class="fs-scroll" data-fs-list></div>
  `;

  const searchInput = container.querySelector('[data-fs-search]');
  const listEl = container.querySelector('[data-fs-list]');

  function plainText(html) {
    return String(html).replace(/<[^>]+>/g, '').toLowerCase();
  }

  function render() {
    listEl.style.setProperty('--fs-scale', FONT_SIZES[sizeIdx] + 'px');
    const q = query.toLowerCase();
    const cards = [];

    for (const sec of sheet.sections) {
      if (activeSection !== 'all' && sec.id !== activeSection) continue;
      const eqs = (sec.equations || []).filter(([math, desc]) =>
        !q || plainText(math).includes(q) || desc.toLowerCase().includes(q) || sec.title.toLowerCase().includes(q)
      );
      const consts = (sec.constants || []).filter(([expr, desc, val]) =>
        !q || expr.toLowerCase().includes(q) || desc.toLowerCase().includes(q) || val.toLowerCase().includes(q)
      );
      if (!eqs.length && !consts.length) continue;

      const eqHtml = eqs.map(([math, desc]) => `
        <div class="fs-eq-row">
          <span class="fs-eq-math">${math}</span>
          <span class="fs-eq-desc">${h(desc)}</span>
        </div>
      `).join('');

      const constHtml = consts.map(([expr, desc, val]) => `
        <div class="fs-const-row">
          <div class="fs-const-info">
            <strong>${h(expr)}</strong>
            <small>${h(desc)}</small>
          </div>
          <div class="fs-const-btns">
            <button type="button" data-fs-copy="${h(val)}">复制</button>
            <button type="button" class="is-send" ${canCalculate()?'':'hidden'} data-fs-send="${h(val)}">送入速算</button>
          </div>
        </div>
      `).join('');

      cards.push(`<section class="fs-card"><h3>${h(sec.title)}</h3><div class="fs-eq-list">${eqHtml}${constHtml}</div></section>`);
    }

    listEl.innerHTML = cards.length ? cards.join('') : '<p class="fs-empty">未找到匹配的公式或常数</p>';
    const minus = container.querySelector('[data-fs-font="-1"]');
    const plus = container.querySelector('[data-fs-font="1"]');
    if (minus) minus.disabled = sizeIdx <= 0;
    if (plus) plus.disabled = sizeIdx >= FONT_SIZES.length - 1;
  }

  searchInput.addEventListener('input', () => {
    query = searchInput.value.trim();
    render();
  });

  container.addEventListener('click', async event => {
    const secBtn = event.target.closest('[data-fs-sec]');
    if (secBtn) {
      activeSection = secBtn.dataset.fsSec;
      for (const b of container.querySelectorAll('[data-fs-sec]')) {
        b.setAttribute('aria-pressed', String(b === secBtn));
      }
      render();
      return;
    }
    const fontBtn = event.target.closest('[data-fs-font]');
    if (fontBtn) {
      const step = Number(fontBtn.dataset.fsFont) || 0;
      sizeIdx = Math.max(0, Math.min(FONT_SIZES.length - 1, sizeIdx + step));
      render();
      return;
    }
    const copyBtn = event.target.closest('[data-fs-copy]');
    if (copyBtn) {
      const val = copyBtn.dataset.fsCopy;
      try { await navigator.clipboard.writeText(val); } catch { toast('无法复制，请手动输入');return; }
      toast('已复制常数：' + val);
      return;
    }
    const sendBtn = event.target.closest('[data-fs-send]');
    if (sendBtn) {
      onSendToCalc(sendBtn.dataset.fsSend);
    }
  });

  render();
  return {};
}
