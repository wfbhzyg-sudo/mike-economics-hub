// Compiled Exam-Style 4-Option MCQs for chemistry (ap-chem).
export const chemLessonExamples = {
  "chemistry:1.1": [
    {
      "term": "Counting Specific Atoms via Molar Mass",
      "translation": "利用摩尔质量计算特定原子数",
      "skill": "5.F",
      "rule": "质量 ÷ 摩尔质量 = 分子摩尔数 → 再乘元素下标与 \\(N_A\\) 得原子数",
      "stem": "A 9.01 g sample of pure glucose, C₆H₁₂O₆ (molar mass = 180.16 g/mol), is analyzed in a laboratory. Approximately how many carbon atoms are present in this sample?",
      "clue": "how many carbon atoms are present",
      "coach": "先算出 C₆H₁₂O₆ 的摩尔数（9.01 / 180.16 恰好约为 0.0500 mol），再注意题干问的是 carbon atoms（碳原子数），别漏掉分子式里的下标 6！",
      "options": [
        "3.01 × 10²² carbon atoms",
        "5.00 × 10²² carbon atoms",
        "1.81 × 10²³ carbon atoms",
        "7.23 × 10²³ carbon atoms"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 计算葡萄糖分子的摩尔数：n(C₆H₁₂O₆) = 9.01 g / (180.16 g/mol) = 0.05001 mol。\n2. 按化学式下标换算碳原子摩尔数：n(C) = 0.05001 mol C₆H₁₂O₆ × (6 mol C / 1 mol C₆H₁₂O₆) = 0.3001 mol C。\n3. 乘以阿伏伽德罗常数：N(C) = 0.3001 mol × 6.022 × 10²³ mol⁻¹ = 1.807 × 10²³ ≈ 1.81 × 10²³ 个碳原子。\n【干扰项排查】\n- A 错：0.0500 × 6.022 × 10²³ = 3.01 × 10²² 是“葡萄糖分子数”，漏乘了下标 6。\n- B 错：将 0.0500 mol 直接误乘 10²⁴，量纲与常数均错误。\n- D 错：乘以了全部 24 个原子（6+12+6 = 24），算出的是样品中所有原子的总数而非仅碳原子数。"
    },
    {
      "term": "Comparing Total Atoms in Equal Masses",
      "translation": "等质量不同气体的原子总数比较",
      "skill": "5.F",
      "rule": "同质量比总原子数：比较 (单分子原子数 / 摩尔质量) 的大小",
      "stem": "Four sealed containers each hold exactly 10.0 g of a different pure gas. Which of the following samples contains the greatest total number of atoms?",
      "clue": "greatest total number of atoms",
      "coach": "四种气体质量完全相同（均为 10.0 g），不要只看“每个分子含几个原子”，而要同时用 (10.0 / M) × 单分子原子数 算出各自的总原子摩尔数！",
      "options": [
        "10.0 g of H₂ (molar mass = 2.02 g/mol)",
        "10.0 g of CH₄ (molar mass = 16.04 g/mol)",
        "10.0 g of CO₂ (molar mass = 44.01 g/mol)",
        "10.0 g of He (molar mass = 4.00 g/mol)"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n计算各 10.0 g 样品中的总原子摩尔数 \\(n_{\\text{atoms}} = (m / M) \\times \\text{atoms per molecule}\\)：\n- H₂：(10.0 / 2.02) × 2 = 9.90 mol 原子（最大！）。\n- CH₄：(10.0 / 16.04) × 5 = 3.12 mol 原子。\n- CO₂：(10.0 / 44.01) × 3 = 0.682 mol 原子。\n- He：(10.0 / 4.00) × 1 = 2.50 mol 原子。\nH₂ 虽为双原子分子，但其摩尔质量远低于其他气体，因此原子总数最多。\n【干扰项排查】\n- B 错：CH₄ 每个分子有 5 个原子（最多），但摩尔质量约是 H₂ 的 8 倍，总原子数反而不及 H₂ 的三分之一。\n- C 错：CO₂ 摩尔质量最大，同质量下分子摩尔数最少。\n- D 错：He 为单原子气体且摩尔质量是 H₂ 的两倍，总原子数仅为 H₂ 的约四分之一。"
    },
    {
      "term": "Identifying an Element from Particulate Data",
      "translation": "由分子数与质量反推双原子元素",
      "skill": "1.B",
      "rule": "先算 X₂ 的摩尔数与摩尔质量，再因“双原子分子”除以 2 得元素原子质量",
      "stem": "A pure sample of an unknown diatomic gas X₂ has a mass of 7.00 g and contains 1.505 × 10²³ molecules of X₂. Based on these data, what is the identity of element X?",
      "clue": "unknown diatomic gas X₂",
      "coach": "第一步用分子数 ÷ \\(N_A\\) 算出 X₂ 的摩尔数；第二步用 7.00 g ÷ n(X₂) 得出分子的摩尔质量 M(X₂)；第三步千万别忘该气体是双原子分子 X₂！",
      "options": [
        "Si (molar mass = 28.09 g/mol)",
        "O (molar mass = 16.00 g/mol)",
        "Li (molar mass = 6.94 g/mol)",
        "N (molar mass = 14.01 g/mol)"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 计算 X₂ 分子的摩尔数：n(X₂) = (1.505 × 10²³) / (6.022 × 10²³ mol⁻¹) = 0.2499 ≈ 0.250 mol。\n2. 计算双原子分子 X₂ 的摩尔质量：M(X₂) = 7.00 g / 0.250 mol = 28.0 g/mol。\n3. 因为气体化学式为 X₂，故元素 X 的相对原子质量为 28.0 / 2 = 14.0 g/mol，对应周期表中的氮元素 N（14.01 g/mol）。\n【干扰项排查】\n- A 错：算出 M(X₂) = 28.0 g/mol 后忘记除以 2，误将分子质量当成单原子质量而选了 Si。\n- B 错：O₂ 的摩尔质量为 32.00 g/mol，0.250 mol O₂ 质量应为 8.00 g 而非 7.00 g。\n- C 错：直接把样品质量 7.00 g 当成摩尔质量，忽略了样品只有 0.250 mol。"
    }
  ],
  "chemistry:1.2": [
    {
      "term": "Average Atomic Mass from Mass Spectrum",
      "translation": "由质谱图计算平均原子质量并识别元素",
      "skill": "5.D",
      "rule": "平均原子质量 = Σ(同位素质量 × 丰度小数)，结果偏向高峰",
      "stem": "The mass spectrum of a pure sample of a naturally occurring metallic element is shown above, displaying two peaks at m/z = 63 (70% relative abundance) and m/z = 65 (30% relative abundance). Based on the mass spectrum, what is the estimated average atomic mass of the element, and which element is represented?",
      "clue": "m/z = 63 (70% relative abundance) and m/z = 65 (30% relative abundance)",
      "figure": "chem-fig-mass-spec",
      "coach": "两个峰的丰度分别为 0.70 和 0.30（总和恰好为 1.00）。先凭重心直觉判断平均值必小于 64.0 且靠近 63，再用加权公式精确核对周期表元素。",
      "options": [
        "63.0 amu; Cu",
        "63.6 amu; Cu",
        "64.0 amu; Zn",
        "64.4 amu; Zn"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n计算加权平均原子质量：63(0.70) + 65(0.30) = 44.1 + 19.5 = 63.6 amu。对照元素周期表，铜 Cu 的平均原子质量为 63.55 amu，与 63.6 amu 高度吻合（天然铜确实由 ⁶³Cu 和 ⁶⁵Cu 组成）。\n【干扰项排查】\n- A 错：仅取了最高峰 63.0，忽略了占 30% 的 ⁶⁵Cu 对平均质量的拉高作用。\n- C 错：误用了未加权的算术中点 (63 + 65)/2 = 64.0，且错配了 Zn（65.38 amu）。\n- D 错：把两个丰度权重写反，错算成 63(0.30) + 65(0.70) = 64.4 amu。"
    },
    {
      "term": "Solving Isotopic Abundance from Average Mass",
      "translation": "由平均原子质量反推同位素丰度",
      "skill": "5.F",
      "rule": "列方程 \\(m_1 x + m_2(1 - x) = m_{\\text{avg}}\\)，解出后核对所求同位素",
      "stem": "Naturally occurring boron consists of two stable isotopes, ¹⁰B and ¹¹B, with atomic masses given in the table above. Given that the average atomic mass of boron on the periodic table is 10.81 amu, what is the approximate percent natural abundance of the ¹¹B isotope?",
      "clue": "percent natural abundance of the ¹¹B isotope",
      "table": {
        "columns": [
          "Isotope",
          "Atomic Mass (amu)"
        ],
        "rows": [
          [
            "¹⁰B",
            "10.01"
          ],
          [
            "¹¹B",
            "11.01"
          ]
        ]
      },
      "coach": "先看平均原子质量 10.81 amu 明显更靠近 11.01 而非 10.01，因此 ¹¹B 的丰度一定大于 50%！再列一元方程算出精确百分比，留意别把 ¹⁰B 和 ¹¹B 答反。",
      "options": [
        "80.0%",
        "20.0%",
        "50.0%",
        "90.9%"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n设 ¹¹B 的丰度小数为 x，则 ¹⁰B 的丰度小数为 (1 − x)。\n列加权平均方程：11.01x + 10.01(1 − x) = 10.81\n化简：1.00x + 10.01 = 10.81 → x = 0.800，即 ¹¹B 的天然丰度为 80.0%（¹⁰B 为 20.0%）。\n验证：10.01(0.200) + 11.01(0.800) = 2.002 + 8.808 = 10.810 amu。\n【干扰项排查】\n- B 错：20.0% 是 ¹⁰B 的丰度，属于解出 x 后未核对题干所问同位素的经典失误。\n- C 错：若二者各占 50.0%，平均原子质量应为 10.51 amu 而非 10.81 amu。\n- D 错：误将两同位素质量直接相除（10.01 / 11.01 = 90.9%），缺乏物理意义。"
    },
    {
      "term": "Subatomic Basis of Mass Spectral Peaks",
      "translation": "质谱多峰现象的微观亚原子解释",
      "skill": "4.A",
      "rule": "纯元素质谱出现多峰 = 质子数相同、中子数不同的同位素",
      "stem": "The mass spectrum of a pure sample of magnesium shows three peaks at m/z = 24 (79% abundance), m/z = 25 (10% abundance), and m/z = 26 (11% abundance). Which of the following statements correctly accounts for the presence of these three peaks?",
      "clue": "pure sample of magnesium shows three peaks",
      "coach": "题目强调样品是 pure sample of magnesium（纯净镁），因此所有原子都属于 Mg（Z = 12）；思考是什么亚原子粒子改变导致质量数出现 24、25、26 三种数值？",
      "options": [
        "Magnesium atoms have three different numbers of protons in their nuclei.",
        "Magnesium forms three stable cations (+1, +2, and +3) with different electron counts.",
        "The magnesium sample must be contaminated with two other metallic elements.",
        "Naturally occurring magnesium consists of three isotopes that have the same number of protons (12) but different numbers of neutrons (12, 13, and 14)."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n镁的原子序数为 Z = 12，所有镁原子核内必含 12 个质子。质谱在 m/z = 24、25、26 处呈现三峰，说明天然镁存在 ²⁴Mg、²⁵Mg 和 ²⁶Mg 三种同位素，它们的中子数分别为 12、13、14（加权平均为 24×0.79 + 25×0.10 + 26×0.11 = 24.32 amu，吻合周期表 24.30 amu）。\n【干扰项排查】\n- A 错：质子数决定元素种类，若质子数不同就不再是镁，而是不同元素。\n- B 错：若同一质量数 24 形成 +1、+2、+3 价离子，其 m/z 应分别出现在 24、12 和 8，而非 24、25、26（且镁并不形成稳定 Mg³⁺）。\n- C 错：纯净单质只要含多种天然同位素就会在质谱上出现多个峰，并非被污染。"
    }
  ],
  "chemistry:1.3": [
    {
      "term": "Empirical & Molecular Formula with Non-Integer Ratio",
      "translation": "含小数倍数的实验式与分子式推导",
      "skill": "5.F",
      "rule": "100 g 换算摩尔 → 除以最小遇 1.33 乘 3 → 再用分子摩尔质量除以实验式质量",
      "stem": "A pure organic acid has the elemental composition by mass shown in the table above and an experimentally determined molar mass of 176.12 g/mol. What is the molecular formula of this compound?",
      "clue": "molar mass of 176.12 g/mol. What is the molecular formula",
      "table": {
        "columns": [
          "Element",
          "Mass Percent (%)"
        ],
        "rows": [
          [
            "C",
            "40.91%"
          ],
          [
            "H",
            "4.58%"
          ],
          [
            "O",
            "54.51%"
          ]
        ]
      },
      "coach": "先假设 100.0 g 样品，将 C、H、O 质量分别除以 12.01、1.008、16.00 得摩尔数；除以最小值后留意 H 的小数部分接近多少，得出实验式后别忘了利用 176.12 g/mol 求分子式！",
      "options": [
        "C₃H₄O₃",
        "CH₂O",
        "C₆H₈O₆",
        "C₄H₆O₄"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 取 100.0 g 样品计算各元素摩尔数：\n   n(C) = 40.91 / 12.01 = 3.406 mol\n   n(H) = 4.58 / 1.008 = 4.544 mol\n   n(O) = 54.51 / 16.00 = 3.407 mol\n2. 全体除以最小值 3.406：C : H : O = 1.000 : 1.334 : 1.000。\n3. 因 1.334 ≈ 4/3，全体同乘 3 得实验式 C₃H₄O₃。\n4. 实验式质量 = 3(12.01) + 4(1.008) + 3(16.00) = 88.06 g/mol。\n5. 分子式倍增因子 k = 176.12 / 88.06 = 2.00 → 分子式为 C₆H₈O₆（维生素 C / 抗坏血酸）。\n【干扰项排查】\n- A 错：C₃H₄O₃ 只是实验式（质量 88.06 g/mol），未乘以倍增因子 2。\n- B 错：错误地将 1.33 四舍五入为 2 且未匹配真实摩尔质量（30.03 g/mol）。\n- D 错：C₄H₆O₄ 的摩尔质量仅为 118.09 g/mol，且 C:H:O 比例不符。"
    },
    {
      "term": "Combustion Analysis of a Hydrocarbon",
      "translation": "碳氢化合物燃烧分析求实验式",
      "skill": "5.F",
      "rule": "n(C) = n(CO₂)，n(H) = 2 × n(H₂O)，切勿漏乘水的下标 2",
      "stem": "Complete combustion of a pure sample of a hydrocarbon (containing only C and H) produces 8.80 g of CO₂ (molar mass = 44.01 g/mol) and 4.50 g of H₂O (molar mass = 18.02 g/mol). What is the empirical formula of the hydrocarbon?",
      "clue": "produces 8.80 g of CO₂ (molar mass = 44.01 g/mol) and 4.50 g of H₂O",
      "coach": "由 8.80 g CO₂ 求出 C 的摩尔数，由 4.50 g H₂O 求出 H₂O 的摩尔数后务必乘以 2 得到 H 原子摩尔数，最后把 C : H 化为最简整数比。",
      "options": [
        "C₄H₅",
        "C₂H₅",
        "CH₃",
        "C₂H₃"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 由 CO₂ 求碳原子摩尔数：n(C) = n(CO₂) = 8.80 g / (44.01 g/mol) = 0.200 mol C。\n2. 由 H₂O 求氢原子摩尔数：n(H₂O) = 4.50 g / (18.02 g/mol) = 0.250 mol H₂O → n(H) = 2 × 0.250 = 0.500 mol H。\n3. 摩尔比 H : C = 0.500 / 0.200 = 2.50，即 C₁H₂.₅。\n4. 全体乘以 2 化为最简整数比，得实验式 C₂H₅。\n【干扰项排查】\n- A 错：忘记 1 mol H₂O 含 2 mol H，直接用 0.200 : 0.250 化简成了 C₄H₅（经典扣分陷阱）。\n- C 错：错误地将 2.50 四舍五入为 3。\n- D 错：把比值错算为 1.50（3/2）而非 2.50（5/2）。"
    },
    {
      "term": "Law of Definite Proportions & Oxide Formula",
      "translation": "定比定律与纯氧化物实验式判定",
      "skill": "6.D",
      "rule": "纯净物各元素质量百分组成恒定，不随样品总质量改变",
      "stem": "A pure binary oxide of copper is analyzed and found to contain 88.8% Cu and 11.2% O by mass (molar masses: Cu = 63.55 g/mol, O = 16.00 g/mol). Which of the following correctly identifies the empirical formula of this compound and predicts the composition of a 50.0 g sample of the same pure oxide?",
      "clue": "88.8% Cu and 11.2% O by mass",
      "coach": "先把 88.8 g Cu 与 11.2 g O 分别除以各自原子质量得出 Cu : O 摩尔比，再回忆定比定律：样品总质量变为 50.0 g 时，铜的质量百分比会变吗？",
      "options": [
        "Cu₂O; a 50.0 g sample will also contain 88.8% Cu by mass (44.4 g Cu).",
        "CuO; a 50.0 g sample will also contain 88.8% Cu by mass (44.4 g Cu).",
        "Cu₂O; a 50.0 g sample will contain 44.4% Cu by mass because the sample mass is halved.",
        "CuO₂; a 50.0 g sample will contain 5.60 g O because oxygen accounts for 11.2% of 50.0 g."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 求摩尔比（取 100.0 g 样品）：\n   n(Cu) = 88.8 / 63.55 = 1.397 mol\n   n(O) = 11.2 / 16.00 = 0.700 mol\n   Cu : O = 1.397 / 0.700 = 2.00 : 1 → 实验式为 Cu₂O（氧化亚铜）。\n2. 根据定比定律（Law of Definite Proportions），任意质量的纯净 Cu₂O 均含 88.8% Cu；因此在 50.0 g 样品中，铜的质量百分比仍是 88.8%，质量为 50.0 g × 0.888 = 44.4 g。\n【干扰项排查】\n- B 错：CuO 中铜的质量分数为 63.55 / (63.55 + 16.00) = 79.9%，而非 88.8%。\n- C 错：将“质量（g）”减半误当成“质量百分比（%）”减半，违背定比定律。\n- D 错：把 Cu 与 O 的摩尔比写反，错推导为 CuO₂。"
    }
  ],
  "chemistry:1.4": [
    {
      "term": "Gravimetric Purity of a Salt Mixture",
      "translation": "沉淀重量法测定盐混合物纯度",
      "skill": "5.F",
      "rule": "n(AgCl) → n(Cl⁻) → n(NaCl) → 乘 M(NaCl) 除以混合物总质量",
      "stem": "A 5.00 g impure mixture consisting of NaCl and an inert, chlorine-free impurity is dissolved in water and treated with excess AgNO₃(aq) to precipitate all Cl⁻ as AgCl(s). Based on the gravimetric data in the table above, what is the mass percent of NaCl in the original 5.00 g mixture?",
      "clue": "mass percent of NaCl in the original 5.00 g mixture",
      "table": {
        "columns": [
          "Quantity",
          "Value"
        ],
        "rows": [
          [
            "Mass of impure NaCl mixture",
            "5.00 g"
          ],
          [
            "Mass of dry AgCl(s) collected",
            "8.60 g"
          ],
          [
            "Molar mass of AgCl",
            "143.32 g/mol"
          ],
          [
            "Molar mass of NaCl",
            "58.44 g/mol"
          ]
        ]
      },
      "coach": "杂质不含氯，所以全部 AgCl 中的 Cl 都来自 NaCl（1 : 1 摩尔比）。先求 AgCl 摩尔数，再换算成完整的 NaCl 质量——小心别只算出 Cl 的质量！",
      "options": [
        "35.1%",
        "42.5%",
        "58.1%",
        "70.1%"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 计算沉淀 AgCl 的摩尔数：n(AgCl) = 8.60 g / (143.32 g/mol) = 0.0600 mol。\n2. 由氯离子守恒，1 mol NaCl 生成 1 mol AgCl，故 n(NaCl) = 0.0600 mol。\n3. 计算混合物中纯 NaCl 质量：m(NaCl) = 0.0600 mol × 58.44 g/mol = 3.51 g。\n4. 计算 NaCl 质量百分比：%NaCl = (3.51 g / 5.00 g) × 100% = 70.1%。\n【干扰项排查】\n- A 错：错误地将 70.1% 除以 2。\n- B 错：仅计算了氯元素本身的质量 0.0600 × 35.45 = 2.13 g，2.13 / 5.00 = 42.5% 是 %Cl 而非 %NaCl。\n- C 错：直接把样品质量与沉淀质量相除 5.00 / 8.60 = 58.1%，完全违背化学计量关系。"
    },
    {
      "term": "Identifying a Contaminant via Mass Percent",
      "translation": "由元素质量百分比偏移鉴别未知杂质",
      "skill": "6.B",
      "rule": "混合物 %E 高于主成分纯品 → 杂质自身的 %E 必更高",
      "stem": "Pure calcium carbonate, CaCO₃ (molar mass = 100.09 g/mol), contains 40.0% calcium by mass. Elemental analysis of a solid mixture containing CaCO₃ and one other pure compound reveals that the mixture contains 48.0% calcium by mass. Which of the following could be the second compound in the mixture?",
      "clue": "mixture contains 48.0% calcium by mass",
      "coach": "纯 CaCO₃ 含 40.0% Ca，但混合物含 48.0% Ca（更高！）。这说明混入的第二种化合物自身的钙质量分数必须大于 48.0%——逐个估算各选项的 40.08 / M 即可锁定！",
      "options": [
        "CaSO₄ (molar mass = 136.14 g/mol)",
        "CaO (molar mass = 56.08 g/mol)",
        "Ca(NO₃)₂ (molar mass = 164.09 g/mol)",
        "Na₂CO₃ (molar mass = 105.99 g/mol)"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n由于混合物的 %Ca（48.0%）高于纯 CaCO₃（40.0%），杂质化合物的 %Ca 必须高于 48.0%：\n- CaO：%Ca = (40.08 / 56.08) × 100% = 71.5% > 48.0%，与 CaCO₃ 混合可使整体 %Ca 升高到 48.0%。\n【干扰项排查】\n- A 错：CaSO₄ 仅含 40.08 / 136.14 = 29.4% Ca，混入只会把 %Ca 拉低到 40.0% 以下。\n- C 错：Ca(NO₃)₂ 仅含 40.08 / 164.09 = 24.4% Ca，同样会拉低 %Ca。\n- D 错：Na₂CO₃ 不含钙（0% Ca），混入后只会稀释钙含量。"
    },
    {
      "term": "Experimental Error in Hydrate Mixture Analysis",
      "translation": "水合物混合物热分析中的实验误差推断",
      "skill": "6.G",
      "rule": "固体飞溅 → 测得失重 Δm 虚高 → 误算更多蒸发 H₂O → 水合物纯度偏高",
      "stem": "A student heats a 4.00 g mixture of hydrated magnesium sulfate (MgSO₄·7H₂O) and inert, thermally stable sand (SiO₂) in a crucible to drive off all water of hydration and determine the mass percent of MgSO₄·7H₂O in the mixture. If a small amount of the solid mixture spatters out of the crucible during heating, how will the calculated mass percent of MgSO₄·7H₂O be affected?",
      "clue": "small amount of the solid mixture spatters out of the crucible",
      "coach": "写出实验计算链条：失重 Δm = 加热前总重 − 加热后剩余重 → 认为 Δm 全是蒸发的 H₂O → 反推水合物摩尔数。想想固体飞溅会让 Δm 变大还是变小？",
      "options": [
        "It will be too low, because less solid remains in the crucible after heating.",
        "It will be too low, because the spattered solid removes MgSO₄·7H₂O from the sample.",
        "It will be too high, because the lost solid mass is mistakenly attributed to evaporated water, inflating the calculated moles of hydrate.",
        "It will remain unaffected, because the spattered solid has the same ratio of hydrate to sand as the original mixture."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n本实验用“加热前后总质量差 Δm”代表蒸发的水的质量 m(H₂O)，再由 n(H₂O) ÷ 7 算出水合物摩尔数与纯度。若加热时部分固体飞溅出坩埚，最终称得的剩余固体偏轻，导致计算的 Δm 偏大；学生会把飞溅出去的固体质量误当成蒸发的水，从而高估 n(H₂O)、高估 MgSO₄·7H₂O 的质量与质量百分比。\n【干扰项排查】\n- A 错：陷入直觉陷阱——剩余质量变小恰好意味着“差值 Δm”变大，而非算出的纯度变小。\n- B 错：即使飞溅带走水合物，实验并不知道这部分损失不是水，反而把它全部折算成了 7 倍摩尔质量对应的大分子水合物，导致结果偏高而非偏低。\n- D 错：误差来源于质量损失机制被错归因于 H₂O 蒸发，并非取样比例问题。"
    }
  ],
  "chemistry:1.5": [
    {
      "term": "Transition-Metal Cation Configuration",
      "translation": "过渡金属阳离子基态电子排布",
      "skill": "3.B",
      "rule": "先写中性原子排布，再优先移去最高主能级 4s 电子，剩余扣 3d",
      "stem": "Which of the following is the correct ground-state electron configuration for the iron(III) ion, Fe³⁺ (atomic number Z = 26)?",
      "clue": "ground-state electron configuration for the iron(III) ion, Fe³⁺",
      "coach": "先写出中性 Fe（26 个电子）的排布 [Ar] 4s² 3d⁶，再思考 Fe³⁺ 失去 3 个电子时应该最先从哪一个主能级（n = 4 还是 n = 3）失去？",
      "options": [
        "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d³",
        "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁴",
        "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵",
        "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n中性铁原子（Z = 26）基态排布为 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶。形成 Fe³⁺ 需失去 3 个电子，过渡金属优先失去最高主能级（n = 4）的 2 个 4s 电子，再失去 1 个 3d 电子，得到 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵（恰好为半满 3d⁵）。\n【干扰项排查】\n- A 错：违背了“先失 4s”规则，错把 3 个电子全从 3d 扣除。\n- B 错：仅移除了 1 个 4s 电子而提前移除了 2 个 3d 电子，不是基态排布。\n- D 错：共有 26 个电子，是中性 Fe 原子而非 Fe³⁺ 离子。"
    },
    {
      "term": "Coulomb's Law for Core vs. Valence Electrons",
      "translation": "用库仑定律解释内层与价层电子束缚能差异",
      "skill": "4.A",
      "rule": "内层 1s 距离核近（r 小）且几乎无屏蔽（有效核电荷大）→ 库仑引力极强",
      "stem": "According to Coulomb's law, why does removing an electron from the 1s subshell of a sodium atom (Na, Z = 11) require dramatically more energy than removing the single electron from its 3s subshell?",
      "clue": "removing an electron from the 1s subshell of a sodium atom",
      "coach": "套用库仑定律 F ∝ q₁q₂ / r²，分别比较 1s 电子与 3s 电子的两个核心变量：距离原子核的远近（r）以及内层电子屏蔽后的有效核电荷（q₁）。",
      "options": [
        "The 1s electron is much closer to the nucleus and experiences minimal shielding, resulting in a much greater effective nuclear charge and stronger Coulombic attraction.",
        "The 1s subshell holds two electrons whereas the 3s subshell holds only one electron, doubling the repulsive force holding the 1s electron in place.",
        "The 3s electron is closer to the nucleus, so electron-electron repulsion pushes it out more easily.",
        "The 1s electron has a higher potential energy than the 3s electron, making it harder to ionize."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n在 Na（1s² 2s² 2p⁶ 3s¹）中，1s 电子位于最内层壳层（n = 1），距离原子核极近（r 极小）且没有内层电子屏蔽，感受接近 +11 的有效核电荷；而 3s 电子在 n = 3 壳层，距离远且被 10 个内层核心电子强烈屏蔽。按库仑定律 F ∝ q₁q₂ / r²，1s 电子受核引力远强于 3s 电子，故移走所需能量高出百倍以上。\n【干扰项排查】\n- B 错：同轨道电子间是排斥力而非“把电子拉住的力”，排斥力只会降低而非提高移走电子所需能量。\n- C 错：方向颠倒，3s 电子比 1s 电子离核远得多。\n- D 错：吸引越强的 1s 电子势能越低（越负），而非更高。"
    },
    {
      "term": "Identifying Ground vs. Excited State Configurations",
      "translation": "识别中性原子的基态与激发态电子排布",
      "skill": "3.B",
      "rule": "低能亚层尚未填满却已有电子占据更高能亚层 = 激发态",
      "stem": "Which of the following electron configurations represents a neutral atom in an excited state rather than its ground state?",
      "clue": "neutral atom in an excited state",
      "coach": "逐一检查四个选项是否严格按构造原理顺序（1s → 2s → 2p → 3s → 3p → 4s → 3d）把前一个亚层填满后再填下一个亚层！",
      "options": [
        "1s² 2s² 2p⁶ 3s² 3p³",
        "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d²",
        "1s² 2s² 2p⁴",
        "1s² 2s² 2p⁵ 3s¹"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1s² 2s² 2p⁵ 3s¹ 共含 10 个电子（中性 Ne 原子），但其 2p 亚层仅填了 5 个电子（未满 6 个）就有 1 个电子跃迁到了更高能级的 3s 亚层，属于典型的激发态（excited state）。\n【干扰项排查】\n- A 错：为磷原子 P（Z = 15）的标准基态电子排布。\n- B 错：为钛原子 Ti（Z = 22）的标准基态电子排布（4s 填满后再填 3d）。\n- C 错：为氧原子 O（Z = 8）的标准基态电子排布。"
    }
  ],
  "chemistry:1.6": [
    {
      "term": "Identifying Element and Subshell from Complete PES",
      "translation": "由完整光电子能谱识别元素与亚层",
      "skill": "4.A",
      "rule": "束缚能最高 = 1s，最低 = 最外层价亚层；总峰高相加 = 原子序数 Z",
      "stem": "The complete photoelectron spectrum (PES) of a neutral element is shown above, with binding energy decreasing from left to right. Peak X appears at 39.6 MJ/mol (relative height 2), Peak Y at 2.45 MJ/mol (relative height 2), and Peak Z at 1.40 MJ/mol (relative height 3). Which element is represented by this spectrum, and which subshell corresponds to Peak Z?",
      "clue": "binding energy decreasing from left to right",
      "figure": "chem-fig-pes",
      "coach": "横轴从左到右束缚能递减，所以最左侧最高能的 Peak X 是最靠近原子核的 1s²；顺着能量递减依次标出 Y 和 Z，再把三个峰高相加求总电子数！",
      "options": [
        "Oxygen (O); Peak Z represents the 1s subshell.",
        "Nitrogen (N); Peak Z represents the 2p subshell.",
        "Nitrogen (N); Peak Z represents the 1s subshell.",
        "Carbon (C); Peak Z represents the 2p subshell."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n横轴束缚能由左向右递减：\n- Peak X（39.6 MJ/mol，高 2）束缚能最高，对应最内层 1s²；\n- Peak Y（2.45 MJ/mol，高 2）跨越一个数量级进入 n = 2 壳层，对应 2s²；\n- Peak Z（1.40 MJ/mol，高 3）束缚能最低，对应最外层 2p³。\n总电子数 = 2 + 2 + 3 = 7，该中性元素为氮 N（1s² 2s² 2p³）。\n【干扰项排查】\n- A 错：氧共有 8 个电子（2p⁴，高 4），且 Peak Z 是最低束缚能亚层而非 1s。\n- C 错：虽然算对了总电子数为 7（N），却看反了横轴方向，把最右侧低能峰错认成 1s。\n- D 错：碳只有 6 个电子（1s² 2s² 2p²），其 2p 峰高应为 2 而非 3。"
    },
    {
      "term": "Comparing 1s Binding Energies Across Elements",
      "translation": "比较相邻元素 1s 光电子能谱峰位",
      "skill": "6.C",
      "rule": "内层 1s 峰位由核电荷 Z 决定：质子数越多，库仑吸引越强，束缚能越高",
      "stem": "How does the binding energy of the 1s peak in the photoelectron spectrum of oxygen (Z = 8) compare with the binding energy of the 1s peak of nitrogen (Z = 7, located at 39.6 MJ/mol), and why?",
      "clue": "binding energy of the 1s peak in the photoelectron spectrum of oxygen",
      "coach": "比较 O 与 N 的 1s 电子：它们都在同一最内层壳层（n = 1），核内质子数哪个更大？外层 2p 电子能有效屏蔽最内层的 1s 电子吗？",
      "options": [
        "Oxygen's 1s peak is at a lower binding energy, because oxygen has a smaller atomic radius.",
        "Oxygen's 1s peak is at the same binding energy (39.6 MJ/mol), because both elements have exactly two 1s electrons.",
        "Oxygen's 1s peak is at a higher binding energy, because oxygen's nucleus has more protons (Z = 8 vs. Z = 7), creating a stronger Coulombic attraction for its 1s electrons.",
        "Oxygen's 1s peak is at a lower binding energy, because extra electrons in the 2p subshell strongly shield the 1s electrons from the nucleus."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n氧原子核有 8 个质子，多于氮的 7 个质子。两者的 1s 电子均处于最内层（n = 1），不受内层屏蔽，因此根据库仑定律 F ∝ q₁q₂ / r²，氧的 1s 电子受到更强的核静电引力（且 1s 轨道更紧缩），移走所需束缚能更高（实测约 52.6 MJ/mol > 39.6 MJ/mol）。\n【干扰项排查】\n- A 错：半径更小意味着距离 r 更小，库仑引力更强，束缚能应更高而非更低。\n- B 错：经典误区——1s 电子数量相同并不代表核电荷相同，质子数增加会显著提高所有内层峰的束缚能。\n- D 错：位于外层的 2p 电子几乎不处于 1s 电子与原子核之间，无法有效屏蔽 1s 电子。"
    },
    {
      "term": "Connecting PES Table Data to Valence Electrons & Ion Charge",
      "translation": "由 PES 数据表推导元素及常见离子电荷",
      "skill": "1.A",
      "rule": "全部峰高相加得元素 Z；同一最高主壳层内所有峰高之和 = 价电子总数",
      "stem": "The table above lists the complete photoelectron spectroscopy (PES) peak data for a neutral ground-state atom of an unknown element Q. Based on these data, which of the following correctly identifies element Q and the charge of the monatomic ion it most commonly forms in ionic compounds?",
      "clue": "complete photoelectron spectroscopy (PES) peak data",
      "table": {
        "columns": [
          "Peak",
          "Binding Energy (MJ/mol)",
          "Relative Number of Electrons"
        ],
        "rows": [
          [
            "1",
            "208",
            "2"
          ],
          [
            "2",
            "18.7",
            "2"
          ],
          [
            "3",
            "13.5",
            "6"
          ],
          [
            "4",
            "1.95",
            "2"
          ],
          [
            "5",
            "1.01",
            "3"
          ]
        ]
      },
      "coach": "按束缚能从高到低依次写出五个峰对应的亚层（1s、2s、2p、3s、3p），把电子数相加确定元素 Q，并注意 n = 3 价层同时包含 Peak 4 和 Peak 5！",
      "options": [
        "Nitrogen (N); 3−",
        "Aluminum (Al); 3+",
        "Sulfur (S); 2−",
        "Phosphorus (P); 3−"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n由束缚能高到低对应排布为：1s²（208）、2s²（18.7）、2p⁶（13.5）、3s²（1.95）、3p³（1.01）。\n总电子数 = 2 + 2 + 6 + 2 + 3 = 15，对应磷元素 P。其最外层（n = 3）有 2 + 3 = 5 个价电子，在离子化合物中倾向获得 3 个电子填满 3p 亚层，形成 P³⁻ 离子（3− 价）。\n【干扰项排查】\n- A 错：N 仅有 3 个峰（共 7 个电子），而表中存在 n = 1、2、3 三个主壳层共 5 个峰。\n- B 错：误把最低束缚能峰 Peak 5 的高度“3”当成全部价电子数，忽略了同在 n = 3 壳层的 3s²（Peak 4）。\n- C 错：硫有 16 个电子，其 3p 峰相对高度应为 4 而非 3。"
    }
  ],
  "chemistry:1.7": [
    {
      "term": "Successive Ionization Energies & Valence Shell",
      "translation": "由逐级电离能断层判定价电子与元素",
      "skill": "6.B",
      "rule": "巨幅跳变出现在 \\(\\mathrm{IE}_k\\) 与 \\(\\mathrm{IE}_{k+1}\\) 之间 → 具有 k 个价电子",
      "stem": "The first five successive ionization energies (in kJ/mol) for a neutral Period 3 element X are shown in the table above. Based on these data, which of the following correctly identifies element X and provides the best justification?",
      "clue": "first five successive ionization energies (in kJ/mol) for a neutral Period 3 element X",
      "table": {
        "columns": [
          "Ionization Energy",
          "IE₁",
          "IE₂",
          "IE₃",
          "IE₄",
          "IE₅"
        ],
        "rows": [
          [
            "Value (kJ/mol)",
            "738",
            "1451",
            "7733",
            "10543",
            "13630"
          ]
        ]
      },
      "coach": "逐一观察相邻两级电离能的增幅倍数：IE₂/IE₁ 约 2 倍，IE₃/IE₂ 超过 5 倍！想想第 3 个电子才遇到内层核心壳层，说明最外层价电子有几个？",
      "options": [
        "Na, because IE₁ (738 kJ/mol) is the smallest ionization energy in the table.",
        "Mg, because the large jump from IE₂ to IE₃ indicates removal of an n = 2 core electron after 2 valence electrons.",
        "Al, because the huge jump occurs at IE₃, indicating X has 3 valence electrons.",
        "Si, because the ionization energies increase continuously through IE₅."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n观察逐级电离能变化：IE₂ / IE₁ = 1451 / 738 = 1.97，而 IE₃ / IE₂ = 7733 / 1451 = 5.33（净增 6282 kJ/mol），随后 IE₄ / IE₃ = 1.36。说明移走前 2 个价电子（3s²）相对容易，第 3 个电子必须从更靠近原子核且屏蔽更弱的 n = 2 内层核心壳层（2p⁶）中移走。因此 X 含 2 个价电子，为第 3 周期第 2 族元素镁（Mg）。\n【干扰项排查】\n- A 错：任何元素的 IE₁ 都是逐级电离能中最小的，不能据此判定 Na（Na 的大跳变在 IE₁→IE₂ 之间）。\n- C 错：经典“差一位”陷阱——跳变在 IE₃ 发生意味着第 3 个电子已是内层电子，价电子数为 2 而非 3。\n- D 错：所有元素的逐级电离能都单调递增，关键信息在于寻找“非连续的大跨度跳变”。"
    },
    {
      "term": "Ionization Energy Anomaly (O vs. N)",
      "translation": "氧与氮的第一电离能反常解释",
      "skill": "6.D",
      "rule": "O (2p⁴) 中一对电子共占同一 2p 轨道，产生额外排斥力，故 IE₁ 略低于 N (2p³)",
      "stem": "Although oxygen (Z = 8) has a greater nuclear charge than nitrogen (Z = 7), the first ionization energy of oxygen (1314 kJ/mol) is lower than that of nitrogen (1402 kJ/mol). Which of the following best explains this exception using atomic structure?",
      "clue": "first ionization energy of oxygen (1314 kJ/mol) is lower than that of nitrogen",
      "coach": "画出 N（2p³）与 O（2p⁴）的 2p 轨道盒状图！比较 O 的第 4 个 2p 电子与 N 的 3 个未成对 2p 电子在轨道排布上有什么本质区别？",
      "options": [
        "In oxygen, two electrons share the same 2p orbital, creating additional electron-electron repulsion that lowers the energy required to remove one of them.",
        "Oxygen's outermost electron is located in the n = 3 principal energy level, which is farther from the nucleus than nitrogen's 2p electrons.",
        "Oxygen has a larger atomic radius than nitrogen, so Coulombic attraction to the nucleus is weaker.",
        "Nitrogen has more core electrons than oxygen, which reduces shielding of its valence shell."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n氮的价层排布为 2s² 2p³，三个 2p 电子按洪特规则分占三个不同 2p 轨道；氧为 2s² 2p⁴，其中一个 2p 轨道被迫容纳一对电子。同轨道成对电子间的额外静电排斥抵消了核电荷 +1 带来的增量，使移走其中一个成对电子所需能量略低于移走 N 的未成对 2p 电子。\n【干扰项排查】\n- B 错：N 与 O 均为第 2 周期元素，最外层电子都在 n = 2（2p 亚层），不存在 n = 3 电子。\n- C 错：同周期从左到右有效核电荷增大，O 的原子半径小于 N，并非大于 N。\n- D 错：N 与 O 的内层电子均为 1s²（各 2 个），且核心电子越多屏蔽应越强而非越弱。"
    },
    {
      "term": "Isoelectronic Series Ionic Radii Ranking",
      "translation": "等电子体离子半径排序与库仑解释",
      "skill": "4.A",
      "rule": "等电子体（壳层与屏蔽相同）：质子数 Z 越多，对电子云拉得越紧，半径越小",
      "stem": "The ions O²⁻, F⁻, Na⁺, and Mg²⁺ are isoelectronic, each having the electron configuration 1s² 2s² 2p⁶. Which of the following ranks these four ions in order of INCREASING ionic radius (smallest to largest) with the correct justification?",
      "clue": "in order of INCREASING ionic radius (smallest to largest)",
      "coach": "四个离子完全等电子（各 10 个电子、2 个壳层）。先查各自质子数（O=8, F=9, Na=11, Mg=12），想想质子数最多的离子会把 10 电子云拉得更紧还是推得更松？并确认顺序是从小到大！",
      "options": [
        "O²⁻ < F⁻ < Na⁺ < Mg²⁺, because fewer protons create less repulsion inside the nucleus.",
        "Na⁺ < Mg²⁺ < F⁻ < O²⁻, because Group 1 metals always have the smallest ions.",
        "O²⁻ < F⁻ < Na⁺ < Mg²⁺, because cations have more electron shells than anions.",
        "Mg²⁺ < Na⁺ < F⁻ < O²⁻, because with identical shielding, more protons pull the n = 2 electrons closer via Coulombic attraction."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\nO²⁻（8 p⁺）、F⁻（9 p⁺）、Na⁺（11 p⁺）与 Mg²⁺（12 p⁺）均含 10 个电子（1s² 2s² 2p⁶），电子壳层数与屏蔽效应完全一致。依据库仑定律，核内质子数越多，对同一套外层电子云的静电吸引越强，离子半径收缩得越小。因此半径由小到大（increasing）为：Mg²⁺ < Na⁺ < F⁻ < O²⁻。\n【干扰项排查】\n- A 错：排序完全颠倒，且半径大小取决于核-电子吸引而非核内质子排斥。\n- B 错：Mg²⁺（12 质子）比 Na⁺（11 质子）核电荷更高，因此 Mg²⁺ 小于 Na⁺。\n- C 错：排序颠倒，且这四个等电子体离子恰好都只有 2 个电子壳层，并非阳离子壳层更多。"
    }
  ],
  "chemistry:1.8": [
    {
      "term": "Periodic Analogy for Ionic Formulas",
      "translation": "同主族类比推导未知离子化合物化学式",
      "skill": "4.A",
      "rule": "同主族价电子数与离子电荷相同；务必反向验算总电荷 = 0",
      "stem": "Aluminum reacts with oxygen to form the ionic compound Al₂O₃. Element M is located directly below aluminum in Group 13, and element X is located directly below oxygen in Group 16. What is the most likely chemical formula of the ionic compound formed between M and X, and why?",
      "clue": "directly below aluminum in Group 13, and element X is located directly below oxygen in Group 16",
      "coach": "M 与 Al 同在 13 族，X 与 O 同在 16 族，先确定 M 和 X 各自形成的离子电荷，再校验哪个选项满足“阳离子总正电荷 + 阴离子总负电荷 = 0”！",
      "options": [
        "MX, because M and X are in the same period and transfer one electron.",
        "M₃X₂, because M has 3 valence electrons and X gains 2 electrons.",
        "M₂X₃, because Group 13 M forms M³⁺ and Group 16 X forms X²⁻ to achieve charge neutrality.",
        "MX₂, because heavier Group 13 elements only lose two valence electrons."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n同主族元素具有相同的价电子数：第 13 族元素 M 有 3 个价电子，失去 3 个电子形成 M³⁺；第 16 族元素 X 有 6 个价电子，获得 2 个电子形成 X²⁻。为满足电中性：2(+3) + 3(−2) = 0，因此化合物化学式为 M₂X₃（与 Al₂O₃ 类似）。\n【干扰项排查】\n- A 错：MX 对应 +1/−1 或 +2/−2 价组合，而 M³⁺ 与 X²⁻ 按 1:1 结合带净电荷 +1。\n- B 错：经典的交叉下标写反陷阱——M₃X₂ 的净电荷为 3(+3) + 2(−2) = +5，不呈电中性。\n- D 错：位于 Al 正下方的 Ga（第 13 族）典型离子仍是 +3 价，与 X²⁻ 结合也不可能得到 MX₂。"
    },
    {
      "term": "Periodic Trend in Alkali Metal Reactivity",
      "translation": "碱金属反应活性沿主族变化的微观解释",
      "skill": "6.D",
      "rule": "同族金属向下：主壳层 n 增大 → 价电子更远、屏蔽更强 → IE₁ 更低 → 更易失电子",
      "stem": "Potassium (K) reacts much more vigorously with chlorine gas (Cl₂) to form KCl than sodium (Na) reacts with Cl₂ to form NaCl. Which of the following best explains this trend in alkali metal reactivity?",
      "clue": "reacts much more vigorously with chlorine gas",
      "coach": "Na 与 K 与 Cl₂ 反应时都是失去各自唯一的价电子形成 +1 价阳离子。比较 Na（3s¹）与 K（4s¹）的价电子所处壳层、屏蔽与电离能差异！",
      "options": [
        "Potassium's valence electron is in a higher principal energy level (4s vs. 3s), farther from the nucleus and more shielded by core electrons, so it requires less energy to remove.",
        "Potassium has more valence electrons than sodium, allowing it to transfer electrons more rapidly to chlorine.",
        "Potassium has a greater nuclear charge than sodium, which pushes its valence electron away from the nucleus.",
        "Potassium has a smaller atomic radius than sodium, increasing its collision frequency with Cl₂."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n碱金属与 Cl₂ 反应需要失去最外层 1 个价电子。K 的价电子位于 n = 4 壳层（4s¹），比 Na 的 n = 3 壳层（3s¹）离核更远，且受更多内层电子（18 个 vs 10 个）屏蔽；根据库仑定律，K 的价电子受核引力更弱、第一电离能更低，因而更易失去电子发生剧烈反应。\n【干扰项排查】\n- B 错：Na 与 K 同为第 1 族元素，都只有 1 个价电子，并非 K 价电子更多。\n- C 错：原子核带正电、电子带负电，质子对电子永远是吸引力而非排斥力。\n- D 错：K 的电子壳层数多于 Na，其原子半径明显大于 Na 而非小于 Na。"
    },
    {
      "term": "Deducing Valence Configuration & Nitride Formula",
      "translation": "由已知离子式反推价电子排布与氮化物化学式",
      "skill": "5.B",
      "rule": "由 EO 和 ECl₂ 锁定 E²⁺（第 2 族 ns²），再与 N³⁻ 按电中性配出 E₃N₂",
      "stem": "A main-group metallic element E forms the ionic compounds shown in the table above. Which of the following correctly gives the valence electron configuration of a neutral atom of E and the formula of the ionic compound E forms with nitrogen (N)?",
      "clue": "valence electron configuration of a neutral atom of E and the formula",
      "table": {
        "columns": [
          "Reacting Nonmetal",
          "Formula of Ionic Compound with E"
        ],
        "rows": [
          [
            "Oxygen (O)",
            "EO"
          ],
          [
            "Chlorine (Cl)",
            "ECl₂"
          ],
          [
            "Nitrogen (N)",
            "?"
          ]
        ]
      },
      "coach": "先由 O²⁻（在 EO 中）和 Cl⁻（在 ECl₂ 中）反推出 E 的离子电荷与所在主族；再查氮（第 15 族）形成的阴离子电荷，用电荷归零法配出 E 与 N 的化学式！",
      "options": [
        "ns¹; E₃N",
        "ns²; E₃N₂",
        "ns²; E₂N₃",
        "ns²np¹; EN"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 在 EO（O 为 2−）与 ECl₂（Cl 为 1−）中，E 均呈 +2 价（E²⁺），说明主族金属 E 位于第 2 族（碱土金属），中性原子有 2 个价电子，价层排布为 ns²。\n2. 氮（N）位于第 15 族（5 个价电子），在离子化合物中形成氮离子 N³⁻。\n3. 令 E²⁺ 与 N³⁻ 电荷归零：3(+2) + 2(−3) = 0，故氮化物化学式为 E₃N₂。\n【干扰项排查】\n- A 错：ns¹（第 1 族）形成 E⁺，对应的氧化物应为 E₂O、氯化物应为 ECl。\n- C 错：将 E²⁺ 与 N³⁻ 的下标交叉写反，E₂N₃ 净电荷为 2(+2) + 3(−3) = −5 ≠ 0。\n- D 错：ns²np¹（第 13 族）形成 E³⁺，其氯化物应为 ECl₃ 而非 ECl₂。"
    }
  ],
  "chemistry:2.1": [
    {
      "term": "Bond Polarity and Partial Charges",
      "translation": "键极性排序与部分电荷判定",
      "skill": "1.A",
      "rule": "ΔEN 越大键极性越强，电负性更高原子带 δ− 电荷（Larger ΔEN yields a more polar bond with δ− on the higher-EN atom）。",
      "stem": "Using the Pauling electronegativity values in the table above, which of the following single covalent bonds has the greatest bond polarity, and which atom in that bond carries the partial negative charge (δ−)?",
      "clue": "greatest bond polarity",
      "table": {
        "columns": [
          "Element",
          "H",
          "C",
          "N",
          "O",
          "F"
        ],
        "rows": [
          [
            "Electronegativity",
            "2.2",
            "2.6",
            "3.0",
            "3.4",
            "4.0"
          ]
        ]
      },
      "coach": "审题抓手：先根据表格逐一计算四个选项中化学键的电负性差 ΔEN = |EN₁ − EN₂|，找出 ΔEN 最大的一组，再确认该键中 EN 更大的原子获得 δ− 部分电荷。",
      "options": [
        "C–O, with C carrying the δ− charge",
        "O–F, with F carrying the δ− charge",
        "H–F, with F carrying the δ− charge",
        "C–F, with C carrying the δ− charge"
      ],
      "correct": 2,
      "explanation": "逐项计算电负性差 ΔEN：H–F 的 ΔEN = |4.0 − 2.2| = 1.8（最大），且 F 的电负性（4.0）高于 H（2.2），因此共用电子对强烈偏向 F，使 F 带 δ−、H 带 δ+，故 C 正确。A 错：C–O 的 ΔEN = |3.4 − 2.6| = 0.8 较小，且带 δ− 的应是电负性更高的 O 而非 C；B 错：O–F 的 ΔEN = |4.0 − 3.4| = 0.6，虽然 F 带 δ− 但极性远小于 H–F；D 错：C–F 的 ΔEN = |4.0 − 2.6| = 1.4 小于 H–F，且带 δ− 的应是 F 而非 C。"
    },
    {
      "term": "Bonding Continuum and Macroscopic Properties",
      "translation": "化学键连续谱与宏观性质判别",
      "skill": "4.C",
      "rule": "边界化合物不可单凭“金属+非金属”下结论，低熔点且熔融不导电表明共价键占主导（Empirical melting point and molten conductivity distinguish covalent vs. ionic character）。",
      "stem": "Both Compound X and Compound Y are binary chloride compounds formed from a metal and chlorine. Based on the experimental data in the table above, which statement best classifies the predominant bonding in Compound X and Compound Y?",
      "clue": "experimental data in the table above",
      "table": {
        "columns": [
          "Compound",
          "Melting Point (°C)",
          "Electrical Conductivity (Solid)",
          "Electrical Conductivity (Molten)"
        ],
        "rows": [
          [
            "Compound X",
            "192",
            "Negligible",
            "Very low"
          ],
          [
            "Compound Y",
            "801",
            "Negligible",
            "High"
          ]
        ]
      },
      "coach": "审题抓手：尽管题干提示 X 和 Y 都是金属氯化物，但不要直接全选离子键！重点对比熔点（192 °C vs 801 °C）与熔融态导电性（Very low vs High），利用化学键连续谱判断各自的主导键型。",
      "options": [
        "Compound X has predominantly polar covalent bonding, whereas Compound Y has predominantly ionic bonding.",
        "Both Compound X and Compound Y have predominantly ionic bonding because both contain a metal and a nonmetal.",
        "Compound X has predominantly metallic bonding, whereas Compound Y has predominantly polar covalent bonding.",
        "Compound X has predominantly ionic bonding, whereas Compound Y has predominantly nonpolar covalent bonding."
      ],
      "correct": 0,
      "explanation": "Compound X 熔点较低（192 °C，如无水 AlCl₃）且熔融态导电性极低，说明液态下几乎不存在自由移动的离子，而是以中性分子形式存在，因此以极性共价键为主；Compound Y 熔点很高（801 °C，如 NaCl），固态不导电而熔融态强导电，符合三维离子晶格在熔化后释放自由移动离子的典型离子化合物特征，故 A 正确。B 错：陷入“金属+非金属必为离子键”的绝对化陷阱，忽视了实验数据；C 错：金属晶体在固态即可强导电，而 X 固态与熔融态导电性均极低；D 错：把 X 与 Y 的键型结论完全颠倒。"
    },
    {
      "term": "Coulombic Justification of Bond Polarity",
      "translation": "键极性差异的库仑定律微观解释",
      "skill": "6.D",
      "rule": "同主族元素比较电负性，用电子层数与原子半径 r 结合库仑引力解释（Fewer occupied shells → smaller r → stronger nuclear attraction for bonding electrons）。",
      "stem": "The O–H bond in H₂O is significantly more polar than the S–H bond in H₂S. Which of the following provides the best atomic-level justification for this difference?",
      "clue": "best atomic-level justification",
      "coach": "审题抓手：O（第 2 周期）与 S（第 3 周期）位于同一主族（Group 16）。思考为什么 O 的电负性大于 S：先排除事实错误（质子数）和非因果表述（仅说周期表位置），锁定“电子层数/半径 r → 库仑引力 → 电负性”。",
      "options": [
        "Oxygen has a greater number of protons than sulfur, giving oxygen a stronger attraction for shared electrons.",
        "Oxygen is located above sulfur on the periodic table, which automatically makes its covalent bonds more polar.",
        "Sulfur has more valence electrons than oxygen, creating greater electron-electron repulsion that weakens the S–H dipole.",
        "Oxygen has fewer occupied electron shells and a smaller atomic radius than sulfur, so its nucleus exerts a stronger Coulombic attraction on the shared bonding electrons."
      ],
      "correct": 3,
      "explanation": "O（1s² 2s² 2p⁴）与 S（[Ne] 3s² 3p⁴）同属第 16 族（价电子数均为 6），但 O 的已占电子层数更少、原子半径 r 更小、内层屏蔽更弱，根据库仑定律 F ∝ q₁q₂/r²，O 核对成键电子对的吸引力显著强于 S，从而具有更高的电负性，使 O–H 键的 ΔEN 更大、极性更强，故 D 正确。A 错：事实错误，O 仅有 8 个质子而 S 有 16 个质子；B 错：仅复述周期表位置而不给原子结构与库仑力机制，不符合 AP 评分标准；C 错：O 与 S 同族，均拥有 6 个价电子，并非 S 价电子更多。"
    }
  ],
  "chemistry:2.2": [
    {
      "term": "Comparing Diatomic Potential Energy Curves",
      "translation": "双原子分子势能曲线对比判别",
      "skill": "2.D",
      "rule": "最低点更靠左且势能阱更深 → 键长更短、键能更大（Shorter r₀ and deeper well indicate higher bond order and/or smaller atoms）。",
      "stem": "The graph above shows the potential energy as a function of internuclear distance for two diatomic molecules, X₂ (bond length 110 pm) and Y₂ (bond length 199 pm). Which pair of molecules is best represented by X₂ and Y₂, respectively?",
      "clue": "bond length 110 pm",
      "figure": "chem-fig-potential-well",
      "coach": "审题抓手：观察图中实线 X₂ 与虚线 Y₂ 的最低点位置：X₂ 谷底更靠左（110 pm）且明显更深（键能大得多），Y₂ 谷底更靠右（199 pm）且更浅（键能小得多）。逐项对比各选项分子的键级与原子周期数。",
      "options": [
        "X₂ = Cl₂ and Y₂ = N₂, because Cl₂ has a greater molar mass and therefore a deeper potential energy well.",
        "X₂ = N₂ and Y₂ = Cl₂, because N₂ has a triple bond between smaller Period 2 atoms whereas Cl₂ has a single bond between larger Period 3 atoms.",
        "X₂ = I₂ and Y₂ = F₂, because I₂ has more electrons and forms a shorter, stronger covalent bond than F₂.",
        "X₂ = Cl₂ and Y₂ = O₂, because single bonds are shorter and stronger than double bonds."
      ],
      "correct": 1,
      "explanation": "由图可见，X₂ 的平衡键长（110 pm）显著短于 Y₂（199 pm），且 X₂ 的势能阱深得多（键能更大）。N₂ 分子为 N≡N 三键且 N 位于第 2 周期（原子半径小），因此键长短（110 pm）、键能极大（945 kJ/mol）；Cl₂ 为 Cl–Cl 单键且 Cl 位于第 3 周期（原子半径大），因此键长长（199 pm）、键能较小（243 kJ/mol），故 B 正确。A 错：把 X₂ 与 Y₂ 颠倒，且摩尔质量不决定共价键能；C 错：I 位于第 5 周期、原子半径远大于 F，I₂ 键长远长于 F₂；D 错：单键比双键更长、更弱，而非更短更强。"
    },
    {
      "term": "Repulsion Region of the Morse Curve",
      "translation": "势能曲线过近压缩区受力分析",
      "skill": "3.A",
      "rule": "当 r < r₀ 时，核间排斥力与电子云斥力压倒引力，导致势能急剧飙升为正值（At r < r₀, internuclear repulsion dominates and PE spikes steeply）。",
      "stem": "Consider a diatomic H₂ molecule whose equilibrium bond length is 74 pm. What happens to the potential energy and dominant electrostatic forces if the two H nuclei are forced to an internuclear distance of 35 pm?",
      "clue": "internuclear distance of 35 pm",
      "coach": "审题抓手：比较 35 pm 与平衡键长 r₀ = 74 pm 的关系：35 pm < 74 pm，处于势能曲线谷底左侧的陡峭上升区。思考此时正电原子核之间距离极近会发生什么静电作用。",
      "options": [
        "Potential energy becomes more negative because the nuclei get closer to the shared electrons.",
        "Potential energy remains constant at its minimum value because the covalent bond is still intact.",
        "Potential energy drops to zero because attractive and repulsive forces completely cancel out.",
        "Potential energy increases steeply to a large positive value because electrostatic repulsions between the two positively charged nuclei dominate over attractions."
      ],
      "correct": 3,
      "explanation": "当两氢原子核被压缩至 35 pm（远小于平衡键长 74 pm）时，两个带正电的原子核距离过近，核-核静电斥力（以及重叠电子云间斥力）迅速压倒核-电子引力，使体系高度不稳定、势能急剧跃升至很高的正值，故 D 正确。A 错：核-电子引力主导仅发生在 r > r₀ 的靠近阶段，小于 r₀ 后斥力急剧反超；B 错：势能仅在 r = 74 pm 处处于极小值，偏离后不会保持恒定；C 错：PE = 0 对应两原子无限远分离（r → ∞），而引力与斥力平衡发生于势能最低点（PE < 0）。"
    },
    {
      "term": "Atomic Radius Effect on Bond Length and Energy",
      "translation": "原子半径对氢卤化物键长与键能的影响",
      "skill": "4.C",
      "rule": "同键级共价键中，原子电子层数越多、半径越大，r₀ 越长、库仑引力越弱、键能越小（More shells → larger r → weaker Coulombic attraction → lower BE）。",
      "stem": "The table above lists the experimental bond lengths and bond dissociation energies for three hydrogen halides. Which statement best explains the trend observed from HCl to HI?",
      "clue": "trend observed from HCl to HI",
      "table": {
        "columns": [
          "Molecule",
          "Bond Length r₀ (pm)",
          "Bond Energy (kJ/mol)"
        ],
        "rows": [
          [
            "HCl",
            "127",
            "431"
          ],
          [
            "HBr",
            "141",
            "366"
          ],
          [
            "HI",
            "161",
            "299"
          ]
        ]
      },
      "coach": "审题抓手：三者均为单键（键级相同），且均与 H 成键，唯一变量是卤素原子沿第 17 族从 Cl → Br → I 向下变化。思考电子层数与原子半径如何通过库仑定律同时改变键长和键能。",
      "options": [
        "From Cl to I, the halogen atom has more occupied electron shells and a larger atomic radius, increasing internuclear distance and weakening Coulombic attraction to the bonding electrons.",
        "From Cl to I, the bond order decreases from a triple bond in HCl to a single bond in HI, making the HI bond longer and weaker.",
        "From Cl to I, the nuclear charge decreases, reducing the electrostatic attraction between the halogen nucleus and the hydrogen electron.",
        "From Cl to I, London dispersion forces inside the covalent bond weaken, lowering the energy needed to break the H–X bond."
      ],
      "correct": 0,
      "explanation": "从 Cl（第 3 周期）到 Br（第 4 周期）再到 I（第 5 周期），卤素原子占据的电子层数依次增加、原子半径不断增大，导致 H–X 核间距 r₀ 从 127 pm 增至 161 pm；根据库仑定律，距离增大削弱了原子核与共享成键电子对之间的静电引力，故键能由 431 kJ/mol 依次降至 299 kJ/mol，A 正确。B 错：HCl、HBr、HI 均为单键（键级皆为 1）；C 错：核电荷数 Z 沿主族向下增大（Cl=17, Br=35, I=53），并非减小；D 错：色散力（LDF）是分子间作用力（IMF），而键解离能断裂的是分子内共价键。"
    }
  ],
  "chemistry:2.3": [
    {
      "term": "Coulombic Comparison of Melting Points",
      "translation": "基于库仑定律的离子晶体熔点比较",
      "skill": "4.C",
      "rule": "比较离子晶体熔点时先比离子电荷乘积 |q₊·q₋|，电荷相同再比核间距 r₊ + r₋（Charge product dominates first; internuclear distance second）。",
      "stem": "Based on the data in the table above, which statement best explains why CaO has a much higher melting point than NaF even though CaO has a slightly larger internuclear distance?",
      "clue": "slightly larger internuclear distance",
      "table": {
        "columns": [
          "Compound",
          "Ions Present",
          "Internuclear Distance r₀ (pm)",
          "Melting Point (°C)"
        ],
        "rows": [
          [
            "NaCl",
            "Na⁺, Cl⁻",
            "283",
            "801"
          ],
          [
            "NaF",
            "Na⁺, F⁻",
            "235",
            "993"
          ],
          [
            "CaO",
            "Ca²⁺, O²⁻",
            "240",
            "2572"
          ],
          [
            "MgO",
            "Mg²⁺, O²⁻",
            "212",
            "2852"
          ]
        ]
      },
      "coach": "审题抓手：聚焦表中的 NaF（r₀ = 235 pm, mp 993 °C）和 CaO（r₀ = 240 pm, mp 2572 °C）。二者核间距非常接近，甚至 CaO 略长，因此必须对比库仑定律的分子——离子电荷乘积 |q₊·q₋|！",
      "options": [
        "Ca²⁺ and O²⁻ carry larger ionic charges (+2 and −2) than Na⁺ and F⁻ (+1 and −1), resulting in much stronger Coulombic attractions in the CaO lattice.",
        "CaO has a higher molar mass than NaF, which produces much stronger London dispersion forces between CaO molecules.",
        "F⁻ is more electronegative than O²⁻, which weakens the ionic bonding inside solid NaF relative to CaO.",
        "CaO forms a covalent network solid rather than an ionic solid, whereas NaF consists of discrete polar molecules."
      ],
      "correct": 0,
      "explanation": "根据库仑定律 E_lattice ∝ |q₊·q₋| / r，CaO 中离子为 Ca²⁺ 与 O²⁻（|q₊·q₋| = 4），而 NaF 中为 Na⁺ 与 F⁻（|q₊·q₋| = 1）。尽管 CaO 的核间距（240 pm）略大于 NaF（235 pm），4 倍的电荷乘积使 CaO 晶格内的静电引力与晶格能远强于 NaF，因此熔点高达 2572 °C（对比 NaF 的 993 °C），故 A 正确。B 错：离子固体不含分立分子，熔化克服的是离子静电引力而非色散力（LDF）；C 错：电负性高低本身不会“削弱”NaF 的离子键，决定晶格能的是电荷与核间距；D 错：CaO 与 NaF 均为典型离子晶体，既非共价网状固体也非分子固体。"
    },
    {
      "term": "Particulate Representation of an Ionic Solid",
      "translation": "离子固体微粒模型三要素判别",
      "skill": "3.C",
      "rule": "MgF₂ 微粒图须同时满足 1:2 计量比、正负离子交替排列，以及等电子体中质子数多的 Mg²⁺ 半径小于 F⁻（Stoichiometry, alternating charges, and smaller Mg²⁺ than F⁻）。",
      "stem": "A student draws a particulate representation of solid magnesium fluoride, MgF₂(s), using differently sized shaded spheres for Mg²⁺ and F⁻ ions. Which set of features must the diagram display to be chemically accurate?",
      "clue": "solid magnesium fluoride, MgF₂(s)",
      "coach": "审题抓手：检验三个硬指标：① 化学式 MgF₂ 决定离子数量比；② 固体晶格内离子如何排布；③ Mg²⁺（12 质子、10 电子）与 F⁻（9 质子、10 电子）为等电子体，谁的半径更小？",
      "options": [
        "Equal numbers of Mg²⁺ and F⁻ spheres paired into isolated neutral molecules, with Mg²⁺ larger than F⁻.",
        "Twice as many Mg²⁺ spheres as F⁻ spheres in an alternating lattice, with Mg²⁺ smaller than F⁻.",
        "Twice as many F⁻ spheres as Mg²⁺ spheres arranged so opposite charges are adjacent, with Mg²⁺ drawn smaller than F⁻.",
        "Twice as many F⁻ spheres as Mg²⁺ spheres arranged in separate layers of pure Mg²⁺ and pure F⁻, with Mg²⁺ larger than F⁻."
      ],
      "correct": 2,
      "explanation": "MgF₂ 的化学计量比为 1 个 Mg²⁺ 配 2 个 F⁻（即 F⁻ 数量是 Mg²⁺ 的两倍），且固体中不存在分立分子，正负离子须以异种电荷相邻的方式构成晶格以最大化静电引力。此外，Mg²⁺ 与 F⁻ 均具有 10 个电子（1s² 2s² 2p⁶），但 Mg²⁺ 拥有 12 个质子而 F⁻ 只有 9 个质子，更强的核引力把 Mg²⁺ 的电子云拉得更紧，故 Mg²⁺ 半径（72 pm）显著小于 F⁻（133 pm），C 正确。A 错：离子固体无分立分子、数量比应为 1:2 且 Mg²⁺ 更小；B 错：把离子比例写反为 2 个 Mg²⁺ 配 1 个 F⁻；D 错：同种离子成纯层聚集会产生极大静电排斥且 Mg²⁺ 尺寸判断错误。"
    },
    {
      "term": "Ionic Brittleness and State-Dependent Conductivity",
      "translation": "离子晶体的脆性与导电机制",
      "skill": "1.A",
      "rule": "固体离子被锁死不导电且受力错位同电相斥而碎裂；熔融或水溶释放自由移动离子而导电（Mobile ions conduct in molten/aqueous states; shifted planes align like charges）。",
      "stem": "Solid potassium chloride, KCl(s), shatters when struck with a hammer and does not conduct electricity, whereas molten KCl(l) conducts electricity readily. Which explanation accurately accounts for both observations?",
      "clue": "shatters when struck with a hammer",
      "coach": "审题抓手：分别抓住两个现象的微粒本质——① 受敲击碎裂（脆性）源于晶面移位后的静电斥力；② 熔融态导电源于离子脱离晶格后的自由移动（警惕“自由电子”干扰项！）。",
      "options": [
        "Striking KCl(s) breaks covalent bonds between K and Cl atoms, and melting releases delocalized valence electrons that carry electric current.",
        "Striking KCl(s) shifts lattice planes so like-charged ions align and repel each other, and melting frees K⁺ and Cl⁻ ions to move and carry electric charge.",
        "Striking KCl(s) compresses the K⁺ cations into smaller spheres, and melting allows neutral KCl molecules to migrate toward the electrodes.",
        "Solid KCl(s) lacks ions until it is heated to its melting point, at which point K and Cl atoms ionize and begin conducting electricity."
      ],
      "correct": 1,
      "explanation": "当 KCl(s) 受到外力敲击时，晶格中离子层发生相对滑移，导致 K⁺ 与 K⁺、Cl⁻ 与 Cl⁻ 同种电荷对齐，强烈静电排斥使晶体沿晶面碎裂（脆性）；固态下离子被固定在晶格格点无法自由迁移，故不导电，但熔融态 KCl(l) 破坏了刚性晶格，使 K⁺ 与 Cl⁻ 离子能自由移动并传导电流，故 B 正确。A 错：KCl 是离子晶体不含共价键，且熔融态靠自由离子而非离域电子导电；C 错：中性分子不带电无法导电，且 KCl 中不存在中性分子；D 错：KCl 在固态时就完全由 K⁺ 和 Cl⁻ 离子构成，只是无法自由移动。"
    }
  ],
  "chemistry:2.4": [
    {
      "term": "Classifying Alloys Using Atomic Radii",
      "translation": "依据原子半径判别合金类型与性质",
      "skill": "2.C",
      "rule": "溶质原子半径远小于宿主金属 → 间隙合金，嵌入空隙阻碍晶面滑移，更硬、更刚性、延展性降低（r_solute << r_host → interstitial alloy, more rigid and less malleable）。",
      "stem": "Using the atomic radii in the table above, which pair of elements is most likely to form an interstitial alloy, and how do its mechanical properties compare to those of the pure host metal?",
      "clue": "form an interstitial alloy",
      "table": {
        "columns": [
          "Element",
          "Atomic Radius (pm)"
        ],
        "rows": [
          [
            "C",
            "77"
          ],
          [
            "Fe",
            "126"
          ],
          [
            "Cr",
            "128"
          ],
          [
            "Cu",
            "128"
          ],
          [
            "Zn",
            "134"
          ]
        ]
      },
      "coach": "审题抓手：先看表格找出原子半径差距最悬殊的一对“大金属 + 小原子”组合（用于形成间隙合金），再判断小原子填入空隙对金属晶层滑移及延展性、刚性的影响。",
      "options": [
        "Cu and Zn, forming an alloy that is much softer and more malleable than pure Cu.",
        "Fe and Cr, forming an alloy that is far less malleable because Cr atoms fit into the tiny spaces between Fe atoms.",
        "Fe and C, forming an alloy that is more malleable and less rigid than pure Fe because C atoms lubricate sliding layers.",
        "Fe and C, forming an alloy that is more rigid and less malleable than pure Fe because small C atoms occupy interstitial spaces and restrict layer sliding."
      ],
      "correct": 3,
      "explanation": "由表可见，C 的原子半径（77 pm）远小于 Fe（126 pm），二者尺寸相差悬殊，C 原子可嵌入 Fe 晶格空隙中形成间隙合金（碳钢）。间隙 C 原子阻碍 Fe 阳离子层在外力下彼此滑移，使合金比纯铁刚性更强、更坚硬、延展性更低，故 D 正确。A 错：Cu（128 pm）与 Zn（134 pm）半径相近，形成置换合金（黄铜）而非间隙合金；B 错：Fe（126 pm）与 Cr（128 pm）半径几乎相同，形成的是置换合金，Cr 无法塞入微小间隙；C 错：间隙 C 原子阻碍而非“润滑”晶层滑移，故延展性降低、刚性增强。"
    },
    {
      "term": "Malleability of Metals vs. Brittleness of Ionic Solids",
      "translation": "金属延展性与离子晶体脆性的微粒对比",
      "skill": "4.C",
      "rule": "金属阳离子层滑移时离域电子海维持无方向性吸引（延展），离子晶体滑移时同种电荷对齐排斥（碎裂）。",
      "stem": "When struck forcefully with a hammer, a sample of pure copper, Cu(s), flattens into a thin sheet, whereas a crystal of NaCl(s) shatters into smaller fragments. Which atomic-level explanation best accounts for this difference?",
      "clue": "flattens into a thin sheet",
      "coach": "审题抓手：这是一道经典的微粒结构解释宏观性质对比题。逐项验证哪个选项同时正确描述了 Cu(s) 的离域电子海机制与 NaCl(s) 晶层错位后的同电排斥机制。",
      "options": [
        "Cu(s) contains weaker intermolecular forces than NaCl(s), allowing copper molecules to bend easily without breaking.",
        "In Cu(s), delocalized valence electrons maintain nondirectional electrostatic attractions as metal cation layers slide, whereas shifting layers in NaCl(s) aligns like-charged ions that strongly repel each other.",
        "In Cu(s), copper atoms are neutral spheres with no electrostatic interactions, whereas NaCl(s) contains rigid directional covalent bonds that snap under stress.",
        "Cu(s) is an interstitial alloy whose empty spaces absorb impact, whereas NaCl(s) has no empty space between its ions."
      ],
      "correct": 1,
      "explanation": "纯铜 Cu(s) 由 Cu 阳离子和离域价电子海通过无方向性金属键结合，受力时阳离子层可以相对滑移且仍被流动电子海维系，故能压成薄片（具延展性）；而 NaCl(s) 为正负离子交替的晶格，受力滑移会使 Na⁺ 对 Na⁺、Cl⁻ 对 Cl⁻ 同种电荷相对，剧烈斥力导致晶体碎裂（脆性），故 B 正确。A 错：纯金属与离子晶体均无分立分子与分子间作用力；C 错：金属内部存在强静电金属键，且 NaCl 为离子键而非定向共价键；D 错：纯 Cu 不是合金，且延展性源于无方向性电子海而非“空隙吸能”。"
    },
    {
      "term": "Particulate Model of a Multicomponent Alloy",
      "translation": "复合合金（不锈钢）的微粒结构模型",
      "skill": "3.A",
      "rule": "不锈钢含 Fe、Cr 与少量 C：与 Fe 半径相近的 Cr 替代晶格点位（置换），极小的 C 填入空隙（间隙）。",
      "stem": "Stainless steel is an alloy composed primarily of iron (atomic radius 126 pm), chromium (128 pm), and a small percentage of carbon (77 pm). Which particulate description best represents the atomic structure of stainless steel?",
      "clue": "iron (atomic radius 126 pm), chromium (128 pm), and a small percentage of carbon (77 pm)",
      "coach": "审题抓手：分别将两种掺杂元素（Cr 128 pm 和 C 77 pm）与主金属 Fe（126 pm）的原子半径作比对，识别哪种元素置换晶格位点、哪种元素填入晶格间隙，且保留金属离域电子海。",
      "options": [
        "Both Cr and C atoms occupy the tiny interstitial spaces between Fe atoms in a rigid ionic crystal.",
        "Both Cr and C atoms directly substitute for Fe atoms at lattice positions because all three elements are in the same period.",
        "Cr atoms substitute for some Fe atoms at lattice positions while much smaller C atoms occupy interstitial spaces between metal atoms, all within a delocalized sea of electrons.",
        "Fe, Cr, and C atoms form discrete neutral FeCrC molecules held together by London dispersion forces."
      ],
      "correct": 2,
      "explanation": "Cr（128 pm）与 Fe（126 pm）原子半径极为接近，因此 Cr 原子直接替代晶格中的部分 Fe 原子（置换特征）；而 C（77 pm）半径远小于 Fe 和 Cr，因此嵌入金属原子之间的空隙（间隙特征）；整个体系仍维持离域价电子海以保持金属导电性与结构完整，故 C 正确。A 错：Cr 与 Fe 尺寸相同无法挤入微小间隙，且不锈钢是金属合金而非离子晶体；B 错：C 位于第 2 周期（半径仅 77 pm），远小于第 4 周期的 Fe 与 Cr，不会直接置换 Fe；D 错：合金不是由色散力维系的分立分子。"
    }
  ],
  "chemistry:2.5": [
    {
      "term": "Counting Lone Pairs on an Expanded-Octet Central Atom",
      "translation": "扩展八隅体中心原子孤对电子计数",
      "skill": "3.B",
      "rule": "总价电子减去端基八隅体所需 8k 电子，余数除以 2 即为中心原子孤对电子对数（Leftover electrons after terminal octets become central-atom lone pairs）。",
      "stem": "In the complete Lewis electron-dot diagram of chlorine trifluoride, ClF₃, what are the total number of valence electrons and the number of nonbonding lone pairs located on the central chlorine atom?",
      "clue": "nonbonding lone pairs located on the central chlorine atom",
      "coach": "审题抓手：按四步法精确计算 ClF₃ 的总价电子数（Cl 与 F 均为第 17 族，各 7 个价电子），先连 3 个 Cl–F 单键并补齐 3 个 F 的八隅体，再看还剩多少电子放在中心 Cl 上。",
      "options": [
        "24 total valence electrons and 0 lone pairs on Cl",
        "28 total valence electrons and 1 lone pair on Cl",
        "28 total valence electrons and 2 lone pairs on Cl",
        "28 total valence electrons and 11 lone pairs on Cl"
      ],
      "correct": 2,
      "explanation": "Cl 和 F 均属第 17 族（各 7 个价电子），故 ClF₃ 总价电子数 = 7 + 3×7 = 28 e⁻。3 条 Cl–F 单键用去 6 e⁻，3 个端基 F 各补 3 对孤对电子（6 e⁻）共用去 18 e⁻，此时已用 6 + 18 = 24 e⁻。剩余 28 − 24 = 4 e⁻ 全部作为非成键电子放在第 3 周期中心原子 Cl 上，即 2 对孤对电子（Cl 周围共 10 e⁻，属允许的扩展八隅体），故 C 正确。A 错：漏算了 4 个电子（把总价电子错算为 BF₃ 的 24 e⁻）；B 错：仅放了 1 对孤对电子（26 e⁻），丢失了 2 个价电子；D 错：11 对是全分子总孤对电子数（中心 2 对 + 三个 F 共 9 对），而非仅位于中心 Cl 上的孤对数。"
    },
    {
      "term": "Period 2 Octet Ceiling vs. Period 3 Expansion",
      "translation": "第 2 周期八隅体上限与第 3 周期扩展对比",
      "skill": "1.A",
      "rule": "第 2 周期原子（N）价壳层最多容纳 8 电子，无法形成 NCl₅；第 3 周期原子（P）可容纳 10 电子扩展八隅体（Period 2 N cannot exceed 8 valence e⁻; Period 3 P can expand）。",
      "stem": "Phosphorus forms the stable molecular compound PCl₅, whereas nitrogen (directly above phosphorus in Group 15) does not form a stable NCl₅ molecule. Which explanation is most consistent with the AP Chemistry bonding model?",
      "clue": "does not form a stable NCl₅ molecule",
      "coach": "审题抓手：P 与 N 同属第 15 族，但分别位于第 3 周期与第 2 周期。形成 5 条单键需要中心原子周围容纳 10 个价电子，判断为何 N 无法承受这种结构（同时排除事实错误选项）。",
      "options": [
        "Nitrogen is a Period 2 element whose valence shell cannot accommodate more than 8 electrons, whereas Period 3 phosphorus can accommodate an expanded valence shell of 10 electrons.",
        "Nitrogen has fewer valence electrons than phosphorus, so nitrogen cannot form more than three covalent bonds under any circumstances.",
        "Chlorine is too small to bond with nitrogen, preventing five chlorine atoms from approaching a nitrogen nucleus.",
        "Phosphorus forms ionic bonds with chlorine in PCl₅, whereas nitrogen can only form nonpolar covalent bonds."
      ],
      "correct": 0,
      "explanation": "形成 XCl₅ 需要中心原子形成 5 条单键（共 10 个价电子）。N 位于第 2 周期，其价壳层（n = 2）严格遵守八隅体上限，最多容纳 8 个价电子，无法形成 5 键结构；而 P 位于第 3 周期（n = 3），原子尺寸更大、可容纳扩展八隅体（10 个价电子），因而稳定形成 PCl₅，故 A 正确。B 错：N 与 P 同为第 15 族，均含 5 个价电子，且 N 可形成 4 条共价键（如 NH₄⁺）；C 错：事实相反，Cl 原子比 N 大得多，且限制 NCl₅ 的根本原因是第 2 周期八隅体上限；D 错：PCl₅ 为共价分子而非离子化合物，且 N 可形成极性共价键（如 NH₃、NCl₃）。"
    },
    {
      "term": "Identifying Multiple Bonds and Total Lone Pairs",
      "translation": "多重键与全分子孤对电子辨析",
      "skill": "5.C",
      "rule": "逐一画出完整路易斯结构并核算总价电子：HCN 共 10 e⁻，结构为 H–C≡N:（1 个三键 + 仅 1 对孤对电子）。",
      "stem": "Which of the following neutral molecules has a valid Lewis diagram containing one triple covalent bond and a total of exactly one lone pair of electrons in the entire molecule?",
      "clue": "one triple covalent bond and a total of exactly one lone pair",
      "coach": "审题抓手：逐个计算 4 个候选分子的总价电子数并写出完整路易斯图，同时检验两个条件：① 含 1 条三键；② 全分子总共恰好只有 1 对孤对电子！特别注意对比 HCN 与 N₂、CO 的差别。",
      "options": [
        "N₂",
        "HCN",
        "CO",
        "CO₂"
      ],
      "correct": 1,
      "explanation": "逐项写出完整路易斯图并统计价电子：HCN 总价电子 = 1 + 4 + 5 = 10 e⁻，结构为 H–C≡N:（H 满 2 e⁻ 无孤对，C 成 4 键无孤对，N 成三键且带 1 对孤对电子），同时满足“1 条三键 + 全分子恰好 1 对孤对电子”，故 B 正确。A 错：N₂（10 e⁻）结构为 :N≡N:，虽含三键但全分子共有 2 对孤对电子；C 错：CO（10 e⁻）结构为 :C≡O:，虽含三键但 C 与 O 各有 1 对孤对，共 2 对孤对电子；D 错：CO₂（16 e⁻）结构为 :Ö=C=Ö:，含 2 条双键（无三键）且全分子有 4 对孤对电子。"
    }
  ],
  "chemistry:2.6": [
    {
      "term": "Formal Charge Evaluation of Nonequivalent Structures",
      "translation": "不等价共振结构的形式电荷优选（OCN⁻）",
      "skill": "3.B",
      "rule": "先选所有原子 |FC| 最小的结构，再在平局中把负形式电荷放在电负性更高原子上（Minimize |FC|, then put −1 on higher-EN atom）。",
      "stem": "Three valid Lewis structures for the cyanate ion, OCN⁻ (16 valence electrons), are summarized in the table above. Based on formal charge analysis and electronegativity (O = 3.4, N = 3.0, C = 2.6), which structure contributes most significantly to the true bonding in OCN⁻?",
      "clue": "formal charge analysis and electronegativity",
      "table": {
        "columns": [
          "Structure",
          "Bonding Connectivity",
          "Lone Pairs on O",
          "Lone Pairs on C",
          "Lone Pairs on N"
        ],
        "rows": [
          [
            "I",
            "O≡C–N",
            "1",
            "0",
            "3"
          ],
          [
            "II",
            "O=C=N",
            "2",
            "0",
            "2"
          ],
          [
            "III",
            "O–C≡N",
            "3",
            "0",
            "1"
          ]
        ]
      },
      "coach": "审题抓手：逐个结构套用 FC = V − (非成键电子数 + 键条数) 算出 O(V=6)、C(V=4)、N(V=5) 的形式电荷（验算总和须为 −1），先淘汰含 −2 的结构，再比较剩余两者谁把 −1 放在电负性更高的原子上。",
      "options": [
        "Structure I, because it minimizes the formal charge on oxygen while placing −2 on nitrogen.",
        "Structure II, because symmetrical double bonds always give every atom a formal charge of zero.",
        "Structure I and Structure III contribute equally because both contain a triple bond.",
        "Structure III, because it minimizes formal charge magnitudes (0, 0, −1) and places the −1 formal charge on the more electronegative oxygen atom."
      ],
      "correct": 3,
      "explanation": "逐项计算各结构形式电荷（O: V=6, C: V=4, N: V=5）：\n• Structure I（O≡C–N）：FC(O) = 6−(2+3) = +1；FC(C) = 4−(0+4) = 0；FC(N) = 5−(6+1) = −2（幅度过大且较强电负性的 O 反带正电荷，最不稳定）。\n• Structure II（O=C=N）：FC(O) = 6−(4+2) = 0；FC(C) = 4−(0+4) = 0；FC(N) = 5−(4+2) = −1（幅度小，−1 位于 N）。\n• Structure III（O–C≡N）：FC(O) = 6−(6+1) = −1；FC(C) = 4−(0+4) = 0；FC(N) = 5−(2+3) = 0（幅度小，且 −1 位于电负性更高的 O，EN 3.4 > N 的 3.0）。\n因此 Structure III 是最主要贡献结构，故 D 正确。A 错：Structure I 中 O 的 FC 为 +1（非最小）且 N 达 −2；B 错：离子总电荷为 −1，不可能所有原子 FC 均为 0（Structure II 中 N 为 −1）；C 错：I 与 III 并非等价共振结构，形式电荷分布优劣悬殊。"
    },
    {
      "term": "Ranking Bond Lengths via Resonance Bond Order",
      "translation": "利用共振平均键级排序 N–O 键长",
      "skill": "5.C",
      "rule": "平均键级越高，键长越短：NO₂⁺ (BO 2.0) < NO₂⁻ (BO 1.5) < NO₃⁻ (BO 1.33)（Higher bond order gives shorter bond length）。",
      "stem": "Which of the following correctly ranks the nitrogen-oxygen species NO₂⁺, NO₂⁻, and NO₃⁻ in order of INCREASING average N–O bond length (from shortest to longest)?",
      "clue": "INCREASING average N–O bond length",
      "coach": "审题抓手：先分别画出 NO₂⁺（16 e⁻）、NO₂⁻（18 e⁻）与 NO₃⁻（24 e⁻）的路易斯及共振结构，算出三者的平均 N–O 键级，再牢记“键级越大 → 键长越短”，按从短到长（Increasing）排序。",
      "options": [
        "NO₃⁻ < NO₂⁻ < NO₂⁺",
        "NO₂⁺ < NO₂⁻ < NO₃⁻",
        "NO₂⁻ < NO₂⁺ < NO₃⁻",
        "NO₂⁺ < NO₃⁻ < NO₂⁻"
      ],
      "correct": 1,
      "explanation": "计算三种离子的总价电子与平均 N–O 键级：\n• NO₂⁺（5 + 2×6 − 1 = 16 e⁻）：结构为 [:Ö=N=Ö:]⁺，两条均为双键，平均键级 BO = 4/2 = 2.0（最短最强）。\n• NO₂⁻（5 + 2×6 + 1 = 18 e⁻）：2 个等价共振结构（一双键一单键，N 上 1 对孤对），平均键级 BO = 3/2 = 1.5（居中）。\n• NO₃⁻（5 + 3×6 + 1 = 24 e⁻）：3 个等价共振结构（一双键两单键），平均键级 BO = 4/3 ≈ 1.33（最长最弱）。\n键级越高键长越短，故按 N–O 键长由短到长（increasing）排序为 NO₂⁺ < NO₂⁻ < NO₃⁻，B 正确。A 错：把由短到长排反成了由长到短（即按键级递增而非键长递增）；C、D 错：键级大小顺序判断有误。"
    },
    {
      "term": "Resonance Hybrid Misconception in Carbonate Ion",
      "translation": "碳酸根离子共振杂化体与电子离域实质",
      "skill": "6.D",
      "rule": "等价键长完全相同源于单一共振杂化体中的 π 电子离域，绝非单双键快速来回振荡（Single delocalized hybrid, NOT rapid oscillation）。",
      "stem": "Experimental measurements show that all three C–O bonds in the carbonate ion, CO₃²⁻, have an identical bond length of 129 pm, which is intermediate between a typical C–O single bond (143 pm) and a C=O double bond (122 pm). Which statement best explains this observation?",
      "clue": "identical bond length of 129 pm",
      "coach": "审题抓手：这是 AP 化学最经典的共振本质辨析题！聚焦“3 条键等长且介于单双键之间”的微观成因，果断排除“快速翻转振荡（oscillating/rapidly switching）”和“碳超八隅体”两大高频陷阱。",
      "options": [
        "The π-bonding electrons are delocalized equally across all three C–O bonds in a single resonance hybrid, giving every C–O bond an identical bond order of 4/3.",
        "The double bond rapidly flips back and forth among the three oxygen atoms so quickly that instruments only detect an average length.",
        "Carbon expands its octet to form three simultaneous C=O double bonds, slightly lengthening each bond due to electron repulsion.",
        "One oxygen atom transfers its electrons completely to carbon, converting all three C–O bonds into equivalent ionic bonds."
      ],
      "correct": 0,
      "explanation": "CO₃²⁻（总价电子 4 + 3×6 + 2 = 24 e⁻）拥有 3 个等价共振结构；真实离子并非在三者间跳动，而是以单一共振杂化体存在，其 π 电子均匀离域于三条 C–O 键上，使每条 C–O 键具有完全相同的分数键级 4/3 ≈ 1.33，键长 129 pm 恰好介于单键（143 pm）与双键（122 pm）之间，故 A 正确。B 错：经典的“快速翻转振荡”误解，分子并不在单双键间切换；C 错：碳是第 2 周期元素，绝不可扩展八隅体形成三条双键（12 e⁻）；D 错：C 与 O 均为非金属，构成的是极性共价键而非离子键。"
    }
  ],
  "chemistry:2.7": [
    {
      "term": "Sigma/Pi Bonding and sp²/sp³ Hybridization",
      "translation": "有机分子 σ/π 键计数与杂化轨道指派",
      "skill": "3.B",
      "rule": "每条共价键均含 1 条 σ 键，双键另含 1 条 π 键；碳/氧电子域数为 3 → sp²，为 4 → sp³（Count 1 σ per bond, +1 π per double bond; 3 domains = sp², 4 domains = sp³）。",
      "stem": "Acetic acid has the structural formula CH₃–C(=O)–O–H (where the methyl carbon is bonded to three H atoms and the carboxyl carbon, and the carboxyl carbon is double-bonded to one O and single-bonded to an –OH group). How many total σ and π bonds are in one molecule of acetic acid, and what is the hybridization of the methyl carbon and carboxyl carbon, respectively?",
      "clue": "structural formula CH₃–C(=O)–O–H",
      "coach": "审题抓手：先逐条清点乙酸分子中的所有化学键（3 条 C–H、1 条 C–C、1 条 C=O、1 条 C–O、1 条 O–H），按“单键=1σ、双键=1σ+1π”汇总总数；再分别数两个碳原子的电子域数以确定 sp³ / sp² 杂化。",
      "options": [
        "6 σ bonds and 1 π bond; methyl C is sp³ and carboxyl C is sp²",
        "7 σ bonds and 1 π bond; methyl C is sp³ and carboxyl C is sp²",
        "7 σ bonds and 2 π bonds; methyl C is sp² and carboxyl C is sp",
        "8 σ bonds and 1 π bond; both carbons are sp³ hybridized"
      ],
      "correct": 1,
      "explanation": "逐条清点乙酸（CH₃–C(=O)–O–H）中的全部化学键：3 条 C–H 单键（3 σ）+ 1 条 C–C 单键（1 σ）+ 1 条 C=O 双键（1 σ + 1 π）+ 1 条 C–O 单键（1 σ）+ 1 条 O–H 单键（1 σ），总计 7 条 σ 键与 1 条 π 键（总价电子 24 e⁻ = 16 成键 + 4 孤对共 8 非成键，完全守恒）。甲基碳（CH₃–）连接 4 个原子、无孤对，共 4 个电子域 → sp³ 杂化；羧基碳（–C(=O)O–）连接 3 个原子、无孤对，共 3 个电子域 → sp² 杂化，故 B 正确。A 错：漏数了 1 条 σ 键（常见错误是忘了把 C=O 双键中的 1 条 σ 键计入总数）；C 错：双键仅含 1 条 π 键（非 2 条），且两碳杂化均判错；D 错：把 C=O 双键误算为 2 条 σ 键，且把 3 电子域的羧基碳错判为 sp³。"
    },
    {
      "term": "Lone-Pair Repulsion and Bond Angle Compression",
      "translation": "孤对电子斥力与键角压缩规律",
      "skill": "4.C",
      "rule": "同为 4 电子域（sp³）时，中心原子孤对电子数越多，LP–BP/LP–LP 斥力越强，H–X–H 键角压缩越明显（More lone pairs → greater repulsion → smaller bond angle）。",
      "stem": "The table above shows the experimental H–X–H bond angles for CH₄, NH₃, and H₂O, all of which have four electron domains around the central atom. Which statement best explains why the bond angle decreases from 109.5° in CH₄ to 104.5° in H₂O?",
      "clue": "bond angle decreases from 109.5° in CH₄ to 104.5° in H₂O",
      "table": {
        "columns": [
          "Molecule",
          "Electron Domains",
          "Lone Pairs on Center",
          "H–X–H Bond Angle"
        ],
        "rows": [
          [
            "CH₄",
            "4",
            "0",
            "109.5°"
          ],
          [
            "NH₃",
            "4",
            "1",
            "107°"
          ],
          [
            "H₂O",
            "4",
            "2",
            "104.5°"
          ]
        ]
      },
      "coach": "审题抓手：三者中心原子均为 4 电子域（正四面体电子域构型、sp³ 杂化），表中唯一随键角递减而递增的变量是中心孤对电子数（0 → 1 → 2）。思考孤对电子为何比成键电子对产生更强排斥。",
      "options": [
        "The hybridization changes from sp³ in CH₄ to sp² in NH₃ to sp in H₂O, progressively reducing the ideal bond angle.",
        "The molar mass increases from CH₄ to H₂O, causing stronger gravitational attraction between the hydrogen atoms.",
        "Increasing the number of nonbonding lone pairs on the central atom increases electrostatic repulsion against the bonding pairs, compressing the H–X–H angle.",
        "The C–H, N–H, and O–H bond lengths increase dramatically across the series, forcing the hydrogen atoms closer together."
      ],
      "correct": 2,
      "explanation": "CH₄、NH₃、H₂O 的中心原子均拥有 4 个电子域（均为 sp³ 杂化），但中心孤对电子数依次为 0、1、2 对。孤对电子只受中心原子单核吸引，电子云比成键电子对更弥散、占角更大，因而斥力遵循 LP–LP > LP–BP > BP–BP。随着孤对电子增多，对成键电子对的排斥增强，将 H–X–H 键角从正四面体理想角 109.5° 依次压小至 107°（NH₃）与 104.5°（H₂O），故 C 正确。A 错：三者均含 4 个电子域，全部为 sp³ 杂化，且 sp²（120°）与 sp（180°）的理想角反而更大；B 错：原子尺度上引力可完全忽略，主导键角的是静电排斥；D 错：同周期原子半径减小（C > N > O），键长从 C–H 到 O–H 反而略缩短，且压缩键角的根本机制是孤对电子斥力。"
    },
    {
      "term": "Geometry and Molecular Polarity of Expanded-Octet Species",
      "translation": "5/6 电子域分子构型与整体极性判断",
      "skill": "3.C",
      "rule": "XeF₄ 为 6 电子域（4 BP + 2 LP）的平面正方形构型，四条极性 Xe–F 键偶极对称抵消，分子整体非极性（Square planar XeF₄ is symmetrical and nonpolar）。",
      "stem": "Each of the following molecules contains polar covalent bonds between a central atom and fluorine atoms. Which molecule is nonpolar overall (has a net molecular dipole moment of zero)?",
      "clue": "nonpolar overall (has a net molecular dipole moment of zero)",
      "coach": "审题抓手：逐一算出 4 个分子的总价电子数与中心孤对电子对数，确定各自的 5 域或 6 域 VSEPR 分子构型，寻找键偶极在三维空间中完全对称抵消的那一个！",
      "options": [
        "SF₄",
        "ClF₃",
        "BrF₅",
        "XeF₄"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。逐项绘制完整路易斯图并确定 VSEPR 分子构型与极性：\n• A（SF₄，6 + 28 = 34 e⁻）：4 BP + 1 LP（5 域）→ 跷跷板形（Seesaw），不对称，极性分子。\n• B（ClF₃，7 + 21 = 28 e⁻）：3 BP + 2 LP（5 域）→ T 形（T-shaped），不对称，极性分子。\n• C（BrF₅，7 + 35 = 42 e⁻）：5 BP + 1 LP（6 域）→ 四方锥形（Square pyramidal），底部 1 对孤对导致不对称，极性分子。\n• D（XeF₄，8 + 28 = 36 e⁻）：4 BP + 2 LP（6 域）→ 2 对孤对占据相对 180° 的轴向位置，4 个 F 原子处于同一平面形成高度对称的平面正方形（Square planar），四条 Xe–F 键偶极两两反向完全抵消，净偶极矩为零（非极性分子），故 D 正确。"
    }
  ],
  "chemistry:3.1": [
    {
      "term": "Hydrogen Bonding vs. Dipole–Dipole",
      "translation": "同摩尔质量异构体的氢键与沸点对比",
      "skill": "4.C",
      "rule": "摩尔质量相同看 IMF 类型：含 O–H 的乙醇能形成分子间氢键，而醚类仅靠偶极力与色散力。",
      "stem": "The table below lists the molar masses and normal boiling points of three organic compounds. Based on molecular structure and intermolecular forces, which statement best explains why ethanol has a much higher boiling point than dimethyl ether?",
      "clue": "why ethanol has a much higher boiling point than dimethyl ether",
      "table": {
        "columns": [
          "Compound",
          "Formula",
          "Molar Mass (g/mol)",
          "Normal Boiling Point (°C)"
        ],
        "rows": [
          [
            "Propane",
            "CH₃CH₂CH₃",
            "44.1",
            "−42"
          ],
          [
            "Dimethyl ether",
            "CH₃OCH₃",
            "46.1",
            "−24"
          ],
          [
            "Ethanol",
            "CH₃CH₂OH",
            "46.1",
            "78"
          ]
        ]
      },
      "coach": "先对比表格中二甲醚与乙醇的摩尔质量（完全相同，46.1 g/mol，电子数相同），再观察两者 H 原子连接的位置：一个连在 C 上，一个直接连在 O 上。同时警惕把“分子内共价键”和“分子间作用力”混淆的干扰项！",
      "options": [
        "Boiling ethanol requires breaking strong intramolecular O–H covalent bonds, whereas boiling dimethyl ether only breaks C–H bonds.",
        "Ethanol molecules are much heavier than dimethyl ether molecules, giving ethanol significantly stronger London dispersion forces.",
        "Ethanol molecules can form intermolecular hydrogen bonds in addition to dipole–dipole and London dispersion forces, whereas dimethyl ether molecules only experience dipole–dipole and London dispersion forces.",
        "Dimethyl ether is completely nonpolar and therefore lacks dipole–dipole attractions, whereas ethanol is an ionic compound."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。乙醇 (CH₃CH₂OH) 与二甲醚 (CH₃OCH₃) 为同分异构体，摩尔质量与电子总数完全相同（46.1 g/mol，26 个电子），故两者 LDF 强度接近。但乙醇含有直接键合在 O 上的 H（O–H 基团），分子间除 LDF 和偶极-偶极力外，还能形成强分子间氢键；二甲醚中所有 H 均连在 C 上，纯态分子间不能形成氢键，只有偶极-偶极力和 LDF。因此乙醇净 IMF 强得多，沸点高出 102 °C。A 错：沸腾是物理变化，只克服分子间作用力，绝不破坏 O–H 或 C–H 共价键；B 错：二者摩尔质量完全相等；D 错：二甲醚呈折线型 C–O–C 结构，属于极性分子，且乙醇是分子化合物而非离子化合物。"
    },
    {
      "term": "Polarizability & LDF Dominance",
      "translation": "电子云极化率主导的色散力反超现象",
      "skill": "6.D",
      "rule": "非极性大分子沸点反超极性小分子：核心原因是更多电子带来更易极化的庞大电子云，使 LDF 占绝对优势。",
      "stem": "At 1 atm, nonpolar liquid bromine (Br₂, normal boiling point 59 °C) has a substantially higher boiling point than polar hydrogen chloride (HCl, normal boiling point −85 °C). Which explanation best accounts for this difference?",
      "clue": "nonpolar liquid bromine (Br₂, normal boiling point 59 °C) has a substantially higher boiling point than polar hydrogen chloride",
      "coach": "Br₂ 是非极性分子（仅含 LDF），HCl 是极性分子（含偶极-偶极力 + LDF），但 Br₂ 沸点反而高出 144 °C！请比较两者的电子总数（Br₂ 为 70 e⁻，HCl 为 18 e⁻）与电子云极化率。",
      "options": [
        "Br₂ has a much larger, more polarizable electron cloud than HCl, so the London dispersion forces between Br₂ molecules are stronger than the combined dipole–dipole and London dispersion forces between HCl molecules.",
        "The Br–Br covalent bond is stronger than the H–Cl covalent bond, requiring more thermal energy to boil Br₂.",
        "Br₂ forms intermolecular hydrogen bonds in the liquid state, whereas HCl cannot form hydrogen bonds.",
        "HCl has a higher molar mass than Br₂, which reduces the kinetic energy of HCl molecules and lowers its boiling point."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。Br₂ 分子拥有 2 × 35 = 70 个电子，远多于 HCl 的 1 + 17 = 18 个电子，因此 Br₂ 的电子云庞大且极易变形（more polarizable），产生的瞬时偶极—诱导偶极吸引（LDF）极其强大，甚至超过了 HCl 分子间的偶极-偶极力与弱 LDF 之和，故需要更多热能才能汽化。B 错：沸腾不破坏分子内共价键（且实际上 H–Cl 键能反而大于 Br–Br 键能）；C 错：Br₂ 甚至不含氢原子，不可能形成氢键；D 错：Br₂ 摩尔质量 (159.8 g/mol) 远大于 HCl (36.5 g/mol)，且相同温度下气体/分子的平均动能仅由温度决定。"
    },
    {
      "term": "Molecular Surface Area & LDF",
      "translation": "分子构型接触面积对色散力的影响",
      "skill": "4.B",
      "rule": "同分异构烷烃电子数完全相同：直链分子表面接触面积大 → LDF 更强 → 沸点更高。",
      "stem": "Pentane (CH₃CH₂CH₂CH₂CH₃, boiling point 36 °C) and neopentane (C(CH₃)₄, boiling point 9.5 °C) are structural isomers with the formula C₅H₁₂. Which statement best explains why pentane has a higher boiling point than neopentane?",
      "clue": "structural isomers with the formula C₅H₁₂",
      "coach": "先确认两者的分子式与极性：均为非极性烷烃 C₅H₁₂，电子数完全一致。既然仅含 LDF 且电子数相同，决定强弱的第二个几何因素是什么？",
      "options": [
        "Pentane is a polar molecule capable of dipole–dipole interactions, whereas neopentane is nonpolar.",
        "Pentane contains more electrons than neopentane, resulting in a more polarizable electron cloud.",
        "Pentane forms intermolecular hydrogen bonds between its terminal CH₃ groups, whereas neopentane is too bulky to hydrogen bond.",
        "Pentane has an elongated linear-chain shape with a greater surface contact area between neighboring molecules than spherical neopentane, producing stronger London dispersion forces."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。正戊烷与新戊烷互为构造异构体，分子式均为 C₅H₁₂（电子总数相同，均为 42 e⁻），且都是非极性分子，分子间仅存在 LDF。正戊烷呈细长链状，相邻分子可以紧密贴合，接触表面积更大，瞬时偶极诱导作用更充分，因此 LDF 更强、沸点更高（36 °C vs. 9.5 °C）；新戊烷近乎球形，分子间接触面积小，LDF 较弱。A 错：两者均为非极性烷烃；B 错：异构体电子总数完全相同；C 错：C–H 键极性微弱，烷烃不能形成氢键。"
    }
  ],
  "chemistry:3.2": [
    {
      "term": "Solid Type Classification from Data",
      "translation": "由实验数据表判定四类固体与导电机制",
      "skill": "4.C",
      "rule": "固态不导电 + 熔融/水溶液导电 + 高熔点 = 离子固体（靠自由移动离子导电）。",
      "stem": "A student investigates the physical properties of four unknown pure solids (W, X, Y, and Z) and records the results in the table below. Which solid is best classified as an ionic solid, and why does its electrical conductivity change upon melting?",
      "clue": "Which solid is best classified as an ionic solid",
      "table": {
        "columns": [
          "Solid",
          "Melting Point (°C)",
          "Conducts as Solid?",
          "Conducts as Liquid?",
          "Soluble in Water?"
        ],
        "rows": [
          [
            "W",
            "114",
            "No",
            "No",
            "Slightly"
          ],
          [
            "X",
            "801",
            "No",
            "Yes",
            "Yes"
          ],
          [
            "Y",
            "1085",
            "Yes",
            "Yes",
            "No"
          ],
          [
            "Z",
            "1710",
            "No",
            "No",
            "No"
          ]
        ]
      },
      "coach": "逐行套用四类固体诊断表：先找“固态不导电、液态导电”的那一行，再确认熔融时产生的是“可移动离子”还是“离域电子”。",
      "options": [
        "Solid W, because its low melting point allows covalent bonds to break easily and release electrons.",
        "Solid X, because in the solid crystal lattice the ions are fixed in place, whereas melting frees the cations and anions to move and carry electrical charge.",
        "Solid Y, because delocalized valence electrons move freely only when the solid melts.",
        "Solid Z, because its extremely high melting point indicates strong electrostatic attractions between ions."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。由表可知：W 熔点低（114 °C）且固液均不导电，为分子固体（类似 I₂）；X 熔点较高（801 °C）、水溶、固态不导电而液态导电，完全符合离子固体（如 NaCl）特征——固态时正负离子被锁在晶格格点上无法移动，熔融后离子可自由迁移从而导电；Y 固液皆导电且不溶于水，为金属固体（类似 Cu）；Z 熔点极高（1710 °C）且固液皆不导电、不溶于水，为共价网状固体（类似 SiO₂）。A 错：W 是分子固体且固液均不导电；C 错：Y 是金属固体，固态即已导电；D 错：Z 熔融仍不导电，是共价网状固体而非离子固体。"
    },
    {
      "term": "Coulomb's Law & Ionic Lattice Energy",
      "translation": "库仑定律比较等电子离子固体的熔点",
      "skill": "6.E",
      "rule": "等电子离子固体比熔点：电荷乘积 |q⁺·q⁻| 是决定性因素，MgO (2×2) 远大于 NaF (1×1)。",
      "stem": "Both NaF and MgO crystallize in the same rock-salt lattice structure and contain isoelectronic ions, yet the melting point of MgO (2852 °C) is nearly three times that of NaF (993 °C). Which statement best explains this large difference in melting points?",
      "clue": "the melting point of MgO (2852 °C) is nearly three times that of NaF (993 °C)",
      "coach": "写出两者的组成离子电荷：Na⁺/F⁻ 与 Mg²⁺/O²⁻，再结合库仑定律 F ∝ |q₁q₂|/r² 比较晶格静电引力，注意排除“共价网络”或“LDF”等错误归因！",
      "options": [
        "Mg²⁺ and O²⁻ carry larger ionic charges (+2 and −2) than Na⁺ and F⁻ (+1 and −1) and have slightly smaller internuclear spacing, resulting in much stronger Coulombic attractions in the MgO lattice.",
        "MgO is a molecular solid that forms strong intermolecular hydrogen bonds, whereas NaF only experiences London dispersion forces.",
        "NaF is a metallic solid with weak delocalized electron attractions, whereas MgO is a covalent network solid.",
        "Fluoride ions are much larger than oxide ions, preventing NaF from forming a regular three-dimensional crystal lattice."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。MgO 由 Mg²⁺ 与 O²⁻ 构成，NaF 由 Na⁺ 与 F⁻ 构成，四种离子均具有 10 电子的 Ne 构型（等电子体）。根据库仑定律 E ∝ |q⁺·q⁻|/(r⁺ + r⁻)，MgO 的电荷乘积（2×2 = 4）是 NaF（1×1 = 1）的四倍，且 Mg²⁺ 半径比 Na⁺ 更小使核间距略短，因此 MgO 晶格中正负离子间的静电吸引力远强于 NaF，熔化所需能量大得多。B 错：二者均为离子固体且不含氢；C 错：两者都不是金属或共价网状固体；D 错：NaF 具有规整的三维氯化钠型晶格，且等电子体中核电荷更大的 F⁻ 半径实际上略小于 O²⁻。"
    },
    {
      "term": "Covalent Network vs. Molecular Solid",
      "translation": "同族氧化物 SiO₂（共价网状）与 CO₂（分子固体）对比",
      "skill": "4.A",
      "rule": "SiO₂ 熔化断 3D 共价键，CO₂ 升华仅克服离散分子间的弱 LDF。",
      "stem": "Although carbon and silicon are in the same group of the periodic table, solid CO₂ sublimes at −78.5 °C whereas solid SiO₂ melts at 1710 °C. Which statement best explains this dramatic difference?",
      "clue": "solid CO₂ sublimes at −78.5 °C whereas solid SiO₂ melts at 1710 °C",
      "coach": "千万不要把 SiO₂ 当成单个线型 O=Si=O 小分子！思考两者的固体分类以及相变时各自破坏的是什么作用力。",
      "options": [
        "SiO₂ molecules are polar and experience dipole–dipole forces, whereas CO₂ molecules are nonpolar.",
        "SiO₂ has a higher molar mass than CO₂, making the London dispersion forces between SiO₂ molecules much stronger.",
        "SiO₂ is a covalent network solid requiring 3D Si–O covalent bond cleavage to melt, whereas molecular CO₂ only overcomes weak intermolecular LDFs.",
        "SiO₂ is an ionic solid composed of Si⁴⁺ and O²⁻ ions held together by Coulombic forces, whereas CO₂ is covalently bonded."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。固态 CO₂（干冰）属于分子固体，由离散的线性非极性 CO₂ 分子通过微弱的 LDF 聚集而成，升华只需克服极弱的分子间 LDF（C=O 共价键不断裂），故温度极低（−78.5 °C）；而 SiO₂（石英）属于共价网状固体，不存在离散的 SiO₂ 小分子，每个 Si 与 4 个 O 以单键相连构成庞大三维共价网络，熔化必须打断大量强 Si–O 共价键，因此熔点高达 1710 °C。A、B 错：SiO₂ 并非由离散分子组成，不能用分子极性或分子间 LDF 解释；D 错：Si 与 O 之间是极性共价键而非离散离子构成的离子晶体。"
    }
  ],
  "chemistry:3.3": [
    {
      "term": "Particulate View of Boiling",
      "translation": "沸腾相变的微观粒子图判别",
      "skill": "3.C",
      "rule": "物理汽化只增大完整分子之间的距离，分子内部共价键完好无损。",
      "stem": "Liquid water, H₂O(l), is heated in a closed flask until it boils completely into steam, H₂O(g), at 100 °C. Which particulate-level description accurately represents this phase change?",
      "clue": "boils completely into steam, H₂O(g), at 100 °C",
      "coach": "确认这是物理变化（汽化）还是化学变化（分解）。核对两点：① 单个 H₂O 分子有没有被拆开？② 分子之间的距离如何变化？",
      "options": [
        "Intact H₂O molecules break their O–H covalent bonds to form widely separated H₂ and O₂ gas molecules.",
        "H₂O molecules dissociate into widely separated H⁺ and OH⁻ ions filling the flask.",
        "The individual H₂O molecules expand to roughly ten times their original diameter so they fill the entire flask.",
        "Intact H₂O molecules overcome intermolecular hydrogen bonds and move far apart from one another, filling the entire flask in rapid random motion."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。水沸腾是物理相变（H₂O(l) → H₂O(g)），吸收的热量用于克服 H₂O 分子之间的氢键等分子间作用力；单个 H₂O 分子保持完整（O–H 共价键未断裂），分子间距急剧增大并以高速无规则运动充满整个烧瓶。A 错：生成 H₂ 和 O₂ 是化学分解（需高温或电解），不是沸腾；B 错：水是极弱电解质，气化不会全部解离成离子；C 错：增大的是分子间的空隙，而非分子自身的直径。"
    },
    {
      "term": "Compressibility & Density Across Phases",
      "translation": "从微粒间距解释三态密度与可压缩性",
      "skill": "4.A",
      "rule": "固液微粒均紧贴 → 密度相近、难压缩；气体微粒间存在大量空隙 → 易压缩。",
      "stem": "At 25 °C, a sample of liquid ethanol (C₂H₅OH) is nearly incompressible and has a density similar to that of solid ethanol, whereas gaseous ethanol at 100 °C is easily compressed to a fraction of its original volume. Which particulate-level explanation best accounts for these observations?",
      "clue": "nearly incompressible and has a density similar to that of solid ethanol, whereas gaseous ethanol at 100 °C is easily compressed",
      "coach": "抓住关键词“nearly incompressible（几乎不可压缩）”与“density similar to solid（密度接近固体）”，思考固、液、气三态微粒间距的相对大小。",
      "options": [
        "Individual ethanol molecules are rigid in the solid and liquid states but become soft and compressible in the gas state.",
        "In both solid and liquid ethanol, molecules are already packed in close contact with minimal empty space, whereas in gaseous ethanol the molecules are separated by large amounts of empty space.",
        "Liquid ethanol has stronger intermolecular forces than solid ethanol, keeping its molecules closer together than in the gas.",
        "Gaseous ethanol molecules have a much smaller molar mass than liquid ethanol molecules, allowing them to pack more easily under pressure."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。固态和液态同属凝聚态，微粒之间均紧密相贴、空隙极小，因此二者密度相近且几乎无法被进一步压缩；而气态乙醇分子彼此相距极远，容器绝大部分体积是空隙，加压只需缩小分子间空隙即可显著减小体积。A 错：单个分子本身并不会在气态变软；C 错：相同物质分子间作用力类型相同，且固态排列比液态更有序、微粒被束缚得更紧；D 错：物质的三态摩尔质量完全相同。"
    },
    {
      "term": "Melting & Water Density Anomaly",
      "translation": "晶体熔化的微粒运动变化与冰水密度特例",
      "skill": "1.B",
      "rule": "熔化使微粒脱离固定晶格开始滑移；冰熔化时开放式氢键晶格坍塌，微粒反倒排得更紧密。",
      "stem": "When crystalline ice melts to form liquid water at 0 °C, the density of the substance increases from 0.917 g/cm³ to 1.00 g/cm³. Which statement best describes the particulate-level change occurring during melting?",
      "clue": "the density of the substance increases from 0.917 g/cm³ to 1.00 g/cm³",
      "coach": "思考冰（晶体）变成液态水时，分子运动自由度与氢键三维空腔结构同时发生了怎样的变化。",
      "options": [
        "The open, rigid hydrogen-bonded hexagonal crystal lattice partially collapses, allowing intact H₂O molecules to pack slightly closer together while sliding freely past one another.",
        "The H₂O molecules stop moving in the liquid state and settle tightly at the bottom of the container.",
        "The intermolecular hydrogen bonds completely disappear at 0 °C, causing water molecules to move far apart like a gas.",
        "The covalent O–H bond lengths shorten by 10% during melting, shrinking the volume of each water molecule."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。在冰晶体中，每个 H₂O 分子通过高度定向的四面体氢键形成带有空腔的开放式六方晶格，导致体积偏大、密度偏低（0.917 g/cm³）。熔化时部分氢键断裂，开放晶格坍塌，完整的 H₂O 分子彼此靠得略微更紧（故密度增至 1.00 g/cm³），同时脱离固定格点可以自由滑移流动。B 错：液态分子持续运动而非静止；C 错：液态水中依然存在大量不断断裂与重组的氢键，且分子间距远未达到气态程度；D 错：共价 O–H 键长在物理熔化过程中几乎不变。"
    }
  ],
  "chemistry:3.4": [
    {
      "term": "Molar Mass from Ideal Gas Law",
      "translation": "由理想气体状态方程求未知气体摩尔质量",
      "skill": "5.F",
      "rule": "先化 T 为开尔文（27 °C → 300. K），再用 M = mRT / (PV) 一步求得摩尔质量。",
      "stem": "A 6.40 g sample of an unknown pure gas occupies a volume of 2.46 L at a pressure of 2.00 atm and a temperature of 27 °C. Assuming ideal gas behavior, what is the molar mass of the gas?",
      "clue": "6.40 g sample of an unknown pure gas occupies a volume of 2.46 L at a pressure of 2.00 atm and a temperature of 27 °C",
      "coach": "先将 27 °C 换算为开尔文温度 T，选用与 atm、L 匹配的气体常数 R = 0.08206 L·atm·mol⁻¹·K⁻¹，再用 n = PV/(RT) 和 M = m/n（或合并式 M = mRT/(PV)）计算。",
      "options": [
        "2.88 g/mol",
        "16.0 g/mol",
        "32.0 g/mol",
        "64.0 g/mol"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。首先将温度换算为开尔文：T = 27 + 273.15 = 300.15 K（或 300. K）。先算摩尔数：n = PV/(RT) = (2.00 atm × 2.46 L) / (0.08206 L·atm·mol⁻¹·K⁻¹ × 300.15 K) = 4.92 / 24.630 = 0.1998 mol ≈ 0.200 mol。再算摩尔质量：M = m / n = 6.40 g / 0.1998 mol = 32.04 g/mol ≈ 32.0 g/mol（即 O₂；用 300. K 算得 32.02 g/mol，三位有效数字同为 32.0 g/mol）。A 错：直接代入了 T = 27 °C 而忘加 273；B 错：误将压强 2.00 atm 多除了一次（或算成 0.400 mol）；D 错：忘记除以 P = 2.00 atm（直接算成 1.00 atm 下的 64.0 g/mol）。"
    },
    {
      "term": "Dalton's Law in Connected Flasks",
      "translation": "双刚性烧瓶连通后的分压与总压计算",
      "skill": "5.F",
      "rule": "恒温开阀，各气体独立膨胀至 Vtotal = V₁ + V₂，分压按 Vi / Vtotal 缩小后再求和。",
      "stem": "A rigid 2.0 L flask containing N₂(g) at 4.5 atm is connected via a closed valve to a rigid 3.0 L flask containing He(g) at 2.0 atm, both at 298 K. If the valve is opened and the gases mix completely at constant temperature (assuming negligible valve volume), what are the final partial pressure of N₂(g) and the final total pressure?",
      "clue": "the valve is opened and the gases mix completely at constant temperature",
      "coach": "阀门打开后总体积 Vtotal = 2.0 L + 3.0 L = 5.0 L。分别对 N₂ 和 He 使用等温玻意耳定律 P₁V₁ = P₂V₂ 算出各自终态分压，再按道尔顿分压定律相加。",
      "options": [
        "PN₂ = 1.8 atm; Ptotal = 3.0 atm",
        "PN₂ = 2.25 atm; Ptotal = 3.25 atm",
        "PN₂ = 4.5 atm; Ptotal = 6.5 atm",
        "PN₂ = 2.7 atm; Ptotal = 3.9 atm"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。开阀后总体积 Vtotal = 2.0 L + 3.0 L = 5.0 L，温度保持 298 K 不变。N₂ 与 He 互不反应，各自独立满足 P₁V₁ = P₂Vtotal：PN₂ = (4.5 atm × 2.0 L) / 5.0 L = 1.8 atm；PHe = (2.0 atm × 3.0 L) / 5.0 L = 1.2 atm。依据道尔顿分压定律，最终总压 Ptotal = PN₂ + PHe = 1.8 + 1.2 = 3.0 atm。B 错：把两瓶体积误当成等体积（直接将原压强各除以 2）；C 错：忽略体积膨胀，直接把两个初始压强相加；D 错：将 N₂ 与 He 的初始体积搞反（把 4.5 × 3.0 / 5.0 算成 2.7 atm）。"
    },
    {
      "term": "Collecting Gas Over Water & Error Analysis",
      "translation": "排水集气扣除水蒸气压与实验误差分析",
      "skill": "5.C",
      "rule": "排水集气 Pdry = Ptotal − PH₂O；若忘减 PH₂O，代入的压强偏高 → 算出的气体摩尔数偏大。",
      "stem": "A sample of H₂(g) is collected over water at 25 °C in a eudiometer. The total pressure of the trapped gas mixture is 758 torr, and the equilibrium vapor pressure of water at 25 °C is 24 torr. What is the partial pressure of dry H₂(g), and how would failing to subtract the water vapor pressure affect the calculated moles of H₂(g)?",
      "clue": "collected over water at 25 °C in a eudiometer",
      "coach": "根据道尔顿分压定律写出 Ptotal 与 P(H₂)、P(H₂O) 的关系，再用 n = PV/(RT) 推理：若误用更大的 Ptotal 代替 P(H₂)，算出的 n 会偏大还是偏小？",
      "options": [
        "782 torr; the calculated moles of H₂(g) would be too low.",
        "782 torr; the calculated moles of H₂(g) would be too high.",
        "734 torr; the calculated moles of H₂(g) would be too low.",
        "734 torr; the calculated moles of H₂(g) would be too high."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。排水集气得到的气体是 H₂(g) 与 H₂O(g) 的混合物，由道尔顿分压定律：Ptotal = PH₂ + PH₂O，因此干燥氢气的分压 PH₂ = 758 torr − 24 torr = 734 torr（约 0.966 atm）。如果学生在计算 n = PV/(RT) 时忘记减去 24 torr，就会把偏大的总压 758 torr 当作氢气压强代入分子，导致算出的 H₂ 摩尔数偏高（too high）。A、B 错：误把水蒸气压加上而非减去；C 错：压强数值正确，但误差方向判反（分子 P 偏大则 n 偏大而非偏小）。"
    }
  ],
  "chemistry:3.5": [
    {
      "term": "Maxwell–Boltzmann Curve (Same T, Different Gases)",
      "translation": "同温双气体麦克斯韦-玻尔兹曼速率分布图判读",
      "skill": "4.B",
      "rule": "同温双曲线：平均动能一定相等；峰值偏左为重气体，峰值偏右为轻气体。",
      "stem": "The figure shows the Maxwell–Boltzmann molecular speed distributions for two ideal gases, Gas A and Gas B, both measured at 300 K. Based on the graph and kinetic molecular theory, which statement correctly compares Gas A and Gas B?",
      "clue": "two ideal gases, Gas A and Gas B, both measured at 300 K",
      "figure": "chem-fig-mb-dist",
      "coach": "先抓温度条件（均为 300 K）秒杀平均动能比较，再观察图中 Gas A 与 Gas B 峰值对应的速率高低，结合 KE = ½mv² 判断谁的摩尔质量更大。",
      "options": [
        "Gas B has a greater molar mass than Gas A, and Gas B has a higher average kinetic energy than Gas A.",
        "Gas A has a greater molar mass than Gas B, and both gases have the same average kinetic energy at 300 K.",
        "Gas A has a smaller molar mass than Gas B, and Gas A has a lower average kinetic energy than Gas B.",
        "Gas A has a greater molar mass than Gas B, and Gas A has a lower average kinetic energy than Gas B."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。两种气体均处于相同的温度（300 K），根据气体分子动理论，平均动能仅取决于绝对温度，因此 Gas A 与 Gas B 的平均动能完全相同。又因 KEavg = ½mv² 相等，摩尔质量越大的气体平均速率越慢。图中 Gas A 峰值位于更低的速率（且峰更高更窄），Gas B 峰值位于更高的速率（且峰更矮更宽），故 Gas A 的摩尔质量大于 Gas B。A、C、D 均错误地认为两气体在同温下具有不同的平均动能（D 是最常见的 AP 陷阱选项），A 和 C 还将重轻气体的速率位置判反。"
    },
    {
      "term": "KMT Explanation of Pressure Increase on Heating",
      "translation": "KMT 微观解释恒容升温压强翻倍",
      "skill": "6.E",
      "rule": "恒容升温（300 K → 600 K）：平均动能翻倍，撞壁既更频繁又更有力，绝非分子膨胀或增殖。",
      "stem": "A sample of Ne(g) in a rigid, sealed container is heated from 300 K to 600 K, causing the pressure to double. Which statement best explains this pressure increase in terms of kinetic molecular theory?",
      "clue": "heated from 300 K to 600 K, causing the pressure to double",
      "coach": "容器是刚性密闭的（rigid, sealed），所以体积 V 和粒子数 n 均不变。升温后分子的动能与速率增大，思考撞击容器壁的“频率”与“单次撞击力度”哪几个发生了变化。",
      "options": [
        "The volume of individual Ne atoms doubles at 600 K, leaving less empty space in the container.",
        "Heating dissociates Ne atoms into twice as many gas particles inside the container.",
        "The average speed of the Ne atoms increases so they hit the walls more frequently, while the average force per collision remains constant.",
        "The average kinetic energy of the Ne atoms doubles, causing the atoms to strike the container walls both more frequently and with greater average force per collision."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。绝对温度从 300 K 翻倍至 600 K，Ne 原子的平均动能精确翻倍（平均速率增为 √2 倍）。速度更快的 Ne 原子在相同距离内往返时间缩短，因此撞击器壁更频繁（more frequently），同时动量更大，每次撞壁施加的平均冲击力也更大（greater average force per collision），两者共同导致压强翻倍。A 错：原子自身大小不随温度翻倍；B 错：Ne 是单原子惰性气体，加热不分裂且粒子数守恒；C 错：漏掉了单次碰撞力度增大这一关键机制（那是恒温压缩的特征，而非升温）。"
    },
    {
      "term": "Quantitative Speed Ratio via KE = ½mv²",
      "translation": "同温等摩尔 He 与 CH₄ 的压强、动能与速率比计算",
      "skill": "5.C",
      "rule": "同 n、V、T 则 P 相等、KEavg 相等；由 ½mv² 相等得 vHe / vCH₄ = √(16.0/4.0) = 2.0。",
      "stem": "Equal molar amounts of He(g) (molar mass 4.00 g/mol) and CH₄(g) (molar mass 16.04 g/mol) are placed in two separate, identical 1.0 L rigid containers at 298 K. Assuming ideal behavior, how do the pressure, average kinetic energy, and root-mean-square speed of He(g) compare with those of CH₄(g)?",
      "clue": "Equal molar amounts of He(g) (molar mass 4.00 g/mol) and CH₄(g) (molar mass 16.04 g/mol)",
      "coach": "逐一核对三个物理量：① 由 PV = nRT 判压强；② 由温度 298 K 判平均动能；③ 令 ½mHe·vHe² = ½mCH₄·vCH₄² 求出速率之比！",
      "options": [
        "Both gases have the same pressure and the same average kinetic energy, while He atoms move at approximately twice the average speed of CH₄ molecules.",
        "Both gases have the same pressure and the same average speed, while CH₄ has four times the average kinetic energy of He.",
        "He exerts four times the pressure of CH₄ because He atoms move four times as fast as CH₄ molecules.",
        "CH₄ exerts greater pressure than He because CH₄ molecules have a greater mass and therefore collide with the walls with greater kinetic energy."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。两容器 n、V、T 完全相同，由 PV = nRT 知两气体压强完全相等；两气体同为 298 K，故平均动能 KEavg 相等。根据 KE = ½mv²，有 ½(4.00)vHe² = ½(16.04)vCH₄²，因此 vHe / vCH₄ = √(16.04 / 4.00) ≈ √4.01 ≈ 2.00，即 He 原子的平均速率约是 CH₄ 分子的 2 倍（He 质量小但撞得快、频次高，CH₄ 质量大但撞得慢、频次低，最终施加在单位面积器壁上的压强恰好相等）。B 错：同温下平均动能相等，速率不相等；C 错：速率比为 √4 = 2 而非 4，且压强相等；D 错：压强和平均动能均相等。"
    }
  ],
  "chemistry:3.6": [
    {
      "term": "Comparing Non-Ideal Gases by IMF",
      "translation": "同温同压下依据 IMF 比较不同气体的偏离程度",
      "skill": "6.D",
      "rule": "同温同压下，分子间作用力越强（如氢键 NH₃），越容易偏离理想气体定律。",
      "stem": "Equal molar samples of He(g), Ne(g), CH₄(g), and NH₃(g) are placed in separate rigid containers at 250 K and 10. atm. Which gas deviates MOST from ideal gas behavior under these conditions, and why?",
      "clue": "deviates MOST from ideal gas behavior under these conditions",
      "coach": "四种气体处于相同的低温高压条件（250 K, 10 atm），逐一识别四种气体的 IMF 类型（LDF、偶极力、氢键），谁的分子间吸引最强？",
      "options": [
        "He(g), because its extremely small atomic mass causes the highest collision speed with container walls.",
        "Ne(g), because monatomic noble gases cannot undergo elastic collisions at low temperature.",
        "NH₃(g), because its polar molecules experience strong intermolecular hydrogen bonding, making interparticle attractions significant.",
        "CH₄(g), because it contains five atoms per molecule and therefore has weaker London dispersion forces than He."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。He、Ne、CH₄ 均为非极性微粒，分子间仅存在较弱的 LDF；而 NH₃ 是极性分子且含 N–H 键，分子间可形成强氢键（以及偶极-偶极力与 LDF）。在较低温度（250 K）与较高压强（10 atm）下，NH₃ 分子间的强引力最显著地违背“无分子间作用力”的理想气体假设，因此偏离程度最大（实测压强明显低于理想值）。A 错：He 电子云极小、体积最小且 LDF 极弱，反而是最接近理想气体的；B 错：惰性气体碰撞在理想模型中视为弹性碰撞；D 错：CH₄ 的 LDF 比 He 更强而非更弱，但仍远弱于 NH₃ 的氢键。"
    },
    {
      "term": "Interpreting PV/(nRT) < 1 vs. > 1",
      "translation": "解读实测数据表中负偏离与正偏离的微观原因",
      "skill": "4.C",
      "rule": "PV/(nRT) < 1 是分子间引力拉低压强；PV/(nRT) > 1 是分子自身有限体积挤占自由空间。",
      "stem": "The ratio PV/(nRT) for 1.00 mol of CH₄(g) is measured at 200 K at two different pressures, as shown in the table below. Which statement correctly identifies the dominant cause of deviation at each pressure?",
      "clue": "dominant cause of deviation at each pressure",
      "table": {
        "columns": [
          "Pressure (atm)",
          "Temperature (K)",
          "Measured PV/(nRT)"
        ],
        "rows": [
          [
            "50. atm",
            "200 K",
            "0.78"
          ],
          [
            "600. atm",
            "200 K",
            "1.35"
          ]
        ]
      },
      "coach": "理想气体 PV/(nRT) = 1.00。先对比 0.78（< 1）和 1.35（> 1），分别对应“分子间引力主导”还是“分子有限体积主导”。",
      "options": [
        "At 50. atm, finite molecular volume dominates; at 600. atm, intermolecular attractions dominate.",
        "At 50. atm, intermolecular attractions lower P below ideal; at 600. atm, finite molecular volume raises PV/(nRT) above 1.",
        "At 50. atm, CH₄ decomposes into C and H₂; at 600. atm, CH₄ molecules stop colliding with the walls.",
        "At both pressures, deviations occur solely because CH₄ molecules lose kinetic energy during inelastic collisions."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。在 50. atm、200 K 下，PV/(nRT) = 0.78 < 1，说明分子间色散引力占主导——相邻 CH₄ 分子向内拉拽即将撞壁的分子，减弱了撞壁力度与频率，使实测压强低于理想值。在 600. atm 的极高压下，PV/(nRT) = 1.35 > 1，此时分子被极度压缩，CH₄ 分子自身的有限体积已占容器容积的很大比例，显著减少了分子的自由活动空间，导致实测 PV 乘积远大于理想值。A 错：正好把两个压强的成因颠倒；C、D 错：纯属无依据的化学分解或非弹性碰撞错误归因。"
    },
    {
      "term": "Conditions for Ideal Gas Behavior",
      "translation": "判定真实气体最接近理想行为的温压条件",
      "skill": "6.E",
      "rule": "最理想 = 最高温度（动能压倒 IMF）+ 最低压强（间距极大、分子体积可忽略）。",
      "stem": "Under which set of conditions will a sample of CO₂(g) behave MOST like an ideal gas?",
      "clue": "behave MOST like an ideal gas",
      "coach": "理想气体假设“无分子间引力”且“分子自身体积可忽略”。思考高温还是低温能克服引力？高压还是低压能让分子间距极大？",
      "options": [
        "220 K and 25 atm",
        "220 K and 0.50 atm",
        "500 K and 25 atm",
        "500 K and 0.50 atm"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。真实气体在高温、低压下最接近理想行为：在 500 K 下，CO₂ 分子拥有极高的平均动能，能够轻易克服分子间色散力，使引力效应几乎可忽略；在 0.50 atm 的低压下，分子间距非常大，CO₂ 分子自身的有限体积相对容器总体积微乎其微，且分子彼此靠近发生相互作用的概率极低。A（低温高压）是偏离最剧烈的条件；B（低温低压）下分子慢、引力仍有影响；C（高温高压）下分子拥挤、有限体积不可忽略。"
    }
  ],
  "chemistry:3.7": [
    {
      "term": "Stock Solution Dilution",
      "translation": "浓盐酸母液稀释体积计算",
      "skill": "5.F",
      "rule": "稀释前后溶质摩尔数守恒：M₁V₁ = M₂V₂，直接解出需移取的母液体积 V₁。",
      "stem": "A student needs to prepare 250.0 mL of 0.48 M HCl(aq) from a 6.0 M HCl(aq) stock solution. What volume of the 6.0 M HCl(aq) stock solution should be diluted to a final total volume of 250.0 mL?",
      "clue": "prepare 250.0 mL of 0.48 M HCl(aq) from a 6.0 M HCl(aq) stock solution",
      "coach": "确认四个量中已知哪三个（M₁ = 6.0 M, M₂ = 0.48 M, V₂ = 250.0 mL），代入稀释方程 M₁V₁ = M₂V₂ 求解 V₁，并注意不要把 V₁ 和 V₂ 放反！",
      "options": [
        "12 mL",
        "31 mL",
        "230. mL",
        "20. mL"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。稀释过程中 HCl 的总摩尔数守恒：n = M₂V₂ = 0.48 mol/L × 0.2500 L = 0.12 mol。由 M₁V₁ = M₂V₂ 得 V₁ = (0.48 M × 250.0 mL) / 6.0 M = 20. mL（两位有效数字，写作 20. mL）。操作时应先在 250 mL 容量瓶中加入适量蒸馏水，用移液管移入 20.0 mL 6.0 M HCl，冷却摇匀后再加蒸馏水定容至 250.0 mL 刻度线。A 错：仅算了 0.12 mol 错把小数点移位成 12 mL；B 错：将 6.0 / (0.48 × 0.250) 算反或误算；C 错：230. mL 是需要加入的蒸馏水近似体积（250 − 20），而非题干所问的 6.0 M 母液体积。"
    },
    {
      "term": "Common Ion Concentration in Mixed Solutions",
      "translation": "两种氯化物溶液混合后的氯离子浓度计算",
      "skill": "5.F",
      "rule": "先按化学式角标算各来源 Cl⁻ 摩尔数之和，再除以混合总体积 Vtotal。",
      "stem": "A student mixes 100. mL of 0.20 M NaCl(aq) with 150. mL of 0.30 M CaCl₂(aq). Assuming that the volumes are additive and no reaction occurs, what is the molar concentration of Cl⁻(aq) in the resulting mixture?",
      "clue": "mixes 100. mL of 0.20 M NaCl(aq) with 150. mL of 0.30 M CaCl₂(aq)",
      "coach": "注意 CaCl₂ 每摩尔提供 2 摩尔 Cl⁻！先分别算出两份溶液提供的 Cl⁻ 摩尔数并相加，最后除以总体积 0.100 L + 0.150 L = 0.250 L。",
      "options": [
        "0.26 M",
        "0.44 M",
        "0.50 M",
        "0.80 M"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。NaCl 与 CaCl₂ 均为强电解质，在水中完全电离：100. mL 0.20 M NaCl 提供 n(Cl⁻) = 0.100 L × 0.20 mol/L × 1 = 0.020 mol；150. mL 0.30 M CaCl₂ 提供 n(Cl⁻) = 0.150 L × 0.30 mol/L × 2 = 0.090 mol。混合后总 Cl⁻ 摩尔数 = 0.020 + 0.090 = 0.110 mol，总体积 Vtotal = 0.100 L + 0.150 L = 0.250 L，故 [Cl⁻] = 0.110 mol / 0.250 L = 0.44 M。A 错：忘记乘以 CaCl₂ 中 Cl⁻ 的角标 2，误算 (0.020 + 0.045)/0.250 = 0.26 M；C 错：直接把两原始浓度相加 0.20 + 0.30；D 错：忽略混合稀释，直接算 0.20 + 2×0.30 = 0.80 M。"
    },
    {
      "term": "Volumetric Flask Error Analysis",
      "translation": "容量瓶定容过线对溶液实际浓度的影响",
      "skill": "2.E",
      "rule": "紧盯 M = n/V：定容加水超过刻度线 → V 偏大、n 不变 → 实际浓度 M 偏低。",
      "stem": "To prepare 250.0 mL of 0.2000 M NaCl(aq), a student accurately weighs 2.922 g of dry NaCl(s) (molar mass 58.44 g/mol), dissolves it completely in a 250.0 mL volumetric flask, and accidentally adds distilled water until the bottom of the meniscus is above the etched calibration mark. How does this procedural error affect the actual molarity of the prepared solution?",
      "clue": "adds distilled water until the bottom of the meniscus is above the etched calibration mark",
      "coach": "先核对 2.922 g / 58.44 g/mol = 0.05000 mol 是否恰好对应目标浓度，再看定容过线改变了 M = n/V 中的分子还是分母。",
      "options": [
        "The actual molarity is higher than 0.2000 M because additional water increases the dissociation of NaCl.",
        "The actual molarity is unchanged because the exact mass of NaCl was dissolved.",
        "The actual molarity is lower than 0.2000 M because the total solution volume is greater than 250.0 mL while the moles of NaCl remain constant.",
        "The actual molarity is higher than 0.2000 M because the meniscus reading error decreases the effective volume of solvent."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。准确称量的 2.922 g NaCl 对应 n = 2.922 / 58.44 = 0.05000 mol，若准确配至 250.0 mL (0.2500 L) 则 M = 0.05000 / 0.2500 = 0.2000 M。由于蒸馏水加过了刻度线，溶液总体积 V > 0.2500 L 而溶质摩尔数 n 仍为 0.05000 mol，根据 M = n/V，分母增大导致实际浓度低于 0.2000 M（溶液被过度稀释）。A 错：NaCl 本已是强电解质（100% 电离），多加水只会稀释而不会提高浓度；B 错：浓度不仅取决于 n，还取决于溶液总体积 V；D 错：液面高于刻度线意味着体积偏大而非偏小。"
    }
  ],
  "chemistry:3.8": [
    {
      "term": "Ion–Dipole Hydration Orientation & Ratio",
      "translation": "MgCl₂ 水溶液的离子计量比与水合定向模型",
      "skill": "3.C",
      "rule": "MgCl₂ 电离为 1 Mg²⁺ : 2 Cl⁻；Mg²⁺ 吸引水分子 δ⁻ 氧端，Cl⁻ 吸引水分子 δ⁺ 氢端。",
      "stem": "Which particulate-level description correctly represents an aqueous solution of MgCl₂(aq), including both ion stoichiometry and the orientation of surrounding H₂O molecules?",
      "clue": "an aqueous solution of MgCl₂(aq), including both ion stoichiometry and the orientation of surrounding H₂O molecules",
      "coach": "先写电离方程式 MgCl₂(s) → Mg²⁺(aq) + 2 Cl⁻(aq) 确定离子数目比，再根据“异性相吸”核对水分子氧端 (δ⁻) 与氢端 (δ⁺) 的指向。",
      "options": [
        "One Mg²⁺ ion for every two Cl⁻ ions, with the partially negative oxygen atoms of H₂O oriented toward Mg²⁺ and the partially positive hydrogen atoms of H₂O oriented toward Cl⁻.",
        "One Mg²⁺ ion for every two Cl⁻ ions, with the partially positive hydrogen atoms of H₂O oriented toward Mg²⁺ and the partially negative oxygen atoms of H₂O oriented toward Cl⁻.",
        "Two Mg²⁺ ions for every one Cl⁻ ion, with oxygen atoms of H₂O oriented toward Mg²⁺ and hydrogen atoms oriented toward Cl⁻.",
        "Intact neutral MgCl₂ molecules surrounded randomly by H₂O molecules with no preferred dipole orientation."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。MgCl₂ 为可溶性强电解质，在水中完全电离为 1 个 Mg²⁺ 与 2 个 Cl⁻（1:2 比例以保持电中性）。水分子是极性分子，O 原子电负性大带 δ⁻，H 原子带 δ⁺；根据静电异性相吸，水分子的 δ⁻ 氧端朝向带正电的 Mg²⁺，δ⁺ 氢端朝向带负电的 Cl⁻，形成稳定的离子-偶极水合层。B 错：水分子极性朝向完全画反（同性相斥）；C 错：离子比例错写成 2:1（违背电中性）；D 错：MgCl₂ 是强电解质，在水中不会以完整中性分子存在。"
    },
    {
      "term": "Polyatomic Ion Integrity in Solution",
      "translation": "含多原子离子强电解质 KNO₃(aq) 的微粒图识别",
      "skill": "3.B",
      "rule": "离子化合物溶解只拆开离子键，多原子离子 NO₃⁻ 内部的 N–O 共价键保持完整！",
      "stem": "Solid potassium nitrate, KNO₃(s), dissolves completely in water to form a clear, electrically conductive solution. Which particulate-level model accurately depicts the solute species present in KNO₃(aq)?",
      "clue": "dissolves completely in water to form a clear, electrically conductive solution",
      "coach": "KNO₃ 由 K⁺ 阳离子与 NO₃⁻ 硝酸根多原子阴离子构成。想一想溶解时哪些键会断开，哪些共价键绝不会断开？",
      "options": [
        "Separated K⁺, N³⁻, and O²⁻ ions in a 1 : 1 : 3 ratio.",
        "Neutral, intact KNO₃ formula units clustered together because nitrate compounds are nonelectrolytes.",
        "Separated hydrated K⁺ cations and intact trigonal-planar NO₃⁻ polyatomic anions in a 1 : 1 ratio.",
        "Separated K⁺ cations and three individual NO⁻ ions per K⁺ ion."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。KNO₃ 是可溶性离子化合物（所有钾盐与硝酸盐均易溶），溶于水时 K⁺ 与 NO₃⁻ 之间的离子键被离子-偶极水合作用克服而解离为自由移动的 K⁺(aq) 与 NO₃⁻(aq)（1:1 比例，故溶液强导电）；而 NO₃⁻ 内部的 N–O 共价键非常牢固，在溶解过程中保持完整的平面三角形多原子离子结构。A 错：把多原子离子内的共价键错误拆成单原子离子；B 错：KNO₃ 是强电解质，并非不导电的非电解质；D 错：化学式拆解完全违背硝酸根组成与电荷守恒。"
    },
    {
      "term": "Particulate Snapshot of Dilution",
      "translation": "溶液稀释后等体积微观切片中的粒子计数",
      "skill": "4.B",
      "rule": "总体积翻倍 → 摩尔浓度减半 → 等体积微观框内的溶质离子数精确减半！",
      "stem": "A microscopic representation of a 50. mL sample of 0.10 M NaCl(aq) shows 4 Na⁺ ions and 4 Cl⁻ ions (water molecules omitted for clarity). Assuming volumes are additive, if 50. mL of distilled water is added to this sample and mixed thoroughly, how many solute ions should appear in an identical-volume (50. mL) representation of the resulting diluted solution?",
      "clue": "an identical-volume (50. mL) representation of the resulting diluted solution",
      "coach": "计算加入 50. mL 纯水后的总体积（50 + 50 = 100. mL）与稀释后浓度，再思考同样大小的 50. mL 切片里应包含总溶质的几分之几。",
      "options": [
        "4 Na⁺ ions and 4 Cl⁻ ions",
        "2 Na⁺ ions and 2 Cl⁻ ions",
        "2 Na⁺ ions and 4 Cl⁻ ions",
        "8 Na⁺ ions and 8 Cl⁻ ions"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。向 50. mL 0.10 M NaCl(aq) 中加入 50. mL 蒸馏水后，总体积翻倍至 100. mL，由 M₁V₁ = M₂V₂ 得稀释后浓度减半为 M₂ = 0.050 M。虽然整个 100. mL 烧杯内溶质总粒子数仍对应原来的 4 对离子，但在一个与原图体积相同的 50. mL 切片框（identical-volume representation）中，粒子密度减半，因此应显示 2 个 Na⁺ 和 2 个 Cl⁻（仍保持 1:1 电中性）。A 错：混淆了“整个烧杯总粒子数”与“等体积切片浓度”；C 错：违背电中性原则；D 错：稀释降低了浓度，粒子数不可能翻倍。"
    }
  ],
  "chemistry:3.9": [
    {
      "term": "Paper Chromatography & Rf Calculation",
      "translation": "纸层析 Rf 值计算与染料极性排序",
      "skill": "5.F",
      "rule": "极性纸（固定相）+ 非极性己烷（流动相）：Rf 越小越亲极性纸（最极性），Rf 越大越亲己烷（最非极性）。",
      "stem": "A student separates a mixture of three dyes (X, Y, and Z) using paper chromatography with polar cellulose paper as the stationary phase and nonpolar hexane as the mobile phase. When the solvent front has traveled 8.0 cm from the origin line, the distances traveled by the three dyes are recorded below. Which dye is the MOST polar, and what is the Rf value of the LEAST polar dye?",
      "clue": "polar cellulose paper as the stationary phase and nonpolar hexane as the mobile phase",
      "table": {
        "columns": [
          "Dye",
          "Distance from Origin (cm)",
          "Distance of Solvent Front (cm)"
        ],
        "rows": [
          [
            "X",
            "6.4",
            "8.0"
          ],
          [
            "Y",
            "4.0",
            "8.0"
          ],
          [
            "Z",
            "1.6",
            "8.0"
          ]
        ]
      },
      "coach": "先确定固定相（极性）和流动相（非极性），判断最极性的染料会紧粘在纸上（走得最近）还是随己烷跑得最远，再用 Rf = dsolute / dsolvent front 计算最非极性染料的 Rf。",
      "options": [
        "Dye X is most polar; least polar dye has Rf = 0.20.",
        "Dye X is most polar; least polar dye has Rf = 0.80.",
        "Dye Z is most polar; least polar dye has Rf = 0.20.",
        "Dye Z is most polar; least polar dye has Rf = 0.80."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。固定相纤维素纸为极性，流动相己烷为非极性。极性越强的染料与极性纤维素纸之间的偶极/氢键作用越强，滞留越严重、移动距离最短，故移动仅 1.6 cm 的 Dye Z 最极性（Rf = 1.6 / 8.0 = 0.20）。最非极性的染料与非极性己烷流动相亲和力最强，移动距离最远，即 Dye X（6.4 cm），其 Rf = 6.4 cm / 8.0 cm = 0.80。A、B 错：把极性与非极性的亲和方向判反；C 错：误把最极性染料 Z 的 Rf (0.20) 当成了最非极性染料 X 的 Rf。"
    },
    {
      "term": "Distillation Based on IMF & Boiling Point",
      "translation": "互溶液体混合物的蒸馏先后顺序与 IMF 解释",
      "skill": "2.C",
      "rule": "互溶液体蒸馏：纯态分子间作用力最弱者蒸气压最高、沸点最低，最先被蒸出收集。",
      "stem": "A homogeneous mixture containing equal volumes of acetone (CH₃COCH₃, bp 56 °C), ethanol (CH₃CH₂OH, bp 78 °C), and water (H₂O, bp 100 °C) is separated by fractional distillation. Which component is collected FIRST in the distillate, and why?",
      "clue": "separated by fractional distillation. Which component is collected FIRST in the distillate",
      "coach": "对比三种液体的沸点与各自纯态时的 IMF 类型（谁不能自身形成分子间氢键？），记住蒸馏先出来的是沸点最低、最易挥发的组分。",
      "options": [
        "Acetone, because it cannot form hydrogen bonds with other acetone molecules, giving it the weakest intermolecular forces, highest vapor pressure, and lowest boiling point.",
        "Water, because it has the smallest molar mass and therefore vaporizes fastest at any temperature.",
        "Ethanol, because its boiling point is intermediate between acetone and water.",
        "Water, because its extensive hydrogen-bonding network pushes it out of the liquid phase first."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。在纯态下，水和乙醇均含 O–H 键，分子间可形成强氢键（其中每个 H₂O 可形成更多氢键网络，沸点高达 100 °C；乙醇为 78 °C）；而丙酮 (CH₃COCH₃) 中所有 H 均连在 C 上，纯丙酮分子间不能形成氢键，仅靠较弱的偶极-偶极力与 LDF 结合，因此 IMF 最弱、同温下蒸气压最高、沸点最低（56 °C），加热时最先汽化并在冷凝管中首先被收集。B 错：摩尔质量小不等于沸点低，水因强氢键沸点反而最高；C 错：乙醇沸点高于丙酮，会在丙酮之后蒸出；D 错：强氢键会把分子牢牢拉在液相中，使水最后才蒸出。"
    },
    {
      "term": "Column Chromatography Elution Order",
      "translation": "极性硅胶柱层析的洗脱顺序预测",
      "skill": "2.D",
      "rule": "极性硅胶柱 + 非极性戊烷洗脱剂：非极性组分最不受柱子挽留，最先流出层析柱！",
      "stem": "A mixture of two colorless organic compounds, polar Compound P and nonpolar Compound N, is loaded onto a chromatography column packed with polar silica gel (SiO₂) as the stationary phase and eluted with nonpolar pentane (C₅H₁₂) as the mobile phase. Which compound elutes from the column FIRST, and why?",
      "clue": "packed with polar silica gel (SiO₂) as the stationary phase and eluted with nonpolar pentane (C₅H₁₂)",
      "coach": "在柱层析中，先从底部流出的（elutes first）是在柱子中跑得最快的组分。比较 P 与 N 谁更亲和非极性流动相（戊烷）而较少被极性硅胶吸附。",
      "options": [
        "Compound P elutes first because polar molecules have stronger London dispersion forces with pentane.",
        "Compound P elutes first because it forms strong dipole–dipole interactions with the polar silica gel, pushing it down the column.",
        "Compound N elutes first because it interacts weakly with the polar silica stationary phase and has stronger favorable LDF interactions with the nonpolar pentane mobile phase.",
        "Both compounds elute simultaneously because pentane dissolves all organic compounds equally."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。硅胶 (SiO₂) 是极性固定相，戊烷 (C₅H₁₂) 是非极性流动相。非极性化合物 N 与极性硅胶的吸引很弱，却能与非极性戊烷形成良好的 LDF 相互作用，因此主要停留在流动相中并随戊烷快速通过层析柱、最先洗脱流出；而极性化合物 P 与极性硅胶形成强偶极-偶极/氢键吸附，被牢牢滞留在固定相上，流出得慢得多。A 错：极性分子与非极性戊烷亲和力较弱；B 错：与固定相强结合会拖慢流速，而非加快流出；D 错：固定相吸附差异正是色谱能分离两者的根本原因。"
    }
  ],
  "chemistry:3.10": [
    {
      "term": "Alcohol Chain Length & Water Solubility",
      "translation": "醇类非极性碳链长度对水溶性的影响",
      "skill": "4.C",
      "rule": "醇类碳链越长，非极性疏水区占比越大，破坏水–水氢键而无足够补偿，水溶性急剧下降。",
      "stem": "The table below shows the aqueous solubilities of four straight-chain alcohols at 20 °C. Which statement best explains why solubility in water decreases sharply from methanol to 1-hexanol?",
      "clue": "solubility in water decreases sharply from methanol to 1-hexanol",
      "table": {
        "columns": [
          "Alcohol",
          "Formula",
          "Solubility in Water (g / 100 mL at 20 °C)"
        ],
        "rows": [
          [
            "Methanol",
            "CH₃OH",
            "Miscible (∞)"
          ],
          [
            "1-Propanol",
            "CH₃CH₂CH₂OH",
            "Miscible (∞)"
          ],
          [
            "1-Butanol",
            "CH₃(CH₂)₃OH",
            "7.9"
          ],
          [
            "1-Hexanol",
            "CH₃(CH₂)₅OH",
            "0.59"
          ]
        ]
      },
      "coach": "观察四种醇分子共同的结构部分（都有 1 个 –OH）和变化的部分（碳氢链越来越长）。思考长碳氢链塞进水分子之间时，破坏了什么力、又形成了什么力？",
      "options": [
        "The –OH group of 1-hexanol loses its ability to form hydrogen bonds with water molecules.",
        "As the nonpolar hydrocarbon chain lengthens, a larger hydrophobic region disrupts strong water–water hydrogen bonds while forming only weak dipole–induced dipole and LDF interactions with water.",
        "Longer hydrocarbon chains experience strong electrostatic repulsion from the oxygen atoms of water molecules.",
        "Methanol dissociates completely into CH₃⁺ and OH⁻ ions in water, whereas 1-hexanol remains molecular."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。四种醇都各含 1 个极性 –OH 基团，理论上都能与水形成氢键。但从甲醇到正己醇，非极性碳氢长链（CH₃(CH₂)₅–）不断加长，分子整体越来越偏向非极性：将庞大的非极性烃链插入水中会破坏大量强水–水氢键，而烃链与水之间只能形成极弱的偶极-诱导偶极与 LDF 作用，不足以补偿拆散水氢键的代价，因此水溶性从任意互溶暴跌至 0.59 g/100 mL。A 错：1-己醇的 –OH 仍可与水形成氢键，只是被庞大的非极性链盖过；C 错：非极性烃链与水并非静电排斥；D 错：醇类在水中是分子型非电解质，不会电离成 CH₃⁺ 和 OH⁻。"
    },
    {
      "term": "Nonpolar Solute in Polar vs. Nonpolar Solvent",
      "translation": "非极性 I₂ 在己烷与水中溶解度差异的 IMF 机制",
      "skill": "6.D",
      "rule": "I₂ 易溶于己烷因新旧皆为相当的 LDF；难溶于水因弱的 H₂O–I₂ 作用补偿不了强水–水氢键。",
      "stem": "Solid iodine, I₂(s), is very soluble in liquid hexane, C₆H₁₄(l), forming a deep violet solution, but is only very slightly soluble in liquid water, H₂O(l). Which explanation best accounts for this difference in terms of intermolecular forces?",
      "clue": "very soluble in liquid hexane, C₆H₁₄(l), forming a deep violet solution, but is only very slightly soluble in liquid water",
      "coach": "分别列出三种关键作用力：① I₂–I₂；② 溶剂–溶剂（己烷–己烷 vs. 水–水）；③ 溶质–溶剂（I₂–己烷 vs. I₂–水），比较在哪个溶剂中能量收支更匹配。",
      "options": [
        "I₂ reacts chemically with hexane to form covalent C–I bonds, whereas I₂ does not react with water.",
        "I₂ molecules are strongly repelled by polar H₂O molecules due to like-charge electrostatic repulsion.",
        "Hexane molecules form strong hydrogen bonds with I₂ molecules, pulling I₂ out of its crystal lattice.",
        "I₂–hexane LDFs match the solute and solvent LDFs broken, whereas weak H₂O–I₂ attractions cannot offset disrupting strong H₂O–H₂O hydrogen bonds."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。I₂ 与己烷均为非极性分子，纯 I₂ 内部、纯己烷内部及混合后新形成的 I₂–己烷之间都是伦敦色散力（LDF），彼此强度匹配，新作用力能够补偿打破原有 LDF 的代价，故极易溶解。相反，纯水中存在极强的分子间氢键网络，而水分子与非极性 I₂ 之间只能产生微弱的偶极-诱导偶极与 LDF 作用，远不足以补偿破坏水–水氢键的能量需求，故 I₂ 在水中几乎不溶。A 错：溶解是物理过程，未生成 C–I 键；B 错：不存在所谓“同号电荷排斥”；C 错：己烷与 I₂ 均不能形成氢键。"
    },
    {
      "term": "Predicting Highest Aqueous Solubility",
      "translation": "由分子结构预测最高水溶性物质（多羟基优势）",
      "skill": "4.B",
      "rule": "比水溶性看“极性氢键位点 / 非极性碳链”比率：乙二醇含 2 个 –OH 且仅 2 个碳，水溶性最高！",
      "stem": "Which of the following organic liquids is expected to have the HIGHEST solubility in water at 25 °C?",
      "clue": "HIGHEST solubility in water at 25 °C",
      "coach": "逐一比较四个分子的极性官能团数量（能否作氢键供体与受体）以及非极性碳链长度，谁既有多重氢键能力又没有冗长的疏水尾巴？",
      "options": [
        "CH₃(CH₂)₄CH₃ (hexane)",
        "CH₃OCH₂CH₂CH₂CH₃ (butyl methyl ether)",
        "HOCH₂CH₂OH (ethylene glycol)",
        "CH₃CH₂CH₂CH₂CH₂OH (1-pentanol)"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。乙二醇 (HOCH₂CH₂OH) 仅含 2 个碳原子，却拥有 2 个极性 –OH 基团，既可作为氢键供体又可作为氢键受体，能够与周围大量水分子形成密集的分子间氢键，且几乎无疏水长链干扰，因此与水完全任意互溶（常作防冻液）。A 错：己烷完全非极性，几乎不溶于水；B 错：丁基甲醚含 4 碳疏水丁基且不能提供氢键供体 H，在水中溶解度很低；D 错：1-戊醇虽有 1 个 –OH，但 5 碳疏水链较大，水溶性显著低于乙二醇（约 2.2 g/100 mL）。"
    }
  ],
  "chemistry:3.11": [
    {
      "term": "Matching Spectral Regions to Transitions",
      "translation": "为键振动分析与电子跃迁选择对应电磁波段",
      "skill": "4.A",
      "rule": "化学键伸缩/弯曲振动用红外 (IR)，价电子跃迁/有色溶液分析用紫外-可见光 (UV-Vis)。",
      "stem": "A chemist performs two separate spectroscopic analyses: (1) detecting stretching and bending vibrations of C=O and O–H bonds in an organic liquid, and (2) inducing valence electronic transitions in a blue aqueous Cu²⁺ complex. Which regions of the electromagnetic spectrum are used in analyses (1) and (2), respectively?",
      "clue": "detecting stretching and bending vibrations of C=O and O–H bonds in an organic liquid, and (2) inducing valence electronic transitions",
      "table": {
        "columns": [
          "Spectral Region",
          "Typical Wavelength Range",
          "Primary Molecular Transition"
        ],
        "rows": [
          [
            "Microwave",
            "1 mm – 1 m",
            "Molecular rotation"
          ],
          [
            "Infrared (IR)",
            "700 nm – 1 mm",
            "Bond vibration (stretching/bending)"
          ],
          [
            "UV–Visible",
            "10 nm – 700 nm",
            "Valence electronic transitions"
          ]
        ]
      },
      "coach": "抓住两项实验中的关键词：“stretching and bending vibrations”与“valence electronic transitions”，对照电磁波谱三段分工即可锁定。",
      "options": [
        "(1) Microwave; (2) Infrared",
        "(1) UV–Visible; (2) Infrared",
        "(1) Infrared; (2) UV–Visible",
        "(1) Infrared; (2) Microwave"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。红外辐射（IR）的光子能量恰好与分子中化学键伸缩（stretching）和弯曲（bending）的振动能级间距匹配，广泛用于鉴定有机官能团（如 C=O、O–H）；紫外-可见光（UV-Vis）光子能量更高，能够激发有色过渡金属配合物（如蓝色 Cu²⁺ 水合配离子）中的价电子发生能级跃迁。A、B、D 均将红外（振动）、紫外-可见（电子跃迁）或微波（转动）错误配对。"
    },
    {
      "term": "Ordering Wavelengths Across Transitions",
      "translation": "按吸收光子波长从短到长排列三类分子跃迁",
      "skill": "1.B",
      "rule": "能量 E：电子 > 振动 > 转动；因为 E = hc/λ 反比，波长 λ 从短到长恰好同为：电子 < 振动 < 转动！",
      "stem": "In a given molecule, rotational transitions require the smallest energy gap, vibrational transitions require an intermediate energy gap, and valence electronic transitions require the largest energy gap. Which ranking correctly orders the wavelengths (λ) of the photons absorbed by these three transitions from SHORTEST to LONGEST?",
      "clue": "orders the wavelengths (λ) of the photons absorbed by these three transitions from SHORTEST to LONGEST",
      "coach": "先写能量高低：E(电子) > E(振动) > E(转动)。由 E = hc/λ 可知，能量越大、波长越短！务必看清题目要的是“从短到长 (SHORTEST to LONGEST)”。",
      "options": [
        "Electronic (UV–Vis) < Vibrational (IR) < Rotational (Microwave)",
        "Rotational (Microwave) < Vibrational (IR) < Electronic (UV–Vis)",
        "Vibrational (IR) < Electronic (UV–Vis) < Rotational (Microwave)",
        "Electronic (UV–Vis) < Rotational (Microwave) < Vibrational (IR)"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。光子能量与波长成反比（E = hc/λ）：跃迁所需能量越大，吸收的光子波长越短。三类跃迁的能量顺序为 ΔE(电子) > ΔE(振动) > ΔE(转动)，因此对应吸收光子的波长从短到长依次为：电子跃迁（UV-Vis，最短波长） < 振动跃迁（IR，中等波长） < 转动跃迁（Microwave，最长波长）。B 错：把波长排成了能量/频率顺序（从长到短反了）；C、D 错：把振动、转动与电子能级的顺序弄混。"
    },
    {
      "term": "Microwave Absorption & Molecular Rotation",
      "translation": "解释微波为何仅激发水分子转动而不断裂 O–H 键",
      "skill": "6.D",
      "rule": "微波光子频率低、能量极小，仅匹配分子转动能级差，远低于激发电子跃迁或打断 O–H 共价键所需能量。",
      "stem": "When liquid water is exposed to microwave radiation in a microwave oven, polar H₂O molecules absorb photons and heat up, yet no O–H covalent bonds are broken. Which statement best explains this observation?",
      "clue": "polar H₂O molecules absorb photons and heat up, yet no O–H covalent bonds are broken",
      "coach": "思考微波在电磁波谱中的能量位置：它对应哪一类分子运动？与 O–H 键能（约 463 kJ/mol，需深紫外光）相比如何？",
      "options": [
        "Microwave photons have higher frequencies than UV photons, so they pass through O–H bonds without interacting.",
        "Microwave photons have low frequencies and low energies that match the small quantized energy gaps between molecular rotational states, far below the energy required to break O–H covalent bonds.",
        "Water molecules cannot absorb any radiation capable of breaking O–H bonds because hydrogen bonding completely protects covalent bonds.",
        "Microwave photons excite core 1s electrons of oxygen atoms, which then release heat without affecting O–H bonds."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。微波属于低频、长波、低能电磁辐射，其单个光子能量极小，恰好匹配极性 H₂O 分子相邻转动能级（rotational states）之间的微小能量差；吸收微波后水分子转动加剧并通过碰撞将能量转化为热能，而该光子能量比打断 O–H 共价键所需的能量（约 463 kJ/mol，对应高能深紫外光）低了数个数量级，故无法断键。A 错：微波频率远低于而非高于紫外光；C 错：高能深紫外光确实能光解水分子打断 O–H 键；D 错：激发氧原子 1s 芯电子需要极高能量的 X 射线，微波完全不可能做到。"
    }
  ],
  "chemistry:3.12": [
    {
      "term": "Single-Photon Energy from Wavelength",
      "translation": "由绿光激光波长计算单个光子能量",
      "skill": "5.F",
      "rule": "先化 532 nm = 5.32 × 10⁻⁷ m，再用 E = hc/λ 算得单光子能量（必在 10⁻¹⁹ J 量级）。",
      "stem": "A green laser pointer emits monochromatic light with a wavelength of 532 nm. What is the energy of a single photon emitted by this laser?",
      "clue": "emits monochromatic light with a wavelength of 532 nm. What is the energy of a single photon",
      "coach": "将波长 532 nm 转换为米（× 10⁻⁹ m），再代入 E = hc/λ（h = 6.626 × 10⁻³⁴ J·s，c = 2.998 × 10⁸ m·s⁻¹），并检查数量级是否落在可见光典型的 10⁻¹⁹ J 区间。",
      "options": [
        "3.73 × 10⁻²⁸ J",
        "5.64 × 10¹⁴ J",
        "1.06 × 10⁻³¹ J",
        "3.73 × 10⁻¹⁹ J"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。先将波长单位换算为米：λ = 532 nm = 532 × 10⁻⁹ m = 5.32 × 10⁻⁷ m。代入公式 E = hc/λ = (6.626 × 10⁻³⁴ J·s × 2.998 × 10⁸ m·s⁻¹) / (5.32 × 10⁻⁷ m) = (1.9865 × 10⁻²⁵ J·m) / (5.32 × 10⁻⁷ m) = 3.734 × 10⁻¹⁹ J ≈ 3.73 × 10⁻¹⁹ J（三位有效数字）。A 错：直接把 532 当作米代入，漏乘 10⁻⁹；B 错：5.64 × 10¹⁴ s⁻¹ 是该绿光的频率 ν = c/λ，忘记再乘以普朗克常数 h；C 错：误将 h × c × λ 相乘而非除以 λ。"
    },
    {
      "term": "Maximum Wavelength to Break a Chemical Bond",
      "translation": "由 Cl–Cl 摩尔键能计算光解断键的最大波长",
      "skill": "5.F",
      "rule": "kJ/mol → ×1000 ÷ NA 得单键焦耳能，再用 λmax = hc/E 求出最大波长并换回 nm。",
      "stem": "The bond dissociation energy of the Cl–Cl bond in Cl₂(g) is 242 kJ/mol. What is the MAXIMUM wavelength (in nm) of a photon that has enough energy to break a single Cl–Cl bond?",
      "clue": "bond dissociation energy of the Cl–Cl bond in Cl₂(g) is 242 kJ/mol. What is the MAXIMUM wavelength",
      "coach": "两步换算不能漏：① 把 242 kJ/mol 转为单根键的能量（J/bond），别忘 × 1000 和 ÷ NA；② 用 λ = hc/E 算出波长（m）并除以 10⁻⁹ 化为 nm！",
      "options": [
        "242 nm",
        "494 nm",
        "821 nm",
        "0.494 nm"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。第一步，计算打断 1 根 Cl–Cl 键所需的最小单光子能量：E = (242 kJ/mol × 1000 J/kJ) / (6.022 × 10²³ mol⁻¹) = 4.0186 × 10⁻¹⁹ J。第二步，由 E = hc/λ 变形得最大波长 λmax = hc/E = (6.626 × 10⁻³⁴ J·s × 2.998 × 10⁸ m·s⁻¹) / (4.0186 × 10⁻¹⁹ J) = 4.943 × 10⁻⁷ m。第三步，换算为纳米：4.943 × 10⁻⁷ m × (10⁹ nm / 1 m) = 494 nm（蓝绿光边界，三位有效数字）。A 错：把键能数值 242 直接当成波长；C 错：代入常数或公式算术错误；D 错：未将 kJ 乘以 1000 化为 J，导致波长缩小了 1000 倍。"
    },
    {
      "term": "Effect of Increasing Light Intensity Below Threshold",
      "translation": "低于断键能量阈值时增大光强的量子效应判别",
      "skill": "6.E",
      "rule": "红光单光子能量低于阈值时，增大光强只增加低能光子数量，依然无法打断任何一根 Cl–Cl 键！",
      "stem": "Breaking a Cl–Cl bond in Cl₂(g) requires a photon with wavelength λ ≤ 494 nm. When a sample of Cl₂(g) is irradiated with red light (λ = 650 nm), no Cl–Cl bonds are broken. What happens if the intensity (brightness) of the 650 nm red light is tripled?",
      "clue": "intensity (brightness) of the 650 nm red light is tripled",
      "coach": "区分“光强（intensity）”与“波长（λ）”各自控制的物理量：把 650 nm 红光调亮三倍，每个光子的能量变了吗？",
      "options": [
        "Still no Cl–Cl bonds are broken, because increasing intensity increases only the number of photons per second while each individual 650 nm photon still has less energy than the Cl–Cl bond energy.",
        "Cl–Cl bonds now break readily because tripling the intensity triples the energy of each red photon.",
        "Cl–Cl bonds break at one-third the rate observed with 494 nm light because three red photons combine to equal one blue photon.",
        "The wavelength of the red light decreases to 217 nm when its intensity is tripled, allowing bond cleavage."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。单个光子的能量完全由波长（或频率）决定（E = hc/λ）。650 nm 红光的波长大于最大允许波长 494 nm，因此单个红光光子能量（3.06 × 10⁻¹⁹ J）低于单根 Cl–Cl 键能（4.02 × 10⁻¹⁹ J）。把光强提高到原来的三倍，只会使每秒射向样品的光子数量增至三倍，但每个光子的能量保持不变，因此依然无法打断任何一根 Cl–Cl 键。B 错：光强不改变单光子能量；C 错：普通照射条件下化学键不会同时吸收多个低于阈值的光子叠加能量；D 错：改变光强不会改变光的波长或颜色。"
    }
  ],
  "chemistry:3.13": [
    {
      "term": "Beer–Lambert Calibration Curve Calculation",
      "translation": "由比尔-朗伯校准曲线求未知液浓度与斜率",
      "skill": "5.F",
      "rule": "先用标准点算斜率 εb = A/c = 8.0 M⁻¹，再由未知液 A = 0.40 直接得 c = 0.40 / 8.0 = 0.050 M。",
      "stem": "The Beer–Lambert calibration plot shown was constructed using four standard solutions of a colored solute in a 1.00 cm cuvette: (0.020 M, 0.16), (0.040 M, 0.32), (0.060 M, 0.48), and (0.080 M, 0.64). When an unknown solution of the same solute is measured in the same cuvette at the same wavelength, its absorbance is 0.40. What is the concentration of the unknown solution and the slope (εb) of the calibration line?",
      "clue": "its absorbance is 0.40. What is the concentration of the unknown solution and the slope (εb)",
      "figure": "chem-fig-beer-lambert",
      "coach": "在图中或题干数据点里任取一组标准点算斜率 slope = ΔA / Δc = εb（确认直线过原点），再用 c = A / (εb) 计算 A = 0.40 对应的浓度！",
      "options": [
        "c = 0.032 M; slope εb = 8.0 M⁻¹",
        "c = 0.050 M; slope εb = 0.125 M⁻¹",
        "c = 0.050 M; slope εb = 8.0 M⁻¹",
        "c = 0.32 M; slope εb = 8.0 M⁻¹"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。校准直线过原点 (0, 0)，任选标准点计算斜率：εb = A / c = 0.16 / 0.020 M = 0.32 / 0.040 M = 0.48 / 0.060 M = 0.64 / 0.080 M = 8.0 M⁻¹（因光程 b = 1.00 cm，故摩尔吸光系数 ε = 8.0 M⁻¹·cm⁻¹）。已知未知液吸光度 A = 0.40，由 A = εbc 得 c = A / (εb) = 0.40 / (8.0 M⁻¹) = 0.050 M（在图上也正好位于 0.040 M [A=0.32] 与 0.060 M [A=0.48] 的正中间！）。A 错：把 A 与斜率相乘或读错纵横坐标；B 错：把斜率算反成 Δc/ΔA = 1/8.0 = 0.125；D 错：把 0.40 × 0.80 误算成 0.32 M。"
    },
    {
      "term": "Cuvette Residual Water Error Analysis",
      "translation": "比色皿残留蒸馏水对吸光度与测定浓度的影响",
      "skill": "2.E",
      "rule": "比色皿残留水滴 → 稀释待测未知液 → 实际浓度降低 → 测得 A 偏低 → 算出的未知浓度偏低。",
      "stem": "Before measuring the absorbance of an unknown CuSO₄(aq) solution, a student rinses the cuvette with distilled water and forgets to dry it or rinse it with the unknown solution, leaving several drops of distilled water inside the cuvette. How does this error affect the measured absorbance and the calculated concentration of the unknown CuSO₄(aq) solution?",
      "clue": "leaving several drops of distilled water inside the cuvette",
      "coach": "思考这几滴留在比色皿里的蒸馏水混入未知液后，会让比色皿内实际待测溶液的 [Cu²⁺] 变大、变小还是不变？再套 A = εbc 推出 A 与算出的 c 的变化。",
      "options": [
        "Both the measured absorbance and the calculated concentration will be too low because the residual water dilutes the unknown solution in the cuvette.",
        "Both the measured absorbance and the calculated concentration will be too high because water droplets scatter additional light away from the detector.",
        "The measured absorbance will be too low, but the calculated concentration will be unaffected because the calibration curve corrects for dilution.",
        "Neither the measured absorbance nor the calculated concentration will be affected because distilled water does not absorb visible light."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。残留在比色皿内部的蒸馏水会稀释随后倒入的未知 CuSO₄(aq) 溶液，使实际位于光路中的 [Cu²⁺] 低于原未知液浓度。由 A = εbc，浓度 c 降低导致仪器测得的吸光度 A 偏低；将该偏低的 A 代入标准校准曲线后，算出的未知液浓度必然同样偏低（too low）。正确操作是在加样前先用少量未知溶液润洗比色皿 2–3 次。B 错：导致 A 偏高的是比色皿外壁指纹或悬浮浑浊物散射光，而非内壁残水混溶稀释；C 错：校准曲线无法自动修正未知液被意外稀释的误差；D 错：虽然水本身不吸收可见光，但它增大了体积、稀释了溶质浓度 c。"
    },
    {
      "term": "Selecting Optimal Wavelength (λmax)",
      "translation": "依据吸收光谱数据表选择最佳分光光度测定波长",
      "skill": "2.C",
      "rule": "选择目标溶质吸光度最大的波长 λmax（此处为 510 nm），获得最大斜率 εb 与最高灵敏度。",
      "stem": "A student records the absorbance of a 0.050 M pink CoCl₂(aq) solution at five different wavelengths using a 1.00 cm cuvette, as shown in the table below. Which wavelength should the student select to construct the most sensitive Beer–Lambert calibration curve for CoCl₂(aq), and why?",
      "clue": "select to construct the most sensitive Beer–Lambert calibration curve for CoCl₂(aq)",
      "table": {
        "columns": [
          "Wavelength (nm)",
          "Absorbance (A)"
        ],
        "rows": [
          [
            "400",
            "0.08"
          ],
          [
            "450",
            "0.25"
          ],
          [
            "510",
            "0.68"
          ],
          [
            "600",
            "0.12"
          ],
          [
            "680",
            "0.03"
          ]
        ]
      },
      "coach": "回忆如何从光谱数据中挑选 λmax：是选吸光度最大的波长，还是最小的波长？最大吸光度对校准直线的斜率 εb 与浓度分辨灵敏度有什么好处？",
      "options": [
        "680 nm, because minimizing absorbance prevents any light from being lost in the cuvette.",
        "510 nm, because choosing the wavelength of maximum absorbance (λmax) maximizes molar absorptivity ε, producing the steepest calibration slope and highest sensitivity to small concentration changes.",
        "400 nm, because shorter-wavelength photons have higher energy and always yield more accurate absorbance readings.",
        "600 nm, because selecting a moderate absorbance near 0.10 ensures the calibration curve remains linear."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。由表可知，0.050 M 粉红色 CoCl₂(aq) 在 510 nm（绿光，即粉红色的互补色）处具有最大吸光度 A = 0.68（即 λmax）。根据 A = εbc，在 λmax 处摩尔吸光系数 ε 最大，校准曲线斜率 εb 最陡，因此微小的浓度变化即可引发最大的吸光度变化，检测灵敏度最高且相对误差最小。A 错：680 nm 处几乎不吸收（A = 0.03），斜率极平、灵敏度极差；C 错：选择测定波长取决于溶质的吸收峰 λmax，而非单纯选最短波长；D 错：A = 0.68 仍在极佳的线性范围（通常 0.1–1.0）内，远比 A = 0.12 灵敏度高得多。"
    }
  ],
  "chemistry:4.1": [
    {
      "term": "Distinguishing Chemical vs. Physical Evidence",
      "translation": "区分化学反应证据与物理假象",
      "skill": "6.B",
      "rule": "两澄清溶液混合生成难溶新固体并伴随全新颜色，是排除物理假象后的铁证。",
      "stem": "A student performs four laboratory trials at room temperature (22 °C) and records the macroscopic observations in the table below. Which trial provides the most conclusive evidence that a chemical reaction occurred?",
      "clue": "most conclusive evidence that a chemical reaction occurred",
      "table": {
        "columns": [
          "Trial",
          "Procedure",
          "Macroscopic Observation"
        ],
        "rows": [
          [
            "1",
            "Add 50 mL of distilled water to 20 mL of dark blue CuSO₄(aq)",
            "Solution turns pale blue; temperature stays 22 °C"
          ],
          [
            "2",
            "Heat 100 mL of pure liquid ethanol to 78 °C on a hot plate",
            "Vigorous bubbles rise continuously through the liquid"
          ],
          [
            "3",
            "Mix 10 mL of clear Pb(NO₃)₂(aq) with 10 mL of clear KI(aq)",
            "A bright yellow opaque solid immediately settles out"
          ],
          [
            "4",
            "Grind large translucent NaCl(s) crystals with a mortar and pestle",
            "Crystals become a fine opaque white powder"
          ]
        ]
      },
      "coach": "抓手：逐一排除物理假象（稀释变浅、加热沸腾、机械粉碎），找出生成新组成物质的那一组实验！",
      "options": [
        "Trial 1, because the lightening of the blue color proves a new copper compound formed.",
        "Trial 2, because continuous bubble formation always indicates chemical decomposition into a new gas.",
        "Trial 3, because mixing two clear solutions immediately produced an insoluble solid with a new color.",
        "Trial 4, because the change from translucent crystals to white powder alters the chemical bonds in NaCl."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。Trial 3 将两种无色透明水溶液混合后立即生成鲜黄色难溶沉淀 PbI₂(s)，同时出现沉淀形成与本质变色两项强有力的化学反应证据，证明发生了新物质的生成（Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s)）。A 错在 Trial 1 只是加水稀释，Cu²⁺(aq) 身份未变，颜色变浅属于物理变化；B 错在 Trial 2 是乙醇在正常沸点 78 °C 发生液→气物理沸腾，并非化学分解；D 错在 Trial 4 仅减小 NaCl 颗粒尺寸（机械粉碎），不改变其化学组成或生成新物质。"
    },
    {
      "term": "Conservation of Mass in Open Reaction Systems",
      "translation": "开放体系中的质量守恒与产气核算",
      "skill": "5.F",
      "rule": "敞口容器反应后总质量减轻量 = 逸出气体的精确质量，总质量仍然守恒。",
      "stem": "A student places 5.00 g of solid NaHCO₃ into an open beaker containing 50.00 g of aqueous CH₃COOH (excess), giving an initial combined mass of 55.00 g for the reactants and solution. Vigorous fizzing is observed, and after bubbling completely stops, the mass of the remaining contents is 52.38 g. Which claim best explains this mass difference?",
      "clue": "initial combined mass of 55.00 g",
      "coach": "抓手：碳酸氢钠与醋酸反应会生成什么气体？敞口烧杯称量前后质量差 55.00 − 52.38 = ? g，是否违背质量守恒？",
      "options": [
        "Mass is conserved because 2.62 g of CO₂(g) formed during the reaction and escaped from the open beaker.",
        "The Law of Conservation of Mass is violated because 2.62 g of solid NaHCO₃ was destroyed into heat energy.",
        "No chemical reaction occurred; the 2.62 g loss is solely due to physical evaporation of pure acetic acid.",
        "Only 2.38 g of NaHCO₃ reacted, while the remaining 2.62 g stayed dissolved without producing a gas."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。NaHCO₃(s) 与过量 CH₃COOH(aq) 发生化学反应：NaHCO₃(s) + CH₃COOH(aq) → CH₃COONa(aq) + H₂O(l) + CO₂(g)。敞口体系中反应前后质量差为 55.00 g − 52.38 g = 2.62 g，这正好等于逸散到空气中的 CO₂(g) 质量（按化学计量验算：5.00 g / 84.01 g·mol⁻¹ × 44.01 g·mol⁻¹ = 2.62 g），完全遵循质量守恒定律。B 错在化学反应不消灭质量；C 错在剧烈泡腾是化学生成 CO₂(g) 而非物理蒸发；D 错在数据计算与“剧烈冒泡”的实验证据完全矛盾。"
    },
    {
      "term": "Endothermic Chemical Change vs. Physical Degassing",
      "translation": "吸热化学反应识别与非化学现象排除",
      "skill": "6.D",
      "rule": "温度骤降且伴随刺激性新气体（NH₃）生成，是吸热化学反应的明确证据。",
      "stem": "When two dry white crystalline solids, Ba(OH)₂·8H₂O(s) and NH₄SCN(s), are stirred together in a beaker at 22.0 °C, the mixture turns into a liquid slush, the beaker freezes to a wet wooden block as the temperature drops to −8.5 °C, and a sharp odor of NH₃(g) is detected. Which statement best classifies and justifies this process?",
      "clue": "temperature drops to −8.5 °C, and a sharp odor of NH₃(g) is detected",
      "coach": "抓手：注意不只是“温度升高”才算化学反应！温度大幅自发下降代表吸热还是放热？同时检测到新气体 NH₃(g) 说明什么？",
      "options": [
        "It is a physical change because chemical reactions always release heat and raise the temperature.",
        "It is a physical melting process because a solid mixture turned into a liquid slush.",
        "It is an exothermic chemical reaction because the temperature fell below the freezing point of water.",
        "It is an endothermic chemical reaction evidenced by both the sharp temperature drop and the formation of NH₃(g)."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。该过程不仅伴随体系温度从 22.0 °C 骤降至 −8.5 °C（从周围环境吸收大量热量，属吸热过程），还释放出原本不存在的刺激性新气体 NH₃(g)（并伴随结晶水释放生成液态水），证明发生了化学键断裂与新物质生成的吸热化学反应。A 错在化学反应既可放热也可吸热；B 错在忽略了新物质 NH₃(g) 的生成；C 错在把温度下降（吸热 endothermic）误称为放热（exothermic）。"
    }
  ],
  "chemistry:4.2": [
    {
      "term": "Weak Acid + Strong Base Net Ionic Equation",
      "translation": "弱酸与强碱中和的净离子方程式",
      "skill": "5.E",
      "rule": "弱酸绝不拆分成 H⁺，只拆强碱 KOH，消去旁观离子 K⁺。",
      "stem": "Hydrofluoric acid, HF(aq), is a weak acid that reacts with aqueous potassium hydroxide, KOH(aq), to produce aqueous potassium fluoride and liquid water. What is the balanced net ionic equation for this reaction?",
      "clue": "HF(aq), is a weak acid that reacts with aqueous potassium hydroxide",
      "coach": "抓手：紧盯题干提示“weak acid”——HF(aq) 能不能拆？KOH(aq) 和 KF(aq) 含 K⁺（SNAP 规则）能不能拆？",
      "options": [
        "H⁺(aq) + OH⁻(aq) → H₂O(l)",
        "HF(aq) + OH⁻(aq) → F⁻(aq) + H₂O(l)",
        "H⁺(aq) + F⁻(aq) + K⁺(aq) + OH⁻(aq) → K⁺(aq) + F⁻(aq) + H₂O(l)",
        "HF(aq) + KOH(aq) → KF(aq) + H₂O(l)"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。分子方程式为 HF(aq) + KOH(aq) → KF(aq) + H₂O(l)。因为 HF 是弱酸（在水中主要以未电离分子存在），严禁拆分；KOH（强碱）和 KF（含 K⁺ 的可溶盐）均为强电解质，完全拆分为 K⁺ + OH⁻ 与 K⁺ + F⁻；H₂O(l) 为纯液体不拆。消去旁观离子 K⁺(aq) 即得净离子方程式：HF(aq) + OH⁻(aq) → F⁻(aq) + H₂O(l)（左侧净电荷 −1 = 右侧净电荷 −1）。A 错在错误拆分了弱酸 HF；C 是错误拆分弱酸后的未消去完全离子式；D 是分子方程式而非净离子方程式。"
    },
    {
      "term": "Precipitation Net Ionic Equation with SNAP Rule",
      "translation": "基于 SNAP 规则与电荷守恒的沉淀净离子式",
      "skill": "5.E",
      "rule": "Na⁺ 与 NO₃⁻ 均为 SNAP 旁观离子，铁离子带 +3 电荷必须配平 3 个 OH⁻。",
      "stem": "When aqueous solutions of iron(III) nitrate, Fe(NO₃)₃(aq), and sodium hydroxide, NaOH(aq), are mixed, a reddish-brown precipitate forms. Which balanced net ionic equation correctly represents this precipitation reaction?",
      "clue": "iron(III) nitrate, Fe(NO₃)₃(aq), and sodium hydroxide, NaOH(aq)",
      "coach": "抓手：先由 SNAP 规则锁定哪两个离子必为旁观离子，再核对红褐色沉淀铁(III)氢氧化物的化学式与电荷配平！",
      "options": [
        "Fe³⁺(aq) + OH⁻(aq) → Fe(OH)₃(s)",
        "Fe(NO₃)₃(aq) + 3 NaOH(aq) → Fe(OH)₃(s) + 3 NaNO₃(aq)",
        "Na⁺(aq) + NO₃⁻(aq) → NaNO₃(s)",
        "Fe³⁺(aq) + 3 OH⁻(aq) → Fe(OH)₃(s)"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。混合 Fe(NO₃)₃(aq) 与 NaOH(aq) 的配平分子方程式为 Fe(NO₃)₃(aq) + 3 NaOH(aq) → Fe(OH)₃(s) + 3 NaNO₃(aq)。根据 SNAP 溶解性规则，所有含 Na⁺ 和 NO₃⁻ 的盐均易溶于水，因此 Na⁺(aq) 和 NO₃⁻(aq) 是旁观离子，沉淀必为 Fe(OH)₃(s)。消去旁观离子得 Fe³⁺(aq) + 3 OH⁻(aq) → Fe(OH)₃(s)，两侧原子数相等且净电荷 (+3) + 3(−1) = 0 严格守恒。A 错在未配平 OH⁻ 系数与电荷（左 +2 ≠ 右 0）；B 是分子方程式；C 错在 NaNO₃ 完全可溶不会沉淀。"
    },
    {
      "term": "Spectator Ion & Solid Reactant Rules",
      "translation": "金属固体反应物与旁观离子识别",
      "skill": "5.E",
      "rule": "单质固体 Mg(s) 与气体 H₂(g) 均不可拆分，强酸 HCl 中 Cl⁻ 是唯一旁观离子。",
      "stem": "A strip of solid magnesium metal is dropped into excess aqueous hydrochloric acid, HCl(aq), producing aqueous magnesium chloride and hydrogen gas bubbles. Which net ionic equation and spectator ion identification are both correct?",
      "clue": "solid magnesium metal is dropped into excess aqueous hydrochloric acid",
      "coach": "抓手：Mg(s) 是中性金属单质不能写成 Mg²⁺(aq)，强酸 HCl(aq) 拆为 H⁺ 与 Cl⁻——核对原子和电荷两侧是否均为 +2！",
      "options": [
        "Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g); spectator ion: Cl⁻(aq)",
        "Mg(s) + H⁺(aq) → Mg²⁺(aq) + H₂(g); spectator ion: Cl⁻(aq)",
        "Mg²⁺(aq) + 2 Cl⁻(aq) → MgCl₂(s); spectator ion: H⁺(aq)",
        "Mg(s) + 2 HCl(aq) → Mg²⁺(aq) + 2 Cl⁻(aq) + H₂(g); no spectator ions"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。配平分子方程式为 Mg(s) + 2 HCl(aq) → MgCl₂(aq) + H₂(g)。拆开强酸 2 HCl(aq) 与可溶盐 MgCl₂(aq) 得完全离子式：Mg(s) + 2 H⁺(aq) + 2 Cl⁻(aq) → Mg²⁺(aq) + 2 Cl⁻(aq) + H₂(g)。固体 Mg(s) 与气体 H₂(g) 不拆分，消去左右相同的 2 Cl⁻(aq) 即得 Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g)，两侧均为 1 Mg、2 H 且净电荷均为 +2，旁观离子为 Cl⁻(aq)。B 错在 H 原子和电荷均未配平（左 +1 ≠ 右 +2）；C 错在 MgCl₂ 易溶且错误拆分了金属 Mg；D 错在未将强酸 HCl 拆为离子，漏消了旁观离子 Cl⁻。"
    }
  ],
  "chemistry:4.3": [
    {
      "term": "Gas-Phase Particulate Limiting Reactant",
      "translation": "气相反应微粒图的限量与过量核算",
      "skill": "3.B",
      "rule": "用初始分子数除以系数定限量，产物与过量残留之和必须精准守恒 N 和 H 原子数。",
      "stem": "Nitrogen gas and hydrogen gas react to completion in a sealed rigid container according to the equation N₂(g) + 3 H₂(g) → 2 NH₃(g). The table shows the initial number of molecules in a particulate model of the container. Which description accurately represents the molecules present in the container after the reaction goes to completion?",
      "clue": "N₂(g) + 3 H₂(g) → 2 NH₃(g)",
      "table": {
        "columns": [
          "Species",
          "Initial Molecules in Container",
          "Initial Atom Count"
        ],
        "rows": [
          [
            "N₂(g)",
            "6",
            "12 N atoms"
          ],
          [
            "H₂(g)",
            "12",
            "24 H atoms"
          ],
          [
            "NH₃(g)",
            "0",
            "0"
          ]
        ]
      },
      "coach": "抓手：比较 6 ÷ 1 与 12 ÷ 3 哪个更小锁定限量反应物；再把每个选项里的 N 原子总数与 H 原子总数核对是否等于 12 N 和 24 H！",
      "options": [
        "12 NH₃ molecules and 0 unreacted reactant molecules",
        "6 NH₃ molecules, 3 N₂ molecules, and 3 H₂ molecules",
        "8 NH₃ molecules, 2 unreacted N₂ molecules, and 0 H₂ molecules",
        "8 NH₃ molecules, 4 unreacted N₂ molecules, and 0 H₂ molecules"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。比较反应份数：N₂ 为 6 / 1 = 6，H₂ 为 12 / 3 = 4，因此 H₂ 为限量反应物，完全消耗（剩余 0 个 H₂）。12 个 H₂ 消耗 12 × (1/3) = 4 个 N₂，生成 12 × (2/3) = 8 个 NH₃，剩余 6 − 4 = 2 个未反应的 N₂。核验原子守恒：8 NH₃ 含 8 N + 24 H，加上 2 N₂ 含 4 N，总计 12 N 与 24 H，与反应前完全一致。A 错在需要 18 个 H₂（违背 H 守恒）；B 错在反应未完全进行，仍有 H₂ 和 N₂ 共存；D 错在总 N 原子数为 8 + 8 = 16 ≠ 12。"
    },
    {
      "term": "Ionic Precipitation Particulate Model & Charge Neutrality",
      "translation": "离子沉淀微粒图与溶液电中性验算",
      "skill": "3.C",
      "rule": "Pb²⁺ 与 I⁻ 按 1:2 沉淀为 PbI₂(s)，剩余液相离子（含旁观离子与过量离子）净电荷必为 0。",
      "stem": "A student mixes an aqueous sample containing 2 Pb²⁺ ions and 4 NO₃⁻ ions with an aqueous sample containing 2 K⁺ ions and 2 I⁻ ions. The net ionic reaction Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s) goes to completion. Which particulate composition correctly describes the beaker after precipitation?",
      "clue": "2 Pb²⁺ ions and 4 NO₃⁻ ions with an aqueous sample containing 2 K⁺ ions and 2 I⁻ ions",
      "coach": "抓手：1 个 Pb²⁺ 需要 2 个 I⁻ 才能生成 1 个 PbI₂(s) 晶胞！先找哪个离子耗尽，再算留在溶液中的全部离子净电荷是否为 0！",
      "options": [
        "2 PbI₂(s) formula units at the bottom; 2 K⁺ and 4 NO₃⁻ ions in solution",
        "1 PbI₂(s) formula unit at the bottom; 1 Pb²⁺, 2 K⁺, and 4 NO₃⁻ ions in solution",
        "1 PbI₂(s) formula unit at the bottom; 1 Pb²⁺ and 1 I⁻ ion in solution (spectators removed)",
        "2 PbI₂(s) formula units at the bottom; 2 K⁺ and 2 NO₃⁻ ions in solution"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。根据 Pb²⁺ + 2 I⁻ → PbI₂(s)，2 个 I⁻ 只能与 1 个 Pb²⁺ 结合生成 1 个 PbI₂(s) 沉淀（I⁻ 限量归零），剩余 1 个过量 Pb²⁺ 与全部旁观离子 2 K⁺、4 NO₃⁻ 留在溶液中。核验电中性：1(+2) + 2(+1) + 4(−1) = +4 − 4 = 0，完全守恒！A 错在仅 2 个 I⁻ 不可能生成 2 个 PbI₂(s)（且溶液净电荷 +2 − 4 = −2 不守恒）；C 错在漏掉了必须存在于真实容器中的旁观离子且 I⁻ 实际已耗尽；D 错在不仅 I⁻ 数量不够，还凭空丢失了 2 个 NO₃⁻。"
    },
    {
      "term": "Evaluating Flawed Particulate Diagrams",
      "translation": "诊断学生错误微粒图的守恒缺陷",
      "skill": "4.B",
      "rule": "逐一清点反应前后各类原子数，即可秒杀发现学生画错的过量分子数量。",
      "stem": "To model the complete reaction 2 NO(g) + O₂(g) → 2 NO₂(g), a student draws a reactant box containing 4 NO molecules and 3 O₂ molecules. In the product box, the student draws 4 NO₂ molecules and 2 unreacted O₂ molecules. Which evaluation best identifies the error in the student's product box?",
      "clue": "4 NO molecules and 3 O₂ molecules",
      "coach": "抓手：先分别统计“左盒”与“右盒”里的 N 原子总数和 O 原子总数——哪种原子凭空多出来了？反应实际消耗了几个 O₂？",
      "options": [
        "The model is incorrect because nitrogen atoms are not conserved between the two boxes.",
        "The model is incorrect because O₂ is the limiting reactant, so no O₂ should remain in the product box.",
        "The model is incorrect because 4 NO molecules can produce at most 2 NO₂ molecules.",
        "The model is incorrect because oxygen atoms are not conserved; only 1 unreacted O₂ molecule should remain."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。左盒共有 4 NO（4 N, 4 O）与 3 O₂（6 O），总计 4 N 与 10 O。按 2 NO + O₂ → 2 NO₂，4 个 NO 是限量反应物，恰好消耗 2 个 O₂ 生成 4 个 NO₂（4 N, 8 O），因此仅剩 3 − 2 = 1 个未反应的 O₂（2 O），使总原子数维持 4 N 与 10 O。学生画了 2 个多余 O₂ 导致右盒共有 12 个 O 原子，违背氧原子守恒！A 错在两侧 N 原子数均为 4 是守恒的；B 错在 NO 才是限量反应物（4/2 = 2 < 3/1 = 3）；C 错在 NO 与 NO₂ 计量比为 1:1，4 个 NO 生成 4 个 NO₂。"
    }
  ],
  "chemistry:4.4": [
    {
      "term": "Boiling vs. Electrolysis at the Particulate Level",
      "translation": "沸腾与电解的微粒键能辨析",
      "skill": "4.C",
      "rule": "水沸腾只克服分子间氢键，O–H 共价键完全保留，气态气泡内仍是完整的 H₂O 分子。",
      "stem": "When liquid water is heated to 100 °C at 1 atm, bubbles form throughout the liquid and escape as steam. A student claims that boiling breaks the covalent O–H bonds inside water molecules to release hydrogen and oxygen gases. Which statement best refutes the student's claim?",
      "clue": "boiling breaks the covalent O–H bonds inside water molecules",
      "coach": "抓手：对比“分子间氢键（intermolecular）”与“分子内共价键（intramolecular）”——100 °C 烧开水打破的是哪一种作用力？气泡里装的是什么分子？",
      "options": [
        "Boiling is a physical change that overcomes only intermolecular hydrogen bonds between intact H₂O molecules, leaving intramolecular O–H covalent bonds unbroken.",
        "Boiling breaks ionic bonds between H⁺ and OH⁻ ions rather than covalent O–H bonds.",
        "Boiling breaks intramolecular O–H bonds, but the atoms immediately recombine into H₂O(g) before leaving the beaker.",
        "Boiling overcomes London dispersion forces only, because hydrogen bonds are intramolecular bonds that cannot break at 100 °C."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。液态水在 100 °C 沸腾是典型的物理相变（H₂O(l) → H₂O(g)），所吸收的热能仅用于克服水分子之间的分子间作用力（主要是分子间氢键与偶极-偶极/色散力），水分子内部的 O–H 共价键完整保留，逸出的水蒸气仍是 H₂O 分子。B 错在纯水是共价分子而非离子晶体；C 错在 100 °C 远不足以打断 463 kJ/mol 的 O–H 共价键；D 错在氢键属于分子间作用力（intermolecular）而非分子内键（intramolecular）。"
    },
    {
      "term": "Borderline Dissolution of an Ionic Salt",
      "translation": "离子盐溶解兼具物理与化学双重特征",
      "skill": "6.D",
      "rule": "KCl(s) 溶于水断裂离子键并形成离子-偶极作用（化学面），且蒸发可复原原盐（物理面）。",
      "stem": "When solid potassium chloride, KCl(s), dissolves in water, the solution cools noticeably as K⁺(aq) and Cl⁻(aq) ions disperse throughout the liquid, and evaporating the water completely regenerates solid KCl(s). Why is the dissolution of an ionic salt described in AP Chemistry as exhibiting characteristics of both chemical and physical changes?",
      "clue": "characteristics of both chemical and physical changes",
      "coach": "抓手：回忆 AP CED 4.4.A.2 的特注要点——盐溶解到底断裂/形成了什么作用力（化学面），又为什么能通过简单蒸发完全复原（物理面）？",
      "options": [
        "KCl reacts covalently with water to form HCl(g) and KOH(aq), which recombine upon cooling.",
        "Dissolving KCl overcomes only weak London dispersion forces between neutral KCl molecules while raising the boiling point.",
        "Ionic bonds between K⁺ and Cl⁻ are broken and new ion-dipole interactions with H₂O form, yet simple physical evaporation reverses the process to recover intact KCl(s).",
        "Potassium atoms transfer additional electrons to chlorine atoms during dissolution, making it a reversible redox reaction."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。根据 AP 化学 CED 4.4.A.2，离子盐（如 KCl）溶于水时，晶格中 K⁺ 与 Cl⁻ 之间的强静电离子键被破坏，同时水合离子与极性水分子间形成新的离子-偶极相互作用（这是伴随能量变化、断裂化学键的“化学特征”）；另一方面，该过程不改变元素氧化态或形成新共价化合物，仅靠物理蒸发即可恢复原本的 KCl(s) 晶体（“物理特征”）。A 错在 KCl 是强酸强碱盐，不会生成 HCl 和 KOH；B 错在 KCl 是离子晶体而非由色散力维系的中性分子；D 错在溶解无电子转移，并非氧化还原反应。"
    },
    {
      "term": "Identifying Intramolecular Bond Breaking",
      "translation": "识别真正涉及分子内化学键断裂的过程",
      "skill": "4.A",
      "rule": "蒸馏、层析、升华均只改 IMF；碳酸钙热分解生成 CaO 与 CO₂ 必须打断化学键。",
      "stem": "A chemistry class compares four laboratory processes: (I) fractional distillation of an ethanol-water mixture, (II) paper chromatography of black ink, (III) sublimation of dry ice, CO₂(s) → CO₂(g), and (IV) strong heating of limestone, CaCO₃(s) → CaO(s) + CO₂(g). Which process is a chemical change that requires breaking intramolecular chemical bonds?",
      "clue": "chemical change that requires breaking intramolecular chemical bonds",
      "coach": "抓手：逐一检查四个过程前后物质的化学式——哪一个过程生成了化学式完全不同的新物质？",
      "options": [
        "Process I, because separating ethanol from water requires breaking O–H covalent bonds.",
        "Process IV, because converting CaCO₃(s) into CaO(s) and CO₂(g) breaks C–O covalent bonds and ionic interactions to form new substances.",
        "Process III, because converting solid CO₂ directly into gas breaks the C=O double bonds.",
        "Process II, because ink dyes react chemically with the chromatography paper to produce different colored products."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。Process IV 中 CaCO₃(s) 受热分解为 CaO(s) 和 CO₂(g)，化学组成发生彻底改变，必须打破碳酸根离子内部的 C–O 共价键及原有晶格离子键并重组形成新物质，属于典型的化学变化。A 错在分馏仅利用乙醇与水分子间作用力/沸点差异进行物理分离；C 错在干冰升华仅克服 CO₂ 分子间伦敦色散力，C=O 共价双键完好无损；D 错在纸层析仅利用不同色素与流动相/固定相之间分子间作用力（极性亲和力）的差异实现物理分离。"
    }
  ],
  "chemistry:4.5": [
    {
      "term": "Limiting Reactant, Theoretical Yield & Excess Leftover",
      "translation": "限量反应物、理论产量与过量剩余质量",
      "skill": "5.F",
      "rule": "先将克数化摩尔再除以系数定限量，由限量反应物推理论产量与过量剩余克数。",
      "stem": "Solid aluminum reacts with chlorine gas according to the balanced equation 2 Al(s) + 3 Cl₂(g) → 2 AlCl₃(s). A sealed vessel initially contains 10.80 g of Al (molar mass 26.98 g/mol) and 21.27 g of Cl₂ (molar mass 70.90 g/mol). Assuming the reaction proceeds to completion, what is the theoretical yield of AlCl₃ (molar mass 133.33 g/mol) and how much excess reactant remains?",
      "clue": "10.80 g of Al (molar mass 26.98 g/mol) and 21.27 g of Cl₂",
      "coach": "抓手：先算 Al 与 Cl₂ 各自的摩尔数（约 0.400 mol 和 0.300 mol），再用 n ÷ 系数比较谁更小！千万别被 10.80 g < 21.27 g 骗了！",
      "options": [
        "53.3 g of AlCl₃ produced; 0 g of Al remaining (Al is limiting)",
        "40.0 g of AlCl₃ produced; 3.60 g of Cl₂ remaining",
        "26.7 g of AlCl₃ produced; 10.64 g of Cl₂ remaining",
        "26.7 g of AlCl₃ produced; 5.40 g of Al remaining"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。先求初始摩尔数：n(Al) = 10.80 / 26.98 = 0.4003 mol ≈ 0.400 mol；n(Cl₂) = 21.27 / 70.90 = 0.3000 mol。用 n/coeff 判定限量：Al 为 0.400 / 2 = 0.200，Cl₂ 为 0.300 / 3 = 0.100，故 Cl₂ 为限量反应物（耗尽剩余 0 g），Al 为过量反应物！消耗的 Al = 0.3000 × (2/3) = 0.2000 mol，剩余 Al = 0.4003 − 0.2000 = 0.2003 mol，质量 = 0.2003 × 26.98 = 5.40 g。生成 AlCl₃ = 0.3000 × (2/3) = 0.2000 mol，理论产量 = 0.2000 × 133.33 = 26.67 g ≈ 26.7 g。A 错在仅看质量 10.80 g 更小而误判 Al 为限量；B 错在未按 3:2 系数折算；C 错在把过量反应物写反成 Cl₂。"
    },
    {
      "term": "Post-Mixing Excess Ion Molarity",
      "translation": "沉淀混合后的过量离子最终浓度计算",
      "skill": "5.F",
      "rule": "CaCl₂ 提供 2 倍 Cl⁻，先按摩尔扣减沉淀量，最后务必除以混合总体积 V₁ + V₂。",
      "stem": "A student mixes 50.0 mL of 0.400 M AgNO₃(aq) with 50.0 mL of 0.100 M CaCl₂(aq), forming insoluble AgCl(s) according to Ag⁺(aq) + Cl⁻(aq) → AgCl(s). Assuming volumes are additive and precipitation goes to completion, what is the final molar concentration of Ag⁺(aq) remaining in solution?",
      "clue": "50.0 mL of 0.400 M AgNO₃(aq) with 50.0 mL of 0.100 M CaCl₂(aq)",
      "coach": "抓手：两重陷阱预警！① 0.100 M CaCl₂ 提供的 [Cl⁻] 是多少？② 混合后的总体积是 50.0 mL 还是 100.0 mL？",
      "options": [
        "0.100 M",
        "0.150 M",
        "0.200 M",
        "0.300 M"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。分别计算初始离子摩尔数：n(Ag⁺) = 0.0500 L × 0.400 M = 0.0200 mol；因 1 mol CaCl₂ 电离出 2 mol Cl⁻，故 n(Cl⁻) = 0.0500 L × 0.100 M × 2 = 0.0100 mol。按 1:1 沉淀反应，Cl⁻ 限量耗尽，剩余 n(Ag⁺) = 0.0200 − 0.0100 = 0.0100 mol。混合总体积 V_total = 50.0 mL + 50.0 mL = 100.0 mL = 0.1000 L，因此最终 [Ag⁺] = 0.0100 mol / 0.1000 L = 0.100 M。B 错在漏乘 CaCl₂ 的下标 2（算出 0.0150 / 0.100 = 0.150 M）；C 错在忘记除以总体积 0.100 L 而误用 0.050 L；D 错在既漏乘下标 2 又忘除以总体积。"
    },
    {
      "term": "Gravimetric Percent Yield & Lab Error Diagnosis",
      "translation": "重量分析百分产率与超 100% 误差归因",
      "skill": "6.G",
      "rule": "测得产率 > 100% 不可能源于产物损失，最常见原因是沉淀未烘干至恒重导致水分残留增重。",
      "stem": "A student precipitates BaSO₄(s) (molar mass 233.39 g/mol) by adding excess BaCl₂(aq) to a solution containing exactly 0.0100 mol of Na₂SO₄(aq). After filtering, the student records the gravimetric data shown below and calculates a percent yield of 108%. Which experimental error best explains this result?",
      "clue": "calculates a percent yield of 108%",
      "table": {
        "columns": [
          "Measurement",
          "Recorded Value"
        ],
        "rows": [
          [
            "Moles of limiting Na₂SO₄(aq)",
            "0.0100 mol"
          ],
          [
            "Mass of dry empty filter paper",
            "0.84 g"
          ],
          [
            "Mass of filter paper + collected BaSO₄(s)",
            "3.36 g"
          ],
          [
            "Recorded mass of BaSO₄(s) product",
            "2.52 g"
          ]
        ]
      },
      "coach": "抓手：先核对理论产量 0.0100 mol × 233.39 g/mol = 2.33 g，实测 2.52 g > 2.33 g（产率 108%）！哪种实验失误会让固体称量质量人为偏大？",
      "options": [
        "Some BaSO₄(s) precipitate passed through the filter paper pores into the filtrate.",
        "Insufficient BaCl₂(aq) was added, leaving some SO₄²⁻ ions unreacted in solution.",
        "The BaSO₄(s) precipitate was not dried to constant mass, leaving residual water trapped in the solid.",
        "Part of the BaSO₄(s) remained stuck to the walls of the reaction beaker during transfer."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。理论产量为 0.0100 mol × 233.39 g/mol = 2.334 g，学生测得沉淀质量为 3.36 − 0.84 = 2.52 g，百分产率 = (2.52 / 2.334) × 100% = 108.0% > 100%。任何导致表观产率超过 100% 的误差都必须使称得质量人为偏高，典型原因就是沉淀未在烘箱中烘干至恒重（heating to constant mass），残余水分质量被误计为 BaSO₄(s)。A、B、D 三项均会导致最终收集到的固体质量减少，从而使计算出的百分产率偏低（< 100%）。"
    }
  ],
  "chemistry:4.6": [
    {
      "term": "Diprotic Acid-Base Titration Calculation",
      "translation": "二元酸滴定读数与当量点浓度计算",
      "skill": "5.F",
      "rule": "先算净消耗体积 V_final − V_initial，再按 H₂SO₄ : NaOH = 1 : 2 折算待测酸摩尔数。",
      "stem": "A student titrates a 20.00 mL sample of H₂SO₄(aq) of unknown concentration with standardized 0.200 M NaOH(aq) according to H₂SO₄(aq) + 2 NaOH(aq) → Na₂SO₄(aq) + 2 H₂O(l). Using the buret readings recorded at the equivalence point in the table below, what is the molarity of the H₂SO₄(aq) solution?",
      "clue": "H₂SO₄(aq) + 2 NaOH(aq) → Na₂SO₄(aq) + 2 H₂O(l)",
      "table": {
        "columns": [
          "Titration Parameter",
          "Measured Value"
        ],
        "rows": [
          [
            "Volume of H₂SO₄(aq) analyte in flask",
            "20.00 mL"
          ],
          [
            "Concentration of NaOH(aq) titrant",
            "0.200 M"
          ],
          [
            "Initial buret reading",
            "1.25 mL"
          ],
          [
            "Final buret reading at equivalence point",
            "26.25 mL"
          ]
        ]
      },
      "coach": "抓手：两步避坑！先用 26.25 − 1.25 算出净滴入体积，再按 1 mol H₂SO₄ 消耗 2 mol NaOH 除以 2！",
      "options": [
        "0.131 M",
        "0.125 M",
        "0.250 M",
        "0.500 M"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。先求净滴入 NaOH 体积：V(NaOH) = 26.25 − 1.25 = 25.00 mL = 0.02500 L。消耗 NaOH 摩尔数：n(NaOH) = 0.200 M × 0.02500 L = 0.00500 mol。按 1:2 计量比，n(H₂SO₄) = 0.00500 / 2 = 0.00250 mol。因此 [H₂SO₄] = 0.00250 mol / 0.02000 L = 0.125 M。A 错在忘记减去初读数 1.25 mL（直接用 26.25 mL 算得 0.131 M）；C 错在盲套 1:1 的 M₁V₁ = M₂V₂ 漏除了 2；D 错在反把摩尔数乘以 2 而非除以 2。"
    },
    {
      "term": "Redox Titration Stoichiometry",
      "translation": "酸性高锰酸钾氧化还原滴定计算",
      "skill": "5.F",
      "rule": "紧扣 1 mol MnO₄⁻ 氧化 5 mol Fe²⁺ 的 1:5 电子计量比，切忌错用 1:1。",
      "stem": "In an acidic redox titration, 25.00 mL of an aqueous Fe²⁺ solution of unknown concentration is titrated to a persistent faint-pink endpoint using 20.00 mL of 0.0200 M KMnO₄(aq). The balanced net ionic equation is MnO₄⁻(aq) + 5 Fe²⁺(aq) + 8 H⁺(aq) → Mn²⁺(aq) + 5 Fe³⁺(aq) + 4 H₂O(l). What is the molar concentration of Fe²⁺(aq) in the original sample?",
      "clue": "MnO₄⁻(aq) + 5 Fe²⁺(aq) + 8 H⁺(aq)",
      "coach": "抓手：先算滴入的 MnO₄⁻ 摩尔数，再看方程式系数——1 mol MnO₄⁻ 对应几摩尔 Fe²⁺？是乘以 5 还是除以 5？",
      "options": [
        "0.00320 M",
        "0.0160 M",
        "0.0800 M",
        "0.100 M"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。滴入的高锰酸根摩尔数：n(MnO₄⁻) = 0.02000 L × 0.0200 M = 4.00 × 10⁻⁴ mol。根据配平净离子方程式，1 mol MnO₄⁻ 恰好氧化 5 mol Fe²⁺，故 n(Fe²⁺) = 5 × 4.00 × 10⁻⁴ mol = 2.00 × 10⁻³ mol。原始待测样品浓度 [Fe²⁺] = (2.00 × 10⁻³ mol) / 0.02500 L = 0.0800 M。A 错在将系数 5 放在了分母（除以 5）；B 错在忽略系数 5 直接按 1:1 求解；D 错在将 20.00 mL 与 25.00 mL 两个体积放反。"
    },
    {
      "term": "Titration Procedural Error Analysis",
      "translation": "滴定实验操作误差对浓度的定向影响",
      "skill": "2.E",
      "rule": "滴定管残留蒸馏水会稀释滴定剂 → 消耗更多 V_titrant → 算出的待测液浓度偏高；锥形瓶加纯水无影响。",
      "stem": "Before titrating a 25.00 mL sample of HCl(aq) with standardized 0.100 M NaOH(aq), a student rinses the buret with distilled water and immediately fills it with the 0.100 M NaOH(aq) without first rinsing the buret with NaOH(aq). How does this procedural error affect the volume of NaOH(aq) delivered and the calculated molarity of HCl(aq)?",
      "clue": "rinses the buret with distilled water and immediately fills it with the 0.100 M NaOH(aq)",
      "coach": "抓手：残留在滴定管内壁的蒸馏水会改变管内 NaOH 的真实浓度吗？要中和同样多的 HCl 摩尔数，滴入体积会变大还是变小？",
      "options": [
        "A larger volume of NaOH(aq) is required to reach the endpoint, making the calculated [HCl] artificially too high.",
        "A smaller volume of NaOH(aq) is required to reach the endpoint, making the calculated [HCl] artificially too low.",
        "Water left in the buret does not change the moles of HCl in the flask, so the calculated [HCl] is unaffected.",
        "A larger volume of NaOH(aq) is required to reach the endpoint, making the calculated [HCl] artificially too low."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。未用 NaOH 标准液润洗而直接装液，会使滴定管内壁残留的蒸馏水稀释 NaOH 滴定剂，使其真实浓度低于标称值 0.100 M。为了中和锥形瓶中固定摩尔数的 HCl，学生必须滴入更大体积的稀释后 NaOH 溶液（V_titrant 偏大）。由于计算时仍按标称 0.100 M 代入 [HCl] = (0.100 × V_titrant) / 25.00，算出的 [HCl] 将人为偏高！B 错在稀释滴定剂需更多体积而非更少；C 混淆了“锥形瓶残留水（无影响）”与“滴定管残留水（算偏高）”的本质差异；D 错在 V_titrant 位于分子，增大必使算出的 [HCl] 偏高而非偏低。"
    }
  ],
  "chemistry:4.7": [
    {
      "term": "Metal + Acid: Redox vs. Acid-Base Trap",
      "translation": "金属与酸反应的分类辨析（Redox 陷阱）",
      "skill": "4.A",
      "rule": "Mg 从 0 升至 +2、H 从 +1 降至 0，属于电子转移的氧化还原反应而非酸碱中和。",
      "stem": "When solid magnesium reacts with aqueous hydrochloric acid, the net ionic equation is Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g). Although HCl(aq) is a strong acid, how is this reaction properly classified and why?",
      "clue": "Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g)",
      "coach": "抓手：别被题干里的“strong acid”带偏！算一算反应前后 Mg 和 H 的氧化数有没有改变？发生了电子转移还是质子转移？",
      "options": [
        "Acid-base reaction, because H⁺(aq) acts as a Brønsted-Lowry acid that transfers a proton to Mg(s).",
        "Precipitation reaction, because solid magnesium is involved in the reaction.",
        "Both acid-base and precipitation, because solid metal dissolves in strong acid without any electron transfer.",
        "Oxidation-reduction reaction, because electrons are transferred as Mg is oxidized (0 to +2) and H⁺ is reduced (+1 to 0)."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。尽管反应物包含强酸 HCl(aq)，但 Mg 原子失去 2 个电子由 0 价被氧化为 +2 价的 Mg²⁺(aq)，而 2 个 H⁺ 各自获得 1 个电子由 +1 价被还原为 0 价的 H₂(g)。存在明确的电子转移与氧化数变化，因此它属于典型的氧化还原反应。A 错在 Mg(s) 未接受 H⁺ 形成含氢共轭酸，而是转移了电子；B 和 C 错在固体 Mg(s) 是被溶解的反应物而非析出的沉淀，且过程确实伴随电子转移。"
    },
    {
      "term": "Distinguishing Redox from Non-Redox Reactions",
      "translation": "甄别四种常见反应中的氧化还原反应",
      "skill": "1.B",
      "rule": "双氧水分解产生单质 O₂，氧原子从 −1 歧化为 −2 与 0，是唯一发生价态变化的 Redox。",
      "stem": "Four balanced chemical equations are listed in the table below. Which reaction is classified as an oxidation-reduction (redox) reaction?",
      "clue": "classified as an oxidation-reduction (redox) reaction",
      "table": {
        "columns": [
          "Reaction",
          "Balanced Chemical Equation"
        ],
        "rows": [
          [
            "Reaction 1",
            "CaCO₃(s) → CaO(s) + CO₂(g)"
          ],
          [
            "Reaction 2",
            "2 H₂O₂(aq) → 2 H₂O(l) + O₂(g)"
          ],
          [
            "Reaction 3",
            "BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2 NaCl(aq)"
          ],
          [
            "Reaction 4",
            "NH₃(aq) + HCl(aq) → NH₄Cl(aq)"
          ]
        ]
      },
      "coach": "抓手：套用“自由单质速断法则”！哪一个方程式里出现了自由单质（氧化数 = 0）？同时验算 Reaction 1 的 Ca、C、O 氧化数变了没有！",
      "options": [
        "Reaction 1 only, because all decomposition reactions involve electron transfer.",
        "Reaction 2 only, because oxygen in H₂O₂ (−1) is simultaneously oxidized to O₂ (0) and reduced to H₂O (−2).",
        "Reactions 1 and 2, because both produce gaseous products.",
        "Reaction 4 only, because neutral NH₃ gains a positive charge to become NH₄⁺."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。Reaction 2 是经典的歧化氧化还原反应：过氧化氢中氧的氧化数为 −1，分解后一部分升高为单质 O₂ 中的 0（氧化），另一部分降低为 H₂O 中的 −2（还原）。Reaction 1 虽是分解反应，但反应前后 Ca(+2)、C(+4)、O(−2) 氧化数完全不变，绝非 Redox；Reaction 3 是沉淀反应（无变价）；Reaction 4 是 NH₃ 接受 H⁺ 的酸碱反应（N 保持 −3、H 保持 +1、Cl 保持 −1，NH₄⁺ 带正电是因得了 H⁺ 而非丢了电子）。因此 A、C、D 均错。"
    },
    {
      "term": "Qualitative Precipitation Matrix & SNAP Rule",
      "translation": "沉淀观察矩阵与 SNAP 溶解性推理",
      "skill": "6.D",
      "rule": "与 Cl⁻ 和 NO₃⁻ 均不沉淀排除 Ag⁺/Pb²⁺，与 SO₄²⁻ 和 CO₃²⁻ 均析白沉排除 SNAP 离子并锁定 Ba²⁺。",
      "stem": "An unknown clear aqueous nitrate solution is divided into four test tubes and mixed separately with NaNO₃(aq), NaCl(aq), Na₂SO₄(aq), and Na₂CO₃(aq). A white precipitate forms ONLY upon adding Na₂SO₄(aq) and Na₂CO₃(aq), while no precipitate forms with NaNO₃(aq) or NaCl(aq). (Note: In water at 25 °C, AgCl, BaSO₄, BaCO₃, and Ag₂CO₃ are insoluble, whereas BaCl₂ is soluble and Ag₂SO₄ is moderately soluble.) Which cation is most consistent with these precipitation reactions?",
      "clue": "white precipitate forms ONLY upon adding Na₂SO₄(aq) and Na₂CO₃(aq)",
      "coach": "抓手：先用 SNAP 规则秒杀永远不沉淀的阳离子，再用“与 Cl⁻ 不沉淀”排除会生成白色 AgCl(s) 的离子！",
      "options": [
        "K⁺(aq)",
        "NH₄⁺(aq)",
        "Ba²⁺(aq)",
        "Ag⁺(aq)"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。根据 SNAP 规则，含 K⁺（A）或 NH₄⁺（B）的盐在水中全部可溶，与任何阴离子试剂都不会产生沉淀，立刻排除 A 和 B。若未知阳离子为 Ag⁺（D），加入 NaCl(aq) 必然立即析出白色难溶沉淀 AgCl(s)，与题干“加 NaCl(aq) 无沉淀”矛盾，排除 D。唯有 Ba²⁺(aq) 满足全部实验现象：Ba(NO₃)₂ 与 BaCl₂ 均易溶于水（无沉淀），而 BaSO₄(s) 与 BaCO₃(s) 均为典型白色难溶沉淀！"
    }
  ],
  "chemistry:4.8": [
    {
      "term": "Identifying Conjugate Acid-Base Pairs",
      "translation": "多元酸体系中共轭酸碱对的精准配对",
      "skill": "1.B",
      "rule": "找结构骨架相同且仅差 1 个 H⁺ 的左右配对：受质子者为碱，其产物为共轭酸。",
      "stem": "Consider the aqueous proton-transfer equilibrium: H₂PO₄⁻(aq) + CO₃²⁻(aq) ⇌ HPO₄²⁻(aq) + HCO₃⁻(aq). Which pair correctly identifies a Brønsted-Lowry base and its conjugate acid in this reaction?",
      "clue": "H₂PO₄⁻(aq) + CO₃²⁻(aq) ⇌ HPO₄²⁻(aq) + HCO₃⁻(aq)",
      "coach": "抓手：先看哪一个反应物“得到了 1 个 H⁺”（充当碱），再在箭头右侧找出它得质子后的产物（共轭酸）！",
      "options": [
        "CO₃²⁻(aq) (base) and HCO₃⁻(aq) (conjugate acid)",
        "H₂PO₄⁻(aq) (base) and HPO₄²⁻(aq) (conjugate acid)",
        "H₂PO₄⁻(aq) (base) and CO₃²⁻(aq) (conjugate acid)",
        "CO₃²⁻(aq) (base) and HPO₄²⁻(aq) (conjugate acid)"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。在正向反应中，H₂PO₄⁻(aq) 失去 1 个 H⁺ 生成 HPO₄²⁻(aq)，因此 H₂PO₄⁻ 是 Brønsted-Lowry 酸，HPO₄²⁻ 是其共轭碱；同时，CO₃²⁻(aq) 接受这 1 个 H⁺ 生成 HCO₃⁻(aq)（电荷从 −2 变为 −1），因此 CO₃²⁻ 是 Brønsted-Lowry 碱，HCO₃⁻ 是其共轭酸。B 错在 H₂PO₄⁻ 实际失去了质子（是酸而非碱）；C 错在两者同为反应物且骨架不同，绝非共轭对；D 错在跨物种胡乱配对。"
    },
    {
      "term": "Amphiprotic Behavior of Bicarbonate Ion",
      "translation": "碳酸氢根两性行为与共轭产物判定",
      "skill": "6.D",
      "rule": "在反应 1 失 H⁺ 作酸变 CO₃²⁻，在反应 2 得 H⁺ 作碱变 H₂CO₃，证明 HCO₃⁻ 具有两性。",
      "stem": "The table below shows two aqueous equilibria involving the bicarbonate ion, HCO₃⁻(aq). Based on these equations, what property of HCO₃⁻(aq) is demonstrated, and what are its conjugate products in Reaction 1 and Reaction 2, respectively?",
      "clue": "two aqueous equilibria involving the bicarbonate ion, HCO₃⁻(aq)",
      "table": {
        "columns": [
          "Reaction",
          "Equilibrium Equation"
        ],
        "rows": [
          [
            "Reaction 1",
            "HCO₃⁻(aq) + OH⁻(aq) ⇌ CO₃²⁻(aq) + H₂O(l)"
          ],
          [
            "Reaction 2",
            "HCO₃⁻(aq) + H₃O⁺(aq) ⇌ H₂CO₃(aq) + H₂O(l)"
          ]
        ]
      },
      "coach": "抓手：分别看 HCO₃⁻ 在 Reaction 1 中是“失 H⁺”还是“得 H⁺”，在 Reaction 2 中又是如何变化的？由此判断它的共轭碱和共轭酸！",
      "options": [
        "HCO₃⁻ is a strong acid; its conjugate acid in Reaction 1 is H₂O and its conjugate base in Reaction 2 is H₂CO₃.",
        "HCO₃⁻ is amphiprotic; it acts as an acid forming conjugate base CO₃²⁻ in Reaction 1 and as a base forming conjugate acid H₂CO₃ in Reaction 2.",
        "HCO₃⁻ is amphiprotic; it acts as a base forming conjugate acid CO₃²⁻ in Reaction 1 and as an acid forming conjugate base H₂CO₃ in Reaction 2.",
        "HCO₃⁻ undergoes redox disproportionation because its charge changes from −1 to −2 in Reaction 1 and from −1 to 0 in Reaction 2."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。在 Reaction 1 中，HCO₃⁻ 向 OH⁻ 给出 1 个 H⁺ 转化为 CO₃²⁻，因此 HCO₃⁻ 充当酸、CO₃²⁻ 为其共轭碱；在 Reaction 2 中，HCO₃⁻ 从 H₃O⁺ 接受 1 个 H⁺ 转化为 H₂CO₃，因此 HCO₃⁻ 充当碱、H₂CO₃ 为其共轭酸。既能给质子又能受质子的物种即为两性物种（amphiprotic）。A 错在 HCO₃⁻ 不是强酸且配错共轭对；C 把两个反应的酸碱角色彻底说反；D 错在两反应所有元素氧化数均未改变（C 保持 +4、H 保持 +1、O 保持 −2），只是质子转移而非氧化还原。"
    },
    {
      "term": "The Exact-One-Proton Conjugate Pair Test",
      "translation": "“精确相差一个质子”共轭酸碱对排除题",
      "skill": "1.A",
      "rule": "凡相差两个 H⁺（如 H₃O⁺ 与 OH⁻）均绝不是共轭酸碱对。",
      "stem": "Which of the following pairs of chemical species is NOT a valid Brønsted-Lowry conjugate acid-base pair?",
      "clue": "NOT a valid Brønsted-Lowry conjugate acid-base pair",
      "coach": "抓手：逐一用“前者减去后者”，看看哪一对相差的不是 1 个 H⁺，而是 2 个 H⁺！",
      "options": [
        "NH₄⁺ / NH₃",
        "HSO₄⁻ / SO₄²⁻",
        "H₃O⁺ / OH⁻",
        "CH₃NH₃⁺ / CH₃NH₂"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。合法的共轭酸碱对必须精确相差且仅相差 1 个质子（1 个 H 原子与 +1 电荷）。逐一验算：A 项 NH₄⁺ − H⁺ = NH₃（差 1 个 H⁺，合法）；B 项 HSO₄⁻ − H⁺ = SO₄²⁻（差 1 个 H⁺，合法）；D 项 CH₃NH₃⁺ − H⁺ = CH₃NH₂（差 1 个 H⁺，合法）。唯有 C 项 H₃O⁺ 与 OH⁻ 相差 2 个 H 原子和 +2 电荷（即相差 2 个 H⁺），因此它们不是共轭酸碱对（中间隔着两性分子 H₂O：H₃O⁺/H₂O 与 H₂O/OH⁻ 才各自成对）。"
    }
  ],
  "chemistry:4.9": [
    {
      "term": "Acidic Half-Reaction Balancing (Dichromate + Iron(II))",
      "translation": "酸性介质重铬酸根与亚铁离子半反应配平",
      "skill": "5.E",
      "rule": "先平 2 个 Cr 原子，再加 7 H₂O、14 H⁺ 与 6 e⁻，拉齐 6 mol Fe²⁺ 即可实现原子与电荷双守恒。",
      "stem": "In acidic aqueous solution, dichromate ion oxidizes iron(II) ion according to the unbalanced net ionic equation: Cr₂O₇²⁻(aq) + Fe²⁺(aq) → Cr³⁺(aq) + Fe³⁺(aq). When this equation is balanced using the smallest whole-number coefficients in acidic solution, what are the coefficients of Fe²⁺(aq) and H⁺(aq)?",
      "clue": "Cr₂O₇²⁻(aq) + Fe²⁺(aq) → Cr³⁺(aq) + Fe³⁺(aq)",
      "coach": "抓手：先配平 Cr₂O₇²⁻ 这一侧有几个 Cr？7 个 O 需要加几个 H₂O？由此需要几个 H⁺？最后算还原半反应一共需要几个 e⁻ 才能与 Fe²⁺ → Fe³⁺ + e⁻ 配齐？",
      "options": [
        "Fe²⁺: 3, H⁺: 7",
        "Fe²⁺: 6, H⁺: 14",
        "Fe²⁺: 6, H⁺: 7",
        "Fe²⁺: 3, H⁺: 14"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。按酸性五步法配平还原半反应：① 先平 Cr：Cr₂O₇²⁻ → 2 Cr³⁺；② 加水平 O：Cr₂O₇²⁻ → 2 Cr³⁺ + 7 H₂O；③ 加 H⁺ 平 H：Cr₂O₇²⁻ + 14 H⁺ → 2 Cr³⁺ + 7 H₂O；④ 加 e⁻ 平电荷：左侧当前电荷 −2 + 14 = +12，右侧 2(+3) = +6，故左侧加 6 e⁻ 得 Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O。氧化半反应为 Fe²⁺ → Fe³⁺ + e⁻，乘以 6 拉齐电子得 6 Fe²⁺ → 6 Fe³⁺ + 6 e⁻。合并总式：Cr₂O₇²⁻ + 6 Fe²⁺ + 14 H⁺ → 2 Cr³⁺ + 6 Fe³⁺ + 7 H₂O（双侧净电荷均为 +24）。故 Fe²⁺ 系数为 6，H⁺ 系数为 14。A 和 D 错在误将电子数算成 3（忘了 1 个 Cr₂O₇²⁻ 含 2 个 Cr 原子，总降价 2 × 3 = 6）；C 错在 7 个 H₂O 需 14 个 H⁺ 而非 7 个。"
    },
    {
      "term": "Combining Half-Reactions & Charge Balance Check",
      "translation": "合并半反应与电荷守恒秒杀检验",
      "skill": "5.E",
      "rule": "失 2e⁻ 与得 3e⁻ 取最小公倍数 6e⁻，将氧化半反应 ×3、还原半反应 ×2 即可原子电荷双平衡。",
      "stem": "Copper metal dissolves in dilute nitric acid via the following two balanced half-reactions:\nOxidation: Cu(s) → Cu²⁺(aq) + 2 e⁻\nReduction: NO₃⁻(aq) + 4 H⁺(aq) + 3 e⁻ → NO(g) + 2 H₂O(l)\nWhich balanced net ionic equation correctly represents the overall redox reaction?",
      "clue": "Cu(s) → Cu²⁺(aq) + 2 e⁻",
      "coach": "抓手：氧化半反应失 2e⁻，还原半反应得 3e⁻——最小公倍数是几？千万别掉进“原子看似平了但两侧电荷不等”的陷阱里！",
      "options": [
        "3 Cu(s) + 2 NO₃⁻(aq) + 8 H⁺(aq) → 3 Cu²⁺(aq) + 2 NO(g) + 4 H₂O(l)",
        "Cu(s) + NO₃⁻(aq) + 4 H⁺(aq) → Cu²⁺(aq) + NO(g) + 2 H₂O(l)",
        "2 Cu(s) + 3 NO₃⁻(aq) + 12 H⁺(aq) → 2 Cu²⁺(aq) + 3 NO(g) + 6 H₂O(l)",
        "3 Cu(s) + 2 NO₃⁻(aq) + 4 H⁺(aq) → 3 Cu²⁺(aq) + 2 NO(g) + 2 H₂O(l)"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。2e⁻ 与 3e⁻ 的最小公倍数为 6e⁻：将氧化半反应乘以 3（3 Cu → 3 Cu²⁺ + 6 e⁻），将还原半反应乘以 2（2 NO₃⁻ + 8 H⁺ + 6 e⁻ → 2 NO + 4 H₂O），两式相加消去 6 e⁻ 得 3 Cu(s) + 2 NO₃⁻(aq) + 8 H⁺(aq) → 3 Cu²⁺(aq) + 2 NO(g) + 4 H₂O(l)。核验原子：3 Cu、2 N、6 O、8 H 双侧相等；核验净电荷：左侧 2(−1) + 8(+1) = +6，右侧 3(+2) = +6，双守恒！B 是最经典的“原子平但电荷不平”陷阱（左 +3 ≠ 右 +2，电子未拉齐）；C 把乘数 3 和 2 乘反（左 +9 ≠ 右 +4）；D 忘了把还原半反应中的 4 H⁺ 和 2 H₂O 同步乘以 2。"
    },
    {
      "term": "Peroxide Oxidation Number & Agent Identification",
      "translation": "过氧化物氧化数特例与氧化/还原剂辨析",
      "skill": "6.D",
      "rule": "H₂O₂ 中氧为 −1 价，升至 O₂ 的 0 价表示被氧化、充当还原剂；MnO₄⁻ 中 Mn 从 +7 降至 +2 表示被还原、充当氧化剂。",
      "stem": "In acidic solution, potassium permanganate reacts with hydrogen peroxide according to the balanced net ionic equation: 2 MnO₄⁻(aq) + 5 H₂O₂(aq) + 6 H⁺(aq) → 2 Mn²⁺(aq) + 5 O₂(g) + 8 H₂O(l). Which statement accurately identifies the species oxidized and the reducing agent?",
      "clue": "2 MnO₄⁻(aq) + 5 H₂O₂(aq) + 6 H⁺(aq) → 2 Mn²⁺(aq) + 5 O₂(g) + 8 H₂O(l)",
      "coach": "抓手：紧盯 H₂O₂ 里的氧是过氧化物特例（−1 价，不是 −2 价）！追踪 Mn 和 O 各自的氧化数升降方向，并牢记“被氧化 = 还原剂”！",
      "options": [
        "MnO₄⁻ is oxidized because manganese increases in oxidation number from +2 to +7, making MnO₄⁻ the reducing agent.",
        "H⁺ is oxidized to H₂O, making H⁺ the reducing agent while H₂O₂ is the oxidizing agent.",
        "Oxygen in H₂O₂ is reduced from −1 to 0 in O₂, making H₂O₂ the oxidizing agent.",
        "Oxygen in H₂O₂ is oxidized from −1 to 0 in O₂, making H₂O₂ the reducing agent."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。逐一计算氧化数：在 MnO₄⁻ 中，Mn + 4(−2) = −1 ⇒ Mn = +7，反应后变为 Mn²⁺(+2)，氧化数降低（得电子被还原），故 MnO₄⁻ 是氧化剂。在过氧化氢 H₂O₂ 中，H 为 +1，故 O 为 −1，反应后生成单质 O₂(g)（O = 0），氧化数从 −1 升高到 0（失电子被氧化），因此 H₂O₂ 中的氧被氧化，H₂O₂ 充当还原剂！A 错在将 Mn 的变化方向完全颠倒；B 错在 H 全程保持 +1 价未发生氧化还原；C 错在从 −1 到 0 是氧化数升高（氧化），而非降低（还原）。"
    }
  ],
  "chemistry:5.1": [
    {
      "term": "Stoichiometric Rate Conversion",
      "translation": "依据化学计量数换算物种生成速率",
      "skill": "5.F",
      "rule": "先算已知物种速率 |Δ[A]/Δt|，再乘以 (目标系数 / 已知系数)",
      "stem": "Dinitrogen pentoxide decomposes according to the balanced equation 2 N₂O₅(g) → 4 NO₂(g) + O₂(g). Over a 50.0 s time interval, the concentration of N₂O₅(g) decreases from 0.400 M to 0.250 M. What is the average rate of appearance of NO₂(g) over this same time interval?",
      "clue": "average rate of appearance of NO₂(g)",
      "coach": "先求出 N₂O₅ 在 50.0 s 内的平均消耗速率（正值），再观察配平系数 2 N₂O₅ : 4 NO₂，思考 NO₂ 的生成速率是 N₂O₅ 消耗速率的几倍！",
      "options": [
        "1.50 × 10⁻³ M/s",
        "3.00 × 10⁻³ M/s",
        "6.00 × 10⁻³ M/s",
        "1.20 × 10⁻² M/s"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 计算 N₂O₅ 的平均消耗速率：\n\\(-\\frac{\\Delta[\\mathrm{N}_2\\mathrm{O}_5]}{\\Delta t} = -\\frac{0.250\\ \\mathrm{M} - 0.400\\ \\mathrm{M}}{50.0\\ \\mathrm{s}} = \\frac{0.150\\ \\mathrm{M}}{50.0\\ \\mathrm{s}} = 3.00 \\times 10^{-3}\\ \\mathrm{M/s}\\)。\n2. 根据计量关系 \\(2\\,\\mathrm{N}_2\\mathrm{O}_5 : 4\\,\\mathrm{NO}_2\\)，换算 NO₂ 的平均生成速率：\n\\(\\frac{\\Delta[\\mathrm{NO}_2]}{\\Delta t} = \\frac{4}{2} \\times 3.00 \\times 10^{-3}\\ \\mathrm{M/s} = 6.00 \\times 10^{-3}\\ \\mathrm{M/s}\\)。\n【干扰项排查】\n- A 错：\\(1.50 \\times 10^{-3}\\ \\mathrm{M/s}\\) 是将 N₂O₅ 消耗速率除以 2，对应的是统一总反应速率（也等于 O₂ 的生成速率），而非 NO₂。\n- B 错：\\(3.00 \\times 10^{-3}\\ \\mathrm{M/s}\\) 是 N₂O₅ 自身的消耗速率，忘记乘以计量数比 4/2。\n- D 错：\\(1.20 \\times 10^{-2}\\ \\mathrm{M/s}\\) 直接乘以 4 而漏除以 N₂O₅ 的系数 2。"
    },
    {
      "term": "Spectrophotometric Rate Calculation",
      "translation": "结合分光光度法与区间数据求平均速率",
      "skill": "5.D",
      "rule": "先由 c = A/(εb) 换算浓度，再用 Δt = t₂ − t₁ 与计量数比求速率",
      "stem": "A colored aqueous reactant X decomposes to form colorless product Y according to the equation X(aq) → 2 Y(aq). A student monitors the absorbance A of X over time using a spectrophotometer (where A = εbc and εb = 2.00 M⁻¹), obtaining the data in the table above. What is the average rate of appearance of Y between t = 20 s and t = 60 s?",
      "clue": "between t = 20 s and t = 60 s",
      "table": {
        "columns": [
          "Time, t (s)",
          "Absorbance, A"
        ],
        "rows": [
          [
            "0",
            "0.800"
          ],
          [
            "20",
            "0.560"
          ],
          [
            "40",
            "0.400"
          ],
          [
            "60",
            "0.300"
          ]
        ]
      },
      "coach": "小心三重细节：① 先用 [X] = A / (εb) 把吸光度换成浓度；② 时间间隔 Δt 是 60 − 20 = 40 s，不是 60 s；③ 题目问的是生成物 Y（系数 2）的生成速率！",
      "options": [
        "3.25 × 10⁻³ M/s",
        "6.50 × 10⁻³ M/s",
        "4.33 × 10⁻³ M/s",
        "1.30 × 10⁻² M/s"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 利用比尔-朗伯定律 \\(c = A / (\\varepsilon b)\\) 将 t = 20 s 与 t = 60 s 的吸光度换算为 [X]：\n   - t = 20 s：[X] = 0.560 / 2.00 = 0.280 M。\n   - t = 60 s：[X] = 0.300 / 2.00 = 0.150 M。\n2. 计算 X 在区间 [20 s, 60 s]（Δt = 40 s）内的平均消耗速率：\n   \\(-\\frac{\\Delta[\\mathrm{X}]}{\\Delta t} = \\frac{0.280 - 0.150}{60 - 20} = \\frac{0.130\\ \\mathrm{M}}{40\\ \\mathrm{s}} = 3.25 \\times 10^{-3}\\ \\mathrm{M/s}\\)。\n3. 由 X → 2 Y 得 Y 的平均生成速率 = 2 × 3.25 × 10⁻³ = 6.50 × 10⁻³ M/s。\n【干扰项排查】\n- A 错：算出 X 的消耗速率 3.25 × 10⁻³ M/s 后，忘记乘以 Y 的系数 2。\n- C 错：将时间间隔误当成 60 s（2 × 0.130 / 60 = 4.33 × 10⁻³ M/s），未减起点时间 20 s。\n- D 错：直接用吸光度差 (0.560 − 0.300)/40 × 2 = 1.30 × 10⁻²，漏除以 εb = 2.00 M⁻¹。"
    },
    {
      "term": "Surface Area Effect vs. Stoichiometric Yield",
      "translation": "固体表面积对初始速率与最终产量的对比",
      "skill": "6.E",
      "rule": "增大固体表面积提高碰撞频率 → 初始速率加快，但限量反应物不变 → 总产量不变",
      "stem": "Calcium carbonate reacts with excess hydrochloric acid according to CaCO₃(s) + 2 H⁺(aq) → Ca²⁺(aq) + H₂O(l) + CO₂(g). In Trial 1, 2.00 g of large CaCO₃ chips is added to 100 mL of 1.0 M HCl(aq) at 25°C. In Trial 2, 2.00 g of finely powdered CaCO₃ is added to 100 mL of 1.0 M HCl(aq) at 25°C. How do the initial rate of CO₂(g) production and the total volume of CO₂(g) collected at completion (measured at 25 °C and 1.0 atm) compare between Trial 2 and Trial 1?",
      "clue": "2.00 g of finely powdered CaCO₃",
      "coach": "两组实验的温度、酸浓度以及 CaCO₃ 的质量（均为 2.00 g，且 HCl 过量）完全相同，唯一变化是块状变为粉末。把“初始快慢”和“最终产气总量”分开判断！",
      "options": [
        "Trial 2 has a greater initial rate of CO₂ production and produces the same total volume of CO₂.",
        "Trial 2 has a greater initial rate of CO₂ production and produces a greater total volume of CO₂.",
        "Trial 2 has the same initial rate of CO₂ production and produces the same total volume of CO₂.",
        "Trial 2 has a greater initial rate of CO₂ production and produces a smaller total volume of CO₂."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 初始速率比较：将 CaCO₃ 研磨成细粉显著增大了暴露在 HCl(aq) 中的固体表面积，单位时间内 H⁺(aq) 与表面 CaCO₃ 粒子的有效碰撞频率大幅提高，因此 Trial 2 的初始产气速率更大。\n2. 总产量比较：两组实验中 HCl 均过量（0.100 mol H⁺ > 2 × 0.0200 mol CaCO₃），限量反应物均为 2.00 g（约 0.0200 mol）CaCO₃，因此在相同温度与压强下完全反应后收集到的 CO₂ 总体积完全相等。\n【干扰项排查】\n- B 错：混淆了动力学速率与化学计量产量，增大表面积不能凭空增加限量反应物的摩尔数。\n- C 错：忽略了多相反应中固体表面积对碰撞频率和反应速率的显著影响。\n- D 错：反应变快并不会减少化学计量生成的产物总量。"
    }
  ],
  "chemistry:5.2": [
    {
      "term": "Method of Initial Rates & Rate Constant Units",
      "translation": "初始速率法求速率方程、k 值与正确单位",
      "skill": "5.C",
      "rule": "先控变量求级数，再用 k 单位 = M^(1 − 总级数)·s⁻¹ 避开单位陷阱",
      "stem": "The reaction 2 NO(g) + Br₂(g) → 2 NOBr(g) was studied at 298 K using the method of initial rates, yielding the experimental data shown in the table above. Which rate law expression and value of the rate constant k (with proper units) are consistent with these data?",
      "clue": "value of the rate constant k (with proper units)",
      "table": {
        "columns": [
          "Trial",
          "[NO]₀ (M)",
          "[Br₂]₀ (M)",
          "Initial Rate (M/s)"
        ],
        "rows": [
          [
            "1",
            "0.10",
            "0.10",
            "1.2 × 10⁻³"
          ],
          [
            "2",
            "0.20",
            "0.10",
            "4.8 × 10⁻³"
          ],
          [
            "3",
            "0.20",
            "0.30",
            "1.44 × 10⁻²"
          ]
        ]
      },
      "coach": "对比 Trial 1 与 2 锁定 NO 的级数，对比 Trial 2 与 3 锁定 Br₂ 的级数；算出总级数后，务必仔细核对选项 B 与 C 中 k 的单位差异！",
      "options": [
        "Rate = k[NO][Br₂]; k = 0.12 M⁻¹ s⁻¹",
        "Rate = k[NO]²[Br₂]; k = 1.2 M⁻¹ s⁻¹",
        "Rate = k[NO]²[Br₂]; k = 1.2 M⁻² s⁻¹",
        "Rate = k[NO]²[Br₂]²; k = 12 M⁻³ s⁻¹"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 求 NO 的级数（对比 Trial 2 与 Trial 1，[Br₂] 恒为 0.10 M）：\n   [NO] 变为 2 倍（0.10 → 0.20 M），速率变为 4.8×10⁻³ / 1.2×10⁻³ = 4 倍 = 2² → 对 NO 为 2 级。\n2. 求 Br₂ 的级数（对比 Trial 3 与 Trial 2，[NO] 恒为 0.20 M）：\n   [Br₂] 变为 3 倍（0.10 → 0.30 M），速率变为 1.44×10⁻² / 4.8×10⁻³ = 3 倍 = 3¹ → 对 Br₂ 为 1 级。\n3. 速率方程：\\(\\text{Rate} = k[\\mathrm{NO}]^2[\\mathrm{Br}_2]\\)，总级数 = 2 + 1 = 3。\n4. 代入 Trial 1 求 k 与单位：\n   \\(k = \\frac{1.2 \\times 10^{-3}\\ \\mathrm{M\\,s}^{-1}}{(0.10\\ \\mathrm{M})^2(0.10\\ \\mathrm{M})} = \\frac{1.2 \\times 10^{-3}}{1.0 \\times 10^{-3}}\\ \\mathrm{M}^{-2}\\,\\mathrm{s}^{-1} = 1.2\\ \\mathrm{M}^{-2}\\,\\mathrm{s}^{-1}\\)。\n【干扰项排查】\n- A 错：将 NO 误判为 1 级（忽略了速率增大 4 倍而非 2 倍）。\n- B 错：速率方程与 k 数值均正确，但 k 单位错写为 2 级反应的 M⁻¹ s⁻¹（正确应为 M^(1−3)·s⁻¹ = M⁻² s⁻¹）。\n- D 错：将 Br₂ 误判为 2 级。"
    },
    {
      "term": "Zero-Order Reactant & Simultaneous Changes",
      "translation": "含零级反应物的多变量初始速率预测",
      "skill": "5.F",
      "rule": "零级反应物对速率倍率为 (倍率)⁰ = 1，切勿受总方程式系数误导",
      "stem": "Initial rate data for the reaction A + 2 B + C → Products at a fixed temperature are listed in the table above. If [A] is tripled, [B] is doubled, and [C] is halved simultaneously at the same temperature, by what factor will the initial reaction rate change?",
      "clue": "[A] is tripled, [B] is doubled, and [C] is halved",
      "table": {
        "columns": [
          "Trial",
          "[A]₀ (M)",
          "[B]₀ (M)",
          "[C]₀ (M)",
          "Initial Rate (M/s)"
        ],
        "rows": [
          [
            "1",
            "0.10",
            "0.10",
            "0.10",
            "2.0 × 10⁻⁴"
          ],
          [
            "2",
            "0.20",
            "0.10",
            "0.10",
            "4.0 × 10⁻⁴"
          ],
          [
            "3",
            "0.20",
            "0.20",
            "0.10",
            "4.0 × 10⁻⁴"
          ],
          [
            "4",
            "0.10",
            "0.20",
            "0.30",
            "1.8 × 10⁻³"
          ]
        ]
      },
      "coach": "先由 Trial 1→2 得 A 的级数，再由 Trial 2→3 立刻发现 B 的惊人特点！知道 B 是几级后，对比 Trial 1 与 Trial 4 就能直接秒杀 C 的级数，最后代入 (3)ᵐ(2)ⁿ(1/2)ᵖ！",
      "options": [
        "0.75",
        "1.5",
        "3.0",
        "6.0"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 求各反应物级数：\n   - Trial 2 / Trial 1：[A] ×2，[B]、[C] 不变，Rate ×2（4.0×10⁻⁴ / 2.0×10⁻⁴ = 2）→ A 为 1 级。\n   - Trial 3 / Trial 2：[B] ×2，[A]、[C] 不变，Rate ×1（仍为 4.0×10⁻⁴）→ B 为 0 级！\n   - Trial 4 / Trial 1：[A] 不变，[B] ×2（因 0 级贡献 2⁰ = 1），[C] ×3（0.10 → 0.30 M），Rate 变为 1.8×10⁻³ / 2.0×10⁻⁴ = 9 = 3² → C 为 2 级。\n2. 速率方程为 \\(\\text{Rate} = k[\\mathrm{A}][\\mathrm{C}]^2\\)。\n3. 计算同时改变浓度后的速率倍率：\n   \\(\\text{Factor} = (3)^1 \\times (2)^0 \\times \\left(\\frac{1}{2}\\right)^2 = 3 \\times 1 \\times \\frac{1}{4} = 0.75\\)。\n【干扰项排查】\n- B 错：误将 B 当作 1 级（3 × 2 × 1/4 = 1.5）或误将 C 当作 1 级（3 × 1 × 1/2 = 1.5）。\n- C 错：按方程式 2 B 臆断 B 为 2 级（3 × 2² × 1/4 = 3.0）。\n- D 错：把 B 误作 1 级且忽略了 C 减半的影响（3 × 2 = 6.0）。"
    },
    {
      "term": "Rate Constant Independence from Concentration",
      "translation": "恒温下浓度变化对速率常数 k 与速率的影响",
      "skill": "1.B",
      "rule": "恒温下改变浓度只改变 Rate（按级数缩放），绝不改变速率常数 k",
      "stem": "At 298 K, the decomposition of reactant X follows the rate law Rate = k[X]² with k = 0.045 M⁻¹ s⁻¹. If the initial concentration of X is doubled while the temperature is maintained at 298 K, how do the value of k and the initial reaction rate change?",
      "clue": "temperature is maintained at 298 K",
      "coach": "牢记 AP Kinetics 最核心的铁律之一：决定速率常数 k 大小的因素只有温度（和催化剂），与反应物浓度无关！再看 [X] 的指数判断 Rate 的变化。",
      "options": [
        "The value of k doubles, and the initial reaction rate quadruples.",
        "The value of k halves, and the initial reaction rate doubles.",
        "The value of k remains 0.045 M⁻¹ s⁻¹, and the initial reaction rate doubles.",
        "The value of k remains 0.045 M⁻¹ s⁻¹, and the initial reaction rate quadruples."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 速率常数 k 仅取决于温度（以及是否存在催化剂）。题干明确温度恒定在 298 K，因此 k 保持 0.045 M⁻¹ s⁻¹ 不变。\n2. 由速率方程 \\(\\text{Rate} = k[\\mathrm{X}]^2\\) 可知反应对 X 为 2 级：当 [X] 加倍时，速率变为原来的 \\(2^2 = 4\\) 倍（quadruples）。\n【干扰项排查】\n- A 错：误以为增大浓度会增大 k。\n- B 错：误以为 k 会随浓度反比变化以保持速率不变。\n- C 错：正确判断了 k 不变，但忽略了 [X] 的平方项而误以为速率仅加倍。"
    }
  ],
  "chemistry:5.3": [
    {
      "term": "Graphical Order, k, and First-Order Half-Life",
      "translation": "由积分直线图判定级数、k 与半衰期",
      "skill": "5.D",
      "rule": "ln[X] vs t 呈直线 → 一级反应，k = |slope| > 0，t₁/₂ = 0.693/k",
      "stem": "A student monitors the decomposition of reactant X over time at constant temperature and generates the two graphs shown above: a curved plot of [X] versus time on the left and a linear plot of ln[X] versus time on the right with a slope of −0.035 s⁻¹. Based on these graphs, what are the reaction order with respect to X, the rate constant k, and the half-life t₁/₂ of the reaction?",
      "clue": "linear plot of ln[X] versus time on the right with a slope of −0.035 s⁻¹",
      "figure": "chem-fig-rate-linear",
      "coach": "先看哪张图呈直线以锁定反应级数；接着注意速率常数 k 的符号必须为正；最后套用一级反应专属半衰期公式 t₁/₂ = 0.693 / k 精确计算！",
      "options": [
        "Zero order; k = 0.035 M s⁻¹; t₁/₂ = 19.8 s",
        "First order; k = 0.035 s⁻¹; t₁/₂ = 19.8 s",
        "First order; k = −0.035 s⁻¹; t₁/₂ = 28.6 s",
        "Second order; k = 0.035 M⁻¹ s⁻¹; t₁/₂ = 19.8 s"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 级数判定：[X] vs t 呈下凹曲线（非零级），而 ln[X] vs t 呈直线，因此该反应对 X 为一级反应（First order）。\n2. 速率常数 k：由一级积分式 \\(\\ln[\\mathrm{X}]_t = -kt + \\ln[\\mathrm{X}]_0\\) 可知，直线斜率 = −k = −0.035 s⁻¹，故 k = 0.035 s⁻¹（恒为正值）。\n3. 半衰期计算：\\(t_{1/2} = \\frac{0.693}{k} = \\frac{0.693}{0.035\\ \\mathrm{s}^{-1}} = 19.8\\ \\mathrm{s}\\)。\n【干扰项排查】\n- A 错：零级反应需要 [X] vs t 为直线，而左图明显弯曲。\n- C 错：犯了两大典型错误——将 k 写成负值（−0.035 s⁻¹），且将 t₁/₂ 错算成 1/k = 1/0.035 = 28.6 s。\n- D 错：二级反应应是 1/[X] vs t 为正斜率直线，而非 ln[X] vs t。"
    },
    {
      "term": "Order Identification from Successive Half-Lives",
      "translation": "由连续半衰期数据表识别二级反应",
      "skill": "5.B",
      "rule": "浓度每减半一次、耗时翻倍（15 → 30 → 60 min）→ 二级反应，1/[A]–t 正斜率直线",
      "stem": "The concentration of reactant A was measured as a function of time at 350 K, producing the data in the table above. Which statement correctly identifies the reaction order with respect to A and the plot that yields a straight line?",
      "clue": "concentration of reactant A was measured as a function of time",
      "table": {
        "columns": [
          "Time, t (min)",
          "[A] (M)"
        ],
        "rows": [
          [
            "0",
            "0.800"
          ],
          [
            "15",
            "0.400"
          ],
          [
            "45",
            "0.200"
          ],
          [
            "105",
            "0.100"
          ]
        ]
      },
      "coach": "观察表格中的 [A] 数值：0.800 → 0.400 → 0.200 → 0.100，恰好每次减半！立刻算出三次减半各自花费的时间 Δt，就能瞬间识别反应级数与线性图斜率符号！",
      "options": [
        "Zero order; a plot of [A] versus t is linear with a negative slope.",
        "First order; a plot of ln[A] versus t is linear with a negative slope.",
        "Second order; a plot of 1/[A] versus t is linear with a positive slope.",
        "Second order; a plot of 1/[A] versus t is linear with a negative slope."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 计算连续三次半衰期时间间隔：\n   - 0.800 M → 0.400 M：Δt₁ = 15 − 0 = 15 min。\n   - 0.400 M → 0.200 M：Δt₂ = 45 − 15 = 30 min（翻倍！）。\n   - 0.200 M → 0.100 M：Δt₃ = 105 − 45 = 60 min（再次翻倍！）。\n2. 因为连续半衰期满足 \\(t_{1/2} = \\frac{1}{k[\\mathrm{A}]_0}\\) 随初浓度减半而翻倍，故为二级反应。也可直接验证 \\(1/[\\mathrm{A}]\\)：t = 0, 15, 45, 105 min 分别对应 1.25, 2.50, 5.00, 10.0 M⁻¹，任意区间斜率均恒为 +0.0833 M⁻¹ min⁻¹（正斜率直线）。\n【干扰项排查】\n- A 错：零级反应的半衰期应逐次减半（15 → 7.5 → 3.75 min）。\n- B 错：一级反应的半衰期应恒定不变（15 → 15 → 15 min）。\n- D 错：二级反应中 [A] 下降使 1/[A] 上升，故 1/[A] vs t 直线斜率必为正值（+k），而非负值。"
    },
    {
      "term": "First-Order Concentration Calculation",
      "translation": "一级积分速率方程定量求解剩余浓度",
      "skill": "5.F",
      "rule": "用 ln[A]ₜ − ln[A]₀ = −kt 即 [A]ₜ = [A]₀ e^(−kt)，严禁用 log₁₀ 或 0/2 级公式",
      "stem": "A gaseous substance A undergoes first-order decomposition with a rate constant k = 0.00500 min⁻¹ at 400 K. If the initial concentration of A is 0.500 M, what is the concentration of A after 60.0 minutes?",
      "clue": "first-order decomposition with a rate constant k = 0.00500 min⁻¹",
      "coach": "代入一级积分速率方程 ln[A]ₜ − ln[A]₀ = −kt（或 [A]ₜ = [A]₀ e^(−kt)）。核对 kt 的单位是否抵消，务必用自然指数 e 而非 10！",
      "options": [
        "0.200 M",
        "0.251 M",
        "0.435 M",
        "0.370 M"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 代入一级积分速率方程：\n   \\(\\ln[\\mathrm{A}]_t = \\ln[\\mathrm{A}]_0 - kt = \\ln(0.500) - (0.00500\\ \\mathrm{min}^{-1})(60.0\\ \\mathrm{min})\\)\n   \\(\\ln[\\mathrm{A}]_t = -0.6931 - 0.300 = -0.9931\\)\n2. 取自然指数：\n   \\([\\mathrm{A}]_t = e^{-0.9931} = 0.500 \\times e^{-0.300} = 0.500 \\times 0.7408 = 0.3704\\ \\mathrm{M} \\approx 0.370\\ \\mathrm{M}\\)。\n3. 半衰期快速验算：\\(t_{1/2} = 0.693 / 0.00500 = 138.6\\ \\mathrm{min}\\)，60.0 min 不到半个半衰期，因此浓度必明显大于 0.250 M 且小于 0.500 M。\n【干扰项排查】\n- A 错：0.500 − (0.00500)(60.0) = 0.200 M，错用了零级积分速率方程。\n- B 错：0.500 × 10^(−0.300) = 0.251 M，错把自然对数 ln 当成了常用对数 log₁₀！\n- C 错：1 / (1/0.500 + 0.00500 × 60.0) = 0.435 M，错用了二级积分速率方程。"
    }
  ],
  "chemistry:5.4": [
    {
      "term": "Molecularity and Rate Law of an Elementary Step",
      "translation": "由单步基元反应判断分子数与速率方程",
      "skill": "5.E",
      "rule": "分子数 = 反应物系数之和（2 个 NO₂ = 双分子）；基元步骤系数直接作指数",
      "stem": "The gas-phase elementary reaction 2 NO₂(g) → NO₃(g) + NO(g) occurs in a single collision step. Which statement accurately identifies its molecularity and differential rate law?",
      "clue": "elementary reaction 2 NO₂(g) → NO₃(g) + NO(g)",
      "coach": "注意两点：第一，题干明确写明这是 elementary reaction；第二，数分子数时数的是参与碰撞的“分子总个数”而不是“物质种类数”！",
      "options": [
        "Bimolecular; Rate = k[NO₂]²",
        "Unimolecular; Rate = k[NO₂]",
        "Bimolecular; Rate = k[NO₂]",
        "Termolecular; Rate = k[NO₂]²[NO₃]"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n该基元反应中，2 个 NO₂ 分子在单次碰撞事件中相互撞击生成 NO₃ 与 NO，因此参与碰撞的粒子数为 2，属于双分子反应（Bimolecular）。对于基元反应，反应物计量数直接成为速率方程中的指数，故 \\(\\text{Rate} = k[\\mathrm{NO}_2]^2\\)。\n【干扰项排查】\n- B 错：误将“只有一种反应物（NO₂）”等同于单分子反应，忽略了系数 2 代表 2 个分子同时碰撞。\n- C 错：正确判断为双分子，但速率方程漏掉了平方指数。\n- D 错：错误地将生成物 NO₃ 计入分子数和正反应速率方程中。"
    },
    {
      "term": "Improbability of High-Molecularity Elementary Steps",
      "translation": "高计量数总反应不可能是单步基元反应的原因",
      "skill": "4.C",
      "rule": "≥ 3（尤其 4 个）粒子同时具备足够动能与正确空间取向的碰撞概率极低",
      "stem": "The balanced overall equation for the reduction of nitrogen monoxide by hydrogen gas is 2 NO(g) + 2 H₂(g) → N₂(g) + 2 H₂O(g). Based on collision theory, why is it extremely unlikely that this reaction occurs in a single elementary step?",
      "clue": "extremely unlikely that this reaction occurs in a single elementary step",
      "coach": "把左侧反应物的化学计量数加起来看看需要几个分子在同一瞬间相撞，再用碰撞理论的概率视角解释为何现实中几乎不会发生！",
      "options": [
        "Elementary reactions cannot produce more than one type of product molecule.",
        "Simultaneous collision of four gas molecules with sufficient energy and proper orientation is highly improbable.",
        "Elementary reactions only occur in aqueous solution and never in the gas phase.",
        "No chemical reaction can have an overall reaction order greater than 1."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n若 2 NO(g) + 2 H₂(g) → N₂(g) + 2 H₂O(g) 为单步基元反应，则必须有 2 个 NO 分子和 2 个 H₂ 分子（共 4 个气体分子）在同一瞬间、同一空间点发生四体碰撞，且同时满足正确空间取向和 \\(E \\ge E_a\\)。这种事件在统计上的概率微乎其微，因此该反应几乎必然经由一系列双分子基元步骤完成。\n【干扰项排查】\n- A 错：单步基元反应完全可以生成两种产物（如 NO₂ + NO₂ → NO₃ + NO）。\n- C 错：许多经典基元反应发生在气相中。\n- D 错：双分子基元反应总级数为 2，多步机理还常出现总级数为 3 的实验速率方程。"
    },
    {
      "term": "Diagnosing a Multistep Mechanism from Rate Law",
      "translation": "由实验速率方程与总式差异反证多步机理",
      "skill": "6.B",
      "rule": "若实测 Rate Law ≠ 总式按基元写出的 Rate Law，则该反应绝非单步基元反应",
      "stem": "For the overall reaction NO₂(g) + CO(g) → NO(g) + CO₂(g), experimental kinetics data at 400 K establish the rate law Rate = k[NO₂]². Which conclusion is most directly supported by this experimental evidence?",
      "clue": "establish the rate law Rate = k[NO₂]²",
      "coach": "先假设该总反应是一步完成的基元反应，写出它“理应”拥有的速率方程，再拿它跟实验测得的 Rate = k[NO₂]² 逐项对比！",
      "options": [
        "CO(g) acts as a catalyst because it does not appear in the rate law.",
        "The reaction is a unimolecular elementary step involving only NO₂(g).",
        "The balanced chemical equation must be rewritten as 2 NO₂(g) + CO(g) → NO(g) + CO₂(g).",
        "The reaction cannot occur as a single elementary step and must proceed through a multistep mechanism."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n如果 NO₂(g) + CO(g) → NO(g) + CO₂(g) 仅通过单步基元碰撞完成，其速率方程必然为 \\(\\text{Rate} = k[\\mathrm{NO}_2][\\mathrm{CO}]\\)。但实验实测速率方程为 \\(\\text{Rate} = k[\\mathrm{NO}_2]^2\\)（对 NO₂ 为 2 级、对 CO 为 0 级），与单步预测直接矛盾，从而强有力地证明该反应必经多步反应机理（其中慢决速步为 2 NO₂ 碰撞，CO 在后续快步骤中才参与反应）。\n【干扰项排查】\n- A 错：CO 出现在总方程式反应物中并被净消耗转化为 CO₂，绝不是催化剂；它未出现在速率方程中仅说明它在决速步之后才参与反应（0 级）。\n- B 错：速率方程中 [NO₂] 为 2 次方，对应双分子碰撞而非单分子。\n- C 错：改写后的方程式原子不守恒，违反质量守恒定律。"
    }
  ],
  "chemistry:5.5": [
    {
      "term": "Evaluating Temperature Effect on Eₐ and Distribution",
      "translation": "辨析升温对活化能与能量分布曲线的真实影响",
      "skill": "6.E",
      "rule": "升温绝不降低 Eₐ，而是使能量分布右移、显著提高 E ≥ Eₐ 的碰撞比例",
      "stem": "A student claims that raising the temperature of a gas-phase reaction from 300 K to 330 K increases the reaction rate primarily because the higher temperature lowers the activation energy (Eₐ) of the reaction. Which statement correctly evaluates the student's claim?",
      "clue": "primarily because the higher temperature lowers the activation energy (Eₐ)",
      "coach": "先判断学生的说法本身对不对：改变温度能改变活化能垒 Eₐ 的高度吗？再找出麦克斯韦-玻尔兹曼分布中最核心的微观机制！",
      "options": [
        "The claim is correct because higher kinetic energy reduces the energy needed to break reactant bonds.",
        "The claim is incorrect because higher temperature increases the rate solely by increasing collision frequency while the fraction of collisions with E ≥ Eₐ stays constant.",
        "The claim is incorrect because temperature does not change Eₐ; instead, higher temperature shifts the energy distribution to higher kinetic energies, significantly increasing the fraction of collisions with E ≥ Eₐ.",
        "The claim is incorrect because higher temperature lowers both Eₐ and the overall enthalpy change ΔH."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n活化能 \\(E_a\\) 由反应物化学键本质与反应机理（过渡态能垒）决定，不随温度改变，故学生的说法错误。当温度从 300 K 升至 330 K 时，麦克斯韦-玻尔兹曼分布向右展宽，平均动能增大，动能 \\(\\ge E_a\\) 的碰撞比例大幅跃升（同时碰撞频率略有增加），从而使速率常数 k 与反应速率显著提高。\n【干扰项排查】\n- A 错：混淆了“粒子自身携带的动能增加”与“需要翻越的势能山峰高度降低”两个概念。\n- B 错：升温绝不会让 \\(E \\ge E_a\\) 的碰撞比例保持不变，事实上该比例剧增才是速率飙升的主导原因。\n- D 错：温度既不降低 \\(E_a\\) 也不改变反应的势能差 \\(\\Delta H\\)。"
    },
    {
      "term": "Orientation Requirement in Effective Collisions",
      "translation": "解释能量达标但碰撞仍多无效的空间取向机理",
      "skill": "4.A",
      "rule": "E ≥ Eₐ 只是必要条件，反应原子还须以正确空间取向直接接触才能成键",
      "stem": "In the elementary gas-phase reaction NO(g) + O₃(g) → NO₂(g) + O₂(g), kinetic studies show that fewer than 1% of collisions having kinetic energy greater than or equal to the activation energy (Eₐ) actually produce NO₂(g) and O₂(g). Which particulate-level explanation best accounts for this observation?",
      "clue": "fewer than 1% of collisions having kinetic energy greater than or equal to the activation energy",
      "coach": "注意题干已经限定在“动能 ≥ Eₐ 的碰撞”之中！能量条件已经满足却还有 99% 以上失败，碰撞理论里还剩下哪一个必需条件？",
      "options": [
        "Most energetically sufficient collisions occur without the proper spatial orientation needed for the N atom of NO to collide directly with a terminal O atom of O₃.",
        "Reactant molecules lose all of their kinetic energy to the container walls before bonds can rearrange.",
        "The activation energy Eₐ increases during each collision between NO and O₃.",
        "The reaction is endothermic, so all newly formed NO₂ and O₂ molecules immediately revert to reactants."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n根据碰撞理论，有效碰撞必须同时满足“能量达标（\\(E \\ge E_a\\)）”和“空间取向正确”两个条件。在 NO + O₃ → NO₂ + O₂ 中，必须由 NO 的氮端直接撞向 O₃ 的端位氧原子才能形成新 N–O 键；若由 NO 的氧端撞击或角度偏斜，即便动能超过 \\(E_a\\) 也不会发生反应，因此大多数能量达标的碰撞仍以弹性散射告终。\n【干扰项排查】\n- B 错：弹性碰撞中体系总能量守恒，分子不会在分子间碰撞前全部失能给器壁。\n- C 错：活化能 \\(E_a\\) 是该基元步骤的固定势能壁垒，不会因单次碰撞而升高。\n- D 错：该反应本身是强放热反应，且热力学方向不能解释单次正向碰撞的取向过滤。"
    },
    {
      "term": "Concentration vs. Temperature Particulate Effects",
      "translation": "对比加倍浓度与升高温度对微粒碰撞参数及 k 的不同影响",
      "skill": "6.E",
      "rule": "增浓 → 仅增碰撞频率（k 不变）；升温 → 碰撞频率 + E ≥ Eₐ 比例双增（k 增大）",
      "stem": "A gas-phase elementary reaction is studied in a rigid container. In Experiment 1, the concentrations of all reactants are doubled at constant temperature. In Experiment 2, the temperature is increased by 20 K while reactant concentrations are held constant. How do the particulate-level effects of these two changes compare?",
      "clue": "Experiment 1, the concentrations of all reactants are doubled at constant temperature",
      "coach": "逐一对比两个实验中“碰撞频率”、“E ≥ Eₐ 的碰撞比例”以及“速率常数 k”这三个指标是否发生变化！",
      "options": [
        "Both experiments increase the reaction rate while leaving the rate constant k unchanged.",
        "Experiment 1 raises only collision frequency (k unchanged), whereas Experiment 2 raises both collision frequency and the fraction with E ≥ Eₐ (k increases).",
        "Experiment 1 increases the fraction of collisions with E ≥ Eₐ, whereas Experiment 2 increases only collision frequency.",
        "Experiment 1 increases collision frequency, whereas Experiment 2 speeds up the reaction by lowering the activation energy Eₐ."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n- Experiment 1（恒温浓度加倍）：单位体积粒子数增加，因此碰撞频率增大；但温度未变，分子的平均动能与麦克斯韦-玻尔兹曼分布完全不变，故 \\(E \\ge E_a\\) 的碰撞占比及速率常数 k 均保持不变。\n- Experiment 2（恒浓度升温 20 K）：分子平均速率提高使碰撞频率略增，更关键的是能量分布右移展宽使 \\(E \\ge E_a\\) 的碰撞比例显著增大，因此速率常数 k 与反应速率均增大。\n【干扰项排查】\n- A 错：Experiment 2 升高了温度，必然增大速率常数 k。\n- C 错：把两者的微观效果完全说反。\n- D 错：升高温度绝不降低活化能 \\(E_a\\)。"
    }
  ],
  "chemistry:5.6": [
    {
      "term": "Calculating Reverse Activation Energy from Eₐ,fwd and ΔH",
      "translation": "由正向活化能与 ΔH 计算逆向活化能",
      "skill": "5.F",
      "rule": "ΔH = Eₐ,fwd − Eₐ,rev → Eₐ,rev = Eₐ,fwd − ΔH（放热反应 Eₐ,rev > Eₐ,fwd）",
      "stem": "A single-step elementary reaction has a forward activation energy of 65 kJ/mol and an overall enthalpy change ΔH = −40 kJ/mol. What is the activation energy for the reverse reaction (Eₐ,rev)?",
      "clue": "forward activation energy of 65 kJ/mol and an overall enthalpy change ΔH = −40 kJ/mol",
      "coach": "先由 ΔH = −40 kJ/mol 判断该反应放热——产物平台比反应物低 40 kJ/mol！想象从更低的产物平台重新爬回峰顶需要爬多高，再代入 ΔH = Eₐ,fwd − Eₐ,rev 验算。",
      "options": [
        "25 kJ/mol",
        "40 kJ/mol",
        "−105 kJ/mol",
        "105 kJ/mol"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n根据势能曲线恒等式 \\(\\Delta H = E_{a,\\text{fwd}} - E_{a,\\text{rev}}\\)：\n\\(-40\\ \\mathrm{kJ/mol} = 65\\ \\mathrm{kJ/mol} - E_{a,\\text{rev}}\\)\n解得 \\(E_{a,\\text{rev}} = 65 - (-40) = 105\\ \\mathrm{kJ/mol}\\)。\n直观理解：产物势能比反应物低 40 kJ/mol，而峰顶比反应物高 65 kJ/mol，因此从产物逆向爬升至峰顶的总高度为 40 + 65 = 105 kJ/mol。\n【干扰项排查】\n- A 错：错误地计算 65 − 40 = 25 kJ/mol，这是吸热反应（ΔH = +40 kJ/mol）时的逆向活化能。\n- B 错：将 |ΔH| 直接当成了逆向活化能。\n- C 错：数值正确但符号错误，活化能作为翻越能垒的最低能量门槛恒为正值。"
    },
    {
      "term": "Reading an Endothermic Reaction Energy Profile",
      "translation": "由势能数据表解读吸热反应活化能与过渡态",
      "skill": "3.B",
      "rule": "Eₐ 必须从平台高度起算（减反应物或产物势能），绝不可直接取峰顶读数",
      "stem": "The potential energies of key states along the reaction coordinate for the elementary reaction AB + C → A + BC are given in the table above. Which statement about this reaction energy profile is correct?",
      "clue": "potential energies of key states along the reaction coordinate",
      "table": {
        "columns": [
          "Reaction State",
          "Potential Energy (kJ/mol)"
        ],
        "rows": [
          [
            "Reactants (AB + C)",
            "30"
          ],
          [
            "Transition State [A···B···C]‡",
            "120"
          ],
          [
            "Products (A + BC)",
            "75"
          ]
        ]
      },
      "coach": "小心：Reactants 并不是从 0 kJ/mol 起步，而是 30 kJ/mol！分别算出 Eₐ,fwd = E(TS) − E(R)、Eₐ,rev = E(TS) − E(P) 和 ΔH = E(P) − E(R)，并辨析过渡态能否分离。",
      "options": [
        "Eₐ,fwd = 120 kJ/mol and ΔH = +45 kJ/mol",
        "Eₐ,fwd = 90 kJ/mol and Eₐ,rev = 45 kJ/mol",
        "Eₐ,fwd = 45 kJ/mol and ΔH = −45 kJ/mol",
        "The species [A···B···C]‡ at 120 kJ/mol is a stable reaction intermediate that can be isolated."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n由表格数据逐项计算：\n- 正向活化能：\\(E_{a,\\text{fwd}} = E_{\\text{TS}} - E_{\\text{R}} = 120 - 30 = 90\\ \\mathrm{kJ/mol}\\)。\n- 逆向活化能：\\(E_{a,\\text{rev}} = E_{\\text{TS}} - E_{\\text{P}} = 120 - 75 = 45\\ \\mathrm{kJ/mol}\\)。\n- 反应焓变：\\(\\Delta H = E_{\\text{P}} - E_{\\text{R}} = 75 - 30 = +45\\ \\mathrm{kJ/mol}\\)（吸热，且验证 \\(90 - 45 = +45\\)）。\n【干扰项排查】\n- A 错：把峰顶绝对读数 120 kJ/mol 直接当成正向活化能，忘了减去反应物起点势能 30 kJ/mol。\n- C 错：将正逆方向完全颠倒，错把 45 kJ/mol 当成正向活化能并算反了 ΔH 符号。\n- D 错：[A···B···C]‡ 处于势能峰顶，是极不稳定的过渡态（活化络合物），无法分离，绝非位于势能谷底的中间体。"
    },
    {
      "term": "Thermodynamically Exothermic vs. Kinetically Slow",
      "translation": "强放热反应室温下极慢的势能曲线原因",
      "skill": "6.C",
      "rule": "反应是否放热看 ΔH，反应快慢只看能垒 Eₐ（大 Eₐ 导致动力学受阻）",
      "stem": "The combustion of diamond in oxygen, C(diamond) + O₂(g) → CO₂(g), is strongly exothermic with ΔH° = −395 kJ/mol. Nevertheless, a diamond ring remains unchanged in air at room temperature for centuries. Which feature of the reaction energy profile best explains this observation?",
      "clue": "remains unchanged in air at room temperature for centuries",
      "coach": "ΔH° = −395 kJ/mol 说明反应在热力学上极其放热，但在室温下几百年都不发生——这是典型的“动力学受阻”现象，对应势能曲线上的哪一个特征？",
      "options": [
        "The enthalpy change ΔH° becomes positive at room temperature.",
        "The reverse activation energy Eₐ,rev is smaller than the forward activation energy Eₐ,fwd.",
        "The forward activation energy Eₐ,fwd is very high, so almost no collisions at 298 K exceed the barrier.",
        "Diamond has a lower potential energy than gaseous CO₂, making combustion endothermic."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n虽然金刚石氧化为 CO₂ 的 \\(\\Delta H^\\circ = -395\\ \\mathrm{kJ/mol}\\) 高度放热，但打破金刚石坚固的三维共价网状 C–C 键与 O=O 键所需的正向活化能 \\(E_{a,\\text{fwd}}\\) 极大。在室温下，几乎没有分子碰撞具备足够动能翻越这一巨高势能壁垒，因此反应速率几乎为零。\n【干扰项排查】\n- A 错：该燃烧反应在室温下同样强烈放热（ΔH° = −395 kJ/mol 正是 298 K 标准值）。\n- B 错：放热反应产物势能更低，故必然满足 \\(E_{a,\\text{rev}} > E_{a,\\text{fwd}}\\)，而非相反。\n- D 错：因 ΔH° < 0，反应物（金刚石 + O₂）的势能高于产物 CO₂，而非更低。"
    }
  ],
  "chemistry:5.7": [
    {
      "term": "Identifying Overall Equation, Catalyst, and Intermediate",
      "translation": "由两步机理识别总反应、催化剂与中间体",
      "skill": "1.B",
      "rule": "先消后生 = 催化剂（I⁻）；先生后消 = 中间体（IO⁻）；余项合并得总方程式",
      "stem": "The decomposition of aqueous hydrogen peroxide in the presence of iodide ions proceeds via the following two-step mechanism:\nStep 1: H₂O₂(aq) + I⁻(aq) → H₂O(l) + IO⁻(aq)\nStep 2: H₂O₂(aq) + IO⁻(aq) → H₂O(l) + O₂(g) + I⁻(aq)\nWhich row correctly identifies the overall balanced equation, the catalyst, and the reaction intermediate?",
      "clue": "identifies the overall balanced equation, the catalyst, and the reaction intermediate",
      "coach": "把两步左右相加消去共同项，再分别追踪 I⁻ 和 IO⁻ 是在第 1 步的哪一侧首次亮相的！",
      "options": [
        "Overall: 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g); Catalyst: I⁻(aq); Intermediate: IO⁻(aq)",
        "Overall: 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g); Catalyst: IO⁻(aq); Intermediate: I⁻(aq)",
        "Overall: H₂O₂(aq) + I⁻(aq) → H₂O(l) + O₂(g); Catalyst: H₂O(l); Intermediate: IO⁻(aq)",
        "Overall: 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g); Catalyst: H₂O₂(aq); Intermediate: O₂(g)"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 叠加两步：\\(2\\,\\mathrm{H}_2\\mathrm{O}_2 + \\mathrm{I}^- + \\mathrm{IO}^- \\rightarrow 2\\,\\mathrm{H}_2\\mathrm{O} + \\mathrm{O}_2 + \\mathrm{IO}^- + \\mathrm{I}^-\\)，消去两侧相等的 I⁻ 与 IO⁻ 得总方程式：\\(2\\,\\mathrm{H}_2\\mathrm{O}_2(\\mathrm{aq}) \\rightarrow 2\\,\\mathrm{H}_2\\mathrm{O}(\\mathrm{l}) + \\mathrm{O}_2(\\mathrm{g})\\)。\n2. I⁻ 在 Step 1 左侧被消耗、在 Step 2 右侧再生（先消后生）→ 催化剂（Catalyst）。\n3. IO⁻ 在 Step 1 右侧生成、在 Step 2 左侧被消耗（先生后消）→ 中间体（Intermediate）。\n【干扰项排查】\n- B 错：将催化剂与中间体的身份恰好说反。\n- C 错：未将催化剂 I⁻ 从总方程式中消去且配平错误，H₂O 是最终产物而非催化剂。\n- D 错：H₂O₂ 是净反应物，O₂ 是最终产物，二者均不是催化剂或中间体。"
    },
    {
      "term": "Deducing a Missing Elementary Step",
      "translation": "由总方程式与第一步反推缺失的第二基元步骤",
      "skill": "5.E",
      "rule": "Step 2 = Overall − Step 1，且必须消去所有中间体（NO₃）并还原净计量数",
      "stem": "The gas-phase reaction NO₂(g) + CO(g) → NO(g) + CO₂(g) proceeds by a two-step mechanism in which each elementary step occurs once. If Step 1 is 2 NO₂(g) → NO₃(g) + NO(g), what must Step 2 be?",
      "clue": "Step 1 is 2 NO₂(g) → NO₃(g) + NO(g), what must Step 2 be",
      "coach": "把 Step 1 和某个候选 Step 2 相加，看看哪一个能恰好消去中间体 NO₃、把多余的 1 个 NO₂ 抵消掉、同时引入 CO 并产出 CO₂！",
      "options": [
        "NO₃(g) + CO(g) → NO(g) + CO₂(g)",
        "NO₂(g) + CO(g) → NO₃(g) + CO₂(g)",
        "NO₃(g) + CO(g) → NO₂(g) + CO₂(g)",
        "NO₃(g) + NO(g) + CO(g) → 2 NO₂(g) + CO₂(g)"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n用总方程式减去 Step 1（即 Overall + 反向 Step 1）：\n总式：\\(\\mathrm{NO}_2 + \\mathrm{CO} \\rightarrow \\mathrm{NO} + \\mathrm{CO}_2\\)\n反写 Step 1：\\(\\mathrm{NO}_3 + \\mathrm{NO} \\rightarrow 2\\,\\mathrm{NO}_2\\)\n两式相加并消去两侧的 NO 与 1 个 NO₂，立即得到 Step 2：\n\\(\\mathrm{NO}_3(\\mathrm{g}) + \\mathrm{CO}(\\mathrm{g}) \\rightarrow \\mathrm{NO}_2(\\mathrm{g}) + \\mathrm{CO}_2(\\mathrm{g})\\)。\n验算 Step 1 + Step 2：\\(2\\,\\mathrm{NO}_2 + \\mathrm{NO}_3 + \\mathrm{CO} \\rightarrow \\mathrm{NO}_3 + \\mathrm{NO} + \\mathrm{NO}_2 + \\mathrm{CO}_2\\)，消去 NO₃ 和 1 个 NO₂ 后精确还原 \\(\\mathrm{NO}_2 + \\mathrm{CO} \\rightarrow \\mathrm{NO} + \\mathrm{CO}_2\\)，且原子守恒（1 N, 1 C, 4 O）完全成立。\n【干扰项排查】\n- A 错：本身氧原子不守恒（左 4 O，右 3 O），且叠加后得到 2 NO₂ + CO → 2 NO + CO₂，与总式不符。\n- B 错：不仅未消耗 Step 1 生成的 NO₃，反而又生成了 NO₃，叠加后氧原子也不守恒。\n- D 错：叠加后所有 NO₂ 与 NO 均被消去，无法还原总反应。"
    },
    {
      "term": "Multi-Step Redox Mechanism with Multiple Intermediates",
      "translation": "三步机理中识别单个催化剂与多个中间体",
      "skill": "1.B",
      "rule": "逐一追踪每一种消去物种的首现位置：左→右为催化剂，右→左为中间体",
      "stem": "The aqueous reaction 2 Ce⁴⁺(aq) + Tl⁺(aq) → 2 Ce³⁺(aq) + Tl³⁺(aq) is proposed to occur through the three-step mechanism below:\nStep 1: Ce⁴⁺(aq) + Mn²⁺(aq) → Ce³⁺(aq) + Mn³⁺(aq)\nStep 2: Ce⁴⁺(aq) + Mn³⁺(aq) → Ce³⁺(aq) + Mn⁴⁺(aq)\nStep 3: Tl⁺(aq) + Mn⁴⁺(aq) → Tl³⁺(aq) + Mn²⁺(aq)\nWhich species are reaction intermediates, and which species is the catalyst?",
      "clue": "Which species are reaction intermediates, and which species is the catalyst",
      "coach": "观察三种含锰离子 Mn²⁺、Mn³⁺、Mn⁴⁺ 在三步中各自“先出现在哪一侧、后出现在哪一侧”，把它们分别归入催化剂或中间体！",
      "options": [
        "Intermediates: Mn²⁺ and Mn³⁺; Catalyst: Mn⁴⁺",
        "Intermediate: Mn³⁺ only; Catalysts: Mn²⁺ and Mn⁴⁺",
        "Intermediates: Ce³⁺ and Mn³⁺; Catalyst: Mn²⁺",
        "Intermediates: Mn³⁺ and Mn⁴⁺; Catalyst: Mn²⁺"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n逐一追踪三步机理中未出现在总方程式里的三种锰离子：\n- Mn²⁺：在 Step 1 左侧被消耗，在 Step 3 右侧完全再生（先消后生）→ 催化剂（Catalyst）。\n- Mn³⁺：在 Step 1 右侧生成，在 Step 2 左侧被消耗（先生后消）→ 中间体（Intermediate）。\n- Mn⁴⁺：在 Step 2 右侧生成，在 Step 3 左侧被消耗（先生后消）→ 中间体（Intermediate）。\n三步叠加后，Mn²⁺、Mn³⁺、Mn⁴⁺ 全部消去，精确还原 \\(2\\,\\mathrm{Ce}^{4+} + \\mathrm{Tl}^+ \\rightarrow 2\\,\\mathrm{Ce}^{3+} + \\mathrm{Tl}^{3+}\\)。\n【干扰项排查】\n- A 错：把 Mn²⁺ 与 Mn⁴⁺ 的角色完全颠倒。\n- B 错：Mn⁴⁺ 是在 Step 2 生成、Step 3 消耗的中间体，并非初始加入并再生的催化剂。\n- C 错：Ce³⁺ 出现在总方程式产物中且从未被消耗，是最终产物而非中间体。"
    }
  ],
  "chemistry:5.8": [
    {
      "term": "Predicting Rate Law from a Slow Initial Step",
      "translation": "由慢第一步预测总速率方程与零级原因",
      "skill": "5.E",
      "rule": "Step 1 为慢决速步 → 总速率 = k₁[Step 1 反应物]；后步进入的 CO 为 0 级",
      "stem": "The reaction NO₂(g) + CO(g) → NO(g) + CO₂(g) is proposed to proceed via the following two-step mechanism:\nStep 1 (slow): NO₂(g) + NO₂(g) → NO₃(g) + NO(g)\nStep 2 (fast): NO₃(g) + CO(g) → NO₂(g) + CO₂(g)\nWhat rate law is predicted by this mechanism, and why does [CO] not appear in it?",
      "clue": "Step 1 (slow): NO₂(g) + NO₂(g) → NO₃(g) + NO(g)",
      "coach": "标明 (slow) 的是第几步？直接写出该基元步的速率方程，并思考为什么反应物 CO 在该速率方程里“隐身”了！",
      "options": [
        "Rate = k[NO₂][CO], because both NO₂ and CO appear in the overall balanced equation.",
        "Rate = k[NO₂]², because Step 1 is rate-determining and CO reacts only in the fast step after the rate-determining step.",
        "Rate = k[NO₃][CO], because Step 2 directly produces the final product CO₂.",
        "Rate = k[NO₂]²[CO], because all reactants from both steps must be multiplied together."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n因为 Step 1 是最慢的决速步（RDS），总反应速率完全由该双分子基元步控制：\\(\\text{Rate} = k_1[\\mathrm{NO}_2][\\mathrm{NO}_2] = k[\\mathrm{NO}_2]^2\\)。CO 仅在决速步之后的快步骤（Step 2）中迅速消耗中间体 NO₃，不影响瓶颈速度，因此对 CO 呈 0 级（不出现在速率方程中）。\n【干扰项排查】\n- A 错：错用总方程式的计量系数代替多步机理的速率方程。\n- C 错：不仅错取了快步 Step 2，还在最终速率方程中非法保留了中间体 NO₃。\n- D 错：多步机理绝不是把所有步骤的反应物全部相乘。"
    },
    {
      "term": "Validating a Mechanism Against Both Criteria",
      "translation": "同时用计量叠加与速率方程筛选合理机理",
      "skill": "6.B",
      "rule": "合理机理必须同时通过两关：① 各步相加 = 总配平方程式；② 慢步速率 = 实验速率",
      "stem": "The reaction H₂(g) + 2 ICl(g) → I₂(g) + 2 HCl(g) has the experimentally determined rate law Rate = k[H₂][ICl]. Which proposed mechanism is consistent with BOTH the overall balanced equation and the experimental rate law?",
      "clue": "consistent with BOTH the overall balanced equation and the experimental rate law",
      "coach": "逐一检查四个选项的两大硬指标：① Step 1 + Step 2 能否精确还原 H₂ + 2 ICl → I₂ + 2 HCl？② 标为 slow 的第一步写出的速率方程是否为 k[H₂][ICl]？小心选项 D 的隐藏陷阱！",
      "options": [
        "Step 1 (slow): H₂ + ICl → HI + HCl\nStep 2 (fast): HI + ICl → I₂ + HCl",
        "Single elementary step: H₂ + 2 ICl → I₂ + 2 HCl",
        "Step 1 (slow): 2 ICl → I₂ + Cl₂\nStep 2 (fast): H₂ + Cl₂ → 2 HCl",
        "Step 1 (slow): H₂ + ICl → HI + HCl\nStep 2 (fast): HI + H₂ → I₂ + HCl"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n检验选项 A 的两项硬标准：\n1. 计量叠加：\\((\\mathrm{H}_2 + \\mathrm{ICl}) + (\\mathrm{HI} + \\mathrm{ICl}) \\rightarrow (\\mathrm{HI} + \\mathrm{HCl}) + (\\mathrm{I}_2 + \\mathrm{HCl})\\)，消去中间体 HI 后精确得到 \\(\\mathrm{H}_2 + 2\\,\\mathrm{ICl} \\rightarrow \\mathrm{I}_2 + 2\\,\\mathrm{HCl}\\) ✓。\n2. 速率方程：Step 1 为慢决速步，直接给出 \\(\\text{Rate} = k_1[\\mathrm{H}_2][\\mathrm{ICl}]\\)，与实验速率方程完全一致 ✓。\n【干扰项排查】\n- B 错：单步三分子基元反应预测的速率方程为 \\(k[\\mathrm{H}_2][\\mathrm{ICl}]^2\\)，与实验（对 ICl 为 1 级）不符。\n- C 错：虽然两步叠加等于总式，但慢步 Step 1 给出 \\(\\text{Rate} = k_1[\\mathrm{ICl}]^2\\)，不含 [H₂] 且 ICl 级数错。\n- D 错：慢步虽匹配速率方程，但 Step 2 本身原子严重不守恒（左无 Cl、左 1 I 右 2 I），且叠加无法得到总方程式！"
    },
    {
      "term": "Predicting Rate Scaling from a Mechanism",
      "translation": "由慢步机理预测多物种浓度改变后的速率倍率",
      "skill": "6.E",
      "rule": "用慢决速步推出的速率方程计算倍率，切忌被总方程式系数 2 NO₂ 迷惑",
      "stem": "The reaction 2 NO₂(g) + F₂(g) → 2 NO₂F(g) occurs via the two-step mechanism below:\nStep 1 (slow): NO₂(g) + F₂(g) → NO₂F(g) + F(g)\nStep 2 (fast): NO₂(g) + F(g) → NO₂F(g)\nIf [NO₂] is doubled and [F₂] is tripled at constant temperature, by what factor does the initial reaction rate increase?",
      "clue": "[NO₂] is doubled and [F₂] is tripled",
      "coach": "先由慢步 Step 1 写出该机理对应的速率方程（看清 NO₂ 在 Step 1 里的系数是 1 还是 2！），再代入 2 倍与 3 倍计算总倍率。",
      "options": [
        "2",
        "3",
        "6",
        "12"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 因为 Step 1 是慢决速步，且每一步均为基元反应，所以总速率方程由 Step 1 直接给出：\n   \\(\\text{Rate} = k_1[\\mathrm{NO}_2][\\mathrm{F}_2]\\)（对 NO₂ 为 1 级，对 F₂ 为 1 级；第二个 NO₂ 仅在快步 Step 2 消耗，不影响总速率）。\n2. 将 [NO₂] ×2、[F₂] ×3 代入速率方程：\n   \\(\\text{Factor} = (2)^1 \\times (3)^1 = 6\\)。\n【干扰项排查】\n- A 错：仅计入了 [NO₂] 加倍，遗漏了 [F₂] 变为 3 倍的影响。\n- B 错：仅计入了 [F₂] 变为 3 倍，误以为 NO₂ 为 0 级。\n- D 错：最常见陷阱——直接按总方程式 2 NO₂ + F₂ 误写成 \\(k[\\mathrm{NO}_2]^2[\\mathrm{F}_2]\\)，错算成 \\(2^2 \\times 3 = 12\\)。"
    }
  ],
  "chemistry:5.9": [
    {
      "term": "Pre-Equilibrium Dimerization Mechanism (3rd-Order Rate Law)",
      "translation": "快前平衡二聚机理导出三级总速率方程",
      "skill": "5.E",
      "rule": "先写慢步 k₂[N₂O₂][O₂]，再由快平衡 2 NO ⇌ N₂O₂ 代入 [N₂O₂] = (k₁/k₋₁)[NO]²",
      "stem": "The reaction 2 NO(g) + O₂(g) → 2 NO₂(g) is proposed to proceed by the following two-step mechanism:\nStep 1 (fast, reversible): 2 NO(g) ⇌ N₂O₂(g)   (k₁, k₋₁)\nStep 2 (slow): N₂O₂(g) + O₂(g) → 2 NO₂(g)   (k₂)\nUsing the pre-equilibrium approximation, what is the predicted overall rate law?",
      "clue": "Step 1 (fast, reversible): 2 NO(g) ⇌ N₂O₂(g)",
      "coach": "第一步从慢步 Step 2 写出含中间体 N₂O₂ 的速率式；第二步利用 Step 1 正逆速率相等解出 [N₂O₂]（千万别漏掉 2 NO 的系数 2！）；第三步代回消去中间体！",
      "options": [
        "Rate = k[N₂O₂][O₂]",
        "Rate = k[NO][O₂]",
        "Rate = k[NO]²",
        "Rate = k[NO]²[O₂]"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 由慢决速步 Step 2 写速率初式：\\(\\text{Rate} = k_2[\\mathrm{N}_2\\mathrm{O}_2][\\mathrm{O}_2]\\)。\n2. 中间体 N₂O₂ 不能留在最终方程中，对快可逆 Step 1 应用前平衡近似：\n   \\(k_1[\\mathrm{NO}]^2 = k_{-1}[\\mathrm{N}_2\\mathrm{O}_2] \\implies [\\mathrm{N}_2\\mathrm{O}_2] = \\frac{k_1}{k_{-1}}[\\mathrm{NO}]^2\\)。\n3. 代回 Step 2 速率式并合并常数：\n   \\(\\text{Rate} = k_2\\left(\\frac{k_1}{k_{-1}}\\right)[\\mathrm{NO}]^2[\\mathrm{O}_2] = k[\\mathrm{NO}]^2[\\mathrm{O}_2]\\)。\n【干扰项排查】\n- A 错：未消去反应中间体 N₂O₂。\n- B 错：列 Step 1 平衡式时漏掉了 2 NO 的平方指数。\n- C 错：误将快步 Step 1 当成了慢决速步，丢掉了 Step 2 必需的 [O₂]。"
    },
    {
      "term": "Pre-Equilibrium with Product Inhibition (Inverse Order)",
      "translation": "快前平衡中的产物抑制与负级数速率方程",
      "skill": "5.E",
      "rule": "快步同时产出中间体与 O₂ → 解出 [O] = K₁[O₃]/[O₂] → 总速率与 [O₂] 成反比",
      "stem": "Ozone decomposes in the gas phase according to 2 O₃(g) → 3 O₂(g) via the proposed mechanism:\nStep 1 (fast, reversible): O₃(g) ⇌ O₂(g) + O(g)   (k₁, k₋₁)\nStep 2 (slow): O(g) + O₃(g) → 2 O₂(g)   (k₂)\nWhat overall rate law is predicted by the pre-equilibrium approximation?",
      "clue": "Step 1 (fast, reversible): O₃(g) ⇌ O₂(g) + O(g)",
      "coach": "写出慢步 Step 2 的 Rate = k₂[O][O₃] 后，在 Step 1 中令 k₁[O₃] = k₋₁[O₂][O] 解出中间体 [O]——看看 [O₂] 移项后落在分子还是分母！",
      "options": [
        "Rate = k[O₃]²[O₂]⁻¹",
        "Rate = k[O₃]²",
        "Rate = k[O₃][O₂]",
        "Rate = k[O₃]"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 由慢决速步 Step 2 写出：\\(\\text{Rate} = k_2[\\mathrm{O}][\\mathrm{O}_3]\\)。\n2. 由快可逆 Step 1 正逆速率相等解出中间体 [O]：\n   \\(k_1[\\mathrm{O}_3] = k_{-1}[\\mathrm{O}_2][\\mathrm{O}] \\implies [\\mathrm{O}] = \\frac{k_1}{k_{-1}}\\frac{[\\mathrm{O}_3]}{[\\mathrm{O}_2]}\\)。\n3. 代入 Step 2 并合并同底数项：\n   \\(\\text{Rate} = \\left(\\frac{k_2 k_1}{k_{-1}}\\right)\\frac{[\\mathrm{O}_3]^2}{[\\mathrm{O}_2]} = k[\\mathrm{O}_3]^2[\\mathrm{O}_2]^{-1}\\)。\n物理意义：增加 O₂ 浓度使第一步平衡左移、降低中间体 O 原子浓度，从而抑制臭氧分解速率。\n【干扰项排查】\n- B 错：写 Step 1 逆速率时漏写了产物 [O₂]。\n- C 错：将 [O₂] 错误移至分子且漏合两个 [O₃]。\n- D 错：误把快步 Step 1 当作慢决速步。"
    },
    {
      "term": "Fractional Order from Fast Dissociation Pre-Equilibrium",
      "translation": "快速裂解前平衡导出 1/2 分数级数速率方程",
      "skill": "5.E",
      "rule": "Cl₂ ⇌ 2 Cl 逆速率含 [Cl]² → 开平方解出 [Cl] ∝ [Cl₂]^(1/2)，后续快步 Step 3 无关",
      "stem": "The chlorination of chloroform, Cl₂(g) + CHCl₃(g) → HCl(g) + CCl₄(g), has the proposed mechanism:\nStep 1 (fast, reversible): Cl₂(g) ⇌ 2 Cl(g)   (k₁, k₋₁)\nStep 2 (slow): Cl(g) + CHCl₃(g) → HCl(g) + CCl₃(g)   (k₂)\nStep 3 (fast): Cl(g) + CCl₃(g) → CCl₄(g)   (k₃)\nWhich rate law is derived using the pre-equilibrium approximation?",
      "clue": "Step 1 (fast, reversible): Cl₂(g) ⇌ 2 Cl(g)",
      "coach": "先锁定慢步是 Step 2（Step 3 在慢步之后直接忽略！）；再注意 Step 1 右侧是 2 Cl(g)，写逆速率时 [Cl] 有平方，开根号解出 [Cl] 再代回 Step 2！",
      "options": [
        "Rate = k[Cl₂][CHCl₃]",
        "Rate = k[Cl₂]^(1/2)[CHCl₃]",
        "Rate = k[Cl₂]²[CHCl₃]",
        "Rate = k[Cl][CHCl₃]"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 慢决速步为 Step 2（Step 3 在慢步之后且为快步，不影响总速率）：\\(\\text{Rate} = k_2[\\mathrm{Cl}][\\mathrm{CHCl}_3]\\)。\n2. 对快可逆 Step 1 列前平衡等式：\n   \\(k_1[\\mathrm{Cl}_2] = k_{-1}[\\mathrm{Cl}]^2 \\implies [\\mathrm{Cl}] = \\left(\\frac{k_1}{k_{-1}}\\right)^{1/2}[\\mathrm{Cl}_2]^{1/2}\\)。\n3. 代入 Step 2 得总速率方程：\n   \\(\\text{Rate} = k_2\\left(\\frac{k_1}{k_{-1}}\\right)^{1/2}[\\mathrm{Cl}_2]^{1/2}[\\mathrm{CHCl}_3] = k[\\mathrm{Cl}_2]^{1/2}[\\mathrm{CHCl}_3]\\)。\n【干扰项排查】\n- A 错：漏写了逆反应 2 Cl → Cl₂ 中 [Cl] 的平方指数，未开平方。\n- C 错：把平方放错了边，误算成 [Cl₂]²。\n- D 错：在最终速率方程中非法保留了反应中间体 Cl 自由基。"
    }
  ],
  "chemistry:5.10": [
    {
      "term": "Analyzing a Two-Step Energy Profile (RDS, Eₐ, and ΔH)",
      "translation": "读两步势能图求决速步、分步活化能与总焓变",
      "skill": "3.B",
      "rule": "Eₐ,₁ = TS₁ − R，Eₐ,₂ = TS₂ − Int，总 ΔH = P − R（莫与 0 或 ΔH₁ 混淆）",
      "stem": "The reaction energy profile for a two-step chemical reaction is shown above, with potential energies of 40 kJ/mol for Reactants, 110 kJ/mol for TS₁, 60 kJ/mol for the Intermediate, 85 kJ/mol for TS₂, and 20 kJ/mol for Products. Which statement correctly identifies the rate-determining step, its activation energy, and the overall enthalpy change (ΔH) of the reaction?",
      "clue": "rate-determining step, its activation energy, and the overall enthalpy change (ΔH)",
      "figure": "chem-fig-energy-profile",
      "coach": "按五点坐标分别计算：Step 1 的 Eₐ,₁（TS₁ − Reactants）、Step 2 的 Eₐ,₂（TS₂ − Intermediate），以及总反应 ΔH（Products − Reactants，别和第一步的 +20 kJ/mol 弄混）！",
      "options": [
        "Step 1 is rate-determining with Eₐ,₁ = 110 kJ/mol; overall ΔH = −20 kJ/mol.",
        "Step 2 is rate-determining with Eₐ,₂ = 25 kJ/mol; overall ΔH = +20 kJ/mol.",
        "Step 1 is rate-determining with Eₐ,₁ = 70 kJ/mol; overall ΔH = −20 kJ/mol.",
        "Step 1 is rate-determining with Eₐ,₁ = 70 kJ/mol; overall ΔH = +20 kJ/mol."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n依据图中五个势能平台/峰谷值逐项计算：\n1. Step 1 活化能：\\(E_{a,1} = 110 - 40 = 70\\ \\mathrm{kJ/mol}\\)。\n2. Step 2 活化能：\\(E_{a,2} = 85 - 60 = 25\\ \\mathrm{kJ/mol}\\)。\n3. 决速步识别：\\(E_{a,1} = 70\\ \\mathrm{kJ/mol} > E_{a,2} = 25\\ \\mathrm{kJ/mol}\\) 且 \\(\\mathrm{TS}_1 > \\mathrm{TS}_2\\)，因此 Step 1 为慢决速步。\n4. 总反应焓变：\\(\\Delta H = E(\\text{Products}) - E(\\text{Reactants}) = 20 - 40 = -20\\ \\mathrm{kJ/mol}\\)（总反应放热；可验证 \\(\\Delta H_1 + \\Delta H_2 = (+20) + (-40) = -20\\ \\mathrm{kJ/mol}\\)）。\n【干扰项排查】\n- A 错：将 TS₁ 绝对高度 110 kJ/mol 直接当成 Eₐ,₁，漏减反应物起点势能 40 kJ/mol。\n- B 错：误将能垒更小的 Step 2 当成决速步，且算反了 ΔH 的符号。\n- D 错：把第一步焓变 \\(\\Delta H_1 = 60 - 40 = +20\\ \\mathrm{kJ/mol}\\) 错当成了总反应焓变 ΔH。"
    },
    {
      "term": "Matching a Pre-Equilibrium Mechanism to an Energy Profile",
      "translation": "将“总吸热 + 快第一步 + 慢第二步”机理匹配到势能数值",
      "skill": "3.C",
      "rule": "总吸热 → P > R；快第一步 + 慢第二步 → TS₂ 显著高于 TS₁ 且 Eₐ,₂ > Eₐ,₁",
      "stem": "A two-step reaction is overall endothermic (ΔH > 0) and proceeds via a fast, reversible first step followed by a slow, rate-determining second step. Which sequence of potential energies (Reactants → TS₁ → Intermediate → TS₂ → Products, in kJ/mol) is consistent with this reaction?",
      "clue": "overall endothermic (ΔH > 0) and proceeds via a fast, reversible first step followed by a slow, rate-determining second step",
      "coach": "同时用两把标尺快速筛选四组数字：① 总反应吸热要求 Products > Reactants；② Step 1 快、Step 2 慢要求第二座峰 TS₂ 高于 TS₁ 且第二步能垒 Eₐ,₂ 大于第一步 Eₐ,₁！",
      "options": [
        "50 → 130 → 70 → 100 → 20",
        "30 → 70 → 50 → 135 → 65",
        "30 → 70 → 50 → 135 → 15",
        "30 → 120 → 80 → 105 → 65"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n检验选项 B（30 → 70 → 50 → 135 → 65 kJ/mol）：\n1. 总焓变：\\(\\Delta H = 65 - 30 = +35\\ \\mathrm{kJ/mol} > 0\\)（整体吸热 ✓）。\n2. 各步活化能：\\(E_{a,1} = 70 - 30 = 40\\ \\mathrm{kJ/mol}\\)，逆第一步 \\(E_{a,-1} = 70 - 50 = 20\\ \\mathrm{kJ/mol}\\)，第二步 \\(E_{a,2} = 135 - 50 = 85\\ \\mathrm{kJ/mol}\\)。\n3. 因为 \\(\\mathrm{TS}_2\\ (135) > \\mathrm{TS}_1\\ (70)\\) 且 \\(E_{a,2}\\ (85) \\gg E_{a,-1}\\ (20)\\)，第一步快速建立可逆前平衡，第二步为慢决速步 ✓。\n【干扰项排查】\n- A 错：\\(\\Delta H = 20 - 50 = -30\\)（放热），且 \\(E_{a,1} = 80 > E_{a,2} = 30\\)（第一步慢），两项均不符。\n- C 错：虽然第二步慢，但 \\(\\Delta H = 15 - 30 = -15 < 0\\)（放热），违背总吸热条件。\n- D 错：虽然整体吸热（+35），但 \\(E_{a,1} = 90 > E_{a,2} = 25\\) 且 TS₁ > TS₂，表明第一步才是慢决速步。"
    },
    {
      "term": "Counting Steps, Transition States, and Intermediates",
      "translation": "由峰谷数量确定基元步、过渡态与中间体个数",
      "skill": "3.A",
      "rule": "山峰数 = 基元步数 = 过渡态数；两峰之间山谷数 = 中间体数 = 步数 − 1",
      "stem": "A reaction energy profile between reactants and products displays exactly three local maxima (peaks) and two local minima (valleys). How many elementary steps, transition states, and reaction intermediates are involved in this mechanism?",
      "clue": "three local maxima (peaks) and two local minima (valleys)",
      "coach": "牢记势能图的几何-化学一一对应关系：每一个山峰代表什么？夹在山峰之间的每一个山谷又代表什么？",
      "options": [
        "2 elementary steps, 3 transition states, and 2 reaction intermediates",
        "3 elementary steps, 2 transition states, and 3 reaction intermediates",
        "5 elementary steps, 3 transition states, and 2 reaction intermediates",
        "3 elementary steps, 3 transition states, and 2 reaction intermediates"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n在多步反应势能图中：\n- 每一个局部极大值（山峰）对应 1 个基元步骤及其 1 个过渡态（活化络合物），因此 3 个峰 = 3 个基元步骤与 3 个过渡态。\n- 夹在相邻两峰之间的每一个局部极小值（山谷）对应 1 个反应中间体（数量恒为 步数 − 1 = 3 − 1 = 2），因此 2 个谷 = 2 个反应中间体。\n【干扰项排查】\n- A 错：基元步骤数必须与过渡态峰数相等（均为 3 而非 2）。\n- B 错：把过渡态（峰）和中间体（谷）的对应数量完全颠倒。\n- C 错：误把峰数与谷数相加（3 + 2 = 5）当成了基元步骤数。"
    }
  ],
  "chemistry:5.11": [
    {
      "term": "Catalytic Pathway vs. Thermodynamic Invariance",
      "translation": "辨析催化剂改变反应机理但不改变 ΔH 与产量的核心原理",
      "skill": "6.E",
      "rule": "催化剂提供低 Eₐ 新机理加快反应，但 ΔH、分子平均动能与产物总产量全部不变",
      "stem": "When a small amount of solid MnO₂(s) is added to an aqueous solution of hydrogen peroxide, the decomposition 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g) proceeds much more rapidly. Which statement accurately explains the effect of MnO₂(s) on this reaction?",
      "clue": "accurately explains the effect of MnO₂(s) on this reaction",
      "coach": "回忆催化剂的“两必变、三不变”铁律：它是否改变了反应机理与活化能？它能否改变分子的平均动能、反应焓变 ΔH 或最终收集到的 O₂ 总量？",
      "options": [
        "MnO₂(s) provides an alternative reaction mechanism with a lower activation energy, leaving ΔH and the total amount of O₂ produced unchanged.",
        "MnO₂(s) increases the average kinetic energy of H₂O₂ molecules so more collisions exceed the original activation energy.",
        "MnO₂(s) lowers the activation energy without changing the reaction mechanism and makes ΔH more negative.",
        "MnO₂(s) shifts the reaction equilibrium toward products, increasing both the rate and the total yield of O₂(g)."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\nMnO₂(s) 作为非均相催化剂，为 H₂O₂ 的分解开辟了活化能 Eₐ 更低的替代反应机理，使相同温度下满足 \\(E \\ge E_a\\) 的有效碰撞比例剧增、反应大幅加快。然而，催化剂不改变反应物与产物的始末态能量及限量反应物 H₂O₂ 的摩尔数，因此总焓变 ΔH 与最终生成的 O₂ 总量均保持不变。\n【干扰项排查】\n- B 错：提高分子平均动能是升高温度的效果，催化剂不改变温度或分子动能分布。\n- C 错：催化剂降低 Eₐ 正是通过改变反应机理实现的，且绝不改变 ΔH。\n- D 错：催化剂同倍加快正逆反应，不改变平衡常数或最终产物产量。"
    },
    {
      "term": "Equal Reduction of Forward and Reverse Activation Energies",
      "translation": "催化后正向/逆向活化能与 ΔH 的定量计算",
      "skill": "5.F",
      "rule": "过渡态降低 ΔEₐ → Eₐ,fwd 与 Eₐ,rev 同减 ΔEₐ，总 ΔH = Eₐ,fwd − Eₐ,rev 恒不变",
      "stem": "An uncatalyzed reversible elementary reaction has a forward activation energy Eₐ,fwd = 95 kJ/mol and a reverse activation energy Eₐ,rev = 125 kJ/mol. Adding a catalyst introduces a new pathway whose highest transition state lies 35 kJ/mol lower in potential energy than the uncatalyzed transition state. What are the effective forward activation energy, reverse activation energy, and overall ΔH for the catalyzed reaction?",
      "clue": "highest transition state lies 35 kJ/mol lower in potential energy",
      "coach": "先算出无催化反应的 ΔH = Eₐ,fwd − Eₐ,rev（注意符号！）；再思考过渡态下降 35 kJ/mol 时，正向和逆向的爬坡高度分别减少多少？",
      "options": [
        "Eₐ,fwd = 60 kJ/mol; Eₐ,rev = 125 kJ/mol; ΔH = −65 kJ/mol",
        "Eₐ,fwd = 60 kJ/mol; Eₐ,rev = 90 kJ/mol; ΔH = −30 kJ/mol",
        "Eₐ,fwd = 60 kJ/mol; Eₐ,rev = 90 kJ/mol; ΔH = +30 kJ/mol",
        "Eₐ,fwd = 95 kJ/mol; Eₐ,rev = 90 kJ/mol; ΔH = +5 kJ/mol"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 先求无催化反应的焓变：\\(\\Delta H = E_{a,\\text{fwd}} - E_{a,\\text{rev}} = 95 - 125 = -30\\ \\mathrm{kJ/mol}\\)（放热反应）。\n2. 催化剂不改变反应物与产物平台高度，仅将最高过渡态势能降低 35 kJ/mol，因此正逆活化能同时减少 35 kJ/mol：\n   - 催化后正向活化能：\\(E_{a,\\text{fwd}}^{\\text{cat}} = 95 - 35 = 60\\ \\mathrm{kJ/mol}\\)。\n   - 催化后逆向活化能：\\(E_{a,\\text{rev}}^{\\text{cat}} = 125 - 35 = 90\\ \\mathrm{kJ/mol}\\)。\n3. 验算催化后焓变：\\(\\Delta H_{\\text{cat}} = 60 - 90 = -30\\ \\mathrm{kJ/mol}\\)，与无催化完全相同！\n【干扰项排查】\n- A 错：仅降低了正向活化能而漏降逆向活化能，错误导致 ΔH 发生改变。\n- C 错：正逆活化能均算对，但计算 ΔH 时写反了顺序（错算成 90 − 60 = +30 kJ/mol）。\n- D 错：仅降低了逆向活化能而漏降正向活化能，同样违背 ΔH 不变原则。"
    },
    {
      "term": "Heterogeneous Catalysis Mechanism on a Solid Surface",
      "translation": "金属固体表面非均相催化的微粒吸附与断键机理",
      "skill": "4.C",
      "rule": "固体金属 Pt 与气态反应物异相 → 非均相催化：表面吸附削弱 H–H 键 → 低 Eₐ 途径 → 产物脱附",
      "stem": "The hydrogenation of ethene gas, C₂H₄(g) + H₂(g) → C₂H₆(g), occurs extremely slowly in the gas phase alone, but proceeds rapidly in the presence of solid platinum metal, Pt(s). Which particulate-level explanation best describes the catalytic role of Pt(s)?",
      "clue": "proceeds rapidly in the presence of solid platinum metal, Pt(s)",
      "coach": "先判断 Pt(s) 与气态反应物属于均相还是非均相催化，再聚焦固体金属表面如何与 H₂、C₂H₄ 相互作用来降低活化能！",
      "options": [
        "Pt(s) acts as a homogeneous catalyst by evaporating into the gas phase to collide with C₂H₄ molecules.",
        "Pt(s) transfers thermal energy directly to the gas molecules, raising the temperature of the mixture above the activation barrier.",
        "Pt(s) permanently forms covalent bonds with carbon atoms, acting as a stoichiometric reactant consumed in the reaction.",
        "Pt(s) acts as a heterogeneous catalyst: H₂ and C₂H₄ molecules adsorb onto the platinum surface, weakening the H–H bond and aligning atoms to react via a lower-Eₐ pathway before C₂H₆ desorbs."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n固体铂 Pt(s) 与气态反应物 C₂H₄(g)、H₂(g) 处于不同相态，属于典型的非均相催化（Heterogeneous Catalysis）。在微观层面，H₂ 和 C₂H₄ 分子首先吸附（adsorb）在铂表面活性位点上，金属表面的电子相互作用大幅削弱甚至解离强 H–H 键，同时使反应物分子以有利空间取向彼此贴近，从而沿活化能低得多的新途径生成 C₂H₆，最后产物脱附（desorb）并释放出完好无损的铂表面继续催化循环。\n【干扰项排查】\n- A 错：铂的熔沸点极高，在反应条件下保持固态，与气态反应物异相（非均相而非均相）。\n- B 错：催化剂并非热源，不能通过提高气体温度来加速反应。\n- C 错：催化剂在催化循环结束后完全复原，不被永久化学计量消耗。"
    }
  ],
  "chemistry:6.1": [
    {
      "term": "Cold Pack Dissolution & Heat Flow",
      "translation": "速冷袋溶解过程的吸放热与微观作用力判断",
      "skill": "6.D",
      "rule": "水温下降 → 热量从水（环境）流向溶解体系（系统）→ 吸热 ΔH > 0，拆晶格+拆水氢键吸热 > 水合放热",
      "stem": "When solid ammonium nitrate, NH₄NO₃(s), is dissolved in water inside an instant cold pack, the temperature of the water drops from 23.0 °C to 14.5 °C. Which of the following correctly describes the dissolution process, the direction of thermal energy transfer, and the relative magnitudes of the interactions involved?",
      "clue": "the temperature of the water drops from 23.0 °C to 14.5 °C",
      "coach": "先锁定关键观察：水的温度从 23.0 °C 降到了 14.5 °C。水属于“环境”，环境变冷说明热量流向哪里？再对照三步溶解焓公式判断拆开旧作用力与形成新离子—偶极作用力的大小关系。",
      "options": [
        "Exothermic (ΔH < 0); thermal energy transfers from the dissolving NH₄NO₃ to the water because ion–dipole formation releases more energy than lattice separation absorbs.",
        "Endothermic (ΔH > 0); thermal energy transfers from the water to the dissolving NH₄NO₃ because the energy required to separate the solute ions and solvent molecules exceeds the energy released during ion–dipole hydration.",
        "Exothermic (ΔH < 0); thermal energy transfers from the water to the dissolving NH₄NO₃ because breaking ionic bonds releases thermal energy.",
        "Endothermic (ΔH > 0); thermal energy transfers from the dissolving NH₄NO₃ to the water because no new intermolecular attractions form in aqueous solution."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n水温从 23.0 °C 降至 14.5 °C，表明环境（水）失去热能、热能从水流入溶解系统（NH₄NO₃），故该溶解过程为吸热过程（endothermic, ΔH > 0）。从微观三步溶解焓看，拆开 NH₄NO₃ 离子晶格（ΔH₁ > 0）与破坏部分水分子间氢键（ΔH₂ > 0）所吸收的总能量，大于离子水合形成 ion–dipole 作用力所释放的能量（|ΔH₃|），因此净过程吸收热量。\n【干扰项排查】\n- A 错：水温下降对应的是吸热而非放热，且能量大小关系写反。\n- C 错：既把吸放热判反，又犯了“断离子键放热”的严重概念错误。\n- D 错：热流方向写反（吸热是热能从环境流向系统），且水溶液中确实会形成离子—偶极（ion–dipole）吸引作用。"
    },
    {
      "term": "Exothermic Dissolution and Condensation",
      "translation": "放热溶解与蒸汽凝结的共性分析",
      "skill": "4.C",
      "rule": "溶液升温与气体液化均向环境释放热能（ΔH < 0），本质是新形成的吸引作用释放较多能量",
      "stem": "In Experiment 1, solid CaCl₂(s) dissolves in water in an insulated cup and the solution temperature rises from 22.0 °C to 34.5 °C. In Experiment 2, gaseous water vapor, H₂O(g), condenses into liquid droplets on the outside of a cold glass. Which statement accurately compares Experiment 1 and Experiment 2?",
      "clue": "solution temperature rises from 22.0 °C to 34.5 °C",
      "coach": "分别判断两个实验的 ΔH 正负：实验 1 水温升高说明什么？实验 2 水蒸气液化（gas → liquid）时水分子之间是破坏氢键还是形成氢键？",
      "options": [
        "Both processes are exothermic (ΔH < 0) and transfer thermal energy from the system to the surroundings as strong attractive interactions form.",
        "Experiment 1 is exothermic (ΔH < 0), whereas Experiment 2 is endothermic (ΔH > 0) because condensation occurs on a cold surface.",
        "Experiment 1 is endothermic (ΔH > 0) because the solution absorbs heat to raise its temperature, whereas Experiment 2 is exothermic (ΔH < 0).",
        "Both processes are endothermic (ΔH > 0) because intermolecular attractions are completely broken in both experiments."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n实验 1 中溶液（环境）温度由 22.0 °C 升至 34.5 °C，表明 CaCl₂(s) 溶解系统向水释放热能，属于放热过程（ΔH < 0），源于强 Ca²⁺/Cl⁻ 与水分子的离子—偶极水合作用释放的能量大于拆开晶格与水氢键吸收的能量。实验 2 中 H₂O(g) → H₂O(l) 为液化/凝结过程，原本相距很远的气体分子靠近并重新建立分子间氢键，必然向环境（冷玻璃与空气）释放热量（ΔH < 0）。因此两者均为放热过程。\n【干扰项排查】\n- B 错：凝结虽然发生在冷表面，但它是水蒸气向冷表面放热的过程（ΔH < 0），不是吸热。\n- C 错：将“环境（溶液）吸热升温”错当成“系统（溶解过程）吸热”，混淆了系统与环境。\n- D 错：两者均为放热而非吸热，凝结是形成而非破坏分子间作用力。"
    },
    {
      "term": "Bond Breaking vs. Bond Forming in Combustion",
      "translation": "燃烧放热反应的断键与成键能量本质",
      "skill": "6.E",
      "rule": "放热反应的微宏本质：产物新键形成释放的总能量 > 反应物旧键断裂吸收的总能量",
      "stem": "The combustion of methane gas, CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g), is strongly exothermic (ΔH° = −802 kJ/mol rxn). Which of the following particulate-level explanations best accounts for why this reaction releases thermal energy?",
      "clue": "best accounts for why this reaction releases thermal energy",
      "coach": "警惕最经典的 AP 陷阱选项：千万不要选“断开 C–H 或 O=O 键释放能量”！放热永远取决于“断旧键吸热”与“成新键放热”两者的差值。",
      "options": [
        "Breaking the C–H bonds in CH₄ and the O=O bonds in O₂ releases a large amount of stored chemical energy.",
        "Both breaking the reactant bonds and forming the product bonds release thermal energy to the surroundings.",
        "More total covalent bonds are broken in the reactants than are formed in the products.",
        "The energy released when the C=O and O–H bonds form in the products is greater than the energy absorbed to break the C–H and O=O bonds in the reactants."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n在 CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g) 中，断开反应物中的 4 个 C–H 键与 2 个 O=O 键必须吸收能量；随后形成产物中的 2 个强 C=O 双键与 4 个强 O–H 键会释放大量能量。因为产物成键释放的总能量显著大于反应物断键吸收的总能量，多余的能量以热能形式释放给环境，导致 ΔH° < 0。\n【干扰项排查】\n- A 错：经典误区！断开任何化学键都必然吸收能量，绝不会释放能量。\n- B 错：断键是吸热而非放热。\n- C 错：不仅键的总数比较不能直接决定放热（更要看键强），且本反应中反应物共含 4(C–H) + 2(O=O) = 6 个键，产物含 2(C=O) + 4(O–H) = 6 个键，键数相等，决定放热的是产物新键的平均键能更强。"
    }
  ],
  "chemistry:6.2": [
    {
      "term": "Calculating ΔH and Reverse Ea from Potential Energy Levels",
      "translation": "由反应能量图势能读数计算 ΔH 与逆反应活化能",
      "skill": "5.F",
      "rule": "ΔH = PE_prod − PE_react；Ea,rev = PE_TS − PE_prod（恒为正值）",
      "stem": "The potential energy levels along the reaction coordinate for a single-step chemical reaction, A + B → C, are summarized in the table above. What are the enthalpy change for the forward reaction (ΔH_fwd) and the activation energy for the reverse reaction (Ea,rev), respectively?",
      "clue": "enthalpy change for the forward reaction (ΔH_fwd) and the activation energy for the reverse reaction (Ea,rev)",
      "table": {
        "columns": [
          "Position on Energy Diagram",
          "Potential Energy (kJ/mol)"
        ],
        "rows": [
          [
            "Reactants (A + B)",
            "85"
          ],
          [
            "Transition state (activated complex)",
            "160"
          ],
          [
            "Products (C)",
            "40"
          ]
        ]
      },
      "coach": "先判吸放热：产物势能（40）低于反应物（85），所以 ΔH_fwd 必为负值！再注意第二问是“逆反应活化能 Ea,rev”，应从产物平台（40）往上量到过渡态峰顶（160）。",
      "options": [
        "ΔH_fwd = +45 kJ/mol; Ea,rev = 75 kJ/mol",
        "ΔH_fwd = −45 kJ/mol; Ea,rev = 75 kJ/mol",
        "ΔH_fwd = −45 kJ/mol; Ea,rev = 120 kJ/mol",
        "ΔH_fwd = −120 kJ/mol; Ea,rev = 160 kJ/mol"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 正反应焓变：ΔH_fwd = PE_products − PE_reactants = 40 − 85 = −45 kJ/mol（产物势能更低，为放热反应）。\n2. 逆反应活化能（由产物 C 出发跨越过渡态回到 A + B）：Ea,rev = PE_TS − PE_products = 160 − 40 = 120 kJ/mol。\n3. 闭环验算：Ea,fwd = 160 − 85 = 75 kJ/mol，满足 Ea,fwd − Ea,rev = 75 − 120 = −45 kJ/mol = ΔH_fwd。\n【干扰项排查】\n- A 错：把 ΔH 写成了 Reactants − Products（符号反了），且把正反应活化能 75 错当成了逆反应活化能。\n- B 错：75 kJ/mol 是正反应活化能 Ea,fwd（160 − 85），并非逆反应活化能。\n- D 错：把过渡态绝对纵坐标 160 错当成活化能，且误将 ΔH 与 Ea,rev 混淆。"
    },
    {
      "term": "Quantitative Effect of a Catalyst on an Energy Diagram",
      "translation": "催化剂对吸热反应正逆活化能与 ΔH 的定量影响",
      "skill": "3.B",
      "rule": "催化剂使正、逆活化能同步下降相同数值，ΔH 绝对保持不变",
      "stem": "An uncatalyzed endothermic reaction has ΔH = +35 kJ/mol and a forward activation energy of 110 kJ/mol. When an appropriate catalyst is added, the potential energy of the transition state decreases by 25 kJ/mol. What are the forward activation energy (Ea,fwd), reverse activation energy (Ea,rev), and ΔH of the catalyzed reaction?",
      "clue": "the potential energy of the transition state decreases by 25 kJ/mol",
      "coach": "先利用 ΔH = Ea,fwd − Ea,rev 算出未催化时的逆反应活化能 Ea,rev；再把催化剂导致的 25 kJ/mol 峰顶降幅分别作用到正、逆活化能上，牢记 ΔH 是否改变！",
      "options": [
        "Ea,fwd = 85 kJ/mol; Ea,rev = 75 kJ/mol; ΔH = +10 kJ/mol",
        "Ea,fwd = 85 kJ/mol; Ea,rev = 50 kJ/mol; ΔH = +35 kJ/mol",
        "Ea,fwd = 85 kJ/mol; Ea,rev = 100 kJ/mol; ΔH = +35 kJ/mol",
        "Ea,fwd = 135 kJ/mol; Ea,rev = 100 kJ/mol; ΔH = +35 kJ/mol"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 先求未催化时的逆反应活化能：由 ΔH = Ea,fwd − Ea,rev 得 +35 = 110 − Ea,rev，故未催化 Ea,rev = 110 − 35 = 75 kJ/mol。\n2. 加入催化剂使过渡态降低 25 kJ/mol，而反应物与产物势能平台完全不变，因此：\n   - 催化后 Ea,fwd = 110 − 25 = 85 kJ/mol\n   - 催化后 Ea,rev = 75 − 25 = 50 kJ/mol\n   - 催化后 ΔH = 85 − 50 = +35 kJ/mol（与未催化完全一致）。\n【干扰项排查】\n- A 错：误认为催化剂只降低正反应活化能并顺带把 ΔH 也减小了 25 kJ/mol。\n- C 错：将逆反应活化能错加上了 25（75 + 25 = 100），违背了催化剂同时加速正逆反应的原理。\n- D 错：把催化剂作用搞反，写成了升高而非降低过渡态势能。"
    },
    {
      "term": "Thermodynamic Favorability vs. Activation Barrier",
      "translation": "能量图区分高放热与极慢反应速率（动力学壁垒）",
      "skill": "4.C",
      "rule": "ΔH 管终态能量差（放热与否），Ea 管峰顶壁垒（快慢与否），两者相互独立",
      "stem": "A certain chemical reaction is strongly exothermic (ΔH = −120 kJ/mol), yet when the reactants are mixed at 25 °C, virtually no product is detected even after several days. Which feature of the reaction's energy diagram best explains this observation?",
      "clue": "strongly exothermic (ΔH = −120 kJ/mol), yet when the reactants are mixed at 25 °C, virtually no product is detected",
      "coach": "ΔH = −120 kJ/mol 说明产物比反应物低得多，但室温下几天几乎不反应说明速率极慢。在势能图上，决定反应快慢的是哪一段高度？",
      "options": [
        "The transition state lies at a very high potential energy above the reactants, creating a large activation energy barrier (Ea) even though the products lie lower in energy than the reactants.",
        "The products must actually lie at a higher potential energy than the reactants because slow reactions are always endothermic.",
        "The vertical distance between reactants and products is zero at 25 °C until the mixture is heated.",
        "The reverse activation energy (Ea,rev) is smaller than the forward activation energy (Ea,fwd), preventing products from forming."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n反应强烈放热（ΔH = −120 kJ/mol）仅表明产物势能远低于反应物，但这并不意味着反应必然发生得很快。室温下几乎观测不到产物，是因为反应物与过渡态之间的活化能壁垒 Ea 非常大，25 °C 时几乎没有碰撞分子拥有足够动能越过过渡态峰顶（动力学受阻，kinetically controlled）。\n【干扰项排查】\n- B 错：吸/放热与反应快慢没有必然对应关系，强放热反应也可以因高 Ea 而极慢（例如常温下的 H₂ + O₂ 或金刚石转石墨）。\n- C 错：ΔH = −120 kJ/mol 明确给出了反应物与产物的势能差，不会在 25 °C 变为零。\n- D 错：对于放热反应（ΔH < 0），由 ΔH = Ea,fwd − Ea,rev < 0 可知必有 Ea,rev > Ea,fwd，而非 Ea,rev < Ea,fwd。"
    }
  ],
  "chemistry:6.3": [
    {
      "term": "Particulate Explanation of Thermal Equilibrium",
      "translation": "金属块入水达到热平衡的微粒碰撞机理",
      "skill": "4.C",
      "rule": "高能粒子碰撞传能给低能粒子 → 达热平衡时平均动能相等、碰撞持续但净传热为零",
      "stem": "A hot block of copper at 85 °C is placed into an insulated container holding cool water at 20 °C. After several minutes, both the copper block and the water reach thermal equilibrium at 26 °C. Which statement best explains this process at the particulate level?",
      "clue": "best explains this process at the particulate level",
      "coach": "按两个时间阶段排查选项：降温/升温阶段（微粒如何传递能量？）以及达到 26 °C 热平衡后（碰撞停止了吗？平均动能关系如何？）。",
      "options": [
        "Cold energy transfers from the water molecules to the copper atoms until all particles stop colliding at 26 °C.",
        "Copper atoms transfer protons and electrons to the water molecules until both substances have the same mass.",
        "Water molecules collide with copper atoms and gain kinetic energy until the copper atoms and water molecules move at the exact same average speed at 26 °C.",
        "Higher-kinetic-energy copper atoms collide with lower-kinetic-energy water molecules, transferring kinetic energy until both substances reach the same average kinetic energy at 26 °C, after which collisions continue with zero net energy transfer."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n初始时 85 °C 的铜原子平均动能远大于 20 °C 的水分子。接触界面处高能铜原子与低能水分子不断碰撞，将动能从铜传递给水（铜降温、水升温）。当两者共同达到 26 °C 热平衡时，铜原子与水分子具有相同的平均动能；此后碰撞并未停止，只是双向能量传递相互抵消，净传热为零。\n【干扰项排查】\n- A 错：物理学中没有“冷能（cold energy）”传递，且热平衡时微粒碰撞绝不停止。\n- B 错：热传递是动能转移，不涉及质子/电子迁移或质量相等。\n- C 错：相同温度下两者相等的是“平均动能（average kinetic energy）”，并非“平均速率（average speed）”——铜原子质量（63.55 amu）远大于水分子（18.02 amu），因此同温下两者平均速率不同。"
    },
    {
      "term": "Why Final Temperature Is Not the Midpoint",
      "translation": "等质量铁块与水热平衡终温偏离中点的原因",
      "skill": "6.E",
      "rule": "孤立接触必有 |q_Fe| = |q_water|；因水比热容远大于铁，水的 |ΔT| 远小于铁",
      "stem": "A 50.0 g sample of iron at 90.0 °C (specific heat capacity = 0.449 J/(g·°C)) is dropped into 50.0 g of water at 20.0 °C (specific heat capacity = 4.18 J/(g·°C)) inside a perfectly insulated container. The system reaches thermal equilibrium at 26.8 °C rather than at the midpoint temperature of 55.0 °C. Which statement correctly explains this result?",
      "clue": "reaches thermal equilibrium at 26.8 °C rather than at the midpoint temperature of 55.0 °C",
      "coach": "容器完全绝热，因此铁放出的热量大小与水吸收的热量大小有什么关系？为什么等质量的两者温差（63.2 °C vs 6.8 °C）悬殊将近十倍？",
      "options": [
        "The iron loses much more thermal energy than the water absorbs because the iron undergoes a larger temperature change.",
        "The water absorbs more thermal energy than the iron releases because water molecules form hydrogen bonds.",
        "The iron and the water transfer equal magnitudes of thermal energy, but water has a much larger specific heat capacity, so absorbing that heat raises the water's temperature far less than losing that heat lowers the iron's temperature.",
        "Thermal equilibrium has not yet been reached at 26.8 °C because equal masses of two substances must eventually equilibrate at 55.0 °C."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n在完全绝热容器中，由能量守恒可知 |q_Fe| = |q_water|（实算：q_Fe = 50.0 × 0.449 × (26.8 − 90.0) = −1.42 × 10³ J；q_water = 50.0 × 4.18 × (26.8 − 20.0) = +1.42 × 10³ J）。由于水的比热容（4.18 J/(g·°C)）约为铁（0.449 J/(g·°C)）的 9.3 倍，吸收相同热量时水的温升仅为 6.8 °C，而铁的温降高达 63.2 °C，故平衡温度 26.8 °C 远靠近水的初温。\n【干扰项排查】\n- A 错：违背能量守恒！孤立系统中铁失去的热量严格等于水吸收的热量，不能仅凭 ΔT 大就认为传热多。\n- B 错：同样违背 |q_lost| = |q_gained| 能量守恒定律。\n- D 错：只要两物体温度相等（均为 26.8 °C）即已达热平衡；等质量并不代表终温必为中点。"
    },
    {
      "term": "Thermal Equilibrium Between Different Gases (KE vs. Speed)",
      "translation": "不同摩尔质量气体达热平衡后的平均动能与平均速率对比",
      "skill": "1.B",
      "rule": "同温度 → 平均动能严格相等；摩尔质量更小 → 平均速率更快",
      "stem": "Equal molar amounts of He(g) (molar mass = 4.00 g/mol) at 400 K and Ar(g) (molar mass = 39.95 g/mol) at 250 K are separated by a thin, rigid, thermally conductive metal wall inside an insulated box. After thermal equilibrium is established at 325 K, which statement correctly compares the He and Ar atoms?",
      "clue": "After thermal equilibrium is established at 325 K",
      "coach": "热平衡后两种气体都处于 325 K。立刻调用“温度—平均动能—速率”关系：同温度下，He 与 Ar 的平均动能如何？平均速率又如何？",
      "options": [
        "The He atoms have a greater average kinetic energy and a greater average speed than the Ar atoms.",
        "The He and Ar atoms have the same average kinetic energy, while the He atoms have a greater average speed than the Ar atoms.",
        "The He and Ar atoms have the same average kinetic energy and the same average speed.",
        "The Ar atoms have a greater average kinetic energy than the He atoms because Ar atoms have a larger molar mass."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n两种气体通过导热壁交换热能后在 325 K 达到热平衡。根据分子动理论，微粒的平均平动动能只取决于绝对温度 T，因此 325 K 时 He 与 Ar 原子具有完全相同的平均动能。由 KE_avg = (1/2)m u² 可知，在平均动能相同的前提下，摩尔质量更小的 He（4.00 g/mol）必定比 Ar（39.95 g/mol）具有更大的平均速率（约为 Ar 速率的 √(39.95/4.00) ≈ 3.16 倍）。\n【干扰项排查】\n- A 错：热平衡时两者温度相同，He 不再拥有比 Ar 更高的平均动能。\n- C 错：同温下平均动能相等，但因质量悬殊，平均速率不可能相等。\n- D 错：摩尔质量不影响同温下的平均动能。"
    }
  ],
  "chemistry:6.4": [
    {
      "term": "Determining Specific Heat Capacity of an Unknown Metal",
      "translation": "金属入水量热法测定未知金属比热容",
      "skill": "5.F",
      "rule": "m_metal c_metal (T_f − T_i(metal)) = −m_water c_water (T_f − T_i(water))，注意两侧温差各不相同",
      "stem": "A 50.0 g sample of an unknown metal is heated to 100.00 °C and quickly transferred into an insulated coffee-cup calorimeter containing 100.0 g of water at 22.00 °C (c_water = 4.18 J/(g·°C)). The contents reach thermal equilibrium at 26.00 °C, as summarized in the table above. Assuming negligible heat loss to the calorimeter, what is the specific heat capacity of the metal?",
      "clue": "what is the specific heat capacity of the metal",
      "table": {
        "columns": [
          "Substance",
          "Mass (g)",
          "Initial Temp (°C)",
          "Final Temp (°C)"
        ],
        "rows": [
          [
            "Unknown metal",
            "50.0",
            "100.00",
            "26.00"
          ],
          [
            "Water",
            "100.0",
            "22.00",
            "26.00"
          ]
        ]
      },
      "coach": "先算出水吸收的热量 q_water（水温升 4.00 °C），再令金属放出的热量 q_metal = −q_water；代入金属自己的质量和温降（26.00 − 100.00 = −74.00 °C）即可解出 c_metal！",
      "options": [
        "0.452 J/(g·°C)",
        "0.226 J/(g·°C)",
        "0.678 J/(g·°C)",
        "8.36 J/(g·°C)"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 计算水吸收的热量：\n   q_water = m_water c_water ΔT_water = 100.0 g × 4.18 J/(g·°C) × (26.00 − 22.00) °C = 100.0 × 4.18 × 4.00 = +1672 J。\n2. 由绝热能量守恒得 q_metal = −q_water = −1672 J。\n3. 金属温差：ΔT_metal = 26.00 − 100.00 = −74.00 °C。\n4. 求解金属比热容：\n   c_metal = q_metal / (m_metal ΔT_metal) = (−1672 J) / (50.0 g × −74.00 °C) = 1672 / 3700 = 0.4519 ≈ 0.452 J/(g·°C)（接近纯铁的 0.449 J/(g·°C)）。\n【干扰项排查】\n- B 错：将水与金属的质量比弄反或漏乘 2，得到真实值的一半（0.226）。\n- C 错：误用总质量 150.0 g 代替水的质量 100.0 g 来算 q_water，得到 0.678。\n- D 错：错把水的温差 4.00 °C 当成金属的温差代入（1672 / (50.0 × 4.00) = 8.36）。"
    },
    {
      "term": "Coffee-Cup Calorimetry of Acid–Base Neutralization",
      "translation": "酸碱中和咖啡杯量热法计算反应焓变",
      "skill": "5.F",
      "rule": "总质量用 100.0 g → q_rxn = −q_soln（化 kJ）→ 除以生成水的摩尔数 0.0500 mol",
      "stem": "A student mixes 50.0 mL of 1.00 M HCl(aq) and 50.0 mL of 1.00 M NaOH(aq), both initially at 21.50 °C, in a coffee-cup calorimeter. The temperature of the mixed solution rises to a maximum of 28.20 °C. Assuming the resulting solution has a density of 1.00 g/mL and a specific heat capacity of 4.18 J/(g·°C), what is ΔH_rxn for H⁺(aq) + OH⁻(aq) → H₂O(l)?",
      "clue": "50.0 mL of 1.00 M HCl(aq) and 50.0 mL of 1.00 M NaOH(aq)",
      "coach": "防踩三大坑：① 混合后总体积是多少毫升、对应多少克溶液？② 溶液升温说明 ΔH 是正还是负？③ 反应生成了多少摩尔 H₂O（注意 50.0 mL = 0.0500 L，不是 0.100 mol）？",
      "options": [
        "+56.0 kJ/mol rxn",
        "−2.80 kJ/mol rxn",
        "−28.0 kJ/mol rxn",
        "−56.0 kJ/mol rxn"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 混合溶液总质量：V_total = 50.0 mL + 50.0 mL = 100.0 mL → m_soln = 100.0 mL × 1.00 g/mL = 100.0 g。\n2. 温差：ΔT = 28.20 − 21.50 = +6.70 °C。\n3. 溶液吸热：q_soln = 100.0 g × 4.18 J/(g·°C) × 6.70 °C = +2800.6 J = +2.801 kJ。\n4. 反应放热：q_rxn = −q_soln = −2.801 kJ。\n5. 反应的摩尔数：n(H⁺) = 0.0500 L × 1.00 mol/L = 0.0500 mol，n(OH⁻) = 0.0500 mol，恰好按 1:1 生成 0.0500 mol H₂O（即 0.0500 mol rxn）。\n6. 计算摩尔反应焓：ΔH_rxn = −2.801 kJ / 0.0500 mol rxn = −56.01 ≈ −56.0 kJ/mol rxn。\n【干扰项排查】\n- A 错：忘记反号（q_rxn = −q_soln），把放热中和写成正值。\n- B 错：算完 q_rxn = −2.80 kJ 后忘记除以 0.0500 mol。\n- C 错：误用 50.0 g 作为溶液质量，或误将 H⁺ 与 OH⁻ 摩尔数相加当作 0.100 mol，结果均少了一半。"
    },
    {
      "term": "Calorimetry Error Analysis (Uninsulated Endothermic Dissolution)",
      "translation": "未绝热容器中吸热溶解的实验误差方向分析",
      "skill": "6.G",
      "rule": "室温空气向变冷的溶液漏热 → T_f 没降够低 → |ΔT| 偏小 → 算出的正 ΔH_soln 偏小（less positive）",
      "stem": "A student measures the enthalpy of dissolution of NH₄NO₃(s) (an endothermic process) in water at 23.0 °C using an uncovered glass beaker instead of an insulated polystyrene coffee cup. Because thermal energy from the warmer laboratory air enters the cooling solution during the experiment, how will the measured magnitude of ΔT and the calculated value of ΔH_soln compare to the true values?",
      "clue": "thermal energy from the warmer laboratory air enters the cooling solution",
      "coach": "按误差因果链一步步推：NH₄NO₃ 溶解使溶液变冷，而较暖的空气不断向冷溶液传热 → 实测最低温度 T_f 会偏高还是偏低？→ |ΔT| 变大还是变小？→ 代入 q = mcΔT 后正的 ΔH_soln 变大还是变小？",
      "options": [
        "The measured |ΔT| will be larger than the true value, making the calculated ΔH_soln more positive than the true value.",
        "The measured |ΔT| will be smaller than the true value, making the calculated ΔH_soln less positive (smaller in magnitude) than the true value.",
        "The measured |ΔT| will be smaller than the true value, making the calculated ΔH_soln more positive than the true value.",
        "The measured |ΔT| will be unaffected because air has a much lower density than water."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\nNH₄NO₃(s) 溶解为吸热过程（ΔH_soln > 0），理想绝热下溶液应显著降温。但实验改用敞口玻璃烧杯后，温度较高的室内空气持续向变冷的溶液传入热能，抵消了部分降温，导致测得的最低温度 T_f 比真实值偏高，从而实测温差绝对值 |ΔT| 偏小。由 ΔH_soln = −(m_soln c_soln ΔT) / n 可知，|ΔT| 偏小直接导致算出的正值 ΔH_soln 偏小（less positive / smaller in magnitude）。\n【干扰项排查】\n- A 错：外界暖空气传热给冷溶液会阻止温度进一步下降，不会让降温幅度更大。\n- C 错：ΔH_soln 与 |ΔT| 成正比，|ΔT| 偏小不可能使 ΔH_soln 变得更大。\n- D 错：玻璃导热且敞口与空气对流，未绝热会导致显著热量交换，绝对会影响实验结果。"
    }
  ],
  "chemistry:6.5": [
    {
      "term": "Interpreting Segments of a Heating Curve",
      "translation": "读图分析五段式加热曲线的相变与微观能量变化",
      "skill": "5.D",
      "rule": "水平平台恒温 → 平均动能不变、势能增加用于克服分子间作用力；沸腾平台长度 > 熔化平台长度",
      "stem": "The heating curve above shows the temperature of a pure molecular substance as thermal energy is added at a constant rate, displaying segments A (solid warming), B (melting plateau at 45 °C), C (liquid warming), D (boiling plateau at 120 °C), and E (gas warming). Which of the following statements accurately describes the substance along this heating curve?",
      "clue": "segments A (solid warming), B (melting plateau at 45 °C), C (liquid warming), D (boiling plateau at 120 °C), and E (gas warming)",
      "figure": "chem-fig-heating-curve",
      "coach": "对照图中的五个分段逐一核查：熔点是 45 °C（段 B），沸点是 120 °C（段 D）；水平段温度不变说明哪一种能量不变、哪一种能量增加？且分子晶体沸腾破坏的是分子间作用力还是共价键？",
      "options": [
        "During segment B at 45 °C, the average kinetic energy of the molecules increases rapidly as the solid melts into a liquid.",
        "During segment D at 120 °C, intramolecular covalent bonds within the molecules are broken as the substance converts into a gas.",
        "During segment D at 120 °C, added energy increases the potential energy of the molecules by completely overcoming intermolecular attractions while average kinetic energy remains constant, and segment D is longer than segment B because ΔH_vap > ΔH_fus.",
        "During segment C, the substance exists as an equilibrium mixture of solid and liquid while its temperature rises from 45 °C to 120 °C."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n在段 D（120 °C 沸腾水平平台）期间，物质由液态转变为气态，温度保持恒定意味着分子的平均动能不变，输入的全部热能用于彻底克服分子间作用力（IMFs）使分子彼此分离，从而提高体系势能。因为彻底克服 IMFs 所需的 ΔH_vap 远大于仅部分削弱 IMFs 所需的 ΔH_fus，在恒定加热速率下段 D 的水平长度必然大于段 B。\n【干扰项排查】\n- A 错：段 B 为恒温熔化平台（45 °C），温度不变故分子平均动能不变，增加的是势能。\n- B 错：分子晶体沸腾克服的是分子间作用力（IMFs），分子内部的共价键（intramolecular covalent bonds）并未断裂。\n- D 错：段 C 位于熔点 45 °C 与沸点 120 °C 之间，此时固体早已全部熔化完毕，体系仅为单一液态（liquid），固液共存仅发生在段 B。"
    },
    {
      "term": "Multistep Heating and Vaporization Calculation",
      "translation": "液态水升温并完全汽化的多段总吸热计算",
      "skill": "5.F",
      "rule": "分段算显热（J 换 kJ）与汽化潜热（先算摩尔数 n 再乘 ΔH_vap），统一单位后相加",
      "stem": "Using the thermodynamic data for water (molar mass = 18.02 g/mol) in the table above, calculate the total quantity of heat (in kJ) required to convert 36.04 g of liquid water at 25.0 °C completely into steam at 100.0 °C at 1 atm.",
      "clue": "convert 36.04 g of liquid water at 25.0 °C completely into steam at 100.0 °C",
      "table": {
        "columns": [
          "Property of H₂O",
          "Value"
        ],
        "rows": [
          [
            "Normal boiling point",
            "100.0 °C"
          ],
          [
            "Specific heat capacity of H₂O(l)",
            "4.18 J/(g·°C)"
          ],
          [
            "Molar enthalpy of vaporization (ΔHvap)",
            "40.7 kJ/mol"
          ]
        ]
      },
      "coach": "本过程包含两段：① 36.04 g 液态水从 25.0 °C 升至 100.0 °C（用 q = mcΔT，别忘把 J 除以 1000 化为 kJ！）；② 100.0 °C 液态水完全汽化（先算 36.04 g 等于多少 mol，再乘 40.7 kJ/mol）。",
      "options": [
        "92.7 kJ",
        "52.0 kJ",
        "81.4 kJ",
        "11,380 kJ"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n将过程拆分为两段：\n1. 液态水升温（25.0 °C → 100.0 °C）：\n   q₁ = m c ΔT = 36.04 g × 4.18 J/(g·°C) × (100.0 − 25.0) °C = 11,299 J = 11.30 kJ。\n2. 100.0 °C 恒温汽化（H₂O(l) → H₂O(g)）：\n   n(H₂O) = 36.04 g / (18.02 g/mol) = 2.000 mol。\n   q₂ = n ΔH_vap = 2.000 mol × 40.7 kJ/mol = 81.4 kJ。\n3. 汇总总吸热：q_total = 11.30 kJ + 81.4 kJ = 92.7 kJ。\n【干扰项排查】\n- B 错：算汽化段时漏乘了 2.000 mol，误算成 11.30 + 40.7 = 52.0 kJ。\n- C 错：仅算了汽化潜热 81.4 kJ，漏掉了液态水从 25.0 °C 加热到 100.0 °C 的 11.30 kJ。\n- D 错：经典的单位未统一错误！把 11,299 J 与 81.4 kJ 直接相加写成约 11,380 kJ。"
    },
    {
      "term": "Cooling Effect of 0 °C Ice vs. 0 °C Liquid Water",
      "translation": "0 °C 冰块比等质量 0 °C 冷水降温效果更强的相变潜热解释",
      "skill": "4.C",
      "rule": "0 °C 冰须先额外吸收熔化潜热（nΔH_fus）破坏冰晶格氢键变为 0 °C 水，再一起升温",
      "stem": "Equal masses of solid ice at 0.0 °C and liquid water at 0.0 °C are each added to separate insulated beakers containing 200.0 g of hot water at 80.0 °C. After thermal equilibrium is reached, the beaker containing the 0.0 °C ice has a significantly lower final temperature than the beaker containing the 0.0 °C liquid water. Which explanation best accounts for this difference?",
      "clue": "the beaker containing the 0.0 °C ice has a significantly lower final temperature",
      "coach": "两份添加物初温都是 0.0 °C、质量也完全相同，唯一差别在于一个是固态（冰）、一个是液态（水）。冰在开始升温之前，必须先经历哪一步额外的吸热过程？",
      "options": [
        "Ice at 0.0 °C has a lower average molecular kinetic energy than liquid water at 0.0 °C.",
        "Solid ice has a larger specific heat capacity than liquid water, so ice absorbs more heat per degree of warming.",
        "Melting ice releases exothermic energy into the hot water, causing the mixture to cool rapidly.",
        "The 0.0 °C ice must first absorb latent heat of fusion (q = nΔH_fus) to break solid-state hydrogen bonds before warming."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n虽然 0.0 °C 的冰与 0.0 °C 的液态水温度相同（平均动能相同），但固态冰处于更低的势能态。加入到 80.0 °C 热水中后，0.0 °C 冰必须先从热水中额外吸收熔化潜热（q = nΔH_fus，每摩尔 6.01 kJ）来破坏冰晶格中的有序氢键并转变为 0.0 °C 液态水，随后才与另一杯一样从 0.0 °C 升温至平衡温度。由于这部分额外的熔化潜热全部来自热水，热水的最终温度显著更低。\n【干扰项排查】\n- A 错：两者温度均为 0.0 °C，分子平均动能完全相同。\n- B 错：冰的比热容（2.09 J/(g·°C)）反而小于液态水（4.18 J/(g·°C)），且冰进入 0 °C 后立即开始熔化，核心差别在于熔化潜热 ΔH_fus。\n- C 错：熔化是吸热（endothermic）而非放热过程。"
    }
  ],
  "chemistry:6.6": [
    {
      "term": "Thermochemical Stoichiometry with Non-Unit Coefficient",
      "translation": "含非 1 计量系数的燃烧放热计算",
      "skill": "5.F",
      "rule": "q = (m / M) × (ΔH°rxn / 化学计量系数)，丁烷系数为 2 切勿漏除",
      "stem": "The complete combustion of butane gas, C₄H₁₀(g) (molar mass = 58.12 g/mol), is represented by the following thermochemical equation:\n2 C₄H₁₀(g) + 13 O₂(g) → 8 CO₂(g) + 10 H₂O(g)   ΔH°rxn = −5316 kJ/mol rxn\nHow much thermal energy is released when 29.06 g of C₄H₁₀(g) is completely combusted in excess O₂(g)?",
      "clue": "2 C₄H₁₀(g) + 13 O₂(g) → 8 CO₂(g) + 10 H₂O(g)   ΔH°rxn = −5316 kJ/mol rxn",
      "coach": "先算 29.06 g 丁烷恰好是多少摩尔（29.06 / 58.12 非常整洁！），再盯紧方程式里 C₄H₁₀ 前面的计量系数 2：5316 kJ 是 2 mol 丁烷放出的热量，不是 1 mol！",
      "options": [
        "665 kJ",
        "1329 kJ",
        "2658 kJ",
        "5316 kJ"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 将丁烷质量换算为摩尔数：n(C₄H₁₀) = 29.06 g / (58.12 g/mol) = 0.5000 mol C₄H₁₀。\n2. 由热化学方程式可知，每消耗 2 mol C₄H₁₀ 释放 5316 kJ 热量（即 1 mol rxn 对应 2 mol C₄H₁₀）。\n3. 量纲分析求放热量：\n   q = 0.5000 mol C₄H₁₀ × (−5316 kJ / 2 mol C₄H₁₀) = −1329 kJ，即释放 1329 kJ 热量。\n【干扰项排查】\n- A 错：把 −5316 重复除以了两次 2（5316 / 8 = 664.5 ≈ 665 kJ）。\n- C 错：最典型失误！忘记除以 C₄H₁₀ 的系数 2，错算成 0.5000 × 5316 = 2658 kJ。\n- D 错：未按反应物摩尔数缩放，直接抄了 1 mol rxn 的放热量。"
    },
    {
      "term": "Limiting Reactant Thermochemical Calculation",
      "translation": "铝热反应的限量反应物与总放热量计算",
      "skill": "5.F",
      "rule": "分别算 n_i / ν_i 得反应次数 mol rxn，取较小值（限量反应物）乘以 |ΔH°rxn|",
      "stem": "The thermite reaction between aluminum and iron(III) oxide is given by:\n2 Al(s) + Fe₂O₃(s) → 2 Fe(s) + Al₂O₃(s)   ΔH°rxn = −852 kJ/mol rxn\nIf 0.60 mol of Al(s) is mixed with 0.25 mol of Fe₂O₃(s) and allowed to react to completion, how much thermal energy is released?",
      "clue": "0.60 mol of Al(s) is mixed with 0.25 mol of Fe₂O₃(s)",
      "coach": "题目同时给了两种反应物的摩尔数！先分别除以它们在方程式中的系数（Al 除以 2，Fe₂O₃ 除以 1），比较谁能驱动的反应次数（mol rxn）更小，再用那个更小的值去乘 852 kJ/mol rxn。",
      "options": [
        "511 kJ",
        "256 kJ",
        "213 kJ",
        "426 kJ"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 比较两反应物可驱动的反应次数（mol rxn）：\n   - 由 Al(s)：0.60 mol Al / (2 mol Al / 1 mol rxn) = 0.30 mol rxn。\n   - 由 Fe₂O₃(s)：0.25 mol Fe₂O₃ / (1 mol Fe₂O₃ / 1 mol rxn) = 0.25 mol rxn。\n2. 因为 0.25 < 0.30，Fe₂O₃(s) 为限量反应物（消耗 0.50 mol Al，剩余 0.10 mol Al 过量）。\n3. 总放热量 = 0.25 mol rxn × 852 kJ/mol rxn = 213 kJ。\n【干扰项排查】\n- A 错：既错用过量反应物 Al 又漏除系数 2（0.60 × 852 = 511.2 kJ）。\n- B 错：错用过量反应物 Al 来算放热（0.30 × 852 = 255.6 ≈ 256 kJ）。\n- D 错：误把反应物按 0.50 mol rxn（即 0.25 × 2）代入，算出 426 kJ。"
    },
    {
      "term": "Reverse Thermochemical Stoichiometry",
      "translation": "逆反应吸收指定热量所需反应物摩尔数计算",
      "skill": "5.F",
      "rule": "先颠倒方程式使 ΔH 变正，再用目标吸热量 × (目标物系数 / ΔH)",
      "stem": "The synthesis of ammonia gas is represented by the thermochemical equation:\nN₂(g) + 3 H₂(g) → 2 NH₃(g)   ΔH°rxn = −92.0 kJ/mol rxn\nHow many moles of NH₃(g) must decompose according to 2 NH₃(g) → N₂(g) + 3 H₂(g) in order to absorb exactly 230. kJ of thermal energy?",
      "clue": "in order to absorb exactly 230. kJ of thermal energy",
      "coach": "先翻转方程式：2 NH₃(g) → N₂(g) + 3 H₂(g) 的 ΔH° 变成 +92.0 kJ/mol rxn。注意这 +92.0 kJ 对应分解 2 mol NH₃！按比例算出吸收 230. kJ 需要分解多少摩尔 NH₃。",
      "options": [
        "5.00 mol NH₃",
        "2.50 mol NH₃",
        "1.25 mol NH₃",
        "10.0 mol NH₃"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 将原合成方程式颠倒得分解方程式：\n   2 NH₃(g) → N₂(g) + 3 H₂(g)，ΔH°rxn = +92.0 kJ/mol rxn。\n2. 含义：每分解 2 mol NH₃(g) 吸收 92.0 kJ 热量（即每摩尔 NH₃ 分解吸热 46.0 kJ）。\n3. 按量纲分析计算所需 NH₃ 摩尔数：\n   n(NH₃) = 230. kJ × (2 mol NH₃ / 92.0 kJ) = 2.50 × 2 = 5.00 mol NH₃。\n【干扰项排查】\n- B 错：算出 230. / 92.0 = 2.50 mol rxn 后，忘记乘以 NH₃ 的化学计量系数 2。\n- C 错：把系数 2 放错了分母，错算成 2.50 / 2 = 1.25 mol。\n- D 错：重复乘以了两次 2（2.50 × 4 = 10.0 mol）。"
    }
  ],
  "chemistry:6.7": [
    {
      "term": "Calculating ΔH°rxn for Alkene Hydrogenation",
      "translation": "利用键能表估算乙烯加氢反应焓变",
      "skill": "5.F",
      "rule": "ΔH°rxn = Σ(断键) − Σ(成键)；C=C 双键必须查 C=C 键能而非 2 × C–C",
      "stem": "Hydrogenation of ethene gas proceeds according to the equation:\nC₂H₄(g) + H₂(g) → C₂H₆(g)\nUsing the average bond enthalpies in the table above, what is the estimated enthalpy change (ΔH°rxn) for this reaction?",
      "clue": "C₂H₄(g) + H₂(g) → C₂H₆(g)",
      "table": {
        "columns": [
          "Bond",
          "Average Bond Enthalpy (kJ/mol)"
        ],
        "rows": [
          [
            "C–H",
            "413"
          ],
          [
            "C–C",
            "348"
          ],
          [
            "C=C",
            "614"
          ],
          [
            "H–H",
            "436"
          ]
        ]
      },
      "coach": "先画出乙烯 H₂C=CH₂ 和乙烷 H₃C–CH₃ 的路易斯结构：左侧共 1 个 C=C、4 个 C–H、1 个 H–H；右侧共 1 个 C–C、6 个 C–H。用“反应物断键之和 − 产物成键之和”，千万别减反！",
      "options": [
        "+124 kJ/mol rxn",
        "−42 kJ/mol rxn",
        "−248 kJ/mol rxn",
        "−124 kJ/mol rxn"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 统计反应物所有化学键（断键吸热）：\n   C₂H₄ 含 1(C=C) + 4(C–H)，H₂ 含 1(H–H)。\n   ΣD(broken) = 614 + 4(413) + 436 = 614 + 1652 + 436 = 2702 kJ。\n2. 统计产物所有化学键（成键放热）：\n   C₂H₆ 含 1(C–C) + 6(C–H)。\n   ΣD(formed) = 348 + 6(413) = 348 + 2478 = 2826 kJ。\n3. 计算 ΔH°rxn = ΣD(broken) − ΣD(formed) = 2702 − 2826 = −124 kJ/mol rxn。\n（速算法：消去两边不变的 4 个 C–H 键，净断 1 C=C + 1 H–H = 1050 kJ，净成 1 C–C + 2 C–H = 1174 kJ，1050 − 1174 = −124 kJ/mol rxn。）\n【干扰项排查】\n- A 错：经典反向错误，把公式写成了产物减反应物（2826 − 2702 = +124）。\n- B 错：错误地将 C=C 双键拆成两个 C–C 单键（2 × 348 = 696）计算，得 696 + 436 − (348 + 826) = −42 kJ/mol rxn。\n- C 错：将结果误乘以 2。"
    },
    {
      "term": "Solving for an Unknown Bond Enthalpy",
      "translation": "由已知 ΔH°rxn 反求 CO₂ 中的 C=O 键能",
      "skill": "5.F",
      "rule": "列方程 ΣD(broken) − ΣD(formed) = ΔH°rxn，注意 CO₂ 含 2 个 C=O 键、2 H₂O 含 4 个 O–H 键",
      "stem": "For the gas-phase combustion of methane,\nCH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)   ΔH°rxn = −808 kJ/mol rxn\nUsing the average bond enthalpies provided in the table above, what is the average bond enthalpy of a C=O bond in CO₂(g)?",
      "clue": "average bond enthalpy of a C=O bond in CO₂(g)",
      "table": {
        "columns": [
          "Bond",
          "Average Bond Enthalpy (kJ/mol)"
        ],
        "rows": [
          [
            "C–H",
            "413"
          ],
          [
            "O=O",
            "495"
          ],
          [
            "O–H",
            "463"
          ]
        ]
      },
      "coach": "设每个 C=O 键能为 x。先仔细清点系数：CH₄ 有 4 个 C–H，2 O₂ 有 2 个 O=O；右侧 CO₂ (O=C=O) 有 2 个 C=O，2 H₂O 有 4 个 O–H！代入 断 − 成 = −808 解出 x。",
      "options": [
        "552 kJ/mol",
        "799 kJ/mol",
        "1262 kJ/mol",
        "1598 kJ/mol"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n设 CO₂ 中单个 C=O 键能为 x。\n1. 反应物断键之和：4(C–H) + 2(O=O) = 4(413) + 2(495) = 1652 + 990 = 2642 kJ。\n2. 产物成键之和：CO₂ 为 O=C=O 含 2 个 C=O 键，2 H₂O 含 2 × 2 = 4 个 O–H 键：\n   ΣD(formed) = 2x + 4(463) = 2x + 1852 kJ。\n3. 代入 ΔH°rxn = ΣD(broken) − ΣD(formed)：\n   2642 − (2x + 1852) = −808\n   790 − 2x = −808 → 2x = 1598 → x = 799 kJ/mol。\n【干扰项排查】\n- A 错：漏乘了 O₂ 的系数 2，仅代入 1 个 O=O 键，错得 (1652 + 495 − 1852 + 808)/2 = 552 kJ/mol。\n- C 错：将 2 H₂O 误算为只含 2 个 O–H 键（926 kJ），错得 (2642 − 926 + 808)/2 = 1262 kJ/mol。\n- D 错：求得 2x = 1598 后忘记除以 2（CO₂ 中有两个 C=O 双键）。"
    },
    {
      "term": "Why Bond Enthalpy Estimates Deviate for Liquid Products",
      "translation": "产物为液态水时键能估算值与实验 ΔH° 偏差的微观原因",
      "skill": "6.D",
      "rule": "键能仅计气态共价键，若产物为液态 H₂O(l)，额外凝结形成氢键放热会使真实反应更放热",
      "stem": "Using average bond enthalpies for the reaction 2 H₂(g) + O₂(g) → 2 H₂O(l), a student calculates ΔH° ≈ −485 kJ/mol rxn. However, the experimentally measured standard enthalpy of reaction is −572 kJ/mol rxn. Which of the following best explains why the experimental value is significantly more exothermic than the bond-enthalpy estimate?",
      "clue": "why the experimental value is significantly more exothermic than the bond-enthalpy estimate",
      "coach": "对比方程式里产物的物理状态：H₂O(l) 是液态！而查表得到的键能适用于什么状态？从气态 H₂O(g) 变成液态 H₂O(l) 时发生了吸热还是放热过程？",
      "options": [
        "Average bond enthalpies apply strictly to gaseous species and omit the exothermic release of energy as hydrogen bonds form when H₂O(g) condenses to H₂O(l).",
        "Liquid water has stronger intramolecular O–H covalent bonds than gaseous water by 87 kJ per mole of O–H bonds.",
        "Breaking H–H and O=O bonds requires less energy when the reaction produces liquid water instead of water vapor.",
        "Bond-enthalpy calculations always overestimate the magnitude of exothermic reactions because average bond energies are too large."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n用平均键能算出的 −485 kJ/mol rxn 实际对应全气相反应 2 H₂(g) + O₂(g) → 2 H₂O(g)（2(436) + 495 − 4(463) = −485 kJ）。而实验反应生成的是液态水 2 H₂O(l)，相当于多出一步 2 H₂O(g) → 2 H₂O(l) 的凝结放热过程（25 °C 下每摩尔凝结释放 44 kJ，2 mol 共放热约 88 kJ），其微观本质是水分子间形成了大量氢键。因此实验值（−572 kJ/mol rxn）比键能估算值显著更放热。\n【干扰项排查】\n- B 错：液态与气态水的差异在于分子间氢键（IMFs），而不是分子内 O–H 共价键键能暴增 87 kJ/mol。\n- C 错：反应物均为气态 H₂(g) 和 O₂(g)，断键所需能量与产物最终是否凝结无关。\n- D 错：本例中键能法反而“低估（underestimated）”而非高估了放热绝对值（485 < 572），且主要原因是相态差异而非系统性高估。"
    }
  ],
  "chemistry:6.8": [
    {
      "term": "Identifying a Standard Formation Equation",
      "translation": "辨别符合定义的标准生成焓反应方程式",
      "skill": "5.E",
      "rule": "三大铁律：右侧恰好 1 mol 产物 + 左侧全为单质 + 所有单质处于 298 K 标准参考态",
      "stem": "For which of the following chemical equations does ΔH°rxn equal the standard enthalpy of formation (ΔH°f) of the product at 298 K and 1 atm?",
      "clue": "ΔH°rxn equal the standard enthalpy of formation (ΔH°f) of the product",
      "coach": "拿“三道安检门”逐项淘汰：① 产物系数是不是恰好为 1？② 反应物是不是全为元素单质（无化合物）？③ 每个单质的相态/同素异形体是不是 298 K 下最稳定的标准态（如石墨 vs 金刚石）？",
      "options": [
        "2 H₂(g) + O₂(g) → 2 H₂O(l)",
        "CO(g) + ½ O₂(g) → CO₂(g)",
        "2 C(s, graphite) + 3 H₂(g) + ½ O₂(g) → C₂H₅OH(l)",
        "C(s, diamond) + O₂(g) → CO₂(g)"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n在 2 C(s, graphite) + 3 H₂(g) + ½ O₂(g) → C₂H₅OH(l) 中：① 产物 C₂H₅OH(l) 的系数恰好为 1 mol；② 所有反应物均为构成元素单质；③ C(s, graphite)、H₂(g) 与 O₂(g) 全部处于 298 K、1 atm 下最稳定的标准参考态（反应物允许出现分数系数 ½）。因此该反应的 ΔH°rxn 严格等于 ΔH°f[C₂H₅OH(l)]。\n【干扰项排查】\n- A 错：生成了 2 mol H₂O(l) 而非 1 mol，故该反应 ΔH°rxn = 2 × ΔH°f[H₂O(l)]。\n- B 错：反应物 CO(g) 是化合物而非碳单质，不符合由单质生成的定义。\n- D 错：碳在标准状态下的最稳定同素异形体是石墨 C(s, graphite)，而非金刚石 C(s, diamond)（金刚石的 ΔH°f = +1.9 kJ/mol ≠ 0）。"
    },
    {
      "term": "Calculating ΔH°rxn for Propane Combustion",
      "translation": "利用标准生成焓表计算丙烷燃烧反应焓变",
      "skill": "5.F",
      "rule": "ΔH°rxn = [ΣnΔH°f(产物)] − [ΣmΔH°f(反应物)]，标准态 O₂(g) 为 0，慎防负负得正",
      "stem": "The complete combustion of propane gas proceeds according to:\nC₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l)\nUsing the standard enthalpies of formation in the table above, what is ΔH°rxn for this combustion reaction?",
      "clue": "C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l)",
      "table": {
        "columns": [
          "Substance",
          "ΔH°f (kJ/mol)"
        ],
        "rows": [
          [
            "C₃H₈(g)",
            "−104"
          ],
          [
            "CO₂(g)",
            "−394"
          ],
          [
            "H₂O(l)",
            "−286"
          ]
        ]
      },
      "coach": "表格故意没给 O₂(g)，因为标准态单质 O₂(g) 的 ΔH°f = 0！先分别乘系数算好 [产物总和] 和 [反应物总和]，再相减时给 −104 套好括号防双负号出错。",
      "options": [
        "−2430 kJ/mol rxn",
        "−576 kJ/mol rxn",
        "+2222 kJ/mol rxn",
        "−2222 kJ/mol rxn"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 产物生成焓之和：3 ΔH°f[CO₂(g)] + 4 ΔH°f[H₂O(l)] = 3(−394) + 4(−286) = −1182 + (−1144) = −2326 kJ。\n2. 反应物生成焓之和：1 ΔH°f[C₃H₈(g)] + 5 ΔH°f[O₂(g)] = 1(−104) + 5(0) = −104 kJ。\n3. 产物减反应物：\n   ΔH°rxn = (−2326) − (−104) = −2326 + 104 = −2222 kJ/mol rxn。\n【干扰项排查】\n- A 错：双负号陷阱！错算成 −2326 − 104 = −2430 kJ/mol rxn。\n- B 错：漏乘配平系数 3 和 4，错算成 (−394 − 286) − (−104) = −576 kJ/mol rxn。\n- C 错：套错了键能法顺序（反应物减产物），导致符号颠倒（燃烧必为放热，不可能是正值！）。"
    },
    {
      "term": "Solving for an Unknown ΔH°f from ΔH°rxn",
      "translation": "由反应焓变反推未知反应物 NH₃(g) 的标准生成焓",
      "skill": "5.F",
      "rule": "ΔH°rxn = ΣnΔH°f(prod) − ΣmΔH°f(react)，解出 4x 后务必除以系数 4",
      "stem": "The industrial oxidation of ammonia is represented by:\n4 NH₃(g) + 5 O₂(g) → 4 NO(g) + 6 H₂O(g)   ΔH°rxn = −906 kJ/mol rxn\nBased on the standard enthalpies of formation in the table above, what is ΔH°f of NH₃(g)?",
      "clue": "what is ΔH°f of NH₃(g)",
      "table": {
        "columns": [
          "Substance",
          "ΔH°f (kJ/mol)"
        ],
        "rows": [
          [
            "NO(g)",
            "+90.0"
          ],
          [
            "H₂O(g)",
            "−242"
          ]
        ]
      },
      "coach": "设 NH₃(g) 的标准生成焓为 x，注意方程式里 NH₃ 前面有系数 4（O₂(g) 为 0）。先算出产物侧总和 4(+90.) + 6(−242)，再代入 −906 = 产物总和 − 4x，仔细移项并记得除以 4！",
      "options": [
        "−186 kJ/mol",
        "−46.5 kJ/mol",
        "+46.5 kJ/mol",
        "−499.5 kJ/mol"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n设 ΔH°f[NH₃(g)] = x，且 ΔH°f[O₂(g)] = 0。\n1. 产物总和 = 4(+90.) + 6(−242) = +360 − 1452 = −1092 kJ。\n2. 反应物总和 = 4x + 5(0) = 4x。\n3. 代入标准生成焓公式：\n   −906 = −1092 − 4x\n   4x = −1092 + 906 = −186\n   x = −186 / 4 = −46.5 kJ/mol。\n【干扰项排查】\n- A 错：算出 4x = −186 kJ 后忘记除以 NH₃ 的计量系数 4。\n- C 错：移项时符号出错，得出正值 +46.5 kJ/mol。\n- D 错：移项方向出错，误算成 (−1092 − 906) / 4 = −499.5 kJ/mol。"
    }
  ],
  "chemistry:6.9": [
    {
      "term": "Three-Step Hess's Law Calculation",
      "translation": "三步热化学方程组合计算乙炔生成焓",
      "skill": "5.F",
      "rule": "用独有物种 C₂H₂、C(s)、H₂(g) 分别锁定三式：−(1) + 2×(2) + (3)，检查 O₂、CO₂、H₂O 全部消去",
      "stem": "Using the thermochemical equations in the table above, calculate the standard enthalpy change (ΔH°rxn) for the formation of acetylene gas:\n2 C(s) + H₂(g) → C₂H₂(g)",
      "clue": "2 C(s) + H₂(g) → C₂H₂(g)",
      "table": {
        "columns": [
          "Step",
          "Thermochemical Equation",
          "ΔH° (kJ/mol rxn)"
        ],
        "rows": [
          [
            "1",
            "C₂H₂(g) + 5/2 O₂(g) → 2 CO₂(g) + H₂O(l)",
            "−1300."
          ],
          [
            "2",
            "C(s) + O₂(g) → CO₂(g)",
            "−394"
          ],
          [
            "3",
            "H₂(g) + 1/2 O₂(g) → H₂O(l)",
            "−286"
          ]
        ]
      },
      "coach": "使用“独有物种锚定法”秒定三式：① C₂H₂ 只在式 1 出现且目标在右侧 → 式 1 需翻转！② C(s) 只在式 2 出现且目标要 2 mol → 式 2 需 ×2！③ H₂(g) 只在式 3 出现且目标为 1 mol → 式 3 保持不变！核对 O₂、CO₂、H₂O 是否消尽后求和。",
      "options": [
        "−226 kJ/mol rxn",
        "+620 kJ/mol rxn",
        "+226 kJ/mol rxn",
        "−2374 kJ/mol rxn"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n利用独有物种锚定三步操作：\n1. 翻转式 (1)（将 C₂H₂ 移至产物侧）：\n   2 CO₂(g) + H₂O(l) → C₂H₂(g) + 5/2 O₂(g)   ΔH₁' = +1300. kJ\n2. 将式 (2) 乘以 2（匹配 2 C(s)）：\n   2 C(s) + 2 O₂(g) → 2 CO₂(g)               ΔH₂' = 2(−394) = −788 kJ\n3. 保持式 (3) 不变（匹配 1 H₂(g)）：\n   H₂(g) + 1/2 O₂(g) → H₂O(l)                ΔH₃' = −286 kJ\n4. 叠加验算：2 CO₂(g) 消去，H₂O(l) 消去，左侧 2 + 1/2 = 5/2 O₂(g) 与右侧 5/2 O₂(g) 完美消去，净得 2 C(s) + H₂(g) → C₂H₂(g)。\n5. 求和：ΔH°rxn = +1300. − 788 − 286 = +226 kJ/mol rxn。\n【干扰项排查】\n- A 错：最终结果符号颠倒。\n- B 错：忘记将式 (2) 乘以 2，错算成 +1300 − 394 − 286 = +620 kJ/mol rxn。\n- D 错：忘记将式 (1) 翻转反号，直接相加得 −1300 − 788 − 286 = −2374 kJ/mol rxn。"
    },
    {
      "term": "Hess's Law with Scaling and Reversing",
      "translation": "含减半缩放与翻转的盖斯定律计算",
      "skill": "5.F",
      "rule": "反向并除以 2 调整式 (1)，除以 2 调整式 (2)，确认 ½ N₂(g) 与 ½ O₂(g) 精确化简",
      "stem": "Given the two thermochemical equations in the table above, what is ΔH°rxn for the reaction:\nNO(g) + ½ O₂(g) → NO₂(g)?",
      "clue": "NO(g) + ½ O₂(g) → NO₂(g)",
      "table": {
        "columns": [
          "Step",
          "Thermochemical Equation",
          "ΔH° (kJ/mol rxn)"
        ],
        "rows": [
          [
            "1",
            "N₂(g) + O₂(g) → 2 NO(g)",
            "+180."
          ],
          [
            "2",
            "N₂(g) + 2 O₂(g) → 2 NO₂(g)",
            "+66"
          ]
        ]
      },
      "coach": "盯紧独有物种 NO 和 NO₂：目标左侧要 1 mol NO（式 1 右侧是 2 mol NO → 翻转并除以 2！），目标右侧要 1 mol NO₂（式 2 右侧是 2 mol NO₂ → 保持方向并除以 2！）。",
      "options": [
        "−57 kJ/mol rxn",
        "−114 kJ/mol rxn",
        "+57 kJ/mol rxn",
        "+123 kJ/mol rxn"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 将式 (1) 翻转并乘以 ½（把 2 NO 变为左侧 1 NO）：\n   NO(g) → ½ N₂(g) + ½ O₂(g)    ΔH₁' = −(½)(+180.) = −90. kJ\n2. 将式 (2) 保持方向并乘以 ½（把 2 NO₂ 变为右侧 1 NO₂）：\n   ½ N₂(g) + O₂(g) → NO₂(g)     ΔH₂' = (½)(+66) = +33 kJ\n3. 两式相加：½ N₂(g) 消去，O₂(g) 两侧抵消后左侧净余 (1 − ½) = ½ O₂(g)，恰好得到目标反应 NO(g) + ½ O₂(g) → NO₂(g)。\n4. 焓变相加：ΔH°rxn = −90. + 33 = −57 kJ/mol rxn。\n【干扰项排查】\n- B 错：翻转了式 (1) 但忘记把两式除以 2，算出的是 2 NO(g) + O₂(g) → 2 NO₂(g) 的焓变 −114 kJ/mol rxn。\n- C 错：误把式 (2) 翻转而保留了式 (1)，得出相反符号 +57 kJ/mol rxn。\n- D 错：忘记翻转式 (1)，直接做 (+180 + 66)/2 = +123 kJ/mol rxn。"
    },
    {
      "term": "Dissolution Enthalpy Cycle & State Function Principle",
      "translation": "离子溶解焓循环计算与状态函数路径无关性",
      "skill": "6.D",
      "rule": "ΔH°soln = ΔH°lattice dissoc + ΔH°hydration；盖斯循环成立源于状态函数性质，不代表晶体真的先汽化",
      "stem": "The dissolution of solid NaCl(s) in water, NaCl(s) → Na⁺(aq) + Cl⁻(aq) (ΔH°soln = +4 kJ/mol), can be modeled as a two-step Hess's law cycle:\nStep 1 (Lattice dissociation): NaCl(s) → Na⁺(g) + Cl⁻(g)   ΔH°₁ = +787 kJ/mol\nStep 2 (Hydration): Na⁺(g) + Cl⁻(g) → Na⁺(aq) + Cl⁻(aq)   ΔH°₂ = ?\nWhat is the value of ΔH°₂, and what thermodynamic principle justifies using this cycle?",
      "clue": "What is the value of ΔH°₂, and what thermodynamic principle justifies using this cycle",
      "coach": "先利用 Step 1 + Step 2 = 总溶解反应（+4 = +787 + ΔH°₂）解出 ΔH°₂；再仔细辨别后半句：水中溶解盐时，NaCl 晶体真的需要先汽化成气态离子吗？还是因为焓是状态函数？",
      "options": [
        "ΔH°₂ = −791 kJ/mol, because solid NaCl releases energy as its ionic lattice breaks in water.",
        "ΔH°₂ = +783 kJ/mol, because hydrating gaseous ions is an endothermic process.",
        "ΔH°₂ = −783 kJ/mol, because solid NaCl must physically vaporize into gaseous Na⁺(g) and Cl⁻(g) ions before water molecules can interact with them.",
        "ΔH°₂ = −783 kJ/mol, because enthalpy is a state function, so the sum of the hypothetical gas-ion dissociation and hydration steps equals the overall ΔH°soln regardless of the actual dissolution mechanism."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n将 Step 1 与 Step 2 相加，中间态气态离子 Na⁺(g) 与 Cl⁻(g) 消去，恰好得到总溶解反应 NaCl(s) → Na⁺(aq) + Cl⁻(aq)。\n由盖斯定律：ΔH°soln = ΔH°₁ + ΔH°₂ → +4 = +787 + ΔH°₂ → ΔH°₂ = +4 − 787 = −783 kJ/mol（负号表明气态离子与水分子形成强离子—偶极作用力释放大量热量）。\n该循环之所以严格成立，是因为焓（H）是状态函数，其变化量只取决于初末态而与真实机理无关——尽管实际溶解中水分子直接作用于晶体表面、绝不会先生成气态离子，但这条假想路径的焓变之和仍精确等于实际溶解焓。\n【干扰项排查】\n- A 错：代数移项错误（误算成 −787 − 4 = −791），且拆开离子晶格是吸热而非放热。\n- B 错：符号错误，气态离子水合形成强吸引作用必然放热（ΔH°₂ < 0）。\n- C 错：数值正确但物理解释严重错误！水溶液中 NaCl 溶解绝不经历真实的“先汽化成气态离子”过程，这只是用于盖斯定律计算的假想热力学路径。"
    }
  ],
  "chemistry:7.1": [
    {
      "term": "Dynamic Nature of Chemical Equilibrium",
      "translation": "化学平衡的动态本质与常见误区辨析",
      "skill": "6.D",
      "rule": "平衡态 = 正逆速率相等且非零 + 宏观浓度恒定（非相等）",
      "stem": "A sample of colorless N₂O₄(g) is sealed in a rigid glass bulb at 25°C, where it reversibly forms brown NO₂(g) according to N₂O₄(g) ⇌ 2 NO₂(g). After several minutes, the brown color of the gas mixture stops darkening and remains constant. Which statement best describes the system at this point?",
      "clue": "brown color of the gas mixture stops darkening and remains constant",
      "coach": "颜色不再加深说明 [NO₂] 已保持恒定，体系进入动态平衡。在 AP 考题里，重点检查选项是否混淆了“速率相等”与“浓度相等”，以及是否误说反应停止。",
      "options": [
        "The forward reaction has stopped because all N₂O₄(g) molecules have converted to NO₂(g).",
        "N₂O₄(g) is decomposing into NO₂(g) at the same nonzero rate that NO₂(g) is combining to form N₂O₄(g), so both concentrations remain constant.",
        "The equilibrium concentrations of N₂O₄(g) and NO₂(g) must be equal to each other.",
        "The total number of gas molecules in the bulb continues to increase at a constant rate."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n当密闭玻璃泡中混合气体的棕色深度不再随时间变化时，表明 [NO₂]（以及由化学计量关联的 [N₂O₄]）已达到恒定，体系建立了动态平衡。此时正反应（N₂O₄ 分解）与逆反应（NO₂ 结合）仍以相等且非零的速率持续进行，因此宏观浓度保持不变。\n【干扰项排查】\n- A 错：可逆反应达到平衡时反应并未停止，且 N₂O₄ 不会完全耗尽。\n- C 错：平衡只要求各物种浓度“恒定（constant）”，并不要求 [N₂O₄] = [NO₂]（实际上它们几乎从不相等）。\n- D 错：平衡建立后，每生成 2 个 NO₂ 分子的同时就有 2 个 NO₂ 分子重新结合成 1 个 N₂O₄ 分子，气体总分子数保持恒定。"
    },
    {
      "term": "Physical Phase Equilibrium in a Closed Flask",
      "translation": "密闭容器中的气液相动态平衡",
      "skill": "1.B",
      "rule": "液气相平衡：蒸发速率 = 冷凝速率 > 0，蒸气压恒定",
      "stem": "Liquid bromine, Br₂(l), is injected into an evacuated, sealed rigid flask held at 298 K. A pressure sensor records that the vapor pressure inside the flask rises rapidly at first, increases more slowly, and then levels off at a constant value of 0.28 atm while visible liquid Br₂(l) remains at the bottom. Which particulate-level explanation best accounts for the constant pressure of 0.28 atm?",
      "clue": "levels off at a constant value of 0.28 atm while visible liquid Br₂(l) remains",
      "coach": "瓶底仍有液态 Br₂ 且蒸气压稳定在 0.28 atm，说明建立了 Br₂(l) ⇌ Br₂(g) 相平衡。思考液态蒸发与气态冷凝两个微观过程的速率关系。",
      "options": [
        "All Br₂ molecules have lost enough kinetic energy that evaporation has completely ceased.",
        "The mass of Br₂(g) in the vapor phase is now exactly equal to the mass of Br₂(l) remaining in the flask.",
        "Br₂ molecules evaporate from the liquid surface at the same rate that Br₂(g) molecules condense back into the liquid.",
        "The sealed flask walls prevent Br₂(g) molecules from colliding with the liquid surface."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n在恒温 298 K 的密闭容器中，最初真空下只有液态 Br₂ 蒸发（冷凝速率为 0）；随着气相分子密度增大，Br₂(g) 撞回液面发生冷凝的速率逐步加快。当蒸发速率等于冷凝速率时，气相分子数与平衡蒸气压（0.28 atm）保持恒定，形成动态相平衡。\n【干扰项排查】\n- A 错：298 K 下液体中始终有一部分高动能分子能克服分子间作用力而蒸发，蒸发并未停止。\n- B 错：相平衡与液相和气相的质量是否相等毫无关系，只要容器内仍残留液相，蒸气压即维持在同一平衡值。\n- D 错：气相分子在密闭容器内持续无规则运动并频繁撞击液面，正是这种碰撞导致冷凝速率上升直至与蒸发速率相等。"
    },
    {
      "term": "Identifying Equilibrium from Concentration-Time Data",
      "translation": "从浓度-时间实验数据判定平衡建立与特征",
      "skill": "4.B",
      "rule": "所有浓度首次同时恒定的时刻即为平衡起点，且平衡时浓度不必相等",
      "stem": "The decomposition of PCl₅(g) according to PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) was monitored in a closed rigid vessel at 500 K, producing the concentration data in the table above. Which conclusion is best supported by the data between t = 6 min and t = 10 min?",
      "clue": "between t = 6 min and t = 10 min",
      "table": {
        "columns": [
          "Time (min)",
          "[PCl₅] (M)",
          "[PCl₃] (M)",
          "[Cl₂] (M)"
        ],
        "rows": [
          [
            "0",
            "0.60",
            "0.00",
            "0.00"
          ],
          [
            "2",
            "0.45",
            "0.15",
            "0.15"
          ],
          [
            "4",
            "0.38",
            "0.22",
            "0.22"
          ],
          [
            "6",
            "0.35",
            "0.25",
            "0.25"
          ],
          [
            "8",
            "0.35",
            "0.25",
            "0.25"
          ],
          [
            "10",
            "0.35",
            "0.25",
            "0.25"
          ]
        ]
      },
      "coach": "观察表格中从 t = 6 min 到 t = 10 min 三个浓度的变化趋势：它们全部停留在 0.35 M、0.25 M 和 0.25 M。注意 [PCl₅] 并不等于 [PCl₃]，但这是否妨碍平衡建立？",
      "options": [
        "The system has reached dynamic equilibrium by t = 6 min, so the forward and reverse reaction rates are equal and nonzero even though [PCl₅] ≠ [PCl₃].",
        "The system has not yet reached equilibrium because [PCl₅] is still greater than [PCl₃].",
        "Both the forward and reverse reaction rates dropped to zero at t = 6 min.",
        "The forward reaction rate exceeded the reverse reaction rate between t = 6 min and t = 10 min."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n从表格可见，t = 0 到 t = 6 min 期间 [PCl₅] 持续下降而 [PCl₃]、[Cl₂] 持续上升；自 t = 6 min 起至 t = 10 min，三种物质的浓度均保持恒定（0.35 M、0.25 M、0.25 M）。这证明体系最迟在 t = 6 min 已达动态平衡，此时正逆反应速率相等且不为零；平衡不要求 [PCl₅] = [PCl₃]。\n【干扰项排查】\n- B 错：误把“浓度相等”当成平衡条件；实际上平衡浓度由平衡常数 K 与初始投料决定，0.35 M ≠ 0.25 M 完全正常。\n- C 错：动态平衡下正逆反应速率相等且大于零，并非双双归零。\n- D 错：若 t = 6–10 min 期间正速率仍大于逆速率，[PCl₅] 应继续下降而 [PCl₃]、[Cl₂] 应继续上升，与数据矛盾。"
    }
  ],
  "chemistry:7.2": [
    {
      "term": "Rate Evolution Starting from Pure Product",
      "translation": "从纯生成物出发的正逆速率演进",
      "skill": "4.D",
      "rule": "纯生成物起步：初始 rate(r) > rate(f) = 0，随后 rate(r) 下降、rate(f) 上升直至相等",
      "stem": "Pure HI(g) is introduced into an evacuated rigid flask at 700 K, where the reversible reaction H₂(g) + I₂(g) ⇌ 2 HI(g) occurs. Which statement correctly describes how the forward reaction rate, rate(f), and reverse reaction rate, rate(r), change as the system approaches equilibrium?",
      "clue": "Pure HI(g) is introduced into an evacuated rigid flask",
      "coach": "先看清楚化学方程式书写方向：HI(g) 写在右侧（生成物）！初始只有纯 HI(g) 而没有 H₂ 和 I₂，因此 t = 0 时哪个速率为 0、哪个速率最大？",
      "options": [
        "Initially rate(f) > rate(r) = 0; over time rate(f) decreases and rate(r) increases until rate(f) = rate(r).",
        "Initially rate(f) = rate(r) > 0; both rates remain constant until equilibrium is reached.",
        "Initially rate(r) > rate(f) = 0; over time both rate(r) and rate(f) decrease until both reach zero.",
        "Initially rate(r) > rate(f) = 0; over time rate(r) decreases and rate(f) increases until rate(f) = rate(r) > 0."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n根据书写方程式 H₂(g) + I₂(g) ⇌ 2 HI(g)，正反应是 H₂ + I₂ → 2 HI，逆反应是 2 HI → H₂ + I₂。初始烧瓶中仅有纯 HI(g)，[H₂] = [I₂] = 0，故初始时 rate(f) = 0 而 rate(r) > 0。随着 HI 净分解生成 H₂ 和 I₂，[HI] 降低导致 rate(r) 下降，同时 [H₂] 与 [I₂] 升高导致 rate(f) 上升，最终二者在非零值处相等（rate(f) = rate(r) > 0）达到动态平衡。\n【干扰项排查】\n- A 错：把正、逆方向弄反了，该选项描述的是从纯反应物 H₂ + I₂ 出发的情形。\n- B 错：t = 0 时 H₂ 和 I₂ 浓度为零，正反应不可能与逆反应速率相等。\n- C 错：随着 H₂ 和 I₂ 生成，rate(f) 必然上升而非下降，且平衡时两速率均大于零而非归零。"
    },
    {
      "term": "Instantaneous Rates vs. Rate Constants (K = kf / kr)",
      "translation": "瞬时速率方向判定与 K = kf / kr 关联",
      "skill": "5.C",
      "rule": "瞬时方向只看 rate(f) vs rate(r)；平衡常数由 Kc = kf / kr 决定",
      "stem": "For the elementary reversible reaction NO₂(g) + CO(g) ⇌ NO(g) + CO₂(g) at a fixed temperature, the forward rate constant is kf = 2.4 × 10⁻³ M⁻¹s⁻¹ and the reverse rate constant is kr = 6.0 × 10⁻⁵ M⁻¹s⁻¹. At a particular instant in a reaction mixture, the measured rates are rate(f) = 1.2 × 10⁻⁵ M/s and rate(r) = 4.8 × 10⁻⁵ M/s. What is the equilibrium constant Kc, and in which net direction is the reaction proceeding at that instant?",
      "clue": "rate(f) = 1.2 × 10⁻⁵ M/s and rate(r) = 4.8 × 10⁻⁵ M/s",
      "coach": "拆成两问分别计算：① 基元可逆反应的 Kc = kf / kr；② 此时此刻的净方向不能看 Kc > 1，而必须直接比较这一瞬间的 rate(f) 与 rate(r)！",
      "options": [
        "Kc = 40; net reaction proceeds in the forward direction because Kc > 1.",
        "Kc = 40; net reaction proceeds in the reverse direction because rate(r) > rate(f).",
        "Kc = 0.025; net reaction proceeds in the reverse direction because Kc < 1.",
        "Kc = 0.025; net reaction proceeds in the forward direction because rate(f) < rate(r)."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 求平衡常数：对于基元可逆反应，平衡时 kf[NO₂][CO] = kr[NO][CO₂]，因此 Kc = kf / kr = (2.4 × 10⁻³) / (6.0 × 10⁻⁵) = 40。\n2. 判当前净方向：在该特定瞬间，rate(r) = 4.8 × 10⁻⁵ M/s > rate(f) = 1.2 × 10⁻⁵ M/s（说明此刻生成物浓度相对于平衡位置过高）。因为逆反应比正反应更快，体系此刻向逆方向（向左）净进行，消耗 NO 与 CO₂、生成 NO₂ 与 CO，直至两速率相等。\n【干扰项排查】\n- A 错：典型概念陷阱！Kc = 40 > 1 只说明最终平衡态生成物占优，不决定任意非平衡瞬间的净方向。\n- C 错：把 kf / kr 颠倒成了 kr / kf = 0.025，且方向判定逻辑有误。\n- D 错：既颠倒了 Kc 公式，又在 rate(f) < rate(r) 时错误判定为向右进行。"
    },
    {
      "term": "Effect of a Catalyst on Reversible Rates and Equilibrium",
      "translation": "催化剂对正逆反应速率与平衡位置的影响",
      "skill": "6.E",
      "rule": "催化剂等幅降低正逆 E_a → 正逆速率同倍加快 → 更快达平衡，K 与平衡浓度不变",
      "stem": "In the industrial contact process, 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g), solid V₂O₅ is used as a catalyst at 700 K. Compared with an identical uncatalyzed mixture starting from the same initial concentrations at 700 K, how does adding V₂O₅ affect the reaction?",
      "clue": "solid V₂O₅ is used as a catalyst at 700 K",
      "coach": "在能量势垒图上，催化剂对正反应与逆反应活化能的降低值是否相同？由此思考它是否会改变平衡时的 [SO₃] 和 Kc。",
      "options": [
        "It lowers the forward activation energy only, increasing the equilibrium concentration of SO₃(g) and increasing Kc.",
        "It shifts the equilibrium position to the right without changing the value of Kc.",
        "It increases both the forward and reverse reaction rates by the same factor, allowing the system to reach the same equilibrium composition faster.",
        "It lowers the enthalpy change ΔH° of the reaction so that more SO₃(g) is produced at equilibrium."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n催化剂 V₂O₅ 提供一条活化能更低的替代反应路径，使正反应与逆反应的活化能降低完全相同的数值。因此正反应速率常数 k_f 与逆反应速率常数 k_r 增大相同的倍数，两方向速率同步加快，系统更快达到平衡，但平衡常数 Kc = k_f / k_r 以及最终各物质的平衡浓度完全不变。\n【干扰项排查】\n- A 错：催化剂不可能只降低正反应活化能而不降低逆反应活化能；Kc 仅随温度变化。\n- B 错：催化剂不会引起任何平衡移动（no shift in equilibrium position）。\n- D 错：ΔH° 是状态函数，仅取决于反应物与生成物的势能差，催化剂无法改变 ΔH°。"
    }
  ],
  "chemistry:7.3": [
    {
      "term": "Writing Heterogeneous Kp Expressions",
      "translation": "多相平衡 Kp 表达式的正确书写",
      "skill": "3.A",
      "rule": "Kp 只含气体分压 (g)，省略纯固体 (s) 与纯液体 (l)，系数作指数",
      "stem": "Iron(III) oxide reacts reversibly with carbon monoxide gas in a blast furnace according to the balanced equation Fe₂O₃(s) + 3 CO(g) ⇌ 2 Fe(s) + 3 CO₂(g). Which of the following is the correct equilibrium constant expression Kp for this reaction?",
      "clue": "Fe₂O₃(s) + 3 CO(g) ⇌ 2 Fe(s) + 3 CO₂(g)",
      "coach": "先逐一查看方程式里四种物质的相态标记：(s) 要从 Kp 中彻底省略，只保留 (g)，并把配平系数写成指数、生成物放在分子！",
      "options": [
        "Kp = P(CO₂)³ / P(CO)³",
        "Kp = P(Fe)² · P(CO₂)³ / (P(Fe₂O₃) · P(CO)³)",
        "Kp = P(CO)³ / P(CO₂)³",
        "Kp = 3 P(CO₂) / (3 P(CO))"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n在多相平衡 Fe₂O₃(s) + 3 CO(g) ⇌ 2 Fe(s) + 3 CO₂(g) 中，Fe₂O₃(s) 和 Fe(s) 均为纯固体，活度恒为 1，不写入平衡表达式。只保留气态生成物 CO₂(g) 在分子、气态反应物 CO(g) 在分母，并分别取配平系数 3 为指数，得 Kp = P(CO₂)³ / P(CO)³。\n【干扰项排查】\n- B 错：错误地将纯固体 Fe(s) 和 Fe₂O₃(s) 写入了 Kp 表达式（固体没有气体分压）。\n- C 错：将反应物与生成物分子分母写反（写成了逆反应的 Kp）。\n- D 错：把化学计量系数 3 错误地当成了乘数因子而非指数幂次。"
    },
    {
      "term": "Calculating Qc to Predict Forward Shift",
      "translation": "计算 Qc 并与 Kc 比较预测净方向",
      "skill": "5.F",
      "rule": "代入瞬时浓度算出 Qc，若 Qc < Kc 则净向右生成更多产物",
      "stem": "For the reversible reaction 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g), the equilibrium constant is Kc = 2.8 × 10² at 1000 K. At a certain instant, a rigid vessel at 1000 K contains [SO₂] = 0.20 M, [O₂] = 0.10 M, and [SO₃] = 0.40 M. What is the value of Qc at this instant, and in which direction will the reaction proceed?",
      "clue": "[SO₂] = 0.20 M, [O₂] = 0.10 M, and [SO₃] = 0.40 M",
      "coach": "先写出 Qc = [SO₃]² / ([SO₂]²[O₂])，细心代入平方项算出具体数值，再与 Kc = 280 比较大小。",
      "options": [
        "Qc = 20; the reaction proceeds toward the reactants (left) because Qc < Kc.",
        "Qc = 40; the reaction proceeds toward the reactants (left) because Qc < Kc.",
        "Qc = 40; the reaction proceeds toward the products (right) because Qc < Kc.",
        "Qc = 2.5 × 10⁻²; the reaction proceeds toward the products (right) because Qc < Kc."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n写出反应商表达式并代入数据：\nQc = [SO₃]² / ([SO₂]²[O₂]) = (0.40)² / [(0.20)² × (0.10)] = 0.16 / (0.040 × 0.10) = 0.16 / 0.0040 = 40。\n比较大小：Qc = 40 < Kc = 280。由于当前产物与反应物之比小于平衡比值，体系必须增大分子、减小分母，即向正反应方向（向右）净进行，生成更多 SO₃(g) 直至 Qc = 280。\n【干扰项排查】\n- A 错：漏掉平方或算术出错得到 Qc = 20，且把 Qc < Kc 的方向判断反了。\n- B 错：Qc = 40 计算正确，但错误认为 Qc < Kc 时反应向左移动。\n- D 错：把分子分母颠倒算成了 1/40 = 0.025。"
    },
    {
      "term": "Calculating Qp to Predict Reverse Shift",
      "translation": "计算 Qp 并预测向逆反应方向移动",
      "skill": "5.F",
      "rule": "Qp = P(NH₃)² / (P(N₂) · P(H₂)³)；当 Qp > Kp 时净向左消耗产物",
      "stem": "At 500°C, the synthesis of ammonia N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) has Kp = 1.5 × 10⁻⁵. A sealed flask at 500°C initially contains P(N₂) = 2.0 atm, P(H₂) = 1.0 atm, and P(NH₃) = 0.020 atm. Which prediction is correct as the system moves toward equilibrium?",
      "clue": "P(N₂) = 2.0 atm, P(H₂) = 1.0 atm, and P(NH₃) = 0.020 atm",
      "coach": "千万别看到 P(NH₃) = 0.020 atm 很小就凭直觉猜向右！一定要先平方算出 Qp，再跟 Kp = 1.5 × 10⁻⁵ 比较数量级。",
      "options": [
        "Qp = 1.0 × 10⁻² > Kp, so P(NH₃) increases until equilibrium is reached.",
        "Qp = 2.0 × 10⁻⁴ < Kp, so the reaction proceeds in the forward direction to produce more NH₃(g).",
        "Qp = 1.5 × 10⁻⁵ = Kp, so the system is already at equilibrium.",
        "Qp = 2.0 × 10⁻⁴ > Kp, so the net reaction proceeds in the reverse direction, decreasing P(NH₃)."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n计算当前反应商 Qp：\nQp = P(NH₃)² / [P(N₂) · P(H₂)³] = (0.020)² / [(2.0)(1.0)³] = (4.0 × 10⁻⁴) / 2.0 = 2.0 × 10⁻⁴。\n比较数量级：Qp = 2.0 × 10⁻⁴ 大于 Kp = 1.5 × 10⁻⁵（超过平衡值 13 倍）。因此体系必须减小分子、增大分母，即向逆方向（向左）净进行，消耗 NH₃(g) 并生成 N₂(g) 和 H₂(g)，P(NH₃) 下降。\n【干扰项排查】\n- A 错：忘记将 0.020 平方（算成 0.020/2.0 = 1.0 × 10⁻²），且错误认为 Qp > Kp 会使 P(NH₃) 增大。\n- B 错：科学记数法比大小出错——误以为 2.0 × 10⁻⁴ 小于 1.5 × 10⁻⁵（实际上 10⁻⁴ 比 10⁻⁵ 大一个数量级！）。\n- C 错：Qp = 2.0 × 10⁻⁴ ≠ 1.5 × 10⁻⁵，体系并不处于平衡态。"
    }
  ],
  "chemistry:7.4": [
    {
      "term": "Calculating Kc from a Concentration-Time Graph",
      "translation": "由浓度-时间曲线读取平衡值计算 Kc",
      "skill": "5.F",
      "rule": "读取曲线水平平台处的平衡浓度，代入 Kc = [B]² / [A]（勿漏平方）",
      "stem": "The graph above shows the concentrations of A(g) and B(g) over time in a closed rigid container at constant temperature for the reversible reaction A(g) ⇌ 2 B(g). Starting from [A] = 0.80 M and [B] = 0.00 M, the curves level off at [A] = 0.50 M and [B] = 0.60 M. What is the value of the equilibrium constant Kc for this reaction?",
      "clue": "level off at [A] = 0.50 M and [B] = 0.60 M",
      "figure": "chem-fig-eq-conc",
      "coach": "曲线变平处就是平衡态：读取 [A]_eq = 0.50 M 和 [B]_eq = 0.60 M。注意方程式里 B 前面的系数是 2，代入 Kc 表达式时千万别漏掉平方！",
      "options": [
        "0.45",
        "0.72",
        "1.20",
        "1.39"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n由图读出曲线进入水平平台时的平衡浓度：[A]_eq = 0.50 M，[B]_eq = 0.60 M（核对化学计量：Δ[A] = −0.30 M，Δ[B] = +0.60 M = 2 × 0.30 M，完全一致）。\n代入平衡常数表达式：\nKc = [B]² / [A] = (0.60)² / 0.50 = 0.36 / 0.50 = 0.72。\n【干扰项排查】\n- A 错：把分母误代成了初始浓度 [A]₀ = 0.80 M，算成 0.36 / 0.80 = 0.45。\n- C 错：忘记将 [B] 平方，错算成 0.60 / 0.50 = 1.20。\n- D 错：分子分母颠倒，错算成 [A] / [B]² = 0.50 / 0.36 = 1.39。"
    },
    {
      "term": "ICE Table Kc Calculation in a 2.00 L Vessel",
      "translation": "非 1 L 容器的 ICE 表摩尔浓度换算与 Kc 求解",
      "skill": "5.F",
      "rule": "先全部除以体积 2.00 L 化为 M，再列 ICE 表（注意 H₂ 变化 −2x 且在 Kc 中平方）",
      "stem": "A rigid 2.00 L reaction vessel is charged with 1.00 mol of CO(g) and 1.60 mol of H₂(g), which react according to CO(g) + 2 H₂(g) ⇌ CH₃OH(g). At equilibrium at 500 K, the vessel contains 0.600 mol of CH₃OH(g), as summarized in the table above. What is the value of Kc at 500 K?",
      "clue": "rigid 2.00 L reaction vessel",
      "table": {
        "columns": [
          "Species",
          "Initial Moles (mol)",
          "Equilibrium Moles (mol)"
        ],
        "rows": [
          [
            "CO(g)",
            "1.00",
            "?"
          ],
          [
            "H₂(g)",
            "1.60",
            "?"
          ],
          [
            "CH₃OH(g)",
            "0.000",
            "0.600"
          ]
        ]
      },
      "coach": "核心防坑第一步：容器体积是 2.00 L 不是 1.00 L！先把所有摩尔数除以 2.00 L 化为初始/平衡浓度，再记住生成 0.300 M CH₃OH 需要消耗 2 倍的 H₂（0.600 M）！",
      "options": [
        "37.5",
        "9.38",
        "7.50",
        "6.00"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 先除以容器体积 V = 2.00 L 换算为摩尔浓度：\n[CO]₀ = 1.00 / 2.00 = 0.500 M；[H₂]₀ = 1.60 / 2.00 = 0.800 M；[CH₃OH]_eq = 0.600 / 2.00 = 0.300 M。\n2. 建立 ICE 表（变化量 x = 0.300 M）：\n- [CO]_eq = 0.500 − 0.300 = 0.200 M\n- [H₂]_eq = 0.800 − 2(0.300) = 0.200 M\n- [CH₃OH]_eq = 0.300 M\n3. 代入 Kc 表达式：\nKc = [CH₃OH] / ([CO][H₂]²) = 0.300 / [(0.200)(0.200)²] = 0.300 / 0.00800 = 37.5。\n【干扰项排查】\n- B 错：忘记除以容器体积 2.00 L，直接用平衡摩尔数 0.600 / [(0.400)(0.400)²] = 9.38（结果整整偏小 V² = 4 倍）。\n- C 错：代入 Kc 时漏掉了 [H₂] 的平方，错算成 0.300 / [(0.200)(0.200)] = 7.50。\n- D 错：在变化行漏写了 H₂ 的系数 2（误算 [H₂]_eq = 0.800 − 0.300 = 0.500 M），得到 0.300 / [(0.200)(0.500)²] = 6.00。"
    },
    {
      "term": "Determining Kp from Initial and Total Pressure",
      "translation": "由初始分压与平衡总压结合道尔顿定律求 Kp",
      "skill": "5.F",
      "rule": "PCl₅ ⇌ PCl₃ + Cl₂：P_total = (P₀ − x) + x + x = P₀ + x → 解 x 再算 Kp",
      "stem": "Pure PCl₅(g) is placed in an evacuated rigid container at 520 K at an initial pressure of 3.00 atm. It partially decomposes according to PCl₅(g) ⇌ PCl₃(g) + Cl₂(g). When equilibrium is reached at 520 K, the total gas pressure in the container is 4.20 atm. What is the value of Kp at 520 K?",
      "clue": "total gas pressure in the container is 4.20 atm",
      "coach": "设平衡时 PCl₅ 分压下降 x atm，则 PCl₃ 和 Cl₂ 各生成 x atm。把平衡行三个分压相加等于总压 4.20 atm，先算出 x，千万别忘了 P_PCl₅ 等于 3.00 − x！",
      "options": [
        "0.150",
        "0.480",
        "1.25",
        "0.800"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 在压强单位下建立 ICE 表：\n- Initial: P(PCl₅) = 3.00 atm, P(PCl₃) = 0, P(Cl₂) = 0\n- Change: −x, +x, +x\n- Equilibrium: 3.00 − x, x, x\n2. 由道尔顿分压定律：\nP_total = (3.00 − x) + x + x = 3.00 + x = 4.20 atm ⇒ x = 1.20 atm。\n3. 求出各气体平衡分压：\nP(PCl₅) = 3.00 − 1.20 = 1.80 atm；P(PCl₃) = 1.20 atm；P(Cl₂) = 1.20 atm。\n4. 代入 Kp：\nKp = (1.20)(1.20) / 1.80 = 1.44 / 1.80 = 0.800。\n【干扰项排查】\n- A 错：误将总压增量 1.20 atm 当作 2x（忽略了 PCl₅ 自身减少 −x），解出 x = 0.60 得 0.60² / 2.40 = 0.150。\n- B 错：解出 x = 1.20 后分母错用了初始压强 3.00 atm（未减 x），得 1.44 / 3.00 = 0.480。\n- C 错：分子分母颠倒，算成 1.80 / 1.44 = 1.25。"
    }
  ],
  "chemistry:7.5": [
    {
      "term": "Comparing Reaction Extent via K Magnitude",
      "translation": "通过 K 数量级比较不同反应的进行程度",
      "skill": "6.D",
      "rule": "K 数量级越大（正指数越高），平衡越偏向右方产物侧、越接近完全反应",
      "stem": "Four reversible reactions and their equilibrium constants Kc at 298 K are listed in the table above. Starting with equal initial concentrations of all reactants (and zero products) for each reaction, which reaction proceeds most nearly to completion at equilibrium?",
      "clue": "proceeds most nearly to completion at equilibrium",
      "table": {
        "columns": [
          "Reaction",
          "Kc at 298 K"
        ],
        "rows": [
          [
            "Reaction 1: A(g) + B(g) ⇌ 2 C(g)",
            "1.2 × 10⁻¹⁸"
          ],
          [
            "Reaction 2: D(g) + E(g) ⇌ 2 F(g)",
            "4.5 × 10⁻⁴"
          ],
          [
            "Reaction 3: G(g) + H(g) ⇌ 2 J(g)",
            "3.5 × 10¹⁴"
          ],
          [
            "Reaction 4: M(g) + N(g) ⇌ 2 P(g)",
            "1.8 × 10⁰"
          ]
        ]
      },
      "coach": "四个反应的化学计量类型完全相同（1 + 1 ⇌ 2）。“最接近完全反应（most nearly to completion）”意味着平衡时产物相对反应物的比例最大，直接寻找最大的 Kc！",
      "options": [
        "Reaction 1, because its Kc value has the largest absolute exponent.",
        "Reaction 2, because its small negative exponent keeps the reverse reaction negligible.",
        "Reaction 3, because Kc = 3.5 × 10¹⁴ ≫ 1 indicates that products are overwhelmingly favored at equilibrium.",
        "Reaction 4, because Kc ≈ 1 maximizes the forward reaction rate."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n四个反应均具有相同的化学计量形式 X + Y ⇌ 2 Z，因此可直接比较 Kc 大小。Reaction 3 的 Kc = 3.5 × 10¹⁴ 远大于 1，意味着平衡时 [J]² / ([G][H]) 极其庞大，几乎所有反应物 G 与 H 都转化成了产物 J，最接近完全反应。\n【干扰项排查】\n- A 错：1.2 × 10⁻¹⁸ 是负指数极小值（K ≪ 1），几乎不生成产物，反应物占绝对主导。\n- B 错：4.5 × 10⁻⁴ 仍远小于 1，平衡偏向反应物侧而非产物侧。\n- D 错：Kc = 1.8 表示平衡时反应物与生成物浓度大致相当（远未完全反应），且 Kc 不能决定反应速率。"
    },
    {
      "term": "Thermodynamic Extent (K) vs. Kinetic Rate (Eₐ)",
      "translation": "区分平衡常数 K 与动力学反应速率",
      "skill": "6.D",
      "rule": "K 极大但常温无明显反应 → 热力学极有利，但高活化能导致动力学极慢",
      "stem": "At 298 K, the formation of water vapor 2 H₂(g) + O₂(g) ⇌ 2 H₂O(g) has an equilibrium constant Kp ≈ 10⁸⁰. However, when H₂(g) and O₂(g) are sealed together in a glass bulb at 298 K with no spark or catalyst, no measurable amount of H₂O(g) forms even after several days. Which statement best explains this observation?",
      "clue": "no measurable amount of H₂O(g) forms even after several days",
      "coach": "Kp ≈ 10⁸⁰ 说明“如果达到平衡”几乎全是 H₂O(g)，但放了几天却测不到水。这说明体系还没达到平衡——为什么还没达到？从反应速率与活化能角度思考！",
      "options": [
        "A very large Kp shows that products are strongly favored at equilibrium, but the reaction has a high activation energy and proceeds at an imperceptibly slow rate at 298 K.",
        "The reported Kp value applies only to the reverse reaction, so H₂(g) and O₂(g) are actually favored at 298 K.",
        "Because no H₂O(g) is detected, the system must already have reached equilibrium with almost entirely reactants.",
        "Adding an inert gas is required to make Kp large enough for the reaction to begin."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n平衡常数 Kp ≈ 10⁸⁰ 仅描述热力学平衡终点（平衡态时几乎 100% 转化为 H₂O），完全不反映反应到达平衡的速度。在 298 K 下且无火花或催化剂时，断裂强 H–H 与 O=O 键需要极高的活化能 E_a，使得有效碰撞频率几乎为零，反应处于动力学受阻状态（极其缓慢）。\n【干扰项排查】\n- B 错：题干明确给出正反应 2 H₂ + O₂ ⇌ 2 H₂O 的 Kp ≈ 10⁸⁰，逆反应的 Kp 应为 10⁻⁸⁰。\n- C 错：体系远未达到平衡，只是速率太慢导致数天内观察不到变化，并非平衡态以反应物为主。\n- D 错：惰性气体既不能改变 Kp 也不能降低活化能来引发反应。"
    },
    {
      "term": "Estimating Equilibrium Composition When K ≪ 1",
      "translation": "极小 K 值下的平衡浓度数量级估算",
      "skill": "5.B",
      "rule": "K ≪ 1 时反应物消耗可忽略（≈ 初始浓度），微量产物浓度可一步估算",
      "stem": "At 298 K, the reaction N₂(g) + O₂(g) ⇌ 2 NO(g) has Kc = 4.0 × 10⁻³¹. A closed rigid container at 298 K initially holds [N₂] = 1.0 M, [O₂] = 1.0 M, and [NO] = 0.0 M. Which description best represents the concentrations in the container once equilibrium is reached at 298 K?",
      "clue": "Kc = 4.0 × 10⁻³¹",
      "coach": "Kc 小到 10⁻³¹ 级别！这意味着反应向右进行的程度微乎其微：[N₂] 和 [O₂] 几乎还停留在 1.0 M，直接令 [NO]² / (1.0 × 1.0) ≈ 4.0 × 10⁻³¹ 估算 [NO]！",
      "options": [
        "[N₂] ≈ 0 M, [O₂] ≈ 0 M, and [NO] ≈ 2.0 M",
        "[N₂] ≈ 1.0 M, [O₂] ≈ 1.0 M, and [NO] ≈ 6.3 × 10⁻¹⁶ M",
        "[N₂] ≈ 0.50 M, [O₂] ≈ 0.50 M, and [NO] ≈ 1.0 M",
        "[N₂] ≈ 1.0 M, [O₂] ≈ 1.0 M, and [NO] = 0.0 M exactly"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n由于 Kc = 4.0 × 10⁻³¹ ≪ 1，反应极其强烈地偏向反应物一侧。设 N₂ 与 O₂ 各消耗极微量 x，则平衡时 [N₂] = 1.0 − x ≈ 1.0 M，[O₂] = 1.0 − x ≈ 1.0 M，[NO] = 2x。\n代入 Kc = [NO]² / ([N₂][O₂]) ≈ [NO]² / (1.0 × 1.0) = 4.0 × 10⁻³¹ ⇒ [NO] = √(4.0 × 10⁻³¹) = √(40 × 10⁻³²) ≈ 6.3 × 10⁻¹⁶ M。\n【干扰项排查】\n- A 错：描述的是 K ≫ 1（反应进行到底）的情形，与 Kc ≪ 1 完全相反。\n- C 错：对应 Kc ≈ 4（中等程度反应）的情形。\n- D 错：可逆平衡态中只要反应物非零，产物浓度绝不会严格等于 0，否则 Qc = 0 ≠ Kc。"
    }
  ],
  "chemistry:7.6": [
    {
      "term": "Reversing and Halving an Equilibrium Equation",
      "translation": "方程式反向且系数减半时的 Kp 变换",
      "skill": "5.F",
      "rule": "反向且乘 1/2 → K_new = 1 / √K（先改写为偶数次幂再开方更不易错）",
      "stem": "At a certain temperature, the reaction 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) has an equilibrium constant Kp = 2.5 × 10³. At the same temperature, what is the value of Kp for the reaction SO₃(g) ⇌ SO₂(g) + 1/2 O₂(g)?",
      "clue": "SO₃(g) ⇌ SO₂(g) + 1/2 O₂(g)",
      "coach": "先对比两个方程式做了哪两步操作：① 方向颠倒了（反向 → 取倒数）；② 所有系数都除以 2（× 1/2 → 开平方根）。把 2.5 × 10³ 写成 2500，开平方是多少？",
      "options": [
        "−1.25 × 10³",
        "5.0 × 10¹",
        "4.0 × 10⁻⁴",
        "2.0 × 10⁻²"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n对比目标式 SO₃(g) ⇌ SO₂(g) + 1/2 O₂(g) 与原式 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)，经历了两步操作：① 反向（取倒数 1/Kp）；② 系数同乘 1/2（取 1/2 次幂即开平方）。\n因此 Kp′ = (1 / Kp)^(1/2) = 1 / √(2.5 × 10³) = 1 / √2500 = 1 / 50 = 0.020 = 2.0 × 10⁻²。\n【干扰项排查】\n- A 错：典型盖斯定律 ΔH 混淆陷阱——把反向误写成负号、把减半误写成除以 2（平衡常数永远大于 0）。\n- B 错：只做了开平方 √2500 = 50，忘记反向取倒数。\n- C 错：只做了反向取倒数 1/2500 = 4.0 × 10⁻⁴，忘记系数减半需开平方。"
    },
    {
      "term": "Combining Multistep Equilibria with Scaling and Reversal",
      "translation": "含倍乘与反向的多步平衡组合计算",
      "skill": "5.F",
      "rule": "变形各步同步取幂/取倒，方程相加消去 O₂(g) 后将各 K 相乘",
      "stem": "Using the two equilibrium constants given in the table above at 1000 K, what is the value of the equilibrium constant Kp at 1000 K for the overall reaction C(s) + 2 H₂O(g) ⇌ CO₂(g) + 2 H₂(g)?",
      "clue": "C(s) + 2 H₂O(g) ⇌ CO₂(g) + 2 H₂(g)",
      "table": {
        "columns": [
          "Reaction",
          "Kp at 1000 K"
        ],
        "rows": [
          [
            "(1) H₂(g) + 1/2 O₂(g) ⇌ H₂O(g)",
            "K₁ = 4.0 × 10²"
          ],
          [
            "(2) C(s) + O₂(g) ⇌ CO₂(g)",
            "K₂ = 8.0 × 10³"
          ]
        ]
      },
      "coach": "观察目标方程式：2 H₂O(g) 在左侧、2 H₂(g) 在右侧，说明反应 (1) 需要同时反向并乘以 2！反应 (2) 保持不变，验证 O₂(g) 恰好消去后再把变换后的两步 K 相乘。",
      "options": [
        "1.0 × 10¹",
        "5.0 × 10⁻²",
        "2.0 × 10¹",
        "1.3 × 10⁹"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 对反应 (1) 反向并乘以 2：\n2 H₂O(g) ⇌ 2 H₂(g) + O₂(g)，对应的 K₁′ = 1 / (K₁)² = 1 / (4.0 × 10²)² = 1 / (1.6 × 10⁵) = 6.25 × 10⁻⁶。\n2. 反应 (2) 保持不变：\nC(s) + O₂(g) ⇌ CO₂(g)，K₂ = 8.0 × 10³。\n3. 两式相加，左右两侧的 O₂(g) 恰好抵消，得到目标式 C(s) + 2 H₂O(g) ⇌ CO₂(g) + 2 H₂(g)。\n4. 计算总平衡常数：\nK_overall = K₁′ × K₂ = (8.0 × 10³) / (1.6 × 10⁵) = 0.050 = 5.0 × 10⁻²。\n【干扰项排查】\n- A 错：倍乘反应 (1) 时把 K₁² 错写成了 2 K₁，算成 8000 / 800 = 10。\n- C 错：忘记把反应 (1) 乘以 2，只算了 K₂ / K₁ = 8000 / 400 = 20。\n- D 错：忘记将反应 (1) 反向，错算成了 K₂ × K₁² = (8.0 × 10³)(1.6 × 10⁵) = 1.28 × 10⁹ ≈ 1.3 × 10⁹。"
    },
    {
      "term": "Algebraic Proof of K(overall) = K₁ × K₂",
      "translation": "多步电离平衡总常数相乘的代数证明",
      "skill": "5.A",
      "rule": "两步平衡表达式相乘时，中间产物 HCO₃⁻ 在分子与分母精准对消",
      "stem": "Carbonic acid ionizes in water in two sequential reversible steps: Step 1: H₂CO₃(aq) ⇌ H⁺(aq) + HCO₃⁻(aq) (equilibrium constant K₁); Step 2: HCO₃⁻(aq) ⇌ H⁺(aq) + CO₃²⁻(aq) (equilibrium constant K₂). Which mathematical relationship correctly gives the overall equilibrium constant K(overall) for the reaction H₂CO₃(aq) ⇌ 2 H⁺(aq) + CO₃²⁻(aq), and why?",
      "clue": "H₂CO₃(aq) ⇌ 2 H⁺(aq) + CO₃²⁻(aq)",
      "coach": "分别把 K₁ 与 K₂ 的浓度分式写出来，看看需要把这两个分式“相加”还是“相乘”，才能让中间产物 [HCO₃⁻] 恰好消去并产生 [H⁺]²？",
      "options": [
        "K(overall) = K₁ × K₂, because multiplying the two mass-action expressions cancels [HCO₃⁻] from the numerator of K₁ and the denominator of K₂, yielding [H⁺]²[CO₃²⁻] / [H₂CO₃].",
        "K(overall) = K₁ + K₂, because adding chemical equations always corresponds to adding their equilibrium constants.",
        "K(overall) = K₁ / K₂, because HCO₃⁻ appears on opposite sides of the two steps and must be divided out.",
        "K(overall) = (K₁ × K₂)², because two moles of H⁺(aq) appear on the product side of the overall equation."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n写出两步的平衡常数表达式：K₁ = [H⁺][HCO₃⁻] / [H₂CO₃]，K₂ = [H⁺][CO₃²⁻] / [HCO₃⁻]。\n将两式相乘：K₁ × K₂ = ([H⁺][HCO₃⁻] / [H₂CO₃]) × ([H⁺][CO₃²⁻] / [HCO₃⁻]) = [H⁺]²[CO₃²⁻] / [H₂CO₃] = K(overall)。分子与分母中的中间物种 [HCO₃⁻] 正好约去，同时两个 [H⁺] 相乘自然得到 [H⁺]²。\n【干扰项排查】\n- B 错：将两步 ΔH 相加的规则错误套用于平衡常数 K，分式相加无法消去 [HCO₃⁻]。\n- C 错：两式相除不仅消不掉 [HCO₃⁻]，反而会得到 [HCO₃⁻]² 且把 [H⁺] 约掉。\n- D 错：两个 [H⁺] 因子分别来自 K₁ 和 K₂，直接相乘就已经得到 [H⁺]²，再平方会变成 [H⁺]⁴。"
    }
  ],
  "chemistry:7.7": [
    {
      "term": "Perfect-Square ICE Table Solution",
      "translation": "利用完全平方式开方求解平衡浓度",
      "skill": "5.F",
      "rule": "(2x)² / (0.50 − x)² = 64.0 → 两边开方得 2x / (0.50 − x) = 8.0，最后勿忘 [HI] = 2x",
      "stem": "For the reaction H₂(g) + I₂(g) ⇌ 2 HI(g), Kc = 64.0 at 700 K. A closed rigid container at 700 K initially contains [H₂] = 0.50 M, [I₂] = 0.50 M, and [HI] = 0.00 M. What is the equilibrium concentration of HI(g)?",
      "clue": "Kc = 64.0 at 700 K",
      "coach": "Kc = 64.0 恰好是一个完全平方数（8.0²），而且 [H₂]_eq = [I₂]_eq = 0.50 − x！两边直接开平方根变成一次方程，解出 x 后千万记住题目问的是 [HI] = 2x！",
      "options": [
        "0.10 M",
        "0.40 M",
        "0.80 M",
        "0.44 M"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 列 ICE 表：[H₂]_eq = 0.50 − x，[I₂]_eq = 0.50 − x，[HI]_eq = 2x。\n2. 代入 Kc 表达式并利用完全平方式直接开正平方根：\n(2x)² / (0.50 − x)² = 64.0 ⇒ 2x / (0.50 − x) = 8.0。\n3. 解一次方程：2x = 8.0(0.50 − x) = 4.0 − 8.0x ⇒ 10x = 4.0 ⇒ x = 0.40 M。\n4. 求出目标平衡浓度：[HI]_eq = 2x = 2(0.40) = 0.80 M。\n5. 回代验算：[H₂] = [I₂] = 0.10 M，Kc = (0.80)² / (0.10 × 0.10) = 0.64 / 0.010 = 64.0，完全正确！\n【干扰项排查】\n- A 错：0.10 M 是平衡时的 [H₂] 或 [I₂]（0.50 − 0.40），答非所问。\n- B 错：0.40 M 是中间变量 x，忘记乘以系数 2 求 [HI] = 2x。\n- D 错：在变化行把 HI 误写成了 +x 而非 +2x，解 x / (0.50 − x) = 8.0 错得 4.0/9.0 = 0.44 M。"
    },
    {
      "term": "Small-x Approximation with 5% Rule Verification",
      "translation": "小 x 近似法（5% 规则）求解极小 K 平衡浓度",
      "skill": "5.F",
      "rule": "Kc ≪ [N₂O₄]₀ 时令 0.40 − x ≈ 0.40，注意 (2x)² = 4x² 且最终求 [NO₂] = 2x",
      "stem": "At a given temperature, the dissociation N₂O₄(g) ⇌ 2 NO₂(g) has Kc = 4.0 × 10⁻⁵. If a closed container initially holds [N₂O₄] = 0.40 M and [NO₂] = 0.00 M, what is the approximate equilibrium concentration of NO₂(g)?",
      "clue": "Kc = 4.0 × 10⁻⁵",
      "coach": "Kc = 4.0 × 10⁻⁵ 远小于初始浓度 0.40 M（比值 10,000 ≫ 400），放心使用小 x 近似：0.40 − x ≈ 0.40！展开 (2x)² = 4x² 解出 x 后，检验 5% 规则，并记得求 2x！",
      "options": [
        "2.0 × 10⁻³ M",
        "4.0 × 10⁻³ M",
        "8.0 × 10⁻³ M",
        "1.6 × 10⁻⁵ M"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 列 ICE 表：[N₂O₄]_eq = 0.40 − x，[NO₂]_eq = 2x。\n2. 因 Kc = 4.0 × 10⁻⁵ ≪ 0.40，应用小 x 近似 0.40 − x ≈ 0.40：\n(2x)² / 0.40 = 4.0 × 10⁻⁵ ⇒ 4x² = 1.6 × 10⁻⁵ ⇒ x² = 4.0 × 10⁻⁶ ⇒ x = 2.0 × 10⁻³ M。\n3. 5% 规则验证：(2.0 × 10⁻³ / 0.40) × 100% = 0.50% ≤ 5%，近似高度有效（精确二次解为 2x = 3.99 × 10⁻³ ≈ 4.0 × 10⁻³ M）。\n4. 求目标浓度：[NO₂]_eq = 2x = 4.0 × 10⁻³ M。\n【干扰项排查】\n- A 错：2.0 × 10⁻³ M 是 x 的值，忘记乘以 2 得到 [NO₂] = 2x。\n- C 错：将 (2x)² 错写成 x² 解出 x = 4.0 × 10⁻³ 后再乘以 2 得到 8.0 × 10⁻³ M。\n- D 错：算出 4x² = 1.6 × 10⁻⁵ 后忘记除以 4 和开平方。"
    },
    {
      "term": "Solving a Single Unknown Equilibrium Partial Pressure",
      "translation": "由 Kp 与已知平衡分压直接反求未知平衡分压",
      "skill": "5.F",
      "rule": "写出 Kp 表达式移项孤立 P(NOCl)²，逐一核对平方项后开方",
      "stem": "For the equilibrium 2 NO(g) + Cl₂(g) ⇌ 2 NOCl(g) at a fixed temperature, Kp = 2.0 × 10². An equilibrium mixture at this temperature is found to have P(NO) = 0.20 atm and P(Cl₂) = 0.50 atm. What is the equilibrium partial pressure of NOCl(g)?",
      "clue": "equilibrium mixture at this temperature is found to have P(NO) = 0.20 atm and P(Cl₂) = 0.50 atm",
      "coach": "题目直接给出了平衡态的 P(NO) 和 P(Cl₂)，无需列 ICE 表！直接写出 Kp = P(NOCl)² / [P(NO)² · P(Cl₂)]，先算 P(NOCl)²，最后别忘了开平方！",
      "options": [
        "2.0 atm",
        "4.0 atm",
        "4.5 atm",
        "0.50 atm"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n写出压强平衡常数表达式：\nKp = P(NOCl)² / [P(NO)² · P(Cl₂)]。\n将 Kp = 2.0 × 10²、P(NO) = 0.20 atm、P(Cl₂) = 0.50 atm 代入：\nP(NOCl)² = Kp × P(NO)² × P(Cl₂) = (200)(0.20)²(0.50) = (200)(0.040)(0.50) = 4.0。\n取正平方根：P(NOCl) = √4.0 = 2.0 atm。\n【干扰项排查】\n- B 错：算出 P(NOCl)² = 4.0 后忘记开平方根。\n- C 错：忘记将 P(NO) = 0.20 平方，错算成 √(200 × 0.20 × 0.50) = √20 ≈ 4.5 atm。\n- D 错：代数移项错误（误将分母除到左侧或取了倒数 1/2.0）。"
    }
  ],
  "chemistry:7.8": [
    {
      "term": "Calculating Kc from Particulate Counts (Δn = 0)",
      "translation": "由等摩尔反应的平衡微粒数计算 Kc",
      "skill": "3.C",
      "rule": "先核对原子守恒，代入 Kc = [XY]² / ([X₂][Y₂])（切勿漏掉平方！）",
      "stem": "The reversible reaction X₂(g) + Y₂(g) ⇌ 2 XY(g) takes place in a rigid 1.0 L container at constant temperature, where each molecule in the particulate representation corresponds to 0.10 mol. The particle counts initially and at equilibrium are given in the table above. What is the value of Kc for this reaction?",
      "clue": "each molecule in the particulate representation corresponds to 0.10 mol",
      "table": {
        "columns": [
          "Species",
          "Initial Particles",
          "Equilibrium Particles"
        ],
        "rows": [
          [
            "X₂(g)",
            "5",
            "2"
          ],
          [
            "Y₂(g)",
            "5",
            "2"
          ],
          [
            "XY(g)",
            "0",
            "6"
          ]
        ]
      },
      "coach": "先检验原子守恒：平衡态 X 原子 = 2×2 + 6 = 10 个，与初态 5×2 一致！再把平衡微粒数化为浓度（0.20 M、0.20 M、0.60 M）代入 Kc = [XY]² / ([X₂][Y₂])。",
      "options": [
        "0.11",
        "1.5",
        "15",
        "9.0"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 换算平衡摩尔浓度（每微粒 = 0.10 mol，容器体积 = 1.0 L）：\n[X₂]_eq = 0.20 M，[Y₂]_eq = 0.20 M，[XY]_eq = 0.60 M。\n2. 代入平衡常数表达式：\nKc = [XY]² / ([X₂][Y₂]) = (0.60)² / [(0.20)(0.20)] = 0.36 / 0.040 = 9.0。\n（因 Δn = 2 − 2 = 0，直接用微粒数计算 6² / (2 × 2) = 36 / 4 = 9.0 也得到完全相同的结果！）\n【干扰项排查】\n- A 错：分子分母颠倒，错算成 (0.20)(0.20) / (0.60)² = 4 / 36 = 0.11。\n- B 错：用微粒个数直接代入却忘记将 6 平方，错算成 6 / (2 × 2) = 1.5。\n- C 错：用摩尔浓度代入却忘记将 0.60 平方，错算成 0.60 / (0.20 × 0.20) = 15。"
    },
    {
      "term": "Selecting a Valid Equilibrium Particulate Model (Δn ≠ 0)",
      "translation": "结合原子守恒与 Kc 甄别合法的平衡微粒模型",
      "skill": "3.B",
      "rule": "两关必过：① 原子总数严格等于 12 个 A；② 化为浓度后满足 [A]² / [A₂] = 0.40",
      "stem": "A rigid 1.0 L box initially contains 6 molecules of A₂(g) and 0 atoms of A(g), where each particle represents 0.10 mol. The gas establishes the equilibrium A₂(g) ⇌ 2 A(g) with Kc = 0.40 at constant temperature. Which equilibrium particulate composition correctly obeys both conservation of atoms and the value of Kc?",
      "clue": "obeys both conservation of atoms and the value of Kc",
      "coach": "先算初始 A 原子总数：6 个 A₂ = 12 个 A 原子！逐个选项先筛掉原子数不是 12 的，再对剩下的选项因为 Δn ≠ 0 先乘以 0.10 M 化为浓度，逐一验算 [A]² / [A₂] 是否等于 0.40。",
      "options": [
        "4 molecules of A₂ and 2 atoms of A",
        "4 molecules of A₂ and 4 atoms of A",
        "2 molecules of A₂ and 8 atoms of A",
        "5 molecules of A₂ and 2 atoms of A"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 原子守恒检验（初态 6 个 A₂ = 12 个 A 原子）：4 个 A₂ + 4 个 A 共含 4(2) + 4(1) = 12 个 A 原子，守恒！\n2. 平衡常数检验（每粒 = 0.10 M）：[A₂] = 0.40 M，[A] = 0.40 M。\n代入 Kc = [A]² / [A₂] = (0.40)² / 0.40 = 0.16 / 0.40 = 0.40，与题干给定 Kc 严丝合缝！\n【干扰项排查】\n- A 错：4 个 A₂ + 2 个 A 仅有 10 个 A 原子，违背原子守恒定律（虽然若误用浓度的 0.20/0.40 也不等于 0.40）。\n- C 错：2(2) + 8 = 12 个 A 原子守恒，但 Qc = (0.80)² / 0.20 = 3.2 ≠ 0.40。\n- D 错：5(2) + 2 = 12 个 A 原子守恒，但 Qc = (0.20)² / 0.50 = 0.080 ≠ 0.40。"
    },
    {
      "term": "Identifying a Stress from a Concentration-Time Plot",
      "translation": "由浓度-时间图突变指纹识别外界扰动",
      "skill": "3.C",
      "rule": "单一物种曲线垂直突升 + 同侧另物种缓降、产物缓升 → 恒容注入该物质",
      "stem": "The gas-phase equilibrium CO(g) + Cl₂(g) ⇌ COCl₂(g) is initially at equilibrium in a closed container. On a concentration-versus-time plot at t = t₁, the curve for [CO] jumps abruptly vertically upward while [Cl₂] and [COCl₂] show no immediate vertical jump. Between t₁ and t₂, [CO] and [Cl₂] both gradually decrease while [COCl₂] gradually increases until all three curves become horizontal again. Which disturbance occurred at t = t₁?",
      "clue": "the curve for [CO] jumps abruptly vertically upward while [Cl₂] and [COCl₂] show no immediate vertical jump",
      "coach": "抓住 t₁ 瞬间的图像指纹：只有 [CO] 这一条曲线垂直突升，另外两条在 t₁ 瞬间没有垂直跳变！想想改变浓度、体积、温度、催化剂四种操作分别会产生怎样的瞬间跳变？",
      "options": [
        "Additional CO(g) was injected into the container at constant volume and temperature.",
        "The volume of the container was suddenly decreased at constant temperature.",
        "The temperature of the container was suddenly increased at constant volume.",
        "A solid catalyst was added to the container at constant volume and temperature."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n在 t₁ 瞬间仅 [CO] 垂直向上跳变、而 [Cl₂] 与 [COCl₂] 瞬间数值未变，这唯一对应于恒温恒容下向体系注入了额外的 CO(g)。注入后 Qc < Kc，于是从 t₁ 到 t₂ 体系向右净移动，消耗一部分新增的 CO 与原有的 Cl₂（两条曲线缓缓下降）并生成更多 COCl₂（曲线缓缓上升），最终三者重新变平进入新平衡。\n【干扰项排查】\n- B 错：减小容器体积会使所有三种气体的浓度在 t₁ 瞬间同时按相同倍数垂直向上跳变，而不会只跳升 [CO] 一条。\n- C 错：改变温度在 t₁ 瞬间不会引起任何一条浓度曲线发生垂直跳变，三条曲线都会从原平台平滑转折。\n- D 错：催化剂不会破坏已达平衡的体系，三条浓度曲线会继续保持完全水平不变。"
    }
  ],
  "chemistry:7.9": [
    {
      "term": "Shifting Right AND Increasing Kp",
      "translation": "区分“仅使平衡右移”与“既右移又增大 Kp”",
      "skill": "6.F",
      "rule": "唯有改变温度才会改变 Kp；放热反应（ΔH° < 0）需降温才能右移并增大 Kp",
      "stem": "The industrial synthesis of ammonia is represented by N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), ΔH° = −92 kJ/mol rxn. Which change to an equilibrium mixture of these gases will BOTH shift the equilibrium toward NH₃(g) AND increase the value of Kp?",
      "clue": "BOTH shift the equilibrium toward NH₃(g) AND increase the value of Kp",
      "coach": "抓住关键词“AND increase the value of Kp”！什么外界条件是唯一能改变平衡常数 K 数值的因素？再结合 ΔH° = −92 kJ/mol（放热）确定应该升温还是降温。",
      "options": [
        "Decreasing the volume of the container at constant temperature",
        "Adding additional N₂(g) to the container at constant volume and temperature",
        "Decreasing the temperature of the container",
        "Adding an iron catalyst at constant temperature"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n平衡常数 Kp 的数值仅取决于温度。该反应 ΔH° = −92 kJ/mol rxn < 0 为放热反应（可将 Heat 写在生成物右侧）。降低温度时，平衡向右（放热方向）移动以补充热量，生成更多 NH₃(g)，同时 Kp 的数值增大。\n【干扰项排查】\n- A 错：减小体积确实向右（4 mol 气体 → 2 mol 气体）移动，但恒温下 Kp 不变。\n- B 错：加入 N₂(g) 确实使平衡右移，但恒温下 Kp 不变。\n- D 错：铁催化剂只加快正逆反应速率，既不使平衡移动也不改变 Kp。"
    },
    {
      "term": "Eliminating Zero-Shift Traps in Heterogeneous Equilibrium",
      "translation": "多相吸热平衡中识别“三大零移动陷阱”",
      "skill": "6.F",
      "rule": "加纯固体、恒容加惰气、加催化剂均不移动；吸热反应需升温才能右移",
      "stem": "Calcium carbonate decomposes endothermically in a rigid, sealed container according to CaCO₃(s) ⇌ CaO(s) + CO₂(g), ΔH° = +178 kJ/mol rxn. At equilibrium, both solid CaCO₃(s) and solid CaO(s) are present. Which change will cause an INCREASE in the equilibrium mass of CaO(s)?",
      "clue": "INCREASE in the equilibrium mass of CaO(s)",
      "coach": "逐一用“三不动陷阱”排雷：多加固体 CaCO₃(s)、恒容充入惰性气体 Ar(g)、加催化剂这三个操作会不会改变 P_CO₂ 或 Kp？最后再看吸热反应（ΔH° > 0）升温往哪移。",
      "options": [
        "Adding more solid CaCO₃(s) to the container at constant temperature",
        "Injecting Ar(g) into the rigid container at constant temperature and volume",
        "Adding a solid catalyst to the container at constant temperature",
        "Increasing the temperature of the container"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n该分解反应 ΔH° = +178 kJ/mol rxn > 0 为吸热反应（热量可视作反应物在左侧）。升高温度使平衡向吸热方向（向右）移动，同时 Kp = P(CO₂) 增大，促使更多 CaCO₃(s) 分解生成 CaO(s) 与 CO₂(g)，故 CaO(s) 的平衡质量增加。\n【干扰项排查】\n- A 错：CaCO₃(s) 为纯固体，不出现在 Kp = P(CO₂) 中；只要容器中已有固体存在，继续添加固体不改变 Q 或 K，无平衡移动。\n- B 错：在刚性恒容容器中注入惰性气体 Ar(g) 虽增大总压，但不改变 P(CO₂)（Qp = P(CO₂) 仍等于 Kp），平衡不移动。\n- C 错：催化剂只加快到达平衡的速率，不改变平衡位置及 CaO(s) 平衡质量。"
    },
    {
      "term": "Volume Compression of a Gaseous Equilibrium",
      "translation": "恒温压缩体积对气体摩尔数与 Kp 的影响",
      "skill": "6.F",
      "rule": "恒温压缩体积 → 向气体总摩尔数更少的一侧移动，且 Kp 保持不变",
      "stem": "An equilibrium mixture of brown NO₂(g) and colorless N₂O₄(g) is held in a gas-tight syringe at 298 K according to 2 NO₂(g) ⇌ N₂O₄(g), ΔH° = −57 kJ/mol rxn. The plunger is rapidly pushed inward to reduce the volume by half, and the temperature is held constant at 298 K. Once equilibrium is re-established, how do the moles of NO₂(g) and the value of Kp compare with their values before compression?",
      "clue": "reduce the volume by half, and the temperature is held constant at 298 K",
      "coach": "分两部分检查：① 左侧 2 mol 气体、右侧 1 mol 气体，压缩体积向哪边移动？因此 NO₂ 的“摩尔数”怎么变？② 温度始终保持 298 K，Kp 怎么变？",
      "options": [
        "Moles of NO₂(g) decrease; Kp increases.",
        "Moles of NO₂(g) decrease; Kp remains unchanged.",
        "Moles of NO₂(g) increase; Kp remains unchanged.",
        "Moles of NO₂(g) remain unchanged; Kp decreases."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 方向与摩尔数：方程左侧为 2 mol 气体，右侧为 1 mol 气体。体积减半使压强增大，按勒夏特列原理平衡向气体摩尔数较少的一侧（向右）移动，部分 NO₂(g) 转化为 N₂O₄(g)，因此平衡时 NO₂(g) 的摩尔数减少（注：其浓度虽高于原平衡，但总摩尔数确确实实减少了）。\n2. Kp 变化：由于温度恒定在 298 K，平衡常数 Kp 严格保持不变。\n【干扰项排查】\n- A 错：典型高频误区——看到平衡右移就误以为 Kp 增大；恒温下 Kp 不变。\n- C 错：压缩体积应偏向气体少的一侧（右侧），消耗而非生成 NO₂(g)。\n- D 错：因两侧气体摩尔数不等（2 ≠ 1），压缩必然引起移动，且恒温下 Kp 不会减小。"
    }
  ],
  "chemistry:7.10": [
    {
      "term": "Q vs. K Analysis of Aqueous Dilution",
      "translation": "用 Qc 与 Kc 定量剖析水溶液加水稀释效应",
      "skill": "6.E",
      "rule": "体积加倍 → 所有 [aq] 减半 → 代入 Qc = (c/2) / [(c/2)(c/2)] = 2 Kc > Kc → 左移",
      "stem": "An aqueous equilibrium is established according to Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq). Distilled water is added at constant temperature until the total solution volume is doubled. Immediately after dilution (before any net reaction occurs), how does Qc compare with Kc, and in which direction will the equilibrium shift?",
      "clue": "total solution volume is doubled",
      "coach": "别被“水不在 Kc 里”迷惑！体积加倍后，溶液中三种水合离子的摩尔浓度瞬间全变成原来的 1/2。把 1/2 分别代入分子和分母算一算 Qc 是 Kc 的几倍！",
      "options": [
        "Qc = 2 Kc > Kc; the reaction shifts left (toward reactants) to re-establish equilibrium.",
        "Qc = (1/2) Kc < Kc; the reaction shifts right (toward products) to re-establish equilibrium.",
        "Qc = Kc; no shift occurs because pure liquid water does not appear in the Kc expression.",
        "Qc = 4 Kc > Kc; the reaction shifts left while Kc decreases by half."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n稀释前处于平衡态，[FeSCN²⁺]_eq / ([Fe³⁺]_eq [SCN⁻]_eq) = Kc。\n加蒸馏水使总体积翻倍的瞬间，三种溶质浓度同时减半为原平衡值的一半：\nQc = (1/2 [FeSCN²⁺]_eq) / [(1/2 [Fe³⁺]_eq)(1/2 [SCN⁻]_eq)] = (1/2) / (1/4) · Kc = 2 Kc。\n由于恒温下 Kc 不变且 Qc = 2 Kc > Kc，体系向逆方向（向左，离子总数较多一侧）净移动以消耗部分 FeSCN²⁺、重新建立 Qc = Kc。\n【干扰项排查】\n- B 错：把分子分母中的 1/2 因子约反了，误算成 (1/2) Kc。\n- C 错：最经典稀释误区！H₂O(l) 虽不写入 Kc，但加纯水改变了所有溶质的摩尔浓度（M = mol / V）。\n- D 错：不仅系数算错成 4 Kc，还错误认为稀释会改变恒温下的 Kc。"
    },
    {
      "term": "Qp vs. Kp Analysis of Gas Compression",
      "translation": "气体压缩时 Qp 与 Kp 的代数比值推理",
      "skill": "6.D",
      "rule": "体积减半 → 每种气体分压加倍 → Qp = (2P)(2P)/(2P) = 2 Kp > Kp → 左移且 Kp 不变",
      "stem": "The gas-phase system PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) is at equilibrium in a piston-cylinder apparatus at constant temperature. The piston is pushed inward to cut the volume in half while temperature remains constant. Immediately after compression (before any net shift occurs), what is the relationship between Qp and Kp, and how does the system respond?",
      "clue": "cut the volume in half while temperature remains constant",
      "coach": "体积减半且温度恒定，依据玻意耳定律，三种气体的分压瞬间全都乘以 2！代入 Qp = (P_PCl₃)(P_Cl₂) / P_PCl₅ 看看乘数怎么约分。",
      "options": [
        "Qp = (1/2) Kp < Kp; the system shifts right to form more PCl₃(g) and Cl₂(g).",
        "Qp = 4 Kp > Kp; the system shifts left and Kp increases.",
        "Qp = 2 Kp > Kp; the system shifts left to form more PCl₅(g), while Kp remains unchanged.",
        "Qp = Kp; no net shift occurs because all partial pressures doubled equally."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n恒温下体积减半，每个气体组分的分压瞬间加倍（P′ = 2P_eq）。\n代入反应商表达式：\nQp = (2 P_PCl₃)(2 P_Cl₂) / (2 P_PCl₅) = (4 / 2) · [(P_PCl₃)(P_Cl₂) / P_PCl₅] = 2 Kp。\n因为温度恒定，Kp 不变；此时 Qp = 2 Kp > Kp，体系必须向逆方向（向左）净移动，将部分 PCl₃(g) 和 Cl₂(g) 重新结合为 PCl₅(g) 直至 Qp = Kp。\n【干扰项排查】\n- A 错：分子分母倒置，误得出 Qp = (1/2) Kp。\n- B 错：忘记分母 P_PCl₅ 也加倍（误把系数算成 4），且恒温下 Kp 不变。\n- D 错：只有当 Δn_gas = 0 时分子分母的 2 倍因子才会完全约去；此处 Δn_gas = 2 − 1 = +1 ≠ 0。"
    },
    {
      "term": "Qc vs. Kc Justification of a Temperature Change",
      "translation": "恒容升温瞬间 Qc 与新 Kc 的精准对比论证",
      "skill": "6.D",
      "rule": "恒容升温瞬间浓度不变 → Qc 暂等于旧 Kc；吸热反应新 Kc 更大 → Qc < Kc,new → 右移",
      "stem": "The endothermic reaction N₂O₄(g) ⇌ 2 NO₂(g) (ΔH° = +57 kJ/mol rxn) is at equilibrium in a rigid closed container at 298 K, where Kc = 6.1 × 10⁻³. The rigid container is then heated to 350 K, where Kc = 0.14. Immediately upon reaching 350 K (before any net reaction occurs), how do Qc and Kc compare, and how does the system respond?",
      "clue": "rigid container is then heated to 350 K, where Kc = 0.14",
      "coach": "在刚性恒容容器中加热瞬间（还没来得及发生净反应），分子摩尔数和容器体积都还没变，所以此时的浓度比 Qc 等于多少？拿它跟 350 K 下的新 Kc = 0.14 比较！",
      "options": [
        "Qc instantaneously rises to 0.14 = Kc, so the system remains at equilibrium with no change in concentrations.",
        "Qc = 0.14 > 6.1 × 10⁻³, so the reaction shifts left to form more N₂O₄(g).",
        "Qc instantaneously drops below 6.1 × 10⁻³, so the reaction shifts left to reach the new equilibrium.",
        "Qc is still 6.1 × 10⁻³, which is less than the new Kc = 0.14, so the reaction shifts right to produce more NO₂(g) until Qc = 0.14."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n在刚性恒容容器中迅速升温至 350 K 的瞬间，各气体的摩尔数 n 与容器体积 V 尚未改变，因此摩尔浓度 [N₂O₄] 与 [NO₂] 保持在 298 K 时的平衡值，此时 Qc 仍然等于旧平衡常数 6.1 × 10⁻³。但在 350 K 下，吸热反应的平衡常数已增大为 Kc = 0.14。由于 Qc (6.1 × 10⁻³) < Kc (0.14)，体系必然向正反应方向（向右）净移动，分解更多 N₂O₄(g) 生成 NO₂(g)，直至 Qc 升至 0.14。\n【干扰项排查】\n- A 错：升温本身不会瞬间改变分子数与浓度，Qc 必须通过净正向化学反应才能逐步增至 0.14。\n- B 错：把 Qc 和新 Kc 两个数值张冠李戴了。\n- C 错：恒容下各物种浓度未变，Qc 不会突然跌破 6.1 × 10⁻³，且移动方向应为向右而非向左。"
    }
  ],
  "chemistry:7.11": [
    {
      "term": "Calculating Molar Solubility of a 1:2 Salt",
      "translation": "由 Ksp 计算 1:2 型难溶盐的摩尔溶解度",
      "skill": "5.F",
      "rule": "PbF₂(s) ⇌ Pb²⁺ + 2 F⁻ → Ksp = (s)(2s)² = 4s³ → 先除以 4 再开立方",
      "stem": "Lead(II) fluoride, PbF₂(s), dissolves in pure water according to PbF₂(s) ⇌ Pb²⁺(aq) + 2 F⁻(aq), with Ksp = 3.2 × 10⁻⁸ at 25°C. What is the molar solubility of PbF₂(s) in pure water at 25°C?",
      "clue": "PbF₂(s) ⇌ Pb²⁺(aq) + 2 F⁻(aq), with Ksp = 3.2 × 10⁻⁸",
      "coach": "设 PbF₂ 的摩尔溶解度为 s，则 [Pb²⁺] = s 且 [F⁻] = 2s。代入 Ksp = [Pb²⁺][F⁻]² 时别漏掉把 2 平方——先除以 4 得 8.0 × 10⁻⁹，再开立方根！",
      "options": [
        "1.8 × 10⁻⁴ M",
        "2.0 × 10⁻³ M",
        "3.2 × 10⁻³ M",
        "4.0 × 10⁻³ M"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n设 PbF₂ 在纯水中的摩尔溶解度为 s (mol/L)，则饱和溶液中 [Pb²⁺] = s，[F⁻] = 2s。\n代入溶度积表达式：\nKsp = [Pb²⁺][F⁻]² = (s)(2s)² = 4s³ = 3.2 × 10⁻⁸。\n两边除以 4：s³ = 8.0 × 10⁻⁹。\n开立方根：s = (8.0 × 10⁻⁹)^(1/3) = 2.0 × 10⁻³ M。\n【干扰项排查】\n- A 错：错用 1:1 盐公式 s = √Ksp = √(3.2 × 10⁻⁸) = 1.8 × 10⁻⁴ M。\n- C 错：忘记把 [F⁻] = 2s 中的 2 平方（错列 s³ = 3.2 × 10⁻⁸），开立方错得 3.2 × 10⁻³ M。\n- D 错：4.0 × 10⁻³ M 是饱和溶液中的 [F⁻] = 2s，而非 PbF₂ 的摩尔溶解度 s。"
    },
    {
      "term": "Comparing Molar Solubility Across Different Stoichiometries",
      "translation": "跨离子配比比较四种银盐的摩尔溶解度",
      "skill": "5.F",
      "rule": "绝不可跨型直接比 Ksp！Ag₂CrO₄ 为 2:1 型（4s³），必须分别算出 s 再排序",
      "stem": "The Ksp values of four slightly soluble silver salts at 25°C are listed in the table above. Based on these values, which salt has the GREATEST molar solubility in pure water at 25°C?",
      "clue": "GREATEST molar solubility in pure water at 25°C",
      "table": {
        "columns": [
          "Salt",
          "Ksp at 25°C"
        ],
        "rows": [
          [
            "AgCl(s)",
            "1.8 × 10⁻¹⁰"
          ],
          [
            "AgBr(s)",
            "5.0 × 10⁻¹³"
          ],
          [
            "AgI(s)",
            "8.5 × 10⁻¹⁷"
          ],
          [
            "Ag₂CrO₄(s)",
            "1.1 × 10⁻¹²"
          ]
        ]
      },
      "coach": "警惕 AP 头号经典陷阱！AgCl、AgBr、AgI 都是 1:1 型（s = √Ksp），但 Ag₂CrO₄ 是 2:1 型（4s³ = Ksp）！务必分别把 AgCl 与 Ag₂CrO₄ 的 s 算出来比较！",
      "options": [
        "AgCl(s), because it has the largest Ksp value in the table.",
        "AgBr(s), because its Ksp lies closest to the average value.",
        "AgI(s), because it has the smallest Ksp value in the table.",
        "Ag₂CrO₄(s), because 4s³ = 1.1 × 10⁻¹² gives a larger s than s² = 1.8 × 10⁻¹⁰."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n分别计算各盐在纯水中的摩尔溶解度 s：\n- AgCl (1:1 型)：s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M\n- AgBr (1:1 型)：s = √(5.0 × 10⁻¹³) = 7.1 × 10⁻⁷ M\n- AgI (1:1 型)：s = √(8.5 × 10⁻¹⁷) = 9.2 × 10⁻⁹ M\n- Ag₂CrO₄ (2:1 型，Ksp = 4s³)：s = (1.1 × 10⁻¹² / 4)^(1/3) = (2.75 × 10⁻¹³)^(1/3) = 6.5 × 10⁻⁵ M（最大！）。\n尽管 Ag₂CrO₄ 的 Ksp 比 AgCl 小了约 160 倍，但因它是三离子盐（4s³），开立方根后其摩尔溶解度反而约是 AgCl 的 5 倍。\n【干扰项排查】\n- A 错：跨化学计量类型直接比较 Ksp 大小的典型错误。\n- B 错：AgBr 与 AgCl 同为 1:1 型，Ksp 更小故溶解度必然远小于 AgCl。\n- C 错：AgI 的 Ksp 最小，溶解度最低（9.2 × 10⁻⁹ M）。"
    },
    {
      "term": "Predicting Precipitation After Mixing Equal Volumes",
      "translation": "两溶液等体积混合后的稀释与 Qsp 沉淀判据",
      "skill": "5.F",
      "rule": "等体积混合 → 离子浓度瞬间减半 → 再代入 Qsp = [Pb²⁺][I⁻]² 与 Ksp 对比",
      "stem": "A student mixes 50.0 mL of 2.0 × 10⁻³ M Pb(NO₃)₂(aq) with 50.0 mL of 4.0 × 10⁻³ M NaI(aq) at 25°C. Given that Ksp = 9.8 × 10⁻⁹ for PbI₂(s) at 25°C, will a precipitate of PbI₂(s) form, and why?",
      "clue": "mixes 50.0 mL of 2.0 × 10⁻³ M Pb(NO₃)₂(aq) with 50.0 mL of 4.0 × 10⁻³ M NaI(aq)",
      "coach": "50.0 mL + 50.0 mL = 100.0 mL！混合后总体积翻了一倍，所以 [Pb²⁺] 和 [I⁻] 瞬间都要先除以 2！再用稀释后的浓度算 Qsp = [Pb²⁺][I⁻]² 与 9.8 × 10⁻⁹ 比较。",
      "options": [
        "Yes, because Qsp = 3.2 × 10⁻⁸ > Ksp.",
        "Yes, because Qsp = 4.0 × 10⁻⁹ > Ksp.",
        "No, because after dilution to 100.0 mL, Qsp = 4.0 × 10⁻⁹ < Ksp.",
        "No, because after dilution to 100.0 mL, Qsp = 2.0 × 10⁻⁶ < Ksp."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 先计算混合至总体积 V_total = 50.0 + 50.0 = 100.0 mL 后的初始离子浓度：\n[Pb²⁺]₀ = (2.0 × 10⁻³ M)(50.0 / 100.0) = 1.0 × 10⁻³ M；\n[I⁻]₀ = (4.0 × 10⁻³ M)(50.0 / 100.0) = 2.0 × 10⁻³ M。\n2. 计算离子积 Qsp：\nQsp = [Pb²⁺][I⁻]² = (1.0 × 10⁻³)(2.0 × 10⁻³)² = (1.0 × 10⁻³)(4.0 × 10⁻⁶) = 4.0 × 10⁻⁹。\n3. 比较大小：Qsp = 4.0 × 10⁻⁹ < Ksp = 9.8 × 10⁻⁹，溶液尚未饱和，不会生成 PbI₂(s) 沉淀。\n【干扰项排查】\n- A 错：忘记混合稀释！直接用混合前浓度算成 (2.0 × 10⁻³)(4.0 × 10⁻³)² = 3.2 × 10⁻⁸，整整偏大 8 倍导致误判产生沉淀。\n- B 错：Qsp = 4.0 × 10⁻⁹ 计算正确，但比大小出错（4.0 × 10⁻⁹ 小于而非大于 9.8 × 10⁻⁹）。\n- D 错：漏掉了 [I⁻] 的平方（算成 1.0 × 10⁻³ × 2.0 × 10⁻³ = 2.0 × 10⁻⁶），且 2.0 × 10⁻⁶ 实际大于 9.8 × 10⁻⁹。"
    }
  ],
  "chemistry:7.12": [
    {
      "term": "Molar Solubility of a 1:2 Salt in a Common-Ion Solution",
      "translation": "计算 1:2 型盐在同离子溶液中的摩尔溶解度",
      "skill": "5.F",
      "rule": "0.10 M NaF 提供 [F⁻] ≈ 0.10 M（切勿翻倍！）→ Ksp = (s)(0.10)² → s = Ksp / 0.010",
      "stem": "What is the molar solubility of CaF₂(s) (Ksp = 4.0 × 10⁻¹¹) in a 0.10 M NaF(aq) solution at 25°C?",
      "clue": "CaF₂(s) (Ksp = 4.0 × 10⁻¹¹) in a 0.10 M NaF(aq) solution",
      "coach": "先写 CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)。0.10 M NaF 完全电离，提供多少浓度的 F⁻？（千万别因为 CaF₂ 有下标 2 就把 0.10 乘以 2！）再代入 Ksp = [Ca²⁺][F⁻]² 求解。",
      "options": [
        "2.2 × 10⁻⁴ M",
        "4.0 × 10⁻¹⁰ M",
        "1.0 × 10⁻⁹ M",
        "4.0 × 10⁻⁹ M"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n溶解平衡：CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)。\n1. 列 ICE 表（0.10 M NaF 提供初始 [F⁻]₀ = 0.10 M）：\n- [Ca²⁺]_eq = s\n- [F⁻]_eq = 0.10 + 2s ≈ 0.10 M（因 Ksp 极小，2s ≪ 0.10）\n2. 代入 Ksp 表达式：\n4.0 × 10⁻¹¹ = [Ca²⁺][F⁻]² ≈ (s)(0.10)² = 0.010 s\n⇒ s = (4.0 × 10⁻¹¹) / 0.010 = 4.0 × 10⁻⁹ M。\n3. 5% 检验：2s / 0.10 = 8.0 × 10⁻⁸ = 8.0 × 10⁻⁶% ≪ 5%，近似完全精准。\n【干扰项排查】\n- A 错：2.2 × 10⁻⁴ M 是 CaF₂ 在纯水中的溶解度（(4.0 × 10⁻¹¹ / 4)^(1/3)），完全忽略了 0.10 M NaF 的同离子效应。\n- B 错：忘记将 [F⁻] = 0.10 平方，错算成 4.0 × 10⁻¹¹ / 0.10 = 4.0 × 10⁻¹⁰ M。\n- C 错：AP 头号陷阱！受 CaF₂ 下标 2 误导把 [F⁻] 错翻倍成 0.20 M，算成 4.0 × 10⁻¹¹ / (0.20)² = 1.0 × 10⁻⁹ M。"
    },
    {
      "term": "Qualitative Ranking of Solubility Across Solutions",
      "translation": "比较难溶盐在不同电解质溶液中的溶解度最低项",
      "skill": "6.F",
      "rule": "同离子浓度越高，溶解度越低；仅含旁观离子的溶液不产生同离子抑制",
      "stem": "Equal samples of solid BaSO₄(s) (Ksp = 1.1 × 10⁻¹⁰) are added to four separate beakers containing equal volumes of different aqueous solutions at 25°C. In which solution will BaSO₄(s) have the LOWEST molar solubility?",
      "clue": "LOWEST molar solubility",
      "coach": "BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq)。逐一拆开四个选项中的可溶盐，找出哪些含有同离子（Ba²⁺ 或 SO₄²⁻），并比较同离子的初始摩尔浓度谁最大！",
      "options": [
        "Pure water",
        "0.10 M NaNO₃(aq)",
        "0.20 M BaCl₂(aq)",
        "0.10 M Na₂SO₄(aq)"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n对于 BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq)，任何提供 Ba²⁺ 或 SO₄²⁻ 的溶液都会产生同离子效应，且同离子初始浓度越高，平衡向左抑制越强，摩尔溶解度 s 越低：\n- 纯水：无同离子，s = √(1.1 × 10⁻¹⁰) = 1.0 × 10⁻⁵ M。\n- 0.10 M NaNO₃(aq)：仅含旁观离子 Na⁺ 与 NO₃⁻，无同离子效应，s ≈ 1.0 × 10⁻⁵ M。\n- 0.10 M Na₂SO₄(aq)：提供 [SO₄²⁻] = 0.10 M，s ≈ 1.1 × 10⁻¹⁰ / 0.10 = 1.1 × 10⁻⁹ M。\n- 0.20 M BaCl₂(aq)：提供 [Ba²⁺] = 0.20 M（最高同离子浓度！），s ≈ 1.1 × 10⁻¹⁰ / 0.20 = 5.5 × 10⁻¹⁰ M（最低！）。\n【干扰项排查】\n- A 错：纯水中没有同离子抑制，溶解度最高。\n- B 错：Na⁺ 和 NO₃⁻ 均非 BaSO₄ 的构成离子，不产生同离子抑制。\n- D 错：0.10 M Na₂SO₄ 仅提供 0.10 M SO₄²⁻（下标 2 属于 Na⁺ 而非 SO₄²⁻！），同离子浓度仅为 0.20 M BaCl₂ 的一半，故溶解度仍是 C 选项的 2 倍。"
    },
    {
      "term": "Determining Ksp from Experimental Common-Ion Solubility",
      "translation": "由同离子溶液中的实测溶解度反推 Ksp",
      "skill": "5.F",
      "rule": "Ag₂CrO₄ 在 0.10 M AgNO₃ 中：[Ag⁺] ≈ 0.10 M，[CrO₄²⁻] = s → Ksp = (0.10)²(s)",
      "stem": "At 25°C, the experimental molar solubility of solid Ag₂CrO₄(s) in a 0.10 M AgNO₃(aq) solution is measured to be 1.1 × 10⁻¹⁰ M. Based on this measurement, what is the value of Ksp for Ag₂CrO₄(s) at 25°C?",
      "clue": "molar solubility of solid Ag₂CrO₄(s) in a 0.10 M AgNO₃(aq) solution is measured to be 1.1 × 10⁻¹⁰ M",
      "coach": "写出溶解方程式 Ag₂CrO₄(s) ⇌ 2 Ag⁺(aq) + CrO₄²⁻(aq)。平衡时 [CrO₄²⁻] = s = 1.1 × 10⁻¹⁰ M，而 [Ag⁺] = 0.10 + 2s ≈ 0.10 M（切勿把 0.10 翻倍，但代入 Ksp 时必须平方！）。",
      "options": [
        "1.1 × 10⁻¹²",
        "1.1 × 10⁻¹¹",
        "4.4 × 10⁻¹²",
        "5.3 × 10⁻³⁰"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n溶解平衡：Ag₂CrO₄(s) ⇌ 2 Ag⁺(aq) + CrO₄²⁻(aq)，Ksp = [Ag⁺]²[CrO₄²⁻]。\n已知在 0.10 M AgNO₃(aq) 中溶解度 s = 1.1 × 10⁻¹⁰ M，则平衡时：\n- [CrO₄²⁻] = s = 1.1 × 10⁻¹⁰ M\n- [Ag⁺] = 0.10 + 2(1.1 × 10⁻¹⁰) ≈ 0.10 M\n代入溶度积表达式：\nKsp = (0.10)²(1.1 × 10⁻¹⁰) = (0.010)(1.1 × 10⁻¹⁰) = 1.1 × 10⁻¹²。\n【干扰项排查】\n- B 错：忘记将 [Ag⁺] = 0.10 M 平方，错算成 (0.10)(1.1 × 10⁻¹⁰) = 1.1 × 10⁻¹¹。\n- C 错：误将外加 [Ag⁺] = 0.10 M 乘以 2 变成 0.20 M 再平方，错算成 (0.20)²(1.1 × 10⁻¹⁰) = 4.4 × 10⁻¹²。\n- D 错：无视 0.10 M AgNO₃ 同离子，误将 s = 1.1 × 10⁻¹⁰ M 直接代入纯水公式 4s³ 算出 5.3 × 10⁻³⁰。"
    }
  ],
  "chemistry:8.1": [
    {
      "term": "Temperature Dependence of Kw and Neutrality",
      "translation": "温度对 Kw 与纯水中性 pH 的影响",
      "skill": "4.C",
      "rule": "纯水永远 [H₃O⁺] = [OH⁻] = √Kw，pH < 7 仍呈中性",
      "stem": "The table above gives the value of the autoionization constant of water, Kw, at two different temperatures. Which of the following correctly states the pH and acid-base classification of a sample of pure water at 50 °C?",
      "clue": "pure water at 50 °C",
      "table": {
        "columns": [
          "Temperature (°C)",
          "Kw"
        ],
        "rows": [
          [
            "25",
            "1.0 × 10⁻¹⁴"
          ],
          [
            "50",
            "5.5 × 10⁻¹⁴"
          ]
        ]
      },
      "coach": "先利用 50 °C 时的 Kw = 5.5 × 10⁻¹⁴ 计算纯水中的 [H₃O⁺] = √Kw 与 pH，再思考：纯水在没有加入任何酸碱溶质时，[H₃O⁺] 与 [OH⁻] 的大小关系如何？",
      "options": [
        "pH = 6.63; the water is slightly acidic because its pH is less than 7.00.",
        "pH = 6.63; the water is neutral because [H₃O⁺] = [OH⁻].",
        "pH = 7.00; the water is neutral because pure water always has pH = 7.00.",
        "pH = 7.37; the water is slightly basic because heating increases [OH⁻]."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n在纯水中，水的自偶电离 2 H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq) 生成等量的 H₃O⁺ 和 OH⁻，故 [H₃O⁺] = [OH⁻] = √Kw。\n在 50 °C 时：[H₃O⁺] = √(5.5 × 10⁻¹⁴) = 2.345 × 10⁻⁷ M → pH = −log(2.345 × 10⁻⁷) = 6.63（2 位有效数字对应小数点后 2 位）。\n由于 [H₃O⁺] = [OH⁻] = 2.35 × 10⁻⁷ M，该纯水严格呈中性（neutral）！\n【干扰项排查】\n- A 错：pH 算对了，但误以“pH < 7 即酸性”作为跨温度判断标准，违背了中性定义 [H₃O⁺] = [OH⁻]。\n- C 错：忽略了水自偶电离吸热使 Kw 随温度升高而增大，pH = 7.00 仅在 25 °C 成立。\n- D 错：把 pH 算成 14.00 − 6.63 = 7.37，错误套用了 25 °C 的 pKw = 14.00 且违背升温 [H₃O⁺] 增大导致 pH 下降的规律。"
    },
    {
      "term": "Converting [OH⁻] to pH via Kw",
      "translation": "由 [OH⁻] 换算 25 °C 溶液的 pH",
      "skill": "5.F",
      "rule": "pOH = −log[OH⁻]，再用 pH = 14.00 − pOH，保留正确小数位",
      "stem": "At 25 °C, an aqueous solution has a hydroxide ion concentration of [OH⁻] = 2.5 × 10⁻⁴ M. What are the pH and [H₃O⁺] of this solution?",
      "clue": "[OH⁻] = 2.5 × 10⁻⁴ M",
      "coach": "已知的是 [OH⁻] 而非 [H₃O⁺]！先算 pOH = −log(2.5 × 10⁻⁴)，再用 25 °C 下的 pH + pOH = 14.00 求 pH，并用 Kw / [OH⁻] 同步检验 [H₃O⁺]。",
      "options": [
        "pH = 3.60; [H₃O⁺] = 2.5 × 10⁻⁴ M",
        "pH = 10.40; [H₃O⁺] = 2.5 × 10⁻¹⁰ M",
        "pH = 10.40; [H₃O⁺] = 4.0 × 10⁻¹¹ M",
        "pH = 11.40; [H₃O⁺] = 4.0 × 10⁻¹² M"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 先求 pOH：pOH = −log(2.5 × 10⁻⁴) = 3.60。\n2. 25 °C 下 pH + pOH = 14.00 → pH = 14.00 − 3.60 = 10.40（2 位有效数字对应 2 位小数）。\n3. 由 Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ 求 [H₃O⁺]：[H₃O⁺] = (1.0 × 10⁻¹⁴) / (2.5 × 10⁻⁴) = 0.40 × 10⁻¹⁰ = 4.0 × 10⁻¹¹ M。\n验算：−log(4.0 × 10⁻¹¹) = 10.40，完全吻合！\n【干扰项排查】\n- A 错：把 pOH = 3.60 误当作 pH，且将 [OH⁻] 误当作 [H₃O⁺]。\n- B 错：pH 正确，但计算 [H₃O⁺] 时直接把 2.5 照抄而未做 1.0 / 2.5 = 0.40 的除法。\n- D 错：把 −log(2.5 × 10⁻⁴) 误算为 2.60，导致 pH 多算了 1 个单位、浓度差了一个数量级。"
    },
    {
      "term": "Identifying Brønsted-Lowry Conjugate Pairs",
      "translation": "识别布朗斯特-劳里共轭酸碱对",
      "skill": "1.B",
      "rule": "找仅差一个 H⁺ 的微粒对：失 H⁺ 为酸→共轭碱，得 H⁺ 为碱→共轭酸",
      "stem": "Consider the following aqueous acid-base equilibrium: H₂PO₄⁻(aq) + CO₃²⁻(aq) ⇌ HPO₄²⁻(aq) + HCO₃⁻(aq). Which of the following correctly identifies the Brønsted-Lowry acid and its conjugate base in the forward reaction?",
      "clue": "Brønsted-Lowry acid and its conjugate base in the forward reaction",
      "coach": "对比箭头左右两侧化学式：哪一个反应物失去了一个 H⁺（氢少 1 个、电荷更负 1 个），它就充当正反应的 Brønsted-Lowry 酸，生成的产物就是它的共轭碱。",
      "options": [
        "Acid: H₂PO₄⁻; Conjugate base: HPO₄²⁻",
        "Acid: CO₃²⁻; Conjugate base: HCO₃⁻",
        "Acid: H₂PO₄⁻; Conjugate base: HCO₃⁻",
        "Acid: HPO₄²⁻; Conjugate base: CO₃²⁻"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n在正反应 H₂PO₄⁻ + CO₃²⁻ → HPO₄²⁻ + HCO₃⁻ 中：\n- H₂PO₄⁻ 给出一个 H⁺ 变成 HPO₄²⁻，因此 H₂PO₄⁻ 是正反应的 Brønsted-Lowry 酸，HPO₄²⁻ 是它的共轭碱。\n- CO₃²⁻ 接受一个 H⁺ 变成 HCO₃⁻，因此 CO₃²⁻ 是正反应的 Brønsted-Lowry 碱，HCO₃⁻ 是它的共轭酸。\n【干扰项排查】\n- B 错：CO₃²⁻ 接受 H⁺，是碱而非酸；HCO₃⁻ 是 CO₃²⁻ 的共轭酸而非共轭碱。\n- C 错：H₂PO₄⁻ 与 HCO₃⁻ 不含相同中心原子（P vs C），根本不是同一共轭酸碱对。\n- D 错：HPO₄²⁻ 与 CO₃²⁻ 同样不是共轭对，且 HPO₄²⁻ 在正反应中位于产物侧。"
    }
  ],
  "chemistry:8.2": [
    {
      "term": "pH of a Group 2 Strong Base",
      "translation": "第 2 族二元强碱溶液的 pH 计算",
      "skill": "5.F",
      "rule": "Ba(OH)₂ 解离出 2 倍 OH⁻ → 先算 pOH 再用 14.00 − pOH 得 pH",
      "stem": "A student prepares an aqueous solution of 0.0025 M Ba(OH)₂ at 25 °C. Assuming complete dissociation, what is the pH of this solution?",
      "clue": "0.0025 M Ba(OH)₂",
      "coach": "留意化学式 Ba(OH)₂ 中括号右下角的下标 2！每 1 mol Ba(OH)₂ 释放多少摩尔 OH⁻？算出 pOH 后别忘了最后问的是 pH！",
      "options": [
        "2.30",
        "2.60",
        "11.40",
        "11.70"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 强碱完全解离：Ba(OH)₂(s) → Ba²⁺(aq) + 2 OH⁻(aq)。\n2. 计算 [OH⁻]：[OH⁻] = 2 × 0.0025 M = 0.0050 M = 5.0 × 10⁻³ M。\n3. 计算 pOH：pOH = −log(5.0 × 10⁻³) = 2.30。\n4. 25 °C 下换算为 pH：pH = 14.00 − 2.30 = 11.70（强碱溶液 pH 显著大于 7，合理）。\n【干扰项排查】\n- A 错：2.30 是该溶液的 pOH 而非 pH，强碱溶液在 25 °C 下不可能 pH < 7。\n- B 错：既漏乘了系数 2（算出 −log(0.0025) = 2.60），又把 pOH 当成了 pH。\n- C 错：换算了 14.00 − pOH，但漏乘了 Ba(OH)₂ 的下标 2（14.00 − 2.60 = 11.40）。"
    },
    {
      "term": "pH After Mixing Strong Acid and Strong Base",
      "translation": "强酸与强碱不等量混合后的 pH 计算",
      "skill": "5.F",
      "rule": "先算 n(H⁺) 与 n(OH⁻) 之差，再除以总体积 V₁ + V₂ 求剩余浓度",
      "stem": "A 40.0 mL sample of 0.10 M HCl(aq) is mixed with 60.0 mL of 0.050 M NaOH(aq) at 25 °C. Assuming volumes are additive, what is the pH of the resulting solution?",
      "clue": "40.0 mL sample of 0.10 M HCl(aq) is mixed with 60.0 mL of 0.050 M NaOH(aq)",
      "coach": "分别算出 H₃O⁺ 和 OH⁻ 的初始摩尔数，判断哪一方过量；然后千万记得把剩余摩尔数除以混合后的总体积（40.0 + 60.0 = 100.0 mL）！",
      "options": [
        "2.00",
        "1.60",
        "3.00",
        "12.00"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 计算初始摩尔数：\n   n(H₃O⁺) = 0.0400 L × 0.10 mol/L = 0.0040 mol\n   n(OH⁻) = 0.0600 L × 0.050 mol/L = 0.0030 mol\n2. 完全中和 H₃O⁺ + OH⁻ → 2 H₂O 后，剩余过量 H₃O⁺：\n   n(H₃O⁺)_excess = 0.0040 − 0.0030 = 0.0010 mol\n3. 除以混合后总体积 V_total = 40.0 mL + 60.0 mL = 100.0 mL = 0.1000 L：\n   [H₃O⁺] = 0.0010 mol / 0.1000 L = 0.010 M = 1.0 × 10⁻² M\n4. pH = −log(1.0 × 10⁻²) = 2.00。\n【干扰项排查】\n- B 错：忘记除以混合总体积，错用原 HCl 体积 40.0 mL（0.0010 / 0.0400 = 0.025 M → pH = 1.60）。\n- C 错：直接把过量摩尔数 0.0010 mol 当作摩尔浓度取了负对数（−log(0.0010) = 3.00）。\n- D 错：把剩余酸误判成剩余碱，算成了 14.00 − 2.00 = 12.00。"
    },
    {
      "term": "Diluting a Strong Acid to a Target pH",
      "translation": "将强酸稀释至目标 pH 的体积计算",
      "skill": "5.B",
      "rule": "强酸 pH 每增大 1.00 单位，[H₃O⁺] 减至 1/10，总体积需扩至 10 倍",
      "stem": "A laboratory technician has 25.0 mL of an aqueous HNO₃ solution with a pH of 2.00. To what final total volume must this solution be diluted with distilled water at 25 °C to achieve a pH of 3.00?",
      "clue": "pH of 2.00. To what final total volume must this solution be diluted",
      "coach": "先把 pH = 2.00 和 pH = 3.00 分别还原成 [H₃O⁺]，再用 M₁V₁ = M₂V₂ 求最终总体积 V₂——警惕“把 pH 当线性比例”的直觉陷阱！",
      "options": [
        "37.5 mL",
        "250 mL",
        "50.0 mL",
        "2500 mL"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\nHNO₃ 为强酸，完全电离：\n- 初始浓度：pH = 2.00 → [H₃O⁺]₁ = 10⁻²·⁰⁰ = 1.0 × 10⁻² M。\n- 目标浓度：pH = 3.00 → [H₃O⁺]₂ = 10⁻³·⁰⁰ = 1.0 × 10⁻³ M。\n由稀释守恒 M₁V₁ = M₂V₂：\nV₂ = (1.0 × 10⁻² M × 25.0 mL) / (1.0 × 10⁻³ M) = 250 mL。\n（规律速算：强酸 pH 增加 1.00 单位，总体积恰好扩大至 10 倍，即 25.0 × 10 = 250 mL。）\n【干扰项排查】\n- A 错：错误地按线性比例 25.0 × (3.00 / 2.00) = 37.5 mL 计算，忽略了 pH 的对数本质。\n- C 错：误以为 pH 升高 1 单位只需稀释至 2 倍体积（50.0 mL，实际仅使 pH 升至 2.30）。\n- D 错：稀释 100 倍（2500 mL）会使 pH 升高 2.00 单位达到 pH = 4.00，而非 3.00。"
    }
  ],
  "chemistry:8.3": [
    {
      "term": "Determining Ka from Initial Molarity and pH",
      "translation": "由初始浓度与 pH 反推弱酸 Ka",
      "skill": "5.F",
      "rule": "先由 pH 算 x = [H₃O⁺] = [X⁻] = 10^(−pH)，再代入 Ka = x² / (C₀ − x)",
      "stem": "A 0.20 M aqueous solution of a monoprotic weak acid, HX, has a measured pH of 3.00 at 25 °C. What is the acid dissociation constant, Ka, of HX?",
      "clue": "0.20 M aqueous solution of a monoprotic weak acid, HX, has a measured pH of 3.00",
      "coach": "由 pH = 3.00 立刻写出平衡时 [H₃O⁺] = [X⁻] = 10⁻³·⁰⁰ M，再用 ICE 表代入 Ka = [H₃O⁺][X⁻] / [HX]——切记分子是 x² 而不是 x！",
      "options": [
        "5.0 × 10⁻³",
        "1.0 × 10⁻⁶",
        "5.0 × 10⁻⁶",
        "2.0 × 10⁻⁴"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 由 pH = 3.00 求平衡浓度：x = [H₃O⁺] = [X⁻] = 10⁻³·⁰⁰ = 1.0 × 10⁻³ M。\n2. 检查 5% 近似：电离度 = (1.0 × 10⁻³ / 0.20) × 100% = 0.50% << 5%，[HX]_eq = 0.20 − 0.0010 = 0.199 ≈ 0.20 M。\n3. 计算 Ka：Ka = (1.0 × 10⁻³)² / 0.199 = 5.025 × 10⁻⁶ ≈ 5.0 × 10⁻⁶（用近似值 0.20 计算亦得 5.0 × 10⁻⁶）。\n【干扰项排查】\n- A 错：漏平方了分子，误算成 (1.0 × 10⁻³) / 0.20 = 5.0 × 10⁻³（这其实是电离分数而非 Ka）。\n- B 错：忘记除以分母 [HX] = 0.20 M，仅算了分子 x² = 1.0 × 10⁻⁶。\n- D 错：将 1.0 × 10⁻³ 错乘以 0.20 而不是除以 0.20。"
    },
    {
      "term": "Calculating the pH of a Weak Base Solution",
      "translation": "利用 Kb 计算弱碱溶液的 pH",
      "skill": "5.F",
      "rule": "[OH⁻] = √(Kb · C₀) → pOH = −log[OH⁻] → pH = 14.00 − pOH",
      "stem": "Ammonia, NH₃, is a weak base with Kb = 1.8 × 10⁻⁵ at 25 °C. What is the pH of a 0.10 M aqueous solution of NH₃ at 25 °C?",
      "clue": "0.10 M aqueous solution of NH₃",
      "coach": "写出 NH₃ + H₂O ⇌ NH₄⁺ + OH⁻，先用 5% 近似算出 [OH⁻] = √(Kb × 0.10)，检验电离度是否小于 5%，最后务必把 pOH 转化为 pH！",
      "options": [
        "2.87",
        "5.74",
        "13.00",
        "11.13"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 电离平衡：NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)。\n2. 设平衡 [NH₄⁺] = [OH⁻] = x，应用 5% 近似：x² / 0.10 = 1.8 × 10⁻⁵ → x = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M。\n3. 检验近似：1.34 × 10⁻³ / 0.10 = 1.34% ≤ 5%，近似有效。\n4. 求 pOH 与 pH：pOH = −log(1.34 × 10⁻³) = 2.87 → pH = 14.00 − 2.87 = 11.13。\n【干扰项排查】\n- A 错：2.87 是溶液的 pOH，忘了用 14.00 − 2.87 换算为 pH（氨水是碱，pH 必大于 7）。\n- B 错：忘记开平方根，直接对 Kb × C₀ = 1.8 × 10⁻⁶ 取了负对数（−log(1.8 × 10⁻⁶) = 5.74）。\n- C 错：把弱碱 NH₃ 误当作 100% 解离的强碱（[OH⁻] = 0.10 M → pOH = 1.00 → pH = 13.00）。"
    },
    {
      "term": "Effect of Dilution on Weak Acid Equilibrium",
      "translation": "稀释对弱酸 [H₃O⁺]、pH 与电离度的影响",
      "skill": "6.D",
      "rule": "恒温稀释弱酸：Q < Ka 促平衡右移 → 电离度增大，但 [H₃O⁺] 减小、pH 升高",
      "stem": "A 50.0 mL sample of 0.20 M CH₃COOH(aq) is diluted with distilled water to a final volume of 200.0 mL at a constant temperature of 25 °C. Compared to the original solution, how do [H₃O⁺], pH, and the percent ionization of CH₃COOH change?",
      "clue": "diluted with distilled water to a final volume of 200.0 mL at a constant temperature",
      "coach": "体积扩大到 4 倍时，先用 Q 与 Ka 比较判断电离平衡向哪边移动（决定电离度），再用 [H₃O⁺] ≈ √(Ka C₀) 确认最终氢离子浓度与 pH 的变化方向！",
      "options": [
        "[H₃O⁺] decreases, pH decreases, and percent ionization decreases.",
        "[H₃O⁺] decreases, pH increases, and percent ionization increases.",
        "[H₃O⁺] increases, pH decreases, and percent ionization increases.",
        "[H₃O⁺] decreases, pH increases, and percent ionization remains unchanged."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n将 50.0 mL 稀释至 200.0 mL（体积扩大 4 倍，C₀ 变为 0.050 M）：\n- 浓度与 pH：[H₃O⁺] ≈ √(Ka C₀)，C₀ 减至 1/4 使 [H₃O⁺] 减至原来的 1/2，因此 [H₃O⁺] 减小、pH 升高（增加 log 2 ≈ 0.30 单位）。\n- 电离度：稀释瞬间所有溶质浓度减至 1/4，反应商 Q = (¼)(¼) / (¼) × Ka = ¼ Ka < Ka，平衡向右移动，故电离度（% ionization ≈ √(Ka / C₀) × 100%）增大为原来的 2 倍！\n【干扰项排查】\n- A 错：[H₃O⁺] 减小对应 pH 升高（而非降低），且稀释使电离度增大而非减小。\n- C 错：虽然平衡右移生成了更多摩尔 H₃O⁺，但溶液体积扩大了 4 倍，浓度 [H₃O⁺] 整体仍下降而非上升。\n- D 错：Ka 保持不变，但电离度随浓度 C₀ 降低而增大，并非恒定不变。"
    }
  ],
  "chemistry:8.4": [
    {
      "term": "Ranking pH of Aqueous Salt Solutions",
      "translation": "利用共轭常数比较等浓度盐溶液的 pH",
      "skill": "4.C",
      "rule": "共轭酸 Ka 越小，阴离子 Kb 越大，等浓度钠盐溶液 pH 越高",
      "stem": "Using the ionization constants at 25 °C in the table above, which of the following 0.10 M aqueous salt solutions has the HIGHEST pH?",
      "clue": "0.10 M aqueous salt solutions has the HIGHEST pH",
      "table": {
        "columns": [
          "Species",
          "Constant at 25 °C"
        ],
        "rows": [
          [
            "HF",
            "Ka = 6.8 × 10⁻⁴"
          ],
          [
            "HCN",
            "Ka = 6.2 × 10⁻¹⁰"
          ],
          [
            "NH₃",
            "Kb = 1.8 × 10⁻⁵"
          ]
        ]
      },
      "coach": "先把四种盐拆成阳离子与阴离子，删掉不水解的旁观离子（Na⁺、NO₃⁻、Cl⁻），再由 Ka × Kb = Kw 比较剩余阴离子（CN⁻ vs F⁻）的碱性强弱！",
      "options": [
        "0.10 M NaCN(aq)",
        "0.10 M NaF(aq)",
        "0.10 M NaNO₃(aq)",
        "0.10 M NH₄Cl(aq)"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n逐一分析四种 0.10 M 盐溶液的水解性质：\n- NaCN：Na⁺ 不水解，CN⁻ 水解显碱性，Kb(CN⁻) = Kw / Ka(HCN) = (1.0 × 10⁻¹⁴) / (6.2 × 10⁻¹⁰) = 1.6 × 10⁻⁵（碱性强，pH 最高，约为 11.1）。\n- NaF：F⁻ 水解显碱性，但 Kb(F⁻) = (1.0 × 10⁻¹⁴) / (6.8 × 10⁻⁴) = 1.5 × 10⁻¹¹，远小于 Kb(CN⁻)（pH 约 8.1）。\n- NaNO₃：Na⁺ 与 NO₃⁻ 均来自强碱/强酸，不水解，呈中性（pH = 7.00）。\n- NH₄Cl：Cl⁻ 不水解，NH₄⁺ 为弱碱 NH₃ 的共轭酸，Ka(NH₄⁺) = 5.6 × 10⁻¹⁰，水解呈酸性（pH ≈ 5.1）。\n故 0.10 M NaCN 的 pH 最高！\n【干扰项排查】\n- B 错：误将 Ka(HF) > Ka(HCN) 等同于 F⁻ 碱性更强，弄反了共轭强弱反比关系。\n- C 错：NO₃⁻ 是强酸 HNO₃ 的共轭碱，不发生水解，溶液仅呈中性。\n- D 错：NH₄⁺ 水解产生 H₃O⁺，该溶液 pH 最低而非最高。"
    },
    {
      "term": "pH of Equimolar Weak Acid + Strong Base Mixture",
      "translation": "等摩尔弱酸与强碱完全中和后的水解 pH 计算",
      "skill": "5.F",
      "rule": "BCA 算出生成的 [A⁻]（除以总体积！）→ 求 Kb = Kw/Ka → [OH⁻] = √(Kb[A⁻])",
      "stem": "A 25.0 mL sample of 0.20 M HCOOH(aq) (Ka = 1.8 × 10⁻⁴) is combined with 25.0 mL of 0.20 M NaOH(aq) at 25 °C. Assuming volumes are additive, what is the pH of the resulting solution?",
      "clue": "25.0 mL sample of 0.20 M HCOOH(aq) (Ka = 1.8 × 10⁻⁴) is combined with 25.0 mL of 0.20 M NaOH(aq)",
      "coach": "两溶液等摩尔恰好完全中和，只剩下甲酸根 HCOO⁻！别忘了总体积已变成 50.0 mL（[HCOO⁻] 减半为 0.10 M），而且 HCOO⁻ 是碱，必须先算出 Kb = Kw / Ka！",
      "options": [
        "7.00",
        "5.63",
        "8.37",
        "8.52"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. BCA 计量反应：HCOOH(aq) + OH⁻(aq) → HCOO⁻(aq) + H₂O(l)\n   n(HCOOH) = n(OH⁻) = 0.0250 L × 0.20 M = 0.0050 mol。\n   反应后 HCOOH 与 OH⁻ 均耗尽，生成 0.0050 mol HCOO⁻。\n2. 按混合总体积 50.0 mL（0.0500 L）求浓度：[HCOO⁻] = 0.0050 / 0.0500 = 0.10 M。\n3. 计算 HCOO⁻ 的水解常数：Kb = Kw / Ka = (1.0 × 10⁻¹⁴) / (1.8 × 10⁻⁴) = 5.56 × 10⁻¹¹。\n4. 列 ICE 并应用 5% 近似：[OH⁻] = √(Kb × [HCOO⁻]) = √(5.56 × 10⁻¹¹ × 0.10) = 2.36 × 10⁻⁶ M。\n5. pOH = −log(2.36 × 10⁻⁶) = 5.63 → pH = 14.00 − 5.63 = 8.37。\n【干扰项排查】\n- A 错：误以为所有“酸碱恰好完全中和”的溶液 pH 都等于 7.00，忽略了弱酸阴离子 HCOO⁻ 的碱性水解。\n- B 错：算对了 pOH = 5.63，但忘记用 14.00 − 5.63 换算成 pH。\n- D 错：忘记除以混合总体积，错用 [HCOO⁻] = 0.20 M（算出 [OH⁻] = 3.33 × 10⁻⁶ M → pOH = 5.48 → pH = 8.52）。"
    },
    {
      "term": "Net Ionic Equation and pH of Weak Base + Strong Acid",
      "translation": "弱碱与强酸等摩尔中和的净离子方程式与酸碱性",
      "skill": "3.B",
      "rule": "弱碱写分子式 NH₃，强酸写 H₃O⁺；恰好中和仅剩 NH₄⁺ 水解呈酸性 (pH < 7)",
      "stem": "When 50.0 mL of 0.20 M NH₃(aq) (Kb = 1.8 × 10⁻⁵) is mixed with 50.0 mL of 0.20 M HCl(aq) at 25 °C, which of the following correctly gives the net ionic equation for the neutralization and the approximate pH of the resulting solution?",
      "clue": "net ionic equation for the neutralization and the approximate pH",
      "coach": "强酸 HCl 拆成 H₃O⁺（Cl⁻ 为旁观离子），弱碱 NH₃ 保留分子式；等摩尔完全反应后溶液中只剩 0.10 M 的哪种共轭离子？它水解呈酸性还是碱性？",
      "options": [
        "H₃O⁺(aq) + OH⁻(aq) → 2 H₂O(l); pH = 7.00",
        "NH₃(aq) + HCl(aq) → NH₄Cl(aq); pH = 7.00",
        "NH₃(aq) + H₃O⁺(aq) → NH₄⁺(aq) + H₂O(l); pH = 8.87",
        "NH₃(aq) + H₃O⁺(aq) → NH₄⁺(aq) + H₂O(l); pH = 5.13"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 净离子方程式：HCl 为强酸写为 H₃O⁺(aq)（Cl⁻ 为旁观离子消去），NH₃ 为弱碱保留分子式，故为 NH₃(aq) + H₃O⁺(aq) → NH₄⁺(aq) + H₂O(l)。\n2. 等摩尔反应生成 0.010 mol NH₄⁺，溶于总体积 100.0 mL 中得 [NH₄⁺] = 0.10 M。\n3. NH₄⁺ 发生酸性水解：NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺，Ka(NH₄⁺) = Kw / Kb(NH₃) = (1.0 × 10⁻¹⁴) / (1.8 × 10⁻⁵) = 5.56 × 10⁻¹⁰。\n4. [H₃O⁺] = √(5.56 × 10⁻¹⁰ × 0.10) = 7.45 × 10⁻⁶ M → pH = −log(7.45 × 10⁻⁶) = 5.13 < 7.00。\n【干扰项排查】\n- A 错：把弱碱 NH₃ 错当成强碱写成了 H₃O⁺ + OH⁻，且错误预测 pH = 7.00。\n- B 错：写成了分子方程式而非净离子方程式，且忽略了 NH₄⁺ 的酸性水解。\n- C 错：净离子方程式正确，但把 NH₄⁺ 的水解当成碱性或用 14.00 − 5.13 = 8.87 颠倒了酸碱性。"
    }
  ],
  "chemistry:8.5": [
    {
      "term": "Interpreting a Weak Acid Titration Curve",
      "translation": "解读弱酸滴定曲线的半当量点与当量点",
      "skill": "3.C",
      "rule": "当量点 Q 体积算 [HA]₀、A⁻ 水解定 pH > 7；半当量点 P（½ V_eq）直读 pH = pKa",
      "stem": "The titration curve shown above represents the titration of a 25.0 mL sample of a monoprotic weak acid, HA, with 0.10 M NaOH(aq) at 25 °C. Point P is located at 12.5 mL of added NaOH (pH = 4.8), and Point Q is the equivalence point at 25.0 mL of added NaOH (pH = 8.7). Based on the titration curve, which of the following correctly identifies the initial molarity of HA, its pKa, and the reason the pH at Point Q is greater than 7.0?",
      "clue": "Point P is located at 12.5 mL of added NaOH (pH = 4.8), and Point Q is the equivalence point at 25.0 mL of added NaOH (pH = 8.7)",
      "figure": "chem-fig-titration",
      "coach": "先由当量点 Q（25.0 mL 的 0.10 M NaOH 中和 25.0 mL HA）算出 [HA]₀；再看 Point P 恰好在 12.5 mL = ½ V_eq 处，读出 pKa；最后思考 Q 点恰好完全中和后溶液中剩下哪种微粒使 pH = 8.7？",
      "options": [
        "[HA]₀ = 0.050 M; pKa = 4.8; excess NaOH has already been added at Point Q.",
        "[HA]₀ = 0.10 M; pKa = 4.8; at Point Q, HA has been completely converted to its conjugate base A⁻, which hydrolyzes in water to produce OH⁻.",
        "[HA]₀ = 0.10 M; pKa = 8.7; at Point Q, [HA] = [A⁻] because neutralization is complete.",
        "[HA]₀ = 0.20 M; pKa = 4.8; Na⁺ ions from NaOH react with water to produce OH⁻."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 初始浓度：在当量点 Q，n(HA)₀ = n(OH⁻) = 0.10 M × 0.0250 L = 0.00250 mol，故 [HA]₀ = 0.00250 mol / 0.0250 L = 0.10 M。\n2. pKa：Point P 位于 V = 12.5 mL = ½ V_eq（半当量点），此时恰好一半 HA 转化为 A⁻，满足 [HA] = [A⁻]，由 Henderson-Hasselbalch 方程得 pH = pKa = 4.8。\n3. Q 点 pH = 8.7 > 7.0 的原因：所有 HA 与 OH⁻ 恰好完全反应，仅余共轭碱 A⁻（与旁观离子 Na⁺），A⁻ 发生水解 A⁻ + H₂O ⇌ HA + OH⁻ 使溶液显碱性（定量验算：Kb = 10⁻¹⁴ / 10⁻⁴·⁸ = 6.3 × 10⁻¹⁰，[A⁻] = 0.050 M → pH = 8.75 ≈ 8.7）。\n【干扰项排查】\n- A 错：错误地用半当量点体积 12.5 mL 算初始浓度，且在当量点 Q 尚无过量 NaOH。\n- C 错：把当量点 pH（8.7）错当成 pKa，且在当量点 HA 已耗尽而非 [HA] = [A⁻]。\n- D 错：浓度算成 0.20 M 无依据，且 Na⁺ 是强碱阳离子不发生水解。"
    },
    {
      "term": "Selecting an Indicator for a Weak Base Titration",
      "translation": "为弱碱-强酸滴定选择最佳指示剂",
      "skill": "2.D",
      "rule": "选择变色区间（pKa ± 1）严格包住当量点 pH 的指示剂",
      "stem": "A 25.0 mL sample of 0.20 M NH₃(aq) (Kb = 1.8 × 10⁻⁵) is titrated with 0.20 M HCl(aq) at 25 °C, reaching an equivalence point at pH = 5.13. Based on the table above, which indicator is the most suitable choice to detect the equivalence point of this titration?",
      "clue": "reaching an equivalence point at pH = 5.13",
      "table": {
        "columns": [
          "Indicator",
          "pKa",
          "Color-Change pH Range"
        ],
        "rows": [
          [
            "Methyl red",
            "5.1",
            "4.4–6.2"
          ],
          [
            "Thymol blue (first transition)",
            "1.7",
            "1.2–2.8"
          ],
          [
            "Bromothymol blue",
            "7.0",
            "6.0–7.6"
          ],
          [
            "Phenolphthalein",
            "9.3",
            "8.2–10.0"
          ]
        ]
      },
      "coach": "指示剂的变色中心 pKa 必须尽可能贴近当量点 pH = 5.13，且变色范围应包住 5.13——千万别被 NH₃ 的半当量点 pH = 9.25 迷惑而误选酚酞！",
      "options": [
        "Methyl red",
        "Thymol blue",
        "Bromothymol blue",
        "Phenolphthalein"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n弱碱 NH₃ 用强酸 HCl 滴定时，当量点生成 NH₄⁺ 呈酸性（pH_eq = 5.13）。最佳指示剂的 pKa 应最接近 pH_eq 且其变色范围跨过当量点。Methyl red 的 pKa = 5.1、变色区间 4.4–6.2，精准落在 5.13 的陡峭突跃区内，能在恰好到达当量点时灵敏变色。\n【干扰项排查】\n- B 错：Thymol blue 变色区间（1.2–2.8）过低，会远超当量点、过量滴入大量 HCl 后才变色。\n- C 错：Bromothymol blue 变色区间（6.0–7.6）整体高于 5.13，会在到达当量点之前提前变色。\n- D 错：Phenolphthalein（8.2–10.0）恰好落在 NH₃/NH₄⁺ 的半当量点缓冲平缓区（pH ≈ 9.25），会在仅滴加约一半 HCl 时就缓慢褪色，误差极大。"
    },
    {
      "term": "Evaluating Titration Laboratory Errors",
      "translation": "分析滴定管润洗失误对测定浓度的影响",
      "skill": "2.E",
      "rule": "写出 M_a = (M_b × V_eq) / V_a，滴定剂被稀释 → V_eq 偏大 → 测得 M_a 偏高",
      "stem": "Before titrating a 25.0 mL sample of an unknown weak acid, HA, a student rinses a clean buret with distilled water and immediately fills it with standardized 0.100 M NaOH(aq) without first rinsing the buret with the NaOH solution. How does this procedural error affect the volume of NaOH solution required to reach the equivalence point and the calculated molarity of HA?",
      "clue": "rinses a clean buret with distilled water and immediately fills it with standardized 0.100 M NaOH(aq)",
      "coach": "滴定管内壁残留的蒸馏水会降低管内 NaOH 的真实浓度；为了提供同样摩尔数的 OH⁻ 来中和 25.0 mL 酸，滴定管需要放出更多还是更少体积？代入 M_a = (0.100 × V_eq) / 25.0 判断！",
      "options": [
        "The required volume of NaOH is smaller, and the calculated molarity of HA is lower than the true value.",
        "The required volume of NaOH is unchanged, and the calculated molarity of HA is unaffected.",
        "The required volume of NaOH is larger, and the calculated molarity of HA is lower than the true value.",
        "The required volume of NaOH is larger, and the calculated molarity of HA is greater than the true value."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 滴定管残留蒸馏水会稀释管内的 NaOH 溶液，使实际浓度 [NaOH]_actual < 0.100 M。\n2. 锥形瓶内待测酸 HA 的摩尔数固定不变，因此需要滴入更大体积（V_eq 偏大）的稀释后 NaOH 才能提供足够摩尔数的 OH⁻ 到达当量点。\n3. 学生计算时仍使用标称浓度 0.100 M：M_HA = (0.100 M × V_eq) / 25.0 mL，由于 V_eq 偏大，算出的 [HA] 将大于真实浓度。\n【干扰项排查】\n- A 错：稀释 NaOH 需要更大体积而非更小体积来提供同等摩尔数的 OH⁻。\n- B 错：只有往“锥形瓶”里加蒸馏水才不影响 V_eq 与结果；“滴定管”留水直接改变滴定剂浓度，必然引入系统误差。\n- C 错：正确判断出 V_eq 偏大，但代入计算公式时把 V_eq 与 M_HA 的正比关系弄反了。"
    }
  ],
  "chemistry:8.6": [
    {
      "term": "Oxyacid Strength and Terminal Oxygen Atoms",
      "translation": "端氧数目与共振稳定对含氧酸强弱的影响",
      "skill": "4.C",
      "rule": "同中心原子含氧酸：端氧越多 → 诱导拉电子越强且共轭碱共振越充分 → 酸性越强",
      "stem": "Hypochlorous acid (HClO, Ka = 3.0 × 10⁻⁸) is a weak acid, whereas chloric acid (HClO₃, Ka ≈ 10) is a much stronger acid. Which of the following best explains this large difference in acid strength?",
      "clue": "Hypochlorous acid (HClO, Ka = 3.0 × 10⁻⁸) is a weak acid, whereas chloric acid (HClO₃, Ka ≈ 10)",
      "coach": "画出 H–O–Cl 与 H–O–ClO₂ 的结构，比较两者端基氧原子个数对 O–H 键电子云极化以及共轭碱 ClO⁻ vs ClO₃⁻ 负电荷分散的影响！",
      "options": [
        "The H–Cl bond in HClO₃ is longer and weaker than the H–Cl bond in HClO.",
        "HClO₃ has a higher molar mass, which causes stronger London dispersion forces with water.",
        "Extra electronegative oxygens in HClO₃ polarize the O–H bond inductively and stabilize ClO₃⁻ via resonance delocalization.",
        "HClO₃ contains three ionizable hydrogen atoms, whereas HClO contains only one."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n在含氧酸 HClO（H–O–Cl）与 HClO₃（H–O–Cl(=O)₂）中，可电离的 H 均连在 O 上。HClO₃ 多出两个高电负性端基氧原子：\n1. 通过诱导效应强烈拉走 O–H 键的电子云，使 O–H 键更极化、更易断裂给出 H⁺；\n2. 失质子生成的共轭碱 ClO₃⁻ 将负电荷通过共振离域到 3 个等价氧原子上，比负电荷局域在单个氧上的 ClO⁻ 稳定得多，因此 HClO₃ 酸性远强于 HClO。\n【干扰项排查】\n- A 错：两分子中 H 均与 O 成键（O–H 键），根本不存在 H–Cl 键。\n- B 错：分子间色散力决定沸点等物理性质，并非决定共价 O–H 键电离常数 Ka 的结构主因。\n- D 错：HClO₃ 与 HClO 都是一元酸（各仅含 1 个 H 原子）。"
    },
    {
      "term": "Binary Acid Strength Trend Down Group 17",
      "translation": "第 17 族二元氢卤酸的键能与酸性规律",
      "skill": "4.C",
      "rule": "同族二元酸向下：原子半径增大 → H–X 键长增加、键能降低 → 酸性显著增强",
      "stem": "Although fluorine is significantly more electronegative than iodine, hydrofluoric acid (HF, Ka = 6.8 × 10⁻⁴) is a weak acid in water, whereas hydroiodic acid (HI, Ka >> 1) is a strong acid. Which statement best accounts for this trend?",
      "clue": "hydrofluoric acid (HF, Ka = 6.8 × 10⁻⁴) is a weak acid in water, whereas hydroiodic acid (HI, Ka >> 1) is a strong acid",
      "coach": "对比 H–F 与 H–I 两个直接断裂的共价键：F 和 I 原子半径相差悬殊，哪一个键更短更难拉断？",
      "options": [
        "Because the atomic radius of F is much smaller than that of I, the H–F bond is much shorter and stronger than the H–I bond, making HF much harder to ionize.",
        "Because F is more electronegative than I, the H–F bond is nonpolar and cannot interact with water molecules.",
        "Iodine forms extensive resonance structures in I⁻, whereas F⁻ cannot form resonance structures.",
        "HI has a higher boiling point than HF, which makes HI dissociate more completely in aqueous solution."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n在二元氢卤酸（H–X）中，电离直接涉及 H–X 键断裂。由于 F 位于第 2 周期而 I 位于第 5 周期，F 的原子半径远小于 I，故 H–F 键长短得多、键能高得多（约 567 kJ/mol vs H–I 约 299 kJ/mol）。尽管 H–F 键极性更强，但极高的键强度主导了电离难易，导致 HF 在水中仅部分电离而 HI 几乎 100% 完全电离。\n【干扰项排查】\n- B 错：F 电负性极高，H–F 恰恰是极性最强的氢卤酸键，绝非非极性键。\n- C 错：单原子阴离子 I⁻ 与 F⁻ 均不存在共振结构。\n- D 错：HF 因存在强分子间氢键，其沸点（19.5 °C）反而高于 HI（−35.4 °C），且沸点并非酸性的决定原因。"
    },
    {
      "term": "Inductive Effect in Substituted Carboxylic Acids",
      "translation": "卤素取代羧酸的诱导效应与 pKa 比较",
      "skill": "6.D",
      "rule": "高电负性卤素（F > Cl > H）数目越多，诱导拉电子越强，pKa 越小、酸性越强",
      "stem": "Based on the pKa values of the four carboxylic acids listed in the table above, which of the following best explains why trifluoroacetic acid (CF₃COOH) is a much stronger acid than acetic acid (CH₃COOH)?",
      "clue": "why trifluoroacetic acid (CF₃COOH) is a much stronger acid than acetic acid (CH₃COOH)",
      "table": {
        "columns": [
          "Carboxylic Acid",
          "pKa (25 °C)"
        ],
        "rows": [
          [
            "CH₃COOH",
            "4.74"
          ],
          [
            "CH₂ClCOOH",
            "2.85"
          ],
          [
            "CCl₃COOH",
            "0.66"
          ],
          [
            "CF₃COOH",
            "0.23"
          ]
        ]
      },
      "coach": "先看表格中 pKa 从 4.74 骤降至 0.23（酸性增强超过 3 万倍！），对比 –CH₃ 与 –CF₃ 基团的电负性差异如何通过 σ 键影响右侧 –COOH 的 O–H 键及 CF₃COO⁻ 共轭碱。",
      "options": [
        "The three fluorine atoms donate electron density to the carboxylate group, strengthening the O–H bond.",
        "The three electronegative F atoms inductively withdraw electron density, polarizing the O–H bond and stabilizing CF₃COO⁻.",
        "The C–F bonds break in water to release HF, which then lowers the pH of the solution.",
        "CF₃COO⁻ has more resonance structures than CH₃COO⁻ because fluorine atoms form double bonds with carbon."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n氟是电负性最强的元素（EN = 4.0）。CF₃COOH 中三个 F 原子通过强烈的诱导效应（inductive effect）沿 σ 键将电子密度从 –COOH 基团拉走，不仅使 O–H 键更极化、更易释放 H⁺，而且有效分散并稳定了共轭碱 CF₃COO⁻ 上的负电荷，因此其 pKa（0.23）远低于 CH₃COOH（4.74），酸性极强。\n【干扰项排查】\n- A 错：氟原子是强吸电子基团而非给电子基团，且增强 O–H 键会使酸性变弱而非变强。\n- C 错：C–F 键键能极高，在水中不会断裂生成 HF；CF₃COOH 释放的是羧基上的 H⁺。\n- D 错：CF₃COO⁻ 与 CH₃COO⁻ 的负电荷共振均发生在羧酸根 –COO⁻ 的两个氧原子上，末端 –CF₃ 中的 F 并不与该碳形成双键参与羧基共振。"
    }
  ],
  "chemistry:8.7": [
    {
      "term": "Quantitative Speciation Ratio from pH and pKa",
      "translation": "由 pH 与 pKa 差值求优势型体与浓度比",
      "skill": "6.C",
      "rule": "pH > pKa 时 A⁻ 占优势，且 [A⁻] / [HA] = 10^(pH − pKa)",
      "stem": "Ascorbic acid (represented as HA) has a pKa of 4.10 at 25 °C. If a small amount of ascorbic acid is dissolved in a buffer solution maintained at pH = 6.10, which species predominates and what is the approximate ratio of [A⁻] to [HA]?",
      "clue": "pKa of 4.10 at 25 °C. If a small amount of ascorbic acid is dissolved in a buffer solution maintained at pH = 6.10",
      "coach": "先比大小：pH (6.10) > pKa (4.10)，所以去质子化的碱式占优势；再算差值 pH − pKa = 2.00，记住对数标度每差 1 个单位是 10 倍，差 2 个单位是多少倍？",
      "options": [
        "HA predominates; [A⁻] / [HA] ≈ 0.010",
        "HA predominates; [A⁻] / [HA] ≈ 0.50",
        "A⁻ predominates; [A⁻] / [HA] ≈ 2.0",
        "A⁻ predominates; [A⁻] / [HA] ≈ 100"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n由 Henderson-Hasselbalch 变形公式：\nlog([A⁻] / [HA]) = pH − pKa = 6.10 − 4.10 = +2.00\n因此 [A⁻] / [HA] = 10²·⁰⁰ = 100。\n溶液 pH 高于 pKa 整整 2 个单位，故去质子化的共轭碱 A⁻ 占绝对优势，浓度约为 HA 的 100 倍（占总量的 ~99%）。\n【干扰项排查】\n- A 错：把 pH − pKa 的正负号弄反，算成了 10⁻² = 0.010 并错判 HA 主导。\n- B 错：错误地按线性差值或比值估算，且判断方向相反。\n- C 错：误把差值 2.00 直接当成浓度倍数 2.0 倍，忘记了 pH 与 pKa 是以 10 为底的对数标度。"
    },
    {
      "term": "Predicting Acid-Base Indicator Color",
      "translation": "比较 pH 与 pKa 预测指示剂颜色与优势微粒",
      "skill": "4.A",
      "rule": "pH < pKa − 1 时酸式 HIn 占绝对优势，呈现 HIn 的颜色",
      "stem": "Bromocresol green is an acid-base indicator (HIn ⇌ H⁺ + In⁻) with pKa = 4.7. The protonated form, HIn, is yellow, and the deprotonated form, In⁻, is blue. If a few drops of bromocresol green are added to an aqueous solution with pH = 3.0, which species predominates and what color is observed?",
      "clue": "pKa = 4.7. The protonated form, HIn, is yellow, and the deprotonated form, In⁻, is blue",
      "coach": "对比 pH = 3.0 与 pKa = 4.7：3.0 明显低于 4.7（低了 1.7 个单位），酸性更强的环境会把质子压在哪一种型体上？再核对该型体对应的颜色！",
      "options": [
        "In⁻ predominates, and the solution appears blue.",
        "HIn predominates, and the solution appears yellow.",
        "[HIn] = [In⁻], and the solution appears green.",
        "HIn predominates, and the solution appears blue."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n比较溶液 pH（3.0）与指示剂 pKa（4.7）：由于 pH < pKa 且差值达 −1.7（[HIn]/[In⁻] = 10¹·⁷ ≈ 50:1），低 pH 环境下的高浓度 H⁺ 推动平衡向左移动，使质子化的酸式型体 HIn 占绝对优势，因此溶液呈现 HIn 的颜色——黄色（yellow）。\n【干扰项排查】\n- A 错：In⁻ 仅在 pH > pKa + 1（即 pH > 5.7）时占绝对优势并呈蓝色。\n- C 错：[HIn] = [In⁻] 呈现黄蓝混合色（绿色）仅发生在 pH ≈ pKa = 4.7 附近。\n- D 错：正确判出 HIn 占优势，但将 HIn 与 In⁻ 对应的颜色看反了。"
    },
    {
      "term": "Predominant Species of a Polyprotic Acid",
      "translation": "利用多级 pKa 判断多元酸在指定 pH 下的优势型体",
      "skill": "6.C",
      "rule": "将 pKa1、pKa2、pKa3 排成数轴，按 pH 落入的区间锁定优势型体",
      "stem": "Using the successive pKa values of phosphoric acid (H₃PO₄) in the table above, which phosphate-containing species is present in the HIGHEST concentration in an aqueous buffer maintained at pH = 9.00?",
      "clue": "maintained at pH = 9.00",
      "table": {
        "columns": [
          "Dissociation Step",
          "pKa (25 °C)"
        ],
        "rows": [
          [
            "H₃PO₄ ⇌ H⁺ + H₂PO₄⁻",
            "pKa1 = 2.15"
          ],
          [
            "H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻",
            "pKa2 = 7.20"
          ],
          [
            "HPO₄²⁻ ⇌ H⁺ + PO₄³⁻",
            "pKa3 = 12.35"
          ]
        ]
      },
      "coach": "把三个分界点 2.15、7.20、12.35 按顺序画在数轴上，标出每个区间的主角：pH = 9.00 恰好落在哪两个 pKa 之间？",
      "options": [
        "HPO₄²⁻",
        "H₂PO₄⁻",
        "PO₄³⁻",
        "H₃PO₄"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n按三级 pKa 划分磷酸体系的优势区间：\n- pH < 2.15：H₃PO₄ 主导\n- 2.15 < pH < 7.20：H₂PO₄⁻ 主导\n- 7.20 < pH < 12.35：HPO₄²⁻ 主导\n- pH > 12.35：PO₄³⁻ 主导\n在 pH = 9.00 时，满足 pKa2 (7.20) < 9.00 < pKa3 (12.35)：相对 H₂PO₄⁻，[HPO₄²⁻]/[H₂PO₄⁻] = 10¹·⁸⁰ ≈ 63；相对 PO₄³⁻，[HPO₄²⁻]/[PO₄³⁻] = 10³·³⁵ ≈ 2240。因此 HPO₄²⁻ 浓度最高。\n【干扰项排查】\n- B 错：H₂PO₄⁻ 仅在 pH 2.15–7.20 区间占优势；在 pH = 9.00 时它大部分已脱去第二个质子。\n- C 错：pH = 9.00 仍远低于 pKa3 = 12.35，几乎尚未脱去第三个质子形成 PO₄³⁻。\n- D 错：H₃PO₄ 仅在强酸性条件（pH < 2.15）下占主导。"
    }
  ],
  "chemistry:8.8": [
    {
      "term": "Identifying a Valid Buffer Preparation",
      "translation": "识别能构成缓冲溶液的混合配方",
      "skill": "4.B",
      "rule": "弱酸 + 强碱成缓冲的条件：弱酸摩尔数必须严格大于强碱摩尔数",
      "stem": "Four mixtures are prepared by combining 50.0 mL of each of the two aqueous solutions listed below. Which mixture produces an effective buffer solution?",
      "clue": "Which mixture produces an effective buffer solution",
      "coach": "每组都是等体积（50.0 mL + 50.0 mL）混合，直接比较两溶液浓度即等价于比较摩尔数！排除强酸，再做 BCA 看哪一组反应后同时剩下 CH₃COOH 和 CH₃COO⁻。",
      "options": [
        "50.0 mL of 0.20 M HCl + 50.0 mL of 0.20 M NaCl",
        "50.0 mL of 0.20 M CH₃COOH + 50.0 mL of 0.20 M NaOH",
        "50.0 mL of 0.40 M CH₃COOH + 50.0 mL of 0.20 M NaOH",
        "50.0 mL of 0.20 M CH₃COOH + 50.0 mL of 0.40 M NaOH"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n计算 50.0 mL 0.40 M CH₃COOH（0.020 mol）与 50.0 mL 0.20 M NaOH（0.010 mol）的 BCA 中和：\nCH₃COOH + OH⁻ → CH₃COO⁻ + H₂O\n限量 OH⁻（0.010 mol）完全消耗，反应后剩余 0.010 mol CH₃COOH 与 0.010 mol CH₃COO⁻，恰好构成等摩尔（最佳比 1:1）弱酸-共轭碱缓冲溶液！\n【干扰项排查】\n- A 错：HCl 是强酸，Cl⁻ 几乎无碱性，无法吸收外加 H₃O⁺，不能构成缓冲溶液。\n- B 错：等摩尔反应（0.010 mol + 0.010 mol）将所有 CH₃COOH 耗尽，只余 CH₃COO⁻，缺少弱酸组分。\n- D 错：强碱 NaOH 过量（0.020 mol > 0.010 mol），反应后剩下 CH₃COO⁻ 与过量强碱 OH⁻，无弱酸，不是缓冲液。"
    },
    {
      "term": "Net Ionic Mechanism of Buffer Action",
      "translation": "弱碱缓冲液抵抗外加强酸的净离子反应与浓度变化",
      "skill": "3.B",
      "rule": "加酸（H₃O⁺）找弱碱组分（NH₃）反应生成共轭酸（NH₄⁺），碱微降、酸微升",
      "stem": "A buffer solution is prepared from 0.25 M NH₃(aq) and 0.25 M NH₄Cl(aq). When a small amount of HCl(aq) is added to this buffer, which net ionic equation represents the reaction that minimizes the pH change, and how do [NH₃] and [NH₄⁺] change?",
      "clue": "small amount of HCl(aq) is added to this buffer",
      "coach": "HCl 是强酸，在水中以 H₃O⁺ 形式存在（Cl⁻ 旁观）；缓冲液中的 NH₃（碱）和 NH₄⁺（酸）哪一个会与 H₃O⁺ 结合？反应后谁消耗、谁生成？",
      "options": [
        "NH₃(aq) + H₃O⁺(aq) → NH₄⁺(aq) + H₂O(l); [NH₃] decreases slightly and [NH₄⁺] increases slightly.",
        "NH₄⁺(aq) + H₃O⁺(aq) → NH₃(aq) + 2 H₂O(l); [NH₄⁺] decreases slightly and [NH₃] increases slightly.",
        "NH₄⁺(aq) + OH⁻(aq) → NH₃(aq) + H₂O(l); [NH₄⁺] decreases slightly and [NH₃] increases slightly.",
        "NH₃(aq) + Cl⁻(aq) → NH₂⁻(aq) + HCl(aq); [NH₃] decreases slightly and [NH₄⁺] remains constant."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n加入的强酸 HCl 提供 H₃O⁺，立刻被缓冲液中的弱碱组分 NH₃ 中和：NH₃(aq) + H₃O⁺(aq) → NH₄⁺(aq) + H₂O(l)。此过程将强酸 H₃O⁺ 转化为弱酸 NH₄⁺，同时消耗少量 NH₃ 并生成等量 NH₄⁺，因此 [NH₃] 略微减小、[NH₄⁺] 略微增大，pH 仅轻微下降。\n【干扰项排查】\n- B 错：两个带正电的酸（NH₄⁺ 与 H₃O⁺）不会发生质子中和，且原子和电荷均不守恒。\n- C 错：写出的是外加强碱 OH⁻（而非强酸 HCl）时的缓冲反应。\n- D 错：Cl⁻ 是旁观离子，绝不会与 NH₃ 反应重新生成强酸 HCl。"
    },
    {
      "term": "Effect of Dilution on Buffer pH",
      "translation": "蒸馏水稀释对缓冲溶液浓度与 pH 的影响",
      "skill": "6.D",
      "rule": "稀释同步缩小 [HA] 与 [A⁻]，比值 [A⁻]/[HA] 不变 → 缓冲 pH 基本恒定",
      "stem": "A student takes 100.0 mL of a buffer solution containing 0.30 M HF(aq) and 0.30 M NaF(aq) (pKa of HF = 3.17) and adds 100.0 mL of distilled water at 25 °C. Assuming volumes are additive, which of the following best describes the resulting 200.0 mL solution?",
      "clue": "adds 100.0 mL of distilled water at 25 °C",
      "coach": "体积从 100.0 mL 翻倍到 200.0 mL 时，[HF] 和 [F⁻] 各自变为多少？把新浓度代入比值 [F⁻]/[HF]，看看 pH 究竟变不变！",
      "options": [
        "[HF] and [F⁻] both remain 0.30 M, so the pH stays at 3.17.",
        "[HF] and [F⁻] both decrease to 0.15 M, causing the pH to increase to 3.47.",
        "[HF] decreases to 0.15 M while [F⁻] remains 0.30 M, causing the pH to increase to 3.47.",
        "[HF] and [F⁻] both decrease to 0.15 M, but the ratio [F⁻]/[HF] remains 1.0, so the pH remains approximately 3.17."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n加入 100.0 mL 蒸馏水后总体积翻倍至 200.0 mL，两种溶质的浓度均减半：[HF] = 0.15 M，[F⁻] = 0.15 M。因为二者按完全相同的倍数被稀释，比值 [F⁻] / [HF] = 0.15 / 0.15 = 1.0 保持不变，故 pH = pKa + log(1.0) = 3.17 基本保持不变（注：电离度检查 6.8 × 10⁻⁴ / 0.15 = 0.45% << 5%，近似完全有效）。\n【干扰项排查】\n- A 错：加水后体积增大，溶质浓度必然减半至 0.15 M，不可能保持 0.30 M。\n- B 错：套用了“强酸稀释 2 倍 pH 升高 log(2) = 0.30”的误区，忽略了缓冲液中 [F⁻] 与 [HF] 的比值守恒。\n- C 错：加水会同等地稀释溶液中的所有溶质，不可能只稀释 HF 而不稀释 F⁻。"
    }
  ],
  "chemistry:8.9": [
    {
      "term": "Calculating Buffer pH from Unequal Concentrations",
      "translation": "由不等浓度共轭酸碱计算缓冲溶液 pH",
      "skill": "5.F",
      "rule": "pH = pKa + log(n_A⁻ / n_HA)，酸多于碱时 pH 必小于 pKa",
      "stem": "A buffer solution is prepared by mixing 50.0 mL of 0.40 M CH₃COOH(aq) (pKa = 4.74) with 50.0 mL of 0.20 M NaCH₃COO(aq) at 25 °C. What is the pH of this buffer?",
      "clue": "50.0 mL of 0.40 M CH₃COOH(aq) (pKa = 4.74) with 50.0 mL of 0.20 M NaCH₃COO(aq)",
      "coach": "两溶液体积相同，酸浓度（0.40 M）是共轭碱浓度（0.20 M）的两倍！先定性判断 pH 一定小于 4.74，再代入 log(碱 / 酸) = log(0.50) 精确计算。",
      "options": [
        "4.24",
        "4.44",
        "4.74",
        "5.04"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 计算摩尔数：n(CH₃COOH) = 0.0500 × 0.40 = 0.020 mol；n(CH₃COO⁻) = 0.0500 × 0.20 = 0.010 mol。\n2. 代入 Henderson-Hasselbalch 方程：\n   pH = pKa + log(n_A⁻ / n_HA) = 4.74 + log(0.010 / 0.020) = 4.74 + log(0.50) = 4.74 − 0.30 = 4.44。\n校验：酸多于碱，故 pH (4.44) < pKa (4.74)，完全合理！\n【干扰项排查】\n- A 错：忘记取对数，直接把比值 0.50 从 4.74 中减去（4.74 − 0.50 = 4.24）。\n- C 错：误以为所有缓冲液都有 pH = pKa，忽略了 [A⁻] ≠ [HA]。\n- D 错：把分子分母写反成了 log(0.40 / 0.20) = +0.30，误得 4.74 + 0.30 = 5.04。"
    },
    {
      "term": "Buffer pH After Adding Strong Base",
      "translation": "向缓冲液加入强碱后的新 pH 计算（BCA + H-H）",
      "skill": "5.F",
      "rule": "加 NaOH 使 HA 减少 Δn、A⁻ 增加 Δn，再将新摩尔比代入 H-H 方程",
      "stem": "A 1.00 L buffer solution contains 0.40 mol of a weak acid, HA (pKa = 5.00), and 0.20 mol of its conjugate base, NaA. If 0.10 mol of solid NaOH is added to this buffer with negligible change in volume, what is the new pH of the solution?",
      "clue": "0.10 mol of solid NaOH is added to this buffer",
      "coach": "先做 BCA：加入的 0.10 mol OH⁻ 与弱酸 HA 反应（HA + OH⁻ → A⁻ + H₂O），HA 减少 0.10 mol，A⁻ 同时增加 0.10 mol！看看更新后的两个摩尔数有多巧！",
      "options": [
        "4.30",
        "4.70",
        "5.00",
        "13.00"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. BCA 计量更新（HA + OH⁻ → A⁻ + H₂O）：\n   - 反应前：n(HA) = 0.40 mol，n(OH⁻) = 0.10 mol，n(A⁻) = 0.20 mol\n   - 变化量：−0.10 mol HA，−0.10 mol OH⁻，+0.10 mol A⁻\n   - 反应后：n(HA) = 0.30 mol，n(OH⁻) = 0 mol，n(A⁻) = 0.30 mol\n2. 代入 Henderson-Hasselbalch 方程：\n   pH = 5.00 + log(0.30 / 0.30) = 5.00 + log(1.0) = 5.00。\n（对比初始 pH = 5.00 + log(0.20/0.40) = 4.70，加入 0.10 mol 强碱仅令 pH 上升 0.30 单位！）\n【干扰项排查】\n- A 错：把加碱的增减方向写反，错算成 5.00 + log(0.10 / 0.50) = 4.30。\n- B 错：4.70 是加入 NaOH 之前的初始 pH。\n- D 错：完全忽略缓冲中和作用，把 0.10 mol NaOH 直接当成 0.10 M 纯强碱（pOH = 1.00 → pH = 13.00）。"
    },
    {
      "term": "Designing a Buffer for a Target pH",
      "translation": "定向选择共轭对与配比制取目标 pH 缓冲液",
      "skill": "5.F",
      "rule": "首选 pKa 最接近目标 pH 的共轭对，再用 [碱]/[酸] = 10^(pH − pKa) 求配比",
      "stem": "A biochemist needs to prepare a buffer solution with a target pH of 7.50. Based on the table above, which conjugate acid-base pair should be selected, and what molar ratio of [base] / [acid] is required?",
      "clue": "target pH of 7.50",
      "table": {
        "columns": [
          "Conjugate Acid / Base Pair",
          "pKa of Conjugate Acid (25 °C)"
        ],
        "rows": [
          [
            "CH₃COOH / CH₃COO⁻",
            "4.74"
          ],
          [
            "H₂PO₄⁻ / HPO₄²⁻",
            "7.20"
          ],
          [
            "NH₄⁺ / NH₃",
            "9.25"
          ],
          [
            "HCO₃⁻ / CO₃²⁻",
            "10.33"
          ]
        ]
      },
      "coach": "第一步从表格选出 pKa 落在 7.50 ± 1 内的唯一最佳共轭对；第二步用 log([碱]/[酸]) = 7.50 − pKa 反解出 10 的幂次（记住 10^0.30 ≈ 2.0！）。",
      "options": [
        "H₂PO₄⁻ / HPO₄²⁻ with [HPO₄²⁻] / [H₂PO₄⁻] = 2.0",
        "H₂PO₄⁻ / HPO₄²⁻ with [HPO₄²⁻] / [H₂PO₄⁻] = 0.50",
        "H₂PO₄⁻ / HPO₄²⁻ with [HPO₄²⁻] / [H₂PO₄⁻] = 1.0",
        "NH₄⁺ / NH₃ with [NH₃] / [NH₄⁺] = 0.018"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 选型：目标 pH = 7.50，表中唯有 H₂PO₄⁻ / HPO₄²⁻ 的 pKa = 7.20 位于目标 pH ± 1（6.50–8.50）最佳缓冲区间内。\n2. 算比值：7.50 = 7.20 + log([HPO₄²⁻] / [H₂PO₄⁻]) → log([HPO₄²⁻] / [H₂PO₄⁻]) = +0.30 → [HPO₄²⁻] / [H₂PO₄⁻] = 10⁰·³⁰ = 2.00 ≈ 2.0。\n校验：目标 pH (7.50) > pKa (7.20)，需要碱组分 HPO₄²⁻ 多于酸组分 H₂PO₄⁻，比值 2.0 合理。\n【干扰项排查】\n- B 错：比值 0.50 是倒置结果，制得的 pH 为 7.20 − 0.30 = 6.90 而非 7.50。\n- C 错：1.0 比值给出的是 pH = pKa = 7.20 而非 7.50。\n- D 错：NH₄⁺ 的 pKa = 9.25 偏离 7.50 高达 1.75 个单位，[NH₃]/[NH₄⁺] = 0.018 严重失衡（不在 0.1–10 有效范围内），几乎没有抗酸能力。"
    }
  ],
  "chemistry:8.10": [
    {
      "term": "Comparing Buffer Capacity and Initial pH",
      "translation": "比较不同浓度与配比缓冲液的综合容量与初始 pH",
      "skill": "6.D",
      "rule": "双向最大容量看高浓度且 1:1 配比；同比例不同浓度具有完全相同的初始 pH",
      "stem": "Four 100.0 mL buffer solutions are prepared using CH₃COOH (pKa = 4.74) and NaCH₃COO at the molarities shown in the table above. Which buffer has the GREATEST overall capacity to resist pH changes upon addition of either strong acid or strong base, and how does its initial pH compare to Buffer 1?",
      "clue": "GREATEST overall capacity to resist pH changes upon addition of either strong acid or strong base",
      "table": {
        "columns": [
          "Buffer",
          "[CH₃COOH] (M)",
          "[CH₃COO⁻] (M)"
        ],
        "rows": [
          [
            "Buffer 1",
            "0.050",
            "0.050"
          ],
          [
            "Buffer 2",
            "0.50",
            "0.50"
          ],
          [
            "Buffer 3",
            "0.50",
            "0.050"
          ],
          [
            "Buffer 4",
            "0.050",
            "0.50"
          ]
        ]
      },
      "coach": "要同时抵御外加强酸和外加强碱，需要两个组分的浓度都高！对比四个缓冲液的 [CH₃COOH] 与 [CH₃COO⁻]，再核对最佳缓冲液与 Buffer 1 的比值 [CH₃COO⁻]/[CH₃COOH]。",
      "options": [
        "Buffer 3; its initial pH is lower than that of Buffer 1.",
        "Buffer 4; its initial pH is higher than that of Buffer 1.",
        "Buffer 2; its initial pH is lower than that of Buffer 1 because it contains more CH₃COOH.",
        "Buffer 2; its initial pH is the same as that of Buffer 1."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 双向缓冲容量：四个缓冲液体积均为 100.0 mL，Buffer 2 同时拥有最高的 [CH₃COOH]（0.50 M，抗碱）和最高的 [CH₃COO⁻]（0.50 M，抗酸），因此无论加入强酸还是强碱，其综合缓冲容量都最大（为 Buffer 1 的 10 倍）。\n2. 初始 pH 比较：Buffer 2 的比值为 0.50 / 0.50 = 1.0，Buffer 1 的比值为 0.050 / 0.050 = 1.0，故二者初始 pH 完全相同（均等于 pKa = 4.74）！\n【干扰项排查】\n- A 错：Buffer 3 虽抗碱强（0.50 M 酸），但碱组分仅 0.050 M，抗酸容量很弱。\n- B 错：Buffer 4 虽抗酸强（0.50 M 碱），但酸组分仅 0.050 M，抗碱容量很弱。\n- C 错：误以为绝对浓度更高会压低 pH，忽略了缓冲液 pH 取决于共轭比值而非单一组分浓度。"
    },
    {
      "term": "Asymmetric Resistance to Strong Acid vs. Strong Base",
      "translation": "非对称缓冲液抗酸与抗碱能力的比较",
      "skill": "6.D",
      "rule": "[HA] > [A⁻] 时抗碱（OH⁻）容量大于抗酸（H₃O⁺）容量",
      "stem": "A 1.0 L buffer solution contains 0.80 M HA (pKa = 4.74) and 0.20 M NaA. Which of the following statements accurately compares this buffer's capacity to resist added strong acid versus added strong base?",
      "clue": "0.80 M HA (pKa = 4.74) and 0.20 M NaA",
      "coach": "先把两组分对应到它们中和的对象：0.80 mol 的 HA 负责中和谁？0.20 mol 的 A⁻ 负责中和谁？千万别把“酸多”误认为“更抗酸”！",
      "options": [
        "The buffer has a greater capacity to resist added H₃O⁺ because [HA] is four times greater than [A⁻].",
        "The buffer has a greater capacity to resist added OH⁻ because [HA] is greater than [A⁻], providing more moles of acid to neutralize OH⁻.",
        "The buffer has equal capacity to resist added H₃O⁺ and OH⁻ because HA and A⁻ are a conjugate pair.",
        "The buffer cannot resist either added H₃O⁺ or added OH⁻ because [HA] ≠ [A⁻]."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n外加强碱 OH⁻ 由弱酸 HA 中和（HA + OH⁻ → A⁻ + H₂O），而外加强酸 H₃O⁺ 由共轭碱 A⁻ 中和（A⁻ + H₃O⁺ → HA + H₂O）。由于 1.0 L 溶液中含 0.80 mol HA 与仅 0.20 mol A⁻，该缓冲液中和外加强碱 OH⁻ 的最大容量是中和外加强酸 H₃O⁺ 的 4 倍。\n【干扰项排查】\n- A 错：典型审题陷阱！HA 只能中和碱 OH⁻ 而不能中和酸 H₃O⁺，故 [HA] 更大对应更强的抗碱能力。\n- C 错：只有当 [HA] = [A⁻] 时抗酸和抗碱容量才相等。\n- D 错：[A⁻]/[HA] = 0.20 / 0.80 = 0.25 仍在 0.1–10 的有效缓冲范围内，对酸碱均有一定缓冲作用，只是不对称。"
    },
    {
      "term": "Buffer Exhaustion (Capacity Exceeded)",
      "translation": "外加强酸击穿缓冲容量后的 pH 计算",
      "skill": "5.F",
      "rule": "当 n(H₃O⁺)_added > n(A⁻) 时缓冲击穿，直接用剩余强酸 ÷ 总体积求 pH",
      "stem": "A 100.0 mL buffer solution contains 0.20 M HA (pKa = 4.00) and 0.20 M NaA. If 0.030 mol of HCl(g) is bubbled into the buffer with negligible change in solution volume, what is the resulting pH of the solution?",
      "clue": "0.030 mol of HCl(g) is bubbled into the buffer",
      "coach": "先算出 100.0 mL（0.100 L）缓冲液中原本究竟有多少摩尔的 A⁻！再拿它和加入的 0.030 mol HCl 比较——A⁻ 够不够用？",
      "options": [
        "4.00",
        "3.87",
        "1.00",
        "0.52"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 计算缓冲液中初始摩尔数：\n   n(HA) = 0.1000 L × 0.20 M = 0.020 mol；n(A⁻) = 0.1000 L × 0.20 M = 0.020 mol。\n2. BCA 计量反应（A⁻ + H₃O⁺ → HA + H₂O）：\n   加入的 H₃O⁺（0.030 mol）> 全部 A⁻（0.020 mol），缓冲容量被彻底击穿！\n   反应后：n(A⁻) = 0 mol，n(HA) = 0.040 mol，过量强酸 n(H₃O⁺) = 0.030 − 0.020 = 0.010 mol。\n3. 剩余强酸主导 pH（弱酸 0.40 M HA 的电离在强酸同离子压制下可完全忽略）：\n   [H₃O⁺] = 0.010 mol / 0.1000 L = 0.10 M → pH = −log(0.10) = 1.00。\n【干扰项排查】\n- A 错：4.00 是加 HCl 之前的初始缓冲 pH。\n- B 错：忘记将体积 100.0 mL 化为 0.1000 L，误把 0.20 M 直接当作 0.20 mol 错套 H-H 方程算出 4.00 + log(0.17 / 0.23) = 3.87。\n- D 错：忽略了缓冲液中 0.020 mol A⁻ 对 HCl 的中和作用，直接用全部 0.030 mol HCl 除以 0.1000 L（0.30 M → −log(0.30) = 0.52）。"
    }
  ],
  "chemistry:8.11": [
    {
      "term": "Predicting Which Salt Becomes More Soluble in Acid",
      "translation": "判断加酸（HNO₃）后哪种难溶盐溶解度显著增大",
      "skill": "6.D",
      "rule": "只有阴离子是弱酸共轭碱（或 OH⁻）的盐，加 HNO₃ 降 pH 后溶解度才显著增大",
      "stem": "A student places small amounts of four sparingly soluble ionic solids (listed in the table above) into separate beakers of water to form saturated solutions. If 0.10 M HNO₃(aq) is added to each beaker at 25 °C, which solid will exhibit a SIGNIFICANT increase in molar solubility, and why?",
      "clue": "0.10 M HNO₃(aq) is added to each beaker at 25 °C, which solid will exhibit a SIGNIFICANT increase in molar solubility",
      "table": {
        "columns": [
          "Ionic Solid",
          "Dissociation Equilibrium",
          "Parent Acid of Anion"
        ],
        "rows": [
          [
            "CaF₂(s)",
            "CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)",
            "HF (weak acid)"
          ],
          [
            "AgCl(s)",
            "AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)",
            "HCl (strong acid)"
          ],
          [
            "AgBr(s)",
            "AgBr(s) ⇌ Ag⁺(aq) + Br⁻(aq)",
            "HBr (strong acid)"
          ],
          [
            "AgI(s)",
            "AgI(s) ⇌ Ag⁺(aq) + I⁻(aq)",
            "HI (strong acid)"
          ]
        ]
      },
      "coach": "检查四个阴离子（F⁻、Cl⁻、Br⁻、I⁻）中哪一个是弱酸的共轭碱，能与 HNO₃ 提供的 H₃O⁺ 结合生成弱酸分子，从而把溶解平衡拉向右侧？",
      "options": [
        "CaF₂(s), because F⁻ reacts with H₃O⁺ to form the weak acid HF, decreasing [F⁻] so Qsp < Ksp and shifting dissolution to the right.",
        "AgCl(s), because H₃O⁺ reacts with Cl⁻ to form intact HCl molecules in water, lowering [Cl⁻].",
        "AgI(s), because I⁻ is the largest halide ion and therefore the strongest Brønsted-Lowry base.",
        "All four solids increase significantly in solubility because adding HNO₃ increases Ksp for every ionic compound."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\nF⁻ 是弱酸 HF 的共轭碱（碱性阴离子）。加入 HNO₃ 后，H₃O⁺ 与溶液中的 F⁻ 反应生成弱酸 HF（F⁻ + H₃O⁺ → HF + H₂O），使游离 [F⁻] 显著下降，离子积 Qsp = [Ca²⁺][F⁻]² 跌破 Ksp，从而推动 CaF₂(s) ⇌ Ca²⁺ + 2 F⁻ 平衡右移，摩尔溶解度大幅增大。\n【干扰项排查】\n- B 错：HCl 是强酸，在水中完全电离，Cl⁻ 不会与 H₃O⁺ 结合形成完整 HCl 分子。\n- C 错：HI 是最强的氢卤酸，故其共轭碱 I⁻ 碱性最弱（在水中几乎为零）。\n- D 错：恒温下 Ksp 绝对不随加酸而增大，且强酸阴离子盐（AgCl、AgBr、AgI）不受 HNO₃ 影响。"
    },
    {
      "term": "Molar Solubility of Mg(OH)₂ in a Buffered Solution",
      "translation": "计算难溶氢氧化物在恒定 pH 缓冲液中的摩尔溶解度",
      "skill": "5.F",
      "rule": "先由缓冲液 pH 求固定 [OH⁻]，再直接代入 s = [Mg²⁺] = Ksp / [OH⁻]²",
      "stem": "Magnesium hydroxide, Mg(OH)₂(s), has Ksp = 1.8 × 10⁻¹¹ at 25 °C. What is the molar solubility of Mg(OH)₂(s) in an aqueous solution buffered at pH = 10.00?",
      "clue": "Ksp = 1.8 × 10⁻¹¹ at 25 °C. What is the molar solubility of Mg(OH)₂(s) in an aqueous solution buffered at pH = 10.00",
      "coach": "缓冲液把 pH 牢牢锁定在 10.00！先算出恒定的 pOH 和 [OH⁻]，再代入 Mg(OH)₂ 的表达式 Ksp = [Mg²⁺][OH⁻]² 求解 [Mg²⁺]——千万别忘了给 [OH⁻] 平方！",
      "options": [
        "1.8 × 10⁻⁷ M",
        "4.5 × 10⁻⁴ M",
        "1.8 × 10⁻³ M",
        "1.6 × 10⁻⁴ M"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 由缓冲液固定 pH 求 [OH⁻]：pOH = 14.00 − 10.00 = 4.00 → [OH⁻] = 1.0 × 10⁻⁴ M（由缓冲液维持恒定）。\n2. 写出溶解平衡与 Ksp：Mg(OH)₂(s) ⇌ Mg²⁺(aq) + 2 OH⁻(aq)，Ksp = [Mg²⁺][OH⁻]²。\n3. 求解摩尔溶解度 s = [Mg²⁺]：\n   s = Ksp / [OH⁻]² = (1.8 × 10⁻¹¹) / (1.0 × 10⁻⁴)² = (1.8 × 10⁻¹¹) / (1.0 × 10⁻⁸) = 1.8 × 10⁻³ M。\n（注：纯水中 Mg(OH)₂ 饱和 pH 为 10.52、s = 1.65 × 10⁻⁴ M；在更低 pH = 10.00 的缓冲液中，溶解度扩大了十倍以上！）\n【干扰项排查】\n- A 错：忘记把 [OH⁻] 平方，误算成 1.8 × 10⁻¹¹ / 1.0 × 10⁻⁴ = 1.8 × 10⁻⁷ M。\n- B 错：误把 [OH⁻] 乘以 2 再平方（除以 4 × 10⁻⁸），混淆了缓冲固定浓度与纯水 2s 计量。\n- D 错：1.65 × 10⁻⁴ M 是 Mg(OH)₂ 在纯水中的溶解度（由 4s³ = Ksp 算出），忽略了溶液已被缓冲在 pH = 10.00。"
    },
    {
      "term": "Distinguishing pH Effects from Common-Ion Effects",
      "translation": "区分纯 pH 效应（HNO₃）与同离子效应（HCl）对 AgCl 溶解度的影响",
      "skill": "6.E",
      "rule": "AgCl 加 HNO₃ 无反应→溶解度不变；加 HCl 引入同离子 Cl⁻ → Qsp > Ksp 溶解度降低",
      "stem": "A saturated aqueous solution of AgCl(s) in contact with excess solid AgCl is divided equally into two beakers at 25 °C. A small volume of 0.10 M HNO₃(aq) is added to Beaker 1, and an equal volume of 0.10 M HCl(aq) is added to Beaker 2. Which prediction correctly describes the effect on the solubility of AgCl(s) in each beaker?",
      "clue": "0.10 M HNO₃(aq) is added to Beaker 1, and an equal volume of 0.10 M HCl(aq) is added to Beaker 2",
      "coach": "虽然两杯都加入了强酸并降低了 pH，但请仔细对照两种酸带来的阴离子（NO₃⁻ vs Cl⁻）！Cl⁻ 既不会与 H₃O⁺ 结合，又刚好是 AgCl 溶解平衡的产物之一！",
      "options": [
        "The solubility of AgCl increases in both Beaker 1 and Beaker 2 because lowering the pH always dissolves ionic solids.",
        "The solubility of AgCl decreases in Beaker 1 and increases in Beaker 2 because HCl is a stronger acid than HNO₃.",
        "The solubility of AgCl is unchanged in both Beaker 1 and Beaker 2 because Cl⁻ is the conjugate base of a strong acid.",
        "The solubility of AgCl is essentially unchanged in Beaker 1 (no protonation of Cl⁻), whereas the solubility of AgCl decreases in Beaker 2 because added Cl⁻ introduces a common-ion effect (Qsp > Ksp)."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n溶解平衡为 AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)。\n- 烧杯 1（加 HNO₃）：H₃O⁺ 无法质子化强酸阴离子 Cl⁻，且 NO₃⁻ 为旁观离子，故纯 pH 降低对 AgCl 溶解度几乎无影响。\n- 烧杯 2（加 HCl）：虽然同样是加酸，但 HCl 完全电离引入了大量同离子 Cl⁻，使 Qsp = [Ag⁺][Cl⁻] > Ksp，平衡向左移动析出更多 AgCl(s)，因此溶解度降低（归因于同离子效应而非 pH 效应）！\n【干扰项排查】\n- A 错：误以为降低 pH 能提高所有难溶盐的溶解度，且忽略了 HCl 的同离子抑制。\n- B 错：HCl 与 HNO₃ 在水中皆为强酸，且均不能通过质子化 Cl⁻ 提高 AgCl 溶解度。\n- C 错：正确分析了烧杯 1，却漏掉了烧杯 2 中 HCl 自带的同离子 Cl⁻ 对溶解平衡的抑制作用。"
    }
  ],
  "chemistry:9.1": [
    {
      "term": "Predicting ΔS° Sign via Δngas",
      "translation": "利用气体摩尔数变化判断 ΔS° 正负",
      "skill": "6.C",
      "rule": "只数气体 (g) 系数：Δngas > 0 → 气态产物增多、微观状态数大增 → ΔS° > 0",
      "stem": "For which of the following chemical reactions is the standard entropy change, ΔS°, predicted to be positive?",
      "clue": "standard entropy change, ΔS°, predicted to be positive",
      "coach": "逐个统计每个反应方程式左右两边标有 (g) 的气态物质总系数，找出 Δngas > 0（生成更多气体分子）的选项！",
      "options": [
        "CaCO₃(s) → CaO(s) + CO₂(g)",
        "2SO₂(g) + O₂(g) → 2SO₃(g)",
        "NH₃(g) + HCl(g) → NH₄Cl(s)",
        "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n在 CaCO₃(s) → CaO(s) + CO₂(g) 中，反应物无气体（0 mol 气体），产物生成 1 mol CO₂(g)，因此 Δngas = 1 − 0 = +1 mol。由有序离子晶体产生自由运动的气体分子，粒子空间分散度与可及微观状态数大幅增加，故 ΔS° > 0。\n【干扰项排查】\n- B 错：3 mol 气体转化为 2 mol 气体，Δngas = 2 − 3 = −1 < 0，气体分子数减少，ΔS° < 0。\n- C 错：2 mol 气体完全凝结为 1 mol 固体，Δngas = 0 − 2 = −2 < 0，熵大幅减小（ΔS° ≪ 0）。\n- D 错：溶液中自由移动的水合离子结合为高度有序的 AgCl(s) 晶格，微粒运动自由度降低，ΔS° < 0。"
    },
    {
      "term": "Particulate Explanation of Isothermal Gas Expansion",
      "translation": "气体恒温膨胀熵增的微观解释",
      "skill": "1.B",
      "rule": "恒温膨胀：温度不变 → 平均动能不变；体积增大 → 空间可及微观状态数增多 → ΔS > 0",
      "stem": "A 1.0 L glass bulb containing 0.10 mol of Ar(g) at 298 K is connected via a stopcock to an evacuated 1.0 L bulb. When the stopcock is opened at constant temperature (298 K), the gas expands to fill both bulbs (total volume 2.0 L). Which statement best explains why ΔS > 0 for this process?",
      "clue": "expands to fill both bulbs (total volume 2.0 L)",
      "coach": "紧扣题干中的“at constant temperature (298 K)”：温度不变决定了分子的平均动能和速率分布都不会变，那么体积翻倍究竟改变了什么微观量？",
      "options": [
        "The average kinetic energy of the Ar atoms increases as they move into the second bulb.",
        "The intermolecular attractions between Ar atoms strengthen as the pressure decreases.",
        "The Ar atoms occupy a larger volume, increasing the number of accessible spatial microstates.",
        "The total number of Ar atoms doubles when the volume doubles."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n在恒温下将 0.10 mol Ar(g) 的体积从 1.0 L 扩大至 2.0 L 时，每个氩原子可占据的空间位置翻倍，整个体系的粒子空间排布组合数（accessible spatial microstates，物质分散度）呈指数级增加，因此 ΔS > 0。\n【干扰项排查】\n- A 错：理想气体平均动能仅取决于绝对温度 T；因为温度恒定为 298 K，所以平均动能不变。\n- B 错：压强减小导致原子平均间距增大，本就极弱的伦敦色散力进一步减弱而非增强，且这不是膨胀熵增的原因。\n- D 错：封闭体系中原子总数守恒（始终为 0.10 mol），绝不会随体积翻倍。"
    },
    {
      "term": "Comparing Relative Magnitudes of ΔS°",
      "translation": "比较不同反应 ΔS° 的相对大小",
      "skill": "6.D",
      "rule": "Δngas 越负（减少的气体摩尔数越多），体系熵减越剧烈（ΔS° 最负）",
      "stem": "Based on the balanced chemical equations in the table above, which reaction is expected to have the most negative standard entropy change, ΔS°, at 298 K?",
      "clue": "most negative standard entropy change, ΔS°",
      "table": {
        "columns": [
          "Reaction",
          "Balanced Chemical Equation"
        ],
        "rows": [
          [
            "Reaction 1",
            "H₂(g) + Cl₂(g) → 2HCl(g)"
          ],
          [
            "Reaction 2",
            "2H₂(g) + O₂(g) → 2H₂O(l)"
          ],
          [
            "Reaction 3",
            "N₂(g) + 3H₂(g) → 2NH₃(g)"
          ],
          [
            "Reaction 4",
            "CO₂(s) → CO₂(g)"
          ]
        ]
      },
      "coach": "把表格中四个反应的 Δngas 全部算出来并留意物态标注：Reaction 2 的产物是液态水 H₂O(l) 而非水蒸气，数清楚消耗了多少摩尔气体！",
      "options": [
        "Reaction 1, because diatomic molecules are broken to form polar molecules.",
        "Reaction 2, because 3 mol of gaseous reactants are converted into condensed liquid with Δngas = −3.",
        "Reaction 3, because four molecules combine to form two polyatomic molecules with Δngas = −2.",
        "Reaction 4, because a solid sublimes into a gas."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n逐一计算四个反应的气体摩尔数变化 Δngas：\n- Reaction 1：2 − (1 + 1) = 0 mol，ΔS° 接近零（略正）。\n- Reaction 2：0 − (2 + 1) = −3 mol（3 mol 气体完全凝结为液态 H₂O(l)），减少的气体摩尔数最多，微观状态数缩减最剧烈，因此 ΔS° 最负（实测约 −326.7 J/(mol·K)）。\n- Reaction 3：2 − (1 + 3) = −2 mol，ΔS° 为负（约 −198.1 J/(mol·K)），但负值幅度小于 Reaction 2。\n- Reaction 4：1 − 0 = +1 mol（升华），ΔS° 显著为正。\n【干扰项排查】\n- A 错：Δngas = 0，熵变极小。\n- C 错：Δngas = −2，虽为明显熵减，但不如 Reaction 2（Δngas = −3）剧烈。\n- D 错：固→气升华使粒子自由度剧增，ΔS° > 0 而非最负。"
    }
  ],
  "chemistry:9.2": [
    {
      "term": "Calculating ΔS°rxn from Tabulated S° Values",
      "translation": "由标准摩尔绝对熵表计算 ΔS°rxn",
      "skill": "5.F",
      "rule": "ΔS°rxn = Σ n S°(产物) − Σ m S°(反应物)，单质 O₂(g) 绝对不能漏算",
      "stem": "Using the standard molar entropy data in the table above, what is the standard entropy change, ΔS°rxn, for the reaction 2SO₂(g) + O₂(g) → 2SO₃(g) at 298 K?",
      "clue": "2SO₂(g) + O₂(g) → 2SO₃(g)",
      "table": {
        "columns": [
          "Substance",
          "S° at 298 K (J·mol⁻¹·K⁻¹)"
        ],
        "rows": [
          [
            "SO₂(g)",
            "248.2"
          ],
          [
            "O₂(g)",
            "205.2"
          ],
          [
            "SO₃(g)",
            "256.8"
          ]
        ]
      },
      "coach": "先看 Δngas = 2 − 3 = −1，所以结果必为负值！代入 ΔS°rxn = 2 S°(SO₃) − [2 S°(SO₂) + 1 S°(O₂)]，千万别漏乘系数 2，也绝不能把 O₂(g) 设为 0！",
      "options": [
        "+188.0 J/(mol rxn·K)",
        "+17.2 J/(mol rxn·K)",
        "−196.6 J/(mol rxn·K)",
        "−188.0 J/(mol rxn·K)"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n按公式 ΔS°rxn = Σ n S°(products) − Σ m S°(reactants) 计算：\n- 产物总熵：2 × 256.8 = 513.6 J/(mol rxn·K)\n- 反应物总熵：2 × 248.2 + 1 × 205.2 = 496.4 + 205.2 = 701.6 J/(mol rxn·K)\n- ΔS°rxn = 513.6 − 701.6 = −188.0 J/(mol rxn·K)。\n负号与反应气体摩尔数减少（Δngas = 2 − 3 = −1）完全一致。\n【干扰项排查】\n- A 错：减法顺序写反，算成了 Reactants − Products = +188.0。\n- B 错：误以为单质 O₂(g) 的 S° = 0，错算成 513.6 − 496.4 = +17.2。\n- C 错：忘记乘方程式系数 2，错算成 256.8 − (248.2 + 205.2) = −196.6。"
    },
    {
      "term": "Why Elements Have Positive Absolute Entropy",
      "translation": "为何标准态单质的绝对熵 S° 大于零",
      "skill": "6.D",
      "rule": "第三定律零点是 0 K 完美晶体；298 K 下单质微粒具备热运动与多种可及微观状态，故 S° > 0",
      "stem": "At 298 K and 1 atm, the standard enthalpy of formation, ΔH°f, of O₂(g) is 0 kJ/mol, whereas its standard molar entropy, S°, is +205.2 J/(mol·K). Which of the following best explains why S° of O₂(g) is positive rather than zero?",
      "clue": "why S° of O₂(g) is positive rather than zero",
      "coach": "对比 ΔH°f 与 S° 的“零点基准”有何根本不同：一个是人为定义的 298 K 稳定单质基准，另一个是热力学第三定律的绝对零点！",
      "options": [
        "Breaking the O=O double bond in O₂(g) requires an input of energy at 298 K.",
        "Absolute entropy is referenced to a perfect crystal at 0 K, so O₂(g) molecules at 298 K possess significant translational, rotational, and vibrational motion across many microstates.",
        "O₂(g) is a diatomic element rather than a monatomic noble gas, so its standard state is not assigned a value of zero.",
        "The formation of O₂(g) from oxygen atoms is thermodynamically unfavorable at 298 K."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n根据热力学第三定律，熵的绝对零点是 0 K 时的完美晶体（S = 0）。在 298 K 和 1 atm 下，O₂(g) 处于气态，分子具有剧烈的平动、转动和振动运动，占据海量空间与能量微观状态，因此其绝对熵必然远大于零（+205.2 J/(mol·K)）。相反，ΔH°f = 0 只是以 298 K 最稳定单质为相对零点的人为约定。\n【干扰项排查】\n- A 错：S°(O₂) 描述的是完整 O₂(g) 分子的绝对熵，并不涉及断裂 O=O 键。\n- C 错：即便是单原子惰性气体（如 He(g)、Ne(g)）在 298 K 下也有很大的正绝对熵（S° > 0），并非因为 O₂ 是双原子分子。\n- D 错：两个氧原子结合形成 O₂(g) 强烈放热且在 298 K 极度有利，且这与绝对熵零点定义无关。"
    },
    {
      "term": "Solving for an Unknown Standard Molar Entropy",
      "translation": "由 ΔS°rxn 反求未知物质的标准摩尔熵",
      "skill": "5.F",
      "rule": "列出 ΔS°rxn = Σ产 − Σ反 方程，解出系数×S° 后务必除以对应计量系数",
      "stem": "For the synthesis of ammonia, N₂(g) + 3H₂(g) → 2NH₃(g), the standard entropy change is ΔS°rxn = −198.1 J/(mol rxn·K) at 298 K. Based on the data in the table above, what is the standard molar entropy, S°, of NH₃(g) at 298 K?",
      "clue": "standard molar entropy, S°, of NH₃(g)",
      "table": {
        "columns": [
          "Substance",
          "S° at 298 K (J·mol⁻¹·K⁻¹)"
        ],
        "rows": [
          [
            "N₂(g)",
            "191.6"
          ],
          [
            "H₂(g)",
            "130.7"
          ],
          [
            "NH₃(g)",
            "?"
          ]
        ]
      },
      "coach": "先把方程式代入 ΔS°rxn = 2 S°(NH₃) − [S°(N₂) + 3 S°(H₂)]：算出反应物总熵后，将 −198.1 移项求出 2 S°(NH₃)，最后千万别忘记除以 2！",
      "options": [
        "192.8 J/(mol·K)",
        "385.6 J/(mol·K)",
        "390.9 J/(mol·K)",
        "62.1 J/(mol·K)"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 写出反应熵变公式：ΔS°rxn = 2 S°(NH₃) − [1 S°(N₂) + 3 S°(H₂)]。\n2. 计算反应物总绝对熵：191.6 + 3(130.7) = 191.6 + 392.1 = 583.7 J/(mol rxn·K)。\n3. 代入 ΔS°rxn = −198.1：−198.1 = 2 S°(NH₃) − 583.7 ⇒ 2 S°(NH₃) = 583.7 − 198.1 = 385.6 J/(mol rxn·K)。\n4. 除以系数 2 得每摩尔绝对熵：S°(NH₃) = 385.6 / 2 = 192.8 J/(mol·K)。\n【干扰项排查】\n- B 错：求出了 2 S°(NH₃) = 385.6 后忘记除以计量系数 2。\n- C 错：移项符号弄错，把 −198.1 当成 +198.1 相加，错算成 (583.7 + 198.1)/2 = 390.9。\n- D 错：忘记把 H₂(g) 的 S° 乘以系数 3，错算成 (191.6 + 130.7 − 198.1)/2 = 62.1。"
    }
  ],
  "chemistry:9.3": [
    {
      "term": "Interpreting ΔG° vs T Linear Plot",
      "translation": "由 ΔG°–T 直线图解析 ΔH°、ΔS° 与有利温区",
      "skill": "5.D",
      "rule": "ΔG° = (−ΔS°)T + ΔH°：纵截距 = ΔH°，斜率的相反数 = ΔS°，ΔG° < 0 对应有利温区",
      "stem": "The graph above shows ΔG° as a function of absolute temperature T (in K) for a chemical reaction. The straight line has a y-intercept of +40 kJ/mol at T = 0 K, crosses ΔG° = 0 at T = 400 K, and has a slope of −0.10 kJ/(mol·K). Which of the following correctly gives ΔH°, ΔS°, and the temperature range where the reaction is thermodynamically favored?",
      "clue": "y-intercept of +40 kJ/mol at T = 0 K, crosses ΔG° = 0 at T = 400 K",
      "figure": "chem-fig-gibbs-table",
      "coach": "对照直线方程 ΔG° = (−ΔS°)T + ΔH°：纵截距直接等于 ΔH°；直线向下倾斜（斜率 −0.10 kJ/(mol·K)），记住 slope = −ΔS° 且要换算成 J/(mol·K)；最后看哪段温度位于 ΔG° < 0 下方！",
      "options": [
        "ΔH° = +40 kJ/mol, ΔS° = −100 J/(mol·K); favored only at T < 400 K",
        "ΔH° = −40 kJ/mol, ΔS° = +100 J/(mol·K); favored at all temperatures",
        "ΔH° = +40 kJ/mol, ΔS° = +100 J/(mol·K); favored only at T > 400 K",
        "ΔH° = +40 kJ/mol, ΔS° = +0.10 J/(mol·K); favored only at T > 400 K"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n将 ΔG° = ΔH° − TΔS° 写成线性形式 ΔG° = (−ΔS°)T + ΔH°：\n1. 纵截距（T = 0 K 处）：ΔH° = +40 kJ/mol > 0（吸热反应）。\n2. 斜率：slope = −ΔS° = −0.10 kJ/(mol·K) ⇒ ΔS° = +0.10 kJ/(mol·K) = +100 J/(mol·K) > 0（熵增）。\n3. 有利温区：当 T > 400 K 时，直线进入 ΔG° < 0 区域，此时 −TΔS° 负值幅度超过 +ΔH°，反应热力学有利（验算：Teq = 40 / 0.10 = 400 K）。\n【干扰项排查】\n- A 错：忘记斜率公式中的负号，误把斜率 −0.10 当作 ΔS° < 0，并把有利温区看反。\n- B 错：纵截距明确为 +40 kJ/mol 而非 −40 kJ/mol。\n- D 错：把斜率数值 +0.10 直接套用 J/(mol·K) 单位，漏乘了 1000（kJ → J 换算错误）。"
    },
    {
      "term": "Calculating ΔG° with Unit Conversion",
      "translation": "利用 ΔG° = ΔH° − TΔS° 精确计算自由能变",
      "skill": "5.F",
      "rule": "先将 ΔS° 除以 1000 化为 kJ/(mol·K)，温度化为 K，再代入 ΔG° = ΔH° − TΔS°",
      "stem": "For the reaction N₂(g) + 3H₂(g) → 2NH₃(g), ΔH° = −92.2 kJ/mol rxn and ΔS° = −198.8 J/(mol rxn·K). What is the value of ΔG° for this reaction at 25 °C (298 K), and is the reaction thermodynamically favored under standard conditions at this temperature?",
      "clue": "ΔH° = −92.2 kJ/mol rxn and ΔS° = −198.8 J/(mol rxn·K)",
      "coach": "两道经典防错检查：① 把 ΔS° = −198.8 J/(mol·K) 除以 1000 变成 −0.1988 kJ/(mol·K)；② 注意表达式是“减去 T×(负值)”，即负负得正！温度必须用 298 K！",
      "options": [
        "−151.4 kJ/mol rxn; thermodynamically favored",
        "−33.0 kJ/mol rxn; thermodynamically favored",
        "−87.2 kJ/mol rxn; thermodynamically favored",
        "+59,150 kJ/mol rxn; thermodynamically unfavored"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 统一单位：ΔS° = −198.8 J/(mol rxn·K) ÷ 1000 = −0.1988 kJ/(mol rxn·K)，T = 298 K。\n2. 代入公式：ΔG° = ΔH° − TΔS° = −92.2 − (298)(−0.1988) = −92.2 + 59.24 = −32.96 ≈ −33.0 kJ/mol rxn。\n3. 因为 ΔG° < 0，该反应在 298 K 标准条件下热力学有利（thermodynamically favored）。\n【干扰项排查】\n- A 错：忽略了 ΔS° 的负号，错算成 −92.2 − 59.24 = −151.4 kJ/mol rxn。\n- C 错：直接代入摄氏温度 T = 25 °C 而非 298 K，错算成 −92.2 + 25(0.1988) = −87.2 kJ/mol rxn。\n- D 错：未将 ΔS° 从 J 换算为 kJ，错算成 −92.2 − 298(−198.8) = +59,150 kJ/mol rxn。"
    },
    {
      "term": "Predicting Temperature Dependence from Reaction Equation and ΔH°",
      "translation": "由 ΔH° 与 Δngas 联合判断热力学有利温区",
      "skill": "6.D",
      "rule": "ΔH° < 0 且 Δngas < 0（ΔS° < 0）→ 焓驱动反应，仅低温下热力学有利",
      "stem": "Consider the exothermic gas-phase reaction 2NO(g) + O₂(g) → 2NO₂(g), for which ΔH° = −114 kJ/mol rxn. Which statement correctly predicts the sign of ΔS° and the temperature conditions under which this reaction is thermodynamically favored?",
      "clue": "2NO(g) + O₂(g) → 2NO₂(g), for which ΔH° = −114 kJ/mol rxn",
      "coach": "先由 Δngas 判断 ΔS° 的符号，再结合已知 ΔH° < 0 放入四象限判据：在 ΔG° = ΔH° − TΔS° 中，随着温度升高，−TΔS° 项会朝什么方向变化？",
      "options": [
        "ΔS° < 0; the reaction is thermodynamically favored only at sufficiently low temperatures.",
        "ΔS° < 0; the reaction is thermodynamically favored only at sufficiently high temperatures.",
        "ΔS° > 0; the reaction is thermodynamically favored at all temperatures.",
        "ΔS° < 0; the reaction is thermodynamically unfavored at all temperatures."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 由反应方程式得 Δngas = 2 − (2 + 1) = −1 < 0，气体分子数减少导致可及微观状态数降低，因此 ΔS° < 0。\n2. 已知 ΔH° = −114 kJ/mol rxn < 0（放热有利）而 ΔS° < 0（熵减不利），故 −TΔS° > 0。只有在温度足够低时，|ΔH°| > |TΔS°|，ΔG° < 0（焓驱动、低温有利）；温度过高时 +|TΔS°| 超过 |ΔH°|，反应将变为热力学不利。\n【干扰项排查】\n- B 错：将低温有利与高温有利（ΔH° > 0, ΔS° > 0）混淆。\n- C 错：误判气体摩尔数变化为熵增。\n- D 错：只有在 ΔH° > 0 且 ΔS° < 0 时才在所有温度下均不利，而本题 ΔH° < 0。"
    }
  ],
  "chemistry:9.4": [
    {
      "term": "Kinetic Control in Diamond-to-Graphite Conversion",
      "translation": "金刚石转变为石墨的动力学控制解释",
      "skill": "6.E",
      "rule": "ΔG° < 0 却在常温无明显转化 → 必因极高活化能 Eₐ（动力学控制），而非热力学不利",
      "stem": "At 298 K and 1 atm, the conversion of diamond to graphite, C(diamond) → C(graphite), has ΔG° = −2.9 kJ/mol. Despite this negative value of ΔG°, a diamond ring shows no observable conversion to graphite even after centuries. Which of the following best explains this observation?",
      "clue": "has ΔG° = −2.9 kJ/mol. Despite this negative value of ΔG°, a diamond ring shows no observable conversion",
      "coach": "ΔG° = −2.9 kJ/mol 明确为负，说明热力学上是有利的（K > 1）；既然方向有利却几百年都不变，问题一定出在动力学（路径能垒）上！",
      "options": [
        "The magnitude of ΔG° (−2.9 kJ/mol) is too small for the reaction to be thermodynamically favored.",
        "The equilibrium constant K for the conversion is less than 1 at 298 K.",
        "The entropy change ΔS° is negative, which stops the reaction from proceeding.",
        "The reaction is under kinetic control because breaking strong covalent C–C bonds in the diamond network requires a very high activation energy (Eₐ)."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\nΔG° = −2.9 kJ/mol < 0 说明金刚石转化为石墨在 298 K 下是热力学有利的（K > 1）。之所以百年间几乎无法观测到转化，是因为金刚石中碳原子由强三维共价键网络牢牢锁住，重排成石墨所需的活化能 Eₐ 极其庞大，使常温下速率常数 k 几乎为零，属于典型的动力学控制（kinetic control）。\n【干扰项排查】\n- A 错：只要 ΔG° < 0 即为热力学有利，且反应极慢与 ΔG° 数值大小无关。\n- B 错：由 ΔG° = −RT ln K 知，ΔG° < 0 必然对应 K > 1（本题 K ≈ 3.2）。\n- C 错：实际上石墨层间束缚弱于金刚石三维网状结构，ΔS° 略为正值，且 ΔS° 的效应已全部计入 ΔG° 中。"
    },
    {
      "term": "Effect of a Catalyst on Eₐ, Rate, ΔG°, and K",
      "translation": "催化剂对活化能、速率与热力学参数的影响",
      "skill": "6.E",
      "rule": "催化剂提供低 Eₐ 新途径加快反应，但 ΔH°、ΔG°、K 严格保持不变",
      "stem": "Aqueous hydrogen peroxide decomposes according to 2H₂O₂(aq) → 2H₂O(l) + O₂(g), with ΔG° = −233 kJ/mol rxn at 298 K. At room temperature, the uncatalyzed decomposition is very slow, but adding a small amount of MnO₂(s) causes rapid bubbling of O₂(g). How does the addition of MnO₂(s) affect the activation energy (Eₐ), ΔG°, and equilibrium constant (K) of this reaction?",
      "clue": "adding a small amount of MnO₂(s) causes rapid bubbling",
      "coach": "区分催化剂能改什么、绝不能改什么：催化剂只改变反应途径（动力学），不改变反应物和产物的始末态能量（热力学）！",
      "options": [
        "Eₐ decreases, ΔG° becomes more negative, and K increases.",
        "Eₐ decreases, while both ΔG° and K remain unchanged.",
        "Eₐ remains unchanged, ΔG° becomes more negative, and K remains unchanged.",
        "Eₐ decreases, ΔG° remains unchanged, and K increases."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\nMnO₂(s) 作为多相催化剂，为 H₂O₂ 分解提供了一条活化能 Eₐ 更低的新反应机理，从而大幅提高分子有效碰撞比例与反应速率（快速冒泡）。然而催化剂不改变反应物（H₂O₂）与产物（H₂O、O₂）的自由能，因此状态函数 ΔG° 保持不变；又因 ΔG° = −RT ln K 且温度 T 恒定，平衡常数 K 也完全不变。\n【干扰项排查】\n- A 错：催化剂绝不能让 ΔG° 更负或增大 K。\n- C 错：催化剂的核心作用就是降低 Eₐ，而非改变 ΔG°。\n- D 错：既然 ΔG° 与 T 均不变，由 ΔG° = −RT ln K 可知 K 必然不变。"
    },
    {
      "term": "Comparing Thermodynamic Favorability vs Reaction Rate",
      "translation": "由数据表区分最热力学有利与最快反应",
      "skill": "6.D",
      "rule": "热力学有利性只看 ΔG°（越负越有利），速率快慢只看 Eₐ（越小越快）",
      "stem": "Thermodynamic and kinetic parameters at 298 K for three reactions with similar frequency factors (A), identical rate-law orders, and equal initial reactant concentrations are shown in the table above. Based on these data, which of the following statements is best supported?",
      "clue": "three reactions with similar frequency factors (A)",
      "table": {
        "columns": [
          "Reaction",
          "ΔG° (kJ/mol rxn)",
          "Eₐ (kJ/mol rxn)"
        ],
        "rows": [
          [
            "Reaction X",
            "−180",
            "210"
          ],
          [
            "Reaction Y",
            "−35",
            "45"
          ],
          [
            "Reaction Z",
            "+60",
            "80"
          ]
        ]
      },
      "coach": "把三组数据的两列分开读：ΔG° 列决定谁最热力学有利（越负越有利，正值不利）；在指前因子 A 近似相同时，Eₐ 列决定谁在 298 K 速率最快（越小越快）！",
      "options": [
        "Reaction X has the fastest initial rate at 298 K because it has the most negative ΔG°.",
        "Reaction Z is thermodynamically favored at 298 K because its activation energy is lower than that of Reaction X.",
        "Reaction Y proceeds at the fastest rate at 298 K, even though Reaction X is more thermodynamically favored.",
        "Reaction X will not reach equilibrium even if a suitable catalyst is added, because its Eₐ exceeds |ΔG°|."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 比较热力学有利性（看 ΔG°）：Reaction X（−180 kJ/mol）比 Reaction Y（−35 kJ/mol）更负，因此 Reaction X 在热力学上最有利（K 最大）；Reaction Z（+60 kJ/mol > 0）热力学不利。\n2. 比较 298 K 反应速率（看 Eₐ）：在指前因子 A 相近时，由 k = A \\(e^{-E_a/(RT)}\\) 可知 Eₐ 越小速率常数 k 越大。Reaction Y 的 Eₐ = 45 kJ/mol 最小，因此速率最快；Reaction X 虽热力学最有利，却因 Eₐ = 210 kJ/mol 极高而处于动力学控制。\n【干扰项排查】\n- A 错：混淆热力学与动力学，最负的 ΔG° 不代表速率最快。\n- B 错：Reaction Z 的 ΔG° = +60 kJ/mol > 0，在 298 K 下热力学不利，Eₐ 低不能改变其热力学不利的事实。\n- D 错：合适的催化剂能够大幅降低 Reaction X 的 Eₐ，使其迅速达到平衡；且 Eₐ 与 |ΔG°| 的相对大小并不阻止平衡建立。"
    }
  ],
  "chemistry:9.5": [
    {
      "term": "Calculating ΔG° from Equilibrium Constant K",
      "translation": "由平衡常数 K 计算标准自由能变 ΔG°",
      "skill": "5.F",
      "rule": "ΔG° = −RT ln K，取 R = 8.314 J/(mol·K) 与自然对数 ln，结果除以 1000 得 kJ/mol rxn",
      "stem": "A weak monoprotic acid HA ionizes in water according to HA(aq) + H₂O(l) ⇌ H₃O⁺(aq) + A⁻(aq) with an equilibrium constant Ka = 2.0 × 10⁻⁵ at 298 K. What is the standard Gibbs free energy change, ΔG°, for this ionization at 298 K? (R = 8.314 J·mol⁻¹·K⁻¹)",
      "clue": "equilibrium constant Ka = 2.0 × 10⁻⁵ at 298 K",
      "coach": "第一步先判号：Ka = 2.0 × 10⁻⁵ 远小于 1，所以 ΔG° 必然为正！第二步用自然对数 ln(2.0 × 10⁻⁵) 乘以 −(8.314)(298)，最后别忘了把 J 除以 1000 换算成 kJ！",
      "options": [
        "+26.8 kJ/mol rxn",
        "−26.8 kJ/mol rxn",
        "+11.6 kJ/mol rxn",
        "+2.68 × 10⁴ kJ/mol rxn"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 因为 Ka = 2.0 × 10⁻⁵ < 1，反应物占优，故 ΔG° 必为正值。\n2. 代入 ΔG° = −RT ln K：ΔG° = −(8.314 J·mol⁻¹·K⁻¹)(298 K) ln(2.0 × 10⁻⁵) = −(2477.6 J/mol)(−10.820) = +26,807 J/mol rxn。\n3. 除以 1000 化为千焦：ΔG° = +26.8 kJ/mol rxn。\n【干扰项排查】\n- B 错：符号取反；ΔG° < 0 对应的是 K > 1 而非 K < 1。\n- C 错：误用常用对数 log₁₀(2.0 × 10⁻⁵) = −4.699 代替自然对数 ln，错算成 +11.6 kJ/mol rxn。\n- D 错：把焦耳结果 +26,807 J/mol 直接标成了 kJ/mol rxn，漏除以 1000。"
    },
    {
      "term": "Calculating Equilibrium Constant K from ΔG°",
      "translation": "由标准自由能变 ΔG° 反求平衡常数 K",
      "skill": "5.F",
      "rule": "先把 ΔG° 从 kJ 乘 1000 化为 J，再算 K = \\(e^{-\\Delta G^\\circ / (RT)}\\)",
      "stem": "At 298 K, a chemical reaction has a standard Gibbs free energy change of ΔG° = −11.4 kJ/mol rxn. What is the approximate value of the equilibrium constant K for this reaction at 298 K? (R = 8.314 J·mol⁻¹·K⁻¹)",
      "clue": "ΔG° = −11.4 kJ/mol rxn",
      "coach": "先判大小：ΔG° = −11.4 kJ/mol < 0，所以 K 必然大于 1！代入 K = \\(e^{-\\Delta G^\\circ / (RT)}\\) 时，切记先把 −11.4 kJ 乘 1000 化为 −11,400 J，并用 \\(e^x\\) 而非 \\(10^x\\)！",
      "options": [
        "1.0 × 10⁻²",
        "1.0",
        "4.0 × 10⁴",
        "1.0 × 10²"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 换算单位：ΔG° = −11.4 kJ/mol rxn × 1000 J/kJ = −11,400 J/mol rxn。\n2. 计算指数项：−ΔG° / (RT) = −(−11,400) / (8.314 × 298) = 11,400 / 2477.6 = +4.601。\n3. 取自然指数：K = \\(e^{4.601}\\) = 99.6 ≈ 1.0 × 10² > 1，与 ΔG° < 0（产物占优）完全吻合。\n【干扰项排查】\n- A 错：漏掉公式中的负号，算成 \\(e^{-4.601}\\) = 1.0 × 10⁻² < 1。\n- B 错：忘记把 −11.4 kJ 乘 1000 化为 J，错算成 \\(e^{11.4/2477.6}\\) = \\(e^{0.0046}\\) = 1.0。\n- C 错：误用 \\(10^{4.601}\\) = 4.0 × 10⁴ 代替 \\(e^{4.601}\\)。"
    },
    {
      "term": "Distinguishing ΔG vs ΔG° for a Reaction with ΔG° > 0",
      "translation": "理解 ΔG° > 0 时纯反应物体系如何趋向平衡（ΔG vs ΔG°）",
      "skill": "6.D",
      "rule": "ΔG° > 0 对应 0 < K < 1；纯反应物（Q = 0 < K）仍会正向生成少量产物，直至 Q = K 且 ΔG = 0",
      "stem": "For the gas-phase isomerization A(g) ⇌ B(g) at 298 K, ΔG° = +12.0 kJ/mol rxn. Pure A(g) at 1.0 atm is introduced into an evacuated rigid flask at 298 K and allowed to reach equilibrium. Which of the following correctly describes the system as it approaches and reaches equilibrium?",
      "clue": "ΔG° = +12.0 kJ/mol rxn. Pure A(g) at 1.0 atm is introduced into an evacuated rigid flask",
      "coach": "起初烧瓶里完全没有产物 B（所以 Q = 0），而 K 即使小于 1 也严格大于 0！比较起始 Q 与 K，再区分平衡时哪一个自由能变为 0。",
      "options": [
        "No B(g) forms at all because ΔG° > 0 means the forward reaction cannot occur under any conditions.",
        "Some B(g) forms until Q = K < 1, at which point the reactants predominate and ΔG = 0 while ΔG° remains +12.0 kJ/mol rxn.",
        "The reaction proceeds until equal partial pressures of A(g) and B(g) are present, at which point ΔG° becomes 0.",
        "The equilibrium constant K is negative, so A(g) remains completely unreacted."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. ΔG° = +12.0 kJ/mol rxn > 0 对应平衡常数 K = \\(e^{-12000/2478}\\) ≈ 7.9 × 10⁻³，满足 0 < K < 1。\n2. 起始只有纯 A(g)，因此 Q = P(B) / P(A) = 0 < K，此刻非标准自由能变 ΔG < 0，体系会正向转化生成少量 B(g)，直到 Q 增大至等于 K（此时 A 仍占绝对多数，reactants predominate）。\n3. 抵达平衡时，实时自由能变 ΔG = 0，而固定温度下的标准自由能变 ΔG° 依然恒为 +12.0 kJ/mol rxn。\n【干扰项排查】\n- A 错：ΔG° > 0 仅表示标准态（Q = 1）下正向不利，并不妨碍 Q = 0 的纯反应物正向生成少量产物达到平衡。\n- C 错：平衡时 P(B) / P(A) = K ≪ 1 而非相等，且 ΔG° 是温度常数不会变成 0。\n- D 错：平衡常数 K = \\(e^{-\\Delta G^\\circ / (RT)}\\) 永远严格为正，绝不可能为负。"
    }
  ],
  "chemistry:9.6": [
    {
      "term": "Thermodynamics of Endothermic Cold-Pack Dissolution",
      "translation": "吸热冰袋盐（NH₄NO₃）自发溶解的热力学解释",
      "skill": "4.D",
      "rule": "溶液变冷 → 溶解吸热 ΔH° > 0；能大量自发溶解 → ΔG° < 0，必靠 ΔS° > 0 熵驱动",
      "stem": "When solid ammonium nitrate, NH₄NO₃(s), is added to water in an insulated calorimeter at 25 °C, the solid dissolves completely and the temperature of the resulting solution drops significantly. Which set of signs correctly describes ΔH°soln, ΔS°soln, and ΔG°soln for this dissolution process?",
      "clue": "dissolves completely and the temperature of the resulting solution drops significantly",
      "coach": "抓两个宏观实验证据：① “solution drops significantly” 对应 ΔH°soln 正还是负？② “dissolves completely” 说明 ΔG°soln 必为负，再代入 ΔG° = ΔH° − TΔS° 反推 ΔS°soln 必须满足什么符号！",
      "options": [
        "ΔH°soln < 0, ΔS°soln > 0, ΔG°soln < 0",
        "ΔH°soln > 0, ΔS°soln < 0, ΔG°soln < 0",
        "ΔH°soln > 0, ΔS°soln > 0, ΔG°soln < 0",
        "ΔH°soln > 0, ΔS°soln > 0, ΔG°soln > 0"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 溶液温度显著下降，表明溶解过程从周围水吸收热量，因此溶解是吸热的（ΔH°soln > 0）。\n2. 固体完全自发溶解，表明该过程在 25 °C 下热力学有利（ΔG°soln < 0）。\n3. 根据 ΔG°soln = ΔH°soln − TΔS°soln，当 ΔH°soln > 0 时，唯一能使 ΔG°soln < 0 的途径是 ΔS°soln > 0 且 |TΔS°soln| > |ΔH°soln|（离子脱离晶格分散入水，熵驱动溶解）。\n【干扰项排查】\n- A 错：把溶液降温误判为放热（ΔH°soln < 0）。\n- B 错：若 ΔH° > 0 且 ΔS° < 0，则 ΔG° 必然恒大于 0，不可能完全溶解。\n- D 错：ΔG°soln > 0 对应热力学不利（难溶），与“dissolves completely”矛盾。"
    },
    {
      "term": "Particulate Explanation for Negative ΔS°soln",
      "translation": "高电荷密度离子盐溶解熵变 ΔS°soln < 0 的微观机理",
      "skill": "4.D",
      "rule": "高电荷小离子通过强离子-偶极引力高度有序化周围水分子（水合壳），使溶剂熵减压过晶格分散熵增",
      "stem": "Experimentally, the dissolution of calcium hydroxide, Ca(OH)₂(s) → Ca²⁺(aq) + 2OH⁻(aq), has a negative standard entropy change (ΔS°soln = −153 J/(mol·K)) at 298 K, even though a solid crystal breaks apart into aqueous ions. Which of the following best accounts for this negative ΔS°soln at the particulate level?",
      "clue": "negative standard entropy change (ΔS°soln = −153 J/(mol·K))",
      "coach": "固体晶格散成离子确实使溶质熵增，但净熵变 ΔS°soln 却为负——说明溶液中另一种主要组分（水分子！）的熵一定大幅减小了，是什么作用力把水分子锁住了？",
      "options": [
        "Strong ion–dipole attractions between the small, high-charge-density Ca²⁺ and OH⁻ ions and polar H₂O molecules restrict water motion into highly ordered hydration shells.",
        "The dissolution of Ca(OH)₂(s) is endothermic, and endothermic processes always have negative entropy changes.",
        "Ca²⁺ and OH⁻ ions form covalent bonds with water molecules, decreasing the total number of particles in solution.",
        "Solid Ca(OH)₂(s) has a higher molar entropy than liquid water because it contains three ions per formula unit."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n溶解总熵变是“晶格离子散开（ΔS > 0）”与“水分子有序水合（ΔS < 0）”两项之和。Ca²⁺ 带有 +2 电荷、OH⁻ 体积很小且带负电，两者电荷密度极高，会通过极强的离子-偶极引力把周围大量极性水分子定向锁定在紧密的水合壳中，显著减少了水分子可及的运动自由度与微观状态数，导致水合熵减幅度超过晶格散开的熵增，净 ΔS°soln < 0。\n【干扰项排查】\n- B 错：吸放热（ΔH°）与熵变（ΔS°）没有必然绑定关系，且 Ca(OH)₂ 溶解其实是放热的（ΔH°soln < 0）。\n- C 错：水合过程形成的是非共价的离子-偶极相互作用（ion–dipole attractions），并非共价键。\n- D 错：忽略了关键的水合壳有序化机制，且不能单纯用化学式离子数推断固体比液体水熵高。"
    },
    {
      "term": "Connecting ΔH°soln, ΔS°soln, ΔG°soln, and Ksp",
      "translation": "由溶解焓与溶解熵计算 ΔG°soln 并推断 Ksp",
      "skill": "5.F",
      "rule": "先统一单位算 ΔG°soln = ΔH°soln − TΔS°soln，再由 ΔG°soln > 0 推出 Ksp ≪ 1（难溶）",
      "stem": "For the dissolution equilibrium AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq), the thermodynamic parameters at 298 K are listed in the table above. What is ΔG°soln for AgCl(s) at 298 K, and what does this value indicate about Ksp?",
      "clue": "AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)",
      "table": {
        "columns": [
          "Thermodynamic Quantity",
          "Value at 298 K"
        ],
        "rows": [
          [
            "ΔH°soln",
            "+65.5 kJ/mol rxn"
          ],
          [
            "ΔS°soln",
            "+33.0 J/(mol rxn·K)"
          ]
        ]
      },
      "coach": "先把 ΔS°soln = +33.0 J/(mol·K) 除以 1000 化为 +0.0330 kJ/(mol·K)，代入 ΔG° = ΔH° − TΔS°（注意是减号！），最后根据 ΔG° 的正负确定 Ksp > 1 还是 Ksp < 1。",
      "options": [
        "−9,769 kJ/mol rxn; Ksp ≫ 1 (highly soluble)",
        "+75.3 kJ/mol rxn; Ksp ≪ 1 (sparingly soluble)",
        "+55.7 kJ/mol rxn; Ksp > 1 (highly soluble)",
        "+55.7 kJ/mol rxn; Ksp ≪ 1 (sparingly soluble)"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 换算单位：ΔS°soln = +33.0 J/(mol rxn·K) ÷ 1000 = +0.0330 kJ/(mol rxn·K)。\n2. 计算溶解自由能：ΔG°soln = 65.5 − (298)(0.0330) = 65.5 − 9.83 = +55.67 ≈ +55.7 kJ/mol rxn。\n3. 关联溶度积常数：因为 ΔG°soln = +55.7 kJ/mol rxn ≫ 0，由 ΔG°soln = −RT ln Ksp 知 Ksp = \\(e^{-55670/2478}\\) ≈ 1.8 × 10⁻¹⁰ ≪ 1，说明 AgCl(s) 在 298 K 水中极难溶（sparingly soluble）。\n【干扰项排查】\n- A 错：未将 ΔS°soln 从 J 换算为 kJ，错算成 65.5 − 298(33.0) = −9,769 kJ/mol rxn。\n- B 错：公式减号误写成加号，错算成 65.5 + 9.83 = +75.3 kJ/mol rxn。\n- C 错：ΔG°soln 数值算对，但错误地将正值 ΔG° 对应成 Ksp > 1（正 ΔG° 必对应 Ksp < 1）。"
    }
  ],
  "chemistry:9.7": [
    {
      "term": "Calculating ΔG° for a Coupled Metallurgical Reaction",
      "translation": "利用盖斯定律计算金属冶炼耦合反应的净 ΔG°",
      "skill": "5.F",
      "rule": "配平消去共享中间体 O₂(g) 时，分步方程式乘以几，其 ΔG° 也必须乘以几再相加",
      "stem": "Direct thermal decomposition of copper(I) oxide (Reaction 1) is thermodynamically unfavored at 298 K, so it is coupled with the oxidation of carbon monoxide (Reaction 2) as shown in the table above. What is ΔG° for the balanced coupled reaction 2Cu₂O(s) + 2CO(g) → 4Cu(s) + 2CO₂(g) at 298 K?",
      "clue": "2Cu₂O(s) + 2CO(g) → 4Cu(s) + 2CO₂(g)",
      "table": {
        "columns": [
          "Step",
          "Chemical Equation",
          "ΔG° at 298 K (kJ/mol rxn)"
        ],
        "rows": [
          [
            "Reaction 1",
            "2Cu₂O(s) → 4Cu(s) + O₂(g)",
            "+292.0"
          ],
          [
            "Reaction 2",
            "CO(g) + ½O₂(g) → CO₂(g)",
            "−257.2"
          ]
        ]
      },
      "coach": "观察 Reaction 1 右边有 1 mol O₂(g)，而 Reaction 2 左边只有 ½ mol O₂(g)！要消去共享中间体 O₂(g) 并得到目标方程式里的 2CO(g)，必须先把 Reaction 2 整体乘以几？",
      "options": [
        "+34.8 kJ/mol rxn",
        "−222.4 kJ/mol rxn",
        "−111.2 kJ/mol rxn",
        "+806.4 kJ/mol rxn"
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. Reaction 1 保持不变：2Cu₂O(s) → 4Cu(s) + O₂(g)，\\(\\Delta G^\\circ_1 = +292.0\\ \\mathrm{kJ/mol\\ rxn}\\)。\n2. 将 Reaction 2 乘以 2 以消去共享中间体 O₂(g)：2CO(g) + O₂(g) → 2CO₂(g)，\\(2\\Delta G^\\circ_2 = 2(-257.2) = -514.4\\ \\mathrm{kJ/mol\\ rxn}\\)。\n3. 两式相加消去 O₂(g) 得总反应 2Cu₂O(s) + 2CO(g) → 4Cu(s) + 2CO₂(g)，净自由能变 \\(\\Delta G^\\circ_{\\text{net}} = +292.0 + (-514.4) = -222.4\\ \\mathrm{kJ/mol\\ rxn} < 0\\)（热力学有利）。\n【干扰项排查】\n- A 错：忘记将 Reaction 2 乘以 2，直接算成 +292.0 − 257.2 = +34.8 kJ/mol rxn，连 O₂(g) 都没消干净。\n- C 错：将总结果误除以 2，对应的是 1 mol Cu₂O 而非题干指定的 2Cu₂O(s) 配平方程式。\n- D 错：把 Reaction 2 的 ΔG° 符号搞反，算成了 +292.0 + 514.4 = +806.4 kJ/mol rxn。"
    },
    {
      "term": "Biochemical ATP Coupling vs Catalysis",
      "translation": "生物体内 ATP 耦合反应的净 ΔG° 与原理辨析",
      "skill": "6.E",
      "rule": "ATP 水解与磷酸化反应共享中间体并生成新总反应使 \\(\\Delta G^\\circ_{\\text{net}} < 0\\)，绝非催化作用",
      "stem": "In living cells, the phosphorylation of glucose (Reaction 1) is thermodynamically unfavored, so it is coupled with ATP hydrolysis (Reaction 2) as shown in the table above. What is ΔG° for the coupled reaction Glucose + ATP → Glucose-6-phosphate + ADP, and why does ATP enable this conversion?",
      "clue": "Glucose + ATP → Glucose-6-phosphate + ADP",
      "table": {
        "columns": [
          "Reaction",
          "Equation",
          "ΔG° (kJ/mol rxn)"
        ],
        "rows": [
          [
            "Reaction 1",
            "Glucose + Pᵢ → Glucose-6-phosphate + H₂O",
            "+13.8"
          ],
          [
            "Reaction 2",
            "ATP + H₂O → ADP + Pᵢ",
            "−30.5"
          ]
        ]
      },
      "coach": "先把两式相加消去两侧的共享物种 H₂O 和 Pᵢ 算出净 ΔG°，再仔细辨别“为什么 ATP 能推动不利反应”——它是催化剂，还是参与反应改变总 ΔG° 的耦合反应物？",
      "options": [
        "−16.7 kJ/mol rxn; ATP hydrolysis provides a strongly negative ΔG° via shared intermediates, making the overall coupled reaction thermodynamically favored.",
        "−16.7 kJ/mol rxn; ATP acts as a catalyst that lowers the activation energy of Reaction 1 without being consumed.",
        "+44.3 kJ/mol rxn; ATP increases the temperature of the cell so Reaction 1 becomes favored.",
        "−44.3 kJ/mol rxn; ATP shifts Reaction 1 to the right solely by lowering the activation energy."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 将 Reaction 1 与 Reaction 2 相加，共享中间体 Pᵢ 与 H₂O 恰好消去，得到总反应 Glucose + ATP → Glucose-6-phosphate + ADP。\n2. 总标准自由能变 \\(\\Delta G^\\circ_{\\text{net}} = (+13.8) + (-30.5) = -16.7\\ \\mathrm{kJ/mol\\ rxn} < 0\\)。\n3. ATP 在总反应中被消耗转化为 ADP，并非催化剂，而是通过热力学耦合改变了总反应的始末态，使总反应变为热力学有利。\n【干扰项排查】\n- B 错：ATP 在反应中被化学消耗为 ADP，不是催化剂；且催化剂无法把 ΔG° > 0 的反应变成 ΔG° < 0。\n- C 错：误将两项相减（13.8 − (−30.5) = +44.3），且细胞处于恒温环境并非靠升温驱动。\n- D 错：数值错将两项绝对值叠加为 −44.3，且原因错归为降低活化能。"
    },
    {
      "term": "Overall Equilibrium Constant of Coupled Reactions",
      "translation": "耦合反应总平衡常数 Knet 的乘积计算与有利性判断",
      "skill": "4.D",
      "rule": "两反应通过共享中间体相加时，总平衡常数 \\(K_{\\text{net}} = K_1 \\times K_2\\)；\\(K_{\\text{net}} > 1\\) 对应 \\(\\Delta G^\\circ_{\\text{net}} < 0\\)",
      "stem": "Reaction 1 (X ⇌ Y, K₁ = 1.0 × 10⁻⁴) is thermodynamically unfavored at 298 K. It is coupled through the shared intermediate Y to Reaction 2 (Y ⇌ Z, K₂ = 5.0 × 10⁶). What is the equilibrium constant for the overall coupled reaction X ⇌ Z, and is the overall reaction thermodynamically favored at 298 K?",
      "clue": "coupled through the shared intermediate Y",
      "coach": "记住反应相加时平衡常数如何合并（不是相加！），算完 \\(K_{\\text{net}}\\) 后再判断它大于 1 还是小于 1，从而锁定 \\(\\Delta G^\\circ_{\\text{net}}\\) 的正负！",
      "options": [
        "K = 5.0 × 10¹⁰; thermodynamically favored (ΔG° < 0)",
        "K = 2.0 × 10⁻¹¹; thermodynamically unfavored (ΔG° > 0)",
        "K = 5.0 × 10⁶; thermodynamically favored (ΔG° < 0)",
        "K = 5.0 × 10²; thermodynamically favored (ΔG° < 0)"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 将 X ⇌ Y 与 Y ⇌ Z 相加，消去共享中间体 Y 得总反应 X ⇌ Z。\n2. 方程式相加时平衡常数相乘：\\(K_{\\text{net}} = K_1 \\times K_2 = (1.0 \\times 10^{-4})(5.0 \\times 10^6) = 5.0 \\times 10^2 = 500\\)。\n3. 因为 \\(K_{\\text{net}} = 500 > 1\\)，由 \\(\\Delta G^\\circ = -RT\\ln K\\) 知 \\(\\Delta G^\\circ_{\\text{net}} < 0\\)，总耦合反应在 298 K 下热力学有利（产物 Z 占优）。\n【干扰项排查】\n- A 错：误算成 \\(K_2 / K_1 = 5.0 \\times 10^{10}\\)。\n- B 错：误算成 \\(K_1 / K_2 = 2.0 \\times 10^{-11}\\)。\n- C 错：误把 \\(K_1\\) 和 \\(K_2\\) 相加，得出约 \\(5.0 \\times 10^6\\)。"
    }
  ],
  "chemistry:9.8": [
    {
      "term": "Analyzing a Standard Zn/Cu Galvanic Cell Diagram",
      "translation": "标准 Zn/Cu 原电池的电子流向、盐桥迁移与电极质量变化",
      "skill": "1.B",
      "rule": "Zn 氧化为阳极（变轻、电子流出、吸引 NO₃⁻）；Cu²⁺ 还原为阴极（变重、电子流入、吸引 K⁺）",
      "stem": "The diagram above shows a standard galvanic (voltaic) cell operating at 298 K with a Zn(s) electrode in 1.0 M Zn²⁺(aq) on the left, a Cu(s) electrode in 1.0 M Cu²⁺(aq) on the right, a KNO₃(aq) salt bridge, and a voltmeter reading +1.10 V. As the cell operates, which statement correctly describes electron flow, ion migration in the salt bridge, and electrode mass changes?",
      "clue": "Zn(s) electrode in 1.0 M Zn²⁺(aq) on the left, a Cu(s) electrode in 1.0 M Cu²⁺(aq) on the right, a KNO₃(aq) salt bridge",
      "figure": "chem-fig-galvanic",
      "coach": "对照图示套用四连口诀：① Zn 极是阳极（AN OX）还是阴极？② 电子经外导线从哪极流向哪极？③ 盐桥中 K⁺ 和 NO₃⁻ 分别去哪个烧杯（A 去 A，C 去 C）？④ 哪片金属溶解变轻、哪片析出变重？",
      "options": [
        "Electrons flow through the wire from Cu to Zn; K⁺ migrates into the Zn²⁺ half-cell; the Zn electrode gains mass.",
        "Electrons flow through the salt bridge from Zn to Cu; NO₃⁻ migrates into the Cu²⁺ half-cell; the Cu electrode loses mass.",
        "Electrons flow through the wire from Zn to Cu; NO₃⁻ migrates into the Zn²⁺ half-cell and K⁺ into the Cu²⁺ half-cell; the Zn electrode loses mass while the Cu electrode gains mass.",
        "Electrons flow through the wire from Zn to Cu; K⁺ migrates into the Zn²⁺ half-cell and NO₃⁻ into the Cu²⁺ half-cell; both electrodes remain constant in mass."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n在标准 Zn/Cu 原电池中，自发总反应为 Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)（\\(E^\\circ_{\\text{cell}} = +1.10\\ \\mathrm{V}\\)）：\n1. 左侧 Zn(s) 发生氧化（Zn → Zn²⁺ + 2e⁻）为阳极（Anode），固体溶解故质量减小；右侧 Cu²⁺ 发生还原（Cu²⁺ + 2e⁻ → Cu）为阴极（Cathode），铜析出故质量增大。\n2. 电子经外电路金属导线由阳极 Zn（左）流向阴极 Cu（右）。\n3. 为保持电中性，盐桥中阴离子 NO₃⁻ 迁入产生额外 Zn²⁺ 的左侧阳极池，阳离子 K⁺ 迁入消耗 Cu²⁺ 的右侧阴极池。\n【干扰项排查】\n- A 错：电子流向、盐桥离子方向与质量增减全部颠倒。\n- B 错：电子绝不经过盐桥流动，且 Cu 极是阴极应增重而非减重。\n- D 错：盐桥阴阳离子去向写反，且活性金属电极质量必然一减一增。"
    },
    {
      "term": "Experimental Effect of Removing the Salt Bridge",
      "translation": "移除盐桥对原电池电压的影响与微观原理",
      "skill": "2.F",
      "rule": "移除盐桥后两半电池电荷迅速失衡（无法维持电中性），外电路电流立即归零、电压跌至 0.00 V",
      "stem": "While a standard Zn/Cu galvanic cell (Zn(s) in 1.0 M Zn²⁺(aq) connected to Cu(s) in 1.0 M Cu²⁺(aq) via a KNO₃(aq) salt bridge) is operating and reading +1.10 V, a student lifts the salt bridge completely out of both beakers. What happens to the voltmeter reading immediately, and what is the primary microscopic reason?",
      "clue": "lifts the salt bridge completely out of both beakers",
      "coach": "盐桥一旦拔掉，闭合回路断开——但要精准识别“为什么电流瞬间停止”的微观原因，切忌跳进“电子无法通过盐桥”的经典 AP 陷阱选项！",
      "options": [
        "The voltage immediately drops to 0.00 V because charge buildup in each half-cell can no longer be neutralized by ion migration, halting the redox reaction.",
        "The voltage immediately drops to 0.00 V because electrons can no longer travel through the salt bridge from the Cu electrode back to the Zn electrode.",
        "The voltage remains at +1.10 V until all of the Cu²⁺(aq) ions in the cathode beaker are consumed.",
        "The voltage immediately reverses to −1.10 V because the reaction runs backward without KNO₃(aq)."
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n拔出盐桥后，阴阳离子无法迁入两个半电池以平衡电荷：阳极池迅速累积多余正电荷（Zn²⁺），阴极池迅速累积多余负电荷（未配对的阴离子），静电阻力立刻阻止电子继续转移，因此氧化还原反应瞬时停止，电压表读数跌至 0.00 V。\n【干扰项排查】\n- B 错：致命 AP 高频陷阱！盐桥中迁移的是离子（K⁺ 与 NO₃⁻），电子从未经过盐桥！\n- C 错：失去盐桥无法构成闭合离子通路，反应瞬间停止而不可能继续消耗 Cu²⁺。\n- D 错：移除盐桥只会断路归零，绝不会让反应自发倒转产生负电压。"
    },
    {
      "term": "Distinguishing Galvanic and Electrolytic Cell Operations",
      "translation": "辨析电解池与原电池的共同点及本质差异",
      "skill": "6.D",
      "rule": "电解池靠外接电源驱动 ΔG° > 0、E° < 0 的非自发反应，但“阳极氧化、阴极还原”依然严格成立",
      "stem": "A student connects an external DC power supply to an aqueous CuBr₂ electrolytic cell with inert graphite electrodes to produce Cu(s) and Br₂(l), a process with ΔG° > 0 and E° = −0.73 V. Which of the following statements accurately describes this electrolytic cell?",
      "clue": "ΔG° > 0 and E° = −0.73 V",
      "coach": "逐一核对电解池的四条铁律：① 热力学是否有利？② 需要多大外加电压？③ 氧化和还原分别发生在哪个电极（AN OX / RED CAT 会不会变）？④ 哪一极生成 Cu(s)？",
      "options": [
        "Reduction occurs at the anode to form Cu(s), and oxidation occurs at the cathode to form Br₂(l).",
        "An external power supply providing more than 0.73 V drives a thermodynamically unfavored reaction in which Br⁻ is oxidized at the anode and Cu²⁺ is reduced at the cathode.",
        "Because the process is electrolytic, electrons flow through the external wire from the cathode to the anode.",
        "Adding a catalyst to the solution would make E° positive and eliminate the need for an external power supply."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 该反应 ΔG° > 0、\\(E^\\circ_{\\text{cell}} = -0.73\\ \\mathrm{V} < 0\\)，热力学不利，因此必须借助外接直流电源提供超过 0.73 V 的电压强制驱动。\n2. 即使在电解池中，AN OX 与 RED CAT 依然不变：2Br⁻(aq) → Br₂(l) + 2e⁻（氧化）发生在阳极（anode），Cu²⁺(aq) + 2e⁻ → Cu(s)（还原）发生在阴极（cathode）。\n【干扰项排查】\n- A 错：把电解池的阳极与阴极定义颠倒；无论何种电池，阳极永远发生氧化、阴极永远发生还原。\n- C 错：无论原电池还是电解池，外电路电子永远从发生氧化失电子的阳极流向发生还原得电子的阴极。\n- D 错：催化剂只降低活化能 Eₐ，绝不改变 ΔG° 或 E°，无法取代外接电源。"
    }
  ],
  "chemistry:9.9": [
    {
      "term": "Calculating E°cell Without Scaling Intensive Reduction Potentials",
      "translation": "配平半反应计算标准电池电动势（防缩放陷阱）",
      "skill": "5.F",
      "rule": "E° 是强度性质，配平把 Ag⁺ 半反应乘 2 时 E° 绝不乘 2；直接 \\(E^\\circ_{\\text{cat}} - E^\\circ_{\\text{an}}\\)",
      "stem": "A standard galvanic cell is constructed using a Cu(s)/Cu²⁺(aq) half-cell and an Ag(s)/Ag⁺(aq) half-cell based on the standard reduction potentials in the table above. The balanced net ionic equation for the operating cell is Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s). What is the standard cell potential, E°, for this galvanic cell?",
      "clue": "Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)",
      "table": {
        "columns": [
          "Half-Reaction",
          "E° (V)"
        ],
        "rows": [
          [
            "Ag⁺(aq) + e⁻ → Ag(s)",
            "+0.80"
          ],
          [
            "Cu²⁺(aq) + 2e⁻ → Cu(s)",
            "+0.34"
          ]
        ]
      },
      "coach": "Ag⁺ 得电子被还原是阴极，Cu 失电子被氧化是阳极。尽管配平方程式里把 Ag⁺ 半反应乘了 2，千万提醒自己：电压 E° 是强度性质还是广度性质？",
      "options": [
        "+1.26 V",
        "+1.14 V",
        "+0.46 V",
        "−0.46 V"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 在总反应 Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s) 中，Ag⁺ 还原为 Ag(s) 是阴极（\\(E^\\circ_{\\text{cat}} = +0.80\\ \\mathrm{V}\\)），Cu(s) 氧化为 Cu²⁺ 是阳极（\\(E^\\circ_{\\text{an}} = +0.34\\ \\mathrm{V}\\)）。\n2. 由于 E° 是强度性质（单位 J/C），将 Ag⁺ + e⁻ → Ag 乘以 2 以配平 2 mol e⁻ 时，绝不乘以 2 缩放 +0.80 V。\n3. \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{red}}(\\text{cathode}) - E^\\circ_{\\text{red}}(\\text{anode}) = (+0.80) - (+0.34) = +0.46\\ \\mathrm{V}\\)。\n【干扰项排查】\n- A 错：头号 AP 陷阱！把 Ag⁺ 的 E° 错乘了系数 2，算成 2(0.80) − 0.34 = +1.26 V。\n- B 错：把两个标准还原电位直接相加（0.80 + 0.34 = +1.14 V），忘记反写阳极反应要变号。\n- D 错：阴极与阳极减反，算成 +0.34 − (+0.80) = −0.46 V。"
    },
    {
      "term": "Calculating ΔG° from Standard Reduction Potentials (n = 6)",
      "translation": "由标准还原电位计算配平反应的标准自由能变 ΔG°",
      "skill": "5.F",
      "rule": "先算 \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cat}} - E^\\circ_{\\text{an}}\\)（不缩放），再找准总电子数 n = 6 代入 \\(\\Delta G^\\circ = -nFE^\\circ\\) 并化为 kJ",
      "stem": "Using the standard reduction potentials in the table above, what is the value of ΔG° (in kJ/mol rxn) for the thermodynamically favored reaction 2Al(s) + 3Zn²⁺(aq) → 2Al³⁺(aq) + 3Zn(s) at 298 K? (F = 96,485 C/mol e⁻)",
      "clue": "2Al(s) + 3Zn²⁺(aq) → 2Al³⁺(aq) + 3Zn(s)",
      "table": {
        "columns": [
          "Half-Reaction",
          "E° (V)"
        ],
        "rows": [
          [
            "Zn²⁺(aq) + 2e⁻ → Zn(s)",
            "−0.76"
          ],
          [
            "Al³⁺(aq) + 3e⁻ → Al(s)",
            "−1.66"
          ]
        ]
      },
      "coach": "三步走：① 算 \\(E^\\circ_{\\text{cell}} = E^\\circ(\\mathrm{Zn}^{2+}) - E^\\circ(\\mathrm{Al}^{3+})\\)（注意减负号且不缩放 E°）；② 确认总反应 2Al → 2Al³⁺ 转移了多少摩尔电子（n = ?）；③ 代入 \\(\\Delta G^\\circ = -nFE^\\circ\\) 并除以 1000 化为 kJ/mol rxn！",
      "options": [
        "−86.8 kJ/mol rxn",
        "−261 kJ/mol rxn",
        "+521 kJ/mol rxn",
        "−521 kJ/mol rxn"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 确定阴极与阳极：Zn²⁺ 还原为 Zn(s) 是阴极（−0.76 V），Al(s) 氧化为 Al³⁺ 是阳极（−1.66 V）。\n2. 计算标准电池电动势（不乘系数）：\\(E^\\circ_{\\text{cell}} = (-0.76) - (-1.66) = +0.90\\ \\mathrm{V}\\)。\n3. 确定配平转移电子数：2Al → 2Al³⁺ + 6e⁻，3Zn²⁺ + 6e⁻ → 3Zn，故 n = 6 mol e⁻。\n4. 计算标准自由能变：\\(\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -(6)(96{,}485\\ \\mathrm{C/mol})(0.90\\ \\mathrm{J/C}) = -521{,}019\\ \\mathrm{J/mol\\ rxn} = -521\\ \\mathrm{kJ/mol\\ rxn}\\)。\n【干扰项排查】\n- A 错：漏乘电子数，误取 n = 1 算成 −86.8 kJ/mol rxn。\n- B 错：误取 n = 3（仅看单个 Al 原子的电子数而非 2Al），算成 −261 kJ/mol rxn。\n- C 错：漏掉公式中的负号；\\(E^\\circ_{\\text{cell}} > 0\\) 必须对应 \\(\\Delta G^\\circ < 0\\)。"
    },
    {
      "term": "Predicting Thermodynamically Favored Redox Reactions from E° Table",
      "translation": "利用标准还原电位表判断自发氧化还原反应",
      "skill": "6.D",
      "rule": "电位更正的左侧氧化剂能自发氧化电位更负的右侧还原剂，使 \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{red}} - E^\\circ_{\\text{ox}} > 0\\)",
      "stem": "Based on the standard reduction potentials given in the table above, which of the following reactions is thermodynamically favored under standard conditions at 298 K?",
      "clue": "which of the following reactions is thermodynamically favored under standard conditions",
      "table": {
        "columns": [
          "Half-Reaction",
          "E° (V)"
        ],
        "rows": [
          [
            "Cl₂(g) + 2e⁻ → 2Cl⁻(aq)",
            "+1.36"
          ],
          [
            "Br₂(l) + 2e⁻ → 2Br⁻(aq)",
            "+1.07"
          ],
          [
            "I₂(s) + 2e⁻ → 2I⁻(aq)",
            "+0.54"
          ],
          [
            "Fe²⁺(aq) + 2e⁻ → Fe(s)",
            "−0.44"
          ]
        ]
      },
      "coach": "逐一检验每个选项：把正在被还原（得电子）物种的 E° 减去正在被氧化（失电子）物种的 E°，找出唯一满足 \\(E^\\circ_{\\text{cell}} > 0\\) 的反应！",
      "options": [
        "Br₂(l) + 2I⁻(aq) → 2Br⁻(aq) + I₂(s)",
        "I₂(s) + 2Br⁻(aq) → 2I⁻(aq) + Br₂(l)",
        "Br₂(l) + 2Cl⁻(aq) → 2Br⁻(aq) + Cl₂(g)",
        "Fe²⁺(aq) + 2I⁻(aq) → Fe(s) + I₂(s)"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n对四个选项逐一计算 \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{red}}(\\text{cathode}) - E^\\circ_{\\text{red}}(\\text{anode})\\)：\n- A：Br₂ 还原（+1.07 V），I⁻ 氧化（+0.54 V）⇒ \\(E^\\circ_{\\text{cell}} = +1.07 - (+0.54) = +0.53\\ \\mathrm{V} > 0\\)（ΔG° < 0，热力学有利！）。\n- B：I₂ 还原（+0.54 V），Br⁻ 氧化（+1.07 V）⇒ \\(E^\\circ_{\\text{cell}} = +0.54 - 1.07 = -0.53\\ \\mathrm{V} < 0\\)（不利）。\n- C：Br₂ 还原（+1.07 V），Cl⁻ 氧化（+1.36 V）⇒ \\(E^\\circ_{\\text{cell}} = +1.07 - 1.36 = -0.29\\ \\mathrm{V} < 0\\)（不利）。\n- D：Fe²⁺ 还原（−0.44 V），I⁻ 氧化（+0.54 V）⇒ \\(E^\\circ_{\\text{cell}} = -0.44 - 0.54 = -0.98\\ \\mathrm{V} < 0\\)（不利）。\n【干扰项排查】\n- B、C、D 均得出 \\(E^\\circ_{\\text{cell}} < 0\\)（ΔG° > 0），在标准条件下热力学不利。"
    }
  ],
  "chemistry:9.10": [
    {
      "term": "Predicting Nonstandard Ecell via Reaction Quotient Q",
      "translation": "利用反应商 Q 定性判断非标准原电池电压变化",
      "skill": "5.C",
      "rule": "写出 Q = [Zn²⁺]/[Cu²⁺]：当 Q < 1 时正向热力学驱动力更强，故 \\(E_{\\text{cell}} > E^\\circ_{\\text{cell}}\\)",
      "stem": "A standard galvanic cell based on the reaction Zn(s) + Cu²⁺(aq) ⇌ Zn²⁺(aq) + Cu(s) has E° = +1.10 V at 298 K. A student constructs a nonstandard version of this cell at 298 K using [Cu²⁺] = 2.0 M and [Zn²⁺] = 0.10 M. How does the initial cell potential, E, compare to +1.10 V, and why?",
      "clue": "[Cu²⁺] = 2.0 M and [Zn²⁺] = 0.10 M",
      "coach": "先把总反应的反应商 Q = [Zn²⁺] / [Cu²⁺] 算出来，比较 Q 和标准态 Q = 1 的大小——正向驱动力是变强了还是变弱了？",
      "options": [
        "E < +1.10 V, because Q = 0.050 < 1 decreases the forward driving force.",
        "E > +1.10 V, because Q = [Zn²⁺]/[Cu²⁺] = 0.050 < 1 increases the forward thermodynamic driving force.",
        "E = +1.10 V, because the same two metals (Zn and Cu) are used at 298 K.",
        "E < +1.10 V, because lowering [Zn²⁺] slows down oxidation at the anode."
      ],
      "correct": 1,
      "explanation": "【正确解析 B】\n1. 对净反应 Zn(s) + Cu²⁺(aq) ⇌ Zn²⁺(aq) + Cu(s)，反应商表达式为 \\(Q = [\\mathrm{Zn}^{2+}] / [\\mathrm{Cu}^{2+}]\\)。\n2. 代入非标准浓度：Q = 0.10 / 2.0 = 0.050 < 1（反应物 Cu²⁺ 浓度高于 1.0 M 且产物 Zn²⁺ 浓度低于 1.0 M）。\n3. 因为 Q < 1，体系比标准态距离平衡 K 更远，正向热力学驱动力增大（由概念式 \\(E = E^\\circ - \\frac{RT}{nF}\\ln Q\\)，\\(\\ln 0.050 < 0\\) 使减负变加正），因此初始电动势 \\(E > +1.10\\ \\mathrm{V}\\)。\n【干扰项排查】\n- A 错：Q = 0.050 < 1 算对了，但把对电动势的影响方向判反。\n- C 错：非标准浓度会显著改变电池电动势 E，只有标准态（Q = 1）才恒等于 +1.10 V。\n- D 错：降低产物 Zn²⁺ 浓度使 Q 变小，会提高而非降低电动势；且电动势取决于热力学驱动力而非动力学速率。"
    },
    {
      "term": "Effect of Electrode Mass on Initial Cell Potential",
      "translation": "改变纯固体电极质量对初始电动势的影响",
      "skill": "2.F",
      "rule": "纯固体电极不进入 Q，且 E 是强度性质：增大电极质量不改变初始电压，只延长电池运行寿命",
      "stem": "In a standard Zn/Cu galvanic cell ([Zn²⁺] = 1.0 M, [Cu²⁺] = 1.0 M, E° = +1.10 V), a student replaces the original 5.0 g Zn(s) anode with a 10.0 g Zn(s) anode of twice the surface area while keeping all solution concentrations unchanged. How does this modification affect the initial voltmeter reading?",
      "clue": "replaces the original 5.0 g Zn(s) anode with a 10.0 g Zn(s) anode of twice the surface area",
      "coach": "检查反应商 Q = [Zn²⁺]/[Cu²⁺] 里面有没有包含 Zn(s) 的质量或表面积！顺便思考：大号电池和小号电池标称电压一样吗？",
      "options": [
        "The initial voltage doubles to +2.20 V because twice as many Zn atoms are available to oxidize.",
        "The initial voltage increases slightly above +1.10 V because greater surface area lowers Q.",
        "The initial voltage decreases below +1.10 V because a heavier anode resists electron flow.",
        "The initial voltage remains +1.10 V because Zn(s) is a pure solid not included in Q, though the cell can operate longer before the Zn anode is depleted."
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n电池电动势是强度性质，由半反应种类、温度及反应商 \\(Q = [\\mathrm{Zn}^{2+}]/[\\mathrm{Cu}^{2+}]\\) 决定。Zn(s) 为纯固体，其活度恒为 1，不出现在 Q 中；因此把锌片质量与面积翻倍后，Q 仍严格等于 1.0，初始电压保持 +1.10 V 不变。更大的锌片只是提供了双倍摩尔数的 Zn 反应物，延长电池耗尽前的工作时长。\n【干扰项排查】\n- A 错：混淆广度总电量与强度电压；增大反应物质量不会使电压翻倍。\n- B 错：纯固体表面积不影响热力学反应商 Q。\n- C 错：增大金属电极横截面积不会阻碍电子流动或降低开路电动势。"
    },
    {
      "term": "Operating Principles of a Cu/Cu²⁺ Concentration Cell",
      "translation": "铜浓差电池的阴阳极判定、电子流向与平衡终点",
      "skill": "6.D",
      "rule": "浓差电池永远向“拉平浓度”方向进行：稀池作阳极氧化变浓，浓池作阴极还原变稀，电子稀→浓，浓度相等时 E = 0",
      "stem": "A student builds a concentration cell at 298 K using two Cu(s) electrodes: Half-Cell A contains 0.010 M Cu²⁺(aq) and Half-Cell B contains 1.0 M Cu²⁺(aq), connected by a wire and a KNO₃(aq) salt bridge (E° = 0.00 V). Which statement accurately describes the operation of this cell?",
      "clue": "Half-Cell A contains 0.010 M Cu²⁺(aq) and Half-Cell B contains 1.0 M Cu²⁺(aq)",
      "coach": "自发过程总是努力缩小两池浓度差！想一想：0.010 M 的 A 池要变浓必须发生氧化还是还原？1.0 M 的 B 池要变稀又发生什么反应？",
      "options": [
        "The voltmeter reads 0.00 V initially because both half-cells contain copper and E° = 0.00 V.",
        "Half-Cell B (1.0 M) is the anode, electrons flow from B to A, and the cell stops when all Cu²⁺ in B is reduced.",
        "Half-Cell A (0.010 M) is the anode where Cu(s) oxidizes to raise [Cu²⁺], electrons flow from A to B, and E drops to 0.00 V when [Cu²⁺] becomes equal in both half-cells.",
        "Half-Cell A (0.010 M) is the cathode where Cu²⁺ reduces, electrons flow from B to A, and E increases over time."
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 为消除浓度差（自发熵增方向），稀池 A（0.010 M）必须通过氧化反应 Cu(s) → Cu²⁺(aq) + 2e⁻ 提高 [Cu²⁺]，因此 A 为阳极（anode）；浓池 B（1.0 M）通过还原反应 Cu²⁺(aq) + 2e⁻ → Cu(s) 降低 [Cu²⁺]，因此 B 为阴极（cathode）。\n2. 此时净反应商 \\(Q = [\\mathrm{Cu}^{2+}]_A / [\\mathrm{Cu}^{2+}]_B = 0.010 / 1.0 = 0.010 < 1\\)，故初始电压 \\(E > 0\\ \\mathrm{V}\\)，电子经导线由阳极 A 流向阴极 B。\n3. 随着反应进行，[Cu²⁺] in A 升高而 [Cu²⁺] in B 降低，当两池浓度完全相等时 Q = 1 = K，体系达平衡，电压降至 0.00 V。\n【干扰项排查】\n- A 错：虽然 E° = 0.00 V，但因非标准浓度比 Q = 0.010 < 1，实际初始电动势 E > 0 V。\n- B 错：将稀池与浓池的阳极/阴极完全颠倒；且平衡终点是两池浓度相等，不是 B 池全部耗尽。\n- D 错：阴阳极判反，且原电池放电过程中电压 E 必然随 Q 增大而下降，绝不会越用越高。"
    }
  ],
  "chemistry:9.11": [
    {
      "term": "Calculating Mass of Metal Plated via Faraday's Law",
      "translation": "利用法拉第定律计算电镀析出铜的质量",
      "skill": "5.F",
      "rule": "时间先 ×60 化为秒 → 乘电流得 q → 除 96,485 得 n(e⁻) → 除 z = 2 得 n(Cu) → 乘 63.55 得克数",
      "stem": "A constant electric current of 5.00 A is passed through an aqueous CuSO₄ solution for 30.0 minutes to plate copper metal onto the cathode according to Cu²⁺(aq) + 2e⁻ → Cu(s). What mass of Cu(s) (molar mass = 63.55 g/mol) is deposited at the cathode? (F = 96,485 C/mol e⁻)",
      "clue": "5.00 A is passed through an aqueous CuSO₄ solution for 30.0 minutes",
      "coach": "按五步链条逐步推进：① 30.0 min 先换算成多少秒？② 乘 5.00 A 得总库仑电量 q；③ 除以 96,485 得电子摩尔数；④ 看清 Cu²⁺ 需要 2 mol e⁻ 才能析出 1 mol Cu，别忘除以 2 再乘 63.55！",
      "options": [
        "2.96 g",
        "5.93 g",
        "0.0494 g",
        "11.9 g"
      ],
      "correct": 0,
      "explanation": "【正确解析 A】\n1. 时间化秒：t = 30.0 min × 60 s/min = 1800 s。\n2. 总电荷量：q = I × t = 5.00 C/s × 1800 s = 9000 C。\n3. 电子摩尔数：\\(n(e^-) = 9000\\ \\mathrm{C} / (96{,}485\\ \\mathrm{C/mol\\ e^-}) = 0.09328\\ \\mathrm{mol\\ e^-}\\)。\n4. 析出铜的摩尔数（Cu²⁺ + 2e⁻ → Cu，z = 2）：n(Cu) = 0.09328 / 2 = 0.04664 mol Cu。\n5. 析出铜的质量：m(Cu) = 0.04664 mol × 63.55 g/mol = 2.964 ≈ 2.96 g。\n【干扰项排查】\n- B 错：忘记除以 Cu²⁺ 所需的电子数 z = 2，算成了 0.09328 × 63.55 = 5.93 g。\n- C 错：忘记把 30.0 min 乘以 60 化为秒，结果小了 60 倍（2.96 / 60 = 0.0494 g）。\n- D 错：把电子计量比写反，错将 n(e⁻) 乘以 2 再乘 63.55 得到 11.9 g。"
    },
    {
      "term": "Determining Metal Ion Oxidation State from Electrolysis Data",
      "translation": "由电解电镀实验数据反推未知金属离子价态",
      "skill": "5.F",
      "rule": "分别算出流过的总电子摩尔数 n(e⁻) 与析出金属摩尔数 n(M)，两者整数比 z = n(e⁻) / n(M) 即为离子电荷",
      "stem": "A constant current is passed through a molten chloride salt of chromium (CrClₓ) to deposit pure Cr(s) at the cathode, yielding the experimental data in the table above. Based on these data, what is the charge on the chromium ion in this salt and the formula of the salt? (F = 96,485 C/mol e⁻)",
      "clue": "what is the charge on the chromium ion in this salt",
      "table": {
        "columns": [
          "Experimental Measurement",
          "Value"
        ],
        "rows": [
          [
            "Constant current (I)",
            "2.50 A"
          ],
          [
            "Elapsed time (t)",
            "38.6 min"
          ],
          [
            "Mass of Cr(s) deposited",
            "1.04 g"
          ],
          [
            "Molar mass of Cr",
            "52.00 g/mol"
          ]
        ]
      },
      "coach": "两条线并行算摩尔数：① 电学线：38.6 min 化秒 × 2.50 A ÷ 96,485 算出 n(e⁻)；② 质量线：1.04 g ÷ 52.00 g/mol 算出 n(Cr)。把 n(e⁻) 除以 n(Cr) 看看得到哪个精准整数！",
      "options": [
        "+1; CrCl",
        "+2; CrCl₂",
        "+3; CrCl₃",
        "+4; CrCl₄"
      ],
      "correct": 2,
      "explanation": "【正确解析 C】\n1. 计算流过的总电荷量与电子摩尔数：\n   t = 38.6 min × 60 s/min = 2316 s；q = 2.50 A × 2316 s = 5790 C；\n   \\(n(e^-) = 5790\\ \\mathrm{C} / (96{,}485\\ \\mathrm{C/mol\\ e^-}) = 0.06001\\ \\mathrm{mol\\ e^-}\\)。\n2. 计算析出铬的摩尔数：n(Cr) = 1.04 g / (52.00 g/mol) = 0.02000 mol Cr。\n3. 求每摩尔 Cr 所需电子数：z = 0.06001 / 0.02000 = 3.00 ⇒ 半反应为 Cr³⁺ + 3e⁻ → Cr(s)，因此铬离子带 +3 电荷，氯化物化学式为 CrCl₃。\n【干扰项排查】\n- A、B、D 错：若价态为 +1、+2 或 +4，则 0.0600 mol e⁻ 析出的 Cr 质量将分别为 3.12 g（0.060 mol）、1.56 g（0.030 mol）或 0.78 g（0.015 mol），均与实测 1.04 g 不符。"
    },
    {
      "term": "Stoichiometry in Series Electrolytic Cells",
      "translation": "串联电解池中的电子守恒与产物摩尔数换算",
      "skill": "5.F",
      "rule": "串联电解池流过的电子摩尔数 n(e⁻) 完全相等：先由 Ag⁺ + e⁻ → Ag 得 n(e⁻)，再除以 Al³⁺ 的 3 得 n(Al)",
      "stem": "Two electrolytic cells are connected in series so that the same electric charge passes through both cells simultaneously. Cell 1 contains AgNO₃(aq) (Ag⁺ + e⁻ → Ag) and Cell 2 contains molten Al₂O₃ (Al³⁺ + 3e⁻ → Al). If 0.60 mol of Ag(s) is deposited in Cell 1, how many moles of Al(s) are produced in Cell 2?",
      "clue": "Two electrolytic cells are connected in series",
      "coach": "抓住“connected in series”的核心物理意义：两个电池流过的总电荷量 q 与总电子摩尔数 n(e⁻) 严格相同！先从 Cell 1 读出 n(e⁻)，再代入 Cell 2 的 3e⁻ 半反应！",
      "options": [
        "0.60 mol Al",
        "1.80 mol Al",
        "0.30 mol Al",
        "0.20 mol Al"
      ],
      "correct": 3,
      "explanation": "【正确解析 D】\n1. 因为两电解池串联，流经两池的总电荷量 q 与电子摩尔数 \\(n(e^-)\\) 严格相等。\n2. 由 Cell 1（Ag⁺ + 1e⁻ → Ag(s)）析出 0.60 mol Ag(s)，可知流过电路的电子总量为 \\(n(e^-) = 0.60\\ \\mathrm{mol\\ e^-}\\)。\n3. 在 Cell 2（Al³⁺ + 3e⁻ → Al(s)）中，每生成 1 mol Al 需要 3 mol e⁻，故析出铝的摩尔数为 n(Al) = 0.60 mol e⁻ ÷ 3 = 0.20 mol Al。\n【干扰项排查】\n- A 错：误以为串联电池中各池析出金属的摩尔数 1:1 相等，忽略了 Ag⁺ (1e⁻) 与 Al³⁺ (3e⁻) 的电子比差异。\n- B 错：把电子比用反，错算成 0.60 × 3 = 1.80 mol Al。\n- C 错：误把铝离子当成 +2 价（Al²⁺），错除以 2 得 0.30 mol Al。"
    }
  ]
};
