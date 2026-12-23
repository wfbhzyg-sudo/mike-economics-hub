// Compiled Study Focus (expanded formulas, mechanisms, diagrams, steps) for chemistry (ap-chem).
export const chemExpandedLessonFocus = {
  "chemistry:1.1": {
    "rule": "Never compare particle counts directly by mass alone—always convert grams to moles via molar mass (n = m / M), then multiply by Avogadro's number and the formula subscript when counting specific atoms（切勿直接用质量比粒子数：必须先用 n = m/M 化为摩尔，求特定原子数时切记再乘化学式下标）。",
    "formulas": [
      {
        "label": "摩尔数、质量与摩尔质量关系 (Moles & Molar Mass)",
        "expr": "n = m / M",
        "latex": [
          "n = \\frac{m}{M}"
        ],
        "note": "来自 AP Chemistry Equation Sheet。n 为摩尔数 (mol)，m 为样品质量 (g)，M 为摩尔质量 (g/mol)。M 需按周期表原子质量精确相加（至少保留两位小数）。"
      },
      {
        "label": "摩尔数与粒子总数换算 (Moles & Particle Count)",
        "expr": "N = n × N_A",
        "latex": [
          "N = n \\times N_A, \\quad N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol}^{-1}"
        ],
        "note": "求分子中某一特定元素（如 C₆H₁₂O₆ 中的 C 原子）个数时，还须乘以该元素在化学式中的下标（本例为 6 mol C / 1 mol C₆H₁₂O₆）。"
      },
      {
        "label": "分子内特定原子总数一步式 (Specific Atoms in a Compound)",
        "expr": "N_atom = (m / M) × subscript × N_A",
        "latex": [
          "N_{\\text{atom}} = \\frac{m}{M} \\times \\text{subscript} \\times N_A"
        ],
        "note": "同质量比较不同物质“原子总数”时，直接比较 (单分子原子数 / M) 即可快速秒杀选择题，无需乘 \\(N_A\\)。"
      }
    ],
    "mechanisms": [
      {
        "title": "宏观质量 → 微观计数桥梁 (Macro-to-Particulate Bridge)",
        "detail": "单个原子质量极小（约 10⁻²³ g），实验室天平无法直接称量单个微粒。摩尔把 6.022 × 10²³ 个原子打包成一组，使得 1 mol 碳-12 恰好重 12 g，从而把周期表上的微观原子质量（amu）直接映射为宏观可测的摩尔质量（g/mol）。"
      },
      {
        "title": "摩尔质量与“同质量粒子数”的反比机制 (Inverse Mass-Count Relationship)",
        "detail": "当两种纯物质的质量 m 相等时，n = m/M 表明摩尔质量 M 越小的物质含有的分子（或原子）摩尔数越多。例如 10 g H₂（M = 2.02 g/mol）含约 5 mol 分子，远多于 10 g O₂（M = 32.00 g/mol，约 0.31 mol）。"
      },
      {
        "title": "分子/离子单元 → 组成原子倍率 (Subscript Scaling)",
        "detail": "1 mol 化合物并不等于 1 mol 原子：1 mol C₆H₁₂O₆ 含有 6 mol C、12 mol H 和 6 mol O，共 24 mol 原子；1 mol CaCl₂ 溶于水则解离为 1 mol Ca²⁺ 与 2 mol Cl⁻，共 3 mol 离子。"
      }
    ],
    "diagram": {
      "type": "chem-moles-map",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "摩尔中心换算图 (The Mole Central Hub Map)",
      "axes": "左：宏观质量 Mass (g) ↔ 中央枢纽：摩尔数 Moles (mol) ↔ 右：微观粒子 Particles (molecules / formula units) → 下：特定原子 Specific Atoms",
      "steps": [
        "1. 确认起点与终点：审题圈出已知量单位（g 或粒子数）与目标量（分子数、特定原子数还是元素摩尔质量）。",
        "2. 经由中央枢纽 Moles：质量除以 M 得到 mol；粒子数除以 6.022 × 10²³ 得到 mol。",
        "3. 检查微观下标：若问“多少个 C 原子 / Cl⁻ 离子 / 总原子数”，务必乘以化学式下标（或原子总数），再乘 \\(N_A\\)。"
      ],
      "caption": "所有质量和粒子计数问题都必须先汇入中央枢纽“Moles”，再用化学式下标把“分子/式单元”精确展开到“具体原子”。"
    },
    "apply": "采用 AP Chemistry 标准量纲分析（Dimensional Analysis）链条，每一步写清单位与化学式标注（如 mol C₆H₁₂O₆ vs mol C），最后检查有效数字。",
    "applySteps": [
      "步骤 1（标明对象与单位）：写出已知量时同时带上数值、单位和化学式（例如 9.01 g C₆H₁₂O₆），防止把分子和原子混淆。",
      "步骤 2（先化为摩尔）：乘以 (1 mol / M g) 或 (1 mol / 6.022 × 10²³ particles)，确保旧单位在对角线上消去。",
      "步骤 3（检查原子下标）：若题目问“某一元素的原子数”或“总原子数”，乘以对应的整数下标比（如 6 mol C / 1 mol C₆H₁₂O₆）；若由双原子分子 X₂ 的摩尔质量反推元素 X，务必除以 2。",
      "步骤 4（核对有效数字与量级）：FRQ 中保留与最小有效数字一致的位数（通常允许 ±1 位），并快速估算数量级（约 10²²–10²⁴）排除算术失误。"
    ]
  },
  "chemistry:1.2": {
    "rule": "Average atomic mass is a weighted average—not a simple midpoint—so it always lies closer to the isotope with the greater relative abundance, and peak count equals the number of naturally occurring isotopes（平均原子质量是加权平均值而非算术中点，必偏向丰度更高的同位素；纯元素质谱峰数等于其天然同位素种数）。",
    "formulas": [
      {
        "label": "加权平均原子质量 (Weighted Average Atomic Mass)",
        "expr": "Average Atomic Mass = Σ (isotopic mass_i × fractional abundance_i)",
        "latex": [
          "\\text{Average Atomic Mass} = \\sum_{i} \\left( m_i \\times f_i \\right), \\quad \\sum_{i} f_i = 1"
        ],
        "note": "百分丰度需先化为小数（例如 70% = 0.70）。若纵轴以最高峰为 100 的“相对强度 (Relative Intensity)”而非总和 100% 表示，须先用 \\(f_i = h_i / \\sum h_i\\) 归一化！"
      },
      {
        "label": "双同位素丰度反推方程 (Two-Isotope Abundance Solver)",
        "expr": "m_1 x + m_2 (1 - x) = Average Mass",
        "latex": [
          "m_1 x + m_2 (1 - x) = m_{\\text{avg}}"
        ],
        "note": "设其中一种同位素丰度为 x，另一种必为 (1 - x)。解出 x 后务必核对题目问的是哪一个同位素（x 还是 1 - x）。"
      }
    ],
    "mechanisms": [
      {
        "title": "质量分离与质荷比映射 (Ionization & Mass Separation)",
        "detail": "质谱仪先将元素原子电离为 +1 价气态离子（如 ⁶³Cu⁺ 与 ⁶⁵Cu⁺），在电场加速与磁场偏转中，质量更轻的同位素离子偏转程度更大，从而按 m/z 精准分离到不同检测位置。"
      },
      {
        "title": "同位素的核内差异与化学相似性 (Neutrons vs Protons)",
        "detail": "同一元素的各质谱峰具有完全相同的质子数（Z）和中性原子电子排布，仅核内中子数（N = A − Z）不同；因此它们在质谱上质量分开，但化学性质几乎一致。"
      },
      {
        "title": "视觉重心快速估算法 (Center-of-Mass Estimation)",
        "detail": "把质谱柱状图想象成杠杆上的砝码，平均原子质量就是整组峰的“重心（balance point）”。在 AP 选择题中无需细算，单凭“偏向高峰”的重心位置往往就能直接锁定周期表元素。"
      }
    ],
    "diagram": {
      "type": "chem-mass-spec",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "元素质谱图读图模型 (Elemental Mass Spectrum Model)",
      "axes": "横轴 x：质荷比 m/z (amu，近似同位素质量数)；纵轴 y：相对丰度 Relative Abundance (%) 或相对峰高",
      "steps": [
        "1. 数峰的个数：纯元素的峰个数 = 天然同位素种数（AP 考纲不考有机化合物分子碎片峰）。",
        "2. 核对纵轴刻度：确认纵轴总和是否为 100%；若最高峰设为 100%，先求所有峰高之和再算各峰占比。",
        "3. 求加权平均并查表：计算 \\(\\sum (m_i \\times f_i)\\)，确认结果位于最低与最高 m/z 之间且偏向高峰，再匹配周期表平均原子质量。"
      ],
      "caption": "质谱横坐标给出各同位素质量，纵坐标给出相对丰度；加权平均的重心即周期表上的元素原子量。"
    },
    "apply": "先确认纵轴是否已归一化到 100%，再计算加权平均（或用“视觉重心”快速估测），最后对照周期表平均原子质量确认元素。",
    "applySteps": [
      "步骤 1（读图核轴）：读取每个峰的横坐标 m/z 和纵坐标高度，检查各峰高度之和是否等于 100%（不是则先除以总高度归一化）。",
      "步骤 2（重心初筛）：平均原子质量一定介于最小与最大 m/z 之间，且偏向丰度大的同位素——先用这一常识秒排明显错误选项。",
      "步骤 3（精确加权计算）：用 \\(\\sum (m_i \\times f_i)\\) 精确求平均原子质量，或列 \\(m_1 x + m_2(1 - x) = m_{\\text{avg}}\\) 反求丰度。",
      "步骤 4（回归微观表述）：若题目要求解释为何出现多峰，必须写出“same number of protons, different numbers of neutrons（同位素）”标准得分句。"
    ]
  },
  "chemistry:1.3": {
    "rule": "Percent to mass, mass to mole, divide by small, multiply 'til whole—then divide molecular molar mass by empirical formula mass to obtain the integer multiplier for the molecular formula（百分变克、克变摩尔、除以最小、乘成整数得实验式；分子摩尔质量除以实验式质量即得分子式倍数）。",
    "formulas": [
      {
        "label": "元素质量百分比 (Mass Percent of an Element)",
        "expr": "% Element = (mass of element in 1 mol compound / molar mass of compound) × 100%",
        "latex": [
          "\\%\\,\\text{Element} = \\frac{n_{\\text{atom}} \\times M_{\\text{element}}}{M_{\\text{compound}}} \\times 100\\%"
        ],
        "note": "对纯净物而言，质量百分比与样品总质量无关，是判定或区分两种纯净化合物（如 Cu₂O vs CuO）的关键依据。"
      },
      {
        "label": "实验式到分子式倍增因子 (Empirical-to-Molecular Multiplier)",
        "expr": "k = M_molecular / M_empirical",
        "latex": [
          "k = \\frac{M_{\\text{molecular}}}{M_{\\text{empirical}}}, \\quad \\text{Molecular Formula} = (\\text{Empirical Formula})_k"
        ],
        "note": "k 必为正整数（如 1, 2, 3...）。AP 题中常见陷阱是算出实验式就提前停手，忘记乘 k。"
      },
      {
        "label": "燃烧分析元素守恒 (Combustion Analysis Atom Conservation)",
        "expr": "n(C) = n(CO_2), n(H) = 2 × n(H_2O)",
        "latex": [
          "n(\\mathrm{C}) = \\frac{m(\\mathrm{CO}_2)}{44.01\\ \\mathrm{g/mol}}, \\quad n(\\mathrm{H}) = 2 \\times \\frac{m(\\mathrm{H}_2\\mathrm{O})}{18.02\\ \\mathrm{g/mol}}"
        ],
        "note": "若原化合物还含 O，不能直接从 CO₂/H₂O 求 O（因为通入了过量 O₂），必须用质量差 m(O) = m(sample) − m(C) − m(H) 反推！"
      }
    ],
    "mechanisms": [
      {
        "title": "质量比为何必须先转摩尔比 (Why Mass Ratios Must Become Mole Ratios)",
        "detail": "化学式下标反映的是原子个数比（摩尔比），而不同元素单原子质量迥异（如 1 mol H 仅 1.01 g，1 mol O 却为 16.00 g）。因此即便 H 质量仅占 4.58%，其原子个数仍可高于占 40.91% 的 C。"
      },
      {
        "title": "小数比值“乘成整数”的数学规则 (Non-Integer Ratio Multipliers)",
        "detail": "除以最小摩尔数后，若出现 .5（×2）、.33 或 .67（×3）、.25 或 .75（×4），切勿粗暴四舍五入！这些精确分数代表实验式本身需要大于 1 的整数下标（如 1 : 1.33 : 1 乘 3 变为 3 : 4 : 3）。"
      },
      {
        "title": "定比定律与样品规模无关性 (Scale Invariance of Pure Substances)",
        "detail": "由于纯净化合物中每个分子（或离子晶胞）的原子比例固定，5 g 样品与 50 g 样品的微观组成完全相同，因此元素质量百分比是强度性质（intensive property），不随样品总质量变化。"
      }
    ],
    "diagram": {
      "type": "chem-empirical-formula",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "实验式与分子式四步求解流程 (Empirical & Molecular Formula Workflow)",
      "axes": "输入（Mass % 或 燃烧产物 CO₂ / H₂O）→ 摩尔换算（÷ M）→ 归一整数化（÷ min, × factor）→ 分子式倍增（× 分子摩尔质量 / 实验式质量）",
      "steps": [
        "1. 质量化：若给百分组成则假设 100.0 g 样品直接转为克；若给燃烧数据则由 CO₂ 求 mol C、由 H₂O × 2 求 mol H。",
        "2. 摩尔比：各元素质量除以各自原子摩尔质量，再全体除以最小摩尔数。",
        "3. 整数化：识别 .5 (×2)、.33/.67 (×3)、.25/.75 (×4) 并同乘得到实验式。",
        "4. 倍增得分子式：若题目给出实验摩尔质量，用 \\(M_{\\text{molecular}} / M_{\\text{empirical}}\\) 放大下标。"
      ],
      "caption": "切记：燃烧分析中 1 mol H₂O 含 2 mol H；遇到 1.33 或 1.50 比值须同乘整数倍，绝不可随意四舍五入。"
    },
    "apply": "严格执行“Mass → Mole → Smallest Ratio → Whole Number → Molecular Scaling”五步校验，并特别警惕 H₂O 的 ×2 因子和 .33/.50 小数比。",
    "applySteps": [
      "步骤 1（判定输入类型）：给百分比直接取 100 g 样品；给燃烧产物则先算 n(C) = n(CO₂) 与 n(H) = 2 n(H₂O)，含氧有机物再用总质量减 m(C) 与 m(H) 得 m(O)。",
      "步骤 2（保留足够精度）：中间摩尔数至少保留 3–4 位有效数字，避免早期舍入把真实的 1.33 扭曲成 1.3 或 1.4。",
      "步骤 3（查小数乘子）：除以最小摩尔数后，对照 .5 → ×2、.33/.67 → ×3、.25/.75 → ×4 得到实验式。",
      "步骤 4（核对问法）：重读题干确认最后问的是 empirical formula 还是 molecular formula；若是分子式，计算实验式质量并求整倍数 k。"
    ]
  },
  "chemistry:1.4": {
    "rule": "The elemental mass percent of any binary mixture must lie strictly between the elemental mass percents of its two pure components—and when calculating purity, always divide the mass of the ENTIRE target compound (not just one element!) by total mixture mass（二元混合物的某元素质量分数必严格介于两纯组分之间；算纯度时分子必须是整个目标化合物的质量，而非其中单一元素的质量）。",
    "formulas": [
      {
        "label": "混合物组分纯度公式 (Mass Percent of Component in Mixture)",
        "expr": "% Component = (mass of pure component / total mass of mixture) × 100%",
        "latex": [
          "\\%\\,\\text{Component} = \\frac{m_{\\text{pure component}}}{m_{\\text{total mixture}}} \\times 100\\%"
        ],
        "note": "分母是混合物样品总质量，分子是通过元素守恒反算出来的目标纯净化合物质量（如 NaCl 而非仅 Cl）。"
      },
      {
        "label": "二元混合物元素百分比加权边界 (Binary Mixture Mass % Bounds)",
        "expr": "%E_low < %E_mixture < %E_high",
        "latex": [
          "\\%\\mathrm{E}_{\\text{comp 1}} < \\%\\mathrm{E}_{\\text{mixture}} < \\%\\mathrm{E}_{\\text{comp 2}}"
        ],
        "note": "若测得混合物某元素质量分数“高于”主成分纯品，则杂质该元素的质量分数必定更高（绝不可能是无该元素的惰性杂质！）。"
      }
    ],
    "mechanisms": [
      {
        "title": "元素守恒反推化合物质量 (Tracing an Analyte Back to Its Compound)",
        "detail": "若混合物仅有一种组分含 Cl⁻（如 NaCl + 惰性杂质），则全部 AgCl 沉淀中的 Cl 原子都唯一源自 NaCl：n(AgCl) = n(Cl⁻) = n(NaCl)，再乘以 M(NaCl) 即可还原混合物中 NaCl 的真实质量。"
      },
      {
        "title": "杂质偏移方向判据 (Direction of Elemental Mass % Shift)",
        "detail": "混合物整体元素百分比相当于两纯组分按质量加权的平均值。加入元素质量分数更高的杂质（例如往 CaCO₃ 中混入 CaO）会拉高整体 %Ca；混入元素质量分数更低的杂质（如 CaSO₄ 或 Na₂CO₃）则会拉低整体 %Ca。"
      },
      {
        "title": "实验误差因果链分析 (Error Propagation in Gravimetric & Heating Labs)",
        "detail": "判断实验误差对纯度计算的影响时，永远追踪“直接测量量如何偏离 → 摩尔数如何偏离 → 最终纯度偏高还是偏低”。例如加热水合物时固体飞溅导致“测得质量损失偏大”，被误算为更多 H₂O 蒸发，最终令算出的水合物纯度偏高。"
      }
    ],
    "diagram": {
      "type": "chem-mixture-purity",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "混合物纯度与杂质偏移数轴模型 (Mixture Purity & Impurity Shift Model)",
      "axes": "横向数轴：混合物实测元素质量分数 %E(mix) 严格落在两纯组分 %E₁ 与 %E₂ 之间（偏向含量更高的主组分）",
      "steps": [
        "1. 锁定量守恒元素：确认所测元素（如 Cl⁻ 或 H₂O）是否仅来自目标化合物，写出化学计量比（如 1 mol NaCl : 1 mol AgCl）。",
        "2. 换算目标化合物总质量：由摩尔数乘目标化合物完整摩尔质量（如 58.44 g/mol），再除以混合物总重得纯度。",
        "3. 判定未知杂质：若混合物测得 %E 高于主成分，筛选出自身 %E 更高的候选杂质；若低于主成分，则筛选更低者。"
      ],
      "caption": "纯度计算须从单一检测元素还原回完整化合物；判断未知杂质则利用“混合物百分比必落于两组分之间”的加权原理。"
    },
    "apply": "区分三类高频题型：纯度计算（元素守恒还原完整化合物）、杂质鉴别（比较各候选物 %E 与实测值的大小关系）、实验误差（追踪测量量偏大/偏小的因果链）。",
    "applySteps": [
      "步骤 1（明确守恒关系）：在重量分析或失水分析中，先写出从实测物质（如 AgCl 或失重 H₂O）到目标化合物的摩尔比。",
      "步骤 2（严防“只算单元素”陷阱）：求出目标化合物摩尔数后，务必乘以整个化合物的摩尔质量（例如 M(NaCl) = 58.44 g/mol，而非 M(Cl) = 35.45 g/mol）。",
      "步骤 3（对比纯品质量分数）：遇到未知杂质鉴别题，快速算出主成分与各选项的 %E，利用“实测 %E 必须夹在主成分与杂质之间”直接锁定答案。",
      "步骤 4（误差题按公式正推）：遇到实验误差（如沉淀未烘干、加热未完全、固体飞溅），把偏差代入计算公式的分子/分母，严格说明结果偏高（too high）还是偏低（too low）及因果机制。"
    ]
  },
  "chemistry:1.5": {
    "rule": "Fill subshells in ground-state order (1s 2s 2p 3s 3p 4s 3d 4p...), but when forming transition-metal cations, ALWAYS remove electrons from the highest principal shell (4s) BEFORE removing from 3d（填充时先填 4s 再填 3d，但过渡金属失电子形成阳离子时，必先失去最高主能级 4s 电子，再失 3d 电子）。",
    "formulas": [
      {
        "label": "库仑静电力与势能比例关系 (Coulomb's Law)",
        "expr": "F_coulombic ∝ (q_1 q_2) / r^2,  E_coulombic ∝ (q_1 q_2) / r",
        "latex": [
          "F_{\\text{coulombic}} \\propto \\frac{q_1 q_2}{r^2}, \\quad E \\propto \\frac{q_1 q_2}{r}"
        ],
        "note": "q₁ 代表有效核电荷 \\(Z_{\\text{eff}}\\)（与质子数 Z 及内层屏蔽有关），q₂ 代表电子电荷（−1），r 代表电子到原子核的平均距离（由主能级壳层数 n 主导）。"
      },
      {
        "label": "电子填充与容量规则 (Subshell Capacities & Filling Order)",
        "expr": "s ≤ 2, p ≤ 6, d ≤ 10, f ≤ 14; 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p",
        "latex": [
          "1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,4s^2\\,3d^{10}\\,4p^6"
        ],
        "note": "AP Chem 考纲明确排除四量子数 \\((n, l, m_l, m_s)\\) 计算与背诵，仅需熟练掌握能级填充顺序、轨道图（Hund's rule）及主族/过渡金属离子排布。"
      }
    ],
    "mechanisms": [
      {
        "title": "内层屏蔽与有效核电荷 (Core Shielding & Effective Nuclear Charge)",
        "detail": "内层壳层电子位于价电子与原子核之间，部分抵消了原子核的正电荷吸引（shielding），因此外层 3s 电子感受到的有效核电荷 \\(Z_{\\text{eff}}\\) 远低于 1s 电子，且距离 r 更大，电离能低出两个数量级。"
      },
      {
        "title": "过渡金属阳离子为何先失 4s 后失 3d (Why 4s Loses Before 3d)",
        "detail": "尽管中性原子填充顺序是先 4s 后 3d，但一旦 3d 轨道填入电子，4s 电子因处于更外层主壳层（n = 4 > 3）、平均半径更大且屏蔽更强，能量反而高于 3d；故形成阳离子（如 Fe²⁺、Fe³⁺）时优先失去 4s 电子。"
      },
      {
        "title": "简并轨道分占降低排斥 (Hund's Rule & Repulsion Minimization)",
        "detail": "同一亚层的简并轨道（如三个 2p 轨道）能量相等，但同一轨道内成对电子空间重叠度高、相互排斥强；因此基态原子优先让电子分占空轨道（如 N 的 2p³ 为三个未成对电子）。"
      }
    ],
    "diagram": {
      "type": "chem-electron-config",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "原子能级填充与轨道自旋排布模型 (Aufbau Subshell & Orbital Box Diagram)",
      "axes": "核心模块布局：Subshell Energy Order (Aufbau) ｜ Cation Ionization Trap · 过渡金属失电子",
      "steps": [
        "1. 确定总电子数：中性原子 = Z；阳离子（+q）= Z − q；阴离子（−q）= Z + q。",
        "2. 按周期表分区填充：s 区（1–2 族）、p 区（13–18 族）、d 区（3–12 族，主能级为周期数减 1）。",
        "3. 特殊核查离子与激发态：过渡金属阳离子先写中性排布再扣 4s 后扣 3d；检查是否违背最低能量顺序以识别激发态。"
      ],
      "caption": "借助周期表 s/p/d 分区写出中性原子排布，形成过渡金属阳离子时切记先移走最高主能级 ns 电子。"
    },
    "apply": "先定中性原子电子排布，再处理电荷增减（尤其过渡金属阳离子“先删 4s”），用库仑定律（\\(Z_{\\text{eff}}\\) 与距离 r）解释所有能量差异。",
    "applySteps": [
      "步骤 1（直接借用周期表分区）：无需死背斜线图，顺着周期表从左到右读出 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p。",
      "步骤 2（阳离子“先写中性再删最高 n”）：例如 Fe³⁺：先写 Fe 为 [Ar] 4s² 3d⁶，再依次删掉 2 个 4s 与 1 个 3d，得 [Ar] 3d⁵。",
      "步骤 3（区分激发态与不可能态）：亚层未满却出现更高能级电子（如 2p⁵ 3s¹）为激发态；若某亚层超过容量上限（如 2p⁷ 或 1s³）则是违背泡利原理的不可能排布。",
      "步骤 4（库仑定律标准答法）：解释电子束缚能或稳定性差异时，必须同时提及两个要素——核电荷/有效核电荷与电子到核的距离（壳层数 n）。"
    ]
  },
  "chemistry:1.6": {
    "rule": "ALWAYS check the direction of the binding-energy x-axis first: the HIGHEST binding energy peak is always 1s (closest to nucleus), the LOWEST binding energy peak is the outermost valence subshell (matching IE₁), and peak heights give the exact electron count per subshell（读 PES 图先看横轴方向：束缚能最高必为 1s，最低必为最外层价亚层且等于第一电离能，峰高比即各亚层电子数）。",
    "formulas": [
      {
        "label": "光电子能量守恒方程 (Photoelectric Binding Energy)",
        "expr": "E_photon = hν = BE + KE_electron",
        "latex": [
          "E_{\\text{photon}} = h\\nu = \\mathrm{BE} + \\mathrm{KE}_{\\text{electron}}"
        ],
        "note": "用单色高能 X 射线/紫外光照射样品，测出逸出光电子的动能 KE 后即可反推其束缚能 BE = hν − KE；束缚越紧的 1s 电子，逸出后剩余动能 KE 越小。"
      },
      {
        "label": "核电荷与 1s 峰位偏移规律 (Nuclear Charge & 1s Peak Shift)",
        "expr": "Higher Z → Stronger Coulombic attraction → Higher 1s Binding Energy",
        "latex": [
          "Z \\uparrow \\implies F_{\\text{coulombic}}(1s) \\uparrow \\implies \\mathrm{BE}_{1s} \\uparrow"
        ],
        "note": "比较不同元素的同一内层峰（如 O 与 N 的 1s 峰）：尽管两者都有 2 个 1s 电子，但 O 质子数更多（8 > 7），1s 束缚能显著更高，在常规反向轴上向左移动。"
      }
    ],
    "mechanisms": [
      {
        "title": "能量大跨度揭示主壳层，小分裂揭示亚层 (Shells vs. Subshells in PES)",
        "detail": "例如氮（N）的三个峰位于 39.6、2.45 和 1.40 MJ/mol：39.6 与 2.45 之间相差逾 16 倍（代表 n = 1 与 n = 2 壳层跳跃），而 2.45 与 1.40 数值接近（代表同在 n = 2 壳层内的 2s 与 2p 亚层分裂）。"
      },
      {
        "title": "跨元素对比内层峰位 (Why Outer Electrons Don't Shield 1s)",
        "detail": "从 N（Z = 7）到 O（Z = 8），核内质子数增加 1，而新增加的电子进入外层 2p 轨道，几乎无法对最内层 1s 电子产生屏蔽；因此 O 的 1s 电子感受到更大的核引力，峰位向更高束缚能移动。"
      },
      {
        "title": "最低束缚能峰与第一电离能一致 (Lowest-BE Peak Equals IE₁)",
        "detail": "PES 中束缚能最低的峰（常规图最右侧）代表最容易被移走的价层电子，其数值（换算成 kJ/mol 时乘 1000）恰好等于该元素的第一电离能 IE₁（如 N 的 1.40 MJ/mol = 1400 kJ/mol）。"
      }
    ],
    "diagram": {
      "type": "chem-pes-spectrum",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "氧原子完整光电子能谱图解 (Complete PES of Oxygen: 1s² 2s² 2p⁴)",
      "axes": "横轴 x：束缚能 Binding Energy (MJ/mol，从左到右递减！)；纵轴 y：相对电子数 Relative Number of Electrons",
      "steps": [
        "1. 确认横轴方向：高能端（通常在左侧）标为 1s，按 1s → 2s → 2p → 3s → 3p 顺序向低能端（右侧）依次标注。",
        "2. 用 1s 峰定标纵轴：除 H（1s¹）外，完整 PES 的第一个 1s 峰高度一定代表 2 个电子，以此刻度读出后续所有峰高。",
        "3. 求和识元素：将所有峰的电子数相加得原子序数 Z（如图中 2 + 2 + 4 = 8 → O），并核对壳层能量大跨度。"
      ],
      "caption": "PES 反向横轴极易看反：先找束缚能最大处标 1s（高度 2），再一路向右标到最外层价亚层。"
    },
    "apply": "三步读谱法：“先看轴向找高能端 → 以 1s² 为基准标定各峰电子数 → 用库仑定律（质子数 Z 与壳层距离）比较不同元素峰位”。",
    "applySteps": [
      "步骤 1（死盯横轴方向）：第一时间确认 Binding Energy 是从左到右递减（AP 最常见）还是递增！绝不机械背“最左=1s”，永远记住“束缚能最高 = 1s”。",
      "步骤 2（按顺序标亚层与电子数）：从最高能端出发按 1s、2s、2p、3s、3p... 依次命名，以完整 1s 峰 = 2e⁻ 为标尺读出每个峰的电子数（常见高度比 2 : 2 : 6 : 2 : x）。",
      "步骤 3（警惕局部截断谱图）：若题目只给出“价层局部 PES”（未显示高能 1s 峰，纵轴未注明 1s），须结合题干给定的周期或总壳层信息判断起始亚层。",
      "步骤 4（跨元素峰位比较）：比较两元素同一亚层（如 1s 或 2s）峰位时，必写“更多质子 → 更大有效核电荷 → 更强库仑吸引 → 更高束缚能”。"
    ]
  },
  "chemistry:1.7": {
    "rule": "Across a period: same valence shell, higher \\(Z_{\\text{eff}}\\) → stronger Coulombic pull → smaller radius, higher IE₁ & EN. Down a group: more occupied shells (larger r & shielding) → weaker Coulombic pull → larger radius, lower IE₁ & EN（同周期比有效核电荷，同主族比电子壳层数；严禁用“周期表位置”代替结构理由）。",
    "formulas": [
      {
        "label": "第一电离能与电子亲和能气态定义 (Gas-Phase IE₁ & EA)",
        "expr": "IE_1: X(g) -> X+(g) + e- (ΔH > 0);  EA: X(g) + e- -> X-(g)",
        "latex": [
          "\\mathrm{IE}_1:\\ \\mathrm{X}(g) \\rightarrow \\mathrm{X}^+(g) + e^- \\quad (\\Delta H > 0)",
          "\\mathrm{EA}:\\ \\mathrm{X}(g) + e^- \\rightarrow \\mathrm{X}^-(g)"
        ],
        "note": "所有电离能都是吸热过程（必须输入能量克服库仑引力）。逐级电离能永远递增（IE₁ < IE₂ < IE₃...），因为离子带正电越来越强且电子间排斥减弱。"
      },
      {
        "label": "库仑定律驱动的周期律双变量判据 (Coulombic Periodic Criterion)",
        "expr": "Across Period: Z_eff↑ (same n) → F↑; Down Group: n↑ → r↑ & shielding↑ → F↓",
        "latex": [
          "\\text{Period } (\\rightarrow):\\ Z_{\\text{eff}} \\uparrow \\ (\\text{same } n) \\implies r \\downarrow,\\ \\mathrm{IE}_1 \\uparrow,\\ \\mathrm{EN} \\uparrow",
          "\\text{Group } (\\downarrow):\\ n \\uparrow \\ (r \\uparrow,\\ \\text{shielding} \\uparrow) \\implies r \\uparrow,\\ \\mathrm{IE}_1 \\downarrow,\\ \\mathrm{EN} \\downarrow"
        ],
        "note": "对比等电子体离子半径（如 O²⁻, F⁻, Na⁺, Mg²⁺）时，因壳层与屏蔽相同，质子数 Z 越大，半径越小。"
      }
    ],
    "mechanisms": [
      {
        "title": "逐级电离能“陡增断层”定位价电子 (Core-Shell Jump in Successive IE)",
        "detail": "移走全部价电子后，下一个电子必须从主能级 n 更小的内层核心壳层移走：该电子距核骤然变近且屏蔽大幅减少，库仑引力激增，导致电离能跃升 4–10 倍。若巨幅跳变发生在 \\(\\mathrm{IE}_k\\) 与 \\(\\mathrm{IE}_{k+1}\\) 之间，则该元素恰有 k 个价电子。"
      },
      {
        "title": "第一电离能两大经典微调异常 (Subshell & Orbital-Pairing Anomalies)",
        "detail": "1) 13 族低于 2 族（如 B < Be、Al < Mg）：最外层电子进入能量稍高、受 ns² 轻微屏蔽且更远的 np 亚层，略易移走。\n2) 16 族低于 15 族（如 O < N、S < P）：第 4 个 p 电子被迫在已有电子的 p 轨道内成对（2p⁴），额外的同轨道电子排斥力略微降低了移走该电子所需能量。"
      },
      {
        "title": "阳离子变小、阴离子变大与等电子体排序 (Cation/Anion & Isoelectronic Radii)",
        "detail": "阳离子失去价壳层（n 减小）且质子数大于电子数，半径大幅缩小；阴离子增多电子加剧价层电子排斥，半径增大。等电子体拥有完全相同的电子云壳层与屏蔽，唯一变量是质子数 Z，故 Z 越大收缩越紧（Mg²⁺ < Na⁺ < F⁻ < O²⁻）。"
      }
    ],
    "diagram": {
      "type": "chem-periodic-trends",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "周期表库仑趋势双轴图解 (Coulombic Periodic Trends Map)",
      "axes": "向右（→）：相同壳层，有效核电荷 \\(Z_{\\text{eff}}\\) 递增；向下（↓）：主能级壳层数 n 递增（距离 r 与屏蔽增大）",
      "steps": [
        "1. 先定位两微粒关系：同周期（比 \\(Z_{\\text{eff}}\\)）、同主族（比主能级壳层数 n）还是等电子体（比质子数 Z）。",
        "2. 核查例外陷阱：若比较 2 族 vs 13 族（如 Be/B）或 15 族 vs 16 族（如 N/O）的 IE₁，立刻激活亚层屏蔽或 p 轨道成对排斥解释。",
        "3. 落实 AP 得分句式：同时陈述“两种微粒”的壳层/质子数差异，再导出库仑引力强弱与目标性质。"
      ],
      "caption": "所有周期律问题本质上都是“有效核电荷 \\(Z_{\\text{eff}}\\)”与“壳层距离 r”的博弈，辅以同轨道成对排斥解释 O < N 等局部异常。"
    },
    "apply": "严格遵守 AP Chemistry Reader 评分细则：任何周期律论证必须同时比较两种微粒的电子结构（壳层数 n 或质子数/有效核电荷 \\(Z_{\\text{eff}}\\)），再用库仑定律收尾。",
    "applySteps": [
      "步骤 1（禁止“位置替代法”）：绝对不可写“because F is further right on the periodic table”——此类表述在 AP FRQ 上直接记 0 分！",
      "步骤 2（双对象完整对比）：必须同时提到两个微粒（例如“Both N and O have valence electrons in the n = 2 shell, and O has more protons...”），只谈其中一个常被扣分。",
      "步骤 3（逐级电离能数跳变）：逐一计算相邻比值 \\(\\mathrm{IE}_{n+1} / \\mathrm{IE}_n\\)，找到最大倍数断层；若断层在 IE₂→IE₃ 之间，则价电子数为 2（非 3！）。",
      "步骤 4（识别等电子体）：遇到不同周期的离子半径排序（如 O²⁻, F⁻, Na⁺, Mg²⁺），先数电子数——全部等于 10 即为等电子体，直接按质子数从大到小排半径从小到大。"
    ]
  },
  "chemistry:1.8": {
    "rule": "Same group = same valence electron count = same typical ion charge and analogous ionic formulas; metals become MORE reactive going down a group (easier to lose e⁻), while nonmetals become MORE reactive going up a group (stronger pull to gain e⁻)（同主族价电子数相同，离子价态与化学式可类推；金属越向下越易失电子、越活泼，非金属越向上越易吸电子、越活泼）。",
    "formulas": [
      {
        "label": "主族典型离子电荷规律 (Typical Main-Group Ion Charges)",
        "expr": "Gr 1: +1 | Gr 2: +2 | Gr 13: +3 | Gr 15: -3 | Gr 16: -2 | Gr 17: -1",
        "latex": [
          "\\text{Group 1: } 1+,\\quad \\text{Group 2: } 2+,\\quad \\text{Group 13: } 3+",
          "\\text{Group 15: } 3-,\\quad \\text{Group 16: } 2-,\\quad \\text{Group 17: } 1-"
        ],
        "note": "金属失去全部价电子达惰性气体核心，非金属获得电子填满最外层 np⁶ 亚层（8 电子稳定结构）。"
      },
      {
        "label": "离子化合物电中性条件 (Charge Neutrality Condition)",
        "expr": "a(+q_cation) + b(-q_anion) = 0  =>  M_a X_b",
        "latex": [
          "a\\,(+q_{\\text{cation}}) + b\\,(-q_{\\text{anion}}) = 0 \\implies \\mathrm{M}_a\\mathrm{X}_b"
        ],
        "note": "下标取最简整数比（如 Mg²⁺ 与 O²⁻ 组成 MgO 而非 Mg₂O₂；M³⁺ 与 X²⁻ 组成 M₂X₃ 而非 M₃X₂）。"
      }
    ],
    "mechanisms": [
      {
        "title": "同族价层对称性与化学式类推 (Group Valence & Formula Transfer)",
        "detail": "第 13 族所有元素均以 ns²np¹ 结尾（3 个价电子），倾向形成 +3 阳离子；第 16 族均以 ns²np⁴ 结尾（6 个价电子），倾向形成 −2 阴离子。因此只要替换同族元素，正负电荷平衡所需的 2 : 3 整数比保持不变（如 Al₂O₃ → Ga₂S₃）。"
      },
      {
        "title": "碱金属与碱土金属向下活性增强的微粒机制 (Why K Reacts Faster Than Na)",
        "detail": "金属发生离子化反应的核心步骤是失去最外层价电子。从 Na（3s¹）到 K（4s¹），价电子所处主壳层升高，距核距离增大且受更多内层电子屏蔽，库仑束缚力变弱、第一电离能下降，因此 K 比 Na 更容易将电子转移给 Cl₂ 或 H₂O。"
      },
      {
        "title": "卤素向上活性增强的微粒机制 (Why F₂ / Cl₂ Are Stronger Oxidizers Than I₂)",
        "detail": "卤素（ns²np⁵）反应的核心步骤是吸引 1 个外部电子进入价层空位。F（n = 2）比 Cl（n = 3）、Br（n = 4）、I（n = 5）壳层更少、半径更小，进入价层的电子距原子核更近、屏蔽更弱，库仑引力更强，故氧化性/非金属活性 F₂ > Cl₂ > Br₂ > I₂。"
      }
    ],
    "diagram": {
      "type": "chem-valence-ionic",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "价电子、典型离子电荷与化学式电荷平衡模型 (Valence Electrons & Ionic Formula Matrix)",
      "axes": "左：主族价电子排布（ns¹–ns²np⁵）→ 中：得失电子形成阴阳离子 → 右：正负电荷归零配出最简离子式",
      "steps": [
        "1. 查主族定电荷：金属失价电子得正价（Group 1/2/13 → +1/+2/+3），非金属补满 8 电子得负价（Group 15/16/17 → −3/−2/−1）。",
        "2. 交叉配平并约分：使阳离子总正电荷等于阴离子总负电荷，确认 \\(\\mathrm{M}^{a+}\\) 与 \\(\\mathrm{X}^{b-}\\) 组成 \\(\\mathrm{M}_b\\mathrm{X}_a\\) 且约至最简整数比。",
        "3. 解释活性差异：金属反应比“谁更易失电子（壳层多、IE 低）”，非金属反应比“谁更易吸电子（壳层少、半径小）”。"
      ],
      "caption": "同主族元素因价电子数一致而呈现可类推的离子化学式；金属与非金属沿同主族的反应活性趋势恰好相反。"
    },
    "apply": "先由周期表族序数（或已知氧化物/氯化物）反推价电子与离子电荷，再检验总电荷归零；解释反应活性时务必指出是“失电子”还是“得电子”过程，并落地到壳层数与库仑引力。",
    "applySteps": [
      "步骤 1（由已知化合物反推未知元素电荷）：看到 EO 与 ECl₂，用 O²⁻ 和 Cl⁻ 立刻锁定 E²⁺ → 第 2 族（ns²）。",
      "步骤 2（电中性验算防写反）：写出离子化学式后反向乘法核验——例如 E₃N₂：3(+2) + 2(−3) = 0 成立；E₂N₃：2(+2) + 3(−3) = −5 ≠ 0 立即排除！",
      "步骤 3（分清金属 vs 非金属活性方向）：金属比失电子难易（向下壳层增多 → IE 降低 → 更活泼）；非金属比得电子难易（向上壳层减少 → 半径更小 → 吸电子引力更强 → 更活泼）。",
      "步骤 4（避免常见概念错位）：解释 K 比 Na 活泼时，绝不要说“K 有更多价电子”（两者均只有 1 个价电子！）或“核电荷更大把电子推出去”。"
    ]
  },
  "chemistry:2.1": {
    "rule": "Greater electronegativity difference (ΔEN) shifts a bond along the bonding continuum from nonpolar covalent to polar covalent to ionic, with electron density polarized toward the more electronegative atom (δ−) and borderline cases resolved by macroscopic properties（电负性差 ΔEN 越大，化学键在连续谱上越由非极性共价向极性共价与离子键过渡，电子云偏向高电负性原子形成 δ−，边界物质需结合宏观性质判定）。",
    "formulas": [
      {
        "label": "电负性差与键连续谱 / Electronegativity Difference & Continuum",
        "expr": "ΔEN = |EN_A - EN_B| : Nonpolar Covalent <-> Polar Covalent <-> Ionic",
        "latex": [
          "\\Delta\\mathrm{EN} = |\\mathrm{EN}_A - \\mathrm{EN}_B|",
          "\\text{Nonpolar Covalent} \\leftrightarrow \\text{Polar Covalent} \\leftrightarrow \\text{Ionic}"
        ],
        "note": "同种非金属之间 ΔEN = 0 为纯非极性共价键；AP 化学不要求背诵死板的 1.7 或 2.0 截断值，而是比较相对 ΔEN 大小与宏观性质（如高熔点、熔融导电）。"
      },
      {
        "label": "键偶极矩与部分电荷指向 / Bond Dipole Moment & Partial Charges",
        "expr": "mu = q * d ; delta+ (lower EN) -> delta- (higher EN)",
        "latex": [
          "\\mu = q \\cdot d",
          "\\delta^+\\;(\\text{lower EN}) \\longrightarrow \\delta^-\\;(\\text{higher EN})"
        ],
        "note": "偶极箭头尾端带正号（+→）指向电负性更高的原子（δ−）；F 是电负性最大元素，在一切化合物中均显 δ−。"
      },
      {
        "label": "电负性周期律的库仑解释 / Coulombic Basis of Electronegativity",
        "expr": "F_elec proportional to (Z_eff * e) / r^2",
        "latex": [
          "F_{\\text{elec}} \\propto \\frac{Z_{\\text{eff}} \\cdot e}{r^2}"
        ],
        "note": "FRQ 解释电负性趋势必须引用库仑定律：同周期右移 Z_eff 增大且半径 r 减小，对成键电子引力更强；同主族下移电子层数增加使 r 增大，对成键电子引力减弱。"
      }
    ],
    "mechanisms": [
      {
        "title": "电负性趋势的微观库仑起源（Periodic Trends in EN via Coulomb's Law）",
        "detail": "1. 同周期从左到右：价电子处于相同主能层（屏蔽效应变化小），但核电荷数 Z 与有效核电荷 Z_eff 递增，原子半径 r 收缩，原子核对成键共享电子对的库仑引力增强，因此电负性增大（如 C < N < O < F）。\n2. 同主族从上到下：已占据主能层数（n）增加，成键电子距原子核距离 r 显著变大且内层屏蔽增强，原子核对成键电子的库仑引力减弱，因此电负性减小（如 F > Cl > Br > I，O > S）。"
      },
      {
        "title": "键极性与离子性占比的连续演化（Bond Polarity & Percent Ionic Character）",
        "detail": "当两个原子成键时，电子云密度并非只在“完全平分”和“完全转移”之间二选一。ΔEN = 0 时电子云对称分布（如 H–H、Cl–Cl）；随着 ΔEN 增大，电子云越来越向高电负性原子偏移，键偶极矩 μ 增大、部分电荷 δ+ 与 δ− 幅度增大（即“离子性成分”上升）；当金属（低 EN）与非金属（高 EN）形成极大 ΔEN 时，电子近似完全转移形成分立阴阳离子，构成三维离子晶格。"
      },
      {
        "title": "边界二元化合物的实验性质判别（Empirical Classification of Borderline Compounds）",
        "detail": "并非所有“金属 + 非金属”化合物都表现典型离子键特征（例如高电荷小半径阳离子 Al³⁺ 或 Be²⁺ 极化能力极强，使无水 AlCl₃、BeCl₂ 具有显著共价特征，熔点低且熔融态几乎不导电）。AP 化学考纲明确要求：遇到边界化合物时，依据其高熔点 + 熔融/水溶液高导电性判定为以离子键为主，依据其低熔点 + 熔融态不导电判定为以极性共价键为主。"
      }
    ],
    "diagram": {
      "type": "chem-bond-types",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "基于电负性差（ΔEN）的化学键连续谱 / Bonding Continuum Model",
      "axes": "横向连续轴：ΔEN 从 0（左端非极性共价键）递增至极大值（右端离子键）",
      "steps": [
        "1. 定位元素类别与 ΔEN：相同非金属或极近 EN（如 C–H）位于左端非极性共价区；不同非金属（如 H–Cl、C–O）位于中间极性共价区；典型金属与非金属位于右端离子区。",
        "2. 标定电子偏向：在极性共价键中，将 δ− 赋予电负性更高的原子，δ+ 赋予电负性更低的原子，偶极箭头指向 δ−。",
        "3. 核验宏观性质：遇到边界金属-非金属二元化合物，结合熔点高低与熔融态是否导电确认其主导键型，避免机械套用 ΔEN 阈值。"
      ],
      "caption": "核心原则：化学键是连续谱（Continuum）；ΔEN 越大则键极性与离子性越强，但实验性质（熔点、导电性）是最终判据。"
    },
    "apply": "比较键极性时先由元素周期表位置判断电负性相对大小（并用库仑定律解释），再求 ΔEN 排序；判断边界化合物键型时优先读取题干给出的熔点与液态导电性数据。",
    "applySteps": [
      "步骤 1（定趋势）：记住高电负性序列 F > O > N ≈ Cl > Br > I ≈ S ≈ C > H；若题干提供 EN 数值表，直接计算 ΔEN = |EN_A − EN_B|。",
      "步骤 2（判方向与强弱）：ΔEN 越大，键越极性（离子性越强）；高 EN 端标 δ−，低 EN 端标 δ+。",
      "步骤 3（写库仑理由）：FRQ 解释“为何 X–H 比 Y–H 更极性”时，禁止只写“X 在周期表更靠右/上”，必须写明“更高 Z_eff（同周期）”或“更少电子层/更小原子半径 r（同主族）→ 对成键电子库仑引力更强 → EN 更高”。",
      "步骤 4（查实验数据）：若题干给出两化合物的熔点、溶解度与熔融导电性，高熔点 + 熔融导电 = 离子键主导；低熔点 + 熔融不导电 = 共价键主导。"
    ]
  },
  "chemistry:2.2": {
    "rule": "At the minimum of a potential energy curve, attractive and repulsive forces balance to fix the equilibrium bond length (r₀) and bond energy (well depth), with higher bond order or smaller atomic radii shifting the minimum left and deeper（势能曲线最低点处引力与斥力平衡，其横坐标决定平衡键长 r₀、阱深决定键能；键级越高或原子半径越小，最低点越向左移且势能阱越深）。",
    "formulas": [
      {
        "label": "势能阱关键点关系 / Potential Energy Well Parameters",
        "expr": "At r = r_0: F_att = F_rep, PE_min = -BE (kJ/mol); At r -> infinity: PE = 0",
        "latex": [
          "r = r_0 \\implies F_{\\text{att}} = F_{\\text{rep}}, \\quad \\mathrm{PE}_{\\min} = -\\mathrm{BE}",
          "r \\to \\infty \\implies \\mathrm{PE} = 0"
        ],
        "note": "键的形成释放能量（ΔH < 0，进入负势能阱）；键的断裂吸收能量（ΔH = +BE > 0，从阱底爬升回 PE = 0）。"
      },
      {
        "label": "库仑势能与作用强度 / Coulombic Potential Energy",
        "expr": "E_coulomb proportional to (q_1 * q_2) / r",
        "latex": [
          "E_{\\text{coulomb}} \\propto \\frac{q_1 \\cdot q_2}{r}"
        ],
        "note": "既适用于共价键（核与共享电子对距离 r 越小引力越强），也适用于离子键（离子电荷乘积 |q₁q₂| 越大、核间距 r 越小，势能最低点越深）。"
      },
      {
        "label": "键级与原子半径对曲线的影响 / Bond Order & Radius Shifts",
        "expr": "Single < Double < Triple => r_0 decreases, BE increases; Smaller r_atom => r_0 decreases, BE increases",
        "latex": [
          "\\text{Single} < \\text{Double} < \\text{Triple} \\implies r_0 \\downarrow,\\; \\mathrm{BE} \\uparrow",
          "r_{\\text{atom}} \\downarrow \\implies r_0 \\downarrow,\\; \\mathrm{BE} \\uparrow"
        ],
        "note": "在势能图上比较两条曲线：最低点更靠左 = 键长更短（r₀ 小）；最低点更靠下（更负） = 键能更大（键更强）。"
      }
    ],
    "mechanisms": [
      {
        "title": "势能曲线三区间微观受力机制（Three Regions of the Potential Energy Curve）",
        "detail": "1. 远距离区（r > r₀）：两原子彼此靠近时，一个原子的原子核吸引另一个原子的电子云（异种电荷吸引占主导），体系势能由 0 持续降低至负值。\n2. 平衡点（r = r₀）：核-电子引力与核-核/电子-电子斥力大小恰好相等（合力为零），体系达到最低势能状态，横坐标即平衡键长 r₀，竖直深度即键能 BE。\n3. 过近区（r < r₀）：两原子核过度接近，正电荷核间斥力与电子云重叠斥力急剧压倒引力，势能迅速飙升并越过 0 变为很高的正值。"
      },
      {
        "title": "键级与原子尺寸如何重塑势能阱（How Bond Order & Atomic Size Shift the Well）",
        "detail": "1. 键级效应（Bond Order）：以 N₂（N≡N 三键）对比 O₂（O=O 双键）与 Cl₂（Cl–Cl 单键），共享电子对越多，两核间负电荷密度越高，把两核拉得更近（r₀ 更短、最低点左移），同时拆散化学键所需能量剧增（势能阱更深）。\n2. 原子尺寸效应（Atomic Size）：对同类型单键（如 HCl、HBr、HI），随着卤素沿主族下移，已占电子层数增多、原子半径增大，成键电子距卤素核的距离 r 增大，库仑引力减弱，因此势能最低点向右移（键长变长）且向上变浅（键能降低）。"
      },
      {
        "title": "成键放热与断键吸热的能量对应（Bond Forming vs. Bond Breaking）",
        "detail": "势能阱从物理本质上解释了 AP 化学最核心的热化学直觉：两独立原子（PE = 0）靠近成键跌入势能阱（PE < 0），多余能量以热或光形式释放（Exothermic）；相反，要彻底断开化学键使原子重新分离至 r → ∞（PE = 0），必须从外界输入等于阱深（+BE）的能量（Endothermic）。"
      }
    ],
    "diagram": {
      "type": "chem-potential-well",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "双原子势能-核间距曲线 / Potential Energy vs. Internuclear Distance",
      "axes": "纵轴：Potential Energy (kJ/mol)，虚线为 PE = 0；横轴：Internuclear Distance (r)",
      "steps": [
        "1. 找最低点读键长与键能：过势能谷底向下读横坐标得平衡键长 r₀，量谷底到 PE = 0 虚线的垂直距离得键能 BE。",
        "2. 判三区受力：r < r₀ 曲线陡升为斥力主导（Repulsion）；r = r₀ 谷底处引力与斥力平衡；r > r₀ 趋近 PE = 0 为原子分离态。",
        "3. 比双曲线定分子：最低点更偏左且更深（更负）的曲线对应键级更高或原子半径更小的更强化学键。"
      ],
      "caption": "高频必考：势能最低点处并非“没有斥力”，而是“引力与斥力恰好平衡（Net Force = 0）”；断键永远吸热，成键永远放热。"
    },
    "apply": "读势能曲线题时先锚定 PE = 0 水平参考线和曲线最低点坐标 (r₀, −BE)，再依据键级（三键 > 双键 > 单键）和原子半径（周期数/电子层数）对比曲线的左右与深浅位置。",
    "applySteps": [
      "步骤 1（定坐标）：先找 PE = 0 虚线，确定最低点的 x 值（键长 r₀）与 y 值绝对值（键能 BE）。",
      "步骤 2（判区段）：若题干问 r < r₀ 为何势能急剧上升，锁定“核间静电斥力主导（internuclear repulsion dominates）”；若问 r = r₀，锁定“引力与斥力平衡、势能最低”。",
      "步骤 3（比分子）：比较两个双原子分子时，先比键级（三键如 N₂ 最短最深，单键如 Cl₂ 更长更浅），键级相同时比原子半径（半径越小，r₀ 越短、库仑引力越强、阱越深）。",
      "步骤 4（查离子延伸）：若题干将势能阱拓展到离子键（如 NaCl vs MgO），同样用 E ∝ q₁q₂/r：电荷乘积越大、离子半径之和越小，势能最低点越左越深。"
    ]
  },
  "chemistry:2.3": {
    "rule": "Ionic lattice energy and melting point increase strongly with larger ionic charge products (|q₊·q₋|) and secondarily with smaller internuclear distances (r₊ + r₋), while locked lattice ions cause brittleness and solid-state nonconductivity（离子晶体的晶格能与熔点首先随电荷乘积 |q₊·q₋| 增大而剧增，电荷相同时随核间距 r₊ + r₋ 减小而升高；晶格中固定排列的离子导致其呈脆性且固态不导电）。",
    "formulas": [
      {
        "label": "晶格能库仑定律核心式 / Coulomb's Law for Lattice Energy",
        "expr": "E_lattice proportional to |q_+ * q_-| / (r_+ + r_-)",
        "latex": [
          "E_{\\text{lattice}} \\propto \\frac{|q_+ \\cdot q_-|}{r_+ + r_-}"
        ],
        "note": "比较两离子化合物熔点或晶格能的黄金顺序：① 先比分子 |q₊·q₋|（例如 +2/−2 乘积为 4，远大于 +1/−1 乘积 1）；② 电荷乘积相同时再比分母 r₊ + r₋（离子半径越小，晶格能越大）。"
      },
      {
        "label": "电荷优先判别实例 / Charge-First Comparison Rule",
        "expr": "|q_1 q_2| : MgO (+2,-2 -> 4) >> NaF (+1,-1 -> 1)",
        "latex": [
          "\\mathrm{CaO}\\;(|(+2)(-2)| = 4) \\gg \\mathrm{NaF}\\;(|(+1)(-1)| = 1)",
          "\\mathrm{NaF}\\;(r_0 = 235\\;\\mathrm{pm}) > \\mathrm{NaCl}\\;(r_0 = 283\\;\\mathrm{pm})"
        ],
        "note": "注意 CaO 的核间距（240 pm）甚至略大于 NaF（235 pm），但其熔点（2572 °C）远高于 NaF（993 °C），直观证明电荷乘积的主导作用。"
      }
    ],
    "mechanisms": [
      {
        "title": "离子晶体高熔点与晶格能的库仑机制（Lattice Energy & Melting Point）",
        "detail": "熔化离子晶体需要提供足够的热能以克服贯穿整个三维晶格的强静电引力。当电荷从 ±1 翻倍至 ±2 时，库仑公式分子 |q₊·q₋| 骤增为原来的 4 倍，晶格能与熔点大幅跃升（如 MgO 2852 °C >> NaF 993 °C）。若电荷乘积相同（如 NaF、NaCl、NaBr），则决定因素转为核间距 r = r₊ + r₋：阴离子半径越小，正负离子核中心越接近，静电引力越强，熔点越高（NaF > NaCl > NaBr）。"
      },
      {
        "title": "脆性断裂与状态依赖导电性的微粒机制（Brittleness & Conductivity）",
        "detail": "1. 脆性：在外力敲击下，只要一层离子相对相邻层发生半个晶胞单位的微滑移，原本交替接触的正负离子就会变成正离子正对正离子、负离子正对负离子，瞬间爆发极强同种电荷斥力，使晶体直接碎裂。\n2. 导电性：导电需要可定向移动的带电微粒。固态离子晶体中，离子被锁死在晶格格点上仅做原地振动（无自由移动电荷），故不导电；加热熔融（l）或溶于水电离（aq）后，晶格解体释放出自由移动的阳离子与阴离子，在外加电场下分别向两极迁移，从而导电（注意：并非靠自由电子导电！）。"
      },
      {
        "title": "微粒画图三要素（Particulate Model Checklist for Ionic Solids）",
        "detail": "在 AP 化学微粒图示题中，正确的离子晶体模型必须同时满足：① 电荷交替排列（异种离子相邻，避免同种离子紧贴）；② 数量严格符合化学式计量比（如 MgF₂ 中 F⁻ 个数是 Mg²⁺ 的 2 倍，确保整体电中性）；③ 离子相对尺寸合理（例如等电子体 Mg²⁺ 与 F⁻ 同有 10 个电子，但 Mg²⁺ 有 12 个质子而 F⁻ 仅 9 个质子，故 Mg²⁺ 半径显著小于 F⁻）。"
      }
    ],
    "diagram": {
      "type": "chem-ionic-lattice",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "离子晶体三维晶格、晶格能与宏观性质 / Ionic Lattice Structure",
      "axes": "左：正负离子交替排列的二维晶格切面；右：晶格能库仑判据与宏观性质对应表",
      "steps": [
        "1. 查晶格排布：确认正（+）负（−）离子严格交替相邻且相对球体尺寸与离子半径趋势一致。",
        "2. 比晶格能：先算电荷乘积 |q₊·q₋|（MgO、CaO 远胜 NaF、NaCl），电荷相同再比离子半径之和 r₊ + r₋。",
        "3. 联宏观性质：牢记“固态不导电、熔融/水溶靠自由离子导电、外力错位同电相斥呈脆性”。"
      ],
      "caption": "核心区分：离子熔体与溶液靠“自由移动离子（mobile ions）”导电，金属靠“离域价电子（delocalized electrons）”导电，二者切勿混淆！"
    },
    "apply": "比较离子晶体熔点或晶格能时严格执行“一查电荷乘积、二查离子半径”两步法；解微粒图题时逐项核对“电荷交替 + 化学计量比 + 离子大小”。",
    "applySteps": [
      "步骤 1（定电荷）：写出两种化合物的组成离子及各自电荷（如 Na⁺/F⁻ 为 +1/−1，Ca²⁺/O²⁻ 为 +2/−2），计算 |q₊·q₋|。",
      "步骤 2（定距离）：若 |q₊·q₋| 不同，电荷乘积大者晶格能与熔点高；若 |q₊·q₋| 相同，比较周期表中离子电子层数（或等电子体质子数），半径之和 r₊ + r₋ 小者晶格能更高。",
      "步骤 3（验微粒图）：检查微粒图是否满足：① 异种离子相邻；② 阴阳离子数目比匹配化学式；③ 小阳离子/大阴离子尺寸正确。",
      "步骤 4（避错词）：FRQ 解释离子晶体熔点高时，写明克服的是“强离子键 / 阴阳离子间静电引力（strong electrostatic attractions between oppositely charged ions）”，绝不可写“IMFs（分子间作用力）”！"
    ]
  },
  "chemistry:2.4": {
    "rule": "Metals conduct electricity and deform smoothly because delocalized valence electrons maintain nondirectional bonding as cation layers slide, whereas substitutional alloys swap comparable-sized atoms and interstitial alloys wedge much smaller atoms into lattice gaps to increase rigidity（金属借离域电子海实现无方向性成键而具导电性与延展性；半径相近元素形成置换合金，尺寸悬殊的小原子嵌入空隙形成间隙合金并提高刚性与硬度）。",
    "formulas": [
      {
        "label": "金属键相对强弱的定性库仑关系 / Qualitative Metallic Bond Strength",
        "expr": "F_metallic increases with higher core charge / more delocalized valence e- and smaller cation radius",
        "latex": [
          "F_{\\text{metallic}} \\propto \\frac{q_{\\text{core}} \\cdot n_{\\text{deloc}}}{r_{\\text{cation}}}"
        ],
        "note": "通常价电子数越多、阳离子电荷越高且半径越小，金属键越强、熔点越高（例如同周期 Mg 熔点高于 Na，但过渡金属存在 d 电子参与细节，考纲以定性电子海模型为主）。"
      },
      {
        "label": "两类合金的原子半径判据 / Alloy Classification by Atomic Radius",
        "expr": "Substitutional: r_solute approx r_host; Interstitial: r_solute << r_host",
        "latex": [
          "r_{\\text{solute}} \\approx r_{\\text{host}} \\implies \\text{Substitutional Alloy (e.g., Cu + Zn)}",
          "r_{\\text{solute}} \\ll r_{\\text{host}} \\implies \\text{Interstitial Alloy (e.g., Fe + C)}"
        ],
        "note": "不锈钢（Stainless Steel）属于复合合金：Cr/Ni（半径与 Fe 相近）发生置换，C（半径远小于 Fe）填入间隙，同时兼具耐腐蚀与高强度。"
      }
    ],
    "mechanisms": [
      {
        "title": "电子海模型如何解释延展性与金属导电性（Electron Sea → Malleability & Conductivity）",
        "detail": "1. 延展性（对比离子晶体）：金属键没有固定方向性。当锤击纯金属铜时，一层 Cu⁺ 阳离子沿另一层滑移，离域电子海迅速重新分布并持续屏蔽阳离子之间的斥力，因此金属只发生塑性形变（压扁或拉丝）而不碎裂。\n2. 导电性：施加电势差时，离域价电子在固态与液态中均能定向迁移形成电流（与离子化合物固态不导电形成鲜明对比）。"
      },
      {
        "title": "间隙原子阻碍晶面滑移的力学机制（Why Interstitial Alloys Are Harder & Less Malleable）",
        "detail": "在纯铁（Fe，半径 126 pm）晶格中掺入少量极小的碳原子（C，半径 77 pm）制成碳钢时，C 原子并非取代 Fe，而是嵌入 Fe 原子之间的空隙（interstices）。这些间隙碳原子与周围铁原子形成较强局域相互作用，像“楔子”一样卡住金属阳离子层，显著阻碍晶面在受力时滑移；同时单位体积内填充了更多质量。结果：碳钢比纯铁更坚硬、刚性更强、密度更高，但延展性（malleability/ductility）明显降低。"
      },
      {
        "title": "置换合金的结构与性质特征（Substitutional Alloys Structure & Properties）",
        "detail": "当溶质与宿主原子半径相近（如黄铜中的 Cu 128 pm 与 Zn 134 pm，或不锈钢中的 Fe 126 pm 与 Cr 128 pm）时，溶质原子直接占据原有金属晶格点位。由于晶格几何整体保持规则，置换合金保留了良好的导电性与延展性（仅因原子尺寸略有差异使晶层滑移稍受阻碍而强度略高于纯金属），其密度则介于各组分纯金属之间。"
      }
    ],
    "diagram": {
      "type": "chem-metals-alloys",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "纯金属电子海、置换合金与间隙合金结构对比 / Metals & Alloys Models",
      "axes": "三栏结构模型：左=纯金属电子海；中=置换合金（相近球径替换）；右=间隙合金（小球填入空隙）",
      "steps": [
        "1. 辨纯金属：所有金属阳离子球径相同，外围由自由移动的离域价电子海包裹，解释固态导电与延展性。",
        "2. 辨置换合金：不同颜色但半径相近的球直接替换原晶格位置（如 Brass: Cu + Zn），整体密度居中、仍具延展性。",
        "3. 辨间隙合金：尺寸悬殊的极小球体（如 C）卡在宿主大球之间的空隙里（如 Steel: Fe + C），阻碍滑移使材料变硬、延展性下降。"
      ],
      "caption": "微粒图秒杀口诀：同大换位 = Substitutional（置换）；小球塞缝 = Interstitial（间隙）；有换又有塞 = 复合合金（如不锈钢 Fe + Cr + C）。"
    },
    "apply": "先查题干给出的原子半径表（或由元素周期表位置比较原子大小），迅速锁定合金类型，再将“空隙卡阻滑移”或“电子海无方向性成键”转化为精准的微粒-宏观因果陈述。",
    "applySteps": [
      "步骤 1（比半径）：比较各组分原子半径——尺寸相差不大（同为 d 区相邻过渡金属如 Fe/Cr/Ni 或 Cu/Zn）→ 置换合金；尺寸悬殊（金属 + 小半径非金属 C/N/B）→ 间隙合金。",
      "步骤 2（判性质）：间隙合金相比纯宿主金属 → 硬度 ↑、刚性（rigidity）↑、抗变形能力 ↑、延展性（malleability）↓，但仍保留金属导电性（仍有电子海）。",
      "步骤 3（写对比）：解释“为何金属具延展性而离子晶体脆”时，必须把两种微观结构都说透：金属层滑移时离域电子海维系引力；离子层滑移时同种电荷对齐产生排斥。",
      "步骤 4（查复合合金）：若题干同时含 3 种元素（如 Fe、Cr、C），分别判断每种掺杂元素在铁晶格中的位置（Cr 置换，C 间隙）。"
    ]
  },
  "chemistry:2.5": {
    "rule": "Valid Lewis diagrams must conserve the exact total number of valence electrons, never exceed 8 valence electrons on Period 2 atoms (C, N, O, F), and place leftover electrons on Period 3+ central atoms only after completing terminal octets（正确的路易斯图必须严格守恒总价电子数，第 2 周期元素 C/N/O/F 绝不可超过 8 电子，端基满八隅体后的剩余电子才作为孤对置于中心原子上）。",
    "formulas": [
      {
        "label": "总价电子数计算式 / Total Valence Electron Count",
        "expr": "N_val = sum(Group valence e-) - (cation charge) + |anion charge|",
        "latex": [
          "N_{\\text{val}} = \\sum (\\text{Valence } e^-) - q_{\\text{cation}} + |q_{\\text{anion}}|"
        ],
        "note": "阴离子加电子（如 NO₃⁻ 加 1 个 e⁻，CO₃²⁻ 加 2 个 e⁻），阳离子减电子（如 NH₄⁺ 减 1 个 e⁻）；多原子离子画图外侧必须加方括号 [ ... ] 及总电荷。"
      },
      {
        "label": "价电子守恒核验 / Valence Electron Conservation Check",
        "expr": "N_val = 2 * N_bonds + 2 * N_lone_pairs",
        "latex": [
          "N_{\\text{val}} = 2\\,N_{\\text{bonds}} + 2\\,N_{\\text{LP}}"
        ],
        "note": "画完结构后务必反算：每根短线算 2 个电子（双键 4、三键 6），每对点算 2 个电子，总和必须 100% 等于 N_val。"
      },
      {
        "label": "周期八隅体上限规则 / Period 2 vs. Period 3+ Octet Boundary",
        "expr": "Period 2 (C, N, O, F) <= 8 e- ; Period 3+ (P, S, Cl, Xe) can expand to 10 or 12 e-",
        "latex": [
          "\\text{Period 2 (C, N, O, F)} \\le 8\\,e^-",
          "\\text{Period 3+ (P, S, Cl, Xe)} \\implies 8,\\;10,\\;\\text{or } 12\\,e^-"
        ],
        "note": "AP 化学考纲仅要求识别第 3 周期及以上中心原子可容纳超过 8 个价电子，严禁把原因归结为考纲排除的 sp³d/sp³d² 杂化！"
      }
    ],
    "mechanisms": [
      {
        "title": "四步标准画图算法（Four-Step Lewis Diagram Algorithm）",
        "detail": "1. 统计总价电子数 N_val（含离子电荷增减）。\n2. 搭建骨架：将电负性最低的原子置于中心（H 与 F 永远只做端基单键原子），用单键连接中心与各端基原子（每键扣 2 e⁻）。\n3. 补齐端基八隅体：先将剩余电子分配给所有端基原子至满 8 电子（H 仅需 2 电子）；若仍有剩余电子，全部以孤对电子形式放在中心原子上（此时第 3 周期及以上原子可能出现 10 或 12 电子的扩展八隅体）。\n4. 形成多重键：若所有电子分完后中心原子仍不足 8 电子（非 Be/B 例外），则把端基的孤对电子转变为双键或三键，直至中心原子满足八隅体。"
      },
      {
        "title": "为何第 2 周期绝不超八隅体而第 3 周期可以？（Period 2 Ceiling vs. Period 3+ Expansion）",
        "detail": "第 2 周期原子（C、N、O、F）的价壳层仅为 n = 2（含 1 个 2s 与 3 个 2p 轨道，最多容纳 8 个价电子），且原子半径很小，无法在价壳层中容纳超过 4 对电子，因此诸如 NF₅、OF₄ 等物种不可能存在。第 3 周期及以下中心原子（如 P、S、Cl、I、Xe）原子体积更大、价壳层处于 n ≥ 3，在氟、氯、氧等高电负性端基原子成键时能够稳定容纳 10 或 12 个价电子（如 PCl₅、SF₄、ClF₃、SF₆、XeF₄）。"
      },
      {
        "title": "缺电子与奇数电子特殊体系（Incomplete Octets & Odd-Electron Radicals）",
        "detail": "硼（B，3 价电子）和铍（Be，2 价电子）常以缺电子形式稳定存在（如 BF₃ 中 B 仅 6 e⁻，不强行从电负性极高的 F 夺取孤对成双键，因那样会导致 F 带 +1 形式电荷）。此外，若总价电子数为奇数（如 NO 共 11 e⁻，NO₂ 共 17 e⁻），必然存在一个未成对单电子（自由基），无法让所有原子同时满足八隅体。"
      }
    ],
    "diagram": {
      "type": "chem-lewis-octet",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "路易斯电子点式四步绘制法与八隅体例外 / Lewis Diagram Workflow",
      "axes": "左→右四步流程：总价电子 → 骨架单键 → 补齐端基/余数归心 → 必要时成多重键；下方：考纲允许例外清单",
      "steps": [
        "1. 先算总电子数：阴离子加电荷、阳离子减电荷，避免漏算导致整图错误。",
        "2. 端基先满、余数归心：先补足所有外围原子至 8 e⁻（H 为 2 e⁻），剩余电子才放中心原子上，这一步能自动识别 ClF₃、SF₄、XeF₄ 的中心孤对电子！",
        "3. 严守周期红线：绝不给 C、N、O、F 画 5 根键（10 e⁻），也绝不给 H、F 画双键。"
      ],
      "caption": "高频细节：在 AP FRQ 画多原子离子（如 NH₄⁺、NO₃⁻）的 Lewis 结构时，漏画端基孤对电子或方括号与电荷均会扣分！"
    },
    "apply": "面对任何路易斯结构计数或正误判断题，严格执行“总价电子 → 扣骨架单键 → 扣端基孤对 → 余数归中心 → 检查中心八隅体”流程，绝不凭印象盲猜中心孤对电子数。",
    "applySteps": [
      "步骤 1（精算总电子）：列出各原子族序数对应的价电子数，乘以原子个数再调整离子电荷，得到精确 N_val。",
      "步骤 2（扣键与端基）：设中心连接 k 个端基（除 H 外），单键骨架用去 2k 电子，k 个端基各补 6 个孤对电子用去 6k 电子（共 8k 电子；若端基为 H 则每 H 仅占 2 电子）。",
      "步骤 3（定中心孤对或多重键）：若 N_val > 8k，剩余电子 (N_val − 8k)/2 即为中心原子上的孤对电子对数（如 ClF₃：28 − 24 = 4 e⁻ → 2 孤对）；若 N_val < 8k（中心不足 8 e⁻），把端基孤对转为双键或三键。",
      "步骤 4（查违禁项）：检查是否违反 C/N/O/F ≤ 8 e⁻、H = 2 e⁻、端基卤素单键满八隅体，以及区分题干问的是“中心原子孤对数”还是“全分子总孤对数”。"
    ]
  },
  "chemistry:2.6": {
    "rule": "Equivalent resonance structures describe a single delocalized hybrid with equal intermediate bonds and fractional bond order, whereas among nonequivalent structures the best diagram minimizes formal charge magnitudes and places negative formal charge on the most electronegative atom（等价共振对应单一电子离域杂化体，等价键长完全相同且呈分数键级；不等价候选结构中，形式电荷绝对值最小且负形式电荷落于高电负性原子者为最优结构）。",
    "formulas": [
      {
        "label": "形式电荷计算与守恒 / Formal Charge Formula & Conservation",
        "expr": "FC = Valence e- - (Nonbonding e- + Bonds) ; sum(FC) = overall charge",
        "latex": [
          "\\mathrm{FC} = V - \\left(N_{\\text{nonbonding}} + \\frac{1}{2}N_{\\text{bonding}}\\right) = V - (N_{\\text{dots}} + N_{\\text{bonds}})",
          "\\sum \\mathrm{FC}_i = q_{\\text{overall}}"
        ],
        "note": "计算技巧：一条双键算 2 根键（N_bonds = 2），一对孤对算 2 个点（N_dots = 2）。算完务必把所有原子的 FC 相加，确认等于分子总电荷（0）或离子电荷。"
      },
      {
        "label": "共振平均键级与键长关系 / Average Bond Order in Resonance",
        "expr": "Bond Order = (Total shared pairs across equivalent bonds) / (Number of equivalent domains)",
        "latex": [
          "\\text{Bond Order} = \\frac{\\text{Total bonding pairs}}{\\text{Number of equivalent bonding domains}}",
          "\\mathrm{BO} \\uparrow \\implies \\text{Bond Length} \\downarrow,\\; \\text{Bond Energy} \\uparrow"
        ],
        "note": "高频常考键级：NO₂⁺ = 2.0；O₃ / NO₂⁻ / HCOO⁻ / C₆H₆ = 1.5；NO₃⁻ / CO₃²⁻ = 4/3 ≈ 1.33。"
      }
    ],
    "mechanisms": [
      {
        "title": "电子离域与键长均等机制（Why All Bonds in NO₃⁻ or CO₃²⁻ Are Equal）",
        "detail": "单一的经典路易斯图只能把一根双键强行固定在某一个特定 C–O（或 N–O）位置上，似乎暗示存在“1 条短双键 + 2 条长单键”。但 X 射线衍射实验证实 CO₃²⁻ 的 3 条 C–O 键长度完全一致（129 pm，介于单键 143 pm 与双键 122 pm 之间）。这是因为 π 电子并未局域在某一对原子上，而是平均离域于全部 3 条键之间，形成唯一真实的共振杂化体，每条键的真实键级均为 4/3 ≈ 1.33。"
      },
      {
        "title": "形式电荷筛选最优结构的两级优先级（Two-Tier Formal Charge Selection）",
        "detail": "面对不等价的合法路易斯结构（例如 OCN⁻、SCN⁻、N₂O 或 CO₂ 的不同键联分配），按两级判据逐层淘汰：\n1. 第一优先级（幅度最小）：优先选择所有原子形式电荷最接近 0 的结构（如 0, 0, −1 远优于 +1, 0, −2）。\n2. 第二优先级（电负性匹配）：若多个结构的形式电荷幅度集合相同（如 OCN⁻ 中 [O=C=N]⁻ 为 0, 0, −1 在 N 上，[O–C≡N]⁻ 为 −1, 0, 0 在 O 上），则把负形式电荷放在电负性更高原子（O，EN=3.4 > N，EN=3.0）上的结构显著更优！"
      },
      {
        "title": "共振结构画法的原子核不动原则（Fixed Nuclei Rule）",
        "detail": "同一物种的不同共振结构只能移动 π 电子和孤对电子，绝不能移动原子核的位置或改变原子连接顺序（例如 O–C–N 与 C–O–N 是不同连接异构体，而非共振结构），且所有共振结构的总价电子数与未成对电子数必须保持严格一致。"
      }
    ],
    "diagram": {
      "type": "chem-resonance-fc",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "共振杂化体、平均键级与形式电荷准则 / Resonance & Formal Charge",
      "axes": "左上：等价共振杂化与分数键级；右上：形式电荷计算与优选法则；下方：键级与键长/键能对应关系",
      "steps": [
        "1. 判共振类型：若结构完全对称等价（如 NO₃⁻、CO₃²⁻、O₃），求分数键级并得出“所有等价键长度与强度完全相等”。",
        "2. 算形式电荷：若结构不等价（如 OCN⁻、SCN⁻、N₂O），逐一用 FC = V − (非成键电子 + 键数) 计算每个原子的 FC，并核对总和等于物种电荷。",
        "3. 选最优结构：先选 |FC| 最小者；平局时选负 FC 在电负性最大原子上者。"
      ],
      "caption": "阅卷红线：绝不可写“共振结构在单键和双键之间快速来回切换（flipping/oscillating）”——必须写“单一共振杂化体（single resonance hybrid）+ 电子离域（delocalized electrons）”！"
    },
    "apply": "排序键长时先画各物种的共振结构算出精确平均键级（BO 越大、键越短越强）；筛选不等价结构时制成原子 FC 对照表，按“接近零 → 负电荷归高 EN 原子”秒杀。",
    "applySteps": [
      "步骤 1（画结构定对称）：画出含中心原子的完整路易斯结构，判断双键/三键是否可在多个相同端基原子间等效轮换。",
      "步骤 2（算平均键级）：将等价共振键的总成键对数除以等价键个数（如 NO₂⁺ 为 4/2 = 2.0，NO₂⁻ 为 3/2 = 1.5，NO₃⁻ 为 4/3 ≈ 1.33），键级越高则键越短、键能越大。",
      "步骤 3（列 FC 表格）：对不等价候选结构逐个原子算 FC = V − (dots + bonds)，验算 ΣFC = 离子总电荷，杜绝计算失误。",
      "步骤 4（套优选准则）：先剔除出现 ±2 或相邻同号形式电荷的结构，再在剩余结构中挑出把 −1 放在最高电负性原子上的那一个。"
    ]
  },
  "chemistry:2.7": {
    "rule": "Electron domains arrange to minimize repulsions (LP–LP > LP–BP > BP–BP) to set VSEPR geometry and net molecular polarity, while 2, 3, and 4 electron domains correspond strictly to sp, sp², and sp³ hybridization with every multiple bond adding π bonds to one σ bond（电子域按 LP–LP > LP–BP > BP–BP 最小化斥力决定分子构型、键角压缩与整体极性；2/3/4 电子域严格对应 sp/sp²/sp³ 杂化，所有共价键均含 1 条 σ 键，重键额外增加 π 键）。",
    "formulas": [
      {
        "label": "电子域计数与 AP 考纲杂化对应 / Electron Domains & Hybridization",
        "expr": "Domains = Bonded atoms + Lone pairs ; 2 -> sp (180 deg), 3 -> sp^2 (120 deg), 4 -> sp^3 (109.5 deg)",
        "latex": [
          "\\text{Domains} = N_{\\text{bonded atoms}} + N_{\\text{LP on center}}",
          "2 \\to sp\\;(180^\\circ), \\quad 3 \\to sp^2\\;(120^\\circ), \\quad 4 \\to sp^3\\;(109.5^\\circ)"
        ],
        "note": "重要考纲边界：5 与 6 电子域（如 SF₄ 跷跷板形、ClF₃ T 形、XeF₄ 平面正方形）必考 VSEPR 构型与极性，但绝不考 sp³d / sp³d² 杂化！"
      },
      {
        "label": "σ 键与 π 键计数拆分 / Sigma & Pi Bond Accounting",
        "expr": "Single = 1 sigma ; Double = 1 sigma + 1 pi ; Triple = 1 sigma + 2 pi",
        "latex": [
          "\\text{Single} = 1\\sigma, \\quad \\text{Double} = 1\\sigma + 1\\pi, \\quad \\text{Triple} = 1\\sigma + 2\\pi"
        ],
        "note": "数整个有机分子总 σ 键的捷径：把结构式中所有相连的原子对数相加（单、双、三键各贡献 1 条 σ 键）；每条双键贡献 1 条 π 键，每条三键贡献 2 条 π 键。"
      },
      {
        "label": "孤对斥力与键角压缩序列 / Repulsion Hierarchy & Bond Angles",
        "expr": "LP-LP > LP-BP > BP-BP : CH4 (109.5 deg) > NH3 (107 deg) > H2O (104.5 deg)",
        "latex": [
          "\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP}",
          "109.5^\\circ\\;(\\mathrm{CH}_4) > 107^\\circ\\;(\\mathrm{NH}_3) > 104.5^\\circ\\;(\\mathrm{H}_2\\mathrm{O})"
        ],
        "note": "同样的压缩规律也适用于 3 电子域（BF₃ 120° > SO₂/NO₂⁻ <120°）与 6 电子域（SF₆ 90° > BrF₅ <90°）。"
      }
    ],
    "mechanisms": [
      {
        "title": "电子域与分子构型映射（2–6 电子域 VSEPR 完整图谱）",
        "detail": "先由完整路易斯图数出中心原子电子域总数（含孤对），再扣除孤对命名分子构型：\n• 2 域（sp, 180°）：2 BP + 0 LP = 直线形（Linear, CO₂/HCN）。\n• 3 域（sp², 120°）：3+0 = 平面三角形（Trigonal planar, BF₃）；2+1 = 折线/V 形（Bent, <120°, SO₂/O₃/NO₂⁻）。\n• 4 域（sp³, 109.5°）：4+0 = 正四面体（Tetrahedral, CH₄）；3+1 = 三角锥形（Trigonal pyramidal, ~107°, NH₃）；2+2 = V 形（Bent, ~104.5°, H₂O）。\n• 5 域（三角双锥基架，不考杂化）：5+0 三角双锥（PCl₅）；4+1 跷跷板形（Seesaw, SF₄，孤对必占赤道位减少 90° 斥力）；3+2 T 形（T-shaped, ClF₃）；2+3 直线形（Linear, XeF₂/I₃⁻, 180°）。\n• 6 域（八面体基架，不考杂化）：6+0 正八面体（SF₆, 90°）；5+1 四方锥形（Square pyramidal, BrF₅, <90°）；4+2 平面正方形（Square planar, XeF₄, 90°）。"
      },
      {
        "title": "孤对电子压缩键角的静电物理机制（Why Lone Pairs Compress Bond Angles）",
        "detail": "成键电子对同时受到两个原子核的吸引，电子云被拉长并局限于两核连线附近；而孤对电子只受中心原子一个核吸引，电子云在中心原子附近更宽阔弥散，占据更大的立体角。因此孤对电子对邻近电子域的静电排斥力更强（LP–LP > LP–BP > BP–BP），将成键电子对推得彼此更靠近，从而使键角小于理想角度（如 CH₄ 109.5° → NH₃ 107° → H₂O 104.5°）。"
      },
      {
        "title": "三维对称性与分子整体极性抵消（3D Symmetry & Dipole Cancellation）",
        "detail": "分子是否极性取决于所有键偶极的矢量和是否为零。即便含有强极性键（如 C=O、B–F、C–F、Xe–F），只要周围端基完全相同且呈高度对称几何——包括直线形（CO₂、XeF₂）、平面三角形（BF₃）、正四面体（CF₄）、三角双锥（PF₅）、正八面体（SF₆）及平面正方形（XeF₄，两孤对在上下轴向 180° 抵消、四条 Xe–F 键在同一平面互呈 90° 完全抵消）——键偶极便完美抵消，分子整体呈非极性！"
      }
    ],
    "diagram": {
      "type": "chem-vsepr-hybrid",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "VSEPR 分子构型、键角、杂化与极性速查 / VSEPR & Hybridization Map",
      "axes": "上排：2/3/4 电子域与 sp/sp²/sp³ 杂化；下左：5/6 电子域构型（标注考纲排除 d 杂化）；下右：分子极性判别流程",
      "steps": [
        "1. 必先画路易斯图：数清中心原子的成键原子数 + 孤对电子对数（双键/三键只算 1 域），绝不凭化学式下标盲猜！",
        "2. 查构型与杂化：2/3/4 域直接对应 sp/sp²/sp³，每增加 1 对孤对电子键角压缩约 2°–2.5°；5/6 域仅判构型与极性。",
        "3. 验极性抵消：确认是否存在极性键，再判断 3D 构型是否对称抵消（重点记住 XeF₄ 平面正方形与 XeF₂ 直线形均为非极性！）。"
      ],
      "caption": "AP 考纲铁律：中心原子只要处于对称构型且端基相同即为非极性；杂化题目仅限 sp、sp²、sp³（严禁使用 sp³d/sp³d²）。"
    },
    "apply": "处理一切构型、杂化、键角与极性题时，遵循“路易斯图 → 电子域数 → 孤对数 → 分子构型/键角/杂化 → 对称性判极性”的五步流水线，零跳步、零盲猜。",
    "applySteps": [
      "步骤 1（画完整图）：算出总价电子数，标出中心原子所有成键与孤对电子（特别是 XeF₄、SF₄、ClF₃ 和有机分子中的 O、N 孤对电子）。",
      "步骤 2（数电子域）：单/双/三键各算 1 域，每对孤对算 1 域。若题问杂化（2/3/4 域），直接映射 sp / sp² / sp³；若问 σ/π 键，每条键先记 1 σ，双键加 1 π、三键加 2 π。",
      "步骤 3（分清两组名）：明确区分“电子域构型（Electron-Domain Geometry，如 NH₃/H₂O 均为 Tetrahedral）”与“分子构型（Molecular Geometry，NH₃ 为 Trigonal pyramidal，H₂O 为 Bent）”。",
      "步骤 4（判键角与极性）：比较键角先看域数，域数相同时看孤对数（孤对越多键角越小）；判分子极性看 3D 对称性（对称且端基一致 = 非极性；含不对称孤对或不同端基 = 极性）。"
    ]
  },
  "chemistry:3.1": {
    "rule": "Stronger net intermolecular forces require more thermal energy to overcome, yielding higher boiling/melting points, higher viscosity and surface tension, and LOWER vapor pressure; always compare ALL IMFs present in BOTH substances（净分子间作用力越强，沸点/黏度/表面张力越高、蒸气压越低；比较两物质时必须列出双方所有 IMF，切忌盲目套用“氢键一定大于色散力”）。",
    "formulas": [
      {
        "label": "库仑静电模型与 IMF 强度关系 · Electrostatic Basis of IMF",
        "expr": "F_coulomb ∝ (q₁ · q₂) / r²",
        "latex": [
          "F \\propto \\frac{q_1 q_2}{r^2}",
          "\\text{Strength trend (similar } M\\text{): } \\text{LDF} < \\text{Dipole--Dipole} < \\text{H-Bond} < \\text{Ion--Dipole}"
        ],
        "note": "该排序仅在摩尔质量（电子数）相近时成立！若非极性分子电子云极大（如 I₂ 或长链烷烃），其 LDF 完全可以强于小分子的偶极力甚至氢键。"
      },
      {
        "label": "宏观物理性质与 IMF 强弱对应规律 · Macroscopic Property Trends",
        "expr": "IMF ↑ ⇒ bp ↑, mp ↑, ΔH_vap ↑, viscosity ↑, surface tension ↑, P_vap ↓",
        "latex": [
          "\\text{IMF} \\uparrow \\implies T_b \\uparrow,\\; \\Delta H_{\\text{vap}} \\uparrow,\\; \\text{viscosity} \\uparrow,\\; \\text{surface tension} \\uparrow,\\; P_{\\text{vap}} \\downarrow"
        ],
        "note": "高频陷阱：蒸气压 (vapor pressure) 与 IMF 强度成反比！相同温度下，IMF 越弱，越多分子能克服束缚逸出液面，蒸气压越高、挥发性越强。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 瞬时偶极与极化率机制（LDF 的起源）",
        "detail": "即使在完全对称的非极性分子（如 Br₂、C₅H₁₂）中，电子云仍处于不断涨落之中。某一瞬间电子偏向一侧产生瞬时偶极（δ⁺/δ⁻），进而诱导相邻分子产生诱导偶极并彼此吸引。电子总数越多、电子云越庞大松散（极化率越高），或分子呈直链状接触面积越大，LDF 就越强。"
      },
      {
        "title": "2. 氢键的形成条件与“分子间”本质",
        "detail": "当 H 原子直接与电负性极强且半径极小的 N、O、F 共价结合时，电子云强烈偏向 N/O/F，使 H 几乎裸露出高度集中的 δ⁺，从而与邻近分子中 N、O、F 上的孤对电子（δ⁻）形成强静电吸引。沸腾时断裂的是分子间的虚线氢键（O–H···O），绝非分子内部的 O–H 共价键！"
      },
      {
        "title": "3. 离子-偶极与生物大分子中的多点 IMF",
        "detail": "在水溶液中，阳离子吸引 H₂O 的 δ⁻ 氧端，阴离子吸引 δ⁺ 氢端，形成强离子-偶极作用（离子电荷越高、半径越小，作用越强）。在蛋白质折叠与 DNA 双螺旋中，成百上千个氢键与色散力协同作用，稳定大分子的三维构象。"
      }
    ],
    "diagram": {
      "type": "chem-imf-hierarchy",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "分子间作用力层级与结构判定图 · IMF Classification & Strength Hierarchy",
      "axes": "纵向：作用力静电强度层级（同尺寸比较）；横向：粒子极性与电荷类型（非极性 → 极性 → H–N/O/F → 离子）",
      "steps": [
        "1. 先判定分子类型：所有分子均存在 LDF；含永久偶极的极性分子额外存在偶极-偶极作用。",
        "2. 检查氢键条件：仅当 H 直接共价连在 N、O 或 F 上（供体）且邻近分子有 N、O、F 孤对电子（受体）时，才存在分子间氢键。",
        "3. 同摩尔质量比类型（H-bond > dipole–dipole > LDF）；不同尺寸必看电子云大小与接触面积（极化率优先）。"
      ],
      "caption": "AP 评分核心：任何沸点/蒸气压比较题都必须同时写出两种物质各自的全部 IMF，再指出哪一种净 IMF 更强，需要更多能量克服。"
    },
    "apply": "遇到沸点、熔点、蒸气压、挥发性或黏度比较题，严格执行“列全双方 IMF → 判极化率与构型 → 落脚能量与物理性质”的四步得分法。",
    "applySteps": [
      "步骤 1（明确相变断什么）：分子晶体气化/熔化克服的是分子间作用力（IMF），绝对不破坏分子内部共价键（切勿写 breaking O–H or C–C bonds）。",
      "步骤 2（完整列出双方 IMF）：按 AP 阅卷细则，分别写出物质 A 和物质 B 各自存在的所有 IMF（别漏掉极性分子中也存在的 LDF！）。",
      "步骤 3（分情况比强弱）：若两者电子数/摩尔质量相近，按氢键 > 偶极-偶极 > LDF 判断；若两者皆仅含 LDF（或数据反常，如 I₂ 沸点高于 H₂O），用“更多电子 → 更大、更易极化的电子云（larger, more polarizable electron cloud）”或“直链更大接触面积”解释。",
      "步骤 4（因果闭环）：写明“净 IMF 更强 → 分离分子需要更多热能 → 沸点更高 / 蒸气压更低”。"
    ]
  },
  "chemistry:3.2": {
    "rule": "Electrical conduction ALWAYS requires mobile charged particles (delocalized electrons in metals/graphite, or free-moving ions in molten/aqueous ionic compounds); melting point reflects the strength of the attractions broken upon melting（导电必须依赖可自由移动的带电微粒；熔点高低取决于熔化瞬间真正被破坏的作用力类型与强度）。",
    "formulas": [
      {
        "label": "离子晶格能的库仑定律判据 · Coulomb's Law for Lattice Energy",
        "expr": "E_lattice ∝ (q⁺ · q⁻) / (r⁺ + r⁻)",
        "latex": [
          "E_{\\text{lattice}} \\propto \\frac{|q_+ \\cdot q_-|}{r_+ + r_-}"
        ],
        "note": "比较两种离子固体熔点时，先看电荷乘积 |q⁺·q⁻|（如 MgO 为 2×2=4 远大于 NaF 的 1×1=1），电荷相同再看离子半径之和 r⁺ + r⁻（半径越小、间距越短，静电引力越强，熔点越高）。"
      },
      {
        "label": "四类固体快速诊断表 · Four Solid Types Diagnostic",
        "expr": "Ionic (s: no, l/aq: yes) | Network (high mp, no*) | Molecular (low mp, no) | Metallic (s & l: yes)",
        "latex": [
          "\\text{Ionic: } \\sigma(s)=0,\\; \\sigma(l/aq)>0 \\quad | \\quad \\text{Metallic: } \\sigma(s)>0,\\; \\sigma(l)>0",
          "\\text{Covalent Network: very high } T_m \\quad | \\quad \\text{Molecular: low } T_m,\\; \\sigma(s,l)=0"
        ],
        "note": "特例牢记：石墨 (graphite) 虽为共价网状固体，但因层内 sp² 杂化碳的未杂化 p 轨道形成离域 π 电子海，可沿层面导电，且层间仅靠弱 LDF 结合故质软润滑。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 离子固体为何“硬而脆”且“固态不导电、熔融导电”？",
        "detail": "离子晶体中阴、阳离子固定在晶格格点上，无法自由移动，因此固态不导电；加热熔融或溶于水后，晶格解体，离子可自由迁移，因而导电。当外力敲击使离子层发生错位时，同号离子（+ 对 +，− 对 −）瞬间相对，强烈静电斥力导致晶体沿解理面瞬间碎裂（brittle）。"
      },
      {
        "title": "2. 金属固体为何“延展性好”？加入间隙原子后为何变硬？",
        "detail": "金属中的离域电子海（sea of delocalized electrons）是非方向性的：外力推动金属阳离子层滑动时，电子海随之流动并继续屏蔽阳离子间排斥，金属键不断裂，故具有延展性（malleable/ductile）。在铁中掺入半径极小的碳原子形成间隙合金（steel）后，间隙碳原子卡住铁原子层阻碍滑动，从而显著提高硬度与刚性、降低延展性。"
      },
      {
        "title": "3. 共价网状 (SiO₂/金刚石) vs. 分子固体 (CO₂/冰) 的巨大熔点差",
        "detail": "尽管 Si 与 C 同属第 14 族，但 CO₂ 由离散的非极性三原子分子组成，升华（−78.5 °C）只需克服微弱的 LDF；而 SiO₂ 中每个 Si 与 4 个 O 形成连续的三维共价网状结构，熔化（1710 °C）必须打断大量强 Si–O 共价键，因此熔点相差近 1800 °C。"
      }
    ],
    "diagram": {
      "type": "chem-solid-types",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "四类晶体微观结构与性质对照图 · Four Classes of Crystalline Solids",
      "axes": "四象限微粒模型：离子晶格（正负交替）、共价网状（3D 共价骨架）、分子固体（离散分子 + 弱 IMF）、金属固体（阳离子阵 + 离域电子海）",
      "steps": [
        "1. 第一步查固态导电性：固态即可导电且具延展性 → 金属固体（若极高熔点且为层状黑色碳单质 → 石墨）。",
        "2. 第二步查熔融/水溶液导电性：固态不导电但熔融/水溶液强导电，且高熔点、脆性 → 离子固体。",
        "3. 第三步按熔点分共价网状与分子固体：均不导电，熔点极高（>1000 °C）且坚硬 → 共价网状（如 SiO₂、SiC、金刚石）；低熔点、质软 → 分子固体（如 I₂、蔗糖、干冰）。"
      ],
      "caption": "审题口诀：“看导电判金属/离子，看熔点分网状/分子；比离子熔点上库仑定律，比合金看原子半径差。”"
    },
    "apply": "面对未知固体数据表或两固体性质对比题，按“固态导电 → 液态/水溶导电 → 熔点区间 → 微粒间作用力”逐层锁定类型并规范作答。",
    "applySteps": [
      "步骤 1（用导电性一秒分流）：s 导电 → 金属（或石墨）；s 不导而 l/aq 导 → 离子固体；s、l 均不导 → 分子固体或共价网状固体。",
      "步骤 2（写准载流子名称）：金属/石墨写“mobile delocalized valence electrons”，离子熔体/溶液写“mobile ions”——切忌写成“ionic compounds have free electrons”！",
      "步骤 3（离子熔点必引库仑定律）：比较两种离子固体（如 MgO vs. NaF）时，同时提及电荷大小（magnitude of ionic charges）与离子半径/核间距（ionic radii / internuclear distance），再依据库仑定律得出静电引力更强。",
      "步骤 4（共价网状 vs. 分子固体）：务必点明前者熔化破坏的是“strong covalent bonds throughout the network”，后者破坏的是“weak intermolecular forces between discrete molecules”。"
    ]
  },
  "chemistry:3.3": {
    "rule": "Solid and liquid particles are both closely packed (similar densities, low compressibility), whereas gas particles are far apart; physical phase changes alter spacing and IMFs ONLY—never intramolecular covalent bonds（固液两态微粒均紧密接触，仅运动自由度不同；气态微粒间距极大且易压缩；相变绝不打断分子内部共价键）。",
    "formulas": [
      {
        "label": "三态宏观特征与微观参数对比 · Particulate Summary of Phases",
        "expr": "Solid (fixed, close) → Liquid (sliding, close) → Gas (random, far apart)",
        "latex": [
          "\\text{Spacing: } d_{\\text{solid}} \\approx d_{\\text{liquid}} \\ll d_{\\text{gas}}",
          "\\text{Freedom of motion: } \\text{vibration (solid)} < \\text{sliding/flow (liquid)} \\ll \\text{rapid translation (gas)}"
        ],
        "note": "水是重要特例：固态冰中 H₂O 分子通过定向氢键排成疏松的六方空腔晶格，因此 ρ(冰, 0 °C) ≈ 0.917 g/cm³ < ρ(液态水, 0 °C) ≈ 1.00 g/cm³，冰浮在水面上。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 动能与 IMF 的拉锯战决定物态",
        "detail": "在低温下，微粒平均动能远小于 IMF，微粒被牢牢束缚在晶格位置附近做原地振动（固态）。升温至熔点时，部分 IMF 得以不断断开与重组，微粒开始彼此滑移但仍保持接触（液态）。升温至沸点时，微粒动能足以彻底挣脱邻近微粒的 IMF 束缚，彼此远离并自由飞驰（气态）。"
      },
      {
        "title": "2. 物理相变微粒图（AP 高频读图题）",
        "detail": "当分子物质（如 H₂O(l) → H₂O(g) 或 Br₂(s) → Br₂(l)）发生相变时，每一个分子内部的化学键必须完整保留——液态水中是一个个紧密排列的 V 形 H₂O 分子，沸腾后气泡和蒸汽中依然是一个个完整的、间距极大的 H₂O 分子，绝不会分裂为 H₂ 与 O₂ 分子或游离的 H、O 原子！"
      },
      {
        "title": "3. 液态密度为何接近固态，却远大于气态？",
        "detail": "液态微粒间虽然缺少长程晶格有序，但彼此之间仍紧密相贴，几乎没有多余空隙，因此液体几乎不可压缩、密度与固体接近。气体微粒间距通常是微粒自身直径的 10 倍以上，99.9% 以上是真空空隙，故气体密度极低且可被轻易压缩。"
      }
    ],
    "diagram": {
      "type": "chem-states-particle",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "固液气三态微观粒子模型 · Particulate Model of Solids, Liquids, and Gases",
      "axes": "从左至右：固态（规整紧密振动） → 液态（无序紧密滑移，填满容器底部） → 气态（稀疏高速无规则运动，充满整个容器）",
      "steps": [
        "1. 观察粒子间距：固态与液态几乎紧贴（位于容器底部），气态粒子稀疏分布并充满整个密闭容器。",
        "2. 观察排列有序性：晶体固态呈规则周期阵列；液态呈紧密但杂乱排列；气态完全随机并带长短不一的速度矢量。",
        "3. 检查分子完整性：对比相变前后的单个微粒图案——若分子被拆成单个原子，则代表化学分解而非物理相变！"
      ],
      "caption": "画图与识图铁律：液态绝不要画成半稀疏的“中等间距气体”，必须紧密贴合在容器底部；沸腾后的水蒸气依然是完整的 H₂O 分子。"
    },
    "apply": "遇到微粒示意图或三态性质推理题，紧盯“分子是否完整”、“微粒是否紧贴容器底部”、“间距与运动方式”三大视觉判据。",
    "applySteps": [
      "步骤 1（守恒与完整检查）：确认物理相变前后粒子总数相等、每个分子内部原子连接方式完全不变（无化学键断裂或新分子生成）。",
      "步骤 2（位置与紧密程度）：固态紧贴成规整阵型（或紧堆非晶）；液态紧贴且贴合容器底部形成液面；气态均匀散布于整个容器空间。",
      "步骤 3（解释宏观性质）：用“微粒已紧密接触几乎无空隙”解释固/液不可压缩；用“粒子间距远大于自身尺寸、存在大量空隙”解释气体高可压缩性；用“颗粒可彼此滑移”解释液体流动性。",
      "步骤 4（聚焦核心考法）：AP 化学重点考查固液气微粒模型与加热曲线上的相变能量/微粒演变，作答时紧扣微粒间距、排列有序度与 IMF 变化即可。"
    ]
  },
  "chemistry:3.4": {
    "rule": "Always convert temperature to Kelvin (K = °C + 273.15) and match P units with R; in mixtures, each gas obeys PV = nRT independently and Pgas(dry) = Ptotal − PH₂O when collected over water（温度务必化为开尔文，压强单位必须与 R 匹配；混合气体各组分独立适用 PV = nRT，排水集气别忘减去水蒸气压）。",
    "formulas": [
      {
        "label": "理想气体状态方程与摩尔质量/密度变形 · Ideal Gas Law & Molar Mass",
        "expr": "PV = nRT  |  M = (mRT)/(PV) = (dRT)/P",
        "latex": [
          "PV = nRT",
          "R = 0.08206\\;\\mathrm{L\\cdot atm\\cdot mol^{-1}\\cdot K^{-1}} = 62.36\\;\\mathrm{L\\cdot torr\\cdot mol^{-1}\\cdot K^{-1}}",
          "M = \\frac{mRT}{PV} = \\frac{dRT}{P} \\qquad d = \\frac{PM}{RT}"
        ],
        "note": "AP 公式表给定：1 atm = 760 mmHg = 760 torr；K = °C + 273.15；R = 8.314 J·mol⁻¹·K⁻¹ 用于能量/热力学计算，切勿把 8.314 代入 atm 与 L 的 PV = nRT 中！"
      },
      {
        "label": "道尔顿分压定律与排水集气 · Dalton's Law & Collection Over Water",
        "expr": "P_total = P_A + P_B + ...  |  P_A = X_A · P_total  |  P_gas = P_total - P_H2O",
        "latex": [
          "P_{\\text{total}} = P_A + P_B + P_C + \\cdots, \\qquad P_A = X_A P_{\\text{total}}, \\qquad X_A = \\frac{n_A}{n_{\\text{total}}}",
          "P_{\\text{dry gas}} = P_{\\text{total}} - P_{\\mathrm{H}_2\\mathrm{O}}"
        ],
        "note": "双瓶连通题（恒温开阀）：将两种气体分别视为独立等温膨胀至总体积 Vtotal = V₁ + V₂，用 Pfinal = Pinitial·Vinitial / Vtotal 分别算出各组分分压再相加。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 压强与温度、体积、摩尔数的比例关系",
        "detail": "在理想气体模型下，粒子体积与分子间作用力均可忽略，因此任意气体（无论 He 还是 CO₂）只要 n、V、T 相同，压强 P 就完全相等。改变状态时优先用比例式 (P₁V₁)/(n₁T₁) = (P₂V₂)/(n₂T₂)，可消去常数 R 并大幅减少计算错误。"
      },
      {
        "title": "2. 相同 T、P 下，气体密度正比于摩尔质量 (d ∝ M)",
        "detail": "由 d = PM/(RT) 可知，相同温度与压强下，摩尔质量越大的气体密度越大（例如 CO₂ 的 M = 44.0 g/mol 大于空气平均摩尔质量 ~29 g/mol，故 CO₂ 下沉；He 的 M = 4.0 g/mol 远小于空气，故氦气球上浮）。"
      },
      {
        "title": "3. 排水集气误差分析（AP 实验高频考点）",
        "detail": "气体通过水面收集进入量气管时，上方气柱中除待测气体外，还饱和着该温度下的水蒸气（Ptotal = Pgas + PH₂O）。若实验计算中忘记减去 PH₂O，会导致代入 PV = nRT 的压强偏大，进而算出的待测气体摩尔数 n 偏高（且若据此反推金属摩尔质量 M = m/n，所得 M 会偏低）。"
      }
    ],
    "diagram": {
      "type": "chem-ideal-gas-laws",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "理想气体四大定律与分压叠加模型 · Ideal Gas Relationships & Dalton's Law",
      "axes": "三栏核心方程与条件卡片：左 理想气体状态方程 PV = nRT 与气体常数 R ｜ 中 道尔顿分压定律与排水集气修正 ｜ 右 摩尔质量与气体密度推导式",
      "steps": [
        "1. 看清横纵坐标：V–T 或 P–T 图像只有横轴为绝对温度 T(K) 时才过原点 (0, 0)；若横轴是 °C，外推截距为 −273.15 °C。",
        "2. 混合气体分压图：数清容器内各颜色微粒的个数比即可直接得出摩尔分数 XA 与分压比 PA : PB。",
        "3. 双容器连通：阀门打开后两容器气体混合且总体积为 V₁ + V₂，各气体分压按体积扩大倍数等比例缩小。"
      ],
      "caption": "解题捷径：只要 T 必须用 K、R 与 P/V 单位严格对齐，所有单气体与混合气体计算都可以归结到 PV = nRT 与 Ptotal = ΣPi。"
    },
    "apply": "先列已知量并统一单位（P→atm, V→L, T→K），区分“单状态代入 PV = nRT”、“双状态用比例式”还是“混合气体分压叠加”。",
    "applySteps": [
      "步骤 1（强制单位检查）：立即把 °C 加 273.15 化为 K，mL 除以 1000 化为 L，torr/mmHg 除以 760 化为 atm（或选用 R = 62.36 L·torr·mol⁻¹·K⁻¹）。",
      "步骤 2（选准公式）：求摩尔质量直接用 M = mRT/(PV)；双态变化用 (P₁V₁)/(n₁T₁) = (P₂V₂)/(n₂T₂)；混合气求总压或分压用 Pi = Xi·Ptotal。",
      "步骤 3（特殊实验情境）：看到“collected over water”立即减水蒸气压 Pdry = Ptotal − PH₂O；看到“stopcock opened between two bulbs”立刻算 Vtotal = V₁ + V₂ 再分别套玻意耳定律。",
      "步骤 4（合理性验算）：利用常温常压（~298 K, 1 atm）下 1 mol 气体约占 24.5 L（STP 下 22.4 L）快速估算数量级，并检查有效数字与单位。"
    ]
  },
  "chemistry:3.5": {
    "rule": "At the SAME temperature, ALL ideal gases have the SAME average kinetic energy regardless of molar mass; therefore lighter gas molecules move at higher average speeds and show a broader, right-shifted Maxwell–Boltzmann curve（同温下所有理想气体平均动能完全相等！轻分子速率更快，麦克斯韦-玻尔兹曼分布峰更矮更宽且偏右）。",
    "formulas": [
      {
        "label": "动能公式与同温速率比较 · Kinetic Energy & Speed Comparison",
        "expr": "KE = (1/2) m v²  |  Same T ⇒ KE_A = KE_B ⇒ v_A / v_B = √(M_B / M_A)",
        "latex": [
          "KE = \\frac{1}{2}mv^2 \\qquad (KE_{\\text{avg}} \\propto T_{\\text{Kelvin}})",
          "\\text{At constant } T:\\; \\frac{1}{2}m_A v_A^2 = \\frac{1}{2}m_B v_B^2 \\implies \\frac{v_A}{v_B} = \\sqrt{\\frac{M_B}{M_A}}"
        ],
        "note": "AP 公式表明确给出 KE = ½mv²。无需死记格雷厄姆定律公式，直接令同温下两种气体 ½mAvA² = ½mBvB² 即可推得速率与摩尔质量平方根成反比！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 用 KMT 微观解释三大气体定律（AP FRQ 必背表述）",
        "detail": "① 恒温压缩体积（V↓，P↑）：温度不变故平均速率与单次撞击力度不变，但分子到器壁的路程缩短，单位面积撞壁频率（collision frequency）升高，压强增大；② 恒容升温（T↑，P↑）：平均动能与速率升高，分子既撞得更频繁（more frequent collisions）又撞得更猛烈（greater force per collision），双管齐下使压强增大；③ 恒温恒容加气（n↑，P↑）：粒子数增多使单位面积撞壁频率升高。"
      },
      {
        "title": "2. 麦克斯韦-玻尔兹曼曲线的两大变形规则",
        "detail": "① 同种气体升温（T₁ → T₂）：峰值向右移动（最概然速率升高）、峰高明显降低且曲线展宽（速率分布更广），但曲线下总面积保持不变（总分子数守恒）；② 相同温度比不同气体（如较重的 Gas A vs. 较轻的 Gas B）：虽然两者平均动能完全相等，但较重气体峰值高而窄、偏左（慢）；较轻气体峰值矮而宽、偏右（快）。"
      },
      {
        "title": "3. 温度变化与速率并非简单线性翻倍",
        "detail": "绝对温度 T 翻倍（如 300 K → 600 K）时，平均动能 KEavg 精确翻倍（2×），但因 KE = ½mv²，分子的平均速率只变为原来的 √2 ≈ 1.41 倍，而非 2 倍！"
      }
    ],
    "diagram": {
      "type": "chem-maxwell-boltzmann",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "麦克斯韦-玻尔兹曼速率分布图 · Maxwell–Boltzmann Speed Distribution",
      "axes": "横轴：分子速率 Molecular Speed (m/s)；纵轴：分子分数 / 相对分子数 Fraction of Molecules",
      "steps": [
        "1. 先看题目条件是“同气体不同 T”还是“同 T 不同气体”——两类图形长相相似，结论却截然不同！",
        "2. 若为同 T 不同气体：两条曲线平均动能完全相等；峰值偏左（高而窄）的气体摩尔质量更大，峰值偏右（矮而宽）的气体摩尔质量更小。",
        "3. 若为同气体不同 T：峰值偏右（矮而宽）的曲线温度更高、平均动能更大，且超过高能阈值的分子比例急剧上升。"
      ],
      "caption": "审题警报：看到两条同温（如 300 K）分布曲线时，峰值靠右的气体绝不是“平均动能更高”，它只是摩尔质量更轻、速率更快！"
    },
    "apply": "遇到 KMT 论述或分布图题，先锁定“温度是否相同”判断平均动能，再结合“摩尔质量”判速率，解释压强变化务必同时检查“撞击频率”与“单次撞击力度”。",
    "applySteps": [
      "步骤 1（动能只看 T）：任何两个气体样本，只要温度 T(K) 相等，立即锁定 KEavg 相等；只有 T 更高，KEavg 才更大。",
      "步骤 2（速率看 T 与 M）：同温下直接由 ½mv² 相等推出 M 越小 v 越大（质量差 4 倍，速率差 2 倍）。",
      "步骤 3（解释压强变化二要素）：若 T 恒定（只改 V 或 n），仅碰撞频率改变，单次碰撞平均力度不变；若 T 改变，则碰撞频率与单次碰撞力度同时改变——AP FRQ 漏写任意一项都会丢分！",
      "步骤 4（读图不忘总面积）：升温时曲线变矮变宽是因为总分子数（曲线下面积）守恒，峰值右移说明平均速率提高。"
    ]
  },
  "chemistry:3.6": {
    "rule": "Real gases act MOST ideally at HIGH temperature and LOW pressure; IMFs make Preal < Pideal (PV/nRT < 1), whereas finite molecular volume makes Preal > Pideal or Vreal > Videal (PV/nRT > 1)（高温低压最理想；低温高压偏离大：分子间引力致 PV/nRT < 1，分子自身体积致 PV/nRT > 1）。",
    "formulas": [
      {
        "label": "真实气体偏离判据（压缩因子）· Compressibility Factor Diagnostic",
        "expr": "Z = PV / (nRT): Z = 1 (ideal), Z < 1 (IMFs dominate), Z > 1 (finite volume dominates)",
        "latex": [
          "Z = \\frac{PV}{nRT} = 1 \\;(\\text{ideal gas})",
          "Z < 1 \\implies P_{\\text{real}} < P_{\\text{ideal}} \\;(\\text{intermolecular attractions dominate})",
          "Z > 1 \\implies P_{\\text{real}} > P_{\\text{ideal}} \\;(\\text{finite particle volume dominates})"
        ],
        "note": "AP CED 明确不要求用范德华方程 (P + an²/V²)(V − nb) = nRT 做数值计算，但极高频考查“两项物理成因”的定性归因与不同气体偏离程度对比！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为什么高温低压下最理想？（两条假设同时成立）",
        "detail": "高压下分子摩肩接踵，分子自身体积占容器体积比例不可忽略；而在低压（大体积）下，分子间距极远，粒子体积占比趋近于零且分子极少相遇。低温下分子运动缓慢，相互吸引的 IMF 足以显著偏转其轨迹；而在高温下，分子平均动能极大，远超微弱 IMF，引力效应可忽略不计。"
      },
      {
        "title": "2. 负偏离（PV/nRT < 1）：分子间引力如何拉低压强？",
        "detail": "当气体分子飞向容器壁准备撞击时，身后邻近分子的 IMF（特别是极性/氢键气体如 NH₃、H₂O 或大极化率气体如 Cl₂、CO₂）会将其轻微往回拉，减弱撞壁速度与频率，导致实测压强低于理想预测（Preal < Pideal）。在中等压强与低温下，该效应最突出。"
      },
      {
        "title": "3. 正偏离（PV/nRT > 1）：有限体积如何抬高压强？",
        "detail": "当压强升至极高（数百 atm）时，分子被高度挤在一起，粒子自身占据的体积已占容器总容积的可观比例，分子真正能自由移动的空间 Vfree = Vcontainer − Vparticles 明显小于名义容器体积 Vcontainer，导致分子更快撞上器壁（或同压下占据更大实测体积 Vreal > Videal），使 PV/nRT > 1。对于 IMF 极弱的 He、H₂，几乎在所有高压下均呈现 PV/nRT > 1。"
      }
    ],
    "diagram": {
      "type": "chem-real-gas-dev",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "真实气体偏离理想行为的双机制对比图 (Real-Gas Deviations: Finite Volume vs. IMFs)",
      "axes": "上左：极高压区（粒子自身体积不可忽略 → V_real > V_ideal, PV/nRT > 1）；上右：低温区（分子间引力拖曳撞壁 → P_real < P_ideal, PV/nRT < 1）；下栏：最接近理想气体的条件（高温、低压、弱 IMF 小分子）",
      "steps": [
        "1. 先判外部条件：看到极高压强（数百 atm）优先考虑粒子自身有限体积（Finite Molecular Volume），使实测 PV/(nRT) > 1。",
        "2. 再判低温或强极性/强氢键气体：分子运动变慢，碰撞器壁前受邻近分子引力拉拽（Intermolecular Attractions），使实测压强偏低、PV/(nRT) < 1。",
        "3. 比较不同气体的偏离程度：同温同压下，分子间作用力越强（如 NH₃、H₂O 氢键）或电子云越大越易极化（大摩尔质量），偏离理想气体越显著；He 最接近理想气体。"
      ],
      "caption": "两气体比较法则：同温同压下，分子间作用力更强（氢键/极性/更大电子云）且分子体积更大的气体，偏离理想气体定律越剧烈！"
    },
    "apply": "遇到真实气体偏离题，先判断问的是“条件（高温低压最理想）”、“气体对比（比 IMF 与分子大小）”还是“偏离方向（<1 归因引力，>1 归因有限体积）”。",
    "applySteps": [
      "步骤 1（判条件）：问“最理想 (most ideal)”→ 选最高 T + 最低 P；问“偏离最大 (deviates most)”→ 选最低 T + 最高 P。",
      "步骤 2（比不同气体）：先列出各气体的 IMF 类型与电子云大小（极化率）及分子尺寸；He、Ne、H₂ 最接近理想，而 NH₃、H₂O、SO₂、大烷烃偏离最大。",
      "步骤 3（判偏离方向）：若题干给出 Preal < Pideal 或 PV/(nRT) < 1 → 写“intermolecular attractions reduce the force/frequency of collisions with container walls”；若给出 Preal > Pideal 或 PV/(nRT) > 1 → 写“finite volume of gas particles reduces the free volume available for particle motion”。",
      "步骤 4（避开非理想混淆）：不要写“高温导致分子间作用力本身消失/变弱”——IMF 本质不变，而是高温下分子动能太大，足以轻易克服 IMF！"
    ]
  },
  "chemistry:3.7": {
    "rule": "Moles of solute are ALWAYS conserved during dilution (n = M₁V₁ = M₂V₂); when mixing two solutions containing a common ion, sum total moles of that ion first and then divide by total combined volume（稀释前后溶质摩尔数严格守恒；两溶液混合求共同离子浓度时，先算各来源离子摩尔数之和，再除以混合后总体积）。",
    "formulas": [
      {
        "label": "物质的量浓度与稀释公式 · Molarity & Dilution",
        "expr": "M = n_solute / V_solution (L)  |  M₁V₁ = M₂V₂",
        "latex": [
          "M = \\frac{n_{\\text{solute}}}{V_{\\text{solution (L)}}}, \\qquad n = M \\cdot V",
          "M_1 V_1 = M_2 V_2 \\qquad (\\text{moles of solute conserved})"
        ],
        "note": "注意：V 必须是“溶液总体积 (liters of solution)”，绝非“加入的纯水体积 (liters of solvent)”！使用 M₁V₁ = M₂V₂ 时，V₁ 与 V₂ 只需单位一致（同为 mL 或同为 L）即可。"
      },
      {
        "label": "混合溶液离子浓度通式 · Ion Molarity in Mixed Solutions",
        "expr": "[Ion] = (n_ion,1 + n_ion,2) / (V₁ + V₂)",
        "latex": [
          "[\\text{Ion}]_{\\text{final}} = \\frac{\\sum (\\nu_i \\cdot M_i \\cdot V_i)}{V_{\\text{total}}}"
        ],
        "note": "其中 νi 为化学式中该离子的角标（如 CaCl₂ 中 Cl⁻ 的 ν = 2，Al₂(SO₄)₃ 中 SO₄²⁻ 的 ν = 3）。切勿将两种溶液的原始浓度直接相加！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 稀释的微观守恒与安全规范",
        "detail": "向浓溶液中加水稀释时，溶质粒子的总个数（总摩尔数 n）完全不变，只是溶剂体积增大、单位体积内的溶质微粒数减少，因此 M₁V₁ = M₂V₂ 成立。稀释浓酸（如 H₂SO₄、HCl）时必须先在容量瓶/烧杯中加适量蒸馏水，再缓慢加入浓酸（Add Acid to Water），以防局部放热暴沸飞溅。"
      },
      {
        "title": "2. 容量瓶配制标准溶液的正确步骤与误差链",
        "detail": "标准配液顺序：称量固体 → 在烧杯中用少量蒸馏水完全溶解 → 转移至容量瓶并用蒸馏水润洗烧杯 2–3 次一并转入 → 补加蒸馏水至液面凹液面底部刚好与刻度线相切 → 盖塞倒转摇匀。误差分析均回扣 M = n/V：漏洗烧杯或称量含水潮湿固体 → n 偏小 → M 偏低；加水超过刻度线 → V 偏大 → M 偏低；容量瓶内残留少量纯水（在定容前）→ 对最终 V 和 n 均无影响！"
      },
      {
        "title": "3. AP 考纲聚焦边界提醒",
        "detail": "Fall 2024+ AP 化学 CED 在溶液定量计算上高度聚焦于摩尔浓度 M（mol/L）、稀释守恒 M₁V₁ = M₂V₂、混合电解质离子浓度及与分光光度法/滴定的联动计算，不要求使用其他浓度标度做依数性公式换算。"
      }
    ],
    "diagram": {
      "type": "chem-molarity-dilution",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "稀释溶质守恒与容量瓶配液流程 · Dilution Conservation & Volumetric Preparation",
      "axes": "左侧：高浓度母液 (M₁, V₁)；箭头：加入纯溶剂（溶质粒子总数 n 不变）；右侧：容量瓶定容后稀溶液 (M₂, V₂)",
      "steps": [
        "1. 确认配液目标：先算目标溶液所需溶质总摩尔数 n = M₂V₂（或直接列 M₁V₁ = M₂V₂ 求需移取母液体积 V₁）。",
        "2. 精准量取与定容：移取 V₁ 用移液管（pipet）或滴定管（buret），配制最终总体积 V₂ 必须用容量瓶（volumetric flask），不可用烧杯（beaker）或量筒估测。",
        "3. 检查误差方向：把任何操作失误翻译成对 M = n/V 中分子 n 或分母 V 的影响，一秒判定实测浓度偏高、偏低还是无影响。"
      ],
      "caption": "实验室金句：配制 250.0 mL 溶液不是“加入 250.0 mL 纯水”，而是“加纯水定容至溶液总体积恰好为 250.0 mL”。"
    },
    "apply": "所有浓度计算坚持“先算摩尔数 n，再除以溶液总升数 V”，实验配液题紧抓“容量瓶 + 移液管”与“M = n/V 分子分母误差追踪”。",
    "applySteps": [
      "步骤 1（明确溶质与目标离子）：若是强电解质（如 CaCl₂、Na₂SO₄），第一时间把化学式拆成离子并标出角标系数。",
      "步骤 2（稀释题防陷阱）：若题干问“需要加入多少水 (volume of water added)”，算出总终体积 V₂ 后务必再减去母液体积 V₁（Vwater = V₂ − V₁）；若问“需要多少母液”，直接求 V₁。",
      "步骤 3（混合溶液计算）：分别算出每份溶液贡献的离子摩尔数 n₁、n₂，相加后除以合并总体积 Vtotal = V₁ + V₂（默认体积具加和性）。",
      "步骤 4（误差题用公式说话）：在草稿纸写下 M = n/V，判定失误导致 n↑/↓ 或 V↑/↓，严谨推出实际 M 偏高或偏低。"
    ]
  },
  "chemistry:3.8": {
    "rule": "Around cations, orient the δ⁻ oxygen of H₂O inward; around anions, orient the δ⁺ hydrogens of H₂O inward; preserve exact stoichiometric ratios and NEVER break covalent bonds inside polyatomic ions or nonelectrolytes（阳离子引水之氧端 δ⁻，阴离子引水之氢端 δ⁺；严守离子计量比与多原子离子完整性，绝不拆散共价键）。",
    "formulas": [
      {
        "label": "强电解质水合解离计量关系 · Stoichiometric Dissociation Ratios",
        "expr": "MgCl₂(s) → Mg²⁺(aq) + 2 Cl⁻(aq)  |  KNO₃(s) → K⁺(aq) + NO₃⁻(aq)",
        "latex": [
          "\\mathrm{MgCl}_2(s) \\xrightarrow{\\mathrm{H}_2\\mathrm{O}} \\mathrm{Mg}^{2+}(aq) + 2\\,\\mathrm{Cl}^-(aq) \\quad (1\\!:\\!2\\text{ ion ratio})",
          "\\mathrm{KNO}_3(s) \\xrightarrow{\\mathrm{H}_2\\mathrm{O}} \\mathrm{K}^+(aq) + \\mathrm{NO}_3^-(aq) \\quad (\\mathrm{NO}_3^-\\text{ stays covalently intact})"
        ],
        "note": "等体积微粒框比较浓度：若两框代表相同体积（如各 50 mL），单位框内溶质粒子数之比等于摩尔浓度之比（稀释 2 倍 → 同体积框内粒子数减半）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 离子-偶极定向水合机制（正负相吸的几何规则）",
        "detail": "H₂O 分子因折线型结构与强极性 O–H 键，氧端带部分负电荷（δ⁻），两个氢端带部分正电荷（δ⁺）。当离子化合物溶于水时，水分子通过静电吸引定向包覆：阳离子（如 Na⁺、Mg²⁺）周围所有水分子的氧原子（大圆）朝向阳离子；阴离子（如 Cl⁻、Br⁻）周围所有水分子的氢原子（双小圆）朝向阴离子。"
      },
      {
        "title": "2. 强电解质、弱电解质与非电解质的微粒图差异",
        "detail": "强电解质（可溶离子盐及强酸强碱）几乎全部拆分为自由分散的阳、阴离子（且阳离子与阴离子电荷代数和必为零！）；非电解质（如乙醇 C₂H₅OH、蔗糖）仅以完整中性分子分散并与水分子形成氢键；多原子离子盐（如 Na₂SO₄、KNO₃）仅拆开离子键（变成 2 Na⁺ 与 1 SO₄²⁻），SO₄²⁻ 或 NO₃⁻ 内部的共价键纹丝不动。"
      },
      {
        "title": "3. 离子相对半径与微粒框浓度标度",
        "detail": "AP 阅卷常在粒子大小上设考点：同一周期中阳离子失去外层电子后半径远小于阴离子（如 Na⁺ 远小于 Cl⁻，Mg²⁺ 远小于 Cl⁻）。画稀释前后的等体积微粒框时，体积扩大 k 倍，相同截面积方框内的粒子数必须缩小为原来的 1/k（且依然严格保持化学计量比与电中性）。"
      }
    ],
    "diagram": {
      "type": "chem-solution-particulate",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "水溶液离子水合与微粒计量模型 · Aqueous Hydration & Particulate Model",
      "axes": "左：Na⁺（小阳离子，水分子 δ⁻ 氧端朝内）与 Cl⁻（大阴离子，水分子 δ⁺ 氢端朝内）水合壳模型；右：AP 微粒图四大阅卷核查清单",
      "steps": [
        "1. 查水分子朝向：阳离子（+）旁边必须看到水分子的 O（δ⁻）指向中心；阴离子（−）旁边必须看到水分子的 H（δ⁺）指向中心。",
        "2. 查离子个数比与电中性：数出图中阳离子与阴离子数量，确认总正电荷 = 总负电荷（如图中 NaCl 为 1 Na⁺ : 1 Cl⁻；若画 CaCl₂ 则须 1 Ca²⁺ 配 2 Cl⁻）。",
        "3. 查化学键完整性：多原子离子（NO₃⁻、SO₄²⁻、OH⁻）及非电解质分子（CH₃OH）必须画成紧密相连的整体，绝不可拆成单个游离原子！"
      ],
      "caption": "AP FRQ 画图满分核对清单：① 水合方向对了吗？② 计量比与电中性对了吗？③ 相对半径与多原子离子完整吗？④ 等体积稀释计数对了吗？"
    },
    "apply": "面对溶液微粒图选择题或作图题，按“水合朝向 → 离子计量比与电中性 → 共价单元完整性 → 相对离子数（浓度）”四步逐项排除错误选项。",
    "applySteps": [
      "步骤 1（一秒排错水合朝向）：检查每个被圈出的水分子——只要出现阳离子被 H 端指向或阴离子被 O 端指向，立即排除该图。",
      "步骤 2（核对电中性与角标）：算出框中全部阳离子总电荷与阴离子总电荷，必须精确抵消（如 CaCl₂ 必为 1:2，AlCl₃ 必为 1:3）。",
      "步骤 3（检查多原子离子与分子溶质）：看到 NO₃⁻、SO₄²⁻、CO₃²⁻ 被画成散开的 N、S、C、O 离子直接秒杀排除；看到乙醇/葡萄糖被拆成 H⁺ 与阴离子也直接排除。",
      "步骤 4（换算等体积粒子数）：若溶液被稀释（M₁V₁ = M₂V₂），算出新浓度占原浓度的分数，等体积微粒框内的粒子数同比例缩放。"
    ]
  },
  "chemistry:3.9": {
    "rule": "In chromatography, solutes with stronger IMFs for the MOBILE phase travel farther (higher Rf / elute first), while solutes attracted to the STATIONARY phase lag behind; in distillation, the component with WEAKER IMFs (lower bp, higher Pvap) distills FIRST（色谱看“亲流动相跑得快、亲固定相走得慢”；蒸馏看“IMF 最弱、蒸气压最高、沸点最低者最先蒸出”）。",
    "formulas": [
      {
        "label": "色谱比移值公式 · Retention Factor (Rf)",
        "expr": "Rf = distance traveled by solute / distance traveled by solvent front",
        "latex": [
          "R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent front}}} \\qquad (0 \\le R_f \\le 1)"
        ],
        "note": "测量起点必须是点样基准线（origin / pencil line），而非滤纸底边！同时务必读清题干：固定相与流动相谁极性、谁非极性，切忌死背“极性大 Rf 小”！"
      },
      {
        "label": "蒸馏先后顺序判据 · Distillation Order",
        "expr": "Weaker IMF ⇒ Higher P_vap ⇒ Lower bp ⇒ Collected FIRST in distillate",
        "latex": [
          "\\text{Weaker IMF} \\implies P_{\\text{vap}} \\uparrow \\implies T_b \\downarrow \\implies \\text{Vaporizes \\& Collects FIRST}"
        ],
        "note": "分馏柱（fractionating column）提供多次汽化-冷凝循环，可高效分离沸点较为接近的互溶液体混合物。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 正相色谱（极性固定相 + 非极性流动相）的分离机理",
        "detail": "常见的纸层析（纤维素纸含大量极性 –OH 基团）与硅胶薄层/柱层析（SiO₂ 表面含极性 –Si–OH）均属于极性固定相。当使用非极性溶剂（如己烷、石油醚）作流动相时，非极性溶质与极性固定相作用弱、更亲和非极性流动相，随溶剂前沿快速上行（Rf 最大 / 柱层析最先流出）；极性溶质与固定相形成强氢键或偶极吸引而被紧紧拖住（Rf 最小 / 最后流出）。"
      },
      {
        "title": "2. 反相或极性流动相情境：绝不死记口诀，永远比较两相极性！",
        "detail": "AP 考题常特意把流动相换成极性很强的水/乙醇混合液，或将固定相设为非极性（如 C₁₈ 反相柱）。此时规则依然唯一：谁与流动相的 IMF 更匹配，谁就移动得更快（Rf 更大 / 更先洗脱）；谁与固定相的 IMF 更强，谁就滞留越久！"
      },
      {
        "title": "3. 蒸馏如何实现互溶液体分离",
        "detail": "加热互溶混合液时，分子间作用力最弱的组分（如丙酮，无氢键）在任意给定温度下蒸气压最高、沸点最低，最先大量逸出液面成为蒸气；蒸气沿蒸馏烧瓶支管进入冷凝管液化，从而在接收瓶中首先收集到最易挥发的组分。"
      }
    ],
    "diagram": {
      "type": "chem-chromatography-distill",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "纸层析 Rf 测量与蒸馏装置原理图 · Paper Chromatography & Distillation",
      "axes": "左：纸层析展开图（点样基线 Origin → 溶质斑点中心 dsolute → 溶剂前沿 dsolvent front）；右：蒸馏烧瓶 → 温度计 → 冷凝管 → 接收瓶",
      "steps": [
        "1. 色谱审题先标两相极性：标出 Stationary = Polar/Nonpolar 和 Mobile = Polar/Nonpolar。",
        "2. 算 Rf：从点样铅笔线（Origin）量至斑点中心距离除以量至溶剂前沿距离；注意起始液面必须低于点样线，否则样品直接溶入底液导致实验失败。",
        "3. 蒸馏题按各组分纯液体的 IMF 排沸点顺序，沸点最低者最先在冷凝管出口被收集。"
      ],
      "caption": "实验室规范：纸层析点样线必须用铅笔（石墨不溶于溶剂）画，不可用圆珠笔/水笔（墨水会随溶剂展开干扰结果）。"
    },
    "apply": "遇到混合物分离题，先判断是否均相（过滤只用于不溶固体），再按色谱（比两相 IMF 亲和力）或蒸馏（比组分沸点/IMF 强弱）精准作答。",
    "applySteps": [
      "步骤 1（选对分离法）：固液不溶混合物 → 过滤（filtration）；可溶盐 + 水回收盐 → 蒸发结晶；互溶多液体按沸点分离 → 蒸馏（distillation）；极性不同的染料/有机物微量分离 → 色谱（chromatography）。",
      "步骤 2（色谱必查双相极性）：先明确固定相极性与流动相极性，再把“Rf 越大（或柱层析先流出）= 与流动相 IMF 更强、与固定相 IMF 更弱”套进去。",
      "步骤 3（Rf 精确计算）：严格取 Rf = dsolute / dsolvent front（两距离均从点样线起算），检查结果必在 0 到 1 之间。",
      "步骤 4（蒸馏因果链）：写出各液体分子间作用力类型 → 指出最弱 IMF 对应最高蒸气压与最低沸点 → 确定最先蒸出组分。"
    ]
  },
  "chemistry:3.10": {
    "rule": "NEVER just write 'like dissolves like' on an AP FRQ—always identify the specific IMFs broken (solute–solute and solvent–solvent) and the specific IMFs formed (solute–solvent) to explain why a substance dissolves or stays insoluble（AP 简答题严禁只写“相似相溶”口号！必须明确指出被克服的溶质-溶质、溶剂-溶剂作用力与新形成的溶质-溶剂作用力之强弱对比）。",
    "formulas": [
      {
        "label": "溶解过程三类作用力比较模型 · Interparticle Interaction Balance",
        "expr": "Favorable solubility when: (Solute–Solvent IMF) ≥ (Solute–Solute IMF + Solvent–Solvent IMF)",
        "latex": [
          "\\text{Break: } (\\text{Solute--Solute}) + (\\text{Solvent--Solvent}) \\quad \\text{vs.} \\quad \\text{Form: } (\\text{Solute--Solvent})",
          "\\text{Alcohols in } \\mathrm{H}_2\\mathrm{O}:\\quad \\mathrm{CH}_3\\mathrm{OH} > \\mathrm{C}_3\\mathrm{H}_7\\mathrm{OH} > \\mathrm{C}_4\\mathrm{H}_9\\mathrm{OH} > \\mathrm{C}_6\\mathrm{H}_{13}\\mathrm{OH}",
          "\\text{Hydrophobic hydrocarbon tail } \\uparrow \\;\\implies\\; \\mathrm{H}_2\\mathrm{O} \\text{ solubility } \\downarrow"
        ],
        "note": "水与非极性油类分层并非因为“水与油相互排斥（repel）”！水与油分子之间实际存在微弱的偶极-诱导偶极吸引，只是它太弱，远不足以补偿拆散水分子之间强氢键网络所需的能量。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为什么非极性 I₂ 难溶于水却易溶于己烷？",
        "detail": "在纯水里，H₂O 分子通过极强的氢键紧密连接；把非极性 I₂ 塞入水中会拆散大量水–水氢键，而新形成的 H₂O–I₂ 之间只有很弱的偶极-诱导偶极力与 LDF，能量上极不划算，因此 I₂ 在水中溶解度极低。相反，在非极性己烷（C₆H₁₄）中，纯 I₂、纯己烷以及 I₂–己烷之间全都是强度相当的 LDF，打破与形成的能量几乎抵消（加上熵增驱动），因此 I₂ 极易溶于己烷呈现紫红色溶液。"
      },
      {
        "title": "2. 醇类碳链增长对水溶性的影响（高频数据表题）",
        "detail": "甲醇 (CH₃OH)、乙醇 (C₂H₅OH)、正丙醇 (C₃H₇OH) 的短烃基很小，极性 –OH 与水形成的强氢键占主导，因此与水任意比例互溶。当碳链拉长到正丁醇、正己醇甚至正辛醇时，庞大的非极性碳氢长链会破坏越来越多的水–水氢键却无法与水形成氢键，亲水的单个 –OH 寡不敌众，导致水溶性骤降（同时在非极性己烷中的溶解度显著提高）。"
      },
      {
        "title": "3. 水溶性维生素 vs. 脂溶性维生素（生活/生化情境）",
        "detail": "AP 化学常给出维生素 C（抗坏血酸，含 4 个 –OH 基团与多个极性 C=O/C–O）与维生素 A/D/E（极长非极性碳氢骨架，仅 1 个 –OH）的结构简式：前者因高密度的极性 –OH 可与水形成大量氢键而水溶；后者以非极性烃基为主体，主要依赖 LDF 而溶于非极性脂肪组织（脂溶）。"
      }
    ],
    "diagram": {
      "type": "chem-solubility-polarity",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "溶质-溶剂 IMF 匹配与碳链水溶性趋势图 · Solubility & Polarity Matching Model",
      "axes": "左：三类作用力对比天平（溶质-溶质 + 溶剂-溶剂 vs. 溶质-溶剂）；右：醇类碳原子数 (C₁→C₈) 对水溶性的骤降曲线",
      "steps": [
        "1. 识别溶剂的主要 IMF：水 = 强氢键 + 偶极 + LDF；己烷/CCl₄ = 仅 LDF。",
        "2. 识别溶质的极性基团比例：看离子电荷（离子-偶极）、–OH/–NH₂ 数量（氢键）与非极性碳链长度的相对占比。",
        "3. 比较新旧作用力：新形成的溶质-溶剂 IMF 越能补偿被打破的溶剂-溶剂与溶质-溶质 IMF，溶解度越大。"
      ],
      "caption": "AP 阅卷纠偏：绝对不要写“water repels nonpolar oil molecules”——真相是水分子彼此之间的氢键太强，而非水“排斥”油！"
    },
    "apply": "遇到溶解度预测、数据表解释或溶剂选择题，严格写出“被克服的旧作用力”与“新形成的溶质-溶剂作用力”，特别关注 –OH 数量与碳链长度的权衡。",
    "applySteps": [
      "步骤 1（定性识别溶剂）：若溶剂是 H₂O，优先寻找能形成离子-偶极或大量氢键的小极性分子；若溶剂是 C₆H₁₄ 或 CCl₄，优先寻找非极性或长烃链分子。",
      "步骤 2（严禁只写口号）：阐述原因时绝不能止步于“like dissolves like”，必须具体点名氢键、偶极-偶极、离子-偶极或 LDF。",
      "步骤 3（同系物看碳链占比）：比较不同醇类或有机酸在水中的溶解度时，数一数“极性 –OH 数量”与“非极性碳原子数”的比值——多羟基小分子最亲水，长单链最疏水。",
      "步骤 4（排除“水油排斥”误区）：遇到解释为何非极性溶质难溶于水时，选“水–水氢键远强于水–非极性溶质之间的弱作用力”，排除“水与非极性分子存在静电斥力”的错误选项。"
    ]
  },
  "chemistry:3.11": {
    "rule": "Energy & frequency order: Microwave (rotations) < Infrared (vibrations) < UV–Visible (electronic transitions); Wavelength λ increases in the EXACT OPPOSITE order（能量与频率由低到高：微波[转动] < 红外[振动] < 紫外-可见[电子跃迁]；波长 λ 排序恰好完全相反！）。",
    "formulas": [
      {
        "label": "三大光谱区域与能级跃迁对应链 · Spectroscopy Regions & Energy Hierarchy",
        "expr": "E & ν: Microwave (rotation) < IR (vibration) < UV-Vis (electronic)  |  λ: UV-Vis < IR < Microwave",
        "latex": [
          "E, \\nu:\\quad \\text{Microwave (rotation)} < \\text{IR (vibration)} < \\text{UV--Vis (electronic)}",
          "\\lambda:\\quad \\text{UV--Vis (shortest)} < \\text{IR} < \\text{Microwave (longest)}"
        ],
        "note": "可见光内部排序牢记“红橙黄绿青蓝紫 (ROYGBIV)”：红光 (~700 nm) 波长最长、能量最低；紫光 (~400 nm) 波长最短、能量最高。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为什么三种能级间距相差好几个数量级？",
        "detail": "分子整体绕质心转动所需的能量间距最小（ΔErot），恰好与低能微波光子匹配；化学键像弹簧一样伸缩和弯曲所需的振动能级间距更大（ΔEvib），对应中能红外（IR）光子；把价电子从基态轨道跃迁到高能激发态轨道（甚至打断化学键）所需的能量间距最大（ΔEelec），必须由高能紫外或可见光（UV-Vis）光子提供。"
      },
      {
        "title": "2. 光谱技术的实际化学用途",
        "detail": "红外光谱（IR）通过检测特定波段吸收峰，可像“指纹”一样识别有机分子中的官能团（如 O–H 伸缩、C=O 双键伸缩振动）；紫外-可见光谱（UV-Vis）用于测定含共轭双键染料或过渡金属离子溶液（如蓝色 Cu²⁺、紫色 MnO₄⁻）的电子跃迁吸收并结合比尔-朗伯定律定量测浓度；微波加热食物正是利用微波激发极性水分子转动并将能量转化为热能。"
      },
      {
        "title": "3. 与 Unit 1 光电子能谱（PES）的衔接对比",
        "detail": "在 UV-Vis 吸收光谱中，电子被激发到更高的束缚态能级但仍留在原子/分子内；而在 Unit 1 的 PES 中，使用更高能量的深紫外或 X 射线光子将电子彻底电离逸出原子，以测出各能级电子的结合能。"
      }
    ],
    "diagram": {
      "type": "chem-em-spectroscopy",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "电磁波谱波段与分子跃迁对照图 · Electromagnetic Spectrum & Molecular Transitions",
      "axes": "横向波谱尺：高能/短波（UV-Vis） ← 中能（IR） ← 低能/长波（Microwave）；下方配电子跃迁、键伸缩振动、分子转动微粒示意图",
      "steps": [
        "1. 记牢三位一体口诀：“微转、红振、紫电”（Microwave → Rotation, IR → Vibration, UV-Vis → Electronic）。",
        "2. 审题看清问的是“能量/频率（E, ν）”还是“波长（λ）”：能量越高的跃迁，所需光子波长越短！",
        "3. 可见光区记住“红长低能，紫短高能”（Red ≈ 700 nm low E; Violet ≈ 400 nm high E）。"
      ],
      "caption": "高频防错：吸收光子必须满足能级共振（Ephoton = ΔE）——微波能量远不足以打断共价键，只能改变分子的转动状态！"
    },
    "apply": "见到电磁波谱或光谱仪器选型题，第一时间用“微转、红振、紫电”完成配对，并核对题目问的是能量/频率排序还是波长反排序。",
    "applySteps": [
      "步骤 1（波段-跃迁配对）：转动 (rotation) ↔ Microwave；键伸缩/弯曲振动 (bond stretching/bending vibration) ↔ Infrared (IR)；价电子跃迁/溶液颜色/定量比色 ↔ UV–Visible。",
      "步骤 2（检查能量 vs. 波长方向）：能量/频率排序：Microwave < IR < Visible (Red → Violet) < UV；波长排序立即全部倒转：UV < Visible (Violet → Red) < IR < Microwave。",
      "步骤 3（结合物质特征）：若题干提到“identifying C=O or O–H bond stretching”，直选 IR；提到“colored transition-metal complex / electronic transition”，直选 UV-Vis；提到“rotational motion of polar molecules”，直选 Microwave。",
      "步骤 4（排除跨界错误）：核自旋或 X 射线晶体学不属于 AP 化学 3.11 核心三波段，勿被干扰项迷惑。"
    ]
  },
  "chemistry:3.12": {
    "rule": "Always convert nm to m (1 nm = 10⁻⁹ m) and kJ/mol to J/photon (× 1000 ÷ NA) before applying E = hc/λ; shorter wavelength = higher frequency = higher energy per photon; intensity changes photon count, NEVER single-photon energy（计算必先化 nm→m、kJ/mol→J/光子；波长越短能量越高；光强只增光子数，不改单光子能量！）。",
    "formulas": [
      {
        "label": "光子频率、波长与能量公式（AP 公式表原式）· Photon Equations",
        "expr": "c = λν  |  E = hν = hc / λ",
        "latex": [
          "c = \\lambda \\nu \\qquad (c = 2.998 \\times 10^8\\;\\mathrm{m\\cdot s^{-1}})",
          "E = h\\nu = \\frac{hc}{\\lambda} \\qquad (h = 6.626 \\times 10^{-34}\\;\\mathrm{J\\cdot s})"
        ],
        "note": "实用快捷常数：hc = (6.626 × 10⁻³⁴)(2.998 × 10⁸) = 1.986 × 10⁻²⁵ J·m。波长单位极常给 nm，务必乘以 10⁻⁹ 换算为米（m）！"
      },
      {
        "label": "单光子能量与摩尔键能换算 · Photon Energy ↔ Molar Bond Energy",
        "expr": "E_photon (J) = [Bond Energy (kJ/mol) × 1000] / NA",
        "latex": [
          "E_{\\text{photon}}\\text{ (J)} = \\frac{E_{\\text{molar}}\\text{ (kJ/mol)} \\times 1000\\;\\mathrm{J/kJ}}{N_A} \\qquad (N_A = 6.022 \\times 10^{23}\\;\\mathrm{mol^{-1}})",
          "\\lambda_{\\max} = \\frac{hc}{E_{\\text{photon}}}"
        ],
        "note": "单位生死线：E = hc/λ 算出来永远是“1 个光子的焦耳数 (J/photon)”！而化学键能表给的是“1 摩尔键的千焦数 (kJ/mol)”——两者差了 1000 倍与阿伏伽德罗常数 NA 两道关！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 吸收与发射光子的能量守恒",
        "detail": "当原子或分子中的电子从低能级跃迁到高能级时，必须恰好吸收一个能量为 Ephoton = |ΔE| 的光子；从高能级跌回低能级时，发射一个同等能量的光子。因此不同元素发出的明线光谱具有唯一特征波长。"
      },
      {
        "title": "2. 断键最大波长 λmax 的物理意义",
        "detail": "要光解断裂某共价键（如 Cl–Cl，键能 242 kJ/mol），单个光子的能量必须大于等于单根键的断裂能（Ephoton ≥ Ebond）。因为 E 与 λ 成反比，“最小能量 Emin”对应的正是“最大波长 λmax”。凡是波长 λ ≤ λmax 的光都能断键，而波长 λ > λmax 的光单个光子能量不够，无论照射多久、光强多亮，都一根键也打不断！"
      },
      {
        "title": "3. 光强（亮度）与频率（颜色）的彻底解耦",
        "detail": "在经典波动错误直觉中，人们常以为把红灯调亮十倍就能攒够能量打断化学键或打出光电子。量子理论表明：1 个键/电子一次只吸收 1 个光子。增强光强只是增加单位时间内撞击样品的光子数量（如果单光子已达标，会加快断键/光解速率）；如果单光子本身能量低于阈值，增大光强依然零效果。"
      }
    ],
    "diagram": {
      "type": "chem-photoelectric-uv",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "光子能量换算链与阈值波长断键模型 · Photon Energy Conversion & Bond-Cleavage Threshold",
      "axes": "左侧：低能长波红光（λ > λmax，无论多强均无法断键）；右侧：高能短波蓝/紫外光（λ ≤ λmax，单光子能量 ≥ 键能，成功光解）",
      "steps": [
        "1. 第一步统一单位：波长 nm × 10⁻⁹ → m；摩尔键能 kJ/mol × 1000 ÷ (6.022 × 10²³) → J/photon。",
        "2. 第二步代入公式：求能量用 E = hc/λ；由能量求最大波长用 λmax = hc/E，最后再 ÷ 10⁻⁹ 换回 nm。",
        "3. 第三步做合理性数量级自检：可见光与近紫外单光子能量永远在 10⁻¹⁹ J 量级（频率约 10¹⁴–10¹⁵ s⁻¹），看到 10⁻²⁸ 或 10⁴ 立刻查 nm 或 NA！"
      ],
      "caption": "数量级黄金锚点：可见光（400–700 nm）单光子能量 ≈ 3–5 × 10⁻¹⁹ J，换算成摩尔能量 ≈ 170–300 kJ/mol！"
    },
    "apply": "计算光子题牢记“双单位转换（nm→m，kJ/mol→J/光子）+ 10⁻¹⁹ J 数量级校验”，概念题死守“光强只改光子数，波长/频率定单光子能量”。",
    "applySteps": [
      "步骤 1（明确是单个光子还是 1 mol 光子）：读清题干结尾是“energy of ONE photon (J)”还是“energy of 1 mole of photons (kJ/mol)”。",
      "步骤 2（严守 SI 单位）：把波长从 nm 换算为 m（如 532 nm = 532 × 10⁻⁹ m = 5.32 × 10⁻⁷ m），把 kJ 换算为 J（× 1000）。",
      "步骤 3（分步代入常量）：使用 AP 公式表标准值 h = 6.626 × 10⁻³⁴ J·s，c = 2.998 × 10⁸ m·s⁻¹，NA = 6.022 × 10²³ mol⁻¹，完整保留有效数字。",
      "步骤 4（阈值方向核对）：问“maximum wavelength”就是求最小能量的对应波长；比 λmax 更短的波长能量更高（可行），更长的波长能量更低（不可行，调高光强也没用）。"
    ]
  },
  "chemistry:3.13": {
    "rule": "A = εbc yields a straight line through the origin with slope = εb; choose λmax for maximum sensitivity; residual water in the cuvette dilutes the sample (A and c TOO LOW), whereas fingerprints scatter light (A and c TOO HIGH)（A = εbc 校准直线过原点、斜率为 εb；分析选 λmax 灵敏度最高；比色皿残水稀释使测得 A 与 c 偏低，指纹污渍挡光使测得 A 与 c 偏高！）。",
    "formulas": [
      {
        "label": "比尔-朗伯定律与校准直线斜率 · Beer–Lambert Law (AP Equation Sheet)",
        "expr": "A = εbc  |  slope = A / c = εb  |  c_unknown = A_unknown / (εb)",
        "latex": [
          "A = \\varepsilon b c \\qquad (A\\text{ unitless},\\; \\varepsilon\\text{ in }\\mathrm{M^{-1}\\cdot cm^{-1}},\\; b\\text{ in cm},\\; c\\text{ in M})",
          "\\text{slope} = \\frac{\\Delta A}{\\Delta c} = \\varepsilon b \\implies c_{\\text{unknown}} = \\frac{A_{\\text{unknown}}}{\\varepsilon b}"
        ],
        "note": "若使用标准 1.00 cm 比色皿（b = 1.00 cm），校准直线的斜率数值即等于该波长下的摩尔吸光系数 ε！使用同一台分光光度计测量前必须先用纯溶剂（空白液 blank）归零（A = 0）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为什么 A 与浓度 c、光程 b 均成正比？",
        "detail": "一束单色光穿过装有有色溶液的比色皿时，入射光路中遇到的吸光溶质粒子总数越多，被吸收的光子比例就越高。浓度 c 翻倍或比色皿光程 b 翻倍，光路上碰到的吸光微粒数都精确翻倍，因此吸光度 A 随之翻倍。"
      },
      {
        "title": "2. 为什么必须选择 λmax（互补色原理与高灵敏度）？",
        "detail": "有色溶液呈现的颜色是其“透射/反射”的色光，而被强烈吸收的是其互补色（如蓝色 Cu²⁺ 溶液透射蓝光、强烈吸收 ~635 nm 橙红光；粉红色 Co²⁺ 溶液强烈吸收 ~510 nm 绿光）。在吸收峰顶点 λmax 处，ε 最大、校准直线斜率最陡，微小的浓度变化就能产生明显可分辨的吸光度读数差异，且峰顶附近曲线较平坦，波长微小漂移不易引起大误差。（若混合液含干扰有色物质，则选目标物吸收强且干扰物吸收接近零的波长！）"
      },
      {
        "title": "3. AP 化学实验误差分析三巨头（比色皿必考！）",
        "detail": "① 倒未知液前用蒸馏水润洗比色皿却未擦干/未用未知液润洗：残留水滴稀释了未知液 → 真实 c 变小 → 测得 A 偏低 → 查校准曲线算出的未知液浓度偏低；② 比色皿通光面留有指纹、油污或气泡：指纹散射/阻挡入射光使到达检测器的光变少 → 仪器误以为溶液吸收了更多光 → 测得 A 偏高 → 算出的未知液浓度偏高；③ 溶液浓度过高：偏离线性（曲线向下弯曲），因此高浓度未知液需先定量稀释至校准范围内再测，最后乘回稀释倍数。"
      }
    ],
    "diagram": {
      "type": "chem-beer-lambert",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "比尔-朗伯分光光度法校准曲线与误差偏移 · Beer–Lambert Calibration & Error Analysis",
      "axes": "横轴：摩尔浓度 Concentration c (M)；纵轴：吸光度 Absorbance A（无量纲）；过原点直线斜率 = εb",
      "steps": [
        "1. 读标准点算斜率：从校准直线读出已知点 (c, A)，计算斜率 εb = A / c（若 b = 1.00 cm，则 ε 数值等于斜率）。",
        "2. 查未知液浓度：在纵轴找到未知液测得的 A，水平向右交于校准直线，再垂直向下读出 c = A / (εb)。",
        "3. 判实验误差方向：残留水滴稀释 → A 偏低 → c 偏低；比色皿指纹/污渍挡光 → A 偏高 → c 偏高。"
      ],
      "caption": "实验室规范：加样前必须先用少量待测液润洗比色皿 2–3 次（消除残水稀释），并用无绒擦镜纸擦净通光面（消除指纹散射）。"
    },
    "apply": "比尔-朗伯题目分三型：读校准图直接用 slope = εb 与 c = A/(εb)；选波长直接找吸收峰 λmax；误差分析紧抓“残水稀释偏低、指纹挡光偏高”。",
    "applySteps": [
      "步骤 1（验证过原点与斜率）：用标准点确认 A / c 为常数（即斜率 εb），单位为 M⁻¹；若需求 ε，再除以光程 b（cm）得 M⁻¹·cm⁻¹。",
      "步骤 2（未知液求浓度）：用 c = A / (εb) 精准算出未知浓度；若未知液在测定前曾做过定量稀释，别忘最后乘以稀释倍数 Vfinal / Vinitial！",
      "步骤 3（选 λmax 原则）：看吸光度 vs. 波长数据表/光谱图，选目标物种吸光度最大的波长；若有第二种干扰物质，选目标吸收强而干扰物吸收接近 0 的波长。",
      "步骤 4（误差追踪链）：写全因果链：操作失误 → 改变进入检测器的光强或实际浓度 → 测得 A 偏高/偏低 → 代入校准曲线后算出的 c 偏高/偏低。"
    ]
  },
  "chemistry:4.1": {
    "rule": "Observable evidence such as precipitate formation, gas evolution from non-boiling reagents, intrinsic color change, or spontaneous heat/light transfer signals a chemical reaction only when new substances form with total mass and atom count strictly conserved（沉淀、非沸腾产气、本质变色与自发吸放热/发光只有伴随新物质生成时才是化学反应证据，且反应全程严格遵循质量与原子守恒）。",
    "formulas": [
      {
        "label": "质量守恒与开放体系气体逸出核算 · Conservation of Mass",
        "expr": "m_reactants = m_products ｜ m_gas,escaped = m_initial − m_final (open container)",
        "latex": [
          "\\sum m_{\\text{reactants}} = \\sum m_{\\text{products}} \\quad (\\text{closed system})",
          "m_{\\text{gas, escaped}} = m_{\\text{initial}} - m_{\\text{final}} \\quad (\\text{open system})"
        ],
        "note": "AP 实验高频考点：在敞口烧杯中进行产气反应（如碳酸盐加酸）时，测得剩余质量减轻绝不违背质量守恒，减少的质量正好等于逸散到空气中的气体质量；反之，金属在空气中灼烧增重等于结合的 O₂ 质量。"
      },
      {
        "label": "典型产气与沉淀宏观证据反应 · Benchmark Evidence Reactions",
        "expr": "CaCO₃(s) + 2 HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g) ｜ Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq)",
        "latex": [
          "\\mathrm{CaCO}_3\\text{(s)} + 2\\mathrm{HCl}\\text{(aq)} \\rightarrow \\mathrm{CaCl}_2\\text{(aq)} + \\mathrm{H}_2\\mathrm{O}\\text{(l)} + \\mathrm{CO}_2\\text{(g)}",
          "\\mathrm{Pb}(\\mathrm{NO}_3)_2\\text{(aq)} + 2\\mathrm{KI}\\text{(aq)} \\rightarrow \\mathrm{PbI}_2\\text{(s)} + 2\\mathrm{KNO}_3\\text{(aq)}"
        ],
        "note": "碳酸盐遇酸剧烈冒泡释放 CO₂(g)；两种无色透明溶液 Pb(NO₃)₂(aq) 与 KI(aq) 混合瞬间析出鲜黄色难溶固体 PbI₂(s)，同时展现“沉淀生成”与“新物种变色”双重化学证据。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 微观键重组如何催生宏观证据（Bond Rearrangement → Macroscopic Signals）",
        "detail": "当反应物分子的原有化学键断裂并重新成键形成新物质时，新产物的溶解度（析出沉淀）、聚集态（释放气体）、电子能级间距（吸收不同波长 λ 的可见光而呈现新颜色）及化学键势能（净放热升温/发光或净吸热降温）发生根本改变，从而在宏观上被实验者观测到。"
      },
      {
        "title": "2. 警惕“伪化学证据”（False-Positive Physical Phenomena）",
        "detail": "并非所有冒泡、变色或温度变化都是化学变化：水沸腾冒泡是液态 H₂O 克服分子间氢键变为气态 H₂O(g)；向深蓝色 CuSO₄(aq) 加水稀释变浅蓝只是浓度降低而非生成新物种；固体碘升华产生紫色碘蒸气也仅是相变。判断铁律是“是否生成了化学式不同的新物质”。"
      },
      {
        "title": "3. 开放体系质量变化与原子守恒统一（Open-System Mass Accounting）",
        "detail": "化学反应前后每一种元素的原子数目和总电荷严格守恒。若在敞口容器中发生反应且总质量下降，必有气态产物（如 CO₂ 或 H₂）逃逸；若质量上升（如 Mg(s) 在空气中燃烧生成 MgO(s)），必有气态反应物（如 O₂(g)）被结合进固体产物中。"
      }
    ],
    "diagram": {
      "type": "chem-rxn-evidence",
      "badge": "AP Chemistry CED 标准图解 · Macroscopic Evidence",
      "title": "Observable Evidence of a Chemical Reaction · 化学反应四大宏观证据与守恒底层逻辑",
      "axes": "四类核心宏观信号（产气、沉淀、变色、吸放热/发光）与底层质量/原子守恒框图",
      "steps": [
        "1. 扫描实验现象：定位是否出现非沸腾产气（Gas Evolution）、两清液混合析出固体（Precipitate）、非稀释型颜色突变（Color Change）或自发升降温/发光（Energy Δ）。",
        "2. 排除物理假象：核查冒泡是否源于加热沸腾/减压脱气，变色是否仅源于加水稀释或混合颜料。",
        "3. 核验微观守恒：确认新物质生成伴随化学键断裂与形成，并在开放/封闭体系下用质量守恒解释称量质量差。"
      ],
      "caption": "只有当宏观现象源于新物质的生成（化学键重组）时才构成化学反应证据；任何体系中原子数、总电荷与封闭总质量均严格守恒。"
    },
    "apply": "先辨真伪现象（排除物理相变与稀释），再用微宏联系与质量守恒作答。",
    "applySteps": [
      "Step 1：提取题干实验操作与全部可观测现象（气泡、浑浊/沉淀、颜色变化、温度计读数、质量变化）。",
      "Step 2：逐项做“物理假象排雷”——加热沸腾、固体研磨、加水稀释、简单相变均属于物理变化而非化学反应。",
      "Step 3：若涉及反应前后称量质量不等，立刻检查反应方程式中是否有气体产物逸出或气体反应物进入，直接用差值 Δm 核算气体质量。",
      "Step 4：在 FRQ 论证中，必须同时点出“具体宏观证据（e.g., yellow solid forms）”与“微观本质（new substance forms via bond rearrangement）”。"
    ]
  },
  "chemistry:4.2": {
    "rule": "In a net ionic equation, dissociate only strong soluble electrolytes, keep all solids, liquids, gases, and weak acids or bases intact, cancel spectator ions, and verify that both atoms and net electric charge balance（净离子方程式只拆强可溶电解质，严禁拆固液气与弱酸弱碱，消去旁观离子后必须满足原子与净电荷双守恒）。",
    "formulas": [
      {
        "label": "三步法写沉淀净离子方程式 · 3-Step Precipitation Net Ionic",
        "expr": "Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq) ｜ Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s)",
        "latex": [
          "\\mathrm{Pb}(\\mathrm{NO}_3)_2\\text{(aq)} + 2\\mathrm{KI}\\text{(aq)} \\rightarrow \\mathrm{PbI}_2\\text{(s)} + 2\\mathrm{KNO}_3\\text{(aq)}",
          "\\mathrm{Pb}^{2+}\\text{(aq)} + 2\\mathrm{I}^-\\text{(aq)} \\rightarrow \\mathrm{PbI}_2\\text{(s)} \\quad (\\text{Spectators: } \\mathrm{K}^+,\\ \\mathrm{NO}_3^-)"
        ],
        "note": "由 SNAP 规则知 Pb(NO₃)₂、KI、KNO₃ 均完全可溶并拆为水合离子；难溶固体 PbI₂(s) 保留整体，消去 2 K⁺ 与 2 NO₃⁻ 后，左侧净电荷 (+2) + 2(−1) = 0，与右侧中性固体 0 严格守恒。"
      },
      {
        "label": "弱酸 + 强碱的净离子方程式 · Weak Acid + Strong Base",
        "expr": "CH₃COOH(aq) + OH⁻(aq) → CH₃COO⁻(aq) + H₂O(l)",
        "latex": [
          "\\mathrm{CH}_3\\mathrm{COOH}\\text{(aq)} + \\mathrm{OH}^-\\text{(aq)} \\rightarrow \\mathrm{CH}_3\\mathrm{COO}^-\\text{(aq)} + \\mathrm{H}_2\\mathrm{O}\\text{(l)}",
          "\\mathrm{HF}\\text{(aq)} + \\mathrm{OH}^-\\text{(aq)} \\rightarrow \\mathrm{F}^-\\text{(aq)} + \\mathrm{H}_2\\mathrm{O}\\text{(l)}"
        ],
        "note": "AP 最高频扣分坑！弱酸（HF、CH₃COOH、HNO₂ 等）在溶液中主要以未电离分子形式存在，绝对不能拆成 H⁺(aq)！只有“强酸 + 强碱”中和才简化为 H⁺(aq) + OH⁻(aq) → H₂O(l)。"
      },
      {
        "label": "强酸与难溶碳酸盐的净离子方程式 · Strong Acid + Solid Carbonate",
        "expr": "CaCO₃(s) + 2 H⁺(aq) → Ca²⁺(aq) + H₂O(l) + CO₂(g)",
        "latex": [
          "\\mathrm{CaCO}_3\\text{(s)} + 2\\mathrm{H}^+\\text{(aq)} \\rightarrow \\mathrm{Ca}^{2+}\\text{(aq)} + \\mathrm{H}_2\\mathrm{O}\\text{(l)} + \\mathrm{CO}_2\\text{(g)}"
        ],
        "note": "难溶固体 CaCO₃(s) 绝不拆分为 Ca²⁺ + CO₃²⁻；生成的中间产物 H₂CO₃ 不稳定，立即分解为 H₂O(l) 与 CO₂(g)。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为什么只拆强可溶电解质？（Why Only Strong Soluble Electrolytes Split）",
        "detail": "净离子方程式旨在真实刻画反应体系中的“优势微粒”（predominant species）。强酸、强碱与可溶盐在水中接近 100% 电离为独立水合离子；而弱酸（如 HF）在水中超过 95% 仍以完整分子存在，难溶固体（如 AgCl(s)）则呈晶格聚集，因此必须保持化学式完整。"
      },
      {
        "title": "2. 旁观离子的微观角色（Role of Spectator Ions）",
        "detail": "在混合 Pb(NO₃)₂(aq) 与 KI(aq) 时，K⁺(aq) 与 NO₃⁻(aq) 全程维持水合状态自由游动，未形成沉淀、气体或新共价键。将它们从方程式中消去不仅简化了表达，还揭示了一个普适规律：任何可溶 Pb²⁺ 盐与任何可溶 I⁻ 盐混合都会发生同一净反应。"
      },
      {
        "title": "3. 原子守恒与净电荷守恒双闸门（Dual Mass-and-Charge Gate）",
        "detail": "即使各元素原子数看似配平，若反应物侧与生成物侧的净电荷总和不相等（如错误写成 Mg(s) + H⁺(aq) → Mg²⁺(aq) + H₂(g) 或 Fe³⁺ + OH⁻ → Fe(OH)₃），说明电子或离子计量必然出错。养成每次写完立刻计算“左总电荷 = 右总电荷”的习惯可直接避免低级失分。"
      }
    ],
    "diagram": {
      "type": "chem-net-ionic",
      "badge": "AP Chemistry CED 标准图解 · 3-Step Net Ionic Flow",
      "title": "Molecular → Complete Ionic → Net Ionic Equation · 净离子方程式三步转化流",
      "axes": "自上而下三层演进：分子方程式 → 完全离子方程式（标出旁观离子）→ 净离子方程式",
      "steps": [
        "1. 顶层（Molecular）：先写对化学式、标明 (aq)/(s)/(l)/(g) 物态并彻底配平系数。",
        "2. 中层（Complete Ionic）：仅将强酸、强碱及由 SNAP 判定的可溶盐拆为水合离子，用方括号标出左右相同的旁观离子（如 2 K⁺ 与 2 NO₃⁻）。",
        "3. 底层（Net Ionic）：消去旁观离子，约分最简整数比，最后复核原子数与净电荷双守恒。"
      ],
      "caption": "严记铁律：SNAP（Na⁺、K⁺、NH₄⁺、NO₃⁻）盐必溶可拆；固体 (s)、液体 (l)、气体 (g) 与弱酸/弱碱一律保留完整化学式！"
    },
    "apply": "先辨强弱电解质与物态，拆强留弱留固液气，消旁观查电荷。",
    "applySteps": [
      "Step 1：写出配平的分子方程式，利用 SNAP 规则（Na⁺、K⁺、NH₄⁺、NO₃⁻ 必溶）与题干提示标出每种物质的物态。",
      "Step 2：对照强电解质清单（可溶盐 + 6 大强酸 HCl/HBr/HI/HNO₃/H₂SO₄/HClO₄ + 第 1 族及 Ca/Sr/Ba 氢氧化物）进行拆分；严禁拆分弱酸、弱碱、固体、纯液体与气体。",
      "Step 3：划掉左右两侧形态、物态与系数完全一致的旁观离子，并将所有系数化为最简整数比。",
      "Step 4：执行终极双校验——① 每种元素原子数左右相等；② 左侧离子净电荷之和 = 右侧离子净电荷之和。"
    ]
  },
  "chemistry:4.3": {
    "rule": "A valid particulate reaction diagram must conserve every element's atom count and net electric charge while showing zero remaining limiting reactant, accurate product stoichiometry, and intact leftover excess particles（合法的反应微粒图必须保证各元素原子数与净电荷双守恒，且限量反应物归零、产物比例准确、过量微粒原样保留）。",
    "formulas": [
      {
        "label": "微粒图原子与电荷双守恒验算公式 · Particulate Conservation Checks",
        "expr": "N_element(before) = N_element(after) ｜ Σ q_ions(before) = Σ q_ions(after) = 0",
        "latex": [
          "N_{\\text{element, before}} = N_{\\text{element, after}} \\quad (\\text{for every element})",
          "\\sum q_{\\text{cations}} + \\sum q_{\\text{anions}} = 0 \\quad (\\text{electroneutrality})"
        ],
        "note": "审题绝招：遇到 AP 粒子图选择题，第一步永远先数反应前各色小球的精确个数！任何与初始原子总数不符的选项，无需推导即可瞬间秒杀排除。"
      },
      {
        "label": "含过量反应物的微粒计量映射 · Particulate Limiting-Reactant Mapping",
        "expr": "2 H₂(g) + 2 O₂(g) → 2 H₂O(g) + 1 O₂(g) (excess)",
        "latex": [
          "2\\mathrm{H}_2\\text{(g)} + 2\\mathrm{O}_2\\text{(g)} \\rightarrow 2\\mathrm{H}_2\\mathrm{O}\\text{(g)} + 1\\mathrm{O}_2\\text{(g) (excess)}"
        ],
        "note": "注意配平化学方程式本身（2 H₂ + O₂ → 2 H₂O）不写过量反应物，但微粒图中必须把未反应的 1 个 O₂ 分子完整画在产物盒内，才能维持 4 H 与 4 O 原子守恒。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 气体微粒图的“按盒计数”机制（Box-Counting Stoichiometry）",
        "detail": "将反应前盒子里的每一种分子数目当作摩尔数代入配平方程式：用每种分子数除以对应化学计量系数，商更小者即为限量反应物（反应后为 0）。按计量比算出生成物分子数，再用初始数减去消耗数得到残留的过量分子数。"
      },
      {
        "title": "2. 沉淀微粒图中的电荷守恒与旁观离子（Precipitation Box Electroneutrality）",
        "detail": "两种离子溶液混合生成中性沉淀（如 Pb²⁺ + 2 I⁻ → PbI₂(s)）时，正负离子必然按电荷抵消比例共同沉入底部。因此留在上方澄清溶液中的“旁观离子 + 过量未沉淀离子”的电荷总和也必然精确等于 0；若误画或漏画旁观离子，整个烧杯将带净电荷而违背物理事实。"
      },
      {
        "title": "3. 从错误微粒图逆推概念漏洞（Diagnosing Flawed Models）",
        "detail": "AP 考试常给出一位学生画错的微粒图让你指错：最常见错误有三类——① 漏画过量反应物导致原子不守恒；② 把双原子分子（如 O₂、H₂）错误拆成孤立单原子留在盒中；③ 漏画沉淀反应中的旁观离子或画错离子价态比例。"
      }
    ],
    "diagram": {
      "type": "chem-particulate-stoich",
      "badge": "AP Chemistry CED 标准图解 · Particulate Conservation",
      "title": "Particulate Stoichiometry: 2 H₂ + 2 O₂ → 2 H₂O + 1 Excess O₂ · 微粒图原子守恒与过量残留",
      "axes": "左盒（反应前：2 H₂ + 2 O₂ = 4 H, 4 O）→ 右盒（反应后：2 H₂O + 1 过量 O₂ = 4 H, 4 O）",
      "steps": [
        "1. 逐元素清点左盒原子总数：2 个 H₂ 含 4 个 H 原子，2 个 O₂ 含 4 个 O 原子。",
        "2. 按方程式 2 H₂ + O₂ → 2 H₂O 判定限量反应物：2 个 H₂ 全部消耗，只需 1 个 O₂，生成 2 个 H₂O。",
        "3. 核验右盒守恒：限量反应物 H₂ 归零，1 个未反应的 O₂ 以双原子分子原样保留，右盒总计仍为 4 H 与 4 O。"
      ],
      "caption": "微粒图判分铁律：先数各元素原子总数，再核查限量微粒清零与过量微粒完整留存，绝不把过量双原子气体拆散为单原子。"
    },
    "apply": "先数原子建立微粒 BCA 清单，再逐项校验产物比、过量留存与溶液电中性。",
    "applySteps": [
      "Step 1：列出反应前容器内每种微粒的个数，并换算为各元素的初始原子总数（若有离子，同时核验初始净电荷 = 0）。",
      "Step 2：对照配平方程式，用“初始微粒数 ÷ 化学计量系数”锁定限量反应物（反应后为 0）。",
      "Step 3：计算生成物微粒数与过量反应物剩余微粒数；若是沉淀反应，务必保留全部旁观离子在溶液中。",
      "Step 4：用“反应后各元素原子数 = 反应前原子数”及“剩余溶液净电荷 = 0”做最终一秒验算。"
    ]
  },
  "chemistry:4.4": {
    "rule": "Physical changes only break or form intermolecular forces while preserving covalent bonds and molecular identity, whereas chemical changes break and form intramolecular bonds to create new substances（物理变化仅改变分子间作用力且保留共价键与分子身份，化学变化则断裂并重组分子内化学键生成新物质）。",
    "formulas": [
      {
        "label": "水的沸腾（物理）vs. 水的电解（化学）· Boiling vs. Electrolysis of Water",
        "expr": "Physical: H₂O(l) → H₂O(g) (breaks H-bonds) ｜ Chemical: 2 H₂O(l) → 2 H₂(g) + O₂(g) (breaks O–H bonds)",
        "latex": [
          "\\text{Physical: } \\mathrm{H}_2\\mathrm{O}\\text{(l)} \\rightarrow \\mathrm{H}_2\\mathrm{O}\\text{(g)} \\quad (\\text{breaks H-bonds})",
          "\\text{Chemical: } 2\\mathrm{H}_2\\mathrm{O}\\text{(l)} \\rightarrow 2\\mathrm{H}_2\\text{(g)} + \\mathrm{O}_2\\text{(g)} \\quad (\\text{breaks O–H bonds})"
        ],
        "note": "AP 化学经典对比题！烧开水产生的水蒸气气泡里装的是完整 H₂O 分子（克服氢键，约 41 kJ/mol），绝不是 H₂ 和 O₂；只有通电电解才会打断高达 463 kJ/mol 的 O–H 共价键！"
      },
      {
        "label": "AP 考纲特注边界过程：离子盐水合溶解 · Borderline Ionic Dissolution",
        "expr": "NaCl(s) → Na⁺(aq) + Cl⁻(aq) (breaks ionic bonds; forms ion-dipole interactions)",
        "latex": [
          "\\mathrm{NaCl}\\text{(s)} \\rightarrow \\mathrm{Na}^+\\text{(aq)} + \\mathrm{Cl}^-\\text{(aq)}"
        ],
        "note": "依据 Fall 2024+ CED Essential Knowledge 4.4.A.2：离子盐溶解既可从“打破离子键、形成新离子-偶极水合配位”角度论证化学特征，也可从“无新共价物质且物理蒸发可复原”角度论证物理特征，作答时须紧扣作用力类型精确表述。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 键能差距决定了为何加热沸腾不断共价键（Energy Scale Gap: IMFs vs. Covalent Bonds）",
        "detail": "水分子之间的氢键强度约为 20–40 kJ/mol，而水分子内部的 O–H 共价键键能高达 463 kJ/mol（相差一个数量级以上）。因此将水加热至 100 °C 所提供的热能仅足以克服分子间氢键使 H₂O 逸出液面，远远不足以打断 O–H 共价键。"
      },
      {
        "title": "2. 混合物分离为何皆为物理过程（Why Separations Are Physical）",
        "detail": "蒸馏利用组分间分子间作用力强弱不同导致的沸点差异；纸层析利用溶质与流动相/固定相间极性与 IMF 亲和力的差异；过滤仅靠滤纸孔径截留难溶固体颗粒。三者全程均不破坏各组分的分子内共价键，因此纯度提升但无新物质生成。"
      },
      {
        "title": "3. 离子晶体溶解的双重微粒机制（Dual Character of Ionic Dissolution）",
        "detail": "当 KCl(s) 或 NaCl(s) 投入水中时，极性 H₂O 分子的 δ⁻ 氧端包围阳离子、δ⁺ 氢端包围阴离子，克服晶格内强静电离子键并建立新的离子-偶极引力（解释了为何溶解过程可出现明显吸热降温或放热升温）。同时，只要将水蒸发，离子又重新结合为原晶格，故兼具化学键断裂与物理可逆双重面貌。"
      }
    ],
    "diagram": {
      "type": "chem-phys-vs-chem",
      "badge": "AP Chemistry CED 标准图解 · IMF vs. Intramolecular Bonds",
      "title": "Physical Change vs. Chemical Change & Ionic Dissolution · 物理变化、化学变化与盐溶解边界",
      "axes": "左栏（物理变化：改 IMF、保分子）vs. 右栏（化学变化：断/成化学键、生新质）+ 底部边界框（离子盐溶解）",
      "steps": [
        "1. 查左栏（Physical）：确认沸腾、熔化、层析、蒸馏等过程只断裂/形成分子间作用力（IMFs），前后分子化学式完全相同。",
        "2. 查右栏（Chemical）：确认电解、燃烧、生锈、中和等过程断裂并重组分子内化学键，生成全新化学式物质。",
        "3. 查底栏（Borderline）：记住离子盐溶于水（NaCl(s) → Na⁺(aq) + Cl⁻(aq)）同时打破离子键并形成离子-偶极作用，理解其为何被 CED 列为兼具双重特征的边界案例。"
      ],
      "caption": "高频必杀区分词：Physical = INTERmolecular forces（分子间）；Chemical = INTRAmolecular bonds（分子内）。一字之差决定 AP FRQ 得分！"
    },
    "apply": "紧盯“分子间 IMF”还是“分子内化学键”被破坏，特判离子盐溶解双重属性。",
    "applySteps": [
      "Step 1：写出变化前后的反应物与产物化学式及物态（例如 H₂O(l) → H₂O(g) 还是 CaCO₃(s) → CaO(s) + CO₂(g)）。",
      "Step 2：若化学式完全未变，直接判定为物理变化，并将微观原因归结为“克服或形成分子间作用力（IMFs），共价键保持完整”。",
      "Step 3：若化学式发生改变，直接判定为化学变化，并将微观原因归结为“分子内化学键（共价/离子/金属键）断裂与重新形成”。",
      "Step 4：若题干专门考查“离子盐溶于水（伴有吸放热与蒸发复原）”，必须完整指出其化学面（离子键断裂、离子-偶极形成）与物理面（蒸发即可回收原晶格）。"
    ]
  },
  "chemistry:4.5": {
    "rule": "Always convert all given quantities to moles first, identify the limiting reactant by the smallest n/coefficient ratio, compute theoretical yield and leftovers via a mole-based BCA table, and divide leftover solution moles by total combined volume for final molarity（所有计量计算必先化为摩尔，以 n/系数 最小定限量，用摩尔 BCA 表算产率与余量，算混合终浓度务必除以总体积）。",
    "formulas": [
      {
        "label": "摩尔枢纽与限量反应物判定 · Mole Conversions & Limiting Reactant",
        "expr": "n = m / M = M_soln · V = PV / RT ｜ LR = min(n_i / ν_i)",
        "latex": [
          "n = \\frac{m}{M} = M_{\\text{soln}} V = \\frac{PV}{RT}",
          "\\text{LR} = \\min\\left(\\frac{n_i}{\\nu_i}\\right), \\quad n_{\\text{product}} = n_{\\text{LR}} \\times \\frac{\\nu_{\\text{product}}}{\\nu_{\\text{LR}}}"
        ],
        "note": "切忌直接拿“质量（g）”比较谁少谁就是限量反应物！必须先除以摩尔质量化为摩尔数，再除以各自方程式系数 ν 比较大小。"
      },
      {
        "label": "百分产率与混合后过量离子终浓度 · Percent Yield & Post-Mixing Molarity",
        "expr": "% Yield = (Actual / Theoretical) × 100% ｜ [Excess Ion]_final = n_remaining / (V_1 + V_2)",
        "latex": [
          "\\%\\text{ Yield} = \\frac{\\text{Actual Yield}}{\\text{Theoretical Yield}} \\times 100\\%",
          "[\\text{Ion}]_{\\text{final}} = \\frac{n_{\\text{remaining}}}{V_1 + V_2}"
        ],
        "note": "AP 高频失分陷阱：① 计算两种溶液混合后某离子的剩余浓度时，分母必须是混合后的总体积 V₁ + V₂；② 对于 CaCl₂、Na₂SO₄ 等盐，务必先乘以下标（如 1 mol CaCl₂ 提供 2 mol Cl⁻）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为何必须走“克→摩尔→摩尔→克”三步桥？（Why the Mole Bridge Is Mandatory）",
        "detail": "化学方程式的系数只代表微粒个数比（即摩尔比），绝不代表质量比。不同物质的单个分子/原子质量（摩尔质量 M）截然不同，因此任何质量、溶液体积或气体压强数据必须先折算为统一货币“摩尔”，完成计量比例转换后再转回目标单位。"
      },
      {
        "title": "2. 溶液混合后的离子稀释与下标双重效应（Subscript & Total-Volume Effects）",
        "detail": "将 AgNO₃(aq) 与 CaCl₂(aq) 混合沉淀 AgCl(s) 时，一方面 CaCl₂ 电离产生两倍摩尔数的 Cl⁻，必须按总离子摩尔数做 BCA 核算；另一方面，两种溶液合并导致液相总体积增大（V_total = V₁ + V₂），因此所有剩余离子（包括旁观离子与过量离子）都会被同步稀释。"
      },
      {
        "title": "3. 百分产率异常的实验归因逻辑（Gravimetric Percent-Yield Diagnostics）",
        "detail": "真实重量分析实验中，产率 < 100% 通常源于反应未完全、过滤转移遗漏或沉淀微溶损失；而产率 > 100% 在质量守恒下绝不可能意味着“多生成了产物”，几乎总指向“沉淀未烘干至恒重（残留水分增重）”或“洗涤不净残留可溶杂质”。"
      }
    ],
    "diagram": {
      "type": "chem-stoich-limiting",
      "badge": "AP Chemistry CED 标准图解 · Stoichiometry Roadmap & BCA",
      "title": "Stoichiometry Roadmap, BCA Table & Percent Yield · 化学计量路线、BCA 表与产率诊断",
      "axes": "顶栏三步流程（换摩尔 → 比 n/coeff 定限量 → 算目标产物）+ 底栏左 BCA 表与右产率误差诊断",
      "steps": [
        "1. 统一换摩尔：将所有已知质量 (g)、溶液 (M·V) 或气体 (PV/RT) 转为初始摩尔数填入 BCA 表的 Before 行。",
        "2. 锁定限量反应物：比较各反应物的 n/coeff，最小者即为 LR，在 Change 行使其归零，并按计量比推导产物增量与过量消耗量。",
        "3. 核算目标结果：若求最终离子浓度务必用 After 摩尔数除以总体积 (V₁ + V₂)；若求实验产率，用 Actual/Theoretical × 100% 并据此诊断干燥或损失误差。"
      ],
      "caption": "BCA 表里只填摩尔数（Moles ONLY），严禁直接填摩尔浓度 M 或克数 g；算完过量余量后再除以总体积即可一举攻克全部混合浓度难题。"
    },
    "apply": "先转摩尔定限量，BCA 表求余量与理论值，终浓度莫忘总体积。",
    "applySteps": [
      "Step 1：写出并确认已配平的化学方程式（或净离子方程式），写出所需摩尔质量与离子下标倍率。",
      "Step 2：将全部反应物初始量转换为摩尔数，计算各自的 n / coeff 锁定限量反应物（LR）。",
      "Step 3：搭建摩尔 BCA 表：LR 全部耗尽（After = 0），同步算出目标产物摩尔数与过量反应物剩余摩尔数。",
      "Step 4：按题目要求换算为最终质量（× M）、气体体积（PV=nRT）或剩余离子浓度（÷ 总体积 V_total），并复核有效数字与单位。"
    ]
  },
  "chemistry:4.6": {
    "rule": "At the equivalence point, titrant and analyte react in exact balanced stoichiometric mole ratios—never blindly use M₁V₁ = M₂V₂—and any error that artificially inflates recorded titrant volume overestimates the analyte concentration（当量点必按配平方程式摩尔比核算而绝不可盲套 M₁V₁ = M₂V₂；凡使记录滴定剂体积偏大的误差都会导致算出的待测液浓度偏高）。",
    "formulas": [
      {
        "label": "通用当量点化学计量关系 · General Equivalence-Point Stoichiometry",
        "expr": "a A + b T → products ｜ n_A / a = n_T / b ｜ M_A = (M_T · V_T / V_A) × (a / b)",
        "latex": [
          "a\\,\\text{A} + b\\,\\text{T} \\rightarrow \\text{products} \\implies \\frac{n_{\\text{A}}}{a} = \\frac{n_{\\text{T}}}{b}",
          "M_{\\text{A}} = \\frac{M_{\\text{T}} V_{\\text{T}}}{V_{\\text{A}}} \\times \\frac{a}{b}"
        ],
        "note": "仅当 a = b（如 HCl + NaOH 为 1:1）时才退化为 M_A V_A = M_T V_T。遇到二元酸 H₂SO₄ + 2 NaOH（a/b = 1/2）或氧化还原滴定 5 Fe²⁺(待测 A) + MnO₄⁻(滴定剂 T)（a/b = 5/1）时，必须严守配平比！"
      },
      {
        "label": "滴定管真实滴入体积 · Delivered Titrant Volume",
        "expr": "V_delivered = V_final − V_initial (read to ±0.01 mL)",
        "latex": [
          "V_{\\text{delivered}} = V_{\\text{final}} - V_{\\text{initial}} \\quad (\\text{record to } 0.01\\text{ mL})"
        ],
        "note": "切记滴定管 0.00 mL 刻度在最上方、50.00 mL 在最下方，且初始读数不一定归零，计算前务必先用 V_final − V_initial 求净消耗体积。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为何“润洗滴定管用水”致命，而“锥形瓶加水”无影响？（Buret vs. Flask Water Rule）",
        "detail": "待测液（analyte）在移液管准确移入锥形瓶的那一刻，其绝对摩尔数 n_analyte 已完全锁定；向锥形瓶额外加蒸馏水（或用蒸馏水润洗锥形瓶壁）仅稀释浓度而不改变 n_analyte，因此达到当量点所需的 V_titrant 丝毫不变！相反，若用蒸馏水润洗滴定管却未用滴定剂润洗，管内残留水膜会稀释滴定剂，使其真实浓度低于标签标称值 M_T，于是必须滴入更多 V_titrant 才能中和同样的待测物，代入公式后导致算出的 [Analyte] 偏高。"
      },
      {
        "title": "2. 滴定尖端气泡与过滴终点的误差传递链（Error Propagation Chain）",
        "detail": "误差分析铁律：始终顺着公式 M_A = (M_T · V_T / V_A) × (a/b) 追踪。若滴定前尖端存有气泡并在滴定中途排出，气泡所占空间会被误计入 V_final − V_initial，使记录的 V_T 偏大 → 算出的 M_A 偏高；若越过浅粉红终点滴成深品红（overshoot），同样导致 V_T 偏大 → 算出的 M_A 偏高。"
      },
      {
        "title": "3. 氧化还原滴定的“自指示”化学原理（Self-Indicating Permanganate Titration）",
        "detail": "在酸性溶液中，MnO₄⁻ 呈浓烈深紫色，而还原产物 Mn²⁺ 几乎无色。滴定过程中每滴入一滴 KMnO₄ 都会迅速与过量 Fe²⁺ 反应褪色；当最后一丁点 Fe²⁺ 耗尽（当量点），多滴入的一小滴过量 MnO₄⁻ 立即使整瓶溶液维持淡淡的粉红色超过 30 秒，精准标示滴定终点。"
      }
    ],
    "diagram": {
      "type": "chem-titration-setup",
      "badge": "AP Chemistry CED 标准图解 · Titration Apparatus & Error Logic",
      "title": "Titration Setup, Stoichiometry & Lab Error Analysis · 滴定装置、计量与高频误差分析",
      "axes": "左栏（滴定管 Titrant）→ 中栏（锥形瓶 Analyte 与当量点/终点）→ 右栏（非 1:1 核心计算）+ 底部误差法则",
      "steps": [
        "1. 读滴定管（Buret）：平视凹液面最低点记录至 0.01 mL，先求 V_delivered = V_final − V_initial。",
        "2. 核对锥形瓶与方程式：用 n_titrant = M_T × V_delivered 乘以配平摩尔比 (a/b) 得 n_analyte，严防盲套 M₁V₁ = M₂V₂。",
        "3. 判误差方向：水洗滴定管、尖端气泡排出或过滴终点均使记录 V_titrant 偏大 → 计算 [Analyte] 偏高；向锥形瓶加蒸馏水不改 n_analyte → 无影响。"
      ],
      "caption": "滴定拿满分口诀：读数留两位、减初读、看系数比；滴定管碰水算偏高，锥形瓶加水零影响！"
    },
    "apply": "先求净滴定体积，再按配平摩尔比求待测物摩尔数，误差题一律紧扣 V_titrant 变化链。",
    "applySteps": [
      "Step 1：从滴定数据表中计算真实滴入体积 V_delivered = V_final − V_initial，并转换为升（L）。",
      "Step 2：计算滴入滴定剂的摩尔数 n_titrant = M_titrant × V_delivered(L)。",
      "Step 3：根据配平化学方程式的精确摩尔比，将 n_titrant 转化为 n_analyte，再除以初始待测液体积 V_analyte(L) 求未知浓度（或用样品质量 ÷ n_analyte 求未知摩尔质量）。",
      "Step 4：遇到误差分析题，先判断该操作让记录值 V_titrant 偏大、偏小还是不变，再沿分子/分母推导最终计算结果的方向。"
    ]
  },
  "chemistry:4.7": {
    "rule": "Check oxidation numbers first—any change proves redox (including every reaction with a free element); if all oxidation numbers stay constant, proton transfer defines acid-base and insoluble solid formation from solutions defines precipitation（分类先查氧化数：凡有价态升降必为氧化还原，含单质参与必属此类；价态不变时，传质子 H⁺ 为酸碱、液相析固体为沉淀）。",
    "formulas": [
      {
        "label": "三大核心反应类型诊断对照 · Three Core AP Reaction Signatures",
        "expr": "Precipitation: Ag⁺ + Cl⁻ → AgCl(s) ｜ Acid-Base: HF + OH⁻ → F⁻ + H₂O ｜ Redox: Zn + 2 H⁺ → Zn²⁺ + H₂",
        "latex": [
          "\\text{Precipitation: } \\mathrm{Ag}^+\\text{(aq)} + \\mathrm{Cl}^-\\text{(aq)} \\rightarrow \\mathrm{AgCl}\\text{(s)} \\quad (\\Delta \\text{ox. no.} = 0)",
          "\\text{Acid-Base: } \\mathrm{HF}\\text{(aq)} + \\mathrm{OH}^-\\text{(aq)} \\rightarrow \\mathrm{F}^-\\text{(aq)} + \\mathrm{H}_2\\text{O}\\text{(l)} \\quad (\\mathrm{H}^+\\text{ transfer})",
          "\\text{Redox: } \\mathrm{Zn}\\text{(s)} + 2\\mathrm{H}^+\\text{(aq)} \\rightarrow \\mathrm{Zn}^{2+}\\text{(aq)} + \\mathrm{H}_2\\text{(g)} \\quad (e^-\\text{ transfer})"
        ],
        "note": "超级秒杀判据：只要反应方程式中出现“单质（氧化数 = 0）变化合物”或“化合物变单质”，该反应 100% 是氧化还原反应！双置换反应（复分解）永远不是氧化还原反应。"
      },
      {
        "label": "歧化反应与非 Redox 分解对比 · Disproportionation vs. Non-Redox Decomposition",
        "expr": "Redox: 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g) (O: −1 → −2, 0) ｜ Non-Redox: CaCO₃(s) → CaO(s) + CO₂(g)",
        "latex": [
          "2\\mathrm{H}_2\\mathrm{O}_2\\text{(aq)} \\rightarrow 2\\mathrm{H}_2\\mathrm{O}\\text{(l)} + \\mathrm{O}_2\\text{(g)} \\quad (\\mathrm{O}: -1 \\rightarrow -2 \\text{ and } 0,\\ \\text{Redox})",
          "\\mathrm{CaCO}_3\\text{(s)} \\rightarrow \\mathrm{CaO}\\text{(s)} + \\mathrm{CO}_2\\text{(g)} \\quad (\\mathrm{Ca}=+2,\\ \\mathrm{C}=+4,\\ \\mathrm{O}=-2,\\ \\text{Not Redox})"
        ],
        "note": "同为“分解反应”，双氧水分解有单质 O₂ 生成且氧从 −1 歧化为 −2 和 0，是典型 Redox；而碳酸钙分解前后 Ca(+2)、C(+4)、O(−2) 纹丝不动，绝不是 Redox！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 金属遇酸为何是氧化还原而非酸碱反应？（Metal + Acid Trap）",
        "detail": "学生看到 Mg(s) + 2 HCl(aq) → MgCl₂(aq) + H₂(g) 里有强酸 HCl，常本能误选“酸碱反应”。但在微观机理上，Mg 并非质子受体，而是电子给体：Mg 将 2 个电子交给 2 个 H⁺ 生成 H₂(g)（Mg: 0 → +2，H: +1 → 0），因此这毫无疑问属于氧化还原反应。"
      },
      {
        "title": "2. 沉淀反应与酸碱反应的微观共性（Zero Oxidation-Number Change）",
        "detail": "沉淀反应靠异性水合离子之间克服水合能直接结成强静电晶格（如 Ba²⁺ + SO₄²⁻ → BaSO₄(s)），酸碱反应靠碱的孤对电子捕获酸给出的裸质子 H⁺（如 NH₃ + H⁺ → NH₄⁺）。两者都只改变静电/配位结合方式，绝不改变任何原子的氧化数。"
      },
      {
        "title": "3. 利用沉淀矩阵和 SNAP 规则反推未知离子（Qualitative Ion Deduction）",
        "detail": "在 AP 定性分析题中，常将未知清液分别与含 Na⁺ 的各种阴离子试剂（NaCl、Na₂SO₄、Na₂CO₃、NaNO₃）混合。由于 Na⁺ 和 NO₃⁻ 按 SNAP 规则永远不沉淀，任何浑浊都只能来自“未知阳离子 + 试剂阴离子”，通过比对常见难溶卤化物（Ag⁺/Pb²⁺）、硫酸盐（Ba²⁺/Pb²⁺）和碳酸盐即可精准锁定未知离子。"
      }
    ],
    "diagram": {
      "type": "chem-rxn-classes",
      "badge": "AP Chemistry CED 标准图解 · 3 Core Reaction Classes",
      "title": "Three Core AP Chemistry Reaction Classes · 沉淀、酸碱与氧化还原反应速查图",
      "axes": "三栏并列（沉淀无变价、酸碱传 H⁺、氧化还原传 e⁻ 变价）+ 底部单质速断法则",
      "steps": [
        "1. 第一步查单质与氧化数：只要有单质参与生成化合物（或反向生成单质）或任意元素价态升降，立刻归类为 Redox。",
        "2. 第二步查 H⁺ 转移：价态不变且存在酸向碱转移质子（H⁺）生成共轭酸碱对或水，归类为 Acid-Base。",
        "3. 第三步查固态析出：价态不变且两种水溶液离子结合生成难溶固体 (s)，归类为 Precipitation。"
      ],
      "caption": "最快诊断铁律：单质变化合物（或化合物变单质）= 100% Redox；双置换（沉淀与酸碱中和）= 0% Redox！"
    },
    "apply": "先查氧化数判 Redox，再查 H⁺ 转移判酸碱，最后查液相析固判沉淀。",
    "applySteps": [
      "Step 1：快速扫视方程式是否含有自由单质（如 O₂、H₂、Zn、Cl₂）或变价元素；若氧化数发生改变，直接判定为氧化还原反应。",
      "Step 2：若所有元素氧化数全程不变，检查是否有一物种失去 H⁺、另一物种得到 H⁺；若是，则判定为酸碱反应。",
      "Step 3：若氧化数不变且两种澄清离子溶液混合产生难溶固体 (s)，则判定为沉淀反应。",
      "Step 4：面对定性沉淀矩阵题，先用 SNAP 规则剔除 Na⁺、K⁺、NH₄⁺、NO₃⁻，再逐一匹配每个试剂的沉淀/不沉淀现象。"
    ]
  },
  "chemistry:4.8": {
    "rule": "A Brønsted-Lowry acid donates H⁺ to become its conjugate base while a base accepts H⁺ to become its conjugate acid, and every conjugate pair must differ by exactly one H⁺—never two（布朗斯特酸失 H⁺ 变共轭碱、碱得 H⁺ 变共轭酸，每组共轭酸碱对必须精确且仅相差一个 H⁺，绝不能相差两个）。",
    "formulas": [
      {
        "label": "布朗斯特-劳里质子转移通式 · General Brønsted-Lowry Proton Transfer",
        "expr": "HA(aq) + B(aq) ⇌ A⁻(aq) + HB⁺(aq) ｜ Conjugate Pairs: HA / A⁻ and HB⁺ / B",
        "latex": [
          "\\mathrm{HA}\\text{(aq)} + \\mathrm{B}\\text{(aq)} \\rightleftharpoons \\mathrm{A}^-\\text{(aq)} + \\mathrm{HB}^+\\text{(aq)}",
          "\\text{Pairs: } \\mathrm{HA} / \\mathrm{A}^- \\quad \\text{and} \\quad \\mathrm{HB}^+ / \\mathrm{B} \\quad (\\Delta = \\text{exactly } 1\\,\\mathrm{H}^+)"
        ],
        "note": "写共轭碱 = 减 1 个 H、电荷减 1（如 H₂PO₄⁻ → HPO₄²⁻）；写共轭酸 = 加 1 个 H、电荷加 1（如 CO₃²⁻ → HCO₃⁻）。"
      },
      {
        "label": "两性水分子的双重角色 · Amphiprotic Behavior of Water",
        "expr": "H₂O(l) + NH₃(aq) ⇌ OH⁻(aq) + NH₄⁺(aq) ｜ H₂O(l) + HF(aq) ⇌ H₃O⁺(aq) + F⁻(aq)",
        "latex": [
          "\\mathrm{H}_2\\mathrm{O}\\text{(l)} + \\mathrm{NH}_3\\text{(aq)} \\rightleftharpoons \\mathrm{OH}^-\\text{(aq)} + \\mathrm{NH}_4^+\\text{(aq)} \\quad (\\mathrm{H}_2\\mathrm{O} = \\text{acid})",
          "\\mathrm{H}_2\\mathrm{O}\\text{(l)} + \\mathrm{HF}\\text{(aq)} \\rightleftharpoons \\mathrm{H}_3\\mathrm{O}^+\\text{(aq)} + \\mathrm{F}^-\\text{(aq)} \\quad (\\mathrm{H}_2\\mathrm{O} = \\text{base})"
        ],
        "note": "水遇到碱（NH₃）时给出 H⁺ 充当酸（共轭碱 OH⁻）；遇到酸（HF）时接受 H⁺ 充当碱（共轭酸 H₃O⁺）。注意：H₃O⁺ 与 OH⁻ 相差两个 H⁺，它们绝不是共轭酸碱对！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 质子转移的孤对电子机理（Lone-Pair Proton Capture）",
        "detail": "裸质子 H⁺ 没有任何电子，不能独立漂浮。在 Brønsted-Lowry 反应中，碱分子/离子（如 NH₃ 的 N、OH⁻ 或 H₂O 的 O）用一对未共用孤对电子与酸上的 H 形成新配位共价键，同时原先的 H–A 成键电子对完全归还给 A，使 A 带负电（或电荷降低 1 单位）变为共轭碱 A⁻。"
      },
      {
        "title": "2. 多元酸阶梯共轭链（Stepwise Polyprotic Conjugates）",
        "detail": "对于三元酸 H₃PO₄，去质子化分三步逐级进行：H₃PO₄ ⇌ H₂PO₄⁻ ⇌ HPO₄²⁻ ⇌ PO₄³⁻。只有相邻两阶（相差 1 个 H⁺）才构成共轭酸碱对，如 H₂PO₄⁻ / HPO₄²⁻；跨阶组合（如 H₃PO₄ / HPO₄²⁻ 或 H₃PO₄ / PO₄³⁻）相差 2 或 3 个质子，绝非共轭对。"
      },
      {
        "title": "3. 两性物种的角色切换机理（Amphiprotic Role Switching）",
        "detail": "两性物种（如 HCO₃⁻、H₂PO₄⁻、H₂O）在结构上既带有可离解的 O–H 键（可给 H⁺），又在氧原子上携带孤对电子（可接 H⁺）。因此遇到更强碱（OH⁻）时它充当酸失去质子；遇到更强酸（H₃O⁺）时它充当碱捕获质子。"
      }
    ],
    "diagram": {
      "type": "chem-bronsted-lowry",
      "badge": "AP Chemistry CED 标准图解 · Brønsted-Lowry Conjugate Pairs",
      "title": "Brønsted-Lowry Proton Transfer & Conjugate Acid-Base Pairs · 质子转移与共轭酸碱对",
      "axes": "上行反应式（HA + B ⇌ A⁻ + HB⁺）与虚线弧线连接两组共轭对 + 下行共轭与两性核心法则",
      "steps": [
        "1. 追踪 H⁺ 流向：比较左右两侧相似化学式，失去 1 个 H⁺ 的反应物是酸（HA），其对应产物（A⁻）为共轭碱。",
        "2. 锁定受质子方：得到 1 个 H⁺ 的反应物是碱（B），其对应产物（HB⁺）为共轭酸。",
        "3. 执行“±1 H⁺ 校验”：确认弧线相连的两个物种恰好差 1 个 H 原子且电荷差 +1，并能迅速识别两性物种（H₂O、HCO₃⁻ 等）。"
      ],
      "caption": "AP 高频防坑铁律：共轭酸碱对必须且只能相差 1 个 H⁺（如 H₃O⁺ / H₂O 与 H₂O / OH⁻ 各自是共轭对，但 H₃O⁺ / OH⁻ 差 2 个 H⁺ 绝不是共轭对！）。"
    },
    "apply": "紧盯 H⁺ 增减与电荷 ±1 变化，一步配对共轭酸碱并严防“差 2 个 H⁺”陷阱。",
    "applySteps": [
      "Step 1：将反应物与结构最接近的生成物两两配对（如 H₂PO₄⁻ 对 HPO₄²⁻，CO₃²⁻ 对 HCO₃⁻）。",
      "Step 2：比较每组左右物种的 H 原子数和净电荷：反应物比产物多 1 个 H⁺ → 反应物为酸、产物为共轭碱；反应物比产物少 1 个 H⁺ → 反应物为碱、产物为共轭酸。",
      "Step 3：核查“精确相差 1 个 H⁺”法则——任何相差 2 个 H⁺（如 H₃O⁺ / OH⁻、H₂SO₄ / SO₄²⁻）或同在等号一侧的组合立即排除。",
      "Step 4：若题目要求证明某物种具有两性（amphiprotic），写出它分别与 OH⁻（作酸）和 H₃O⁺（作碱）发生质子转移的两个配平方程式。"
    ]
  },
  "chemistry:4.9": {
    "rule": "Oxidation loses electrons (oxidation number rises) while reduction gains electrons (oxidation number falls), and every balanced redox equation must equalize electrons lost and gained so that both atoms and net electric charge conserve（失电子氧化价态升、得电子还原价态降；配平氧化还原必使失得电子数相等，确保原子与净电荷双守恒）。",
    "formulas": [
      {
        "label": "氧化数代数和规则 · Oxidation Number Sum Rule",
        "expr": "Σ (atom count × oxidation number) = overall charge",
        "latex": [
          "\\sum (\\text{atom count} \\times \\text{oxidation number}) = \\text{overall charge}"
        ],
        "note": "示例：Cr₂O₇²⁻ 中 2x + 7(−2) = −2 ⇒ x = +6；H₂O₂ 为过氧化物，H = +1 故 2(+1) + 2y = 0 ⇒ O 为 −1！"
      },
      {
        "label": "酸性半反应配平范例 · Acidic Half-Reaction Balancing Benchmark",
        "expr": "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O ｜ 5 Fe²⁺ → 5 Fe³⁺ + 5 e⁻",
        "latex": [
          "\\text{Red: } \\mathrm{MnO}_4^-\\text{(aq)} + 8\\mathrm{H}^+\\text{(aq)} + 5e^- \\rightarrow \\mathrm{Mn}^{2+}\\text{(aq)} + 4\\mathrm{H}_2\\mathrm{O}\\text{(l)}",
          "\\text{Ox: } 5\\mathrm{Fe}^{2+}\\text{(aq)} \\rightarrow 5\\mathrm{Fe}^{3+}\\text{(aq)} + 5e^-",
          "\\mathrm{MnO}_4^-\\text{(aq)} + 5\\mathrm{Fe}^{2+}\\text{(aq)} + 8\\mathrm{H}^+\\text{(aq)} \\rightarrow \\mathrm{Mn}^{2+}\\text{(aq)} + 5\\mathrm{Fe}^{3+}\\text{(aq)} + 4\\mathrm{H}_2\\mathrm{O}\\text{(l)}"
        ],
        "note": "电子绝不可出现在最终合并的总方程式中！AP 考纲明确要求掌握酸性与中性介质半反应配平，不要求死记碱性溶液换算步骤。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 酸性半反应五步配平法（5-Step Acidic Half-Reaction Protocol）",
        "detail": "① 将反应拆为氧化与还原两个半反应；② 先配平除 O 和 H 以外的主元素（如 Cr₂O₇²⁻ → 2 Cr³⁺）；③ 缺几个 O 就在对侧加几个 H₂O，随后缺几个 H 就在对侧加几个 H⁺；④ 向电荷“更正（更大）”的一侧加电子 e⁻ 使两侧电荷相等；⑤ 找最小公倍数将两半反应电子数拉齐后相加，消去全部 e⁻ 及重复的 H⁺/H₂O。"
      },
      {
        "title": "2. 为什么“原子配平 ≠ 氧化还原配平”？（Atom-Balanced but Charge-Broken Trap）",
        "detail": "许多氧化还原式子单靠肉眼看原子数似乎已经配平（例如 Cu + NO₃⁻ + 4 H⁺ → Cu²⁺ + NO + 2 H₂O 左侧与右侧均为 1 Cu、1 N、3 O、4 H），但一算电荷立刻露馅：左侧净电荷为 0 − 1 + 4 = +3，右侧为 +2，相差 1 个电子！只有把 Cu(失 2e⁻) 乘 3、NO₃⁻(得 3e⁻) 乘 2 拉齐至 6e⁻，电荷才会双侧守恒为 +6。"
      },
      {
        "title": "3. 过氧化氢的双重身份：何时作还原剂？（Peroxide Oxidation State Exception）",
        "detail": "H₂O₂ 中的氧处于中间价态 −1，既可降至 −2（作氧化剂）也可升至 0 生成 O₂(g)（作还原剂）。当 H₂O₂ 遇到强氧化剂如酸性 MnO₄⁻（Mn 为 +7）时，Mn 被还原为 Mn²⁺(+2)，而 H₂O₂ 中的 O(−1) 被氧化为 O₂(0)，因此 H₂O₂ 是被氧化的还原剂！"
      }
    ],
    "diagram": {
      "type": "chem-redox-oxidation",
      "badge": "AP Chemistry CED 标准图解 · OIL RIG & Acidic Half-Reactions",
      "title": "OIL RIG, Oxidation Number Rules & Acidic Half-Reaction Balancing · 氧化还原规则与五步配平",
      "axes": "左上（OIL RIG 氧化/还原与剂型对应）+ 右上（氧化数优先级规则）+ 底部（酸性半反应五步清单）",
      "steps": [
        "1. 查右上框算氧化数：按“单质 0、F −1、碱金属 +1、O −2（过氧 −1）、H +1（氢化物 −1）”算出各元素价态。",
        "2. 查左上框定氧化/还原：价态升 = 失电子 = 氧化 = 还原剂；价态降 = 得电子 = 还原 = 氧化剂。",
        "3. 按底框五步配平：拆半反应 → 平非 O/H → 用 H₂O 平 O → 用 H⁺ 平 H → 加 e⁻ 平电荷 → 拉齐电子相加消元。"
      ],
      "caption": "终极防错检验：总方程式里绝不能残留 e⁻，且“左总电荷 = 右总电荷”是识别氧化还原假配平选项的照妖镜！"
    },
    "apply": "先定氧化数判剂型，再按酸性五步法拉齐电子，最后用净电荷守恒一秒验算。",
    "applySteps": [
      "Step 1：先为反应物与产物中每个原子标出氧化数（警惕过氧化物 H₂O₂ 中 O = −1），确定被氧化与被还原的物种。",
      "Step 2：写出氧化与还原两个半反应，严格按“非 O/H 原子 → O (H₂O) → H (H⁺) → 电荷 (e⁻)”顺序分别配平。",
      "Step 3：取两半反应电子数的最小公倍数，分别乘以相应系数使失去的 e⁻ 等于获得的 e⁻。",
      "Step 4：将两半反应相加并消去所有 e⁻ 与两侧共同项，最后同时复核所有元素原子数与净电荷是否双侧完全相等。"
    ]
  },
  "chemistry:5.1": {
    "rule": "For aA + bB → cC + dD, the general reaction rate is always positive: Rate = −(1/a)(Δ[A]/Δt) = −(1/b)(Δ[B]/Δt) = +(1/c)(Δ[C]/Δt) = +(1/d)(Δ[D]/Δt), so rates of appearance and disappearance scale directly with stoichiometric coefficients（反应速率恒取正值，各物种消耗/生成速率之比等于其配平化学计量数之比）。",
    "formulas": [
      {
        "label": "统一反应速率与计量数关系 (Stoichiometric Rate Definition)",
        "expr": "Rate = -(1/a)(Δ[A]/Δt) = -(1/b)(Δ[B]/Δt) = +(1/c)(Δ[C]/Δt) = +(1/d)(Δ[D]/Δt)",
        "latex": [
          "a\\mathrm{A} + b\\mathrm{B} \\rightarrow c\\mathrm{C} + d\\mathrm{D}",
          "\\text{Rate} = -\\frac{1}{a}\\frac{\\Delta[\\mathrm{A}]}{\\Delta t} = -\\frac{1}{b}\\frac{\\Delta[\\mathrm{B}]}{\\Delta t} = +\\frac{1}{c}\\frac{\\Delta[\\mathrm{C}]}{\\Delta t} = +\\frac{1}{d}\\frac{\\Delta[\\mathrm{D}]}{\\Delta t}"
        ],
        "note": "反应物浓度随时间减小，故 \\(\\Delta[\\mathrm{A}] < 0\\)，前加负号保证整体 Rate > 0。若题目问“某物种的消耗速率（rate of disappearance）”或“生成速率（rate of appearance）”，均答正值且不除以该物种系数，但换算到另一物种时必须乘以目标/已知的计量数比。"
      },
      {
        "label": "物种间速率直接换算式 (Inter-Species Rate Conversion)",
        "expr": "Rate_appearance(C) = (c / a) × Rate_disappearance(A)",
        "latex": [
          "\\frac{\\Delta[\\mathrm{C}]}{\\Delta t} = \\frac{c}{a}\\left(-\\frac{\\Delta[\\mathrm{A}]}{\\Delta t}\\right)"
        ],
        "note": "AP 选择题高频考法：给出反应物 A 在区间 \\(\\Delta t\\) 内的浓度变化，求生成物 C 的生成速率。务必先求 \\(-\\Delta[\\mathrm{A}]/\\Delta t\\)，再乘以 \\(c/a\\)。"
      },
      {
        "label": "比尔-朗伯定律与速率监测 (Beer-Lambert Law for Kinetics)",
        "expr": "A = εbc  =>  Δ[X]/Δt = (1 / εb) × (ΔA / Δt)",
        "latex": [
          "A = \\varepsilon b c \\quad \\Longrightarrow \\quad \\frac{\\Delta[\\mathrm{X}]}{\\Delta t} = \\frac{1}{\\varepsilon b}\\frac{\\Delta A}{\\Delta t}"
        ],
        "note": "AP Chemistry Equation Sheet 已给出 \\(A = \\varepsilon b c\\)。在恒定波长与比色皿光程下，吸光度 \\(A\\) 与有色物质浓度 \\(c\\) 成正比；计算速率时切勿把 \\(\\Delta A/\\Delta t\\) 直接当成 \\(\\Delta c/\\Delta t\\)，必须先除以 \\(\\varepsilon b\\)。"
      }
    ],
    "mechanisms": [
      {
        "title": "计量数与微粒消费/生成同步机制 (Stoichiometric Coupling)",
        "detail": "化学方程式的系数直接代表每一次微观反应事件中消失与诞生的分子个数比。例如在 2 N₂O₅(g) → 4 NO₂(g) + O₂(g) 中，每消耗 2 个 N₂O₅ 分子，就会同时生成 4 个 NO₂ 分子和 1 个 O₂ 分子，因此 NO₂ 的生成速率永远是 N₂O₅ 消耗速率的 2 倍，是 O₂ 生成速率的 4 倍。"
      },
      {
        "title": "速率随时间递减的微观原因 (Rate Decay Over Time)",
        "detail": "对于大多数反应（非零级反应），随着反应进行，反应物浓度 [R] 不断降低，单位体积内反应物粒子数变少，单位时间内的有效碰撞频率下降，因此 [R]–t 曲线的切线斜率由陡变缓，瞬时速率持续减小，直至反应物耗尽或达到化学平衡。"
      },
      {
        "title": "实验条件对碰撞频率与有效碰撞的影响 (Macroscopic Experimental Parameters)",
        "detail": "提高反应物浓度（或气体分压）和增大固体表面积（粉碎成粉末）通过增加单位时间内的碰撞次数来加快反应速率；升高温度同时增加碰撞频率并大幅提高能量高于活化能的分子比例；加入催化剂则提供更低活化能的新机理。这些因素均只改变动力学快慢，不改变由限量反应物决定的化学计量总产量。"
      }
    ],
    "diagram": {
      "type": "chem-rate-stoich",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "浓度-时间曲线与化学计量速率关系 (Concentration vs. Time & Stoichiometric Rates)",
      "axes": "横轴：Time t (s)；纵轴：Concentration [X] (M)；反应物曲线单调下降（切线斜率 < 0），生成物曲线单调上升（切线斜率 > 0）",
      "steps": [
        "1. 辨认曲线归属：从零上升的是生成物，从初浓度下降的是反应物；比较相同时间段内纵坐标变化量 |Δ[X]| 的比值，即可直接读出配平计量数之比。",
        "2. 区分平均与瞬时速率：取两点连线（割线）斜率绝对值求区间平均速率；取某一点切线斜率求该时刻瞬时速率，t = 0 处切线最陡（初始速率最大）。",
        "3. 按计量数换算目标物种：先求出已知物种的 |Δ[X]/Δt|，再乘以（目标物种系数 ÷ 已知物种系数），并注意核对题目问的是特定物种速率还是归一化总反应速率。"
      ],
      "caption": "同一反应中各物种曲线的斜率严格受配平系数锁定；反应速率随反应物消耗而逐渐变缓，但任何时刻各物种的瞬时速率比始终等于计量数之比。"
    },
    "apply": "解题时先明确“问的是整体反应速率 Rate 还是某一物种的消耗/生成速率”，再严格执行单位换算与计量数比例。",
    "applySteps": [
      "步骤 1（区分速率对象）：圈出题干关键词——rate of reaction（除以系数）、rate of disappearance of A（−Δ[A]/Δt，正值）还是 rate of appearance of B（+Δ[B]/Δt，正值）。",
      "步骤 2（检查仪器信号换算）：若表格给出的是吸光度 A、总压 P 或质量 m，先用 A = εbc 或理想气体/计量关系转换成浓度 [X] 或摩尔数，再除以时间间隔 Δt = t₂ − t₁（注意不是除以 t₂！）。",
      "步骤 3（代入计量数比值）：用目标物种系数除以已知物种系数，核对“系数大的物种速率更大”的常识（例如 4 NO₂ 的生成速率一定大于 2 N₂O₅ 的消耗速率）。",
      "步骤 4（实验条件定性题 FRQ 规范）：解释表面积/浓度/温度对速率的影响时，务必用微粒碰撞语言（collision frequency / fraction of collisions with E ≥ Eₐ）作答，并明确速率（kinetics）与总产量（stoichiometry/limiting reactant）相互独立。"
    ]
  },
  "chemistry:5.2": {
    "rule": "Reaction orders must be derived strictly from experimental data—never from overall balanced coefficients; the units of k follow M^(1 − overall order)·s⁻¹, and k remains constant whenever temperature is unchanged（反应级数唯实验论、绝不照搬总方程式系数；k 的单位恒为 M^(1−总级数)·s⁻¹，恒温下不随浓度变化）。",
    "formulas": [
      {
        "label": "微分速率方程通式 (General Differential Rate Law)",
        "expr": "Rate = k [A]^m [B]^n, overall order = m + n",
        "latex": [
          "\\text{Rate} = k[\\mathrm{A}]^m[\\mathrm{B}]^n, \\quad \\text{overall order} = m + n"
        ],
        "note": "当某反应物为 0 级（m = 0）时，[A]⁰ = 1，该反应物不出现在最终速率方程中，改变其浓度对反应速率无影响。"
      },
      {
        "label": "初始速率比值法 (Ratio Equation for Method of Initial Rates)",
        "expr": "Rate_2 / Rate_1 = ([A]_2 / [A]_1)^m × ([B]_2 / [B]_1)^n",
        "latex": [
          "\\frac{\\text{Rate}_2}{\\text{Rate}_1} = \\left(\\frac{[\\mathrm{A}]_2}{[\\mathrm{A}]_1}\\right)^m \\left(\\frac{[\\mathrm{B}]_2}{[\\mathrm{B}]_1}\\right)^n"
        ],
        "note": "即使找不到“其余反应物全不变”的组别，只要先求出已知级数 m，将任意两组代入该比值通式也能轻松解出未知级数 n！"
      },
      {
        "label": "速率常数 k 的单位通式 (Units of Rate Constant k)",
        "expr": "Units of k = M^(1 - overall order) · time^(-1)",
        "latex": [
          "\\text{Units of } k = \\mathrm{M}^{\\,1 - (m+n)}\\,\\mathrm{s}^{-1}"
        ],
        "note": "AP FRQ 必给单独的 1 分“单位分”！速记表：0 级 → M·s⁻¹；1 级 → s⁻¹；2 级 → M⁻¹·s⁻¹；3 级 → M⁻²·s⁻¹（若时间单位为 min，则把 s⁻¹ 换为 min⁻¹）。"
      }
    ],
    "mechanisms": [
      {
        "title": "为何不能由总方程式系数直接写级数 (Why Overall Stoichiometry Fails)",
        "detail": "大多数化学反应并非一次分子碰撞一步完成，而是由多步基元反应串联而成。总速率取决于最慢的决速步（RDS）及之前的快平衡，总方程式只是各步叠加消元后的净结果，因此总系数与实验级数往往不同（例如出现 0 级反应物）。"
      },
      {
        "title": "0 级、1 级、2 级反应物的浓度响应特征 (Concentration Scaling Signatures)",
        "detail": "保持其他条件不变、将某反应物浓度加倍（×2）时：若速率不变（×1 = 2⁰）为 0 级；若速率加倍（×2 = 2¹）为 1 级；若速率变为 4 倍（×4 = 2²）为 2 级。同理，浓度变为 3 倍时，0/1/2 级分别对应速率 ×1、×3、×9。"
      },
      {
        "title": "速率常数 k 与碰撞因子的本质联系 (Physical Meaning of k)",
        "detail": "k 封装了反应体系在特定温度下的固有动力学性质（包括活化能垒 Eₐ、温度 T 与分子空间取向因子）。改变浓度只改变速率方程中 [A]ᵐ[B]ⁿ 的数值，不会改变分子平均动能或活化能，因此恒温下 k 纹丝不动。"
      }
    ],
    "diagram": {
      "type": "chem-rate-law-method",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "初始速率法求解流程图 (Method of Initial Rates Decision Matrix)",
      "axes": "实验对比表（Trials 1–4）：锁定控制变量组 → 计算倍率比 → 求级数 m, n → 回代任一组求 k 及单位",
      "steps": [
        "1. 寻找单变量配对：找出仅 A 变化、其余反应物浓度不变的两组实验，对比倍率 (Rate₂/Rate₁) = ([A]₂/[A]₁)ᵐ 得级数 m。",
        "2. 处理多变量组合：若无法单独固定其他反应物，先把已求出的级数代回完整比值式 (Rate₂/Rate₁) = ([A]₂/[A]₁)ᵐ([B]₂/[B]₁)ⁿ，消元解出剩余级数。",
        "3. 回代计算 k 与单位：将任一组实验数据代入 Rate = k[A]ᵐ[B]ⁿ 求解 k，同时代入量纲 M/s ÷ M^(m+n) 严格写出 k 的单位。"
      ],
      "caption": "初始速率法的核心是“先用比值消去 k 求级数，再选任一实验组回代求 k 并核对量纲 M^(1−总级数)·s⁻¹”。"
    },
    "apply": "先选控制变量组逐一确定级数（警惕 0 级），写出完整速率方程后再代入任一组数据计算 k 并严格检查单位。",
    "applySteps": [
      "步骤 1（逐项求解级数）：在数据表中圈出只有一个物种浓度变化的两组，用大数除以小数算出浓度倍率与速率倍率，立刻读出 0、1 或 2 级。",
      "步骤 2（双变量联动消元）：若某反应物没有纯单变量配对，写出完整比值式并代入已求出的级数（特别注意：0 级物种的倍率恒为 1，直接忽略不计！）。",
      "步骤 3（验算与求 k）：选数字最整洁的一组实验数据求 k = Rate / ([A]ᵐ[B]ⁿ)，最好再用另一组数据口算验证是否得到相同的 k。",
      "步骤 4（锁定 AP 单位得分点）：用 M^(1 − 总级数)·time⁻¹ 写出 k 的单位，FRQ 中绝不可漏写单位或误把 3 级写成 M⁻¹·s⁻¹。"
    ]
  },
  "chemistry:5.3": {
    "rule": "Linearity identifies order instantly: [A] vs. t (slope −k) = 0th order; ln[A] vs. t (slope −k, constant t₁/₂ = 0.693/k) = 1st order; 1/[A] vs. t (slope +k, doubling t₁/₂) = 2nd order（直线定级数：[A]–t 直线 0 级，ln[A]–t 直线 1 级且半衰期恒定，1/[A]–t 正斜率直线 2 级且半衰期翻倍）。",
    "formulas": [
      {
        "label": "零级、一级、二级积分速率方程 (AP Equation Sheet Integrated Rate Laws)",
        "expr": "0th: [A]_t - [A]_0 = -kt | 1st: ln[A]_t - ln[A]_0 = -kt | 2nd: 1/[A]_t - 1/[A]_0 = kt",
        "latex": [
          "0\\text{th order: } [\\mathrm{A}]_t - [\\mathrm{A}]_0 = -kt \\quad (\\text{slope} = -k)",
          "1\\text{st order: } \\ln[\\mathrm{A}]_t - \\ln[\\mathrm{A}]_0 = -kt \\quad (\\text{slope} = -k)",
          "2\\text{nd order: } \\frac{1}{[\\mathrm{A}]_t} - \\frac{1}{[\\mathrm{A}]_0} = kt \\quad (\\text{slope} = +k)"
        ],
        "note": "全部三条均印在 AP Chemistry Equation Sheet 的 Kinetics 板块！注意：仅二级反应直线斜率为正（+k），而速率常数 k 本身永远为正值（k > 0）。"
      },
      {
        "label": "一级反应半衰期公式 (First-Order Half-Life)",
        "expr": "t_(1/2) = 0.693 / k = ln(2) / k",
        "latex": [
          "t_{1/2} = \\frac{0.693}{k} = \\frac{\\ln 2}{k} \\quad (\\text{1st order ONLY, independent of } [\\mathrm{A}]_0)"
        ],
        "note": "AP 公式表仅列出此条半衰期公式（一级专属）！切记不可把 t₁/₂ = 0.693/k 用于 0 级（t₁/₂ = [A]₀/2k，逐次减半）或 2 级（t₁/₂ = 1/(k[A]₀)，逐次翻倍）反应。放射性核素衰变全部遵循一级动力学。"
      },
      {
        "label": "一级反应指数衰减形式 (Exponential Form of First-Order Decay)",
        "expr": "[A]_t = [A]_0 e^(-kt) = [A]_0 (1/2)^(t / t_(1/2))",
        "latex": [
          "[\\mathrm{A}]_t = [\\mathrm{A}]_0 e^{-kt}, \\quad [\\mathrm{A}]_t = [\\mathrm{A}]_0 \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}"
        ],
        "note": "务必使用自然对数 \\(\\ln\\) 与底数 \\(e\\)（切勿按错计算器上的 \\(\\log_{10}\\)！）。若经过整数个半衰期（n 个 t₁/₂），直接连续除以 2 最快最准。"
      }
    ],
    "mechanisms": [
      {
        "title": "为何仅一级反应拥有恒定半衰期 (Why First-Order Half-Life Is Constant)",
        "detail": "在一级反应中，速率 Rate = k[A] 与剩余浓度 [A] 严格成正比：当 [A] 减半时，分子需要消耗的量减半，同时消耗速度也恰好减半，两者相互抵消，因此每次减半所需时间 t₁/₂ = 0.693/k 永远相同。"
      },
      {
        "title": "零级与二级反应的连续半衰期演变规律 (Half-Life Trends for 0th vs. 2nd Order)",
        "detail": "零级反应速率恒定（Rate = k），当剩余浓度减半时，消耗量减半但速度不变，因此下一轮半衰期缩短为前一次的一半；二级反应速率与 [A]² 成正比，当浓度减半时速率骤降为 1/4，消耗一半所需时间反而延长为前一次的 2 倍（t₁/₂ 逐次翻倍）。"
      },
      {
        "title": "吸光度/压强与积分速率图的等价性 (Proportionality to Absorbance or Partial Pressure)",
        "detail": "对气相反应（P = [A]RT）或有色溶液分光光度实验（A = εb[A]），分压 P 与吸光度 A 均与浓度 [A] 成正比。在一级反应中，ln(A) vs t 与 ln[A] vs t 仅仅纵向平移了一个常数 ln(εb)，直线斜率完全一样，均等于 −k！"
      }
    ],
    "diagram": {
      "type": "chem-integrated-orders",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "零级、一级、二级积分直线图对比 (Integrated Rate Law Linear Plots)",
      "axes": "左：[A] vs t（0 级直线，斜率 −k）；中：ln[A] vs t（1 级直线，斜率 −k）；右：1/[A] vs t（2 级直线，斜率 +k）",
      "steps": [
        "1. 寻找唯一线性图：在三张图中，哪一个纵坐标与时间 t 构成直线，就立刻锁定对应反应级数（[A] → 0 级；ln[A] → 1 级；1/[A] → 2 级）。",
        "2. 读取斜率求正值 k：0 级与 1 级图斜率为负（k = −slope > 0）；2 级图斜率为正（k = +slope > 0），绝不可把 k 写成负数！",
        "3. 结合半衰期交叉核验：若数据表直接给出浓度逐次减半的时间点，观察 Δt 变短（0 级）、不变（1 级）还是翻倍（2 级），一秒秒杀选择题。"
      ],
      "caption": "三种积分图形对应三条截然不同的线性化坐标轴与半衰期演化特征：0 级减半、1 级恒定、2 级翻倍。"
    },
    "apply": "先通过“直线纵坐标”或“连续半衰期变化趋势”判定级数，再从 AP 公式表挑选对应积分方程求解，严防 ln/log₁₀ 与正负号失误。",
    "applySteps": [
      "步骤 1（定级数二选一）：有图像看哪张图是直线（[A]/ln[A]/1/[A] vs t）；有时间-浓度表看连续减半时间间隔 Δt 是变短（0 级）、恒定（1 级）还是翻倍（2 级）。",
      "步骤 2（提取正值 k 与单位）：由直线斜率取绝对值得到 k > 0（切忌保留负号！），并按级数附上单位（0 级 M·t⁻¹，1 级 t⁻¹，2 级 M⁻¹·t⁻¹）。",
      "步骤 3（代入对应公式并核对底数）：一级反应计算 [A]ₜ 时务必用自然对数 ln 和 e^(−kt)，严禁混用常用对数 log₁₀；同时确认 k 与 t 的时间单位一致（同为 s 或同为 min）。",
      "步骤 4（合理性估算复查）：算出 [A]ₜ 后，对照半衰期快速检验——若经过不到 1 个半衰期，剩余浓度必然大于 0.5[A]₀；若经过 2 个半衰期，必接近 0.25[A]₀。"
    ]
  },
  "chemistry:5.4": {
    "rule": "ONLY for an elementary reaction do stoichiometric coefficients equal rate-law exponents; if a reaction's experimental rate law differs from its overall stoichiometry, the reaction CANNOT be a single elementary step（唯独基元反应可将系数直接写作速率级数；若实验速率方程与总方程式系数不符，则必为多步反应机理）。",
    "formulas": [
      {
        "label": "三类基元反应分子数与速率方程对照表 (Molecularity → Elementary Rate Law)",
        "expr": "Unimolecular: A → P (Rate = k[A]) | Bimolecular: A+B → P (k[A][B]) or 2A → P (k[A]^2) | Termolecular: A+B+C → P (k[A][B][C])",
        "latex": [
          "\\text{Unimolecular: } \\mathrm{A} \\rightarrow \\text{products} \\implies \\text{Rate} = k[\\mathrm{A}]",
          "\\text{Bimolecular: } 2\\mathrm{A} \\rightarrow \\text{products} \\implies \\text{Rate} = k[\\mathrm{A}]^2; \\quad \\mathrm{A} + \\mathrm{B} \\rightarrow \\text{products} \\implies \\text{Rate} = k[\\mathrm{A}][\\mathrm{B}]",
          "\\text{Termolecular (rare): } 2\\mathrm{A} + \\mathrm{B} \\rightarrow \\text{products} \\implies \\text{Rate} = k[\\mathrm{A}]^2[\\mathrm{B}]"
        ],
        "note": "仅当题干明确标出“elementary reaction / elementary step”时才可直接由系数写速率方程！生成物永远不出现在基元正反应的速率方程中。"
      }
    ],
    "mechanisms": [
      {
        "title": "碰撞频率与基元级数的微观必然性 (Collision Frequency Basis for Exponents)",
        "detail": "对于双分子基元步骤 A + B → 产物，A 与 B 的碰撞次数同时正比于 [A] 与 [B]，故 Rate ∝ [A][B]；对于 2 A → 产物，两个碰撞伙伴都是 A，将 [A] 加倍会使“撞击者”与“被撞者”密度同时加倍，碰撞频率增至 2 × 2 = 4 倍，故必然严格呈现 Rate = k[A]²。"
      },
      {
        "title": "三分子及高阶同时碰撞极罕见的概率机理 (Low Probability of Simultaneous Multi-Body Collisions)",
        "detail": "两个粒子在空间某点相遇已属瞬时事件；要让三个或四个粒子在同一纳秒、同一空间坐标相遇，且同时满足足够动能与正确空间取向，其概率小到几乎为零。因此高计量数总反应（如 2 NO + 2 H₂ → N₂ + 2 H₂O）几乎必然拆解为一系列单分子与双分子基元步骤。"
      },
      {
        "title": "用“单步反证法”诊断多步反应机理 (Diagnosing Multistep Mechanisms)",
        "detail": "比较“假设一步完成时的预测速率方程”与“实验实测速率方程”是强有力的诊断工具：只要两者不一致（如总式 NO₂ + CO → NO + CO₂ 对应单步预测 k[NO₂][CO]，但实测为 k[NO₂]²），就足以在逻辑上彻底否定单步基元反应，证明其必为多步机理。"
      }
    ],
    "diagram": {
      "type": "chem-elementary-mol",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "基元反应分子数与微粒碰撞模型 (Elementary Molecularity & Collision Models)",
      "axes": "左：单分子裂解（1 粒子，1 级）；中：双分子碰撞（2 粒子，2 级，最常见）；右：三分子同时碰撞（3 粒子，3 级，极罕见）",
      "steps": [
        "1. 确认是否为基元步：先看题干是否注明 elementary reaction/step；若是总反应则绝不可直接套用本模型写级数。",
        "2. 数清反应物粒子总数：左侧共 1 个粒子为 unimolecular（1 级），共 2 个粒子为 bimolecular（2 级），共 3 个粒子为 termolecular（3 级）。",
        "3. 直接将反应物系数转为幂次：每个反应物浓度写进速率方程并取其系数为指数（不含生成物）。"
      ],
      "caption": "基元步骤的分子数就是同时发生碰撞的反应物粒子总数；绝大多数真实反应由单分子与双分子基元步骤拼接而成。"
    },
    "apply": "审题先辨认“基元步骤 vs 总反应方程式”：基元步骤按粒子数直接写速率方程；总反应则通过比对实验速率方程与总系数来排除单步机理。",
    "applySteps": [
      "步骤 1（严格区分标签）：看到 elementary step 才允许直接把系数写成指数；看到 overall balanced equation 必须依赖实验数据或机理推导。",
      "步骤 2（判定分子数）：把基元步骤左侧所有反应物的计量数相加（例如 2 NO₂ → 1+1 = 2 为 bimolecular，绝不是因为只有一种化学式就误判为 unimolecular！）。",
      "步骤 3（检查概率合理性）：若某假设的单步反应需要 ≥ 3 个粒子（尤其是 4 个粒子）同时碰撞，立刻指出“多粒子同时以正确取向与足够动能碰撞的概率极低”。",
      "步骤 4（逻辑反证规范）：在 FRQ 中证明某反应“不能一步完成”时，写出“若为单步基元反应，速率方程应为 Rate = k[...]; 但实验测得 Rate = k[...]，两者矛盾，故必为多步机理”。"
    ]
  },
  "chemistry:5.5": {
    "rule": "Raising temperature does NOT lower Eₐ—it shifts and flattens the Maxwell-Boltzmann curve to higher energies, sharply increasing the fraction of collisions with E ≥ Eₐ (and modestly increasing collision frequency), thereby increasing k（升温绝不降低 Eₐ，而是使能量分布右移展宽、让动能 ≥ Eₐ 的碰撞比例剧增并略增碰撞频率，从而增大 k）。",
    "formulas": [
      {
        "label": "阿伦尼乌斯方程定性关系 (Qualitative Arrhenius Relationship — No Calculations Required)",
        "expr": "k = A × e^(-E_a / RT)",
        "latex": [
          "k = A\\,e^{-E_a / (RT)}"
        ],
        "note": "【AP Chemistry CED 考纲排除提示】阿伦尼乌斯方程的定量计算（如两点式求 Eₐ）明确超出 AP 考试范围！但必须掌握其定性结论：A 为指前因子（含碰撞频率与空间取向），e^(−Eₐ/RT) 为能量 ≥ Eₐ 的碰撞比例——T 升高或 Eₐ 降低（加催化剂）均使指数因子大幅增大，从而显著增大 k。"
      },
      {
        "label": "有效碰撞速率概念式 (Conceptual Collision Rate Relation)",
        "expr": "Rate ∝ (Collision Frequency) × (Orientation Factor) × (Fraction with E ≥ E_a)",
        "latex": [
          "\\text{Rate} \\propto (\\text{collision frequency}) \\times (\\text{orientation factor}) \\times (\\text{fraction with } E \\ge E_a)"
        ],
        "note": "增大浓度仅提高第一项（collision frequency），因此 k 不变；升高温度同时提高第一项并剧烈增大第三项（fraction with E ≥ Eₐ），因此 k 显著增大。"
      }
    ],
    "mechanisms": [
      {
        "title": "升高温度如何重塑麦克斯韦-玻尔兹曼分布 (Temperature Effect on Energy Distribution)",
        "detail": "当温度从 T₁ 升至 T₂（T₂ > T₁）时，气体分子平均动能（KE 均值 ∝ T）增大，分布曲线的峰值变低且向右移动，曲线尾部抬高。虽然曲线下总面积（总粒子数）保持不变，但固定竖线 Eₐ 右侧的阴影面积却呈指数级扩大，因此有效碰撞比例与速率常数 k 剧烈上升。"
      },
      {
        "title": "空间取向对成键断键的决定作用 (Orientation Constraint in Bond Rearrangement)",
        "detail": "化学反应需要旧键断裂与新键形成同步发生。例如在 NO + O₃ → NO₂ + O₂ 中，必须由 NO 的氮原子直接撞击 O₃ 的端位氧原子才能形成新 N–O 键；若由 NO 的氧端撞击 O₃，即便碰撞动能远超 Eₐ，分子也只会弹性反弹而不发生反应。"
      },
      {
        "title": "浓度 vs 温度影响速率的微粒本质分化 (Concentration vs. Temperature Contrast)",
        "detail": "恒温下加倍浓度，单位体积分子数翻倍，碰撞频率上升但每个分子的平均动能与 E ≥ Eₐ 的占比完全不变，故 k 保持恒定；恒容恒浓度下升温，虽分子数不变，但速率更快的粒子更频繁相撞、更重要的是超过 Eₐ 阈值的粒子占比剧增，故 k 显著变大。"
      }
    ],
    "diagram": {
      "type": "chem-collision-mb",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "双温度麦克斯韦-玻尔兹曼分布与活化能阈值 (Maxwell-Boltzmann Curves at T₁ < T₂)",
      "axes": "横轴：Kinetic Energy (KE)；纵轴：Fraction of Molecules；竖直虚线：固定阈值 Eₐ；阴影区：KE ≥ Eₐ 的有效能量分子占比",
      "steps": [
        "1. 核对曲线总面积与峰高：T₂ > T₁ 时，高温曲线峰值更矮且更偏右，但两条曲线下方的总面积必须相等（分子总数不变）。",
        "2. 锁定固定竖线 Eₐ：温度改变不会左右移动 Eₐ 竖线（只有加入催化剂才会把 Eₐ 线向左移动！）。",
        "3. 比较 Eₐ 右侧阴影面积：T₂ 曲线在 Eₐ 右侧的面积远大于 T₁，直观说明升温大幅提高了能量达标的碰撞比例。"
      ],
      "caption": "升高温度使分布右移展宽、扩大 Eₐ 右侧阴影面积，但绝不移动 Eₐ 竖线本身；加入催化剂则保持曲线不动而将 Eₐ 竖线左移。"
    },
    "apply": "面对速率变快的微观解释题，必须精准区分三大变量：改浓度/表面积 → 碰撞频率；改温度 → 碰撞频率 + E ≥ Eₐ 比例（主因）；加催化剂 → 新途径降 Eₐ。",
    "applySteps": [
      "步骤 1（严审 FRQ 必杀得分词）：解释温度升高加快反应时，必须明确写出“a greater fraction (or proportion) of collisions have kinetic energy greater than or equal to the activation energy (E ≥ Eₐ)”，只答“分子动得更快、撞得更频”往往丢掉关键分！",
      "步骤 2（划清 Eₐ 边界）：看到选项声称“higher temperature lowers Eₐ”或“higher concentration lowers Eₐ”立刻直接排除——只有催化剂通过提供新机理才改变 Eₐ。",
      "步骤 3（识别取向考点）：当题干指出“绝大部分能量 ≥ Eₐ 的碰撞仍未生成产物”或比较简单原子 vs 庞大复杂分子的反应快慢时，核心考点一定是空间取向（steric orientation）。",
      "步骤 4（区分 Rate 与 k）：判断是否改变速率常数 k——变浓度/压强都不改 k，变温度或加催化剂必改 k。"
    ]
  },
  "chemistry:5.6": {
    "rule": "On any single-step energy profile, Eₐ,fwd = E(TS) − E(R) > 0, Eₐ,rev = E(TS) − E(P) > 0, and ΔH = E(P) − E(R) = Eₐ,fwd − Eₐ,rev; activation energy is always measured from the starting plateau to the peak—never from zero（正逆活化能均从各自平台量到峰顶且恒为正，ΔH = E产物 − E反应物 = Eₐ,正 − Eₐ,逆）。",
    "formulas": [
      {
        "label": "正/逆活化能与反应焓变三元恒等式 (Energy Profile Identities)",
        "expr": "E_(a,fwd) = E_TS - E_R | E_(a,rev) = E_TS - E_P | ΔH = E_P - E_R = E_(a,fwd) - E_(a,rev)",
        "latex": [
          "E_{a,\\text{fwd}} = E_{\\text{TS}} - E_{\\text{R}} > 0, \\quad E_{a,\\text{rev}} = E_{\\text{TS}} - E_{\\text{P}} > 0",
          "\\Delta H = E_{\\text{P}} - E_{\\text{R}} = E_{a,\\text{fwd}} - E_{a,\\text{rev}}"
        ],
        "note": "超级实用的推论：放热反应（\\(\\Delta H < 0\\)）产物更低，故必然 \\(E_{a,\\text{rev}} > E_{a,\\text{fwd}}\\)；吸热反应（\\(\\Delta H > 0\\)）产物更高，故必然 \\(E_{a,\\text{fwd}} > E_{a,\\text{rev}}\\)！"
      }
    ],
    "mechanisms": [
      {
        "title": "碰撞过程中动能与势能的相互转化 (KE ↔ PE Conversion Along the Coordinate)",
        "detail": "当两个高速反应物分子彼此逼近发生有效碰撞时，电子云排斥与旧键拉伸使体系动能转化为势能，沿势能曲线爬坡至最高点（过渡态 [A···B···C]‡）。跨过峰顶后，新键形成释放能量，势能迅速下滑并重新转化为产物分子的动能与热能。"
      },
      {
        "title": "过渡态为何与反应中间体本质不同 (Transition State vs. Intermediate)",
        "detail": "过渡态位于势能曲线的局部极大值（山峰），化学键处于半断半成的瞬间（寿命约 10⁻¹³ s），任何微小扰动都会使其滚落向反应物或产物，绝无法在烧瓶中分离；而反应中间体（见 5.10）位于两个峰之间的局部极小值（山谷），拥有完整化学键与有限寿命。"
      },
      {
        "title": "强放热却在室温下“毫无反应”的动力学屏障 (High Eₐ Kinetic Trapping)",
        "detail": "例如金刚石燃烧（ΔH° = −395 kJ/mol）或纸张在空气中氧化在热力学上极其有利，但断裂共价网状 C–C 键或 O=O 双键需要极高的活化能 Eₐ。室温下几乎没有分子碰撞能翻越此能垒，因此体系处于“动力学稳定（kinetically trapped）”状态。"
      }
    ],
    "diagram": {
      "type": "chem-rxn-energy-profile",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "单步基元反应势能曲线图 (Single-Step Reaction Energy Profile)",
      "axes": "横轴：Reaction Progress（反应进程）；纵轴：Potential Energy (kJ/mol)；标出 Reactants、Transition State、Products、Eₐ,fwd、Eₐ,rev 与 ΔH",
      "steps": [
        "1. 标定三个水平高度：读出起点 Reactants、峰顶 Transition State 与终点 Products 的纵坐标势能数值。",
        "2. 算两段正向与逆向“爬坡高度”：正向活化能 Eₐ,fwd = E(TS) − E(R)；逆向活化能 Eₐ,rev = E(TS) − E(P)（两者都必须是正数！）。",
        "3. 算起点到终点的净落差 ΔH：ΔH = E(P) − E(R)（产物低则 ΔH < 0 放热；产物高则 ΔH > 0 吸热），再用 ΔH = Eₐ,fwd − Eₐ,rev 双重验算。"
      ],
      "caption": "正向活化能是“从反应物爬到峰顶”的高度，逆向活化能是“从产物爬到峰顶”的高度，而 ΔH 仅取决于起点与终点的势能差。"
    },
    "apply": "处理势能图问题一律先在草稿纸上标出反应物、过渡态与产物三个高度，再用“爬坡差算 Eₐ、终点减起点算 ΔH”两把尺子精准锁定答案。",
    "applySteps": [
      "步骤 1（切勿从 0 开始量 Eₐ）：核对反应物平台高度 E(R) 是否不为 0——务必用 E(TS) − E(R)，绝不可把纵坐标读数 E(TS) 直接当作 Eₐ！",
      "步骤 2（画简图核对 ΔH 正负号）：已知 Eₐ,fwd 与 ΔH 求 Eₐ,rev 时，随手画一笔“左高右低（放热）”或“左低右高（吸热）”草图，立刻一眼看出 Eₐ,rev 应该比 Eₐ,fwd 大还是小！",
      "步骤 3（严格核对符号规范）：Eₐ,fwd 和 Eₐ,rev 永远大于 0；ΔH 必须带正负号（放热为 −，吸热为 +）。",
      "步骤 4（区分动力学与热力学问法）：问“为何反应很慢”答高 Eₐ（动力学）；问“释放/吸收多少热量”答 ΔH（热力学），两者互不混淆。"
    ]
  },
  "chemistry:5.7": {
    "rule": "Intermediates are PRODUCED first and CONSUMED later (Product → Reactant); catalysts are CONSUMED first and REGENERATED later (Reactant → Product)—both cancel cleanly when elementary steps are summed to the overall equation（中间体“先生后消”，催化剂“先消后生”，二者在叠加求总方程式时均完全消去）。",
    "formulas": [
      {
        "label": "多步机理叠加法则 (Summing Elementary Steps)",
        "expr": "Step 1 + Step 2 + ... = Overall Balanced Equation",
        "latex": [
          "\\text{Step 1} + \\text{Step 2} + \\cdots = \\text{Overall Balanced Equation}",
          "\\text{Missing Step} = \\text{Overall Equation} - \\sum \\text{Known Steps}"
        ],
        "note": "求未知基元步骤时，把总方程式减去已知步骤（或把已知步骤移项反写再相加），并确保每一类原子数与总电荷在单个基元步中都严格守恒。"
      },
      {
        "label": "中间体 vs 催化剂判别口诀 (Intermediate vs. Catalyst Signature)",
        "expr": "Intermediate: Product (Step i) → Reactant (Step j) | Catalyst: Reactant (Step i) → Product (Step j), i < j",
        "latex": [
          "\\text{Intermediate: } \\text{Product in Step } i \\longrightarrow \\text{Reactant in Step } j \\quad (i < j)",
          "\\text{Catalyst: } \\text{Reactant in Step } i \\longrightarrow \\text{Product in Step } j \\quad (i < j)"
        ],
        "note": "特别注意一种易混情形：若某总反应物在第 1 步消耗 2 分子而在第 2 步生成 1 分子（如 NO₂ 在 2 NO₂ → NO₃ + NO 和 NO₃ + CO → NO₂ + CO₂ 中），它有净消耗，仍是“反应物”而非催化剂！"
      }
    ],
    "mechanisms": [
      {
        "title": "中间体与催化剂的时间先后差异 (Temporal Asymmetry of Intermediates vs. Catalysts)",
        "detail": "两者在总方程式中都会两两消去，极易混淆。区分的关键在于“出场顺序”：催化剂必须在反应开始前就加入烧瓶，因此必然先出现在较早步骤的左侧（反应物），再在较晚步骤的右侧再生；中间体在反应开始时烧瓶里并不存在，必须先由前面步骤生成（出现在右侧），才能在后续步骤中被消耗（出现在左侧）。"
      },
      {
        "title": "部分消去与完全消去的识别机制 (Partial vs. Complete Cancellation)",
        "detail": "并非所有左右两边都出现的物种都是催化剂或中间体！如果某物种在第 1 步左侧出现 2 次、第 2 步右侧仅出现 1 次，叠加后左侧仍净剩 1 个，则该物种仍是净反应物（Reactant）；只有净变化量为零（左右系数完全抵消）的物种才可能是中间体或催化剂。"
      },
      {
        "title": "离子催化机理中的电荷与质量双守恒 (Charge & Mass Conservation in Redox Mechanisms)",
        "detail": "在溶液氧化还原多步机理（如 Mn²⁺ 催化 Ce⁴⁺ 氧化 Tl⁺）中，催化剂通过可逆改变自身氧化态（Mn²⁺ → Mn³⁺ → Mn⁴⁺ → Mn²⁺）把困难的双电子转移拆成多步容易的单电子转移，同时每一步基元反应都严格满足原子守恒与电荷守恒。"
      }
    ],
    "diagram": {
      "type": "chem-mechanism-steps",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "多步反应机理叠加与物种分类图 (Mechanism Summation & Species Classification)",
      "axes": "逐行罗列 Step 1, Step 2, ... → 交叉划线消去物种 → 底部汇合为 Overall Balanced Equation",
      "steps": [
        "1. 寻找左右两侧同时出现的物种：先把所有既在箭头左又在箭头右出现的物种圈出来，核对它们是否完全抵消（净变化 = 0）。",
        "2. 看首次出场位置定身份：首次出现在右侧（先生成、后消耗）= Reaction Intermediate；首次出现在左侧（先消耗、后再生）= Catalyst。",
        "3. 合并剩余项得总方程式：把未消去的左侧物种合并为总反应物，右侧合并为总产物，并复查原子数与总电荷守恒。"
      ],
      "caption": "催化剂与中间体都不出现在总方程式中，但“先消后生”与“先生后消”的出场顺序将二者彻底区分。"
    },
    "apply": "先逐项追踪每个物种在各步左右两侧的出现次序与系数差，再用代数加减法核对总方程式与缺失步骤。",
    "applySteps": [
      "步骤 1（列表统计左右系数）：把所有步骤左端和右端分别相加，任何净系数为 0 的物种都是候选的中间体或催化剂。",
      "步骤 2（按顺序定性）：紧盯每个净系数为 0 的物种第一次出现的位置——第一次在右边即 Intermediate，第一次在左边即 Catalyst。",
      "步骤 3（反推缺失步骤）：已知总方程式与 Step 1 求 Step 2 时，写下 Step 2 = Overall − Step 1（即把 Step 1 反向后与总方程式相加），再核对 Step 1 + Step 2 是否恰好回到总方程式且无多余物种。",
      "步骤 4（FRQ 满分论证）：在简答题解释为何某物种是中间体或催化剂时，必须明确点出步骤编号，例如“I⁻ is a catalyst because it is consumed in Step 1 and regenerated in Step 2; IO⁻ is an intermediate because it is produced in Step 1 and consumed in Step 2”。"
    ]
  },
  "chemistry:5.8": {
    "rule": "If Step 1 is slow (rate-determining), Overall Rate = Rate of Step 1 = k₁[Step 1 reactants]; a valid proposed mechanism must BOTH sum to the overall balanced equation AND reproduce the experimental rate law（若第 1 步为慢决速步，总速率方程即第 1 步基元速率方程；检验合理机理必须同时满足“叠加还原总式”与“导出方程吻合实验”两条硬标准）。",
    "formulas": [
      {
        "label": "第一步为决速步的总速率方程 (Slow First Step Rate Law)",
        "expr": "Step 1 (slow): aA + bB → I  =>  Overall Rate = k_1 [A]^a [B]^b",
        "latex": [
          "\\text{Step 1 (slow, RDS): } a\\mathrm{A} + b\\mathrm{B} \\xrightarrow{k_1} \\mathrm{I} + \\cdots",
          "\\text{Step 2 (fast): } \\mathrm{I} + \\mathrm{C} \\xrightarrow{k_2} \\text{Products}",
          "\\Longrightarrow \\quad \\text{Rate}_{\\text{overall}} = \\text{Rate}_1 = k_1[\\mathrm{A}]^a[\\mathrm{B}]^b"
        ],
        "note": "注意物种 C 虽是总反应物，但只在 Step 2（快步）才进入反应，因此对总速率的级数为 0（[C]⁰ = 1），不出现在最终速率方程中！"
      }
    ],
    "mechanisms": [
      {
        "title": "串联瓶颈模型：为何慢步控制总速率 (Bottleneck Analogy)",
        "detail": "设想两道串联的安检门：第一道门每分钟仅放行 2 人（慢 Step 1），第二道门每分钟可放行 500 人（快 Step 2）。无论第二道门后面怎么加速或增加配合人员（提高只在快步登场的反应物 [C]），最终每分钟离开出口的人数仍严格锁定在第一道门的 2 人/分钟。"
      },
      {
        "title": "为何反应物系数常与实验级数不同 (Origin of Stoichiometry-Order Mismatch)",
        "detail": "对于 2 NO₂(g) + F₂(g) → 2 NO₂F(g)，总方程式中有 2 个 NO₂，但若机理为 Step 1 (slow): NO₂ + F₂ → NO₂F + F 与 Step 2 (fast): NO₂ + F → NO₂F，则决速步仅消耗 1 个 NO₂ 和 1 个 F₂，故实验速率方程为 Rate = k[NO₂][F₂]——第二分子 NO₂ 在慢步之后才迅速反应，不贡献级数！"
      },
      {
        "title": "双重否决筛查机理的逻辑机制 (Two-Prong Mechanism Validation)",
        "detail": "评估任何候补机理必须过两关：第一关看计量守恒（各步相加是否严格等于总配平方程式，且每步质量电荷守恒）；第二关看动力学一致（决速步导出的速率方程是否与实验一致）。两关缺一不可，只要有一关不通过即彻底淘汰。"
      }
    ],
    "diagram": {
      "type": "chem-rds-rate-law",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "第一步为慢决速步的速率方程推导流程 (Slow-First-Step RDS Rate Law Model)",
      "axes": "Step 1 (SLOW 瓶颈，高 Eₐ) → 生成中间体 I → Step 2 (FAST 畅通，低 Eₐ) → 最终产物",
      "steps": [
        "1. 核对计量叠加关：先将所有基元步相加消去中间体与催化剂，确认严格还原题干的总配平方程式。",
        "2. 锁定慢决速步位置：确认标有 “(slow)” 的步骤是否为 Step 1；若为 Step 1，直接用 Step 1 的反应物及其系数写出基元速率方程。",
        "3. 检查物种合法性与实验吻合度：确认所得速率方程中不含中间体（Step 1 只含原始反应物或催化剂），且与实验测得级数逐项吻合。"
      ],
      "caption": "当第一步为最慢瓶颈时，总反应速率完全由第一步决定；仅在慢步之后参与快步的反应物对总速率呈零级。"
    },
    "apply": "评估或推导机理题时，严格执行“一查总式叠加、二找慢步位置、三写基元速率、四核对实验方程”四步闭环。",
    "applySteps": [
      "步骤 1（切勿跳过总式叠加检查！）：AP 选择题最阴险的陷阱是给一个“慢步恰好吻合实验速率方程、但所有步骤加起来根本不等于总方程式”的伪机理，务必先验总式相加！",
      "步骤 2（定位 RDS）：若 Step 1 为 slow，直接取 Step 1 反应物系数写 Rate = k₁[...]; 若 Step 2 为 slow，则进入 Topic 5.9 的快前平衡代换法。",
      "步骤 3（预判浓度变化倍率）：由慢 Step 1 写出速率方程后，务必用“速率方程的指数”而非“总方程式的系数”去算浓度变化引起的速率倍率！",
      "步骤 4（FRQ 精准用语）：论证机理合理性时同时写出两条理由：“(1) The elementary steps sum to the overall balanced equation, and (2) the rate law derived from the slow step matches the experimentally determined rate law.”"
    ]
  },
  "chemistry:5.9": {
    "rule": "Never leave a reaction intermediate in a final rate law! Write Rate = Rate(slow step), equate forward and reverse rates of the preceding fast equilibrium (\\(\\text{Rate}_{\\text{fwd}} = \\text{Rate}_{\\text{rev}}\\)) to solve for [Intermediate], and substitute cleanly to express Rate solely in terms of reactants (and any products/catalysts)（最终速率方程严禁残留中间体：先写慢步速率，再由快前平衡正逆速率相等解出中间体并代入消元）。",
    "formulas": [
      {
        "label": "快前平衡标准代换推导 (Standard Pre-Equilibrium Substitution)",
        "expr": "Step 1 (fast eq): A + B ⇌ I | Step 2 (slow): I + C → P => Rate = (k_2 k_1 / k_-1)[A][B][C]",
        "latex": [
          "\\text{Step 1 (fast, reversible): } \\mathrm{A} + \\mathrm{B} \\underset{k_{-1}}{\\overset{k_1}{\\rightleftharpoons}} \\mathrm{I} \\implies k_1[\\mathrm{A}][\\mathrm{B}] = k_{-1}[\\mathrm{I}] \\implies [\\mathrm{I}] = \\frac{k_1}{k_{-1}}[\\mathrm{A}][\\mathrm{B}]",
          "\\text{Step 2 (slow, RDS): } \\mathrm{I} + \\mathrm{C} \\xrightarrow{k_2} \\mathrm{P} \\implies \\text{Rate} = k_2[\\mathrm{I}][\\mathrm{C}]",
          "\\text{Rate} = \\left(\\frac{k_2 k_1}{k_{-1}}\\right)[\\mathrm{A}][\\mathrm{B}][\\mathrm{C}] = k_{\\text{obs}}[\\mathrm{A}][\\mathrm{B}][\\mathrm{C}]"
        ],
        "note": "该推导完美解释了为何“不含罕见三分子碰撞”的两步双分子机理（如 2 NO ⇌ N₂O₂ 与 N₂O₂ + O₂ → 2 NO₂）也能在实验中呈现 3 级总速率方程 k[NO]²[O₂]！"
      },
      {
        "label": "两大高频变形：产物抑制（负级数）与裂解开方（1/2 级）(Inverse & Fractional Orders)",
        "expr": "O3 ⇌ O2 + O => [O] = K_1 [O3]/[O2] => Rate = k[O3]^2/[O2] | Cl2 ⇌ 2 Cl => [Cl] = K_1^(1/2)[Cl2]^(1/2)",
        "latex": [
          "\\mathrm{O}_3 \\rightleftharpoons \\mathrm{O}_2 + \\mathrm{O} \\implies [\\mathrm{O}] = \\frac{k_1}{k_{-1}}\\frac{[\\mathrm{O}_3]}{[\\mathrm{O}_2]} \\implies \\text{Rate} = k_2[\\mathrm{O}][\\mathrm{O}_3] = k_{\\text{obs}}[\\mathrm{O}_3]^2[\\mathrm{O}_2]^{-1}",
          "\\mathrm{Cl}_2 \\rightleftharpoons 2\\,\\mathrm{Cl} \\implies k_1[\\mathrm{Cl}_2] = k_{-1}[\\mathrm{Cl}]^2 \\implies [\\mathrm{Cl}] = \\left(\\frac{k_1}{k_{-1}}\\right)^{1/2}[\\mathrm{Cl}_2]^{1/2}"
        ],
        "note": "注意裂解步 Cl₂ ⇌ 2 Cl 的逆反应是 2 Cl → Cl₂，所以逆速率为 \\(k_{-1}[\\mathrm{Cl}]^2\\)（平方！），求解 [Cl] 必须两边开平方得到 \\([\\mathrm{Cl}_2]^{1/2}\\)！"
      }
    ],
    "mechanisms": [
      {
        "title": "为何速率方程不能保留中间体 (Why Intermediates Must Be Eliminated)",
        "detail": "中间体（如 N₂O₂、O 原子、Cl 自由基）浓度极低、寿命短暂且无法直接通过天平或配液设定其初始浓度。实验速率方程必须将反应速率表示为化学家可直接测量并操控的物种（原始反应物、催化剂或体系内产物）的函数，否则无法与实验数据比对。"
      },
      {
        "title": "快步可逆建立动态前平衡的微观条件 (Condition for Pre-Equilibrium)",
        "detail": "当 Step 2 非常慢（Eₐ,₂ 很大）而 Step 1 逆反应很快（Eₐ,₋₁ 很小）时，刚生成的中间体 I 绝大多数来不及进入 Step 2 就迅速逆向退回反应物 A + B，因此 Step 1 的正逆反应迅速达成近乎完美的动态平衡（\\(\\text{Rate}_{\\text{fwd},1} \\approx \\text{Rate}_{\\text{rev},1}\\)），使 [I] 始终被锁定在平衡比例 (k₁/k₋₁)[A][B] 上。"
      },
      {
        "title": "勒夏特列原理直观验证快前平衡结果 (Intuitive Check via Le Châtelier)",
        "detail": "在臭氧分解 O₃ ⇌ O₂ + O（快）、O + O₃ → 2 O₂（慢）中，若向容器多充入 O₂ 产物，根据勒夏特列原理，第一步平衡左移，导致中间体 [O] 浓度降低，从而减慢第二步速率——这在数学上恰好体现为 [O₂] 出现在速率方程分母（−1 级）！"
      }
    ],
    "diagram": {
      "type": "chem-fast-eq-steady",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "快速前平衡近似四步代换流程图 (Pre-Equilibrium Substitution Workflow)",
      "axes": "左：Step 1 (fast, ⇌) 建立平衡 → 解出 [Intermediate] → 右：代入 Step 2 (slow, RDS) 速率式 → 合并常数为总速率常数 k",
      "steps": [
        "1. 从慢步出发写初式：先根据标有 “(slow)” 的步骤写出基元速率方程 Rate = k₂[Intermediate][...]。",
        "2. 圈出非法中间体：标出式中不能留在最终答案里的中间体，回到前一步快可逆平衡列出 k₁[左侧] = k₋₁[右侧]。",
        "3. 解出中间体并代回化简：特别留意系数为 2 时需带平方或开根号、同侧若有产物需移至分母；最后把 k₂k₁/k₋₁ 统一记作总速率常数 k。"
      ],
      "caption": "快速前平衡法把“看似三分子或分数级数”的复杂实验速率方程，无缝还原为若干单分子与双分子基元步的逻辑组合。"
    },
    "apply": "遇到“第一步 fast reversible、第二步 slow”的机理，严格按照“写慢步 → 列快步平衡式 → 解中间体 → 代入合并 k”四步代数法，零失误拿下 AP 压轴题。",
    "applySteps": [
      "步骤 1（锁定慢步初式）：从 Step 2 (slow) 写出 Rate = k₂[中间体][其他反应物]，切勿直接跳去写 Step 1！",
      "步骤 2（建立快前平衡等式）：由 Step 1 (fast, reversible) 写出正速率 = 逆速率：k₁[Step 1 反应物]^(系数) = k₋₁[Step 1 产物]^(系数)。",
      "步骤 3（严格处理系数与开方）：若 Step 1 中间体前系数为 2（如 Cl₂ ⇌ 2 Cl），等式右侧是 [Cl]²，解 [Cl] 必须开平方得 [Cl₂]^(1/2)；若右侧还伴生某产物（如 O₂），除到左侧分母得 [O₂]⁻¹。",
      "步骤 4（代回合并与单位/常数整理）：把 [中间体] 代入慢步速率式，合并同底数浓度的指数（如 [O₃]·[O₃] = [O₃]²），并将所有基元常数打包为单一观测速率常数 k。"
    ]
  },
  "chemistry:5.10": {
    "rule": "Peaks = elementary steps (transition states); valleys between peaks = intermediates (steps − 1); each step's Eₐ is measured from ITS OWN starting energy (reactants or intermediate) to its peak; overall ΔH = E(Products) − E(Reactants)（峰数 = 步数 = 过渡态数；峰间谷数 = 中间体数；各步 Eₐ 须从各自起点量到峰顶；总 ΔH = E终 − E始）。",
    "formulas": [
      {
        "label": "两步反应势能图核心计算公式 (Two-Step Energy Profile Equations)",
        "expr": "E_(a,1) = E(TS_1) - E(R) | E_(a,2) = E(TS_2) - E(Int) | ΔH = E(P) - E(R) = ΔH_1 + ΔH_2",
        "latex": [
          "E_{a,1} = E(\\mathrm{TS}_1) - E(\\mathrm{Reactants}), \\quad E_{a,2} = E(\\mathrm{TS}_2) - E(\\mathrm{Intermediate})",
          "\\Delta H_{\\text{overall}} = E(\\mathrm{Products}) - E(\\mathrm{Reactants}) = \\Delta H_1 + \\Delta H_2",
          "\\#\\text{Intermediates} = \\#\\text{Elementary Steps} - 1 = \\#\\text{Peaks} - 1"
        ],
        "note": "计算 Step 2 活化能 \\(E_{a,2}\\) 时，最常见的致命错误是从 Reactants 高度起算，或直接取 \\(E(\\mathrm{TS}_2)\\)！务必用 \\(E(\\mathrm{TS}_2) - E(\\mathrm{Intermediate})\\)！"
      }
    ],
    "mechanisms": [
      {
        "title": "快第一步 vs 慢第一步在势能图上的两种经典形态 (Slow Step 1 vs. Slow Step 2 Profiles)",
        "detail": "当 Step 1 为慢决速步时，第一座山峰 TS₁ 远高于 TS₂，且 Eₐ,₁ > Eₐ,₂，中间体一旦越过 TS₁ 便轻松翻越较矮的 TS₂ 生成产物；反之，在快前平衡（Step 1 快可逆、Step 2 慢）的势能图中，TS₁ 较矮而 TS₂ 显著更高（Eₐ,₂ > Eₐ,₋₁），因此中间体退回反应物比前进到产物容易得多，自然建立第一步快平衡！"
      },
      {
        "title": "分步吸放热与总反应吸放热的解耦 (Step vs. Overall Enthalpy)",
        "detail": "总反应为放热反应（ΔH < 0）并不意味着每一步都放热！例如第一步形成高能中间体往往是吸热的（ΔH₁ = E(Int) − E(R) > 0），随后第二步中间体转化为稳定产物时放出大量热量（ΔH₂ < 0），两者相加仍使总反应 ΔH = ΔH₁ + ΔH₂ < 0（如 chem-fig-energy-profile 中 +20 + (−40) = −20 kJ/mol）。"
      },
      {
        "title": "山峰（过渡态）与山谷（中间体）的结构本质 (Peaks vs. Valleys)",
        "detail": "势能曲线上每个山峰代表一次碰撞瞬间化学键半断半成的过渡态（无法捕获）；而每个山谷被两侧能垒包围，代表所有化学键已暂时成键完成的真实化学物种（中间体），在特定条件下甚至可被光谱检测或低温捕获。"
      }
    ],
    "diagram": {
      "type": "chem-multistep-profile",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "两步反应势能曲线与决速步判别图 (Two-Step Energy Profile & RDS Identification)",
      "axes": "横轴：Reaction Progress；纵轴：Potential Energy (kJ/mol)；标出 Reactants → TS₁ → Intermediate (谷) → TS₂ → Products",
      "steps": [
        "1. 数峰数与谷数：2 个峰 = 2 个基元步骤与 2 个过渡态（TS₁, TS₂）；两峰之间 1 个谷 = 1 个反应中间体。",
        "2. 分别计算每步活化能：Eₐ,₁ = E(TS₁) − E(Reactants)；Eₐ,₂ = E(TS₂) − E(Intermediate)；比较二者并看最高过渡态，判定慢决速步。",
        "3. 计算总反应焓变：跳过所有峰与谷，直接用最右端终点减最左端起点：ΔH = E(Products) − E(Reactants)。"
      ],
      "caption": "第 i 步的活化能永远是从紧邻该峰左侧的平台（反应物或中间体）爬升至该峰顶的高度；总焓变只看最初起点与最终终点。"
    },
    "apply": "先数峰谷定步数与中间体数，再按“每步独立起算”求各步 Eₐ 锁定决速步，最后用终点减起点锁定总 ΔH。",
    "applySteps": [
      "步骤 1（清点五点坐标）：对两步势能图依次列出 E(R)、E(TS₁)、E(Int)、E(TS₂)、E(P) 五个势能数值。",
      "步骤 2（独立计算各步 Eₐ）：写出 Eₐ,₁ = E(TS₁) − E(R) 与 Eₐ,₂ = E(TS₂) − E(Int)——特别检查第二步减的是中间体势能 E(Int) 而非反应物势能 E(R) 或 0！",
      "步骤 3（锁定 RDS 与机理匹配）：比较各步能垒与峰高：若 Eₐ,₁ > Eₐ,₂ 且 TS₁ > TS₂，则 Step 1 为慢决速步；若 TS₂ 明显高于 TS₁ 且 Eₐ,₂ 远大于 Eₐ,₋₁（TS₁ − Int），则对应 Step 1 快前平衡 + Step 2 慢决速步。",
      "步骤 4（独立计算总 ΔH）：直接用 E(P) − E(R)，切忌误取第一步 ΔH₁ = E(Int) − E(R) 当成总反应 ΔH！"
    ]
  },
  "chemistry:5.11": {
    "rule": "A catalyst works by providing an ALTERNATIVE MECHANISM with a lower Eₐ—lowering Eₐ,fwd and Eₐ,rev by the exact same amount so both forward and reverse rates speed up equally, while ΔH, ΔG, K, and equilibrium yield stay completely unchanged（催化剂通过新机理同幅度降低正逆活化能，使正逆速率同倍加快，但 ΔH、K 与最终产量丝毫不变）。",
    "formulas": [
      {
        "label": "催化前后正逆活化能与 ΔH 守恒关系 (Catalyzed vs. Uncatalyzed Barriers)",
        "expr": "E_(a,fwd,cat) = E_(a,fwd,uncat) - ΔE_a | E_(a,rev,cat) = E_(a,rev,uncat) - ΔE_a | ΔH_cat = ΔH_uncat",
        "latex": [
          "E_{a,\\text{fwd}}^{\\text{cat}} = E_{a,\\text{fwd}}^{\\text{uncat}} - \\Delta E_a, \\qquad E_{a,\\text{rev}}^{\\text{cat}} = E_{a,\\text{rev}}^{\\text{uncat}} - \\Delta E_a",
          "\\Delta H_{\\text{cat}} = E_{a,\\text{fwd}}^{\\text{cat}} - E_{a,\\text{rev}}^{\\text{cat}} = E_{a,\\text{fwd}}^{\\text{uncat}} - E_{a,\\text{rev}}^{\\text{uncat}} = \\Delta H_{\\text{uncat}}"
        ],
        "note": "因为反应物与产物起点终点平台高度完全不变，降低过渡态高度 \\(\\Delta E_a\\) 必然使正向与逆向活化能同时降低完全相同的数值，因此总焓变 \\(\\Delta H\\) 与平衡常数 \\(K = k_f / k_r\\) 严格守恒！"
      }
    ],
    "mechanisms": [
      {
        "title": "均相催化：共价/酸碱中间体新路径 (Homogeneous Catalysis Mechanism)",
        "detail": "在酸催化或溶液离子催化（如 I⁻ 催化 H₂O₂ 分解或 H⁺ 催化酯水解）中，催化剂与反应物处于同一溶液相，通过质子化或亲核/氧化还原作用形成全新的较低能中间体，将原本高能垒的单步碰撞拆分为两步能垒更低的新基元步骤，并在后步再生催化剂。"
      },
      {
        "title": "非均相催化：固体表面吸附—断键—脱附机理 (Heterogeneous Surface Adsorption)",
        "detail": "在 Pt(s)/Ni(s) 催化乙烯加氢（C₂H₄ + H₂ → C₂H₆）或汽车尾气三元催化转化器中，气态反应物分子首先吸附（adsorb）在固体金属表面活性位点上。金属表面与 H₂ 的相互作用显著削弱甚至解离强 H–H 共价键，使表面吸附态 H 原子轻松加成到 C=C 双键上，最后生成的 C₂H₆ 分子从表面脱附（desorb），空出活性位点继续循环。"
      },
      {
        "title": "势能图与麦克斯韦-玻尔兹曼分布上的双重呈现 (Dual Graphical Representation)",
        "detail": "在势能图上，催化曲线起点（Reactants）与终点（Products）与无催化曲线完全重合，但中间变成了峰顶更低的新路径（常带新的中间体谷）；在麦克斯韦-玻尔兹曼分布图上，温度不变故能量分布曲线纹丝不动，但竖直阈值线由 Eₐ,uncat 向左移至 Eₐ,cat，使得满足 E ≥ Eₐ,cat 的有效分子阴影面积急剧扩大。"
      }
    ],
    "diagram": {
      "type": "chem-catalysis-profile",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "无催化 vs 催化反应势能曲线对比图 (Uncatalyzed vs. Catalyzed Energy Profile)",
      "axes": "横轴：Reaction Progress；纵轴：Potential Energy (kJ/mol)；实线：Uncatalyzed（单峰高 Eₐ）；虚线：Catalyzed（多峰低 Eₐ 新机理），二者共享相同的起点与终点",
      "steps": [
        "1. 确认始末态严格重合：无论是否催化，Reactants 与 Products 的势能高度完全相同，故 ΔH 不变。",
        "2. 识别新机理峰谷结构：催化曲线通常呈现新的低能垒两步（或多步）路径，且最高峰远低于无催化峰顶，表明催化剂改变了机理而非凭空压低旧峰。",
        "3. 对比正逆能垒降幅：无催化与催化最高过渡态之间的落差 ΔEₐ，同时等量减小了正向活化能 Eₐ,fwd 与逆向活化能 Eₐ,rev。"
      ],
      "caption": "催化剂通过开辟新的低活化能反应机理同时加速正逆反应，但始末态平台高度与热力学 ΔH、K 恒定不变。"
    },
    "apply": "处理催化题紧扣“三不变、两必变”：ΔH/K/产量不变、分子平均动能不变；反应机理必变（新路径）、正逆 Eₐ 同量降低（正逆 k 同倍增大）。",
    "applySteps": [
      "步骤 1（AP FRQ 必写关键词）：解释催化剂如何加快反应时，严禁只写“lowers Eₐ”——务必写全“provides an alternative reaction pathway/mechanism with a lower activation energy (Eₐ)”，才能拿满 AP 阅卷标准分！",
      "步骤 2（定量计算同步减 ΔEₐ）：若题目给出催化后最高过渡态降低 ΔEₐ，务必把 Eₐ,fwd 和 Eₐ,rev 同时减去 ΔEₐ，再核对 Eₐ,fwd − Eₐ,rev 是否仍精确等于原 ΔH。",
      "步骤 3（区分均相/非均相/酶催化特征）：同相溶液或气体中形成可溶/气态中间体 = 均相催化；固体金属/氧化物表面吸附（adsorption）削弱化学键 = 非均相催化；生物蛋白质活性位点锁定取向 = 酶催化。",
      "步骤 4（排除热力学干扰项）：凡是声称催化剂“使 ΔH 更负”、“增大平衡常数 K”、“提高平衡产物总产量”或“提高分子平均动能”的选项，一律立刻排除！"
    ]
  },
  "chemistry:6.1": {
    "rule": "Breaking ANY bond or IMF always absorbs energy (+), and forming ANY bond or IMF always releases energy (−); because a thermometer measures the surroundings, a temperature drop signals an endothermic system (ΔH > 0) and a temperature rise signals an exothermic system (ΔH < 0)（断键/拆作用力必吸热，成键/成作用力必放热；温度计测的是环境，溶液降温说明系统吸热 ΔH > 0，溶液升温说明系统放热 ΔH < 0）。",
    "formulas": [
      {
        "label": "系统与环境热交换守恒 (System–Surroundings Conservation)",
        "expr": "q_sys = -q_surr",
        "latex": [
          "q_{\\text{sys}} = -q_{\\text{surr}}"
        ],
        "note": "恒压条件下 ΔH = q_sys。若环境（水/溶液）温度升高，则 q_surr > 0，从而 q_sys < 0（放热，ΔH < 0）；反之环境降温则 ΔH > 0（吸热）。"
      },
      {
        "label": "三步溶解焓能量平衡 (Three-Step Enthalpy of Solution)",
        "expr": "ΔH_soln = ΔH₁(solute-solute, >0) + ΔH₂(solvent-solvent, >0) + ΔH₃(solute-solvent, <0)",
        "latex": [
          "\\Delta H_{\\text{soln}} = \\underbrace{\\Delta H_1}_{>0\\text{ (solute-solute)}} + \\underbrace{\\Delta H_2}_{>0\\text{ (solvent-solvent)}} + \\underbrace{\\Delta H_3}_{<0\\text{ (solute-solvent)}}"
        ],
        "note": "拆开晶格与水分子氢键均为吸热（+），离子水合（ion–dipole）为放热（−）。若 |ΔH₁ + ΔH₂| > |ΔH₃|，溶解整体吸热（如 NH₄NO₃ 冰袋）；若 |ΔH₃| > |ΔH₁ + ΔH₂|，溶解整体放热（如 CaCl₂、NaOH 热敷袋）。"
      }
    ],
    "mechanisms": [
      {
        "title": "化学键拆与建的净能量差 (Net Bond Energy Balance)",
        "detail": "化学反应并非“靠断键放能”。断开反应物化学键必须投入能量以克服原子核与成键电子之间的库仑引力（必吸热）；随后原子重新组合形成产物化学键时释放能量（必放热）。当产物新键更强、释放的能量大于断键吸收的能量时，净过程放热（ΔH < 0）。"
      },
      {
        "title": "物理相变中的分子间作用力 (IMFs in Physical Changes)",
        "detail": "熔化（solid → liquid）、汽化（liquid → gas）与升华（solid → gas）必须克服分子间作用力（LDF、dipole–dipole、氢键），因此必然吸热（ΔH > 0）；凝固、液化（凝结）与凝华重新建立分子间吸引作用，必然放热（ΔH < 0），如水蒸气在皮肤表面凝结释放大量潜热而导致严重烫伤。"
      },
      {
        "title": "温度计读数与热流方向的因果链 (Thermometer Reading Logic)",
        "detail": "在烧杯或咖啡杯中溶解盐类或进行酸碱反应时，溶液中的大量水分子属于“环境”。当 NH₄NO₃(s) 溶解吸收热能来拆开离子晶格时，热能从周围水分子流向溶解体系，水分子平均动能下降，因此温度计读数明显降低、外壁摸起来冰凉。"
      }
    ],
    "diagram": {
      "type": "chem-endo-exo-system",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "系统与环境热流方向对比模型 (System vs. Surroundings Heat Flow)",
      "axes": "左图：放热过程 Exothermic (System → Surroundings, ΔH < 0, T_surr ↑)；右图：吸热过程 Endothermic (Surroundings → System, ΔH > 0, T_surr ↓)",
      "steps": [
        "1. 划定边界：先明确系统（正在反应的物质、溶解的盐或发生相变的样品）与环境（溶剂水、杯壁、温度计、空气）。",
        "2. 判断热流箭头：观察环境温度 T_surr 变化——T_surr 上升代表热量从系统流出（放热，ΔH < 0）；T_surr 下降代表热量流入系统（吸热，ΔH > 0）。",
        "3. 联系微观键能/作用力：吸热意味着破坏旧键/旧作用力消耗的能量大于形成新键/新作用力释放的能量；放热则相反。"
      ],
      "caption": "切记温度计探头浸在“环境（水）”中：环境变冷 = 系统吸热（ΔH > 0），环境变热 = 系统放热（ΔH < 0）。"
    },
    "apply": "面对任何温度变化或过程判别题，严格按“划定系统与环境 → 看环境温度定热流 → 判断 ΔH 正负 → 落脚微观断键/成键比较”四步作答。",
    "applySteps": [
      "步骤 1（明确系统与环境）：水溶液反应与盐类溶解中，将化学反应/溶解过程视为 system，将水、烧杯和温度计视为 surroundings。",
      "步骤 2（由 T 变化定符号）：环境温度升高（ΔT > 0）→ 放热（exothermic, ΔH < 0）；环境温度降低（ΔT < 0）→ 吸热（endothermic, ΔH > 0）。",
      "步骤 3（写对微观解释）：在 AP FRQ 中解释吸/放热成因时，必须同时比较“breaking bonds/IMFs (energy absorbed)”和“forming bonds/IMFs (energy released)”两者的相对大小，不可只提一边。",
      "步骤 4（排除常见生物跨科误区）：严禁写出“breaking bonds releases energy（断键放能）”；即便在燃烧或 ATP 水解中，能量净释放也是因为形成了更强的新键。"
    ]
  },
  "chemistry:6.2": {
    "rule": "ΔH is always measured from reactants to products (ΔH = H_prod − H_react = Ea,fwd − Ea,rev), whereas Ea is always measured from the starting plateau up to the transition-state peak; a catalyst lowers the peak (lowering both Ea,fwd and Ea,rev equally) without changing ΔH（ΔH 永远等于产物减反应物，也等于正活化能减逆活化能；催化剂只降峰顶不移平台，故正逆活化能同幅下降而 ΔH 绝对不变）。",
    "formulas": [
      {
        "label": "由势能图求反应焓变 (Enthalpy Change from Diagram)",
        "expr": "ΔH_fwd = PE_products - PE_reactants = -ΔH_rev",
        "latex": [
          "\\Delta H_{\\text{fwd}} = \\mathrm{PE}_{\\text{products}} - \\mathrm{PE}_{\\text{reactants}} = -\\Delta H_{\\text{rev}}"
        ],
        "note": "放热图产物平台低于反应物（ΔH < 0）；吸热图产物平台高于反应物（ΔH > 0）。横轴是 reaction progress（反应进程），并非时间！"
      },
      {
        "label": "正逆活化能与焓变关系 (Forward & Reverse Activation Energies)",
        "expr": "Ea,fwd = PE_TS - PE_reactants; Ea,rev = PE_TS - PE_products; ΔH_fwd = Ea,fwd - Ea,rev",
        "latex": [
          "E_{a,\\text{fwd}} = \\mathrm{PE}_{\\text{TS}} - \\mathrm{PE}_{\\text{reactants}}, \\quad E_{a,\\text{rev}} = \\mathrm{PE}_{\\text{TS}} - \\mathrm{PE}_{\\text{products}}",
          "\\Delta H_{\\text{fwd}} = E_{a,\\text{fwd}} - E_{a,\\text{rev}}"
        ],
        "note": "无论是正反应还是逆反应，活化能 Ea 永远大于 0！且对吸热反应必有 Ea,fwd > ΔH > 0。"
      }
    ],
    "mechanisms": [
      {
        "title": "势能平台高低与热力学稳定性的关系 (Potential Energy & Bond Stability)",
        "detail": "能量图纵轴的势能反映分子内化学键储存的相对势能。较低的势能平台意味着更强、更稳定的化学键。因此放热反应从势能较高（键较弱）的反应物走向势能较低（键更强）的产物，势能差转化为环境的热能（动能）。"
      },
      {
        "title": "热力学有利性 vs. 动力学壁垒 (Thermodynamics vs. Kinetics)",
        "detail": "反应焓变 ΔH 仅比较起点（反应物）与终点（产物）的高度差，而反应速率取决于中间峰顶壁垒 Ea 的高度。一个高度放热的反应（如钻石转化为石墨或室温下的甲烷/氧气混合气）若具有极高的 Ea，在常温下仍会极其缓慢。"
      },
      {
        "title": "催化剂改变路径而不改状态函数 (Catalyzed Pathway Mechanism)",
        "detail": "催化剂不改变反应物与产物的本征势能，而是开辟一条不同的低能反应机理（往往将单步高能峰变为多步较低峰），使过渡态势能整体降低 ΔE，从而让正反应 Ea,fwd 与逆反应 Ea,rev 同步下降 ΔE，而 ΔH = (Ea,fwd − ΔE) − (Ea,rev − ΔE) 保持严格不变。"
      }
    ],
    "diagram": {
      "type": "chem-enthalpy-diagram",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "放热与吸热反应焓级台阶对照图 (Exothermic vs. Endothermic Enthalpy Level Diagrams)",
      "axes": "左栏：放热反应（高焓反应物向下跃迁至低焓生成物，ΔH < 0）；右栏：吸热反应（低焓反应物向上跃迁至高焓生成物，ΔH > 0）",
      "steps": [
        "1. 先比初末焓级高低：生成物平台低于反应物平台（箭头向下）⇒ 体系向环境放热（ΔH < 0）；生成物平台高于反应物平台（箭头向上）⇒ 体系从环境吸热（ΔH > 0）。",
        "2. 关联成键与断键净差：放热反应说明形成新键释放的能量大于断裂旧键吸收的能量（产物化学键整体更强更稳定）；吸热反应则相反。",
        "3. 区分热力学 ΔH 与动力学活化能 Eₐ：本台阶图仅展示始末态净焓变 ΔH = H(products) − H(reactants)；若叠加过渡态峰顶（见 Unit 5 势能曲线），催化剂仅压低峰顶高度而不改变台阶落差 ΔH。"
      ],
      "caption": "记住两条铁律：Ea 从出发平台量到峰顶（恒正）；ΔH 永远等于产物平台减反应物平台，且绝不受催化剂影响。"
    },
    "apply": "处理能量图计算与作图题时，先标出三个关键水平线（Reactants、Transition State、Products），再统一用“目标高度 − 起始高度”读取 ΔH、Ea,fwd 与 Ea,rev。",
    "applySteps": [
      "步骤 1（标定三条基准线）：在草稿上标出反应物势能、过渡态势能与产物势能三个数值，避免把 Ea 与峰顶绝对高度混淆。",
      "步骤 2（套用三组差值）：ΔH_fwd = PE_prod − PE_react；Ea,fwd = PE_TS − PE_react；Ea,rev = PE_TS − PE_prod。",
      "步骤 3（互验恒等式）：始终用 ΔH_fwd = Ea,fwd − Ea,rev 做闭环校验，若正负号不符立即回头检查。",
      "步骤 4（画图题检查点）：若 AP FRQ 要求画出催化曲线，确保新曲线从原反应物水平线出发、回到原产物水平线结束，且最高峰低于未催化峰顶。"
    ]
  },
  "chemistry:6.3": {
    "rule": "Heat flows via particle collisions from higher T (higher KE_avg) to lower T (lower KE_avg) until T_A = T_B; at thermal equilibrium, collisions continue with zero net energy transfer, both substances have identical KE_avg, and lighter particles move faster than heavier ones（热传递通过碰撞由高温流向低温；热平衡时温度相等、微粒平均动能相等、碰撞并未停止只是净传热为零，且质量更轻的微粒平均速率更快）。",
    "formulas": [
      {
        "label": "孤立两物体热平衡能量守恒 (Isolated Thermal Exchange)",
        "expr": "q_hot + q_cold = 0  ⇒  q_hot = -q_cold",
        "latex": [
          "q_{\\text{hot}} + q_{\\text{cold}} = 0 \\quad \\Longrightarrow \\quad q_{\\text{hot}} = -q_{\\text{cold}}"
        ],
        "note": "两物体交换的热量大小相等（|q_hot| = |q_cold|），但两者的温差大小 |ΔT| 一般并不相等——热容（m·c）更大的一方温度变化更小！"
      },
      {
        "label": "温度、平均动能与速率关系 (Temperature, Average KE, and Speed)",
        "expr": "KE_avg = (1/2) m u² ∝ T",
        "latex": [
          "\\mathrm{KE}_{\\text{avg}} = \\frac{1}{2} m u_{\\text{rms}}^2 \\propto T"
        ],
        "note": "联系 Unit 3 气体分子动理论（KMT）：热平衡时 T 相同 → 平均动能 KE_avg 完全相同；但摩尔质量 M 更小的气体微粒平均速率 u 更大。"
      }
    ],
    "mechanisms": [
      {
        "title": "碰撞传能的微观动力学机理 (Collision-Mediated Energy Transfer)",
        "detail": "当高温金属块浸入冷水中时，金属表面高频振动的原子（平均动能大）不断撞击接触面上的水分子（平均动能小）。碰撞使金属原子动能减小、振幅降低（金属降温），同时使水分子平动动能增大（水温升高）。"
      },
      {
        "title": "动态热平衡而非静态停止 (Dynamic Nature of Thermal Equilibrium)",
        "detail": "达到热平衡（T_A = T_B）时，两相界面上的微粒碰撞绝不会停止！只是由于双方微粒的平均动能相等，从 A 传给 B 的能量与从 B 传给 A 的能量在统计上完全抵消，表现为宏观净热流为零、温度不再随时间变化。"
      },
      {
        "title": "终温偏离算术中点的原因 (Why Final Temperature ≠ Midpoint)",
        "detail": "将等质量的高温金属与低温水混合，终温往往远靠近水的初温而非两者平均值。虽然两物体转移的热量大小严格相等（|q_metal| = |q_water|），但水的比热容（4.18 J/(g·°C)）约是金属的 5–10 倍，吸收同样多的热量时水的温升远小于金属的温降。"
      }
    ],
    "diagram": {
      "type": "chem-thermal-eq",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "界面碰撞与热平衡演变模型 (Collisions & Approach to Thermal Equilibrium)",
      "axes": "左：初始接触（T_hot > T_cold，长速度箭头撞击短速度箭头，净热流 →）；右：热平衡（T_final 相同，平均动能相等，双向碰撞传能抵消，q_net = 0）",
      "steps": [
        "1. 比较初态微粒动能：高温一侧微粒平均动能大（图中速度矢量更长/振动更剧烈），低温一侧平均动能小。",
        "2. 追踪碰撞方向：界面处高能微粒将动能传给低能微粒，宏观上热量自发从高温物体流向低温物体。",
        "3. 确认热平衡特征：T_A = T_B → KE_avg,A = KE_avg,B → 碰撞继续进行但 q_net = 0；若涉及两种不同摩尔质量的粒子，平均动能相等但轻粒子速率更快。"
      ],
      "caption": "热平衡是动态碰撞平衡：双方平均动能相等、净传热为零，但单个微粒碰撞从未停止。"
    },
    "apply": "解答 6.3 概念与微粒模型题时，紧盯三个高频考点：① 碰撞传能（从高 KE_avg 到低 KE_avg）；② 平衡时碰撞不停、q_net = 0；③ 温度决定平均动能而非平均速率或总热能。",
    "applySteps": [
      "步骤 1（落实微粒碰撞表述）：AP FRQ 问“为什么热从 A 流向 B”时，务必写出“particles in the warmer sample have greater average kinetic energy and transfer energy to particles in the cooler sample through collisions”。",
      "步骤 2（区分平均动能与速率）：看到相同温度下的不同物质（如 He 与 Ar，或金属原子与水分子），立刻记住：同 T → 同 KE_avg，但质量轻的粒子平均速率更快。",
      "步骤 3（区分热量与温差）：绝热混合两物体时，|q_lost| = |q_gained| 永远成立，但 |ΔT| 与热容 m·c 成反比，绝不可直接取初温平均值。",
      "步骤 4（排除“停止运动/停止碰撞”错项）：任何声称热平衡时微粒停止碰撞或能量不再交换的选项一律排除。"
    ]
  },
  "chemistry:6.4": {
    "rule": "In coffee-cup calorimetry, ALWAYS use the TOTAL mass of the final solution (m_soln = m_acid + m_base or m_water + m_solute) in q_soln = m_soln c_soln ΔT, flip the sign to get q_rxn = −q_soln, convert Joules to kilojoules, and divide by moles of the LIMITING reactant (adjusted by its coefficient)（咖啡杯量热四步铁律：算 q_soln 必用溶液总质量 → 反号得 q_rxn → 焦耳换千焦 → 除以限量反应物对应的反应摩尔数）。",
    "formulas": [
      {
        "label": "显热基本方程 (Sensible Heat Equation)",
        "expr": "q = m c ΔT, where ΔT = T_f - T_i",
        "latex": [
          "q = m c \\Delta T, \\quad \\Delta T = T_f - T_i"
        ],
        "note": "来自 AP Chemistry Equation Sheet。常用液态水比热容 c = 4.18 J/(g·°C)（或 4.184 J/(g·°C)，按题干给定取值）。注意 q 的单位通常先算出来是焦耳 (J)！"
      },
      {
        "label": "金属入水量热守恒 (Metal-in-Water Calorimetry)",
        "expr": "q_metal = -q_water  ⇒  m_metal c_metal (T_f - T_i(metal)) = -m_water c_water (T_f - T_i(water))",
        "latex": [
          "m_{\\text{metal}} c_{\\text{metal}} (T_f - T_{i,\\text{metal}}) = -m_{\\text{water}} c_{\\text{water}} (T_f - T_{i,\\text{water}})"
        ],
        "note": "因为 T_f < T_i(metal)，左侧括号为负，正好与右侧负号抵消，解出的 c_metal 必为正数！"
      },
      {
        "label": "咖啡杯反应焓变计算 (Coffee-Cup ΔH Calculation)",
        "expr": "q_rxn = -q_soln = -(m_soln c_soln ΔT); ΔH_rxn = q_rxn / n_rxn",
        "latex": [
          "q_{\\text{rxn}} = -q_{\\text{soln}} = -m_{\\text{soln}} c_{\\text{soln}} \\Delta T, \\quad \\Delta H_{\\text{rxn}} = \\frac{q_{\\text{rxn}}}{n_{\\text{rxn}}}"
        ],
        "note": "若题目给出量热计本身热容 C_cal，则 q_rxn = −(m_soln c_soln ΔT + C_cal ΔT)。务必将 J 除以 1000 化为 kJ，并按限量反应物换算每 mol rxn 的焓变。"
      }
    ],
    "mechanisms": [
      {
        "title": "恒压条件为何直接测得 ΔH (Why Constant Pressure Yields ΔH)",
        "detail": "咖啡杯量热计盖着松动的盖子与大气相通，反应在恒定大气压下进行。热力学中恒压过程交换的热量恰好等于焓变（q_p = ΔH），而由于水的热容极大，反应释放或吸收的热量几乎全部由水溶液吸收或提供，从而转化为可精确读取的 ΔT。"
      },
      {
        "title": "总质量归属机理 (Why Total Solution Mass Must Be Used)",
        "detail": "当 50.0 mL HCl 与 50.0 mL NaOH 混合，或 10.0 g 固体盐溶于 100.0 g 水时，反应释放/吸收的热量要使整个 100.0 g 混合溶液（或 110.0 g 盐溶液）同步变温。若只代 50.0 g 或只代水的质量，会直接低估溶液热容而使算出的 |ΔH| 偏小。"
      },
      {
        "title": "散热/吸热漏损误差因果链 (Heat-Leak Error Propagation)",
        "detail": "无论是放热反应散热到较冷的室内空气，还是吸热溶解从较暖的室内空气吸热，未绝热的漏热效应都会把溶液的末温拉向室温，从而使实测的 |ΔT| 比理论值更小！结果是：放热反应算出的 ΔH 偏“不够负”（绝对值偏小），吸热反应算出的 ΔH 偏“不够正”（绝对值偏小）。"
      }
    ],
    "diagram": {
      "type": "chem-calorimetry-coffee",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "双层咖啡杯量热装置与计算链条 (Coffee-Cup Calorimeter & Calculation Workflow)",
      "axes": "装置组成：双层泡沫杯 + 盖子 + 温度计 + 搅拌棒 + 总质量 m_soln 的反应溶液；计算链：ΔT → q_soln → q_rxn = −q_soln → kJ ÷ n_limiting = ΔH_rxn",
      "steps": [
        "1. 汇总溶液总质量：混合液相加体积乘密度（m_soln = V_total × d），溶解固体则相加 m_water + m_solute。",
        "2. 算溶液热量并反号：先算 q_soln = m_soln c_soln (T_f − T_i)（单位 J），加负号得 q_rxn = −q_soln 并 ÷1000 化为 kJ。",
        "3. 锁定限量反应物求 ΔH：用限量反应物的摩尔数换算反应次数 n_rxn，最后 ΔH_rxn = q_rxn / n_rxn（保留符号与有效数字）。"
      ],
      "caption": "咖啡杯量热最常见的三大失分点：漏加全部溶液质量、忘记反号（q_rxn = −q_soln）、以及焦耳未换算成千焦。"
    },
    "apply": "严格按“总质量 → 算 q_soln (J) → 反号换 kJ → 除限量反应物摩尔数”四步计算；误差分析题则按“漏热方向 → T_f 偏移 → |ΔT| 变小 → |q| 与 |ΔH| 变小”的因果链逐环推理。",
    "applySteps": [
      "步骤 1（核对总质量与比热容）：将混合后全部溶液质量（含溶质或两份试剂总和）代入 m_soln，勿遗漏任何组分。",
      "步骤 2（带符号计算 ΔT 与 q）：严格用 ΔT = T_f − T_i，先求 q_soln = m_soln c_soln ΔT（J），立刻反号得到 q_rxn = −q_soln。",
      "步骤 3（换算 kJ 并除以限量摩尔数）：除以 1000 得 kJ；若有多种反应物，先判断 limiting reactant，再除以对应反应摩尔数。",
      "步骤 4（误差分析防歧义）：AP 阅卷区分“more negative（更负）”与“less negative（更不负/绝对值更小）”；写结论时最好同时说明符号和绝对值（如“less negative / smaller in magnitude”）。"
    ]
  },
  "chemistry:6.5": {
    "rule": "Sloped segments change kinetic energy (q = mcΔT, steeper slope = smaller c); flat plateaus change potential energy at constant T (q = nΔH_phase); ΔH_vap is always much larger than ΔH_fus because vaporization must completely overcome IMFs whereas melting only partially disrupts them（斜段变温变平均动能、斜率越陡比热越小；平段恒温变势能；汽化焓远大于熔化焓，因为汽化须彻底克服分子间作用力而熔化仅部分削弱作用力）。",
    "formulas": [
      {
        "label": "相变潜热方程 (Latent Heat of Phase Change)",
        "expr": "q_melt = n ΔH_fus;  q_vap = n ΔH_vap  (freezing/condensation use negative signs)",
        "latex": [
          "q_{\\text{fus}} = n \\Delta H_{\\text{fus}}, \\quad q_{\\text{vap}} = n \\Delta H_{\\text{vap}}"
        ],
        "note": "相变时 ΔT = 0，严禁套用 q = mcΔT！若题目给出每克潜热（J/g）则用 q = m L；给出摩尔潜热（kJ/mol）则必须先用 n = m/M 化为摩尔。凝固与凝结放热须取负号。"
      },
      {
        "label": "多段加热总热量汇总 (Multistep Total Heat)",
        "expr": "q_total = q_1(mcΔT) + q_2(nΔH_fus) + q_3(mcΔT) + q_4(nΔH_vap) + q_5(mcΔT)",
        "latex": [
          "q_{\\text{total}} = \\sum q_{\\text{sloped}} + \\sum q_{\\text{plateau}}"
        ],
        "note": "最高频单位陷阱：q = mcΔT 通常算出焦耳（J），而 q = nΔH 通常算出千焦（kJ）！相加前务必全部统一为 kJ（或全部统一为 J）。"
      }
    ],
    "mechanisms": [
      {
        "title": "相变平台为何温度恒定 (Why Temperature Stays Constant During Phase Change)",
        "detail": "当固体达到熔点或液体达到沸点时，持续输入的热量不再用于提高微粒的无规则运动速率（故平均动能和温度 T 均不变），而是全部转化为系统势能，用来对抗分子间引力、拉大微粒间距并破坏有序排列，直到原有相完全转变完毕。"
      },
      {
        "title": "为何沸腾平台远长于熔化平台 (Why ΔH_vap ≫ ΔH_fus)",
        "detail": "固体熔化为液体时，粒子间距仅轻微增大，分子间作用力（如水的氢键）只是被部分削弱和重排，液态中微粒依然紧密接触；而液体汽化为气体时，分子间距扩大约 10 倍，几乎必须彻底切断所有分子间作用力，因此消耗的能量（如水：ΔH_vap = 40.7 kJ/mol vs ΔH_fus = 6.01 kJ/mol）悬殊数倍。"
      },
      {
        "title": "斜线段斜率与比热容的反比关系 (Slope vs. Specific Heat Capacity)",
        "detail": "在 T–q 加热曲线上，单一相斜线段的斜率为 ΔT / q = 1 / (m c)。同一样品质量 m 固定，因此比热容 c 越大的相（如液态水 c = 4.18 J/(g·°C)）斜率越平缓，而比热容越小的相（如冰 2.09 或水蒸气 2.01 J/(g·°C)）斜率越陡峭。"
      }
    ],
    "diagram": {
      "type": "chem-heating-curve",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "五段式标准加热曲线模型 (Five-Segment Heating Curve Model)",
      "axes": "横轴 x：加入的热量 Heat Added (kJ) 或恒功率加热时间；纵轴 y：温度 Temperature (°C)",
      "steps": [
        "1. 识别五段状态：段 A（固态升温）→ 段 B（固液共存熔化平台）→ 段 C（液态升温）→ 段 D（液气共存沸腾平台）→ 段 E（气态升温）。",
        "2. 区分能量形式：斜段 A/C/E 温度升高（平均动能 ↑，用 q = mcΔT）；平段 B/D 温度不变（势能 ↑，拆分子间作用力，用 q = nΔH）。",
        "3. 读取物理特征：段 B 纵坐标为熔点 T_m，段 D 纵坐标为沸点 T_b；段 D 横向宽度远大于段 B（ΔH_vap > ΔH_fus）。"
      ],
      "caption": "记住两条读图铁律：斜段看动能与比热（陡小缓大），平段看势能与分子间作用力（汽化平台远长于熔化平台）。"
    },
    "apply": "先画简略加热草图标出起止温度、熔点与沸点，逐段列出每一段的公式并统一单位为 kJ，最后求和；概念题紧扣“斜段变 KE、平段变 PE 拆 IMF”。",
    "applySteps": [
      "步骤 1（切分阶段）：将初温与末温和熔点、沸点比对，标清总共跨越几个斜段和几个相变平台（切勿漏算相变段，也勿多算未到达的相变段）。",
      "步骤 2（逐段选对常数）：斜段用该相对应的比热容 c（固、液、气比热容不同！），平段先将质量换算为摩尔数 n = m/M 再乘 ΔH_fus 或 ΔH_vap。",
      "步骤 3（统一单位再相加）：将每个 mcΔT 得到的 J 除以 1000 化为 kJ，再与相变潜热（kJ）相加，若为冷却过程所有段均带负号。",
      "步骤 4（微观表述得分句）：解释 ΔH_vap > ΔH_fus 时务必强调“vaporization requires completely overcoming IMFs to separate molecules into the gas phase, whereas melting only partially disrupts IMFs”。"
    ]
  },
  "chemistry:6.6": {
    "rule": "Treat ΔH°rxn as a stoichiometric conversion factor tied to EVERY coefficient in the balanced equation: q = n_substance × (ΔH°rxn / coefficient_substance), and whenever amounts of two reactants are given, ALWAYS find the limiting reactant first（把 ΔH°rxn 当作与各物种系数直接绑定的换算因子：务必除以对应物质的化学计量系数；给两个反应物量时必先找限量反应物）。",
    "formulas": [
      {
        "label": "热化学化学计量换算式 (Thermochemical Stoichiometry)",
        "expr": "q = n_A × (ΔH°_rxn / coeff_A) = (m_A / M_A) × (ΔH°_rxn / coeff_A)",
        "latex": [
          "q = n_A \\times \\frac{\\Delta H^\\circ_{\\text{rxn}}}{\\nu_A} = \\frac{m_A}{M_A} \\times \\frac{\\Delta H^\\circ_{\\text{rxn}}}{\\nu_A}"
        ],
        "note": "ν_A 为物质 A 在已配平热化学方程式中的化学计量系数。例如 2 C₄H₁₀ + 13 O₂ → ...，ΔH° = −5316 kJ/mol rxn，说明每消耗 2 mol C₄H₁₀（而非 1 mol！）放出 5316 kJ。"
      },
      {
        "label": "方程式缩放与反向规则 (Scaling & Reversing Rules)",
        "expr": "k × (Reaction) ⇒ k ΔH°_rxn;  Reverse(Reaction) ⇒ -ΔH°_rxn",
        "latex": [
          "k \\times (\\text{Equation}) \\implies k\\,\\Delta H^\\circ_{\\text{rxn}}, \\qquad \\text{Reverse Equation} \\implies -\\Delta H^\\circ_{\\text{rxn}}"
        ],
        "note": "注意聚集状态：生成 2 H₂O(l) 与生成 2 H₂O(g) 的 ΔH°rxn 相差 2 × ΔH_vap，状态不同绝不可直接混用数值。"
      }
    ],
    "mechanisms": [
      {
        "title": "为什么“mol rxn”不能等同于“1 mol 反应物” (Meaning of mol rxn)",
        "detail": "AP 化学自改革起统一用 kJ/mol rxn 标注反应焓，意思是“按方程式当前书写系数完整发生 1 mol 次反应所对应的焓变”。若某反应物前系数为 2，则 1 mol 该反应物只相当于 0.5 mol rxn，热量自然只有 ΔH°rxn 的一半。"
      },
      {
        "title": "限量反应物决定反应进程上限 (Limiting Reactant Ceiling)",
        "detail": "化学反应放热或吸热的微观来源是反应物转化为产物时的键能重排。一旦限量反应物耗尽，反应彻底终止，过量反应物剩余部分未发生断键与成键，不会再贡献任何热量。因此最快的比较法是计算每个反应物能驱动的 mol rxn = n_i / ν_i，取最小值乘以 ΔH°rxn。"
      },
      {
        "title": "正逆反应与热量方向的一一对应 (Reversibility & Sign Convention)",
        "detail": "因为焓是状态函数，将反应方程式反向书写时，起点与终点互换，ΔH 大小完全不变但符号严格相反（正反应放热多少 kJ，逆反应就必须吸收完全相同数量的 kJ）。注意措辞：“532 kJ of heat is released”中“released”已表示放热方向，此时数值常写正数 532 kJ，而“q = −532 kJ”用负号表示放热。"
      }
    ],
    "diagram": {
      "type": "chem-rxn-enthalpy-stoich",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "热化学化学计量换算链 (Thermochemical Stoichiometry Pathway)",
      "axes": "质量 Mass (g) ÷ M → 摩尔数 Moles (mol A) ÷ 系数 ν_A → 反应次数 Moles of Reaction (mol rxn) × ΔH°rxn → 热量 Heat q (kJ)",
      "steps": [
        "1. 质量化摩尔：用 n = m / M 把已知反应物或产物换算成摩尔数（若给两反应物，分别算各自的 n / ν 找最小值定限量反应物）。",
        "2. 除以计量系数：将摩尔数除以该物种在配平方程式中的系数 ν，得到反应进度 mol rxn（切忌漏除系数！）。",
        "3. 乘以 ΔH°rxn 并核对符号与措辞：确认题目问的是带符号的 q / ΔH，还是用“heat released / absorbed”表述的正数值。"
      ],
      "caption": "永远把“除以计量系数 ν”作为独立一步写进量纲分析，彻底杜绝 2 倍或 1/2 倍低级失误。"
    },
    "apply": "采用标准量纲分析把“ΔH°rxn / ν_A mol A”写成换算因子；遇到双反应物必先比较 n/ν 确定限量反应物；遇到逆反应先反转方程式与 ΔH 符号再列式。",
    "applySteps": [
      "步骤 1（核查配平方程式与系数）：圈出题目涉及物质的化学计量系数 ν，以及目标方向是正反应还是逆反应。",
      "步骤 2（化为摩尔并判限量）：先算 n = m / M（或 n = M·V）；若同时给出两种反应物，各除以自身系数 ν，较小者为 limiting reactant。",
      "步骤 3（连锁量纲换算）：写出 n_A × (ΔH°rxn / ν_A mol A)，确保 mol A 单位在对角线上消去，直接得到 kJ。",
      "步骤 4（核对问法与有效数字）：若题干问“how much heat is released / absorbed”，选项通常给正值；若问“value of q / ΔH”，必须保留正负号。"
    ]
  },
  "chemistry:6.7": {
    "rule": "Bond Enthalpy uses REACTANTS MINUS PRODUCTS: ΔH°rxn ≈ Σ(bonds broken) − Σ(bonds formed)—the exact opposite order of ΔH°f! Always draw Lewis structures first so you never miss double/triple bonds (like O=O, N≡N, O=C=O, C=C) or stoichiometric coefficients（键能法口诀：断减成 = 反应物减产物，与生成焓恰好相反！务必先画完整路易斯结构清点单/双/三键与系数）。",
    "formulas": [
      {
        "label": "键能估算反应焓变 (Enthalpy from Bond Enthalpies)",
        "expr": "ΔH°_rxn ≈ Σ(Bond Enthalpies of bonds broken) - Σ(Bond Enthalpies of bonds formed)",
        "latex": [
          "\\Delta H^\\circ_{\\text{rxn}} \\approx \\sum D(\\text{bonds broken}) - \\sum D(\\text{bonds formed})"
        ],
        "note": "极高危对比：键能法 = 反应物(断) − 产物(成)；标准生成焓法（6.8）= 产物 − 反应物！可借“断键吸热(+)、成键放热(−)”从原理现推，永不记反。"
      },
      {
        "label": "高频分子路易斯键数清单 (High-Yield Bond Count Checklist)",
        "expr": "O₂: 1(O=O); N₂: 1(N≡N); CO₂: 2(C=O); H₂O: 2(O-H); C₂H₄: 1(C=C)+4(C-H); C₂H₂: 1(C≡C)+2(C-H)",
        "latex": [
          "\\mathrm{CO}_2:\\ 2(\\mathrm{C{=}O}), \\quad \\mathrm{O}_2:\\ 1(\\mathrm{O{=}O}), \\quad \\mathrm{N}_2:\\ 1(\\mathrm{N{\\equiv}N}), \\quad \\mathrm{C}_2\\mathrm{H}_4:\\ 1(\\mathrm{C{=}C}) + 4(\\mathrm{C{-}H})"
        ],
        "note": "别忘了乘以配平方程式系数！例如 2 H₂O 含 2 × 2 = 4 个 O–H 键，2 O₂ 含 2 个 O=O 双键。"
      }
    ],
    "mechanisms": [
      {
        "title": "假想气态原子化路径 (Hypothetical Atomization Pathway)",
        "detail": "键能法本质上应用了盖斯定律的特殊路径：先把所有气态反应物分子拆成孤立气态原子（吸收 +ΣD_broken），再把这些气态原子重新拼装成气态产物分子（释放 −ΣD_formed）。因为总焓变与路径无关，两者代数和即得气相 ΔH°rxn。"
      },
      {
        "title": "为何键能法只能用于气相、遇液态有显著偏差 (Liquid/Solid IMF Deviation)",
        "detail": "键能表仅记录打断气态孤立分子内共价键的能量，完全不包含分子间作用力（IMFs）。若产物实际是液态水 H₂O(l) 而非气态水 H₂O(g)，水蒸气凝结为液态水还会额外形成氢键并放出 44 kJ/mol（25 °C 下），因此真实反应比键能估算值更放热。"
      },
      {
        "title": "为何“双键 ≠ 2 × 单键” (σ + π vs. 2 σ Bonds)",
        "detail": "C–C 单键是头对头重叠的 σ 键（348 kJ/mol）；C=C 双键由一个 σ 键加一个肩并肩重叠的 π 键构成（614 kJ/mol）。因为 π 键重叠程度弱于 σ 键，故 C=C 双键键能小于 2 × 348 = 696 kJ/mol——绝不可用两倍单键键能去替代双键！"
      }
    ],
    "diagram": {
      "type": "chem-bond-enthalpy",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "断键原子化与成键重组能量图 (Bond-Breaking vs. Bond-Forming Energy Cycle)",
      "axes": "左：气态反应物 → 上升箭头(+ΣD_broken) → 顶层：孤立气态原子 → 下降箭头(−ΣD_formed) → 右：气态产物",
      "steps": [
        "1. 逐个画路易斯结构：确认反应物与产物中每个分子的单键、双键、三键种类与个数，并乘上计量系数。",
        "2. 累加断键吸热（上升箭头）：把反应物所有键（或仅实际断裂的键）的键能相加，取正值。",
        "3. 减去成键放热（下降箭头）：减去产物所有键（或仅新形成的键）的键能之和；反求未知键能时列一元方程注意系数！"
      ],
      "caption": "上升拆旧键（+），下降建新键（−）：如果下降箭头更长，产物比反应物低，反应放热（ΔH < 0）。"
    },
    "apply": "先画路易斯结构列出“断键清单”与“成键清单”（务必乘以化学计量系数），再用 ΔH°rxn = Σ(broken) − Σ(formed) 计算或反解未知键能。",
    "applySteps": [
      "步骤 1（画结构防漏键）：快速画出反应物和产物全部路易斯结构，明确识别双键（O=O、C=O、C=C）与三键（N≡N、C≡C、C≡O）。",
      "步骤 2（带系数清点总键数）：写出每种键的“单分子个数 × 方程式系数”，可全部列出（最稳妥）或消去未变键（最快）。",
      "步骤 3（严格用 断 − 成）：计算 ΔH°rxn = ΣD(broken) − ΣD(formed)；切忌误写成产物减反应物！",
      "步骤 4（反求未知键能验系数）：若已知 ΔH°rxn 反求某键能 x，例如求 CO₂ 中的 C=O 键能，方程里必是 2x 而非 x，解出后核查键能是否在合理正值区间（150–1100 kJ/mol）。"
    ]
  },
  "chemistry:6.8": {
    "rule": "ΔH°rxn = ΣnΔH°f(products) − ΣmΔH°f(reactants) (PRODUCTS MINUS REACTANTS); remember that a true formation equation forms EXACTLY 1 mole of product from standard-state elements (fractional reactant coefficients allowed), and elements in standard states (O₂(g), N₂(g), Br₂(l), C(graphite)) have ΔH°f = 0 even when omitted from the data table（生成焓口诀：产物减反应物，必乘系数、核物态、防负负得正；标准单质 ΔH°f = 0，考题表格常故意不列出！）。",
    "formulas": [
      {
        "label": "标准生成焓求反应焓变 (AP Equation Sheet Formula)",
        "expr": "ΔH°_reaction = Σ ΔH°_f(products) - Σ ΔH°_f(reactants)",
        "latex": [
          "\\Delta H^\\circ_{\\text{rxn}} = \\sum n\\,\\Delta H^\\circ_f(\\text{products}) - \\sum m\\,\\Delta H^\\circ_f(\\text{reactants})"
        ],
        "note": "来自 AP Chemistry Equation Sheet。虽公式表简写为 ΣΔH°f(products) − ΣΔH°f(reactants)，计算时必须分别乘以各自配平系数 n 与 m，并加中括号防止负负得正出错！"
      },
      {
        "label": "标准生成方程式判定标准 (Standard Formation Equation Check)",
        "expr": "Standard-state elements → 1 mol product  (ΔH°_rxn = ΔH°_f)",
        "latex": [
          "\\text{Elements (standard state)} \\longrightarrow 1\\ \\text{mol compound}, \\quad \\Delta H^\\circ_{\\text{rxn}} = \\Delta H^\\circ_f"
        ],
        "note": "三大检验缺一不可：① 右边系数必须是 1；② 左边只能是单质（绝不能出现 CO 等化合物）；③ 所有单质必须处于标准态（如 C(graphite)、Br₂(l)、I₂(s)、O₂(g)，不能是金刚石或 O₃）。"
      }
    ],
    "mechanisms": [
      {
        "title": "为何“产物减反应物”成立 (Decomposition-to-Elements Pathway)",
        "detail": "利用焓的状态函数性质，任何化学反应都可想象为两步：① 将全部反应物分解为标准态单质（此步恰好是各反应物生成反应的逆过程，焓变为 −ΣmΔH°f(reactants)）；② 再将这些单质合成目标产物（焓变为 +ΣnΔH°f(products)）。两步相加即得精确的 ΔH°rxn。"
      },
      {
        "title": "为何 AP 考题表格常故意省去 O₂(g)、N₂(g)、Fe(s) (Omitted Standard Elements)",
        "detail": "由于单质在其标准参考态下由自身生成自身没有发生任何变化，ΔH°f 严格等于 0 kJ/mol。AP 化学考题经常在数据表中故意不提供 O₂(g)、H₂(g)、Fe(s) 等标准态单质的 ΔH°f，以考查学生是否掌握“标准态单质生成焓为零”的核心概念。"
      },
      {
        "title": "为何标准生成焓法比键能法更精确 (Exact vs. Approximate)",
        "detail": "标准生成焓直接对应特定分子在特定物理相态（s、l、g、aq）下的实测热力学数据，已自动将分子内成键环境差异与分子间作用力（相变/水合能）全部包含在内，因此计算结果是精确值而非仅限气相的近似值。"
      }
    ],
    "diagram": {
      "type": "chem-enthalpy-formation",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "标准单质零基准面与生成焓路径图 (Elements Zero-Baseline & ΔH°f Diagram)",
      "axes": "顶层水平虚线：标准态单质基准面 (ΔH°f = 0)；向下箭头：反应物与产物的标准生成焓 ΔH°f；两平台高度差：ΔH°rxn = ΣΔH°f(prod) − ΣΔH°f(react)",
      "steps": [
        "1. 核对单质归零：先标出方程式中所有处于标准态的单质（如 O₂(g)、C(graphite)、Br₂(l)），令其 ΔH°f = 0。",
        "2. 分别打包括号求两项：单独算出 [Σ n ΔH°f(products)] 与 [Σ m ΔH°f(reactants)] 两个带正负号的总数。",
        "3. 带括号相减防符号翻车：写出 [产物总和] − [反应物总和]，尤其警惕“减去一个负数等于加上一个正数”。"
      ],
      "caption": "牢记口诀：生成焓（ΔH°f）= 产物 − 反应物；键能（Bond Enthalpy）= 反应物 − 产物——千万别串台！"
    },
    "apply": "先检验是否为标准态单质（标 0），再用中括号把产物和反应物分别按“系数 × ΔH°f”算清，最后带括号相减并核对单位 kJ/mol rxn。",
    "applySteps": [
      "步骤 1（检查状态与单质）：逐一核对每个物种的相态 (s)/(l)/(g)/(aq)，不要把 H₂O(l) 与 H₂O(g) 查错行；标准态单质直接代 0。",
      "步骤 2（带系数分块求和）：分别计算 P = Σ n ΔH°f(products) 和 R = Σ m ΔH°f(reactants)，绝不漏乘化学计量系数。",
      "步骤 3（中括号防符号失误）：写出 ΔH°rxn = (P) − (R)，仔细处理 −(−a) = +a 的双负号运算。",
      "步骤 4（反求未知 ΔH°f）：把未知物的系数写进方程（如 4x），先移项解出 4x，最后务必除以系数 4 得到 1 mol 的 ΔH°f！"
    ]
  },
  "chemistry:6.9": {
    "rule": "Lock each given equation using a UNIQUE target species (species appearing in only one given equation) to fix its direction and multiplier immediately, verify that all non-target species cancel in both coefficient and physical state, then ADD the modified ΔH values（盖斯定律秒杀法：先找“只出现在一个已知方程中的目标物种”锁定各方程的方向与倍数，核验无关物种按相同物态全部抵消，最后把调整后的 ΔH 直接相加）。",
    "formulas": [
      {
        "label": "盖斯定律总焓变公式 (Hess's Law Summation)",
        "expr": "ΔH_overall = ΔH₁' + ΔH₂' + ΔH₃' + ...",
        "latex": [
          "\\Delta H^\\circ_{\\text{overall}} = \\sum_{i} c_i \\,\\Delta H^\\circ_i"
        ],
        "note": "其中 c_i 为对第 i 个已知方程所做的缩放与反向因子（反向取负，缩放乘相应倍数）。切记：方程相加时 ΔH 是相加（Unit 7 平衡常数 K 才是相乘，严禁混淆！）。"
      },
      {
        "label": "离子晶体溶解焓循环 (Dissolution Hess Cycle)",
        "expr": "ΔH°_soln = ΔH°_lattice dissociation (>0) + ΔH°_hydration (<0)",
        "latex": [
          "\\Delta H^\\circ_{\\text{soln}} = \\Delta H^\\circ_{\\text{lattice\\ dissoc}} + \\Delta H^\\circ_{\\text{hydration}}"
        ],
        "note": "晶格拆解为气态离子（NaCl(s) → Na⁺(g) + Cl⁻(g)）强吸热，气态离子水合（Na⁺(g) + Cl⁻(g) → Na⁺(aq) + Cl⁻(aq)）强放热，两者代数和即为实测溶解焓。"
      }
    ],
    "mechanisms": [
      {
        "title": "为何假想分步途径也能得出精确 ΔH (Validity of Hypothetical Steps)",
        "detail": "固体 NaCl 溶于水时并不会真的先汽化成气态 Na⁺(g) 与 Cl⁻(g) 再被水包裹，但因为焓是状态函数（好比爬山的海拔差只看起点和山顶高度，与路线无关），通过“拆成气态离子 + 气态离子水合”两步算出的总焓变与烧杯中的实际溶解焓严格相等。"
      },
      {
        "title": "唯一物种锚定策略的代数本质 (Unique-Species Anchor Method)",
        "detail": "当已知方程中 O₂(g) 或 H₂O(l) 同时出现在好几个方程里时，千万不要拿它们作为配平起点！先找只出现在某一个方程中的“独有物种”（如 C₂H₂ 或 C(s)），一眼就能唯一确定该方程要不要翻转、要乘几倍；剩余共有物种（如 O₂、CO₂）会在最后自动精准抵消，正好充当自检防错阀。"
      },
      {
        "title": "相态不匹配就不能抵消 (Phase Matching Requirement)",
        "detail": "如果方程 1 右侧是 H₂O(g)，而方程 2 左侧是 H₂O(l)，两者绝不能直接消去！它们之间还差一个 H₂O(l) → H₂O(g)（ΔH_vap）的相变热化学方程。核查每个物种括号里的 (s)、(l)、(g) 是盖斯定律满分的必备动作。"
      }
    ],
    "diagram": {
      "type": "chem-hess-cycle",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "盖斯定律等价路径与焓循环模型 (Hess's Law Equivalent Pathways & Cycle)",
      "axes": "直接路径：Initial State → Final State (ΔH_target)；分步路径：Initial State → Step 1 (ΔH₁') → Step 2 (ΔH₂') → Final State，满足 ΔH_target = ΔH₁' + ΔH₂'",
      "steps": [
        "1. 锚定独有物种：逐个查看目标方程中的物种，锁定只在一个已知方程中出现的物种，直接确定该已知方程的正反与倍率。",
        "2. 重写调整后的方程与 ΔH'：反向必变号，系数乘/除 c 则 ΔH 同步乘/除 c，把修改后的 ΔH' 整齐列在右侧。",
        "3. 叠加消元与求和：将调整后的方程左右分别相加，确认所有中间物种（连同物理状态）完全抵消并还原目标方程，再把所有 ΔH' 代数相加。"
      ],
      "caption": "无论经过多少步实际或假想中间态，只要始末状态与聚集态完全相同，各步 ΔH 之和必严格等于目标反应的 ΔH。"
    },
    "apply": "遵循“先锚定独有物种 → 写出调整系数与 ΔH' → 核对消元与相态 → 代数相加”四步流程，既快又零失误。",
    "applySteps": [
      "步骤 1（圈出目标方程中的独有物种）：跳过在多个已知方程重复出现的 O₂、CO₂、H₂O，先用只出现一次的物种确定每个已知方程的方向和乘数。",
      "步骤 2（同步更新 ΔH 符号与倍率）：在草稿上写清标注（如 “−(1)”、“2 × (2)”、“½ × (3)”），避免只改方程忘了改 ΔH 或反过来。",
      "步骤 3（检查中间物与相态抵消）：确认不在目标方程中的所有物种在左右两侧系数、相态完全一致并消尽，如有剩余立即排查倍率。",
      "步骤 4（代数求和并核查合理性）：把全部调整后的 ΔH' 带符号相加；切记盖斯定律是加减法，不要误做乘除法（那是 Unit 7 平衡常数 K 的规则）。"
    ]
  },
  "chemistry:7.1": {
    "rule": "At equilibrium, rates are EQUAL (rate(f) = rate(r) ≠ 0) and concentrations are CONSTANT—never assume reactant and product concentrations are equal（平衡的核心定义是“正逆速率相等且非零、各组分浓度恒定”，绝不等同于“反应物与生成物浓度相等”）。",
    "formulas": [
      {
        "label": "动态平衡的速率判据 (Rate Criterion for Dynamic Equilibrium)",
        "expr": "rate_forward = rate_reverse > 0",
        "latex": [
          "\\text{rate}_{\\text{forward}} = \\text{rate}_{\\text{reverse}} > 0"
        ],
        "note": "正、逆反应在微观粒子层面仍在持续高速进行，只是单位时间内生成与消耗的分子数完全抵消，因此宏观净变化量为零。"
      },
      {
        "label": "宏观可观测量恒定判据 (Constant Macroscopic Properties)",
        "expr": "d[X]/dt = 0, dP_X/dt = 0 (for all species X)",
        "latex": [
          "\\frac{\\Delta [\\mathrm{X}]}{\\Delta t} = 0, \\quad \\frac{\\Delta P_{\\mathrm{X}}}{\\Delta t} = 0 \\quad (\\text{at constant } T)"
        ],
        "note": "恒温密闭体系中，所有物质的浓度 [X]、分压 P_X、溶液吸光度/颜色及体系总压不再随时间变化，即表明已达平衡；但 [Reactants] 与 [Products] 通常并不相等。"
      }
    ],
    "mechanisms": [
      {
        "title": "分子碰撞频率的自我调节 (Self-Regulating Collision Rates)",
        "detail": "若密闭容器初始仅装入反应物，初始时反应物浓度最高、有效碰撞最频繁（\\(\\text{rate}_f\\) 最大），而生成物浓度为零（\\(\\text{rate}_r = 0\\)）。随着反应进行，反应物减少使 \\(\\text{rate}_f\\) 下降，生成物增多使 \\(\\text{rate}_r\\) 上升，直到两速率精准汇合，体系进入动态平衡。"
      },
      {
        "title": "微观持续转换与宏观静止的统一 (Microscopic Activity vs. Macroscopic Constancy)",
        "detail": "例如在装有饱和 NaCl 溶液及底部 NaCl(s) 晶体的烧杯中，单个 Na⁺ 与 Cl⁻ 离子不断从晶体表面脱离进入溶液，同时等量离子不断碰撞并重新沉积到晶格上。宏观上固体质量与溶液浓度恒定，微观上晶体形状甚至会在漫长时间中因重结晶而缓缓改变。"
      },
      {
        "title": "密闭容器对气相平衡的必要性 (Requirement of a Closed Container)",
        "detail": "若敞口放置液态溴 Br₂(l) 或加热 CaCO₃(s)，气态产物 Br₂(g) 或 CO₂(g) 会不断逸散到空气中，导致逆过程速率永远低于正过程速率，反应将一直单向进行直至消耗殆尽，无法建立动态平衡。"
      }
    ],
    "diagram": {
      "type": "chem-dynamic-eq",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "动态平衡的双曲线模型 (Dynamic Equilibrium: Rates vs. Concentrations)",
      "axes": "左图：正逆反应速率 Rate vs. 时间 Time（在 t_eq 汇合于同一非零水平线）；右栏：动态平衡宏观浓度恒定但通常不相等 ([R] ≠ [P]) 核心判据",
      "steps": [
        "1. 读左图速率曲线：起始仅有反应物时 Rate_fwd 最大、Rate_rev = 0；随反应推进前者下降、后者上升，在 t_eq 时刻精确重合于同一非零水平速率（Rate_fwd = Rate_rev > 0）。",
        "2. 对照右栏浓度铁律：t_eq 之后微观正逆转化仍在持续进行（动态），宏观各物质浓度保持恒定不变，但平衡时 [Reactants] 与 [Products] 绝大多数情况下并不相等！",
        "3. 辨识常见陷阱：若某图中平衡时“正逆速率掉到 0”或硬性要求“[反应物] = [生成物]”，在 AP 选择题中必为错误表述。"
      ],
      "caption": "平衡的标志是“速率重合且非零，浓度水平恒定”；浓度曲线交点通常不代表达到平衡，真正进入平衡以曲线变为水平为准。"
    },
    "apply": "判断体系是否处于动态平衡时，严格套用 AP 阅卷三要件：① 密闭恒温体系；② 宏观量（浓度/分压/颜色）不再随时间变化；③ 正逆反应速率相等且均不为零。",
    "applySteps": [
      "步骤 1（读数据找平台）：在浓度-时间表或曲线中，寻找所有物质的数值首次同时不再随时间变化的时刻 \\(t_{\\text{eq}}\\)。",
      "步骤 2（识别偷换概念）：立即排除把“平衡”说成“反应停止（rates = 0）”或“反应物与生成物浓度相等（[reactants] = [products]）”的错误表述。",
      "步骤 3（检查体系密闭性）：确认是否存在气体逸散的敞口条件；敞口中挥发性液体或产气反应不能建立平衡。",
      "步骤 4（规范 FRQ 得分句）：作答平衡解释题时，务必写出 \"the rate of the forward process equals the rate of the reverse process, and both remain nonzero, so macroscopic concentrations remain constant\"。"
    ]
  },
  "chemistry:7.2": {
    "rule": "Compare instantaneous rates to predict net shift: rate(f) > rate(r) moves forward (forming products), rate(r) > rate(f) moves in reverse (forming reactants), and a catalyst scales both rates equally without altering equilibrium（净方向看瞬时速率差：正快向右、逆快向左、相等平衡；催化剂等比例放大正逆速率，只加速到达平衡而不改变平衡常数 K）。",
    "formulas": [
      {
        "label": "净反应方向与正逆速率判据 (Net Direction Criterion)",
        "expr": "rate_f > rate_r => forward; rate_r > rate_f => reverse; rate_f = rate_r => equilibrium",
        "latex": [
          "\\text{rate}_f > \\text{rate}_r \\implies \\text{net forward (}\\rightarrow\\text{)}",
          "\\text{rate}_r > \\text{rate}_f \\implies \\text{net reverse (}\\leftarrow\\text{)}"
        ],
        "note": "即使平衡常数 K 很大，若某一瞬间体系中加入了过量生成物导致瞬时 rate_r > rate_f，反应仍会先向逆方向净移动直到两速率相等！"
      },
      {
        "label": "基元可逆反应的动力学-平衡关联 (Kinetics-Equilibrium Link)",
        "expr": "k_f [A][B] = k_r [C][D]  =>  K_c = k_f / k_r",
        "latex": [
          "k_f [\\mathrm{A}][\\mathrm{B}] = k_r [\\mathrm{C}][\\mathrm{D}] \\implies K_c = \\frac{[\\mathrm{C}][\\mathrm{D}]}{[\\mathrm{A}][\\mathrm{B}]} = \\frac{k_f}{k_r}"
        ],
        "note": "此式直接解释两件事：① 若 \\(k_f \\gg k_r\\)，则 \\(K_c \\gg 1\\)（产物占优）；② 加入催化剂使 \\(k_f\\) 与 \\(k_r\\) 乘以同一因子 \\(c\\)，比值 \\((c\\,k_f)/(c\\,k_r) = k_f/k_r = K_c\\) 严格不变。"
      }
    ],
    "mechanisms": [
      {
        "title": "从纯生成物出发趋向平衡 (Approaching Equilibrium from Pure Products)",
        "detail": "平衡并非只能从左侧反应物出发建立。若密闭容器初始仅装入纯生成物（如纯 HI(g)），则 t = 0 时 \\(\\text{rate}_f = 0\\) 而 \\(\\text{rate}_r > 0\\)。随着 HI 分解生成 H₂ 与 I₂，\\(\\text{rate}_r\\) 逐渐减小、\\(\\text{rate}_f\\) 从零开始增大，直至两速率在平衡点汇合，且最终达到的平衡比例与从等量 H₂ + I₂ 出发完全一致。"
      },
      {
        "title": "瞬时速率与速率常数的区分 (Instantaneous Rates vs. Rate Constants)",
        "detail": "速率常数 \\(k_f\\) 与 \\(k_r\\) 只取决于温度和催化剂，而瞬时速率 \\(\\text{rate}_f = k_f[\\text{Reactants}]\\) 与 \\(\\text{rate}_r = k_r[\\text{Products}]\\) 还取决于当前浓度。因此即便 \\(k_f > k_r\\)（即 \\(K > 1\\)），在生成物浓度极高的瞬间依然可能出现 \\(\\text{rate}_r > \\text{rate}_f\\)，从而驱动净逆反应。"
      },
      {
        "title": "催化剂对双向势垒的对称影响 (Symmetric Barrier Lowering by a Catalyst)",
        "detail": "在反应能量-进程图（Reaction Coordinate Diagram）中，催化剂提供一条过渡态能量更低的新路径，但反应物与生成物的基态能级都不变，因此正反应活化能 \\(E_{a,f}\\) 与逆反应活化能 \\(E_{a,r}\\) 减少的数值 \\(\\Delta E_a\\) 完全相同。由阿伦尼乌斯方程 \\(k = Ae^{-E_a/RT}\\)，\\(k_f\\) 与 \\(k_r\\) 乘以相同的因子 \\(e^{\\Delta E_a/RT}\\)，故平衡位置完全不动。"
      }
    ],
    "diagram": {
      "type": "chem-reversible-rates",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "正逆反应速率演进与催化对照图 (Forward vs. Reverse Rate Evolution)",
      "axes": "三栏动力学方向判据卡片：左 Rate_fwd > Rate_rev（净正向反应，Q < K）｜ 中 Rate_fwd = Rate_rev（动态平衡，Q = K）｜ 右 Rate_rev > Rate_fwd（净逆向反应，Q > K）",
      "steps": [
        "1. 比较瞬时正逆速率：只要 Rate_fwd > Rate_rev，体系就处于净正向推进阶段（反应物净减少、生成物净增加）。",
        "2. 锁定平衡判据：当且仅当 Rate_fwd = Rate_rev > 0 时，净变化速率为零，体系建立动态平衡（此时 Q = K）。",
        "3. 判断逆向弛豫与催化剂效应：若产物过多使 Rate_rev > Rate_fwd（Q > K），体系净逆向移动直至重新相等；加入催化剂会同等倍数提高正逆速率，提前到达平衡但不改变平衡组成。"
      ],
      "caption": "正逆速率哪条在上方就往哪边净移动；催化剂把双向速率同步抬升，让体系更快抵达完全相同的平衡组成。"
    },
    "apply": "面对速率曲线或速率常数数据，先区分“给定瞬间的瞬时速率（rate）”与“仅随温度变化的速率常数（k）”，再用两者的大小关系判定净方向和 K。",
    "applySteps": [
      "步骤 1（明确已知量类型）：看清题干给出的是瞬时速率（单位 M/s，比较 \\(\\text{rate}_f\\) vs \\(\\text{rate}_r\\) 定方向）还是速率常数（\\(k_f, k_r\\)，相除 \\(k_f/k_r\\) 求 K）。",
      "步骤 2（由快减慢增追踪曲线）：正在被消耗的一侧速率随时间下降，正在被生成的一侧速率随时间上升，直至汇合。",
      "步骤 3（独立检验方向与 K）：记住 \\(K > 1\\) 绝不自动意味着当前净向右！当前方向必须看瞬时 \\(\\text{rate}_f\\) 与 \\(\\text{rate}_r\\)（或后续 7.3 的 Q 与 K）。",
      "步骤 4（秒杀催化剂题）：看到 \"catalyst added\" 立即套用标准结论：faster attainment of equilibrium, larger \\(k_f\\) and \\(k_r\\) by the same factor, NO change in equilibrium position or K。"
    ]
  },
  "chemistry:7.3": {
    "rule": "Products over reactants raised to stoichiometric powers, omitting pure solids (s) and pure liquids (l): if Q < K the reaction shifts right, if Q = K it is at equilibrium, and if Q > K it shifts left（产物幂次比除以反应物幂次比，纯固纯液一律省略；Q < K 向右、Q = K 平衡、Q > K 向左）。",
    "formulas": [
      {
        "label": "浓度反应商与浓度平衡常数 (Qc & Kc — AP Equation Sheet)",
        "expr": "Kc = [C]^c [D]^d / ([A]^a [B]^b)  for  aA + bB ⇌ cC + dD",
        "latex": [
          "a\\mathrm{A} + b\\mathrm{B} \\rightleftharpoons c\\mathrm{C} + d\\mathrm{D}",
          "K_c = \\frac{[\\mathrm{C}]^c [\\mathrm{D}]^d}{[\\mathrm{A}]^a [\\mathrm{B}]^b}, \\quad Q_c = \\frac{[\\mathrm{C}]_t^c [\\mathrm{D}]_t^d}{[\\mathrm{A}]_t^a [\\mathrm{B}]_t^b}"
        ],
        "note": "来自 AP Chemistry Equation Sheet。方括号 [ ] 仅用于气态 (g) 与水溶液 (aq) 物种的摩尔浓度（mol/L）；纯固体 (s) 与纯液体 (l) 不写入。K 与 Q 均无单位（dimensionless）。"
      },
      {
        "label": "压强反应商与压强平衡常数 (Qp & Kp — AP Equation Sheet)",
        "expr": "Kp = (P_C)^c (P_D)^d / ((P_A)^a (P_B)^b)",
        "latex": [
          "K_p = \\frac{(P_{\\mathrm{C}})^c (P_{\\mathrm{D}})^d}{(P_{\\mathrm{A}})^a (P_{\\mathrm{B}})^b}, \\quad Q_p = \\frac{(P_{\\mathrm{C}})_t^c (P_{\\mathrm{D}})_t^d}{(P_{\\mathrm{A}})_t^a (P_{\\mathrm{B}})_t^b}"
        ],
        "note": "来自 AP Chemistry Equation Sheet。Kp/Qp 仅包含气体分压（常用 atm 或 bar），FRQ 中切忌在 Kp 表达式里误用浓度方括号 [ ]！按 AP Fall 2024+ CED，不考 Kp 与 Kc 之间的 Δn 换算公式。"
      }
    ],
    "mechanisms": [
      {
        "title": "为何纯固体与纯液体不进入 Q 和 K (Why Pure Solids & Liquids Are Omitted)",
        "detail": "纯固体或纯液体的“有效浓度”（密度除以摩尔质量）在恒温下是一个恒定常数，不会随样品质量增减而改变；在热力学活度体系中其相对活度严格等于 1，因此乘除 1 对表达式数值无任何影响。"
      },
      {
        "title": "Q 向 K 逼近的动力学方向性 (Driving Q Toward K)",
        "detail": "因为 \\(Q = \\text{Products} / \\text{Reactants}\\)，当 \\(Q < K\\) 时说明当前分子（产物）相对偏小、分母（反应物）偏大，于是正反应速率大于逆反应速率，体系向右净转化使分子增大、分母减小，直到 \\(Q = K\\)；反之若 \\(Q > K\\)，产物偏多导致逆速率更大，体系向左净转化使 Q 减小直至等于 K。"
      },
      {
        "title": "符号规范与分数/零状态识别 (Notation & Zero-Species Checks)",
        "detail": "若某瞬间某种产物浓度为 0，则 \\(Q = 0 < K\\)（必向右）；若某种反应物浓度为 0（且产物非零），则 \\(Q \\to \\infty > K\\)（必向左）。务必在代入数值前核对所有物种的相态标记 (s)、(l)、(aq)、(g)。"
      }
    ],
    "diagram": {
      "type": "chem-q-vs-k-line",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "Q 与 K 数轴方向判定模型 (Q vs. K Number-Line Direction Model)",
      "axes": "横轴（对数刻度）：从 0（纯反应物）→ K（平衡锚点）→ ∞（纯生成物）",
      "steps": [
        "1. 正确写出表达式：产物在分子、反应物在分母，各取配平系数为指数，划掉所有 (s) 和 (l)。",
        "2. 算 Q 并标在数轴上：把当前瞬间的浓度或分压代入求 Q，看 Q 落在平衡点 K 的左侧还是右侧。",
        "3. 沿箭头指向 K 移动：Q 在 K 左边（Q < K）→ 箭头向右（生成更多产物）；Q 在 K 右边（Q > K）→ 箭头向左（生成更多反应物）。"
      ],
      "caption": "技巧口诀：按字母顺序写 Q 和 K 时，不等号开口方向即指向移动方向——Q < K 开口指右（向右移动），K < Q 开口指左（向左移动）！"
    },
    "apply": "遇到书写表达式或预测方向的题目，先逐一圈出物相符号划除 (s)/(l)，再代入瞬时数据算出 Q 并与 K 比较。",
    "applySteps": [
      "步骤 1（核对配平与相态）：确认方程式已配平，划掉纯固体 (s) 与纯液体 (l)（注意 H₂O(l) 省略，但 H₂O(g) 必须保留！）。",
      "步骤 2（区分括号规范）：写 Kc/Qc 用方括号 [X]；写 Kp/Qp 用分压符号 P_X 或 (P_X)，不要在 Kp 中出现 [ ]。",
      "步骤 3（严谨代入指数）：把每个系数的幂次逐一核对，尤其避免漏掉平方或立方（如 3 H₂ 对应 [H₂]³）。",
      "步骤 4（写出比较得分句）：算出具体 Q 值后，在 FRQ 中务必明确写 \"Because Q < K (or Q > K), the reaction proceeds in the forward (or reverse) direction to reach equilibrium\"。"
    ]
  },
  "chemistry:7.4": {
    "rule": "Always convert moles to molarity (M = mol / V) before plugging into Kc, ensure the Change row obeys exact stoichiometric coefficients, and plug ONLY equilibrium-row values into K（代入 Kc 前务必除以体积化为摩尔浓度，变化行严守系数比，最终只代入 E 行平衡值）。",
    "formulas": [
      {
        "label": "ICE 表标准构建法 (ICE Table Structure)",
        "expr": "E = I + C  (with C proportional to balanced coefficients)",
        "latex": [
          "[\\mathrm{X}]_{\\text{eq}} = [\\mathrm{X}]_0 \\pm \\nu_{\\mathrm{X}} x, \\quad [\\mathrm{X}] = \\frac{n_{\\mathrm{X}}}{V_{\\text{L}}}"
        ],
        "note": "既可用摩尔数完成 I-C-E 再在最后一步统一除以体积 V，也可一开始就化为摩尔浓度填表——切忌直接把非 1 L 容器里的摩尔数代入 Kc！"
      },
      {
        "label": "道尔顿总压联立求 Kp (Dalton's Law + Kp)",
        "expr": "P_total,eq = Σ P_i,eq",
        "latex": [
          "P_{\\text{total, eq}} = \\sum_{i} P_{i,\\text{eq}}"
        ],
        "note": "如 A(g) ⇌ B(g) + C(g) 从纯 A（初压 P₀）出发，则平衡时 P_total = (P₀ − x) + x + x = P₀ + x，由此一步解出 x = P_total − P₀，再算 Kp。"
      }
    ],
    "mechanisms": [
      {
        "title": "实验曲线平台值与化学计量互检 (Cross-Checking Graph Plateaus via Stoichiometry)",
        "detail": "对于 A(g) ⇌ 2 B(g)，若 [A] 从初始 0.80 M 降至平衡 0.50 M（Δ[A] = −0.30 M），则 [B] 必然同步上升 2 × 0.30 = +0.60 M（从 0 升至 0.60 M）。读图后先验算 Δ[B]/|Δ[A]| = 2，即可确保方程式与读数无误，再代入平衡平台值求 Kc。"
      },
      {
        "title": "为何体积 V 在 Δn ≠ 0 时会彻底改变 Kc 计算 (Why Volume Matters When Δn ≠ 0)",
        "detail": "当反应前后气体总系数不等（如 CO + 2 H₂ ⇌ CH₃OH，Δn = 1 − 3 = −2）时，Kc = (n_CH₃OH / V) / [(n_CO / V)(n_H₂ / V)²] = V² · n_CH₃OH / (n_CO · n_H₂²)。若容器为 2.0 L 却忘除体积，算出的 Kc 将整整偏小 2² = 4 倍！"
      },
      {
        "title": "总压测量反推气相分压 (Deriving Partial Pressures from Total Pressure)",
        "detail": "实验室里压强计直接测出的是混合气体总压 P_total。在恒温恒容下，各气体分压正比于其摩尔数，因此直接在压强单位（atm）下建立 ICE 表并令平衡行各分压之和等于 P_total，即可无须借助温度 T 或体积 V 直接解出所有平衡分压与 Kp。"
      }
    ],
    "diagram": {
      "type": "chem-calc-k-ice",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "ICE 表与平衡常数计算流程图 (ICE Table to K Workflow)",
      "axes": "左侧：原始实验数据（摩尔数/体积或初始分压/总压）→ 中央：I-C-E 三行矩阵 → 右侧：代入 Kc / Kp 求解",
      "steps": [
        "1. 统一量纲入表：求 Kc 一律先化为 mol/L（M = mol / V）；求 Kp 一律用分压（atm），忽略纯固体与纯液体。",
        "2. 用唯一已知平衡量定 x：利用题目给定的某物种平衡浓度/分压或平衡总压解出变化量 x，再按系数比填满整个 E 行。",
        "3. 代入质量作用表达式并验算：只把 E 行数值代入 K，核对分子分母及每个系数指数，保留合理有效数字。"
      ],
      "caption": "ICE 表是 Unit 7 定量计算的核心工具：先化单位、严守系数、只代 E 行。"
    },
    "apply": "面对一切“已知初始量与部分平衡信息求 K”的题目，立刻画出标准 ICE 表，把已知信息填入对应格子，解出变化量 x 后再代入 K 表达式。",
    "applySteps": [
      "步骤 1（检查容器体积）：看到 moles 和容器体积 V ≠ 1.0 L，第一时间除以 V 转为摩尔浓度 M，从源头杜绝漏除体积的失误。",
      "步骤 2（建立三行 ICE 表）：写出方程式，逐列对齐填入 Initial、Change（带正负号与系数，如 −x、−2x、+x）和 Equilibrium。",
      "步骤 3（锁定变化量 x）：根据给出的某物种平衡量（或道尔顿总压 P_total = Σ P_i）解出 x，算出所有物种的 E 行平衡值。",
      "步骤 4（代入 K 并复核指数）：写出完整 K 表达式，把 E 行数值代入并再次核对幂次与有效数字，注意最终 K 不带单位。"
    ]
  },
  "chemistry:7.5": {
    "rule": "K ≫ 1 means products dominate at equilibrium, K ≪ 1 means reactants dominate, and K NEVER tells you reaction speed—fast vs. slow is controlled by activation energy E_a, not K（K 极大偏产物、K 极小偏反应物；K 只管“能进行多彻底”，绝不管“走得多快”）。",
    "formulas": [
      {
        "label": "K 数量级与平衡组成三分区 (Magnitude Regimes of K)",
        "expr": "K >> 1 => [Products] >> [Reactants]; K << 1 => [Reactants] >> [Products]",
        "latex": [
          "K \\gg 1 \\;(\\text{e.g., } > 10^3) \\implies [\\text{Products}]_{\\text{eq}} \\gg [\\text{Reactants}]_{\\text{eq}}",
          "K \\ll 1 \\;(\\text{e.g., } < 10^{-3}) \\implies [\\text{Reactants}]_{\\text{eq}} \\gg [\\text{Products}]_{\\text{eq}}"
        ],
        "note": "当 K 极大时可视作按限量反应物（limiting reactant）几乎 100% 转化；当 K 极小时反应物消耗量 x 极微，满足 [Reactant]_eq ≈ [Reactant]₀。"
      }
    ],
    "mechanisms": [
      {
        "title": "对数尺度上的平衡倾斜 (Logarithmic Sensitivity of Composition to K)",
        "detail": "对于 A ⇌ B，K = [B]/[A]。当 K = 10⁶ 时，平衡态平均每 1,000,000 个 B 分子仅剩 1 个 A 分子（几乎完全反应）；当 K = 10⁻⁶ 时，平均每 1,000,000 个 A 分子仅生成 1 个 B 分子（几乎未反应）。"
      },
      {
        "title": "为何 K 极大的反应室温下仍可能“纹丝不动” (Large K Yet Kinetically Slow)",
        "detail": "例如 2 H₂(g) + O₂(g) ⇌ 2 H₂O(g) 在 298 K 时 Kp ≈ 10⁸⁰（极度倾向生成水），但把 H₂ 和 O₂ 混在室温密闭瓶中放几天几乎测不到水，因为断裂 H–H 与 O=O 强键所需的活化能 E_a 很高，分子碰撞越过势垒的速率极低（kinetically inert / under kinetic control），直到点火或加铂催化剂才瞬间爆发。"
      },
      {
        "title": "极端 K 值的计算简化思路 (Simplifying Calculations Using Extreme K)",
        "detail": "面对 K ≪ 1（如 10⁻³¹）的平衡，可直接近似认为反应物浓度几乎未减少（[Reactant]_eq ≈ [Reactant]₀），瞬间估算出微量产物的数量级，无需繁琐解方程。"
      }
    ],
    "diagram": {
      "type": "chem-k-magnitude",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "平衡常数 K 的数量级光谱与微粒分布图 (K Magnitude Spectrum)",
      "axes": "核心模块布局：K &lt;&lt; 1 (e.g. 10⁻⁸) ｜ K ≈ 1 (0.01 to 100) ｜ K &gt;&gt; 1 (e.g. 10⁺⁸)",
      "steps": [
        "1. 看科学记数法指数：先比 10 的幂次（正大指数 → 产物主导；负大指数 → 反应物主导）。",
        "2. 映射到平衡微粒箱：K ≫ 1 的微粒箱里几乎全是产物分子；K ≪ 1 的微粒箱里几乎全是反应物分子。",
        "3. 警惕速率陷阱：若选项把“K 大”等同于“反应快（fast rate）”，立刻排除！"
      ],
      "caption": "K 越大平衡越靠右、产物占比越高；但无论 K 是 10⁸⁰ 还是 10⁻⁸⁰，都不能用来判断反应速率的快慢。"
    },
    "apply": "比较不同反应的进行程度时直接比较 K 的指数级（需先注意同类型化学计量），同时严防把热力学 K 与动力学速率混为一谈的命题陷阱。",
    "applySteps": [
      "步骤 1（定位 K 区间）：判断给定 K 属于 K ≫ 1、K ≈ 1 还是 K ≪ 1，立刻定性锁定哪一侧物种浓度占绝对优势。",
      "步骤 2（对比多个反应）：在同配平形式下，K 越大的反应平衡时产物与反应物之比越高、越接近完全反应。",
      "步骤 3（极小 K 速算）：遇到 K ≪ 1（如 10⁻³¹），直接令 [Reactant]_eq ≈ [Reactant]₀，一步开方/求解微量产物浓度。",
      "步骤 4（切断“K = 速率”误区）：任何声称“K 大所以反应快”或“没看到产物所以 K 一定很小”的选项，都用“高活化能 E_a 导致动力学缓慢”予以排除。"
    ]
  },
  "chemistry:7.6": {
    "rule": "Reverse → 1/K, multiply coefficients by n → K^n, add equations → multiply K values (K_overall = K₁ × K₂); never negate or add K values like ΔH（反向取倒、倍乘取幂、相加取积；切忌把 ΔH 的变号和加法误用到 K 上）。",
    "formulas": [
      {
        "label": "方程式三大变形法则 (Three Algebraic Rules for K)",
        "expr": "Reverse: 1/K | Multiply by n: K^n | Add steps: K1 * K2",
        "latex": [
          "\\text{Reverse: } K_{\\text{rev}} = \\frac{1}{K}, \\qquad \\text{Scale by } n\\text{: } K' = K^n",
          "\\text{Add Step 1 + Step 2: } K_{\\text{overall}} = K_1 \\times K_2"
        ],
        "note": "若同时反向且系数同乘 n（如反向并减半，n = 1/2），则 \\(K' = (1/K)^n = K^{-n}\\)，先倒再开方与先开方再倒结果完全一致！"
      },
      {
        "label": "中间体对消代数本质 (Algebraic Cancellation of Intermediates)",
        "expr": "K_overall = K1 * K2 = ([B]/[A]) * ([C]/[B]) = [C]/[A]",
        "latex": [
          "K_{\\text{overall}} = K_1 \\times K_2 = \\frac{[\\mathrm{H}^+][\\mathrm{HCO}_3^-]}{[\\mathrm{H}_2\\mathrm{CO}_3]} \\times \\frac{[\\mathrm{H}^+][\\mathrm{CO}_3^{2-}]}{[\\mathrm{HCO}_3^-]} = \\frac{[\\mathrm{H}^+]^2[\\mathrm{CO}_3^{2-}]}{[\\mathrm{H}_2\\mathrm{CO}_3]}"
        ],
        "note": "分子与分母中的中间物种（如 HCO₃⁻）在相乘时精准约去，这正是“反应相加、K 相乘”的数学根源。"
      }
    ],
    "mechanisms": [
      {
        "title": "为什么 K 遵循乘幂法则而非加减法则 (Logarithmic Origin of K Rules)",
        "detail": "从质量作用表达式直接可见：将所有系数乘以 2 时，表达式中每一项浓度都变成平方，整体恰好是原分式的平方 \\(K^2\\)；将两个平衡相乘时，共同出现的中间物种分别位于分子和分母而被约掉，留下总反应的质量作用比。热力学上这对应于 Unit 9 的 \\(\\Delta G^\\circ = -RT\\ln K\\)（自由能相加即对数相加，等价于真数 K 相乘）。"
      },
      {
        "title": "分步目标匹配策略 (Target-Equation Matching Strategy)",
        "detail": "面对多步组合题时，先在目标总方程式中挑选“只出现在某一个已知分步中”的独特物种（anchor species），立刻锁定该步是否需要反向以及需要乘以几倍，然后同步变换对应 K 值，最后把各步相加验证中间体是否彻底消去，再把变换后的各 K 相乘。"
      },
      {
        "title": "纯固体在多步相加中的消去检验 (Handling Pure Solids in Multistep Sums)",
        "detail": "即使某步含有纯固体（如 C(s)），虽然它不出现在单个 K 表达式中，但在加和方程式时仍须严格按化学计量核对左右两侧原子守恒，确保目标方程式完全匹配后再做 K 的乘除运算。"
      }
    ],
    "diagram": {
      "type": "chem-k-manipulations",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "ΔH 与 K 变形规律对比矩阵 (K vs. ΔH Manipulation Comparison)",
      "axes": "三行操作：反向（Reverse）、系数乘 n（Scale × n）、方程相加（Sum）｜两列对比：ΔH（线性运算）vs. K（幂乘运算）",
      "steps": [
        "1. 对照目标方程式定操作：逐个检查已知分步是否需要翻转方向或整体乘以因子 n（如 2 或 1/2）。",
        "2. 同步改写每步平衡常数：翻转 → 写 1/K；系数乘 n → 写 Kⁿ（切勿写成 −K 或 nK！）。",
        "3. 验算加和并连乘：把变换后的方程式相加确认中间体完全约去、总式一字不差，再将变换后的各 K 全部相乘。"
      ],
      "caption": "口诀对比：ΔH 是“变号、倍乘、相加”；K 是“取倒、乘方、相乘”——一字之差就是满分与零分的分水岭！"
    },
    "apply": "解题时把“已知方程 → 变形方程 → 变形后 K”三栏并排写出，先确保方程相加严格还原目标总式，再做最终乘法。",
    "applySteps": [
      "步骤 1（定位锚点物种）：在目标总反应里找出仅出现于某一步的独特物质，确定每一步所需的翻转与缩放倍数 n。",
      "步骤 2（写出变形后的分步与 K′）：反向必写 1/K，乘 n 必写 Kⁿ；既反向又乘 n 则写 1/Kⁿ（或 (1/K)ⁿ）。",
      "步骤 3（逐项划消核对总式）：把变形后的各方程式左右分别相加，划去左右相同的中间体，确认最终总式与题目完全一致。",
      "步骤 4（连乘求 K_overall 并估量级）：把所有变形后的 K′ 相乘，用科学记数法独立核对 10 的指数，确保没有误用加法。"
    ]
  },
  "chemistry:7.7": {
    "rule": "Choose the AP-aligned algebra shortcut: isolate the single unknown directly, take the square root of a perfect square, or apply the small-x approximation (checking x / [init] ≤ 5%)—and always check whether the question asks for x, 2x, or [init] − x（优先用直接代解、完全平方式开方或 5% 小 x 近似法；解出 x 后务必对照 ICE 表确认问的是 x、2x 还是 [初] − x）。",
    "formulas": [
      {
        "label": "完全平方式直接开方 (Perfect-Square Shortcut)",
        "expr": "(2x)^2 / (c - x)^2 = K  =>  2x / (c - x) = sqrt(K)",
        "latex": [
          "\\frac{(2x)^2}{(c - x)^2} = K_c \\implies \\frac{2x}{c - x} = \\sqrt{K_c}"
        ],
        "note": "浓度必为正数，故只取正平方根。典型应用于 H₂ + I₂ ⇌ 2 HI 等初始反应物等浓度的 1:1:2 平衡，完全无需动用二次求根公式。"
      },
      {
        "label": "小 x 近似与 5% 检验公式 (Small-x Approximation & 5% Check)",
        "expr": "if K << [init], then [init] - x ≈ [init]; valid if (x / [init]) × 100% <= 5%",
        "latex": [
          "\\frac{(2x)^2}{c - x} \\approx \\frac{4x^2}{c} = K_c, \\qquad \\frac{x}{c} \\times 100\\% \\le 5\\%"
        ],
        "note": "经验判据：若初始浓度与 K 的比值 \\(c / K > 400\\)，通常满足 5% 规则。注意 (2x)² = 4x²，绝不能错写成 2x²！"
      }
    ],
    "mechanisms": [
      {
        "title": "为何 5% 规则在化学测量精度内成立 (Physical Basis of the 5% Rule)",
        "detail": "一般平衡常数 K 通常只给出 2 位有效数字。当变化量 x 远小于初始浓度 c（例如 x/c = 0.5%）时，c − x 与 c 在两位有效数字下完全相同（如 0.40 − 0.0020 = 0.398 ≈ 0.40），因此忽略分母中的 −x 几乎不会引入任何可察觉误差，却能大幅简化运算。"
      },
      {
        "title": "正负方向的先验判定 (Checking Direction Before Assigning ±x)",
        "detail": "当所有物种初始浓度都非零时，务必先算 Q 并与 K 比较再决定 C 行的正负号：若 Q < K，反应物 −ax、生成物 +cx；若 Q > K，则反应物 +ax、生成物 −cx。只有当产物初始为 0 时才可直接无脑写 −ax 与 +cx。"
      },
      {
        "title": "从 x 到目标浓度的“最后一公里” (From Solving x to Answering the Prompt)",
        "detail": "AP 选择题最常设置的干扰项就是把中间变量 x 直接当作答案，而题干真正问的是系数为 2 的产物浓度（2x）或剩余反应物浓度（c − x）。养成把求出的 x 填回 E 行、圈出目标物种的习惯可避开 90% 的低级失误。"
      }
    ],
    "diagram": {
      "type": "chem-ice-table-solve",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "平衡浓度三大求解路径决策树 (Equilibrium Solver Decision Flowchart)",
      "axes": "入口：已知初始条件 + K → 三选一路径：单未知数直接代解 / 完全平方式开方 / 小 x 近似 + 5% 检验 → 出口：回代 E 行求目标浓度",
      "steps": [
        "1. 列出完整 ICE 表：明确每个物种的 E 行代数式，先确认是否只需已知其余平衡值直接解单个未知数。",
        "2. 选择对应代数捷径：若分式为完全平方 → 两边直接开方；若 K 极小（c/K > 400）→ 令 c − x ≈ c 后开方并验算 x/c ≤ 5%。",
        "3. 回归 E 行与回代验证：把解出的 x 代回 E 行求出题干指定的物种浓度（留意 2x！），最后把全部平衡值代回 K 复核。"
      ],
      "caption": "AP Chemistry 考试不考硬套一元二次求根公式——精准识别“直接代解、完全开方、5% 小 x 近似”三大路径即可高效满分。"
    },
    "apply": "解平衡浓度题时坚持“先列 ICE、再选捷径、必检 5%、核对 2x、代回验算”五步闭环，零算术差错。",
    "applySteps": [
      "步骤 1（判断类型与方向）：若已知其余平衡量求最后一个平衡量，直接代入 K 解方程；若给初始量，先判断 Q vs K 确定变化方向并列 ICE 表。",
      "步骤 2（挑选代数捷径）：观察是否为完全平方式（两边开方），或 K 极小（采用 c − x ≈ c 小 x 近似）。",
      "步骤 3（严格展开系数幂次）：展开 (2x)² = 4x²、(3x)³ = 27x³ 时务必先平方/立方前面的数字系数再化简。",
      "步骤 4（5% 检验 + 核对所求物种）：验证 (x / c) × 100% ≤ 5%，并回看题干确认要求的是 x、2x 还是 c − x，最后代回 K 快速心算复核。"
    ]
  },
  "chemistry:7.8": {
    "rule": "A valid equilibrium particulate diagram must satisfy BOTH atom conservation AND Q = K; in concentration-time graphs, one vertical spike = species added/removed, all curves jumping = volume change, no spike = temperature change（合格的平衡微粒图必同时满足“原子守恒 + Q = K”；浓度-时间图看跳变：单跳变是改浓度、全跳变是改体积、无跳变平滑变是改温度）。",
    "formulas": [
      {
        "label": "微粒数换算浓度与 Δn = 0 简算法 (Particle Counts to Kc)",
        "expr": "[X] = (N_X * scale) / V;  if Δn = 0, Kc = (N_C^c N_D^d) / (N_A^a N_B^b)",
        "latex": [
          "[\\mathrm{X}] = \\frac{N_{\\mathrm{X}} \\cdot s}{V}, \\qquad \\text{if } \\Delta n = 0 \\implies K_c = \\frac{N_{\\mathrm{C}}^c N_{\\mathrm{D}}^d}{N_{\\mathrm{A}}^a N_{\\mathrm{B}}^b}"
        ],
        "note": "当 Δn ≠ 0（例如 A₂ ⇌ 2 A）时，体积与每个图标代表的摩尔标度 s 不会约去！此时必须先用给定标度算出真实摩尔浓度（如每个分子 = 0.10 mol / 1.0 L = 0.10 M）再代入 Kc。"
      }
    ],
    "mechanisms": [
      {
        "title": "微粒图双关核验机制 (Two-Gate Validation for Particulate Boxes)",
        "detail": "画或选平衡微粒箱必须连过两道关卡：第一关“质量/原子守恒”（每种原子总数与初态箱一模一样）；第二关“平衡常数约束”（将微粒转成浓度代入 Q，必须等于给定 K）。哪怕满足 Q = K 但少画了 2 个原子，也是彻底错误的模型。"
      },
      {
        "title": "扰动瞬间 vs. 再平衡期的图像动力学指纹 (Graphical Fingerprints of Stresses)",
        "detail": "在浓度-时间图上，任何外加浓度的操作都会在 t₁ 时刻给对应物种画出一根“垂直上升（或下降）的折线”，随后体系为抵消该扰动，该曲线缓缓回落（但通常不会回落到原值以下），同侧另一反应物缓缓下降，另一侧产物缓缓上升，直到所有曲线再次水平进入新平衡。而改变温度瞬间各物质摩尔数与体积皆未变，因此没有任何垂直跳变！"
      },
      {
        "title": "非平衡微粒快照序列识别 (Recognizing Equilibrium Across Sequential Snapshots)",
        "detail": "当题目给出 t₁、t₂、t₃、t₄ 四幅连续微粒快照时，若从 t₃ 到 t₄ 每种分子的个数完全相同（尽管个别分子所在空间位置不同），即表明体系最迟在 t₃ 已进入动态平衡。"
      }
    ],
    "diagram": {
      "type": "chem-eq-particulate",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "平衡扰动浓度-时间图谱与三类指纹判读 (Equilibrium Stress Graph & Disturbance Signatures)",
      "axes": "左图：恒温向平衡体系突加反应物 A 后的浓度跳变与弛豫曲线；右栏：单线跳变（加减物质）、全线跳变（改体积）、平滑无跳变（改温度）三类读图法则",
      "steps": [
        "1. 抓扰动瞬间的垂直跳变（左图）：仅 [A] 出现垂直向上尖峰（Add A），随后 [A] 缓降、[B] 平滑上升，且新平衡时 [A] 仍高于原平衡平台。",
        "2. 对照右栏三类指纹：所有气体浓度同向垂直跳变 ⇒ 容器体积骤变（压缩全跳高、扩容全跳低）；所有曲线从原平台平滑弯折无任何垂直跳变 ⇒ 恒容改变温度！",
        "3. 微粒箱题补充铁律：若题目给出初态与平衡微粒箱，务必先逐元素清点原子总数守恒，再按平衡粒子数代入体积比验算 K。"
      ],
      "caption": "微观数粒子看“原子守恒 + Q = K”，宏观读曲线看“t₁ 瞬间跳变条数”——微宏互译轻松拿下 AP 图表题。"
    },
    "apply": "面对微粒图先数原子守恒再算 Q；面对浓度-时间突变图先看 t₁ 时刻垂直跳变的条数，再核对 t₁ 之后的升降方向是否符合化学计量。",
    "applySteps": [
      "步骤 1（先验原子守恒）：对于微粒图题，分别统计每个选项中每种元素的总原子数，直接排除违背质量守恒定律的干扰项。",
      "步骤 2（核对是否需要体积标度）：确认反应 Δn 是否为 0；若 Δn ≠ 0（如 1 ⇌ 2），先将微粒个数乘以每粒标度并除以体积得到真实浓度再求 Q。",
      "步骤 3（读取突变图跳变模式）：在浓度-时间图上锁定扰动时刻 t₁——单一物种竖直突升 = 加入该物质；单一物种竖直骤降 = 移走该物质；所有气体同步竖直倍增 = 压缩体积；无竖直跳变平滑偏转 = 改变温度。",
      "步骤 4（核对再平衡阶段斜率比例）：确认 t₁ 之后，同侧物种变化方向相同、异侧相反，且变化幅度比例符合方程式系数比。"
    ]
  },
  "chemistry:7.9": {
    "rule": "Concentration and volume changes shift position WITHOUT changing K; ONLY temperature changes K (heating shifts in the endothermic direction); pure solids/liquids, catalysts, and inert gas at constant volume cause NO shift（改浓度/体积只移位置不改 K；唯有改温度既移位置又改 K；加纯固纯液、催化剂、恒容惰气一律不移动）。",
    "formulas": [
      {
        "label": "温度对平衡方向与 K 的影响规律 (Temperature Effect on K)",
        "expr": "ΔH° > 0 (endo): T↑ => right, K↑ | ΔH° < 0 (exo): T↑ => left, K↓",
        "latex": [
          "\\Delta H^\\circ > 0\\;(\\text{endothermic}):\\quad T\\uparrow \\implies \\text{shift right},\\; K\\uparrow",
          "\\Delta H^\\circ < 0\\;(\\text{exothermic}):\\quad T\\uparrow \\implies \\text{shift left},\\; K\\downarrow"
        ],
        "note": "降温（T↓）效果完全相反：放热反应降温右移且 K 增大，吸热反应降温左移且 K 减小。切记：除温度外，任何其他操作均不能改变 K！"
      },
      {
        "label": "体积变化与气态总系数判据 (Volume Stress via Δn_gas)",
        "expr": "V↓ (P↑) => shifts toward side with fewer moles of gas",
        "latex": [
          "\\Delta n_{\\text{gas}} = \\sum \\nu_{\\text{products (g)}} - \\sum \\nu_{\\text{reactants (g)}}"
        ],
        "note": "只数气态 (g) 物种的配平系数，千万不要把固体 (s) 或液体 (l) 算进气体摩尔数里！若 Δn_gas = 0，压缩或扩张体积均不引起移动。"
      }
    ],
    "mechanisms": [
      {
        "title": "为何压缩体积只偏向气体摩尔数少的一侧 (Why Compression Favors Fewer Gas Moles)",
        "detail": "在恒温下把活塞推入减半体积，所有气体分压瞬间翻倍、压强剧增。体系若能将 2 mol 气体转化为 1 mol 气体（如 2 NO₂(g) → N₂O₄(g)），容器内总气体粒子数减少，从而部分缓解了突增的压强。"
      },
      {
        "title": "为何恒容充入 Ar(g) 不引起任何移动 (Why Constant-Volume Inert Gas Causes No Shift)",
        "detail": "勒夏特列原理中“增大压强”本质上必须通过减小体积（增大各反应气体的分压与浓度）来改变有效碰撞频率。在刚性恒容容器中注入 Ar(g) 时，反应气体各自的摩尔数与体积皆未变，其分压 P_i = n_i RT/V 丝毫未变，因此正逆反应速率相等状态未被打破，平衡完全不动。"
      },
      {
        "title": "为何升温永远利于吸热方向且改变 K (Why Heating Always Favors the Endothermic Side)",
        "detail": "从动力学看，吸热方向具有更高的活化能 E_a；由阿伦尼乌斯方程，升高温度对高 E_a 方向的速率常数增幅大于对低 E_a 方向的增幅。因此升温时吸热方向的速率常数增长更快，比值 K = k_f / k_r 必然朝吸热方向改变！"
      }
    ],
    "diagram": {
      "type": "chem-le-chatelier-grid",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "勒夏特列原理七类扰动速查矩阵 (Le Châtelier Seven-Stress Decision Grid)",
      "axes": "7 大扰动：增减浓度 / 压缩扩张体积 / 升温降温 / 纯固纯液 / 恒容惰气 / 催化剂｜2 列结果：平衡移动方向 & K 是否变化",
      "steps": [
        "1. 先排查三大“零移动”陷阱：看到纯固体/纯液体、催化剂、恒容惰性气体 → 直接选 No shift & K unchanged。",
        "2. 判断是否改变了温度：只有温度变化才改变 K（ΔH > 0 升温 K 增，ΔH < 0 升温 K 减）；其余一切扰动 K 严格恒定。",
        "3. 体积变化只数气体 (g)：缩小体积向气体总系数更小的一侧移；扩大体积向气体总系数更大的一侧移。"
      ],
      "caption": "牢记“三不动一改 K”：纯固液、催化剂、恒容惰气三不动；唯独改温度会改 K！"
    },
    "apply": "做勒夏特列定性题时，先问“是否改温度（决定 K 变不变）”，再问“是否属于三大无移动陷阱”，最后按浓度/气体摩尔数/吸放热定方向。",
    "applySteps": [
      "步骤 1（锁定 K 是否变化）：第一时间检查温度 T 是否恒定；若 T 不变，直接淘汰所有声称“K 增大或减小”的选项。",
      "步骤 2（拦截零移动陷阱）：检查扰动是否为添加纯固/纯液、恒容加惰气、加催化剂或 Δn_gas = 0 时改变体积，若是则无移动。",
      "步骤 3（标出气体系数与热项位置）：在方程式上下标清两侧气体 (g) 总系数，并根据 ΔH° 正负把 Heat 写在左侧（吸热）或右侧（放热）。",
      "步骤 4（检查 FRQ 表达升级）：在 AP 自由作答题中，尽量配合 7.10 的 Q vs K 论证而不要仅仅甩出一句“by Le Châtelier's principle”，可稳拿满分。"
    ]
  },
  "chemistry:7.10": {
    "rule": "Don't just quote Le Châtelier—substitute the scaled concentrations/pressures into Q: at constant T, compare the new Q with unchanged K; when T changes at constant V, compare unchanged Q_c with the new K_c（拒绝空背口诀，用代数见真章：恒温算新 Q 比旧 K，恒容变温拿旧 Qc 比新 Kc）。",
    "formulas": [
      {
        "label": "气体体积缩放到 1/f 倍时的 Q 变换式 (Volume Scaling of Q)",
        "expr": "V -> V/f  =>  every [X] or P_X -> f*[X]  =>  Q_new = f^(Δn) * K",
        "latex": [
          "V \\to \\frac{V}{f} \\implies Q_{\\text{new}} = f^{\\Delta n} \\cdot K, \\qquad \\Delta n = \\sum \\nu_{\\text{prod}} - \\sum \\nu_{\\text{react}}"
        ],
        "note": "压缩体积（f > 1，如体积减半 f = 2）：若 Δn < 0，则 Q_new < K（右移）；若 Δn > 0，则 Q_new > K（左移）；若 Δn = 0，则 Q_new = K（不移）。"
      },
      {
        "label": "水溶液体积稀释到 d 倍时的 Qc 变换式 (Dilution Scaling of Qc)",
        "expr": "V -> d*V  =>  every [aq] -> [aq]/d  =>  Q_c,new = (1/d)^(Δn_aq) * K_c",
        "latex": [
          "V \\to d \\cdot V \\implies Q_{c,\\text{new}} = \\left(\\frac{1}{d}\\right)^{\\Delta n_{\\text{aq}}} K_c"
        ],
        "note": "例：Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq) 中 Δn_aq = 1 − 2 = −1。加水使体积翻倍（d = 2）时，Qc = (1/2)⁻¹ Kc = 2 Kc > Kc，因此平衡必向左移动！"
      }
    ],
    "mechanisms": [
      {
        "title": "水溶液加纯水稀释为何常被直觉坑害 (Why Aqueous Dilution Breaks Naive Intuition)",
        "detail": "很多学生看到 Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq) 加蒸馏水稀释时，误以为“水不出现在表达式里，所以不移动”，殊不知加纯水会令所有溶质摩尔浓度同步减半！把每个浓度乘以 1/2 代入 Qc = ([FeSCN²⁺]/2) / ([Fe³⁺]/2 · [SCN⁻]/2) = 2 Kc > Kc，一秒看穿平衡必定向左移动（朝水溶液中离子总数更多的一侧移动）！"
      },
      {
        "title": "用 Q 代数彻底终结恒容惰气争议 (Proving Zero Shift for Inert Gas via Q)",
        "detail": "向恒容体系充入 Ar(g) 时，Ar(g) 不出现在 Qp 表达式中，且反应气体的摩尔数 n_i、体积 V、温度 T 全都未变，故每个分压 P_i = n_i RT/V 保持原值。代入得 Qp = Kp，数学上零争议地证明平衡不移动。"
      },
      {
        "title": "恒容变温瞬间为何优先用 Qc 而非 Qp 论证 (Why Qc Is Exact for Constant-Volume Heating)",
        "detail": "在刚性恒容容器中迅速把温度从 T₁ 升至 T₂ 的瞬间（反应尚未及进行），各气体摩尔数 n_i 与体积 V 均未变，因此摩尔浓度 n_i / V 严格不变，瞬时 Qc = Kc(T₁)。而新温度下吸热反应的平衡常数增大为 Kc(T₂) > Kc(T₁)，故 Qc < Kc(T₂)，驱动体系向右净移动直至 Qc = Kc(T₂)。"
      }
    ],
    "diagram": {
      "type": "chem-q-shift-predict",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "Q 与 K 扰动映射图 (Mapping Stresses onto Q vs. K)",
      "axes": "路径 A（恒温改变浓度/体积/稀释）：K 锚点不动，Q 偏离 K 后弹回；路径 B（改变温度）：Q 暂留原处，K 锚点跳移，Q 追向新 K",
      "steps": [
        "1. 判定谁先动：恒温操作（浓度、体积、稀释）→ K 不动，算出新 Q；恒容变温 → Qc 暂不动，判定新 Kc 变大还是变小。",
        "2. 把缩放倍数代入 Q：所有变动的浓度/分压分别乘以缩放因子（如压缩减半 ×2，稀释加倍 ×1/2），约分化简出 Q_new 与 K 的倍数关系。",
        "3. 写出标准因果链：因为 Q < K（或 Q > K），所以反应向正方向（或逆方向）净进行直至再次满足 Q = K。"
      ],
      "caption": "所有勒夏特列现象本质上只有两种数学画面：恒温是“Q 跑偏后回归 K”，变温是“K 搬家后 Q 追过去”。"
    },
    "apply": "遇到任何平衡移动论证题，立刻把扰动翻译成对 Q 或 K 的代数变化，写出 Q_new 与 K 的严格大小比较。",
    "applySteps": [
      "步骤 1（写出完整 Q 表达式）：先写清楚只含 (aq) 或 (g) 的 Q 表达式与全部指数。",
      "步骤 2（识别恒温 vs. 变温）：若恒温，把受影响的每一项替换为缩放后的新值（如 2P 或 c/2），化简得出 Q_new = (倍数) × K；若恒容变温，令 Q_c = K_c,old 并据 ΔH° 确定 K_c,new 的大小。",
      "步骤 3（严格比较 Q 与 K）：明确得出 Q < K（净向右）或 Q > K（净向左）或 Q = K（无移动）。",
      "步骤 4（套用 FRQ 满分模板）：\"Immediately after the disturbance, Q becomes [greater/less] than K (Q = [factor]K), so the reaction shifts [left/right] to consume [products/reactants] until Q = K again.\""
    ]
  },
  "chemistry:7.11": {
    "rule": "Never rank molar solubility directly by Ksp unless the salts have the SAME ion stoichiometry—always solve for s, and ALWAYS dilute ion concentrations by total mixed volume before computing Qsp（不同类型盐切忌直接比 Ksp 大小，必须算出 s；两溶液混合判沉淀，务必先按总体积算稀释浓度再算 Qsp）。",
    "formulas": [
      {
        "label": "常见离子型盐的 Ksp 与摩尔溶解度 s 换算 (Ksp vs. Molar Solubility s)",
        "expr": "MX: Ksp = s^2 | MX2 or M2X: Ksp = 4s^3 | MX3 or M3X: Ksp = 27s^4",
        "latex": [
          "\\mathrm{MX}(s):\\; K_{sp} = s^2 \\implies s = \\sqrt{K_{sp}}",
          "\\mathrm{MX}_2\\text{ or }\\mathrm{M}_2\\mathrm{X}(s):\\; K_{sp} = (s)(2s)^2 = 4s^3 \\implies s = \\left(\\frac{K_{sp}}{4}\\right)^{1/3}"
        ],
        "note": "注意：对于 MX₂(s) ⇌ M²⁺ + 2 X⁻，[M²⁺] = s 而 [X⁻] = 2s；系数 2 既要出现在浓度 2s 里，又要出现在指数平方上，因此是 (2s)² = 4s²，乘以 s 得 4s³！"
      },
      {
        "label": "沉淀判据与混合稀释公式 (Precipitation Criterion & Mixing Dilution)",
        "expr": "M_after = M_before * (V_before / V_total);  Qsp > Ksp => precipitate forms",
        "latex": [
          "[\\mathrm{Ion}]_{\\text{mix}} = [\\mathrm{Ion}]_0 \\cdot \\frac{V_0}{V_{\\text{total}}}, \\qquad Q_{sp} > K_{sp} \\implies \\text{precipitate forms}"
        ],
        "note": "两溶液等体积混合时，总体积翻倍，每种离子的初始浓度瞬间减半！忘做稀释是 AP 沉淀选择题头号失分陷阱。"
      }
    ],
    "mechanisms": [
      {
        "title": "为什么 Ksp 更小的 Ag₂CrO₄ 反而比 AgCl 溶解度更大 (Why Lower Ksp Can Mean Higher Solubility)",
        "detail": "比较 AgCl（Ksp = 1.8 × 10⁻¹⁰）与 Ag₂CrO₄（Ksp = 1.1 × 10⁻¹²）：由于 s 远小于 1，把 s 升到三次方（4s³）会让乘积数值骤降。解得 s(AgCl) = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M，而 s(Ag₂CrO₄) = (1.1 × 10⁻¹² / 4)^(1/3) = 6.5 × 10⁻⁵ M——Ag₂CrO₄ 的摩尔溶解度反而是 AgCl 的约 5 倍！"
      },
      {
        "title": "过饱和瞬间与结晶析出的动态驱动 (Supersaturation Driving Precipitation)",
        "detail": "当两种可溶盐溶液混合后，若混合瞬间离子积 Qsp > Ksp，说明溶液中游离离子碰撞结合形成晶格的速率（逆速率）超过晶体溶解速率（正速率），平衡向左移动析出固体沉淀，消耗溶液中的离子直到 Qsp 降至等于 Ksp 为止。"
      },
      {
        "title": "多加难溶固体为何不提高饱和浓度 (Excess Solid Does Not Change Saturation)",
        "detail": "在已有未溶沉淀的饱和溶液中再倒入更多相同难溶固体，虽增大了固体表面积（同时等倍增加溶解速率与沉淀速率），但纯固体不出现在 Ksp 中，因此溶液中平衡离子浓度保持严格不变。"
      }
    ],
    "diagram": {
      "type": "chem-ksp-solubility",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "溶解平衡与沉淀判据模型 (Solubility Equilibrium & Qsp vs. Ksp Model)",
      "axes": "左：MX₂(s) 饱和溶液离子分布（[M²⁺] = s, [X⁻] = 2s, Ksp = 4s³）；右：Qsp 与 Ksp 三区判定（未饱和 / 饱和 / 析出沉淀）",
      "steps": [
        "1. 写出电离平衡方程式：先确定阴、阳离子系数 a 与 b，切忌把 1:2 型盐误算成 s²。",
        "2. 按型选公式或先算混合稀释：求纯水溶解度用 s² / 4s³ / 27s⁴；混合两溶液判沉淀务必先用 M₁V₁ = M₂V₂ 算混合后离子浓度。",
        "3. 核对最终所求量：看清题目问的是盐的摩尔溶解度 s、某特定离子浓度（如 2s）还是质量溶解度（g/L = s × M）。"
      ],
      "caption": "跨离子型比溶解度必算 s（Ag₂CrO₄ > AgCl 是经典名场面）；混合判沉淀必先稀释再算 Qsp！"
    },
    "apply": "解 Ksp 题先写电离方程式定离子配比，纯水溶解度按 4s³ 等严谨展开，混合溶液判沉淀严格执行“先稀释、再算 Qsp、最后比 Ksp”三步法。",
    "applySteps": [
      "步骤 1（写出配平溶解式）：写出完整 \\(\\mathrm{M}_a\\mathrm{X}_b(s) \\rightleftharpoons a\\,\\mathrm{M}^{b+}(aq) + b\\,\\mathrm{X}^{a-}(aq)\\)，明确系数 a 与 b 以及 Ksp 指数。",
      "步骤 2（严防 4s³ 漏系数）：在纯水中设 [M] = a·s、[X] = b·s，代入 Ksp = (a·s)^a (b·s)^b（如 1:2 型必得 4s³ 而非 s³ 或 s²）。",
      "步骤 3（混合溶液先做稀释）：两溶液混合后立刻用 V_total = V₁ + V₂ 算出稀释后的 [M]_0 与 [X]_0（等体积混合直接各除以 2），绝不能用混合前浓度直接算 Qsp！",
      "步骤 4（规范对比得分句）：写出具体 Qsp 数值并写明 \"Because Qsp < Ksp (or Qsp > Ksp), no precipitate forms (or a precipitate forms)\"。"
    ]
  },
  "chemistry:7.12": {
    "rule": "A common ion makes Qsp > Ksp and shifts dissolution left, slashing molar solubility s while keeping Ksp constant; in the ICE table, set [common ion] = c + ns ≈ c—NEVER multiply the given external concentration c by the salt's subscript!（同离子压低溶解度 s 但不改 Ksp；列 ICE 表用 c + ns ≈ c，切忌把外加同离子浓度 c 乘以盐的下标，下标只作指数！）",
    "formulas": [
      {
        "label": "同离子溶液中的溶解度 ICE 近似式 (Common-Ion Solubility Solver)",
        "expr": "MX2(s) in c M NaX: Ksp = (s)(c + 2s)^2 ≈ s * c^2  =>  s ≈ Ksp / c^2",
        "latex": [
          "\\mathrm{MX}_2(s) \\rightleftharpoons \\mathrm{M}^{2+}(aq) + 2\\mathrm{X}^-(aq)",
          "K_{sp} = (s)(c + 2s)^2 \\approx s \\cdot c^2 \\implies s \\approx \\frac{K_{sp}}{c^2}"
        ],
        "note": "极易错对比：纯水中 CaF₂ 是 4s³ = Ksp；但在 0.10 M NaF 中，[F⁻] ≈ 0.10 M 来自强电解质 NaF（不是 0.20 M！），故 Ksp ≈ s(0.10)²，不需要乘 4，也不需要把 0.10 翻倍！"
      },
      {
        "label": "由同离子实测溶解度反推 Ksp (Solving Ksp from Common-Ion Solubility)",
        "expr": "M2X(s) in c M MNO3: [M+] = c + 2s ≈ c, [X2-] = s  =>  Ksp ≈ c^2 * s",
        "latex": [
          "\\mathrm{M}_2\\mathrm{X}(s)\\text{ in }c\\text{ M }\\mathrm{M}^+: \\quad K_{sp} = (c + 2s)^2 (s) \\approx c^2 s"
        ],
        "note": "直接对应 Fall 2024+ CED 学习目标 7.12.A：既考查“已知 Ksp + 同离子浓度求 s”，也考查“已知同离子浓度 + 实测 s 反求 Ksp”。"
      }
    ],
    "mechanisms": [
      {
        "title": "Qsp > Ksp 驱动溶解度呈数量级暴跌 (Order-of-Magnitude Drop via Qsp > Ksp)",
        "detail": "例如 CaF₂(s)（Ksp = 4.0 × 10⁻¹¹）在纯水中的溶解度约为 2.2 × 10⁻⁴ M；但放入 0.10 M NaF(aq) 中后，高浓度 F⁻ 使得乘积 [Ca²⁺][F⁻]² 极易超过 Ksp，只需溶解极微量的 Ca²⁺（s = 4.0 × 10⁻⁹ M）即可达到平衡，溶解度骤降约 50,000 倍！"
      },
      {
        "title": "外加强电解质计量与难溶盐下标的彻底剥离 (Decoupling External Ion Molarity from Salt Subscript)",
        "detail": "离子浓度 [F⁻] 的物理意义是“溶液中氟离子的真实摩尔浓度”。0.10 M NaF 完全电离产生恰好 0.10 M F⁻（若换成 0.10 M MgF₂ 才产生 0.20 M F⁻）。因此 ICE 表中 I 行的 [F⁻] 完全由外加强电解质化学式决定，而难溶盐 CaF₂ 的下标 2 只出现在 C 行（+2s）和 Ksp 指数（[F⁻]²）中！"
      },
      {
        "title": "AP Fall 2024+ 考纲边界提醒 (CED Scope Alignment)",
        "detail": "本节（Topic 7.12）聚焦于同离子效应对溶解平衡与 Ksp 的影响；至于强酸/强碱通过改变 pH 消耗弱碱阴离子（如 OH⁻、CO₃²⁻、F⁻）来提高溶解度的机制，在 Fall 2024+ 新版 AP Chemistry CED 中已划归 Unit 8 的 Topic 8.11（pH and Solubility），建议复习完酸碱平衡后联动掌握。"
      }
    ],
    "diagram": {
      "type": "chem-common-ion",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "纯水 vs. 同离子溶液溶解度对比模型 (Pure Water vs. Common-Ion Solubility)",
      "axes": "左栏：纯水中 AgCl(s) 溶解（Ksp = s² → s = 1.34×10⁻⁵ M）；右栏：0.10 M NaCl 同离子溶液中（Ksp ≈ 0.10·s → s = 1.8×10⁻⁹ M，摩尔溶解度暴跌约 7000 倍但恒温 Ksp 不变）",
      "steps": [
        "1. 识别是否存在同离子：拆分外加强电解质，看其电离出的离子是否与难溶盐的任一离子相同，并算出外加同离子的真实初始浓度 c。",
        "2. 列 ICE 表并应用小 x 近似：把 c 填入 I 行对应同离子列，E 行写成 c + ns ≈ c（切勿把 c 乘以难溶盐下标！）。",
        "3. 代入 Ksp 求解并做 5% 检查：求 s 或反求 Ksp 时严格保留 Ksp 中的系数指数（如 c²），并确认 ns ≪ c（绝大多数情况下 < 0.01%）。"
      ],
      "caption": "外加同离子浓度决定 I 行，难溶盐配平系数决定 C 行与 Ksp 指数——两者严禁混乘！"
    },
    "apply": "解同离子题坚持“先拆强电解质定 I 行真实浓度 c，再列 ICE 忽略 +ns，最后严守 Ksp 指数求解”三步法。",
    "applySteps": [
      "步骤 1（拆分外加强电解质）：确认外加溶质是否含同离子；若外加盐本身带下标（如 0.10 M BaCl₂ 含 0.20 M Cl⁻、0.10 M Ba²⁺），按外加盐自身化学式算初始浓度 c。",
      "步骤 2（建立同离子 ICE 表）：I 行填入同离子浓度 c、另一离子 0；C 行按难溶盐配平系数写 +as、+bs；E 行利用 Ksp 极小令 c + ns ≈ c。",
      "步骤 3（代入 Ksp 精准求 s 或 Ksp）：保持每个离子的系数作指数（如 (0.10)²），绝不额外把 0.10 翻倍，也不套用纯水的 4s³ 公式！",
      "步骤 4（定性排序速查）：同离子浓度越高，对溶解度抑制越强（溶解度越低）；旁观离子（如 NaNO₃ 对 BaSO₄）无同离子效应，溶解度与纯水相当。"
    ]
  },
  "chemistry:8.1": {
    "rule": "Neutrality is ALWAYS defined by [H₃O⁺] = [OH⁻] (pH = pOH = ½ pKw), NOT pH = 7; because water autoionization is endothermic, heating pure water increases Kw and lowers its neutral pH below 7.00 while keeping it strictly neutral（中性永远意味着 [H₃O⁺] = [OH⁻] 而非死记 pH = 7；因水自偶电离吸热，升温使 Kw 增大、纯水 pH 低于 7.00 但依然呈中性）。",
    "formulas": [
      {
        "label": "水的自偶电离与离子积 (Autoionization of Water & Kw)",
        "expr": "2 H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq),  Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ (25 °C)",
        "latex": [
          "2\\,\\mathrm{H}_2\\mathrm{O}(l) \\rightleftharpoons \\mathrm{H}_3\\mathrm{O}^+(aq) + \\mathrm{OH}^-(aq), \\quad \\Delta H^\\circ > 0",
          "K_w = [\\mathrm{H}_3\\mathrm{O}^+][\\mathrm{OH}^-] = 1.0 \\times 10^{-14} \\quad (25^\\circ\\mathrm{C})"
        ],
        "note": "纯液态水 H₂O(l) 不写入平衡表达式。来自 AP Chemistry Equation Sheet；温度高于 25 °C 时 Kw > 1.0 × 10⁻¹⁴，低于 25 °C 时 Kw < 1.0 × 10⁻¹⁴。"
      },
      {
        "label": "pH、pOH 与 pKw 换算 (pH, pOH & pKw Relations)",
        "expr": "pH = −log[H₃O⁺],  pOH = −log[OH⁻],  pH + pOH = pKw = 14.00 (25 °C)",
        "latex": [
          "\\mathrm{pH} = -\\log[\\mathrm{H}_3\\mathrm{O}^+], \\quad \\mathrm{pOH} = -\\log[\\mathrm{OH}^-]",
          "\\mathrm{pH} + \\mathrm{pOH} = \\mathrm{p}K_w = -\\log K_w = 14.00 \\quad (25^\\circ\\mathrm{C})"
        ],
        "note": "对数有效数字规则（AP 必考）：[H₃O⁺] 的有效数字位数 = pH 的小数点后位数！例如 [H₃O⁺] = 2.5 × 10⁻⁴ M（2 位有效数字）→ pH = 3.60（小数点后 2 位）。"
      },
      {
        "label": "任意温度纯水的中性 pH (Neutral pH at Any Temperature)",
        "expr": "[H₃O⁺] = [OH⁻] = √Kw,  pH_neutral = ½ pKw",
        "latex": [
          "[\\mathrm{H}_3\\mathrm{O}^+] = [\\mathrm{OH}^-] = \\sqrt{K_w}, \\quad \\mathrm{pH}_{\\text{neutral}} = \\frac{1}{2}\\,\\mathrm{p}K_w"
        ],
        "note": "反算浓度用 [H₃O⁺] = 10^(−pH)、[OH⁻] = 10^(−pOH)。只要温度不是 25 °C，切勿套用 pH + pOH = 14.00，必须先用该温度下的 Kw 计算 pKw = −log Kw！"
      }
    ],
    "mechanisms": [
      {
        "title": "质子转移与共轭配对机制 (Proton-Transfer Conjugation)",
        "detail": "任意 Brønsted-Lowry 反应都是一个 H⁺ 从酸转移到碱的微观过程：HA 失去 H⁺ 后余下的微粒 A⁻ 带更多负电荷（或更少正电荷），成为其共轭碱；B 接受 H⁺ 后成为其共轭酸 HB⁺。逆反应中 HB⁺ 与 A⁻ 再次互换角色。"
      },
      {
        "title": "水自偶电离的吸热勒夏特列响应 (Endothermic Autoionization & Temperature)",
        "detail": "2 H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq) 本质上是强酸强碱中和反应（放热约 −56 kJ/mol）的逆过程，因此 ΔH° ≈ +56 kJ/mol > 0。升高温度使平衡正向移动，[H₃O⁺] 与 [OH⁻] 等量同步增加，故 Kw 增大、pKw 减小，纯水 pH 低于 7.00 但始终保持 [H₃O⁺] = [OH⁻]（中性）。"
      },
      {
        "title": "对数标度的十倍压缩效应 (Logarithmic Concentration Scaling)",
        "detail": "由于水溶液中 [H₃O⁺] 可跨越超过 14 个数量级，负对数标度将其压缩至 0–14。pH 每下降 1.00 单位，[H₃O⁺] 增大为原来的 10 倍同时 [OH⁻] 缩小为原来的 1/10；pH 下降 2.00 单位则 [H₃O⁺] 增大 100 倍。"
      }
    ],
    "diagram": {
      "type": "chem-kw-ph-scale",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "水的自偶电离 Kw、pH 标度与温度效应图 (Kw & pH Scale vs. Temperature)",
      "axes": "核心模块布局：pH / pOH Conversion Box (25°C) ｜ Temperature Effect on Pure Water ★ ｜ Significant Figures Rule for Logs · 对数有效数字规则",
      "steps": [
        "1. 先查温度：若为 25 °C，用 Kw = 1.0 × 10⁻¹⁴ 与 pH + pOH = 14.00；若为其他温度，必须从题干给出的 Kw 算出 pKw = −log Kw。",
        "2. 判定酸碱中性：永远比较 [H₃O⁺] 与 [OH⁻]（或比较 pH 与 ½ pKw）：pH < ½ pKw 为酸性，pH = ½ pKw 为中性，pH > ½ pKw 为碱性。",
        "3. 换算四联量：通过 [H₃O⁺] ↔ pH ↔ pOH ↔ [OH⁻] 任意路径求目标量，并按对数规则保留小数位数。"
      ],
      "caption": "25 °C 纯水中性点在 pH = 7.00；升温至 50 °C 时 Kw 升至 5.5 × 10⁻¹⁴，中性点左移至 pH = 6.63，但纯水依然严格呈中性（[H₃O⁺] = [OH⁻]）。"
    },
    "apply": "先识别温度是否等于 25 °C 与是否涉及质子转移配对，再沿 [H₃O⁺]–[OH⁻]–pH–pOH 四角关系精准换算，并用有效数字规则收尾。",
    "applySteps": [
      "步骤 1（判定共轭对）：写出反应式后，寻找仅相差 1 个 H⁺ 的微粒对；失去 H⁺ 的是酸（产物为共轭碱），得到 H⁺ 的是碱（产物为共轭酸）。",
      "步骤 2（锁定温度与 Kw）：25 °C 直接用 Kw = 1.0 × 10⁻¹⁴（pKw = 14.00）；非 25 °C 必须使用题给 Kw，纯水中直接令 [H₃O⁺] = [OH⁻] = √Kw。",
      "步骤 3（执行对数换算）：由 [OH⁻] 求 pH 时，先算 pOH = −log[OH⁻] 再用 pH = pKw − pOH 最不易出错，也可用 [H₃O⁺] = Kw / [OH⁻] 交叉验算。",
      "步骤 4（核对酸碱性与有效数字）：FRQ 解释“升温纯水为何 pH < 7 仍中性”时，务必明写“[H₃O⁺] = [OH⁻]”且“autoionization is endothermic, so Kw increases”；核对 pH 小数位数等于浓度有效数字位数。"
    ]
  },
  "chemistry:8.2": {
    "rule": "Strong acids and strong bases dissociate completely (→): use [H₃O⁺] = C_acid for monoprotic strong acids and [OH⁻] = 2 C_base for soluble Group 2 M(OH)₂ bases; when mixing strong acid and strong base, subtract moles first and divide the excess by TOTAL volume（强酸强碱完全电离，二元强碱 Ba(OH)₂ 切记乘以 2；强酸强碱混合先算摩尔差，再除以混合后总体积）。",
    "formulas": [
      {
        "label": "一元强酸与强碱直接计算 (Monoprotic Strong Acid & Group 1/2 Strong Base)",
        "expr": "Strong acid HX: [H₃O⁺] = C_HX ;  Group 2 M(OH)₂: [OH⁻] = 2 C_base",
        "latex": [
          "\\mathrm{HX}(aq) + \\mathrm{H}_2\\mathrm{O}(l) \\longrightarrow \\mathrm{H}_3\\mathrm{O}^+(aq) + \\mathrm{X}^-(aq) \\implies [\\mathrm{H}_3\\mathrm{O}^+] = C_{\\mathrm{HX}}",
          "\\mathrm{M(OH)}_2(s) \\longrightarrow \\mathrm{M}^{2+}(aq) + 2\\,\\mathrm{OH}^-(aq) \\implies [\\mathrm{OH}^-] = 2\\,C_{\\mathrm{M(OH)}_2}"
        ],
        "note": "仅当酸或碱浓度远大于 10⁻⁶ M 时可忽略水自偶电离贡献（AP 定量计算均满足此条件）。若题给强碱，算出 pOH 后务必用 14.00 − pOH 得 pH！"
      },
      {
        "label": "强酸强碱混合余量公式 (Excess Strong Acid / Base Mixing)",
        "expr": "H₃O⁺ + OH⁻ → 2 H₂O ;  [excess ion] = |n(H₃O⁺) − n(OH⁻)| / (V₁ + V₂)",
        "latex": [
          "\\mathrm{H}_3\\mathrm{O}^+(aq) + \\mathrm{OH}^-(aq) \\longrightarrow 2\\,\\mathrm{H}_2\\mathrm{O}(l)",
          "[\\text{excess } \\mathrm{H}_3\\mathrm{O}^+ \\text{ or } \\mathrm{OH}^-] = \\frac{|n(\\mathrm{H}_3\\mathrm{O}^+) - n(\\mathrm{OH}^-)|}{V_1 + V_2}"
        ],
        "note": "切忌忘记把两溶液体积相加 V_total = V₁ + V₂！若 n(H₃O⁺) = n(OH⁻)，则 25 °C 下溶液恰好中性，pH = 7.00。"
      },
      {
        "label": "稀释与 pH 变化捷径 (Dilution & Logarithmic Shift)",
        "expr": "M₁V₁ = M₂V₂  ⇒  ΔpH = log(V₂ / V₁) for strong acids",
        "latex": [
          "M_1 V_1 = M_2 V_2 \\implies \\Delta\\mathrm{pH}_{\\text{strong acid}} = \\log\\left(\\frac{V_2}{V_1}\\right)"
        ],
        "note": "强酸体积稀释至 10 倍 → pH 增大 +1.00；稀释至 100 倍 → pH 增大 +2.00；强碱体积稀释至 10 倍 → pOH 增大 +1.00，即 pH 减小 −1.00。"
      }
    ],
    "mechanisms": [
      {
        "title": "微观完全解离与无逆反应特征 (Complete Ionization Particulate Model)",
        "detail": "将 HCl 溶于水时，几乎每一个 HCl 分子都将质子传递给 H₂O，微观粒子图中只存在等数的 H₃O⁺ 与 Cl⁻（不出现完整 HCl 分子）；同理 NaOH 与 Ba(OH)₂ 在水中完全解离为金属阳离子和 OH⁻（Ba(OH)₂ 中每个 Ba²⁺ 对应 2 个 OH⁻）。"
      },
      {
        "title": "强酸强碱的彻底中和 (Quantitative Neutralization)",
        "detail": "H₃O⁺(aq) + OH⁻(aq) → 2 H₂O(l) 的平衡常数 K = 1/Kw = 1.0 × 10¹⁴，反应几乎进行到底。因此混合强酸和强碱时，限量反应物被完全消耗，剩余过量的 H₃O⁺ 或 OH⁻ 直接决定最终溶液 pH。"
      },
      {
        "title": "稀释后对数非线性响应 (Logarithmic Dilution Response)",
        "detail": "因为 pH 是以 10 为底的负对数，使强酸 pH 提高 1 个单位并非加水一倍，而是必须将总体积扩大到原来的 10 倍；扩大到 2 倍仅使 pH 增加 log(2) ≈ 0.30 单位。"
      }
    ],
    "diagram": {
      "type": "chem-strong-acid-base",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "强酸与强碱的完全解离微粒与计算模型 (Strong Acid / Base Dissociation Model)",
      "axes": "左：HCl（1:1 完全电离 → H₃O⁺ + Cl⁻）；中：Ba(OH)₂（1:2 完全解离 → Ba²⁺ + 2 OH⁻）；右：混合中和余量 ÷ 总体积 V_total",
      "steps": [
        "1. 确认是否为六大强酸或第 1/2 族强碱：若是，直接按 100% 完全解离处理，无需查 Ka 或 Kb。",
        "2. 核查化学式下标：若是 Ca(OH)₂、Sr(OH)₂ 或 Ba(OH)₂，务必将碱的初始摩尔浓度乘以 2 得到 [OH⁻]。",
        "3. 若涉及稀释或强酸强碱混合：先算摩尔数 n = M × V（L），求中和后的过量摩尔数，再除以总体积 V_total = V₁ + V₂，最后算 pH。"
      ],
      "caption": "强酸强碱计算两大高频失分点：一是漏乘 Ba(OH)₂ 的下标 2，二是求完强碱的 pOH 后忘了用 14.00 − pOH 换算成 pH。"
    },
    "apply": "先验明“强酸/强碱”身份并查化学式下标，再分单溶液、稀释、混合三种情形用摩尔数与总体积一步到位计算 pH。",
    "applySteps": [
      "步骤 1（核对身份与系数）：确认溶质属于强酸（HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄）或强碱（LiOH, NaOH, KOH, Ca(OH)₂, Sr(OH)₂, Ba(OH)₂），标出每摩尔释放的 H⁺ 或 OH⁻ 倍率（1 或 2）。",
      "步骤 2（计算摩尔数）：在混合或稀释问题中，一律把体积化为升（L）并算出 n(H₃O⁺) 和 n(OH⁻)。",
      "步骤 3（除以总体积）：中和后取过量离子摩尔数，务必除以混合后的总体积 V_total = V₁ + V₂ 得到最终 [H₃O⁺] 或 [OH⁻]。",
      "步骤 4（合理性检查）：强酸溶液 25 °C 下必有 pH < 7，强碱溶液必有 pH > 7！若算出强碱 pH = 2.30，立即警觉自己求成了 pOH。"
    ]
  },
  "chemistry:8.3": {
    "rule": "For a weak acid or base, use ICE with the 5% approximation ([H₃O⁺] ≈ √(Ka C₀) or [OH⁻] ≈ √(Kb C₀)); remember that diluting a weak acid decreases [H₃O⁺] (pH rises) yet INCREASES percent ionization while Ka stays constant（弱酸弱碱用 ICE 与 5% 近似开方求解；稀释弱酸时 [H₃O⁺] 减小、pH 升高，但电离度增大，且恒温下 Ka 不变）。",
    "formulas": [
      {
        "label": "弱酸与弱碱平衡表达式 (Weak Acid Ka & Weak Base Kb)",
        "expr": "Ka = [H₃O⁺][A⁻] / [HA] ≈ x² / C₀ ;  Kb = [HB⁺][OH⁻] / [B] ≈ x² / C₀",
        "latex": [
          "K_a = \\frac{[\\mathrm{H}_3\\mathrm{O}^+][\\mathrm{A}^-]}{[\\mathrm{HA}]} \\approx \\frac{x^2}{C_0} \\implies [\\mathrm{H}_3\\mathrm{O}^+] \\approx \\sqrt{K_a C_0}",
          "K_b = \\frac{[\\mathrm{HB}^+][\\mathrm{OH}^-]}{[\\mathrm{B}]} \\approx \\frac{x^2}{C_0} \\implies [\\mathrm{OH}^-] \\approx \\sqrt{K_b C_0}"
        ],
        "note": "仅适用于无外加同离子的纯弱酸或纯弱碱水溶液，且须检验 x / C₀ ≤ 0.05（5% 近似）。若由已知 pH 反推 Ka，可直接把 x = 10^(−pH) 代入 x² / (C₀ − x)。"
      },
      {
        "label": "共轭酸碱对关系式 (Conjugate Acid-Base Pair Link)",
        "expr": "Ka × Kb = Kw = 1.0 × 10⁻¹⁴ ;  pKa + pKb = pKw = 14.00 (25 °C)",
        "latex": [
          "K_a \\times K_b = K_w = 1.0 \\times 10^{-14}, \\quad \\mathrm{p}K_a + \\mathrm{p}K_b = 14.00 \\quad (25^\\circ\\mathrm{C})"
        ],
        "note": "来自 AP Chemistry Equation Sheet。注意该公式只对“同一共轭对”（如 NH₄⁺ 与 NH₃，或 HF 与 F⁻）成立，不可混用于两个无关的酸碱！"
      },
      {
        "label": "电离百分率 (Percent Ionization)",
        "expr": "% Ionization = ([H₃O⁺]_eq / [HA]₀) × 100%",
        "latex": [
          "\\%\\,\\text{Ionization} = \\frac{[\\mathrm{H}_3\\mathrm{O}^+]_{\\text{eq}}}{[\\mathrm{HA}]_0} \\times 100\\% \\approx \\sqrt{\\frac{K_a}{C_0}} \\times 100\\%"
        ],
        "note": "由近似式 √(Ka / C₀) 可一眼看出：C₀ 减小时（加水稀释），% Ionization 必然增大，而 [H₃O⁺] = √(Ka C₀) 必然减小！"
      }
    ],
    "mechanisms": [
      {
        "title": "部分电离的微观微粒图像 (Partial Ionization Particulate Model)",
        "detail": "在 0.10 M CH₃COOH（Ka = 1.8 × 10⁻⁵）溶液中，仅有约 1.3% 的分子电离，近 99% 仍以完整 CH₃COOH 分子存在；因此微粒图中完整 HA 分子远远多于 H₃O⁺ 与 A⁻，且 [H₃O⁺] = [A⁻] << [HA]。"
      },
      {
        "title": "稀释提高电离度的 Q vs K 机理 (Dilution & Ostwald Shift)",
        "detail": "将弱酸溶液体积稀释为 f 倍时，所有溶质浓度瞬时减为 1/f：Q = ([H₃O⁺]/f)([A⁻]/f) / ([HA]/f) = (1/f) Ka < Ka。因为反应商 Q 小于 Ka，平衡向粒子数更多的右侧（离子侧）移动以补充部分离子，故电离度增大；但补充量无法抵消体积膨胀，最终 [H₃O⁺] 仍比稀释前低，pH 升高。"
      },
      {
        "title": "等 pH 比较强酸与弱酸浓度 (Equal-pH Strong vs. Weak Acid)",
        "detail": "若一瓶 HCl 与一瓶弱酸 HA 具有完全相同的 pH（即 [H₃O⁺] 相等），由于 HCl 100% 电离而 HA 仅电离极小比例，HA 的初始摩尔浓度 [HA]₀ 必须远高于 [HCl]₀，因此中和等体积该弱酸反而需要多得多的 NaOH！"
      }
    ],
    "diagram": {
      "type": "chem-weak-acid-ice",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "弱酸/弱碱 ICE 平衡表与电离度模型 (Weak Acid / Base ICE & Ionization Model)",
      "axes": "左：弱酸 HA 微粒图（大量未电离 HA + 少量等量 H₃O⁺、A⁻）；中：ICE 表（C₀ − x, +x, +x）；右：稀释后 [H₃O⁺] 下降但 % Ionization 上升",
      "steps": [
        "1. 写平衡式并建 ICE 表：弱酸写 HA + H₂O ⇌ H₃O⁺ + A⁻（用 Ka）；弱碱写 B + H₂O ⇌ HB⁺ + OH⁻（用 Kb，若只给共轭酸 Ka 则先算 Kb = Kw / Ka）。",
        "2. 设变化量 x 并应用 5% 近似：若求 pH，令 x² / C₀ = K → x = √(K · C₀)，并口算检验 x / C₀ ≤ 5%。",
        "3. 区分酸与碱的终点：弱酸求出的 x 是 [H₃O⁺] 直接取 −log 得 pH；弱碱求出的 x 是 [OH⁻]，须先求 pOH 再用 14.00 − pOH 得 pH！"
      ],
      "caption": "弱酸弱碱计算必须通过 ICE 表求平衡离子浓度，绝不可把初始浓度 C₀ 直接代入 −log C₀。"
    },
    "apply": "规范建立 ICE 表，严格区分 Ka（产 H₃O⁺）与 Kb（产 OH⁻），用 5% 近似开方计算并借助 Q vs K 解释稀释与强弱比较。",
    "applySteps": [
      "步骤 1（判定酸碱类型与常数）：确认溶质是弱酸还是弱碱；若题目给出弱碱却只提供其共轭酸的 Ka，立即先算 Kb = Kw / Ka。",
      "步骤 2（写出电离方程式与 ICE 表）：液态水 H₂O(l) 不计入表达式，初始产物浓度为 0（忽略纯水 10⁻⁷ M），平衡行写 C₀ − x、x、x。",
      "步骤 3（代入 K 并校验 5% 近似）：求 [H₃O⁺] 或 [OH⁻] 时用 x = √(K · C₀) 并确认 x / C₀ ≤ 0.05；由已知 pH 反推 Ka 时，x = 10^(−pH)，代入 Ka = x² / (C₀ − x)。",
      "步骤 4（检查弱碱 pOH→pH 转换）：对于 NH₃、F⁻ 等弱碱，解出的 x 是 [OH⁻]，必须经 pOH = −log x 和 pH = 14.00 − pOH 两步得到 pH。"
    ]
  },
  "chemistry:8.4": {
    "rule": "Always execute stoichiometry (BCA in moles) FIRST when a strong acid or base is present, divide remaining moles by total volume, then determine pH from the leftover dominant species: excess strong → direct pH; leftover HA + A⁻ → buffer; only A⁻ → basic hydrolysis (Kb); only HB⁺ → acidic hydrolysis (Ka)（含强酸或强碱的混合题永远先用摩尔做 BCA，再除以总体积：强试剂过量直接算，弱酸碱与其共轭体共存为缓冲，恰好完全中和则按生成的盐水解求 pH）。",
    "formulas": [
      {
        "label": "四类核心酸碱净离子方程式 (Four Core Acid-Base Net Ionic Equations)",
        "expr": "SA+SB: H₃O⁺ + OH⁻ → 2 H₂O ;  WA+SB: HA + OH⁻ → A⁻ + H₂O ;  WB+SA: B + H₃O⁺ → HB⁺ + H₂O",
        "latex": [
          "\\mathrm{HA}(aq) + \\mathrm{OH}^-(aq) \\longrightarrow \\mathrm{A}^-(aq) + \\mathrm{H}_2\\mathrm{O}(l) \\quad (K = K_a / K_w \\gg 1)",
          "\\mathrm{B}(aq) + \\mathrm{H}_3\\mathrm{O}^+(aq) \\longrightarrow \\mathrm{HB}^+(aq) + \\mathrm{H}_2\\mathrm{O}(l) \\quad (K = K_b / K_w \\gg 1)"
        ],
        "note": "弱酸 + 弱碱反应 HA + B ⇌ A⁻ + HB⁺ 则为可逆平衡，K = Ka(HA) / Ka(HB⁺) = Ka(HA)·Kb(B) / Kw，平衡永远偏向“更弱酸与更弱碱”一侧。"
      },
      {
        "label": "盐类阴/阳离子水解平衡 (Salt Hydrolysis Equilibria)",
        "expr": "A⁻ + H₂O ⇌ HA + OH⁻ (Kb = Kw/Ka) ;  HB⁺ + H₂O ⇌ B + H₃O⁺ (Ka = Kw/Kb)",
        "latex": [
          "\\mathrm{A}^-(aq) + \\mathrm{H}_2\\mathrm{O}(l) \\rightleftharpoons \\mathrm{HA}(aq) + \\mathrm{OH}^-(aq), \\quad K_b(\\mathrm{A}^-) = \\frac{K_w}{K_a(\\mathrm{HA})}",
          "\\mathrm{HB}^+(aq) + \\mathrm{H}_2\\mathrm{O}(l) \\rightleftharpoons \\mathrm{B}(aq) + \\mathrm{H}_3\\mathrm{O}^+(aq), \\quad K_a(\\mathrm{HB}^+) = \\frac{K_w}{K_b(\\mathrm{B})}"
        ],
        "note": "越弱的酸（Ka 越小），其共轭碱 A⁻ 的 Kb 越大，等浓度钠盐 NaA 水溶液的碱性越强、pH 越高！"
      }
    ],
    "mechanisms": [
      {
        "title": "先计量反应、后平衡水解的两步机制 (Two-Stage BCA → ICE Mechanism)",
        "detail": "当强碱 OH⁻ 加入弱酸 HA 时，由于 K = Ka/Kw 往往高达 10⁹ 左右，OH⁻ 先几乎 100% 夺取 HA 的质子生成 A⁻。唯有完成这一步“反应计量（BCA）”确定剩余微粒及其在总体积中的浓度后，才能分析第二步“微弱水解或电离平衡（ICE）”。"
      },
      {
        "title": "盐溶液酸碱性的离子溯源法 (Ion-Parentage Hydrolysis Check)",
        "detail": "判断任意盐 MX 的酸碱性，只需分别检查 M⁺ 与 X⁻：来自强碱的阳离子（如 Na⁺、K⁺）与来自强酸的阴离子（如 Cl⁻、NO₃⁻）皆不水解；来自弱酸的阴离子（如 F⁻、CN⁻、CH₃COO⁻）会从水中夺取 H⁺ 生成 OH⁻ 使溶液显碱性；来自弱碱的阳离子（如 NH₄⁺）会向水给出 H⁺ 生成 H₃O⁺ 使溶液显酸性。"
      },
      {
        "title": "三区物种演化图景 (Three Composition Regimes of Weak + Strong Mixing)",
        "detail": "以弱酸 HA 遇强碱 NaOH 为例：（1）HA 过量时，部分 HA 转为 A⁻，溶液中同时存在 HA 与 A⁻ 构成缓冲溶液；（2）二者等摩尔时，HA 与 OH⁻ 均耗尽，仅余 A⁻ 发生碱性水解（pH > 7）；（3）NaOH 过量时，过量强碱 OH⁻ 压制 A⁻ 水解并主导碱性 pH。"
      }
    ],
    "diagram": {
      "type": "chem-acid-base-rxn-types",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "四类酸碱反应与盐类水解决策树 (Acid-Base Reaction & Salt Hydrolysis Matrix)",
      "axes": "四象限分类：SA+SB（中性 pH=7）| WA+SB（余 HA→缓冲；等量→A⁻ 碱性）| WB+SA（余 B→缓冲；等量→HB⁺ 酸性）| 盐水解（比较 Ka vs Kb）",
      "steps": [
        "1. 识别反应物强弱并写出正确的净离子方程式（弱酸弱碱不可拆成离子！）。",
        "2. 用摩尔数完成 BCA 反应表，确定反应后剩下的所有非旁观微粒，并将摩尔数除以混合总体积 V_total。",
        "3. 对号入座求 pH：若只剩弱酸阴离子 A⁻ → 用 Kb = Kw/Ka 列水解 ICE；若只剩弱碱阳离子 HB⁺ → 用 Ka = Kw/Kb 列水解 ICE；若弱酸/碱与其共轭体共存 → 直接进入缓冲计算。"
      ],
      "caption": "“中性盐”仅源于强酸 + 强碱（如 NaNO₃）；弱酸强碱盐（如 NaF、NaCN）呈碱性，强酸弱碱盐（如 NH₄Cl）呈酸性。"
    },
    "apply": "先辨别离子来源与反应物强弱，严格执行“先 BCA（摩尔）→ 除以总体积 → 后 ICE（水解/缓冲）”的标准两步框架。",
    "applySteps": [
      "步骤 1（判断单盐水解或混合反应）：若是单一盐溶液（如 NaCN、NH₄Cl），直接删去旁观离子并写出水解离子与水的平衡；若是酸碱混合，先写出完全中和净离子方程式。",
      "步骤 2（执行摩尔 BCA 表）：把 M × V(L) 化为摩尔，以限量反应物作为变化量，算出反应后剩余的各微粒摩尔数。",
      "步骤 3（更新混合后浓度）：等体积混合会使原本浓度减半！务必用剩余摩尔数除以 V_total = V₁ + V₂ 得到新浓度。",
      "步骤 4（求解或排序 pH）：比较同类弱酸盐 pH 时，牢记“共轭酸 Ka 越小 → 阴离子 Kb 越大 → pH 越高”；计算等摩尔中和 pH 时务必将 Ka 换算成共轭 Kb（或反之）再开方。"
    ]
  },
  "chemistry:8.5": {
    "rule": "At the equivalence point of a monoprotic titration, M_a V_a = M_b V_b gives analyte molarity and salt hydrolysis dictates whether pH_eq is 7 (SA+SB), >7 (WA+SB), or <7 (WB+SA); at the half-equivalence point (½ V_eq), pH = pKa directly（当量点体积定浓度、当量点 pH 定水解与指示剂，半当量点 V = ½ V_eq 处直接读出 pH = pKa）。",
    "formulas": [
      {
        "label": "当量点计量方程 (Equivalence Point Stoichiometry)",
        "expr": "n(HA)_initial = n(OH⁻)_added  ⇒  M_a V_a = M_b V_b (1:1 monoprotic)",
        "latex": [
          "n_{\\mathrm{HA},0} = n_{\\mathrm{OH}^-,\\text{eq}} \\implies M_a V_a = M_b V_{\\text{eq}}"
        ],
        "note": "切记：等体积、等浓度的强酸与弱酸消耗“完全相同体积”的 NaOH 达到当量点！区别在于弱酸起始 pH 更高、有缓冲平台、拐点突跃更短且当量点 pH > 7。"
      },
      {
        "label": "半当量点与 pKa 直读式 (Half-Equivalence Point)",
        "expr": "At V = ½ V_eq:  [HA] = [A⁻]  ⇒  pH = pKa,  Ka = 10^(−pH)",
        "latex": [
          "V = \\frac{1}{2} V_{\\text{eq}} \\implies [\\mathrm{HA}] = [\\mathrm{A}^-] \\implies \\mathrm{pH} = \\mathrm{p}K_a"
        ],
        "note": "弱碱 B 用强酸滴定时，半当量点处 [B] = [HB⁺]，故 pOH = pKb 且 pH = pKa(HB⁺) = 14.00 − pKb。"
      },
      {
        "label": "指示剂选择判据 (Indicator Selection Criterion)",
        "expr": "Indicator transition range ≈ pKa(HIn) ± 1  must bracket  pH_eq",
        "latex": [
          "\\mathrm{pH}_{\\text{eq}} \\in [\\mathrm{p}K_a(\\mathrm{HIn}) - 1,\\; \\mathrm{p}K_a(\\mathrm{HIn}) + 1]"
        ],
        "note": "弱酸 + 强碱（pH_eq ≈ 8–10）常选酚酞 Phenolphthalein（8.2–10.0）；弱碱 + 强酸（pH_eq ≈ 4–6）常选甲基红 Methyl Red（4.4–6.2）。"
      }
    ],
    "mechanisms": [
      {
        "title": "滴定全过程的微粒优势切换 (Particulate Progression Along the Curve)",
        "detail": "以弱酸 HA 滴入 NaOH 为例：（1）0 mL：主要为 HA；（2）0 < V < ½ V_eq：[HA] > [A⁻]；（3）V = ½ V_eq：[HA] = [A⁻]，缓冲抵抗力最强、斜率最小；（4）½ V_eq < V < V_eq：[A⁻] > [HA]；（5）V = V_eq：HA 耗尽，仅剩 A⁻（及 Na⁺），A⁻ 水解使 pH > 7；（6）V > V_eq：过量强碱 OH⁻ 主导，曲线趋向高 pH 渐近线。"
      },
      {
        "title": "当量点为何决定指示剂而非半当量点 (Why Indicators Target pH_eq)",
        "detail": "指示剂本身是酸碱形式颜色不同的弱酸 HIn / In⁻，它在 pH ≈ pKa(HIn) ± 1 区间变色。由于当量点处仅需 1 滴（0.05 mL）滴定剂即可令 pH 垂直跃升数个单位，只要指示剂变色范围落在陡峭区覆盖当量点，就能在极小体积误差内精准停滴；若选在缓冲平缓区，则会提前数毫升缓慢变色导致严重误差。"
      },
      {
        "title": "滴定实验误差链条分析 (Titration Lab Error Propagation)",
        "detail": "由 M_a = (M_b × V_eq) / V_a 可瞬间追踪任何操作失误：若滴定管只用水润洗未用 NaOH 润洗 → 管内 NaOH 被稀释 → 需滴入更大体积 V_eq → 算出的 M_a 偏大；若向锥形瓶待测酸中额外加了蒸馏水 → 瓶内酸的摩尔数 n(HA) 不变 → V_eq 不变、M_a 无误差（仅初始 pH 略升）！"
      }
    ],
    "diagram": {
      "type": "chem-titration-curves",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "弱酸与强酸滴定曲线对照图 (Weak vs. Strong Acid Titration Curves)",
      "axes": "横轴：加入强碱体积 Volume of NaOH Added (mL)；纵轴：溶液 pH（标注初始 pH、半当量点 P、当量点 Q 与指示剂变色带）",
      "steps": [
        "1. 定位最陡拐点（当量点 Q）：读出横坐标 V_eq，代入 M_a V_a = M_b V_eq 算出待测酸初始浓度；读出纵坐标 pH_eq 判断盐水解类型与最佳指示剂。",
        "2. 定位半当量点 P（横坐标 = ½ V_eq）：读出该点纵坐标 pH，直接得到弱酸的 pKa（进而 Ka = 10^(−pKa)）。",
        "3. 识别各区主要微粒：P 左侧 [HA] > [A⁻]，P 点 [HA] = [A⁻]，P 与 Q 之间 [A⁻] > [HA]，Q 点几乎全部为 A⁻，Q 右侧出现过量 OH⁻。"
      ],
      "caption": "强酸与等浓度弱酸滴定具有相同的当量点体积 V_eq，但弱酸曲线具有更高的初始 pH、清晰的缓冲平台（pH = pKa）以及 pH > 7 的碱性当量点。"
    },
    "apply": "先找当量点 Q 锁定体积与浓度，再取一半体积找半当量点 P 直读 pKa，并用当量点 pH 匹配指示剂或用 M_a = M_b V_eq / V_a 追踪实验误差。",
    "applySteps": [
      "步骤 1（精确定位 V_eq 与 ½ V_eq）：从曲线最陡峭上升（或下降）段的中心读出 V_eq，用 M_a V_a = M_b V_b 算出未知浓度；将 V_eq 除以 2 得到半当量点体积。",
      "步骤 2（直读 pKa 或 pKb）：对于弱酸滴定，½ V_eq 处的 pH = pKa；对于弱碱滴定，½ V_eq 处的 pOH = pKb（即 pKb = 14.00 − pH）。",
      "步骤 3（匹配指示剂）：只看当量点 pH（绝不看半当量点或初始 pH！），选择变色区间包含当量点 pH 且 pKa(HIn) 最接近 pH_eq 的指示剂。",
      "步骤 4（误差分析法）：写下 M_a = (M_b × V_eq) / V_a，判断错误操作会使实测 V_eq 偏大、偏小还是不变（向锥形瓶加水不改 n_acid，故 V_eq 不变！）。"
    ]
  },
  "chemistry:8.6": {
    "rule": "Down a group for binary acids H–X, longer/weaker bonds dominate (HF << HCl < HBr < HI); for oxyacids and carboxylic acids, more electronegative atoms and more terminal oxygens increase inductive withdrawal and conjugate-base resonance stabilization, making the acid STRONGER（二元酸同族向下看“键长变长、键能变弱”；含氧酸与羧酸看“高电负性原子诱导拉电子 + 共轭碱共振分散负电荷”）。",
    "formulas": [
      {
        "label": "二元酸强弱规律 (Binary Acid Trends)",
        "expr": "Down Group 17: HF << HCl < HBr < HI (bond strength ↓) ;  Across Period 2: CH₄ < NH₃ < H₂O < HF (EN ↑)",
        "latex": [
          "\\text{Down a group: } \\mathrm{HF} \\ll \\mathrm{HCl} < \\mathrm{HBr} < \\mathrm{HI} \\quad (r_{\\mathrm{H-X}}\\uparrow \\implies \\mathrm{BE}\\downarrow \\implies K_a\\uparrow)",
          "\\text{Across a period: } \\mathrm{CH}_4 < \\mathrm{NH}_3 < \\mathrm{H}_2\\mathrm{O} < \\mathrm{HF} \\quad (\\mathrm{EN}\\uparrow \\implies \\text{polarity}\\uparrow \\implies K_a\\uparrow)"
        ],
        "note": "AP 极高频考点：为何 HF 是弱酸而 HCl/HBr/HI 是强酸？切忌回答“F 电负性小”，核心原因是 F 原子半径极小导致 H–F 键极短极强（键解离能高），且 F⁻ 在水中与水形成强氢键/离子对，使 HF 难完全电离。"
      },
      {
        "label": "含氧酸与取代羧酸强弱规律 (Oxyacid & Carboxylic Acid Trends)",
        "expr": "More terminal O: HClO < HClO₂ < HClO₃ < HClO₄ ;  Higher EN of Y: HIO < HBrO < HClO",
        "latex": [
          "\\mathrm{HClO} < \\mathrm{HClO}_2 < \\mathrm{HClO}_3 < \\mathrm{HClO}_4 \\quad (\\text{terminal O}\\uparrow \\implies \\text{inductive pull} + \\text{resonance}\\uparrow)",
          "\\mathrm{HIO} < \\mathrm{HBrO} < \\mathrm{HClO}, \\quad \\mathrm{CH}_3\\mathrm{COOH} < \\mathrm{CH}_2\\mathrm{ClCOOH} < \\mathrm{CCl}_3\\mathrm{COOH} < \\mathrm{CF}_3\\mathrm{COOH}"
        ],
        "note": "同族含氧酸（HClO > HBrO > HIO）与二元酸（HF < HCl < HBr < HI）的上下顺序恰好相反！原因在于含氧酸断的是 O–H 键而非 Y–H 键，中心原子 Y 电负性越强，拉电子极化 O–H 键的能力越强。"
      }
    ],
    "mechanisms": [
      {
        "title": "二元酸同族反常直觉：键能击败电负性 (Bond Strength Overcomes Polarity Down a Group)",
        "detail": "从 HF 到 HI，虽然卤素电负性下降、键极性减弱，但卤素原子核外电子层数增多导致原子半径剧增，H–X 键长大幅拉长，库仑吸引力与键解离能急剧下降（H–F 约 567 kJ/mol >> H–I 约 299 kJ/mol）。更容易断裂的键主导了同族酸性的显著增强。"
      },
      {
        "title": "含氧酸与取代羧酸的诱导拉电子机制 (Inductive Electron Withdrawal)",
        "detail": "在 H–O–YOn 或 CX₃–COOH 中，端基氧原子或高电负性卤素（F、Cl）通过共价 σ 键强烈吸引电子云，使邻近的 O–H 键电子密度降低、极性增强，质子 H⁺ 带更高部分正电荷 δ⁺ 而更易被水分子夺走；同时去质子化后的阴离子负电荷被分散，不易重新结合 H⁺。"
      },
      {
        "title": "共轭碱共振离域稳态效应 (Conjugate-Base Resonance Delocalization)",
        "detail": "醇（CH₃CH₂OH）去质子生成的 CH₃CH₂O⁻ 将负电荷完全局域在单个氧原子上，非常不稳定；而羧酸（CH₃COOH）生成的 CH₃COO⁻ 把负电荷均匀离域到两个等价氧原子上，ClO₄⁻ 更是离域到四个等价氧原子上。共轭碱越稳定（碱性越弱），原酸给出质子的热力学趋势就越强。"
      }
    ],
    "diagram": {
      "type": "chem-acid-strength-struct",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "分子结构与酸强弱关系对照图 (Molecular Structure & Acid Strength Map)",
      "axes": "左：二元酸 H–X（同族看键长/键能，同周期看电负性）；中：含氧酸 HClOₙ（端氧数 0→3，诱导效应+共振）；右：羧酸 R–COOH（卤素取代增强诱导）",
      "steps": [
        "1. 先辨别酸的结构骨架：质子 H 是直接连在中心原子 X 上（二元酸 H–X），还是连在氧原子上（含氧酸 H–O–Y 或羧酸 –COOH）？",
        "2. 若为同族二元酸（如 HF vs HCl vs HI）：重点写“原子半径大 → 键长长 → H–X 键弱（键能低）→ 易断键”。",
        "3. 若为含氧酸或羧酸：数端氧个数或比较邻近原子电负性，用“诱导拉电子使 O–H 键更极化/易断 + 共振分散共轭碱负电荷”双保险作答！"
      ],
      "caption": "牢记 AP 阅卷反差考点：二元酸 HCl < HBr < HI（向下更强，看键能），含氧酸 HClO > HBrO > HIO（向上更强，看中心原子电负性拉电子）。"
    },
    "apply": "先区分 H–X 二元酸与 H–O–Y 含氧酸/羧酸骨架，再用“键长键能 / 电负性诱导 / 共轭碱共振”精准组织 AP FRQ 得分理由。",
    "applySteps": [
      "步骤 1（判断酸性氢所连原子）：写出路易斯结构，确认可电离 H 是连在非金属 X（二元酸）还是连在 O 上（含氧酸/羧酸）。",
      "步骤 2（匹配主导结构因素）：同族二元酸用“键长/键能”；同周期二元酸用“电负性/键极性”；含氧酸先比“端氧数（非羟基氧数量）”，端氧数相同时再比“中心原子电负性”。",
      "步骤 3（检查取代羧酸与醇）：比较 R–COOH 与 R–OH 时强调 RCOO⁻ 的共振稳定；比较不同取代羧酸时看吸电子基团（F > Cl > Br > H）的个数与距离（越近诱导越强）。",
      "步骤 4（按 AP FRQ 标准措辞）：明确点出“more electronegative atoms withdraw electron density from the O–H bond, increasing its polarity and stabilizing the conjugate base anion”——切忌只写“因为它在周期表更靠右/更靠上”。"
    ]
  },
  "chemistry:8.7": {
    "rule": "Compare pH to pKa: pH < pKa ⇒ protonated [HA] > [A⁻]; pH = pKa ⇒ [HA] = [A⁻]; pH > pKa ⇒ deprotonated [A⁻] > [HA], with exact ratio [A⁻]/[HA] = 10^(pH − pKa)（记口诀“低 pH 戴质子、高 pH 脱质子”：pH < pKa 则酸式 HA 多，pH > pKa 则碱式 A⁻ 多，差 n 个单位即差 10ⁿ 倍）。",
    "formulas": [
      {
        "label": "pH、pKa 与共轭浓度比关系 (pH vs. pKa Speciation Ratio)",
        "expr": "pH − pKa = log([A⁻] / [HA])  ⇔  [A⁻] / [HA] = 10^(pH − pKa)",
        "latex": [
          "\\mathrm{pH} - \\mathrm{p}K_a = \\log\\left(\\frac{[\\mathrm{A}^-]}{[\\mathrm{HA}]}\\right) \\iff \\frac{[\\mathrm{A}^-]}{[\\mathrm{HA}]} = 10^{\\,\\mathrm{pH} - \\mathrm{p}K_a}"
        ],
        "note": "当 pH − pKa = +1 → [A⁻]/[HA] = 10（约 91% A⁻）；pH − pKa = +2 → [A⁻]/[HA] = 100（约 99% A⁻）；pH − pKa = −1 → [HA]/[A⁻] = 10。"
      },
      {
        "label": "多元酸分段优势区间 (Polyprotic Acid Speciation Intervals)",
        "expr": "pH < pKa1 → H₃A ;  pKa1 < pH < pKa2 → H₂A⁻ ;  pKa2 < pH < pKa3 → HA²⁻ ;  pH > pKa3 → A³⁻",
        "latex": [
          "\\mathrm{H}_3\\mathrm{A} \\overset{\\mathrm{p}K_{a1}}{\\rightleftharpoons} \\mathrm{H}_2\\mathrm{A}^- \\overset{\\mathrm{p}K_{a2}}{\\rightleftharpoons} \\mathrm{HA}^{2-} \\overset{\\mathrm{p}K_{a3}}{\\rightleftharpoons} \\mathrm{A}^{3-}"
        ],
        "note": "把多元酸的各个 pKa 标在 0–14 数轴上即可分段：每跨过一个 pKa 往高 pH 走，优势型体就再脱去一个 H⁺！"
      }
    ],
    "mechanisms": [
      {
        "title": "勒夏特列质子平衡视角 (Le Châtelier View of Protonation)",
        "detail": "对于 HA ⇌ H⁺ + A⁻：当溶液处于低 pH（[H⁺] > Ka，即 pH < pKa）时，高浓度 H⁺ 推动平衡向左移，强制把质子压回 A⁻ 上形成更多 HA；当溶液处于高 pH（[H⁺] < Ka，即 pH > pKa）时，极低的 [H⁺] 拉动平衡向右移，使绝大多数分子去质子变成 A⁻。"
      },
      {
        "title": "指示剂颜色切换的微观阈值 (Indicator Color-Shift Threshold)",
        "detail": "人眼通常在某一种有色型体浓度达到另一种的约 10 倍以上时，便只能看到优势型体的纯色。因此 HIn 在 pH ≤ pKa − 1（[HIn]/[In⁻] ≥ 10）呈纯酸色，在 pH ≥ pKa + 1（[In⁻]/[HIn] ≥ 10）呈纯碱色，在 pKa ± 1 区间则呈两色混合的过渡色。"
      },
      {
        "title": "微粒图快速反推 pH 区间 (Reading pH from Particulate Diagrams)",
        "detail": "在 AP 微粒图选择题中，若画有 6 个 HA 分子和 2 个 A⁻ 离子（[HA] > [A⁻]），无需算浓度，立即可断言溶液 pH 必小于该弱酸的 pKa（更精确地，pH = pKa + log(2/6) = pKa − 0.48）！"
      }
    ],
    "diagram": {
      "type": "chem-ph-pka-species",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "pH 与 pKa 优势型体数轴模型 (pH vs. pKa Dominant Species Number Line)",
      "axes": "上方横向数轴：中心锚点 pH = pKa（[HA] = [A⁻] 各占 50%）；左区 pH < pKa（质子化酸式 HA 占优）；右区 pH > pKa（去质子共轭碱 A⁻ 占优）",
      "steps": [
        "1. 统一转化为 pKa：若题目给出 Ka，先算 pKa = −log Ka；若给出弱碱 Kb（如 NH₃），先算共轭酸的 pKa = 14.00 − pKb。",
        "2. 将溶液 pH 标在 pKa 数轴上：落在 pKa 左侧 → 酸式（带 H⁺）占优势；落在 pKa 右侧 → 碱式（脱 H⁺）占优势。",
        "3. 用 Δ = pH − pKa 秒算倍率：[A⁻]/[HA] = 10^Δ，即可同步确定精确倍数、微粒图比例或指示剂颜色。"
      ],
      "caption": "pH = pKa 是共轭酸与共轭碱的 50%/50% 精确交点：向左（低 pH）酸式 HA 迅速升至近 100%，向右（高 pH）碱式 A⁻ 迅速升至近 100%。"
    },
    "apply": "一律把已知常数转为 pKa，在 pH 数轴上标出分界点，用“低 pH 戴质子、高 pH 脱质子”及 10^(pH − pKa) 秒解优势型体、指示剂与多元酸题。",
    "applySteps": [
      "步骤 1（统一到 pKa 标尺）：若有 Ka 则取 −log Ka；若只给弱碱 B 的 Kb，用 pKa(HB⁺) = 14.00 − (−log Kb) 转为共轭酸 pKa。",
      "步骤 2（比较 pH 与 pKa 大小）：pH < pKa → [酸式] > [碱式]；pH = pKa → 相等；pH > pKa → [碱式] > [酸式]。",
      "步骤 3（多元酸画区间轴）：将 pKa1 < pKa2 < pKa3 依次排在数轴上，找出题目 pH 落入哪两个 pKa 之间，即可锁定唯一优势型体。",
      "步骤 4（指示剂与倍数验算）：求浓度倍数直接算 10^(pH − pKa)；判颜色时核对题干哪个颜色对应 HIn（低 pH）、哪个对应 In⁻（高 pH），切勿背反！"
    ]
  },
  "chemistry:8.8": {
    "rule": "A buffer MUST be a WEAK conjugate pair present together (never a strong acid/base pair like HCl/NaCl): added H₃O⁺ reacts with the conjugate base (A⁻ → HA), added OH⁻ reacts with the conjugate acid (HA → A⁻), and moderate dilution keeps [A⁻]/[HA] and pH constant（缓冲液必为弱共轭对共存：加酸找碱消、加碱找酸消，强酸强碱绝不成缓冲；适度加水稀释不改比值，pH 保持不变）。",
    "formulas": [
      {
        "label": "缓冲液抗强酸与抗强碱净离子反应 (Buffer Neutralization Reactions)",
        "expr": "Add H₃O⁺: A⁻ + H₃O⁺ → HA + H₂O ;  Add OH⁻: HA + OH⁻ → A⁻ + H₂O",
        "latex": [
          "\\text{Add strong acid: } \\mathrm{A}^-(aq) + \\mathrm{H}_3\\mathrm{O}^+(aq) \\longrightarrow \\mathrm{HA}(aq) + \\mathrm{H}_2\\mathrm{O}(l)",
          "\\text{Add strong base: } \\mathrm{HA}(aq) + \\mathrm{OH}^-(aq) \\longrightarrow \\mathrm{A}^-(aq) + \\mathrm{H}_2\\mathrm{O}(l)"
        ],
        "note": "对弱碱缓冲体系（如 NH₃ / NH₄⁺）：加酸为 NH₃ + H₃O⁺ → NH₄⁺ + H₂O；加碱为 NH₄⁺ + OH⁻ → NH₃ + H₂O。每加入少量酸碱，一对组分必是一减一增，且总摩尔数 n(HA) + n(A⁻) 守恒！"
      },
      {
        "label": "稀释对缓冲比值的影响 (Dilution Ratio Check)",
        "expr": "[A⁻]/[HA] = (n(A⁻)/V_new) / (n(HA)/V_new) = n(A⁻) / n(HA) = constant",
        "latex": [
          "\\frac{[\\mathrm{A}^-]}{[\\mathrm{HA}]} = \\frac{n_{\\mathrm{A}^-} / V_{\\text{new}}}{n_{\\mathrm{HA}} / V_{\\text{new}}} = \\frac{n_{\\mathrm{A}^-}}{n_{\\mathrm{HA}}} = \\text{constant}"
        ],
        "note": "体积 V_new 在分子分母同步消去，故适度加水稀释不会显著改变缓冲液的 pH（但会降低单位体积浓度与单位体积缓冲容量）。"
      }
    ],
    "mechanisms": [
      {
        "title": "为何强酸 + 强酸盐不能作缓冲 (Why Strong Acid + Salt Fails)",
        "detail": "将 HCl 与 NaCl 混合时，Cl⁻ 是强酸 HCl 的共轭碱，其碱性几乎为零（Kb ≈ 0），根本无法结合外加的 H₃O⁺；且溶液中不存在未电离的弱酸分子去温和缓冲 OH⁻。同理，NaOH + NaCl 也不能构成缓冲溶液。"
      },
      {
        "title": "过量弱酸 + 限量强碱原位成缓冲机制 (In-Situ Buffer Formation)",
        "detail": "将 0.020 mol CH₃COOH 与 0.010 mol NaOH 混合时，限量强碱 OH⁻ 把一半 CH₃COOH 转化为 CH₃COO⁻，最终烧杯中恰好共存 0.010 mol CH₃COOH 与 0.010 mol CH₃COO⁻——这与直接称取等摩尔 CH₃COOH + NaCH₃COO 制得的缓冲液在化学组成上完全等价！"
      },
      {
        "title": "强酸变弱酸的“吸震”原理 (Shock-Absorber pH Stabilization)",
        "detail": "向纯水中加 0.01 mol HCl 会使 pH 从 7.0 暴跌至 2.0；但向 1.0 L（0.50 M HA / 0.50 M A⁻）缓冲液中加 0.01 mol HCl 时，A⁻ 立刻把 H₃O⁺ 全部转化为弱酸 HA，使 [A⁻]/[HA] 仅从 0.50/0.50 微调为 0.49/0.51，pH 仅下降 0.02 个单位！"
      }
    ],
    "diagram": {
      "type": "chem-buffer-action",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "缓冲溶液抗酸抗碱微粒柱状图 (Buffer Action Bar & Particulate Model)",
      "axes": "左柱：加 H₃O⁺ 后 [A⁻] 略降、[HA] 等量略升；中柱：初始缓冲液 [HA] 与 [A⁻] 充裕共存；右柱：加 OH⁻ 后 [HA] 略降、[A⁻] 等量略升",
      "steps": [
        "1. 验明缓冲三要件：① 必须是弱酸或弱碱；② 共轭搭档必须同时存在；③ 二者摩尔数须处于相近数量级（通常 1:10 到 10:1）。",
        "2. 若选项是“弱酸 + 强碱”或“弱碱 + 强酸”混合：务必做摩尔 BCA 检查！唯有“弱试剂摩尔数 > 强试剂摩尔数”才能生成缓冲，等摩尔或强试剂过量均不是缓冲！",
        "3. 写抗酸/抗碱反应时遵循“异类相消”：加 H₃O⁺ → 找碱组分（A⁻ 或 B）反应；加 OH⁻ → 找酸组分（HA 或 HB⁺）反应。"
      ],
      "caption": "缓冲液就像双向液压减震器：加酸时共轭碱转化为共轭酸，加碱时共轭酸转化为共轭碱，二者总摩尔数守恒且比值几乎不变。"
    },
    "apply": "辨别缓冲混合物时坚持“一排除强酸强碱、二用 BCA 核对弱试剂是否过量”，写缓冲反应时牢记“加酸找碱、加碱找酸”。",
    "applySteps": [
      "步骤 1（排除假缓冲）：凡含强酸与其盐（HCl + NaCl、HNO₃ + KNO₃）或不含共轭对（CH₃COOH + NaF）的组合一律直接排除。",
      "步骤 2（核对部分中和比例）：遇“弱酸 + 强碱”混合，必须满足 n(弱酸) > n(强碱) > 0；遇“弱碱 + 强酸”混合，必须满足 n(弱碱) > n(强酸) > 0。",
      "步骤 3（写出净离子方程式）：确认外加试剂是 H₃O⁺ 还是 OH⁻，将其与缓冲液中相反性质的组分写成单向箭头（→）定量反应，并标注一增一减方向。",
      "步骤 4（检验稀释情形）：加水稀释缓冲液时，各组分摩尔数不变、体积同比例放大，因此 [A⁻]/[HA] 比值与 pH 基本保持恒定。"
    ]
  },
  "chemistry:8.9": {
    "rule": "Use pH = pKa + log(n_base / n_acid) with base ALWAYS on top: if n_base > n_acid, pH > pKa; if n_base < n_acid, pH < pKa; after adding strong acid or base, ALWAYS update moles with BCA first before plugging into the log term（碱在分子、酸在分母，可用摩尔比直接代：碱多则 pH > pKa，酸多则 pH < pKa；外加强酸碱必先做摩尔 BCA 再代入）。",
    "formulas": [
      {
        "label": "亨德森-哈塞尔巴尔赫方程标准式 (Henderson-Hasselbalch Equation)",
        "expr": "pH = pKa + log([A⁻] / [HA]) = pKa + log(n(A⁻) / n(HA))",
        "latex": [
          "\\mathrm{pH} = \\mathrm{p}K_a + \\log\\left(\\frac{[\\mathrm{A}^-]}{[\\mathrm{HA}]}\\right) = \\mathrm{p}K_a + \\log\\left(\\frac{n_{\\mathrm{A}^-}}{n_{\\mathrm{HA}}}\\right)"
        ],
        "note": "来自 AP Chemistry Equation Sheet！因为 A⁻ 与 HA 共享同一溶液体积 V，直接用摩尔比 n(A⁻)/n(HA) 可彻底省去混合后除以总体积的麻烦与失误。"
      },
      {
        "label": "弱碱缓冲液转换式 (Weak-Base Buffer Form)",
        "expr": "pH = (14.00 − pKb) + log([B] / [HB⁺])  or  pOH = pKb + log([HB⁺] / [B])",
        "latex": [
          "\\mathrm{pH} = \\mathrm{p}K_a(\\mathrm{HB}^+) + \\log\\left(\\frac{[\\mathrm{B}]}{[\\mathrm{HB}^+]}\\right), \\quad \\mathrm{p}K_a(\\mathrm{HB}^+) = 14.00 - \\mathrm{p}K_b(\\mathrm{B})"
        ],
        "note": "切记：在 NH₃ / NH₄⁺ 体系中，分子（碱）是 NH₃，分母（酸）是 NH₄⁺，并用 NH₄⁺ 的 pKa（9.25）代入！"
      },
      {
        "label": "定向配制目标 pH 的比值反算式 (Buffer Design Ratio)",
        "expr": "[A⁻] / [HA] = 10^(pH_target − pKa)",
        "latex": [
          "\\frac{[\\mathrm{A}^-]}{[\\mathrm{HA}]} = 10^{\\,\\mathrm{pH}_{\\text{target}} - \\mathrm{p}K_a}"
        ],
        "note": "常用对数心算锚点（AP 无计算器估算神器）：log(2) ≈ 0.30、log(0.5) ≈ −0.30、log(3) ≈ 0.48、log(5) ≈ 0.70、log(10) = 1.00。"
      }
    ],
    "mechanisms": [
      {
        "title": "从 Ka 平衡式导出 H-H 方程 (Derivation from Ka Equilibrium)",
        "detail": "对 Ka = [H₃O⁺][A⁻]/[HA] 两边取负对数：−log Ka = −log[H₃O⁺] − log([A⁻]/[HA])，整理即得 pH = pKa + log([A⁻]/[HA])。因此它并非独立于平衡常数的“新公式”，只是在同离子效应使 x << C₀ 成立时，对 Ka 表达式的快捷对数写法。"
      },
      {
        "title": "加酸碱后分子分母反向联动机制 (Reciprocal BCA Adjustment)",
        "detail": "向缓冲液加入 Δn 摩尔 NaOH 时，HA 消耗 Δn 而 A⁻ 同步增加 Δn，新比值变为 (n_A⁻ + Δn) / (n_HA − Δn)，故 pH 略升；加入 Δn 摩尔 HCl 时，A⁻ 消耗 Δn 而 HA 同步增加 Δn，新比值变为 (n_A⁻ − Δn) / (n_HA + Δn)，故 pH 略降。"
      },
      {
        "title": "为何设计缓冲液首选 pKa 最接近目标 pH (Optimal pKa Alignment)",
        "detail": "当 pKa 接近目标 pH 时，所需比值 [A⁻]/[HA] 接近 1:1，确保溶液中酸组分和碱组分都充裕，能同时有效抵御外加酸和外加碱；若所选弱酸 pKa 偏离目标 pH 超过 1 个单位，则比值会失衡超过 10:1，几乎丧失单侧缓冲能力。"
      }
    ],
    "diagram": {
      "type": "chem-henderson-hasselbalch",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "Henderson-Hasselbalch 平衡跷跷板模型 (H-H Ratio Seesaw Model)",
      "axes": "左：[A⁻]/[HA] < 1（酸多 → log < 0 → pH < pKa）；中：[A⁻]/[HA] = 1（平衡 → pH = pKa）；右：[A⁻]/[HA] > 1（碱多 → log > 0 → pH > pKa）",
      "steps": [
        "1. 列出酸组分（HA 或 HB⁺）与碱组分（A⁻ 或 B）的摩尔数，并确认已将 Ka 或 Kb 转化为酸组分的 pKa。",
        "2. 若额外加入了强酸或强碱，先用 BCA 更新摩尔数：加 OH⁻ 则酸减、碱增；加 H₃O⁺ 则碱减、酸增。",
        "3. 代入 pH = pKa + log(n_碱 / n_酸)，并用“碱多必大于 pKa、酸多必小于 pKa”一秒复核正负号！"
      ],
      "caption": "判断正负号的终极校验：若算出 [酸] > [碱] 但结果却 pH > pKa，一定是把分子分母写反了！"
    },
    "apply": "先用摩尔数完成必要的 BCA 更新，再严格按“碱在分子、酸在分母”代入 Henderson-Hasselbalch 方程，并用定性直觉核对 pH 与 pKa 的大小关系。",
    "applySteps": [
      "步骤 1（明确共轭对与 pKa）：辨认哪一个是酸（多 1 个 H⁺）、哪一个是碱（少 1 个 H⁺），求出酸组分的 pKa（若为弱碱体系则 pKa = 14.00 − pKb）。",
      "步骤 2（统一算摩尔数并执行 BCA）：算出 n(酸) 和 n(碱)；若有外加 HCl 或 NaOH，先加减摩尔数得到新的 n(酸) 和 n(碱)，同时确认未被耗尽。",
      "步骤 3（代入方程计算）：求 pH 用 pH = pKa + log(n_碱 / n_酸)；已知目标 pH 求配比则用 n_碱 / n_酸 = 10^(pH − pKa)。",
      "步骤 4（方向性复查）：加碱后 pH 必略升，加酸后 pH 必略降；n_碱 > n_酸 必有 pH > pKa，n_碱 < n_酸 必有 pH < pKa。"
    ]
  },
  "chemistry:8.10": {
    "rule": "Buffer pH depends on the RATIO [A⁻]/[HA], whereas buffer capacity depends on the ABSOLUTE AMOUNTS (moles/molarities) of HA and A⁻: higher [HA] resists more OH⁻, higher [A⁻] resists more H₃O⁺, and exceeding either component breaks the buffer（比值定 pH，绝对量定容量：同比例高浓度 pH 相同但容量更大；HA 多更抗碱，A⁻ 多更抗酸，加超量即击穿）。",
    "formulas": [
      {
        "label": "有效缓冲区间与容量判据 (Effective Buffer Range & Capacity Comparison)",
        "expr": "Effective range: 0.1 ≤ [A⁻]/[HA] ≤ 10  ⇔  pH = pKa ± 1",
        "latex": [
          "0.1 \\le \\frac{[\\mathrm{A}^-]}{[\\mathrm{HA}]} \\le 10 \\iff \\mathrm{pH} = \\mathrm{p}K_a \\pm 1",
          "\\text{Max } n(\\mathrm{H}_3\\mathrm{O}^+) \\text{ buffered} < n_{\\mathrm{A}^-}, \\quad \\text{Max } n(\\mathrm{OH}^-) \\text{ buffered} < n_{\\mathrm{HA}}"
        ],
        "note": "对比等体积的 0.50 M HA / 0.50 M A⁻ 与 0.050 M HA / 0.050 M A⁻：二者 pH 完全相同（均等于 pKa），但前者含 10 倍摩尔数的缓冲组分，缓冲容量为后者的 10 倍！"
      },
      {
        "label": "缓冲击穿后的强酸/强碱 pH (Post-Exhaustion pH)",
        "expr": "If n(H₃O⁺)_added > n(A⁻):  [H₃O⁺]_excess = (n(H₃O⁺)_added − n(A⁻)) / V_total",
        "latex": [
          "n_{\\mathrm{H}_3\\mathrm{O}^+,\\text{added}} > n_{\\mathrm{A}^-} \\implies [\\mathrm{H}_3\\mathrm{O}^+]_{\\text{excess}} = \\frac{n_{\\mathrm{H}_3\\mathrm{O}^+,\\text{added}} - n_{\\mathrm{A}^-}}{V_{\\text{total}}}"
        ],
        "note": "一旦发生缓冲击穿，切勿继续套用 Henderson-Hasselbalch 方程（分子或分母已为 0 或负！），直接用过量强酸/强碱除以总体积求 pH（可忽略同时共存的弱酸/弱碱微弱电离）。"
      }
    ],
    "mechanisms": [
      {
        "title": "比值与绝对量的分离效应 (Decoupling pH from Capacity)",
        "detail": "加入相同少量 Δn 摩尔 HCl 时：在 1.0 L 的 1.0 M / 1.0 M 缓冲液中，加 0.05 mol HCl 使比值变为 0.95/1.05（pH 仅降 0.04）；而在 1.0 L 的 0.10 M / 0.10 M 同 pH 缓冲液中，同样加 0.05 mol HCl 使比值剧变为 0.05/0.15（pH 骤降 0.48）！绝对浓度越高，相同 Δn 造成的百分比扰动越小。"
      },
      {
        "title": "非对称配比的定向防护机制 (Directional Buffering Asymmetry)",
        "detail": "人体血液碳酸氢盐缓冲体系维持在 pH = 7.40，远高于 H₂CO₃ 的 pKa1 = 6.35，即 [HCO₃⁻] / [H₂CO₃] ≈ 11:1。虽然偏离 1:1，但这恰恰赋予血液极强的“抗酸容量”，专门中和剧烈运动与新陈代谢不断产生的乳酸和 CO₂！"
      },
      {
        "title": "击穿瞬间的化学本质 (Breakthrough Mechanism)",
        "detail": "当加入强酸 H₃O⁺ 超过全部共轭碱 A⁻ 的摩尔数后，所有 A⁻ 已彻底转为 HA，后续多余的 H₃O⁺ 没有任何碱组分可以吸收，于是以游离强酸形式直接累加，溶液 pH 瞬间跌落至强酸区（类似滴定曲线越过当量点后的陡崖）。"
      }
    ],
    "diagram": {
      "type": "chem-buffer-capacity",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "缓冲容量与绝对浓度/比例对照图 (Buffer Capacity: Concentration & Ratio)",
      "axes": "左栏：低容量缓冲（0.10 M / 0.10 M，pH = pKa）；右栏：高容量缓冲（1.0 M / 1.0 M，相同初始 pH 但抗酸碱容量高 10 倍）；底栏：最大缓冲容量双要素（高总浓度 + 1:1 比例）",
      "steps": [
        "1. 比较多个同体系缓冲液时，先算各自比值 [A⁻]/[HA]（决定初始 pH 谁高谁低或相等）。",
        "2. 比较双向综合缓冲容量：挑浓度最高且比例最接近 1:1 的那一组；若题问“哪一组最能抵抗外加强酸”，则直接比较谁含有的碱组分 n(A⁻) 最多！",
        "3. 做定量加酸碱题时，先在 BCA 表里检查“外加摩尔数是否超过对应组分摩尔数”：未超用 H-H，超过即击穿改用过量强酸/碱直接算 pH！"
      ],
      "caption": "记住黄金区分：同比例改变浓度 → pH 不变、容量成比例改变；同总量改变比例 → pH 改变、偏多侧的抗异性试剂容量增大。"
    },
    "apply": "先区分题目问的是初始 pH（看比值）还是抗酸/抗碱容量（看对应组分绝对摩尔数），遇到过量外加试剂立即切换到击穿强酸/强碱计算。",
    "applySteps": [
      "步骤 1（拆分“pH 问题”与“容量问题”）：判断初始 pH 看 [A⁻]/[HA] 比值；判断抗酸容量看 n(A⁻)，判断抗碱容量看 n(HA)，判断双向总容量看二者中较小值（min(n_HA, n_A⁻)）。",
      "步骤 2（比较不同体积与浓度）：若表格中缓冲液体积不同，务必乘以体积算出绝对摩尔数 n = M × V，切勿只比浓度！",
      "步骤 3（检查击穿边界）：做加酸/碱计算时，先比较 n(added H₃O⁺) vs n(A⁻) 或 n(added OH⁻) vs n(HA)。",
      "步骤 4（按击穿与否分流求解）：未击穿 → 用 BCA 更新后代入 Henderson-Hasselbalch；已击穿 → 忽略弱酸/弱碱，用剩余强酸/碱摩尔数除以总体积直接求 pH。"
    ]
  },
  "chemistry:8.11": {
    "rule": "Salts with basic anions (OH⁻, F⁻, CO₃²⁻, PO₄³⁻, C₂O₄²⁻, S²⁻) become MORE soluble in acidic solutions (lower pH) because H₃O⁺ removes the anion so Qsp < Ksp; salts with strong-acid anions (Cl⁻, Br⁻, I⁻) are unaffected by pH (watch out for common-ion acids like HCl on AgCl!)（含碱性阴离子或 OH⁻ 的难溶盐“遇酸更易溶”，因 H₃O⁺ 消耗阴离子致 Qsp < Ksp 平衡右移；强酸阴离子盐不受 pH 影响，但务必警惕 HCl 对 AgCl 的 Cl⁻ 同离子陷阱）。",
    "formulas": [
      {
        "label": "碱性阴离子难溶盐的偶联溶解 (Coupled Dissolution of Basic-Anion Salts)",
        "expr": "CaF₂(s) ⇌ Ca²⁺ + 2 F⁻  +  2 H₃O⁺ → 2 HF + 2 H₂O  ⇒  Qsp < Ksp (shifts right)",
        "latex": [
          "\\mathrm{CaF}_2(s) \\rightleftharpoons \\mathrm{Ca}^{2+}(aq) + 2\\,\\mathrm{F}^-(aq), \\quad \\mathrm{F}^-(aq) + \\mathrm{H}_3\\mathrm{O}^+(aq) \\longrightarrow \\mathrm{HF}(aq) + \\mathrm{H}_2\\mathrm{O}(l)",
          "\\text{Net: } \\mathrm{CaF}_2(s) + 2\\,\\mathrm{H}_3\\mathrm{O}^+(aq) \\rightleftharpoons \\mathrm{Ca}^{2+}(aq) + 2\\,\\mathrm{HF}(aq) + 2\\,\\mathrm{H}_2\\mathrm{O}(l)"
        ],
        "note": "加酸只改变自由离子浓度（使 Qsp < Ksp 驱动溶解），恒温下平衡常数 Ksp 本身保持不变！碳酸盐（CaCO₃）遇酸甚至生成 H₂CO₃ → H₂O + CO₂(g) 逸出，驱动溶解更彻底。"
      },
      {
        "label": "固定 pH 缓冲液中难溶氢氧化物溶解度 (Hydroxide Solubility at Fixed pH)",
        "expr": "M(OH)₂(s) ⇌ M²⁺ + 2 OH⁻  ⇒  s = [M²⁺] = Ksp / [OH⁻]²",
        "latex": [
          "\\mathrm{M(OH)}_n(s) \\rightleftharpoons \\mathrm{M}^{n+}(aq) + n\\,\\mathrm{OH}^-(aq) \\implies s = [\\mathrm{M}^{n+}] = \\frac{K_{sp}}{[\\mathrm{OH}^-]^n}"
        ],
        "note": "因为缓冲液牢牢固定了 pH（从而固定 [OH⁻] = 10^(−pOH)），计算时直接把固定 [OH⁻] 代入 Ksp 表达式即可，切勿误用纯水公式 4s³ = Ksp！"
      }
    ],
    "mechanisms": [
      {
        "title": "Qsp < Ksp 勒夏特列拉动机制 (Le Châtelier & Qsp < Ksp Pull)",
        "detail": "当向饱和 CaF₂(s) 或 Mg(OH)₂(s) 悬浮液中加入 HNO₃ 时，H₃O⁺ 与溶液中的 F⁻ 或 OH⁻ 迅速反应生成弱酸 HF 或 H₂O，导致游离 [F⁻] 或 [OH⁻] 骤降。此时离子积 Qsp = [Ca²⁺][F⁻]² 立即小于 Ksp，溶解速率超过沉淀速率，更多固体溶解直至重新达成 Qsp = Ksp。"
      },
      {
        "title": "为何 AgCl / AgBr / AgI 不受 HNO₃ 影响 (Why Strong-Acid Halides Resist pH)",
        "detail": "Cl⁻、Br⁻、I⁻ 分别是强酸 HCl、HBr、HI 的共轭碱，在水中接受质子 H⁺ 的趋势几乎为零（HCl 等在水中完全电离）。因此加入 HNO₃ 降低 pH 时，溶液中游离 [Cl⁻] 不变，Qsp 依然等于 Ksp，AgCl 的溶解度不受 pH 变化影响。"
      },
      {
        "title": "氢氧化物遇碱的反向抑制（同离子效应）(High-pH Suppression of M(OH)ₙ)",
        "detail": "对 Mg(OH)₂、Fe(OH)₃ 等难溶氢氧化物而言，升高 pH（加入 NaOH）直接增大 [OH⁻]，瞬间使 Qsp > Ksp，溶解平衡向左移动（更多沉淀析出），溶解度急剧降低。这正是工业废水调节高 pH 沉淀重金属离子的化学原理。"
      }
    ],
    "diagram": {
      "type": "chem-ph-solubility",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "pH 对难溶盐溶解度影响对照图 (Effect of pH on Salt Solubility)",
      "axes": "左栏：弱酸共轭碱难溶盐（CaCO₃、Mg(OH)₂、CaF₂ — 加酸消耗阴离子使 Qsp < Ksp，溶解度增大）；右栏：强酸中性阴离子盐（AgCl、AgBr、AgI — 加酸溶解度不变）",
      "steps": [
        "1. 拆出难溶盐的阴离子 X⁻，追问：“它的共轭酸 HX 是强酸还是弱酸？”",
        "2. 若 HX 是弱酸（如 HF、H₂CO₃、H₃PO₄、H₂S）或阴离子本身是 OH⁻ → 降 pH（加酸）显著提高溶解度，升 pH 降低氢氧化物溶解度。",
        "3. 若 HX 是强酸（HCl、HBr、HI）→ 纯 pH 变化不影响溶解度；但务必检查所加的酸是否自带“同离子”（例如 HCl 给 AgCl 带来 Cl⁻ 反而降低溶解度！）。"
      ],
      "caption": "AP 8.11 高频满分逻辑链：碱性阴离子 + H₃O⁺ → 生成弱酸/水 → 游离阴离子浓度降低 → Qsp < Ksp → 溶解平衡右移、更多固体溶解（Ksp 恒定不变）。"
    },
    "apply": "先用“阴离子溯源法”区分碱性阴离子与强酸阴离子，并用 Qsp vs Ksp 组织 FRQ 论证；遇固定 pH 缓冲液中的氢氧化物直接由 pH → pOH → [OH⁻] 代入 Ksp。",
    "applySteps": [
      "步骤 1（判断阴离子碱性）：写出难溶盐溶解平衡式，判断阴离子是 OH⁻ / 弱酸共轭碱（F⁻, CO₃²⁻, PO₄³⁻, C₂O₄²⁻, S²⁻, CN⁻）还是强酸共轭碱（Cl⁻, Br⁻, I⁻）。",
      "步骤 2（检查所加酸碱有无同离子）：若题给强酸是 HNO₃ 或 HClO₄，仅考纯 pH 效应；若题给 HCl 加到 AgCl 或 PbCl₂，立刻警惕 Cl⁻ 同离子效应使溶解度降低！",
      "步骤 3（写标准 AP 因果链）：FRQ 解释“为何加酸溶解度增大”必须写清三环节：① H₃O⁺ 与碱性阴离子反应生成弱酸（写出反应）；② 游离阴离子浓度下降使 Qsp < Ksp；③ 溶解平衡右移，更多固体溶解。",
      "步骤 4（固定 pH 缓冲计算）：由题给 pH 算 pOH = 14.00 − pH → [OH⁻] = 10^(−pOH)，直接代入 Ksp = [Mⁿ⁺][OH⁻]ⁿ 求解 s = [Mⁿ⁺]（切勿套用 4s³！）。"
    ]
  },
  "chemistry:9.1": {
    "rule": "Entropy increases (ΔS > 0) whenever matter or energy becomes more dispersed—specifically during solid → liquid → gas transitions, gas expansion at constant T, heating, mixing, or chemical reactions with Δngas > 0（凡使粒子运动自由度增加、空间分散扩大或能量分布更广的过程，均满足 ΔS > 0；化学反应中优先数气体摩尔数变化 Δngas）。",
    "formulas": [
      {
        "label": "化学反应气体摩尔数判据 (Gas-Mole Criterion for ΔS)",
        "expr": "Δn_gas = Σ n(gaseous products) − Σ n(gaseous reactants)",
        "latex": [
          "\\Delta n_{\\text{gas}} = \\sum n_{\\text{gas, products}} - \\sum n_{\\text{gas, reactants}}",
          "\\Delta n_{\\text{gas}} > 0 \\implies \\Delta S^\\circ > 0; \\quad \\Delta n_{\\text{gas}} < 0 \\implies \\Delta S^\\circ < 0"
        ],
        "note": "仅统计化学方程式中标有 (g) 的气态物质系数，忽略 (s) 与 (l)。由于气体熵远大于凝聚相，只要 Δngas ≠ 0，其符号几乎总能决定 ΔS° 的符号。"
      },
      {
        "label": "三态与物理变化熵变排序 (Phase & Physical Change Trends)",
        "expr": "S(solid) < S(liquid) ≪ S(gas);  V↑, T↑, Mixing → ΔS > 0",
        "latex": [
          "S_{\\text{solid}} < S_{\\text{liquid}} \\ll S_{\\text{gas}}",
          "\\Delta S_{\\text{vaporization}} \\gg \\Delta S_{\\text{fusion}} > 0"
        ],
        "note": "气化时粒子间距增大上千倍、摆脱分子间作用力束缚，故汽化熵变远大于熔化熵变。升温（T↑）使麦克斯韦-玻尔兹曼速率分布变宽，能量可及微观状态数增加，同样导致 ΔS > 0。"
      }
    ],
    "mechanisms": [
      {
        "title": "相变与自由度跃迁 (Phase Change & Particulate Freedom)",
        "detail": "固体中微粒被固定在晶格格点附近只能振动；熔化为液体后粒子可在彼此间滑移，获得平动与转动自由度（ΔS > 0）；汽化为气体后粒子几乎完全克服分子间作用力、充满整个容器，可占据的空间微观状态数呈指数级暴增，因此 ΔSvap 远大于 ΔSfus。"
      },
      {
        "title": "恒温气体膨胀与混合 (Isothermal Expansion & Mixing)",
        "detail": "当理想气体在恒温下膨胀进入真空容器（V 增大）或两种不同气体混合时，气体分子的平均动能不变（因 T 恒定），但每个分子可到达的空间位置数翻倍，导致体系总微观状态数 W 急剧增大（物质分散度提高），因此 ΔS > 0。"
      },
      {
        "title": "升温与能量分散 (Heating & Energy Dispersal)",
        "detail": "升高温度不会改变恒容容器内粒子的个数或空间大小，但会拓宽粒子的动能分布范围（Maxwell-Boltzmann 曲线变平变宽），使分子的平动、转动和振动能级上出现更多可及的能量组合方式，从而提高能量分散度并使 ΔS > 0。"
      }
    ],
    "diagram": {
      "type": "chem-entropy-microstates",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "微观状态数与熵增模型 (Microstates & Entropy Dispersal Model)",
      "axes": "左→右递进：晶格有序固体 (S最小) → 流动液体 → 压缩气体 → 膨胀/高温/多摩尔气体 (S最大)",
      "steps": [
        "1. 观察物态变化：固→液→气或固体溶解产生自由离子，粒子空间自由度显著增大，ΔS > 0。",
        "2. 检查化学反应 Δngas：只数方程式左右两边的气体 (g) 系数之和，产物气体变多则 ΔS > 0，变少则 ΔS < 0。",
        "3. 识别物理扰动：恒温增大体积 V、混合不同气体或升高温度 T，均因空间或能量微观状态数 W 增多而使 ΔS > 0。"
      ],
      "caption": "AP 阅卷标准解释必须指向“more accessible microstates / greater dispersal of matter or energy”，避免笼统只写“more messy”。"
    },
    "apply": "先区分物理变化还是化学反应，用“相态 → Δngas → 体积/温度/分子复杂度”三层判据迅速锁定 ΔS 的正负与相对大小。",
    "applySteps": [
      "步骤 1（优先看气体摩尔数 Δngas）：化学反应先标出所有 (g) 物种，计算 Δngas = Σngas(产物) − Σngas(反应物)；若 Δngas 显著为正或负，直接定号并按 |Δngas| 比较相对大小。",
      "步骤 2（再看相态转化）：若无气体参与，看是否发生固→液、沉淀溶解（通常 ΔS > 0）或沉淀生成、液→固（ΔS < 0）。",
      "步骤 3（检查物理条件 T 与 V）：对同一种物质，比较温度 T（高温熵大）、体积 V / 压强 P（低压大体积熵大）与混合状态（混合熵大于纯态）。",
      "步骤 4（规范 FRQ 得分句式）：解释熵增时写“increase in the number of accessible microstates / greater dispersal of matter (or energy)”，恒温膨胀切忌误写“average kinetic energy increases”。"
    ]
  },
  "chemistry:9.2": {
    "rule": "Compute ΔS°rxn = Σ n S°(products) − Σ m S°(reactants) in J/(mol rxn·K), and NEVER set S° = 0 for pure elements like O₂(g) or N₂(g) because absolute entropy is referenced to a perfect crystal at 0 K, not standard-state elements（算 ΔS° 务必用“产物减反应物”并乘齐化学计量系数；切记标准态单质的 S° 绝不为零，且单位通常是 J 而非 kJ）。",
    "formulas": [
      {
        "label": "标准反应熵变公式 (Standard Reaction Entropy Change)",
        "expr": "ΔS°_rxn = Σ n S°(products) − Σ m S°(reactants)",
        "latex": [
          "\\Delta S^\\circ_{\\text{rxn}} = \\sum n\\,S^\\circ_{\\text{products}} - \\sum m\\,S^\\circ_{\\text{reactants}}"
        ],
        "note": "来自 AP Chemistry Equation Sheet。注意两点：① S° 与 ΔS°rxn 单位通常为 J/(mol rxn·K)（若后续代入 ΔG° = ΔH° − TΔS° 必须除以 1000 化为 kJ）；② 标准态单质（如 O₂(g)、H₂(g)、C(s)）的 S° > 0，绝不可省略！"
      },
      {
        "label": "标准摩尔绝对熵大小比较规律 (Trends in S°)",
        "expr": "Phase: g ≫ l > s  |  Same phase: Higher Molar Mass / More Atoms → Higher S°",
        "latex": [
          "S^\\circ(\\text{gas}) \\gg S^\\circ(\\text{liquid}) > S^\\circ(\\text{solid})",
          "S^\\circ(\\mathrm{CH}_4(g)) < S^\\circ(\\mathrm{C}_2\\mathrm{H}_6(g)) < S^\\circ(\\mathrm{C}_3\\mathrm{H}_8(g))"
        ],
        "note": "对比同相态分子时，原子数越多（振动/转动模式越多）或摩尔质量越大（能级间距越密），可及微观状态越多，S° 越大；对比离子晶体时，电荷越低、离子间作用越弱的晶格振动幅度更大，S° 越大。"
      }
    ],
    "mechanisms": [
      {
        "title": "为何单质 S° ≠ 0 而 ΔH°f = 0 (Absolute Zero Reference vs Formation Reference)",
        "detail": "生成焓 ΔH°f 与生成自由能 ΔG°f 是以“298 K 下最稳定单质”作为人为零点，因此单质的 ΔH°f = 0、ΔG°f = 0。但熵受热力学第三定律约束，拥有自然界绝对零点（0 K 完美晶体 S = 0）；把单质从 0 K 加热至 298 K（含熔化、汽化与热运动），其粒子必然分布于大量能级与微观状态中，因此所有单质在 298 K 的 S° 均严格大于零。"
      },
      {
        "title": "化学计量系数与反应熵变叠加 (Stoichiometric Scaling of S°)",
        "detail": "S° 给出的是“每 1 mol 物质”的绝对熵。由于熵是广度状态函数，2 mol SO₃(g) 的总熵恰好是 1 mol 的两倍；将所有产物的 n·S° 相加再减去所有反应物的 m·S°，便得到整个反应按配平方程式进行时的净微观状态变化。"
      },
      {
        "title": "分子复杂度与内部运动自由度 (Rotational & Vibrational Microstates)",
        "detail": "单原子气体（如 He、Ne）仅具有平动自由度，而多原子分子（如 C₂H₆、C₃H₈）除平动外还具备多种转动与键伸缩/弯曲振动模式，能够以更多方式分散热能，因此在同温同相态下具有显著更高的 S°。"
      }
    ],
    "diagram": {
      "type": "chem-delta-s-calc",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "绝对熵计算与“产物减反应物”流程图 (ΔS°rxn Calculation Model)",
      "axes": "左栏：反应物 Σ m·S°(reactants)（含单质！）→ 差值运算：Products − Reactants → 右栏：产物 Σ n·S°(products)",
      "steps": [
        "1. 确认配平方程式与物态：注意同一物质 (g) 与 (l) 的 S° 值截然不同（如 H₂O(g) = 188.8 vs H₂O(l) = 70.0 J/(mol·K)）。",
        "2. 逐项乘系数求和：分别计算 Σ n·S°(products) 与 Σ m·S°(reactants)，务必保留所有纯单质的 S° 值。",
        "3. 用“产物减反应物”并校验符号：所得 ΔS°rxn 的正负应与 9.1 中用 Δngas 预判的符号一致，作为绝佳验算防线！"
      ],
      "caption": "永远记得：单质有正的 S° 值；算完 ΔS°rxn 后用 Δngas 的正负快速交叉验算，能立刻揪出“反减”错误。"
    },
    "apply": "先用 Δngas 预判 ΔS°rxn 的正负号，再严格按“产物减反应物”代入带系数的 S° 数据，最后核对单位 J/(mol rxn·K) 与已知/未知项的除法系数。",
    "applySteps": [
      "步骤 1（预判正负号）：先数方程式左右气体系数差 Δngas，心里锁定 ΔS°rxn 应该为正还是为负，防止算反。",
      "步骤 2（核对物态查表）：精确匹配表格中每个物种的相态标记 (s)、(l)、(g)、(aq)，切勿把 H₂O(l) 与 H₂O(g) 拿混。",
      "步骤 3（严格代入 Products − Reactants）：写出完整算式 ΔS°rxn = [Σ n·S°(prod)] − [Σ m·S°(react)]，包括所有单质；若反求某未知物质的 S°，记得最后除以该物质的化学计量系数。",
      "步骤 4（检查单位与有效数字）：单独求 ΔS° 时通常保留单位 J/(mol rxn·K) 与一位小数；若题干要求 kJ/(mol rxn·K)，除以 1000。"
    ]
  },
  "chemistry:9.3": {
    "rule": "A process is thermodynamically favored when ΔG° = ΔH° − TΔS° < 0; always convert ΔS° from J/(mol·K) to kJ/(mol·K) (divide by 1000) and temperature to Kelvin (K = °C + 273.15) before combining terms（ΔG° < 0 代表热力学有利；套用 ΔG° = ΔH° − TΔS° 时必须先把 ΔS° 除以 1000 化为 kJ，并把温度换算成开尔文 K）。",
    "formulas": [
      {
        "label": "吉布斯-亥姆霍兹核心方程 (Gibbs Free Energy Equation)",
        "expr": "ΔG° = ΔH° − TΔS°  (with T in K and matching kJ or J units)",
        "latex": [
          "\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ",
          "T_{\\text{crossover}} = \\frac{\\Delta H^\\circ}{\\Delta S^\\circ} \\quad (\\text{when } \\Delta G^\\circ = 0)"
        ],
        "note": "来自 AP Chemistry Equation Sheet。最高频扣分陷阱：ΔH° 单位通常是 kJ/mol rxn，而 ΔS° 是 J/(mol rxn·K)，计算前务必统一单位！将 ΔG° 对 T 作图呈直线 y = b + mx，纵截距 b = ΔH°，斜率 m = −ΔS°。"
      },
      {
        "label": "由标准生成自由能求 ΔG°rxn (Standard Free Energy of Formation)",
        "expr": "ΔG°_rxn = Σ n ΔG°_f(products) − Σ m ΔG°_f(reactants)",
        "latex": [
          "\\Delta G^\\circ_{\\text{rxn}} = \\sum n\\,\\Delta G^\\circ_{f,\\text{products}} - \\sum m\\,\\Delta G^\\circ_{f,\\text{reactants}}"
        ],
        "note": "来自 AP Chemistry Equation Sheet。与 ΔH°f 一样，任何处于最稳定标准态的单质（如 O₂(g)、Fe(s)、C(graphite)）的 ΔG°f = 0 kJ/mol。"
      },
      {
        "label": "ΔH° 与 ΔS° 四象限自发性速判表 (Four Sign Combinations)",
        "expr": "(−, +): Always favored | (+, −): Never favored | (−, −): Low T | (+, +): High T",
        "latex": [
          "\\Delta H^\\circ < 0,\\ \\Delta S^\\circ > 0 \\implies \\Delta G^\\circ < 0\\ (\\text{all } T); \\quad \\Delta H^\\circ > 0,\\ \\Delta S^\\circ < 0 \\implies \\Delta G^\\circ > 0\\ (\\text{all } T)",
          "\\Delta H^\\circ < 0,\\ \\Delta S^\\circ < 0 \\implies \\text{favored at low } T; \\quad \\Delta H^\\circ > 0,\\ \\Delta S^\\circ > 0 \\implies \\text{favored at high } T"
        ],
        "note": "记忆技巧：把“放热 (ΔH° < 0)”和“熵增 (ΔS° > 0)”视为两项有利驱动力。两者皆利则全温有利，两者皆不利则全温不利；一利一弊时，低温看焓（ΔH° 胜出），高温看熵（−TΔS° 胜出）。"
      }
    ],
    "mechanisms": [
      {
        "title": "焓与熵的竞争及温度杠杆效应 (Enthalpy–Entropy Competition)",
        "detail": "体系自发演化的本质是使宇宙总熵增加（ΔSuniv = ΔSsys + ΔSsurr = ΔSsys − ΔHsys/T > 0），两边同乘 −T 即得到 ΔG = ΔH − TΔS < 0。温度 T 作为熵变项的“放大系数”：当 T 很低时 −TΔS 趋近于 0，反应由 ΔH 主导；当 T 很高时 −TΔS 绝对值迅速放大，反应由 ΔS 主导。"
      },
      {
        "title": "ΔG° vs T 直线图解读机理 (Linear Graph Slope & Intercept)",
        "detail": "假设 ΔH° 和 ΔS° 在所讨论温区内近似恒定，把 ΔG° = ΔH° − TΔS° 改写为直线方程 y = (−ΔS°)x + ΔH°：纵截距（T = 0 K 处）直接给出 ΔH°；直线斜率等于 −ΔS°（斜率为负说明 ΔS° > 0，斜率为正说明 ΔS° < 0）；横截距（ΔG° = 0 处）即临界翻转温度 T = ΔH°/ΔS°。"
      },
      {
        "title": "AP 术语“Thermodynamically Favored”的严谨含义 (CED Terminology)",
        "detail": "ΔG° < 0 只说明在标准态下正向反应最终倾向于生成大量产物（平衡常数 K > 1），绝不代表反应速率快。College Board 刻意弃用口语化的“spontaneous”，改用“thermodynamically favored”以防止学生将热力学与动力学混为一谈。"
      }
    ],
    "diagram": {
      "type": "chem-gibbs-signs",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "ΔG° = ΔH° − TΔS° 四象限热力学有利性判据矩阵 (Four-Quadrant Gibbs Favorability Matrix)",
      "axes": "2×2 符号矩阵：行区分 ΔH° < 0（放热）与 ΔH° > 0（吸热）；列区分 ΔS° > 0（熵增）与 ΔS° < 0（熵减）；底栏总结翻转临界温度 T = ΔH° / ΔS°",
      "steps": [
        "1. 先判两类全温确定象限：放热且熵增（ΔH° < 0, ΔS° > 0）在所有温度下 ΔG° < 0（全温热力学有利）；吸热且熵减（ΔH° > 0, ΔS° < 0）在所有温度下 ΔG° > 0（全温不利）。",
        "2. 再判两类温度依赖象限：放热但熵减（ΔH° < 0, ΔS° < 0）仅在低温 T < ΔH°/ΔS° 时有利；吸热但熵增（ΔH° > 0, ΔS° > 0）仅在高温 T > ΔH°/ΔS° 时有利。",
        "3. 严守单位统一铁律：代入 ΔG° = ΔH° − TΔS° 或求翻转温度 T = ΔH°/ΔS° 前，必须先把 ΔS° 的 J/(mol·K) 除以 1000 换算为 kJ/(mol·K)！"
      ],
      "caption": "记住直线对应关系：ΔG° = (−ΔS°)T + ΔH°——纵截距是 ΔH°，负斜率是 +ΔS°，横截距是自发翻转温度。"
    },
    "apply": "定量题先查单位（kJ vs J、K vs °C），定性题先判 ΔH° 与 ΔS° 符号再套用四象限规律，图像题直接用 y = (−ΔS°)T + ΔH° 读截距与斜率。",
    "applySteps": [
      "步骤 1（统一单位与温度）：将摄氏度加 273.15（或 273）化为 K；将 ΔS° (J/(mol·K)) 除以 1000 化为 kJ/(mol·K) 后再乘 T。",
      "步骤 2（检查符号运算）：若 ΔS° 为负值，−TΔS° 变成正项（削弱放热反应在高温下的有利性）；切勿把“减负号”算成“减正号”。",
      "步骤 3（用图像反推 ΔH° 与 ΔS°）：从 ΔG° vs T 直线读取纵截距得 ΔH°，计算斜率后务必取相反数（ΔS° = −slope）再乘 1000 换算为 J/(mol·K)。",
      "步骤 4（规范表述有利温区）：在 FRQ 解释温区时写清“because ΔH° < 0 and ΔS° < 0, the reaction is thermodynamically favored only at low temperatures where |ΔH°| > |TΔS°|”。"
    ]
  },
  "chemistry:9.4": {
    "rule": "ΔG° governs whether products are favored at equilibrium (thermodynamics), whereas Eₐ governs how fast the reaction proceeds (kinetics); a catalyst lowers Eₐ to relieve kinetic control without changing ΔH°, ΔG°, or K（ΔG° 管方向与限度、Eₐ 管快慢；催化剂只降能垒 Eₐ、绝不改变 ΔH°、ΔG° 或 K）。",
    "formulas": [
      {
        "label": "动力学速率与热力学自发性独立对照 (Kinetics vs Thermodynamics)",
        "expr": "Rate ∝ k = A e^(−E_a / RT) [path-dependent]  vs  ΔG° = G°_prod − G°_react [state function]",
        "latex": [
          "\\text{Kinetics: } k = A e^{-E_a / RT} \\quad (\\text{depends on pathway } E_a)",
          "\\text{Thermodynamics: } \\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = -RT \\ln K \\quad (\\text{state function})"
        ],
        "note": "切记：即使 ΔG° 非常负（如 2H₂(g) + O₂(g) → 2H₂O(l)，ΔG° = −474 kJ/mol），只要 Eₐ 很大，常温下有效碰撞比例 \\(e^{-E_a/(RT)}\\) 仍趋近于零，体系处于动力学控制！"
      },
      {
        "label": "催化剂的严格热力学不变性 (Catalyst Invariance)",
        "expr": "Catalyst: E_a ↓, k_fwd ↑, k_rev ↑  |  ΔH°, ΔS°, ΔG°, K = UNCHANGED",
        "latex": [
          "E_{a,\\text{cat}} < E_{a,\\text{uncat}} \\implies \\text{rate } \\uparrow",
          "\\Delta H^\\circ_{\\text{cat}} = \\Delta H^\\circ_{\\text{uncat}}, \\quad \\Delta G^\\circ_{\\text{cat}} = \\Delta G^\\circ_{\\text{uncat}}, \\quad K_{\\text{cat}} = K_{\\text{uncat}}"
        ],
        "note": "因为催化剂不改变反应物与产物的始态和终态自由能，它只能缩短达到平衡的时间，绝不能让 ΔG° > 0 的热力学不利反应变成 ΔG° < 0！"
      }
    ],
    "mechanisms": [
      {
        "title": "金刚石转变为石墨的动力学锁定 (Diamond → Graphite Barrier)",
        "detail": "在 298 K、1 atm 下，C(diamond) → C(graphite) 的 ΔG° = −2.9 kJ/mol < 0，热力学上是有利的。但金刚石属于三维共价网络固体，转化必须同时断裂大量极强的 C–C 共价键才能重排为石墨片层，导致活化能 Eₐ 极其庞大，常温下几乎没有任何碳原子具备足够动能越过能垒，因此金刚石在人类时间尺度内“恒久远”。"
      },
      {
        "title": "氢氧混合气与过氧化氢分解 (Combustion & H₂O₂ Decomposition)",
        "detail": "2H₂(g) + O₂(g) → 2H₂O(l)（ΔG° = −474 kJ/mol）和 2H₂O₂(aq) → 2H₂O(l) + O₂(g)（ΔG° = −233 kJ/mol）都是极度热力学有利的反应，却都能在常温瓶中安全存放。投入火花提供初始能量，或加入 Pt / MnO₂ / KI 催化剂提供低 Eₐ 新反应机理，便能瞬间解除动力学控制。"
      },
      {
        "title": "势能曲线上的两类高度差 (Reading Reaction Coordinate Diagrams)",
        "detail": "在反应进程能量图上，“反应物到过渡态峰顶的高度差”代表活化能 Eₐ（控制速率）；“反应物平台到产物平台的高度差”代表 ΔH（或自由能图中的 ΔG，控制热力学有利性）。一个反应完全可以同时具有很负的 ΔG°（产物平台极低）和极高的 Eₐ（山峰极高）。"
      }
    ],
    "diagram": {
      "type": "chem-thermo-vs-kinetic",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "热力学自由能差 ΔG° 与动力学活化能 Eₐ 对比图 (Thermodynamic vs Kinetic Control)",
      "axes": "三栏对照卡片：左 热力学有利（ΔG° < 0 仅说明终态自由能更低）｜ 右 动力学控制（活化能 Eₐ 极高导致常温速率近乎为零）｜ 底栏 AP FRQ 满分标准答法（如金刚石转石墨）",
      "steps": [
        "1. 区分“能不能自发趋势”与“快不快”：ΔG° < 0（或 K ≫ 1）只代表热力学有利（Thermodynamically Favorable），绝不保证宏观可观测的反应速率。",
        "2. 定位“热力学有利却不反应”的唯一动力学根源：活化能 Eₐ 极高（High Activation Energy），使常温下越过能垒的有效碰撞分子比例近乎为零，体系处于动力学控制（Under Kinetic Control）。",
        "3. 掌握催化剂精准作用边界：加入催化剂提供低 Eₐ 新路径以解除动力学封锁（速率加快），但绝不改变 ΔH°、ΔS°、ΔG° 或平衡常数 K。"
      ],
      "caption": "永远不要用 ΔG° 的负值大小去猜反应快慢：山谷有多深（ΔG°）决定终点，山峰有多高（Eₐ）才决定速度！"
    },
    "apply": "看到“ΔG° < 0 却无明显变化/反应极慢”立刻锁定“高活化能 Eₐ（kinetic control）”；看到“加入催化剂”立刻检查选项是否守恒 ΔH°、ΔG° 和 K。",
    "applySteps": [
      "步骤 1（切分两套概念）：将题目关键词分类——涉及“favorability, ΔG°, ΔH°, K, equilibrium yield”归入热力学；涉及“rate, speed, slow, fast, Eₐ, mechanism, catalyst”归入动力学。",
      "步骤 2（识别动力学控制特征）：若题干给出 ΔG° < 0（或 K ≫ 1）却观测不到产物生成，标准 AP 解释必为“the reaction has a very high activation energy (Eₐ) and is under kinetic control”。",
      "步骤 3（严守催化剂铁律）：催化剂可降低 Eₐ、改变机理并增大正逆速率常数 k，但绝不改变 ΔH°、ΔS°、ΔG° 或平衡常数 K，也无法驱动 ΔG° > 0 的反应变为有利。",
      "步骤 4（多反应比较审题）：给出一组反应的 ΔG° 和 Eₐ 表格时，比“谁最热力学有利”只看谁的 ΔG° 最负；比“谁在常温下最快”只看谁的 Eₐ 最小。"
    ]
  },
  "chemistry:9.5": {
    "rule": "Use ΔG° = −RT ln K with R = 8.314 J/(mol·K) and natural log (ln, NOT log₁₀): ΔG° < 0 ⇔ K > 1, ΔG° = 0 ⇔ K = 1, and ΔG° > 0 ⇔ 0 < K < 1; at equilibrium ΔG = 0, NOT ΔG° = 0（务必使用 R = 8.314 与自然对数 ln，并注意 J 与 kJ 换算；牢记三区对应及平衡时 ΔG = 0 而非 ΔG° = 0）。",
    "formulas": [
      {
        "label": "标准自由能与平衡常数互算 (Free Energy & Equilibrium Constant)",
        "expr": "ΔG° = −RT ln K   ⇔   K = e^(−ΔG° / RT)",
        "latex": [
          "\\Delta G^\\circ = -RT \\ln K \\iff K = e^{-\\Delta G^\\circ / (RT)}",
          "R = 8.314\\ \\mathrm{J\\ mol^{-1}\\ K^{-1}}, \\quad RT_{298\\,\\mathrm{K}} \\approx 2478\\ \\mathrm{J/mol} = 2.478\\ \\mathrm{kJ/mol}"
        ],
        "note": "来自 AP Chemistry Equation Sheet。高频陷阱：① 必须用自然对数 ln（逆运算是 \\(e^x\\)），绝不能用常用对数 log₁₀（\\(10^x\\)）！② 由 ΔG° 求 K 时，若 ΔG° 单位是 kJ/mol，必须先乘 1000 化为 J/mol 再除以 (8.314 × T)！"
      },
      {
        "label": "三区对应与反应方向判据 (Three-Zone Equivalence & Q vs K)",
        "expr": "ΔG° < 0 ⇔ K > 1  |  ΔG° = 0 ⇔ K = 1  |  ΔG° > 0 ⇔ 0 < K < 1",
        "latex": [
          "\\Delta G^\\circ < 0 \\iff K > 1 \\ (\\text{products favored}); \\quad \\Delta G^\\circ = 0 \\iff K = 1",
          "\\Delta G^\\circ > 0 \\iff 0 < K < 1 \\ (\\text{reactants favored}); \\quad \\text{At equilibrium: } Q = K \\implies \\Delta G = 0"
        ],
        "note": "哪怕一个反应 ΔG° > 0（例如 +12 kJ/mol，0 < K < 1），只要起始容器中只有纯反应物（Q = 0 < K），反应依然会正向进行并生成少量产物直至 Q = K、ΔG = 0！"
      }
    ],
    "mechanisms": [
      {
        "title": "指数敏感性：微小的 ΔG° 撬动巨大的 K (Exponential Sensitivity of K)",
        "detail": "在 298 K 下，RT ≈ 2.48 kJ/mol。这意味着 ΔG° 每变得更负 5.7 kJ/mol，平衡常数 K 就放大 10 倍！当 ΔG° = −40 kJ/mol 时，K ≈ 10⁷（几乎完全转化为产物）；而当 ΔG° = +40 kJ/mol 时，K ≈ 10⁻⁷（几乎完全停留在反应物）。"
      },
      {
        "title": "ΔG° 与实时 ΔG 的本质区别 (Standard Reference vs Instantaneous Driving Force)",
        "detail": "ΔG° 是自由能曲线上位于标准态（Q = 1）处的切线斜率，只随温度变化；而 ΔG 是当前体系组成（Q）处的切线斜率。无论 ΔG° 是正还是负，只要从纯反应物（Q = 0 < K）出发，体系都沿着自由能曲线向下滑动（ΔG < 0），直到谷底（Q = K，ΔG = 0）才停止。"
      },
      {
        "title": "平衡常数 K 永不为负的数学保证 (Positivity of K)",
        "detail": "因为 K = \\(e^{-\\Delta G^\\circ / (RT)}\\) 是自然指数函数，无论 ΔG° 有多正，指数输出值永远严格大于零（0 < K < 1）。AP 选择题常设陷阱说“ΔG° > 0 implies K < 0”，一眼即可识破排除。"
      }
    ],
    "diagram": {
      "type": "chem-delta-g-k",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "ΔG° 与平衡常数 K 的三区映射与自由能谷底图 (ΔG°–K Relationship & Free Energy Well)",
      "axes": "顶栏核心桥梁方程 ΔG° = −RT ln K；下栏三态对照卡片：ΔG° < 0 ⇔ K > 1（产物占优）｜ ΔG° = 0 ⇔ K = 1 ｜ ΔG° > 0 ⇔ K < 1（反应物占优）",
      "steps": [
        "1. 定性秒判：看到 K > 1 立刻锁定 ΔG° < 0；看到 K < 1 立刻锁定 ΔG° > 0（且 K 恒正）；看到 K = 1 锁定 ΔG° = 0。",
        "2. 定量防错：R 必须取 8.314 J/(mol·K)，用 ln / \\(e^x\\) 而非 log₁₀ / \\(10^x\\)；算完 ΔG° 记得除以 1000 化为 kJ/mol，反求 K 时先把 ΔG° 乘 1000 化为 J/mol。",
        "3. 区分 ΔG 与 ΔG°：到达平衡时实时 ΔG = 0（谷底切线水平），但 ΔG° 一般不等于 0（除非恰好 K = 1）。"
      ],
      "caption": "在 298 K 时记住锚点 RT ≈ 2.48 kJ/mol，可瞬间估算数量级（每 5.7 kJ/mol 差 10 倍 K），杜绝 J/kJ 差千倍低级失误。"
    },
    "apply": "先用三区对应锁死正负号与 K 是否大于 1，再检查 R = 8.314、ln vs log₁₀ 与 J/kJ 换算三道关卡。",
    "applySteps": [
      "步骤 1（先判正负与区间）：K > 1 必得 ΔG° < 0；0 < K < 1 必得 ΔG° > 0。先用这条规律秒排一半干扰项。",
      "步骤 2（检查常数与对数底）：锁定 R = 8.314 J/(mol·K)（绝不用 0.08206），使用自然对数 ln 及其逆函数 \\(e^x\\)（绝不用 log₁₀ 或 \\(10^x\\)）。",
      "步骤 3（严守 J ↔ kJ 转换）：由 K 求 ΔG° 时，−RT ln K 算出来是 J/mol rxn，除以 1000 得 kJ/mol rxn；由 ΔG° (kJ/mol rxn) 求 K 时，务必先 ×1000 变成 J/mol rxn 再代入指数。",
      "步骤 4（理清平衡态表述）：若题干问平衡时哪一项等于零，选 ΔG = 0（且 Q = K），绝不选 ΔG° = 0（除非 K = 1）。"
    ]
  },
  "chemistry:9.6": {
    "rule": "A salt dissolves readily when ΔG°soln = ΔH°soln − TΔS°soln < 0 (Ksp > 1): endothermic salts like NH₄NO₃ dissolve because ΔS°soln > 0 drives −TΔS° < 0, whereas small high-charge ions can produce ΔS°soln < 0 due to tight water hydration shells and require exothermic hydration to dissolve（吸热却易溶的盐如 NH₄NO₃ 靠熵增驱动；高电荷密度离子强烈锁住水合壳可致 ΔS°soln < 0，须靠强放热水合弥补）。",
    "formulas": [
      {
        "label": "溶解三步焓变与总溶解自由能 (Three-Step Dissolution & ΔG°soln)",
        "expr": "ΔH°_soln = ΔH_lattice(+) + ΔH_solvent(+) + ΔH_hydration(−);  ΔG°_soln = ΔH°_soln − TΔS°_soln",
        "latex": [
          "\\Delta H^\\circ_{\\text{soln}} = \\underbrace{\\Delta H_{\\text{solute-solute}}}_{>0} + \\underbrace{\\Delta H_{\\text{solvent-solvent}}}_{>0} + \\underbrace{\\Delta H_{\\text{solute-solvent}}}_{<0}",
          "\\Delta G^\\circ_{\\text{soln}} = \\Delta H^\\circ_{\\text{soln}} - T\\Delta S^\\circ_{\\text{soln}} = -RT \\ln K_{sp}"
        ],
        "note": "溶解吸热（溶液变冷）说明拆晶格+拆水氢键吸收的能量大于水合释放的能量（ΔH°soln > 0）；溶解放热（溶液变暖）说明离子-偶极水合放热占主导（ΔH°soln < 0）。"
      },
      {
        "label": "溶解熵变的微观正负博弈 (Competing Entropy Terms in Dissolution)",
        "expr": "ΔS°_soln = ΔS_crystal dispersal (+) + ΔS_hydration shell (−)",
        "latex": [
          "\\Delta S^\\circ_{\\text{soln}} = \\underbrace{\\Delta S_{\\text{ion dispersal}}}_{>0} + \\underbrace{\\Delta S_{\\text{water ordering}}}_{<0}"
        ],
        "note": "单价大离子盐（如 NH₄NO₃、KCl、NaCl）离子-偶极引力适中，晶格分散占优故 ΔS°soln > 0；高电荷小离子盐（如 MgCl₂、Ca(OH)₂、AlCl₃）强烈束缚大量水分子，可能出现 ΔS°soln < 0！"
      }
    ],
    "mechanisms": [
      {
        "title": "冰袋吸热却自发溶解的微观机制 (Endothermic Cold-Pack Dissolution)",
        "detail": "将 NH₄NO₃(s) 投入水中，溶液温度显著下降，证明溶解过程吸热（ΔH°soln ≈ +25.7 kJ/mol > 0，拆晶格与氢键耗能大于水合放能）。但大量 NH₄⁺ 与 NO₃⁻ 从有序晶体解放出来自由分散于水中（ΔS°soln ≈ +108.7 J/(mol·K) > 0），使 298 K 下 −TΔS°soln ≈ −32.4 kJ/mol 的负值压过 +ΔH°soln，总 ΔG°soln < 0，属于典型的熵驱动溶解！"
      },
      {
        "title": "高电荷密度离子引发的“水合壳熵减” (Negative ΔS°soln via Water Ordering)",
        "detail": "许多学生误以为“固体溶于水熵一定增大”。实际上，像 Mg²⁺、Ca²⁺、Al³⁺、OH⁻ 这类电荷高、半径小的离子会产生极强的库仑电场（离子-偶极作用），将周围大批原本自由翻滚的水分子牢牢定向锁在多层水合壳中，导致溶剂水分子的可及微观状态大幅缩减，净效果甚至出现 ΔS°soln < 0。"
      },
      {
        "title": "难溶盐的高晶格能与 ΔG°soln > 0 (Why AgCl & CaCO₃ Are Sparingly Soluble)",
        "detail": "对于 AgCl(s) 等难溶盐，溶解焓变显著吸热（ΔH°soln = +65.5 kJ/mol），而 ΔS°soln 仅约 +33.0 J/(mol·K)，在 298 K 时 −TΔS°soln 仅约 −9.8 kJ/mol，远远不足以抵消 +65.5 kJ/mol，因此 ΔG°soln = +55.7 kJ/mol ≫ 0，对应 Ksp ≈ 1.8 × 10⁻¹⁰ ≪ 1。"
      }
    ],
    "diagram": {
      "type": "chem-dissolution-thermo",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "离子固体溶解的焓熵双路径微粒模型 (Thermodynamics of Ionic Dissolution)",
      "axes": "左：有序离子晶体 + 氢键水网络 → 中：拆晶格(+)与形成离子-偶极水合壳(−) → 右：水合离子溶液（比较 ΔH°soln 与 −TΔS°soln）",
      "steps": [
        "1. 判 ΔH°soln 符号：溶液温度升高 → 放热（ΔH°soln < 0，水合放热胜过拆晶格）；溶液温度降低 → 吸热（ΔH°soln > 0，拆晶格吸热胜过水合）。",
        "2. 判 ΔS°soln 符号：多数 1:1 低电荷盐晶格散开占优（ΔS°soln > 0）；高电荷小离子强烈锁水可使水合壳有序化占优（ΔS°soln < 0）。",
        "3. 连结 ΔG°soln 与 Ksp：代入 ΔG°soln = ΔH°soln − TΔS°soln，负值对应易溶（Ksp > 1），正值对应难溶（Ksp < 1）。"
      ],
      "caption": "2024+ AP 新考纲强调把溶解度放在 Unit 9：同时分析离子-偶极作用对 ΔH°soln 和水合壳对 ΔS°soln 的双重影响。"
    },
    "apply": "先由温度变化或能量数据定 ΔH°soln，再由“晶格分散 vs 水合壳锁水”判 ΔS°soln，最后用 ΔG°soln = ΔH°soln − TΔS°soln = −RT ln Ksp 解释溶解度大小。",
    "applySteps": [
      "步骤 1（由宏观温度读 ΔH°soln）：记住量热定律——烧杯溶液变冷（T(soln) ↓）说明溶解过程吸热（ΔH°soln > 0）；溶液变热（T(soln) ↑）说明溶解过程放热（ΔH°soln < 0）。",
      "步骤 2（写全分子间作用力对比）：FRQ 解释吸/放热时必须点明三类作用力——breaking ionic bonds (solute–solute) & H-bonds (solvent–solvent) vs forming ion–dipole attractions (solute–solvent)。",
      "步骤 3（审慎分析 ΔS°soln）：不要盲目断言所有固体溶解 ΔS° > 0！若题干给出 ΔS°soln < 0（常见于 Ca²⁺、Mg²⁺、Al³⁺、F⁻、OH⁻ 盐），立刻用“strong ion–dipole attractions order H₂O molecules into hydration shells”精准作答。",
      "步骤 4（定量衔接 Ksp）：计算 ΔG°soln 时务必将 ΔS°soln 除以 1000 化为 kJ/(mol·K)，并据此判断 Ksp > 1 还是 Ksp < 1。"
    ]
  },
  "chemistry:9.7": {
    "rule": "To drive an unfavored reaction (\\(\\Delta G^\\circ_1 > 0\\)) by coupling, pair it via a common intermediate with a favored reaction (\\(\\Delta G^\\circ_2 < 0\\)) whose magnitude exceeds \\(\\Delta G^\\circ_1\\) so that \\(\\Delta G^\\circ_{\\text{net}} = \\Delta G^\\circ_1 + \\Delta G^\\circ_2 < 0\\) and \\(K_{\\text{net}} = K_1 \\times K_2 > 1\\)（热力学耦合的充要条件：两反应必须共享中间体，且相加后总 \\(\\Delta G^\\circ_{\\text{net}} < 0\\)、总 \\(K_{\\text{net}} = K_1 K_2 > 1\\)）。",
    "formulas": [
      {
        "label": "耦合反应的自由能加和与平衡常数乘积 (Hess's Law for ΔG° & K)",
        "expr": "ΔG°_net = ΔG°₁ + ΔG°₂ < 0   ⇔   K_net = K₁ × K₂ > 1",
        "latex": [
          "\\Delta G^\\circ_{\\text{net}} = \\Delta G^\\circ_1 + \\Delta G^\\circ_2 < 0",
          "K_{\\text{net}} = K_1 \\times K_2 > 1"
        ],
        "note": "因为 \\(\\Delta G^\\circ_{\\text{net}} = -RT\\ln K_{\\text{net}} = -RT\\ln(K_1 K_2) = -RT\\ln K_1 + (-RT\\ln K_2) = \\Delta G^\\circ_1 + \\Delta G^\\circ_2\\)，所以“ΔG° 相加”与“K 相乘”在数学上完全等价！"
      },
      {
        "label": "方程式缩放与反转对 ΔG° 和 K 的变换规则 (Scaling & Reversal Rules)",
        "expr": "Reverse: −ΔG°, 1/K  |  Multiply by c: c·ΔG°, K^c",
        "latex": [
          "\\text{Reverse reaction:} \\quad \\Delta G^\\circ_{\\text{rev}} = -\\Delta G^\\circ, \\quad K_{\\text{rev}} = \\frac{1}{K}",
          "\\text{Multiply equation by } c: \\quad \\Delta G^\\circ_{\\text{new}} = c\\,\\Delta G^\\circ, \\quad K_{\\text{new}} = K^c"
        ],
        "note": "务必区分：ΔG° 是广度性质，方程式乘系数 c 时 ΔG° 必须乘 c（这与 9.9 中不可缩放的强度性质 E° 截然不同！）。"
      }
    ],
    "mechanisms": [
      {
        "title": "共享中间体的勒夏特列拉动效应 (Le Châtelier Pulling via Common Intermediate)",
        "detail": "单看第一步（\\(A \\rightleftharpoons B + I\\)，\\(\\Delta G^\\circ_1 > 0\\)，\\(K_1 \\ll 1\\)），产物极少。但若第二步（\\(I + C \\rightleftharpoons D\\)，\\(\\Delta G^\\circ_2 \\ll 0\\)，\\(K_2 \\gg 1\\)）迅速而彻底地消耗掉共享中间体 I，就会不断打破第一步的平衡、将反应持续向右拉动，使总反应（\\(A + C \\rightleftharpoons B + D\\)）最终产物占优。"
      },
      {
        "title": "工业冶金与生物代谢中的耦合范例 (Metallurgy & Bioenergetics)",
        "detail": "直接加热分解金属氧化物（如 \\(2\\mathrm{Cu}_2\\mathrm{O}(s) \\to 4\\mathrm{Cu}(s) + \\mathrm{O}_2(g)\\)，\\(\\Delta G^\\circ = +292.0\\ \\mathrm{kJ/mol}\\)）在热力学上极不利；但在冶炼炉中通入 CO(g) 发生强放能反应 \\(2\\mathrm{CO}(g) + \\mathrm{O}_2(g) \\to 2\\mathrm{CO}_2(g)\\)（\\(\\Delta G^\\circ = -514.4\\ \\mathrm{kJ/mol}\\)）消耗掉共享中间体 O₂(g)，净 \\(\\Delta G^\\circ = -222.4\\ \\mathrm{kJ/mol} < 0\\)，顺利提炼出纯铜。同理，细胞用 ATP 水解消耗/传递磷酸基驱动糖酵解与蛋白合成。"
      },
      {
        "title": "热力学耦合 ≠ 催化作用 (Coupling vs Catalysis)",
        "detail": "催化剂不改变总反应方程式，因此完全不改变 ΔG°（无法使 ΔG° > 0 的反应变为有利）；而热力学耦合消耗了额外的反应物（如 CO 或 ATP）并生成了新的副产物（如 CO₂ 或 ADP），本质上构成了一个全新的总化学反应，从而改变了始末态并使总 \\(\\Delta G^\\circ_{\\text{net}} < 0\\)。"
      }
    ],
    "diagram": {
      "type": "chem-coupled-rxns",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "热力学耦合反应自由能阶梯图 (Thermodynamic Coupling Free Energy Ladder)",
      "axes": "核心模块布局：Unfavorable Step (ΔG°₁ &gt; 0) ｜ Driving Step (ΔG°₂ &lt;&lt; 0)",
      "steps": [
        "1. 确认共享中间体：核对两步方程式是否有一个物种在一步生成、另一步消耗（如 O₂(g) 或 Pᵢ/H₂O），确保相加后能准确消去。",
        "2. 配平并缩放 ΔG°：若需将某步方程式反转或乘以整数 c 以消去中间体，同步反转该步 ΔG° 的符号或乘以 c。",
        "3. 求和检验有利性：计算 \\(\\Delta G^\\circ_{\\text{net}} = \\sum c_i \\Delta G^\\circ_i\\)（或 \\(K_{\\text{net}} = \\prod K_i^{c_i}\\)）；只要 \\(\\Delta G^\\circ_{\\text{net}} < 0\\)（\\(K_{\\text{net}} > 1\\)），耦合总反应即热力学有利。"
      ],
      "caption": "耦合不是“把催化剂倒进去”，而是用另一个放能反应通过共享中间体把不利反应“背下自由能山坡”。"
    },
    "apply": "像做 Unit 6 盖斯定律一样对齐目标总方程式与共享中间体，严格对 ΔG° 做线性加减缩放，对 K 做乘方相乘，切勿与催化剂概念混淆。",
    "applySteps": [
      "步骤 1（核对耦合前提）：确认两个反应确实共享至少一个中间体（若两反应毫无共同物种，即便 \\(\\Delta G^\\circ_1 + \\Delta G^\\circ_2 < 0\\) 也无法实现化学耦合！）。",
      "步骤 2（对齐并消去中间体）：反转或乘系数缩放分步方程式，使中间体在箭头两侧系数完全相等并消去，写出配平的总反应方程式。",
      "步骤 3（同步运算 ΔG° 或 K）：分步方程式乘 c 则 ΔG° 乘 c、反转则 ΔG° 变号，最后代数相加得 \\(\\Delta G^\\circ_{\\text{net}}\\)；若给的是平衡常数，则取幂后相乘得 \\(K_{\\text{net}}\\)。",
      "步骤 4（规范对比催化与外源能量）：若题目问还能如何驱动 ΔG° > 0 的反应，列出“coupling with a strongly favored reaction”或“external energy source such as electrical current (electrolysis) or light (photosynthesis)”，切勿写“adding a catalyst”。"
    ]
  },
  "chemistry:9.8": {
    "rule": "In BOTH galvanic and electrolytic cells: AN OX (oxidation at anode), RED CAT (reduction at cathode), electrons flow through the external wire from Anode → Cathode, and through the salt bridge ANIONS migrate toward the Anode while CATIONS migrate toward the Cathode（两大电池通用口诀：阳极氧化阴极还原，外线电子阳→阴，盐桥阴离子→阳极池、阳离子→阴极池，电子永不进溶液！）。",
    "formulas": [
      {
        "label": "原电池与电解池核心特征对照 (Galvanic vs Electrolytic Comparison)",
        "expr": "Galvanic: ΔG° < 0, E° > 0, produces power | Electrolytic: ΔG° > 0, E° < 0, requires power",
        "latex": [
          "\\text{Galvanic (Voltaic): } \\Delta G^\\circ < 0,\\quad E^\\circ_{\\text{cell}} > 0 \\quad (\\text{thermodynamically favored})",
          "\\text{Electrolytic: } \\Delta G^\\circ > 0,\\quad E^\\circ_{\\text{cell}} < 0 \\quad (\\text{requires } V_{\\text{ext}} > |E^\\circ_{\\text{cell}}|)"
        ],
        "note": "切记：两种电池中“阳极永远氧化、阴极永远还原、外电路电子永远阳极→阴极”完全相同！唯一翻转的是电极的正负极符号（原电池阳极为负极，电解池阳极接外电源正极），因此在 AP Chemistry 中优先使用 Anode / Cathode 而非 + / − 符号！"
      },
      {
        "label": "标准锌-铜丹尼尔原电池半反应 (Standard Zn/Cu Galvanic Cell)",
        "expr": "Anode: Zn(s) → Zn²⁺ + 2e⁻ | Cathode: Cu²⁺ + 2e⁻ → Cu(s) | E° = +1.10 V",
        "latex": [
          "\\text{Anode (ox): } \\mathrm{Zn}(s) \\rightarrow \\mathrm{Zn}^{2+}(aq) + 2e^- \\quad (\\text{mass } \\downarrow)",
          "\\text{Cathode (red): } \\mathrm{Cu}^{2+}(aq) + 2e^- \\rightarrow \\mathrm{Cu}(s) \\quad (\\text{mass } \\uparrow)"
        ],
        "note": "随着反应进行：Zn 阳极溶解变轻、左侧 [Zn²⁺] 升高，故盐桥中 NO₃⁻ 流入左侧中和多余正电荷；Cu 阴极镀铜变重、右侧 [Cu²⁺] 降低，故盐桥中 K⁺ 流入右侧补充正电荷。"
      }
    ],
    "mechanisms": [
      {
        "title": "盐桥维持电中性的微观离子迁移机制 (Charge Balance Across the Salt Bridge)",
        "detail": "当 Zn 阳极氧化生成 Zn²⁺ 进入左侧溶液时，若无盐桥，左侧会迅速累积过量正电荷而把电子拉住，右侧则因 Cu²⁺ 还原为 Cu(s) 留下过量 SO₄²⁻ 负电荷而排斥电子，电池瞬间断电（E = 0 V）。插入 KNO₃ 盐桥后，NO₃⁻ 阴离子源源不断迁入阳极池、K⁺ 阳离子迁入阴极池，持续中和电荷差，形成完整闭合回路。"
      },
      {
        "title": "外电路电子流 vs 内电路离子流 (External Electron Flow vs Internal Ion Migration)",
        "detail": "电化学电池的完整电路由两部分接力完成：金属导线和电极内部靠自由电子定向移动（Anode → Cathode）；溶液和盐桥内部绝无自由电子游动，完全靠阴阳离子的反向迁移导电（Anions → Anode half-cell，Cations → Cathode half-cell）。"
      },
      {
        "title": "电解池与充电电池的逆向强制驱动 (Electrolytic Reversal)",
        "detail": "对锌-铜电池外接一个电压大于 1.10 V 的直流电源并将电源正极接 Cu 极、负极接 Zn 极时，电池变为电解池：反应彻底逆转，Cu(s) 被迫失电子氧化成为新的阳极（质量减小），Zn²⁺ 被迫得电子还原成为新的阴极（质量增大）。虽然反应反向，但“阳极仍氧化、阴极仍还原、电子仍由新阳极经导线流向新阴极”依然严格成立！"
      }
    ],
    "diagram": {
      "type": "chem-galvanic-vs-electrolytic",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "原电池与电解池结构、电子流与离子迁移对照图 (Galvanic vs Electrolytic Cell Model)",
      "axes": "左图：Zn/Cu 标准原电池装置（导线电子流向 Zn → Cu、盐桥阴离子向阳极/阳离子向阴极迁移）；右栏：原电池（自发 ΔG° < 0, E° > 0）与电解池（外加电源 ΔG° > 0, E° < 0）核心对比（两国均遵循 AnOx / RedCat）",
      "steps": [
        "1. 锁定氧化与还原极：由还原电位大小（原电池高 E° 为阴极、低 E° 为阳极）或外电源正负极（电解池接正极为阳极、接负极为阴极）先定 Anode 与 Cathode。",
        "2. 标出外电路电子流向：画出导线箭头 Anode → Cathode（“Fat Cat”记忆法：电子流向 Cathode，活性金属 Cathode 变胖增重！）。",
        "3. 标出盐桥离子流向：Anions（如 NO₃⁻）→ Anode 池；Cations（如 K⁺）→ Cathode 池；绝对不要把 e⁻ 画进盐桥或溶液中！"
      ],
      "caption": "助记神句：“AN OX, RED CAT, FAT CAT（阴极还原变胖）, Anions to Anode, Cations to Cathode”——原电池与电解池通杀！"
    },
    "apply": "先辨别原电池（自发、电压表）还是电解池（外电源、非自发），再依次锁定 Anode/Cathode → 导线电子流 → 盐桥离子流 → 电极质量增减。",
    "applySteps": [
      "步骤 1（判定电池类型）：有电压表/灯泡且 ΔG° < 0、E° > 0 为原电池；接有直流电源（battery/power supply）驱动 ΔG° > 0 反应为电解池。",
      "步骤 2（判定阳极与阴极）：氧化半反应（失电子、化合价升高）必在 Anode；还原半反应（得电子、化合价降低）必在 Cathode。",
      "步骤 3（判定宏观现象与微观流动）：外电路导线电子恒由 Anode → Cathode；盐桥中阴离子（Anions）流向 Anode 池，阳离子（Cations）流向 Cathode 池；活性金属阳极质量减小、析出金属的阴极质量增大。",
      "步骤 4（排查常见 FRQ 扣分词）：解释盐桥作用时务必写“maintains electrical neutrality in both half-cells by allowing ions to migrate”，严禁写“allows electrons to flow through the salt bridge”！"
    ]
  },
  "chemistry:9.9": {
    "rule": "Compute \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{red}}(\\text{cathode}) - E^\\circ_{\\text{red}}(\\text{anode})\\) WITHOUT multiplying E° by stoichiometric coefficients, then use \\(\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}\\) (converting J to kJ by dividing by 1000), remembering that \\(E^\\circ_{\\text{cell}} > 0 \\iff \\Delta G^\\circ < 0 \\iff K > 1\\)（配平电子数时绝不可缩放 E°；算 ΔG° = −nFE° 切记用配平后总转移电子摩尔数 n，且结果先是 J 须除以 1000 化为 kJ）。",
    "formulas": [
      {
        "label": "标准电池电动势公式 (Standard Cell Potential)",
        "expr": "E°_cell = E°_red(cathode) − E°_red(anode)",
        "latex": [
          "E^\\circ_{\\text{cell}} = E^\\circ_{\\text{red}}(\\text{cathode}) - E^\\circ_{\\text{red}}(\\text{anode}) = E^\\circ_{\\text{red}} + E^\\circ_{\\text{ox}}"
        ],
        "note": "极度重要：若题目给出两张还原电位表要求组装“原电池（\\(E^\\circ_{\\text{cell}} > 0\\)）”，直接选数值更正的做阴极（保持还原）、数值更负的做阳极（反写为氧化）；配平电子时千万别把 E° 乘以系数！"
      },
      {
        "label": "标准自由能与电池电动势定量桥梁 (Cell Potential & Gibbs Free Energy)",
        "expr": "ΔG° = −nFE°_cell   (F = 96,485 C/mol e⁻, 1 V = 1 J/C)",
        "latex": [
          "\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}, \\quad F = 96{,}485\\ \\mathrm{C\\ mol^{-1}\\ e^-}",
          "\\Delta G^\\circ < 0 \\iff E^\\circ_{\\text{cell}} > 0 \\iff K > 1"
        ],
        "note": "来自 AP Chemistry Equation Sheet。n 是配平总氧化还原方程式中实际转移的电子摩尔数（如 \\(2\\mathrm{Al} + 3\\mathrm{Zn}^{2+} \\to 2\\mathrm{Al}^{3+} + 3\\mathrm{Zn}\\) 中 n = 6）。因 1 V·C = 1 J，直接乘出的是 J/mol rxn，除以 1000 得 kJ/mol rxn！"
      }
    ],
    "mechanisms": [
      {
        "title": "为何配平半反应不能乘 E° 却必须用总 n 算 ΔG° (Why E° Is Intensive While ΔG° Is Extensive)",
        "detail": "由 \\(E^\\circ = -\\Delta G^\\circ / (nF)\\) 可见，电动势 E° 类似于“瀑布落差高度（每库仑电荷释放多少焦耳能量，J/C）”，把水流流量加倍（半反应乘以 2）不会让瀑布变高一倍，所以 E° 绝对不变；但总释放的自由能 ΔG° 类似于“总发电量”，电子转移摩尔数 n 翻倍时 ΔG° 确实成倍放大！"
      },
      {
        "title": "热力学“金三角”：ΔG°、E° 与 K 的无缝转换 (The Thermodynamic Triangle)",
        "detail": "结合 9.5 的 \\(\\Delta G^\\circ = -RT\\ln K\\) 与本节的 \\(\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}\\)，三者完全等价：只要给出任意一个量，就能推出另外两个量及其自发方向（\\(E^\\circ > 0 \\iff \\Delta G^\\circ < 0 \\iff K > 1\\)；\\(E^\\circ < 0 \\iff \\Delta G^\\circ > 0 \\iff 0 < K < 1\\)）。"
      },
      {
        "title": "还原电位表上的“对角线自发法则” (Spontaneous Redox Pairing)",
        "detail": "把标准还原半反应按 E° 从最正到最负自上而下排列时，位于上方左侧的物种（强氧化剂）能够自发氧化位于下方右侧的任何物种（强还原剂），组合所得 \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{上}} - E^\\circ_{\\text{下}} > 0\\)。例如 Cl₂（+1.36 V）能氧化 Br⁻（+1.07 V）和 I⁻（+0.54 V），但 I₂ 无法氧化 Br⁻。"
      }
    ],
    "diagram": {
      "type": "chem-e-cell-gibbs",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "E°、ΔG° 与 K 热力学金三角及电位阶梯图 (E°–ΔG°–K Triangle & Potential Ladder)",
      "axes": "左：标准还原电位阶梯（上方最正为强氧化剂/阴极，下方最负为强还原剂/阳极）；右：ΔG° = −nFE° = −RT ln K 三角互换关系",
      "steps": [
        "1. 配平半反应锁定 n：写出氧化与还原半反应并找最小公倍数配平电子，记录总转移电子数 n（但 E° 保持原值不动！）。",
        "2. 计算标准电压 \\(E^\\circ_{\\text{cell}}\\)：用阴极还原电位减去阳极还原电位（\\(E^\\circ_{\\text{cat}} - E^\\circ_{\\text{an}}\\)）；若结果 > 0 则原电池自发有利。",
        "3. 代入 \\(\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}\\)：乘入配平电子数 n 与 F = 96,485 C/mol e⁻，注意保留负号并除以 1000 化为 kJ/mol rxn。"
      ],
      "caption": "记住 AP 考场双铁律：① 绝不乘系数缩放 E°；② 算 ΔG° = −nFE° 别忘负号、配平电子数 n 与 J → kJ 除 1000！"
    },
    "apply": "先辨清哪个半反应是还原（阴极）、哪个是氧化（阳极），绝不缩放 E° 计算 \\(E^\\circ_{\\text{cell}}\\)，再用配平总电子数 n 算出 ΔG°（化为 kJ）。",
    "applySteps": [
      "步骤 1（定位阴极与阳极）：给定特定反应时，化合价降低（得电子）的半反应为阴极（cathode），化合价升高（失电子）的半反应为阳极（anode）；若要求设计自发原电池，选较正 E° 作阴极、较负 E° 作阳极。",
      "步骤 2（直减求 E°，严禁缩放）：直接套用 \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{red}}(\\text{cathode}) - E^\\circ_{\\text{red}}(\\text{anode})\\)，无论半反应配平时乘了几倍，E° 一律不乘系数！",
      "步骤 3（找准配平电子数 n）：将两个半反应的电子数取最小公倍数，该公倍数即为 \\(\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}\\) 中的 n（如 2e⁻ 与 3e⁻ 的公倍数是 n = 6）。",
      "步骤 4（校验正负号与单位）：确认 \\(E^\\circ_{\\text{cell}} > 0\\) 算出 \\(\\Delta G^\\circ < 0\\)，并将 J/mol rxn 除以 1000 化为 kJ/mol rxn。"
    ]
  },
  "chemistry:9.10": {
    "rule": "Write Q for the net redox equation (omitting pure solids/liquids): if Q < 1 (higher [reactants] or lower [products]), \\(E_{\\text{cell}} > E^\\circ_{\\text{cell}}\\); if Q > 1, \\(E_{\\text{cell}} < E^\\circ_{\\text{cell}}\\); as the cell discharges Q → K so \\(E_{\\text{cell}} \\to 0\\ \\mathrm{V}\\); changing the mass of a solid electrode does NOT change Q or \\(E_{\\text{cell}}\\)（写出不含纯固体的反应商 Q：Q < 1 电压升高，Q > 1 电压降低，Q = K 电压归零；增减纯固体电极质量不改变 Q，电压绝不变！）。",
    "formulas": [
      {
        "label": "非标准电池电动势的 Q 定性判据 (Qualitative Q vs Ecell Criterion)",
        "expr": "Q < 1 ⇒ E_cell > E°_cell  |  Q = 1 ⇒ E_cell = E°_cell  |  Q > 1 ⇒ E_cell < E°_cell  |  Q = K ⇒ E_cell = 0",
        "latex": [
          "Q < 1 \\implies E_{\\text{cell}} > E^\\circ_{\\text{cell}}; \\qquad Q = 1 \\implies E_{\\text{cell}} = E^\\circ_{\\text{cell}}",
          "1 < Q < K \\implies 0 < E_{\\text{cell}} < E^\\circ_{\\text{cell}}; \\qquad Q = K \\implies E_{\\text{cell}} = 0"
        ],
        "note": "概念联系（非定量必考）：\\(E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{RT}{nF}\\ln Q\\)。当 Q < 1 时 \\(\\ln Q < 0\\)，减去一个负值使 \\(E_{\\text{cell}} > E^\\circ_{\\text{cell}}\\)；当 Q > 1 时 \\(\\ln Q > 0\\)，使 \\(E_{\\text{cell}} < E^\\circ_{\\text{cell}}\\)。AP 考试明确免除代入数值硬算能斯特方程！"
      },
      {
        "label": "浓差电池与锌-铜电池反应商示例 (Sample Q Expressions)",
        "expr": "Zn/Cu cell: Q = [Zn²⁺] / [Cu²⁺]  |  Concentration cell: Q = [Mⁿ⁺]_dilute / [Mⁿ⁺]_conc < 1",
        "latex": [
          "\\mathrm{Zn}(s) + \\mathrm{Cu}^{2+}(aq) \\rightleftharpoons \\mathrm{Zn}^{2+}(aq) + \\mathrm{Cu}(s) \\implies Q = \\frac{[\\mathrm{Zn}^{2+}]}{[\\mathrm{Cu}^{2+}]}",
          "\\text{Concentration cell } (E^\\circ = 0): \\quad Q = \\frac{[\\mathrm{M}^{n+}]_{\\text{dilute}}}{[\\mathrm{M}^{n+}]_{\\text{concentrated}}} < 1 \\implies E_{\\text{cell}} > 0"
        ],
        "note": "注意纯固体 Zn(s) 与 Cu(s) 绝对不出现在 Q 的表达式中！若向阳极池加入沉淀剂（如向 Zn²⁺ 池加 OH⁻ 生成沉淀）使 [Zn²⁺] 暴跌，则 Q 骤降，\\(E_{\\text{cell}}\\) 反而大幅升高！"
      }
    ],
    "mechanisms": [
      {
        "title": "化学驱动力与 Q/K 距离的对应机制 (Distance from Equilibrium Drives Voltage)",
        "detail": "电池电动势 \\(E_{\\text{cell}}\\) 本质上衡量当前体系离化学平衡（Q = K）的“热力学落差”。当反应物浓度高于 1.0 M 或产物浓度低于 1.0 M 时（Q < 1），当前状态离平衡点 K 更远，正向热力学驱动力更大（ΔG 比 ΔG° 更负），因而电压 \\(E_{\\text{cell}} > E^\\circ_{\\text{cell}}\\)。"
      },
      {
        "title": "为何加大金属电极片尺寸不提升电压 (Intensive Voltage vs Total Capacity)",
        "detail": "两节同型号 1.5 V 电池（如大号 D 电池与小号 AA 电池）内部化学反应与浓度相同，只是电极与电解质总量不同。由于电极质量是纯固体不改变 Q，两者初始电压严格同为 1.5 V；更大的电极仅仅意味着含有更多摩尔反应物，能让电池在更长时间内持续输出电流（总电量更大）。"
      },
      {
        "title": "浓差电池的自发熵增本质 (Entropy-Driven Concentration Cells)",
        "detail": "当左右两杯都是 Cu(s) | Cu²⁺(aq) 但左杯 0.010 M、右杯 1.0 M 时，虽然 \\(E^\\circ_{\\text{cell}} = 0\\ \\mathrm{V}\\)、\\(\\Delta H^\\circ = 0\\)，但自然界倾向于把浓差拉平（熵增混合趋势）。于是稀杯（0.010 M）中 Cu(s) 氧化生成 Cu²⁺ 使浓度升高（阳极），浓杯（1.0 M）中 Cu²⁺ 还原镀铜使浓度降低（阴极），直至两杯浓度完全相等（Q = 1 = K），电压归零。"
      }
    ],
    "diagram": {
      "type": "chem-nonstandard-q-e",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "非标准态反应商 Q 对电池电压 E_cell 的定性调控模型 (Qualitative Nernst & Concentration Cell)",
      "axes": "顶栏：能斯特方程定性判据 E_cell = E°_cell − (RT/nF) ln Q；下栏三卡片：Q < 1（E_cell > E°_cell）｜ Q > 1（E_cell < E°_cell，至 Q = K 时归零）｜ 浓差电池（稀池作阳极、浓池作阴极）",
      "steps": [
        "1. 先写出净电池反应的反应商 Q = [产物离子]^c / [反应物离子]^a（严禁把纯固体电极质量/表面积写入 Q！）。",
        "2. 定性判读电压升降：增大反应物离子浓度或减小产物离子浓度使 Q < 1 ⇒ 驱动力增强，E_cell > E°_cell；反之 Q > 1 ⇒ E_cell < E°_cell；放电至平衡 Q = K 时 E_cell = 0 V（废电池）。",
        "3. 攻克浓差电池（右卡）：两半电池材料相同时 E°_cell = 0 V，为自发消除浓度差，稀溶液侧必氧化增浓（Anode），浓溶液侧必还原降浓（Cathode），直至两池浓度相等时电压归零。"
      ],
      "caption": "记住两条 AP 满分金句：① “Q < 1 increases the thermodynamic driving force, so \\(E_{\\text{cell}} > E^\\circ_{\\text{cell}}\\)”；② “Pure solids do not appear in Q, so electrode mass does not affect \\(E_{\\text{cell}}\\)”。"
    },
    "apply": "无需死算能斯特方程！只要精准写出总反应商 Q，比较 Q 与 1 或 K 的相对位置，即可秒杀所有非标准电动势与浓差电池考题。",
    "applySteps": [
      "步骤 1（写出配平净反应与 Q）：确认哪些离子是反应物（在 Q 分母）、哪些离子是产物（在 Q 分子），并划掉所有 (s) 与 (l)。",
      "步骤 2（评估扰动对 Q 的影响）：增大反应物离子浓度或气体分压、或用沉淀剂/稀释降低产物离子浓度 ⇒ Q 减小 ⇒ \\(E_{\\text{cell}}\\) 增大；反之 Q 增大 ⇒ \\(E_{\\text{cell}}\\) 减小。",
      "步骤 3（识破纯固体与水量陷阱）：增减金属电极质量/面积不改变 Q，故 \\(E_{\\text{cell}}\\) 不变；向单一半电池加水稀释会降低该池离子浓度（进而改变 Q），但等浓度增减电解液总体积不改变浓度比 Q。",
      "步骤 4（浓差电池秒判口诀）：稀浓差电池永远遵循“稀作阳极氧化变浓、浓作阴极还原变稀”，电子恒由稀池流向浓池，两池浓度相等时电压归零。"
    ]
  },
  "chemistry:9.11": {
    "rule": "Follow the dimensional-analysis chain strictly: time (convert min/hr → seconds!) × current (C/s) = charge q (C) → divide by F (96,485 C/mol e⁻) = mol e⁻ → divide by half-reaction electron coefficient z = mol substance → multiply by molar mass M = grams（牢记量纲链条“时间化秒 → 乘电流得 q → 除 F 得电子摩尔数 → 除半反应电子数 z 得物质摩尔数 → 乘 M 得克数”，串联电池则电子摩尔数处处相等）。",
    "formulas": [
      {
        "label": "法拉第电解定量核心公式链 (Faraday's Law Dimensional Chain)",
        "expr": "q = I × t (s);  n(e⁻) = q / F;  n(substance) = n(e⁻) / z;  m = (I × t × M) / (z × F)",
        "latex": [
          "I = \\frac{q}{t} \\implies q = I \\cdot t \\quad (1\\ \\mathrm{A} = 1\\ \\mathrm{C/s},\\ t\\text{ in seconds})",
          "n(e^-) = \\frac{q}{F}, \\quad n(\\text{substance}) = \\frac{n(e^-)}{z}, \\quad m = \\frac{I \\cdot t \\cdot M}{z \\cdot F}"
        ],
        "note": "来自 AP Chemistry Equation Sheet（提供 I = q/t 与 F = 96,485 C/mol e⁻）。头号单位陷阱：时间 t 往往以分钟（min）或小时（hr）给出，必须先 ×60 或 ×3600 换算成秒（s）再乘电流 I！"
      },
      {
        "label": "串联电解池电子守恒关系 (Electron Conservation in Series Cells)",
        "expr": "n(e⁻) = z₁ · n₁ = z₂ · n₂  ⇒  n₂ / n₁ = z₁ / z₂",
        "latex": [
          "n(e^-)_{\\text{Cell 1}} = n(e^-)_{\\text{Cell 2}} \\implies z_1\\,n_1 = z_2\\,n_2"
        ],
        "note": "串联两池通电相同时间，流过的电子摩尔数完全相等！例如每析出 1 mol Ag（z = 1）消耗 1 mol e⁻，同步只能析出 1/2 mol Cu（z = 2）或 1/3 mol Al（z = 3）。"
      }
    ],
    "mechanisms": [
      {
        "title": "宏观安培表与微观电子计数的精准桥梁 (Ammeter-to-Electron Counting)",
        "detail": "电流 1 安培（1 A = 1 C/s）本质上是在实时数导线里每秒流过多少颗电子。把电流乘以秒数得到总库仑数 q，再除以 1 mol 电子的总电荷量 F = 96,485 C/mol e⁻，便把电表读数精确翻译成了化学计量最熟悉的“电子摩尔数”。"
      },
      {
        "title": "通过电镀质量反推未知金属离子价态 (Determining Oxidation State z)",
        "detail": "在 AP 实验探究题中，常将已知电流 I、时间 t 通入未知价态金属盐溶液，称量阴极增重质量 m 并用摩尔质量 M 算出析出金属的摩尔数 n(M)。把通入的总电子摩尔数 \\(n(e^-) = It/F\\) 除以 n(M)，所得整数比 \\(z = n(e^-)/n(\\mathrm{M})\\) 就是该金属离子在溶液中的正电荷数（如 +1、+2、+3）！"
      },
      {
        "title": "串联电解池的定量化学计量对比 (Series Stoichiometry)",
        "detail": "串联电池共用同一根导线回路，因此通过所有电解槽的电子流率处处相等。无需知道电流或时间具体数值，只要由其中一个池的产物量算出总 \\(n(e^-)\\)，就能直接按另一池半反应的电子比求得第二池的金属质量或气体摩尔数（必要时可衔接 PV = nRT 求气体体积）。"
      }
    ],
    "diagram": {
      "type": "chem-faraday-electrolysis",
      "badge": "AP Chemistry CED 标准图解 · Visual Model",
      "title": "法拉第电解定量五步换算链图 (Faraday's Law Five-Step Stoichiometry Map)",
      "axes": "左→右链条：电流 I (A) × 时间 t (s) → 总电量 q (C) → ÷ F (96,485) → 电子摩尔数 n(e⁻) → ÷ z（半反应电子数）→ 产物摩尔数 n → × M 得质量 (g) 或用 PV = nRT 得气体体积 (L)",
      "steps": [
        "1. 时间先化秒：若题目给分钟或小时，立刻 ×60 或 ×3600 化成 seconds，再乘电流 I (C/s) 得到总电荷量 q (C)。",
        "2. 除以 F 变电子摩尔数：用 \\(n(e^-) = q / 96{,}485\\) 得到流过电路的电子摩尔数。",
        "3. 紧盯半反应电子系数 z：写出完整还原/氧化半反应（如 \\(\\mathrm{Cu}^{2+} + 2e^- \\to \\mathrm{Cu}\\) 或 \\(\\mathrm{Al}^{3+} + 3e^- \\to \\mathrm{Al}\\)），将 \\(n(e^-)\\) 除以 z 得产物摩尔数（若已知质量和电流反求价态，则算 \\(z = n(e^-)/n(\\mathrm{M})\\)）。"
      ],
      "caption": "记住两个必检关口：① 时间有没有换成秒（s）？② 半反应里每摩尔产物到底对应 1、2、3 还是 4 mol e⁻？"
    },
    "apply": "采用 AP 标准量纲分析链条一气呵成：s → C → mol e⁻ → mol substance → g（或反向从 g 推时间/价态），步步写清单位消去。",
    "applySteps": [
      "步骤 1（核对时间单位）：圈出题干中的时间单位（min / hr / s），第一时间换算成秒（s）；若题干反求时间，算出秒数后再按题目要求除以 60 化为分钟或除以 3600 化为小时。",
      "步骤 2（写出配平半反应确认 z）：务必落笔写出半反应（如 \\(\\mathrm{Cu}^{2+} + 2e^- \\to \\mathrm{Cu}(s)\\) 对应 z = 2，\\(\\mathrm{Cr}^{3+} + 3e^- \\to \\mathrm{Cr}(s)\\) 对应 z = 3），绝不凭空猜 1:1。",
      "步骤 3（列完整量纲连锁式）：正算质量用 \\(I\\cdot t\\ (\\mathrm{C}) \\times \\frac{1\\ \\mathrm{mol\\ e^-}}{96{,}485\\ \\mathrm{C}} \\times \\frac{1\\ \\mathrm{mol\\ M}}{z\\ \\mathrm{mol\\ e^-}} \\times \\frac{M\\ \\mathrm{g}}{1\\ \\mathrm{mol\\ M}}\\)；反求电荷价态则分别算 \\(n(e^-)\\) 与 \\(n(\\mathrm{M})\\) 再求比值 \\(z = n(e^-)/n(\\mathrm{M})\\)。",
      "步骤 4（检查串联与有效数字）：串联电解池直接锁定 \\(n(e^-)_1 = n(e^-)_2\\)；最终结果按题干最小有效数字修约并附上准确单位。"
    ]
  }
};
