// Compiled Study Focus (client summary fields) for chemistry (ap-chem).
export const chemLessonFocus = {
  "chemistry:1.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 1 · Topic 1.1",
    "titleEn": "Moles and Molar Mass",
    "titleZh": "摩尔与摩尔质量",
    "concept": "The mole links the macroscopic mass of a sample measured in grams to the exact count of submicroscopic atoms, ions, or molecules via Avogadro's number and molar mass.",
    "conceptZh": "摩尔（mole）是连接“宏观可称量质量（g）”与“微观粒子个数（atoms / molecules / ions）”的核心桥梁；AP Chemistry 几乎所有定量计算都以“先换算成摩尔（Convert to Moles）”为起点。",
    "goals": [
      "1.1.A Calculate quantities of a substance or its relative number of particles using dimensional analysis and the mole concept.",
      "1.1.A.1 Relate macroscopic laboratory measurements (mass in grams) to the particulate scale (atoms, molecules, or formula units) using molar mass.",
      "1.1.A.2 Apply Avogadro's number (6.022 × 10²³ mol⁻¹) and stoichiometric subscript ratios to count specific atoms or ions within compounds."
    ],
    "terms": [
      [
        "Mole (mol)",
        "摩尔",
        "The SI unit for amount of substance; 1 mol contains exactly 6.022 × 10²³ elementary entities (atoms, molecules, ions, or formula units)（物质的量的国际单位，1 mol 包含 6.022 × 10²³ 个指定微观粒子）。"
      ],
      [
        "Avogadro's Number (Nₐ)",
        "阿伏伽德罗常数",
        "6.022 × 10²³ mol⁻¹, the conversion factor between moles and number of particles provided on the AP Chemistry Equation Sheet（摩尔与粒子数之间的换算常数，考场公式表已给出）。"
      ],
      [
        "Molar Mass (M)",
        "摩尔质量",
        "The mass in grams of one mole of a substance (g/mol), numerically equal to the average atomic mass or formula mass in amu from the periodic table（1 mol 物质的质量，单位 g/mol，数值上等于元素周期表上的相对原子/分子质量）。"
      ],
      [
        "Dimensional Analysis",
        "量纲分析 / 单位换算法",
        "The factor-label method of multiplying by conversion ratios so intermediate units cancel cleanly, ensuring correct setup and significant figures（通过连锁单位换算因子逐步消去中间单位的标准 AP 解题法）。"
      ],
      [
        "Formula Unit",
        "化学式单元",
        "The lowest whole-number ratio of ions in an ionic compound (e.g., NaCl or CaCl₂), used instead of 'molecule' for ionic solids（离子化合物中表示最简离子比的微观计量单元，如 NaCl）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“分子数”当成“某元素原子数”或“总原子数”。例如求 C₆H₁₂O₆ 中的 C 原子数却忘了 ×6，或比较不同气体总原子数时只看分子内原子个数却忽略摩尔质量 M。",
      "⚠️ 易错点 2：忽略双原子分子下标。已知气体 X₂ 的质量与分子数求出的是 M(X₂)，识别元素 X 时必须除以 2 才能查周期表，否则会把 N₂（28.0 g/mol）错认成 Si（28.09 g/mol）。",
      "⚠️ 易错点 3：除法倒置导致单位混乱。算摩尔质量应是 M = m / n（g/mol），算摩尔数应是 n = m / M（mol），切忌死背乘除而不写单位消去。"
    ]
  },
  "chemistry:1.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 1 · Topic 1.2",
    "titleEn": "Mass Spectra of Elements",
    "titleZh": "元素的质谱分析",
    "concept": "The mass spectrum of a pure element separates its naturally occurring isotopes by mass-to-charge ratio (m/z) and reveals their relative abundances to determine average atomic mass.",
    "conceptZh": "元素的质谱图（Mass Spectrum）把同一元素的不同同位素按质荷比（m/z）分开，每个峰的横坐标代表同位素质量数，纵坐标代表相对丰度，加权平均后恰好对应元素周期表上的平均原子质量。",
    "goals": [
      "1.2.A Explain the quantitative relationship between the mass spectrum of an element and the masses of the element's isotopes.",
      "1.2.A.1 Interpret the number of peaks, m/z values, and relative peak heights on a mass spectrum to identify isotopes and their subatomic composition.",
      "1.2.A.2 Calculate or estimate the average atomic mass of an element from isotopic masses and fractional abundances, or solve for unknown abundances."
    ],
    "terms": [
      [
        "Mass Spectrum",
        "质谱图",
        "A plot of relative abundance (or intensity) versus mass-to-charge ratio (m/z) for ionized atoms of a sample; for a pure element, each peak corresponds to a distinct isotope（记录元素各同位素相对丰度随质荷比 m/z 分布的图谱）。"
      ],
      [
        "Isotopes",
        "同位素",
        "Atoms of the same element having the same number of protons (atomic number Z) but different numbers of neutrons and therefore different mass numbers (A)（质子数相同而中子数、质量数不同的同一元素原子）。"
      ],
      [
        "Mass-to-Charge Ratio (m/z)",
        "质荷比",
        "The ratio of an ion's mass (in amu) to its charge; because standard elemental mass spectra show singly charged cations (z = +1), m/z equals the isotopic mass number（离子的质量与电荷之比，元素质谱通常默认 +1 价离子，故 m/z 直接等于同位素质量数）。"
      ],
      [
        "Average Atomic Mass",
        "平均原子质量",
        "The weighted average of the atomic masses of an element's naturally occurring isotopes, weighted by fractional abundance（各天然同位素质量按丰度加权平均得到的周期表原子量）。"
      ],
      [
        "Relative Abundance",
        "相对丰度",
        "The fraction or percentage of atoms of a specific isotope in a naturally occurring sample of an element（某同位素在天然样品中所占的原子数比例或百分数）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把算术平均当加权平均。看到 63 和 65 两个峰就随手算 (63+65)/2 = 64.0，完全忽略了 70% 与 30% 的权重差异。",
      "⚠️ 易错点 2：纵轴非百分制时忘记归一化。部分 AP 题目把最高峰标为 Relative Intensity = 100（其余峰如 33、17），总和为 150 而非 100，直接当百分比乘会导致平均质量完全算错。",
      "⚠️ 易错点 3：误以为多峰代表多种不同价态离子（如 Mg⁺、Mg²⁺、Mg³⁺）或杂质。纯元素质谱峰在相邻整数 m/z 处出现是因为不同中子数的同位素，而非不同电荷态或多种元素。"
    ]
  },
  "chemistry:1.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 1 · Topic 1.3",
    "titleEn": "Elemental Composition of Pure Substances",
    "titleZh": "纯净物的元素组成与实验式",
    "concept": "Every pure compound obeys the law of definite proportions, allowing its empirical formula to be determined from elemental mass percentages or combustion products and scaled to its molecular formula using molar mass.",
    "conceptZh": "纯净物遵循定比定律（Law of Definite Proportions），元素质量比恒定不变；将各元素质量（或百分组成、燃烧产物 CO₂ / H₂O）统一换算为摩尔最简整数比即可得实验式，再与真实摩尔质量比较即得分子式。",
    "goals": [
      "1.3.A Explain the quantitative relationship between the elemental composition by mass and the empirical formula of a pure substance.",
      "1.3.A.1 Apply the law of definite proportions to connect mass percent composition with fixed atomic ratios in pure compounds.",
      "1.3.A.2 Determine empirical formulas from percent composition or combustion analysis data, and scale to molecular formulas using experimental molar mass."
    ],
    "terms": [
      [
        "Law of Definite Proportions",
        "定比定律",
        "A pure chemical compound always contains the same elements combined in the exact same proportion by mass, regardless of sample size or source（同一纯净化合物无论来源或样品大小，各元素质量百分比恒定不变）。"
      ],
      [
        "Empirical Formula",
        "实验式 / 最简式",
        "The lowest whole-number ratio of atoms of each element in a compound (e.g., CH₂O for glucose C₆H₁₂O₆)（表示化合物中各元素原子个数最简整数比的化学式）。"
      ],
      [
        "Molecular Formula",
        "分子式",
        "The actual number of atoms of each element in one molecule of a covalent compound, equal to an integer multiple n of its empirical formula（表示单个分子中真实原子个数的化学式，必为实验式的正整数倍）。"
      ],
      [
        "Percent Composition by Mass",
        "质量百分组成",
        "The mass of a specific element in 1 mole of compound divided by the compound's total molar mass, multiplied by 100%（某元素在化合物中所占的质量百分比）。"
      ],
      [
        "Combustion Analysis",
        "燃烧分析法",
        "An analytical technique that burns a carbon-hydrogen(-oxygen) compound in excess O₂ so all C becomes CO₂ and all H becomes H₂O for empirical formula determination（将含碳氢化合物完全燃烧生成 CO₂ 与 H₂O，由产物质量反推原物质 C、H 摩尔比）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：燃烧分析漏乘 2。1 mol H₂O 含 2 mol H 原子，直接把 n(H₂O) 当作 n(H) 会让氢下标恰好少一半（例如把 C₂H₅ 算成 C₄H₅）。",
      "⚠️ 易错点 2：把 1.33 或 1.50 粗暴四舍五入。遇到 C : H : O = 1.00 : 1.33 : 1.00 时，必须全体乘以 3 得 C₃H₄O₃，绝不能四舍五入为 CHO。",
      "⚠️ 易错点 3：混淆实验式与分子式。题干给出“molar mass = 176.12 g/mol”正是提示最终要从实验式 C₃H₄O₃ 放大到分子式 C₆H₈O₆。"
    ]
  },
  "chemistry:1.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 1 · Topic 1.4",
    "titleEn": "Composition of Mixtures",
    "titleZh": "混合物组成与纯度分析",
    "concept": "Unlike pure substances, mixtures have variable proportions of two or more pure components, and elemental analysis can quantify component purity or identify unknown contaminants.",
    "conceptZh": "混合物中各组分比例可变；在 AP Chemistry 中，利用元素分析（如沉淀称重、加热失水或对比元素质量百分比）既能测定样品纯度（Percent Purity），也能锁定未知杂质，并常结合实验误差分析命题。",
    "goals": [
      "1.4.A Explain the quantitative relationship between the elemental composition by mass and the composition of substances in a mixture.",
      "1.4.A.1 Calculate the mass percent (purity) of a target compound in a mixture using gravimetric, dehydration, or elemental mass data.",
      "1.4.A.2 Compare an observed mixture's elemental mass percent to that of pure compounds to identify plausible contaminants and evaluate experimental error."
    ],
    "terms": [
      [
        "Mixture",
        "混合物",
        "A physical combination of two or more pure substances in variable proportions where each substance retains its own chemical identity（两种或多种纯净物按可变比例物理混合而成的体系）。"
      ],
      [
        "Percent Purity (Mass % of Component)",
        "样品纯度 / 组分质量分数",
        "The mass of the desired pure compound divided by the total mass of the impure mixture sample, multiplied by 100%（目标纯净化合物的质量占整个混合物样品总质量的百分比）。"
      ],
      [
        "Gravimetric Analysis",
        "重量分析法",
        "A quantitative technique that isolates an analyte (such as Cl⁻) as an insoluble precipitate (such as AgCl) whose dry mass reveals the moles of target compound in a mixture（通过生成难溶沉淀并称量其干重，反推混合物中目标组分摩尔数与纯度）。"
      ],
      [
        "Contaminant / Impurity",
        "杂质 / 污染物",
        "An additional substance present in a sample that shifts the overall elemental mass percent toward its own elemental mass percent（混入样品中的其他物质，会使混合物的元素质量分数向杂质自身的元素质量分数偏移）。"
      ],
      [
        "Hydrate Dehydration Analysis",
        "水合物热失水分析",
        "Heating a mixture containing a hydrated salt and an inert solid to constant mass so mass loss equals evaporated H₂O, allowing back-calculation of hydrate mass（通过加热至恒重测失水质量，反推混合物中结晶水合物含量）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“元素质量分数”错当成“化合物纯度”。例如由 AgCl 算出 Cl 的质量 2.13 g 后直接除以 5.00 g 得 42.5%，这其实是 %Cl 而非 %NaCl（应为 70.1%）！",
      "⚠️ 易错点 2：误以为任何杂质都会降低某元素的质量分数。若杂质本身该元素占比更高（如 CaO 含 71.5% Ca，高于 CaCO₃ 的 40.0% Ca），混入后反而会使整体 %Ca 升高。",
      "⚠️ 易错点 3：热失重实验误差方向判断颠倒。固体飞溅会使剩余固体变少，看似“东西少了结果就低”，实则使 Δm（测得失重）虚高，从而高估蒸发水分与水合物含量！"
    ]
  },
  "chemistry:1.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 1 · Topic 1.5",
    "titleEn": "Atomic Structure and Electron Configuration",
    "titleZh": "原子结构与电子排布",
    "concept": "Electrons occupy shells and subshells in order of increasing energy according to the Aufbau principle, Pauli exclusion principle, and Hund's rule, with electrostatic interactions governed by Coulomb's law.",
    "conceptZh": "原子核与电子间的静电吸引遵循库仑定律（Coulomb's Law）；核外电子按构造原理、泡利不相容原理与洪特规则分层（Shell）分亚层（Subshell）排布——AP 考纲重点考查基态/激发态电子排布及过渡金属阳离子的失电子顺序，不考四量子数计算与背诵。",
    "goals": [
      "1.5.A Represent the electron configuration of an element or ions of an element using the Aufbau principle.",
      "1.5.A.1 Use Coulomb's law (F ∝ q₁q₂ / r²) to explain the relative energy and attraction of core versus valence electrons.",
      "1.5.A.2 Write complete and noble-gas-core ground-state electron configurations for neutral atoms and ions, including transition-metal cations removing ns electrons before (n − 1)d electrons."
    ],
    "terms": [
      [
        "Coulomb's Law",
        "库仑定律",
        "The electrostatic force between charged particles is proportional to the product of their charges and inversely proportional to the square of the distance between them (F ∝ q₁q₂ / r²)（描述原子核与电子间静电引力大小的核心物理定律）。"
      ],
      [
        "Aufbau Principle",
        "构造原理",
        "Ground-state electrons fill atomic orbitals starting from the lowest-energy subshell (1s) and proceeding to higher-energy subshells（基态电子由低能级向高能级依次填充亚层的规则）。"
      ],
      [
        "Hund's Rule",
        "洪特规则",
        "When filling degenerate orbitals within the same subshell (e.g., three 2p orbitals), electrons occupy empty orbitals singly with parallel spins before pairing up（在简并轨道中，电子先分占不同轨道且自旋平行，以减小轨道内电子排斥）。"
      ],
      [
        "Core vs. Valence Electrons",
        "内层电子与价电子",
        "Core electrons reside in completed inner shells and shield outer electrons from nuclear charge; valence electrons reside in the outermost occupied shell (and partially filled d subshells for transition metals) and govern bonding（内层电子产生屏蔽效应，价电子决定化学性质）。"
      ],
      [
        "Excited State",
        "激发态",
        "An electron configuration in which one or more electrons have absorbed energy and been promoted to a higher-energy subshell than in the ground state（至少有一个电子跃迁至更高能级而未违反泡利原理的非最低能量状态）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：过渡金属阳离子先删 3d 电子。把 Fe³⁺ 错写成 [Ar] 4s² 3d³ 是 AP Chemistry Unit 1 最高频的失分点！记住：永远先失去 4s（最高主能级 n）电子。",
      "⚠️ 易错点 2：把“激发态”和“违法排布”混为一谈。1s² 2s² 2p⁵ 3s¹ 是合法存在的激发态 Ne 原子，而 1s² 2s³ 违背泡利不相容原理根本不存在。",
      "⚠️ 易错点 3：混淆势能高低与电离难易。1s 电子与原子核吸引极强，处于“更低（更负）”的势能状态，因此需要输入“更大”的能量才能将其移走（电离）。"
    ]
  },
  "chemistry:1.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 1 · Topic 1.6",
    "titleEn": "Photoelectron Spectroscopy",
    "titleZh": "光电子能谱 PES",
    "concept": "Photoelectron spectroscopy (PES) provides direct experimental evidence for the shell-and-subshell model by measuring the binding energy (peak position) and relative electron count (peak height) of every occupied subshell.",
    "conceptZh": "光电子能谱（PES）是电子分层与分亚层排布最直接的实验证据：每个峰对应一个被占据的亚层，横坐标（通常从左到右递减！）记录束缚能（Binding Energy），峰高直接正比于该亚层的电子个数。",
    "goals": [
      "1.6.A Explain the relationship between the photoelectron spectrum of an atom or ion and (a) the electron configuration of the species and (b) the interactions between the electrons and the nucleus.",
      "1.6.A.1 Deduce full electron configurations and identify elements from PES peak positions (binding energies) and relative peak heights.",
      "1.6.A.2 Compare PES peak positions across different elements using Coulomb's law (nuclear charge Z and shell distance) and connect the lowest-energy peak to first ionization energy."
    ],
    "terms": [
      [
        "Photoelectron Spectroscopy (PES)",
        "光电子能谱",
        "An analytical technique that bombards gaseous atoms with high-energy UV/X-ray photons to eject electrons from all occupied subshells and measures their binding energies（用高能光子轰击气态原子，测定各亚层电子束缚能与相对数量的谱图技术）。"
      ],
      [
        "Binding Energy (Ionization Energy)",
        "束缚能 / 电离能",
        "The minimum energy required to remove an electron from a specific subshell to infinity, calculated as \\(\\mathrm{BE} = h\\nu - \\mathrm{KE}_e\\)（将某亚层电子移出原子所需最小能量，数值越大表明距核越近、受核吸引越强）。"
      ],
      [
        "Peak Position (x-axis)",
        "峰位（横坐标）",
        "Indicates the subshell binding energy; on standard AP Chemistry PES plots, binding energy DECREASES from left to right so 1s appears on the far left and valence subshells appear on the far right（横坐标表示束缚能，AP 题常采用从左到右递减的反向坐标轴）。"
      ],
      [
        "Relative Peak Height / Area (y-axis)",
        "相对峰高 / 峰面积（纵坐标）",
        "Directly proportional to the relative number of electrons occupying that subshell (e.g., height ratio 2 : 2 : 6 corresponds to 1s² 2s² 2p⁶)（纵轴高度严格正比于对应亚层容纳的电子数）。"
      ],
      [
        "Shell Gap",
        "壳层能级大跨度",
        "An order-of-magnitude jump in binding energy between peaks (e.g., 39.6 MJ/mol vs 2.45 MJ/mol), revealing a transition from one principal energy level (n = 1) to the next (n = 2)（束缚能相差一个数量级以上的巨大间隙，标志主壳层 n 的切换）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：忽略反向横轴！把最右边的最低能峰误当成 1s，或把最左边的最高能峰误当成价电子，导致整道题完全反掉。",
      "⚠️ 易错点 2：误以为“同为 1s² 所以不同元素的 1s 峰位相同”。O（Z = 8）与 N（Z = 7）虽都有 2 个 1s 电子，但核电荷不同，O 的 1s 束缚能（52.6 MJ/mol）远高于 N（39.6 MJ/mol）。",
      "⚠️ 易错点 3：把最右侧峰高直接当成“价电子总数”。例如 P 的 3p 峰高为 3，但它的价电子位于整个 n = 3 壳层（3s² + 3p³），总计 5 个价电子而非 3 个！"
    ]
  },
  "chemistry:1.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 1 · Topic 1.7",
    "titleEn": "Periodic Trends",
    "titleZh": "元素周期律与库仑定律解释",
    "concept": "Periodic trends in atomic radius, ionic radius, ionization energy, electron affinity, and electronegativity arise directly from variations in effective nuclear charge (\\(Z_{\\text{eff}}\\)) and the number of occupied electron shells.",
    "conceptZh": "原子半径、离子半径、电离能、电子亲和能与电负性的周期变化规律全部根植于库仑定律；AP 阅卷最严苛的铁律是——绝不能用“它在周期表更右/更下”作答，必须落脚到“相同壳层下有效核电荷 \\(Z_{\\text{eff}}\\) 增大”或“占据壳层数 n 增加导致距离增大与屏蔽增强”。",
    "goals": [
      "1.7.A Explain the relationship between trends in atomic properties of elements and electronic structure and periodicity.",
      "1.7.A.1 Justify trends in atomic/ionic radii, ionization energy, electronegativity, and electron affinity strictly using Coulomb's law (effective nuclear charge and principal energy levels).",
      "1.7.A.2 Interpret successive ionization energy jumps to determine valence electron count and explain subshell/pairing anomalies (e.g., B vs. Be and O vs. N)."
    ],
    "terms": [
      [
        "Effective Nuclear Charge",
        "有效核电荷",
        "The net positive nuclear charge (\\(Z_{\\text{eff}}\\)) experienced by a valence electron after accounting for shielding by core electrons; increases from left to right across a period（扣除内层屏蔽后价电子实际感受到的净核电荷，同周期从左到右显著递增）。"
      ],
      [
        "First Ionization Energy (IE₁)",
        "第一电离能",
        "The minimum energy required to remove the most loosely bound electron from a neutral gaseous atom: X(g) → X⁺(g) + e⁻（气态中性原子失去第一个最外层电子所需的最小能量）。"
      ],
      [
        "Successive Ionization Energies",
        "逐级电离能",
        "Energies required to remove electrons sequentially (IE₁ < IE₂ < IE₃...); an abrupt large jump occurs when removing the first core electron from a closer, less-shielded inner shell（依次移走第 1、2、3... 个电子所需能量，出现陡增跳变的前一个数字即为价电子数）。"
      ],
      [
        "Isoelectronic Series",
        "等电子体序列",
        "A group of atoms and ions having the exact same number of electrons and electron configuration (e.g., O²⁻, F⁻, Na⁺, Mg²⁺ all have 10 e⁻); radius decreases as proton count Z increases（电子数与排布完全相同的微粒序列，质子数越多，半径越小）。"
      ],
      [
        "Electronegativity & Electron Affinity",
        "电负性与电子亲和能",
        "Electronegativity measures an atom's ability to attract shared electrons in a chemical bond; electron affinity is the energy change when a gaseous atom gains an electron: X(g) + e⁻ → X⁻(g)（电负性衡量成键吸电子能力，电子亲和能衡量气态原子得电子的能量变化）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：逐级电离能跳变“数错一位”。看到 IE₃ 突然暴增（如 Mg: 738 → 1451 → 7733）就误以为有 3 个价电子；正确理解是前 2 个电子容易失、第 3 个才进入内层，故有 2 个价电子！",
      "⚠️ 易错点 2：错用“原子半径或核电荷”强行解释 O 的 IE₁ 低于 N。氧的核电荷更大、半径更小，这些因素本来都会让 IE₁ 更高；O 略低于 N 的真正原因是 2p⁴ 中存在成对电子排斥（paired-electron repulsion in a 2p orbital）。",
      "⚠️ 易错点 3：等电子体离子半径排反。部分同学看到 Mg²⁺ 原子序数最大就误以为它最大；其实质子数越多对同一套 10 电子云拉得越紧，因此 Mg²⁺ 反而最小、O²⁻ 最大。"
    ]
  },
  "chemistry:1.8": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 1 · Topic 1.8",
    "titleEn": "Valence Electrons and Ionic Compounds",
    "titleZh": "价电子与离子化合物",
    "concept": "Elements in the same periodic group share the same number of valence electrons, causing them to form ions of identical charge, analogous ionic formulas, and predictable periodic trends in metallic and nonmetallic reactivity.",
    "conceptZh": "同一主族元素具有相同的价电子数，因而倾向形成相同电荷的离子并组成类似化学式的离子化合物；同时，金属失电子与非金属得电子的化学反应活性（Reactivity）随周期表壳层数与有效核电荷呈严格规律性变化。",
    "goals": [
      "1.8.A Explain the relationship between trends in the reactivity of elements and periodicity.",
      "1.8.A.1 Predict ionic charges and empirical formulas of binary ionic compounds from group valence electron configurations and periodic analogies.",
      "1.8.A.2 Explain periodic trends in metallic reactivity (ease of losing valence electrons) and nonmetallic reactivity (ease of attracting electrons) using atomic structure and Coulomb's law."
    ],
    "terms": [
      [
        "Valence Electrons",
        "价电子",
        "Electrons in the outermost occupied principal energy level (s and p subshells for main-group elements) that are lost, gained, or shared during chemical reactions（处于主族元素最外主壳层、决定典型离子电荷与化学性质的电子）。"
      ],
      [
        "Ionic Compound",
        "离子化合物",
        "An electrically neutral compound composed of positively charged cations (typically metals) and negatively charged anions (typically nonmetals) held together by strong electrostatic attractions（由阳离子与阴离子按电荷守恒通过静电引力构成的电中性化合物）。"
      ],
      [
        "Periodic Group Analogy",
        "同主族类比预测",
        "Using the known formula of a compound (e.g., Al₂O₃) to predict the formula of a compound formed by elements in the same vertical groups (e.g., Ga₂S₃ or M₂X₃) because they have identical valence electron counts（利用同族价电子数相同、离子电荷相同的规律类推未知化合物化学式）。"
      ],
      [
        "Metallic Reactivity Trend",
        "金属反应活性趋势",
        "Increases down a group (e.g., Li < Na < K) because valence electrons occupy higher principal shells farther from the nucleus with greater shielding, lowering ionization energy and making electron loss easier（金属活性沿主族向下增强，因壳层增多、电离能降低、更易失电子）。"
      ],
      [
        "Nonmetallic Reactivity Trend",
        "非金属反应活性趋势",
        "Increases up a group (e.g., I₂ < Br₂ < Cl₂ < F₂) because smaller atoms with fewer shells exert stronger Coulombic attraction on an incoming electron（非金属活性沿主族向上增强，因壳层少、半径小，对外部电子的库仑吸引更强）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：交叉法把下标写反。由 M³⁺ 与 X²⁻ 写化学式时，把各自电荷数直接当成自身下标错写成 M₃X₂（总电荷 3×(+3) + 2×(−2) = +5 ≠ 0），正确应为 M₂X₃。",
      "⚠️ 易错点 2：把“总电子数多”说成“价电子数多”。K（19 e⁻）和 Na（11 e⁻）同属第 1 族，价电子数均为 1 个；K 更活泼的原因是其唯一的价电子在更高的 4s 壳层，而非价电子更多。",
      "⚠️ 易错点 3：把金属活性趋势误套到非金属身上。非金属沿主族向下（F → Cl → Br → I）壳层增多、半径增大，对进入价层电子的库仑吸引减弱，因此反应活性是减弱而非增强！"
    ]
  },
  "chemistry:2.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 2 · Topic 2.1",
    "titleEn": "Types of Chemical Bonds",
    "titleZh": "化学键类型与电负性差",
    "concept": "Chemical bonds lie along a continuous spectrum from nonpolar covalent to polar covalent to ionic, determined by the electronegativity difference between bonded atoms and confirmed by macroscopic physical properties.",
    "conceptZh": "化学键并非非黑即白的绝对分类，而是从非极性共价键、极性共价键到离子键的连续谱（Bonding Continuum）。两成键原子的电负性差（ΔEN）决定电子偏向程度与键偶极，但在边界情形下必须结合熔点、熔融/水溶液导电性等宏观性质加以判定。",
    "goals": [
      "2.1.A.1 Explain how periodic trends in electronegativity (EN) arise from Coulomb's law (effective nuclear charge Z_eff and atomic radius r).",
      "2.1.A.2 Classify covalent bonds as nonpolar or polar using electronegativity difference (ΔEN), and assign partial charges (δ+ and δ−) and bond dipole direction.",
      "2.1.A.3 Recognize bonding as a continuum between covalent and ionic character, using both ΔEN and empirical physical properties (melting point, conductivity) to classify borderline binary compounds."
    ],
    "terms": [
      [
        "Electronegativity (EN)",
        "电负性",
        "The relative ability of a bonded atom in a molecule to attract shared electrons toward itself; increases across a period and decreases down a group, peaking at fluorine (F).（成键原子在分子中吸引共用电子对的能力；同周期从左到右增大、同主族从上到下减小，F 最大。）"
      ],
      [
        "Nonpolar Covalent Bond",
        "非极性共价键",
        "A covalent bond in which valence electrons are shared equally (or nearly equally) because ΔEN ≈ 0, producing no significant permanent bond dipole (e.g., Cl₂, N₂, C–H).（成键原子电负性差接近零、电子对均匀共享且无明显永久键偶极的共价键。）"
      ],
      [
        "Polar Covalent Bond",
        "极性共价键",
        "A covalent bond with unequal electron sharing caused by a moderate ΔEN, shifting electron density toward the more electronegative atom (δ−) and leaving the less electronegative atom partially positive (δ+).（由中等电负性差导致电子对偏向电负性更大原子、形成 δ+/δ− 部分电荷与偶极矩的共价键。）"
      ],
      [
        "Bond Dipole Moment (μ)",
        "键偶极矩",
        "A vector measure of charge separation in a polar bond pointing from the partially positive atom (δ+) toward the partially negative atom (δ−); magnitude increases with ΔEN.（衡量极性键电荷分离程度的矢量，方向由 δ+ 指向 δ−，数值随 ΔEN 增大而增强。）"
      ],
      [
        "Ionic Bond",
        "离子键",
        "Strong electrostatic attraction between oppositely charged cations and anions formed when a large ΔEN (typically metal + nonmetal) results in effective electron transfer.（通常发生于金属与非金属之间、因电负性差极大而由阴阳离子通过静电引力形成的化学键。）"
      ],
      [
        "Bonding Continuum",
        "化学键连续谱",
        "The AP Chemistry principle that ionic and covalent bonds represent extremes on a continuous spectrum of ionic character with no rigid ΔEN cutoff; borderline compounds are judged by experimental properties.（AP 考纲强调共价键与离子键无绝对 ΔEN 一刀切阈值，边界化合物须以熔点与导电性等实验性质综合判断。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：机械背诵 ΔEN = 1.7 作为离子键与共价键的绝对分界线。AP Chemistry CED 明确指出化学键是连续谱，例如 HF（ΔEN = 1.8）是极性共价分子，而部分金属卤化物（如无水 AlCl₃）呈低熔点共价特征，必须结合宏观实验性质判断。",
      "⚠️ 易错点 2：把“金属 + 非金属 = 100% 离子键”当作无例外教条，或把含有多原子离子（如 NH₄NO₃）的化合物误判为“纯共价”。注意：NH₄NO₃ 同时含有离子键（NH₄⁺ 与 NO₃⁻ 之间）与极性共价键（离子内部 N–H、N–O）。",
      "⚠️ 易错点 3：在 FRQ 中用“O is higher than S on the periodic table”解释 O–H 键比 S–H 键更极性，这在 AP 阅卷中得 0 分！正确写法必须落实到原子结构与库仑定律（O 比 S 电子层数更少、原子半径 r 更小，核对成键电子的库仑引力更强）。"
    ]
  },
  "chemistry:2.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 2 · Topic 2.2",
    "titleEn": "Intramolecular Force and Potential Energy",
    "titleZh": "分子内作用力与势能曲线",
    "concept": "A potential energy versus internuclear distance curve captures the balance between electrostatic attractions and repulsions in a chemical bond, defining equilibrium bond length at the energy minimum and bond energy as the well depth.",
    "conceptZh": "势能-核间距曲线（Morse 势能阱）直观刻画了共价键形成过程中静电引力与斥力的动态平衡：势能最低点对应的横坐标即平衡键长（r₀），势能阱相对于零势能线的深度即键能（Bond Energy）。键级越高、原子半径越小，势能阱越深且越向左移。",
    "goals": [
      "2.2.A.1 Interpret a potential energy versus internuclear distance graph to identify equilibrium bond length (r₀), bond dissociation energy (BE), and regions dominated by attraction vs. repulsion.",
      "2.2.A.2 Predict how changes in bond order (single, double, triple) and atomic radius shift the horizontal position (r₀) and vertical depth (BE) of the potential energy minimum.",
      "2.2.A.3 Apply Coulomb's law to relate internuclear distance and charge magnitude to the strength of both covalent and ionic intramolecular interactions."
    ],
    "terms": [
      [
        "Potential Energy Well (Morse Curve)",
        "势能阱曲线",
        "A plot of potential energy versus internuclear distance between two atoms showing PE = 0 at infinite separation, a minimum at the equilibrium bond length, and a steep positive rise at very short distances.（描述双原子体系势能随核间距变化的曲线：无限远时 PE = 0，平衡键长处达最低点，过近时急剧升至正值。）"
      ],
      [
        "Equilibrium Bond Length (r₀)",
        "平衡键长",
        "The average internuclear distance corresponding to the minimum potential energy of a covalent bond, where net attractive and repulsive electrostatic forces are balanced.（势能曲线最低点对应的核间距，此处异种电荷引力与同种电荷斥力恰好平衡。）"
      ],
      [
        "Bond Energy (Bond Dissociation Energy)",
        "键能（键解离能）",
        "The energy required to break 1 mole of a specific covalent bond in the gas phase (always positive for bond breaking), equal to the vertical depth of the potential energy well below PE = 0.（气态下断裂 1 mol 特定共价键所需吸收的能量，等于势能阱最低点到零势能线的垂直深度。）"
      ],
      [
        "Bond Order",
        "键级",
        "The number of shared electron pairs between two bonded atoms (1 for single, 2 for double, 3 for triple); higher bond order produces shorter bond length and greater bond energy.（两成键原子间共享电子对的数目；键级越高，键长越短、势能阱越深、键能越大。）"
      ],
      [
        "Internuclear Repulsion",
        "核间排斥力",
        "Strong electrostatic repulsion between positively charged nuclei (and overlapping electron clouds) when atoms are forced closer than r₀, causing potential energy to rise steeply above zero.（当核间距小于 r₀ 时，两正电原子核与电子云重叠产生的剧烈斥力，使势能骤升为正值。）"
      ],
      [
        "Coulomb's Law (Potential Energy Form)",
        "库仑势能关系",
        "Electrostatic potential energy scales as E ∝ (q₁q₂)/r; greater charge magnitude or smaller internuclear distance r yields a more negative potential energy and stronger bonding interaction.（静电势能满足 E ∝ q₁q₂/r；电荷乘积越大或距离 r 越小，势能越负、键合越牢固。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为“断裂化学键会释放能量”！势能曲线清楚表明成键处于负势能低谷，断键必须向体系输入能量（吸热，ΔH > 0）才能把原子拉回 PE = 0，只有形成化学键才会释放能量（放热）。",
      "⚠️ 易错点 2：误把势能最低点处的“引力等于斥力”说成“只存在引力、不存在斥力”，或把曲线与横轴 PE = 0 的交点误认为平衡键长。平衡键长 r₀ 严格对应曲线谷底（Minimum PE），而非 PE = 0 交点！",
      "⚠️ 易错点 3：比较键能强弱时只看摩尔质量（Molar Mass）而忽视键级与原子半径。例如 N₂（28 g/mol）虽比 Cl₂（71 g/mol）轻得多，但 N₂ 为三键且原子更小，其键能（945 kJ/mol）远大于 Cl₂（243 kJ/mol）。"
    ]
  },
  "chemistry:2.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 2 · Topic 2.3",
    "titleEn": "Structure of Ionic Solids",
    "titleZh": "离子晶体结构与晶格能",
    "concept": "Ionic solids form three-dimensional alternating crystal lattices of cations and anions governed by Coulomb's law, giving rise to high melting points, brittleness, and electrical conductivity only when molten or dissolved in water.",
    "conceptZh": "离子晶体由正负离子在三维空间交替紧密排布而成（不存在分立的单个分子），以最大化异种电荷吸引、最小化同种电荷排斥。其晶格能与熔点严格遵循库仑定律（先比离子电荷乘积 |q₊·q₋|，再比离子半径之和 r₊ + r₋），宏观上表现为高熔点、脆性以及仅在熔融态或水溶液中导电。",
    "goals": [
      "2.3.A.1 Represent ionic solids with accurate particulate models reflecting alternating charge arrangement, stoichiometric ion ratios, and relative ionic radii.",
      "2.3.A.2 Rank lattice energies and melting points of ionic compounds using Coulomb's law (prioritizing ionic charge magnitudes before internuclear distance).",
      "2.3.A.3 Connect the 3D ionic crystal lattice structure to macroscopic properties including high melting point, brittleness under stress, and state-dependent electrical conductivity."
    ],
    "terms": [
      [
        "Crystal Lattice",
        "离子晶格",
        "A highly ordered, repeating three-dimensional arrangement of alternating cations and anions that maximizes attractive forces and minimizes repulsive forces; ionic solids contain no discrete molecules.（阴阳离子交替规则排列的三维空间网络，可最大化异种电荷引力并最小化同种电荷斥力；离子固体不含分立分子。）"
      ],
      [
        "Lattice Energy",
        "晶格能",
        "A measure of the electrostatic attraction holding ions together in a solid crystal lattice; scales directly with |q₊·q₋| and inversely with internuclear distance (r₊ + r₋).（衡量离子晶格中静电结合强度的能量指标，与 |q₊·q₋| 成正比、与离子核间距 r₊ + r₋ 成反比。）"
      ],
      [
        "Formula Unit",
        "化学式单元",
        "The lowest whole-number ratio of cations to anions in an ionic compound (e.g., NaCl, MgF₂), representing stoichiometry rather than an isolated molecule.（离子化合物中阴阳离子的最简整数比，仅代表组成计量比而非独立分子。）"
      ],
      [
        "Brittleness (Cleavage)",
        "脆性（解理断裂）",
        "The tendency of ionic crystals to shatter when struck because shifting a plane of ions aligns like charges (+ next to +, − next to −), producing strong electrostatic repulsion.（离子晶体受撞击易碎的特性：晶面滑移使同种电荷相对，剧烈静电排斥导致晶体沿解理面碎裂。）"
      ],
      [
        "Mobile Ions (Electrolyte Conductivity)",
        "自由移动离子（电解质导电）",
        "Ionic compounds do not conduct electricity as solids because ions are locked in fixed lattice positions, but conduct well when molten (l) or aqueous (aq) where ions move freely.（离子化合物固态时离子被晶格锁定而不导电；熔融态或水溶液中离子可自由移动，从而高效导电。）"
      ],
      [
        "Relative Ionic Radius",
        "相对离子半径",
        "Cations are smaller than their neutral atoms (lost outer shell / higher proton-to-electron pull), whereas anions are larger than their neutral atoms (added electrons increase repulsion); in isoelectronic pairs, higher Z yields a smaller ion.（阳离子比中性原子小，阴离子比中性原子大；等电子离子中质子数 Z 越大，半径越小。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：用“分子间作用力（IMFs）”解释 NaCl 或 MgO 的高熔点！离子晶体中没有分立分子，熔化克服的是离子键（强静电晶格引力），写 IMFs 会直接丢分。",
      "⚠️ 易错点 2：认为熔融 NaCl(l) 或 NaCl(aq) 导电是因为“有自由电子（free/delocalized electrons）”。大错！离子化合物在熔融或水溶液中是靠自由移动的阳离子与阴离子（mobile ions）导电，而非自由电子。",
      "⚠️ 易错点 3：比较晶格能时颠倒“电荷”与“半径”的优先级。例如误以为 NaF（核间距 235 pm）因距离比 CaO（240 pm）略短而熔点更高——实际上电荷乘积（4 vs 1）的影响远大于微小的半径差异。"
    ]
  },
  "chemistry:2.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 2 · Topic 2.4",
    "titleEn": "Structure of Metals and Alloys",
    "titleZh": "金属键与合金结构",
    "concept": "Metallic bonding consists of a regular array of metal cations embedded in a sea of delocalized valence electrons, explaining conductivity and malleability, while substitutional and interstitial alloys modify metallic properties according to atomic radius differences.",
    "conceptZh": "金属键由规则排列的金属阳离子核心浸没在离域“价电子海（Sea of Delocalized Electrons）”中构成，这种无方向性的静电作用赋予纯金属固态/液态导电性与延展性。掺入半径相近金属原子形成置换合金（Substitutional Alloy），掺入极小非金属原子填入晶格空隙则形成更坚硬、延展性降低的间隙合金（Interstitial Alloy）。",
    "goals": [
      "2.4.A.1 Describe metallic bonding using the electron sea model and relate delocalized valence electrons to electrical/thermal conductivity, malleability, and ductility.",
      "2.4.A.2 Distinguish substitutional alloys (similar atomic radii) from interstitial alloys (much smaller solute atoms occupying lattice spaces) using atomic radius data and particulate diagrams.",
      "2.4.A.3 Predict how forming a substitutional or interstitial alloy alters macroscopic properties such as rigidity, hardness, malleability, and density."
    ],
    "terms": [
      [
        "Electron Sea Model",
        "电子海模型",
        "The model of metallic bonding in which positive metal ion cores reside in a regular lattice surrounded by freely moving, delocalized valence electrons.（金属阳离子核心规则排列、外层价电子脱离单个原子束缚形成自由移动离域电子海的金属键模型。）"
      ],
      [
        "Delocalized Valence Electrons",
        "离域价电子",
        "Valence electrons that are not bound to any single metal atom and move freely throughout the entire metallic lattice, enabling electrical and thermal conductivity in both solid and liquid states.（不被固定于单一原子、可在整个金属晶格内自由流动的价电子，使金属在固态与液态均能导电导热。）"
      ],
      [
        "Malleability & Ductility",
        "展性与延性",
        "The ability of metals to be hammered into thin sheets (malleable) or drawn into wires (ductile) without shattering, because nondirectional metallic attractions persist as cation layers slide past one another.（因金属键无方向性，金属阳离子层在外力下滑移时仍被离域电子海维系而不碎裂的力学性质。）"
      ],
      [
        "Substitutional Alloy",
        "置换合金",
        "An alloy formed between elements with comparable atomic radii, where solute atoms replace host metal atoms at lattice sites (e.g., brass: Cu + Zn; bronze: Cu + Sn), generally retaining malleability and conductivity.（原子半径相近的溶质原子直接替代晶格中宿主金属原子形成的合金，如黄铜 Cu+Zn，通常保留较好延展性。）"
      ],
      [
        "Interstitial Alloy",
        "间隙合金",
        "An alloy formed when much smaller atoms (such as C, N, or B) fit into the interstitial spaces between larger host metal cations (e.g., steel: Fe + C), making the lattice more rigid, harder, and less malleable.（尺寸远小于宿主金属的小原子填入金属阳离子晶格空隙中形成的合金，如碳钢 Fe+C，阻碍晶层滑移而更硬更脆、延展性下降。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为合金（如碳钢）加入非金属碳后就“不再导电”或变成了“离子化合物”。错！合金是金属固态混合物，碳原子填入间隙并未破坏金属的离域电子海，碳钢依然良好导电。",
      "⚠️ 易错点 2：把“间隙合金更硬”误推为“间隙合金更有延展性（more malleable）”。恰好相反！硬度/刚性（rigidity/hardness）上升源于晶层滑移受阻，因此延展性（malleability/ductility）是下降的。",
      "⚠️ 易错点 3：在微粒图中把置换合金画成“溶质原子挤在空隙里”，或者误以为碳与铁原子半径接近而将碳钢判为置换合金。"
    ]
  },
  "chemistry:2.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 2 · Topic 2.5",
    "titleEn": "Lewis Diagrams",
    "titleZh": "路易斯电子点式",
    "concept": "Lewis diagrams depict the arrangement of all valence electrons as bonding pairs and lone pairs around atoms in molecules and polyatomic ions, obeying the octet rule for Period 2 elements while permitting incomplete or expanded octets where appropriate.",
    "conceptZh": "路易斯电子点式（Lewis Diagrams）用短线（成键电子对）和点（孤对电子）完整呈现分子与多原子离子的价电子排布。掌握规范画法不仅要严格守恒总价电子数，更要牢记 AP 考纲边界：第 2 周期元素（C、N、O、F）绝对不可超过 8 电子八隅体，而第 3 周期及以下中心原子（P、S、Cl、Xe 等）可形成 10 或 12 电子的扩展八隅体。",
    "goals": [
      "2.5.A.1 Calculate total valence electrons (accounting for ionic charges) and construct valid Lewis diagrams for neutral molecules and polyatomic ions.",
      "2.5.A.2 Determine the number of single, double, or triple bonds and nonbonding lone pairs on central and terminal atoms.",
      "2.5.A.3 Apply the octet rule strictly to Period 2 elements (C, N, O, F) while recognizing valid incomplete octets (H, Be, B) and expanded valence shells for Period 3+ central atoms (P, S, Cl, Xe)."
    ],
    "terms": [
      [
        "Lewis Diagram (Lewis Structure)",
        "路易斯电子点式",
        "A two-dimensional representation showing how all valence electrons in a molecule or polyatomic ion are distributed between shared bonding pairs (lines) and unshared lone pairs (dots).（展示分子或多原子离子中全部价电子如何分配为成键电子对与孤对电子的二维结构图。）"
      ],
      [
        "Octet Rule",
        "八隅体规则",
        "The tendency of main-group atoms (strictly enforced as a maximum of 8 valence electrons for Period 2 elements C, N, O, F) to achieve a filled valence shell of 8 electrons (2 for H).（主族原子通过成键达到 8 价电子稳定结构的趋势；第 2 周期元素 C、N、O、F 严格不得超过 8 个价电子，H 为 2 电子。）"
      ],
      [
        "Bonding Pair vs. Lone Pair",
        "成键电子对与孤对电子",
        "Bonding pairs are valence electrons shared between two atoms (1 line = 2 e⁻); lone pairs (nonbonding pairs) belong exclusively to a single atom and strongly influence geometry.（成键电子对为两原子共用电子；孤对电子归单个原子独有，不参与成键但显著影响分子构型。）"
      ],
      [
        "Multiple Bonds (Double & Triple)",
        "多重键（双键与三键）",
        "When the central atom lacks an octet after distributing all valence electrons, lone pairs from terminal atoms are shared to form double bonds (4 e⁻) or triple bonds (6 e⁻).（当分配完所有价电子后中心原子仍不足 8 电子时，借用端基孤对电子形成双键或三键。）"
      ],
      [
        "Incomplete Octet",
        "缺电子八隅体例外",
        "Stable covalent species in which a small central atom holds fewer than 8 valence electrons, notably H (2 e⁻), Be (4 e⁻, e.g., BeCl₂), and B/Al (6 e⁻, e.g., BF₃).（中心原子稳定存在时价电子少于 8 个的常见例外，主要是 H(2)、Be(4) 与 B/Al(6)。）"
      ],
      [
        "Expanded Octet (Expanded Valence Shell)",
        "扩展八隅体",
        "Central atoms in Period 3 or higher (e.g., P in PCl₅, S in SF₄/SF₆, Cl in ClF₃, Xe in XeF₄) can accommodate 10 or 12 valence electrons; Period 2 atoms can NEVER expand beyond 8.（第 3 周期及以上中心原子可容纳 10 或 12 个价电子；第 2 周期原子绝不可扩展。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：混淆“中心原子上的孤对电子数（lone pairs on the central atom）”与“整个分子的总孤对电子数（total lone pairs）”。例如 ClF₃ 中心 Cl 上有 2 对孤对电子，但全分子共有 2 + 3×3 = 11 对孤对电子，审题必须看清限定词！",
      "⚠️ 易错点 2：忘记在多原子离子总价电子数上加减电荷，或者把符号搞反（阳离子如 NH₄⁺ 应减 1 得 8 e⁻，阴离子如 ICl₄⁻ 应加 1 得 36 e⁻）。",
      "⚠️ 易错点 3：给第 2 周期原子（尤其是 N 或 C）画出 5 条键（10 个价电子）。例如画 NO₃⁻ 时给中心 N 画两个双键和一个单键，这是 AP 化学最致命的八隅体违规！"
    ]
  },
  "chemistry:2.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 2 · Topic 2.6",
    "titleEn": "Resonance and Formal Charge",
    "titleZh": "共振结构与形式电荷",
    "concept": "When multiple equivalent Lewis diagrams can be drawn, delocalized π electrons produce a single resonance hybrid with equal fractional bond orders, whereas formal charge identifies the most plausible structure among nonequivalent alternatives.",
    "conceptZh": "当一个分子或离子可画出多张等价路易斯结构时，真实分子绝不是在各结构间“来回翻转”，而是 π 电子离域形成的单一共振杂化体（Resonance Hybrid），所有等价键键长与键能完全相等且键级为分数。当存在不等价候选结构时，用形式电荷（Formal Charge）筛选出最接近零且负电荷位于高电负性原子的最优结构。",
    "goals": [
      "2.6.A.1 Draw equivalent resonance structures for species such as O₃, NO₂⁻, NO₃⁻, CO₃²⁻, and HCOO⁻, and calculate their average bond order.",
      "2.6.A.2 Explain why all equivalent bonds in a resonance hybrid have identical intermediate bond lengths and bond strengths due to electron delocalization (not rapid oscillation).",
      "2.6.A.3 Calculate formal charges on every atom and apply formal charge minimization and electronegativity rules to select the dominant Lewis structure among nonequivalent candidates."
    ],
    "terms": [
      [
        "Resonance Hybrid",
        "共振杂化体",
        "The single true electronic structure of a species with equivalent resonance diagrams, representing delocalized π electrons averaged across all equivalent bonds rather than alternating structures.（等价共振物种唯一真实的电子结构，体现 π 电子在等价键间的平均离域，而非在单双键间快速切换。）"
      ],
      [
        "Electron Delocalization",
        "电子离域",
        "The spreading of π-bonding electrons over three or more adjacent atoms in a resonance hybrid, equalizing bond lengths and stabilizing the molecule or ion.（π 键电子分布在三个或更多相邻原子之间，使等价键长均等并降低体系能量的效应。）"
      ],
      [
        "Fractional Bond Order",
        "分数键级",
        "The average number of bonding electron pairs per equivalent bonding domain in a resonance hybrid (e.g., 1.5 in O₃ and NO₂⁻; 4/3 ≈ 1.33 in NO₃⁻ and CO₃²⁻).（共振杂化体中平均每条等价键分摊的成键电子对数，如 O₃/NO₂⁻ 为 1.5，NO₃⁻/CO₃²⁻ 为 4/3 ≈ 1.33。）"
      ],
      [
        "Formal Charge (FC)",
        "形式电荷",
        "A bookkeeping charge assigned to an atom assuming equal sharing of bonding electrons: FC = Valence e⁻ − (Nonbonding e⁻ + Number of bonds); the sum of all FCs equals the species' overall charge.（假定成键电子平分时的账面电荷，等于价电子数减去非成键电子数与键数之和；全物种形式电荷之和等于总电荷。）"
      ],
      [
        "Dominant (Most Plausible) Resonance Structure",
        "主导共振结构（最优路易斯结构）",
        "Among nonequivalent valid Lewis structures, the one with formal charges closest to zero and any negative formal charge placed on the most electronegative atom contributes most to the real structure.（在不等价路易斯结构中，各原子形式电荷最接近 0 且负形式电荷位于电负性最高原子上的结构占比最大。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：声称“CO₃²⁻ 或 O₃ 分子在共振结构之间快速振荡/翻转（oscillating/flipping back and forth）”。这是 AP 化学排名第一的概念扣分雷区！真实分子始终处于单一稳定的电子离域杂化状态，从不来回切换。",
      "⚠️ 易错点 2：计算形式电荷时把每对孤对电子算成 1 而不是 2（或把一根键算成 2 而不是 1）。牢记简化公式：FC = 价电子数 − (孤对点数 + 键条数)，每对孤对有 2 个点，每条单键算 1 条（双键算 2 条、三键算 3 条）。",
      "⚠️ 易错点 3：忘记第 2 周期八隅体禁令而盲目靠“消零形式电荷”把中心 N 扩展成 5 键（如 NO₃⁻）！切记：第 2 周期元素必须先严格满足 ≤ 8 电子，再谈形式电荷；只有第 3 周期及以上原子（如 SO₄²⁻ 中的 S）才允许通过扩展八隅体降低形式电荷。"
    ]
  },
  "chemistry:2.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 2 · Topic 2.7",
    "titleEn": "VSEPR and Hybridization",
    "titleZh": "VSEPR 分子构型与杂化轨道",
    "concept": "VSEPR theory predicts three-dimensional molecular geometries, bond angles, and molecular polarity by minimizing repulsions among electron domains, while σ/π bond accounting and sp, sp², and sp³ hybridization link orbital overlap to molecular structure.",
    "conceptZh": "价层电子对互斥理论（VSEPR）通过最小化中心原子周围电子域（成键域与孤对电子）间的静电斥力，精准预测分子的三维空间构型、键角压缩规律与整体极性；同时利用 σ/π 键拆分及 sp、sp²、sp³ 杂化轨道（严格遵循 AP 考纲：不考查 sp³d 与 sp³d² 杂化！）将二维路易斯图与立体成键完整衔接。",
    "goals": [
      "2.7.A.1 Predict electron-domain geometry, molecular geometry, and approximate bond angles for species with 2 through 6 electron domains around a central atom (including lone-pair compression).",
      "2.7.A.2 Count sigma (σ) and pi (π) bonds in single, double, and triple bonds and assign sp, sp², or sp³ hybridization to atoms with 2, 3, or 4 electron domains (respecting the AP CED exclusion of d-orbital hybridization).",
      "2.7.A.3 Determine overall molecular polarity (net dipole moment) by combining individual bond polarities with three-dimensional VSEPR symmetry."
    ],
    "terms": [
      [
        "Electron Domain (Steric Number)",
        "电子域（位阻数）",
        "Any region of high electron density around a central atom: a single bond, double bond, triple bond, or lone pair each counts as exactly ONE electron domain.（中心原子周围的高电子密度区域：单键、双键、三键或一对孤对电子各自严格只计为 1 个电子域。）"
      ],
      [
        "VSEPR Molecular Geometry",
        "VSEPR 分子构型",
        "The three-dimensional arrangement of ONLY the bonded atoms around a central atom (ignoring lone pairs when naming the shape, though lone pairs determine the geometry by repulsion).（仅描述成键原子空间排布的三维几何构型；命名时不含孤对电子，但孤对电子通过斥力决定最终构型与键角。）"
      ],
      [
        "Lone-Pair Compression",
        "孤对电子键角压缩",
        "Because nonbonding lone pairs occupy more angular space than bonding pairs (LP–LP > LP–BP > BP–BP), each lone pair compresses adjacent bond angles below the ideal geometry value (e.g., 109.5° → 107° → 104.5°).（孤对电子仅受单核束缚而更弥散，斥力大于成键电子对，从而把邻近键角压小于理想值。）"
      ],
      [
        "Sigma (σ) and Pi (π) Bonds",
        "σ 键与 π 键",
        "A single bond consists of 1 σ bond (head-on orbital overlap allowing free rotation); a double bond has 1 σ + 1 π bond (side-by-side p-orbital overlap restricting rotation); a triple bond has 1 σ + 2 π bonds.（单键=1σ，双键=1σ+1π，三键=1σ+2π；π 键由未杂化 p 轨道肩并肩重叠形成并限制键轴自由旋转。）"
      ],
      [
        "Hybridization (sp, sp², sp³)",
        "杂化轨道（考纲限定范围）",
        "Mixing of valence s and p atomic orbitals on an atom with 2 (sp, 180°), 3 (sp², 120°), or 4 (sp³, 109.5°) electron domains; AP Chemistry explicitly excludes sp³d and sp³d² hybridization.（针对 2、3、4 电子域原子分别对应 sp、sp²、sp³ 杂化；AP 考纲明确排除 d 轨道参与的 sp³d 与 sp³d² 杂化。）"
      ],
      [
        "Molecular Polarity (Net Dipole)",
        "分子整体极性（净偶极矩）",
        "A molecule is polar only if it contains polar bonds whose bond dipoles do NOT cancel by 3D symmetry (e.g., H₂O, NH₃, SF₄); symmetrical molecules like CO₂, BF₃, CCl₄, and XeF₄ are nonpolar despite polar bonds.（分子含极性键且空间构型不对称使键偶极矢量和不为零时才呈极性；对称构型如 CO₂、CCl₄、XeF₄ 整体非极性。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把双键或三键错误地算作 2 个或 3 个电子域！在 VSEPR 与杂化判断中，CO₂ 的碳有 2 条双键但只有 2 个电子域（直线形，sp），CH₂O 的碳有 1 条双键和 2 条单键但只有 3 个电子域（平面三角形，sp²）。",
      "⚠️ 易错点 2：给分子中带孤对电子的 O 或 N 漏算孤对而判错杂化！例如乙酸 CH₃COOH 中的羟基氧（–O–H）连 2 个原子 + 有 2 对孤对电子 = 4 个电子域，因此为 sp³ 杂化（V 形，~104.5°），绝非 sp 直线形。",
      "⚠️ 易错点 3：误以为“只要中心原子有孤对电子，分子就一定是极性的”。特例必背：XeF₂（2 BP + 3 LP，直线形）与 XeF₄（4 BP + 2 LP，平面正方形）虽然中心 Xe 均有孤对电子，但孤对与键偶极在空间中完全对称抵消，分子整体为非极性！",
      "⚠️ 易错点 4：在 5 或 6 电子域分子上套用已被 AP Chemistry CED 明确排除的 sp³d 或 sp³d² 杂化模型；在 AP 考试中只对 2、3、4 电子域原子指派 sp、sp²、sp³ 杂化。"
    ]
  },
  "chemistry:3.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.1",
    "titleEn": "Intermolecular and Interparticle Forces",
    "titleZh": "分子间作用力 IMF",
    "concept": "Intermolecular forces (London dispersion, dipole–induced dipole, dipole–dipole, hydrogen bonding, and ion–dipole) are electrostatic attractions between particles that govern macroscopic physical properties such as boiling point, vapor pressure, viscosity, and surface tension.",
    "conceptZh": "分子间作用力（IMF）是分子或离子之间的静电吸引，而非分子内部的共价键；它直接决定物质的沸点、蒸气压、黏度与表面张力，是 AP 化学 Unit 3 乃至全卷 FRQ 最核心的微宏桥梁。",
    "goals": [
      "3.1.A (LO): Explain the relationship between the chemical structures of molecules and the relative strength of their intermolecular forces when the molecules are of the same or different chemical species.",
      "3.1.A.1–3.1.A.2: Relate London dispersion force (LDF) strength to electron-cloud polarizability (total electrons) and molecular contact surface area, and explain dipole–induced dipole interactions.",
      "3.1.A.3–3.1.A.5: Distinguish dipole–dipole interactions, hydrogen bonding (H covalently bonded to N, O, or F), and ion–dipole attractions, and explain their roles in large biomolecules."
    ],
    "terms": [
      [
        "London Dispersion Forces (LDF)",
        "伦敦色散力",
        "Universal attractions present between ALL atoms and molecules caused by temporary instantaneous dipoles inducing dipoles in neighbors; increases with electron-cloud polarizability (more electrons) and greater surface contact area."
      ],
      [
        "Polarizability",
        "极化率 / 电子云变形性",
        "The ease with which a particle's electron cloud can be distorted to form a temporary dipole; larger electron clouds with more electrons are more polarizable, producing stronger LDF."
      ],
      [
        "Dipole–Dipole Interaction",
        "偶极-偶极作用力",
        "Electrostatic attraction between the permanent partial positive (δ⁺) end of one polar molecule and the permanent partial negative (δ⁻) end of a neighboring polar molecule."
      ],
      [
        "Hydrogen Bonding",
        "氢键",
        "An especially strong dipole–dipole intermolecular attraction occurring when H covalently bonded to highly electronegative N, O, or F interacts with a lone pair on an N, O, or F atom of another molecule (or distant segment of a biomolecule)."
      ],
      [
        "Dipole–Induced Dipole",
        "偶极-诱导偶极作用力",
        "Electrostatic attraction occurring when a permanent dipole of a polar molecule distorts the electron cloud of a nearby nonpolar molecule (e.g., H₂O dissolving small amounts of O₂)."
      ],
      [
        "Ion–Dipole Interaction",
        "离子-偶极作用力",
        "Strong electrostatic attraction between a full-charge ion (cation or anion) and the oppositely charged partial pole of a polar solvent molecule (e.g., Na⁺ and Cl⁻ hydrated by H₂O)."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把氢键误当成共价键（Intramolecular vs. Intermolecular）。扣分写法：“Water has a high boiling point because O–H bonds are very strong.” 正确写法：“Water molecules form strong intermolecular hydrogen bonds with each other; boiling overcomes these IMFs, not the covalent O–H bonds.”",
      "⚠️ 易错点 2：认为“只要含氢和氧就有氢键”。例如二甲醚 (CH₃OCH₃) 或丙酮 (CH₃COCH₃) 中，H 均连在 C 上而非 O 上，纯液态时分子间不能自身形成氢键（仅作氢键受体，溶入水时可与 H₂O 形成氢键）。",
      "⚠️ 易错点 3：用“摩尔质量更大 (higher molar mass)”直接当作 LDF 更强的理由。AP 阅卷近年明确要求落脚到“更多电子 → 更大、更易极化的电子云 (more electrons / larger, more polarizable electron cloud)”，绝不可归因于“万有引力/质量更大”。",
      "⚠️ 易错点 4：教条认为“氢键永远强于 LDF”。例如非极性 Br₂ (bp 59 °C) 沸点远高于极性 HCl (bp −85 °C)，非极性 I₂ (bp 184 °C) 甚至高于 H₂O (100 °C)，因为极大电子云的强色散力足以超越小分子的偶极力或氢键。"
    ]
  },
  "chemistry:3.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.2",
    "titleEn": "Properties of Solids",
    "titleZh": "四类固体结构与性质",
    "concept": "The macroscopic melting point, hardness, brittleness, malleability, and electrical conductivity of a solid are directly determined by the type of particles and interparticle bonding (ionic, covalent network, molecular, or metallic).",
    "conceptZh": "固体按微粒与键型分为离子固体、共价网状固体、分子固体与金属固体四大类；理解每类固体的微粒排列与电荷载流子机制，就能从实验数据表瞬间反推物质结构并拿满 AP 论述分。",
    "goals": [
      "3.2.A (LO): Explain the relationship among the macroscopic properties of a substance, the particulate-level structure of the substance, and the interactions between these particles.",
      "3.2.A.1–3.2.A.2: Compare ionic solids (Coulomb's law lattice energy, brittle, conductive only when molten/aqueous) and covalent network solids (3D sp³ diamond/SiO₂ vs. 2D sp² conductive graphite; n-/p-type doped semiconductors).",
      "3.2.A.3–3.2.A.4: Contrast molecular solids (weak IMFs, low mp, insulators) and metallic solids (delocalized electron sea, malleable/conductive; substitutional vs. interstitial alloys)."
    ],
    "terms": [
      [
        "Ionic Solid",
        "离子固体",
        "A 3D crystal lattice of alternating cations and anions held by strong Coulombic attractions; hard, brittle, high melting point, nonconductive as a solid (fixed ions) but conductive when molten or aqueous (mobile ions)."
      ],
      [
        "Covalent Network Solid",
        "共价网状固体",
        "A solid in which atoms are covalently bonded in an extended 2D or 3D network (e.g., diamond, graphite, SiO₂, SiC); very high melting point because melting requires breaking strong covalent bonds."
      ],
      [
        "Molecular Solid",
        "分子固体",
        "A solid composed of discrete neutral molecules held together only by weak IMFs (e.g., I₂, CO₂, H₂O, sucrose); soft, low melting point, nonconductive in both solid and liquid states."
      ],
      [
        "Metallic Solid",
        "金属固体",
        "A lattice of metal cation cores surrounded by a sea of delocalized valence electrons; conducts electricity and heat in solid and liquid states, malleable and ductile."
      ],
      [
        "Substitutional vs. Interstitial Alloy",
        "置换合金与间隙合金",
        "Substitutional alloys replace host metal atoms with atoms of comparable radius (e.g., brass Cu/Zn, preserving malleability); interstitial alloys insert much smaller atoms (e.g., C into Fe for steel) into lattice holes, making the alloy harder and less malleable."
      ],
      [
        "Semiconductor Doping (n-type / p-type)",
        "半导体掺杂（n型/p型）",
        "Adding Group 15 atoms (e.g., P) to Si creates extra mobile negative electrons (n-type); adding Group 13 atoms (e.g., B) creates electron-deficient positive holes (p-type), markedly increasing electrical conductivity."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：声称“熔融 NaCl 导电是因为有自由电子 (free electrons)”。大错！离子固体熔融或溶于水后导电的载流子是可自由移动的离子（mobile Na⁺ and Cl⁻ ions），不是自由电子！",
      "⚠️ 易错点 2：把 SiO₂ 或金刚石归为“分子固体”或说它们具有“极强的分子间作用力”。共价网状固体内部不存在独立小分子，连接原子的是遍布全晶体的共价键，不可说 IMF 强。",
      "⚠️ 易错点 3：混淆置换合金 (substitutional) 与间隙合金 (interstitial)。若两金属原子半径相近（如 Cu 与 Zn 制黄铜），形成置换合金；若客体原子显著更小（如 C 原子进入 Fe 晶格制钢），则填在空隙中形成间隙合金，使材料更硬、延展性下降。",
      "⚠️ 易错点 4：误认为蔗糖（C₁₂H₂₂O₁₁）溶于水能导电。蔗糖是极性分子固体，虽因氢键易溶于水，但溶入水后保持电中性完整分子，不产生离子，因此水溶液不导电。"
    ]
  },
  "chemistry:3.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.3",
    "titleEn": "Solids, Liquids, and Gases",
    "titleZh": "固液气三态微粒模型",
    "concept": "Solids, liquids, and gases differ in the spacing, arrangement, and freedom of motion of their particles, which stem from the balance between particle kinetic energy and interparticle attractions.",
    "conceptZh": "固、液、气三态的本质区别在于微粒间距、排列有序度与运动自由度：固态紧密振动、液态紧密滑移、气态疏远高速运动；所有相变均为物理变化，分子内部共价键始终保持完整。",
    "goals": [
      "3.3.A (LO): Represent the differences between solid, liquid, and gas phases using a particulate-level model.",
      "3.3.A.1: Contrast crystalline solids (regular 3D arrangement) and amorphous solids (disordered arrangement), noting particles remain in close contact and vibrate around fixed positions.",
      "3.3.A.2–3.3.A.3: Explain why liquids remain closely packed yet flow to take a container's shape, whereas gases have large interparticle spacing, high compressibility, and rapid random motion."
    ],
    "terms": [
      [
        "Crystalline Solid",
        "晶体固体",
        "A solid whose particles are arranged in a highly ordered, repeating 3D geometric lattice (e.g., NaCl, ice, quartz), giving sharp melting points."
      ],
      [
        "Amorphous Solid",
        "无定形固体 / 非晶体",
        "A solid whose particles are closely packed without long-range repeating order (e.g., glass, rubber, many plastics), softening over a temperature range."
      ],
      [
        "Liquid Phase",
        "液态",
        "A condensed phase in which particles remain nearly as close together as in a solid (definite volume, nearly incompressible) yet possess enough kinetic energy to constantly slide past one another (indefinite shape)."
      ],
      [
        "Gas Phase",
        "气态",
        "A fluid phase in which particles are separated by large distances relative to their own size, move rapidly in straight lines between elastic collisions, and expand to fill the entire container (indefinite shape and volume)."
      ],
      [
        "Compressibility",
        "可压缩性",
        "The degree to which a substance's volume decreases under applied pressure; negligible in solids and liquids (particles already touch) and high in gases (vast empty space between particles)."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把沸腾水中的气泡画成或说成“H₂ 和 O₂ 气体”或“空气”。沸水气泡内主要是气态 H₂O(g) 分子，沸腾只克服分子间氢键，绝不电解水打断 O–H 共价键！",
      "⚠️ 易错点 2：把液态画成“微粒间距比固态大一倍的悬浮阵列”。液态粒子实际上几乎紧挨着彼此（与固态间距几乎相同），只是失去了固定晶格位置而能够相互滑移。",
      "⚠️ 易错点 3：误认为物质从固态变成气态时，单个分子本身“热胀冷缩变大了”。热膨胀增大的是分子之间的平均间距（interparticle distance），单个原子或分子的尺寸基本不变。"
    ]
  },
  "chemistry:3.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.4",
    "titleEn": "Ideal Gas Law",
    "titleZh": "理想气体状态方程与分压定律",
    "concept": "The macroscopic pressure, volume, temperature, and molar quantity of an ideal gas are quantitatively linked by PV = nRT, and in nonreacting gas mixtures each component exerts an independent partial pressure proportional to its mole fraction.",
    "conceptZh": "理想气体状态方程 PV = nRT 将气体的压强、体积、摩尔数与绝对温度统一在同一公式中；结合道尔顿分压定律（P总 = ΣPi，Pi = Xi·P总），可高效解决气体密度、摩尔质量、双瓶连通及排水集气计算。",
    "goals": [
      "3.4.A (LO): Explain the relationship between the macroscopic properties of a sample of gas or mixture of gases using the ideal gas law.",
      "3.4.A.1: Apply PV = nRT and combined gas law relationships (Boyle, Charles, Gay-Lussac, Avogadro), including molar mass (M = mRT/PV) and gas density (d = PM/RT).",
      "3.4.A.2–3.4.A.3: Use Dalton's Law of Partial Pressures (Ptotal = PA + PB + ..., PA = XA·Ptotal) for gas mixtures, connected rigid flasks, and gases collected over water."
    ],
    "terms": [
      [
        "Ideal Gas Law",
        "理想气体状态方程",
        "PV = nRT, relating pressure (P), volume (V), moles (n), and Kelvin temperature (T) using the gas constant R = 0.08206 L·atm·mol⁻¹·K⁻¹ (or 62.36 L·torr·mol⁻¹·K⁻¹)."
      ],
      [
        "Partial Pressure",
        "分压",
        "The pressure a single gas component in a mixture would exert if it alone occupied the entire container volume at the same temperature."
      ],
      [
        "Dalton's Law of Partial Pressures",
        "道尔顿分压定律",
        "The total pressure of a nonreacting ideal gas mixture equals the sum of the partial pressures of its individual components: Ptotal = P₁ + P₂ + ..., and Pi = Xi·Ptotal."
      ],
      [
        "Mole Fraction (X)",
        "摩尔分数",
        "The unitless ratio of the moles of one component to the total moles of all gas components in the mixture: XA = nA / ntotal (all mole fractions sum to 1)."
      ],
      [
        "Standard Temperature and Pressure (STP)",
        "标准状况 (STP)",
        "Defined on the AP Chemistry Exam as T = 0 °C (273.15 K) and P = 1 atm, where 1.00 mol of any ideal gas occupies 22.4 L."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：直接把摄氏温度 °C 代入 PV = nRT 或 Charles 定律！温度从 25 °C 升到 50 °C 时，体积绝不是翻倍，而是乘以 (323.15 / 298.15) ≈ 1.084 倍。",
      "⚠️ 易错点 2：错用 R = 8.314 代入 atm 与 L 的 PV = nRT。8.314 的单位是 J·mol⁻¹·K⁻¹（适用于 ΔG° = −RT ln K、速率与能量公式），atm 与 L 必须配 R = 0.08206 L·atm·mol⁻¹·K⁻¹！",
      "⚠️ 易错点 3：双瓶连通题把两个初始压强直接相加（如 4.5 atm + 2.0 atm = 6.5 atm）。错误！因为每个气体的体积都膨胀到了 V₁ + V₂，必须按体积加权平均。",
      "⚠️ 易错点 4：排水集气忘记扣除该温度下的水蒸气压 PH₂O，导致算出的气体摩尔数偏大。"
    ]
  },
  "chemistry:3.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.5",
    "titleEn": "Kinetic Molecular Theory",
    "titleZh": "气体分子动理论与麦克斯韦-玻尔兹曼分布",
    "concept": "Kinetic Molecular Theory (KMT) explains macroscopic gas laws from microscopic particle collisions and establishes that the average kinetic energy of gas particles depends solely on Kelvin temperature, while particle speed distributions depend on both temperature and molar mass.",
    "conceptZh": "气体分子动理论（KMT）用微粒碰撞容器壁的频率与撞击力度解释宏观压强，并给出 AP 化学最核心铁律：相同温度下，任何气体的平均动能完全相同，摩尔质量越小，分子平均速率越快。",
    "goals": [
      "3.5.A (LO): Explain the relationship between the motion of particles and the macroscopic properties of gases with the kinetic molecular theory (KMT), particulate models, and graphical representations.",
      "3.5.A.1–3.5.A.2: State the five postulates of KMT and use collision frequency and collision force with container walls to explain Boyle's, Charles's, Gay-Lussac's, and Avogadro's laws.",
      "3.5.A.3–3.5.A.4: Interpret Maxwell–Boltzmann speed distribution curves across different temperatures (same gas) and different molar masses (same temperature), using KE = ½mv²."
    ],
    "terms": [
      [
        "Kinetic Molecular Theory (KMT)",
        "气体分子动理论",
        "A microscopic model assuming ideal gas particles are in constant random straight-line motion, have negligible volume, exert no IMFs on each other, undergo elastic collisions, and have average kinetic energy proportional only to Kelvin temperature."
      ],
      [
        "Average Kinetic Energy (KEavg)",
        "平均动能",
        "A measure of average translational energy of gas particles that depends ONLY on absolute temperature (T in Kelvin); two different gases at the same T always have identical KEavg."
      ],
      [
        "Maxwell–Boltzmann Distribution",
        "麦克斯韦-玻尔兹曼分布",
        "A graphical curve plotting the fraction (or number) of gas molecules against molecular speed; the total area under the curve represents all molecules and remains constant when T changes."
      ],
      [
        "Elastic Collision",
        "弹性碰撞",
        "A collision in which total kinetic energy is conserved (energy may transfer between colliding particles, but none is lost to heat or deformation)."
      ],
      [
        "Root-Mean-Square Speed",
        "方均根速率",
        "A measure of typical molecular speed related to temperature and molar mass via KEavg = ½mv²; at a given temperature, lighter molecules move faster than heavier molecules."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为“麦克斯韦-玻尔兹曼曲线峰值偏右的轻气体平均动能更大”。大错！只要两条曲线处于同一温度（如都在 300 K），它们的平均动能完全相等，轻气体只是以更高的速率弥补更小的质量。",
      "⚠️ 易错点 2：解释恒容升温导致压强增大时，只写了“分子撞击器壁更频繁”，漏写了“每次撞击的力度更大（collide with greater force / momentum）”。AP 阅卷通常要求同时提及频率与力度两方面！",
      "⚠️ 易错点 3：误把恒温压缩（V↓）解释成“分子撞击更有力”。恒温下分子平均速率不变，单次碰撞平均力度不变，压强升高纯粹源于分子运动路程变短、单位面积碰撞频率增加。",
      "⚠️ 易错点 4：认为“分子之间相互碰撞次数增加直接产生气体压强”。气体宏观压强是由气体分子撞击容器壁（collisions with the container walls）产生的，不是分子互撞！"
    ]
  },
  "chemistry:3.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.6",
    "titleEn": "Deviation from Ideal Gas Law",
    "titleZh": "真实气体对理想气体定律的偏离",
    "concept": "Real gases deviate from the ideal gas law at low temperatures and high pressures because gas particles occupy finite volume and exert nonzero intermolecular attractions on one another.",
    "conceptZh": "理想气体定律的两条假设在高压低温下都会失效：分子间的引力会拉低实测压强（PV/nRT < 1），分子自身的有限体积会压缩自由空间并抬高实测压强/体积（PV/nRT > 1）；高温低压下真实气体最接近理想行为。",
    "goals": [
      "3.6.A (LO): Explain the relationship among non-ideal behaviors of gases, interparticle forces, and/or volumes.",
      "3.6.A.1: Explain why real gases behave most ideally at high temperature and low pressure, and deviate most strongly at low temperature and high pressure.",
      "3.6.A.2: Attribute negative deviations (PV/nRT < 1, Preal < Pideal) to intermolecular attractions and positive deviations (PV/nRT > 1, Preal > Pideal or Vreal > Videal) to finite molecular volume."
    ],
    "terms": [
      [
        "Real Gas",
        "真实气体",
        "An actual gas whose particles have nonzero finite volume and experience intermolecular attractions, causing measurable departures from PV = nRT under high pressure or low temperature."
      ],
      [
        "Compressibility Factor (PV/nRT)",
        "压缩因子 (PV/nRT)",
        "The dimensionless ratio PV/(nRT), which equals exactly 1.00 for an ideal gas; values < 1 indicate dominant intermolecular attractions, while values > 1 indicate dominant finite particle volume."
      ],
      [
        "Intermolecular Attraction Deviation",
        "分子间引力偏离",
        "At low T and moderate P, attractive IMFs pull approaching molecules slightly back from container walls, reducing collision force/frequency so Preal < Pideal (PV/nRT < 1)."
      ],
      [
        "Finite Molecular Volume Deviation",
        "分子自身体积偏离",
        "At very high P (small container volume), the physical volume of gas molecules is no longer negligible, reducing available free volume so particles collide with walls more often (Preal > Pideal, PV/nRT > 1)."
      ],
      [
        "Van der Waals Equation",
        "范德华方程",
        "An empirical modification of the ideal gas law, (P + an²/V²)(V − nb) = nRT, where parameter a accounts for intermolecular attractions and parameter b accounts for finite molecular volume."
      ],
      [
        "Polarizability & Real-Gas Deviation",
        "极化率与真实气体偏差",
        "Larger molecules with larger, more polarizable electron clouds have stronger London dispersion forces and larger excluded volumes, causing greater deviation from ideal gas behavior at the same P and T."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：写成“高温使分子间作用力减弱”。AP 阅卷严扣此表述！分子间作用力由分子结构决定，温度不会改变氢键或色散力本身；正确表述是“在高温下，气体分子平均动能远大于 IMF，分子间引力相对变得可忽略”。",
      "⚠️ 易错点 2：把正偏离与负偏离的物理成因张冠李戴。牢记口诀：“引力往回拉 → 压强偏低 (<1)；体积占空间 → 压强偏高 (>1)”。",
      "⚠️ 易错点 3：在比较 CH₄ 与 NH₃ 谁更偏离理想气体时，误以为两者摩尔质量差不多（16 vs. 17 g/mol）所以偏离程度相同。NH₃ 存在强氢键，因此在同温同压下比仅含弱 LDF 的 CH₄ 偏离大得多！"
    ]
  },
  "chemistry:3.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.7",
    "titleEn": "Solutions and Mixtures",
    "titleZh": "溶液浓度与稀释计算",
    "concept": "Solutions are homogeneous mixtures with uniform composition whose concentrations are expressed quantitatively in molarity (M = moles of solute per liter of solution), enabling exact stoichiometry for dilutions and solution mixing.",
    "conceptZh": "溶液是组成宏观均匀的均相混合物（可为液态、气态或固态合金）；AP 化学核心定量工具是物质的量浓度 M = n/V、稀释守恒 M₁V₁ = M₂V₂、混合离子总浓度计算以及容量瓶配液实验误差分析。",
    "goals": [
      "3.7.A (LO): Calculate the number of solute particles, volume, or molarity of solutions.",
      "3.7.A.1: Distinguish homogeneous mixtures (solutions) from heterogeneous mixtures and compute molarity M = nsolute / Vsolution (L).",
      "3.7.A.2–3.7.A.3: Perform dilution calculations (M₁V₁ = M₂V₂), calculate ion concentrations in mixed electrolyte solutions, and evaluate volumetric laboratory preparation errors."
    ],
    "terms": [
      [
        "Solution (Homogeneous Mixture)",
        "溶液（均相混合物）",
        "A mixture with uniform macroscopic composition and variable proportions of components, which can exist in solid (alloys), liquid (aqueous solutions), or gas (air) phases."
      ],
      [
        "Molarity (M)",
        "物质的量浓度（摩尔浓度）",
        "Moles of solute divided by total liters of solution: M = nsolute / Vsolution(L), with units of mol/L (or mol·L⁻¹)."
      ],
      [
        "Dilution",
        "稀释",
        "Adding pure solvent to a stock solution to lower its concentration while keeping total moles of solute strictly conserved: M₁V₁ = M₂V₂."
      ],
      [
        "Volumetric Flask",
        "容量瓶",
        "Precision laboratory glassware calibrated to contain an exact total volume of solution (e.g., 250.0 mL) when the bottom of the meniscus rests on the etched calibration mark."
      ],
      [
        "Strong Electrolyte Dissociation",
        "强电解质完全电离",
        "Soluble ionic compounds (e.g., CaCl₂ → Ca²⁺ + 2 Cl⁻) dissociate completely into constituent ions in water, so individual ion molarities multiply by their stoichiometric subscripts."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把混合溶液的离子浓度直接相加（如 0.20 M NaCl 与 0.30 M CaCl₂ 混合后直接算 [Cl⁻] = 0.20 + 0.60 = 0.80 M）。错误！混合后总体积变大，每种溶液都被对方稀释了，必须用总摩尔数除以总体积！",
      "⚠️ 易错点 2：忘记乘以电解质化学式中的离子角标（如把 0.30 M CaCl₂ 中的 [Cl⁻] 错当成 0.30 M 而非 0.60 M）。",
      "⚠️ 易错点 3：认为“定容前容量瓶内壁有少量蒸馏水会导致最终溶液浓度偏低”。错误！因为最后本来就要加蒸馏水至刻度线，定容前的少量纯水既不改变溶质摩尔数 n，也不改变最终定容体积 V，故对浓度无影响！",
      "⚠️ 易错点 4：用烧杯（beaker）或锥形瓶配制精确浓度溶液。AP 实验题中，精确配制标准溶液必须使用 volumetric flask（容量瓶），精确移取固定母液体积必须使用 volumetric pipet（移液管）。"
    ]
  },
  "chemistry:3.8": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.8",
    "titleEn": "Representations of Solutions",
    "titleZh": "溶液的微观粒子图解",
    "concept": "Particulate representations of solutions visualize the relative concentrations, stoichiometric ion ratios, relative ionic radii, and ion–dipole solvent orientations that govern aqueous electrolyte and nonelectrolyte behavior.",
    "conceptZh": "溶液微粒图是 AP 化学 FRQ 与选择题的常客：画图和识图必须同时精准体现四大要素——水合偶极朝向（O 朝阳离子、H 朝阴离子）、离子化学计量比、多原子离子完整性与相对浓度比例。",
    "goals": [
      "3.8.A (LO): Using particulate models for mixtures, represent interactions between components.",
      "3.8.A.1: Draw and interpret correct ion–dipole hydration orientations of polar H₂O molecules around cations (δ⁻ O facing inward) and anions (δ⁺ H facing inward).",
      "3.8.A.2: Accurately represent stoichiometric ion ratios, intact polyatomic ions, relative ionic sizes, electrolyte vs. nonelectrolyte dissociation, and relative solution concentrations."
    ],
    "terms": [
      [
        "Hydration Shell",
        "水合壳层",
        "A structured layer of polar H₂O molecules surrounding a dissolved ion via ion–dipole attractions, with δ⁻ oxygen atoms oriented toward cations and δ⁺ hydrogen atoms oriented toward anions."
      ],
      [
        "Particulate Representation",
        "微观粒子模型图",
        "A symbolic box drawing illustrating relative particle counts (concentration), ion ratios, molecular connectivity, and spatial orientation of solute and solvent species."
      ],
      [
        "Strong Electrolyte",
        "强电解质",
        "A solute (such as soluble ionic salts NaCl, MgCl₂, KNO₃) that dissociates virtually 100% into separated mobile ions in aqueous solution, yielding high electrical conductivity."
      ],
      [
        "Nonelectrolyte",
        "非电解质",
        "A molecular solute (such as methanol CH₃OH or glucose C₆H₁₂O₆) that dissolves as intact neutral molecules without producing ions, yielding a nonconductive aqueous solution."
      ],
      [
        "Intact Polyatomic Ion",
        "完整多原子离子",
        "A covalently bonded group of atoms carrying a net charge (e.g., NO₃⁻, SO₄²⁻, NH₄⁺) that remains covalently bonded together as a single unit when an ionic salt dissolves in water."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把水分子的氢端（δ⁺）画成朝向阳离子（Na⁺/Mg²⁺），或把氧端（δ⁻）画成朝向阴离子（Cl⁻）。记住异性相吸：δ⁻(O) 吸阳离子(+)，δ⁺(H) 吸阴离子(−)！",
      "⚠️ 易错点 2：画 KNO₃(aq) 或 Na₂SO₄(aq) 时，把多原子离子拆成了游离的 N³⁻、O²⁻ 或 S⁶⁺ 离子。溶解仅克服晶格中的离子键，绝不打断多原子离子内部的强共价键！",
      "⚠️ 易错点 3：在稀释微粒图题中忽略“代表相同体积的微观切片 (identical-volume snapshot)”这一条件，误认为稀释前后同一个小框里粒子数不变。总烧杯里溶质总粒子数不变，但等体积小框内的粒子数（浓度）会成比例减少！"
    ]
  },
  "chemistry:3.9": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.9",
    "titleEn": "Separation of Solutions and Mixtures",
    "titleZh": "色谱分离与蒸馏",
    "concept": "Components of homogeneous liquid mixtures are separated based on differences in their intermolecular interactions—chromatography exploits differential affinity for stationary versus mobile phases, while distillation exploits differences in boiling points and vapor pressures.",
    "conceptZh": "普通滤纸过滤无法分离均相溶液中的溶解组分；AP 化学重点考查两大分离技术：基于极性/IMF 亲和力差异的色谱法（纸层析、薄层、柱层析与 Rf 计算）和基于沸点/蒸气压差异的蒸馏法。",
    "goals": [
      "3.9.A (LO): Explain the relationship between the solubility of ionic and molecular compounds in aqueous and nonaqueous solvents, and the intermolecular interactions between particles (as applied to mixture separation).",
      "3.9.A.1: Predict and interpret paper, thin-layer (TLC), and column chromatography results (including Rf values) by comparing solute IMFs with both stationary and mobile phases.",
      "3.9.A.2: Explain fractional and simple distillation separations in terms of intermolecular forces, vapor pressure, and boiling point."
    ],
    "terms": [
      [
        "Chromatography",
        "色谱法 / 层析法",
        "A separation technique in which a mixture is carried by a moving mobile phase across a fixed stationary phase; components separate based on their relative IMF affinities for the two phases."
      ],
      [
        "Stationary Phase vs. Mobile Phase",
        "固定相与流动相",
        "The stationary phase stays fixed (e.g., polar cellulose paper or silica gel SiO₂); the mobile phase (eluent/solvent) flows over it carrying solutes at speeds determined by relative polarity/IMF attraction."
      ],
      [
        "Retention Factor (Rf)",
        "比移值 (Rf)",
        "The unitless ratio of the distance traveled by a solute spot to the distance traveled by the solvent front, both measured from the origin baseline: Rf = dsolute / dsolvent front (0 ≤ Rf ≤ 1)."
      ],
      [
        "Distillation",
        "蒸馏",
        "A separation technique for miscible liquids with different boiling points; the component with weaker IMFs has higher vapor pressure and lower boiling point, so it vaporizes and condenses FIRST."
      ],
      [
        "Filtration (Limitation)",
        "过滤（适用边界）",
        "A physical method that separates an insoluble solid precipitate from a liquid; it CANNOT separate dissolved ions or miscible liquids in a homogeneous solution because all dissolved particles pass right through filter paper pores."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：死背“极性越大的物质 Rf 越小”，不看题干给的固定相和流动相极性！如果题目用的是非极性固定相 + 极性水相流动相，极性最强的物质反而跑得最远、Rf 最大！",
      "⚠️ 易错点 2：把过滤（filtration）当成可以分离食盐水或酒精水溶液的方法。过滤只能拦截肉眼可见或悬浊液中的不溶固体颗粒，溶解的离子或互溶液体分子极小，会毫无阻挡地穿过普通滤纸。",
      "⚠️ 易错点 3：认为 Rf 值取决于滤纸长度或展开时间。只要固定相、流动相溶剂和温度不变，同一纯物质的 Rf 值是一个常数——展开时间加倍，溶质和溶剂前沿距离同比例翻倍，比值 Rf 保持不变！",
      "⚠️ 易错点 4：点样线浸没在展开剂液面以下。若溶剂液面高于点样线，样品斑点会直接溶解扩散到展开缸底部的溶剂中，无法沿纸向上展开分离。"
    ]
  },
  "chemistry:3.10": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.10",
    "titleEn": "Solubility",
    "titleZh": "溶解度与“相似相溶”原理",
    "concept": "Substances with similar intermolecular interactions tend to be miscible or soluble in one another because forming solute–solvent attractions must energetically compensate for overcoming solute–solute and solvent–solvent attractions.",
    "conceptZh": "溶解与否绝不只是背一句“相似相溶（like dissolves like）”，AP 化学要求从三类作用力平衡（打破溶质-溶质、打破溶剂-溶剂、形成溶质-溶剂新 IMF）定量/定性剖析极性、氢键、非极性长链与两亲分子的溶解规律。",
    "goals": [
      "3.10.A (LO): Explain the relationship between the solubility of ionic and molecular compounds in aqueous and nonaqueous solvents, and the intermolecular interactions between particles.",
      "3.10.A.1: Analyze solubility by comparing the strength of solute–solute, solvent–solvent, and newly formed solute–solvent interactions (ion–dipole, H-bonding, dipole–dipole, LDF).",
      "3.10.A.2: Predict relative water vs. nonpolar-solvent solubilities for homologous series (e.g., short- vs. long-chain alcohols) and biomolecules (e.g., water-soluble vs. fat-soluble vitamins)."
    ],
    "terms": [
      [
        "Miscible vs. Immiscible",
        "互溶与不互溶",
        "Two liquids are miscible if they mix uniformly in all proportions to form a single homogeneous phase (e.g., ethanol and water); immiscible liquids separate into distinct layers (e.g., hexane and water)."
      ],
      [
        "Hydrophilic vs. Hydrophobic",
        "亲水与疏水",
        "Hydrophilic polar/H-bonding groups (e.g., –OH, –NH₂, –COOH) interact favorably with water; hydrophobic nonpolar hydrocarbon chains disrupt water's H-bond network without forming compensating strong attractions."
      ],
      [
        "Three-Step Energetic Balance",
        "溶解三步作用力平衡",
        "Dissolution is favored when newly formed solute–solvent attractions are comparable to or stronger than the solute–solute and solvent–solvent attractions that must be overcome."
      ],
      [
        "Amphipathic Molecule",
        "两亲分子",
        "A molecule possessing both a polar/hydrophilic region and a nonpolar/hydrophobic hydrocarbon tail (e.g., long-chain alcohols, soaps); solubility in water decreases sharply as the nonpolar tail lengthens."
      ],
      [
        "Ion–Dipole Hydration",
        "离子–偶极水合作用",
        "The electrostatic attraction between dissolved ions and the partial charges of polar water molecules; strong ion–dipole attractions enable many ionic solids to dissolve in water."
      ],
      [
        "Like Dissolves Like",
        "相似相溶原则",
        "A qualitative solubility rule reflecting IMF compatibility: polar and H-bonding solutes dissolve readily in polar solvents, whereas nonpolar solutes dissolve in nonpolar solvents via London dispersion forces."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：在 AP FRQ 中只写“like dissolves like”企图拿分。College Board 评分标准明确规定：只写该口号给 0 分！必须具体说明溶质和溶剂各自的 IMF 类型以及新形成的溶质-溶剂 IMF 是否足以克服原有作用力。",
      "⚠️ 易错点 2：误认为“非极性分子与水相互排斥 (repel each other)”。实际上所有中性分子之间都存在吸引性的 LDF（水与非极性分子间还有偶极-诱导偶极吸引），不溶是因为水分子之间的氢键强得多，水分子更倾向于抱团维持氢键网络。",
      "⚠️ 易错点 3：看到分子含一个 –OH 基团就断定它一定易溶于水。例如 1-辛醇（C₈H₁₇OH）虽然含 –OH，但 8 碳疏水长链占绝对主导，因此在水中几乎不溶！"
    ]
  },
  "chemistry:3.11": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.11",
    "titleEn": "Spectroscopy and the Electromagnetic Spectrum",
    "titleZh": "电磁波谱与分子跃迁",
    "concept": "Differences in absorption or emission of photons across regions of the electromagnetic spectrum correspond to distinct quantized molecular and atomic transitions: microwave radiation excites rotations, infrared excites bond vibrations, and ultraviolet–visible excites electronic transitions.",
    "conceptZh": "电磁波谱不同波段的光子能量各不相同，因此精准对应不同层级的量子化跃迁：微波激发分子转动，红外（IR）激发共价键振动，紫外-可见光（UV-Vis）激发价电子能级跃迁——这是 AP 化学 3.11 必拿满分的送分核心！",
    "goals": [
      "3.11.A (LO): Explain the relationship between a region of the electromagnetic spectrum and the types of molecular or electronic transitions associated with that region.",
      "3.11.A.1: Associate microwave radiation with molecular rotational transitions, infrared (IR) radiation with molecular vibrational transitions (stretching/bending), and UV–Visible radiation with electronic transitions.",
      "3.11.A.2: Order electromagnetic regions by relative photon energy, frequency, and wavelength (Microwave < IR < Visible < UV in energy/frequency; reverse order in wavelength)."
    ],
    "terms": [
      [
        "Microwave Spectroscopy",
        "微波光谱",
        "Uses lower-energy, longer-wavelength microwave photons to excite transitions between quantized molecular ROTATIONAL energy levels (e.g., rotating polar H₂O molecules)."
      ],
      [
        "Infrared (IR) Spectroscopy",
        "红外光谱 (IR)",
        "Uses intermediate-energy IR photons to excite transitions between quantized molecular VIBRATIONAL energy levels (stretching and bending of covalent bonds), identifying functional groups."
      ],
      [
        "UV–Visible (UV-Vis) Spectroscopy",
        "紫外-可见光谱 (UV-Vis)",
        "Uses higher-energy, shorter-wavelength UV or visible photons to promote valence electrons to higher electronic energy levels (electronic transitions)."
      ],
      [
        "Quantized Energy Levels",
        "量子化能级",
        "Discrete allowed energy states for rotation, vibration, and electronic configurations; a molecule absorbs a photon only when its energy E = hν matches the gap ΔE between two allowed states."
      ],
      [
        "Electromagnetic Spectrum",
        "电磁波谱",
        "The full continuum of electromagnetic radiation ordered by frequency/energy (Radio < Microwave < IR < Visible Red→Violet < UV < X-ray < Gamma) and inversely by wavelength."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把波长排序当成能量排序！学生知道“电子跃迁能量最高”，结果看到问“longest wavelength”时顺手选了 UV-Vis！记住 λ 与 E 成反比：能量最高（UV-Vis）→ 波长最短；能量最低（Microwave）→ 波长最长！",
      "⚠️ 易错点 2：把红外（IR）振动和微波（Microwave）转动搞反。联想生活记忆：微波炉（Microwave）靠极性水分子高速转动摩擦生热 → Microwave = Rotation；红外线（IR）感应化学键伸缩振动 → IR = Vibration。",
      "⚠️ 易错点 3：误认为红外光或微波能够打断共价键。共价键能通常在 150–1000 kJ/mol（对应高能 UV 或蓝紫光区），IR 与微波光子能量远低于断键阈值。"
    ]
  },
  "chemistry:3.12": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.12",
    "titleEn": "Properties of Photons",
    "titleZh": "光子能量与波长频率换算",
    "concept": "Electromagnetic radiation is quantized into discrete photons whose energy is directly proportional to frequency (E = hν) and inversely proportional to wavelength (E = hc/λ), governing atomic spectra and threshold energies for bond cleavage.",
    "conceptZh": "电磁辐射以一份份独立的光子（photon）形式传递能量，核心方程 c = λν 与 E = hν = hc/λ 直接把波长、频率、单光子能量与化学键能（kJ/mol）串成一条必考计算链；同时牢记光强只改变光子个数，绝不改变单光子能量！",
    "goals": [
      "3.12.A (LO): Explain the properties of an absorbed or emitted photon in relationship to an electronic transition in an atom or molecule.",
      "3.12.A.1: Calculate wavelength, frequency, and energy per photon using c = λν and E = hν = hc/λ with AP Chemistry Equation Sheet constants.",
      "3.12.A.2: Convert between energy per photon (J) and molar energy (kJ/mol) using Avogadro's number (NA) to determine the minimum frequency or maximum wavelength needed to break a chemical bond."
    ],
    "terms": [
      [
        "Photon",
        "光子",
        "A single quantized packet of electromagnetic energy whose energy is given by E = hν = hc/λ."
      ],
      [
        "Wavelength (λ) & Frequency (ν)",
        "波长与频率",
        "Wavelength (m or nm) is the distance between consecutive wave crests; frequency (s⁻¹ or Hz) is the number of wave cycles passing a point per second, linked by c = λν."
      ],
      [
        "Planck's Constant (h)",
        "普朗克常数 (h)",
        "Fundamental proportionality constant on the AP Equation Sheet: h = 6.626 × 10⁻³⁴ J·s."
      ],
      [
        "Threshold Wavelength (λmax)",
        "阈值最大波长",
        "The LONGEST wavelength (lowest photon energy) capable of breaking a specific bond or exciting a specific transition; any wavelength shorter than λmax succeeds, while any wavelength longer fails."
      ],
      [
        "Intensity vs. Photon Energy",
        "光强与单光子能量",
        "Increasing light intensity at fixed wavelength increases the NUMBER of photons arriving per second, NOT the energy of each individual photon."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：忘记把 nm 换算为 m（漏乘 10⁻⁹）！这是光子计算第一大丢分点——若忘记换算，算出的能量会差 9 个数量级（10⁻²⁸ J 而非 10⁻¹⁹ J）。",
      "⚠️ 易错点 2：忘记除以 NA 或忘记把 kJ 换算成 J，直接把 242 kJ/mol 当成单光子焦耳数代入 λ = hc/E，算出荒谬的波长！",
      "⚠️ 易错点 3：误认为“把红光亮度调成三倍，红光光子能量就变三倍从而能打断化学键”。光强（intensity）提高三倍只代表每秒发射的光子数量变为三倍，每个红光光子的能量 E = hc/λ 纹丝不动！",
      "⚠️ 易错点 4：把“最小能量（minimum energy）”错配成“最小波长（minimum wavelength）”。因为 E 与 λ 反比，断键所需的最小能量对应的是最大波长（maximum wavelength）！"
    ]
  },
  "chemistry:3.13": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 3 · Topic 3.13",
    "titleEn": "Beer-Lambert Law",
    "titleZh": "比尔-朗伯定律与分光光度法",
    "concept": "The Beer–Lambert Law (A = εbc) establishes a direct linear relationship between the absorbance of a colored solution and the molar concentration of the absorbing species, enabling quantitative spectrophotometric analysis and rigorous laboratory error diagnosis.",
    "conceptZh": "比尔-朗伯定律 A = εbc 是 AP 化学定量实验的皇冠考点：涵盖最大吸收波长 λmax 选择、标准校准曲线（过原点直线斜率 = εb）求未知液浓度，以及比色皿残留水滴、指纹污渍等高频实验误差分析！",
    "goals": [
      "3.13.A (LO): Explain the amount of light absorbed by a solution of molecules or ions in relationship to the concentration, path length, and molar absorptivity.",
      "3.13.A.1: Apply A = εbc to construct and interpret Beer–Lambert calibration curves (slope = εb) to determine unknown molar concentrations.",
      "3.13.A.2: Select the optimal analytical wavelength (λmax) from an absorption spectrum and predict how experimental errors (residual water, fingerprints, path-length changes) shift measured absorbance and calculated concentration."
    ],
    "terms": [
      [
        "Beer–Lambert Law",
        "比尔-朗伯定律",
        "A = εbc, relating unitless absorbance (A) to molar absorptivity (ε, M⁻¹·cm⁻¹), cuvette path length (b, cm), and molar concentration (c, M) at a fixed wavelength."
      ],
      [
        "Absorbance (A)",
        "吸光度",
        "A dimensionless measure of the amount of incident light absorbed by a sample at a specific wavelength; directly proportional to concentration in dilute solutions."
      ],
      [
        "Molar Absorptivity (ε)",
        "摩尔吸光系数",
        "An intrinsic constant (units M⁻¹·cm⁻¹) measuring how strongly a specific chemical species absorbs light at a specific wavelength λ."
      ],
      [
        "Optimal Wavelength (λmax)",
        "最大吸收波长 (λmax)",
        "The wavelength at which the target absorbing solute exhibits maximum absorbance (largest ε) while any interfering species absorbs minimally, maximizing sensitivity and minimizing relative error."
      ],
      [
        "Calibration Curve",
        "标准校准曲线",
        "A linear plot of absorbance (y-axis) versus known concentrations (x-axis) of standard solutions passing through (0, 0), whose slope equals εb and allows reading off unknown concentrations."
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把指纹/污渍误差判成“吸光度偏低”。错！分光光度计无法分辨光是“被溶质吸收”还是“被指纹挡住/散射”，只要到达检测器的透射光减少，仪器就报出偏高的吸光度 A，进而导致算出的浓度 c 偏高！",
      "⚠️ 易错点 2：认为“用蒸馏水润洗比色皿后直接倒入未知液”最干净无误差。大错！内壁残留的蒸馏水会稀释未知液，导致 A 和算出的 c 偏低！正确做法是用待测未知液润洗比色皿（或彻底烘干）。",
      "⚠️ 易错点 3：在波长选择时误选与溶液外观颜色相同的波长。蓝色 Cu²⁺ 溶液看上去是蓝色是因为它透射蓝光、几乎不吸收蓝光（A 极低），应当选择它强烈吸收的互补色波长（橙红光 ~635 nm）！"
    ]
  },
  "chemistry:4.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.1",
    "titleEn": "Introduction for Reactions",
    "titleZh": "化学反应的基本证据",
    "concept": "Chemical reactions rearrange atoms by breaking and forming chemical bonds to produce new substances, evidenced macroscopically by gas evolution, precipitate formation, intrinsic color change, or energy transfer while conserving total mass and atom counts.",
    "conceptZh": "化学反应的本质是化学键的断裂与重组，从而生成组成和性质全新的物质。宏观上可通过气体逸出、沉淀生成、本质变色以及吸放热或发光来识别化学变化，但必须严格区分“稀释变浅、沸腾冒泡”等物理假象，并始终坚守质量与原子守恒定律。",
    "goals": [
      "4.1.A.1 Identify macroscopic evidence of chemical changes—including production of heat or light, gas evolution, precipitate formation, and color change—and distinguish them from physical changes.",
      "4.1.A.2 Connect observable macroscopic changes to particulate-level rearrangement of atoms via breaking and forming intramolecular bonds.",
      "4.1.A.3 Apply the Law of Conservation of Mass to open and closed reaction systems to explain apparent mass changes when gases enter or escape."
    ],
    "terms": [
      [
        "Chemical Change (Reaction)",
        "化学变化（化学反应）",
        "A process in which reactants undergo bond breaking and bond formation to produce one or more new substances with different chemical compositions and properties.（反应物经历化学键断裂与新键形成、生成组成与性质不同的新物质的过程。）"
      ],
      [
        "Physical Change",
        "物理变化",
        "A process that alters physical properties or phase without changing the chemical identity or molecular formula of the substance, such as boiling, melting, grinding, or diluting.（仅改变物质状态、形态或浓度而不改变其化学组成与分子身份的变化。）"
      ],
      [
        "Precipitate",
        "沉淀",
        "An insoluble ionic solid that separates out from solution when two aqueous solutions are mixed, providing direct macroscopic evidence of a chemical reaction.（两种澄清溶液混合后析出的难溶固体，是化学反应的直接宏观证据。）"
      ],
      [
        "Gas Evolution (Effervescence)",
        "气体逸出（泡腾）",
        "Formation of gas bubbles from a chemical reaction (such as CO₂ from carbonate + acid or H₂ from metal + acid), distinct from physical boiling or degassing dissolved air.（化学反应生成新气体所产生的气泡，须与物理沸腾或溶解气体脱气严格区分。）"
      ],
      [
        "Law of Conservation of Mass",
        "质量守恒定律",
        "In any chemical reaction, atoms are neither created nor destroyed, so the total mass of all reactants equals the total mass of all products in a closed system.（化学反应中原子既不凭空产生也不凭空消失，封闭体系内反应物总质量恒等于生成物总质量。）"
      ],
      [
        "Endothermic / Exothermic Evidence",
        "吸热/放热现象证据",
        "A spontaneous temperature decrease (energy absorbed from surroundings) or temperature increase/light emission (energy released to surroundings) accompanying bond rearrangement.（伴随化学键重组发生的体系温度自发下降（吸热）或升温/发光（放热）现象。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“沸腾冒泡”或“打开汽水冒泡”误当成化学反应产气。正确认识：沸腾是 H₂O(l) → H₂O(g) 的相变，汽水冒泡是溶解的 CO₂(aq) 脱气，均未断裂或形成新共价键。",
      "⚠️ 易错点 2：把“蓝色溶液加水变浅蓝”误判为化学变色。正确认识：稀释只改变有色离子的浓度（比尔定律吸光度降低），并未改变发色物种的化学身份；只有产生全新吸收光谱（如无色+无色→黄色，或蓝→红褐）才是化学变色证据。",
      "⚠️ 易错点 3：认为敞口烧杯称量变轻意味着“质量不守恒”。正确认识：质量守恒定律对整个反应系统（包含逸出的气体）始终成立，漏称气体是开放容器导致的测量边界问题。"
    ]
  },
  "chemistry:4.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.2",
    "titleEn": "Net Ionic Equations",
    "titleZh": "净离子方程式与旁观离子",
    "concept": "Net ionic equations isolate the chemical species that directly undergo bond or phase changes in aqueous solution by dissociating only strong soluble electrolytes and canceling unchanged spectator ions while conserving both atoms and net charge.",
    "conceptZh": "净离子方程式是 AP 化学全卷最核心的反应表达语言。只需将强酸、强碱和可溶盐拆分为水合离子，严禁拆分沉淀 (s)、纯液体 (l)、气体 (g) 以及弱酸/弱碱，消去左右完全相同的旁观离子后，务必同时核查原子数与净电荷双守恒。",
    "goals": [
      "4.2.A.1 Write balanced molecular, complete ionic, and net ionic equations for precipitation, acid-base, gas-forming, and redox reactions in aqueous solution.",
      "4.2.A.2 Apply the AP Chemistry solubility rule (all Na⁺, K⁺, NH₄⁺, and NO₃⁻ salts are soluble) to identify soluble electrolytes versus insoluble precipitates.",
      "4.2.A.3 Identify spectator ions and verify both atom balance and net electric charge balance in every net ionic equation."
    ],
    "terms": [
      [
        "Molecular Equation",
        "分子方程式",
        "A balanced chemical equation showing all reactants and products as intact neutral formula units with physical state labels (s), (l), (g), or (aq).（以完整电中性化学式及物态标注写出反应物与生成物的配平方程式。）"
      ],
      [
        "Complete Ionic Equation",
        "完全离子方程式",
        "An equation in which all strong soluble electrolytes—soluble ionic salts, strong acids, and strong soluble bases—are written as separated aqueous ions.（将所有强电解质（可溶盐、强酸、强碱）拆写成自由水合离子形式的方程式。）"
      ],
      [
        "Net Ionic Equation",
        "净离子方程式",
        "The simplified ionic equation remaining after canceling all spectator ions, showing only the species that actually react to form a precipitate, weak electrolyte, liquid, gas, or redox product.（消去旁观离子后仅保留真正参与化学变化物种的最简配平离子方程式。）"
      ],
      [
        "Spectator Ions",
        "旁观离子",
        "Ions that appear identically in the aqueous phase on both the reactant and product sides of a complete ionic equation and do not participate in the chemical change.（在完全离子方程式左右两侧以完全相同的液态离子形态出现、未发生化学变化的离子。）"
      ],
      [
        "SNAP Solubility Rule",
        "SNAP 必溶盐规则",
        "The mandatory AP Chemistry CED solubility rule stating that all salts containing sodium (Na⁺), potassium (K⁺), ammonium (NH₄⁺), or nitrate (NO₃⁻) ions are soluble in water.（AP 考纲唯一要求强制记忆的溶解性规律：含 Na⁺、K⁺、NH₄⁺、NO₃⁻ 的盐在水中一律可溶。）"
      ],
      [
        "Strong vs. Weak Electrolytes",
        "强电解质与弱电解质",
        "Strong electrolytes (soluble salts, 6 strong acids HCl/HBr/HI/HNO₃/H₂SO₄/HClO₄, Group 1 & Ca/Sr/Ba hydroxides) ionize completely and ARE split; weak acids/bases (e.g., HF, CH₃COOH, NH₃) ionize only slightly and stay intact.（强电解质完全电离须拆分；弱酸弱碱电离微弱，在离子方程式中严禁拆分。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把弱酸（HF、CH₃COOH、HCN、HNO₂）拆成 H⁺(aq) + A⁻(aq)。正确写法：弱酸在净离子方程式中必须写成完整分子形式，如 HF(aq) + OH⁻(aq) → F⁻(aq) + H₂O(l)。",
      "⚠️ 易错点 2：拆分多原子离子下标时漏改系数或错拆共价键。正确写法：1 mol Pb(NO₃)₂(aq) 拆为 Pb²⁺(aq) + 2 NO₃⁻(aq)，绝不可把 NO₃⁻ 拆成 N 和 O，也不可写成 (NO₃)₂²⁻。",
      "⚠️ 易错点 3：在 FRQ 中保留旁观离子或漏写离子电荷符号。正确写法：AP 阅卷规定净离子方程式中若残留旁观离子（如 Na⁺、NO₃⁻）或漏写电荷（如把 Fe³⁺ 写成 Fe）直接扣分。"
    ]
  },
  "chemistry:4.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.3",
    "titleEn": "Representations of Reactions",
    "titleZh": "化学反应的微观微粒图解",
    "concept": "Particulate-level diagrams model chemical reactions by conserving exact atom counts and net ionic charge from reactant to product containers while accurately illustrating stoichiometric ratios, limiting and excess species, and physical phases.",
    "conceptZh": "微粒图是 AP 化学连通“宏观现象—符号方程—微观粒子”三重表征的必考题型。读图与作图时必须紧扣四条铁律：各元素原子总数严格守恒、限量反应物归零且过量反应物原样保留、离子溶液保持整体电中性、沉淀与自由离子在空间分布上泾渭分明。",
    "goals": [
      "4.3.A.1 Interpret and construct particulate-level models of gas-phase and aqueous chemical reactions consistent with balanced chemical equations.",
      "4.3.A.2 Verify exact atom conservation, limiting-reactant depletion, and excess-reactant retention across before-and-after particulate containers.",
      "4.3.A.3 Represent ionic precipitation and acid-base reactions at the particulate scale with correct ion-charge neutrality, spectator ions, and solid crystal lattices."
    ],
    "terms": [
      [
        "Particulate Model",
        "微粒模型（粒子图）",
        "A visual representation using distinct symbols (colored spheres or shapes) to show individual atoms, molecules, or ions before and after a chemical or physical change.（用不同大小/颜色的球体代表原子、分子或离子，直观呈现反应前后微观组成的图示。）"
      ],
      [
        "Atom Conservation",
        "原子守恒核验",
        "The requirement that the total number of atoms of each individual element in the product container equals the exact number in the reactant container.（反应前后容器中每一种元素的原子总数必须精确相等的基本准则。）"
      ],
      [
        "Excess Reactant Representation",
        "过量反应物表征",
        "Unreacted reactant particles that remain intact and unchanged alongside product particles in the post-reaction particulate box.（反应完成后未消耗完的过量反应物微粒，必须以原有分子/离子形态保留在产物容器中。）"
      ],
      [
        "Charge Neutrality (Electroneutrality)",
        "溶液电中性原则",
        "In any aqueous ionic particulate diagram, the sum of all positive cation charges must equal the sum of all negative anion charges both before and after precipitation.（任何水合离子微粒图中，反应前后溶液中正离子总电荷必须严格等于负离子总电荷。）"
      ],
      [
        "Solid Lattice vs. Hydrated Ions",
        "固体晶格与水合离子区分",
        "Insoluble precipitates are drawn as tightly packed repeating arrays at the bottom of the container, whereas soluble spectator and excess ions float separately throughout the solution.（难溶沉淀画在容器底部紧密排列的晶格团块，可溶旁观离子与过量离子则均匀分散于溶液中。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：忘记在产物盒里画过量反应物或旁观离子。正确做法：微粒图展示的是容器内“所有真实存在的物质”，未反应的过量分子和旁观离子必须全部保留，否则立刻违背原子守恒与电中性。",
      "⚠️ 易错点 2：把多价离子沉淀比例画成 1:1。正确做法：如 Pb²⁺ + 2 I⁻ → PbI₂(s)，消耗 1 个 Pb²⁺ 必须同时消耗 2 个 I⁻，剩余离子数务必重新核算净电荷。",
      "⚠️ 易错点 3：将过量双原子气体（如 O₂、N₂、Cl₂）画成孤立的单个原子。正确做法：未参与反应的过量分子保持其原有的双原子成键结构。"
    ]
  },
  "chemistry:4.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.4",
    "titleEn": "Physical and Chemical Changes",
    "titleZh": "物理变化与化学变化的分子键辨析",
    "concept": "Physical processes alter intermolecular interactions without changing molecular identity, whereas chemical processes break and/or form intramolecular chemical bonds to produce new substances; ionic salt dissolution exhibits characteristics of both.",
    "conceptZh": "在 AP 化学中，物理变化与化学变化的根本分水岭位于微粒尺度：物理变化（沸腾、熔化、蒸馏、层析）仅克服或形成分子间作用力（IMFs），分子内部共价键完好无损；化学变化（电解、燃烧、中和、热分解）则伴随分子内化学键的断裂与重组。AP 考纲特别指出：离子盐溶解（如 NaCl 溶于水）因同时涉及离子键断裂与物理蒸发可逆，兼具物理与化学双重特征。",
    "goals": [
      "4.4.A.1 Differentiate physical processes from chemical processes by comparing changes in intermolecular forces (IMFs) versus intramolecular chemical bonds.",
      "4.4.A.2 Explain why phase changes and mixture separations (distillation, filtration, chromatography) are physical processes that leave covalent bonds intact.",
      "4.4.A.3 Evaluate borderline processes such as ionic salt dissolution, explaining why breaking ionic bonds and forming ion-dipole interactions exhibits both chemical and physical aspects."
    ],
    "terms": [
      [
        "Intermolecular Forces (IMFs)",
        "分子间作用力",
        "Electrostatic attractions between separate molecules (London dispersion, dipole-dipole, hydrogen bonding) that are overcome or formed during physical phase changes and separations.（独立分子之间的静电引力，包括色散力、偶极-偶极力与氢键，物理相变与分离仅改变此类作用力。）"
      ],
      [
        "Intramolecular Chemical Bonds",
        "分子内化学键",
        "Strong attractive forces holding atoms or ions together within a substance (covalent, ionic, or metallic bonds) whose breaking and reformation define chemical reactions.（维系物质内部原子或离子的强作用力（共价键、离子键、金属键），其断裂与重组是化学反应的本质。）"
      ],
      [
        "Phase Change (Boiling / Sublimation)",
        "相变（沸腾/升华）",
        "A physical transition between solid, liquid, and gas states that overcomes intermolecular forces while keeping all intramolecular covalent bonds completely intact.（固、液、气三态间的物理转变，仅克服分子间作用力，分子内共价键毫发无损。）"
      ],
      [
        "Physical Mixture Separation",
        "混合物的物理分离",
        "Techniques such as distillation (boiling point/IMF differences), paper chromatography (polarity/IMF affinity), and filtration (particle size) that separate components without chemical change.（利用沸点、极性或粒径差异分离混合物的蒸馏、层析、过滤技术，均不发生化学变化。）"
      ],
      [
        "Ionic Salt Dissolution (Borderline Case)",
        "离子盐溶解（边界过程）",
        "Dissolving an ionic solid like NaCl(s) in water breaks ionic bonds and forms ion-dipole interactions (chemical character) yet is readily reversed by evaporation to recover identical NaCl(s) (physical character).（NaCl 等离子盐溶于水时断裂离子键并形成离子-偶极作用（具化学特征），但蒸发水分即可复原原盐（具物理特征），属 AP 考纲特注的双重边界过程。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“intermolecular（分子间）”误写成“intramolecular（分子内）”。正确表述：水沸腾克服的是 intermolecular hydrogen bonds，而不是 intramolecular O–H covalent bonds，拼错前缀直接零分。",
      "⚠️ 易错点 2：看到加热产生气泡就以为共价键断了。正确认识：干冰升华 CO₂(s) → CO₂(g) 仅克服分子间伦敦色散力，C=O 双键毫发无损；只有热分解（如 CaCO₃ → CaO + CO₂）才断裂化学键。",
      "⚠️ 易错点 3：在 AP 考题中绝对化地宣称“NaCl 溶解纯属物理变化、不断裂任何化学键”。正确认识：NaCl(s) 晶格由离子键维系，溶解确实断裂了离子键并形成了离子-偶极作用，必须按 CED 4.4.A.2 的严谨微粒视角作答。"
    ]
  },
  "chemistry:4.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.5",
    "titleEn": "Stoichiometry",
    "titleZh": "化学计量、限量反应物与产率",
    "concept": "Balanced chemical equations provide exact molar ratios linking reactant consumption, limiting-reactant identification, excess-reactant leftovers, theoretical yield, and percent yield across solids, solutions, and gases.",
    "conceptZh": "化学计量（Stoichiometry）是 AP 化学的定量引擎，一切计算的核心枢纽都是“摩尔（mol）”。无论题干给出固体质量、溶液体积与浓度还是气体压强体积，必须第一时间统一换算为摩尔数，利用“n ÷ 系数”锁定量反应物，再用 BCA 表精准追踪理论产率、过量反应物剩余质量及混合后的最终离子浓度。",
    "goals": [
      "4.5.A.1 Perform multi-step stoichiometric conversions linking mass, solution molarity, gas volume, and particle count through balanced mole ratios.",
      "4.5.A.2 Identify the limiting reactant and calculate theoretical yield, mass of excess reactant remaining, and final molarity of excess ions after mixing solutions.",
      "4.5.A.3 Calculate percent yield and diagnose experimental causes of yields below 100% (incomplete reaction, product loss) versus above 100% (wet or impure precipitate)."
    ],
    "terms": [
      [
        "Mole Ratio",
        "摩尔比（化学计量比）",
        "The ratio of stoichiometric coefficients from a balanced chemical equation used to convert moles of one substance into moles of another.（由配平化学方程式系数给出的比值，是连接不同物质摩尔数的唯一合法桥梁。）"
      ],
      [
        "Limiting Reactant (LR)",
        "限量反应物",
        "The reactant that is completely consumed first (smallest value of initial moles divided by its coefficient), thereby capping the maximum theoretical yield of product.（率先耗尽的反应物，对应“初始摩尔数 ÷ 系数”最小者，唯一决定产物的理论最大产量。）"
      ],
      [
        "Excess Reactant",
        "过量反应物",
        "Any reactant present in greater stoichiometric amount than required to react completely with the limiting reactant, leaving unreacted moles behind after completion.（摩尔量超过与限量反应物完全反应所需比例的反应物，反应结束后仍有剩余。）"
      ],
      [
        "BCA Table (Before-Change-After)",
        "BCA 反应前后摩尔表",
        "A mole-accounting table tracking initial moles (Before), stoichiometric changes (−νx / +νx), and final moles (After) for completion reactions.（专用于完全反应的摩尔核算表，严格以摩尔而非浓度填入，可一次性算出产物量与过量剩余量。）"
      ],
      [
        "Theoretical Yield",
        "理论产量",
        "The maximum amount of product that can be produced from the given limiting reactant assuming 100% completion and zero experimental loss.（假设反应 100% 完成且无任何操作损耗时，由限量反应物算出的最大可能产物量。）"
      ],
      [
        "Percent Yield",
        "百分产率",
        "The ratio of experimentally isolated actual yield to calculated theoretical yield multiplied by 100%; values > 100% point to retained moisture or coprecipitated impurities.（实际产量与理论产量的百分比；低于 100% 源于损耗/副反应/反应不全，高于 100% 必源于沉淀未烘干或混入杂质。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：直接比较初始质量（克数）判定限量反应物。正确做法：必须先除以摩尔质量换算为摩尔数，再除以方程式系数比较 n/coeff。",
      "⚠️ 易错点 2：求两种溶液混合后过量离子浓度时，忘记将分母换成混合总体积 V₁ + V₂。正确做法：哪怕发生沉淀，液体总体积仍近似等于 V₁ + V₂，必须用剩余摩尔数除以总体积。",
      "⚠️ 易错点 3：忽略化学式下标（如认为 0.100 M CaCl₂ 中 [Cl⁻] = 0.100 M）。正确做法：1 mol CaCl₂ 电离出 2 mol Cl⁻，故 [Cl⁻] = 0.200 M。",
      "⚠️ 易错点 4：把实验产率 > 100% 归因于“过滤时损失了沉淀”。正确做法：损失沉淀会使实际质量偏小（产率 < 100%）；产率 > 100% 必源于额外增重（如未烘干的水分或共沉淀杂质）。"
    ]
  },
  "chemistry:4.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.6",
    "titleEn": "Introduction to Titration",
    "titleZh": "滴定原理与当量点计算",
    "concept": "Titration quantitatively determines the unknown concentration or amount of an analyte by measuring the exact volume of a standardized titrant needed to reach the stoichiometric equivalence point of a complete acid-base or redox reaction.",
    "conceptZh": "滴定（Titration）是 AP 化学最核心的定量实验分析技术，既适用于酸碱中和滴定，也广泛应用于高锰酸钾等氧化还原滴定。计算时必须严格依据配平化学方程式的摩尔比求解当量点（绝不可对非 1:1 反应盲套 M₁V₁ = M₂V₂），同时熟练掌握滴定管读数规则与“水润洗滴定管 vs. 锥形瓶加水”的经典误差分析。",
    "goals": [
      "4.6.A.1 Distinguish titrant, analyte, equivalence point, and indicator endpoint in acid-base and redox titrations.",
      "4.6.A.2 Calculate unknown analyte concentration, moles, or molar mass from buret volume readings and balanced stoichiometric mole ratios.",
      "4.6.A.3 Predict the directional impact of procedural titration errors (rinsing buret with water, air bubbles, overshooting endpoint, adding water to analyte flask) on calculated analyte concentration."
    ],
    "terms": [
      [
        "Titrant",
        "滴定剂（标准液）",
        "The solution of accurately known molar concentration placed in the buret and delivered gradually into the analyte flask.（置于滴定管中、已知精确浓度的标准溶液。）"
      ],
      [
        "Analyte",
        "待测物（被滴定液）",
        "The solution of known volume (or known solid mass) and unknown concentration/molar mass placed in the Erlenmeyer flask.（置于锥形瓶中、已知体积或质量但浓度/摩尔质量待测的样品。）"
      ],
      [
        "Equivalence Point",
        "当量点（化学计量点）",
        "The exact stoichiometric point in a titration where the moles of added titrant match the moles of analyte according to the balanced reaction equation.（加入滴定剂与待测物恰好按配平方程式摩尔比完全反应的理论点。）"
      ],
      [
        "Endpoint",
        "滴定终点",
        "The experimentally observed point where a visual indicator changes color (or a self-indicating titrant like MnO₄⁻ persists faintly), chosen to occur as close as possible to the equivalence point.（指示剂发生明显变色或高锰酸钾浅粉红持久不褪的实验观测终点，设计上应尽量逼近当量点。）"
      ],
      [
        "Buret Precision (±0.01 mL)",
        "滴定管读数精度",
        "Standard 50 mL laboratory burets have 0.1 mL graduations and must be read at the bottom of the meniscus to two decimal places (0.01 mL); delivered volume equals V_final − V_initial.（标准 50 mL 滴定管刻度为 0.1 mL，应平视凹液面最低点估读至小数点后两位 0.01 mL，滴入体积等于终读数减初读数。）"
      ],
      [
        "Redox Titration",
        "氧化还原滴定",
        "A quantitative titration driven by electron transfer, such as titrating Fe²⁺(aq) or H₂O₂(aq) with deep-purple KMnO₄(aq) in acidic medium, where MnO₄⁻ serves as its own indicator.（基于电子转移的滴定分析，例如酸性条件下用深紫色 KMnO₄ 标准液滴定 Fe²⁺，因自身褪色/显浅粉而无需外加指示剂。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：面对 H₂SO₄ + 2 NaOH 或 MnO₄⁻ + 5 Fe²⁺ 盲目套用 M₁V₁ = M₂V₂。正确做法：务必先由配平方程式写清摩尔比，如 n(H₂SO₄) = ½ n(NaOH)、n(Fe²⁺) = 5 n(MnO₄⁻)。",
      "⚠️ 易错点 2：误以为“向锥形瓶中多加蒸馏水或用湿锥形瓶装待测液”会稀释待测液从而使算出的浓度偏低。正确认识：待测物的总摩尔数由移液管准确移入量决定，加纯水不改变总摩尔数，所需滴定剂体积与最终算出的原液浓度完全不受影响！",
      "⚠️ 易错点 3：忘记用终读数减去初始读数，直接把 V_final 当作滴入体积代入计算。正确做法：养成每次必先列式 V_delivered = V_final − V_initial 的肌肉记忆。"
    ]
  },
  "chemistry:4.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.7",
    "titleEn": "Types of Chemical Reactions",
    "titleZh": "沉淀、酸碱与氧化还原反应分类",
    "concept": "AP Chemistry classifies aqueous and general chemical reactions into three foundational mechanistic categories—precipitation (insoluble solid formation), acid-base (proton H⁺ transfer), and oxidation-reduction (electron e⁻ transfer marked by oxidation-number changes).",
    "conceptZh": "AP 化学将纷繁复杂的化学反应提炼为三大核心机理类型：沉淀反应（无价态变化，溶液离子结合析出难溶固体）、酸碱反应（无价态变化，核心是质子 H⁺ 转移）与氧化还原反应（核心是电子 e⁻ 转移，必伴随元素氧化数升降）。做题时“先查氧化数变化”是百发百中的第一诊断法。",
    "goals": [
      "4.7.A.1 Classify chemical reactions as precipitation, acid-base (proton transfer), or oxidation-reduction (electron transfer) using particulate and symbolic evidence.",
      "4.7.A.2 Use oxidation-number changes to distinguish redox reactions (combustion, single replacement, disproportionation, element synthesis/decomposition) from non-redox reactions.",
      "4.7.A.3 Deduce unknown aqueous ions and reaction classes from precipitation observation matrices using the AP SNAP solubility rule."
    ],
    "terms": [
      [
        "Precipitation Reaction",
        "沉淀反应",
        "A reaction between dissolved ionic species that forms an insoluble solid ionic compound with zero change in any element's oxidation number.（溶液中水合离子结合生成难溶离子固体的反应，各元素氧化数全程不变。）"
      ],
      [
        "Acid-Base Reaction",
        "酸碱反应（质子转移反应）",
        "A reaction involving the transfer of one or more protons (H⁺) from a Brønsted-Lowry acid to a Brønsted-Lowry base with zero change in oxidation numbers.（质子 H⁺ 由酸转移至碱的反应，全程不发生电子得失或氧化数变化。）"
      ],
      [
        "Oxidation-Reduction (Redox) Reaction",
        "氧化还原反应",
        "A reaction involving the transfer of electrons between species, unambiguously identified by an increase in oxidation number of one element and a decrease in another.（物种间发生电子转移的反应，唯一铁证是存在元素氧化数的升高与降低。）"
      ],
      [
        "Disproportionation Reaction",
        "歧化反应（自身氧化还原）",
        "A special redox reaction in which atoms of the same element in a single reactant are simultaneously oxidized to a higher oxidation state and reduced to a lower state (e.g., 2 H₂O₂ → 2 H₂O + O₂).（同一反应物中同一元素同时发生氧化数升高与降低的特殊氧化还原反应，如双氧水分解。）"
      ],
      [
        "Non-Redox Decomposition",
        "非氧化还原分解反应",
        "A decomposition in which no oxidation numbers change, such as CaCO₃(s) → CaO(s) + CO₂(g) (Ca = +2, C = +4, O = −2 throughout).（元素氧化数完全未变的分解反应，例如碳酸钙热分解，切忌把所有分解反应一概归为 Redox。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：看到方程式里出现 HCl、H₂SO₄ 等强酸就盲选“酸碱反应”。正确判断：金属与酸置换氢气（如 Mg + 2 HCl → MgCl₂ + H₂）氧化数发生变化，是氧化还原反应而非酸碱质子转移！",
      "⚠️ 易错点 2：误认为“所有分解反应都是氧化还原反应”。正确判断：CaCO₃(s) → CaO(s) + CO₂(g) 与 NH₄Cl(s) → NH₃(g) + HCl(g) 均无任何元素变价，绝非 Redox。",
      "⚠️ 易错点 3：误以为有 H₂O 生成就一定是酸碱中和。正确判断：2 H₂(g) + O₂(g) → 2 H₂O(g) 和 MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O 均生成水，但都因电子转移与价态变化属于 Redox 反应！"
    ]
  },
  "chemistry:4.8": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.8",
    "titleEn": "Introduction to Acid-Base Reactions",
    "titleZh": "布朗斯特-劳里酸碱与共轭酸碱对",
    "concept": "In the Brønsted-Lowry framework, acid-base reactions proceed by transferring a proton (H⁺) from an acid to a base, linking conjugate acid-base pairs that differ by exactly one H⁺ and allowing amphiprotic species like H₂O and HCO₃⁻ to act as either acid or base.",
    "conceptZh": "布朗斯特-劳里（Brønsted-Lowry）酸碱理论将酸碱反应统一为质子（H⁺）的得失转移：给质子者为酸，受质子者为碱。每对共轭酸碱对之间必须精确相差且仅相差一个 H⁺（既差 1 个 H 原子，又差 +1 电荷）；像水（H₂O）和碳酸氢根（HCO₃⁻）这样既能给质子又能受质子的物种称为两性物种（amphiprotic）。",
    "goals": [
      "4.8.A.1 Identify Brønsted-Lowry acids (proton donors) and bases (proton acceptors) in aqueous and non-aqueous proton-transfer equations.",
      "4.8.A.2 Pair conjugate acids with their corresponding conjugate bases by verifying an exact difference of one proton (1 H atom and +1 charge).",
      "4.8.A.3 Recognize amphiprotic (amphoteric) species such as H₂O, HCO₃⁻, HSO₄⁻, and H₂PO₄⁻ and explain how their role depends on the reaction partner."
    ],
    "terms": [
      [
        "Brønsted-Lowry Acid",
        "布朗斯特-劳里酸（质子给体）",
        "A chemical species that donates a proton (H⁺) to another species during an acid-base reaction.（在酸碱反应中给出一个质子 H⁺ 的物种。）"
      ],
      [
        "Brønsted-Lowry Base",
        "布朗斯特-劳里碱（质子受体）",
        "A chemical species that accepts a proton (H⁺) using a lone pair of electrons during an acid-base reaction.（在酸碱反应中利用孤对电子接受一个质子 H⁺ 的物种。）"
      ],
      [
        "Conjugate Acid-Base Pair",
        "共轭酸碱对",
        "Two species that interconvert by the gain or loss of exactly ONE proton (H⁺), differing by 1 H atom and 1 unit of positive charge (e.g., H₂PO₄⁻ / HPO₄²⁻).（仅相差恰好一个质子 H⁺（即差 1 个 H 原子且电荷差 +1）的一对酸碱物种。）"
      ],
      [
        "Conjugate Base / Conjugate Acid",
        "共轭碱与共轭酸",
        "The conjugate base is the species remaining after an acid loses one H⁺; the conjugate acid is the species formed when a base gains one H⁺.（酸失去一个 H⁺ 后的产物为其共轭碱；碱得到一个 H⁺ 后的产物为其共轭酸。）"
      ],
      [
        "Amphiprotic (Amphoteric) Species",
        "两性质子物种",
        "A species—such as H₂O, HCO₃⁻, H₂PO₄⁻, or HSO₄⁻—that possesses both a removable acidic proton and a lone pair capable of accepting a proton, enabling it to act as either an acid or a base.（同时拥有可离解质子与可接质子孤对电子、可随反应伙伴不同而分别充当酸或碱的物种。）"
      ],
      [
        "Hydronium Ion (H₃O⁺)",
        "水合氢离子",
        "The conjugate acid formed when water accepts a proton (H⁺) from an acid, representing the actual predominant form of H⁺(aq) in aqueous solution.（水分子接受质子 H⁺ 后形成的共轭酸，代表水溶液中酸性氢离子的真实优势形态。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把 H₃O⁺ / OH⁻ 或 H₂CO₃ / CO₃²⁻ 误选为共轭酸碱对。正确认识：它们相差了两个 H⁺（电荷差 2），绝非共轭酸碱对！真正的共轭对是 H₃O⁺ / H₂O 与 H₂O / OH⁻。",
      "⚠️ 易错点 2：把方程式左侧的“酸 + 碱”（两个反应物）当作共轭酸碱对。正确认识：一对共轭酸碱必定一个在箭头左侧、一个在箭头右侧，彼此由同一个母体骨架仅增减 1 个 H⁺ 转化而来。",
      "⚠️ 易错点 3：写带电离子共轭酸/碱时忘记同步修改电荷。正确做法：加 1 个 H⁺ 电荷必须 +1（如 HPO₄²⁻ + H⁺ → H₂PO₄⁻）；减 1 个 H⁺ 电荷必须 −1（如 NH₄⁺ − H⁺ → NH₃）。"
    ]
  },
  "chemistry:4.9": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 4 · Topic 4.9",
    "titleEn": "Oxidation-Reduction (Redox) Reactions",
    "titleZh": "氧化还原反应与半反应配平",
    "concept": "Redox reactions involve electron transfer tracked by oxidation numbers and are balanced systematically by splitting into oxidation and reduction half-reactions, balancing atoms and charge (using H₂O and H⁺ in acidic media), and equalizing electrons lost and gained.",
    "conceptZh": "氧化还原反应是 AP 化学连通第 4 单元计量与第 9 单元电化学的核心枢纽。牢记“OIL RIG（失电子氧化、得电子还原）”与氧化数特例（过氧化物中氧为 −1、金属氢化物中氢为 −1），并熟练掌握酸性介质五步半反应配平法，确保原子数、电子转移数与净电荷三重守恒（注：AP 考纲不强制考查碱性溶液配平记忆）。",
    "goals": [
      "4.9.A.1 Assign oxidation numbers to atoms in elements, ions, and compounds (including peroxides and hydrides) to identify oxidized/reduced species and oxidizing/reducing agents.",
      "4.9.A.2 Balance redox reactions in neutral or acidic aqueous solution using the five-step half-reaction method.",
      "4.9.A.3 Combine given oxidation and reduction half-reactions by equalizing electrons lost and gained, verifying both atom conservation and net electric charge conservation."
    ],
    "terms": [
      [
        "Oxidation (OIL / LEO)",
        "氧化反应（失电子）",
        "The loss of electrons by a species, resulting in an increase in its oxidation number; the species being oxidized serves as the reducing agent.（物种失去电子、氧化数升高的过程；被氧化的物种充当还原剂。）"
      ],
      [
        "Reduction (RIG / GER)",
        "还原反应（得电子）",
        "The gain of electrons by a species, resulting in a decrease in its oxidation number; the species being reduced serves as the oxidizing agent.（物种获得电子、氧化数降低的过程；被还原的物种充当氧化剂。）"
      ],
      [
        "Oxidation Number (State)",
        "氧化数（氧化态）",
        "A bookkeeping charge assigned to an atom assuming all bonds were 100% ionic: pure element = 0, monatomic ion = charge, F = −1 always, O = −2 (−1 in peroxides like H₂O₂), H = +1 (−1 in metal hydrides).（追踪电子转移的记账价态：单质 0、单原子离子等于电荷、F 恒 −1、O 通常 −2 但过氧化物为 −1、H 通常 +1 但金属氢化物为 −1。）"
      ],
      [
        "Half-Reaction",
        "半反应",
        "Either the oxidation component (with e⁻ on the product side) or the reduction component (with e⁻ on the reactant side) of a redox reaction, balanced separately for both atoms and charge.（将氧化还原拆分为独立的失电子氧化半反应（e⁻ 在右）与得电子还原半反应（e⁻ 在左）并分别配平原子与电荷。）"
      ],
      [
        "Reducing Agent / Oxidizing Agent",
        "还原剂与氧化剂",
        "The reducing agent donates electrons and is itself oxidized; the oxidizing agent accepts electrons and is itself reduced.（还原剂提供电子、自身被氧化；氧化剂夺取电子、自身被还原。）"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：漏平主元素下标（如把 Cr₂O₇²⁻ → Cr³⁺ 忘了在右侧配 2 Cr³⁺）导致电子数算错。正确做法：加 H₂O 和 H⁺ 之前，必须第一时间先平 Cr、C、S 等非 O/H 原子！",
      "⚠️ 易错点 2：看到原子数相等就停止检查，掉进“原子平但电荷不平”的经典 MCQ 陷阱。正确做法：所有氧化还原配平选择题，先算四个选项左右两边的净电荷总和，电荷不等者直接秒杀！",
      "⚠️ 易错点 3：混淆“被氧化的物种”与“氧化剂”。正确对应：被氧化（失 e⁻、价态升）= 还原剂（Reducing Agent）；被还原（得 e⁻、价态降）= 氧化剂（Oxidizing Agent）。",
      "⚠️ 易错点 4：把过氧化氢 H₂O₂ 中氧的氧化数死板套用 −2。正确记忆：过氧化物（H₂O₂、Na₂O₂）中氧的氧化数为 −1，遇到强氧化剂可被氧化放出 O₂(g)（0 价）。"
    ]
  },
  "chemistry:5.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.1",
    "titleEn": "Reaction Rates",
    "titleZh": "化学反应速率与计量数关系",
    "concept": "The rate of a chemical reaction measures the change in reactant or product concentration per unit time, linked across all species by balanced stoichiometric coefficients and governed by macroscopic experimental conditions.",
    "conceptZh": "化学反应速率（Reaction Rate）衡量单位时间内反应物浓度减少或生成物浓度增加的快慢；同一反应中不同物种的消耗/生成速率严格按化学计量数成正比，并受浓度、温度、固体表面积与催化剂等实验条件调控。",
    "goals": [
      "5.1.A Explain the relationship between the rate of a chemical reaction and experimental parameters.",
      "5.1.A.1 Calculate average reaction rates and relate rates of disappearance of reactants to rates of appearance of products using stoichiometric coefficients.",
      "5.1.A.2 Predict and explain how experimental variables (concentration, temperature, surface area, catalyst) and laboratory monitoring methods (spectrophotometry, gas pressure/volume, mass loss) reflect reaction kinetics."
    ],
    "terms": [
      [
        "Reaction Rate",
        "化学反应速率",
        "A positive quantity measuring how fast reactant concentration decreases or product concentration increases per unit time, typically in M/s or M·s⁻¹（恒为正值，衡量单位时间内反应物或生成物浓度的变化快慢，常用单位 M/s）。"
      ],
      [
        "Relative Stoichiometric Rate",
        "化学计量相对速率",
        "The normalized overall rate obtained by dividing each species' rate of concentration change by its balanced stoichiometric coefficient, negative for reactants and positive for products（用各物种浓度变化速率除以其计量数得到的统一反应速率）。"
      ],
      [
        "Average vs. Instantaneous Rate",
        "平均速率与瞬时速率",
        "Average rate is the secant slope Δ[X]/Δt over a finite time interval; instantaneous rate is the tangent slope d[X]/dt at a single moment, with initial rate evaluated at t = 0（平均速率为割线斜率，瞬时速率为某时刻切线斜率，初始速率指 t = 0 时刻的瞬时速率）。"
      ],
      [
        "Spectrophotometric Monitoring",
        "分光光度法测速",
        "Tracking the concentration of a colored species over time via Beer-Lambert's Law (A = εbc), since absorbance A is directly proportional to concentration c at fixed wavelength and path length（利用比尔-朗伯定律 A = εbc 实时监测有色物质浓度随时间的变化）。"
      ],
      [
        "Surface Area Effect",
        "表面积效应",
        "In heterogeneous reactions involving a solid, grinding the solid into powder exposes more surface particles for collision, increasing initial rate without altering total stoichiometric yield（多相反应中增大固体表面积可提高碰撞频率从而加快初始速率，但不改变限量反应物决定的总产量）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“计量数比”乘反或忘除以已知物种系数。例如对 2 N₂O₅ → 4 NO₂ + O₂，从 N₂O₅ 求 NO₂ 应乘以 4/2 = 2，而不是直接乘以 4 或除以 2。",
      "⚠️ 易错点 2：计算时间区间 [t₁, t₂] 的平均速率时，分母错用终点时间 t₂ 而非时间差 Δt = t₂ − t₁；或把反应物浓度变化 Δ[R] = [R]₂ − [R]₁ 的负号带入“消耗速率”导致答出负数。",
      "⚠️ 易错点 3：混淆“动力学速率”与“化学计量总产量”。把块状大理石磨成等质量粉末会显著加快初始产气速率，但由于限量反应物 CaCO₃ 的摩尔数不变，最终生成的 CO₂ 总体积完全相同。",
      "⚠️ 易错点 4：分光光度计动力学实验中直接用 ΔA/Δt 当作浓度速率而漏除以 εb。"
    ]
  },
  "chemistry:5.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.2",
    "titleEn": "Introduction to Rate Law",
    "titleZh": "速率方程与初始速率法",
    "concept": "A differential rate law expresses reaction rate as a function of reactant concentrations raised to experimentally determined reaction orders, scaled by a temperature-dependent rate constant k.",
    "conceptZh": "微分速率方程（Rate Law）定量描述反应速率与各反应物浓度的幂次关系；反应级数（Reaction Order）只能通过实验数据（如初始速率法）确定，绝不可直接套用总化学方程式的配平系数，而速率常数 k 仅取决于温度与催化剂。",
    "goals": [
      "5.2.A Represent experimental data with a consistent rate law expression.",
      "5.2.A.1 Determine reaction orders with respect to each reactant and the overall reaction order using the method of initial rates.",
      "5.2.A.2 Calculate the numerical value and correct units of the rate constant k from experimental rate data and recognize that k is independent of concentration at constant temperature."
    ],
    "terms": [
      [
        "Differential Rate Law",
        "微分速率方程",
        "An experimentally determined equation of the form Rate = k[A]^m[B]^n relating reaction rate to reactant concentrations（由实验测定的速率与反应物浓度关系式 Rate = k[A]ᵐ[B]ⁿ）。"
      ],
      [
        "Reaction Order (m, n)",
        "反应级数",
        "The exponent on a reactant concentration in the rate law (commonly 0, 1, or 2), determined solely by experiment—never assumed from overall balanced stoichiometry（速率方程中各反应物浓度的指数，只能由实验测定，不能由总方程式系数臆断）。"
      ],
      [
        "Overall Reaction Order",
        "总反应级数",
        "The sum of all individual reactant orders (m + n + ...) in the rate law, which uniquely determines the units of the rate constant k（各反应物级数之和，唯一决定速率常数 k 的单位）。"
      ],
      [
        "Rate Constant (k)",
        "速率常数",
        "The proportionality constant in a rate law; its value depends ONLY on temperature and the presence of a catalyst, NOT on reactant concentrations（速率方程中的比例常数，恒温无催化剂变动时为定值，不随浓度改变）。"
      ],
      [
        "Method of Initial Rates",
        "初始速率法",
        "An experimental strategy that compares initial reaction rates across trials where one reactant concentration varies while others are held constant to isolate each reaction order（通过控制变量对比多组初始速率从而逐一求解反应级数的经典实验法）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：直接用配平化学方程式的系数当作反应级数。例如看到 A + 2 B → P 就默认 B 是 2 级，而实际上 B 在实验中完全可能是 0 级或 1 级。",
      "⚠️ 易错点 2：写错速率常数 k 的单位。许多学生误把总级数本身当成 M 的负指数（如把 3 级错写成 M⁻³·s⁻¹ 而非 M⁻²·s⁻¹），记住指数永远是 (1 − 总级数)！",
      "⚠️ 易错点 3：误以为增大反应物浓度会增大速率常数 k。恒温条件下，改变浓度只改变 Rate，绝不改变 k！",
      "⚠️ 易错点 4：在“多物种同时变化”的题目里漏算某项或误把 0 级反应物当成 1 级乘入总倍率。"
    ]
  },
  "chemistry:5.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.3",
    "titleEn": "Concentration Changes Over Time",
    "titleZh": "积分速率方程与半衰期",
    "concept": "Integrated rate laws directly link reactant concentration to elapsed time for zero-, first-, and second-order reactions, enabling graphical order identification and half-life analysis.",
    "conceptZh": "积分速率方程（Integrated Rate Law）把反应物浓度直接表示为时间 t 的函数：判断反应级数只需看 [A] vs t、ln[A] vs t 还是 1/[A] vs t 呈直线；而“恒定半衰期”是一级反应（含放射性衰变）的专属指纹。",
    "goals": [
      "5.3.A Identify the rate law expression of a chemical reaction using data that show how the concentrations of reaction species change over time.",
      "5.3.A.1 Determine reaction order (0th, 1st, or 2nd) and the rate constant k from linear plots of [A], ln[A], or 1/[A] versus time t.",
      "5.3.A.2 Calculate concentrations, elapsed times, and half-lives using the AP Chemistry Equation Sheet integrated rate laws and first-order half-life equation t₁/₂ = 0.693/k."
    ],
    "terms": [
      [
        "Integrated Rate Law",
        "积分速率方程",
        "An equation expressing reactant concentration [A]ₜ directly as a function of time t, obtained by integrating the differential rate law（将微分速率方程对时间积分后得到的浓度-时间直接函数关系）。"
      ],
      [
        "Half-Life (t₁/₂)",
        "半衰期",
        "The time required for the concentration of a reactant to decrease to exactly half of its initial value; constant ONLY for first-order reactions（反应物浓度降至初始值一半所需的时间；仅一级反应的半衰期恒定不变）。"
      ],
      [
        "First-Order Kinetics",
        "一级动力学",
        "Reactions whose ln[A] vs. t plot is linear with slope −k and whose half-life t₁/₂ = 0.693/k is independent of initial concentration, including radioactive decay（ln[A]–t 呈直线且斜率为 −k、半衰期恒定与初浓度无关的反应，涵盖放射性衰变）。"
      ],
      [
        "Second-Order Kinetics",
        "二级动力学",
        "Reactions whose 1/[A] vs. t plot is linear with a POSITIVE slope +k and whose successive half-lives double each time concentration halves (t₁/₂ = 1/(k[A]₀))（1/[A]–t 呈正斜率 +k 的直线、且连续半衰期逐次翻倍的反应）。"
      ],
      [
        "Zero-Order Kinetics",
        "零级动力学",
        "Reactions whose [A] vs. t plot is linear with slope −k, maintaining a constant rate independent of [A] until reactant is exhausted, with t₁/₂ = [A]₀/(2k)（[A]–t 呈负斜率 −k 的直线、速率恒定且半衰期随浓度减半而减半的反应）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把直线负斜率直接写成负的速率常数 k（例如 slope = −0.035 s⁻¹ 错写成 k = −0.035 s⁻¹）。速率常数 k 永远为正值！",
      "⚠️ 易错点 2：把一级反应半衰期公式 t₁/₂ = 0.693/k 错误套用到 0 级或 2 级反应中，或误把 t₁/₂ 算成 1/k。",
      "⚠️ 易错点 3：计算一级积分速率方程时，在计算器上误按 log₁₀ 键代替 ln 键（或用 10^(−kt) 代替 e^(−kt)），导致结果严重偏小。",
      "⚠️ 易错点 4：误以为二级反应 1/[A] vs t 的斜率也是负值。因为 [A] 减小导致 1/[A] 增大，二级线性图斜率恒为正值 +k！"
    ]
  },
  "chemistry:5.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.4",
    "titleEn": "Elementary Reactions",
    "titleZh": "基元反应与反应分子数",
    "concept": "An elementary reaction occurs in a single molecular collision event, so its rate law is determined directly from its molecularity and stoichiometric coefficients.",
    "conceptZh": "基元反应（Elementary Reaction）是指在微观上仅经由一次分子碰撞事件便一步完成的反应；与总化学方程式截然不同，基元反应的速率方程可直接由其反应物系数（反应分子数）写出，且三分子及以上同时碰撞极为罕见。",
    "goals": [
      "5.4.A Represent an elementary reaction as a rate law expression using stoichiometry.",
      "5.4.A.1 Classify elementary steps as unimolecular, bimolecular, or termolecular and write their exact rate laws directly from molecularity.",
      "5.4.A.2 Explain on a particulate probability basis why elementary steps involving three or more colliding particles are rare, and diagnose multistep mechanisms when experimental rate laws disagree with overall stoichiometry."
    ],
    "terms": [
      [
        "Elementary Reaction (Step)",
        "基元反应 / 基元步骤",
        "A chemical reaction that occurs in a single molecular-level event through one transition state with no reaction intermediates（微观上一次碰撞一步完成、仅经由一个过渡态且无中间体的基本反应步骤）。"
      ],
      [
        "Molecularity",
        "反应分子数",
        "The exact number of reactant particles (atoms, ions, or molecules) that participate simultaneously in an elementary reaction event（单步基元反应中同时参与碰撞反应的微观粒子总数）。"
      ],
      [
        "Unimolecular Step",
        "单分子基元步骤",
        "An elementary step involving a single reactant species decomposing or isomerizing (A → products), yielding first-order rate law Rate = k[A]（单个粒子分解或异构化，速率方程为 Rate = k[A]）。"
      ],
      [
        "Bimolecular Step",
        "双分子基元步骤",
        "An elementary step involving a collision between two particles (A + B → products or 2 A → products), yielding second-order rate laws Rate = k[A][B] or Rate = k[A]²（两个粒子碰撞，速率方程为 Rate = k[A][B] 或 Rate = k[A]²）。"
      ],
      [
        "Termolecular Step",
        "三分子基元步骤",
        "An elementary step requiring the simultaneous collision of three particles (e.g., 2 A + B → products); extremely rare due to vanishingly low collision probability（三个粒子同时有效碰撞，因概率极低而在机理中极为罕见）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把 2 NO₂ → NO₃ + NO 误判为 unimolecular（以为只出现一种物质就是单分子）。分子数数的是碰撞粒子总数（2 个 NO₂ 分子 = bimolecular），不是物质种类数！",
      "⚠️ 易错点 2：忘记排除生成物，误把基元反应右侧的生成物写进正反应速率方程（如错写 Rate = k[NO₂]²[NO₃]）。",
      "⚠️ 易错点 3：在非基元的总反应里习惯性地把系数搬成级数，或在看到实验速率方程恰好与总系数一致时误认为这“证明”了单步机理（一致只是必要条件，并非充分证明，后续 5.9 的快前平衡也可能给出相同速率方程！）。"
    ]
  },
  "chemistry:5.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.5",
    "titleEn": "Collision Model",
    "titleZh": "碰撞理论、活化能与温度分布",
    "concept": "For an elementary reaction to occur, reactant particles must collide with both sufficient kinetic energy to overcome the activation energy barrier (E ≥ Eₐ) and proper spatial orientation.",
    "conceptZh": "碰撞理论（Collision Model）揭示了反应快慢的微观本质：粒子碰撞必须同时满足“能量达标（KE ≥ Eₐ）”与“空间取向正确”两个条件才有效；升高温度之所以大幅加快反应，主因是麦克斯韦-玻尔兹曼分布右移展宽，使超过活化能阈值的粒子比例剧增（而非降低 Eₐ）。",
    "goals": [
      "5.5.A Explain the relationship between the rate of an elementary reaction and the frequency, energy, and orientation of molecular collisions.",
      "5.5.A.1 Use Maxwell-Boltzmann kinetic energy distribution curves to explain why increasing temperature dramatically increases the fraction of effective collisions and rate constant k without lowering Eₐ.",
      "5.5.A.2 Distinguish between how concentration changes (collision frequency only) and temperature changes (both collision frequency and fraction of collisions with E ≥ Eₐ) affect reaction rate and k."
    ],
    "terms": [
      [
        "Collision Theory",
        "碰撞理论",
        "The model stating that elementary reactions proceed only when reactant particles collide with (1) kinetic energy ≥ Eₐ and (2) proper molecular orientation（认为基元反应仅在碰撞同时满足动能 ≥ Eₐ 且空间取向正确时才发生的微观模型）。"
      ],
      [
        "Activation Energy (Eₐ)",
        "活化能",
        "The minimum kinetic energy colliding reactants must possess to distort/break existing bonds and reach the transition state; independent of temperature and concentration（碰撞反应物克服能垒达到过渡态所需的最低动能，不随温度或浓度改变）。"
      ],
      [
        "Effective Collision",
        "有效碰撞",
        "A collision possessing both sufficient energy (E ≥ Eₐ) and proper steric orientation to convert reactants into products; typically a tiny fraction of total collisions（同时满足能量达标与取向正确、最终转化为产物的碰撞）。"
      ],
      [
        "Steric (Orientation) Factor",
        "空间取向因子",
        "The geometric requirement that reactive atoms must make direct contact during collision; explains why many high-energy collisions still fail to react（碰撞时成键原子必须正确对准的几何约束，解释了为何能量达标的碰撞多数仍无效）。"
      ],
      [
        "Maxwell-Boltzmann Distribution",
        "麦克斯韦-玻尔兹曼能量分布",
        "A plot of fraction (or number) of molecules versus kinetic energy at a given temperature; the area to the right of Eₐ represents the fraction of molecules with sufficient energy to react（展示特定温度下分子动能分布的曲线，Eₐ 右侧阴影面积代表能量达标的分子占比）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：声称“升高温度降低了活化能 Eₐ”。这是 AP Kinetics 最高频的扣分雷区！升温只增加粒子动能，绝不改变势能壁垒 Eₐ 的高度。",
      "⚠️ 易错点 2：把升温加快反应的原因完全归结为“碰撞频率增加”。实际上升温 10 K 碰撞频率仅增约 1–2%，而反应速率却可翻倍，决定性主因是能量 ≥ Eₐ 的分子比例剧增。",
      "⚠️ 易错点 3：在绘制高温 T₂ 麦克斯韦-玻尔兹曼曲线时，把峰画得既偏右又更高（违背曲线下总面积守恒，高温峰必须更矮更宽！）。",
      "⚠️ 易错点 4：忘记碰撞理论的两个条件缺一不可——即使碰撞动能远大于 Eₐ，若空间取向不对，依然无法形成产物。"
    ]
  },
  "chemistry:5.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.6",
    "titleEn": "Reaction Energy Profile",
    "titleZh": "反应势能曲线与活化能",
    "concept": "A reaction energy profile plots potential energy against reaction progress for an elementary step, visually separating the kinetic activation energy barrier (Eₐ) from the thermodynamic enthalpy change (ΔH).",
    "conceptZh": "反应势能曲线（Reaction Energy Profile）以“反应进程”为横轴、“势能”为纵轴，把动力学能垒（正向/逆向活化能 Eₐ）与热力学焓变（ΔH）精准分离在一张图中：峰值对应瞬态过渡态（Activated Complex），ΔH 恒等于产物势能减反应物势能。",
    "goals": [
      "5.6.A Represent the activation energy and overall energy change in an elementary reaction using a reaction energy profile.",
      "5.6.A.1 Calculate forward activation energy (Eₐ,fwd), reverse activation energy (Eₐ,rev), and enthalpy change (ΔH) from potential energy values on a reaction energy profile.",
      "5.6.A.2 Describe the structure and energy of the activated complex (transition state) and distinguish kinetic favorability (small Eₐ) from thermodynamic favorability (negative ΔH)."
    ],
    "terms": [
      [
        "Reaction Energy Profile",
        "反应势能曲线 / 能量坐标图",
        "A graph of potential energy (kJ/mol) versus reaction progress (reaction coordinate) illustrating reactants, transition state, products, Eₐ, and ΔH（以势能对反应进程作图的曲线，展示反应物、过渡态、产物及 Eₐ 与 ΔH）。"
      ],
      [
        "Transition State (Activated Complex)",
        "过渡态 / 活化络合物",
        "The fleeting, highest-potential-energy arrangement of atoms at the peak of an energy barrier where reactant bonds are partially broken and product bonds are partially formed; cannot be isolated（位于势能峰顶、旧键半断新键半成的极不稳定瞬态构型，无法分离）。"
      ],
      [
        "Forward & Reverse Activation Energy",
        "正/逆反应活化能",
        "Eₐ,fwd = E(TS) − E(Reactants) and Eₐ,rev = E(TS) − E(Products); both are strictly positive energy barriers（正向活化能为峰顶减反应物势能，逆向活化能为峰顶减产物势能，二者恒为正值）。"
      ],
      [
        "Enthalpy of Reaction (ΔH)",
        "反应焓变",
        "The net potential energy difference between products and reactants, ΔH = E(Products) − E(Reactants) = Eₐ,fwd − Eₐ,rev; negative for exothermic and positive for endothermic reactions（产物与反应物的净势能差，放热为负、吸热为正）。"
      ],
      [
        "Kinetic vs. Thermodynamic Control",
        "动力学与热力学独立性",
        "ΔH reflects thermodynamic energy change while Eₐ governs reaction rate; a strongly exothermic reaction (ΔH ≪ 0) can still be immeasurably slow if Eₐ is very large（ΔH 反映热力学能差而 Eₐ 决定反应快慢；强放热反应若 Eₐ 极大，室温下仍可慢到几乎不发生）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：直接把峰顶纵坐标 E(TS) 当成活化能 Eₐ，忘记减去反应物起始平台势能 E(R)！",
      "⚠️ 易错点 2：已知放热反应的 Eₐ,fwd 与 ΔH 求 Eₐ,rev 时做减法而非加法。牢记放热反应产物平台更低，从产物爬回峰顶要爬更高的山坡：Eₐ,rev = Eₐ,fwd − ΔH = Eₐ,fwd + |ΔH|！",
      "⚠️ 易错点 3：把活化能写成了负数（如 −105 kJ/mol），或把峰顶的过渡态（transition state）错称作可以分离收集的反应中间体（intermediate）。",
      "⚠️ 易错点 4：误认为 ΔH 越负（越放热）的反应速率一定越快。反应快慢只看能垒 Eₐ，与 ΔH 大小无必然联系。"
    ]
  },
  "chemistry:5.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.7",
    "titleEn": "Introduction to Reaction Mechanisms",
    "titleZh": "反应机理、中间体与催化剂",
    "concept": "A reaction mechanism is a sequence of elementary steps that sum to the overall balanced chemical equation, revealing transient reaction intermediates and regenerated catalysts hidden from the net equation.",
    "conceptZh": "反应机理（Reaction Mechanism）是由若干基元步骤串联而成的微观路线图：各步相加消元后必须精确还原总化学方程式；其中“先生成、后消耗”的是反应中间体（Intermediate），而“先消耗、后再生”的是催化剂（Catalyst），两者均不会出现在总反应方程式中。",
    "goals": [
      "5.7.A Identify the components of a reaction mechanism.",
      "5.7.A.1 Sum elementary steps to obtain the overall balanced chemical equation or deduce a missing elementary step.",
      "5.7.A.2 Distinguish reaction intermediates (produced then consumed) from catalysts (consumed then regenerated) within multistep mechanisms."
    ],
    "terms": [
      [
        "Reaction Mechanism",
        "反应机理",
        "A detailed step-by-step sequence of elementary reactions describing the exact bond-breaking and bond-making pathway from reactants to products（由一系列基元步骤构成、刻画反应物逐步转化为产物的微观途径）。"
      ],
      [
        "Reaction Intermediate",
        "反应中间体",
        "A species formed as a product in an earlier elementary step and consumed as a reactant in a subsequent step; neither initially added nor present in the overall balanced equation（在前面基元步生成、在后面基元步被消耗的物种，不出现在总方程式中）。"
      ],
      [
        "Catalyst",
        "催化剂",
        "A species consumed as a reactant in an earlier elementary step and regenerated as a product in a later step; present at both the start and end, and cancels out of the overall equation（在前面基元步参与消耗、在后面基元步重新生成的物种，净消耗量为零且不出现在总方程式中）。"
      ],
      [
        "Overall Balanced Equation",
        "总化学方程式",
        "The net chemical equation obtained by algebraically adding all elementary steps and canceling equal amounts of species appearing on both sides（将所有基元步骤相加并消去左右两侧相同物种后得到的净反应方程式）。"
      ],
      [
        "Stoichiometric Consistency Criterion",
        "化学计量一致性检验",
        "The first mandatory requirement for any plausible mechanism: the sum of its elementary steps must exactly reproduce the overall balanced equation（任何合理机理必须满足的第一道铁律：所有基元步之和必须严格等于总配平方程式）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把中间体与催化剂的定义记反！记住口诀：“催化剂先上场干活再复原（先消后生），中间体半路诞生转瞬即逝（先生后消）”。",
      "⚠️ 易错点 2：把“仅部分消去的反应物”误当成催化剂。例如 Step 1 消耗 2 NO₂，Step 2 生成 1 NO₂，叠加净消耗 1 NO₂，故 NO₂ 是反应物而非催化剂！",
      "⚠️ 易错点 3：求缺失基元步骤时忘了将中间体也补入缺失步骤的反应物侧，导致叠加后中间体无法消去。",
      "⚠️ 易错点 4：只说“催化剂不参与反应”导致 AP FRQ 扣分！催化剂确实积极参与了基元反应（在前面被消耗、后面再生），只是没有“净消耗（no net consumption）”。"
    ]
  },
  "chemistry:5.8": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.8",
    "titleEn": "Reaction Mechanism and Rate Law",
    "titleZh": "决速步与速率方程推导",
    "concept": "When the first elementary step in a multistep mechanism is the slow rate-determining step, the overall rate law equals the elementary rate law of that first step alone.",
    "conceptZh": "多步反应犹如串联的收费站，整体通行快慢完全受制于最慢的那个瓶颈——决速步（Rate-Determining Step, RDS）。当第一步为慢决速步时，总反应的速率方程直接等于第一步基元反应的速率方程，后续快步骤才登场的反应物在速率方程中表现为零级。",
    "goals": [
      "5.8.A Identify the rate law for a reaction from a mechanism in which the first step is rate limiting.",
      "5.8.A.1 Derive the predicted overall rate law directly from a slow initial elementary step and explain why reactants entering only in subsequent fast steps are zero order.",
      "5.8.A.2 Evaluate proposed reaction mechanisms against both stoichiometric summation and experimental rate law consistency, recognizing that agreement supports rather than proves a mechanism."
    ],
    "terms": [
      [
        "Rate-Determining Step (RDS)",
        "决速步 / 速率控制步骤",
        "The slowest elementary step in a reaction mechanism, which acts as a kinetic bottleneck governing the maximum overall rate of product formation（多步机理中最慢的基元步骤，作为动力学瓶颈决定整个反应的速率）。"
      ],
      [
        "Kinetic Consistency Criterion",
        "动力学一致性检验",
        "The second mandatory requirement for a plausible mechanism: the rate law predicted from the mechanism must exactly match the experimentally determined rate law（合理机理必须满足的第二道铁律：机理推导出的速率方程必须与实验测定的速率方程完全一致）。"
      ],
      [
        "Zero-Order Post-RDS Reactant",
        "决速步后零级反应物",
        "A reactant that only participates in fast elementary steps after the slow rate-determining step, therefore having exponent 0 (absent) in the overall rate law（仅在慢决速步之后的快步骤才参与碰撞的反应物，因不限制瓶颈速率而在总速率方程中为 0 级）。"
      ],
      [
        "Consistent vs. Proven Mechanism",
        "“支持/一致”与“证明”的科学表述",
        "Experimental rate data can disprove an inconsistent mechanism, but matching data only shows a mechanism is consistent/plausible—it never proves the mechanism uniquely（实验数据可以证伪不符的机理，但符合数据仅说明机理合理/自洽，绝不能说绝对“证明”了该机理）。"
      ],
      [
        "Stoichiometric Sum Criterion",
        "化学计量加和检验",
        "The first mandatory requirement for a plausible mechanism: summing all elementary steps (canceling intermediates and catalysts) must yield the exact balanced overall chemical equation（合理机理的第一道检验：所有基元步骤相加并消去中间体与催化剂后，必须精确等于总平衡反应方程式）。"
      ],
      [
        "Molecularity of Slow Step",
        "慢步骤的反应分子数",
        "Because an elementary step occurs in a single collision event, the exponents in the rate law for a slow first step equal the stoichiometric coefficients of the reactants in that step（因为基元步骤是单次碰撞事件，第一步即为决速步时速率方程的级数等于该步反应物的计量系数）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：忘记检验“各步叠加等于总方程式”这一前提，仅凭 Step 1 的速率方程吻合就误选了一个化学式不守恒的错误机理。",
      "⚠️ 易错点 2：把总方程式里未进入慢决速步的反应物（或把快步中的中间体）错误写进总速率方程。",
      "⚠️ 易错点 3：在计算浓度变化对速率的影响时，忘记自己刚从慢步推出的速率方程，转身又套用了总方程式系数（如把 2 NO₂ + F₂ 中 NO₂ 的级数误用为 2 而非慢步的 1）。",
      "⚠️ 易错点 4：在 FRQ 中写“the data PROVE the mechanism is correct”。科学上数据只能证伪（disprove）或支持（be consistent with），绝不能证明机理唯一。"
    ]
  },
  "chemistry:5.9": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.9",
    "titleEn": "Pre-Equilibrium Approximation",
    "titleZh": "快速前平衡机理与速率方程",
    "concept": "When a fast reversible initial step precedes a slow rate-determining step, the pre-equilibrium approximation eliminates the transient intermediate from the rate law by setting forward and reverse rates of the fast step equal.",
    "conceptZh": "当多步机理的第一步为“快速可逆平衡（Fast, Reversible）”而第二步为“慢决速步（Slow RDS）”时，直接写第二步速率方程会包含不可测的反应中间体；快速前平衡近似法（Pre-Equilibrium Approximation）通过令第一步正逆速率相等，把中间体浓度精确代换为原始反应物（甚至产物）的浓度！",
    "goals": [
      "5.9.A Identify the rate law for a reaction from a mechanism in which the first step is not rate limiting.",
      "5.9.A.1 Apply the pre-equilibrium approximation (k₁[reactants] = k₋₁[products]) to express an intermediate concentration in terms of measurable reactants and substitute into the slow step rate law.",
      "5.9.A.2 Derive and interpret overall rate laws that produce third-order kinetics, fractional orders (e.g., 1/2 order), or inverse/negative orders (product inhibition) from fast pre-equilibrium steps."
    ],
    "terms": [
      [
        "Pre-Equilibrium Approximation",
        "快速前平衡近似法",
        "A kinetic method for mechanisms with a fast reversible step preceding a slow step: assuming \\(\\text{Rate}_{\\text{fwd}} = \\text{Rate}_{\\text{rev}}\\) for the fast step lets us solve for the intermediate concentration and eliminate it from the overall rate law（针对“前快可逆+后慢决速”机理，令快步正逆速率相等以消去速率方程中中间体的推导法）。"
      ],
      [
        "Fast Reversible Step",
        "快速可逆前平衡步",
        "An initial elementary step (A + B ⇌ I) with both forward (k₁) and reverse (k₋₁) rates much larger than the slow step (k₂), rapidly reaching dynamic equilibrium（正逆速率均远快于后续慢步、迅速建立动态平衡的初始可逆基元步）。"
      ],
      [
        "Observed Rate Constant (k)",
        "表观总速率常数",
        "The composite constant formed by combining elementary rate constants after substitution, such as \\(k_{\\text{obs}} = k_2(k_1/k_{-1}) = k_2 K_1\\)（将快前平衡常数与慢步速率常数合并后得到的实验可测总速率常数）。"
      ],
      [
        "Product Inhibition (Inverse Order)",
        "产物抑制 / 负级数效应",
        "A kinetic outcome occurring when a fast reversible step generates both an intermediate and a reaction product (e.g., O₃ ⇌ O₂ + O), placing the product concentration in the denominator of the rate law（快前平衡同时生成中间体与产物时，升高产物浓度推动平衡左移减少中间体，导致产物出现在速率方程分母呈负级数）。"
      ],
      [
        "Fractional Reaction Order",
        "分数反应级数",
        "A non-integer exponent (such as 1/2) arising when a fast reversible dissociation produces two identical intermediate particles (e.g., Cl₂ ⇌ 2 Cl), requiring a square root when solving for [Cl]（快前平衡中单分子裂解为两个相同中间体时，开平方代换自然导出 1/2 级等分数级数）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把中间体直接留在最终速率方程中（例如答 Rate = k[N₂O₂][O₂] 或 Rate = k[Cl][CHCl₃]）。中间体严禁出现在最终总速率方程里！",
      "⚠️ 易错点 2：列快前平衡等式时漏掉基元步骤中的计量数指数！例如对 2 NO ⇌ N₂O₂ 漏写 [NO] 的平方，或对 Cl₂ ⇌ 2 Cl 漏写 [Cl] 的平方（导致漏开根号）。",
      "⚠️ 易错点 3：在 O₃ ⇌ O₂ + O 这类快平衡中，写逆反应速率时漏掉同为右侧物种的 [O₂]，从而错失分母的 [O₂]⁻¹ 抑制项。",
      "⚠️ 易错点 4：快前平衡步之后如果还有第 3 步（fast），误把第 3 步的物种也塞进速率方程。只要在慢决速步（Step 2）之后的快步一律不影响速率！"
    ]
  },
  "chemistry:5.10": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.10",
    "titleEn": "Multistep Reaction Energy Profile",
    "titleZh": "多步反应势能图与决速步识别",
    "concept": "A multistep reaction energy profile maps each elementary step to a transition-state peak and each reaction intermediate to a potential-energy valley, identifying the rate-determining step via activation energy barriers while preserving overall ΔH.",
    "conceptZh": "多步反应势能图（Multistep Reaction Energy Profile）把复杂反应机理直接可视化：山峰个数 = 基元步骤数（过渡态数），两峰之间的山谷 = 反应中间体（Intermediate），各步活化能均须从本步起点量至本步峰顶，而总焓变 ΔH 仍仅由最终产物与初始反应物的势能差决定。",
    "goals": [
      "5.10.A Represent the activation energy and overall energy change in a multistep reaction with a reaction energy profile.",
      "5.10.A.1 Determine the number of elementary steps, transition states, and intermediates from peaks and valleys on a multistep reaction energy profile.",
      "5.10.A.2 Calculate individual step activation energies (Eₐ,₁, Eₐ,₂, ...), identify the rate-determining step (slow step), and compute both step enthalpies and overall ΔH."
    ],
    "terms": [
      [
        "Multistep Reaction Energy Profile",
        "多步反应势能曲线",
        "A potential energy diagram featuring multiple peaks (transition states) separated by local energy minima (intermediates), representing a multistep reaction mechanism（包含多个峰顶过渡态与峰间谷底中间体、对应多步机理的势能曲线）。"
      ],
      [
        "Potential Energy Valley (Intermediate)",
        "势能谷 / 反应中间体",
        "A local minimum between two transition-state peaks corresponding to a real, bonded intermediate species with finite lifetime; number of intermediates = number of steps − 1（位于两峰之间的局部势能极小值，对应有完整化学键的中间体，数量恒等于步数减 1）。"
      ],
      [
        "Step Activation Energy (Eₐ,ᵢ)",
        "分步活化能",
        "The energy barrier for elementary step i, measured from the energy plateau immediately preceding peak i (reactants for Step 1; intermediate for Step 2) up to transition state TSᵢ（第 i 步从其自身起点平台爬至对应峰顶 TSᵢ 所需的势能差）。"
      ],
      [
        "Rate-Determining Barrier",
        "决速能垒",
        "In a multistep profile, the step with the highest activation barrier (and highest-energy transition state relative to reactants) acts as the slow rate-determining step（势能图上能垒最大、对应最高过渡态屏障的步骤构成慢决速步）。"
      ],
      [
        "Path Independence of Overall ΔH",
        "总焓变的途径无关性（盖斯定律）",
        "Overall ΔH = E(Products) − E(Reactants) = ΔH₁ + ΔH₂ + ..., completely independent of the number of steps or heights of transition states（总焓变等于各分步焓变之和且只取决于始末态，与步数和峰高无关）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把峰顶纵坐标（如 TS₁ = 110 kJ/mol）直接当成 Eₐ,₁，漏减起始反应物势能（40 kJ/mol）导致算出 110 而非正确的 70 kJ/mol！",
      "⚠️ 易错点 2：计算第二步活化能 Eₐ,₂ 时误减反应物势能 E(R) 而非中间体势能 E(Int)。记住第二步是从中间体山谷出发往上爬的！",
      "⚠️ 易错点 3：误把第一步焓变 ΔH₁ = E(Int) − E(R) 当成总反应焓变 ΔH，或数谷数时把起点的反应物平台和终点的产物平台也算成了中间体。",
      "⚠️ 易错点 4：只看峰的绝对高度而忽略局部能垒，或在匹配“快前平衡 + 慢第二步”机理时画错 TS₁ 与 TS₂ 的相对高低。"
    ]
  },
  "chemistry:5.11": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 5 · Topic 5.11",
    "titleEn": "Catalysis",
    "titleZh": "催化剂机理与均相/非均相催化",
    "concept": "A catalyst accelerates a chemical reaction without being permanently consumed by providing an alternative reaction mechanism with a lower activation energy, leaving overall thermodynamic quantities (ΔH, ΔG, K) unchanged.",
    "conceptZh": "催化剂（Catalyst）之所以加快反应且自身无净消耗，本质在于它改变了反应路径——提供了活化能 Eₐ 更低的全新反应机理（Alternative Pathway），从而同幅度降低正逆活化能、增大有效碰撞占比；但催化剂绝不改变反应焓变 ΔH、平衡常数 K 或产物总产量。",
    "goals": [
      "5.11.A Explain the relationship between the effect of a catalyst on a reaction and changes in the reaction mechanism.",
      "5.11.A.1 Explain on both energy profiles and Maxwell-Boltzmann curves how a catalyst lowers forward and reverse Eₐ equally via an alternate pathway without changing ΔH or yield.",
      "5.11.A.2 Compare the particulate mechanisms of homogeneous catalysis (acid-base / redox intermediates), heterogeneous catalysis (surface adsorption and bond weakening), and enzymatic catalysis (active-site orientation)."
    ],
    "terms": [
      [
        "Catalyst (Kinetic Mechanism)",
        "催化剂（机理定义）",
        "A substance that increases reaction rate without net consumption by providing an alternative reaction pathway with a lower activation energy Eₐ（通过提供更低活化能的新反应途径来加快反应速率、在反应前后无净消耗的物质）。"
      ],
      [
        "Alternative Reaction Pathway",
        "替代反应途径 / 新机理",
        "A different sequence of elementary steps (often involving covalent or surface-bound catalyst intermediates) whose highest activation barrier is lower than the uncatalyzed pathway（由催化剂引入的新基元步骤序列，其最高活化能垒低于无催化途径）。"
      ],
      [
        "Homogeneous Catalysis",
        "均相催化",
        "Catalysis in which the catalyst exists in the same phase as the reactants (e.g., aqueous H⁺ acid-base catalysis, aqueous I⁻ decomposing H₂O₂, or gaseous Cl catalyzing O₃ breakdown)（催化剂与反应物处于同一相态，通常通过生成可溶/气态中间体并再生催化剂来降低能垒）。"
      ],
      [
        "Heterogeneous Catalysis",
        "非均相催化",
        "Catalysis in which the catalyst is in a different phase from the reactants—typically a solid metal/oxide surface (Pt, Pd, Ni, MnO₂) where reactant molecules adsorb, weakening existing bonds before reacting and desorbing（催化剂与反应物异相，多为固体表面吸附反应物并削弱旧键，反应后产物脱附）。"
      ],
      [
        "Enzymatic Catalysis",
        "酶催化",
        "Biological catalysis in which protein enzymes bind substrates at a specific active site, enforcing optimal collision orientation and stabilizing the transition state to lower Eₐ（生物酶通过活性位点特异性结合底物、精确锁定碰撞取向并稳定过渡态来大幅降低 Eₐ）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：在 AP FRQ 中只写“the catalyst lowers the activation energy”而不提“by providing an alternative reaction mechanism/pathway”。College Board 评分细则常明确要求点出“替代机理/途径”！",
      "⚠️ 易错点 2：误以为催化剂只降低正向活化能 Eₐ,fwd 而保持逆向活化能 Eₐ,rev 不变。如果只降正向不降逆向，ΔH 就会改变，违背热力学第一定律（状态函数本质）！",
      "⚠️ 易错点 3：误以为催化剂能提高最终产物总产量或推动平衡向右移动。催化剂只缩短达到平衡的时间，绝不改变平衡位置（K 不变）。",
      "⚠️ 易错点 4：混淆“升温”与“加催化剂”在麦克斯韦-玻尔兹曼分布上的区别：升温移动曲线（不动 Eₐ 线）；加催化剂左移 Eₐ 线（不动曲线，不改变分子平均动能）！"
    ]
  },
  "chemistry:6.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.1",
    "titleEn": "Endothermic and Exothermic Processes",
    "titleZh": "吸热与放热过程：系统与环境",
    "concept": "Chemical reactions and physical changes absorb or release thermal energy depending on the net balance between energy required to break initial bonds or intermolecular forces and energy released when new attractions form.",
    "conceptZh": "化学反应与物理变化（相变、溶解）的吸热或放热本质，取决于“破坏原有化学键/分子间作用力吸收的能量”与“形成新化学键/作用力释放的能量”之差；实验中最关键的是分清温度计测的是环境（surroundings）而非系统（system）的势能。",
    "goals": [
      "6.1.A Explain the relationship between experimental observations and energy changes associated with a chemical or physical transformation.",
      "6.1.A.1 Distinguish between the system and the surroundings to interpret thermometer temperature changes in aqueous reactions, dissolutions, and phase changes.",
      "6.1.A.2 Explain at the particulate level that breaking bonds or overcoming IMFs is always endothermic (+), whereas forming bonds or IMFs is always exothermic (−)."
    ],
    "terms": [
      [
        "System",
        "系统 / 体系",
        "The specific chemical species undergoing a reaction or physical change (e.g., reacting solute molecules or a substance changing phase)（发生化学反应或物理变化的指定物质本身）。"
      ],
      [
        "Surroundings",
        "环境",
        "Everything outside the system that can exchange thermal energy with it—crucially including the water/solution, calorimeter, thermometer, and room air（除系统之外能与系统交换热量的全部介质，水溶液反应中溶剂水和温度计均属于环境）。"
      ],
      [
        "Exothermic Process",
        "放热过程",
        "A process in which thermal energy flows from the system to the surroundings (ΔH < 0, q_sys < 0), causing the temperature of the surroundings to increase（热量由系统流向环境，ΔH < 0，导致周围溶液或空气温度升高）。"
      ],
      [
        "Endothermic Process",
        "吸热过程",
        "A process in which thermal energy flows from the surroundings into the system (ΔH > 0, q_sys > 0), causing the temperature of the surroundings to decrease（热量由环境流入系统，ΔH > 0，导致周围溶液或空气温度下降）。"
      ],
      [
        "Enthalpy of Solution (ΔH°soln)",
        "溶解焓",
        "The net enthalpy change when a solute dissolves in a solvent, equal to the sum of breaking solute–solute attractions (+), breaking solvent–solvent attractions (+), and forming solute–solvent attractions (−)（溶质溶解过程的总焓变，等于拆开溶质间与溶剂间作用力吸热加上形成溶质—溶剂作用力放热的代数和）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“温度计读数下降”错当成“放热反应”。温度计测的是环境（溶液），溶液降温说明热量被系统“吸走”了，因此该过程是吸热（endothermic, ΔH > 0）。",
      "⚠️ 易错点 2：受初中或生物课误导写出“断键释放能量”。AP 化学阅卷严格要求：破坏任何化学键或分子间作用力都必须吸收能量（endothermic），只有形成化学键或作用力才会释放能量（exothermic）。",
      "⚠️ 易错点 3：混淆相变方向。水在冰箱里结冰（freezing）或水蒸气在冷玻璃上凝结（condensation）都是放热过程（ΔH < 0），因为分子间重新形成氢键向外释放能量。"
    ]
  },
  "chemistry:6.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.2",
    "titleEn": "Energy Diagrams",
    "titleZh": "反应焓变与能量图",
    "concept": "Reaction energy diagrams map the potential energy of a chemical system along the reaction coordinate, visually linking the enthalpy change (ΔH) to the vertical offset between reactants and products and the activation energy (Ea) to the peak transition-state barrier.",
    "conceptZh": "反应能量图（势能—反应进程图）将化学反应的热力学信息（ΔH = 产物势能 − 反应物势能）与动力学信息（正逆反应活化能 Ea、过渡态峰高以及催化剂降垒效应）直观呈现于同一坐标系中。",
    "goals": [
      "6.2.A Represent a chemical or physical transformation with an energy diagram.",
      "6.2.A.1 Interpret and construct potential energy diagrams for endothermic and exothermic transformations, labeling reactants, products, transition state, activation energy (Ea), and ΔH.",
      "6.2.A.2 Calculate forward and reverse activation energies and ΔH from energy diagram levels, and depict how a catalyst lowers Ea without altering ΔH."
    ],
    "terms": [
      [
        "Energy Diagram (Reaction Coordinate Diagram)",
        "反应能量图 / 反应进程势能图",
        "A plot of potential energy (or enthalpy) on the vertical axis versus reaction progress (reaction coordinate) on the horizontal axis（纵轴为势能/焓、横轴为反应进程的能量变化图）。"
      ],
      [
        "Activation Energy (Ea)",
        "活化能",
        "The minimum energy barrier that colliding reactant particles must overcome to reach the transition state, always a positive quantity: Ea = PE(transition state) − PE(reactants)（反应物到达过渡态必须跨越的最小能量壁垒，恒为正值）。"
      ],
      [
        "Transition State (Activated Complex)",
        "过渡态 / 活化络合物",
        "The highest-energy, unstable atomic arrangement at the peak of an energy diagram where old bonds are partially broken and new bonds are partially formed（位于能量图峰顶、旧键部分断裂而新键部分形成的高能不稳定构型）。"
      ],
      [
        "Enthalpy Change of Reaction (ΔH)",
        "反应焓变",
        "The vertical potential energy difference between products and reactants, ΔH = H(products) − H(reactants), which is negative for exothermic and positive for endothermic processes（产物与反应物势能平台之间的垂直高度差，放热为负、吸热为正）。"
      ],
      [
        "Catalyst",
        "催化剂",
        "A substance that increases reaction rate by providing an alternative pathway with a lower activation energy (Ea) for both forward and reverse reactions while leaving reactant/product energies and ΔH unchanged（提供更低活化能新路径的物质，同时等量降低正、逆反应活化能，但绝不改变 ΔH）。"
      ],
      [
        "Reaction Intermediate",
        "反应中间体",
        "A transient chemical species occupying a local energy minimum (valley) between two transition-state peaks in a multistep reaction energy diagram（多步反应能量图中位于两个过渡态峰之间的局部谷底物种，与位于峰顶的过渡态不同）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“过渡态的绝对纵坐标”错当成活化能 Ea。活化能是“峰顶与反应物平台之间的高度差”（PE_TS − PE_react），绝不是从 y = 0 算起的绝对高度！",
      "⚠️ 易错点 2：画催化曲线时把反应物或产物平台也画低了。催化剂只改变反应路径与过渡态高度，不改变反应物和产物的势能，因此 ΔH 保持不变。",
      "⚠️ 易错点 3：把逆反应活化能 Ea,rev 算成负数，或把吸热反应的 ΔH 画成大于 Ea,fwd。记住正、逆活化能恒为正值，且吸热反应必然满足 Ea,fwd = ΔH + Ea,rev > ΔH。"
    ]
  },
  "chemistry:6.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.3",
    "titleEn": "Heat Transfer and Thermal Equilibrium",
    "titleZh": "热传递与热平衡",
    "concept": "When two bodies at different temperatures make thermal contact, higher-kinetic-energy particles in the warmer body transfer kinetic energy via collisions to lower-kinetic-energy particles in the cooler body until both reach thermal equilibrium at a common temperature and equal average kinetic energy.",
    "conceptZh": "温度是微粒平均动能的宏观量度；不同温度的两个物体接触时，高温物体中平均动能更大的微粒通过界面碰撞将动能传递给低温物体微粒，直至双方温度相等、平均动能相等、净热流为零（达到热平衡）。",
    "goals": [
      "6.3.A Explain the relationship between the transfer of thermal energy and molecular collisions.",
      "6.3.A.1 Describe at the particulate level how collisions between particles of warmer and cooler bodies drive spontaneous thermal energy transfer from higher T to lower T.",
      "6.3.A.2 Define thermal equilibrium as equal temperature and equal average kinetic energy (with ongoing collisions but zero net energy transfer), while distinguishing average kinetic energy from average molecular speed."
    ],
    "terms": [
      [
        "Thermal Energy",
        "热能",
        "The total kinetic energy associated with the random motion of all particles in a sample; an extensive property that depends on temperature, mass, and substance identity（样品内所有微粒无规则运动的总动能，为广延性质，取决于温度、质量和物质种类）。"
      ],
      [
        "Temperature (T)",
        "温度",
        "A macroscopic measure proportional to the average translational kinetic energy of the particles in a sample; an intensive property independent of sample size（与微粒平均平动动能成正比的宏观强度性质，与样品质量无关）。"
      ],
      [
        "Heat (q)",
        "热量 / 热传递",
        "The transfer of thermal energy between two bodies due to a temperature difference, flowing spontaneously from the warmer body to the cooler body via particle collisions（因温差而发生的能量传递过程，自发由高温流向低温）。"
      ],
      [
        "Thermal Equilibrium",
        "热平衡",
        "The state reached when two bodies in thermal contact arrive at the same final temperature (T_f), so their particles have equal average kinetic energy and net heat flow drops to zero (q_net = 0)（两接触物体温度相等的状态：微粒平均动能相等，碰撞仍在发生但双向能量传递抵消，净热流为零）。"
      ],
      [
        "Energy Conservation in Thermal Contact",
        "绝热接触能量守恒",
        "In an isolated two-body system, the thermal energy lost by the warmer body equals the thermal energy gained by the cooler body: q_hot + q_cold = 0（在孤立绝热系统中，高温物体失去的热量在数值上严格等于低温物体吸收的热量）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为达到热平衡后“微粒不再碰撞”或“能量交换完全停止”。正确表述是：微粒仍持续发生碰撞并交换能量，只是两个方向的能量传递速率相等，净传递（net transfer）为零。",
      "⚠️ 易错点 2：把“相等的温度”等同于“相等的平均微粒速率”或“相等的总热能”。同温度仅保证平均动能（KE_avg）相同；轻粒子速率更快，且质量更大或比热容更高的物体储存更多总热能。",
      "⚠️ 易错点 3：误以为热平衡终温一定是两初温的算术平均。仅当两物体热容（m₁c₁ = m₂c₂）恰好相等时，终温才是初温中点；金属入水时终温永远远靠近水的初温。"
    ]
  },
  "chemistry:6.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.4",
    "titleEn": "Heat Capacity and Calorimetry",
    "titleZh": "比热容与咖啡杯量热法",
    "concept": "Calorimetry quantifies heat absorbed or released during heating, cooling, dissolution, or aqueous reactions using q = mcΔT and energy conservation between the reacting system and the calorimeter solution.",
    "conceptZh": "量热法（Calorimetry）利用 q = mcΔT 与能量守恒（q_rxn = −q_soln 或 q_metal = −q_water），通过测量水或溶液的精准温差 ΔT 来测定未知金属比热容与恒压反应焓变 ΔH；实验误差方向分析更是 AP FRQ 的超高频核心考点。",
    "goals": [
      "6.4.A Calculate the heat q absorbed or released by a system undergoing heating/cooling based on the amount of the substance, the heat capacity, and the change in temperature.",
      "6.4.A.1 Apply q = mcΔT to metal-in-water calorimetry and coffee-cup (constant-pressure) calorimetry to compute unknown specific heat capacities and molar enthalpies (ΔH_rxn).",
      "6.4.A.2 Evaluate laboratory sources of error in calorimetry (such as heat loss to surroundings or omitted solute mass) and justify their directional impact on calculated results."
    ],
    "terms": [
      [
        "Specific Heat Capacity (c)",
        "比热容",
        "The amount of heat required to raise the temperature of 1 gram of a substance by 1 °C (or 1 K), with units J/(g·°C) or J/(g·K); an intensive property（使 1 g 物质温度升高 1 °C 所需的热量，为强度性质，水的比热容为 4.18 J/(g·°C)）。"
      ],
      [
        "Heat Capacity (C)",
        "热容",
        "The amount of heat required to raise the temperature of an entire object or calorimeter by 1 °C (C = m·c, units J/°C); an extensive property（使整个物体或量热计升温 1 °C 所需的热量，为广延性质）。"
      ],
      [
        "Coffee-Cup Calorimeter",
        "咖啡杯量热计（恒压量热计）",
        "An insulated polystyrene cup open to constant atmospheric pressure used to measure aqueous heats of reaction or dissolution where q_p = ΔH（敞口恒压绝热量热装置，测得恒压热直接对应反应焓变 ΔH）。"
      ],
      [
        "Temperature Change (ΔT)",
        "温度变化",
        "Always defined as final temperature minus initial temperature, ΔT = T_final − T_initial; positive for warming and negative for cooling, numerically identical in °C and K（恒定义为末温减初温，摄氏温差与开尔文温差数值完全相等）。"
      ],
      [
        "Calorimetric Error Analysis",
        "量热实验误差分析",
        "Determining how unmeasured heat exchange with room air/cup or mass/molarity mistakes shift the measured ΔT and consequently bias the calculated c_metal or ΔH_rxn（追踪实验缺陷如何改变实测 ΔT，进而推导最终计算值偏大还是偏小）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：混合两种 50.0 mL 溶液做中和量热时，把 m_soln 错代成 50.0 g 而不是 100.0 g，导致算出的 |ΔH| 刚好缩水一半！",
      "⚠️ 易错点 2：忘记给 q_rxn 反号或把 J 直接当 kJ。溶液升温（ΔT > 0）意味着 q_soln > 0，而反应本身是放热的，必须加负号使 ΔH_rxn < 0。",
      "⚠️ 易错点 3：在误差分析中混淆“more negative”与“greater”。放热反应漏热后，实测 |ΔT| 变小，ΔH 从 −56 kJ/mol 变成 −48 kJ/mol——数值在数轴上变大（less negative），但放热绝对值（magnitude）变小！"
    ]
  },
  "chemistry:6.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.5",
    "titleEn": "Energy of Phase Changes",
    "titleZh": "相变潜热与加热曲线",
    "concept": "During a phase transition at constant pressure, thermal energy added or removed changes the system's potential energy by overcoming or forming intermolecular forces at constant temperature (q = nΔH_phase), producing horizontal plateaus on heating and cooling curves.",
    "conceptZh": "加热/冷却曲线（T–q 图）清晰区分了两类能量去向：斜线段改变温度与微粒平均动能（显热 q = mcΔT），水平平台段温度恒定、全部能量用于拆解或建立分子间作用力而改变势能（潜热 q = nΔH_fus 或 nΔH_vap）。",
    "goals": [
      "6.5.A Explain changes in the heat q absorbed or released by a system undergoing a phase transition based on the relationship between the molar heat of phase change and the amount of the substance.",
      "6.5.A.1 Interpret sloped segments and horizontal plateaus on a heating or cooling curve in terms of kinetic energy, potential energy, specific heat capacity, and intermolecular forces.",
      "6.5.A.2 Calculate total heat transferred across multistep heating or cooling pathways combining temperature changes and phase transitions, and explain why ΔH_vap > ΔH_fus."
    ],
    "terms": [
      [
        "Heating Curve",
        "加热曲线",
        "A graph of temperature versus heat added (or time at constant heating rate) showing sloped single-phase warming segments alternating with flat phase-change plateaus（温度随加入热量变化的曲线，斜段升温、平段相变；AP 考纲重点考查加热曲线而非 P–T 相图定量计算）。"
      ],
      [
        "Molar Enthalpy of Fusion (ΔH(fus))",
        "摩尔熔化焓",
        "The heat required to melt 1 mole of a solid into a liquid at its melting point (always positive; freezing has ΔH_freeze = −ΔH_fus)（熔点下使 1 mol 固体熔化为液体所吸收的热量，恒为正值）。"
      ],
      [
        "Molar Enthalpy of Vaporization (ΔH(vap))",
        "摩尔汽化焓",
        "The heat required to vaporize 1 mole of a liquid into a gas at its boiling point (always positive and significantly larger than ΔH_fus; condensation has ΔH_cond = −ΔH_vap)（沸点下使 1 mol 液体完全汽化为气体所吸收的热量，远大于熔化焓）。"
      ],
      [
        "Kinetic vs. Potential Energy on a Heating Curve",
        "加热曲线上的动能与势能分工",
        "Sloped segments change average kinetic energy (temperature changes), whereas horizontal plateaus keep average kinetic energy constant and change potential energy as IMFs are broken or formed（斜段变平均动能、平段变势能而温度不变）。"
      ],
      [
        "Phase Transition Plateau",
        "相变水平平台",
        "A constant-temperature region where two phases coexist in equilibrium (solid + liquid at the melting point; liquid + gas at the boiling point) while latent heat is absorbed or released（两相共存的恒温区，平台长度正比于该相变的潜热大小）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把焦耳（J）与千焦（kJ）直接相加！例如把 11,300 J 和 81.4 kJ 相加错写成 11,381 kJ——多段求和前必须把 J 除以 1000 统一成 kJ。",
      "⚠️ 易错点 2：误认为相变平台中分子共价键断裂。加热曲线上的熔化与沸腾（针对分子晶体如 H₂O）破坏的是分子间作用力（IMFs，如氢键），绝不是分子内部的 O–H 共价键！",
      "⚠️ 易错点 3：在计算液态水汽化吸热时忘记乘以摩尔数 n，或把不同相的比热容混用（例如给冰升温时误用了液态水的 4.18 J/(g·°C)）。"
    ]
  },
  "chemistry:6.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.6",
    "titleEn": "Introduction to Enthalpy of Reaction",
    "titleZh": "反应焓变与化学计量计算",
    "concept": "The enthalpy of reaction (ΔH°rxn) is an extensive thermodynamic quantity expressed per mole of reaction events (kJ/mol rxn) as written in a balanced thermochemical equation, allowing heat transferred to be computed directly from stoichiometric mole ratios and the limiting reactant.",
    "conceptZh": "反应焓变 ΔH°rxn（单位 kJ/mol rxn）是与配平热化学方程式系数严格绑定的广延量；把热量当成反应方程式中的“计量项”，即可通过质量→摩尔→限量反应物→热量的标准化学计量链条精确求解任意反应规模的吸放热量。",
    "goals": [
      "6.6.A Calculate the heat q absorbed or released by a system undergoing a chemical reaction in relationship to the amount of the reacting substance in moles and the molar enthalpy of reaction.",
      "6.6.A.1 Interpret the unit kJ/mol rxn relative to each stoichiometric coefficient in a balanced thermochemical equation and scale or reverse ΔH°rxn accordingly.",
      "6.6.A.2 Integrate mass-to-mole conversions and limiting-reactant identification with ΔH°rxn to determine total heat released or absorbed."
    ],
    "terms": [
      [
        "Enthalpy of Reaction (ΔH°rxn)",
        "反应焓变",
        "The enthalpy change associated with the exact molar quantities written in a balanced chemical equation at standard conditions, typically reported in kJ/mol rxn（按配平热化学方程式所写计量系数进行 1 mol 反应事件时的标准焓变）。"
      ],
      [
        "Moles of Reaction (mol rxn)",
        "反应进度摩尔数",
        "One mole of reaction events corresponding to consuming/producing the exact stoichiometric coefficient in moles of every species in the balanced equation（对应于方程式中各物质系数倍摩尔数的“一轮标准反应”）。"
      ],
      [
        "Thermochemical Equation",
        "热化学方程式",
        "A balanced chemical equation that explicitly specifies the physical states (s, l, g, aq) of all species together with the corresponding ΔH°rxn value（同时标明配平系数、所有物质聚集状态以及对应 ΔH°rxn 的化学方程式）。"
      ],
      [
        "Extensive Property of Enthalpy",
        "焓的广延性",
        "Because ΔH scales directly with the amount of substance reacting, multiplying a balanced equation by factor k multiplies ΔH by k, and reversing the equation negates the sign of ΔH（方程式系数乘以 k 则 ΔH 乘以 k；方程式颠倒则 ΔH 反号）。"
      ],
      [
        "Limiting-Reactant Thermochemistry",
        "限量反应物热化学计算",
        "When quantities of two or more reactants are provided, the total heat absorbed or released is strictly governed by the reactant that yields the fewest moles of reaction (limiting reactant)（给定多种反应物时，必须先求限量反应物，反应放热或吸热总量严格由限量反应物决定）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：忘记除以方程式中的计量系数！例如看到 2 C₄H₁₀ 的 ΔH° = −5316 kJ/mol rxn，直接拿 n(C₄H₁₀) 乘 −5316，导致结果整整大了一倍。",
      "⚠️ 易错点 2：同时给出两种反应物时，随手拿第一个（或摩尔数更小的）反应物直接算热量，却没有除以各自系数判断真正的限量反应物！",
      "⚠️ 易错点 3：逆反应换算时漏掉系数或把乘除写反，例如求分解 2 NH₃ 吸热 230 kJ 需多少摩尔 NH₃ 时，漏乘 NH₃ 前面的系数 2。"
    ]
  },
  "chemistry:6.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.7",
    "titleEn": "Bond Enthalpies",
    "titleZh": "键能估算反应焓变",
    "concept": "The enthalpy change of a gas-phase reaction can be estimated by subtracting the total bond enthalpy released in forming product bonds from the total bond enthalpy absorbed in breaking reactant bonds.",
    "conceptZh": "键能法利用“断反应物旧键吸热（+）+ 成产物新键放热（−）”估算气相反应的焓变 ΔH°rxn ≈ Σ(断键键能) − Σ(成键键能)；牢记它是整个热化学中唯一“反应物减产物”的公式，且动笔前必须先画全路易斯结构！",
    "goals": [
      "6.7.A Calculate the enthalpy change of a reaction based on the average bond energies of bonds broken and formed in the reaction.",
      "6.7.A.1 Draw accurate Lewis structures to count all single, double, and triple bonds broken in reactants and formed in products.",
      "6.7.A.2 Apply ΔH°rxn ≈ Σ(Bond Enthalpies broken) − Σ(Bond Enthalpies formed) to estimate ΔH°rxn or solve for an unknown bond enthalpy, and explain why the result is approximate and strictly for gases."
    ],
    "terms": [
      [
        "Average Bond Enthalpy (Bond Energy)",
        "平均键能",
        "The average enthalpy required to homolytically break 1 mole of a specific covalent bond in gaseous molecules (always a positive value, in kJ/mol)（在气相分子中断开 1 mol 指定共价键所需的平均能量，恒为正值）。"
      ],
      [
        "Bonds Broken (Reactants)",
        "断裂的旧键（反应物侧）",
        "All covalent bonds in the reactant molecules that must be disrupted during the reaction; breaking bonds is always endothermic (+)（反应物中被拆开的共价键，过程必吸热，在公式中取正号）。"
      ],
      [
        "Bonds Formed (Products)",
        "形成的新键（产物侧）",
        "All covalent bonds newly created in the product molecules; forming bonds is always exothermic (−)（产物中新生成的共价键，过程必放热，在公式中取负号）。"
      ],
      [
        "Bond Order vs. Bond Enthalpy",
        "键级与键能关系",
        "For the same pair of bonded atoms, triple bonds have the highest bond enthalpy and shortest length, followed by double bonds, then single bonds (e.g., C≡C > C=C > C–C), though a double bond is NOT simply twice a single bond（同种原子间三键 > 双键 > 单键，但双键键能绝不等于两倍单键键能）。"
      ],
      [
        "Gas-Phase Approximation",
        "气相近似局限",
        "Bond-enthalpy estimates differ slightly from experimental ΔH°rxn because tabulated bond energies are averages across diverse molecules, and differ substantially if liquids or solids are present because IMFs (ΔH_vap / ΔH_fus) are omitted（表查键能为多分子平均值且仅适用于全气相，若含液/固态则会遗漏相变潜热）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把键能公式错背成“Products − Reactants”！这会导致最终答案符号完全相反（如把 −124 kJ/mol 错算成 +124 kJ/mol）。记住：键能 = 断 − 成（Reactants − Products）。",
      "⚠️ 易错点 2：没画路易斯结构就凭感觉数键！最常错的是把 O₂ 当成 O–O 单键、把 CO₂ 误算成只有 1 个 C=O 键、把 2 H₂O 误算成 2 个而非 4 个 O–H 键，或把 C=C 双键拆成 2 个 C–C 单键来查表。",
      "⚠️ 易错点 3：反求未知键能时忘记除以该键的出现次数（如 CO₂ 中有 2 个 C=O 键，算出 2x = 1598 后忘了 ÷2 得 799 kJ/mol）。"
    ]
  },
  "chemistry:6.8": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.8",
    "titleEn": "Enthalpy of Formation",
    "titleZh": "标准生成焓计算反应焓",
    "concept": "The standard enthalpy of any chemical or physical process can be calculated exactly from tabulated standard enthalpies of formation using ΔH°rxn = ΣnΔH°f(products) − ΣmΔH°f(reactants), where every element in its standard reference state has ΔH°f = 0.",
    "conceptZh": "标准生成焓（ΔH°f）定义为标准状态下由最稳定单质生成恰好 1 mol 某物质的焓变；利用 AP 公式表上的 ΔH°rxn = ΣΔH°f(产物) − ΣΔH°f(反应物)（务必乘以配平系数），可高精度计算任意反应的 ΔH°rxn（包括固液气多相体系）。",
    "goals": [
      "6.8.A Calculate the enthalpy change for a chemical or physical process based on the standard enthalpies of formation.",
      "6.8.A.1 Write and identify standard formation reactions producing exactly 1 mole of a substance from elements in their standard reference states, recognizing that ΔH°f = 0 kJ/mol for elements in their standard states.",
      "6.8.A.2 Calculate ΔH°rxn or solve for an unknown ΔH°f using ΔH°rxn = ΣnΔH°f(products) − ΣmΔH°f(reactants), attending carefully to physical states, stoichiometric coefficients, and negative signs."
    ],
    "terms": [
      [
        "Standard Enthalpy of Formation (ΔH°f)",
        "标准摩尔生成焓",
        "The enthalpy change when exactly 1 mole of a substance is formed from its constituent elements in their most stable reference forms under standard conditions (1 atm, 298 K, 1 M)（标准状态下由最稳定单质生成恰好 1 mol 某化合物或非标准态单质的焓变）。"
      ],
      [
        "Standard Reference State of an Element",
        "元素的标准参考态",
        "The most thermodynamically stable physical form and allotrope of an element at 1 atm and 298 K—for which ΔH°f = 0 kJ/mol by definition (e.g., O₂(g), Br₂(l), I₂(s), C(s, graphite), Hg(l), Fe(s))（1 atm、298 K 下元素最稳定形态，定义其 ΔH°f = 0）。"
      ],
      [
        "Standard Conditions (°)",
        "标准热力学状态",
        "Gases at 1 atm (or 1 bar), dissolved solutes at 1 M concentration, and pure solids/liquids in their pure standard forms, typically tabulated at 298 K (25 °C)（气体 1 atm、溶液 1 M、纯固/液相，常于 298 K 测表；注意区别于气体 STP 的 273 K！）。"
      ],
      [
        "State Function",
        "状态函数",
        "A property (such as enthalpy H) whose change depends solely on the initial and final states of the system and not on the pathway taken, justifying the ΣProducts − ΣReactants formula（变化量只取决于初末状态而与路径无关的物理量）。"
      ],
      [
        "Phase-Specific ΔH°f",
        "物态敏感的生成焓",
        "Different phases of the same compound have distinct ΔH°f values (e.g., ΔH°f[H₂O(l)] = −285.8 kJ/mol vs. ΔH°f[H₂O(g)] = −241.8 kJ/mol), differing exactly by ΔH_vap（同一物质不同相态的生成焓数值不同，查表时必核对 (s)/(l)/(g)/(aq)）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：双负号算错！例如 −2326 − (−104) 本应等于 −2222，许多学生漏加括号错算成 −2326 − 104 = −2430。",
      "⚠️ 易错点 2：把非标准态单质错当成 ΔH°f = 0！注意 Br₂(g)、I₂(g)、O₃(g)、O(g)、C(diamond) 都不是 298 K 下的标准态，它们的 ΔH°f 都不等于 0（只有 Br₂(l)、I₂(s)、O₂(g)、C(graphite) 为 0）。",
      "⚠️ 易错点 3：忘记乘以（或反求时忘记除以）化学计量系数，或者与 Topic 6.7 键能公式搞混写成了 Reactants − Products。"
    ]
  },
  "chemistry:6.9": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 6 · Topic 6.9",
    "titleEn": "Hess's Law",
    "titleZh": "盖斯定律与热化学方程组合",
    "concept": "Because enthalpy is a state function, if a chemical or physical process can be expressed as the sum of a sequence of steps, the overall enthalpy change equals the algebraic sum of the enthalpy changes of those individual steps, regardless of the pathway taken.",
    "conceptZh": "由于焓（H）是只取决于初末状态的状态函数，任何目标反应的 ΔH° 均可通过对已知热化学方程式进行翻转（ΔH 反号）、缩放（ΔH 同倍乘除）并相加（ΔH 直接相加）精确求出——这就是解决无法直接量热反应的盖斯定律（Hess's Law）。",
    "goals": [
      "6.9.A Represent a chemical or physical process as a sequence of steps and explain the relationship between the enthalpy of a chemical or physical process and the sum of the enthalpies of the individual steps.",
      "6.9.A.1 Manipulate given thermochemical equations (reversing and scaling) so that intermediate species cancel and the summed equation matches the target reaction, summing the adjusted ΔH values.",
      "6.9.A.2 Interpret enthalpy cycles (such as stepwise dissolution or Born–Haber cycles) using the state-function nature of enthalpy."
    ],
    "terms": [
      [
        "Hess's Law",
        "盖斯定律",
        "The principle that the total enthalpy change for a reaction is the same whether it occurs in one step or in a series of steps: ΔH_overall = Σ ΔH_steps（反应总焓变只取决于始末态而与分步途径无关，等于各分步焓变之和）。"
      ],
      [
        "State Function Independence",
        "状态函数路径无关性",
        "Enthalpy depends strictly on the identity, amounts, and physical states of the initial reactants and final products—even hypothetical intermediate steps that do not physically occur in the beaker yield the exact same ΔH（焓变与反应机理或中间路径无关，即便设计假想气态离子中间态也严格成立）。"
      ],
      [
        "Equation Manipulation Rules",
        "热化学方程代数规则",
        "Reversing an equation negates ΔH (−ΔH); multiplying/dividing an equation by factor c multiplies/divides ΔH by c (c·ΔH); adding equations adds their ΔH values（反向变号、缩放同乘、相加求和）。"
      ],
      [
        "Cancellation of Intermediates",
        "中间物种对消验证",
        "Species appearing in equal molar amounts AND identical physical states on opposite sides (reactant side of one step, product side of another) cancel cleanly when equations are added（出现在相反两侧且系数与相态完全一致的物种相加时相互抵消）。"
      ],
      [
        "Enthalpy Cycle (e.g., Dissolution / Born–Haber Cycle)",
        "热力学焓循环",
        "A closed-loop visual representation of Hess's law connecting two pathways between identical initial and final states, such as solid lattice dissociation + ion hydration = overall enthalpy of solution（用闭合能量循环展示同一初末态的两条等价路径）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：翻转或缩放方程时忘了同步改变 ΔH 的正负号或倍数（例如把反应乘以 2 或除以 2，却仍然用原 ΔH 相加）。",
      "⚠️ 易错点 2：把盖斯定律与 Unit 7 平衡常数 K 的组合规则搞混！记住：方程反向 ΔH → −ΔH（而 K → 1/K）；方程乘 c 则 ΔH → c·ΔH（而 K → K^c）；方程相加 ΔH 相加（而 K 相乘）。",
      "⚠️ 易错点 3：误把假设性热化学循环当成真实反应机理，例如以为 NaCl 溶解在水中真的会先汽化成气态 Na⁺(g) 和 Cl⁻(g)——盖斯定律成立靠的是“状态函数路径无关”，而非真实经过气态离子。"
    ]
  },
  "chemistry:7.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.1",
    "titleEn": "Introduction to Equilibrium",
    "titleZh": "动态化学平衡基础",
    "concept": "A reversible physical or chemical process in a closed system reaches dynamic equilibrium when the forward and reverse processes occur at equal, nonzero rates so macroscopic properties remain constant.",
    "conceptZh": "在密闭体系中，可逆的物理过程（如蒸发/冷凝、溶解/沉淀）或化学反应达到动态平衡时，正、逆反应速率相等且均不为零；宏观浓度、分压和颜色保持恒定，但反应物与生成物的量并不一定相等。",
    "goals": [
      "7.1.A Explain the relationship between the occurrence of a reversible chemical or physical process, and the establishment of equilibrium, to experimental observations.",
      "7.1.A.1 Distinguish dynamic chemical and physical equilibrium (equal forward and reverse rates) from static completion or equal concentrations.",
      "7.1.A.2 Identify experimental signatures of equilibrium—such as constant color intensity, constant gas pressure, or constant pH over time—in a closed system."
    ],
    "terms": [
      [
        "Reversible Process",
        "可逆过程 / 可逆反应",
        "A physical change or chemical reaction that can proceed simultaneously in both the forward and reverse directions, represented by the double harpoon ⇌（能同时向正、逆两个方向进行的物理或化学变化，用双箭头 ⇌ 表示）。"
      ],
      [
        "Dynamic Equilibrium",
        "动态平衡",
        "The state of a closed reversible system where the rate of the forward process equals the rate of the reverse process (rate(f) = rate(r) > 0), producing zero net macroscopic change（密闭体系中正逆反应速率相等且均大于零、宏观性质不再随时间变化的状态）。"
      ],
      [
        "Closed System",
        "密闭体系",
        "A system that does not exchange matter with its surroundings (though energy may transfer), required so reactants or products cannot escape before equilibrium is established（不与外界交换物质的容器体系，是建立化学或相平衡的必要前提）。"
      ],
      [
        "Phase Equilibrium",
        "相平衡",
        "A physical dynamic equilibrium between two phases of the same substance—such as liquid evaporation and vapor condensation at constant vapor pressure（同一物质两相之间的动态平衡，如密闭容器中液体的蒸发速率等于蒸气冷凝速率）。"
      ],
      [
        "Solubility Equilibrium",
        "溶解平衡",
        "The dynamic equilibrium in a saturated solution in contact with undissolved solid where the rate of dissolution equals the rate of precipitation（饱和溶液中未溶固体存在时，溶质溶解速率等于结晶沉淀速率的动态平衡）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“浓度恒定（constant）”误写成“浓度相等（equal）”。AP 阅卷官明确规定，写 \"concentrations of reactants and products are equal at equilibrium\" 直接 0 分！正确写法是 \"rates are equal, concentrations are constant\"。",
      "⚠️ 易错点 2：把浓度-时间图上两条曲线的“交叉点（intersection）”误判为平衡起点。交叉点仅说明该瞬间两者浓度恰好相等，只要斜率仍不为 0，体系就尚未达平衡；必须等到所有曲线彻底变平（斜率为 0）才是平衡。",
      "⚠️ 易错点 3：误以为宏观颜色、压强不再变化意味着微观分子停止反应。平衡态下正逆反应速率均大于零（dynamic，而非 static），只是净变化为零。"
    ]
  },
  "chemistry:7.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.2",
    "titleEn": "Direction of Reversible Reactions",
    "titleZh": "可逆反应的正逆速率平衡",
    "concept": "The net direction in which a reversible reaction proceeds is governed by the relative magnitudes of the forward and reverse reaction rates until the two rates become equal at equilibrium.",
    "conceptZh": "可逆反应宏观上向哪个方向净推进，完全取决于该瞬间正反应速率与逆反应速率的相对大小：谁更快，体系就朝谁的方向净变化，直至二者速率相等达到平衡。",
    "goals": [
      "7.2.A Explain the relationship between the direction in which a reversible reaction proceeds and the relative rates of the forward and reverse reactions.",
      "7.2.A.1 Predict how reactant and product concentrations change over time when rate(f) > rate(r), rate(r) > rate(f), or rate(f) = rate(r).",
      "7.2.A.2 Relate the equilibrium constant K of an elementary reversible reaction to the ratio of its forward and reverse rate constants (K = kf / kr) and explain why a catalyst changes rates equally without shifting equilibrium."
    ],
    "terms": [
      [
        "Forward Reaction Rate (rate(f))",
        "正反应速率",
        "The rate at which reactants are converted into products; it decreases as reactant concentrations drop during a forward net reaction（反应物转化为生成物的速率，随反应物消耗而减小）。"
      ],
      [
        "Reverse Reaction Rate (rate(r))",
        "逆反应速率",
        "The rate at which products re-form reactants; it increases as product concentrations build up until rate(r) = rate(f)（生成物重新转化回反应物的速率，随生成物积累而增大）。"
      ],
      [
        "Net Direction of Reaction",
        "反应净进行方向",
        "The overall macroscopic direction of chemical change: left-to-right when rate(f) > rate(r), right-to-left when rate(r) > rate(f), and zero net change when rate(f) = rate(r)（宏观净转化方向，由正逆速率差值符号决定）。"
      ],
      [
        "Rate Constant Ratio (kf / kr)",
        "正逆速率常数之比",
        "For an elementary reversible step, setting rate(f) = rate(r) at equilibrium yields Kc = kf / kr, linking reaction kinetics to equilibrium thermodynamics（基元可逆反应平衡时 Kc = kf / kr，揭示动力学与平衡常数的内在联系）。"
      ],
      [
        "Catalyst in Reversible Reactions",
        "可逆反应中的催化剂",
        "A substance that lowers the activation energy (Ea) of both the forward and reverse pathways by the exact same amount, multiplying both kf and kr by the same factor so K = kf / kr is unchanged（等幅降低正逆反应活化能，使正逆速率常数同倍增大，从而加快达平衡但不改变平衡位置或 K）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：混淆速率常数大小（\\(k_f > k_r\\)）与瞬时速率大小（\\(\\text{rate}_f > \\text{rate}_r\\)）。即使 \\(k_f > k_r\\)（即 \\(K > 1\\)），若当前产物严重过量导致 \\(\\text{rate}_r > \\text{rate}_f\\)，反应仍会净向左进行！",
      "⚠️ 易错点 2：误以为催化剂“只加速正反应”或“能提高平衡产率”。催化剂对正逆活化能降低量完全相等，既加速正反应也同倍加速逆反应，平衡产率与 K 均不变。",
      "⚠️ 易错点 3：认为可逆反应只能从纯反应物开始建立平衡。在恒温密闭容器中，从纯生成物出发时 \\(\\text{rate}_r\\) 递减、\\(\\text{rate}_f\\) 从 0 递增，同样能建立平衡。"
    ]
  },
  "chemistry:7.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.3",
    "titleEn": "Reaction Quotient and Equilibrium Constant",
    "titleZh": "反应商 Q 与平衡常数 K",
    "concept": "The reaction quotient Q expresses the instantaneous ratio of product to reactant activities for any state of a reversible reaction, and equals the equilibrium constant K when the system reaches equilibrium.",
    "conceptZh": "反应商 Q（Qc 或 Qp）按质量作用定律衡量反应在任意瞬间的“产物/反应物”相对比例；纯固体与纯液体不写入表达式；通过比较 Q 与 K 的大小即可精准预测反应净方向。",
    "goals": [
      "7.3.A Represent the reaction quotient Qc or Qp, for a reversible reaction, and the corresponding equilibrium expressions Kc = Qc or Kp = Qp.",
      "7.3.A.1 Construct mass-action expressions for homogeneous and heterogeneous equilibria, omitting pure solids (s) and pure liquids (l).",
      "7.3.A.2 Calculate Qc or Qp from instantaneous concentrations or partial pressures and compare Q with K to predict the direction of net reaction."
    ],
    "terms": [
      [
        "Reaction Quotient (Qc, Qp)",
        "反应商",
        "The mass-action ratio of product concentrations (Qc) or gas partial pressures (Qp) to reactant values at any given instant, raised to their balanced stoichiometric coefficients（任意时刻按质量作用定律计算的产物与反应物浓度或分压幂次比）。"
      ],
      [
        "Equilibrium Constant (Kc, Kp)",
        "平衡常数",
        "The dimensionless value of Q when a reversible system is at equilibrium at a specified temperature; Kc uses molarities (aq and g), while Kp uses partial pressures (g only)（特定温度下平衡态时的反应商值，无量纲，仅取决于温度）。"
      ],
      [
        "Heterogeneous Equilibrium",
        "多相平衡",
        "An equilibrium involving reactants and products in more than one phase; pure solids (s) and pure liquids (l) have constant density/unit activity and are omitted from Q and K（涉及多种物相的平衡，纯固体和纯液体活度恒为 1，不写入 Q 和 K）。"
      ],
      [
        "Homogeneous Equilibrium",
        "均相平衡",
        "An equilibrium in which all reacting species are in the same phase—either all aqueous (aq) or all gaseous (g)（所有反应物与生成物均处于同一物相的平衡）。"
      ],
      [
        "Partial Pressure (P(X))",
        "分压",
        "The pressure exerted by an individual gas X in a mixture, written with parentheses such as (P_CO₂)³ rather than brackets [ ] in Kp expressions（混合气体中某组分单独产生的压强，写 Kp 时用圆括号而不能用浓度方括号 [ ]）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把纯固体 (s) 或纯液体 (l)（尤其是水溶液反应中的溶剂 H₂O(l)）错误写入 K/Q 表达式，或反过来把气态水蒸气 H₂O(g) 误删！",
      "⚠️ 易错点 2：在 Kp 表达式中误用方括号（如写 [P_CO₂] 或 [CO₂] 代替 P_CO₂），AP FRQ 阅卷中此符号错误会直接扣掉表达分！",
      "⚠️ 易错点 3：只看分子或分母大小而忘记乘方（如把 (0.020)² 错算成 0.020），或把系数当成乘数而非指数（写成 2[NO₂] 而非 [NO₂]²）。"
    ]
  },
  "chemistry:7.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.4",
    "titleEn": "Calculating the Equilibrium Constant",
    "titleZh": "平衡常数的实验与 ICE 表计算",
    "concept": "The numerical value of Kc or Kp is calculated by determining all equilibrium concentrations or partial pressures—directly from graphs/data or via stoichiometric ICE tables—and substituting them into the mass-action expression.",
    "conceptZh": "计算平衡常数 Kc 或 Kp 时，可从实验曲线直接读取各物种的平衡平台值，或利用“初始-变化-平衡（ICE）”表结合化学计量比与容器体积（或总压）推算出全部平衡量后，代入质量作用表达式求解。",
    "goals": [
      "7.4.A Calculate Kc or Kp based on experimental observations of concentrations or pressures at equilibrium.",
      "7.4.A.1 Extract equilibrium concentrations from concentration-versus-time graphs and substitute them into Kc with proper exponents.",
      "7.4.A.2 Use an ICE (Initial–Change–Equilibrium) table with molarity conversion (M = mol / L) or Dalton's law of partial pressures (P_total = Σ P_i) to compute Kc or Kp."
    ],
    "terms": [
      [
        "ICE Table",
        "ICE 平衡三段式表格",
        "An organizational grid tracking Initial (I), Change (C, proportional to stoichiometric coefficients), and Equilibrium (E) molarities or partial pressures for every reacting gas or aqueous species（按初始、变化、平衡三行追踪各物种浓度或分压的标准计算表）。"
      ],
      [
        "Stoichiometric Change Row (C)",
        "化学计量变化行",
        "The middle row of an ICE table where reactants change by −a·x and products by +c·x according to the balanced equation（严格按方程式系数比例变化的中间行，反应物减、生成物加或反之）。"
      ],
      [
        "Molarity Conversion Step",
        "摩尔数转摩尔浓度步骤",
        "Dividing moles by container volume (M = n / V) BEFORE substituting into Kc—essential whenever the container volume is not 1.0 L（容器体积非 1 L 时必须在代入 Kc 前先将摩尔数除以体积化为浓度）。"
      ],
      [
        "Total Equilibrium Pressure (P(total))",
        "平衡总压强",
        "By Dalton's law, the sum of all equilibrium gas partial pressures in a rigid container (P_total = Σ P_i), often used to solve for x in Kp calculations（由道尔顿分压定律，各气体平衡分压之和等于体系总压，常用于反推变化量 x）。"
      ],
      [
        "Reaction Stoichiometry Ratio",
        "反应计量比",
        "The ratio of coefficients in the balanced chemical equation that links the concentration or partial-pressure changes of all reactants and products in the Change (C) row（平衡方程式中的系数比，决定 ICE 表 C 行中各反应物与生成物变化量的严格比例关系）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：直接把非 1.0 L 容器中的摩尔数（mol）代入 Kc 表达式！只要 Δn ≠ 0，漏除体积 V 就会产生 V^(−Δn) 倍的严重数值错误。",
      "⚠️ 易错点 2：把初始浓度（I 行）或变化量（C 行）误代入 K 表达式，或忘记把配平系数同时既写在 C 行（如 −2x）又写在 K 的指数上（如 [H₂]²）。",
      "⚠️ 易错点 3：在总压题中误把“总压增大量 ΔP”当成所有产物的总和（如对 PCl₅ ⇌ PCl₃ + Cl₂ 误列 2x = ΔP），忘记同时减去反应物消耗的 −x（实际 ΔP = −x + x + x = +x）。"
    ]
  },
  "chemistry:7.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.5",
    "titleEn": "Magnitude of the Equilibrium Constant",
    "titleZh": "K 的数量级与反应进行程度",
    "concept": "The magnitude of K indicates the thermodynamic extent to which a reaction favors products or reactants at equilibrium, but provides no information about how fast equilibrium is achieved.",
    "conceptZh": "平衡常数 K 的数量级直接反映平衡态时产物与反应物的相对富集程度（热力学限度）：K ≫ 1 几乎完全生成产物，K ≪ 1 几乎保持为反应物；但 K 与反应快慢（动力学速率）毫无直接关系。",
    "goals": [
      "7.5.A Explain the relationship between very large or very small values of K and the relative concentrations of chemical species at equilibrium.",
      "7.5.A.1 Classify equilibria as product-favored (K ≫ 1), reactant-favored (K ≪ 1), or intermediate (K ≈ 1) and estimate relative equilibrium concentrations.",
      "7.5.A.2 Distinguish thermodynamic favorability / extent of reaction (governed by K) from reaction rate (governed by activation energy E_a and kinetics)."
    ],
    "terms": [
      [
        "Product-Favored Equilibrium (K ≫ 1)",
        "产物占优平衡",
        "An equilibrium with a very large K (typically K > 10³) that lies far to the right, meaning products vastly outnumber reactants at equilibrium and the reaction proceeds nearly to completion（K 远大于 1，平衡靠右，几乎完全转化为产物）。"
      ],
      [
        "Reactant-Favored Equilibrium (K ≪ 1)",
        "反应物占优平衡",
        "An equilibrium with a very small K (typically K < 10⁻³) that lies far to the left, meaning reactants remain overwhelmingly dominant and only trace products form（K 远小于 1，平衡靠左，反应几乎不发生正向转化）。"
      ],
      [
        "Intermediate Equilibrium (K ≈ 1)",
        "中等程度平衡",
        "An equilibrium where K is near 1 (roughly 10⁻² to 10²), so comparable, appreciable amounts of both reactants and products coexist at equilibrium（K 接近 1，平衡时反应物与生成物均以可观浓度共存）。"
      ],
      [
        "Kinetic Control vs. Thermodynamic Extent",
        "动力学速率 vs. 热力学限度",
        "K describes ONLY the final equilibrium position (thermodynamics), whereas reaction speed depends on activation energy E_a and rate constants (kinetics); a huge K can still be immeasurably slow（K 仅反映平衡终点，不反映反应快慢；K 极大但活化能很高的反应在常温下可能极其缓慢）。"
      ],
      [
        "Equilibrium Position",
        "平衡位置",
        "The relative abundance of products versus reactants at equilibrium: K ≫ 1 favors products, K ≪ 1 favors reactants, and K ≈ 1 yields comparable concentrations of both（平衡时产物与反应物的相对丰度：K ≫ 1 偏向产物，K ≪ 1 偏向反应物）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为“K 非常大（如 10⁵⁰）就说明反应速率极快”。错！K 是热力学量（只决定平衡终点），反应快慢是动力学量（由活化能 E_a 与温度共同决定）。",
      "⚠️ 易错点 2：把 K 的大小与 ΔH 符号混淆，误认为“K ≫ 1 一定是放热反应”或“K 可以为负数”。平衡常数由浓度/分压正值构成，永远严格大于 0（K > 0），且吸热反应在高温或熵增驱动下同样可以拥有 K ≫ 1。",
      "⚠️ 易错点 3：认为 K ≪ 1 时产物浓度严格等于 0。只要反应可逆且有反应物存在，平衡时产物浓度虽极小但仍大于零（非绝对为零）。"
    ]
  },
  "chemistry:7.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.6",
    "titleEn": "Properties of the Equilibrium Constant",
    "titleZh": "平衡常数的逆转、倍乘与加和规则",
    "concept": "Manipulating a balanced chemical equation transforms its equilibrium constant algebraically—reversing takes the reciprocal (1/K), scaling by n raises K to the nth power (K^n), and adding reactions multiplies their K values (K₁ × K₂).",
    "conceptZh": "平衡常数随方程式变形遵循幂次与乘除规律（切勿与盖斯定律 ΔH 的加减规律混淆）：方程式反向取倒数 1/K，系数同乘 n 取 n 次幂 Kⁿ，多步方程式相加则将各步平衡常数相乘 K₁ × K₂。",
    "goals": [
      "7.6.A Represent a multistep process with an overall equilibrium expression, using the constituent K expressions for each individual reaction.",
      "7.6.A.1 Compute the new K value when a reversible chemical equation is reversed, multiplied by a constant factor (including fractions such as 1/2), or both.",
      "7.6.A.2 Combine two or more constituent equilibria to obtain an overall balanced equation and calculate K_overall = K₁′ × K₂′ × …, explaining algebraically how intermediate species cancel."
    ],
    "terms": [
      [
        "Reversal Rule (K(rev) = 1/K)",
        "反向取倒数规则",
        "When a reversible equation is written in the reverse direction, products and reactants swap places, so the new equilibrium constant is the reciprocal 1/K（方程式颠倒书写时，分子分母互换，新平衡常数为原值的倒数 1/K）。"
      ],
      [
        "Scaling / Power Rule (K′ = Kⁿ)",
        "倍乘取幂次规则",
        "When all stoichiometric coefficients of a balanced equation are multiplied by a factor n (e.g., 2 or 1/2), every exponent in K is multiplied by n, yielding K′ = Kⁿ（方程式系数同乘 n 时，新平衡常数为原值的 n 次方 Kⁿ）。"
      ],
      [
        "Summation / Multiplication Rule (K(overall) = K₁ × K₂)",
        "反应加和、K 相乘规则",
        "When two or more chemical equations are added to obtain an overall equation, intermediate species cancel out and the overall K equals the product of the individual K values（多个反应相加得总反应时，中间物种分子分母对消，总平衡常数等于各步 K 的乘积）。"
      ],
      [
        "Hess's Law Contrast (ΔH vs. K)",
        "ΔH 与 K 变形规律对照",
        "For ΔH: reverse → −ΔH, ×n → n·ΔH, add → ΔH₁ + ΔH₂; for K (because ΔG° = −RT ln K is logarithmic): reverse → 1/K, ×n → Kⁿ, add → K₁ × K₂（ΔH 是线性加减，而 K 与自由能呈对数关系，故全部升格为倒数、乘方与乘法）。"
      ],
      [
        "Coupled Equilibria",
        "偶联平衡 / 多步串联平衡",
        "Sequential equilibrium reactions that share a common intermediate species; adding their chemical equations corresponds to multiplying their individual equilibrium constants（共享中间体的串联平衡体系，总方程式相加对应各步平衡常数相乘）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：套用盖斯定律 ΔH 习惯，把反向写成 −K（K 绝不可能为负！）、把系数 ×2 写成 2K（应为 K²）、把两步相加写成 K₁ + K₂（应为 K₁ × K₂）。",
      "⚠️ 易错点 2：同时反向且除以 2 时，漏掉其中一步操作（例如只算了 1/K 忘了开平方，或只开了平方忘了取倒数）。",
      "⚠️ 易错点 3：系数乘以 1/2 时，误将科学记数法的系数除以 2 而非开平方（例如把 √(2.5 × 10³) 错算成 1.25 × 10³，正确应把 2.5 × 10³ 改写为 25 × 10² 再开方得 5.0 × 10¹ = 50）。"
    ]
  },
  "chemistry:7.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.7",
    "titleEn": "Calculating Equilibrium Concentrations",
    "titleZh": "用 ICE 表与 5% 近似法求解平衡浓度",
    "concept": "Equilibrium concentrations or partial pressures are determined from initial conditions and K by setting up an ICE table and solving either via direct square roots or the small-x (5% rule) approximation.",
    "conceptZh": "已知初始条件与平衡常数 K 求各物种平衡浓度或分压时，需列 ICE 表建立方程；AP 考纲不要求复杂一元二次求根公式，而是重点考查“直接代数解/完全平方式开方”以及“K 极小下的 5% 忽略近似法（small-x approximation）”。",
    "goals": [
      "7.7.A Identify the concentrations or partial pressures of chemical species at equilibrium based on the initial conditions and the equilibrium constant.",
      "7.7.A.1 Solve equilibrium concentrations or pressures using perfect-square algebraic expressions or direct substitution when all but one equilibrium value are known.",
      "7.7.A.2 Apply the small-x approximation ([init] − x ≈ [init]) when K is very small and validate the approximation using the 5% rule (x / [init] × 100% ≤ 5%)."
    ],
    "terms": [
      [
        "Small-x Approximation",
        "小 x 近似法",
        "Simplifying ([initial] − x) ≈ [initial] in an ICE equilibrium equation when K is very small relative to initial concentration so that the change x is negligible（当 K 极小时忽略初始浓度中减去的极小变化量 x，从而避免解二次或高次方程）。"
      ],
      [
        "5% Rule Verification",
        "5% 有效性检验",
        "Checking after solving with the small-x approximation that (x / [initial]) × 100% ≤ 5%; if satisfied, the approximation is valid within AP precision（求出 x 后检验 x 占初始浓度的百分比是否不超过 5%，以验证近似的合理性）。"
      ],
      [
        "Perfect-Square Method",
        "完全平方式开方法",
        "When the mass-action expression takes the form (ax)² / (b − x)² = K, taking the positive square root of both sides turns a quadratic immediately into a linear equation（当方程两侧构成完全平方式时，直接开正平方根化为一元一次方程求解）。"
      ],
      [
        "Algebraic Back-Substitution",
        "平衡表达式回代复核",
        "Plugging solved equilibrium values back into the K expression and checking that the result matches the given K and that the requested species (e.g., 2x vs. x) is reported（将求出的平衡浓度代回 K 表达式反验，同时确认最终回答的是题目要求的物种浓度而非仅仅是 x）。"
      ],
      [
        "Quadratic Equilibrium Formula",
        "平衡一元二次方程求解",
        "When the small-x approximation fails (x / [initial] > 5%), expanding the equilibrium expression into ax² + bx + c = 0 and choosing the physically valid positive root that keeps all concentrations positive（当 5% 近似失效时，将平衡式展开为一元二次方程并取使所有浓度为正的物理合理根）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把解出的 x 直接当成最终答案，忘记题干要求的是 [HI] = 2x 或 [NO₂] = 2x 或剩余反应物浓度 c − x！",
      "⚠️ 易错点 2：展开幂次时漏把数字系数一起乘方，如把 (2x)² 错写成 2x²，导致 x 算大 √2 倍。",
      "⚠️ 易错点 3：不看条件盲目乱用小 x 近似！当 K 较大（如 K = 64）时 x 远超初始浓度的 5%，此时不能忽略 −x，而应使用完全平方式两边开方。"
    ]
  },
  "chemistry:7.8": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.8",
    "titleEn": "Representations of Equilibrium",
    "titleZh": "化学平衡的微粒与浓度-时间图解",
    "concept": "Particulate diagrams and concentration-versus-time plots visually encode atom conservation, reaction stoichiometry, the value of K, and the dynamic response of an equilibrium system to external disturbances.",
    "conceptZh": "平衡微粒图（Particulate Models）和浓度-时间突变图把原子守恒、化学计量比、平衡常数 K 的大小以及外界扰动后的动态响应直观呈现出来，是 AP Chemistry 极高频的跨尺度（微观-宏观）考查题型。",
    "goals": [
      "7.8.A Represent a system undergoing a reversible reaction with a particulate model.",
      "7.8.A.1 Count particles in equilibrium particulate boxes to verify atom conservation and calculate Kc or predict whether Q < K, Q = K, or Q > K.",
      "7.8.A.2 Interpret concentration-versus-time graphs containing abrupt disturbances (vertical spikes, simultaneous jumps, or smooth shifts) to identify the applied stress."
    ],
    "terms": [
      [
        "Particulate Equilibrium Model",
        "平衡微粒示意图",
        "A box diagram displaying representative molecules or ions at specific instants; particle counts obey conservation of atoms and reflect molarity ratios inside the same volume（用有限个数微粒图标表示体系组成的模型图，必须同时满足原子守恒与 K 比例）。"
      ],
      [
        "Atom Conservation Check",
        "原子总数守恒检验",
        "Verifying that the total number of each type of atom in the equilibrium particulate box equals the total number in the initial box—immediately eliminating invalid models（核对初态与平衡态微粒箱中每种元素的原子总数严格相等，是筛除错误微粒图的第一步）。"
      ],
      [
        "Volume-Cancellation Rule (Δn = 0)",
        "等摩尔气体体积抵消规律",
        "When the sum of gas coefficients is equal on both sides (Δn = 0), container volume V cancels out of Kc, allowing direct substitution of particle counts into Kc（当 Δn = 0 时，体积在 Kc 中自动约去，可直接用微粒个数之比求 Kc）。"
      ],
      [
        "Concentration-Time Disturbance Signature",
        "浓度-时间图扰动特征",
        "A vertical spike in ONE curve signals adding/removing that species; simultaneous proportional jumps in ALL gas curves signal a volume change; smooth changes with NO vertical spike signal a temperature change（单曲线垂直跳变 = 增减该物质；全曲线同比例跳变 = 改变体积；无跳变平滑移动 = 改变温度）。"
      ],
      [
        "Macroscopic Constancy at Equilibrium",
        "平衡态的宏观恒定性",
        "On a concentration-versus-time graph, equilibrium begins at the exact time when all reactant and product curves flatten into horizontal plateaus with zero net slope（浓度–时间曲线上所有反应物与产物曲线同时变平呈水平线的时刻，即标志着动态平衡的建立）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：在 Δn ≠ 0 的微粒图中偷懒直接用“粒子个数”代入 Kc 而不换算成摩尔浓度！只有 Δn = 0 时容器体积与粒子标度才会分子分母完全抵消。",
      "⚠️ 易错点 2：只检查 Q = K 却忘了核对“原子守恒”，结果误选了一个比值恰好等于 K 但原子总数凭空增减的错误微粒箱。",
      "⚠️ 易错点 3：在浓度-时间图中，看到某物种先竖直突增再缓慢下降，误以为发生了“体积压缩”或“升温”——记住体积压缩会让所有气体曲线同时竖直跳升，而升温没有任何竖直跳变！"
    ]
  },
  "chemistry:7.9": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.9",
    "titleEn": "Introduction to Le Châtelier's Principle",
    "titleZh": "勒夏特列原理定性分析",
    "concept": "When an external stress—a change in concentration, gas volume/pressure, or temperature—is applied to a system at equilibrium, the system shifts in the direction that partially counteracts the stress to re-establish equilibrium.",
    "conceptZh": "勒夏特列原理指出：对处于平衡的体系施加浓度、体积（压强）或温度扰动时，平衡将向“部分削弱该扰动”的方向移动；但添加纯固/纯液、恒容充入惰性气体、加入催化剂均不引起平衡移动，且唯独温度能改变 K 的数值。",
    "goals": [
      "7.9.A Identify the response of a system at equilibrium to an external stress, using Le Châtelier's principle.",
      "7.9.A.1 Predict the direction of shift and changes in species amounts caused by adding/removing reactants or products, compressing/expanding gas volume, or heating/cooling endothermic and exothermic equilibria.",
      "7.9.A.2 Recognize zero-shift perturbations (adding pure solids/liquids, adding inert gas at constant volume, adding a catalyst) and identify temperature as the sole factor that changes K."
    ],
    "terms": [
      [
        "Le Châtelier's Principle",
        "勒夏特列原理",
        "If a system at equilibrium is disturbed by a stress (concentration, volume/pressure, or temperature change), the net reaction shifts to partially relieve that stress（平衡体系受到外界扰动时，会向部分抵消该扰动的方向移动以建立新平衡）。"
      ],
      [
        "Endothermic vs. Exothermic Heat Placement",
        "吸热/放热的热量定位法",
        "Treat heat as a reactant for endothermic reactions (ΔH° > 0: Heat + R ⇌ P) and as a product for exothermic reactions (ΔH° < 0: R ⇌ P + Heat) to predict temperature shifts（ΔH > 0 把热放左侧，升温右移且 K 增大；ΔH < 0 把热放右侧，升温左移且 K 减小）。"
      ],
      [
        "Volume / Pressure Stress (Δn(gas))",
        "体积压缩与气态摩尔数判据",
        "Decreasing container volume (increasing total pressure) shifts a gaseous equilibrium toward the side with FEWER moles of gas; if Δn_gas = 0, volume changes cause NO shift（压缩体积平衡向气体总系数更小的一侧移动；若两侧气体总系数相等则不移动）。"
      ],
      [
        "Inert Gas at Constant Volume",
        "恒容充入惰性气体（无移动陷阱）",
        "Adding an unreactive gas (e.g., He or Ar) to a rigid container increases total pressure but leaves all reacting gas partial pressures and molarities unchanged, causing NO shift（恒容充惰性气体只增总压，不改各反应气体分压，故平衡不移动）。"
      ],
      [
        "Catalyst Effect on Equilibrium",
        "催化剂对平衡的影响",
        "A catalyst lowers activation energy equally for forward and reverse pathways, speeding up attainment of equilibrium without shifting equilibrium position or changing K（催化剂同等降低正逆反应活化能，只加快达到平衡的速率，不移动平衡位置也不改变 K）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为“向右移动就意味着 K 增大”。大错特错！加反应物或压缩体积虽能使平衡右移，但只要温度不变，K 绝对不变！只有温度改变才会改变 K。",
      "⚠️ 易错点 2：把“恒容充入 He/Ar 导致总压增大”当成“压强增大所以向气体摩尔数少的一侧移动”。记住：恒容充惰气不改变任何反应气体的分压，平衡不移动！",
      "⚠️ 易错点 3：认为向多相平衡（如 CaCO₃(s) ⇌ CaO(s) + CO₂(g)）中多加一点固体 CaCO₃(s) 会推动平衡向右生成更多 CO₂(g)。纯固体不改变 Q，只要原本就有固体残留，再加固体平衡纹丝不动！"
    ]
  },
  "chemistry:7.10": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.10",
    "titleEn": "Reaction Quotient and Le Châtelier's Principle",
    "titleZh": "用 Q 与 K 精准论证平衡移动",
    "concept": "Comparing the reaction quotient Q to the equilibrium constant K provides a rigorous mathematical explanation of Le Châtelier's principle, showing whether a stress alters Q (at constant K) or alters K (via temperature).",
    "conceptZh": "用 Q 与 K 的定量对比来论证平衡移动是 AP Chemistry FRQ 阅卷的黄金得分标准：恒温扰动（增减浓度、压缩体积、加水稀释）直接改变 Q 而 K 不变；恒容变温瞬间 Q 不变而 K 改变——随后体系总是朝消除 Q 与 K 差异的方向移动。",
    "goals": [
      "7.10.A Explain the relationships between Q, K, and the direction in which a reversible reaction will proceed to reach equilibrium.",
      "7.10.A.1 Mathematically determine how volume compression, gas expansion, or aqueous dilution scales Q relative to K by substituting scaled concentrations or pressures into Q.",
      "7.10.A.2 Justify the shift caused by concentration, volume, inert-gas, or temperature changes using explicit Q-versus-K comparisons rather than vague appeals to Le Châtelier's principle."
    ],
    "terms": [
      [
        "Q-vs-K Justification (FRQ Gold Standard)",
        "Q 与 K 比较论证法（FRQ 满分模板）",
        "Explaining a shift by explicitly stating how the disturbance alters Q relative to K (e.g., 'Q becomes greater than K, so the reaction proceeds in reverse until Q = K')—preferred by College Board Readers over simply citing Le Châtelier's principle（通过明确比较扰动瞬间 Q 与 K 的大小关系论证移动方向，是 AP 阅卷官最认可的严谨表达）。"
      ],
      [
        "Aqueous Dilution Scaling",
        "水溶液稀释的 Q 倍数效应",
        "Adding pure water to double solution volume halves EVERY aqueous molarity; if the reaction has unequal total aqueous coefficients (Δn_aq ≠ 0), Q changes by \\((1/2)^{\\Delta n_{\\text{aq}}}\\) and shifts toward the side with MORE aqueous particles（加纯水稀释使所有溶质浓度同倍缩小，Q ≠ K 时向溶质微粒总系数更大的一侧移动）。"
      ],
      [
        "Volume Compression Factor",
        "体积压缩的 Q 倍数因子",
        "Halving container volume doubles every gas concentration or partial pressure, transforming Q_new = \\(2^{\\Delta n_{\\text{gas}}}\\) · K so the sign of Δn_gas rigorously dictates whether Q > K, Q = K, or Q < K（体积减半令所有气体浓度/分压加倍，Q 变为 2^(Δn) · K，直接由 Δn 符号定出 Q 与 K 的大小）。"
      ],
      [
        "Isochoric Temperature Shift (Qc Unchanged, Kc Changes)",
        "恒容变温的 Q 与 K 机制",
        "When a rigid container is heated or cooled, molarities n/V do not change instantaneously, so Q_c momentarily equals the old K_c while the new temperature establishes a new K_c; the reaction shifts until Q_c equals the new K_c（恒容升降温瞬间摩尔浓度不变，故 Qc 暂等于旧 Kc 而新温度赋予了新 Kc，体系向新 Kc 移动）。"
      ],
      [
        "Instantaneous Quotient (Q) Recalculation",
        "扰动瞬间反应商 Q 重算",
        "After changing concentrations, partial pressures, or volume at constant temperature, substituting the new instantaneous values into Q directly proves whether the system shifts forward (Q < K) or reverse (Q > K)（恒温改变浓度、分压或体积后，用新瞬时值重算 Q 并与未变的 K 比较，即可严格判定平衡移动方向）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为向水溶液平衡加纯水稀释“不会引起平衡移动，因为 H₂O(l) 不在 Kc 表达式里”。大错！水虽不进表达式，但它改变了总体积 V，使每个 (aq) 溶质浓度都缩小！只要 Δn_aq ≠ 0，Qc 就会偏离 Kc 而导致移动！",
      "⚠️ 易错点 2：把体积减半时每项乘以 2 的结果漏算了指数！例如对 PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)，分子有两项各乘 2（×4）、分母有一项乘 2（×2），净结果是 Qp = 2 Kp > Kp 而非 4 Kp 或 Kp。",
      "⚠️ 易错点 3：在 AP FRQ 中只写一句 \"By Le Châtelier's principle, it shifts left\" 而不解释 Q 与 K 的变化关系，往往拿不到完整的解释分（reasoning point）。"
    ]
  },
  "chemistry:7.11": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.11",
    "titleEn": "Introduction to Solubility Equilibria",
    "titleZh": "溶解平衡与溶度积 Ksp",
    "concept": "The dissolution of a slightly soluble ionic solid establishes a heterogeneous equilibrium governed by the solubility-product constant Ksp, which relates ion stoichiometry to molar solubility and predicts precipitation via Qsp versus Ksp.",
    "conceptZh": "难溶离子固体在水中建立溶解-沉淀动态平衡，由溶度积常数 Ksp（不含固体）定量刻画；比较不同盐的溶解度时必须按化学计量比算出摩尔溶解度 s 而不能直接比 Ksp，判断沉淀生成则需先考虑混合稀释再比 Qsp 与 Ksp。",
    "goals": [
      "7.11.A Calculate the solubility of a salt based on the value of Ksp for the salt.",
      "7.11.A.1 Write Ksp expressions and convert between Ksp and molar solubility s for different salt stoichiometries (1:1 → s², 1:2 or 2:1 → 4s³, 1:3 or 3:1 → 27s⁴).",
      "7.11.A.2 Compare molar solubilities of salts with different ion stoichiometries and use Qsp vs. Ksp (accounting for dilution upon mixing) to predict whether a precipitate forms."
    ],
    "terms": [
      [
        "Solubility-Product Constant (Ksp)",
        "溶度积常数",
        "The equilibrium constant for the dissolution of a slightly soluble ionic solid into its hydrated aqueous ions: Ksp = \\([\\mathrm{M}^{b+}]^a[\\mathrm{X}^{a-}]^b\\), omitting the solid reactant（难溶离子固体溶解平衡的平衡常数，纯固体反应物不写入表达式）。"
      ],
      [
        "Molar Solubility (s)",
        "摩尔溶解度",
        "The maximum number of moles of a solid solute that can dissolve per liter of saturated solution at a given temperature (mol/L); distinct from Ksp（恒温下 1 L 饱和溶液中最多能溶解的溶质摩尔数，单位 mol/L，不同于无量纲的 Ksp）。"
      ],
      [
        "Ion Product (Qsp)",
        "离子积",
        "The reaction quotient for dissolution calculated from instantaneous (post-mixing) ion concentrations: Qsp < Ksp (no precipitate), Qsp = Ksp (saturated), Qsp > Ksp (precipitate forms)（用混合后瞬时离子浓度算出的反应商，与 Ksp 对比判断是否析出沉淀）。"
      ],
      [
        "Stoichiometry-Solubility Mapping",
        "化学计量型与 Ksp–s 映射",
        "MX → Ksp = s²; MX₂ or M₂X → Ksp = (s)(2s)² = 4s³; MX₃ or M₃X → Ksp = (s)(3s)³ = 27s⁴—critical when comparing solubilities across different formula types（不同离子配比的盐对应不同的 Ksp–s 幂次关系，跨类型比较溶解度时绝不可直接比 Ksp 大小）。"
      ],
      [
        "Unsaturated, Saturated & Supersaturated Solutions",
        "不饱和、饱和与过饱和溶液",
        "Comparing Qsp to Ksp classifies a solution: Qsp < Ksp is unsaturated (more solid dissolves), Qsp = Ksp is saturated at equilibrium, and Qsp > Ksp precipitates solid until Qsp = Ksp（比较 Qsp 与 Ksp 可判断溶液状态：小于则继续溶解，等于则饱和平衡，大于则析出沉淀）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把不同离子配比的盐直接按 Ksp 大小排溶解度！例如看到 Ksp(AgCl) = 1.8 × 10⁻¹⁰ > Ksp(Ag₂CrO₄) = 1.1 × 10⁻¹² 就误判 AgCl 溶解度更大（实际 s(Ag₂CrO₄) ≈ 5 × s(AgCl)）。",
      "⚠️ 易错点 2：对 MX₂ 型盐求溶解度时忘记把 2 平方，把 Ksp = (s)(2s)² 错写成 s³ 或 2s³（正确为 4s³），或者解出 s 后没看清题目问的是 s 还是 [X⁻] = 2s。",
      "⚠️ 易错点 3：两溶液混合判断是否沉淀时忘记按混合后总体积计算稀释浓度！例如等体积混合忘除以 2，会使 1:2 型盐的 Qsp 整整偏大 2³ = 8 倍，直接判反沉淀结论！"
    ]
  },
  "chemistry:7.12": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 7 · Topic 7.12",
    "titleEn": "Common-Ion Effect",
    "titleZh": "同离子效应对溶解度的抑制",
    "concept": "The presence of a common ion from a dissolved strong electrolyte suppresses the molar solubility of a slightly soluble salt by shifting its dissolution equilibrium toward the solid while leaving Ksp unchanged at constant temperature.",
    "conceptZh": "向难溶盐溶液中引入含有相同离子的强电解质（同离子效应），会使离子积 Qsp 瞬间大于 Ksp、溶解平衡向左移动，从而大幅降低该盐的摩尔溶解度 s，但恒温下 Ksp 数值严格不变。（注：Fall 2024+ 新考纲已将“pH 对溶解度的影响”移至 Unit 8 的 Topic 8.11。）",
    "goals": [
      "7.12.A Identify the solubility of a salt, and/or the value of Ksp for the salt, based on the concentration of a common ion already present in solution.",
      "7.12.A.1 Calculate the reduced molar solubility of a slightly soluble salt in a common-ion solution using an ICE table and the small-x approximation (c + ns ≈ c).",
      "7.12.A.2 Calculate Ksp from an experimentally measured molar solubility in a common-ion solution, and qualitatively rank solubilities across pure water, spectator-ion solutions, and common-ion solutions."
    ],
    "terms": [
      [
        "Common-Ion Effect",
        "同离子效应",
        "The decrease in molar solubility of an ionic solid when dissolved in a solution already containing one of its constituent ions from a soluble strong electrolyte（溶液中已存在难溶盐的某一种构成离子时，其溶解度显著降低的现象）。"
      ],
      [
        "Spectator Ions (No Common-Ion Effect)",
        "旁观离子（无同离子抑制）",
        "Ions from a dissolved inert strong electrolyte (such as Na⁺ and NO₃⁻ added to BaSO₄) that do not appear in the salt's Ksp expression and thus do not trigger a common-ion shift（不参与难溶盐 Ksp 表达式的无关离子，如向 BaSO₄ 中加 NaNO₃，不引起同离子效应）。"
      ],
      [
        "Common-Ion Concentration Trap",
        "同离子浓度切勿翻倍陷阱",
        "When CaF₂(s) dissolves in 0.10 M NaF(aq), [F⁻] is 0.10 + 2s ≈ 0.10 M—do NOT double 0.10 to 0.20 M; the coefficient 2 of F⁻ enters as the EXPONENT in [F⁻]² = (0.10)²（0.10 M NaF 提供的就是 0.10 M F⁻，绝不要因 CaF₂ 下标 2 而把 0.10 错乘 2；下标 2 只体现在平方指数上！）。"
      ],
      [
        "Ksp Constancy Under Common Ion",
        "同离子下 Ksp 恒定性",
        "Adding a common ion drastically reduces molar solubility s, but does NOT change the value of Ksp as long as temperature remains constant（同离子只剧烈压低溶解度 s，恒温下绝不改变溶度积常数 Ksp）。"
      ],
      [
        "Selective Precipitation",
        "选择性沉淀",
        "Adding a shared counter-ion gradually to a mixture of dissolved ions so that the salt with the smaller required counter-ion concentration (often smaller Ksp for matching stoichiometry) precipitates first（向混合离子溶液中逐步加入共同反离子，使所需反离子浓度更低的难溶盐优先析出从而实现分离）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1（AP 最高频扣分坑）：计算 CaF₂(s) 在 0.10 M NaF 中的溶解度时，受化学式下标 2 误导把 [F⁻] 错写成 2(0.10) = 0.20 M！正确：[F⁻] ≈ 0.10 M，系数 2 只体现在平方上：(0.10)²！",
      "⚠️ 易错点 2：把 0.10 M NaF 中反求的溶解度误代入纯水公式 4s³ = Ksp（忽略了同离子），或者求 Ksp 时忘了对 [Ag⁺] = 0.10 M 取平方！",
      "⚠️ 易错点 3：误以为同离子效应会“降低 Ksp 的数值”。大错！同离子效应仅降低摩尔溶解度 s，恒温下 Ksp 绝对不变！"
    ]
  },
  "chemistry:8.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.1",
    "titleEn": "Introduction to Acids and Bases",
    "titleZh": "水的自偶电离 Kw、pH 与温度影响",
    "concept": "In the Brønsted-Lowry model, acids donate protons (H⁺) and bases accept protons to form conjugate acid-base pairs, while water undergoes endothermic autoionization governed by the temperature-dependent constant Kw = [H₃O⁺][OH⁻].",
    "conceptZh": "布朗斯特-劳里（Brønsted-Lowry）酸碱理论将酸定义为质子（H⁺）给予体、碱定义为质子接受体；水既是酸又是碱（两性物质），其吸热自偶电离平衡常数 Kw 随温度升高而增大，因此“中性”的本质定义永远是 [H₃O⁺] = [OH⁻]，而不仅仅是在 25 °C 时成立的 pH = 7.00。",
    "goals": [
      "8.1.A Calculate the values of pH and pOH, based on Kw and the concentration of all species present in a neutral solution of water.",
      "8.1.A.1 Identify Brønsted-Lowry acids, bases, amphiprotic species, and conjugate acid-base pairs that differ by a single proton (H⁺).",
      "8.1.A.2 Explain why the endothermic autoionization of water causes Kw to increase and neutral pH to drop below 7.00 at temperatures above 25 °C."
    ],
    "terms": [
      [
        "Brønsted-Lowry Acid / Base",
        "布朗斯特-劳里酸 / 碱",
        "An acid is a proton (H⁺) donor and a base is a proton (H⁺) acceptor in an acid-base transfer reaction（酸是质子 H⁺ 给予体，碱是质子 H⁺ 接受体）。"
      ],
      [
        "Conjugate Acid-Base Pair",
        "共轭酸碱对",
        "Two species whose formulas differ by exactly one H⁺ ion, such as HA / A⁻ or NH₄⁺ / NH₃（化学式恰好相差一个 H⁺ 的一对微粒，得 H⁺ 变共轭酸，失 H⁺ 变共轭碱）。"
      ],
      [
        "Amphiprotic (Amphoteric) Species",
        "两性微粒",
        "A species such as H₂O, HCO₃⁻, or H₂PO₄⁻ that can act as either a Brønsted-Lowry acid (donating H⁺) or base (accepting H⁺) depending on its reaction partner（既能给出 H⁺ 作酸、又能接受 H⁺ 作碱的微粒，如 H₂O、HCO₃⁻）。"
      ],
      [
        "Autoionization Constant of Water (Kw)",
        "水的离子积常数",
        "The equilibrium constant for 2 H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq), equal to [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C; because the process is endothermic, Kw increases with temperature（水自偶电离平衡常数，25 °C 时为 1.0 × 10⁻¹⁴，因吸热而随温度升高增大）。"
      ],
      [
        "Neutral Solution",
        "中性溶液",
        "Any aqueous solution in which [H₃O⁺] = [OH⁻] and pH = pOH = ½ pKw; this equals 7.00 only at 25 °C（严格定义为 [H₃O⁺] = [OH⁻] 的溶液，仅在 25 °C 时恰对应 pH = 7.00）。"
      ],
      [
        "pH and pOH Scales",
        "pH 与 pOH 标度",
        "Logarithmic scales defined as pH = −log[H₃O⁺] and pOH = −log[OH⁻], where every 1.00-unit change corresponds to a 10-fold change in ion concentration（对数浓度标度，每变化 1 个单位对应离子浓度变化 10 倍）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“纯水在 50 °C 时 pH = 6.63”误判为“酸性”。AP 阅卷铁律：中性唯一标准是 [H₃O⁺] = [OH⁻]（pH = pOH），绝不能用“pH < 7 就是酸性”一概而论！",
      "⚠️ 易错点 2：把相差两个 H⁺ 的微粒（如 H₂CO₃ 与 CO₃²⁻，或 H₃O⁺ 与 OH⁻）误认为共轭酸碱对。共轭酸碱对必须且只能相差 1 个 H⁺（正确配对为 H₂CO₃/HCO₃⁻、HCO₃⁻/CO₃²⁻、H₃O⁺/H₂O、H₂O/OH⁻）。",
      "⚠️ 易错点 3：把 pOH 当成 pH 直接作答，或对数有效数字保留错误。例如 [OH⁻] = 2.5 × 10⁻⁴ M 算出 pOH = 3.60 后忘用 14.00 − 3.60 = 10.40；且 2 位有效数字对应 pH 小数点后 2 位（10.40 而非 10.4）。"
    ]
  },
  "chemistry:8.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.2",
    "titleEn": "pH and pOH of Strong Acids and Bases",
    "titleZh": "强酸与强碱的 pH / pOH 计算",
    "concept": "Strong acids and strong bases undergo essentially 100% dissociation in aqueous solution, allowing direct stoichiometric calculation of [H₃O⁺], [OH⁻], pH, and pOH without an equilibrium ICE table.",
    "conceptZh": "强酸与强碱在水中几乎 100% 完全电离，不需要列平衡常数 ICE 表，直接按化学计量系数（特别留意 Ca(OH)₂、Sr(OH)₂、Ba(OH)₂ 的 2 倍 OH⁻ 系数）即可算出 [H₃O⁺] 或 [OH⁻]，混合或稀释后按总体积求剩余离子浓度。",
    "goals": [
      "8.2.A Calculate pH and pOH based on concentrations of all species in a solution of a strong acid or a strong base.",
      "8.2.A.1 Recall the six common strong acids (HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄) and strong hydroxide bases (Group 1 and soluble Group 2 hydroxides) and apply stoichiometric ratios upon dissociation.",
      "8.2.A.2 Calculate the pH of diluted strong acid/base solutions and mixtures of strong acids with strong bases using total moles and total solution volume."
    ],
    "terms": [
      [
        "Strong Acid",
        "强酸",
        "An acid that ionizes virtually 100% in water to produce H₃O⁺ and a negligible conjugate base; AP Chemistry requires knowing HCl, HBr, HI, HNO₃, HClO₄, and H₂SO₄（在水中几乎完全电离的酸，AP 必背六大强酸：HCl、HBr、HI、HNO₃、HClO₄、H₂SO₄）。"
      ],
      [
        "Strong Base",
        "强碱",
        "A soluble ionic hydroxide that dissociates completely in water to release OH⁻, specifically Group 1 hydroxides (LiOH, NaOH, KOH, RbOH, CsOH) and soluble Group 2 hydroxides (Ca(OH)₂, Sr(OH)₂, Ba(OH)₂)（在水中完全解离释放 OH⁻ 的碱，包括第 1 族及重第 2 族氢氧化物）。"
      ],
      [
        "Complete Dissociation",
        "完全电离 / 解离",
        "A one-way reaction (→) in which essentially no intact reactant molecules remain in solution, so ion concentrations follow directly from initial molarity and formula subscripts（单向箭头表示的完全解离，溶液中几乎无未电离溶质分子）。"
      ],
      [
        "Stoichiometric Ion Ratio",
        "离子计量倍率",
        "The number of moles of H₃O⁺ or OH⁻ released per mole of strong electrolyte dissolved, e.g., 1 mol Ba(OH)₂(s) → 1 mol Ba²⁺(aq) + 2 mol OH⁻(aq)（1 mol 强电解质释放的 H₃O⁺ 或 OH⁻ 摩尔数，如 Ba(OH)₂ 需乘 2）。"
      ],
      [
        "Dilution Relation (M₁V₁ = M₂V₂)",
        "稀释守恒公式",
        "Because adding pure water does not change the moles of strong acid or base, diluting a strong acid 10-fold decreases [H₃O⁺] by 10× and raises pH by exactly 1.00 unit（加纯水稀释不改变溶质摩尔数，强酸稀释 10 倍则 pH 恰好升高 1.00）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：漏乘第 2 族强碱（如 Ba(OH)₂、Sr(OH)₂、Ca(OH)₂）的化学计量系数 2。0.0025 M Ba(OH)₂ 的 [OH⁻] 是 0.0050 M 而非 0.0025 M，pH 会差出 log(2) = 0.30 个单位！",
      "⚠️ 易错点 2：强碱算完 pOH 后忘记用 14.00 − pOH 转换成 pH。只要养成“算出强碱 pH 必须大于 7”的直觉检验，即可 100% 规避。",
      "⚠️ 易错点 3：强酸强碱混合后忘记除以“混合总体积 V₁ + V₂”，或将稀释使 pH 升高 1 个单位误算成“稀释 2 倍”而非“稀释 10 倍”。"
    ]
  },
  "chemistry:8.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.3",
    "titleEn": "Weak Acid and Base Equilibria",
    "titleZh": "弱酸 Ka、弱碱 Kb 与电离度",
    "concept": "Weak acids and weak bases ionize only partially in water, establishing dynamic equilibria quantified by Ka and Kb (linked via Ka × Kb = Kw for conjugate pairs) and solved using ICE tables with the 5% approximation.",
    "conceptZh": "弱酸与弱碱在水中仅发生部分电离（K << 1），溶液中未电离分子仍占绝大多数；利用 ICE 表配合 5% 近似（x << C₀）可高效求解 Ka、Kb、pH 与电离度，且共轭酸碱对永远满足 Ka × Kb = Kw。",
    "goals": [
      "8.3.A Explain the relationship among pH, pOH, and concentrations of all species in a solution of a monoprotic weak acid or weak base.",
      "8.3.A.1 Use ICE tables and the 5% approximation to calculate Ka, Kb, equilibrium ion concentrations, pH, pOH, and percent ionization of weak acids and weak bases.",
      "8.3.A.2 Apply Ka × Kb = Kw to conjugate acid-base pairs and explain why diluting a weak acid lowers [H₃O⁺] while increasing percent ionization."
    ],
    "terms": [
      [
        "Acid Dissociation Constant (Ka)",
        "弱酸电离常数",
        "The equilibrium constant for HA(aq) + H₂O(l) ⇌ H₃O⁺(aq) + A⁻(aq), given by Ka = [H₃O⁺][A⁻]/[HA]; larger Ka (smaller pKa) means a stronger weak acid（弱酸电离平衡常数，Ka 越大或 pKa 越小，酸性越强）。"
      ],
      [
        "Base Ionization Constant (Kb)",
        "弱碱电离常数",
        "The equilibrium constant for B(aq) + H₂O(l) ⇌ HB⁺(aq) + OH⁻(aq), given by Kb = [HB⁺][OH⁻]/[B]; larger Kb (smaller pKb) means a stronger weak base（弱碱电离平衡常数，Kb 越大或 pKb 越小，碱性越强）。"
      ],
      [
        "Conjugate Relation (Ka × Kb = Kw)",
        "共轭酸碱常数乘积关系",
        "For any conjugate acid-base pair, Ka(acid) × Kb(conjugate base) = Kw = 1.0 × 10⁻¹⁴ (25 °C), meaning a stronger acid always has a weaker conjugate base（任意共轭对满足 Ka·Kb = Kw，酸越强则其共轭碱越弱）。"
      ],
      [
        "Percent Ionization",
        "电离度 / 电离百分率",
        "The fraction of initial weak acid or base molecules that ionize at equilibrium: ([H₃O⁺]_eq / [HA]₀) × 100%; it increases as initial concentration decreases upon dilution（平衡电离浓度占初始浓度的百分比，稀释时电离度反而增大）。"
      ],
      [
        "5% Approximation",
        "5% 近似法",
        "Simplifying [HA]_eq = C₀ − x ≈ C₀ when x / C₀ ≤ 5% (typically C₀ / K ≥ 400), avoiding the quadratic formula in AP Chemistry calculations（当电离度不超过 5% 时略去分母中的 −x，AP 化学不要求解一元二次方程）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：直接把弱酸初始浓度代入 pH = −log C₀（误当成强酸），或开方时忘记取平方根（直接对 Ka × C₀ 取 −log）。",
      "⚠️ 易错点 2：求弱碱（如 NH₃）溶液 pH 时，把 x = √(Kb · C₀) 直接取负对数当成 pH！那其实是 pOH，25 °C 下必须再用 14.00 − pOH。",
      "⚠️ 易错点 3：误以为“稀释弱酸会让电离度减小”或“稀释会改变 Ka”。恒温下 Ka 绝对不变；加水稀释使 Q < Ka，平衡右移，因此电离度增大而 [H₃O⁺] 降低。"
    ]
  },
  "chemistry:8.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.4",
    "titleEn": "Acid-Base Reactions and Buffers",
    "titleZh": "酸碱中和反应与盐类水解",
    "concept": "When acids and bases are mixed, strong reactants drive proton transfer stoichiometrically to completion, and the pH of the resulting solution depends on whether excess strong reagent, a weak conjugate buffer pair, or a hydrolyzing salt remains.",
    "conceptZh": "不同强弱酸碱混合时，只要含强酸或强碱，中和反应便定量进行到底（先做摩尔计量 BCA 表）；最终溶液呈酸性、中性、碱性还是构成缓冲溶液，完全取决于反应结束后溶液中剩下的主要微粒及其盐类水解平衡。",
    "goals": [
      "8.4.A Explain the relationship among the concentrations of major species in a mixture of weak and strong acids and bases.",
      "8.4.A.1 Write net ionic equations and perform BCA stoichiometric calculations for strong-strong, weak-strong, and weak-weak acid-base mixtures.",
      "8.4.A.2 Predict and calculate the pH of aqueous salt solutions and equimolar weak-strong neutralization mixtures using conjugate hydrolysis equilibria."
    ],
    "terms": [
      [
        "Net Ionic Equation (Acid-Base)",
        "酸碱净离子方程式",
        "Shows only reacting species: strong acids/bases are written as H₃O⁺ / OH⁻, whereas weak acids (HA) and weak bases (B) remain written as intact molecules（强酸强碱拆为 H₃O⁺/OH⁻，弱酸弱碱必须保留完整分子式）。"
      ],
      [
        "Salt Hydrolysis",
        "盐类水解",
        "The acid-base reaction of a salt's cation or anion with water: conjugate bases of weak acids (e.g., F⁻, CH₃COO⁻, CN⁻) yield basic solutions, while conjugate acids of weak bases (e.g., NH₄⁺) and small high-charge cations (Al³⁺, Fe³⁺) yield acidic solutions（弱酸阴离子水解呈碱性，弱碱阳离子及高价小半径金属阳离子水解呈酸性）。"
      ],
      [
        "Spectator (Neutral) Ions",
        "旁观 / 中性离子",
        "Cations of strong bases (Li⁺, Na⁺, K⁺, Ca²⁺, Sr²⁺, Ba²⁺) and anions of strong acids (Cl⁻, Br⁻, I⁻, NO₃⁻, ClO₄⁻) that do not hydrolyze appreciably in water（强碱阳离子与强酸阴离子在水中几乎不水解，不影响 pH）。"
      ],
      [
        "BCA Stoichiometry Table",
        "摩尔反应前中后表 (Before-Change-After)",
        "A mole-based limiting-reactant table executed BEFORE any equilibrium ICE calculation whenever a strong acid or strong base reacts with a weak conjugate partner（含强酸/强碱混合时，必须先按摩尔做 BCA 反应表，再用剩余物列 ICE 或缓冲公式）。"
      ],
      [
        "Equivalence Hydrolysis",
        "等当量点盐水解",
        "Equimolar weak acid + strong base leaves only A⁻ (pH > 7); equimolar weak base + strong acid leaves only HB⁺ (pH < 7), whose concentration must account for the combined total volume（弱酸+强碱等摩尔生成 A⁻ 呈碱性；弱碱+强酸等摩尔生成 HB⁺ 呈酸性，切记按总体积算浓度）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：在弱酸 + 强碱净离子方程式中把弱酸错写成 H⁺ + OH⁻ → H₂O。AP FRQ 明确要求弱酸（如 HF、CH₃COOH）和弱碱（如 NH₃）必须写完整分子式：HF(aq) + OH⁻(aq) → F⁻(aq) + H₂O(l)。",
      "⚠️ 易错点 2：等体积混合 0.20 M HCOOH 与 0.20 M NaOH 后，计算 HCOO⁻ 水解时忘记体积翻倍，错误地用 [HCOO⁻] = 0.20 M 而非 0.10 M！",
      "⚠️ 易错点 3：比较 NaF 与 NaCN 溶液 pH 时看反 Ka 大小，误以为“HF 的 Ka 更大所以 NaF 碱性更强”。事实恰恰相反：Ka(HCN) 更小 → Kb(CN⁻) 更大 → NaCN 碱性更强、pH 更高！"
    ]
  },
  "chemistry:8.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.5",
    "titleEn": "Acid-Base Titrations",
    "titleZh": "酸碱滴定曲线、半当量点与指示剂",
    "concept": "An acid-base titration curve tracks solution pH against titrant volume, revealing analyte concentration at the equivalence point, acid/base strength (pKa or pKb) at the half-equivalence point, and the optimal indicator transition window.",
    "conceptZh": "酸碱滴定曲线完整呈现了中和过程中 pH 与微粒组成的演化：当量点（Equivalence Point）的体积定量决定待测液浓度，当量点 pH 反映生成盐的水解性质并指导指示剂选择，而半当量点（Half-Equivalence Point）的 pH 则直接等于弱酸的 pKa。",
    "goals": [
      "8.5.A Explain results from the titration of a mono- or polyprotic acid or base solution, in relation to the properties of the solution and its components.",
      "8.5.A.1 Extract analyte molarity from the equivalence point volume and determine pKa (or pKb) from the half-equivalence point of a weak acid or weak base titration curve.",
      "8.5.A.2 Select an appropriate acid-base indicator whose transition range brackets the equivalence point pH and evaluate how laboratory errors affect calculated analyte concentration."
    ],
    "terms": [
      [
        "Equivalence Point",
        "当量点 / 化学计量点",
        "The point in a titration where stoichiometrically equivalent moles of titrant and analyte have reacted (n_acid = n_base for monoprotic systems), corresponding to the steepest inflection on the pH curve（滴定剂与待测物按计量比恰好完全反应的点，位于曲线最陡拐点）。"
      ],
      [
        "Half-Equivalence Point",
        "半当量点",
        "The point where V_titrant = ½ V_eq in a weak acid/base titration, where [HA] = [A⁻] and therefore pH = pKa (or [B] = [HB⁺] and pOH = pKb)（加入一半当量点体积滴定剂的位置，弱酸与其共轭碱等量，直接读出 pH = pKa）。"
      ],
      [
        "Endpoint",
        "滴定终点",
        "The experimental point at which an acid-base indicator noticeably changes color; an ideal indicator has its pKa (transition range pKa ± 1) close to the equivalence point pH（指示剂发生颜色突变的实验点，须紧邻当量点 pH）。"
      ],
      [
        "Buffer Region",
        "缓冲平缓区",
        "The relatively flat portion of a weak acid or weak base titration curve surrounding the half-equivalence point where significant amounts of both conjugate species coexist（半当量点附近曲线最平缓的区域，弱酸与其共轭碱共存抵抗 pH 剧变）。"
      ],
      [
        "Polyprotic Titration Curve",
        "多元酸滴定曲线",
        "A titration curve for a diprotic (H₂A) or triprotic (H₃A) acid exhibiting distinct buffer regions (pKa1, pKa2) and evenly spaced equivalence points (V_eq2 = 2 V_eq1)（多元酸呈现多级缓冲平台与等间距当量点，如二元酸第二个当量点体积恰为第一个的两倍）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“弱酸当量点需要更少 NaOH”当成常识。错！只要初始摩尔数相同，弱酸和强酸消耗的 NaOH 体积完全相等，因为强碱会不断拉动弱酸电离直至全部中和。",
      "⚠️ 易错点 2：把半当量点（pH = pKa）与当量点（所有 HA 转为 A⁻）混为一谈，或选择指示剂时错选了 pKa ≈ 弱酸 pKa 的指示剂（那样会在半当量点就提前变色！）。",
      "⚠️ 易错点 3：误以为向装有待测酸的锥形瓶中加蒸馏水冲洗内壁会导致测得的酸浓度偏低。锥形瓶加水不改变酸的总摩尔数 n(HA)，因此 V_eq 保持不变，测得浓度不受影响；真正造成偏大误差的是滴定管内残留水稀释了滴定剂！"
    ]
  },
  "chemistry:8.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.6",
    "titleEn": "Molecular Structure of Acids and Bases",
    "titleZh": "分子结构对酸碱强弱的影响",
    "concept": "The strength of an acid depends on how easily its H–X or O–H bond breaks to release H⁺ and how effectively its conjugate base stabilizes the resulting negative charge via bond length, electronegativity, inductive electron withdrawal, and resonance delocalization.",
    "conceptZh": "酸的强弱归根结底取决于两大分子结构因素：一是质子相连的共价键（H–X 或 O–H）有多容易极化/断裂，二是失去 H⁺ 后生成的共轭碱负电荷有多稳定（通过电负性诱导效应与共振离域分散电荷）。",
    "goals": [
      "8.6.A Explain the relationship between the strength of an acid or base and the structure of the molecule or ion.",
      "8.6.A.1 Account for binary acid strength trends down a group (increasing bond length / decreasing bond strength) and across a period (increasing electronegativity and bond polarity).",
      "8.6.A.2 Explain why oxyacids and substituted carboxylic acids become stronger as the number of terminal oxygen atoms, electronegativity of nearby atoms, and resonance stabilization of the conjugate base increase."
    ],
    "terms": [
      [
        "Binary Acid (H–X)",
        "二元氢化物酸",
        "An acid consisting of hydrogen bonded directly to one nonmetal atom (e.g., HF, HCl, HBr, HI, H₂S); acidity increases down a group due to weaker H–X bonds and across a period due to higher electronegativity（氢与单种非金属直接成键的酸，同族向下键长变长、键能减弱导致酸性增强）。"
      ],
      [
        "Oxyacid (H–O–YOn)",
        "含氧酸",
        "An acid in which the ionizable hydrogen is bonded to an oxygen atom attached to a central atom Y (e.g., HClO, HClO₂, HClO₃, HClO₄); acidity increases with more terminal O atoms and higher electronegativity of Y（可电离 H 连在 O 上的酸，端氧越多或中心原子电负性越强，酸性越强）。"
      ],
      [
        "Inductive Effect",
        "诱导效应",
        "The pull of electron density through sigma bonds toward more electronegative atoms (such as terminal O, F, or Cl), which polarizes the O–H bond and disperses negative charge in the conjugate base（高电负性原子沿 σ 键拉走电子云，使 O–H 键更易离解且稳定共轭碱）。"
      ],
      [
        "Resonance Stabilization",
        "共振稳定作用",
        "The delocalization of negative charge across multiple electronegative oxygen atoms in a conjugate base (e.g., RCOO⁻ or ClO₄⁻), lowering the energy of the anion and favoring proton loss（共轭碱负电荷借共振分散至多个氧原子上，大幅降低阴离子能量并增强酸性）。"
      ],
      [
        "Carboxylic Acid (R–COOH)",
        "羧酸",
        "An organic weak acid containing the –COOH group; far more acidic than alcohols (R–OH) because its conjugate base (RCOO⁻) delocalizes negative charge over two equivalent oxygen atoms（含羧基的有机弱酸，因共轭碱 RCOO⁻ 具有共振离域而远强于醇类）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把含氧酸 HClO > HBrO > HIO 的规律与二元酸 HF < HCl < HBr < HI 混淆。关键区分：HClO 断的是 O–H 键（Cl 拉电子极化 O–H），而 HCl 断的是 Cl–H 键（直接取决于 H–X 键长与键能）。",
      "⚠️ 易错点 2：误把所有分子里的 H 都当成酸性氢，例如以为 CH₃COOH 是四元酸，或把乙醇 CH₃CH₂OH 当成强碱（含 –OH 是共价羟基而非离子型 OH⁻！）。",
      "⚠️ 易错点 3：解释 HClO₄ 强于 HClO 时只笼统说“氧原子更多”，未说明“更多高电负性端氧拉走 O–H 键电子云（增强键极性）并使共轭碱 ClO₄⁻ 的负电荷通过共振分散在更多氧原子上”。"
    ]
  },
  "chemistry:8.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.7",
    "titleEn": "pH and pKa",
    "titleZh": "pH 与 pKa 比较判断优势型体",
    "concept": "Comparing a solution's pH to the pKa of a weak acid-base conjugate pair immediately determines whether the protonated acid form (HA) or deprotonated conjugate base form (A⁻) predominates at equilibrium.",
    "conceptZh": "无需复杂计算，只需直接比较溶液当前的 pH 与弱酸的 pKa，就能瞬间判断微观溶液中哪一种型体占绝对优势：pH < pKa 时偏酸性环境“把质子按在分子上”（[HA] > [A⁻]）；pH > pKa 时偏碱性环境“把质子拔下来”（[A⁻] > [HA]）。",
    "goals": [
      "8.7.A Explain the relationship between the predominant form of a weak acid or base in solution at a given pH and the pKa of the conjugate acid or the pKb of the conjugate base.",
      "8.7.A.1 Predict whether [HA] > [A⁻], [HA] = [A⁻], or [A⁻] > [HA] (and estimate their exact ratio 10^(pH − pKa)) from pH and pKa values.",
      "8.7.A.2 Apply pH vs. pKa comparisons to predict acid-base indicator colors and predominant ionic species of polyprotic acids across pH ranges."
    ],
    "terms": [
      [
        "Protonated Form (HA / HIn)",
        "质子化型体（酸式）",
        "The conjugate acid species bearing the ionizable H⁺; predominates whenever solution pH < pKa（携带质子 H⁺ 的酸式微粒，当溶液 pH < pKa 时占优势）。"
      ],
      [
        "Deprotonated Form (A⁻ / In⁻)",
        "去质子化型体（碱式）",
        "The conjugate base species formed after losing H⁺; predominates whenever solution pH > pKa（失去质子 H⁺ 的碱式微粒，当溶液 pH > pKa 时占优势）。"
      ],
      [
        "Predominant Species",
        "优势型体",
        "The conjugate species present at the highest equilibrium concentration at a given pH; for a polyprotic acid H₂A, H₂A dominates below pKa1, HA⁻ between pKa1 and pKa2, and A²⁻ above pKa2（特定 pH 下浓度最高的微粒型体，多元酸按各 pKa 划分区间）。"
      ],
      [
        "Acid-Base Indicator (HIn / In⁻)",
        "酸碱指示剂",
        "A weak organic acid whose protonated form (HIn) and conjugate base form (In⁻) display distinct colors; HIn color dominates at pH < pKa − 1 and In⁻ color dominates at pH > pKa + 1（酸式与碱式颜色不同的弱酸指示剂，按 pH 与 pKa 差值显色）。"
      ],
      [
        "Species Ratio (Ratio [A⁻]/[HA] = antilog(pH − pKa))",
        "共轭浓度比",
        "The exact quantitative ratio [A⁻]/[HA] = 10^(pH − pKa): a difference of 1 pH unit gives a 10:1 ratio, and 2 pH units gives a 100:1 ratio（由 pH − pKa 的差值直接算出共轭碱与共轭酸的精确倍率）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把 pH < pKa 与 pH > pKa 的优势型体记反！记忆锚点：低 pH = 高 [H⁺] = 环境里全是质子，所以把质子“压在”分子上，酸式 HA 占主导。",
      "⚠️ 易错点 2：对弱碱（如 NH₃，pKb = 4.75）直接拿 pH 去跟 pKb 比较！大错特错：必须先换算成共轭酸 NH₄⁺ 的 pKa = 14.00 − 4.75 = 9.25，再比较 pH 与 9.25（pH < 9.25 时 NH₄⁺ 主导，pH > 9.25 时 NH₃ 主导）。",
      "⚠️ 易错点 3：在多元酸中只看 pH > pKa1 就误选完全脱质子的最终阴离子（如把 pH = 9.0 的磷酸溶液误选成 PO₄³⁻）。必须同时比 pKa2 和 pKa3！"
    ]
  },
  "chemistry:8.8": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.8",
    "titleEn": "Properties of Buffers",
    "titleZh": "缓冲溶液的抗酸碱机制",
    "concept": "A buffer solution contains substantial, comparable amounts of a weak acid and its conjugate base (or a weak base and its conjugate acid), resisting drastic pH changes by neutralizing added H₃O⁺ with the weak base component and added OH⁻ with the weak acid component.",
    "conceptZh": "缓冲溶液（Buffer）必须同时含有相当数量的一对“弱共轭酸碱对”（HA + A⁻ 或 B + HB⁺）：外加强酸时由共轭碱中和、外加强碱时由共轭酸中和，将强酸/强碱转化为弱酸/弱碱，从而把 pH 波动压制在极小范围内。",
    "goals": [
      "8.8.A Explain the relationship between the ability of a buffer to stabilize pH and the reactions that occur when an acid or a base is added to a buffered solution.",
      "8.8.A.1 Identify valid buffer preparations (direct mixing of conjugate pair or partial neutralization of excess weak acid/base with a limiting strong reagent) and reject non-buffers.",
      "8.8.A.2 Write net ionic equations showing how buffer components neutralize added H₃O⁺ or OH⁻ and explain why moderate dilution leaves buffer pH virtually unchanged."
    ],
    "terms": [
      [
        "Buffer Solution",
        "缓冲溶液",
        "An aqueous solution containing significant concentrations of a weak acid and its conjugate base (or a weak base and its conjugate acid) that resists large changes in pH upon small additions of strong acid or strong base（同时含足量弱酸及其共轭碱，能抵抗外加少量强酸强碱引起 pH 剧变的溶液）。"
      ],
      [
        "Partial Neutralization Preparation",
        "部分中和配制法",
        "Preparing a buffer by reacting an EXCESS of a weak acid with a LIMITING amount of strong base (e.g., 2 mol HA + 1 mol NaOH → 1 mol HA + 1 mol A⁻), or excess weak base with limiting strong acid（用过量弱酸配限量强碱，或过量弱碱配限量强酸，原位生成共轭对）。"
      ],
      [
        "Acid-Neutralizing Component",
        "抗酸组分 (A⁻ 或 B)",
        "The conjugate base in a buffer that consumes added strong acid via A⁻ + H₃O⁺ → HA + H₂O (or B + H₃O⁺ → HB⁺ + H₂O), converting strong acid into a weak acid（缓冲液中的碱组分，吸收外加 H₃O⁺ 生成弱酸）。"
      ],
      [
        "Base-Neutralizing Component",
        "抗碱组分 (HA 或 HB⁺)",
        "The conjugate acid in a buffer that consumes added strong base via HA + OH⁻ → A⁻ + H₂O (or HB⁺ + OH⁻ → B + H₂O), converting strong base into a weak base（缓冲液中的酸组分，吸收外加 OH⁻ 生成弱碱）。"
      ],
      [
        "Dilution Invariance of Buffer pH",
        "缓冲 pH 的稀释不变性",
        "Adding distilled water dilutes both [HA] and [A⁻] by the same factor, leaving their ratio [A⁻]/[HA]—and therefore the buffer pH—essentially unchanged（加水稀释同时等比例降低 [HA] 与 [A⁻]，二者比值不变，故 pH 基本恒定）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把“等摩尔弱酸 + 等摩尔强碱”（例如 50 mL 0.20 M CH₃COOH + 50 mL 0.20 M NaOH）错选成缓冲溶液！等摩尔混合会把所有 CH₃COOH 全部消耗光，只剩单一盐 CH₃COO⁻，根本无法抗碱！",
      "⚠️ 易错点 2：写 NH₃ / NH₄⁺ 缓冲液加 HCl 的反应时，错把 H₃O⁺ 写成跟 Cl⁻ 或 NH₄⁺ 反应，或把抗酸组分与抗碱组分写反。",
      "⚠️ 易错点 3：误以为把缓冲液用蒸馏水稀释 2 倍会让 pH 升高 0.30（那是强酸的规律，而非缓冲液！缓冲液因分子分母同时减半，pH 几乎不变）。"
    ]
  },
  "chemistry:8.9": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.9",
    "titleEn": "Henderson-Hasselbalch Equation",
    "titleZh": "亨德森-哈塞尔巴尔赫方程",
    "concept": "The Henderson-Hasselbalch equation, pH = pKa + log([A⁻]/[HA]), directly calculates buffer pH from the conjugate acid-base ratio and guides both buffer design for a target pH and post-addition pH updates.",
    "conceptZh": "亨德森-哈塞尔巴尔赫方程（Henderson-Hasselbalch Equation）把缓冲液 pH 直接表达为 pKa 与共轭碱/酸比值对数之和；由于同处一个溶液体积中，比值既可用浓度比也可用摩尔数比代入，是缓冲计算、加酸碱更新与定向配制缓冲液的终极利器。",
    "goals": [
      "8.9.A Identify the pH of a buffer solution based on the identity and concentrations of the conjugate acid-base pair used to create the buffer.",
      "8.9.A.1 Calculate the pH of a buffer from concentrations or moles of conjugate acid and conjugate base, including after small additions of strong acid or strong base using BCA stoichiometry.",
      "8.9.A.2 Design a buffer for a target pH by selecting a conjugate pair with pKa closest to the target pH and solving for the required [A⁻]/[HA] ratio."
    ],
    "terms": [
      [
        "Henderson-Hasselbalch Equation",
        "亨德森-哈塞尔巴尔赫方程",
        "pH = pKa + log([A⁻]/[HA]) = pKa + log(n(A⁻)/n(HA)), derived from the Ka expression under the assumption that initial and equilibrium concentrations are nearly equal（缓冲液 pH 标准公式，源自 Ka 表达式与同离子抑制电离近似）。"
      ],
      [
        "Base-Over-Acid Ratio",
        "碱比酸比率 ([A⁻]/[HA])",
        "The conjugate base concentration (or moles) ALWAYS goes in the numerator and the conjugate acid ALWAYS goes in the denominator for the pH form of the equation（在 pH 形式方程中，分子永远是共轭碱，分母永远是共轭酸）。"
      ],
      [
        "Target-pH Buffer Selection",
        "目标 pH 缓冲选型",
        "Choosing a conjugate pair whose pKa lies within ±1 unit of (and as close as possible to) the desired target pH before adjusting the [A⁻]/[HA] ratio（配制目标 pH 缓冲液时，首要原则是挑选 pKa 最接近目标 pH 的共轭对）。"
      ],
      [
        "Common-Ion Suppression Assumption",
        "同离子抑制近似",
        "The presence of substantial A⁻ suppresses HA ionization via Le Châtelier's principle, justifying [HA]_eq ≈ [HA]₀ and [A⁻]_eq ≈ [A⁻]₀ in Henderson-Hasselbalch（高浓度共轭碱同离子大幅抑制弱酸电离，使平衡浓度几乎等于初始浓度）。"
      ],
      [
        "BCA + Henderson-Hasselbalch Pipeline",
        "先 BCA 后 H-H 两步法",
        "For strong acid or base added to a buffer, first update moles via complete stoichiometry (BCA), then insert the updated mole ratio directly into Henderson-Hasselbalch（向缓冲液加少量强酸/碱时，先做摩尔 BCA 更新，再把新摩尔比直接代入方程）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把 Henderson-Hasselbalch 分子分母写反成 log([HA]/[A⁻])！只要每次算完核对“碱多则 pH > pKa，酸多则 pH < pKa”，即可 100% 揪出倒置错误。",
      "⚠️ 易错点 2：对弱碱缓冲液（如 NH₃ / NH₄⁺）直接把 pKb 当成 pKa 代入 pH 公式，错把 NH₃ 体系的 pH 算成 4.75 而不是 9.25！",
      "⚠️ 易错点 3：向缓冲液加 NaOH 时只把 A⁻ 加上 Δn 却忘了把 HA 减去 Δn（或加减方向写反），导致比值算错；切记一侧减多少，另一侧必等量加多少！"
    ]
  },
  "chemistry:8.10": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.10",
    "titleEn": "Buffer Capacity",
    "titleZh": "缓冲容量与最佳缓冲比",
    "concept": "Buffer capacity—the amount of strong acid or strong base a buffer can absorb before experiencing a large pH shift—increases with higher absolute concentrations of conjugate components and is maximized equally in both directions when [A⁻] = [HA] (pH = pKa).",
    "conceptZh": "缓冲容量（Buffer Capacity）衡量缓冲液抵抗 pH 剧变的最大承受量，由“绝对浓度”和“组分比例”双重决定：比例相同而浓度越高，初始 pH 相同但缓冲容量成倍增大；当 [A⁻] = [HA] 时双向抗酸抗碱最均衡，若某一组分偏多则对异性强试剂的抗性更强；一旦外加酸碱超过对应组分摩尔数，缓冲即被击穿。",
    "goals": [
      "8.10.A Explain the relationship between the buffer capacity of a solution and the relative concentrations of the conjugate acid and conjugate base components of the solution.",
      "8.10.A.1 Contrast buffer pH (controlled by the ratio [A⁻]/[HA]) with buffer capacity (controlled by the absolute moles/concentrations of HA and A⁻).",
      "8.10.A.2 Predict asymmetric resistance to added acid vs. base when [A⁻] ≠ [HA] and calculate pH when strong acid or base exceeds the buffer's capacity."
    ],
    "terms": [
      [
        "Buffer Capacity",
        "缓冲容量",
        "The amount (in moles) of strong acid or strong base a buffer can neutralize before its pH changes appreciably (typically by more than 1 pH unit)（缓冲液在 pH 发生剧烈跳变前所能中和强酸或强碱的最大摩尔量）。"
      ],
      [
        "Effective Buffer Range",
        "有效缓冲范围",
        "The pH window pKa − 1 to pKa + 1, corresponding to conjugate ratios between 0.1 ≤ [A⁻]/[HA] ≤ 10, within which both components remain sufficient to resist pH shifts（pH = pKa ± 1，对应碱酸比 1:10 至 10:1 的有效区间）。"
      ],
      [
        "Optimal Buffer Ratio",
        "最佳均衡缓冲比",
        "[A⁻] = [HA] (ratio = 1:1, pH = pKa), which maximizes a buffer's overall equal capacity to resist BOTH added strong acid and added strong base（碱酸 1:1 等量时，对强酸和强碱的综合双向抗性最大）。"
      ],
      [
        "Asymmetric Buffer Capacity",
        "非对称缓冲容量",
        "When [HA] > [A⁻], the buffer has greater capacity to neutralize added base (OH⁻) than added acid (H₃O⁺); when [A⁻] > [HA], it has greater capacity to neutralize added acid (H₃O⁺)（HA 多则更抗碱 OH⁻，A⁻ 多则更抗酸 H₃O⁺）。"
      ],
      [
        "Buffer Exhaustion (Breakthrough)",
        "缓冲击穿 / 耗尽",
        "Occurs when added moles of strong acid exceed n(A⁻) or added strong base exceed n(HA), leaving excess strong H₃O⁺ or OH⁻ that causes an abrupt pH plunge or spike（外加强酸超 n(A⁻) 或强碱超 n(HA) 时，对应组分耗尽，剩余强试剂使 pH 骤变）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：误以为“0.50 M HA / 0.50 M A⁻ 的 pH 高于（或低于）0.050 M HA / 0.050 M A⁻”。错！两者比值同为 1.0，初始 pH 完全相同（均等于 pKa），不同的是前者的缓冲容量是后者的 10 倍！",
      "⚠️ 易错点 2：把“抗酸能力”与“酸组分多”混为一谈！抗外加强酸（H₃O⁺）靠的是缓冲液中的碱组分 A⁻，抗外加强碱（OH⁻）靠的才是酸组分 HA！",
      "⚠️ 易错点 3：发生缓冲击穿（如加了 0.030 mol HCl 到仅含 0.020 mol A⁻ 的缓冲液中）后硬套 H-H 方程，算出 log(负数) 陷入死胡同。只要剩余强酸 0.010 mol，直接除以总体积算 pH 即可！"
    ]
  },
  "chemistry:8.11": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 8 · Topic 8.11",
    "titleEn": "pH and Solubility",
    "titleZh": "pH 对难溶盐溶解度的影响",
    "concept": "Lowering the pH increases the solubility of sparingly soluble salts that contain basic anions (such as OH⁻, F⁻, CO₃²⁻, PO₄³⁻, or S²⁻) because H₃O⁺ protonates the anion, lowering Qsp below Ksp and shifting dissolution right, whereas salts of strong-acid anions (such as Cl⁻, Br⁻, or I⁻) are unaffected by pH.",
    "conceptZh": "Fall 2024+ 新考纲将本节从旧 Unit 7.13 正式归入 Unit 8.11！判断 pH 对难溶盐溶解度的影响只需看阴离子是否为弱酸的共轭碱（或 OH⁻）：若是碱性阴离子，加酸（降 pH）会消耗阴离子使 Qsp < Ksp，溶解平衡右移、溶解度显著增大；若阴离子来自强酸（如 AgCl 中的 Cl⁻），改变 pH 对溶解度基本无影响。",
    "goals": [
      "8.11.A Identify the qualitative effect of changes in pH on the solubility of a salt.",
      "8.11.A.1 Predict whether lowering or raising pH increases, decreases, or leaves unchanged the solubility of sparingly soluble ionic compounds based on the basicity of the anion.",
      "8.11.A.2 Calculate the molar solubility of an insoluble metal hydroxide M(OH)ₙ in a solution buffered at a fixed pH using Ksp and distinguish true pH effects from common-ion effects."
    ],
    "terms": [
      [
        "Basic Anion Salt",
        "含碱性阴离子难溶盐",
        "A sparingly soluble salt whose anion is OH⁻ or the conjugate base of a weak acid (e.g., CaCO₃, CaF₂, Ag₃PO₄, Mg(OH)₂, CuS); its solubility INCREASES as pH decreases（含 OH⁻ 或弱酸共轭碱阴离子的难溶盐，降低 pH 使溶解度显著增大）。"
      ],
      [
        "Negligible-Base Anion Salt",
        "强酸阴离子难溶盐",
        "A sparingly soluble salt whose anion is the conjugate base of a strong acid (Cl⁻, Br⁻, I⁻, e.g., AgCl, AgBr, AgI, PbCl₂); its solubility is essentially unaffected by adding strong acid without a common ion（阴离子为强酸共轭碱的难溶盐，纯 pH 变化对其溶解度几乎无影响）。"
      ],
      [
        "Protonation-Driven Dissolution",
        "质子化驱动溶解",
        "Added H₃O⁺ reacts with dissolved basic anions (e.g., F⁻ + H₃O⁺ → HF + H₂O), decreasing free anion concentration so Qsp < Ksp and shifting MX(s) ⇌ M⁺(aq) + X⁻(aq) to the right（H₃O⁺ 结合溶液中的碱性阴离子导致 Qsp < Ksp，拉动沉淀溶解平衡右移）。"
      ],
      [
        "Buffered Hydroxide Solubility",
        "固定 pH 缓冲液中氢氧化物溶解度",
        "In a solution buffered at fixed pH, [OH⁻] is held constant by the buffer, so the molar solubility of M(OH)ₙ is simply [Mⁿ⁺] = Ksp / [OH⁻]ⁿ（在恒定 pH 缓冲液中 [OH⁻] 固定不变，难溶氢氧化物溶解度直接由 Ksp / [OH⁻]ⁿ 算得）。"
      ],
      [
        "pH Effect vs. Common-Ion Effect",
        "pH 效应与同离子效应区分",
        "Adding HNO₃ to AgCl(s) does not change solubility (no protonation of Cl⁻), whereas adding HCl(aq) DECREASES AgCl solubility solely because of the common ion Cl⁻ (Qsp > Ksp), not pH（向 AgCl 加 HNO₃ 溶解度不变，加 HCl 反而降低溶解度是因为 Cl⁻ 的同离子效应而非 pH）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为“只要加酸，所有难溶盐的溶解度都会增大”！错！AgCl、AgBr、AgI、PbCl₂ 的阴离子来自强酸，加 HNO₃ 降 pH 对它们的溶解度毫无影响。",
      "⚠️ 易错点 2：认为“加酸使 CaF₂ 更易溶是因为 Ksp 变大了”。大错特错！Ksp 只随温度改变；加酸增大的是“摩尔溶解度 s”，机理是消耗 F⁻ 使 Qsp < Ksp 而平衡右移，Ksp 恒定不变！",
      "⚠️ 易错点 3：在固定 pH 缓冲液中计算 Mg(OH)₂ 溶解度时，错误地把 [OH⁻] 设为 2s（套用纯水 4s³ = Ksp），或忘记对 [OH⁻] 取平方！"
    ]
  },
  "chemistry:9.1": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.1",
    "titleEn": "Introduction to Entropy",
    "titleZh": "熵与微观状态数",
    "concept": "Entropy (S) quantifies the dispersal of matter and energy within a system, increasing whenever particles can occupy a greater number of accessible spatial and energetic microstates.",
    "conceptZh": "熵（Entropy，S）衡量体系中物质与能量的分散程度；微观粒子可占据的空间位置与能量排布方式（微观状态数 W）越多，体系的熵就越大，是理解 Unit 9 热力学自发性的根基。",
    "goals": [
      "9.1.A Identify the sign and relative magnitude of the entropy change associated with chemical or physical processes.",
      "9.1.A.1 Explain entropy increases in terms of the dispersal of matter and kinetic energy across a greater number of accessible particulate microstates.",
      "9.1.A.2 Predict the sign of ΔS for phase changes, volume/temperature changes, mixing of gases or solutions, and chemical reactions using Δngas."
    ],
    "terms": [
      [
        "Entropy (S)",
        "熵",
        "A thermodynamic state function measuring the dispersal of matter and energy in a system, proportional to the number of energetically equivalent microstates available to its particles（衡量体系物质与能量分散程度的状态函数，本质上对应微观粒子可及状态数的多少）。"
      ],
      [
        "Microstate (W)",
        "微观状态",
        "A specific microscopic arrangement of the positions and kinetic energies of all particles in a system corresponding to a given macroscopic state（给定宏观状态下，所有粒子在空间位置与能量分布上的一种具体微观排布方式）。"
      ],
      [
        "Dispersal of Matter and Energy",
        "物质与能量的分散",
        "The spreading of particles over a larger volume or greater freedom of motion and the distribution of thermal energy across more quantized molecular energy levels（粒子在更大空间/更高运动自由度上的扩散以及热能在更多能级上的分布，是 AP 阅卷首选的规范解释词）。"
      ],
      [
        "Change in Moles of Gas (Δngas)",
        "气体摩尔数变化",
        "The difference between total stoichiometric moles of gaseous products and gaseous reactants; because gases have far higher entropy than condensed phases, Δngas usually dictates the sign of ΔSrxn（产物与反应物气体总系数之差；气体熵远大于固液相，通常直接决定反应 ΔS 的正负）。"
      ],
      [
        "Phase Transition Entropy",
        "相变熵变",
        "The entropy change accompanying a change of state: melting (s → l), vaporization (l → g), and sublimation (s → g) all have ΔS > 0, whereas freezing, condensation, and deposition have ΔS < 0（物质三态转化伴随的熵变，固→液→气吸热且粒子自由度骤增，故 ΔS > 0）。"
      ],
      [
        "State Function",
        "状态函数",
        "A property such as S, H, or G whose change depends only on the initial and final states of the system, independent of the pathway taken（其变化量仅取决于始态与终态、与过程路径无关的热力学性质，如 S、H、G）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：在 AP FRQ 中仅用“disorder / chaos / messiness”敷衍解释熵增，容易被扣分。正确写法必须落脚到微观层面：more accessible microstates（更多微观状态）、greater freedom of motion（更大运动自由度）或 greater dispersal of matter/energy（物质/能量更分散）。",
      "⚠️ 易错点 2：认为气体恒温膨胀时“分子动能增大所以熵增”。恒温（constant T）意味着平均动能 KEₐvg 严格不变！恒温膨胀熵增的唯一微观原因是体积增大带来了更多空间位置微观状态（dispersal of matter）。",
      "⚠️ 易错点 3：计算 Δngas 时把固体 (s) 或液体 (l) 系数也加进去。例如 CaCO₃(s) → CaO(s) + CO₂(g) 中，总摩尔数从 1 变 2，但决定巨额熵增的关键是气体摩尔数从 0 变为 1（Δngas = +1）。"
    ]
  },
  "chemistry:9.2": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.2",
    "titleEn": "Absolute Entropy and Entropy Change",
    "titleZh": "绝对熵与标准反应熵变 ΔS°",
    "concept": "Because every substance at temperatures above absolute zero possesses positive absolute entropy (S° > 0), the standard entropy change of any process is calculated directly from tabulated standard molar entropies using ΔS°rxn = Σ S°(products) − Σ S°(reactants).",
    "conceptZh": "根据热力学第三定律，任何物质（包括 O₂(g)、Fe(s) 等标准态单质！）在 298 K 时都具有正的标准摩尔绝对熵 S° > 0；利用“产物绝对熵总和减去反应物绝对熵总和”即可精确求算标准反应熵变 ΔS°。",
    "goals": [
      "9.2.A Calculate the standard entropy change for a chemical or physical process based on the absolute entropies of the species involved in the process.",
      "9.2.A.1 Apply ΔS°rxn = Σ S°(products) − Σ S°(reactants) with correct stoichiometric coefficients and units of J/(mol rxn·K).",
      "9.2.A.2 Contrast absolute standard molar entropies (S° > 0 for all elements and compounds at 298 K) with standard enthalpies and free energies of formation (ΔH°f = 0, ΔG°f = 0 for elements in their standard states)."
    ],
    "terms": [
      [
        "Third Law of Thermodynamics",
        "热力学第三定律",
        "The entropy of a pure, perfectly ordered crystalline solid at absolute zero (0 K) is exactly zero (S = 0), establishing an absolute zero reference point for entropy（纯完美晶体在绝对零度 0 K 时的熵严格为零，从而使物质具备“绝对熵”而非仅相对生成值）。"
      ],
      [
        "Standard Molar Entropy (S°)",
        "标准摩尔绝对熵",
        "The absolute entropy of 1 mole of a pure substance at standard conditions (typically 298 K and 1 atm/1 bar), always reported in J/(mol·K) and positive for pure elements and compounds（标准状态下 1 mol 纯物质的绝对熵，单位通常为 J/(mol·K)，单质与化合物在 298 K 下均为正值）。"
      ],
      [
        "Standard Entropy Change of Reaction (ΔS°rxn)",
        "标准反应熵变",
        "The entropy change when stoichiometric moles of reactants in their standard states convert to products in their standard states, calculated as Σ n S°(products) − Σ m S°(reactants)（标准状态下按方程式计量比完成反应时的总熵变，等于产物总绝对熵减反应物总绝对熵）。"
      ],
      [
        "Molecular Complexity",
        "分子复杂度",
        "Among substances in the same phase at the same temperature, larger molecules with more atoms possess more rotational and vibrational energy modes, resulting in higher S°（同相态同温度下，原子数越多、结构越复杂的分子转动与振动能级越多，故 S° 越大，如 C₃H₈(g) > C₂H₆(g) > CH₄(g)）。"
      ],
      [
        "Extensive Property",
        "广度性质",
        "A property proportional to the amount of substance; therefore each substance's S° must be multiplied by its stoichiometric coefficient when computing ΔS°rxn（与物质的量成正比的性质，因此在计算 ΔS°rxn 时必须将每种物质的 S° 乘以其化学计量系数）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把单质的 S° 误当成 0（与 ΔH°f、ΔG°f 混淆）。例如计算 2SO₂(g) + O₂(g) → 2SO₃(g) 时漏掉 O₂(g) 的 205.2 J/(mol·K)，结果不仅数值全错，连正负号都会翻成正值！",
      "⚠️ 易错点 2：写成“反应物减产物”（Reactants − Products）或漏乘化学计量系数。口诀：Products minus Reactants（终态减始态），且每一项都必须先乘方程式系数。",
      "⚠️ 易错点 3：反求未知物质 S° 时忘记除以该物质的系数。例如已知 N₂ + 3H₂ → 2NH₃ 的 ΔS° 求 S°(NH₃) 时，求出的是 2·S°(NH₃)，必须再除以 2 才得到每摩尔的 S°(NH₃)。"
    ]
  },
  "chemistry:9.3": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.3",
    "titleEn": "Gibbs Free Energy and Thermodynamic Favorability",
    "titleZh": "吉布斯自由能 ΔG° 与热力学自发性",
    "concept": "Gibbs free energy change (ΔG° = ΔH° − TΔS°) combines enthalpy and entropy to determine whether a chemical or physical process is thermodynamically favored (ΔG° < 0) at a given temperature.",
    "conceptZh": "吉布斯自由能变（ΔG° = ΔH° − TΔS°）统一了焓变（能量趋低）与熵变（分散趋增）两大驱动力；当且仅当 ΔG° < 0 时过程在标准条件下热力学有利（thermodynamically favored），且温度 T 可翻转“焓熵对抗型”反应的自发方向。",
    "goals": [
      "9.3.A Explain whether a physical or chemical process is thermodynamically favored based on an evaluation of ΔG°.",
      "9.3.A.1 Calculate ΔG°rxn using both ΔG°rxn = Σ ΔG°f(products) − Σ ΔG°f(reactants) and ΔG° = ΔH° − TΔS° with consistent energy units (kJ vs J) and Kelvin temperature.",
      "9.3.A.2 Predict the temperature dependence of thermodynamic favorability from the signs of ΔH° and ΔS° and interpret ΔG° vs T linear plots."
    ],
    "terms": [
      [
        "Gibbs Free Energy Change (ΔG°)",
        "标准吉布斯自由能变",
        "The thermodynamic criterion for favorability at constant temperature and pressure: ΔG° < 0 indicates a thermodynamically favored process, whereas ΔG° > 0 indicates a thermodynamically unfavored process（恒温恒压下判断热力学有利性的核心判据：ΔG° < 0 有利，ΔG° > 0 不利）。"
      ],
      [
        "Thermodynamically Favored",
        "热力学有利的",
        "The preferred AP Chemistry term for processes with ΔG° < 0 (meaning products are favored at equilibrium, K > 1), used instead of 'spontaneous' to avoid implying that the reaction is fast（AP 考纲首选规范表述，等价于 ΔG° < 0，避免使用易被误解为“反应很快”的 spontaneous）。"
      ],
      [
        "Enthalpy-Driven Process",
        "焓驱动过程",
        "A reaction with ΔH° < 0 and ΔS° < 0 that is thermodynamically favored only at sufficiently low temperatures where the exothermic ΔH° term dominates over −TΔS°（ΔH° < 0、ΔS° < 0 的反应，仅在低温下因放热占主导而有利）。"
      ],
      [
        "Entropy-Driven Process",
        "熵驱动过程",
        "A reaction with ΔH° > 0 and ΔS° > 0 that is thermodynamically favored only at sufficiently high temperatures where the negative −TΔS° term outweighs the endothermic +ΔH°（ΔH° > 0、ΔS° > 0 的反应，仅在高温下因熵增项 −TΔS° 占主导而有利）。"
      ],
      [
        "Crossover Temperature (Teq)",
        "自发转变临界温度",
        "The temperature T = ΔH° / ΔS° (in Kelvin, with matching energy units) at which ΔG° = 0 and a reaction switches between thermodynamically favored and unfavored（使 ΔG° = 0 的临界温度 T = ΔH°/ΔS°，高于或低于此温度反应自发方向发生反转）。"
      ],
      [
        "Standard Free Energy of Formation (ΔG°f)",
        "标准摩尔生成自由能",
        "The free energy change for forming 1 mole of a substance from its elements in their standard states at 298 K; ΔG°f = 0 kJ/mol for any element in its standard state（标准态单质生成 1 mol 物质的自由能变，标准态单质的 ΔG°f 严格为零）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：忘记把 ΔS° 从 J/(mol·K) 除以 1000 化为 kJ/(mol·K) 就直接代入 ΔG° = ΔH° − TΔS°！这是 AP Unit 9 计算题失分率第一的陷阱，会把结果放大几百倍甚至算反符号。",
      "⚠️ 易错点 2：把 ΔG° vs T 图像的斜率直接当成 ΔS° 而漏掉负号！因为 ΔG° = ΔH° − TΔS°，所以 slope = −ΔS°：向下倾斜的直线代表 ΔS° > 0（熵增），不是 ΔS° < 0！",
      "⚠️ 易错点 3：直接把摄氏温度（如 25 °C）代入 T，或者把 ΔG° < 0 的反应称为“反应很快”。温度 T 必须是绝对温标 K，且 ΔG° 仅判断热力学有利性，与速率无关。"
    ]
  },
  "chemistry:9.4": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.4",
    "titleEn": "Thermodynamic and Kinetic Control",
    "titleZh": "热力学有利性与动力学活化能控制",
    "concept": "A thermodynamically favored process (ΔG° < 0) may proceed at an unmeasurably slow rate if it has a high activation energy (Eₐ), a situation known as kinetic control.",
    "conceptZh": "热力学有利（ΔG° < 0）只说明反应“终点在低处、方向可行”，并不保证反应“走得快”；若路径上横亘着极高的活化能垒（Eₐ），反应在常温下几乎不发生可观测转化，这称为“动力学控制（Kinetic Control）”。",
    "goals": [
      "9.4.A Explain, in terms of kinetics, why a thermodynamically favored reaction might not occur at a measurable rate.",
      "9.4.A.1 Distinguish thermodynamic parameters (ΔH°, ΔG°, K — state functions depending only on reactants and products) from kinetic parameters (Eₐ, rate constant k — path-dependent).",
      "9.4.A.2 Explain how catalysts alter the reaction pathway to lower Eₐ and increase rate without changing ΔH°, ΔG°, or K."
    ],
    "terms": [
      [
        "Kinetic Control",
        "动力学控制",
        "A condition in which a thermodynamically favored reaction (ΔG° < 0) fails to proceed at a measurable rate because its activation energy (Eₐ) is very large, making the rate constant k exceedingly small（热力学有利反应因活化能 Eₐ 过高、速率常数 k 极小而几乎观察不到明显转化的状态）。"
      ],
      [
        "Activation Energy (Eₐ)",
        "活化能",
        "The minimum kinetic energy colliding reactant particles must possess to reach the transition state and form products; determines reaction rate, NOT thermodynamic favorability（反应物碰撞达到过渡态所需的最低能量门槛；决定速率快慢，不影响 ΔG° 与平衡位置）。"
      ],
      [
        "Thermodynamic Control",
        "热力学控制",
        "Conditions (such as higher temperature or long reaction time) under which the system overcomes activation barriers and reaches equilibrium dominated by the most stable (lowest G°) products（体系能克服活化能垒、最终由最低自由能产物主导平衡的状态）。"
      ],
      [
        "Catalyst",
        "催化剂",
        "A substance that provides an alternative reaction pathway with a lower activation energy (Eₐ), increasing both forward and reverse rates while leaving ΔH°, ΔS°, ΔG°, and K completely unchanged（通过提供更低活化能新机理加快正逆反应速率、但绝不改变 ΔH°、ΔS°、ΔG° 和平衡常数 K 的物质）。"
      ],
      [
        "Metastable Substance",
        "亚稳态物质",
        "A substance such as diamond at 298 K and 1 atm that is thermodynamically unstable relative to another form (graphite, ΔG° < 0) yet persists indefinitely because of a massive Eₐ barrier（热力学上倾向转化为更稳定形态、却因极高活化能垒而长期稳定存在的物质，如常温常压下的金刚石）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为“ΔG° 越负，反应速率越快”。大错特错！ΔG° 与速率常数 k 之间没有必然单调关系——H₂ + O₂ 的 ΔG° 高达 −474 kJ/mol，常温不点火却纹丝不动。",
      "⚠️ 易错点 2：误以为催化剂通过“让 ΔG° 更负”来加速反应或提高平衡产率。催化剂只降低过渡态能量（Eₐ↓），始末态能量不变，因此 ΔG° 和 K 严格不变。",
      "⚠️ 易错点 3：把“常温下几乎不发生反应”误推论为“ΔG° > 0 或 K < 1”。必须区分热力学不利（K < 1）与动力学受阻（K > 1 但 Eₐ 极大）。"
    ]
  },
  "chemistry:9.5": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.5",
    "titleEn": "Free Energy and Equilibrium",
    "titleZh": "自由能与平衡常数 ΔG° = −RT ln K",
    "concept": "The standard free energy change ΔG° is quantitatively linked to the equilibrium constant K through ΔG° = −RT ln K, mapping ΔG° < 0 to product-favored equilibria (K > 1) and ΔG° > 0 to reactant-favored equilibria (0 < K < 1).",
    "conceptZh": "标准自由能变 ΔG° 与平衡常数 K 通过 ΔG° = −RT ln K 精确绑定：ΔG° < 0 必对应 K > 1（平衡偏产物），ΔG° > 0 必对应 0 < K < 1（平衡偏反应物），从而将热力学与 Unit 7 化学平衡融为一体。",
    "goals": [
      "9.5.A Explain whether a process is thermodynamically favored using the relationships between K, ΔG°, and T.",
      "9.5.A.1 Calculate ΔG° from K or K from ΔG° using ΔG° = −RT ln K with R = 8.314 J/(mol·K) and consistent energy units.",
      "9.5.A.2 Distinguish between ΔG° (constant at fixed T, comparing standard state Q = 1 to equilibrium) and ΔG (which equals zero at equilibrium when Q = K)."
    ],
    "terms": [
      [
        "Standard Free Energy–Equilibrium Relation",
        "标准自由能与平衡常数关系",
        "The quantitative equation ΔG° = −RT ln K (with R = 8.314 J/(mol·K) and T in Kelvin) linking standard thermodynamic favorability to the position of equilibrium（将标准自由能变与平衡常数直接相连的核心公式 ΔG° = −RT ln K）。"
      ],
      [
        "Product-Favored Equilibrium (K > 1)",
        "产物占优平衡",
        "An equilibrium state where products predominate over reactants, corresponding strictly to ΔG° < 0 because ln K > 0 makes −RT ln K negative（对应 ΔG° < 0、ln K > 0 的平衡体系，平衡时产物浓度显著占优）。"
      ],
      [
        "Reactant-Favored Equilibrium (0 < K < 1)",
        "反应物占优平衡",
        "An equilibrium state where reactants predominate over products, corresponding strictly to ΔG° > 0 because ln K < 0 makes −RT ln K positive; K is always positive and never negative（对应 ΔG° > 0、ln K < 0 的平衡体系；切记 K 恒大于 0，绝不可能为负）。"
      ],
      [
        "Nonstandard Free Energy Change (ΔG)",
        "非标准条件自由能变",
        "The instantaneous free energy driving force at arbitrary concentrations/pressures (Q), given conceptually by ΔG = ΔG° + RT ln Q; at equilibrium Q = K so ΔG = 0 even when ΔG° ≠ 0（任意浓度/分压比 Q 下的实时自由能变化；平衡时 Q = K，故 ΔG = 0，而 ΔG° 保持其常数非零值）。"
      ],
      [
        "Universal Gas Constant (R)",
        "能量单位气体常数",
        "8.314 J·mol⁻¹·K⁻¹ on the AP Chemistry Equation Sheet, required for all thermodynamic equations (NEVER use 0.08206 L·atm·mol⁻¹·K⁻¹ in ΔG° = −RT ln K)（热力学计算专用气体常数 8.314 J/(mol·K)，切勿混用理想气体状态方程的 0.08206）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：把自然对数 ln 错按成常用对数 log₁₀（或把 \\(e^x\\) 错按成 \\(10^x\\)），会导致 ΔG° 缩小 2.303 倍，或令求出的 K 偏差数个数量级！",
      "⚠️ 易错点 2：求 K = \\(e^{-\\Delta G^\\circ / (RT)}\\) 时忘记把 ΔG° 从 kJ/mol 乘以 1000 化为 J/mol，导致指数接近 0 而算出错误的 K ≈ 1.0。",
      "⚠️ 易错点 3：误认为“ΔG° > 0 时 K < 0”或“ΔG° > 0 的反应放入纯反应物后一丁点产物都不会生成”。事实上 0 < K < 1，纯反应物（Q = 0 < K）总会正向反应生成少量产物直至 Q = K（ΔG = 0）。"
    ]
  },
  "chemistry:9.6": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.6",
    "titleEn": "Free Energy of Dissolution",
    "titleZh": "溶解过程的焓变、熵变与自由能",
    "concept": "The thermodynamic favorability of dissolving an ionic solid in water (ΔG°soln = ΔH°soln − TΔS°soln = −RT ln Ksp) is governed by the interplay between lattice-breaking versus hydration enthalpy and the entropy balance between crystal dispersal and water-shell ordering.",
    "conceptZh": "（2024 秋新考纲由原 7.14 正式迁入 9.6！）离子固体在水中的溶解能力取决于溶解自由能 ΔG°soln = ΔH°soln − TΔS°soln：晶格拆散与离子水合决定 ΔH°soln，晶格分散与水合壳有序化博弈决定 ΔS°soln，最终通过 ΔG°soln = −RT ln Ksp 决定溶解度。",
    "goals": [
      "9.6.A Explain the relationship between the solubility of a salt and changes in the enthalpy and entropy that occur in the dissolution process.",
      "9.6.A.1 Analyze ΔH°soln in terms of breaking solute–solute (lattice) and solvent–solvent (H-bond) attractions versus forming solute–solvent (ion–dipole) attractions.",
      "9.6.A.2 Explain both entropy-driven endothermic dissolution (ΔH°soln > 0, ΔS°soln > 0) and cases where strong ion–dipole hydration produces negative ΔS°soln."
    ],
    "terms": [
      [
        "Enthalpy of Solution (ΔH°soln)",
        "溶解焓变",
        "The overall enthalpy change when a solute dissolves in a solvent, equal to the sum of endothermic solute–solute separation (lattice energy), endothermic solvent–solvent separation, and exothermic solute–solvent hydration（拆散溶质晶格吸热 + 分离溶剂氢键吸热 + 离子水合放热的代数和）。"
      ],
      [
        "Entropy of Solution (ΔS°soln)",
        "溶解熵变",
        "The net entropy change upon dissolution, balancing the entropy increase from dispersing crystal ions against the entropy decrease from structuring polar water molecules into hydration shells（晶格离子分散带来的熵增与水分子围成有序水合壳带来的熵减之间的净差值）。"
      ],
      [
        "Ion–Dipole Hydration Shell",
        "离子-偶极水合壳",
        "A structured layer of polar H₂O molecules oriented electrostatically around dissolved cations or anions; small, high-charge ions (e.g., Mg²⁺, Al³⁺, Ca²⁺) order water so strongly that ΔS°soln can become negative（极性水分子通过离子-偶极引力定向包围离子形成的有序水合层；高电荷密度离子可导致体系净 ΔS°soln < 0）。"
      ],
      [
        "Lattice Energy",
        "晶格能",
        "The energy required to separate one mole of a solid ionic compound into gaseous ions (endothermic, proportional to |q₁q₂|/r by Coulomb's law)（克服离子键将 1 mol 离子晶体拆散为气态离子所需吸收的能量，遵循库仑定律）。"
      ],
      [
        "Free Energy of Dissolution (ΔG°soln)",
        "溶解自由能变",
        "ΔG°soln = ΔH°soln − TΔS°soln = −RT ln Ksp; soluble salts have ΔG°soln < 0 (Ksp > 1), whereas sparingly soluble salts have ΔG°soln > 0 (Ksp ≪ 1)（决定盐溶解热力学有利性的自由能判据，与溶度积常数 Ksp 直接关联）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为“固体溶解吸热（溶液变冷）所以不可能自发溶解”。事实上 NH₄NO₃、KNO₃、NaCl 均吸热溶解，正是依靠正向的 ΔS°soln（−TΔS°soln < 0）使总 ΔG°soln < 0！",
      "⚠️ 易错点 2：一口咬定“固体溶于水总是 ΔS°soln > 0”。遇到 MgCl₂、Ca(OH)₂、LiF 等高电荷密度离子盐时，水分子被离子-偶极引力高度有序化，可导致净 ΔS°soln < 0！",
      "⚠️ 易错点 3：混淆“溶液变冷”与“过程放热”。温度计测的是周围溶剂水的温度：溶液变冷意味着溶解体系从水中吸走了热量，即溶解是吸热过程（ΔH°soln > 0）！"
    ]
  },
  "chemistry:9.7": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.7",
    "titleEn": "Coupled Reactions",
    "titleZh": "热力学耦合反应",
    "concept": "A thermodynamically unfavored process (ΔG° > 0) can be driven forward either by an external source of energy (such as electricity or light) or by coupling it via a shared intermediate to a strongly thermodynamically favored reaction (ΔG° < 0) so that the overall ΔG° is negative.",
    "conceptZh": "热力学不利的反应（ΔG° > 0）并非无法发生：除了借助外界能源（如电解电源或太阳光子）强行驱动外，在工业冶金与生命体内最经典的策略是将其与一个强烈热力学有利（ΔG° ≪ 0）且共享中间体的反应“耦合（Coupling）”，使总反应 ΔG° < 0、总平衡常数 \\(K_{\\text{net}} = K_1 \\times K_2 > 1\\)。",
    "goals": [
      "9.7.A Explain the relationship between external sources of energy or coupled reactions and their ability to drive thermodynamically unfavorable processes.",
      "9.7.A.1 Apply Hess's law for Gibbs free energy (ΔG°net = Σ ΔG°ᵢ) and multiplicative equilibrium constants (Knet = Π Kᵢ) to evaluate coupled reactions sharing a common intermediate.",
      "9.7.A.2 Distinguish thermodynamic coupling (changing the overall reaction to achieve ΔG°net < 0) from catalysis (lowering Eₐ without changing ΔG°)."
    ],
    "terms": [
      [
        "Coupled Reactions",
        "耦合反应",
        "Two or more chemical reactions linked through a shared chemical intermediate such that a strongly thermodynamically favored reaction (\\(\\Delta G^\\circ_2 < 0\\)) drives an unfavored reaction (\\(\\Delta G^\\circ_1 > 0\\)) to produce an overall negative \\(\\Delta G^\\circ_{\\text{net}}\\)（通过共享中间体串联的两个反应，利用强放能反应拉动不利反应，使净自由能变小于零）。"
      ],
      [
        "Common Intermediate",
        "共享中间体",
        "A chemical species produced in one step of a coupled process and consumed in the next step, allowing the two reactions to cancel out that species and combine into one net thermodynamically favored transformation（前一步生成、后一步消耗的共同物种，是两反应能够实现热力学耦合的物理纽带）。"
      ],
      [
        "External Energy Source",
        "外部能源驱动",
        "Non-chemical work supplied from outside the system—such as electrical energy from a power supply during electrolysis or charging a battery, or photons of light during photosynthesis—to drive a process with ΔG° > 0（利用电源电能或光能等外部能量强行推动 ΔG° > 0 过程进行的方式）。"
      ],
      [
        "ATP Hydrolysis Coupling",
        "ATP 水解耦合",
        "The biological coupling of ATP + H₂O → ADP + Pᵢ (ΔG° ≈ −30.5 kJ/mol) to endergonic biosynthetic steps (ΔG° > 0) via shared phosphorylated intermediates so cellular reactions proceed with \\(\\Delta G^\\circ_{\\text{net}} < 0\\)（生物体内利用 ATP 水解释放的自由能驱动耗能合成反应的典型耦合机制）。"
      ],
      [
        "Hess's Law for ΔG°",
        "自由能盖斯定律",
        "Because G is a state function, reversing a reaction changes the sign of ΔG°, multiplying coefficients by c multiplies ΔG° by c, and adding equations sums their ΔG° values while multiplying their K values（G 为状态函数，方程式相加则 ΔG° 相加、K 相乘；方程式反写 ΔG° 变号，系数乘 c 则 ΔG° 乘 c、K 变为 \\(K^c\\)）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：认为“加入合适的催化剂可以让 ΔG° > 0 的热力学不利反应变为有利”。绝对错误！催化剂只降活化能 Eₐ 不改 ΔG°，驱动不利反应必须靠热力学耦合或外部能量（电源/光照）。",
      "⚠️ 易错点 2：按盖斯定律加和分步反应时忘记把对应步骤的 ΔG° 乘以配平系数！例如消去 1 mol O₂(g) 时把 \\(\\mathrm{CO} + \\frac{1}{2}\\mathrm{O}_2 \\to \\mathrm{CO}_2\\) 乘了 2，却忘了把它的 ΔG° 也乘以 2。",
      "⚠️ 易错点 3：合并耦合反应的平衡常数时把 \\(K_1\\) 和 \\(K_2\\) 相加而不是相乘。记住：ΔG° 是相加，K 是相乘（\\(K_{\\text{net}} = K_1 \\times K_2\\)）！"
    ]
  },
  "chemistry:9.8": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.8",
    "titleEn": "Galvanic (Voltaic) and Electrolytic Cells",
    "titleZh": "原电池与电解池结构及电极判断",
    "concept": "In every electrochemical cell, oxidation occurs at the anode and reduction occurs at the cathode with electrons flowing externally from anode to cathode; galvanic cells harness thermodynamically favored redox reactions (ΔG° < 0) to produce electrical work, whereas electrolytic cells use an external power source to drive unfavored reactions (ΔG° > 0).",
    "conceptZh": "无论原电池（Galvanic Cell）还是电解池（Electrolytic Cell），铁律“AN OX（阳极氧化）、RED CAT（阴极还原）”与“外电路电子恒由阳极流向阴极”永不改变！原电池靠自发氧化还原反应（ΔG° < 0）对外供电，电解池则靠外接电源强行驱动非自发反应（ΔG° > 0）。",
    "goals": [
      "9.8.A Explain the relationship between the physical components of an electrochemical cell and the overall operational principles of the cell.",
      "9.8.A.1 Identify the anode, cathode, direction of electron flow through the external wire, ion migration through the salt bridge, and electrode mass changes in galvanic and electrolytic cells.",
      "9.8.A.2 Contrast galvanic (voltaic) cells (ΔG° < 0, E° > 0, no external power supply) with electrolytic cells (ΔG° > 0, E° < 0, requires external power supply)."
    ],
    "terms": [
      [
        "Anode (AN OX)",
        "阳极（氧化极）",
        "The electrode at which oxidation (loss of electrons) ALWAYS occurs in BOTH galvanic and electrolytic cells; electrons leave the anode through the external wire, and active metal anodes lose mass as they dissolve into cations（无论原电池还是电解池，发生氧化失电子的电极恒为阳极；活性金属阳极质量减小）。"
      ],
      [
        "Cathode (RED CAT)",
        "阴极（还原极）",
        "The electrode at which reduction (gain of electrons) ALWAYS occurs in BOTH galvanic and electrolytic cells; electrons enter the cathode via the external wire, and metal cations plating onto the cathode increase its mass（无论原电池还是电解池，发生还原得电子的电极恒为阴极；金属阳离子析出时阴极质量增加）。"
      ],
      [
        "Galvanic (Voltaic) Cell",
        "原电池 / 伏打电池",
        "An electrochemical cell that converts chemical energy from a thermodynamically favored redox reaction (ΔG° < 0, \\(E^\\circ_{\\text{cell}} > 0\\)) into electrical energy without an external power supply（利用自发氧化还原反应对外输出电能的装置，ΔG° < 0、\\(E^\\circ_{\\text{cell}} > 0\\)）。"
      ],
      [
        "Electrolytic Cell",
        "电解池",
        "An electrochemical cell in which an external power supply (battery) forces a thermodynamically unfavored redox reaction (ΔG° > 0, \\(E^\\circ_{\\text{cell}} < 0\\)) to occur by pushing electrons from the anode to the cathode（借助外接直流电源强行驱动非自发氧化还原反应的装置，ΔG° > 0、\\(E^\\circ_{\\text{cell}} < 0\\)）。"
      ],
      [
        "Salt Bridge",
        "盐桥",
        "A tube containing a concentrated inert electrolyte (e.g., KNO₃(aq) or Na₂SO₄(aq)) that completes the circuit and maintains electrical neutrality by allowing ANIONS to migrate to the ANODE compartment and CATIONS to migrate to the CATHODE compartment; electrons NEVER flow through the salt bridge（装有惰性电解质溶液的通路，通过阴离子移向阳极池、阳离子移向阴极池维持电中性；电子绝不经过盐桥！）。"
      ],
      [
        "Inert Electrode",
        "惰性电极",
        "An unreactive conductor such as Pt(s) or C(graphite) used when a half-reaction involves only aqueous ions or gases (e.g., Fe³⁺/Fe²⁺ or H⁺/H₂), providing a surface for electron transfer without changing mass（如铂或石墨电极，为仅涉及溶液离子或气体的半反应提供导电界面，自身不参与反应也不变重）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：在 AP FRQ 中写“electrons flow through the salt bridge / solution to complete the circuit”。直接零分！电子只能在金属导线与电极中流动，盐桥与溶液中流过的是离子（ions）！",
      "⚠️ 易错点 2：误以为在电解池中“阳极和阴极的氧化还原定义会翻转（变成阳极还原、阴极氧化）”。大错特错！无论原电池还是电解池，AN OX 和 RED CAT 永远成立，翻转的只是电极与外电路的 +/- 标号以及哪一个物种发生氧化/还原。",
      "⚠️ 易错点 3：搞反盐桥离子迁移方向，以为阴离子去阴极、阳离子去阳极。记忆谐音：Anions → Anode（都是 A 开头），Cations → Cathode（都是 C 开头）！"
    ]
  },
  "chemistry:9.9": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.9",
    "titleEn": "Cell Potential and Free Energy",
    "titleZh": "标准电池电动势 E° 与 ΔG° = −nFE°",
    "concept": "The standard cell potential (E°cell = E°cathode − E°anode) is an intensive property that determines thermodynamic favorability through ΔG° = −nFE°cell, linking positive cell potentials (E°cell > 0) directly to negative ΔG° and K > 1.",
    "conceptZh": "标准电池电动势 \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{red}}(\\text{cathode}) - E^\\circ_{\\text{red}}(\\text{anode})\\) 是强度性质（配平乘系数时绝不可缩放 E°！）；通过 \\(\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}\\)，它与自由能 ΔG° 和平衡常数 K 形成 AP 电化学最核心的三位一体定量桥梁。",
    "goals": [
      "9.9.A Explain whether an electrochemical cell is thermodynamically favored, based on its standard cell potential and the constituent half-reactions within the cell.",
      "9.9.A.1 Calculate E°cell from standard reduction potentials without scaling E° by stoichiometric coefficients, and identify strongest oxidizing and reducing agents.",
      "9.9.A.2 Calculate ΔG° from E°cell (and vice versa) using ΔG° = −nFE°cell with F = 96,485 C/(mol e⁻) and correct unit conversion between J and kJ."
    ],
    "terms": [
      [
        "Standard Reduction Potential (E°red)",
        "标准还原电位",
        "The voltage (in V = J/C) of a reduction half-reaction measured under standard conditions (1.0 M, 1 atm, 298 K) relative to the standard hydrogen electrode (SHE, E° = 0.00 V); more positive E°red means a stronger tendency to be reduced（标准条件下相对于标准氢电极测得的还原半反应电位，数值越正越容易得电子发生还原）。"
      ],
      [
        "Standard Cell Potential (E°cell)",
        "标准电池电动势",
        "The overall voltage of an electrochemical cell under standard conditions, computed as \\(E^\\circ_{\\text{cell}} = E^\\circ_{\\text{red}}(\\text{cathode}) - E^\\circ_{\\text{red}}(\\text{anode})\\); \\(E^\\circ_{\\text{cell}} > 0\\) signals a thermodynamically favored galvanic cell（标准条件下的总电池电压；\\(E^\\circ_{\\text{cell}} > 0\\) 对应热力学有利反应）。"
      ],
      [
        "Intensive Property (of E°)",
        "电动势的强度性质",
        "Because voltage equals energy per unit charge (1 V = 1 J/C), doubling a half-reaction doubles both ΔG° and charge nF, leaving E° = −ΔG°/(nF) completely UNCHANGED—NEVER multiply E° by stoichiometric coefficients（电压是单位电荷的能量 J/C，配平半反应乘倍数时分子 ΔG° 与分母 nF 同倍放大，因此 E° 严格不变，绝不可乘系数！）。"
      ],
      [
        "Faraday's Constant (F)",
        "法拉第常数",
        "The total electric charge carried by one mole of electrons, F = 96,485 C/mol e⁻ (provided on the AP Chemistry Equation Sheet)（1 mol 电子所带的总电荷量 96,485 C/mol e⁻，AP 公式表已给出）。"
      ],
      [
        "Oxidizing Agent vs Reducing Agent",
        "氧化剂与还原剂强弱",
        "The species on the left of the half-reaction with the MOST POSITIVE E°red is the strongest oxidizing agent (most readily reduced); the species on the right with the MOST NEGATIVE E°red is the strongest reducing agent (most readily oxidized)（标准还原电位表中：最正 E° 左侧物种为最强氧化剂，最负 E° 右侧物种为最强还原剂）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：配平氧化还原方程式时把标准还原电位 E° 一起乘以系数！例如配平 \\(\\mathrm{Cu} + 2\\mathrm{Ag}^+ \\to \\mathrm{Cu}^{2+} + 2\\mathrm{Ag}\\) 时错把 \\(E^\\circ(\\mathrm{Ag}^+/\\mathrm{Ag}) = +0.80\\ \\mathrm{V}\\) 乘以 2 变成 +1.60 V！E° 是强度性质，永远不能乘系数！",
      "⚠️ 易错点 2：减法中漏掉负号叠加（减去一个负电位等于加上其正值）。例如 \\(E^\\circ_{\\text{cat}} = -0.76\\ \\mathrm{V}\\)、\\(E^\\circ_{\\text{an}} = -1.66\\ \\mathrm{V}\\)，则 \\(E^\\circ_{\\text{cell}} = -0.76 - (-1.66) = +0.90\\ \\mathrm{V}\\)，绝不是 −2.42 V。",
      "⚠️ 易错点 3：在 \\(\\Delta G^\\circ = -nFE^\\circ\\) 中漏除 1000（把 J 当成 kJ），或者取错了 n（例如 2Al + 3Zn²⁺ 转移的是 6 mol e⁻，不是 2 或 3）。"
    ]
  },
  "chemistry:9.10": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.10",
    "titleEn": "Cell Potential Under Nonstandard Conditions",
    "titleZh": "非标准条件下的电池电动势与 Q/K 定性分析",
    "concept": "When aqueous ion concentrations or gas pressures deviate from standard conditions (1.0 M, 1 atm), the cell potential Ecell shifts qualitatively based on the reaction quotient Q: Q < 1 increases Ecell above E°cell, Q > 1 decreases Ecell below E°cell, and Ecell reaches 0 V at equilibrium (Q = K).",
    "conceptZh": "（严格遵照 AP 新考纲：不考能斯特方程的繁琐定量计算，重点考查 Q 与 K 的定性推理！）偏离 1.0 M / 1 atm 标准态时：增大反应物浓度或减小产物浓度使 Q < 1，正向驱动力增强故 \\(E_{\\text{cell}} > E^\\circ_{\\text{cell}}\\)；反之 Q > 1 则 \\(E_{\\text{cell}} < E^\\circ_{\\text{cell}}\\)；电池放电至 Q = K 达平衡时 \\(E_{\\text{cell}} = 0\\ \\mathrm{V}\\)；而改变纯固体电极质量不改变 Q，故电压不变！",
    "goals": [
      "9.10.A Explain the relationship between deviations from standard cell conditions and changes in the cell potential.",
      "9.10.A.1 Predict qualitatively whether Ecell is greater than, less than, or equal to E°cell by evaluating how changes in reactant or product concentrations/pressures affect Q relative to 1 and K.",
      "9.10.A.2 Explain why changing the mass or surface area of a pure solid electrode does not alter Ecell, why Ecell drops to 0 V as Q approaches K, and how concentration cells operate."
    ],
    "terms": [
      [
        "Nonstandard Cell Potential (Ecell)",
        "非标准电池电动势",
        "The actual voltage measured when aqueous concentrations differ from 1.0 M or gas pressures differ from 1.0 atm; AP Chemistry tests qualitative Q vs 1 and Q vs K reasoning rather than quantitative Nernst crunching（非 1.0 M / 1 atm 条件下的实际电压；AP 仅考基于 Q 与 K 关系的定性判断，不考定量能斯特方程数值计算）。"
      ],
      [
        "Reaction Quotient (Q) for a Cell",
        "电池反应商 Q",
        "The ratio of product ion concentrations/gas pressures to reactant ion concentrations/gas pressures raised to their stoichiometric powers, excluding pure solids and liquids（按总氧化还原反应写出的产物与反应物溶质浓度/气体分压之比，不含纯固体电极与纯液体）。"
      ],
      [
        "Equilibrium / 'Dead' Battery (Q = K)",
        "电池平衡态（电量耗尽）",
        "As a galvanic cell discharges, reactants are consumed and products accumulate so Q increases toward K and Ecell falls steadily; when Q = K, ΔG = 0 and Ecell = 0.00 V（原电池持续放电使 Q 不断增大，电压持续下滑；当 Q = K 时体系达到化学平衡，ΔG = 0，\\(E_{\\text{cell}} = 0\\ \\mathrm{V}\\)）。"
      ],
      [
        "Concentration Cell",
        "浓差电池",
        "A galvanic cell composed of two identical half-cells with different ion concentrations (\\(E^\\circ_{\\text{cell}} = 0.00\\ \\mathrm{V}\\)); the dilute half-cell acts as the anode and the concentrated half-cell acts as the cathode until both concentrations equalize (Q = 1 = K, E = 0)（两半电池材料相同、仅溶液浓度不同的原电池：稀溶液侧作阳极氧化提浓，浓溶液侧作阴极还原稀释，直至两池浓度相等电压归零）。"
      ],
      [
        "Electrode Size / Mass Invariance",
        "电极质量对电压的无关性",
        "Because pure solids have unit activity and do not appear in Q, increasing the mass or size of a solid metal electrode leaves initial Ecell unchanged, though it provides more moles of reactant for longer battery lifetime（纯固体电极不进入 Q，增大金属片质量或表面积不会提高初始电压 E，仅能延长放电寿命或增大最大可输出总电量）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：在 AP FRQ 中只写“by Le Châtelier's principle, the reaction shifts right so voltage increases”而未提及反应商 Q。College Board 阅卷标准强烈建议基于 Q（如“Q < 1, making Ecell > E°cell”）而非单纯机械套用平衡移动术语来解释非标准电池电动势！",
      "⚠️ 易错点 2：以为“把锌片换大一倍，初始电压也会升高一倍”。纯固体 Zn(s) 不在 Q 中，电压是强度性质，换大金属片绝不改变初始电压，只延长电池使用时间！",
      "⚠️ 易错点 3：搞反浓差电池的阳极与阴极，误以为浓溶液那侧应该做阳极。记住系统目标永远是“拉平浓度差”：稀池必须生成更多阳离子（氧化 = 阳极），浓池必须消耗阳离子（还原 = 阴极）！"
    ]
  },
  "chemistry:9.11": {
    "curriculum": "ap-chem",
    "unitBadge": "AP Chemistry · Unit 9 · Topic 9.11",
    "titleEn": "Electrolysis and Faraday's Law",
    "titleZh": "电解定量计算与法拉第定律",
    "concept": "Faraday's law quantitatively relates electric current (I) and elapsed time (t) to the amount of substance oxidized or reduced at an electrode through charge (q = It), Faraday's constant (F = 96,485 C/mol e⁻), and the stoichiometric electron ratio of the half-reaction.",
    "conceptZh": "法拉第电解定律打通了“宏观电学测量（电流 I × 时间 t = 电荷量 q）”与“化学计量（析出质量、气体体积或金属离子价态 z）”的精准换算链条：\\(I \\cdot t \\to q \\to n(e^-) \\to n(\\text{substance}) \\to m\\)，是 Unit 9 必考的定量计算重头戏。",
    "goals": [
      "9.11.A Calculate the amount of charge flow based on changes in the amounts of reactants and products in an electrochemical cell.",
      "9.11.A.1 Use I = q/t, F = 96,485 C/(mol e⁻), and balanced half-reaction stoichiometry to calculate mass deposited, gas produced, required current/time, or unknown ion charge.",
      "9.11.A.2 Compare stoichiometric amounts of products formed in electrolytic cells connected in series carrying identical charge q."
    ],
    "terms": [
      [
        "Electric Current (I)",
        "电流强度",
        "The rate of electric charge flow past a point per unit time, measured in amperes (1 A = 1 C/s), given by I = q / t（单位时间内通过电路截面的电荷量，单位安培 1 A = 1 C/s）。"
      ],
      [
        "Electric Charge (q)",
        "总电荷量",
        "The total coulombs of charge transferred during electrolysis, equal to the product of constant current in amperes and time in SECONDS (q = I × t)（电解过程转移的总库仑电量，等于电流 A 乘以秒数 s）。"
      ],
      [
        "Faraday's Constant (F)",
        "法拉第常数",
        "96,485 C/mol e⁻, the exact conversion factor linking total electric charge q (in coulombs) to moles of electrons transferred: \\(n(e^-) = q / F\\)（连接总电荷量 q 与电子摩尔数 \\(n(e^-)\\) 的桥梁常数，AP 公式表已给出）。"
      ],
      [
        "Half-Reaction Electron Stoichiometry (z)",
        "半反应电子计量比",
        "The number of moles of electrons required per mole of species oxidized or reduced (e.g., 1 mol e⁻ per mol Ag⁺, 2 mol e⁻ per mol Cu²⁺, 3 mol e⁻ per mol Al³⁺, 4 mol e⁻ per mol O₂)（生成或消耗 1 mol 目标物质所需的电子摩尔数，直接决定相同电量下不同物质的产量比）。"
      ],
      [
        "Series Electrolytic Cells",
        "串联电解池",
        "Multiple electrolytic cells wired sequentially in one loop so the EXACT SAME current I, time t, charge q, and moles of electrons \\(n(e^-)\\) pass through every cell, making product moles inversely proportional to z（串联电路各电解池流过的总电荷量 q 与电子摩尔数 \\(n(e^-)\\) 完全相同，析出产物摩尔数与各自电子数 z 成反比）。"
      ]
    ],
    "pitfalls": [
      "⚠️ 易错点 1：忘记把分钟（min）乘以 60 化为秒（s），导致算出的电荷量和析出质量凭空缩小 60 倍！这是法拉第计算题最普遍的低级错误。",
      "⚠️ 易错点 2：忘记除以半反应的电子计量数 z（或把“除 z”反写成“乘 z”）。例如 Cu²⁺ 镀铜时 2 mol e⁻ 才生成 1 mol Cu，故 \\(n(\\mathrm{Cu}) = n(e^-) / 2\\)，绝不是 \\(n(e^-) \\times 2\\)！",
      "⚠️ 易错点 3：在串联电解池中误以为不同金属析出的“摩尔数相等”或“质量相等”。串联相等的只有电荷量 q 与电子摩尔数 \\(n(e^-)\\)——电子数越多的金属离子（如 Al³⁺），相同电量下析出的摩尔数反而越少！"
    ]
  }
};
