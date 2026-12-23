// Compiled Study Focus (expanded formulas, mechanisms, diagrams, steps) for environmental-science (ap-apes).
export const apesExpandedLessonFocus = {
  "environmental-science:1.1": {
    "rule": "When two species share a limited resource, intense interspecific competition either excludes one competitor or favors resource partitioning across space, time, or feeding behavior（资源有限时，种间竞争要么导致竞争排斥，要么通过空间、时间或取食方式的资源分配实现稳定共存）。",
    "formulas": [
      {
        "label": "种间关系正负效应矩阵 · Species Interaction Sign Matrix",
        "expr": "Mutualism (+/+) | Commensalism (+/0) | Parasitism (+/-) | Predation (+/-) | Competition (-/-)",
        "latex": [
          "\\text{Mutualism: } (+, +) \\quad \\text{Commensalism: } (+, 0) \\quad \\text{Parasitism / Predation: } (+, -)",
          "\\text{Competition: } (-, -) \\quad \\xrightarrow{\\text{Resource Partitioning}} \\quad \\text{Niche Overlap} \\downarrow \\;\\Rightarrow\\; \\text{Coexistence} \\uparrow"
        ],
        "note": "判断符号时，必须评估相互作用对两个物种“存活率或繁殖适合度（fitness）”的净效应；注意捕食与寄生虽同为 (+/-)，但寄生属于长期紧密的共生关系（symbiosis），通常不立即杀死寄主。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 资源限制触发种间竞争（Limited Resources → Competition）",
        "detail": "当两种生态位重叠的物种依赖同一有限资源（如水分、光照、昆虫或筑巢点）时，任一方消耗资源都会降低另一方的生长与繁殖速率（-/-）。若生态位完全重叠，竞争优势种将通过竞争排斥（competitive exclusion）淘汰劣势种。"
      },
      {
        "title": "2. 资源分配的三大分化维度（Spatial, Temporal & Morphological Partitioning）",
        "detail": "自然选择促使共存物种减少生态位重叠：① 空间分化（如五种林莺在同一棵云杉树的不同高度与树冠内外层觅食）；② 时间分化（如昼行性鹰与夜行性猫头鹰在不同时段捕食同一草地的田鼠）；③ 形态/食性分化（如鸟类演化出不同喙形以取食不同大小种子），从而实现稳定共存。"
      },
      {
        "title": "3. 非生物因子胁迫瓦解共生关系（Abiotic Stress → Symbiosis Breakdown）",
        "detail": "生态系统由生物与非生物因素共同维系。以珊瑚礁为例，珊瑚虫与虫黄藻（zooxanthellae）形成互利共生（+/+）；一旦海水温度异常升高（非生物胁迫），珊瑚虫排出藻类导致白化（bleaching），失去光合产物来源而大规模死亡。"
      }
    ],
    "diagram": {
      "type": "apes-ecosystems-symbiosis",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "种间关系与树冠空间资源分配模型 · Species Interactions & Spatial Partitioning",
      "axes": "左图：种间关系符号效应矩阵（物种 A 效应 vs. 物种 B 效应）；右图：树冠垂直高度（m）与觅食生态位分区",
      "steps": [
        "1. 先判定是否为“长期紧密接触”：若是，归入共生（symbiosis），再按 (+/+)、(+/0)、(+/-) 细分为互利、偏利或寄生。",
        "2. 若双方争夺同一有限资源（-/-），检查题干是否存在“不同高度、不同时间、不同食性”等分化线索。",
        "3. 将生态位分化准确命名为 resource partitioning，并说明其机制是降低竞争负面影响、提高双方存活率。"
      ],
      "caption": "高频考法：MacArthur 林莺树冠分区与猛禽昼夜错峰捕食均为典型 resource partitioning，能显著降低种间竞争压力而非完全消除资源限制。"
    },
    "apply": "先用“接触时长 + 双方净收益符号”锁定种间关系，再紧扣“有限资源”解释生态位分化或非生物胁迫的级联效应。",
    "applySteps": [
      "步骤 1（定性判定）：逐一标出物种 A 和物种 B 的适合度变化（+ 受益 / 0 无影响 / - 受损）；区分短期猎杀的捕食（predation）与长期依附活体寄主的寄生（parasitism）。",
      "步骤 2（识别竞争缓解机制）：看到“same resource”叠加“different heights / different times / different seed sizes”，立刻锁定 resource partitioning，并指明具体维度（spatial / temporal / morphological）。",
      "步骤 3（FRQ 1 实验设计要点）：若设计验证竞争或资源分配的野外/实验室实验，必须明确自变量（IV，如单养 vs. 混养）、因变量（DV，如种群密度或觅食高度分布）、对照组（control，如物种单独培养组）与受控变量（温度、光照、初始食物量）。",
      "步骤 4（规避阅卷禁区）：APES FRQ 严禁写“对生态不好”或“两者互相影响”等模糊表述，必须写明具体共享资源（如 soil nitrogen、canopy insects）以及该关系如何改变特定物种的 survival 或 reproductive success。"
    ]
  },
  "environmental-science:1.2": {
    "rule": "Climate (temperature + precipitation seasonality) dictates terrestrial biome identity and soil fertility, and warming shifts biomes poleward in latitude and upward in altitude（温度与降水格局决定陆地生物群系与土壤肥力，气候变暖驱使群系向更高纬度与更高海拔迁移）。",
    "formulas": [
      {
        "label": "气候—纬度—海拔群系梯度关系 · Climate-Latitude-Altitude Gradient",
        "expr": "Biome = f(Mean Annual Temperature, Annual Precipitation, Seasonality); Elevation +1,000 m ≈ -6.5 °C",
        "latex": [
          "\\text{Terrestrial Biome} = f\\!\\left(T_{\\text{annual}},\\; P_{\\text{annual}},\\; \\text{Seasonality}\\right)",
          "\\Delta T \\approx -6.5\\,^{\\circ}\\text{C per } +1{,}000\\text{ m altitude}",
          "\\text{Global Warming} \\;\\Longrightarrow\\; \\text{Poleward \\& Upslope Biome Shift}"
        ],
        "note": "海拔升高与纬度升高均导致温度下降，因此高山垂直带谱（雨林→温带林→泰加林→高山苔原）常镜像复现赤道至极地的水平生物群系分布。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 热带雨林“高生物量、贫瘠土壤”悖论（Rapid Cycling + Leaching）",
        "detail": "热带雨林常年高温高湿，枯枝落叶被分解者迅速矿化，释放的养分立刻被庞大根系与菌根吸收锁入植物生物量中；同时丰沛降水产生强烈淋溶（leaching），将表土可溶性矿质养分冲刷至深层，因此一旦毁林耕作，土壤仅数年便会枯竭。"
      },
      {
        "title": "2. 温带草原“深厚黑土”形成机制（Moderate Decay + Fibrous Roots）",
        "detail": "温带草原夏季温暖促使草本高产，冬季寒冷减缓分解速率，且降水适中不易发生强淋溶；加上禾草密集须根每年大量死亡补充腐殖质（humus），长期累积形成全球最肥沃的农业土壤，也是人类将其大面积转化为谷物农田的根本原因。"
      },
      {
        "title": "3. 气候变暖驱动群系动态漂移（Dynamic Biome Shift）",
        "detail": "根据 ERT-1.B.4，生物群系分布并非静止。全球平均气温上升会融化苔原永久冻土（permafrost），使北方针叶林（taiga）向更高纬度扩张侵入苔原，高山林线向更高海拔移动，同时缩小极地与高山冷适应物种的栖息地。"
      }
    ],
    "diagram": {
      "type": "apes-terrestrial-biomes",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "惠特克陆地生物群系气候分布图 · Whittaker Temperature-Precipitation Biome Diagram",
      "axes": "核心模块布局：Cold Biomes · 寒带 ｜ Temperate · 温带 ｜ Tropical &amp; Arid · 热带/干旱",
      "steps": [
        "1. 读气候图（climatogram）先看温度曲线：全年 >20 °C 锁定热带群系（热带雨林/稀树草原/热带荒漠）；冬季低于 0 °C 锁定温带或极地群系。",
        "2. 再看降水柱状图总量与季节性：夏季极干、冬季多雨 = 灌木丛（shrubland）；全年极低 = 荒漠或苔原（靠温度区分二者！）。",
        "3. 最后关联土壤与人类利用：温带草原→全球粮仓；热带雨林→毁林后肥力速降；泰加林/温带雨林→主要木材（lumber）来源。"
      ],
      "caption": "核心对比：荒漠与苔原年降水量都很低，区分二者的关键在于温度与蒸发量（苔原全年极寒且含永久冻土 permafrost）。"
    },
    "apply": "先通过温度与降水季节性判定群系，再联结土壤养分、典型植物适应性与人类非矿产资源开发特征。",
    "applySteps": [
      "步骤 1（双轴定位）：面对气候图或数据表，第一步查年均温与季节温差（定热带/温带/寒带），第二步查年降水量及干湿季分布（定森林/草原/灌木丛/荒漠）。",
      "步骤 2（核对土壤陷阱）：牢记土壤肥力排序——温带草原与温带落叶林最肥沃；热带雨林（淋溶+快速吸收）、泰加林（酸性针叶缓慢分解）、荒漠与苔原土壤均较贫瘠。",
      "步骤 3（关联资源与地理）：解答 ERT-1.B.3 资源分布题时，必须综合指出气候、纬度/海拔与土壤条件，例如说明太平洋西北部温带雨林或高纬泰加林适合产出建筑软木，而温带草原适合大规模粮食种植。",
      "步骤 4（紧扣动态变化 FRQ 表达）：分析气候变化对群系的影响时，避免笼统写“动物会死”，应具体指明“气候带向极地（poleward）或高海拔（upslope）迁移、永久冻土融化导致冻土碳释放并使泰加林取代苔原”。"
    ]
  },
  "environmental-science:1.3": {
    "rule": "Salinity, depth, turbidity, nutrient availability, and temperature govern aquatic life and fisheries; coastal estuaries and coral reefs maximize per-area productivity, while marine algae drive global O₂ production and CO₂ uptake（五大非生物因子主导水生分布与渔业；河口与珊瑚礁单位生产力极高，海洋藻类主导全球产氧与固碳）。",
    "formulas": [
      {
        "label": "水生光衰减与溶解氧温变关系 · Light Attenuation & Dissolved Oxygen Relations",
        "expr": "Turbidity ↑ ⇒ Photic Depth ↓ ⇒ Photosynthesis ↓ ; Water Temp ↑ ⇒ Max Dissolved O₂ ↓",
        "latex": [
          "\\text{Suspended Sediment} \\uparrow \\;\\Rightarrow\\; \\text{Turbidity} \\uparrow \\;\\Rightarrow\\; \\text{Light Penetration} \\downarrow \\;\\Rightarrow\\; \\text{NPP}_{\\text{aquatic}} \\downarrow",
          "T_{\\text{water}} \\uparrow \\;\\Rightarrow\\; \\mathrm{DO}_{\\text{saturation}} \\downarrow \\quad (\\text{Warmer water holds less dissolved } \\mathrm{O}_2)"
        ],
        "note": "考试高频因果链：砍伐沿岸植被或城市施工→水土流失→水体浑浊度（turbidity）上升→透光减少、水温因吸热升高→藻类与海草光合减弱且溶解氧下降→鱼类与珊瑚窒息死亡。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 海洋藻类的全球碳氧引擎作用（Global O₂ Source & CO₂ Sink）",
        "detail": "尽管开阔大洋单位面积营养盐较稀缺，但海洋覆盖地球表面约 71%。生活在海洋透光层的浮游藻类（phytoplankton）通过光合作用吸收大量大气 CO₂，并释放地球一半以上（large portion）的氧气，是维系地球大气成分的核心调节器。"
      },
      {
        "title": "2. 河口（Estuary）高生产力与育幼机制",
        "detail": "河流不断将陆地冲刷的氮、磷与有机碎屑带入河口，与海水潮汐混合。水浅透光使植物与藻类光合极旺；同时盐沼植物根系减弱波浪、提供躲避大型海洋捕食者的庇护所，尽管盐度随潮汐剧烈波动（需要广盐性物种适应），河口仍位列全球最高产生态系统。"
      },
      {
        "title": "3. 五大非生物因子对渔业资源分布的控制（ERT-1.C.3）",
        "detail": "寒暖流交汇或沿岸上升流（upwelling）将深海低温、富含营养盐的水带至透光层，激发浮游植物爆发并支撑全球最密集的商业渔场；相反，热带开阔洋面因表层温暖分层严重、养分难以翻涌，鱼类密度远低于沿岸浅海与上升流区。"
      }
    ],
    "diagram": {
      "type": "apes-aquatic-biomes",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "淡水湖泊与海洋垂直/水平分区模型 · Lake & Marine Zonation Model",
      "axes": "核心模块布局：Freshwater Biomes · 淡水生态 (&lt;0.5 ppt salt) ｜ Marine Biomes · 海洋生态 (~3.5% salt) ｜ Key Limiting Factors in Water · 水生生态核心限制因子",
      "steps": [
        "1. 区分盐度类别：淡水（<0.5 ppt：河流、溪流、池塘、湖泊）vs. 半咸水（河口 estuaries）vs. 咸水（约 35 ppt：珊瑚礁、盐沼、大洋）。",
        "2. 追踪透光边界（photic vs. aphotic）：所有光合生产者局限于透光层；水深增加或浑浊度上升会立刻压缩透光层厚度。",
        "3. 结合 ERT-1.C.3 五因子（salinity, depth, turbidity, nutrients, temperature）解释特定鱼类或珊瑚的分布变化。"
      ],
      "caption": "必记对比：溪流源头流速快、水温低、溶解氧（DO）高；下游河段流速缓、水温高、泥沙浑浊度高、溶解氧较低。"
    },
    "apply": "解题时先把水体按“淡水/河口/海洋”分类，再精准调用五大非生物因子推导透光、溶解氧与生物分布因果链。",
    "applySteps": [
      "步骤 1（定位群系与功能）：若题干提及 drinking water supply，重点联想淡水湖泊与河流；若提及 brackish water、nursery、storm buffer，立刻锁定 estuaries 与 salt marshes。",
      "步骤 2（建立物理—生物因果链）：面对泥沙径流、热污染或富营养化情景，按“非生物变量改变（turbidity / T / salinity）→ 光照或 DO 变化 → 生产者/鱼类响应”三步作答。",
      "步骤 3（关联碳氧循环）：凡涉及海洋藻类（marine algae / phytoplankton）的题目，务必牢记双重功能——产生大量全球 O₂ + 吸收大气 CO₂（碳汇）。",
      "步骤 4（FRQ 得分措辞规范）：切勿只写“水变脏影响鱼”，而要明确写“suspended sediments increase turbidity, reducing light penetration for photosynthesis and clogging fish gills（悬浮泥沙提高浑浊度、减少透光并堵塞鱼鳃）”。"
    ]
  },
  "environmental-science:1.4": {
    "rule": "Photosynthesis and cellular respiration balance carbon rapidly in the short-term biosphere, whereas burning fossil fuels transfers ancient carbon from long-term geological sinks into the atmosphere far faster than natural sinks can re-sequester it（光合与呼吸维系短期快循环，而燃烧化石燃料以远超自然固碳的速度将长期地质碳注入大气）。",
    "formulas": [
      {
        "label": "光合作用与细胞呼吸碳转换 · Photosynthesis & Cellular Respiration",
        "expr": "6CO₂ + 6H₂O + Sunlight ⇌ C₆H₁₂O₆ + 6O₂",
        "latex": [
          "6\\mathrm{CO}_2 + 6\\mathrm{H}_2\\mathrm{O} + \\text{Solar Energy} \\;\\xrightarrow{\\text{Photosynthesis (Sink)}}\\; \\mathrm{C}_6\\mathrm{H}_{12}\\mathrm{O}_6 + 6\\mathrm{O}_2",
          "\\mathrm{C}_6\\mathrm{H}_{12}\\mathrm{O}_6 + 6\\mathrm{O}_2 \\;\\xrightarrow{\\text{Cellular Respiration (Source)}}\\; 6\\mathrm{CO}_2 + 6\\mathrm{H}_2\\mathrm{O} + \\text{ATP}"
        ],
        "note": "注意：植物不仅进行光合作用，同时也昼夜不停地进行细胞呼吸！净碳汇要求光合吸收量 > 细胞呼吸释放量。"
      },
      {
        "label": "海洋溶碳平衡与大气碳通量净变化 · Ocean CO₂ Uptake & Net Flux",
        "expr": "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ ; Net Atmospheric Flux = Total Sources - Total Sinks",
        "latex": [
          "\\mathrm{CO}_2 + \\mathrm{H}_2\\mathrm{O} \\;\\rightleftharpoons\\; \\mathrm{H}_2\\mathrm{CO}_3 \\;\\rightleftharpoons\\; \\mathrm{H}^+ + \\mathrm{HCO}_3^-",
          "\\Delta C_{\\text{atm}} = \\sum \\text{Flux}_{\\text{in (sources)}} - \\sum \\text{Flux}_{\\text{out (sinks)}}"
        ],
        "note": "FRQ 计算大气净碳增量时，务必把所有指向大气的箭头（呼吸、分解、海洋放气、化石燃料燃烧、毁林）相加，再减去所有离开大气的箭头（陆地光合、海洋吸收）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 快循环 vs. 慢循环的时间尺度失衡（Fast vs. Slow Cycle Mismatch）",
        "detail": "古代植物与海洋微生物遗体在缺氧沉积环境中经数百万年高温高压形成煤、石油、天然气（慢循环封存）。人类在短短数百年内开采并燃烧这些化石燃料，将巨量地质碳瞬间排入大气，远超植物光合与岩石风化碳酸盐沉积的吸收速度。"
      },
      {
        "title": "2. 毁林对碳循环的“双重打击”（Dual Impact of Deforestation）",
        "detail": "砍伐并焚烧森林具有双重增碳效应：① 树木燃烧与残留木质分解直接将储存在生物量中的碳以 CO₂ 形式排入大气（新增碳源）；② 森林植被面积减少，削弱了未来持续通过光合作用吸收大气 CO₂ 的能力（削弱碳汇）。"
      },
      {
        "title": "3. 海洋碳汇的代价——海洋酸化（Ocean Carbon Uptake & Acidification）",
        "detail": "表层海洋通过物理溶解与海洋生物泵（浮游植物光合 + 贝壳/珊瑚 CaCO₃ 沉降）吸收约四分之一至三分之一的人为排放 CO₂。然而过量 CO₂ 溶水生成碳酸（H₂CO₃），增加 H⁺ 浓度并消耗碳酸根离子（CO₃²⁻），威胁珊瑚与贝类生存。"
      }
    ],
    "diagram": {
      "type": "apes-carbon-cycle",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "全球碳循环碳库与通量箭头模型 · Global Carbon Reservoirs & Fluxes",
      "axes": "上层：大气 CO₂（短期碳库）；中层：陆地生物/土壤与表层海洋（快速双向交换）；底层：化石燃料与碳酸盐沉积岩（长期地质碳库）",
      "steps": [
        "1. 找准“离开大气”的箭头（碳汇）：仅靠两大过程——陆地/海洋光合作用与海水物理溶解吸收。",
        "2. 找准“进入大气”的箭头（碳源）：动植物与分解者细胞呼吸、海洋放气、野火/毁林、以及人为化石燃料燃烧。",
        "3. 比较碳库规模与停留时间：沉积岩/石灰岩（CaCO₃）与深海碳量最大、停留数百万年；大气与活体生物碳库相对较小、周转极快。"
      ],
      "caption": "阅卷铁律：解释“为何燃烧化石燃料升高大气 CO₂”时，必须点明“将长期地质碳库（millions of years）快速转移至短期大气碳库”。"
    },
    "apply": "先区分题目考的是“碳库大小/停留时间”还是“通量箭头方向与净差值”，再套用源汇收支平衡。",
    "applySteps": [
      "步骤 1（辨识箭头与过程）：看到大气 CO₂ → 植物，必写 photosynthesis；看到植物/动物/土壤 → 大气 CO₂，写 cellular respiration 或 decomposition；看到地下化石燃料 → 大气，写 combustion of fossil fuels。",
      "步骤 2（严算碳收支通量）：若题目给出各通量数值表（如 Gt C/yr），先列出所有入大气项之和，再列出所有出大气项之和，最后作差并保留单位（FRQ 3 务必写出计算式与单位）。",
      "步骤 3（区分自然季节波动与人为趋势）：北半球夏季光合 > 呼吸导致 CO₂ 季节性微降，冬季落叶休眠呼吸 > 光合导致微升；但多年持续上升的主因是化石燃料燃烧与毁林。",
      "步骤 4（FRQ 精准减排措施）：若要求提出减少大气 CO₂ 的可行方案，切忌泛泛而谈“少污染”，应具体提出如“过渡至太阳能/风能替代燃煤发电、实施再造林（reforestation）扩大生物碳汇、提高交通与建筑能效”。"
    ]
  },
  "environmental-science:1.5": {
    "rule": "Earth's atmosphere holds the largest nitrogen reservoir (N₂), but soil bacteria control nitrogen bioavailability through fixation, nitrification, ammonification, and denitrification—making nitrogen fixation rate a major bottleneck for primary productivity（大气是最大氮库，土壤细菌主导固氮、硝化、氨化与反硝化，固氮速率直接制约生态系统初级生产力）。",
    "formulas": [
      {
        "label": "氮循环微生物生化转化链 · Microbial Nitrogen Transformation Pathways",
        "expr": "Fixation: N₂ → NH₃ ⇌ NH₄⁺ | Nitrification: NH₄⁺ → NO₂⁻ → NO₃⁻ | Denitrification: NO₃⁻ → N₂O → N₂",
        "latex": [
          "\\text{Fixation: } \\mathrm{N}_2 \\xrightarrow{\\text{N-fixing bacteria / lightning}} \\mathrm{NH}_3 \\rightleftharpoons \\mathrm{NH}_4^+",
          "\\text{Nitrification (aerobic): } \\mathrm{NH}_4^+ \\xrightarrow{\\text{nitrifying bacteria}} \\mathrm{NO}_2^- \\rightarrow \\mathrm{NO}_3^-",
          "\\text{Denitrification (anaerobic): } \\mathrm{NO}_3^- \\xrightarrow{\\text{denitrifying bacteria}} \\mathrm{N}_2\\mathrm{O} \\rightarrow \\mathrm{N}_2(g)"
        ],
        "note": "记忆口诀“F-N-A-A-D”（Fixation → Nitrification → Assimilation → Ammonification → Denitrification）。特别区分：硝化需氧（aerobic），反硝化厌氧（anaerobic，常见于积水湿地底泥）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 大气 N₂ 惰性屏障与固氮瓶颈（Triple Bond Barrier）",
        "detail": "尽管大气 78% 是 N₂，但两个氮原子由极强的三键（N≡N）连接，真核植物与动物无法直接打断该化学键。必须依赖固氮细菌（如豆科植物根瘤中的 Rhizobium 与水生蓝藻）、闪电或工业哈伯-博施（Haber-Bosch）法将其转化为 NH₃/NH₄⁺，因此固氮速率往往成为生态系统的氮素瓶颈。"
      },
      {
        "title": "2. 土壤湿地厌氧脱氮净化机制（Wetland Denitrification Filter）",
        "detail": "当农田施用过量合成氮肥后，高水溶性的带负电 NO₃⁻ 随径流进入河岸湿地。湿地积水底泥呈缺氧（anaerobic）环境，反硝化细菌利用 NO₃⁻ 作为电子受体进行无氧呼吸，将多余硝酸盐还原为无害 N₂ 气体释放回大气，显著减轻下游水体富营养化。"
      },
      {
        "title": "3. 人类活动扰动氮循环（Fertilizer Runoff & Fossil Fuel NOₓ）",
        "detail": "人类通过合成氮肥与种植豆科作物使全球固氮量翻倍，过量 NO₃⁻ 淋溶进入近岸海域解除氮限制，引发藻华与缺氧死区（hypoxic dead zones）；同时高温燃烧化石燃料使空气中 N₂ 与 O₂ 结合生成 NOₓ，诱发酸雨（HNO₃）和光化学烟雾。"
      }
    ],
    "diagram": {
      "type": "apes-nitrogen-cycle",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "氮循环五大过程与氧化还原路径图 · Five-Step Microbial Nitrogen Cycle",
      "axes": "顶层：大气氮库（78% N₂，最大储存库）；表层：植物/动物有机氮；土壤层：NH₄⁺ → NO₂⁻ → NO₃⁻ 微生物转化环",
      "steps": [
        "1. 找准“离开大气 N₂”的唯一入口箭头：固氮作用（nitrogen fixation，产出 NH₃/NH₄⁺）。",
        "2. 找准“返回大气 N₂”的唯一出口箭头：反硝化作用（denitrification，厌氧细菌将 NO₃⁻ 还原为 N₂）。",
        "3. 核对土壤内部三步：铵→硝酸盐 = nitrification；无机氮→植物蛋白 = assimilation；死亡有机氮→铵 = ammonification。"
      ],
      "caption": "超级易混点：区分 ammonification（有机氮分解为 NH₄⁺）与 nitrogen fixation（大气 N₂ 转化为 NH₃/NH₄⁺），二者的反应底物完全不同！"
    },
    "apply": "先看题干给出的是哪种含氮化学形态（N₂、NH₃/NH₄⁺、NO₂⁻/NO₃⁻ 还是有机蛋白），直接沿转化箭头锁定微生物与过程名称。",
    "applySteps": [
      "步骤 1（化学式配对秒杀）：见到 N₂ → NH₃/NH₄⁺ 必选 nitrogen fixation；见到 NH₄⁺ → NO₃⁻ 必选 nitrification；见到 NO₃⁻ → 植物组织 必选 assimilation；见到尸体/粪便 → NH₄⁺ 必选 ammonification；见到 NO₃⁻ → N₂ 必选 denitrification。",
      "步骤 2（判断含氧条件）：通气良好农田利于好氧硝化（nitrification）；水淹厌氧湿地或紧实积水土壤利于厌氧反硝化（denitrification）。",
      "步骤 3（关联农业可持续发展 FRQ 2）：当 FRQ 询问“如何在减少合成氮肥的同时维持农田肥力”，务必具体回答“与豆科作物（如大豆、三叶草）轮作或种植覆盖作物（legume crop rotation / cover crops），利用根瘤菌自然固氮”，切忌笼统写“使用环保农业”。",
      "步骤 4（区分氮磷循环特征）：氮循环有最大气态库（大气 N₂）且土壤/生物库停留时间短；磷循环无显著气态库、主库为岩石与海洋沉积物。"
    ]
  },
  "environmental-science:1.6": {
    "rule": "The phosphorus cycle has no significant gaseous/atmospheric phase; because phosphate rocks weather very slowly and marine sediments take millions of years to uplift, phosphorus frequently limits freshwater primary productivity（磷循环无显著气态环节，岩石风化缓慢且海底沉积回归漫长，使磷成为淡水生态系统的核心限制性养分）。",
    "formulas": [
      {
        "label": "磷循环地质—生物链条 · Geological-Biological Phosphorus Pathway",
        "expr": "Phosphate Rock —(slow weathering)→ PO₄³⁻ (soil/water) —(assimilation)→ DNA/ATP —(runoff/burial)→ Ocean Sediments —(geologic uplift)→ Land Rock",
        "latex": [
          "\\text{Phosphate Rock} \\xrightarrow{\\text{slow weathering}} \\mathrm{PO}_4^{3-}(\\text{soil/water}) \\xrightarrow{\\text{assimilation}} \\text{DNA / ATP / Phospholipids}",
          "\\text{Runoff \\& Burial} \\;\\longrightarrow\\; \\text{Ocean Sediments} \\xrightarrow{\\text{geologic uplift (millions of yr)}} \\text{Terrestrial Rock}"
        ],
        "note": "关键考点标记：全程无大气气态箭头！对比三大生物地球化学循环：碳（大气 CO₂）、氮（大气 N₂，占比 78%）、磷（仅陆地岩石与海底沉积物，无气态库）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 磷为何极其稀缺（双重地质瓶颈）",
        "detail": "自然界中，磷进入陆地生态系统几乎完全依赖含磷矿岩（如磷灰石）缓慢的物理和化学风化；更致命的是，一旦磷酸盐随水土流失冲入海洋，易与钙铁离子结合沉淀于深海海底形成沉积岩，需等待数百万年的板块构造隆升（geologic uplift）才能重见天日。"
      },
      {
        "title": "2. 淡水磷限制与人为富营养化级联（P Runoff → Dead Zone）",
        "detail": "由于淡水湖泊天然缺磷，哪怕少量来自开采磷矿制成的农田化肥、养猪场粪污或含磷洗衣粉的径流汇入湖泊，都会立即打破磷限制，引发蓝绿藻暴发性繁殖（algal bloom）；厚重藻层遮挡沉水植物阳光，藻类大批死亡后好氧分解菌激增并耗尽溶解氧（DO），最终导致鱼类大规模窒息死亡。"
      },
      {
        "title": "3. 磷与土壤侵蚀的紧密绑定（Erosion-Driven P Loss）",
        "detail": "与极易溶于水向下淋溶的硝酸盐（NO₃⁻）不同，磷酸根（PO₄³⁻）溶解度较低且容易牢固吸附在土壤黏土颗粒表面。因此，磷主要随地表水土流失（soil erosion / sediment runoff）进入河流湖泊——保护性耕作与河岸缓冲带（riparian buffers）截留泥沙即可高效削减磷污染！"
      }
    ],
    "diagram": {
      "type": "apes-phosphorus-cycle",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "无气态相的磷循环模型 · Sedimentary Phosphorus Cycle (No Gas Phase)",
      "axes": "左/上：陆地含磷岩层风化与农田生物小循环；右/下：河流径流输入海洋、海底沉积与板块隆升地质大循环",
      "steps": [
        "1. 一眼识图：若生物地球化学循环图中“大气层没有任何化学气体箭头”，100% 锁定磷循环（phosphorus cycle）！",
        "2. 定位最大储存库：陆地含磷沉积岩与海洋底泥沉积物（rock & ocean sediments）。",
        "3. 识别人为加速箭头：开采磷矿（mining）→ 施用化肥/洗涤剂 → 地表径流冲入淡水湖泊引发富营养化。"
      ],
      "caption": "必背考点：磷循环是 APES 四大循环（碳、氮、磷、水）中唯一缺乏显著大气气态阶段的沉积型循环。"
    },
    "apply": "先通过“无大气气态库”识别磷循环，再紧扣“风化极慢 → 淡水限制性养分 → 人为磷径流致富营养化”三条逻辑链解题。",
    "applySteps": [
      "步骤 1（循环特征秒判）：题目比较 C/N/P 三大循环时，看到“lacks a significant atmospheric component / largest reservoir in rocks & ocean sediments / slowest cycle”，直接锁定 Phosphorus。",
      "步骤 2（分析营养添加实验表）：面对湖泊“对照 / +N / +P / +N+P”生物测定表，对比单独加 N 与单独加 P 时的叶绿素（chlorophyll-a）或藻类生物量增幅，增幅骤增者即为该水体的限制性养分（淡水通常为 P，海洋通常为 N）。",
      "步骤 3（FRQ 2 提出精准减磷措施）：切忌只写“别往湖里排污”，应具体提出“禁止使用含磷洗涤剂（phosphate-free detergents）、沿河建立植被缓冲带（riparian buffer strips）截留含磷泥沙径流、实施精准定量施肥或保护性免耕减少水土流失”。",
      "步骤 4（理顺富营养化完整机制）：FRQ 解释磷径流为何杀死鱼类时，绝不能跳步写“磷毒死了鱼”，必须完整写出：excess PO₄³⁻ → algal bloom → algae die → aerobic decomposers multiply and consume O₂ via cellular respiration → hypoxic/low DO kills fish。"
    ]
  },
  "environmental-science:1.7": {
    "rule": "Solar energy drives upward phase changes (evaporation and transpiration) while gravity drives downward fluxes (precipitation, infiltration, and runoff); oceans hold ~97% of Earth's water, and impervious urban surfaces shift water from infiltration into rapid runoff（太阳能驱动蒸散向上、重力驱动降水下渗径流向下；海洋占全球水 97%，城市硬化路面大幅压缩下渗并放大地表径流）。",
    "formulas": [
      {
        "label": "流域水量收支平衡方程 · Watershed Water Budget Equation",
        "expr": "P = ET + R + I (or ΔS) ; % Change = (New - Old) / Old × 100%",
        "latex": [
          "P = \\mathrm{ET} + R_{\\text{surface}} + I_{\\text{infiltration}}",
          "\\%\\,\\text{Change} = \\frac{\\text{Final} - \\text{Initial}}{\\text{Initial}} \\times 100\\%"
        ],
        "note": "其中 P 为降水量（Precipitation），ET 为蒸散量（Evapotranspiration），R 为地表径流（Surface Runoff），I 为下渗与地下水补给（Infiltration）。当总降水量 P 不变而硬化路面使 I 骤降时，R 必然等量剧增！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 城市化不透水路面改造流域水文（Urban Hydrograph Shift）",
        "detail": "自然森林与草地土壤疏松多孔，大部分雨水下渗补给含水层，地表径流平缓且经土壤过滤净化。一旦铺设沥青与混凝土（impervious surfaces），下渗量锐减、地下水位下降，暴雨几乎全部转化为高速地表径流，引发城市内涝（flash flooding）并将路面机油、重金属与化肥冲入河流。"
      },
      {
        "title": "2. 热带雨林毁林削弱“生物水泵”（Deforestation → Transpiration Drop）",
        "detail": "热带雨林密集树冠通过蒸腾作用（transpiration）向区域大气输送海量水汽，形成“自身造雨”循环。大规模砍伐森林会显著降低蒸腾量、减少当地空气湿度与下游区域降水，同时因缺乏树冠截留与根系固土而加剧地表径流与土壤侵蚀。"
      },
      {
        "title": "3. 地球水库比例与淡水稀缺性（Global Water Distribution）",
        "detail": "地球水总量约 97% 位于咸水海洋，仅约 2.5%–3% 为淡水；而在全部淡水中，约 69% 锁在极地冰盖与冰川中，约 30% 储存在地下含水层，河流、湖泊与湿地等可直接取用的地表液态淡水不到全部淡水的 1%（不到地球总水量的 0.03%）。"
      }
    ],
    "diagram": {
      "type": "apes-hydrologic-cycle",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "太阳能驱动的水循环与储库比例图 · Solar-Driven Hydrologic Cycle & Reservoirs",
      "axes": "左/海：海洋蒸发与大气凝结传输；右/陆：降水、植物蒸腾、地表径流、土壤下渗与含水层补给；附水库体积比例柱状图",
      "steps": [
        "1. 确认能量来源：太阳辐射（solar energy）驱动液态→气态相变（evaporation & transpiration），重力驱动液态/固态回落与流动。",
        "2. 牢记地球水库从大到小排序：Oceans (~97%) >> Ice caps & glaciers (~2%) > Groundwater (~0.8%) >> Surface freshwater lakes/rivers (<0.03%)。",
        "3. 识别人类干扰节点：铺路建房→阻断 infiltration、暴增 runoff；砍树→减少 transpiration、增大 runoff；超采水井→降低 groundwater table。"
      ],
      "caption": "工程减缓高频考点（Unit 5/8 联动）：透水铺装（permeable pavement）、雨水花园（rain gardens）与绿色屋顶可恢复下渗与蒸散，降低城市径流洪峰。"
    },
    "apply": "解题先查能量/重力驱动与水库排序，遇到土地利用表格立即套用流域水平衡（P = ET + I + R）和百分比变化公式。",
    "applySteps": [
      "步骤 1（判定相变与动力）：蒸发（水体→大气）与蒸腾（植物→大气）由太阳能驱动；降水、下渗、径流由重力驱动；凝结放热成云。",
      "步骤 2（核对水库排序）：凡问“哪一储库储存地球最多淡水”，答案是冰盖与冰川（ice caps & glaciers），而非河流湖泊！凡问“地球总水量最大储库”，答案是海洋（oceans）。",
      "步骤 3（FRQ 3 流域水量百分比计算）：计算径流增幅或下渗降幅时，严格写明公式 (New - Old) / Old × 100%，并核对“变化百分比（percent change）”与“百分点差（percentage points）”的区别！",
      "步骤 4（FRQ 2 城市径流治理措施）：提出解决城市径流与洪水方案时，写出具体低影响开发措施（如 permeable pavement、green roofs、bioretention basins / rain gardens、preserving wetlands），并解释它们通过增加下渗（infiltration）与蓄滞减缓径流。"
    ]
  },
  "environmental-science:1.8": {
    "rule": "Net primary productivity equals gross primary productivity minus producer respiration (NPP = GPP - R) and determines the energy budget available to all consumers; in water, red light is absorbed within the top 1 m while blue light reaches deepest（净初级生产力 NPP = GPP − R 决定消费者可用能量上限；水中红光 1 m 内即被吸收，蓝光穿透最深）。",
    "formulas": [
      {
        "label": "初级生产力核心方程 · Core Primary Productivity Equations",
        "expr": "NPP = GPP - R  ⇔  GPP = NPP + R  ⇔  R = GPP - NPP",
        "latex": [
          "\\mathrm{NPP} = \\mathrm{GPP} - R \\quad \\Longleftrightarrow \\quad \\mathrm{GPP} = \\mathrm{NPP} + R",
          "\\text{Units: } \\frac{\\text{kcal}}{\\text{m}^2\\cdot\\text{yr}}, \\quad \\frac{\\text{J}}{\\text{m}^2\\cdot\\text{yr}}, \\quad \\text{or} \\quad \\frac{\\text{g C}}{\\text{m}^2\\cdot\\text{yr}}"
        ],
        "note": "FRQ 3 计算铁律：无论求 NPP、GPP 还是 R，务必写出完整代数式并在结果末尾带上三元复合单位（能量/面积/时间）！平均仅约 1% 的入射阳光被转化为 GPP，其中约 40% 留作 NPP。"
      },
      {
        "label": "水生明暗瓶溶解氧测定公式 · Light/Dark Bottle DO Formulas",
        "expr": "NPP = Light - Initial ; R = Initial - Dark ; GPP = NPP + R = Light - Dark",
        "latex": [
          "\\mathrm{NPP} = \\mathrm{DO}_{\\text{light}} - \\mathrm{DO}_{\\text{initial}}, \\qquad R = \\mathrm{DO}_{\\text{initial}} - \\mathrm{DO}_{\\text{dark}}",
          "\\mathrm{GPP} = \\mathrm{NPP} + R = \\mathrm{DO}_{\\text{light}} - \\mathrm{DO}_{\\text{dark}}"
        ],
        "note": "逻辑本质：暗瓶无光只耗氧（测 R）；明瓶有光同时产氧与耗氧（测净产氧 NPP）；二者相加（明瓶 − 暗瓶）即还原总光合产氧 GPP！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 太阳光到消费者可用能量的逐级折扣（1% GPP → 40% NPP）",
        "detail": "抵达地表的太阳总辐射中，约 99% 被反射、透射或转化为热能，仅约 1% 被植物叶绿素捕获转化为总初级生产力（GPP）。随后植物自身细胞呼吸（R）会消耗约 60% 的 GPP，剩余约 40% 作为净初级生产力（NPP）蓄积在根茎叶果实中，成为整个生态食物网的能量源头。"
      },
      {
        "title": "2. 水体光波选择性吸收与深水藻类适应（ENG-1.A.5）",
        "detail": "水分子对长波长红光吸收极强，绝大多数红光在表层 1 m 内即被耗尽；短波长蓝光穿透力最强，但在最清澈大洋中也仅能穿透至略超 100 m。因此表层绿藻以吸收红蓝光的叶绿素为主，而深水红藻（red algae）演化出藻红蛋白（phycoerythrin）等辅助色素高效捕获深层蓝绿光。"
      },
      {
        "title": "3. 单位面积 NPP vs. 全球总 NPP 的生态差异",
        "detail": "单位面积 NPP 最高的群系为河口、盐沼、珊瑚礁与热带雨林（光照足+水温适宜+养分/水分充沛），最低为荒漠、苔原与开阔大洋。但开阔大洋覆盖地球表面约 65%，以极广面积弥补了低单产，成为全球总初级生产力贡献最大的单一群系！"
      }
    ],
    "diagram": {
      "type": "apes-primary-productivity",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "GPP/R/NPP 能量分流与水下光波穿透深度图 · Productivity Partitioning & Aquatic Light Spectrum",
      "axes": "左图：入射太阳辐射 → GPP → 分流为呼吸热损（R）与可用生物量（NPP）；右图：水深（0–150 m）vs. 红/绿/蓝光穿透比例",
      "steps": [
        "1. 读懂能量分流：GPP 是“总收入”，R 是“维持开销”，NPP 是“净存款（可供食草动物摄食）”。",
        "2. 牢记水深光波阈值（ENG-1.A.5）：红光 ~1 m 内即基本吸收殆尽；蓝光穿透最深（最清澈海水 >100 m）。",
        "3. 区分单产与总产：比单位面积 NPP 选热带雨林/河口/沼泽；比全球总 NPP 贡献别忘面积广袤的开阔大洋！"
      ],
      "caption": "实验室与考场双高频：暗瓶溶解氧减少量等于呼吸耗氧 R，明瓶减去暗瓶等于总光合产氧 GPP。"
    },
    "apply": "先辨清题目给的是 GPP、NPP、R 还是明暗瓶 DO 数值，严格代公式并核对复合单位，再检验“单产 vs. 总产”或水下光谱考点。",
    "applySteps": [
      "步骤 1（公式选型与符号检查）：明确已知量与未知量——求 NPP 用 GPP − R；求 GPP 用 NPP + R（绝不能误减！）；求 R 用 GPP − NPP。检查计算结果必须满足 GPP > NPP 且 GPP > R。",
      "步骤 2（明暗瓶三数配对）：遇到 Initial / Light / Dark 溶解氧数据，先算 NPP = Light − Initial、R = Initial − Dark，再算 GPP = Light − Dark，同时除以孵育天数或小时数换算成速率单位（如 mg O₂/L/day）。",
      "步骤 3（FRQ 1 实验室变量规范）：若设计测量水温或光照强度对水生 NPP 影响的明暗瓶实验，明确 IV（如光照强度/遮光网层数）、DV（24 小时后明暗瓶溶解氧差值换算的 NPP/GPP）、对照组（无遮光满光组 + 初始瓶基线）与恒定量（同源池水、相同体积、恒温、等时长）。",
      "步骤 4（高分概念辨析）：解释“为何开阔海洋对全球生产力贡献巨大但单位面积很低”时，必须同时答出两面——表层缺乏氮/磷营养盐导致单产低，但占地球表面积约 65% 使总面积乘积极大。"
    ]
  },
  "environmental-science:1.9": {
    "rule": "Energy flows unidirectionally from the Sun through trophic levels and exits as low-quality heat (requiring continuous solar input), whereas matter is conserved and recycled continuously via biogeochemical cycles（能量单向流动并逐级散热耗散，必须依赖太阳持续供能；物质严格守恒并通过生物地球化学循环永续复用）。",
    "formulas": [
      {
        "label": "生态系统能量转换与物质守恒 · Thermodynamic Flow & Conservation of Matter",
        "expr": "Solar Energy → Producers (TL1) → Primary (TL2) → Secondary (TL3) → Tertiary (TL4) + Heat Loss",
        "latex": [
          "E_{\\text{solar}} \\rightarrow \\text{TL}_1\\,(\\text{Producers}) \\rightarrow \\text{TL}_2 \\rightarrow \\text{TL}_3 \\rightarrow \\text{TL}_4 \\quad (\\text{One-way flow; } Q_{\\text{heat}} \\text{ lost at each step})",
          "E_{\\text{ingested}} = E_{\\text{new biomass}} + E_{\\text{waste}} + Q_{\\text{respiration heat}}, \\qquad \\Delta M_{\\text{ecosystem atoms}} = 0"
        ],
        "note": "对比口诀：Energy FLOWS (one-way, open, 2nd Law heat loss)；Matter CYCLES (closed, conserved, decomposers return inorganic ions to producers)。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为何生态系统离不开持续的太阳供能（ENG-1.B.1）",
        "detail": "依据热力学第二定律，生物体每一次将太阳能转化为糖类化学能，以及消费者将食物氧化为 ATP 用于运动、生长与维持体温时，都有大部分高质量能量不可逆地耗散为低品位环境热能，且热能无法重新被植物用来进行光合作用。一旦切断太阳能输入，整个营养级金字塔将迅速崩溃。"
      },
      {
        "title": "2. 物质守恒如何维系封闭地球生命（ENG-1.B.2）",
        "detail": "地球几乎不从太空获得新的碳、氮、磷或水原子。死亡动植物与排泄物中的有机分子并非消失，而是被食碎屑动物（detritivores）与分解者（细菌、真菌）分解矿化，将 CO₂、NH₄⁺、NO₃⁻、PO₄³⁻ 与 H₂O 返还大气、土壤和水体，供生产者重新合成有机体，完美展现物质守恒定律。"
      },
      {
        "title": "3. 营养级分级与跨级分解网络（ENG-1.B.3）",
        "detail": "陆地与表层海洋群落由第一营养级（生产者：植物、浮游藻类）奠基，依次支撑第二营养级（初级消费者/植食动物）、第三营养级（次级消费者/肉食或杂食动物）与第四营养级（三级消费者/顶级捕食者）。需特别注意：分解者不局限于某一单一层级，而是接收来自所有营养级的死亡有机物质。"
      }
    ],
    "diagram": {
      "type": "apes-trophic-levels",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "能量单向流动与物质循环耦合模型 · One-Way Energy Flow vs. Cyclic Matter",
      "axes": "纵向单向箭头（红色/金色）：太阳 → TL1 → TL2 → TL3 → TL4 → 散失热能；闭环蓝色箭头：各营养级 ↔ 分解者 ↔ 土壤/大气无机库",
      "steps": [
        "1. 检查箭头是否闭合：能量箭头永远开放单向（起点太阳，终点散失热能，绝不回流太阳或生产者）。",
        "2. 检查物质箭头是否闭合：碳、氮、磷等元素经分解者形成闭环，体现物质守恒（conservation of matter）。",
        "3. 标定营养级序号：生产者 = 1st trophic level；初级消费者 = 2nd；次级消费者 = 3rd；三级消费者 = 4th（序号始终比消费者数字大 1！）。"
      ],
      "caption": "常见失分陷阱：能量绝不“循环（cycle）”！写能量必须用 flow / transfer / dissipate as heat，写碳氮磷水才用 cycle / recycle。"
    },
    "apply": "先用“能量单向流动 vs. 物质闭环守恒”筛选选项，再按热力学第一/第二定律精准解释能量转换与热耗散。",
    "applySteps": [
      "步骤 1（抓关键词排错）：选项中只要出现“energy is recycled back to producers by decomposers（分解者把能量循环回生产者）”或“atoms are destroyed during respiration”，直接判定错误！",
      "步骤 2（核对营养级编号）：牢记“第 N 营养级 ≠ 第 N 级消费者”——初级消费者（primary consumer）属于第 2 营养级，三级消费者（tertiary consumer）属于第 4 营养级。",
      "步骤 3（套用密封生态瓶思维模型）：密封玻璃生态瓶（sealed terrarium）不加外界物质但透光可长期存活，说明物质可内部循环、能量必须外界持续输入（热力学第二定律 + 物质守恒）。",
      "步骤 4（FRQ 精准科学术语）：解释能量流动与物质循环差异时，必须同时准确引用 First/Second Law of Thermodynamics（高品位太阳能→化学能→不可复用的散失热能）与 Conservation of Matter（分解者将有机养分矿化为无机离子归还土壤供生产者再利用）。"
    ]
  },
  "environmental-science:1.10": {
    "rule": "Only ~10% of energy transfers between adjacent trophic levels (Eₙ = E₁ × 0.10ⁿ⁻¹) because the Second Law of Thermodynamics forces most energy to dissipate as metabolic heat during cellular respiration（受热力学第二定律制约，相邻营养级仅传递约 10% 能量，绝大多数经呼吸以热能散失，从而限制食物链长度）。",
    "formulas": [
      {
        "label": "十分之一法则正逆计算公式 · 10% Rule Forward & Reverse Equations",
        "expr": "Eₙ = E₁ × (0.10)ⁿ⁻¹   |   E₁ = Eₙ × 10ⁿ⁻¹",
        "latex": [
          "E_n = E_1 \\times (0.10)^{\\,n - 1} \\qquad (n = 1\\text{: Producers},\\; 2\\text{: Primary},\\; 3\\text{: Secondary},\\; 4\\text{: Tertiary})",
          "\\text{Actual Trophic Efficiency: } \\eta = \\frac{E_{\\text{higher level}}}{E_{\\text{lower level}}} \\times 100\\%"
        ],
        "note": "FRQ 3 高频失分点：计算从生产者（n=1）到三级消费者（n=4）的跨级步数是 n−1 = 3 步（乘 0.10³ = 0.001），不是 4 步！若题目给出了实测表格数据，必须用实际比值计算 η，不要盲目填 10%！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 消失的 90% 能量究竟去哪儿了？（三大去向）",
        "detail": "能量并未违背热力学第一定律凭空消失，而是分成三部分未进入下一级生物量：① 最大部分经细胞呼吸转化为维持体温、运动与代谢功后，依据热力学第二定律以低品位热能散失；② 部分低级生物未被捕食而直接死亡进入分解者；③ 被吃下的部分难以消化（如纤维素、骨骼、羽毛）随粪便排泄给分解者。"
      },
      {
        "title": "2. 能量金字塔为何永不倒置 vs. 生物量金字塔偶可倒置",
        "detail": "能量金字塔衡量单位面积单位时间的能量流速率（kcal/m²/yr），因热力学第二定律严禁高营养级能量流超过低营养级，所以永远正立。而在某些海洋浮游生态系统中，浮游植物繁殖极快但寿命仅数天，瞬时拍快照称重时浮游动物干重可能大于浮游植物，形成“瞬时倒置生物量金字塔”，但其全年能量流依然正立！"
      },
      {
        "title": "3. 十分之一法则与人类膳食生态足迹（Eating Lower on the Food Chain）",
        "detail": "若人类直接食用农作物（初级消费者，TL2），可获得农作物 10% 的能量；若先用农作物喂牛再吃牛肉（次级消费者，TL3），则仅获得原农作物 1% 的能量。因此在相同热量需求下，牛肉饮食通常需要约 10 倍的作物初级生产力与耕地面积。"
      }
    ],
    "diagram": {
      "type": "apes-ten-percent-rule",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "生态能量金字塔与十分之一递减模型 · Ecological Energy Pyramid & 10% Transfer",
      "axes": "自下而上：TL1 生产者（100%）→ TL2 初级消费者（10%）→ TL3 次级消费者（1%）→ TL4 三级消费者（0.1%）；右侧向外红色箭头标注每级 ~90% 热能损耗",
      "steps": [
        "1. 先数清跨越的箭头数量 k（而非层数）：向上每跨 1 级 ÷10（×0.10），向下逆推每跨 1 级 ×10。",
        "2. 核对题目问法：问“下一级获得多少能量”乘 0.10；问“损失了多少能量”乘 0.90！",
        "3. 检查实测数据陷阱：若题干给出每一层的实测数字并问实际传递效率，立即用 上级 / 下级 × 100% 精确计算。"
      ],
      "caption": "经典示范数值：25,000（生产者）→ 2,500（初级消费者）→ 250（次级消费者）→ 25 kcal/m²/yr（三级消费者）。"
    },
    "apply": "先画四层金字塔草图标出已知层与目标层，数清跨级次数后进行 10 的幂次换算，并紧扣热力学第二定律作概念解释。",
    "applySteps": [
      "步骤 1（画梯级防错步数）：草稿纸速写 P(1) → C1(2) → C2(3) → C3(4)，标出已知值和 ?。每上移一步小数点左移一位（×0.1），每下移一步小数点右移一位（×10）。",
      "步骤 2（FRQ 3 完整算式与单位）：必须写出每一步算式或幂次形式（如 25,000 kcal/m²/yr × 0.10 × 0.10 × 0.10 = 25 kcal/m²/yr），任何纯裸数字而无过程与单位在 APES FRQ 3 中均会失分。",
      "步骤 3（审清“获得 10%”还是“损失 90%”）：考题极爱设陷阱问“how much energy is LOST as heat between primary and secondary consumers?”——答案是该级能量的 90% 而非 10%！",
      "步骤 4（高分热力学表述）：概念题解释能量衰减原因时，务必点出两大关键词：Second Law of Thermodynamics（热力学第二定律）与 cellular respiration dissipating usable energy as heat（细胞呼吸将可用能以热能形式耗散）。"
    ]
  },
  "environmental-science:1.11": {
    "rule": "Food web arrows point in the direction of energy and matter flow (eaten → eater); removing or adding a single species triggers alternating trophic cascades mediated by positive and negative feedback loops（食物网箭头指向能量与物质流向，即“被食者→捕食者”；移除或引入任一物种都将通过正负反馈引发交替式的营养级联）。",
    "formulas": [
      {
        "label": "食物网箭头方向与营养级联符号链 · Arrow Convention & Trophic Cascade Sign Chain",
        "expr": "Producer → Herbivore → Predator (Energy & Matter Flow) | Apex ↓ ⇒ Herbivore ↑ ⇒ Producer ↓",
        "latex": [
          "\\text{Organism Eaten} \\;\\xrightarrow{\\text{Flow of Energy \\& Matter}}\\; \\text{Consumer}",
          "\\text{Top-Down Cascade: } \\text{Apex Predator} \\downarrow \\;\\Rightarrow\\; \\text{Primary Consumer} \\uparrow \\;\\Rightarrow\\; \\text{Producers} \\downarrow",
          "\\text{Negative Feedback (Stabilizing): } \\text{Prey} \\uparrow \\;\\rightarrow\\; \\text{Predator} \\uparrow \\;\\rightarrow\\; \\text{Prey} \\downarrow"
        ],
        "note": "考试速判绝招：自上而下营养级联呈交替正负号（−, +, −, +）；自下而上（bottom-up）如养分或生产者减少则呈同向衰减（−, −, −, −）！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 自上而下营养级联经典案例（海獭—海胆—巨藻林）",
        "detail": "在太平洋沿岸巨藻林食物网中，海獭（sea otter，顶级捕食者）捕食海胆（sea urchin，初级消费者），海胆啃食巨藻（kelp，生产者）。一旦海獭因过度捕猎或虎鲸捕食而锐减（↓），海胆失去天敌数量暴增（↑），将大片巨藻啃成荒芜的“海胆荒漠”（kelp ↓），连带摧毁数百种依赖巨藻林栖息的鱼类和无脊椎动物。"
      },
      {
        "title": "2. 食物网中的负反馈（稳态）vs. 正反馈（崩溃）",
        "detail": "当草食动物因丰年短暂激增时，捕食者食物充足繁殖增加，随后加大的捕食压力把草食动物拉回平衡——这是负反馈（negative feedback）。相反，若移出狼群导致鹿群过度啃食河岸灌木，树根固土能力丧失引发河岸严重水土流失，贫瘠冲毁的河岸更难长出植物，进一步加速植被崩塌与生境恶化——这就是正反馈（positive feedback）。"
      },
      {
        "title": "3. 杂食动物跨营养级取食与食物网抗干扰能力",
        "detail": "在复杂食物网中，杂食动物（如赤狐吃浆果也吃田鼠）同时占据初级消费者与次级消费者两个层级。当某一猎物因疫病大幅减少时，捕食者可切换至替代食物链，从而比单一食物链展现出更强的生态稳定性和抗灭绝能力（resilience）。"
      }
    ],
    "diagram": {
      "type": "apes-food-web-cascade",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "交织食物网与顶级捕食者营养级联图 · Interlocking Food Web & Trophic Cascade",
      "axes": "左图：多条交织食物链构成的食物网（含跨级杂食者与连接各级的分解者回路）；右图：移除关键捕食者后的三层级交替波动（− / + / −）",
      "steps": [
        "1. 确认箭头含义：箭头从“被吃者”指向“吃它者”，代表能量和物质进入后者的身体！",
        "2. 追踪所有路径判定营养级：找到某生物的全部入箭头，顺每条路径从生产者往上数，杂食动物可能同时属于多个营养级。",
        "3. 预测物种移除连锁反应：从被移除物种出发，用“被它吃者 ↑（释放捕食压力），只吃它者 ↓（食物短缺）”两原则逐层向外推演。"
      ],
      "caption": "必杀技巧：判断食物网物种变动题，务必同时检查“直接捕食释放（上行/下行）”与“替代猎物转嫁压力（次生竞争）”！"
    },
    "apply": "先核对食物网箭头指向与全部路径长度，再用“直接天敌减少 ↑ / 直接食物减少 ↓”逐级推演营养级联与正负反馈。",
    "applySteps": [
      "步骤 1（绝不看反箭头）：拿到食物网图或取食关系表，先默念“Arrow = goes INTO the stomach of（进入捕食者肚子）”，确认无任何入箭头的最底层即为生产者。",
      "步骤 2（穷举全部食物链）：判断某物种属于几级消费者时，必须列出从生产者到达该物种的所有路径——只要同时存在长度为 2 步和 3 步的路径，它就同时是初级与次级消费者。",
      "步骤 3（分步推演级联变化）：若移除顶级捕食者 A：① A 的直接猎物 B 因捕食减少而 ↑；② B 的食物 C 因啃食/捕食加剧而 ↓；③ 与 B 竞争 C 的物种 D 也可能因食物短缺而 ↓。",
      "步骤 4（FRQ 精准因果句式）：在 APES FRQ 中预测物种移除或入侵后果时，切忌只写“食物网乱了”，必须点名具体物种与直接机制，例如“Removing sea otters reduces predation on sea urchins, allowing urchin populations to increase and overgraze kelp forests（移除海獭减轻对海胆的捕食压力，使海胆激增并过度啃食巨藻林）”。"
    ]
  },
  "environmental-science:2.1": {
    "rule": "Higher genetic diversity buffers populations against stressors, higher species richness and evenness increase ecosystem recovery from disruptions, and habitat loss eliminates specialist and large-territory species before generalists（遗传多样性护种群、物种多样性护恢复力、生境丧失先淘汰专性与大领地物种）。",
    "formulas": [
      {
        "label": "物种丰富度与相对多度 (Species Richness & Relative Abundance)",
        "expr": "S = count of distinct species; pᵢ = (nᵢ / N) × 100%",
        "latex": [
          "S = \\text{total number of different species}",
          "p_i = \\frac{n_i}{N} \\times 100\\%"
        ],
        "note": "其中 nᵢ 为第 i 种生物的个体数，N 为群落总个体数。APES 考题常给两个 S 相同但各物种占比不同的群落，必须同时比较物种均匀度（pᵢ 越接近，整体生物多样性越高）。"
      },
      {
        "label": "香农多样性指数 (Shannon Diversity Index, H')",
        "expr": "H' = -Σ pᵢ ln(pᵢ)",
        "latex": [
          "H' = -\\sum_{i=1}^{S} p_i \\ln(p_i)"
        ],
        "note": "综合反映物种丰富度（S）与均匀度（pᵢ 分布）：S 越大、各物种比例越均匀，H' 越高。考试通常无需手算自然对数，但必须会定性判断哪个样方 H' 更高、恢复力更强。"
      },
      {
        "label": "瓶颈效应等位基因/种群变化百分比 (Percent Change)",
        "expr": "% Change = ((Final - Initial) / Initial) × 100%",
        "latex": [
          "\\%\\text{ Change} = \\frac{\\text{Final} - \\text{Initial}}{\\text{Initial}} \\times 100\\%"
        ],
        "note": "用于 FRQ 3 与 MCQ 量化瓶颈事件导致的种群规模或等位基因多样性降幅。务必写清公式列式、负号或“decrease”方向与百分号单位。"
      }
    ],
    "mechanisms": [
      {
        "title": "遗传多样性与环境胁迫缓冲 (Genetic Diversity Buffer)",
        "detail": "种群内携带的等位基因越丰富，面对新型病原体、干旱或极端高温时，存在天然抗性基因型个体的概率就越高；这些个体存活并繁殖，从而避免种群整体崩溃。"
      },
      {
        "title": "种群瓶颈效应与近交衰退 (Population Bottleneck & Allelic Loss)",
        "detail": "过度捕猎、森林大火或生境破坏使种群瞬间锐减→大量稀有等位基因随死亡个体永久消失→幸存者被迫近亲繁殖（inbreeding）→即便日后种群数量恢复至数万只（如北象海豹、猎豹），遗传多样性仍长期处于低谷，抗病与适应能力极弱。"
      },
      {
        "title": "物种多样性与生态冗余恢复力 (Species Richness & Resilience)",
        "detail": "物种丰富且分布均匀的生态系统拥有更复杂的食物网与功能冗余（functional redundancy）：当某一初级消费者或植物因病虫害锐减时，其他生态位近似的物种能维持能量流动与养分循环，使系统更快从干扰中恢复。"
      },
      {
        "title": "生境丧失的物种淘汰顺序 (Habitat Loss Vulnerability Sequence)",
        "detail": "生境萎缩与破碎化首先摧毁特定微生境并缩小连续活动范围→依赖单一食物/微气候的专性物种（specialists）和需要广阔猎场的顶级掠食者（large territorial requirements）率先减少或局地灭绝→若生境持续恶化，适应力较强的广适性物种（generalists）最终也会随之下降。"
      }
    ],
    "diagram": {
      "type": "apes-biodiversity-levels",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "生物多样性三层次与瓶颈效应模型 (Three Levels of Biodiversity & Bottleneck Funnel)",
      "axes": "纵向尺度：遗传层次（基因/种群）→ 物种层次（丰富度 + 均匀度）→ 生境层次（生态系统景观）",
      "steps": [
        "1. 先定层次：题干问单一物种内抗病/等位基因→选遗传多样性；问不同物种数与比例→选物种多样性；问微生境/植被类型→选生境多样性。",
        "2. 查瓶颈漏斗：种群骤降后即便个体总数回升，瓶口筛掉的彩色等位基因珠不会自动回来，遗传多样性依然偏低。",
        "3. 判生境丧失顺序：找准“专性物种 + 大领地物种先受损，广适性物种后受损”的考纲硬规律。"
      ],
      "caption": "三个层次逐级支撑生态稳定：遗传多样性保种群存续，物种丰富度与均匀度保系统恢复力，生境多样性保专性与大领地物种生存。"
    },
    "apply": "面对生物多样性题型，先锚定“三层次”定位，再把表格数据拆成“丰富度 vs. 均匀度”，最后用具体生态机制替代空泛表述。",
    "applySteps": [
      "步骤 1（定层次）：划出题干关键词——alleles/inbreeding/bottleneck 对应遗传多样性；number of species/relative abundance 对应物种多样性；fragmentation/microhabitats 对应生境多样性。",
      "步骤 2（双维读表）：遇到群落物种统计表时，先数非零物种数（species richness, S），再看各物种占比是否均衡（species evenness）；两者均高者生物多样性与恢复力最强。",
      "步骤 3（算变化率）：计算瓶颈效应造成的种群或等位基因减少百分比时，严格写出 [(Final − Initial) / Initial] × 100% 与带单位的完整过程（FRQ 3 得分铁律）。",
      "步骤 4（FRQ 规范避坑）：作答 FRQ 时严禁只写“reduces biodiversity”或“bad for ecosystem”，必须点明具体层次与因果链（例如：“decreases genetic diversity by eliminating alleles, leaving the population more vulnerable to novel pathogens”）。"
    ]
  },
  "environmental-science:2.2": {
    "rule": "Supporting services form the ecological foundation that makes provisioning (goods), regulating (environmental stability), and cultural (non-material) services possible; human disruption triggers dual ecological and economic losses（支持打底、供给取物、调节稳态、文化悦心；人为破坏必致生态与经济双重代价）。",
    "formulas": [
      {
        "label": "生态服务年度经济价值核算 (Annual Ecosystem Service Valuation)",
        "expr": "Annual Value = Area (ha) × Unit Service Value ($ / ha·yr)",
        "latex": [
          "\\text{Annual Service Value } (\\$/\\text{yr}) = \\text{Area (ha)} \\times \\text{Service Value } \\left(\\frac{\\$}{\\text{ha}\\cdot\\text{yr}}\\right)"
        ],
        "note": "使用量纲分析法（dimensional analysis）确保公顷（ha）相消。若题目仅要求计算某一类服务（如 regulating services），务必先筛选出属于该类别的项目再求和！"
      },
      {
        "label": "人为破坏总经济代价模型 (Total Economic Cost of Service Disruption)",
        "expr": "Total Economic Loss = Lost Revenue + Engineering Replacement Cost + Property/Health Damage",
        "latex": [
          "\\text{Total Economic Cost} = \\text{Lost Harvest / Tourism}",
          "+\\; \\text{Replacement Infrastructure} + \\text{Downstream Damage Costs}"
        ],
        "note": "APES FRQ 2 与 FRQ 3 高频评估“保护湿地/森林 vs. 兴建净水厂/海堤”的成本效益对比，写明具体经济项（如 water treatment construction costs、flood property damage）才能拿满分。"
      }
    ],
    "mechanisms": [
      {
        "title": "支持服务作为底层引擎 (Supporting Services Foundation)",
        "detail": "光合作用、成土过程与养分循环（支持服务）持续产生生物量与肥沃土壤→进而支撑人类收获木材与鱼类（供给服务）、森林吸收 CO₂ 与固土防洪（调节服务）以及优美景观带来的生态旅游（文化服务）。"
      },
      {
        "title": "湿地/红树林破坏的双重后果 (Wetland & Mangrove Drainage)",
        "detail": "围垦排干沿海红树林或内陆湿地→丧失滞洪缓冲风暴潮与根系过滤氮磷/重金属的调节服务，同时失去鱼虾育幼生境（支持服务）→生态上引发下游水体富营养化与渔业衰退，经济上迫使政府斥巨资修建海堤、市政净水厂并承担洪灾财产损失。"
      },
      {
        "title": "森林皆伐的级联服务崩溃 (Deforestation Cascade)",
        "detail": "大面积皆伐虽换取短期木材收益（供给服务），却立即削弱碳封存与水土保持（调节服务）→土壤侵蚀造成河道淤积与饮用水浑浊，大气 CO₂ 上升，且森林徒步与生态旅游收入（文化服务）萎缩。"
      },
      {
        "title": "传粉者锐减的农业传导链 (Pollinator Loss & Food Production)",
        "detail": "栖息地破碎与新烟碱类农药滥用导致蜂类等传粉昆虫减少→农作物授粉效率骤降→果蔬坚果减产（供给服务受损），农业被迫增加人工授粉或租蜂成本，推高食品价格。"
      }
    ],
    "diagram": {
      "type": "apes-ecosystem-services",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "生态系统四大服务分类与人为破坏传导图 (Four Categories of Ecosystem Services)",
      "axes": "底层基础（支持服务）→ 上层三大产出（供给 / 调节 / 文化）→ 人为破坏引发的生态与经济双链",
      "steps": [
        "1. 用“四字口诀”秒分类：拿走实物＝供给（Provisioning）；稳住环境/净化防灾＝调节（Regulating）；看玩学拜＝文化（Cultural）；底层循环/成土/光合/生境＝支持（Supporting）。",
        "2. 审清题干是否要求“同时回答生态与经济后果”，缺一不可。",
        "3. 遇到估值表时，先给每一行标注四大类别标签，再按题目限定类别汇总计算。"
      ],
      "caption": "支持服务是所有其他服务的生态底座；破坏自然调节服务往往迫使人类支付更高昂的人工工程替代成本。"
    },
    "apply": "解题紧扣“精准归类 + 生态/经济双线作答 + 替代成本定量核算”三板斧。",
    "applySteps": [
      "步骤 1（精准归类）：先判断服务产出是实物商品（Provisioning）、环境稳态/净化功能（Regulating）、非物质体验（Cultural），还是基础生态机制（Supporting）。",
      "步骤 2（双后果模板）：回答人为破坏后果（ERT-2.C.1）时，严格成对写出“1 条生态后果（如 eutrophication / loss of nursery habitat）+ 1 条经济后果（如 increased municipal water treatment costs / lost commercial fishery revenue）”。",
      "步骤 3（列式核算）：涉及每公顷服务价值计算时，先按服务类别筛选表格行，再用单位抵消法列式并检查“百万/千”数量级。",
      "步骤 4（FRQ 方案论证）：论证“为何保护自然生态系统优于兴建人工设施”（Skill 7.F）时，同时强调更低的长期财政成本（economic advantage）与保留生物多样性/碳汇等多重协同效益（ecological co-benefits）。"
    ]
  },
  "environmental-science:2.3": {
    "rule": "Large islands close to the mainland achieve the highest equilibrium species richness (high immigration, low extinction), while limited island resources drive evolution of specialists that are highly vulnerable to invasive generalists（大近岛最富、小远岛最贫；岛屿限资源造就专性种，最怕广适入侵种）。",
    "formulas": [
      {
        "label": "麦卡瑟–威尔逊动态平衡条件 (MacArthur–Wilson Equilibrium Condition)",
        "expr": "I(S*) = E(S*);  Large & Near (Z) → max S*,  Small & Far (W) → min S*",
        "latex": [
          "I(S^*) = E(S^*)",
          "S^*_{\\text{Large, Near}} > S^*_{\\text{Small, Far}}"
        ],
        "note": "平衡点 S* 处“物种总数”稳定，但物种组成仍不断更替（turnover）。记住两对铁律：距离只直接控迁入率 I（近高远低）；面积只直接控灭绝率 E（大低小高）。"
      },
      {
        "label": "物种–面积关系 (Species–Area Relationship)",
        "expr": "S = c · A^z",
        "latex": [
          "S = c A^{z}"
        ],
        "note": "岛屿或保护区面积 A 越大，微生境越多元、单物种种群规模越大，随机灭绝风险越低，支持的物种丰富度 S 显著增加（典型指数 z ≈ 0.25–0.35）。"
      }
    ],
    "mechanisms": [
      {
        "title": "距离效应控制迁入率 (Distance Effect on Immigration)",
        "detail": "距大陆越近的岛屿，风媒种子、迁飞鸟类与漂浮生物抵达的概率越高→迁入曲线整体上移→相同面积下支持更高的平衡物种丰富度 S*；反之，偏远大洋岛屿定殖极难，迁入率低。"
      },
      {
        "title": "面积效应控制灭绝率 (Area Effect on Extinction)",
        "detail": "面积越大的岛屿提供越丰富的微生境与食物资源，每个物种可维持更大的种群规模→抗风暴、病害与竞争排斥的能力更强→灭绝曲线整体下移且斜率更缓，平衡物种数 S* 更高。"
      },
      {
        "title": "资源受限驱动岛屿专性演化 (Evolution of Island Specialists)",
        "detail": "岛屿食物种类与领地空间有限→先抵达的定殖种群面临激烈种内与种间竞争→自然选择偏好资源划分（resource partitioning），促使岛屿生物演化为特化取食或占据窄生态位的专性物种（ERT-2.E.1）。"
      },
      {
        "title": "广适入侵种冲击与陆地保护区应用 (Invasive Threat & Reserve Design)",
        "detail": "人类航运引入广适性入侵物种（如黑鼠、野猫、棕树蛇）后，它们食谱宽、繁殖快且缺乏天敌，迅速在资源竞争或捕食中击败本土专性物种。将同一理论应用于陆地保护：建立单一大型保护区或用生态廊道（corridors）连接多个碎片，可模拟“大且近”的岛屿以提升迁入并抑制灭绝。"
      }
    ],
    "diagram": {
      "type": "apes-island-biogeography",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "麦卡瑟–威尔逊岛屿生物地理平衡模型 (MacArthur–Wilson Equilibrium Model)",
      "axes": "横轴：岛屿现有物种数 (Number of Species, S) · 纵轴：迁入率 (Immigration) 与灭绝率 (Extinction)",
      "steps": [
        "1. 认清曲线方向：右下倾斜的 2 条曲线＝迁入率（上曲线 Near 近大陆，下曲线 Far 远大陆）；右上倾斜的 2 条曲线＝灭绝率（上曲线 Small 小岛，下曲线 Large 大岛）。",
        "2. 锁定四个平衡交点：W = Small & Far（S 最低），X = Small & Near，Y = Large & Far，Z = Large & Near（S 最高）。",
        "3. 迁移至保护区题：保护区＝岛屿，未开发大森林＝大陆，廊道＝缩短“有效距离”。"
      ],
      "caption": "四个交点直接映射面积与距离的组合效应：Z（大且近）拥有最高平衡物种丰富度，W（小且远）最低。"
    },
    "apply": "读图先分“降线＝距离控迁入、升线＝面积控灭绝”，再把演化专性化与保护区设计融会贯通。",
    "applySteps": [
      "步骤 1（读图判曲线）：遇到麦卡瑟–威尔逊图时，先用“I-降-距、E-升-面”定位四条线：斜向下的迁入线受距离控制，斜向上的灭绝线受面积控制。",
      "步骤 2（找极值交点）：交点横坐标直接给出平衡物种数 S*——最右交点（Z：Large & Near）物种最多，最左交点（W：Small & Far）物种最少。",
      "步骤 3（解释岛屿演化）：若题干问为何岛屿多专性种且易被入侵种消灭，紧扣 CED 得分句：limited resources (food & territory) drive specialization; invasive generalists outcompete specialists。",
      "步骤 4（保护区 FRQ 策略）：设计保护区方案时，明确引用岛屿生物地理学原理：增大面积降低灭绝率（lower extinction rate），缩短与源生境距离或增建野生动物廊道提高迁入率与基因流（higher immigration & gene flow）。"
    ]
  },
  "environmental-science:2.4": {
    "rule": "Along any abiotic gradient, abundance peaks in the optimal range, declines with impaired growth and reproduction in the zone of physiological stress, and drops to zero in the zone of intolerance; species tolerance is broader than individual tolerance（最适区繁盛、胁迫区减产不立刻灭绝、不可耐受区致死；物种耐受宽于个体）。",
    "formulas": [
      {
        "label": "生态耐受区间宽度 (Total Ecological Tolerance Span)",
        "expr": "ΔX = Xmax − Xmin;  Optimal ⊂ Stress Zones ⊂ Tolerance Range",
        "latex": [
          "\\Delta X_{\\text{tol}} = X_{\\max} - X_{\\min}",
          "\\text{Optimal Range} \\subset \\text{Physiological Stress Zones} \\subset \\text{Total Tolerance Range}"
        ],
        "note": "其中 X 可为水温（°C）、盐度（ppt）、水流速度（m/s）或光照强度。广适种（generalists）的生态耐受宽度（ΔX）宽，专性种（specialists）的耐受宽度窄。"
      },
      {
        "label": "非生物梯度三区判定准则 (Three-Zone Threshold Criteria)",
        "expr": "Stress: Xopt,max < X ≤ Xmax;  Intolerance: X < Xmin or X > Xmax",
        "latex": [
          "\\text{Stress Zone: } X_{\\text{opt,max}} < X \\le X_{\\max} \\quad \\text{or} \\quad X_{\\min} \\le X < X_{\\text{opt,min}}",
          "\\text{Intolerance Zone: } X < X_{\\min} \\quad \\text{or} \\quad X > X_{\\max}"
        ],
        "note": "APES 考场最常考“最适区→胁迫区”的转变：此时生物并未立刻 100% 死亡，而是表现为繁殖率下降、发育迟缓与个体稀少！"
      }
    ],
    "mechanisms": [
      {
        "title": "酶活性与体内稳态驱动钟形曲线 (Physiological Basis of Bell Curve)",
        "detail": "最适区内代谢酶活性最高、渗透压调节耗能最低，生物可将多余能量投入生长与繁殖；偏离最适区进入生理胁迫区后，大量能量被迫用于维持稳态（如排盐、热休克蛋白修复），导致繁殖与生长受损；越过临界极限则细胞膜/酶结构崩解而死亡。"
      },
      {
        "title": "个体耐受 vs. 物种耐受 (Individual vs. Species Tolerance)",
        "detail": "单个个体的耐受区间受其自身基因型与有限表型可塑性约束；而分布在不同纬度或海拔的同一物种包含多个局地适应亚群，丰富的遗传多样性使整个物种（species）的耐受总范围比任意单个个体（individual）更宽（ERT-2.F.2）。"
      },
      {
        "title": "热污染与溶解氧双重夹击 (Thermal Pollution & Dissolved O₂ Drop)",
        "detail": "火电厂排放温热冷却水使河水升温→一方面直接逼近冷水鱼（如鳟鱼、鲑鱼）的热耐受上限，另一方面热水气体溶解度下降导致溶解 O₂ 降低且鱼类代谢耗氧上升→双重胁迫触发鱼群大规模死亡或逃离。"
      },
      {
        "title": "珊瑚白化体现窄温度耐受 (Coral Bleaching as Narrow Tolerance)",
        "detail": "造礁珊瑚的热最适区极窄（约 23–29 °C）；海水仅升温 1–2 °C 即可将其推入生理胁迫区，迫使珊瑚排出共生的虫黄藻（zooxanthellae）发生白化，若高温持续则跨入不可耐受区导致整片珊瑚礁死亡。"
      }
    ],
    "diagram": {
      "type": "apes-ecological-tolerance",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "生态耐受钟形曲线三区模型 (Ecological Tolerance Bell Curve)",
      "axes": "横轴：非生物环境梯度（温度 / 盐度 / 流速 / 光照） · 纵轴：种群多度 / 生理适应度",
      "steps": [
        "1. 中央峰顶＝最适区（Optimal Range）：数量最多、生长与繁殖最旺。",
        "2. 两侧斜坡＝生理胁迫区（Zone of Physiological Stress）：生物仍可存活，但数量稀少、繁殖力下降、发育受阻。",
        "3. 两端归零区＝不可耐受区（Zone of Intolerance）：超出临界极限，出现损伤或死亡，种群无法维持。"
      ],
      "caption": "钟形曲线宽度反映物种生态位宽窄：专性种曲线高瘦易受气候/热污染冲击，广适种曲线宽扁耐受更强。"
    },
    "apply": "紧扣“三区症状区分 + 个体与物种辨析 + 文本找论点（3.A）与控制变量实验（4.B）”。",
    "applySteps": [
      "步骤 1（定位区间）：读数据表或曲线时，将最高多度标为 Optimal Range，低多度/低繁殖率标为 Zone of Physiological Stress，0 存活标为 Zone of Intolerance。",
      "步骤 2（文本抓论点 Skill 3.A）：遇到短文阅读题找 author’s claim 时，区分“核心结论主张（claim）”与“背景介绍/具体观测数据（evidence）”，主张往往概括因果趋势或提出明确判断。",
      "步骤 3（实验设计 FRQ 1）：设计生态耐受实验时，必须清晰写明：① 单一自变量（IV，如 5 个盐度梯度）；② 可量化因变量（DV，如幼苗存活率或生物量增重）；③ 恒定控制变量（温度、光照、流速等其他非生物因子）；④ 重复样本与对照组。",
      "步骤 4（避免极端措辞）：当环境变化仅把物种推入生理胁迫区时，答案应描述“reduced reproduction / stunted growth / lower abundance”，切忌误选“immediate total extinction”。"
    ]
  },
  "environmental-science:2.5": {
    "rule": "Natural disruptions—periodic, episodic, or random—can match or surpass human disruptions; expanding land glaciers lower sea level while melting raises it, triggering broad habitat shifts and short- or long-term wildlife migration（周期/偶发/随机三尺度，自然干扰可超人为；陆冰增则海面降、陆冰融则海面升，迫使生境更替与动植物短/长期迁徙）。",
    "formulas": [
      {
        "label": "大陆冰川体积与全球海平面反向关系 (Glacial Ice vs. Sea Level)",
        "expr": "↑ Land Glacial Ice → ↓ Global Sea Level;  ↓ Land Glacial Ice → ↑ Global Sea Level",
        "latex": [
          "\\uparrow \\text{Continental Glacial Ice} \\Rightarrow \\downarrow \\text{Global Sea Level} \\quad (\\text{land bridges exposed})",
          "\\downarrow \\text{Continental Glacial Ice} \\Rightarrow \\uparrow \\text{Global Sea Level} \\quad (\\text{coastal habitats flooded})"
        ],
        "note": "仅陆地冰盖/冰川融化（加上海水热膨胀）会显著抬升全球海平面；漂浮海冰因已排开等质量海水，融化本身几乎不直接改变海平面。"
      },
      {
        "label": "海平面平均变化速率 (Average Rate of Sea-Level Change)",
        "expr": "Rate = (SLfinal − SLinitial) / Δt   (1 m = 1,000 mm)",
        "latex": [
          "\\text{Rate } (\\text{mm/yr}) = \\frac{\\Delta \\text{Sea Level (m)} \\times 1000\\,\\text{mm/m}}{\\Delta t\\,(\\text{yr})}"
        ],
        "note": "APES 计算海平面上升速率时常涉及米（m）到毫米（mm）与千年到年的单位换算，务必用量纲抵消防止小数点错位！"
      }
    ],
    "mechanisms": [
      {
        "title": "三类自然干扰的时间尺度对比 (Periodic vs. Episodic vs. Random)",
        "detail": "周期性干扰（潮汐、四季、米兰科维奇周期）可精准预测，生物多已演化出同步节律；偶发性干扰（ENSO、飓风、干旱）隔数年不规则复现，重塑群落结构；随机性干扰（小行星撞击、特大火山喷发）毫无规律，单次能量即可引发全球降温、酸雨与大灭绝，威力不亚于甚至远超人为干扰（ERT-2.G.1、2.G.2）。"
      },
      {
        "title": "地质气候变迁与海平面震荡 (Glacial Cycles & Coastal Habitat Shift)",
        "detail": "轨道参数、板块构造、太阳辐射或火山气体变化引发地质气候冷暖交替（ERT-2.G.3）→冰期时大量降水冻结为陆地冰盖，海平面下降可达约 120 m，暴露白令陆桥等迁徙通道；间冰期冰川融水回流海洋，海平面上升淹没大片沿海湿地与河口，迫使海岸带生境向内陆后退（ERT-2.G.4、2.G.5）。"
      },
      {
        "title": "自然巨变引发的大片生境更替 (Large-Scale Habitat Transformation)",
        "detail": "大型火山灰覆盖、特大干旱或冰川消退彻底改写区域温湿与土壤条件，使整片森林退化为草原、湖泊干涸成盐碱滩，或使退冰后的冻原演变为北方针叶林（ERT-2.G.5）。"
      },
      {
        "title": "野生动物的短期与长期迁徙策略 (Short-Term & Long-Term Migration)",
        "detail": "面对季节更替或突发野火/干旱，动物进行短期迁徙（如候鸟南北迁飞、驯鹿追逐水草、鹿群逃离火场）；面对持续数十年至数千年的气候变暖或海平面变动，物种则通过跨世代长期迁徙向更高纬度、更高海拔或经陆桥迁往新大陆（ERT-2.G.6）。"
      }
    ],
    "diagram": {
      "type": "apes-natural-disruptions",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "自然干扰三尺度与冰川–海平面–迁徙联动图 (Natural Disruption Timescales & Sea-Level Coupling)",
      "axes": "核心模块布局：Periodic · 周期性 ｜ Episodic · 偶发周期 ｜ Random · 随机突发",
      "steps": [
        "1. 先分三类时间模式：规律等距＝Periodic；反复发生但间隔不固定＝Episodic；完全不可预测＝Random。",
        "2. 读古气候数据表时，盯紧“温度↑ → 陆冰体积↓ → 海平面↑”的同步/反向关系。",
        "3. 区分迁徙尺度：单季往返或应急避险＝短期迁徙；跨世代分布区整体北移/上移＝长期迁徙。"
      ],
      "caption": "自然界本身充满多尺度动态干扰；理解自然基线变化是辨别现代人为加速变暖与生态胁迫的关键前提。"
    },
    "apply": "把握“三类干扰精准归类 + 冰川海平面反向数据解读 + 速率单位换算 + 短/长期迁徙辨析”。",
    "applySteps": [
      "步骤 1（干扰分类）：对照关键词判断——tides/seasons/Milankovitch → Periodic；ENSO/droughts/hurricanes → Episodic；volcanoes/earthquakes/meteorites → Random。",
      "步骤 2（古气候读图 Skill 5.A）：描述数据趋势时，明确说出起止时间点、极值年份及两变量间的正相关（温度与海平面）或负相关（大陆冰川体积与海平面）。",
      "步骤 3（速率换算 Skill 6.C）：算海平面变化速率时注意正负号（从 −120 m 升至 −35 m，变化量 Δ = (−35) − (−120) = +85 m，绝不是 120 + 35！），再乘以 1,000 mm/m 后除以时间差。",
      "步骤 4（生物响应衔接）：若题干追问动物如何应对大片生境变化，同时辨明短期逃离/季节迁徙与跨世代分布区长期迁移（ERT-2.G.6）。"
    ]
  },
  "environmental-science:2.6": {
    "rule": "Populations—never individuals—evolve over generations as natural selection filters preexisting heritable variation; when environmental change outpaces adaptation, individuals must alter behaviors, move, or perish（自然选择筛既存遗传变异，种群跨代演化、个体绝不演化；环境巨变逼个体改行为、迁徙或灭亡）。",
    "formulas": [
      {
        "label": "性状/等位基因频率与百分点变化 (Trait Frequency & Percentage-Point Shift)",
        "expr": "f = (n / N) × 100%;  Δf = fpost − fpre (percentage points)",
        "latex": [
          "f = \\frac{n_{\\text{trait}}}{N_{\\text{total}}} \\times 100\\%",
          "\\Delta f = f_{\\text{post}} - f_{\\text{pre}} \\quad (\\text{percentage points})"
        ],
        "note": "自然选择的定量证据正是“跨世代可遗传性状或等位基因频率的定向偏移”。务必看清分母是“当次调查的总存活个体数（N）”。"
      },
      {
        "label": "种群演化适应速率定性关系 (Adaptive Capacity Scaling)",
        "expr": "Adaptive Rate ∝ (Genetic Diversity × Population Size) / Generation Time",
        "latex": [
          "\\text{Adaptive Rate} \\propto \\frac{\\text{Genetic Diversity} \\times \\text{Population Size}}{\\text{Generation Time}}"
        ],
        "note": "解释为何害虫与细菌数月内即可演化出抗药性，而世代时间长达数十年的大型濒危哺乳动物（如北极熊、海龟）面对快速气候变暖极易面临灭绝风险。"
      }
    ],
    "mechanisms": [
      {
        "title": "自然选择四步因果链 (Four-Step Natural Selection Chain)",
        "detail": "① 随机突变与重组在环境变化“之前”就已产生可遗传差异 → ② 环境压力（干旱、捕食、农药）充当选择筛 → ③ 携带有利等位基因的个体存活率与繁殖输出更高 → ④ 经过若干世代，该有利等位基因与适应性状在种群中的频率显著上升（ERT-2.H.1）。"
      },
      {
        "title": "害虫抗药性与农药跑步机 (Pesticide Resistance Selection)",
        "detail": "持续喷洒杀虫剂杀死绝大多数敏感个体→极少数原先即带抗药等位基因的个体存活并大量繁殖→因昆虫世代时间极短，短短数代后抗药个体占比便跃升至 80% 以上，迫使农民不断加大剂量或更换农药。"
      },
      {
        "title": "环境变化下的个体三选一命运 (Alter Behaviors, Move, or Perish)",
        "detail": "无论环境变化是突发性（火山、野火、热浪）还是渐进性（数十年气候变暖），当变化速度超过基因演化步伐时，个体必须做出即时响应：改变行为（如转为夜行避暑、更换食源）或迁徙（move）到适宜生境；若受地理障碍阻挡或无处可退，则会死亡（perish）并可能导致局地或全球灭绝（ERT-2.H.2）。"
      },
      {
        "title": "世代时间决定气候变暖下的生死分化 (Generation Time & Extinction Risk)",
        "detail": "世代时间短、种群大、遗传多样性高的物种在几十年内能经历上百代自然选择，更易演化出耐热或耐污染适应；反之，世代时间长、繁殖慢、种群孤立的物种（如高山鼠兔、珊瑚、海龟）根本来不及完成遗传适应。"
      }
    ],
    "diagram": {
      "type": "apes-adaptations-evolution",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "自然选择跨代频率漂移与环境巨变响应图 (Natural Selection & Environmental Change Responses)",
      "axes": "核心模块布局：1. Genetic ｜ Variation ｜ 2. Selection ｜ Pressure",
      "steps": [
        "1. 先验变异前置：检查基因变异是否“原本就随机存在于种群中”（切忌选“生物为了适应而主动突变”）。",
        "2. 盯紧主语与时间：遗传适应的主语永远是 Population（种群），时间永远是 Over Generations（跨世代）。",
        "3. 遇快速剧变看三分支：无法及时跨代演化时，个体只能 Alter Behaviors（改行为）、Move（迁徙）或 Perish（死亡）。"
      ],
      "caption": "自然选择筛选的是种群内既有可遗传变异而非创造意愿；当变化快过演化步伐时，行动受限的物种只能走向消亡。"
    },
    "apply": "严防拉马克式误区，用“既有变异 + 差异繁殖 + 跨代频率变化”写活每一道进化题，用“世代时间 + 遗传多样性”评估灭绝风险。",
    "applySteps": [
      "步骤 1（秒杀拉马克陷阱）：凡选项出现“organism needs to adapt so it mutates”“individual evolves during its lifetime”“passes learned traits genetically”，一律直接排除！",
      "步骤 2（数据读关系 Skill 5.B）：面对跨世代抗药性或体色/喙深数据表，明确指出自变量（世代数/选择时间）与因变量（有利性状占比）的定向上升关系，并用差异繁殖成功率解释。",
      "步骤 3（分清三选项 ERT-2.H.2）：若题干描绘山顶、岛屿或水坝围困的物种面对快速变暖，且强调“无法再向上/向外移动”，立即锁定“perish / local extirpation”。",
      "步骤 4（精确算频率变化）：算灾前灾后性状占比时，分清灾前总样本 N₁ 与灾后幸存总样本 N₂，切忌误把灾前总数当灾后分母！"
    ]
  },
  "environmental-science:2.7": {
    "rule": "Primary succession starts without soil (lichens/mosses → slow), secondary starts with intact soil (weeds/grasses → faster); over succession, total biomass rises to a climax maximum while NPP peaks in mid-succession, and keystone species actively structure communities whereas indicator species passively signal environmental quality（无土初生慢、有土次生快；生物量一路涨、NPP 中期达峰；关键种稳结构、指示种报水质气况）。",
    "formulas": [
      {
        "label": "演替期净初级生产力动态方程 (NPP Across Succession)",
        "expr": "NPP = GPP − R;  Mid-Succession → NPP peak,  Climax → High Biomass & High R → NPP plateaus/dips",
        "latex": [
          "\\mathrm{NPP} = \\mathrm{GPP} - R",
          "\\text{Mid-Succession: } \\mathrm{GPP} \\gg R \\Rightarrow \\mathrm{NPP}_{\\max}, \\qquad \\text{Climax: } \\uparrow R \\Rightarrow \\mathrm{NPP} \\text{ plateaus/declines}"
        ],
        "note": "APES 高频压轴考点：顶极老龄林虽然总生物量（total biomass）最高，但庞大的木质树干与根系呼吸消耗（R）剧增，致使净初级生产力（NPP）通常低于快速生长的中期演替林！"
      },
      {
        "label": "初生 vs. 次生演替判别与路径模型 (Primary vs. Secondary Pathway)",
        "expr": "Primary: Bare Rock (No Soil) → Lichens/Mosses → Grasses → Shrubs → Pines → Climax Hardwoods",
        "latex": [
          "\\text{Primary (No Soil): } \\text{Bare Rock} \\xrightarrow{\\text{lichens/mosses}} \\text{Soil} \\rightarrow \\text{Grasses} \\rightarrow \\text{Shrubs} \\rightarrow \\text{Forest}",
          "\\text{Secondary (Soil Intact): } \\text{Disturbed Soil} \\xrightarrow{\\text{weeds/grasses}} \\text{Shrubs} \\rightarrow \\text{Pines} \\rightarrow \\text{Climax Forest}"
        ],
        "note": "判定初生还是次生只看唯一硬标准：干扰后是否存在现成土壤（soil）？火山熔岩/退冰基岩无土→初生；林火/弃耕/飓风/皆伐有土→次生。"
      }
    ],
    "mechanisms": [
      {
        "title": "初生演替的造土起步与物种演化 (Primary Succession & Soil Genesis)",
        "detail": "冰川退缩或熔岩冷却形成无土裸岩→风传播的地衣与苔藓（先锋种）附着并分泌有机酸风化岩石，死后有机质与岩屑混合逐步形成薄层土壤→土壤加厚蓄水后，草本、灌木与耐荫乔木依次接管；同时先驱种群适应隔离新环境，经漫长世代可分化产生新物种（ERT-2.I.1、2.J.1）。"
      },
      {
        "title": "次生演替的快速重建链 (Secondary Succession Recovery)",
        "detail": "森林大火、飓风折木、农田弃耕或森林皆伐清除地表植被，但肥沃表土、土壤微生物与休眠种子库（seed bank）依然留存→跳过长达数百年的岩石风化造土阶段→1–2 年内一年生杂草迅速覆盖，数十年内即发展为灌丛、喜光松林乃至耐荫阔叶顶极林。"
      },
      {
        "title": "生物量、物种丰富度与 NPP 的演替轨迹 (Biomass, Richness & NPP Trajectory)",
        "detail": "演替推进中，植物群落垂直分层（草本→灌木→林冠）创造更多生态位，物种丰富度持续提升并维持高位；木质茎干累积使总生物量一路攀升并在顶极群落达到最大；而 NPP 在中青年快生林达峰，步入成熟顶极林后因庞大生物量呼吸消耗（R）上升而趋于平稳或略微回落（ERT-2.J.2）。"
      },
      {
        "title": "关键种 vs. 指示种的功能界线 (Keystone vs. Indicator Species)",
        "detail": "关键种通过顶级捕食营养级联（海獭吃海胆护海藻林、灰狼控麋鹿护河岸柳林）或生态工程（河狸筑坝造湿地）主动维系群落结构，移除后生态系统会剧烈塌缩（ERT-2.I.2）；指示种则凭自身对污染、pH、溶解 O₂ 或 SO₂ 的高敏感性被动反映环境质量（如两栖动物皮透水、地衣畏 SO₂、蜉蝣幼虫喜高氧清水，ERT-2.I.3）。"
      }
    ],
    "diagram": {
      "type": "apes-ecological-succession",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "初生与次生演替双轨进程及生物量/丰富度/NPP 曲线 (Primary vs. Secondary Succession & Ecosystem Trends)",
      "steps": [
        "1. 看起点有无土壤：无土裸岩（火山熔岩/退冰岩石）＝初生演替；留有土壤与种子库（林火/弃耕/皆伐）＝次生演替。",
        "2. 认先锋物种：初生先锋＝地衣与苔藓（lichens & mosses）；次生先锋＝一年生杂草与禾草（annual weeds & grasses）。",
        "3. 盯三条指标曲线：Total Biomass 一路涨到顶极最高；Species Richness 上升并保持高位；NPP 中期达峰、顶极林因呼吸 R 增大而持平或小幅下降。"
      ],
      "caption": "有土与否决定演替起跑线和耗时；顶极林“总生物量最高但 NPP 未必最高”是 APES 读表压轴高频考点。"
    },
    "apply": "紧握“土壤判初/次生、表读 NPP vs. 生物量分化、因果区分关键种与指示种”三大核心套路。",
    "applySteps": [
      "步骤 1（一秒判初/次生）：通读题干找 soil 线索——volcanic lava / retreating glacier / bare granite → Primary Succession；wildfire / abandoned farm / clear-cut / hurricane → Secondary Succession。",
      "步骤 2（解 NPP 与生物量表 Skill 5.C）：看到成熟林阶段总生物量翻倍而 NPP 却下降时，立即调用 NPP = GPP − R，准确指出“成熟林木质生物量庞大导致总细胞呼吸 R 显著增加”。",
      "步骤 3（关键种 vs. 指示种辨析）：问“拿走它整个食物网/群落结构会不会大乱？”——会则是 Keystone Species；问“看到它出现或消失能诊断水质/空气/重金属好坏？”——是则是 Indicator Species。",
      "步骤 4（FRQ 完整表述）：说明次生演替为何更快时，必须点明“soil, organic matter, and dormant seed banks are already present, bypassing the slow rock-weathering stage”，不要只笼统写“it recovers faster”。"
    ]
  },
  "environmental-science:3.1": {
    "rule": "Stable, constant environments reward specialist efficiency; rapidly changing or disturbed environments reward generalist adaptability（环境恒定偏爱狭适种的高效专精，环境剧变偏爱广适种的宽生态位适应力）。",
    "formulas": [
      {
        "label": "生态位宽度与环境变化耐受判据 · Niche Breadth vs. Environmental Shift",
        "expr": "B_generalist >> B_specialist; Survival requires X_env inside [X_min, X_max]",
        "latex": [
          "B_{\\text{generalist}} \\gg B_{\\text{specialist}}",
          "X_{\\min} \\le X_{\\text{env}}(t) \\le X_{\\max} \\implies \\text{Population Persistence}"
        ],
        "note": "当环境因子（如气温、盐度或单一寄主植物覆盖度）发生剧烈波动超出耐受上下限区间时，耐受带极窄的狭适物种会迅速跌入生理胁迫区甚至致死区。"
      },
      {
        "label": "生境/种群变化百分比 · Percent Habitat or Population Change",
        "expr": "% Change = ((Final - Initial) / Initial) * 100%",
        "latex": [
          "\\%\\ \\text{Change} = \\frac{V_{\\text{final}} - V_{\\text{initial}}}{V_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "APES FRQ 3 高频计算：衡量生境萎缩对狭适物种数量冲击时，分母永远是初始值（Initial），务必写出完整算式与百分号单位。"
      }
    ],
    "mechanisms": [
      {
        "title": "恒定生境中的狭适种优势（Constant-Habitat Specialization）",
        "detail": "在长期稳定的生态系统（如热带雨林冠层、成熟珊瑚礁）中，狭适物种通过特化的形态或消化酶（如考拉解毒桉树叶中的单宁与萜类）高效获取竞争者无法利用的独占资源，显著降低种间竞争压力。"
      },
      {
        "title": "环境剧变下的广适种扩张（Disturbance-Driven Generalist Expansion）",
        "detail": "当野火、砍伐、城市化或气候变暖破坏原有植被与微气候时，单一食物来源或窄温区消失导致狭适物种种群骤降；广适物种迅速切换食谱与栖息地（甚至利用人类垃圾与农田边缘），实现种群扩张。"
      },
      {
        "title": "狭适物种的保护生物学意义（ESA Conservation Link）",
        "detail": "因为狭适物种无法轻易迁移或替换食物，《濒危物种法》（Endangered Species Act, ESA）保护名单中绝大部分物种属于狭适种，保护策略必须精准锁定其关键生境（critical habitat）与专属食物链。"
      }
    ],
    "diagram": {
      "type": "apes-generalist-specialist",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "广适物种与狭适物种生态位耐受曲线对比（Generalist vs. Specialist Niche Curves）",
      "axes": "核心模块布局：Generalist Species · 广适物种 ｜ Specialist Species · 狭适物种",
      "steps": [
        "1. 读宽度：曲线跨度窄而尖耸的是狭适物种（Specialist），在极小区间内峰高、效率极强。",
        "2. 读广度：曲线跨度宽而平缓的是广适物种（Generalist），在宽广环境区间内都能存活繁殖。",
        "3. 判环境变动：若横轴环境条件沿气候变暖或干扰向右偏移，窄曲线物种迅速滑出耐受区而濒危，宽曲线物种仍位于可存活区间内。"
      ],
      "caption": "狭适物种在恒定峰值区竞争效率胜过广适物种，但广适物种凭借宽耐受带在动荡或碎片化生境中更具韧性。"
    },
    "apply": "先判生境状态（恒定 vs. 变动），再对应物种生态位宽度（窄 vs. 宽），并用具体食性/耐受因子机制落地得分。",
    "applySteps": [
      "步骤 1（定性生境状态）：审题锁定关键词——出现 undisturbed/constant/stable 时优先考虑 Specialist 优势；出现 wildfire/urbanization/fragmentation/climate shift 时优先考虑 Generalist 优势。",
      "步骤 2（对比生态位指标）：面对数据表题（Skill 5.C），比较各物种的食物种类数、栖息地类型数、温度/盐度耐受区间宽度，数值最窄者为最易受环境突变冲击的狭适种。",
      "步骤 3（FRQ 2 问题与对策规范）：切忌笼统写“causes harm to the environment”或“bad for animals”，必须指明“loss of its sole food source (e.g., bamboo/eucalyptus) or narrow thermal microhabitat reduces survival and reproduction”，并提出针对性生境廊道或 ESA 关键生境保护方案。",
      "步骤 4（FRQ 1 实验设计要点）：若需设计实验验证两物种耐温性差异，明确自变量（temperature treatment）、因变量（survival rate or growth rate）、对照组（optimal baseline temperature）及控制变量（food availability, humidity, initial cohort size）。"
    ]
  },
  "environmental-science:3.2": {
    "rule": "K-selected = slow, few, high care, near K, vulnerable to invasives; r-selected = fast, many, low care, high biotic potential, typical invasives（K 选择重质近承载力、易受入侵冲击；r 选择重量高潜能、多为入侵先锋）。",
    "formulas": [
      {
        "label": "生物潜能下的指数增长模型 · Exponential Growth at Biotic Potential",
        "expr": "dN/dt = r_max * N",
        "latex": [
          "\\frac{dN}{dt} = r_{\\max} N \\quad (\\text{ideal unlimited conditions})"
        ],
        "note": "最大内禀增长率（r max）即生物潜能（biotic potential）。r 选择物种通常具有远高于 K 选择物种的最大内禀增长率，因此在资源充足或生境刚受干扰时种群增速极快。"
      },
      {
        "label": "繁殖能量分配权衡 · Reproductive Energy Allocation Trade-Off",
        "expr": "E_total = n_offspring * E_per_offspring",
        "latex": [
          "E_{\\text{total}} = n_{\\text{offspring}} \\times E_{\\text{per offspring}}"
        ],
        "note": "总繁殖能量有限：r 选择将能量分散至极大数量后代（n 大、单胎投入 E 小），K 选择将能量集中于极少数后代（n 小、单胎投入 E 与抚育期大）。"
      }
    ],
    "mechanisms": [
      {
        "title": "能量权衡与生活史分化（Life-History Energy Trade-Off）",
        "detail": "亲代在固定能量预算下无法同时做到“极多后代”与“长期精细抚育”：K 选择物种以延迟性成熟和极少胎数换取极高的幼体存活率与成体竞争力；r 选择物种则以早熟和高产卵量赌少数幸运个体在新空位中存活。"
      },
      {
        "title": "外来入侵种为何多为 r 选择（Why Invasives Are Typically r-Selected）",
        "detail": "依据 CED ERT-3.B.5，多数入侵种具备高生物潜能、早熟与广适特征，引入缺乏天敌的新生态系统后迅速暴发；而本土 K 选择物种繁殖周期长、每代后代少，一旦遭遇入侵种抢夺资源或捕食幼体，种群极难在短期内恢复。"
      },
      {
        "title": "连续谱与策略可塑性（r–K Continuum & Plasticity）",
        "detail": "自然界并非非黑即白：海龟与橡树寿命长达数十年且一生多次繁殖（偏 K 特征），但每次产卵百余枚或结籽数千粒且零亲代抚育（偏 r 特征），体现了 CED ERT-3.B.4 强调的连续谱规律。"
      }
    ],
    "diagram": {
      "type": "apes-k-vs-r-selected",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "r 选择与 K 选择物种生活史连续谱对比（r-Selected vs. K-Selected Continuum）",
      "axes": "核心模块布局：K-Selected Species (e.g., Elephants, Whales) ｜ r-Selected Species (e.g., Mice, Insects, ｜ Weeds)",
      "steps": [
        "1. 看左侧（r 选择）：体型小、早熟、多产、低抚育、短寿命、低竞争环境、高生物潜能（多为先锋种与入侵种）。",
        "2. 看右侧（K 选择）：体型大、晚熟、少产、高抚育、长寿命、多次繁殖、高竞争稳定环境（接近 K 值，受入侵/过度捕捞威胁最大）。",
        "3. 看中间带（连续谱）：如海龟、红杉树等兼具长寿命与高产无抚育特征，避免机械二分。"
      ],
      "caption": "K 选择物种的高投入慢繁殖特性使其在稳定高竞争生境中占优，但也令其在面对 r 选择入侵物种或过度开发时恢复极慢。"
    },
    "apply": "先用 6 项生活史表格特征精准归类 r/K，再将策略差异链接到生物潜能、入侵种威胁与濒危恢复速率。",
    "applySteps": [
      "步骤 1（数据表快速判别 Skill 5.A）：对比性成熟年龄、每次产仔数、抚育时长和寿命四项指标——早熟多产短命无抚育 = r 选择；晚熟少产长命强抚育 = K 选择。",
      "步骤 2（明确区分竞争强度）：CED 明确指出 K 选择物种栖息地资源竞争通常较高（靠近 K 值），而 r 选择物种栖息地竞争通常较低（干扰后空位）。",
      "步骤 3（链接入侵种与保护议题 FRQ 2）：解释为何 K 选择物种更易受外来入侵种或过度捕猎打击时，务必写清完整因果链：“slow maturation + few offspring per reproductive event → low biotic potential → population cannot rebound quickly after elevated mortality”。",
      "步骤 4（警惕连续谱例外）：遇到海龟、鲸鲨、大型乔木等混合特征物种时，直接援引 ERT-3.B.4 说明其位于 r–K 连续谱中间而非纯粹单一类型。"
    ]
  },
  "environmental-science:3.3": {
    "rule": "Log y-axis makes Type II a straight line (constant mortality RATE, not constant count); K-selected tracks Type I or II, while r-selected tracks Type III（纵轴对数使 II 型呈直线代表死亡率恒定；K 选择多属 I/II 型，r 选择属 III 型）。",
    "formulas": [
      {
        "label": "同龄群存活率与对数纵坐标 · Cohort Survivorship & Semilog Scale",
        "expr": "l_x = N_x / N_0; y = log10(N_x)",
        "latex": [
          "l_x = \\frac{N_x}{N_0}, \\qquad y = \\log_{10}(N_x)"
        ],
        "note": "N₀ 为出生时的初始同龄群个体数（常标准化为 1,000），Nₓ 为存活至相对年龄 x 的个体数。纵轴取对数后，每隔一格代表存活数相差 10 倍（1,000 → 100 → 10 → 1）。"
      },
      {
        "label": "分年龄死亡率（验证 II 型直线） · Age-Specific Mortality Rate",
        "expr": "q_x = ((N_x - N_{x+1}) / N_x) * 100%",
        "latex": [
          "q_x = \\frac{N_x - N_{x+1}}{N_x} \\times 100\\%"
        ],
        "note": "当每个年龄段的死亡比例 qₓ 恒定（如每段均死亡 50%：1,600 → 800 → 400 → 200 → 100）时，对数存活曲线严格呈现一条斜率恒定的直线（Type II）。"
      }
    ],
    "mechanisms": [
      {
        "title": "I 型曲线：高亲代抚育屏蔽早期风险（Type I Late-Loss Mechanism）",
        "detail": "K 选择物种对极少数幼仔提供漫长哺育、庇护与学习期，使幼年期存活率极高；直到个体步入老年出现生理衰老与器官退化时，死亡率才急剧攀升，曲线末端陡降。"
      },
      {
        "title": "II 型曲线：与年龄无关的恒定死亡概率（Type II Constant-Rate Mechanism）",
        "detail": "松鼠、鸣禽或小型蜥蜴在各年龄段面临的捕食、意外与疾病风险大致相等——每一阶段死掉的“比例”不变（如每年损失 40%），因此在对数坐标系上绘制出笔直向下的对角线。"
      },
      {
        "title": "III 型曲线：幼体瓶颈与成体护盾（Type III Early-Loss Mechanism）",
        "detail": "牡蛎、青蛙、多数鱼类与乔木一次释放成千上万配子或种子且零抚育，绝大多数幼体在初期因捕食、干旱或未找到基质而死亡；极少数成功长大并长出厚壳/高大树干的成体死亡率反而极低，曲线后半段趋于平缓。"
      }
    ],
    "diagram": {
      "type": "apes-survivorship-curves",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "三类存活曲线对数模型（Type I, II, and III Survivorship Curves）",
      "axes": "横轴：相对最大寿命百分比（0%–100% of Maximum Lifespan）；纵轴：每千名同龄群存活个体数（对数刻度 1,000 → 100 → 10 → 1）",
      "steps": [
        "1. 确认双轴刻度：先检查纵轴是否为对数刻度（1, 10, 100, 1,000），横轴是否为相对寿命（%），从而允许不同寿命物种同图比较。",
        "2. 辨认三条曲线：上方外凸为 I 型（K 选择，晚死）；中间直线为 II 型（恒定死亡率，如鸣禽/松鼠）；下方内凹为 III 型（r 选择，早死）。",
        "3. 反推生活史特征：从曲线弯曲方向直接推断亲代抚育投入、产仔数与恢复能力。"
      ],
      "caption": "对数纵轴上的斜率绝对值即瞬时死亡率：I 型前期平后期陡，II 型全程斜率恒定，III 型前期骤降后期平缓。"
    },
    "apply": "先验对数纵轴与相对寿命横轴，再用“斜率 = 死亡率”秒判曲线类型并挂钩 r/K 策略。",
    "applySteps": [
      "步骤 1（读图核对对数轴 Skill 2.A/5.C）：看到 Type II 直线时，立刻默念“恒定死亡比例（constant mortality rate），不是恒定死亡人数（not constant number dying）”！",
      "步骤 2（处理生命表数据）：计算相邻年龄区间的死亡百分比 qₓ——前期极低后期飙升为 Type I；各段比例几乎相等为 Type II；首段暴跌超 80%–99% 随后趋稳为 Type III。",
      "步骤 3（建立 r/K 映射）：依据 CED ERT-3.C.2，K 选择物种通常呈现 Type I 或 Type II，r 选择物种通常呈现 Type III。",
      "步骤 4（FRQ 1 追踪设计）：设计构建野外种群存活曲线的研究方法时，必须明确追踪同一时期出生的“cohort（同龄群）”而非单次横断面随机抽样，记录从出生至最后一名成员死亡的存活个体数。"
    ]
  },
  "environmental-science:3.4": {
    "rule": "Overshoot (N > K) → Resource depletion & habitat degradation → Dieback via famine, disease, or conflict, often lowering future K（种群过冲耗竭资源，诱发饥荒、疫病与冲突导致崩溃，严重时还会压低此后新的环境承载力）。",
    "formulas": [
      {
        "label": "逻辑斯谛增长与过冲负增长判定 · Logistic Rate Sign at Overshoot",
        "expr": "dN/dt = r_max * N * (1 - N/K)",
        "latex": [
          "\\frac{dN}{dt} = r_{\\max} N \\left(1 - \\frac{N}{K}\\right)",
          "N > K \\implies 1 - \\frac{N}{K} < 0 \\implies \\frac{dN}{dt} < 0\\ (\\text{Dieback})"
        ],
        "note": "当种群数量 N 超过环境承载力 K 时，括号项 (1 - N/K) 变为负值，净增长率转负，种群发生过冲后的回落或崩溃。"
      },
      {
        "label": "崩溃跌幅百分比 · Percent Population Decline (Dieback)",
        "expr": "% Decline = ((N_peak - N_post) / N_peak) * 100%",
        "latex": [
          "\\%\\ \\text{Change} = \\frac{N_{\\text{post}} - N_{\\text{peak}}}{N_{\\text{peak}}} \\times 100\\%"
        ],
        "note": "APES FRQ 3 计算种群崩溃幅度时，务必以“过冲峰值（peak）”作为分母，并清晰标注负号或写明“X% decrease”。"
      }
    ],
    "mechanisms": [
      {
        "title": "繁殖滞后与过冲触发（Time Lag → Overshoot）",
        "detail": "当食物充沛且缺少顶级捕食者（如圣马修岛驯鹿案例）时，个体在资源接近耗尽前仍持续受孕产仔；待新一波幼体断奶觅食时，种群总数已大幅突破承载力 K。"
      },
      {
        "title": "资源枯竭诱发三重崩溃驱动力（Famine, Disease, Conflict）",
        "detail": "依据 CED ERT-3.E.1，过冲迅速耗尽食物与清洁水源：个体营养不良引发饥荒（famine），高密度拥挤与免疫力下降加速传染病传播（disease），争夺残余领地与资源引发种内冲突（conflict），共同触发惨烈崩溃。"
      },
      {
        "title": "不可逆生境退化压低新 K 值（Habitat Degradation Lowers K）",
        "detail": "若过度啃食摧毁了生长极慢的地衣、多年生草根或导致表土水土流失，生态系统恢复力受损，崩溃后该地所能维持的新环境承载力 K₂ 将显著低于原先的 K₁。"
      }
    ],
    "diagram": {
      "type": "apes-carrying-capacity",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "环境承载力、过冲与崩溃动态模型（Carrying Capacity, Overshoot & Dieback）",
      "axes": "横轴：时间（Time）；纵轴：种群规模 N（Population Size），配水平虚线标识环境承载力 K",
      "steps": [
        "1. 识别虚线 K：水平虚线标示生态系统可持续供养的上限（Carrying Capacity）。",
        "2. 定位过冲峰（Overshoot）：曲线越过虚线 K 形成的尖峰，源于繁殖滞后或缺乏天敌。",
        "3. 追踪崩溃谷（Dieback）与后续震荡：峰值后曲线陡降至 K 以下，体现饥荒/疫病/冲突引发的崩溃；若生境退化，新的稳定虚线 K₂ 会下移。"
      ],
      "caption": "K 值并非一成不变的铁律天花板：剧烈过冲造成的过度啃食与土壤退化往往使生态系统的新承载力长期下移。"
    },
    "apply": "紧扣“越过 K → 资源耗竭 → 饥荒/疫病/冲突 → 崩溃（及新 K 下移）”因果链，结合峰值分母精准算跌幅。",
    "applySteps": [
      "步骤 1（读图定阶段 Skill 5.E）：若种群先呈 J 形猛涨再陡崖式下跌，立即锁定“Overshoot + Dieback”经典模板（如 St. Matthew Island reindeer 或 Kaibab deer 案例）。",
      "步骤 2（FRQ 必背三词得分点）：描述过冲后果时，绝不只写“populations go down”或“bad for ecosystem”，必须写出 CED 原词——resource depletion（资源枯竭）导致 famine（饥荒）、disease（疫病）和/或 conflict（冲突），进而引起 severe/catastrophic dieback。",
      "步骤 3（FRQ 3 跌幅计算规范）：先写公式 % Change = [(Final − Initial) / Initial] × 100%，代入峰值作 Initial、崩后值作 Final，保留完整步骤与百分号单位。",
      "步骤 4（评估野生动物管理方案 Skill 7.C）：分析“捕杀捕食者保护鹿群”或“人工投喂”等措施的意外后果——人为移除天敌往往诱发草食动物过冲与森林更新失败。"
    ]
  },
  "environmental-science:3.5": {
    "rule": "Resources are finite: abundance accelerates growth, while resource shrinkage drives unequal distribution → higher mortality & lower fecundity → growth declines to or below K（资源永远有限：充裕则加速增长，萎缩则因分配不均诱发高死亡与低繁殖力，使种群回落至 K 或以下）。",
    "formulas": [
      {
        "label": "逻辑斯谛增长速率公式 · Logistic Growth Rate",
        "expr": "dN/dt = r_max * N * (1 - N/K)",
        "latex": [
          "\\frac{dN}{dt} = r_{\\max} N \\left(1 - \\frac{N}{K}\\right)"
        ],
        "note": "当 N 远小于 K 时近似指数增长；当 N = K/2 时 dN/dt 达到最大净增速率（最大可持续产量 MSY 理论拐点）；当 N = K 时 dN/dt = 0。"
      },
      {
        "label": "离散复利式指数增长 · Discrete Exponential Growth",
        "expr": "N_t = N_0 * (1 + r)^t",
        "latex": [
          "N_t = N_0 (1 + r)^t"
        ],
        "note": "资源充裕、按固定周期增长率 r（小数形式，如 20% = 0.20）复利增长 t 个周期后的种群数量。切勿错算成线性累加 N₀(1 + rt)！"
      },
      {
        "label": "种群净变动方程 · Net Population Change Equation",
        "expr": "Delta N = (Births + Immigration) - (Deaths + Emigration)",
        "latex": [
          "\\Delta N = (B + I) - (D + E)"
        ],
        "note": "封闭种群（无迁入迁出）中净变动仅由出生率与死亡率差值决定；资源库萎缩时 B 降（fecundity 下降）且 D 升（mortality 上升）。"
      }
    ],
    "mechanisms": [
      {
        "title": "资源丰沛期的加速增长（Resource Abundance → Acceleration）",
        "detail": "当种群迁入新生境或经历干扰后资源与空间极为充沛时，个体营养良好、早熟高产且死亡率低，种群进入接近指数规律的加速扩张阶段（CED ERT-3.F.3）。"
      },
      {
        "title": "资源萎缩与不平等分配效应（Shrinking Base → Unequal Distribution）",
        "detail": "依据 CED ERT-3.F.4，由于总资源库在所有时间尺度上都是有限的，当资源减少时，优势个体垄断核心领地与优质食物，导致弱势个体营养不良、繁殖力下降（decreased fecundity）与死亡率上升（increased mortality），净增长率跌回乃至低于 K。"
      },
      {
        "title": "密度制约负反馈稳定机制（Density-Dependent Negative Feedback）",
        "detail": "密度越高，种内竞争越激烈、传染病接触传播越迅速、捕食者捕获效率越高，这些密度制约因子构成负反馈回路，自动抑制无节制增长并使种群围绕 K 值动态调节。"
      }
    ],
    "diagram": {
      "type": "apes-pop-growth-factors",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "密度制约与非密度制约限制因子对比模型（Density-Dependent vs. Density-Independent Factors）",
      "axes": "左栏：密度制约因子（食物/水源竞争、传染病、捕食 → 随种群密度升高而加剧）；右栏：非密度制约因子（飓风、山火、干旱、寒潮 → 按比例杀伤，与密度无关）；底栏：生物潜能与环境阻力共同决定承载力 K",
      "steps": [
        "1. 先问“种群越拥挤，死亡率/抑制率会显著升高吗？”——会（如疫病传播、抢夺食物领地、捕食者聚集）即为左栏 Density-Dependent（多为生物因子 Biotic）。",
        "2. 若灾害来临不论种群稠密还是稀疏都无差别冲击（如飓风、森林大火、火山喷发、极端霜冻），即为右栏 Density-Independent（多为非生物因子 Abiotic）。",
        "3. 关联逻辑斯谛增长与 MSY：正是密度制约因子构成的环境阻力把指数增长压弯向承载力 K；种群在 N = K/2 处净增长率最快（MSY = rK/4）。"
      ],
      "caption": "所有自然种群在资源充裕初期可短暂呈 J 形增长，但有限资源与密度制约因子最终迫使其弯折为 S 形或发生过冲回落。"
    },
    "apply": "数学题先定模型（指数复利 vs. 逻辑斯谛），再代入带单位的完整算式；机制题紧扣“资源萎缩 → 分配不均 → 繁殖降 + 死亡升”。",
    "applySteps": [
      "步骤 1（FRQ 3 算式先行 Skill 6.B）：无论计算逻辑斯谛速率 dN/dt 还是复利增长 Nₜ，务必先写出符号公式与完整代入算式（带 individuals/yr 等单位），即便最后一步按错计算器也能拿到 setup 分！",
      "步骤 2（识别指数 vs. 线性陷阱）：题干说“grows by 20% each month”时必须乘以 (1.20)ᵗ，绝不能把首月增量直接乘以月数相加。",
      "步骤 3（巧判密度制约与非制约 Skill 5.B）：看数据表中死亡率是否随种群密度（individuals/km²）升高而显著爬升——显著正相关即密度制约（疾病/饥饿），不同密度下死亡百分比几乎恒定即非密度制约（飓风/火山灰）。",
      "步骤 4（紧扣 CED ERT-3.F.4 得分关键词）：分析资源萎缩后果时，明确点出“unequal distribution of resources（资源分配不均）”、“decreased fecundity（繁殖力下降）”与“increased mortality（死亡率上升）”。"
    ]
  },
  "environmental-science:3.6": {
    "rule": "Wide 0–14 base = rapid growth & strong momentum; columnar sides = stable/zero growth; narrow base with wide 40–65 middle/top = aging & declining（底宽速增伴惯性，柱状等宽趋稳定，底窄顶胖老龄缩）。",
    "formulas": [
      {
        "label": "人口总抚养比 · Total Dependency Ratio",
        "expr": "Dependency Ratio = ((P_{0-14} + P_{65+}) / P_{15-64}) * 100",
        "latex": [
          "\\text{Dependency Ratio} = \\frac{P_{0\\text{–}14} + P_{65+}}{P_{15\\text{–}64}} \\times 100"
        ],
        "note": "分子为少儿与老年非劳动适龄群体，分母为 15–64 岁劳动适龄群体；结果表示每 100 名劳动年龄人口需要抚养的少儿与老人总数。"
      },
      {
        "label": "育龄前人口占比 · Pre-Reproductive Cohort Share",
        "expr": "% Pre-Repro = (P_{0-14} / P_total) * 100%",
        "latex": [
          "\\%\\ \\text{Pre-Repro} = \\frac{P_{0\\text{–}14}}{P_{\\text{total}}} \\times 100\\%"
        ],
        "note": "若 0–14 岁人口占比超过 35%–45%（如撒哈拉以南非洲多国），表明极宽金字塔底与强劲人口增长惯性；若低于 15%（如日本、韩国），表明严重少子化与人口萎缩风险。"
      }
    ],
    "mechanisms": [
      {
        "title": "宽底座与人口惯性传导（Wide Base → Population Momentum）",
        "detail": "当一个国家 0–14 岁儿童占比极高时，即便政府立刻推广计划生育将 TFR 压低至 2.1，这批庞大儿童将在未来 15–30 年集中涌入 15–44 岁育龄期，导致总出生人数仍远高于老年死亡人数，总人口继续膨胀数十年。"
      },
      {
        "title": "金字塔形态与社会经济挑战分化（Youth Bulge vs. Aging Burden）",
        "detail": "宽底座发展中国家面临学校学位、儿童医疗、清洁饮水、耕地扩张与未来就业岗位短缺的巨大压力；窄底座发达国家则面临劳动力萎缩、税基缩小、养老金与老年医疗支出飙升的结构性危机。"
      },
      {
        "title": "历史事件在金字塔上的“年轮印记”（Historical Cohort Scars）",
        "detail": "战争、饥荒或独生子女政策会在特定年龄段留下明显凹槽（notch），而战后生育高峰（baby boom）则形成随时间向上平移的膨大波峰，可用以反推国家过去数十年的重大社会变革。"
      }
    ],
    "diagram": {
      "type": "apes-age-structure",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "四种人口年龄结构形态对比（Rapid, Slow, Stable & Declining Pyramids）",
      "axes": "核心模块布局：Rapid Growth · 快速增长 ｜ Slow / Stable · 稳定型 ｜ Declining · 负增长/老龄化",
      "steps": [
        "1. 先扫最底层（0–14 岁）：底层显著宽于中层（正三角形）= 快速增长；底层略宽 = 缓慢增长。",
        "2. 再看中下层斜率：0–44 岁几乎垂直等宽（柱状/房屋形）= 稳定/零增长。",
        "3. 最后查是否“底窄腰粗”：0–14 岁明显窄于 40–65 岁群体（倒锥/纺锤形）= 人口老龄化与负增长，预示劳动力与养老压力。"
      ],
      "caption": "解读人口金字塔的核心在于比较 0–14 岁育龄前底座与 15–44 岁育龄主体的相对宽度，而非只看顶部极高龄人数。"
    },
    "apply": "先辨金字塔几何轮廓（正三角/柱状/倒锥），再精准对接增长率预测、人口惯性与社会政策挑战。",
    "applySteps": [
      "步骤 1（读图定型 Skill 5.C）：拿到年龄金字塔后 3 秒定型——Wide Base（如 Country X）→ Rapid Growth；Narrow Base + Wide 40–65（如 Country Y）→ Aging / Slow or Negative Growth。",
      "步骤 2（严防人口惯性盲区）：遇到“某快速增长国今年起把 TFR 降至 2.1，未来 20 年总人口如何变？”直接答“仍持续增长（continues to increase）”，并用“massive pre-reproductive 0–14 cohort entering childbearing years”拿满分。",
      "步骤 3（关联社会经济与环境问题 FRQ 2）：宽底国配“school/healthcare/job demand + deforestation/resource pressure”；窄底老龄国配“shrinking workforce/tax base + rising pension & eldercare costs + pro-natalist policies”。",
      "步骤 4（精确核对百分比计算 Skill 6.C）：若题目给出某年龄段百分比和总人口，计算具体人数或抚养比时务必把百分数转为小数并写清人口单位（millions）。"
    ]
  },
  "environmental-science:3.7": {
    "rule": "Empowering female education, delaying first birth, and expanding family planning & maternal healthcare lower both IMR and TFR toward replacement level (~2.1)（提升女性教育、推迟初育、普及计划生育与孕产妇医疗营养，可同步压低婴儿死亡率与总和生育率并趋近更替水平 2.1）。",
    "formulas": [
      {
        "label": "更替水平与人口稳态判据 · Replacement-Level Fertility Benchmark",
        "expr": "TFR approx 2.1 (developed nations) -> relatively stable population",
        "latex": [
          "\\text{TFR} \\approx 2.1 \\;(\\text{developed}) \\implies \\text{Long-Term Stability (zero net migration)}"
        ],
        "note": "为何不是恰好 2.0？因为需额外多出约 0.1 以补偿部分婴幼儿在达到育龄前意外夭折（以及出生性别比略偏向男婴）；在婴儿死亡率高的发展中国家，更替水平需达 2.5–3.3 以上。"
      },
      {
        "label": "婴儿死亡率计算公式 · Infant Mortality Rate (IMR)",
        "expr": "IMR = (Infant Deaths under age 1 / Total Live Births) * 1,000",
        "latex": [
          "\\text{IMR} = \\frac{\\text{Infant Deaths } (< 1\\text{ yr})}{\\text{Total Live Births}} \\times 1{,}000"
        ],
        "note": "务必牢记 IMR 的基准单位是“每 1,000 名活产婴儿（per 1,000 live births）”，不要错乘 100 或 100,000！"
      }
    ],
    "mechanisms": [
      {
        "title": "女性教育压低 TFR 的三重路径（Female Education → Lower TFR）",
        "detail": "女性接受中学及高等教育是全球降低 TFR 最强有力的单一因素：① 延长求学推迟初婚与初育年龄；② 提升就业机会与经济独立性（提高生育机会成本）；③ 增强健康素养与避孕/计划生育自主决策能力。"
      },
      {
        "title": "孕产妇医疗营养 → 低 IMR → 低 TFR 反馈链（Healthcare/Nutrition → Lower IMR → Lower TFR）",
        "detail": "依据 CED EIN-1.B.3，良好的产前检查、安全分娩、疫苗与孕产妇营养直接压低婴儿死亡率（IMR）；当父母确信绝大多数孩子都能健康成年时，便不再需要通过多生来“对冲夭折风险”，TFR 随之回落。"
      },
      {
        "title": "政府政策对 TFR 的双向调控（Government Acts & Policies）",
        "detail": "人口过快增长国可通过女孩教育奖学金、免费避孕药具与延迟法定婚龄降低 TFR；而老龄化少子国（如法国、日本）则通过带薪产假、托育补贴与税收减免尝试提振 TFR。"
      }
    ],
    "diagram": {
      "type": "apes-total-fertility-rate",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "女性教育、计划生育与婴儿死亡率对 TFR 的影响模型（Drivers of Total Fertility Rate）",
      "axes": "核心模块布局：Key Fertility Metrics · 生育核心指标 ｜ Top Drivers Lowering TFR (FRQ ★) ｜ APES FRQ Writing Rule · 人口政策得分要点",
      "steps": [
        "1. 读负相关趋势：随着女性受教育程度与避孕可及性升高，TFR 曲线呈显著单调下降趋势。",
        "2. 找更替水平线：虚线 TFR ≈ 2.1 为发达国家人口长期稳态线（低于此线在无净迁入下将走向收缩）。",
        "3. 联动 IMR 机制：同步关注孕产妇营养与医疗改善如何先压低 IMR，进而消除家庭“保险性多生”动机。"
      ],
      "caption": "女性受教育机会增加、初育年龄推迟与自愿计划生育普及，是推动高生育率国家实现平稳人口转型的核心抓手。"
    },
    "apply": "先抓数据表中的负相关变量（教育/避孕 ↑ → TFR ↓），再精准写出“2.1 原因”与“孕产妇医疗/营养降 IMR”标准术语。",
    "applySteps": [
      "步骤 1（数据趋势判读 Skill 5.A）：对比多国统计表时，重点检验“Female Education ↑ & Contraceptive Access ↑ ⇔ TFR ↓”以及“Healthcare/Nutrition ↑ ⇔ IMR ↓”两条核心规律。",
      "步骤 2（牢记 2.1 的标准解释）：若问为何更替水平略高于 2.0，答清“must replace both parents PLUS compensate for infants/children who die before reaching reproductive age”。",
      "步骤 3（FRQ 2 提出可持续降育方案 Skill 7.F）：永远优先推荐自愿、赋权型措施（expanding female secondary education, voluntary family planning, prenatal healthcare），并阐述其多重生态与社会优势（lower TFR, lower IMR, higher GDP per capita），避免仅依赖强制性禁令。",
      "步骤 4（FRQ 3 算清 IMR 与变化率 Skill 6.C）：用“婴儿死亡数 ÷ 活产总数 × 1,000”先算出各年 IMR，再套用 % Change = [(Final − Initial) / Initial] × 100% 求降幅，全程带单位。"
    ]
  },
  "environmental-science:3.8": {
    "rule": "Divide (CBR − CDR) by 10 to get percentage RNI, then divide 70 by that PERCENTAGE (never a decimal) to find doubling time（出生减死亡除以 10 得百分率 RNI，再以 70 除以百分数值本身即得倍增年数，切忌转小数）。",
    "formulas": [
      {
        "label": "自然增长率（不含迁移 / 全球通用） · Rate of Natural Increase (RNI)",
        "expr": "RNI (%) = (CBR - CDR) / 10",
        "latex": [
          "\\text{RNI}\\% = \\frac{\\text{CBR} - \\text{CDR}}{10}"
        ],
        "note": "因为 CBR 与 CDR 均以“每 1,000 人”计，而百分比以“每 100 人”计，所以必须除以 10（即 ×100 ÷ 1,000）。"
      },
      {
        "label": "含迁移的国家总增长率 · National Population Growth Rate",
        "expr": "r (%) = ((CBR + I) - (CDR + E)) / 10",
        "latex": [
          "r\\% = \\frac{(\\text{CBR} + I) - (\\text{CDR} + E)}{10}"
        ],
        "note": "I（迁入率）与 E（迁出率）同样按“每 1,000 人每年”计；若题干直接给出百分比增长率或声明 zero net migration，则直接使用 RNI。"
      },
      {
        "label": "70 法则（倍增时间与增长率互推） · Rule of 70",
        "expr": "t_d = 70 / r(%)   <=>   r(%) = 70 / t_d",
        "latex": [
          "t_d = \\frac{70}{r\\%} \\quad \\Longleftrightarrow \\quad r\\% = \\frac{70}{t_d}"
        ],
        "note": "头号易错点：若增长率为 2.0%，分母必须写 2.0（70 / 2.0 = 35 years），绝对不可写成 0.02！若求翻两番（4 倍），需 2 个倍增周期（2 × 倍增时间）。"
      }
    ],
    "mechanisms": [
      {
        "title": "马尔萨斯剪刀差与技术延迟（Malthusian Limits vs. Agricultural Innovation）",
        "detail": "马尔萨斯预言人类人口按几何级数（指数）飙升而耕地粮食仅按算术级数（线性）递增，迟早触发饥荒崩溃；20 世纪哈伯制氨化肥、机械化与绿色革命高产作物品种大幅抬升了人类承载力，但新马尔萨斯学派指出淡水耗竭、磷矿有限与气候变化仍构成地球硬边界。"
      },
      {
        "title": "人类社会的密度制约与非密度制约耦合（Human Density Factors）",
        "detail": "依据 CED EIN-1.C.3，飓风、野火、热浪与干旱属于非密度制约因子，对疏密社区均造成冲击；但灾后在拥挤贫民窟爆发的霍乱（传染病）、清洁饮水/空气短缺与粮食竞争属于密度制约因子，人口越密集死亡率越高。"
      },
      {
        "title": "迁移对国家与全球尺度的差异（National vs. Global Scale）",
        "detail": "对单个国家而言，高净迁入（如美国、加拿大、澳大利亚）可在低 TFR 下继续维持正增长；但对地球整体而言，人类不存在跨星球迁入迁出，全球增长率严格等于 (全球 CBR − 全球 CDR) / 10。"
      }
    ],
    "diagram": {
      "type": "apes-human-pop-rule70",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "人类指数增长、马尔萨斯极限与 70 法则模型（Human Growth, Malthusian Limit & Rule of 70）",
      "axes": "核心模块布局：Growth Rate Formulas · 人口增长率 ｜ Rule of 70 (Doubling Time) ★ ｜ Malthusian Theory vs Modern Reality · 马尔萨斯与承载力",
      "steps": [
        "1. 读马尔萨斯交叉点：指数人口曲线向上刺穿线性粮食供给线的交点即“马尔萨斯危机点”，农业技术革新可将该上限上移但无法消除资源有限性。",
        "2. 算百分增长率：先套 RNI = (CBR − CDR)/10（若有迁入迁出则用 [(CBR + I) − (CDR + E)]/10）。",
        "3. 算倍增与多倍周期：套用 Doubling Time = 70 / r(%) 求单次倍增年数；从 N 增至 4N 乘以 2，增至 8N 乘以 3。"
      ],
      "caption": "70 法则揭示了微小百分比差异的复利威力：年增速 2.0% 仅需 35 年即可翻倍，而年增速 1.0% 则需 70 年。"
    },
    "apply": "计算题严守“先除 10 得百分率 → 再以 70 除百分数 → 核对倍增次数”三步法；概念题精准区分马尔萨斯论与两类限制因子。",
    "applySteps": [
      "步骤 1（FRQ 3 单位换算防错 Skill 6.C）：看到 per 1,000（CBR/CDR/I/E），第一反应是括号相减后再除以 10 化为 %；写算式时标明 (births − deaths) / 10 = X%。",
      "步骤 2（70 法则数量级自检）：算出倍增时间后立刻做常识 sanity check——人类国家倍增时间通常在 20 至 150 年之间！若算出 3,500 年（忘去小数）或 3.5 年（忘除以 10），立刻回头检查小数点！",
      "步骤 3（多倍增拆解）：若题干问人口从 10 million 增长到 40 million 需要多少年，先拆倍增次数：10M → 20M（1 次）→ 40M（2 次），总时间 = 2 × 倍增时间。",
      "步骤 4（严格套用 CED 限制因子清单）：区分人类密度制约因子（clean water/air, food availability, disease transmission, territory size）与非密度制约因子（major storms, fires, heat waves, droughts），作答时务必写出机制而非仅贴标签。"
    ]
  },
  "environmental-science:3.9": {
    "rule": "Stage 2 has the steepest growth because CDR falls before CBR; in Stage 3 CBR drops yet total population STILL grows because CBR > CDR（阶段 2 因死亡率先降、出生率滞后而增速最快；阶段 3 出生率虽降，但只要仍高于死亡率，总人口依然继续增长）。",
    "formulas": [
      {
        "label": "DTM 各阶段自然增长率判定 · RNI Across DTM Stages",
        "expr": "RNI (%) = (CBR - CDR) / 10",
        "latex": [
          "\\text{RNI}\\% = \\frac{\\text{CBR} - \\text{CDR}}{10} \\quad \\begin{cases} \\approx 0\\% & (\\text{Stage 1 \\& Stage 4}) \\\\ \\gg 0\\%\\ (\\text{max gap}) & (\\text{Stage 2}) \\\\ > 0\\%\\ (\\text{narrowing}) & (\\text{Stage 3}) \\end{cases}"
        ],
        "note": "在 DTM 图像上，CBR 曲线与 CDR 曲线之间的垂直高度差直接正比于自然增长率 RNI：垂直缺口越宽，总人口曲线爬坡越陡！"
      },
      {
        "label": "阶段 2 与阶段 3 倍增时间对比 · Doubling Time Across Stages",
        "expr": "t_d = 70 / RNI(%)",
        "latex": [
          "t_d = \\frac{70}{\\text{RNI}\\%}"
        ],
        "note": "阶段 2 的 RNI 最大（常达 2.5%–3.5%），倍增时间最短（20–28 年）；进入阶段 3 后 RNI 缩窄（如 1.0%），倍增时间显著拉长（70 年）。"
      }
    ],
    "mechanisms": [
      {
        "title": "阶段 2 死亡率先降的公共卫生引擎（Stage 2 CDR Drop）",
        "detail": "清洁饮水、排污卫生改善、基础疫苗接种、抗生素与更稳定的粮食供给迅速压低了传染病与婴儿死亡率；然而生育文化观念滞后、农业仍需童工且避孕服务匮乏，使 CBR 居高不下，触发剧烈人口爆炸。"
      },
      {
        "title": "阶段 3 出生率追降的经济社会转型（Stage 3 CBR Drop）",
        "detail": "工业化与城市化彻底改变了生育成本收益——城市里孩子不再是农田免费劳动力（CED EIN-1.D.2）而是昂贵的教育抚养支出；加上女性受教育与职场参与率大幅提升、计划生育普及和 IMR 下降，CBR 迅速向 CDR 靠拢。"
      },
      {
        "title": "阶段 4 稳态与老龄化负增长延伸（Stage 4 Stabilization & Aging）",
        "detail": "当 CBR 与 CDR 均维持低位且大致持平时，总人口曲线在高位趋平；若现代高成本城市生活使 CBR 持续低于 CDR（如日本、德国等，部分学者称作阶段 5），总人口曲线开始缓慢回落。"
      }
    ],
    "diagram": {
      "type": "apes-demographic-transition",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "人口转变四阶段模型图解（Four-Stage Demographic Transition Model）",
      "axes": "横轴：经济发展阶段（Stage 1 前工业 → Stage 2 过渡 → Stage 3 工业化 → Stage 4 后工业）；左纵轴：CBR 与 CDR（每千人）；右纵轴：总人口曲线（Total Population）",
      "steps": [
        "1. 找三条曲线：高开后缓降的是 CBR，高开后在 Stage 2 率先暴跌的是 CDR，呈 S 形一路爬升的是总人口。",
        "2. 量最大垂直缺口：Stage 2 中 CBR 与 CDR 间距最宽，对应最大自然增长率与最短倍增时间。",
        "3. 破除 Stage 3 错觉：盯住 Stage 3 右轴总人口曲线——尽管 CBR 下滑，但因 CBR 仍在 CDR 上方，总人口仍在持续上升！"
      ],
      "caption": "DTM 的核心洞见在于“死亡率下降先于出生率下降”的时间差：缩小这一时间差的关键是尽早同步投资女性教育与计划生育。"
    },
    "apply": "读图先量 CBR 与 CDR 的垂直间距判增速，再将四大阶段与对应国家特征（IMR、童工、城市化、女性教育）精准配对。",
    "applySteps": [
      "步骤 1（读图秒定阶段 Skill 2.B）：Stage 1（双高贴近）、Stage 2（CDR 陡降、缺口最宽、增速最快）、Stage 3（CBR 陡降、缺口收窄、总人口仍增）、Stage 4（双低贴近、人口高位趋稳）。",
      "步骤 2（严防 Stage 3 高频失分坑）：只要曲线图或数据表中 CBR > CDR，无论 CBR 降得多快，总人口一定是增加而非减少！",
      "步骤 3（数据表配对阶段 Skill 5.C）：先用 RNI = (CBR − CDR)/10 算增速，再结合 IMR 与农业童工比例（CED EIN-1.D.2）快速区分 Stage 1（极高 CDR/IMR）、Stage 2（高 CBR 低 CDR、高 RNI）、Stage 3（中 CBR 低 CDR）与 Stage 4（双低、极低 IMR）。",
      "步骤 4（FRQ 2 跨单元综合提分）：能把 DTM 阶段与前两节联动——Stage 2 对应宽底正金字塔（3.6）与高 TFR（3.7），Stage 4 对应柱状或窄底倒金字塔（3.6）与 TFR ≤ 2.1（3.7），完整呈现系统思维。"
    ]
  },
  "environmental-science:4.1": {
    "rule": "Plate boundary type predicts exact hazards: convergent builds mountains, trenches, island arcs, and volcanoes; divergent drives seafloor spreading and rift valleys; transform causes earthquakes without volcanic arcs（板块边界决定地貌与灾害：汇聚生俯冲火山岛弧与高山，离散生洋中脊与裂谷，转换仅强震而无火山弧）.",
    "formulas": [
      {
        "label": "板块移动与海底扩张距离公式（Plate Displacement & Seafloor Spreading）",
        "expr": "d = v × t   (1 cm/yr = 10 km / 10^6 yr)",
        "latex": [
          "d = v \\times t",
          "1\\,\\text{cm/yr} = 1\\times 10^{-5}\\,\\text{km/yr} = 10\\,\\text{km/Myr}"
        ],
        "note": "FRQ 3 计算高频考量纲换算（cm → m → km，除以 10⁵）；注意区分单侧板块速率与两侧合计扩张速率（full spreading rate）。"
      },
      {
        "label": "地震震级对数标度（Earthquake Magnitude Logarithmic Scale）",
        "expr": "Amplitude Ratio = 10^(M2 - M1); Energy Ratio ≈ 31.6^(M2 - M1)",
        "latex": [
          "\\frac{A_2}{A_1} = 10^{M_2 - M_1}",
          "\\frac{E_2}{E_1} \\approx 31.6^{M_2 - M_1} \\approx 32^{M_2 - M_1}"
        ],
        "note": "里氏/矩震级每增加 1 级，地震波振幅放大 10 倍，释放能量约增加 31.6（约 32）倍；增加 2 级时振幅放大 100 倍、能量放大约 1,000 倍。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 地幔对流与俯冲拖拽驱动板块运动（Mantle Convection & Slab Pull）",
        "detail": "地球内部放射性衰变放热驱动软流圈对流，同时冷而致密的洋壳在俯冲带因重力下沉产生“板块俯冲拉力（slab pull）”，推动刚性岩石圈板块以每年数厘米的速率移动。"
      },
      {
        "title": "2. 汇聚边界三类亚型与地貌分化（Three Convergent Subtypes）",
        "detail": "① 洋壳–陆壳汇聚：致密玄武质洋壳俯冲到花岗质陆壳下 → 深海沟 + 陆缘火山弧（如安第斯山脉、喀斯喀特山脉）；② 洋壳–洋壳汇聚：较老较冷洋壳俯冲 → 深海沟 + 火山岛弧（如日本群岛）；③ 陆壳–陆壳汇聚：两者密度均低、难以俯冲 → 强烈褶皱隆起形成高大山脉（如喜马拉雅山）和强震，但几乎无火山活动。"
      },
      {
        "title": "3. 离散边界新洋壳生成与裂谷演化（Seafloor Spreading & Rifting）",
        "detail": "板块拉张导致地幔减压熔融，岩浆沿大洋中脊涌出冷却形成最年轻的洋壳，距中脊越远洋壳越古老；发生在大陆内部则形成东非大裂谷，未来可演化为新海洋。"
      },
      {
        "title": "4. 闭锁断层应力释放与次生环境灾害（Fault Slip & Environmental Impacts）",
        "detail": "板块持续移动但转换/俯冲断层因摩擦被锁死，岩石发生弹性形变储存能量；当剪应力超过抗剪强度时瞬间错动引发地震。海底垂直错动可触发海啸，火山爆发则向平流层排放火山灰与 SO₂ 气溶胶，造成短期全球降温、酸沉降，同时长期风化形成肥沃火山灰土壤。"
      }
    ],
    "diagram": {
      "type": "apes-plate-tectonics",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "三大板块边界与地幔热点剖面图（Three Plate Boundaries & Hot Spot）",
      "axes": "横向：岩石圈板块运动方向（箭头）与边界类型 ｜ 纵向：地壳—岩石圈—软流圈深度剖面",
      "steps": [
        "1. 先看板块相对运动箭头：相向（→ ←）为汇聚边界，背向（← →）为离散边界，平行反向（⇅）为转换边界。",
        "2. 汇聚边界再辨地壳类型：只要有洋壳参与必见海沟与俯冲火山（陆缘火山弧或火山岛弧）；纯陆–陆碰撞仅见褶皱高山与地震。",
        "3. 若火山链位于板块内部远离边界，且呈现由老到新的线状年龄梯度，立即锁定为地幔热点（Hot Spot，如夏威夷）。",
        "4. 联系环境影响：火山释放 SO₂ 与火山灰影响大气辐射与空气质量，海底俯冲强震可引发海啸摧毁沿海红树林与人类基建。"
      ],
      "caption": "判图核心：三类边界中只有转换边界几乎不产火山，而地震在三类边界都会发生；热点火山位于板块内部，不受边界箭头控制。"
    },
    "apply": "紧扣“箭头定边界 → 壳质定地貌 → 机制连环境 → 量纲验计算”四步法，兼顾地图读图题与 FRQ 因果得分点。",
    "applySteps": [
      "步骤 1（读图辨界）：在世界板块地图或剖面图中先识别相对运动方向与海岸线位置，区分洋–洋俯冲（岛弧）、洋–陆俯冲（陆缘火山）、离散（洋中脊/裂谷）与转换（水平断层）。",
      "步骤 2（排错高频陷阱）：遇到转换边界（如 San Andreas Fault）坚决排除火山岛弧、海沟与新洋壳生成；遇到陆–陆碰撞（如喜马拉雅）排除火山活动。",
      "步骤 3（FRQ 2 环境后果作答）：描述火山或地震对生态系统的影响时，绝不写泛泛的 'bad for the environment' 或 'causes pollution'，必须具体写明污染物或物理机制（如火山喷发释放 SO₂ 在大气中形成硫酸盐气溶胶反射太阳辐射导致短期降温，或地震引发海啸造成沿海盐碱化与栖息地破坏）。",
      "步骤 4（FRQ 3 量纲与对数计算）：写全单位换算链（cm → m → km），每一步保留单位；涉及震级差 ΔM 时，先确认题目问的是振幅倍数（10^ΔM）还是能量倍数（≈ 31.6^ΔM）。"
    ]
  },
  "environmental-science:4.2": {
    "rule": "Soil builds from the bottom (weathered parent rock) and top (organic humus) simultaneously; preserving vegetated O and A horizons prevents erosion and preserves natural water filtration（土壤由底向上的岩石风化与由顶向下的有机质积累共同塑造；保住带植被的 O/A 层就是保住天然净水滤芯）.",
    "formulas": [
      {
        "label": "水土流失削减率（Percent Reduction in Soil Erosion）",
        "expr": "Percent Change = [(E_final - E_initial) / E_initial] × 100%",
        "latex": [
          "\\text{Percent Reduction} = \\frac{E_{\\text{initial}} - E_{\\text{final}}}{E_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "计算采用免耕（no-till）、覆盖作物或缓冲带后的侵蚀削减百分比时，分母永远是初始（处理前/对照组）侵蚀量。"
      },
      {
        "label": "表土净厚变化（Net Topsoil Balance）",
        "expr": "ΔD = R_formation - R_erosion",
        "latex": [
          "\\Delta D = R_{\\text{formation}} - R_{\\text{erosion}}"
        ],
        "note": "自然生成 1 cm 表土常需 100–400 年（≈ 0.0025–0.01 cm/yr），而裸地翻耕水蚀速率可高出数十倍，故表土在人类时间尺度上近乎不可再生资源。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 五大成土因子协同作用（CLORPT Soil Formation）",
        "detail": "气候（Climate：温暖湿润加速化学风化与分解）、生物（Organisms：植物根系、蚯蚓与分解者制造腐殖质）、地形（Relief：陡坡易冲刷土层薄，缓坡谷地沉积土层厚）、母质（Parent material）与时间（Time）共同决定土壤剖面发育速度与肥力。"
      },
      {
        "title": "2. 自上而下淋溶与淀积分化土层（Eluviation → Illuviation）",
        "detail": "表层凋落物分解生成有机酸并混入矿物质形成 O/A 层；降水下渗将细黏粒、铁铝氧化物和可溶离子从 A/E 层向下淋洗（leaching/eluviation），并在 B 层沉积累积（illuviation），形成颜色和质地迥异的垂直剖面。"
      },
      {
        "title": "3. 植被破坏引发风蚀与水蚀正反馈（Erosion Feedback）",
        "detail": "砍伐森林、过度放牧或传统深耕（tilling）破坏地表植被与根系固土网络，雨滴直接击打裸土破坏团粒结构并引发地表径流带走肥沃 A 层；表土流失降低保水与肥力，导致植被更难恢复，形成侵蚀加剧的正反馈。"
      },
      {
        "title": "4. 完整土壤的物理—化学—生物净水机制（Soil as Natural Water Filter）",
        "detail": "水流经土壤孔隙时，矿质颗粒机械截留泥沙与病原体（物理过滤），带负电的黏粒与腐殖质吸附重金属与阳离子（化学过滤），土壤微生物降解有机污染物并吸收过量氮磷（生物过滤）；反之，水土流失将泥沙和吸附磷冲入河湖，造成高浊度（turbidity）、光照减弱与富营养化。"
      }
    ],
    "diagram": {
      "type": "apes-soil-horizons",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "成熟土壤垂直剖面图（Soil Profile: O–A–E–B–C–R Horizons）",
      "axes": "核心模块布局：O Horizon · Organic Leaf Litter / Humus ｜ A Horizon · Topsoil (Minerals + Humus ★) ｜ B Horizon · Subsoil (Clay &amp; Leached Ions) ｜ C Horizon · Weathered Parent Material",
      "steps": [
        "1. 由顶向下记住顺序 O–A–E–B–C–R（口诀：Only Alice Eats Big Crispy Rocks），注意 E 层并非所有土壤都有（多见于酸性针叶/温带森林）。",
        "2. 定位最高肥力与生物活性层：A 层（Topsoil）是矿物质与腐殖质的黄金混合带，也是农耕与侵蚀最先受影响的核心层。",
        "3. 区分 E 层与 B 层功能：E 层是“淋失（exit/eluviation）”带，颜色发白；B 层是“淀积（build-up/illuviation）”带，富集黏粒与氧化铁常呈红棕色。",
        "4. 读剖面推环境：O 层厚、A 层深说明植被覆盖好且降水适宜；若 O/A 层极薄而裸露 B 层，说明经历了严重耕作水土流失。"
      ],
      "caption": "判图核心：有机质含量呈 O > A > B > C > R 递减，而未风化基岩比例自下而上递减；保护地表植被是防止 O/A 层流失并守护水质的根本。"
    },
    "apply": "解题时先定位土层字母及功能，实验题（Skill 4.B）紧抓自变量、因变量与对照组，计算题严守百分比公式。",
    "applySteps": [
      "步骤 1（剖面速查）：看到“leaf litter / humus”选 O 层，看到“most fertile / roots / topsoil”选 A 层，看到“bleached / leached minerals”选 E 层，看到“accumulated clay & iron”选 B 层，看到“weathered parent rock”选 C 层。",
      "步骤 2（FRQ 1 实验设计抓手）：在土壤侵蚀实验中，自变量（IV）通常是地表处理方式（如免耕、覆盖作物、裸土），因变量（DV）是可量化的泥沙流失质量（g 或 tons/ha）或径流浊度（NTU），对照组（control）为未施护土措施的常规裸土样方；必须恒定坡度、土壤类型、降雨强度与样方面积。",
      "步骤 3（连接土壤保护与水质）：回答 ERT-4.B.3 时，明确写出“根系固土减缓径流 → 减少泥沙与磷氮随径流进入河湖 → 降低水体浊度、保护沉水植物光合作用并抑制富营养化”。",
      "步骤 4（避免模糊表述）：FRQ 中切忌只写 'erosion harms the river'，务必具体指出 'increased turbidity blocks sunlight for submerged aquatic vegetation and sediment smothers benthic macroinvertebrate habitats'。"
    ]
  },
  "environmental-science:4.3": {
    "rule": "Particle size decreases from sand to silt to clay: permeability drops while water holding capacity rises, making balanced loam the gold standard for crop productivity（粒径按砂 > 粉 > 黏递减：透水性随之降低而保水性随之升高，兼顾两者的壤土是农业黄金土壤）.",
    "formulas": [
      {
        "label": "土壤质地三组分守恒（Soil Texture Constraint）",
        "expr": "%Sand + %Silt + %Clay = 100%",
        "latex": [
          "\\%\\text{Sand} + \\%\\text{Silt} + \\%\\text{Clay} = 100\\%"
        ],
        "note": "考试中常只给两种粒径比例（如 40% 砂 + 40% 粉），必须先用 100% 减出第三项（20% 黏）再去读三角图。"
      },
      {
        "label": "土壤渗透速率与保水率（Percolation Rate & Water Retention）",
        "expr": "Percolation Rate = V_drained / t;   Water Retained = V_added - V_drained",
        "latex": [
          "R_{\\text{perc}} = \\frac{V_{\\text{drained}}}{t} \\quad (\\text{mL/s})",
          "\\text{Water Retained} = V_{\\text{added}} - V_{\\text{drained}}"
        ],
        "note": "砂土 V_drained 大且 t 短 → 渗透速率极高、保水量少；黏土 V_drained 小且 t 很长 → 渗透速率极低、保水量大。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 粒径决定孔隙大小与透水—保水权衡（Particle Size Trade-Off）",
        "detail": "砂粒体积大、颗粒间形成宽大连通孔隙（macropores），重力水迅速穿透导致透水性最高但养分（如 NO₃⁻）极易淋失；黏粒极微细、比表面积巨大，微小孔隙借毛细力和表面吸附紧紧锁住水分，但排水极慢、暴雨后易积水导致作物根系缺氧腐烂。"
      },
      {
        "title": "2. 壤土（Loam）的农业最优机制（Why Loam Excels）",
        "detail": "约 40% 砂 + 40% 粉 + 20% 黏的壤土中，砂粒撑开足够大孔隙保障根系呼吸和排水，黏粒与腐殖质提供负电荷位点（高 CEC）牢牢吸附 K⁺、Ca²⁺、NH₄⁺ 等养分并保持适度水分，粉粒在两者间起到平滑缓冲作用。"
      },
      {
        "title": "3. 物理—化学—生物三类土壤检测指导精准农耕（Soil Testing Decisions）",
        "detail": "物理检测（质地三角、渗透速率、含水量）决定灌溉频率（砂土需少量多次滴灌）；化学检测（pH、N–P–K、盐度）决定施肥量与改良剂（酸性土撒石灰 CaCO₃ 提高 pH）；生物检测（有机质含量、蚯蚓密度、微生物呼吸）反映土壤长期健康与分解循环活力。"
      }
    ],
    "diagram": {
      "type": "apes-soil-texture-triangle",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "USDA 土壤质地三角形与三类样土对比（Soil Texture Triangle）",
      "axes": "左边轴：% Clay（水平线 →） ｜ 右边轴：% Silt（向左下斜线 ↙） ｜ 底边轴：% Sand（向左上斜线 ↖）",
      "steps": [
        "1. 看清每条轴刻度数字倾斜的方向：轴上数字朝哪边倾斜，就沿哪条平行线往三角形内部画线（Clay 水平向右，Silt 向左下，Sand 向左上）。",
        "2. 只需准确定位两条线即可相交得唯一交点，第三条线用于校验三者之和是否等于 100%。",
        "3. 对比三类典型样本：Soil A（80% Sand / 10% Silt / 10% Clay，砂质土，排水最快、保水最差）、Soil B（40% Sand / 40% Silt / 20% Clay，Loam 壤土，农业最佳）、Soil C（15% Sand / 20% Silt / 65% Clay，Clay 黏土，保水最高、渗透最慢）。",
        "4. 决策落地：在 Soil A 种地需增施有机肥并采用滴灌防淋失；在 Soil C 种地需掺入有机质/堆肥改善团粒通气并防涝。"
      ],
      "caption": "判图核心：切勿把“孔隙大（砂土高透水）”与“保水多（黏土高持水）”弄反；沿刻度数字倾角画线是永不读错质地三角的铁律。"
    },
    "apply": "先读准质地三角三轴线方向，再根据“砂快排水、黏强保水、壤最均衡”推导灌溉、施肥与实验控制变量。",
    "applySteps": [
      "步骤 1（三角判读三步校验）：确认 %Sand + %Silt + %Clay = 100%，按 Clay 水平线、Silt ↙ 线、Sand ↖ 线找交点，若落在中央 Loam 区则对应均衡农田土壤。",
      "步骤 2（判断土壤改良对策）：酸性土壤（pH < 5.5）加石灰（CaCO₃）中和；过砂或过黏土壤均可通过添加有机堆肥（compost/humus）同时改善保水力与通气团粒结构。",
      "步骤 3（FRQ 1/Skill 4.C 实验严谨性）：在渗透柱实验中，务必保持干土质量、土柱体积/高度、初始注水量与漏斗截面积完全一致，且在漏斗口垫滤纸/纱布防止土粒流失堵塞量筒。",
      "步骤 4（FRQ 3 速率计算）：渗透速率 = 渗出体积 ÷ 渗出时间，保水量 = 注水总量 − 渗出体积，注意比较倍数时先求各自速率再作比。"
    ]
  },
  "environmental-science:4.4": {
    "rule": "Atmospheric layers are defined strictly by temperature-gradient reversals: cool in the troposphere, warm in the stratosphere (ozone UV absorption), cool in the mesosphere, and warm in the thermosphere (X-ray/EUV absorption)（大气分层由温度梯度拐点定义：对流降、平流升、中间降、热层升）.",
    "formulas": [
      {
        "label": "干洁大气成分守恒（Dry Atmospheric Composition）",
        "expr": "78% N₂ + 21% O₂ + 0.93% Ar + 0.04% CO₂ + trace ≈ 100%",
        "latex": [
          "78\\%\\,\\mathrm{N}_2 + 21\\%\\,\\mathrm{O}_2 + 0.93\\%\\,\\mathrm{Ar} + 0.04\\%\\,\\mathrm{CO}_2 + \\text{trace} = 100\\%"
        ],
        "note": "水汽（H₂O）占比 0–4% 随纬度与湿度剧变，仅集中于对流层，是自然界贡献最大的温室气体；CO₂ 占比仅 ~0.04%（>420 ppm）但驱动人为气候变暖。"
      },
      {
        "label": "对流层气温直减率公式（Tropospheric Lapse Rate）",
        "expr": "T(h) = T_0 - Γ × h   (Γ ≈ 6.5 °C/km)",
        "latex": [
          "T(h) = T_0 - \\Gamma \\cdot h \\quad (\\Gamma \\approx 6.5\\,{}^\\circ\\mathrm{C/km})"
        ],
        "note": "仅适用于对流层（h ≤ 12 km）；一旦越过对流层顶进入平流层，温度反转随高度上升，切勿套用直减率。"
      },
      {
        "label": "平流层臭氧吸收紫外线放热（Stratospheric UV Absorption）",
        "expr": "O₃ + UV-B/C → O₂ + O + heat",
        "latex": [
          "\\mathrm{O}_3 + \\text{UV-B/C} \\rightarrow \\mathrm{O}_2 + \\mathrm{O} + \\text{heat}"
        ],
        "note": "该光解反应将高能紫外线转化为热能，是平流层温度随高度上升（逆温稳定层）的物理根源。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 对流层“底热顶冷”驱动天气对流（Bottom-Heated Troposphere）",
        "detail": "太阳短波辐射穿透大气加热地表，地表再通过传导、对流与长波红外辐射自下而上加热空气，因此海拔越高越远离热源、气温越低；暖轻空气上升与冷重空气下沉产生剧烈垂直对流与降水天气。"
      },
      {
        "title": "2. 平流层臭氧增温与垂直稳定性（Stratospheric Inversion）",
        "detail": "海拔 ~15–35 km 富集的平流层臭氧强烈吸收 UV-B 与 UV-C 并释放热能，使上层比下层更暖，抑制垂直对流，导致平流层干燥稳定（客机巡航与火山气溶胶长期滞留于此）。"
      },
      {
        "title": "3. 中间层极寒与热层高能电离（Mesosphere Cooling & Thermosphere Ionization）",
        "detail": "中间层既远离地表红外热源又缺乏臭氧，温度骤降至全大气最低（~−90 °C）；其上的热层虽空气极其稀薄，但直接吸收太阳 X 射线和极紫外线使分子动能极大并发生电离，高能带电粒子撞击产生极光。"
      }
    ],
    "diagram": {
      "type": "apes-atmosphere-layers",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "地球大气垂直分层与温度“之字形”剖面图（Atmospheric Layers & Temperature Gradient）",
      "axes": "核心模块布局：Thermosphere (Aurora / ISS · Temp ↑↑) ｜ Mesosphere (Coldest Layer · Meteors burn) ｜ Stratosphere (Good O₃ Ozone Layer! ★) ｜ Troposphere (0–12 km · Weather &amp; Life)",
      "steps": [
        "1. 记顺序口诀：Troposphere → Stratosphere → Mesosphere → Thermosphere → Exosphere（Try Sending Monkeys To Earth）。",
        "2. 找温度曲线的三个拐点（-pause）：约 12 km（对流层顶，降温转升温）、约 50 km（平流层顶，升温转降温）、约 85 km（中间层顶，最低温转升温）。",
        "3. 对应关键功能与现象：天气/对流层臭氧烟雾在 0–12 km，好臭氧保护层在 12–50 km，流星焚毁在 50–85 km，极光/电离层在 85–600 km。",
        "4. 气压与密度单调指数衰减：切记无论温度如何折返，大气密度与气压永远随海拔升高而单调降低！"
      ],
      "caption": "判图核心：温度曲线呈“降–升–降–升”锯齿形（决定分层界线），但气压与空气密度始终随高度单调骤降。"
    },
    "apply": "读图先辨温度拐点定层名，问答直击升温/降温能量来源，计算严守对流层高度范围。",
    "applySteps": [
      "步骤 1（读图辨层）：遇到海拔–温度曲线或数据表时，看斜率方向——负斜率（升高降温）为对流层或中间层，正斜率（升高升温）为平流层或热层，再用海拔数值（12 / 50 / 85 km）精确锁定。",
      "步骤 2（解释温度成因）：问“为何平流层升温”必须答出“stratospheric O₃ absorbs incoming UV radiation and releases heat”，而非笼统答“closer to the Sun”。",
      "步骤 3（区分两类臭氧）：审题确认高度——平流层 O₃ 是阻挡 UV 的保护层（Unit 9 臭氧空洞），对流层 O₃ 是光化学烟雾二次污染物（Unit 7，伤害肺部与作物叶片）。",
      "步骤 4（FRQ 3 气温计算）：计算山地或高空对流层气温时，用 T = T₀ − (6.5 °C/km × 高度差)，注意负号与零下温度。"
    ]
  },
  "environmental-science:4.5": {
    "rule": "Intense equatorial heating lifts moist air (0° rainforests), sinking dry Hadley air builds deserts at 30°, and the Coriolis effect deflects surface winds right in the NH and left in the SH（赤道热升成雨林、30° 干沉成沙漠，科氏力北右南左塑就信风与西风）.",
    "formulas": [
      {
        "label": "空气密度与对流浮力关系（Air Density & Convection）",
        "expr": "ρ = (P × M) / (R × T)   ⇒   ↑T → ↓ρ (air rises)",
        "latex": [
          "\\rho = \\frac{P M}{R T} \\quad \\Longrightarrow \\quad T \\uparrow \\;\\Rightarrow\\; \\rho \\downarrow \\;(\\text{buoyant uplift})"
        ],
        "note": "赤道强太阳辐射使近地面空气温度 T 升高、密度 ρ 降低而上升；高空辐射散热后 T 降低、ρ 增大而在 30° 下沉。"
      },
      {
        "label": "地球表面自转线速度与纬度（Rotational Speed & Coriolis Origin）",
        "expr": "v(φ) = 1,670 × cos(φ) km/h",
        "latex": [
          "v(\\phi) = v_{\\text{eq}} \\cos\\phi \\approx 1670 \\cos\\phi\\;\\text{km/h}"
        ],
        "note": "赤道自转线速度最快（~1,670 km/h），两极为 0 km/h；空气跨纬度移动因保持原有向东惯性而相对地表发生偏转（北半球向右，南半球向左）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 哈德莱环流完整闭环（Hadley Cell Loop: 0° ↔ 30°）",
        "detail": "太阳直射赤道（0°）加热地表与海洋 → 暖湿空气密度降低上升并绝热冷却 → 水汽凝结降下丰沛暴雨（热带雨林）→ 失去水分的冷干空气在平流层底部分流向南北 30° → 聚积变重下沉并绝热压缩升温 → 相对湿度骤降、晴朗少雨（撒哈拉、阿拉伯、莫哈韦、澳洲内陆等世界主要沙漠带）。"
      },
      {
        "title": "2. 科氏力决定风向的直观机制（Coriolis Wind Deflection）",
        "detail": "面对空气前进方向判断左右：在北半球，由 30° N 吹向赤道（向南）的气流向右（西）偏转 → 形成东北信风（NE → SW）；由 30° N 吹向 60° N（向北）的气流向右（东）偏转 → 形成盛行西风（SW → NE）。南半球全部向左偏转，故 30° S → 0° 为东南信风，30° S → 60° S 为西北盛行西风。"
      },
      {
        "title": "3. 全球风带与环境议题跨单元联动（Wind Belts & Applied APES）",
        "detail": "30°–60° N 的盛行西风将美国中西部燃煤电厂排放的 SO₂ 与 NOₓ 向东吹至新英格兰引发酸沉降，也将加州野火烟雾吹向东海岸；0°–30° 的信风则推动赤道太平洋表层暖水向西流动，直接主导 Topic 4.9 的厄尔尼诺/拉尼娜循环。"
      }
    ],
    "diagram": {
      "type": "apes-global-winds-coriolis",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "全球三圈环流、气压带与科氏偏转风带图（Global Wind Cells & Coriolis Effect）",
      "axes": "核心模块布局：Hadley Cell (0° Equator ↔ 30° N/S) ★ ｜ Coriolis Effect (Earth Rotation) · 偏转规律",
      "steps": [
        "1. 记牢上升与下沉纬度：0° 和 60° 是暖湿空气上升区（低压、多雨、森林）；30° 和 90° 是冷干空气下沉区（高压、少雨、沙漠/极地荒漠）。",
        "2. 判近地面风向三步法：先由高压指向低压画直线（30°→0°、30°→60°、90°→60°），再沿运动方向在北半球向右拐、南半球向左拐。",
        "3. 风以“来向”命名：东北信风是从东北吹向西南（整体自东向西），盛行西风是从西南/西北吹向东（整体自西向东）。",
        "4. 关联气候与海洋：赤道多雨（0°）、副热带沙漠（30°）、温带多雨（60°）直接对应 Unit 1 陆地生物群系分布。"
      ],
      "caption": "判图核心：记住“0°/60° 升雨、30°/90° 沉干”与“北右南左”，即可推导出全部三圈环流风向与沙漠/雨林分布。"
    },
    "apply": "解题时先定纬度判断气流升降（多雨 vs 干旱），再按半球与高低压走向用“北右南左”画出真实风向。",
    "applySteps": [
      "步骤 1（定纬度判干湿）：看到沙漠位于 30° N/S（如撒哈拉、索诺拉、澳洲沙漠），立刻调用“Hadley cell descending dry air + adiabatic warming”，而非笼统说“离赤道近所以热”。",
      "步骤 2（画风向防反写）：永远以“气流前进方向”的视角看左右，且牢记气象学风名指“风吹来的方向”（Westerlies = blow FROM west TO east）。",
      "步骤 3（解释科氏力成因）：说明 Coriolis effect 源于地球自转（Earth's rotation）及不同纬度自转线速度差异，绝不是地球公转或地轴倾角。",
      "步骤 4（FRQ 2 应用延伸）：遇到污染物跨州传播、海洋垃圾带或风电选址问题，先查当地纬度（美国本土主体在 30°–50° N，属盛行西风带自西向东吹）。"
    ]
  },
  "environmental-science:4.6": {
    "rule": "Everything upstream flows downstream: steeper slopes, clay/impervious surfaces, and cleared vegetation accelerate runoff and pollutant delivery, whereas forests, wetlands, and riparian buffers slow flow and filter nutrients（上游一切终汇下游：陡坡、黏土与硬化路面放大洪峰与面源污染，森林、湿地与河岸缓冲带减速净水）.",
    "formulas": [
      {
        "label": "流域暴雨地表径流体积（Watershed Storm Runoff Volume）",
        "expr": "V_runoff = A_watershed × d_rain × C_runoff",
        "latex": [
          "V_{\\text{runoff}} = A_{\\text{watershed}} \\times d_{\\text{rain}} \\times C_{\\text{runoff}}",
          "1\\,\\text{km}^2 = 10^6\\,\\text{m}^2, \\quad 1\\,\\text{cm} = 0.01\\,\\text{m}"
        ],
        "note": "FRQ 3 高频计算必考面积与降雨深度的单位统一（km² → m² 乘 10⁶，cm → m 除 100）；城市硬化路面径流系数 C（~0.7–0.9）远高于森林（~0.1–0.2）。"
      },
      {
        "label": "河道断面径流量（Stream Discharge）",
        "expr": "Q = A_cross-section × v",
        "latex": [
          "Q = A_{\\text{cross}} \\times v \\quad (\\text{m}^3/\\text{s})"
        ],
        "note": "城市化减少下渗后，暴雨期河道峰流量 Q 更高且提前到来（flashy hydrograph），但干旱期因地下水补给不足导致基流反而枯竭。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 六大流域特征协同塑造水文曲线（Six Watershed Characteristics）",
        "detail": "面积越大总集水量越多；流程越长汇流滞后时间越长；坡度越陡水流越快、侵蚀力越强且下渗时间越短；砂质土下渗快而黏土/硬化路面产流多；森林与湿地植被截留雨滴并增加地表粗糙度，有效削平洪峰；分水岭界定跨行政区污染治理边界。"
      },
      {
        "title": "2. 城市化不透水面与“骤涨骤落”水文效应（Urban Hydrograph Shift）",
        "detail": "当森林流域被改建为沥青道路与屋顶，下渗量锐减、雨水直排雨水管道，导致降雨后河流水位迅速暴涨引发城市内涝与河岸冲刷；同时路面吸热造成夏季热径流（降低水中溶解氧 DO），并冲刷机油、重金属和化肥进入溪流。"
      },
      {
        "title": "3. 切萨皮克湾富营养化与流域综合治理（Chesapeake Bay Restoration）",
        "detail": "切萨皮克湾跨六州一特区，上游农田化肥与畜禽粪便释放的 NO₃⁻、PO₄³⁻ 及污水处理厂排水汇入河口 → 引发藻华（algal bloom）→ 藻类死亡后好氧分解菌耗尽溶解氧形成缺氧死区（hypoxia/dead zone）。治理需跨州协作：恢复河岸缓冲带与湿地、重建滤食性牡蛎礁（oyster reefs）、推广覆盖作物与免耕、升级污水处理脱氮除磷。"
      }
    ],
    "diagram": {
      "type": "apes-watersheds",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "流域分水岭、土地利用与河口汇流模型（Watershed Structure & Chesapeake Bay）",
      "axes": "空间梯度：高海拔分水岭（Divide）→ 上游森林/农田 → 中游城市硬化区 → 下游湿地/河口（Estuary）",
      "steps": [
        "1. 先找最高脊线（Divide 分水岭）：界定哪些陆地污染源会流入目标水体，哪些排向相邻流域。",
        "2. 沿水流方向逐段识别土地利用影响：森林减速滤水 → 农田贡献氮磷面源径流与泥沙 → 城市不透水路面放大洪峰并携油污/热径流。",
        "3. 评估下游水体响应：汇入河口的氮磷营养盐诱发藻华与缺氧死区，淤泥遮光杀死沉水海草床（SAV）。",
        "4. 定位治理杠杆点：在农田与河道之间建河岸植被缓冲带、在城市铺透水砖/雨水花园、在河口恢复湿地与牡蛎礁。"
      ],
      "caption": "判图核心：水污染治理必须以“流域”而非“行政区划”为单位；每增加一分不透水面积或砍伐一分植被，下游洪峰与面源污染便同步抬升。"
    },
    "apply": "先对比六大流域参数判别径流与泥沙强弱，计算题牢记 1 km² = 10⁶ m²，治理方案题紧扣“源头控氮磷 + 沿途拦滤 + 河口修复”。",
    "applySteps": [
      "步骤 1（多流域表格对比）：快速给每个流域打分——“陡坡 + 黏土/高不透水率 + 低植被 = 高径流、高侵蚀、低地下水补给”；反之则高下渗、水质清澈。",
      "步骤 2（FRQ 3 径流体积换算）：务必将面积（km² 或 ha）与降雨深度（cm 或 mm）全部统一成米（m），再乘以径流分数（runoff fraction），最后核对数量级。",
      "步骤 3（FRQ 2 提出流域治理方案）：结合切萨皮克湾案例，写出具体措施+作用机制+额外收益（例如：恢复河岸植被缓冲带 → 植物根系稳固河岸减少泥沙侵蚀，同时吸收农田径流中的 NO₃⁻ 与 PO₄³⁻ 防止下游藻华缺氧，还能遮荫降温提升水中溶解氧）。",
      "步骤 4（切忌行政界线思维）：记住上游农业州（如宾州）的施肥行为会通过萨斯奎哈纳河直接影响下游马里兰/弗吉尼亚的切萨皮克湾水质。"
    ]
  },
  "environmental-science:4.7": {
    "rule": "Seasons are caused exclusively by Earth's 23.5° axial tilt—never by Earth's distance from the Sun—because tilt controls both solar ray angle (energy per unit area) and daylight hours（四季完全源于 23.5° 地轴倾角而非日地距离：倾角同步决定阳光入射角与白昼时长）.",
    "formulas": [
      {
        "label": "太阳入射角与单位面积辐射强度（Insolation & Solar Elevation Angle）",
        "expr": "I = I_0 × sin(θ)   (θ = 90° → I_max; θ = 30° → 0.5 I_0)",
        "latex": [
          "I = I_0 \\sin(\\theta)",
          "\\text{Ground Area Illuminated} = \\frac{A_0}{\\sin(\\theta)}"
        ],
        "note": "当太阳高度角 θ = 30°（sin 30° = 0.5）时，同一束阳光分散在 2 倍地表上，单位面积能量仅为直射（90°）的一半，且穿行更厚大气层被散射吸收更多。"
      },
      {
        "label": "地表反照率与实际吸收辐射（Albedo & Absorbed Solar Power）",
        "expr": "I_absorbed = I_incident × (1 - α)",
        "latex": [
          "I_{\\text{absorbed}} = I_{\\text{incident}} \\times (1 - \\alpha), \\quad I_{\\text{reflected}} = I_{\\text{incident}} \\times \\alpha"
        ],
        "note": "α 为反照率（如冰雪 α = 0.80 表示反射 80%、仅吸收 20%）；计算时务必看清题干问的是“吸收（1 − α）”还是“反射（α）”。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 纬度效应：曲率导致两极能量稀释与大气削弱（Latitude & Curvature）",
        "detail": "由于地球是球体，赤道附近地表几乎垂直面对太阳，单位束阳光集中在最小面积且垂直穿越最薄大气层；高纬度地表倾斜，同束阳光被拉长分散到更大面积，同时斜穿更长大气路径被云层和气溶胶大量散射反射，故两极全年辐射远低于赤道。"
      },
      {
        "title": "2. 倾角固定指向造就南北半球反季（23.5° Axial Tilt & Opposite Seasons）",
        "detail": "地球绕日公转一周期间，地轴北端始终指向北极星方向。6 月北半球朝向太阳，直射点移至 23.5° N（北回归线），北半球太阳角度高且昼长夜短（北极圈内极昼）为夏季，同时南半球背离太阳为冬季；12 月完全相反，直射点移至 23.5° S（南回归线）。"
      },
      {
        "title": "3. 反照率与冰—反照率正反馈（Albedo & Ice–Albedo Feedback）",
        "detail": "极地冰雪具有极高反照率（~80–90%），叠加斜射低角度，使极地吸收辐射极低；全球变暖融化海冰后暴露低反照率深色海水（~6–10%），吸收更多太阳辐射并加速升温融冰，构成 Unit 9 关键正反馈。"
      }
    ],
    "diagram": {
      "type": "apes-solar-seasons",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "地球 23.5° 倾角公转与二分二至日照图（Axial Tilt, Insolation & Seasons）",
      "axes": "轨道四象限：6 月夏至 / 9 月秋分 / 12 月冬至 / 3 月春分 ｜ 太阳光线：平行入射箭头与直射纬线",
      "steps": [
        "1. 先盯紧北极点倾斜方向：地轴在轨道四个位置始终保持平行（如全向右倾或全向左倾），切勿随太阳转动。",
        "2. 判断夏至与冬至：北极倾“向”太阳的一侧 = 北半球夏至（6 月 21 日，直射 23.5° N，北极圈全亮）；北极倾“离”太阳的一侧 = 北半球冬至（12 月 21 日，直射 23.5° S，北极圈全暗）。",
        "3. 判断二分点：顺逆时针公转方向（北极上空俯视为逆时针）排在 12 月冬至后的是 3 月春分，排在 6 月夏至后的是 9 月秋分，二分日直射赤道 0° 且全球昼夜等长（12 h）。",
        "4. 判读夏季两大增温引擎：更高太阳高度角（单位面积辐射更集中）+ 更长白昼时长（累计受热时间更久）。"
      ],
      "caption": "判图核心：决定季节的是地轴 23.5° 倾角而非轨道椭圆远近——地球其实在 1 月初（北半球严冬！）才最接近太阳（近日点）。"
    },
    "apply": "紧抓“北极朝向判季节、回归线定直射点、入射角×(1−反照率)算吸收能量”三大招。",
    "applySteps": [
      "步骤 1（破除最大误区）：只要选项出现 'Earth is closer to the Sun in summer'，立刻秒杀排除！必须选 'Earth's 23.5° axial tilt changes the angle of sunlight and hours of daylight'。",
      "步骤 2（南北半球镜像检查）：审题务必圈出城市在北半球（N）还是南半球（S）——6 月 21 日是北京/纽约的夏至（最长昼），却是悉尼/布宜诺斯艾利斯的冬至（最短昼）。",
      "步骤 3（极昼极夜与赤道昼长）：赤道（0°）全年几乎恒定 12 小时白昼；纬度越高昼夜年变幅越大，66.5° N/S（极圈）至极点在夏至出现 24 小时极昼、冬至出现 24 小时极夜。",
      "步骤 4（FRQ 3 辐射与反照率两步算）：先按光照面积或 sin(θ) 算出入射强度（W/m²），再乘以 (1 − α) 求出地表净吸收强度，别把反射值当吸收值。"
    ]
  },
  "environmental-science:4.8": {
    "rule": "Prevailing ocean wind hits mountains: windward air rises, expands, cools, and rains; leeward air descends, compresses, warms, and dries into a rain shadow（迎风抬升膨胀冷降大雨，背风下沉压缩暖成雨影荒漠）.",
    "formulas": [
      {
        "label": "干/湿绝热直减率与焚风增温（Dry vs. Moist Adiabatic Lapse Rates）",
        "expr": "DALR ≈ 10 °C/km (dry);   MALR ≈ 5 °C/km (condensing)",
        "latex": [
          "\\Gamma_d \\approx 10\\,{}^\\circ\\mathrm{C/km} \\quad (\\text{unsaturated / leeward descent})",
          "\\Gamma_m \\approx 5\\,{}^\\circ\\mathrm{C/km} \\quad (\\text{condensing / windward ascent})"
        ],
        "note": "迎风坡凝结降雨释放潜热（latent heat），使上升降温变慢（~5 °C/km）；翻过山顶后干空气下沉以更快干绝热率升温（~10 °C/km），因此背风坡同海拔往往比迎风坡更干且更暖！"
      },
      {
        "label": "海水高比热容的调温机制（Specific Heat Capacity Moderation）",
        "expr": "ΔT = Q / (m × c);   c_water ≈ 4.18 J/(g·°C) ≫ c_rock ≈ 0.80 J/(g·°C)",
        "latex": [
          "\\Delta T = \\frac{Q}{m c}, \\quad c_{\\mathrm{H}_2\\mathrm{O}} = 4.184\\;\\text{J}/(\\text{g}\\cdot{}^\\circ\\mathrm{C}) \\gg c_{\\text{land}} \\approx 0.80\\;\\text{J}/(\\text{g}\\cdot{}^\\circ\\mathrm{C})"
        ],
        "note": "相同吸放热量 Q 下，比热容 c 越大的水体温度变化 ΔT 越小，故沿海城市冬暖夏凉、年温差小。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 雨影效应四步标准因果链（Four-Step Rain Shadow Chain）",
        "detail": "① 盛行风（如北美 30°–60° N 西风）将太平洋暖湿水汽吹向海岸山脉（如内华达山脉/喀斯喀特山脉）→ ② 迎风坡受地形抬升（orographic lifting），气压降低导致空气膨胀绝热冷却（adiabatic cooling）→ ③ 达到露点后水汽凝结成云，在迎风坡降下充沛雨雪（如西雅图、温带雨林）→ ④ 耗尽水分的干空气越过山顶在背风坡下沉，气压升高引发绝热压缩增温（adiabatic warming），空气变得炎热干燥，形成大盆地/莫哈韦荒漠等雨影区。"
      },
      {
        "title": "2. 全球经典雨影地理实例（Major APES Rain Shadow Examples）",
        "detail": "美国西部：西风吹越 Sierra Nevada / Cascades → 西侧温带雨林，东侧 Great Basin & Mojave 沙漠；南美南部：西风吹越安第斯山 → 西侧智利湿润，东侧阿根廷巴塔哥尼亚干旱；亚洲：印度洋季风吹越喜马拉雅山 → 南麓印度暴雨，北侧青藏高原与戈壁荒漠。"
      },
      {
        "title": "3. 洋流与海陆热力性质塑造同纬度气候分化（Ocean Currents & Maritime Moderation）",
        "detail": "暖流（如墨西哥湾暖流/北大西洋暖流）向高纬度输送巨量热量并增强蒸发降水，使 51.5° N 的伦敦冬季温和多雨；而同纬度的内陆城市（如加拿大卡尔加里）既失去海洋高比热容缓冲又处落基山背风坡，冬季严寒干燥、年温差悬殊。"
      }
    ],
    "diagram": {
      "type": "apes-rain-shadow-climate",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "海岸山脉地形雨与雨影效应剖面图（Orographic Lifting & Rain Shadow）",
      "axes": "核心模块布局：Ocean 海洋 ｜ Windward 迎风坡 ｜ → Heavy RAIN! ｜ Leeward 背风坡",
      "steps": [
        "1. 第一眼找盛行风箭头方向（W → E）与海洋位置：风从海洋吹向山脉的一侧必为迎风坡（Site A，凉爽多雨、森林茂密）。",
        "2. 追踪迎风坡关键词：上升（rises）→ 膨胀冷却（expands & cools adiabatically）→ 凝结降雨（condenses & precipitates）。",
        "3. 追踪背风坡关键词（Site B）：干空气下沉（dry air descends）→ 压缩增温（compresses & warms adiabatically）→ 相对湿度骤降、干旱荒漠（rain shadow）。",
        "4. 警惕方向翻转题：如果盛行风是 0°–30° 的东风（Trade Winds，如夏威夷山脉或马达加斯加），则东坡为迎风多雨坡、西坡为背风雨影区！"
      ],
      "caption": "判图核心：永远以“盛行风来向”定迎风与背风，绝不死记“左雨右干”；迎风靠绝热冷却降雨，背风靠干空气绝热压缩成旱。"
    },
    "apply": "读图先看风向与海洋定迎风/背风，FRQ 写全“膨胀冷却凝结”与“干空气下沉压缩增温”完整链条，绝热温度计算分清干湿直减率。",
    "applySteps": [
      "步骤 1（由风向定坡向）：结合 Topic 4.5 确认盛行风向——30°–60° 西风自西向东（西坡迎风多雨、东坡背风雨影）；0°–30° 信风自东向西（东坡迎风多雨、西坡背风雨影）。",
      "步骤 2（FRQ 2 高分因果链）：解释雨影区干旱时，切勿只写 'the mountain blocks the rain'，必须写出物理过程：'moist air rises on the windward side, cools adiabatically, condenses, and loses moisture as precipitation; dry air then descends on the leeward side and warms adiabatically, creating arid conditions'。",
      "步骤 3（同纬度气候对比）：若两地纬度几乎相同但温差悬殊，立刻排查三大地理因子——① 距海远近（海水高比热容调温）、② 暖流/寒流、③ 海拔高度与山脉雨影。",
      "步骤 4（绝热计算分段算）：迎风坡未饱和段按干绝热（−10 °C/km），凝结降雨段按湿绝热（−5 °C/km），背风坡干空气下沉全程按干绝热（+10 °C/km）。"
    ]
  },
  "environmental-science:4.9": {
    "rule": "El Niño = weakened trade winds → warm water sloshes east → suppressed Peruvian upwelling (fishery collapse + Peru/S. US floods, Australia/Indonesia drought); La Niña = supercharged normal conditions（厄尔尼诺信风减弱暖水东移：秘鲁停上涌渔业减产多暴雨，澳印尼干旱；拉尼娜则是常态的全面加强版）.",
    "formulas": [
      {
        "label": "海表温度距平与 ONI 判定指标（Oceanic Niño Index SST Anomaly）",
        "expr": "ΔT_SST = T_observed - T_mean  (El Niño ≥ +0.5 °C; La Niña ≤ −0.5 °C)",
        "latex": [
          "\\Delta T_{\\text{SST}} = T_{\\text{observed}} - T_{\\text{30-yr mean}}",
          "\\text{El Niño}: \\Delta T_{\\text{SST}} \\ge +0.5\\,{}^\\circ\\mathrm{C}, \\quad \\text{La Niña}: \\Delta T_{\\text{SST}} \\le -0.5\\,{}^\\circ\\mathrm{C}"
        ],
        "note": "距平值为正代表中东太平洋异常偏暖（El Niño），为负代表中东太平洋异常偏冷（La Niña）；连续 5 个滑动季达标即官方判定。"
      },
      {
        "label": "ENSO 上涌—营养级联与渔业变动率（Upwelling Trophic Chain & % Change）",
        "expr": "% Change = [(Catch_ENSO - Catch_normal) / Catch_normal] × 100%",
        "latex": [
          "\\text{El Niño: } \\downarrow \\text{Trade Winds} \\rightarrow \\text{Deeper E. Pacific Thermocline}",
          "\\rightarrow \\downarrow \\text{Nutrient Upwelling } (\\mathrm{NO}_3^-,\\,\\mathrm{PO}_4^{3-}) \\rightarrow \\downarrow \\text{NPP \\& Fishery}",
          "\\%\\,\\text{Change} = \\frac{C_{\\text{final}} - C_{\\text{initial}}}{C_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "FRQ 2 解释厄尔尼诺渔业减产必须写完整因果链：信风减弱 → 暖水东堆/温跃层加深 → 富含营养盐的冷水上涌受阻 → 浮游植物初级生产力下降 → 鳀鱼食物短缺或迁徙导致渔获暴跌。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 常态年份（Normal / Neutral）：西暖湿、东冷干、上涌旺",
        "detail": "强劲的赤道信风自东向西推着表层暖水在澳大利亚/印尼（西太平洋）堆积，形成低压对流降雨；东太平洋（秘鲁/厄瓜多尔）表层水被吹离海岸，深层富含 NO₃⁻ 与 PO₄³⁻ 的冷水顺势上涌（浅温跃层），养活巨量浮游植物与世界级秘鲁鳀鱼渔场，沿岸保持凉爽干燥。"
      },
      {
        "title": "2. 厄尔尼诺（El Niño）：信风减弱，格局翻转",
        "detail": "赤道信风减弱甚至反向，西太平洋暖水向东回流至南美西岸，东太平洋温跃层显著下压，彻底阻断营养盐冷水上涌 → 秘鲁渔业崩盘、海鸟与海狮大批饿死；暖水伴随强对流东移 → 秘鲁、厄瓜多尔及美国南部/加州暴雨洪涝滑坡，而澳大利亚、印尼与东南亚转入高压持续干旱与森林大火，大西洋因高空风切变增强反而飓风减少。"
      },
      {
        "title": "3. 拉尼娜（La Niña）：超强信风，极端强化常态",
        "detail": "信风比常年更猛烈地向西吹拂，西太平洋暖池更深更暖 → 澳大利亚、印尼及东南亚遭遇严重洪涝与强台风；东太平洋冷水上涌空前旺盛 → 秘鲁渔获丰收且沿岸更加寒冷干旱，美国西南部/南部易发干旱，西北太平洋（华盛顿/俄勒冈）凉爽多雨，大西洋风切变减弱导致大西洋飓风更频繁猛烈。"
      }
    ],
    "diagram": {
      "type": "apes-enso-elnino-lanina",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "赤道太平洋常态、厄尔尼诺与拉尼娜三维对比图（ENSO: Normal vs. El Niño vs. La Niña）",
      "axes": "核心模块布局：Normal Conditions · 常态 ｜ El Niño · 厄尔尼诺 ★ ｜ La Niña · 拉尼娜",
      "steps": [
        "1. 永远记住地理左右方位：图左侧是西太平洋（Australia / Indonesia），图右侧是东太平洋（Peru / Ecuador / Americas）。",
        "2. 第一眼看风向箭头与暖水池：箭头粗长指向左（西）且右侧温跃层很浅、上升箭头粗 = 常态或拉尼娜（最强为拉尼娜）；箭头短弱或转向右（东）、右侧暖水层厚、温跃层变平下压 = 厄尔尼诺。",
        "3. 跟着暖水找降雨云团：表层暖水在哪一侧，低气压与暴雨就在哪一侧；另一侧则为高压干旱区。",
        "4. 盯紧秘鲁沿岸上升流箭头：上升流被切断（El Niño）→ 无营养盐 → 渔业崩塌；上升流增强（La Niña）→ 营养盐丰沛 → 渔业丰产。"
      ],
      "caption": "判图核心：把“拉尼娜”记成“超级常态”，把“厄尔尼诺”记成“暖水与暴雨集体东移、秘鲁上升流停摆”，所有区域气候与生态影响一秒全通！"
    },
    "apply": "先看东太平洋海温距平与信风强弱定相位，再用“暖水在哪雨在哪，上涌断则渔业崩”秒判全球生态与天气影响。",
    "applySteps": [
      "步骤 1（数据表定相位）：看到东太平洋 SST 正距平（偏暖）+ 温跃层变深 + 信风减弱 = El Niño；看到东太平洋 SST 负距平（偏冷）+ 温跃层变浅 + 强西向信风 = La Niña。",
      "步骤 2（严防东西太平洋左右混淆）：在世界地图中，太平洋西岸是亚洲/澳洲（图左侧），太平洋东岸是美洲/秘鲁（图右侧）——审题务必确认指的是“西太平洋”还是“美国西海岸（属东太平洋）”。",
      "步骤 3（FRQ 2 完整得分表述）：描述厄尔尼诺引发渔业减产或经济损失时，必须显式写出 'reduced upwelling of cold, nutrient-rich water → decreased phytoplankton primary productivity → less food for anchovies/fish populations'，切忌只写 'water gets too hot for fish'。",
      "步骤 4（区分全球气候影响）：牢记 El Niño 使美国北部偏暖偏干、美国南部/秘鲁多雨洪涝、澳印尼干旱野火、大西洋飓风减少；La Niña 全部反向。"
    ]
  },
  "environmental-science:5.1": {
    "rule": "When benefits of extra resource use are privatized (+1) while degradation costs are socialized (-1/N), rational short-term self-interest drives total harvest above regeneration and collapses the commons（收益独享、成本公摊必然诱发过度索取；破解公地悲剧靠产权明晰、配额规制或社区共治）.",
    "formulas": [
      {
        "label": "个体边际收益 vs 社会净成本模型（Individual vs. Social Payoff）",
        "expr": "Individual Net Payoff = +B - C/N > 0, while Social Net Payoff = B - C < 0",
        "latex": [
          "\\Delta U_{\\text{individual}} = +B - \\frac{C}{N} > 0",
          "\\Delta U_{\\text{social}} = B - C < 0 \\quad (\\text{when } B < C < N\\cdot B)"
        ],
        "note": "当共享人数 N 较大时，个体多放一头牛或多捕一船鱼获得全部边际收益 +B，却只承担 1/N 的退化成本 C/N，从而产生持续过度开发的理性冲动。"
      },
      {
        "label": "共享资源耗竭年限与过采率（Commons Depletion & Overdraft Rate）",
        "expr": "Net Depletion Rate = Total Extraction - Recharge; Years = Storage / Net Depletion Rate",
        "latex": [
          "D_{\\text{net}} = \\sum_{i=1}^{N} h_i - R_{\\text{recharge}}",
          "t_{\\text{deplete}} = \\frac{S_{\\text{usable}}}{D_{\\text{net}}}"
        ],
        "note": "FRQ 3 计算高频模型：先求和 N 个使用者的总开采量，再减去自然补给率（或自然再生速率），用可用储量除以净亏损速率即得枯竭年数。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 收益私有化与成本社会化的激励错配（Asymmetric Incentive Structure）",
        "detail": "在无监管共享资源中，任何一位使用者若自觉克制开采，资源会被他人抢先取走，自己既损失短期收益又无法避免资源枯竭；相反，加大开采可立即独享 +100% 收益，而生态破坏由 N 位使用者共同分担（每人仅担 1/N），形成“理性个体导致集体灾难”的博弈陷阱。"
      },
      {
        "title": "2. 典型全球与区域公地退化路径（Global & Regional Commons）",
        "detail": "① 公海渔业：跨国捕捞船队竞相捕捞金枪鱼、鳕鱼，引发商业性灭绝；② 大气层：各国与企业免费排放温室气体（CO₂、CH₄）和 SO₂，造成气候变暖与酸沉降；③ 共享含水层（如美国奥加拉拉含水层 Ogallala Aquifer）：众多农场竞相深井抽水灌溉，导致地下水位骤降。"
      },
      {
        "title": "3. 破解公地悲剧的三大制度工具（Three Governance Remedies）",
        "detail": "① 政府规制与市场激励：设立总捕捞限额（TAC）、许可证、碳税/排污权交易（Cap-and-Trade）、渔业 ITQ 配额及环保法规（如 Clean Air Act、Clean Water Act）；② 产权私有化：土地确权使所有者承担过度放牧或滥伐的长期损失；③ 社区自治：本地共同体依靠契约、轮牧监督与违约惩戒实现长期可持续利用（诺奖得主 Elinor Ostrom 证实）。"
      }
    ],
    "diagram": {
      "type": "apes-tragedy-commons",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "公地悲剧激励失衡与治理闭环图（Tragedy of the Commons Dynamics & Solutions）",
      "axes": "左：开放获取下的个体收益/成本不对称 ｜ 中：资源存量跌破再生阈值 ｜ 右：三大治理机制修复平衡",
      "steps": [
        "1. 判断资源属性：先确认该资源是否同时具备“竞争性（用完变少）”与“非排他性（人人可免费取用）”。",
        "2. 识别激励失衡：核查个体行为是否表现为“收益归己、破坏归众”，从而导致总索取量超过自然再生率。",
        "3. 甄别有效治理：选择能将外部成本内部化或限制总开采量的政策（配额、许可证、税费、产权、社区共治），果断排除单纯补贴捕捞/抽水的错误选项。"
      ],
      "caption": "核心判据：公地悲剧的根源不是人类“非理性”，恰恰是缺乏规则约束下的“短期个体理性”与“长期集体利益”的根本冲突。"
    },
    "apply": "紧扣“辨公地属性 → 析成本收益不对称 → 选内部化制度解 → 算净耗竭速率”四步法，直击 MCQ 与 FRQ 2 环境解决方案得分点。",
    "applySteps": [
      "步骤 1（精准定义公地悲剧）：FRQ 作答时必须明确写出“individuals act in their own self-interest on a shared, unregulated resource, causing depletion/degradation”，不可笼统写 'people ruin nature'。",
      "步骤 2（识别真假公地）：私有农田因地主管理不善退化不是公地悲剧；真正典型案例是公海渔场、共享含水层、公共牧场、国家公园拥堵与大气层温室气体排放。",
      "步骤 3（评估政策有效性）：在 FRQ 2 中提出解决方案时，必须写清具体可执行的机制（如设定捕捞许可证上限、征收碳税/排污费、建立 ITQ 交易配额、明确私有产权或由地方渔业合作社共同监督），并说明它如何约束总开采量低于再生速率。",
      "步骤 4（FRQ 3 储量耗竭计算）：列出“总开采量 = 单户用量 × 户数”，再减去“自然补给量”，每步保留单位（如 m³/yr 或 tons/yr），避免忘记扣除自然补给率。"
    ]
  },
  "environmental-science:5.2": {
    "rule": "Clearcutting removes canopy shade, root stabilization, and carbon storage all at once—raising soil and stream temperatures, accelerating erosion and flooding, and turning a carbon sink into a CO₂ source（皆伐去冠断根又失碳：水温升而溶氧降，侵蚀洪涝齐加剧，林地由碳汇变碳源）.",
    "formulas": [
      {
        "label": "毁林与焚烧碳释放换算（Deforestation Carbon to CO₂ Release）",
        "expr": "Mass CO₂ = Area × Carbon Density × (44 / 12)",
        "latex": [
          "m_{\\mathrm{CO}_2} = A \\times C_{\\text{density}} \\times \\frac{44}{12} \\approx A \\times C_{\\text{density}} \\times 3.67"
        ],
        "note": "碳（C，原子量 12）完全氧化燃烧或分解为 CO₂（分子量 44）时质量乘以 44/12 ≈ 3.67；计算时先看清题目给的是 metric tons of C 还是 metric tons of CO₂。"
      },
      {
        "label": "森林流域水量平衡方程（Watershed Water Balance）",
        "expr": "Runoff (Q) = Precipitation (P) - Evapotranspiration (ET) - Infiltration (I)",
        "latex": [
          "Q_{\\text{runoff}} = P - ET - I"
        ],
        "note": "皆伐后蒸腾作用 ET 与林冠截留/下渗 I 同步大幅下降，相同降水量 P 下地表径流 Q 骤增，直接导致下游洪水频发与河道侵蚀。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 林冠消失 → 太阳直射 → 地表与溪流升温 → 溶解氧骤降（Canopy Loss & Thermal Cascade）",
        "detail": "树木林冠原本为森林地表与溪流提供遮阴；皆伐后太阳辐射直射裸土与水面，导致土壤干燥升温、溪流温度上升。由于氧气在水中的溶解度随水温升高而降低，且高温提高水生生物代谢耗氧，冷水鱼类（如鳟鱼、鲑鱼）因缺氧而大量减少。"
      },
      {
        "title": "2. 根系死亡与表土裸露 → 侵蚀、浑浊度升高与洪涝（Root Loss, Erosion & Flooding）",
        "detail": "失去枝叶缓冲雨滴冲击与根系固土后，降雨直接冲刷表土，使土壤养分（如 NO₃⁻、Ca²⁺）随地表径流大量流失（参照经典的 Hubbard Brook 实验），泥沙入河推高水体浑浊度（turbidity），阻挡阳光抑制沉水植物光合作用；同时蒸腾与下渗减弱引发高洪峰径流与滑坡。"
      },
      {
        "title": "3. 碳储存与大气净化功能丧失（Carbon Release & Air Quality Decline）",
        "detail": "森林树木通过叶片气孔吸收 O₃、SO₂、NO₂ 并截留颗粒物（PM），同时将大量碳固定在木质部与腐殖质中。皆伐并焚烧残留枝丫（slash）或加速暴露土壤有机质分解，会将储存碳转化为 CO₂ 释放到大气中，并削弱区域空气净化能力（EIN-2.B.2）。"
      }
    ],
    "diagram": {
      "type": "apes-clearcutting",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "完整森林 vs 皆伐流域生态水文对比图（Intact Forest vs. Clearcut Watershed）",
      "axes": "左：完整多龄林（遮阴、深根、碳汇、清澈冷水） ｜ 右：皆伐裸地（高温、侵蚀、浑浊洪水、CO₂ 释放）",
      "steps": [
        "1. 看水文箭头：皆伐侧蒸腾（ET）与下渗变细，地表径流（runoff）箭头明显加粗，指向洪水与滑坡风险。",
        "2. 看溪流指标：裸露河段太阳直射 → 水温升高 → 溶解氧（DO）下降；泥沙冲入 → 浑浊度上升 → 光合作用受阻。",
        "3. 看大气交换：完整林冠标注“吸收 CO₂ 与空气污染物”，皆伐/焚烧侧标注“CO₂ 净释放”，体现碳汇向碳源的逆转。"
      ],
      "caption": "高频因果链：皆伐同时触发物理（水温↑、洪水↑）、化学（养分淋失、DO↓、CO₂↑）与生物（栖息地丧失、单龄林生物多样性下降）三重退化。"
    },
    "apply": "答题遵循“经济收益 vs 生态代价二分法”，FRQ 务必写清“具体物理/化学链路”，绝不笼统说 'harms the ecosystem'。",
    "applySteps": [
      "步骤 1（兼顾正反两面）：若题目要求描述皆伐的经济优势（EIN-2.B.1），准确写出：一次性高效采收全部木材、机械作业成本低、短期利润高、易于统一补种速生经济林。",
      "步骤 2（展开完整水生因果链）：解释皆伐如何影响下游鱼类时，必须连写至少两步机制——例如“林冠消失 → 溪流受阳光直射水温升高 → 水体溶解氧（DO）下降 → 鱼类窒息死亡”，或“根系丧失 → 土壤侵蚀泥沙入河 → 浑浊度升高 → 遮蔽阳光降低沉水植物光合作用并堵塞鱼鳃”。",
      "步骤 3（链接碳循环与空气质量）：紧扣 EIN-2.B.2，强调树木既吸收空气污染物又固碳；砍伐减少光合碳吸收，焚烧或腐烂枯枝释放 CO₂，加剧温室效应。",
      "步骤 4（FRQ 3 数据/碳量计算）：读清表格单位（mg/L、kg/ha、metric tons C vs CO₂），按百分比变化公式或 44/12 碳氧质量比规范列式。"
    ]
  },
  "environmental-science:5.3": {
    "rule": "The Green Revolution traded higher fossil-fuel, water, and chemical inputs for dramatic gains in yield per hectare—preventing famine and sparing some wild land from plowing, yet amplifying CO₂ emissions, monoculture vulnerability, and runoff pollution（绿色革命以化石能源、水肥农药的高投入换取单产飞跃，既缓解饥荒，也加深碳排放、单一栽培脆弱性与水土污染）.",
    "formulas": [
      {
        "label": "农业能量补贴比（Agricultural Energy Subsidy Ratio）",
        "expr": "Energy Subsidy = Fossil Fuel Energy Input (kcal) / Food Energy Output (kcal)",
        "latex": [
          "\\text{Energy Subsidy} = \\frac{E_{\\text{fossil input}}}{E_{\\text{food output}}}"
        ],
        "note": "传统人力/畜力农业能量补贴 < 1（产出大于投入），而现代机械化工业农业的能量补贴常达 5–10 kcal 化石能 / 1 kcal 食物能（含化肥制造、农机柴油、灌溉提水与冷链运输）。"
      },
      {
        "label": "绿色革命单产增长百分比（Crop Yield Percent Change）",
        "expr": "% Change = [(Yield_new - Yield_old) / Yield_old] × 100%",
        "latex": [
          "\\%\\,\\Delta \\text{Yield} = \\frac{Y_{\\text{new}} - Y_{\\text{old}}}{Y_{\\text{old}}} \\times 100\\%"
        ],
        "note": "FRQ 3 与 MCQ 经典考点：分母必须是初始基准产量 Y_old；同样适用于计算单位耕地养活人口数或粮食产出增幅。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 五大技术支柱协同推高单位面积产量（Five-Pillar Yield Synergy）",
        "detail": "高产矮秆品种（HYVs）和 GMOs 将更多光合产物分配给谷粒而非高茎秆（抗倒伏），但它们需要充足的合成氮磷钾肥与稳定灌溉才能兑现高产潜力；大规模单一连片种植便于机械化播种收割，但也需要化学农药压制暴发性病虫害（EIN-2.C.1）。"
      },
      {
        "title": "2. 机械化与化石能源深度绑定（Mechanization & Fossil Fuel Dependence）",
        "detail": "拖拉机、联合收割机和灌溉水泵大幅提高人均产出并降低大农场单位成本（规模经济），使农业利润提高；然而从农机燃油燃烧、哈伯法（Haber-Bosch）以天然气合成氨肥到农药化工生产与农产品长途运输，全链条高度依赖化石燃料，持续推高温室气体排放并造成重型机械压实土壤（soil compaction）（EIN-2.C.2）。"
      },
      {
        "title": "3. 生态与社会双重权衡（Ecological & Socioeconomic Trade-Offs）",
        "detail": "积极面：每公顷产量翻倍在人口激增背景下避免了大片热带林地与草原被开垦（land sparing）并拯救了数亿人免于饥荒。消极面：单一栽培削弱作物遗传多样性与抗病力；高成本种子、化肥与农机排挤小农户；化肥流失、含水层超采与农药抗药性成为 Unit 5 后续核心环境议题。"
      }
    ],
    "diagram": {
      "type": "apes-green-revolution",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "绿色革命投入—产出与双刃剑权衡图（Green Revolution Inputs, Yields & Trade-Offs）",
      "axes": "左：五大工业化投入（机械/GMO/化肥/灌溉/农药） ｜ 右上：正向收益（单产↑、利润↑、缓解饥荒） ｜ 右下：负向代价（化石燃料↑、单一栽培、水土污染）",
      "steps": [
        "1. 识别投入链：看题干提及五大要素中的哪一项（如机械化、合成氮肥、单一种植高产品种）。",
        "2. 精准挂钩正负结果：机械化→效率利润↑ vs 化石燃料依赖↑/土壤压实；高产单一栽培→收割便捷产量↑ vs 遗传多样性↓/病虫害脆弱性↑。",
        "3. 审视文本立场（Skill 3.B）：若阅读材料仅歌颂产量或仅批判生态破坏，识别作者隐含的前提假设（如假设能源无限廉价，或假设低投入传统农业足以养活 80 亿人口）。"
      ],
      "caption": "考纲核心（Skill 3.B）：绿色革命既非“纯善”也非“纯恶”，APES 极爱考查在粮食安全与化石燃料/生态代价之间权衡作者观点与假设。"
    },
    "apply": "紧扣“辨五要素 → 析正反权衡 → 审文本视角（3.B）→ 验增长率/能量补贴”四步策略。",
    "applySteps": [
      "步骤 1（熟记 CED 机械化双面性）：只要题目考查农业机械化（EIN-2.C.2），必答两点——正面：提高劳动效率与大农场利润；负面：加剧化石燃料消耗、CO₂ 排放与重型机械导致的土壤压实（soil compaction）。",
      "步骤 2（攻克 Skill 3.B 文本分析题）：阅读有关绿色革命的评论短文时，先圈出作者主旨立场（支持工业化高产 vs 倡导小农生态农业），再找出其未明说的前提假设（assumption），区分事实陈述与价值判断。",
      "步骤 3（连接单一种植与生态后果）：将 monocropping 与机械化收割效率绑定，同时指出其引发的三大隐患——遗传多样性下降、害虫爆发风险上升、特定土壤养分耗竭。",
      "步骤 4（规范计算能量补贴与单产增幅）：计算百分比增长时务必以旧产量为分母；能量补贴比大于 1 意味着输入的化石能源多于产出的食物卡路里。"
    ]
  },
  "environmental-science:5.4": {
    "rule": "Tilling exposes topsoil to erosion and CO₂ oxidation, slash-and-burn trades rainforests for short-lived ash nutrients and smoke emissions, and excess fertilizers fuel cultural eutrophication and N₂O emissions（翻耕促侵蚀与失碳，刀耕火种焚林暂肥后速贫，过量施肥致水体富营养化与 N₂O 排放）.",
    "formulas": [
      {
        "label": "农田氮磷径流流失估算（Agricultural Nutrient Runoff Load）",
        "expr": "N_runoff = Application Rate × Area × Loss Fraction",
        "latex": [
          "M_{\\text{runoff}} = R_{\\text{applied}} \\times A \\times f_{\\text{loss}}"
        ],
        "note": "合成氮肥中带负电的 NO₃⁻ 不易被带负电的黏土颗粒吸附，极易随雨水和灌溉淋失进入地下水（引发蓝婴症）和河口（引发藻华）。"
      },
      {
        "label": "土壤净损益平衡（Net Topsoil Balance）",
        "expr": "Net Soil Change = Formation Rate - Erosion Rate",
        "latex": [
          "\\Delta S_{\\text{soil}} = R_{\\text{formation}} - R_{\\text{erosion}}"
        ],
        "note": "自然成土速率极慢（约 0.5–1 metric ton/ha·yr），常规深翻坡地侵蚀速率可达 10–30 metric tons/ha·yr，远超成土速率造成不可逆的表土退化。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 常规翻耕破坏团粒与土壤碳库（Tilling Degradation Chain）",
        "detail": "机械深翻打碎土壤团粒与真菌菌丝网络、清除地表残茬保护层，使雨水直接击打表土形成结皮并加剧风蚀水蚀（如 1930 年代美国 Dust Bowl）；同时将深层富碳有机质翻至地表暴露于氧气中，加速好氧微生物呼吸，释放大量 CO₂ 并降低土壤保水保肥能力。"
      },
      {
        "title": "2. 热带刀耕火种的“短暂肥力陷阱”（Slash-and-Burn Nutrient Exhaustion）",
        "detail": "热带雨林的绝大部分养分储存在活体植被而非贫瘠风化的氧化土（oxisols）中。砍树焚烧一方面释放 CO₂、CO、NOₓ 与 PM₂.₅，另一方面将植物养分转化为碱性草木灰短暂肥沃表土；但由于缺乏植被截留与腐殖质保肥，热带暴雨在 2–3 年内就会将养分淋失冲刷殆尽，迫使农民弃耕并继续毁林开荒。"
      },
      {
        "title": "3. 过量施肥 → 富营养化死区与 N₂O 温室排放（Fertilizer Runoff & Hypoxia）",
        "detail": "未被作物吸收的合成氮肥（NO₃⁻）与磷肥（PO₄³⁻）随农田径流进入湖泊和河口（如密西西比河流入墨西哥湾）→ 藻类暴发遮挡水下阳光 → 藻类与沉水植物死亡 → 好氧分解菌大量繁殖推高生化需氧量（BOD）→ 溶解氧（DO）骤降至 < 2 mg/L 形成缺氧死区（hypoxic dead zone）；同时厌氧反硝化作用还将过量氮肥转化为强效温室气体 N₂O。"
      }
    ],
    "diagram": {
      "type": "apes-ag-impacts",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "三大破坏性农作方式因果路径图（Tilling, Slash-and-Burn & Fertilizer Impacts）",
      "axes": "上：翻耕→侵蚀/CO₂氧化 ｜ 中：刀耕火种→毁林/烟尘/灰分速失 ｜ 下：过量施肥→藻华/高BOD/缺氧死区",
      "steps": [
        "1. 区分三种农作主因：看到“翻土/裸露残茬”锁定 Tilling；看到“砍烧热带林/草木灰暂肥”锁定 Slash-and-Burn；看到“合成氮磷/藻华死区”锁定 Fertilizer runoff。",
        "2. 补全水体缺氧中间环节：绝不能跳过“分解菌耗氧”，正确链条是：肥料入水 → 藻华 → 藻类死亡 → 细菌分解耗氧（BOD↑）→ DO↓ → 鱼类死亡。",
        "3. 对比合成肥与有机肥：两者过量都会造成径流富营养化，但有机肥额外提供腐殖质（humus）改良土壤结构与保水性，而合成肥不增有机质且生产耗化石燃料。"
      ],
      "caption": "高频失分预警：富营养化并非“藻类直接吸干氧气”致鱼死亡，而是藻类死亡后由好氧分解菌消耗溶解氧引发缺氧！"
    },
    "apply": "牢记 EIN-2.D.1 三大破坏性农作机制，答题时将“土地端操作”与“大气/水体端具体污染物”一一挂钩。",
    "applySteps": [
      "步骤 1（精准回应翻耕题）：点出翻耕的两大核心后果——① 破坏团粒与根系使表土暴露于风蚀/水蚀；② 暴露有机质增加微生物有氧分解，释放 CO₂ 并削减土壤肥力。",
      "步骤 2（精准回应刀耕火种题）：同时交代大气后果（燃烧释放 CO₂、PM、CO）与土壤后果（草木灰短暂供肥后在热带暴雨下迅速淋失、土地迅速退化被迫迁徙再毁林）。",
      "步骤 3（FRQ 2 富营养化满分链条）：写全“excess N/P runoff → algal bloom → algae die and sink → aerobic bacteria decompose dead algae (high BOD) → dissolved oxygen drops (hypoxia) → fish kills”，每步衔接严密不跳步。",
      "步骤 4（FRQ 3 化肥流失计算）：用“总施肥量 = 施肥速率 × 面积”再乘以流失比例，统一 kg 与 metric tons 换算（1 metric ton = 1,000 kg）。"
    ]
  },
  "environmental-science:5.5": {
    "rule": "Irrigation efficiency rises from furrow (~67% efficient, ~1/3 lost) → flood (~70–80% efficient, ~20%+ lost & high waterlogging) → spray (~75–85%+ efficient, ≤1/4 lost) → drip (~95% efficient, ~5% lost, highest upfront cost); excess irrigation triggers root-suffocating waterlogging, evaporative salinization, and aquifer overdraft（灌溉效率由低到高：沟灌 < 漫灌 < 喷灌［CED 明确指出喷灌失水 ≤1/4，效率高于漫灌与沟灌］ < 滴灌［仅损 ~5%］；过度灌溉致涝渍、盐碱化与奥加拉拉含水层超采）.",
    "formulas": [
      {
        "label": "灌溉用水效率与实际取水量（Irrigation Efficiency & Applied Water）",
        "expr": "V_applied = V_crop / η,   where η = 1 - f_loss",
        "latex": [
          "V_{\\text{applied}} = \\frac{V_{\\text{crop}}}{\\eta} = \\frac{V_{\\text{crop}}}{1 - f_{\\text{loss}}}",
          "V_{\\text{saved}} = V_{\\text{applied, old}} - V_{\\text{applied, new}}"
        ],
        "note": "严格遵循官方 APES CED（EIN-2.F.2–5）：Furrow 损失约 1/3（效率 ~67%），Flood 损失约 20%+ 且极易引发水涝（效率 ~70–80%），Spray 损失 ≤1/4（效率 ~75–85%+，CED 明确界定喷灌效率高于漫灌与沟灌），Drip 仅损失约 5%（效率 ~95%，最节水）。"
      },
      {
        "label": "盐碱化表土盐分累积估算（Salinization Salt Load）",
        "expr": "Salt Deposited = V_irrigation × C_salt",
        "latex": [
          "M_{\\text{salt}} = V_{\\text{irrigation}} \\times C_{\\text{salt}}"
        ],
        "note": "地下水中含微量溶解盐类；纯水蒸发进入大气而盐分全部滞留在表土根区，干旱半干旱区连年灌溉会导致盐分飙升至作物致死浓度。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 四种灌溉方式的效率、成本与能耗权衡（Four-Method Trade-Off Matrix）",
        "detail": "沟灌（Furrow，失水 ~1/3）与漫灌（Flood，失水 ~20%+）依赖重力自流、建设廉价，但蒸发径流损失大且漫灌极易造成涝渍；喷灌（Spray，失水 ≤1/4，约 15–25%）按 CED EIN-2.F.4 效率高于沟灌与漫灌，但需要水泵加压，设备与能源成本较高；滴灌（Drip，失水仅 ~5%）直达根区，效率最高且显著减轻涝渍与盐碱化，缺点是管网前期投资高、滴头易堵塞且不便重型犁耕。"
      },
      {
        "title": "2. 涝渍（Waterlogging）与盐碱化（Salinization）的双重根区致害机制",
        "detail": "① 涝渍：过量灌水填满土壤孔隙并抬高地下水位，挤出土壤空气，植物根部无法获取 O₂ 进行有氧呼吸，导致根系腐烂窒息；② 盐碱化：干旱气候下强烈蒸发带走纯 H₂O，将灌溉地下水中的 Na⁺、Cl⁻、Ca²⁺ 等盐类浓缩留在表土，形成高渗环境使作物根系难以吸水甚至反渗脱水死亡。改良办法包括改用滴灌、铺设地下排水管、种植耐盐作物或用足量淡水淋洗（flushing）。"
      },
      {
        "title": "3. 奥加拉拉含水层超采与地面沉降（Ogallala Aquifer Overdraft）",
        "detail": "美国中部大平原的奥加拉拉含水层（Ogallala Aquifer）属古地质时期蓄积的浅层/半封闭含水层，自然补给极慢；大型圆形中心支轴喷灌（center-pivot spray irrigation）长期远超补给率抽水，造成地下水位持续暴跌、水井干涸、抽水能耗飙升，在部分松散含水层地区还会引发地面沉降（land subsidence）与沿海海水倒灌。"
      }
    ],
    "diagram": {
      "type": "apes-irrigation-methods",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "四种农业灌溉效率与涝渍/盐碱化机制对比图（Four Irrigation Methods, Waterlogging & Salinization）",
      "axes": "上栏四级效率递增卡片：1. Furrow（~65–67%）→ 2. Flood（~70–80%）→ 3. Spray（~75–85%+，失水 ≤1/4）→ 4. Drip（~95% ★）；下栏：涝渍、盐碱化与奥加拉拉含水层超采警示",
      "steps": [
        "1. 记准 CED 官方效率递增顺序：Furrow（沟灌，失水 ~1/3）< Flood（漫灌，失水 ~20%+ 且易涝渍）< Spray（喷灌，失水 ≤1/4，CED EIN-2.F.4 明确指出其效率高于漫灌与沟灌）< Drip（滴灌，失水仅 ~5%，最高效但初始成本最高）。",
        "2. 精准区分涝渍与盐碱化：看到“water table rises / roots lack O₂”立判 Waterlogging（涝渍）；看到“evaporation leaves dissolved salts behind in topsoil”立判 Salinization（盐碱化）。",
        "3. 解节水计算题：用作物根系净需水量除以灌溉效率 η（V_applied = V_crop / η），相减即得喷灌改滴灌每年节约的地下水抽水量。"
      ],
      "caption": "考纲权威口径（EIN-2.F.2–5）：效率由低到高依次为 Furrow < Flood < Spray（失水 ≤1/4，耗能与造价高于重力漫灌）< Drip（失水 ~5%，最节水防盐碱但前期造价最高）。"
    },
    "apply": "答题遵循“CED 数值精准匹配 → 涝渍/盐碱化机制二选一 → 滴灌优缺点双向评价 → 节水定量计算”四步法。",
    "applySteps": [
      "步骤 1（背准四大灌溉特征）：回答 Skill 7.C 优缺点对比题时，任何一种方法都要能说出至少一个优点和一个缺点（如滴灌：最节水 95% 效率且减盐碱，但初期造价高、滴头易堵）。",
      "步骤 2（明确写出涝渍的氧气机制）：FRQ 解释 waterlogging 绝不能只说 'too much water kills plants'，必须精准写出 'saturates soil pores / raises water table, depriving plant roots of oxygen (O₂) needed for cellular respiration'。",
      "步骤 3（明确写出盐碱化的蒸发机制）：FRQ 解释 salinization 必须点明“irrigation water contains dissolved salts → water evaporates from soil surface → salts remain behind and accumulate to toxic levels”。",
      "步骤 4（含水层保护建议）：涉及 Ogallala Aquifer 枯竭时，推荐改用滴灌、改种耐旱作物（drought-tolerant crops）、实施夜间灌溉降蒸发、安装土壤湿度传感器或征收抽水配额费用。"
    ]
  },
  "environmental-science:5.6": {
    "rule": "Pesticides do not cause mutations—they act as a selective pressure favoring pre-existing resistant pests (the pesticide treadmill), while uniform GMO monocultures raise yields at the cost of lower crop genetic diversity（农药不诱导定向变异，而是筛选早已存在的抗药基因；转基因作物虽降虫害却易削弱作物遗传多样性）.",
    "formulas": [
      {
        "label": "抗药基因频率演化模型（Resistance Survival Fraction）",
        "expr": "Surviving Resistant Fraction = N_resistant / (N_resistant + N_susceptible_surviving)",
        "latex": [
          "f_{R,\\,t+1} = \\frac{N_R \\cdot s_R}{N_R \\cdot s_R + N_S \\cdot s_S}"
        ],
        "note": "当敏感型存活率 s_S 极低（如 0.01）而抗药型存活率 s_R 较高（如 0.80）时，即便初始抗药个体仅占 1%，只需几代高强度喷药即可占领整个种群。"
      },
      {
        "label": "施药成本与产量净收益模型（Pest Control Net Return）",
        "expr": "Net Return = (Protected Yield × Price) - Chemical & Application Cost",
        "latex": [
          "\\text{Net Return} = (Y_{\\text{protected}} \\times P) - C_{\\text{pesticide}}"
        ],
        "note": "陷入农药跑步机后，化学投入成本 C_pesticide 持续攀升而增产边际效益递减，最终迫使农场转向综合虫害治理（IPM）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 害虫抗药性演化四步机制（Four-Step Resistance Selection）",
        "detail": "① 自然害虫种群内部原本就存在随机遗传变异，极少数个体天然携带可解毒或耐受该农药的基因；② 喷洒农药杀死 95%–99% 的敏感个体；③ 幸存的抗药个体缺乏竞争且大量繁殖，将抗药基因遗传给下一代；④ 数代重复喷洒后，绝大多数害虫变为抗药型，迫使农民加量或换药，陷入“农药跑步机”。"
      },
      {
        "title": "2. 广谱杀虫剂与次级害虫爆发（Non-Target Harm & Secondary Pest Outbreak）",
        "detail": "广谱杀虫剂同时杀灭蜜蜂等授粉者以及瓢虫、寄生蜂等天敌；由于植食性害虫通常属于繁殖极快的 r-策略物种，其种群恢复远快于天敌，失去天敌压制后原本次要的害虫反而大爆发（pest resurgence / secondary pest outbreak）。"
      },
      {
        "title": "3. 转基因抗虫/抗除草剂作物的双刃剑（GM Crops: Benefits vs. Genetic Diversity Loss）",
        "detail": "优势：Bt 玉米/棉花自身表达苏云金芽孢杆菌毒蛋白，精准毒杀啃食叶片的鳞翅目幼虫，可减少广谱化学杀虫剂喷洒并提升单产。代价：大面积种植少数高度一致的转基因商业品系会导致作物遗传多样性急剧丧失（EIN-2.G.2），一旦遭遇新型真菌或病毒便可能全军覆没；同时连续种植 Bt 作物也会选育出抗 Bt 害虫，抗草甘膦（Roundup Ready）作物则会促使除草剂用量上升并催生抗除草剂“超级杂草（superweeds）”。"
      }
    ],
    "diagram": {
      "type": "apes-pest-control",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "农药抗药性选择演化与转基因作物权衡图（Pesticide Resistance Selection & GM Crop Trade-Offs）",
      "axes": "左：第 1 代 → 喷药筛选 → 幸存繁殖 → 第 N 代抗药种群（Pesticide Treadmill） ｜ 右：GMO 抗虫增产 vs 遗传多样性下降",
      "steps": [
        "1. 紧盯演化第一帧：图中喷药前就必须已有极少数不同颜色的抗药个体——记住变异先于选择，农药只是“筛子”而非“诱变剂”。",
        "2. 追踪世代比例变化：每次喷药后敏感个体锐减、抗药比例跃升，对应“农药跑步机”失灵曲线。",
        "3. 识别 GMO 两大核心权衡：提高抗虫抗病性与单产（利） vs 作物遗传多样性下降、超级杂草与抗 Bt 害虫风险（弊）。"
      ],
      "caption": "生物演化铁律（APES 必考）：害虫产生抗药性是“已有抗药基因的个体被农药筛选存活并繁殖”，绝不是“单个害虫接触农药后学会免疫或发生定向突变”！"
    },
    "apply": "答题牢记“先变异后选择、区分农药类别、评价 GMO 遗传多样性代价、推荐轮换/庇护所/IPM”四大铁律。",
    "applySteps": [
      "步骤 1（演化表述防扣分）：FRQ 解释抗药性时务必写清三要素：① pre-existing genetic variation（原有遗传变异）→ ② resistant individuals survive pesticide application（抗药个体存活）→ ③ survivors reproduce and pass resistance genes to offspring（繁殖传递抗药基因）。",
      "步骤 2（严禁拉马克式错误表述）：绝不可写 'pests adapt/mutate in order to survive the pesticide' 或 'pests build up immunity like a vaccine'，阅卷直接判零分。",
      "步骤 3（回应 Skill 7.E 提出解决方案）：针对农药抗药性或 Bt 抗性问题，推荐精准可行的对策：如轮换不同作用机制的农药、在 Bt 田旁种植非 Bt 庇护所（refuges）稀释抗性基因、保留传统作物品种与种子库维持遗传多样性，或转向综合虫害治理（IPM）。",
      "步骤 4（辨清农药靶标类别）：Herbicide（除草剂杀杂草）、Insecticide（杀虫剂杀昆虫）、Fungicide（杀菌剂杀真菌）、Rodenticide（杀鼠剂杀鼠类），切勿张冠李戴。"
    ]
  },
  "environmental-science:5.7": {
    "rule": "Because of the ~10% trophic energy transfer rule, meat—especially beef—demands vastly more land, water, and energy per gram of protein than plants; CAFOs trade space and price for manure pollution and antibiotic resistance, while unmanaged grazing risks overgrazing and desertification（10% 能量定律使肉类水土能耗远超植物；CAFO 省地廉价但粪污与耐药性严峻，自由放牧抗药低却占地广且怕超载荒漠化）.",
    "formulas": [
      {
        "label": "饲料转化率与营养级效率（Feed Conversion Ratio, FCR）",
        "expr": "FCR = kg Grain Feed Input / kg Edible Meat Output",
        "latex": [
          "\\text{FCR} = \\frac{m_{\\text{feed}}}{m_{\\text{meat}}}"
        ],
        "note": "典型数量级：牛肉约 7–10 kg 饲料/kg 肉，猪肉约 3–4，禽肉约 1.8–2.0；FCR 越高，每克蛋白所需的耕地、灌溉水与化肥足迹越庞大。"
      },
      {
        "label": "饮食转型资源与排放节减量（Dietary Shift Resource Savings）",
        "expr": "Savings = (Resource_meat - Resource_plant) × Mass_shifted",
        "latex": [
          "\\Delta R_{\\text{saved}} = (r_{\\text{meat}} - r_{\\text{plant}}) \\times M_{\\text{shifted}}"
        ],
        "note": "FRQ 3 高频计算：计算某家庭或学校每周将一定重量牛肉替换为豆类/植物蛋白后，全年节约的淡水升数、耕地面积或减排的 kg CO₂e。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 生态能量金字塔决定肉类的超高水土足迹（Trophic Inefficiency of Meat）",
        "detail": "恒温哺乳动物（如牛、猪）将绝大部分摄入的饲料能量消耗于维持体温、代谢呼吸与粪便排出，仅有一小部分转化为可食用肌肉蛋白（遵循 Unit 1 的 10% 能量定律）。因此直接食用豆类、谷物等初级生产者比“先种玉米大豆喂牛再吃牛肉”节约约 80%–95% 的耕地与灌溉水（EIN-2.I.1）。"
      },
      {
        "title": "2. CAFOs 的经济效率 vs 污染与耐药危机（CAFO Trade-Offs）",
        "detail": "高密度圈养加高能量谷物/大豆育肥显著缩短出栏周期、降低土地占用与肉类零售价；但数万头牲畜集中排泄产生巨量液态粪污池（manure lagoons），暴雨溢流或渗漏会将高浓度 NO₃⁻、PO₄³⁻、NH₃、高 BOD 有机物与大肠杆菌排入河流；同时拥挤环境迫使常规在饲料中添加抗生素，通过自然选择加速耐药菌株传播至人类（EIN-2.I.2）。"
      },
      {
        "title": "3. 自由放牧、过度放牧与荒漠化链条（Grazing & Desertification）",
        "detail": "管理良好的草饲/轮牧系统不需耕地种饲料、不用常规抗生素、牲畜粪便直接还田肥沃草地（EIN-2.I.3）。但如果放牧密度超过草场承载力（overgrazing），牲畜啃食草根且蹄踏压实土壤，植被覆被丧失导致风蚀水蚀加剧与水分无法下渗，在半干旱地区最终演变为不可逆的荒漠化（desertification，EIN-2.I.4–5）。"
      }
    ],
    "diagram": {
      "type": "apes-meat-production",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "CAFOs vs 自由放牧与膳食蛋白资源足迹对比图（CAFOs vs. Free-Range & Protein Footprints）",
      "axes": "左：牛肉/猪肉/禽肉/豆类每 100 g 蛋白耗地/耗水/温室气体柱状图 ｜ 右：CAFOs 与自由放牧优缺点对照",
      "steps": [
        "1. 读数据表先找物种差异：反刍动物（牛、羊）因肠道发酵排放大量 CH₄ 且 FCR 最高，水土碳足迹远远高于禽肉和植物蛋白。",
        "2. 精准对比 CAFO 与自由放牧：CAFO 赢在“低价格、省占地”，输在“粪污塘污染水体、抗生素耐药性、高谷物耗能”；自由放牧反之，且怕过度放牧致荒漠化。",
        "3. 记忆减肉四大红利（EIN-2.I.6）：减排 CO₂/CH₄/N₂O、节约淡水、减少抗生素与生长激素使用、保护表土。"
      ],
      "caption": "核心辨析：自由放牧并非“零缺点”——它占地远超 CAFO 且肉价昂贵，若缺乏轮牧管理还会直接引发过度放牧与荒漠化！"
    },
    "apply": "紧扣“10% 营养级原理解释高足迹 → CAFO/放牧双向对比 → 过度放牧连荒漠化 → 减肉四重收益”答题框架。",
    "applySteps": [
      "步骤 1（数据解释题 Skill 5.E）：面对不同蛋白源的水土碳足迹表格时，务必用“热力学第二定律 / 10% 能量传递效率（feed conversion inefficiency）”解释为什么动物蛋白远高于植物蛋白，并用“反刍动物肠道发酵产 CH₄”解释为什么牛肉远高于鸡肉。",
      "步骤 2（CAFOs 优缺点写全）：FRQ 问 CAFO 优点答“economic efficiency / lower consumer meat prices / less land per animal”；问缺点写具体机制——“manure lagoon runoff causing eutrophication & pathogens”与“routine antibiotic use selecting for antibiotic-resistant bacteria”。",
      "步骤 3（区分过度放牧与荒漠化）：写清因果顺序——too many livestock (overgrazing) → loss of vegetation & root cover + soil compaction → severe wind/water erosion & lower water retention → desertification in arid/semiarid regions。",
      "步骤 4（FRQ 3 膳食替换计算）：先核对数据表基准单位是“per kg food”还是“per 100 g protein”，再乘以人数与周数（52 周/年或题目给定周数），全程保留单位。"
    ]
  },
  "environmental-science:5.8": {
    "rule": "Overfishing depletes spawning stocks, destroys benthic habitats via bottom trawling, kills non-target wildlife as bycatch, and collapses local food security—requiring science-based quotas (ITQs), MPAs, and selective gear to recover（过度捕捞致鱼群枯竭、底栖摧毁、兼捕剧增与生计受损；治理靠科学配额、海洋保护区与选择性渔具）.",
    "formulas": [
      {
        "label": "单位捕捞努力量渔获量（Catch Per Unit Effort, CPUE）",
        "expr": "CPUE = Total Catch / Fishing Effort (e.g., kg / boat-day)",
        "latex": [
          "\\text{CPUE} = \\frac{\\text{Total Catch}}{\\text{Fishing Effort}}"
        ],
        "note": "重要监测指标：即使渔船数量翻倍使总渔获量暂时持平，只要 CPUE 持续下滑，就表明底层鱼群生物量正在急剧萎缩！"
      },
      {
        "label": "鱼群存量或渔获下降百分比（Percent Stock Decline）",
        "expr": "% Decline = [(Initial - Final) / Initial] × 100%",
        "latex": [
          "\\%\\,\\text{Decline} = \\frac{B_{\\text{initial}} - B_{\\text{final}}}{B_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "用于衡量过度捕捞造成的渔业崩溃幅度或评估禁渔期后鱼群恢复比例。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 技术升级与补贴加速渔业崩溃（Industrial Gear & Race-to-Fish）",
        "detail": "卫星定位、声呐探鱼、巨型围网与远洋加工船使几乎没有鱼群能躲避捕捞；各国政府发放的燃油与造船补贴人为压低捕鱼成本，即使鱼群稀少渔船仍继续出海，最终击穿种群最小可存活繁殖规模，如 1992 年纽芬兰大西洋鳕鱼彻底崩溃、数万渔民失业（EIN-2.J.1）。"
      },
      {
        "title": "2. 底拖网生境夷平、兼捕与食物网级联（Habitat Loss, Bycatch & Trophic Cascades）",
        "detail": "底拖网如同“海底推土机”，摧毁生长缓慢的冷水珊瑚与底栖无脊椎动物群落；延绳钓与流刺网每年误杀数以十万计的海龟、海豚与信天翁。随着大型顶级掠食鱼类被清零，渔业被迫“沿食物网向下捕捞”小型饵料鱼，切断海鸟和海洋哺乳动物的食物来源，显著降低海洋生物多样性。"
      },
      {
        "title": "3. 可持续渔业四大治理杠杆（Sustainable Fisheries Governance）",
        "detail": "① 总量上限与 ITQ 配额（依据最大可持续产量 MSY 设定，辅以美国 Magnuson-Stevens 渔业保护与管理法等立法）；② 设立禁渔海洋保护区（MPAs）和繁殖季休渔，利用“溢出效应（spillover effect）”补给周边渔场；③ 渔具生态改良（网眼最小尺寸放走幼鱼、加装海龟逃生装置 TEDs、改用圆形鱼钩）；④ 消费者选购 MSC 等可持续认证海产并取消有害渔业补贴。"
      }
    ],
    "diagram": {
      "type": "apes-overfishing",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "过度捕捞渔获崩溃曲线与可持续治理图（Overfishing Collapse, Bycatch & MPA Recovery）",
      "axes": "核心模块布局：Destructive Fishing Practices · 破坏性捕捞 ｜ Sustainable Fishery Solutions · 可持续管理",
      "steps": [
        "1. 警惕总渔获假象：捕捞初期投入更多渔船可推高总渔获量，但一旦 CPUE（单船日获量）连年下滑，就是过度捕捞的红灯预警。",
        "2. 识别典型破坏渔具：底拖网（bottom trawling）对应“海底栖息地毁灭 + 高兼捕”；延绳钓/流刺网对应“海龟/海豚/海鸟兼捕”。",
        "3. 匹配对应治理工具（Skill 7.B）：防总捕超标选 ITQ/配额与禁渔期，护产卵地选 MPA，减海龟误捕选 TEDs，放走幼鱼选大网眼。"
      ],
      "caption": "高频考法：区分“生物灭绝（全球零个体）”与“商业性灭绝（种群稀少到不再具备捕捞利润，如大西洋鳕鱼）”以及 CPUE 的预警意义。"
    },
    "apply": "答题遵循“生态+民生双维度陈述（EIN-2.J.1）→ 渔具对症治理（Skill 7.B）→ CPUE 精确算跌势”三步法。",
    "applySteps": [
      "步骤 1（生态与人类生计兼顾）：FRQ 问过度捕捞后果时，务必同时覆盖生态端（物种稀缺、生物多样性下降、食物网失衡、底栖破坏）与人类端（沿海社区失去主要蛋白食物来源与渔业商业收入）。",
      "步骤 2（Skill 7.B 精准开药方）：提出解决过度捕捞的方案时，绝不只写 'fish less'，必须写清具体可执行的政策工具——如“establish no-take Marine Protected Areas (MPAs)”、“enforce Individual Transferable Quotas (ITQs)”、“require Turtle Excluder Devices (TEDs) and larger mesh sizes”或“eliminate fuel subsidies for industrial fleets”。",
      "步骤 3（审清底拖网与兼捕机制）：区分底拖网（破坏海底珊瑚/海草与搅动沉积物）和海龟逃生装置 TEDs（专门解决拖网兼捕海龟问题）。",
      "步骤 4（CPUE 表格计算）：用 Total Catch ÷ Boat-Days 算每时期 CPUE，再套用百分比下降公式计算降幅，说明为何捕捞船增多却单船收获暴跌。"
    ]
  },
  "environmental-science:5.9": {
    "rule": "As high-grade surface ores run out, mining lower-grade ores multiplies rock moved and tailings generated, while subsurface mining spikes cost and danger; acid mine drainage (FeS₂ → H₂SO₄) and erosion demand reclamation and recycling（高品位矿枯竭迫使开采低品位矿致尾矿倍增，转深井则成本飙升；酸性废水与侵蚀须靠复垦与金属回收缓解）.",
    "formulas": [
      {
        "label": "矿石品位与尾矿废石量计算（Ore Grade & Tailings Mass）",
        "expr": "Mass_ore = Mass_metal / Grade;   Mass_tailings = Mass_ore - Mass_metal",
        "latex": [
          "M_{\\text{ore}} = \\frac{M_{\\text{metal}}}{g}, \\qquad M_{\\text{tailings}} = M_{\\text{ore}} - M_{\\text{metal}}"
        ],
        "note": "当矿石品位 g 从 2%（0.02）降至 0.5%（0.005）时，提炼等量金属所需开采的矿石总量直接暴增 4 倍，能耗与尾矿污染急剧放大（EIN-2.K.1）。"
      },
      {
        "label": "酸性矿山废水化学反应（Acid Mine Drainage Reaction）",
        "expr": "4 FeS₂ + 15 O₂ + 14 H₂O → 4 Fe(OH)₃(s) + 8 H₂SO₄",
        "latex": [
          "4\\,\\mathrm{FeS}_2 + 15\\,\\mathrm{O}_2 + 14\\,\\mathrm{H}_2\\mathrm{O} \\rightarrow 4\\,\\mathrm{Fe(OH)}_3(s) + 8\\,\\mathrm{H}_2\\mathrm{SO}_4"
        ],
        "note": "黄铁矿（FeS₂）暴露于空气与水后生成硫酸（H₂SO₄）和橙红色氢氧化铁沉淀（yellow boy），酸化溪流并浸出 Pb、As、Hg、Al³⁺ 等有毒重金属；常用石灰石（CaCO₃）中和。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 低品位矿石替代引发的资源与废料倍增效应（Low-Grade Ore Amplification）",
        "detail": "随着富矿耗尽，开采含金属量不足 1% 的低品位矿石必须爆破剥离巨量覆盖层（overburden），消耗大量柴油、电力与清洗用水，并留下堆积如山的有毒尾矿坝（tailings）和冶炼矿渣（slag）。一旦尾矿坝溃坝或渗漏，重金属与氰化物将长期污染地表水与地下水（EIN-2.K.1, EIN-2.L.1）。"
      },
      {
        "title": "2. 露天条带/削山采矿 vs 地下井工采矿的权衡（Surface vs. Subsurface Trade-Offs）",
        "detail": "露天条带采矿（strip mining）和削山填谷采矿（mountaintop removal）成本低、采收率高，但彻底铲除森林植被与表土，填埋上游溪流，造成极端土壤侵蚀与生物多样性崩溃；地下井工采矿（subsurface mining）地表破坏较小，但随着浅层煤田枯竭被迫深挖时，投资与运维成本极高，且面临坍塌、瓦斯（CH₄）爆炸、尘肺病（black lung）、地面塌陷及地下水酸化等严重问题（EIN-2.K.2, EIN-2.L.2）。"
      },
      {
        "title": "3. 矿区复垦、石灰石中和与金属循环利用（Reclamation & Circular Metals）",
        "detail": "美国《露天采矿控制与复垦法（SMCRA）》要求煤矿企业提取复垦保证金，闭矿后回填整平覆盖层、铺回先前保存的表土、播种本地草木并建设人工湿地或石灰石沟渠（CaCO₃）中和酸性矿山废水；不过复垦后的土壤结构与生物多样性往往难以完全恢复原始老龄林，因此提高废铝、废铜与电子垃圾（e-waste）金属回收率是从源头减少新矿开采的最佳治本之策。"
      }
    ],
    "diagram": {
      "type": "apes-mining-impacts",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "露天与井工采矿环境影响及复垦流程图（Mining Methods, AMD & Reclamation）",
      "axes": "左：露天剥离覆盖层/尾矿/AMD 酸化溪流 ｜ 中：深井采矿成本与塌陷风险 ｜ 右：SMCRA 复垦四步法与金属回收",
      "steps": [
        "1. 精准辨析三大矿业废料：Overburden（采前剥离的表土与围岩）、Tailings（选矿粉碎分离后的含毒矿泥/废砂）、Slag（高温冶炼提纯金属后的熔渣）。",
        "2. 追踪 AMD 化学链：采矿暴露含硫矿物（FeS₂）+ 氧气 + 水 → 硫酸（H₂SO₄）→ 水体 pH 暴跌 + 重金属溶出 → 鱼类死亡。",
        "3. 提出治理方案（Skill 7.E）：矿区端答“SMCRA 复垦（回填地形、还表土、种乡土植物、石灰石/人工湿地中和 AMD）”，需求端答“金属回收再利用（recycling）减少低品位矿开采”。"
      ],
      "caption": "核心对比：露天采矿（经济便宜但地表毁灭严重） vs 地下采矿（地表破坏小但极昂贵、矿工风险高，且同样会产生酸性矿山废水与甲烷排放）。"
    },
    "apply": "紧扣“矿石品位降→废料耗能倍增；露天 vs 井工权衡；AMD 酸与重金属；复垦+回收双解”四步答题模板。",
    "applySteps": [
      "步骤 1（熟记三大废料英文词）：在 MCQ 和 FRQ 中严格区分 overburden（覆盖层）、tailings（尾矿）和 slag（冶炼矿渣），全部为 EIN-2.K.2 和 EIN-2.L.1 明确必考词汇。",
      "步骤 2（煤炭开采专有考点）：记住 CED 点明的煤炭开采四大直接影响（EIN-2.L.1）：① 破坏栖息地（destroys habitats）、② 污染地下水（contaminates groundwater / AMD）、③ 释放粉尘颗粒物（releases dust particles / PM）、④ 释放甲烷气体（releases methane CH₄）。",
      "步骤 3（Skill 7.E 复垦与治本方案）：设计采矿修复方案时，按序写清复垦操作（recontour overburden → replace stored topsoil → replant native species → neutralize AMD with limestone CaCO₃），并可结合金属回收（如回收铝比采铝土矿节能 ~95%）提出源头减量主张。",
      "步骤 4（FRQ 3 品位计算）：已知纯金属目标质量与矿石品位百分比 g（转为小数），用 M_ore = M_metal ÷ g 求原矿质量，再减去纯金属质量即得尾矿废料量。"
    ]
  },
  "environmental-science:5.10": {
    "rule": "Impervious surfaces block infiltration to amplify flash floods and lower groundwater recharge, coastal over-pumping pulls saltwater into municipal aquifers, fossil fuels and landfills raise atmospheric CO₂, and low-density urban sprawl multiplies per-capita driving and land loss（不透水硬化阻下渗致内涝，沿海超采引海水倒灌，燃煤燃油与填埋增 CO₂，低密郊区蔓延倍增车耗与生境破碎）.",
    "formulas": [
      {
        "label": "城市地表径流体积计算模型（Rational Runoff Volume Model）",
        "expr": "V_runoff = C × P × A   (1 mm rain over 1 m² = 1 L = 0.001 m³)",
        "latex": [
          "V_{\\text{runoff}} = C \\times P \\times A",
          "1\\,\\text{m}^3 = 1{,}000\\,\\text{L}, \\qquad 1\\,\\text{mm} = 10^{-3}\\,\\text{m}"
        ],
        "note": "C 为径流系数（天然森林约 0.10–0.15，密集不透水城区可达 0.80–0.95），P 为降雨深度（先将 mm 换算为 m），A 为汇水面积（m²）。FRQ 3 极高频考题！"
      },
      {
        "label": "城市不透水率与下渗亏损（Infiltration Loss Due to Paving）",
        "expr": "ΔV_runoff = (C_urban - C_natural) × P × A",
        "latex": [
          "\\Delta V_{\\text{runoff}} = (C_{\\text{urban}} - C_{\\text{natural}}) \\times P \\times A"
        ],
        "note": "铺装硬化带来的新增径流量正好等于丧失的土壤下渗与植被截留量，直接决定城市洪峰增幅与地下水补给缺口。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 不透水地表改写城市水文历线（Impervious Surfaces & Flash Flooding）",
        "detail": "天然森林与草地将大部分降水截留并渗入土壤缓慢补给地下水与基流；城市铺设沥青道路、混凝土建筑和停车场后（EIN-2.M.3），降水无法下渗，在极短时间内沿排水管道汇入河道，导致洪峰流量（peak discharge）骤增、洪峰提前到达（lag time 缩短）、低水期基流枯竭，同时冲刷路面机油、重金属与融雪盐污染水体。"
      },
      {
        "title": "2. 沿海城市超采与海水倒灌机制（Coastal Over-Pumping & Saltwater Intrusion）",
        "detail": "沿海地区地下淡水因密度低于海水而浮于深层咸水之上，凭借水头压力阻挡海水内侵。城市人口激增大幅抽取地下水形成降落漏斗（cone of depression），叠加不透水地表阻断雨水下渗补给，地下淡水水位跌破海平面压力平衡，迫使咸水向陆地倒灌污染饮用水井（EIN-2.M.1）。"
      },
      {
        "title": "3. 城市碳循环扰动、热岛与郊区蔓延（Carbon Cycle, UHI & Urban Sprawl）",
        "detail": "城市集中燃烧化石燃料（发电、供暖、交通）并在垃圾填埋场分解废弃物，持续向大气排放 CO₂ 与 CH₄（EIN-2.M.2）。当人口从紧凑中心城区外迁至低密度郊区（urban sprawl，EIN-2.M.4），居民通勤距离拉长、私家车依赖暴增、道路与停车场铺装面积人均扩大，进而加剧温室气体排放、耕地湿地蚕食与野生动物栖息地破碎化。"
      }
    ],
    "diagram": {
      "type": "apes-urbanization-sprawl",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "城市化水文历线、海水倒灌与蔓延剖面图（Urban Hydrograph, Saltwater Intrusion & Sprawl）",
      "axes": "左：暴雨后天然流域（缓峰）vs 硬化城区（高尖峰）流量历线 ｜ 右：沿海超采海水倒灌剖面与郊区蔓延对比",
      "steps": [
        "1. 读水文历线（Hydrograph）：城市硬化后洪峰更“高”、出现时间更“早”（lag time 缩短），退水后枯水期基流更低。",
        "2. 看沿海地下水剖面：过度抽水井下方出现漏斗状水面下凹，界面处咸水楔（saltwater wedge）向内陆推进。",
        "3. 辨析高密度城市 vs 低密度郊区蔓延：尽管大城市总量排放大，但按“人均”计，紧凑高密度公交导向城区的人均能耗、碳排与土地占用通常显著低于分散低密度郊区蔓延！"
      ],
      "caption": "核心反直觉考点：在同等人口规模下，低密度郊区蔓延（urban sprawl）的人均汽车 CO₂ 排放、人均不透水路面和生境破坏远高于高密度紧凑城市。"
    },
    "apply": "紧扣“硬化阻下渗 → 沿海抽水致咸水入侵 → 碳排连燃煤与填埋 → 蔓延伤人均效率与生境”四维分析法。",
    "applySteps": [
      "步骤 1（精准写清不透水地表链条）：FRQ 解释城市内涝时，务必写出“impervious surfaces (asphalt/concrete) prevent rainwater infiltration into soil → increases volume and velocity of surface runoff → flash flooding & lower groundwater recharge”。",
      "步骤 2（写准海水倒灌双因）：解释 coastal saltwater intrusion（EIN-2.M.1）同时指出两点——城市过量抽取沿海地下水降低水头压力 + 硬化地面减少淡水下渗补给，致使咸水渗入淡水井。",
      "步骤 3（Skill 7.C 权衡城市扩张政策）：评价郊区新建高速公路或低密度独栋社区时，指出其非预期后果（unintended consequences）：诱发更多私家车通勤（induced demand）、增加化石燃料 CO₂/NOₓ/O₃ 污染、增加不透水面积并割裂农田与野生动植物廊道。",
      "步骤 4（FRQ 3 径流体积换算）：务必先把降雨量 mm 除以 1,000 化为 m，再乘以面积 m² 与径流系数 C 得 m³；如需升（L）则再乘以 1,000。"
    ]
  },
  "environmental-science:5.11": {
    "rule": "Ecological footprints measure both resource supply and waste assimilation in global hectares; high affluence, fossil-fuel transport, and meat-rich diets inflate per-capita footprints far past global biocapacity (~1.6 gha/person), creating ecological overshoot（生态足迹兼计资源供给与废物吸纳；高能耗、高肉食与大居住面积推高人均足迹，超越生物承载力即陷生态赤字）.",
    "formulas": [
      {
        "label": "IPAT 环境影响模型（IPAT Equation）",
        "expr": "I = P × A × T",
        "latex": [
          "I = P \\times A \\times T"
        ],
        "note": "I = 环境总影响，P = 人口规模，A = 人均富裕度/消费量，T = 单位消费的技术环境强度（高效节能与可再生能源可显著压低 T，燃煤与低效燃油车则推高 T）。"
      },
      {
        "label": "生态赤字与“所需地球数”计算（Ecological Deficit & Earths Needed）",
        "expr": "Ecological Balance = Biocapacity - Footprint;   Earths Needed = EF_per_capita / Biocapacity_global",
        "latex": [
          "\\text{Balance} = \\text{BC} - \\text{EF} \\quad (< 0 \\Rightarrow \\text{Deficit})",
          "\\text{Earths Needed} = \\frac{\\text{EF}_{\\text{per capita}}}{\\text{BC}_{\\text{global per capita}}}"
        ],
        "note": "若全球人均生物承载力约 1.6 gha，某国人均足迹达 8.0 gha，则全人类按该国方式生活需要 8.0 ÷ 1.6 = 5.0 个地球！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 生态足迹的六大用地组分与碳足迹主导效应（Six Land Categories）",
        "detail": "生态足迹汇总六类具有生物生产力的空间：① 耕地（食物、饲料与纤维）、② 牧场（肉乳皮革）、③ 林地（木材与纸张）、④ 渔场（海产）、⑤ 建筑用地（住房与道路）以及 ⑥ 碳吸纳林地（吸收化石燃料燃烧排放的 CO₂）。在工业化发达国家，碳足迹常占个人总生态足迹的 50%–65% 以上（EIN-2.N.1）。"
      },
      {
        "title": "2. 发达国家 vs 发展中国家的足迹结构分化（Affluence vs. Population Dynamics）",
        "detail": "依据 I = P × A × T：发达国家虽然人口增速低甚至负增长（P 稳），但高肉食膳食、大户型空调采暖、高频私家车/航空出行和一次性商品消费使人均富裕消费 A 极高，人均足迹常达 5–8 gha；低收入发展中国家人均足迹往往低于 1.5 gha，但随着工业化进程与庞大人口基数 P 叠加，国家总足迹（P × 人均足迹）亦快速增长。"
      },
      {
        "title": "3. 有效缩小个人与社会生态足迹的高杠杆行动（High-Leverage Footprint Reduction）",
        "detail": "缩小足迹的核心抓手按权重排序为：① 能源脱碳与节能（转向风光太阳能电力、公共交通/骑行/电动车、建筑隔热保温）；② 膳食降级营养级（减少牛肉与羊肉、增加豆类蔬果与减少食物浪费）；③ 紧凑居住与减少物质消费（循环利用、延长电子产品寿命、避免快时尚与过度包装）。"
      }
    ],
    "diagram": {
      "type": "apes-ecological-footprint",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "国家人均生态足迹 vs 生物承载力与 IPAT 模型图（Ecological Footprint, Biocapacity & IPAT）",
      "axes": "核心模块布局：Ecological Footprint · 生态足迹 (gha) ｜ IPAT Equation · 环境压力方程",
      "steps": [
        "1. 紧盯两条关键对比线：一比“本国足迹 vs 本国生物承载力”（判断是否生态赤字/盈余）；二比“人均足迹 vs 全球人均生物承载力（~1.6 gha）”（判断是否全球不可持续）。",
        "2. 区分“人均（per capita）”与“总量（total）”：高人均 × 中等人口的国家总足迹可能低于低人均 × 超大人口的国家，审题务必看清表格列标题！",
        "3. 联动 IPAT 与碳足迹：遇到降低生态足迹的方案题，优先选择直接削减化石能源（碳足迹）、肉类消费（耕地/牧场足迹）和郊区小汽车通勤的选项。"
      ],
      "caption": "核心判读：生态足迹不仅测量消耗了多少食物与木材，更关键地包含了吸收废料（尤其是化石燃料 CO₂）所需的生物生产面积！"
    },
    "apply": "答题遵循“定义兼顾资源+废物 → 表格严辨人均与总量 → IPAT 析驱动力 → 所需地球数准确除算”四步法。",
    "applySteps": [
      "步骤 1（精准表述定义）：回答 EIN-2.N.1 时，务必同时提及 resource demands（资源需求） 和 waste production/absorption（废物吸纳，尤其 CO₂），且单位是土地/水域面积（global hectares 或 acres），不是美元也不是单纯千克垃圾。",
      "步骤 2（Skill 5.E 数据分析必防“人均 vs 总量”陷阱）：表格给 per-capita footprint 和 population 时，计算全国总足迹必须把两者相乘；比较环保生活方式看 per-capita，比较对全球总资源占用的绝对份额看 total。",
      "步骤 3（合理解读 IPAT 中 T 的双向性）：在 FRQ 中说明技术因子 T 既可恶化影响（如高油耗 SUV、燃煤电厂），也可降低影响（如屋顶光伏、LED 照明、滴灌、电动汽车）。",
      "步骤 4（FRQ 3 所需地球数计算）：Earths Needed = 某人群人均足迹 ÷ 全球人均生物承载力；写清单位抵消过程（gha/person ÷ gha/person = Earths）。"
    ]
  },
  "environmental-science:5.12": {
    "rule": "Sustainability lives off annual regeneration without eroding future supply; for renewable populations, Maximum Sustainable Yield occurs at N = K/2 where dN/dt peaks—exceeding MSY shrinks stock and collapses future yields（可持续利用即“只取再生利息、不动资源本金”；最大可持续产量 MSY 位于 S 型曲线拐点 N = K/2 处，超采即溃）.",
    "formulas": [
      {
        "label": "逻辑斯蒂增长与最大可持续产量（Logistic Growth & MSY）",
        "expr": "dN/dt = rN(1 - N/K);   At N = K/2:  MSY = rK / 4",
        "latex": [
          "\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)",
          "N_{\\text{MSY}} = \\frac{K}{2}, \\qquad \\text{MSY} = \\frac{rK}{4}"
        ],
        "note": "当种群规模 N 接近 K 时种内竞争激烈，净增长率 dN/dt ≈ 0；当 N 过小时繁殖亲本太少，增长也慢；唯有 N = K/2（S 曲线最陡拐点）处净年增殖量达到峰值 rK/4！"
      },
      {
        "label": "可持续开采边界条件（Sustainable Harvest Rule）",
        "expr": "H_annual ≤ dN/dt (Renewable Resource Regeneration Rate)",
        "latex": [
          "H_{\\text{annual}} \\le \\text{Regeneration Rate} \\quad (\\text{or } H \\le \\text{MSY})"
        ],
        "note": "实际生态管理中通常设定最优可持续产量（OSY）低于理论 MSY，为气候波动、误差与食物网互动留出安全缓冲。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 五大全球环境指标的现状与警示（Five CED Environmental Indicators）",
        "detail": "① 生物多样性：栖息地破坏、气候变化与过度开发致物种灭绝速率比背景值高百至千倍（恶化）；② 粮食生产：全球总产量随绿色革命增长，但人均谷物增长趋缓且依赖化石能与退化土壤（隐忧）；③ 全球均温与 CO₂ 浓度：大气 CO₂ 突破 420 ppm 且地表均温持续刷新纪录（恶化）；④ 人类人口：突破 80 亿，虽增速放缓但总增量仍大（增压）；⑤ 资源耗竭：化石燃料、富矿、表土与地下水快速消耗（恶化）（STB-1.A.1）。"
      },
      {
        "title": "2. 为何 MSY 位于 N = K/2 而非 N = K？（Why MSY Peaks at K/2）",
        "detail": "在环境容纳量 K 处，种群密度高、食物与空间竞争白热化，出生率等于死亡率，净增殖量 dN/dt = 0，无法提供任何持续净收获；若适度捕捞将种群维持在 K/2，既保留了充沛的繁殖亲本，又大幅缓解了种内密度制约竞争，使单位时间新增个体数（dN/dt）达到最大。然而，若估高了 K 或遭遇干旱/暖流，按理论 MSY 满额捕捞会迅速将种群推向 K/2 左侧，导致再生率逐年萎缩并坠入崩溃。"
      },
      {
        "title": "3. 可再生 vs 不可再生资源的可持续管理策略（Renewable vs. Nonrenewable Paths）",
        "detail": "对森林、渔场和含水层等可再生资源，核心是控制开采速率 ≤ 自然再生率（sustainable yield）；对矿产与化石燃料等不可再生资源，不可能“永续开采”，可持续路径在于“减量（reduce）—复用（reuse）—循环（recycle）”并加速向太阳能、风能等可再生替代能源转型。"
      }
    ],
    "diagram": {
      "type": "apes-sustainability-msy",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "逻辑斯蒂增长曲线与最大可持续产量 MSY 模型（Logistic Curve & Maximum Sustainable Yield）",
      "axes": "左图：时间 vs 种群数量 N（标出拐点 N = K/2 处斜率最大） ｜ 右图：种群规模 N vs 净增长率 dN/dt 抛物线（顶点即 MSY = rK/4）",
      "steps": [
        "1. 寻找 S 型曲线最陡处：斜率最大点恰好对应纵坐标 N = K/2，这就是理论最大可持续产量（MSY）所在位置。",
        "2. 识别抛物线左右失稳区：在 N = K/2 右侧（K/2 < N < K）多捕一点还能维持稳定；一旦超采跌破 K/2 落入左侧，再生能力随种群缩小继续恶化，形成雪崩崩溃！",
        "3. 结合五大环境指标表（Skill 5.E）：判定某区域是否迈向可持续，须看生物多样性、CO₂ 浓度、人口与资源消耗是否趋于稳定或好转。"
      ],
      "caption": "必背数学与图形对应：S 曲线拐点 N = K/2 ⇔ 净增长率 dN/dt 抛物线最高点 MSY = rK/4；现实管理常按低于 MSY 设限以防生态波动。"
    },
    "apply": "紧扣“五大 CED 指标速检 → MSY 拐点机制解释 → 精准算 K/2 与 rK/4 → 提出预防性缓冲配额”四步答题策略。",
    "applySteps": [
      "步骤 1（背牢 STB-1.A.1 五大指标）：简答或选择问哪些属于全球可持续发展环境指标时，准确点出：biological diversity、food production、average global surface temperatures & CO₂ concentrations、human population、resource depletion。",
      "步骤 2（严防“在 K 处产量最大”的致命误区）：解释 MSY 时明确指出，在 N = K 时密度制约使净增长率为 0；在 N = K/2 时种群增长速率最快，因此每年可持续收获量最大。",
      "步骤 3（结合 FRQ 2 提出保守可持续管理）：说明为何现实中捕捞或采伐配额应设在略低于理论 MSY（如 75%–80% MSY），理由是 K 值难以精确测量且气候异常、病害或非法偷捕会导致实际再生率低于模型预测。",
      "步骤 4（FRQ 3 定量计算）：已知 K 与 r 时，先求 N_MSY = K / 2，再代入 dN/dt = rN(1 − N/K) 或直接用 MSY = rK / 4；比较计划开采量 H 与 MSY 大小判断种群增减方向。"
    ]
  },
  "environmental-science:5.13": {
    "rule": "Reducing urban runoff requires a dual strategy: convert hard surfaces into permeable infiltration zones (permeable pavement, trees, green roofs) and shrink total paved area per person via public transit and building up, not out（治理城市径流双管齐下：地面端靠透水路面、植树与绿屋顶增下渗，规划端靠公交与“向上建城”压减总硬化面积）.",
    "formulas": [
      {
        "label": "透水改造削减径流量（Stormwater Runoff Reduction Volume）",
        "expr": "ΔV_prevented = (C_old - C_new) × P × A",
        "latex": [
          "\\Delta V_{\\text{prevented}} = (C_{\\text{asphalt}} - C_{\\text{permeable}}) \\times P \\times A"
        ],
        "note": "计算某停车场或屋顶改造成透水路面/绿屋顶后，一场暴雨阻止进入雨水管网的水量（m³ 或 L），也是补充到地下含水层的有效下渗量。"
      },
      {
        "label": "城市径流削减百分比（Percent Runoff Reduction）",
        "expr": "% Reduction = [(V_before - V_after) / V_before] × 100%",
        "latex": [
          "\\%\\,\\text{Reduction} = \\frac{V_{\\text{before}} - V_{\\text{after}}}{V_{\\text{before}}} \\times 100\\% = \\frac{C_{\\text{old}} - C_{\\text{new}}}{C_{\\text{old}}} \\times 100\\%"
        ],
        "note": "在相同降雨量与面积下，径流削减百分比直接等于径流系数下降百分比（例如 C 从 0.90 降至 0.27，削减率为 0.63 / 0.90 = 70%）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 透水路面与绿屋顶的“原地滞渗过滤”机制（On-Site Infiltration & Biofiltration）",
        "detail": "透水混凝土/多孔沥青下铺设分级碎石蓄水层，雨水迅速穿过空隙暂存并缓慢渗入原状土壤，不仅显著削减地表洪峰流量、补给地下水，还能通过碎石与土壤微生物吸附截留路面机油、重金属与悬浮泥沙；缺点是建造成本高于普通沥青且需要定期真空清扫防泥沙堵塞孔隙。"
      },
      {
        "title": "2. 城市植树的多重生态协同（Urban Tree Co-Benefits）",
        "detail": "行道树与城市林地通过叶片截留雨水减缓雨滴落地动能，根系疏松土壤通道提高渗透率，同时通过蒸腾与遮阴大幅缓解城市热岛效应（UHI）、降低夏季空调电耗并吸收大气 CO₂、O₃ 和颗粒物（STB-1.B.1）。"
      },
      {
        "title": "3. 公共交通与“向上建城”如何间接减少城市径流（Planning-Level Runoff Reduction）",
        "detail": "很多学生容易疑惑“坐地铁和盖高楼跟雨水径流有什么关系？”——答案是直接缩减不透水总面积！① 公共交通大幅减少私家车保有量，使城市无需铺设巨型立交桥、宽阔高速公路和地面停车场；② 垂直高层混合社区（building up, not out）用极小占地容纳同等人口，保留外围大片透水森林、农田与湿地作为天然海绵（STB-1.B.1）。"
      }
    ],
    "diagram": {
      "type": "apes-urban-runoff",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "传统硬化城区 vs 低影响开发（LID）海绵城市水文对比图（Conventional vs. Permeable LID Design）",
      "axes": "左：传统沥青+低密蔓延（高径流/洪涝/污油入河） ｜ 右：透水路面+绿屋顶+植树+高密公交（高下渗/补给地下水/净水）",
      "steps": [
        "1. 熟背 CED 原话四大手段（STB-1.B.1）：permeable pavement（透水路面）、planting trees（植树）、public transportation（公共交通）、building up, not out（向上建城）。",
        "2. 攻克 FRQ 1 实验设计题（Skill 4.B）：检验透水路面或绿屋顶效果时，锁定自变量 IV（地表类型）、因变量 DV（径流体积/洪峰速率/下渗量/污染物浓度）、对照组 Control（传统沥青/传统屋顶）与控制变量 Constants（相同面积、坡度、模拟降雨强弱与时长）。",
        "3. 识别方案维护权衡：透水路面需定期清理孔隙防堵塞（clogging），且在寒冷冻融区或高重卡路段维护成本较高。"
      ],
      "caption": "考纲专属技能（Skill 4.B）：本主题极常以“对比透水路面/绿屋顶/传统沥青的小区径流实验”考查 FRQ 1 与 MCQ 实验设计！"
    },
    "apply": "紧扣“四手段精准背诵 → FRQ 1 实验要素规范写全（IV/DV/Control/Constants）→ 径流减量精确计算”三步策略。",
    "applySteps": [
      "步骤 1（Skill 4.B / FRQ 1 实验设计满分模板）：设计或评判城市径流缓解实验时，写明：① Hypothesis（具体可检验，如 'Plots with permeable pavement will generate lower surface runoff volume than asphalt plots under equal rainfall'）；② IV（surface type: permeable pavement vs asphalt）；③ DV（measured runoff volume in liters or infiltration rate in mm/hr）；④ Control（standard impervious asphalt plot）；⑤ Constants（same plot area, slope angle, soil base, simulated rainfall volume & duration, and repeated trials）。",
      "步骤 2（答清公交与高层建筑的水文链条）：被问及为什么公共交通或高层建筑能减少城市径流时，必须写出中间桥梁——“reduces the total land area covered by impervious roads, highways, and parking lots, preserving permeable soil for water infiltration”。",
      "步骤 3（列举协同效益与现实局限）：提到绿屋顶和城市树木时，顺带点出缓解城市热岛（UHI）与吸收 CO₂ 的协同收益；提到透水路面局限时指出“higher upfront installation cost and need for periodic vacuum maintenance to prevent sediment clogging”。",
      "步骤 4（FRQ 3 径流削减量计算）：将降雨 mm 化为 m（÷ 1,000），乘以改造面积与径流系数差值 (C_old − C_new)，得出拦截进入地下水的体积（m³ 或 L）。"
    ]
  },
  "environmental-science:5.14": {
    "rule": "IPM manages pests rather than eradicating them—prioritizing cultural, physical, and biological controls and reserving targeted chemicals as a last resort, trading lower ecological and health risk for greater management complexity and upfront cost（IPM 重在控害而非清零：预防/物理/生防先行，限量化学兜底；环保安全但管理复杂、初期成本高）.",
    "formulas": [
      {
        "label": "IPM 行动阈值决策准则（IPM Action Threshold Rule）",
        "expr": "Intervene only when Pest Density ≥ Action Threshold (< Economic Injury Level)",
        "latex": [
          "N_{\\text{pest}} \\ge N_{\\text{action}} \\;\\Longrightarrow\\; \\text{Targeted Intervention}"
        ],
        "note": "常规农业按日历定期无差别喷药（calendar spraying），而 IPM 必须先田间抽样监测，虫口未达阈值绝不喷药。"
      },
      {
        "label": "IPM 农药减量与成本效益比（Pesticide Reduction & Net Profit）",
        "expr": "% Pesticide Reduction = [(P_conv - P_IPM) / P_conv] × 100%",
        "latex": [
          "\\%\\,\\text{Pesticide Reduction} = \\frac{P_{\\text{conv}} - P_{\\text{IPM}}}{P_{\\text{conv}}} \\times 100\\%"
        ],
        "note": "数据论证题（Skill 7.D）常用指标：证明 IPM 能在大幅削减农药用量与水体污染的同时维持相近作物产量与长期净收益。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. IPM 四层金字塔防治阶梯（Four-Tier IPM Pyramid）",
        "detail": "从底到顶依次升级：① 农业耕作预防（轮作断绝专食性害虫越冬食源、间作套种阻隔扩散、选育抗病品种）；② 物理机械防治（防虫网、地膜、诱虫灯、性信息素迷向干扰交配）；③ 生物防治（释放瓢虫捕食蚜虫、赤眼蜂寄生虫卵、施用 Bt 生物菌剂）；④ 限量精准化学防治（仅当监测证实虫口突破行动阈值时，局部点喷低残留选择性农药）（STB-1.C.1）。"
      },
      {
        "title": "2. IPM 的核心生态健康优势 vs 推广瓶颈（Benefits vs. Drawbacks）",
        "detail": "优势（STB-1.D.1）：显著降低化学农药随径流污染地下水/地表水的风险，保护蜜蜂等传粉者与自然天敌，减少农产品农药残留与农工中毒风险，并有效延缓害虫抗药性演化。瓶颈（STB-1.D.2）：需要持续专业虫情巡查监测、掌握复杂生态知识、人工投入高、见效比广谱喷药慢，且不同作物地区需量身定制方案，导致初期成本高、推广难度大。"
      },
      {
        "title": "3. 生物防治的潜在双刃剑——外来天敌沦为入侵种（Invasive Biocontrol Risk）",
        "detail": "若未经严格宿主专一性评估就盲目引进广食性外来物种充当生物防治天敌，可能酿成灾难——如澳大利亚 1935 年为防治甘蔗甲虫引进美洲海蟾蜍（cane toad），海蟾蜍不但不吃高处甲虫，反而毒杀本土掠食者并泛滥成灾！因此安全 IPM 优先扶持本土天敌或高宿主专一性寄生蜂。"
      }
    ],
    "diagram": {
      "type": "apes-ipm-strategies",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "综合虫害治理（IPM）四层防控金字塔与阈值图（IPM Pyramid & Action Threshold）",
      "axes": "左：IPM 倒序优先级金字塔（文化预防 → 物理 → 生物 → 限量化学） ｜ 右：虫口密度波动与行动阈值曲线",
      "steps": [
        "1. 牢记金字塔顺序：由下至上依次启动——先防后治、非化学先行、化学仅作最后精准防线（注意：IPM 包含 limited chemical methods，并非绝对禁用！）。",
        "2. 读懂虫口阈值曲线：虫口低于经济阈值时保持生态容忍与监测，既省钱又保留天敌食物链；逼近阈值才干预。",
        "3. 用实验数据支持方案（Skill 7.D）：引用表格中“农药用量锐减、天敌丰度上升、产量维持稳定”的具体数字支撑 IPM 主张，并客观承认“培训/人工监测成本偏高”的局限。"
      ],
      "caption": "核心纠偏：IPM 的目标不是 100% 彻底灭绝害虫，而是通过生态组合拳将虫口稳控在经济损害阈值以下，且允许在最后关头精准使用限量化学农药。"
    },
    "apply": "紧扣“明确 IPM 目标是控害非清零 → 熟记四大手段与顺序 → 用表格数字支撑（Skill 7.D）→ 客观指出复杂与高成本缺点”四步法。",
    "applySteps": [
      "步骤 1（精准把握“有限化学”边界）：选择题若出现 'IPM completely prohibits all chemical pesticides under any circumstance' 务必果断排除——CED（STB-1.C.1）明确写出 IPM 包含 limited chemical methods 作为最后防线。",
      "步骤 2（Skill 7.D 数据支撑题技巧）：在 FRQ 或 MCQ 中引用数据支持 IPM 时，必须同时点出两项证据（如农药公斤数大幅下降 + 作物产量保持或水体农药浓度降至安全线以下），做到有数可依。",
      "步骤 3（写全 IPM 两大考纲缺点）：每当题目问 IPM 的局限性或农民不愿采用的原因时，精准作答 STB-1.D.2 原词：complex（管理复杂、需生态专业知识与持续监测） 和 expensive（初期人工、培训与生物防治成本较高，且见效较慢）。",
      "步骤 4（防范生物防治陷阱）：若题目涉及引进外来捕食者进行生防，警惕评估其“宿主专一性（host specificity）”，防止其捕食本土物种演变为入侵物种（invasive species）。"
    ]
  },
  "environmental-science:5.15": {
    "rule": "Match the soil practice to the threat: terracing for steep slopes, contour plowing and strip cropping for rolling hills, windbreaks for flat windy plains, no-till and perennials for carbon-rich intact soil, legumes/green manure/limestone for fertility, and rotational grazing for healthy pastures（对症保土：陡坡修梯田，缓坡等高与条带，大风平原栽防风林，免耕多年生护团粒，豆科绿肥石灰提地力，划区轮牧防退化）.",
    "formulas": [
      {
        "label": "石灰石中和酸性土壤化学反应（Limestone Soil Acid Neutralization）",
        "expr": "CaCO₃(s) + 2 H⁺(aq) → Ca²⁺(aq) + H₂O(l) + CO₂(g)",
        "latex": [
          "\\mathrm{CaCO}_3(s) + 2\\,\\mathrm{H}^+(aq) \\rightarrow \\mathrm{Ca}^{2+}(aq) + \\mathrm{H}_2\\mathrm{O}(l) + \\mathrm{CO}_2(g)"
        ],
        "note": "过酸土壤（pH < 5.5）会锁死磷等养分并溶出毒害根系的 Al³⁺；撒施石灰石（CaCO₃）消耗 H⁺ 提升 pH 至中性微酸区间（6.0–7.0），显著改善土壤肥力（STB-1.E.2）。"
      },
      {
        "label": "水土保持耕作表土保存量与降幅（Topsoil Saved & Erosion Reduction）",
        "expr": "Topsoil Saved = (E_conv - E_cons) × Area × Years",
        "latex": [
          "M_{\\text{saved}} = (E_{\\text{conv}} - E_{\\text{cons}}) \\times A \\times t",
          "\\%\\,\\text{Reduction} = \\frac{E_{\\text{conv}} - E_{\\text{cons}}}{E_{\\text{conv}}} \\times 100\\%"
        ],
        "note": "FRQ 3 常见计算：对比常规翻耕与免耕/梯田/等高耕作的年土壤流失率（metric tons/ha·yr），求若干年内为全农场保住的表土总量。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 六大水土保持法的精准地形/气候分工（Six Erosion-Control Methods）",
        "detail": "① 陡坡强降雨水蚀 → 梯田（terracing）削减坡长坡度蓄水拦沙；② 缓坡水蚀 → 等高耕作（contour plowing）配合条带间作（strip cropping）使垄沟横截径流、密植带拦泥；③ 平坦干旱强风区风蚀 → 防风林（windbreaks）降低近地表风速；④ 保护土壤团粒、保墒与固碳 → 免耕法（no-till）保留残茬不翻土，多年生作物（perennial crops）依靠深层常绿根系全年固土（STB-1.E.1）。"
      },
      {
        "title": "2. 土壤肥力三维修复：氮素、有机质与酸碱度（Three Pillars of Soil Fertility）",
        "detail": "① 轮作（crop rotation）：玉米（耗氮大户）与大豆/紫花苜蓿（根瘤菌 Rhizobium 生物固氮补充 NH₄⁺/NO₃⁻）轮换，减少合成氮肥依赖并打断专食性害虫周期；② 绿肥（green manure）：休耕期种植三叶草、黑麦等覆盖作物并翻压还田，直接补充腐殖质（humus）提高保水与阳离子交换量（CEC）；③ 石灰石（limestone, CaCO₃）：中和酸沉降或化肥引起的土壤酸化，恢复养分生物有效性（STB-1.E.2）。"
      },
      {
        "title": "3. 划区轮牧修复草场生态循环（Rotational Grazing Mechanism）",
        "detail": "将大片草场围栏划分为多个小区，高密度短时间放牧一个小区后迅速转场至下一小区，给已啃食小区数周至数月休养期。休养期间牧草深根得以恢复、地上生物量再生、土壤免受持续蹄踏压实，同时牲畜粪便均匀肥田，彻底打破过度放牧→侵蚀→荒漠化的恶性循环（STB-1.E.3）。"
      }
    ],
    "diagram": {
      "type": "apes-sustainable-ag",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "可持续农业六大保土法、地力提升与轮牧全景图（Sustainable Agriculture Practices Matrix）",
      "axes": "左：地形匹配保土法（陡坡梯田 / 缓坡等高与条带 / 平原防风林 / 免耕多年生） ｜ 右：豆科轮作+绿肥+石灰石 & 划区轮牧",
      "steps": [
        "1. 读题先判“主要侵蚀力与地形”：陡坡水蚀→Terracing；缓坡水蚀→Contour plowing / Strip cropping；干旱平原风蚀→Windbreaks + No-till。",
        "2. 读题再判“土壤化学痛点”：缺氮→Crop rotation with legumes；缺有机质腐殖质→Green manure；土壤过酸低 pH→Limestone (CaCO₃)。",
        "3. 读题遇牧场退化：不选全面禁牧或转 CAFO，优先选 Rotational grazing（划区轮牧）恢复草根并维持草饲畜牧。"
      ],
      "caption": "得分秘诀：APES 极爱考“场景—农法精准配对”（Skill 7.E），牢记陡坡梯田、缓坡等高、大风防风林、酸性撒石灰、缺氮轮豆科！"
    },
    "apply": "紧扣“诊断农田痛点 → 精准配对保土/培肥/轮牧方案 → 交代轻微权衡（如免耕除草）→ 算准表土留存量”四步法。",
    "applySteps": [
      "步骤 1（Skill 7.E 精准配对不张冠李戴）：面对陡峭山地水土流失，首选 terracing；面对美国大平原风蚀沙尘暴，首选 windbreaks + no-till / perennial crops；面对土壤 pH = 4.8 过酸，首选 limestone (CaCO₃)；面对连续种玉米致土壤缺氮，首选 crop rotation with nitrogen-fixing legumes。",
      "步骤 2（写清免耕法的附带权衡）：FRQ 讨论 no-till agriculture 时，既要写清优点（极大减少风蚀水蚀、保留土壤水分与有机碳、省柴油），也可准确指出其常见权衡——因不翻土铲草，有时需要增加除草剂用量或搭配覆盖作物（cover crops）压草。",
      "步骤 3（区分绿肥与化学氮肥）：明确解释 green manure 是将新鲜覆盖作物（非动物粪便）翻入土中分解，既缓慢释放养分又增加腐殖质（humus）改良团粒结构。",
      "步骤 4（FRQ 3 土壤流失减量计算）：按“(常规侵蚀率 − 保土侵蚀率) × 面积 × 年数”逐步列式并保留单位（metric tons），核对百分比降幅分母为常规翻耕侵蚀率。"
    ]
  },
  "environmental-science:5.16": {
    "rule": "Aquaculture delivers high protein efficiency on small water areas with little fuel, but open high-density pens pollute water with waste, amplify disease transfer to wild fish, and risk escaped fish competing or interbreeding with wild stocks—solvable via closed RAS and low-trophic/IMTA farming（水产养殖高效省地低油耗，但开放高密网箱易致废水污染、疫病外溢与逃逸鱼杂交竞争；改良靠陆基循环水与多营养级混养）.",
    "formulas": [
      {
        "label": "水产饲料转化率计算（Aquaculture Feed Conversion Ratio）",
        "expr": "Feed Required = Target Fish Biomass × FCR",
        "latex": [
          "M_{\\text{feed}} = M_{\\text{fish}} \\times \\text{FCR}"
        ],
        "note": "变温浮力优势使鱼类 FCR 远低于陆生恒温畜禽（鲑鱼/罗非鱼 ~1.2–1.5 vs 鸡 ~2.0 vs 牛肉 ~8.0）；但若养殖肉食性三文鱼或虾类，饲料常含野生捕捞小鱼制成的鱼粉，可能间接加剧野生渔业过度捕捞！"
      },
      {
        "label": "饲料节约百分比对比（Feed Savings: Fish vs. Livestock）",
        "expr": "% Feed Saved = [(FCR_beef - FCR_fish) / FCR_beef] × 100%",
        "latex": [
          "\\%\\,\\text{Feed Saved} = \\frac{\\text{FCR}_{\\text{livestock}} - \\text{FCR}_{\\text{fish}}}{\\text{FCR}_{\\text{livestock}}} \\times 100\\%"
        ],
        "note": "定量说明为何水产养殖被视为低资源足迹的高效蛋白来源（STB-1.F.1）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 水产养殖为何“高效、省地、省油”？（Why Aquaculture Expanded Rapidly）",
        "detail": "鱼类属于变温动物（ectotherms）且在水中受浮力支撑，无需像牛猪那样消耗大量食物能量去维持恒定体温和对抗重力，因此把饲料转化为肌肉蛋白的效率极高；立体网箱/池塘占用极小水面即可高产，且免去了远洋拖网船队数千公里的巨额柴油消耗，并可全年稳定供应市场（STB-1.F.1）。"
      },
      {
        "title": "2. 开放式高密度网箱的三大生态风险（Open Net-Pen Drawbacks）",
        "detail": "① 水质污染：数万尾养殖鱼排泄的含氮磷粪便、未吃完的饲料以及防病抗生素直接沉降并随海流扩散，引发近海富营养化、高 BOD 与沉积物缺氧；② 疫病与寄生虫扩散：极高养殖密度令海虱（sea lice）及病毒快速蔓延，经水流感染迁徙经过的野生鲑鱼幼鱼；③ 逃逸基因与竞争冲击：风暴破网逃逸的养殖鱼（常经人工选育或转基因生长更快但野外适应力差）会抢占野生鱼食物，或与野生种群杂交削弱野生群体的自然适应基因（STB-1.F.2）。此外，热带沿海毁坏红树林建虾塘还会摧毁海岸防波与育幼生境。"
      },
      {
        "title": "3. 向可持续水产养殖转型的三大工程与生态解（Sustainable Aquaculture Solutions）",
        "detail": "① 陆基封闭循环水系统（RAS）：将鱼养在陆地密闭水槽中，废水经机械过滤和微生物硝化净化后循环复用，物理彻底杜绝逃逸鱼、野生疫病交叉感染与近海排污（代价是电力能耗与建厂投资较高）；② 改养低营养级植食/滤食种：养殖罗非鱼、鲤鱼、牡蛎、贻贝和海带，不依赖野生鱼粉，贝类与海藻甚至能净水固碳；③ 多营养级综合养殖（IMTA）：鱼类网箱旁套养滤食贝类和大型海藻，把鱼粪氮磷转化为可收获的贝藻副产品。"
      }
    ],
    "diagram": {
      "type": "apes-aquaculture",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "近海开放网箱水产养殖利弊与封闭循环系统对比图（Open Net-Pen Aquaculture vs. Closed RAS / IMTA）",
      "axes": "左：开放近海网箱（高效率/小占地/低油耗 vs 粪污富营养化/海虱外溢/逃逸鱼杂交） ｜ 右：陆基循环水 RAS 与多营养级 IMTA 修复",
      "steps": [
        "1. 速记 STB-1.F.1 三大优点：high efficiency（高转化效率）、small area of water（占用水域小）、little fuel（耗油少）。",
        "2. 速记 STB-1.F.2 三大缺点：contaminates wastewater（污染废水）、escaped fish compete/breed with wild fish（逃逸鱼竞争/杂交）、high density increases disease transmitted to wild fish（高密疫病传染野生鱼）。",
        "3. 提炼高分改进方案：选封闭循环水（RAS）杜绝逃逸与排污，或选多营养级综合养殖（IMTA，配贝类/海藻吸氮磷）与植食性鱼种（如 tilapia）摆脱野生鱼粉依赖。"
      ],
      "caption": "必考辨析：养殖肉食鱼（如三文鱼）需要用大量野生小鱼做鱼粉，未必真能减轻海洋捕捞压力；改养植食/滤食性水产（罗非鱼、牡蛎、海带）才最可持续！"
    },
    "apply": "紧扣“背全 CED 三利三弊 → 严辨肉食 vs 植食鱼粉陷阱 → 用 RAS/IMTA 提精准方案 → 算准 FCR 饲料节减”四步法。",
    "applySteps": [
      "步骤 1（Skill 7.C 双向评价不偏科）：写水产养殖优势时务必紧扣 CED 三关键词（highly efficient / small water area / little fuel）；写缺点时务必写全具体机制（wastewater eutrophication / disease transmission to wild stocks / escaped fish competing or interbreeding with wild populations），切勿泛泛写 'pollutes ocean'。",
      "步骤 2（识别虾塘与红树林联动考点）：热带沿海虾类水产养殖常砍伐沿海红树林湿地（mangrove swamps），造成天然海岸防风暴潮屏障与鱼类育幼场丧失（高频跨单元综合题）。",
      "步骤 3（Skill 7.E 提出工程与生态改进）：针对开放网箱污染与逃逸痛点，推荐 land-based Recirculating Aquaculture Systems (RAS) 过滤回用水并物理隔绝逃逸，或推荐 Integrated Multi-Trophic Aquaculture (IMTA) 用滤食贝类和海藻吸收残饵粪便养分。",
      "步骤 4（FRQ 3 饲料转化率 FCR 计算）：总饲料量 = 产出鱼重 × FCR；对比不同蛋白源时，用 (大 FCR − 小 FCR) ÷ 大 FCR × 100% 求饲料节约百分比。"
    ]
  },
  "environmental-science:5.17": {
    "rule": "Sustainable forestry replaces clearcutting with selective cutting, native reforestation, and wood reuse, halts forest pests via IPM and removing infected trees, and uses low-intensity prescribed burns to strip away dead fuel loads before catastrophic crown wildfires strike（可持续林业以择伐、乡土再造林和木材复用取代皆伐，用 IPM 与清除病木防虫疫，借计划火烧清减林下枯柴阻断毁灭性树冠大火）.",
    "formulas": [
      {
        "label": "林下可燃物削减百分比（Prescribed Burn Fuel Load Reduction）",
        "expr": "% Fuel Reduced = [(Fuel_before - Fuel_after) / Fuel_before] × 100%",
        "latex": [
          "\\%\\,\\text{Fuel Reduced} = \\frac{F_{\\text{before}} - F_{\\text{after}}}{F_{\\text{before}}} \\times 100\\%"
        ],
        "note": "计划火烧清除枯枝落叶与灌木梯级燃料（ladder fuels），可将地表可燃物负荷削减 60%–85%，使森林在旱季雷击时免于爆发失控树冠火。"
      },
      {
        "label": "可持续木材采伐平衡（Sustainable Timber Harvest Rate）",
        "expr": "Annual Timber Harvest ≤ Net Annual Forest Growth (m³/yr)",
        "latex": [
          "H_{\\text{timber}} \\le G_{\\text{net annual}}"
        ],
        "note": "遵循 Topic 5.12 可持续产量原则：择伐采收速率不超过林分年净材积增长率，确保林地长期碳汇与经济产值双赢。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 选择性采伐、乡土再造林与木材复用（Mitigating Deforestation）",
        "detail": "相比皆伐一次性裸露土壤，选择性采伐（selective cutting）保留大部分林冠与多龄树种，维系根系固土、溪流遮阴与野生动物生境，缺点是修筑林道成本高、单次采材经济效率低于皆伐；搭配种植本地多树种再造林（避免单一速生人工林）、选用 FSC 认证木材以及回收再利用旧建筑木料与废纸，可在需求端与供给端双向压减毁林压力（STB-1.G.1）。"
      },
      {
        "title": "2. 林业病虫害的 IPM 与染病木移除（Forest Pathogen & Insect Protection）",
        "detail": "气候变暖使树皮甲虫（pine bark beetles）越冬存活率飙升，加之单一树种人工林缺乏生态屏障，极易酿成大面积枯木林（枯木又反过来加剧山火）。通过综合虫害治理（释放捕食/寄生天敌、信息素诱捕、混交林隔离）并及时砍除、剥皮或烧毁已染病/染虫树木（sanitation removal），可迅速切断传染链并保护周边健康林木（STB-1.G.2）。"
      },
      {
        "title": "3. 计划火烧（Prescribed Burn）的四重生态益处（Justifying Prescribed Burns）",
        "detail": "在低风速、适度湿度的受控窗口期实施低强度地表计划火烧（STB-1.G.3）：① 清除死燃料：烧掉地面枯叶、倒木与灌木“梯级燃料（ladder fuels）”，避免日后野火窜上树冠酿成毁灭性冠火（crown fire）；② 养分速循环：草木灰迅速将锁定在枯枝中的磷、钾、钙等矿质养分返还表土；③ 促耐火种更新：清除竞争性入侵灌木，热量触发火裂球果（serotinous cones，如扭叶松、巨杉）开裂播种；④ 减病虫害：烧死越冬地表害虫与病原孢子。主要局限是产生短期烟尘（PM₂.₅/CO）及微小的跑火失控风险。"
      }
    ],
    "diagram": {
      "type": "apes-sustainable-forestry",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "全面灭火燃料堆积 vs 计划火烧与择伐可持续林业对比图（Fire Suppression vs. Prescribed Burn & Selective Cutting）",
      "axes": "左：长期全面灭火 → 梯级燃料堆积 → 毁灭性树冠大火 ｜ 右：受控计划火烧 + 选择性采伐 → 稀疏健康多龄林",
      "steps": [
        "1. 对比两种林下结构：全面灭火侧灌木枯木密集连至树冠（ladder fuels），一遇雷击即烧毁整片成年林；计划火烧侧地表清朗、厚皮成树安然无恙。",
        "2. 精准作答 Skill 7.F 论证题：论证计划火烧优势时，首推“reduces accumulated dead underbrush/fuel loads, preventing catastrophic crown wildfires”，再补“recycles mineral nutrients via ash”与“stimulates germination of fire-adapted species”。",
        "3. 联动病虫害与木材消费：防虫疫答 IPM + removal of affected trees；减毁林答 selective cutting + native reforestation + FSC wood + reusing/recycling wood。"
      ],
      "caption": "高频反直觉考点：在耐火森林生态系统中，“100% 彻底杜绝一切林火”反而会埋下特大灾难性山火的隐患，定期受控的低强度计划火烧才是保护森林的良方！"
    },
    "apply": "紧扣“论证计划火烧三重优势（Skill 7.F）→ 择伐/再造林/复用三防毁林 → IPM+清病木防虫疫 → 精准算燃料/材积数据”四步法。",
    "applySteps": [
      "步骤 1（Skill 7.F 计划火烧满分论证）：当 FRQ 要求 justify a prescribed burn 时，至少清晰阐明一条核心生态优势并写出因果机制——例如：“Prescribed burns consume accumulated dead leaf litter and underbrush (fuel load) under controlled conditions, which prevents future natural lightning fires from escalating into destructive crown wildfires that kill mature trees.”",
      "步骤 2（客观看待计划火烧的权衡）：若题目追问缺点，准确写出“short-term release of smoke/particulate matter (PM₂.₅), CO, and CO₂ affecting nearby air quality, plus a small risk of fire escaping control if wind shifts”。",
      "步骤 3（区分皆伐与择伐权衡）：选择性采伐保护表土、溪流低温与生物多样性，但单位木材采伐经济成本较高且反复进林修路会造成一定林道局部扰动。",
      "步骤 4（数据表与百分比计算）：审清表内燃料负荷（metric tons/ha）或生物多样性指数变化，用 [(旧值 − 新值) / 旧值] × 100% 精准算出计划火烧削减的可燃物百分比。"
    ]
  },
  "environmental-science:6.1": {
    "rule": "Renewability depends on replenishment rate relative to consumption rate, never on carbon emissions alone—nuclear fuel is nonrenewable despite zero operational CO₂, and biomass is renewable only when harvest does not exceed regrowth（可再生性取决于自然补给速率与消耗速率之比，而非是否零碳：核能虽运行零碳却属不可再生，生物质唯独在采伐量不超过再生量时才可持续）。",
    "formulas": [
      {
        "label": "潜在可再生能源可持续判据 · Sustainable Harvest Threshold",
        "expr": "Harvest Rate <= Natural Regeneration Rate  =>  Renewable",
        "latex": [
          "R_{\\text{harvest}} \\le R_{\\text{regeneration}} \\implies \\text{Sustainable (Renewable)}",
          "R_{\\text{harvest}} > R_{\\text{regeneration}} \\implies \\text{Resource Depletion}"
        ],
        "note": "适用于木材、薪柴与生物燃料作物：一旦年采伐速率超过森林净初级生产力（NPP）补给速度，便会诱发毁林与资源耗竭。"
      },
      {
        "label": "能源投资回报率 · Energy Return on Energy Investment (EROEI)",
        "expr": "EROEI = Useful Energy Output / Energy Input Required",
        "latex": [
          "\\text{EROEI} = \\frac{E_{\\text{output}}}{E_{\\text{input}}} \\quad (\\text{Net Energy Gain requires } \\text{EROEI} > 1)"
        ],
        "note": "无量纲比值；分子与分母必须统一能量单位（如 MJ、GJ 或 kWh）。EROEI 越高，单位投入获得的净社会可用能量越大。"
      }
    ],
    "mechanisms": [
      {
        "title": "地质时间尺度的不可逆消耗（Finite Geologic Stock Depletion）",
        "detail": "煤、石油与天然气由数千万至数亿年前古代生物遗体在缺氧高压条件下缓慢演化而成，而核裂变所需的铀-235（U-235）形成于太阳系诞生前的超新星核合成。人类以数百年尺度开采消耗，远超地质补充速率，因此属于严格不可再生能源。"
      },
      {
        "title": "太阳能驱动的永续可再生循环（Solar-Driven Perpetual Replenishment）",
        "detail": "太阳持续核聚变向地球输送辐射能，直接驱动光伏与光热发电，同时通过加热地表与大气驱动风能与水循环（水电），使得这些能源在人类消费后仍能持续自然补给而不枯竭。"
      },
      {
        "title": "生物质的“潜在可再生”双面性（Potentially Renewable Biomass Dynamics）",
        "detail": "植物可通过光合作用在数月至数十年内再生，因此生物质属于可再生能源；但在人口密集或缺乏商业能源的发展中国家，若长期超载砍伐薪柴（采伐速率超过再生速率），会导致森林退化、水土流失并使其在区域尺度上丧失可再生性。"
      }
    ],
    "diagram": {
      "type": "apes-renewable-nonrenew",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "不可再生、潜在可再生与永续能源光谱图（Energy Resource Renewability Spectrum）",
      "axes": "核心模块布局：Nonrenewable Resources · 不可再生 ｜ Renewable Resources · 可再生能源",
      "steps": [
        "1. 左侧永续区（Perpetual）：太阳能、风能、潮汐与深层地热，消耗几乎不减少总供给，枯竭风险极低。",
        "2. 中间潜在可再生区（Potentially Renewable）：薪柴、木炭、生物质作物，需满足采伐速率 ≤ 再生速率才保持可持续。",
        "3. 右侧不可再生区（Nonrenewable）：煤炭、石油、天然气与铀-235（核能），地质储量固定，开采即永久减少。"
      ],
      "caption": "核能因依赖有限的铀-235矿石而被归入不可再生能源，切勿将其与零碳可再生能源混为一谈。"
    },
    "apply": "先判“补给时间尺度与储量是否固定”，再核查“是否涉及生物质超采或核能零碳误区”。",
    "applySteps": [
      "步骤 1（锁定分类定义）：依据 ENG-3.A.1/A.2，凡需数百万年地质形成或矿石总量固定者（煤、油、气、核能 U-235）一律判为 Nonrenewable；凡可在人类时间尺度自然补给者（太阳、风、水、地热、生物质）判为 Renewable。",
      "步骤 2（识别高频干扰项）：若选项以“不排放 CO₂”为理由将核能归为可再生，立刻排除；若选项将木材视为“永不枯竭”，检查是否忽略了过量砍伐（deforestation）。",
      "步骤 3（结合能源转型权衡）：回答 FRQ 2 时，比较可再生与不可再生能源切忌笼统写“cleaner”或“better for the environment”，必须具体指出“reduces CO₂ and SO₂ combustion emissions”或“avoids depleting finite fossil fuel reserves”。",
      "步骤 4（校验能量守恒与退化）：任何能源转换均受热力学第二定律约束，存在废热损失（效率 < 100%），切勿误以为可再生能源等于无损耗或零环境代价。"
    ]
  },
  "environmental-science:6.2": {
    "rule": "Industrialization shifts nations from subsistence biomass to commercial fossil fuels, driving total demand upward, while unit mastery hinges on separating power (kW/MW) from energy (kWh = kW × h)（工业化推动能源从生计生物质转向商业化石燃料并抬升总需求；能耗计算的关键是严格区分功率 kW/MW 与能量 kWh）。",
    "formulas": [
      {
        "label": "电能、功率与容量因子换算 · Power, Energy & Capacity Factor",
        "expr": "E (kWh) = P_rated (kW) * Capacity Factor * Time (h); 1 MW = 1,000 kW",
        "latex": [
          "E\\,(\\text{kWh}) = P_{\\text{rated}}\\,(\\text{kW}) \\times \\text{CF} \\times t\\,(\\text{h})",
          "1\\,\\text{MW} = 10^3\\,\\text{kW} = 10^6\\,\\text{W}, \\quad 1\\,\\text{kWh} = 3.6\\,\\text{MJ} \\approx 3{,}412\\,\\text{BTU}"
        ],
        "note": "APES FRQ 3 高频失分点：MW 必须先乘 1,000 换算为 kW，再乘小时数（h）得到 kWh，务必展示完整因次抵消（dimensional analysis）与单位。"
      },
      {
        "label": "人均能耗与增长百分比 · Per Capita Use & Percent Change",
        "expr": "Per Capita = Total Energy / Population; % Change = ((Final - Initial) / Initial) * 100%",
        "latex": [
          "E_{\\text{per capita}} = \\frac{E_{\\text{total}}}{\\text{Population}}, \\quad \\%\\,\\Delta = \\frac{V_{\\text{final}} - V_{\\text{initial}}}{V_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "比较发达与发展中国家时务必区分总能耗（Total）与人均能耗（Per Capita）：人口大国总能耗可能领先，但人均能耗通常仍明显低于发达国家。"
      }
    ],
    "mechanisms": [
      {
        "title": "发展中国家的能源阶梯跃迁（Energy Ladder During Development）",
        "detail": "低收入地区因电力基建不足与收入受限，高度依赖易获取的薪柴与粪便等生计能源；随着工业化、城市化与交通机动化推进，工厂、电网与汽车迅速推高煤炭、石油与天然气等高能量密度商业化石燃料的消费占比。"
      },
      {
        "title": "发达国家高人均能耗结构（High Per-Capita Footprint in Developed Nations）",
        "detail": "发达国家虽然服务业占比高、能效技术更先进，但因私家车普及、大面积住宅供暖制冷、高消费供应链与数据中心耗电，人均能耗往往是低收入发展中国家的 5 至 15 倍。"
      },
      {
        "title": "可得性、价格与政府法规三因素驱动（Availability, Price & Policy Drivers）",
        "detail": "本地煤炭或油气储量决定初始供给成本，国际燃料价格波动影响电厂调度，而政府碳税（carbon tax）、可再生能源配额制（RPS）、税收抵免或燃油效率法规（CAFE）则可逆转市场价格信号，加速清洁能源替代。"
      }
    ],
    "diagram": {
      "type": "apes-global-energy-use",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "全球能源结构演变与发达/发展中国家人均能耗对比（Global Energy Mix & Per-Capita Trends）",
      "axes": "核心模块布局：Developed vs Developing Nations · 能耗差异 ｜ Industrialization Shift · 工业化转型",
      "steps": [
        "1. 识全局占比：化石燃料（石油、煤炭、天然气）仍占全球一次能源消费约 80%，是最广泛使用的能源。",
        "2. 比发展阶段：低收入国家生物质占比高但人均总量低；新兴工业国化石燃料增速最快；发达国家人均能耗最高且油气占比大。",
        "3. 看政策拐点：价格下降叠加补贴与减排法规，推动风电与光伏成为新增装机最快的部分。"
      ],
      "caption": "全球工业化持续推高总能源需求；审题时务必分清“全国总能耗”与“人均能耗”两个截然不同的指标。"
    },
    "apply": "计算题严守“先统一功率前缀 → 乘容量因子与时间 → 除单户能耗”；趋势题紧扣“发达人均高、工业化增化石、政策价格调结构”。",
    "applySteps": [
      "步骤 1（搭建因次分析链）：将所有已知量写成分数形式（如 500 MW × 1,000 kW/MW × 0.80 × 24 h），逐一划去分子分母相同单位，确认最终单位与问题完全一致。",
      "步骤 2（检查科学计数法与零的个数）：APES 计算常涉及 10⁶（million）与 10⁹（billion），先用科学计数法合并指数（如 9.6 × 10⁶ ÷ 3.0 × 10¹ = 3.2 × 10⁵），杜绝少写或多写一个零。",
      "步骤 3（解读国别能源数据表）：若表格同时给出人口与总能耗，先估算人均能耗（Total / Population）再判断发展水平；若观察发展中国家随时间变化，锁定“生计生物质占比下降、化石燃料占比上升”。",
      "步骤 4（FRQ 2 政策归因规范）：解释政府法规如何改变能源消费时，写出具体政策工具（如 tax credits for solar panels、carbon tax on coal、renewable portfolio standard）及其如何降低清洁能源相对价格或提高化石燃料使用成本。"
    ]
  },
  "environmental-science:6.3": {
    "rule": "Greater burial depth, heat, and pressure upgrade peat through lignite and bituminous coal to high-energy anthracite, while natural gas burns cleanest and cogeneration doubles useful energy recovery by capturing waste heat（深埋高温高压使泥炭依次升级为褐煤、烟煤与高热值无烟煤；天然气燃烧最清洁；热电联产通过回收余热使综合热效率翻倍）。",
    "formulas": [
      {
        "label": "煤阶地质演化序列 · Coalification Progression",
        "expr": "Peat -> Lignite -> Bituminous -> Anthracite (Heat, Pressure, Depth, Carbon % increase; Moisture decreases)",
        "latex": [
          "\\text{Peat} \\xrightarrow{\\uparrow T,\\, \\uparrow P,\\, \\uparrow \\text{Depth}} \\text{Lignite} \\longrightarrow \\text{Bituminous} \\longrightarrow \\text{Anthracite}"
        ],
        "note": "记忆口诀：P-L-B-A（越向右，含碳量与热值越高、含水量越低；美国储量最大且电站最常用的是 Bituminous 烟煤，含碳最高的是 Anthracite 无烟煤）。"
      },
      {
        "label": "热电联产综合热效率 · Cogeneration (CHP) Overall Efficiency",
        "expr": "Efficiency_CHP = ((Electricity Output + Useful Heat Output) / Fuel Energy Input) * 100%",
        "latex": [
          "\\eta_{\\text{CHP}} = \\frac{E_{\\text{electricity}} + Q_{\\text{useful heat}}}{E_{\\text{fuel input}}} \\times 100\\%"
        ],
        "note": "传统单循环燃煤电厂热效率仅约 30%–38%，近三分之二能量以废热散失；热电联产回收蒸汽余热后，综合效率可达 70%–85%。"
      }
    ],
    "mechanisms": [
      {
        "title": "煤化作用的热压分级机制（Heat-and-Pressure Coalification）",
        "detail": "古代沼泽植物遗体在缺氧水体中先形成泥炭（peat）；随着上覆沉积物不断加厚，深埋产生的地热与静岩压力持续挤出水分和挥发分、富集碳元素，依次生成褐煤（lignite）、烟煤（bituminous）直至变质程度最高的无烟煤（anthracite）。"
      },
      {
        "title": "油砂沥青开采的高环境代价（Tar Sands Bitumen Extraction）",
        "detail": "油砂中的沥青（bitumen）在常温下黏稠如固态，不能像常规原油一样直接抽采，必须露天剥离表土或向地下注入高温蒸汽软化，再消耗大量淡水分离黏土和砂砾并加氢改质，导致毁林、尾矿池水污染及远高于常规石油的全生命周期 CO₂ 排放。"
      },
      {
        "title": "热电联产的废热梯级利用（CHP Waste-Heat Recovery）",
        "detail": "发电厂驱动蒸汽轮机后排出的中低温蒸汽原本需通过冷却塔白白排入大气或水体；热电联产系统通过隔热管道将这些余热直接输送给邻近高校、医院或工厂用于供暖与工艺加热，大幅削减单位综合供能所需的燃料消耗与排放。"
      }
    ],
    "diagram": {
      "type": "apes-fuel-types-cogeneration",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "煤阶演化路径与热电联产（CHP）能流对比图（Coal Ranks & Cogeneration Flow）",
      "axes": "左侧：埋深/温度/压力随煤阶（Peat → Anthracite）递增；右侧：传统电站（~35%效率）vs. 热电联产（~80%效率）能量分配条",
      "steps": [
        "1. 排煤阶顺序：Peat（前体）→ Lignite（低热值高水分）→ Bituminous（高储量、常含硫）→ Anthracite（最高碳含量与热值）。",
        "2. 辨油气差异：天然气（CH₄）燃烧最清洁；油砂由黏土+砂+水+沥青（bitumen）构成，提取能耗极高。",
        "3. 算联产增益：传统电厂将约 65% 热量直接浪费，热电联产把其中 40%–45% 回收为有用供热，总利用率翻倍。"
      ],
      "caption": "热电联产并不改变单台轮机的发电极限，而是通过回收原本废弃的热能显著提高一次燃料的综合利用率。"
    },
    "apply": "先按煤阶口诀（P-L-B-A）判煤质，再用成分特征区分天然气与油砂，计算联产效率时把电能与有效热能相加再除燃料总输入。",
    "applySteps": [
      "步骤 1（速判煤阶属性）：题干给出含碳量、含水量或埋深/变质程度时，按 Peat < Lignite < Bituminous < Anthracite 排序，注意 Peat 是煤炭前体而非三种正式煤阶之一。",
      "步骤 2（精准识别燃料成分）：看到 “mostly methane / cleanest fossil fuel” 锁定 Natural Gas；看到 “clay, sand, water, and bitumen” 锁定 Tar Sands；看到 “firewood and charcoal in developing countries” 锁定 Wood。",
      "步骤 3（热电联产定量计算）：明确分子为电能输出加有用热能输出，分母为燃料总输入；注意区分“效率提升百分点（percentage points）”与“相对提升百分比（% increase）”。",
      "步骤 4（FRQ 2 得分表述）：描述热电联产优势时，写明“uses a single fuel source to produce both electricity and useful heat, increasing overall thermal efficiency and reducing total fossil fuel burned and CO₂ emitted”。"
    ]
  },
  "environmental-science:6.4": {
    "rule": "Ancient terrestrial swamps produced unevenly distributed coal beds, ancient anoxic shallow seas produced concentrated oil and gas traps, and proven reserves shift dynamically with price and technology even as total geologic stocks remain fixed（古陆地沼泽造就煤炭分布，古缺氧浅海造就油气圈闭；地质总储量虽固定，但探明可采储量会随价格与开采技术动态调整）。",
    "formulas": [
      {
        "label": "储采比 / 静态可采年限 · Reserves-to-Production (R/P) Ratio",
        "expr": "Years Remaining = Proven Reserves / Annual Extraction (or Consumption) Rate",
        "latex": [
          "\\text{Years Remaining}\\,(R/P) = \\frac{\\text{Proven Reserves}}{\\text{Annual Extraction Rate}}"
        ],
        "note": "计算前务必统一分子与分母的数量级（如 billion metric tons 与 million metric tons 之间差 10³ 倍）；该值假设未来开采率与探明储量恒定。"
      },
      {
        "label": "区域全球储量占比 · Regional Share of Global Reserves",
        "expr": "Regional Share (%) = (Regional Proven Reserves / Global Proven Reserves) * 100%",
        "latex": [
          "\\text{Regional Share}\\,(\\%) = \\frac{R_{\\text{region}}}{R_{\\text{global}}} \\times 100\\%"
        ],
        "note": "用于解读世界能源分布地图或柱状图（Skill 2.B），如中东占全球常规石油探明储量近半，美俄澳中印主导全球煤炭储量。"
      }
    ],
    "mechanisms": [
      {
        "title": "煤炭的古陆地沼泽成因（Terrestrial Wetland Coal Formation）",
        "detail": "石炭纪等温暖湿润地质时期，广袤的内陆淡水沼泽生长茂密蕨类与木本植物，死后沉入缺氧泥炭层免于完全好氧分解，随后被泥沙掩埋压实成厚煤层，因此今日煤炭集中分布于美国、俄罗斯、澳大利亚、中国与印度等古陆块盆地。"
      },
      {
        "title": "油气的古浅海沉积与构造圈闭（Marine Plankton & Structural Traps）",
        "detail": "数千万至数亿年前，热带浅海（如古特提斯洋/今波斯湾）中大量海洋浮游生物死亡沉底并被缺氧海泥迅速覆盖，经地温热解生成液态石油与天然气；油气因密度低于水向上运移，唯有遇到背斜或盐丘下方的不透水盖层才能聚集成大型油气田。"
      },
      {
        "title": "探明储量的经济与技术弹性（Dynamic Proven Reserves）",
        "detail": "“探明储量”并非地球上的全部资源，而是“当前价格与技术下可盈利开采的部分”。当国际油价飙升或水平钻井与水力压裂技术成熟后，原本高成本的页岩油气与油砂会被重新划入探明储量，使 R/P 可采年限短期上升，但这不改变资源本身不可再生的本质。"
      }
    ],
    "diagram": {
      "type": "apes-energy-distribution",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "全球能源地质分布格局与成矿环境对照图（Global Energy Resource Distribution）",
      "axes": "地图区域：北美、南美、中东、欧亚大陆、澳洲与非洲；图例：煤炭、常规石油/油砂、天然气与铀矿主产区及对应地质成因",
      "steps": [
        "1. 看煤炭集中带：美、俄、澳、中、印对应古陆地沼泽沉积盆地，全球储采比通常超过 100 年。",
        "2. 看油气富集带：中东（波斯湾）、委内瑞拉、加拿大油砂、俄罗斯与美国页岩盆地对应古浅海与烃源岩构造圈闭。",
        "3. 看铀矿富集带：澳大利亚、哈萨克斯坦与加拿大拥有全球过半铀矿探明储量，取决于岩浆热液与古老沉积成矿史。"
      ],
      "caption": "能源空间分布极不均衡是地质历史差异的直接结果，也是国际能源贸易、价格波动与地缘冲突的物理根源。"
    },
    "apply": "解释分布不均必提“古地质环境差异（陆地沼泽 vs. 浅海盆地）”；算 R/P 年限先统一 billion 与 million；辨析探明储量牢记“技术+价格”双条件。",
    "applySteps": [
      "步骤 1（匹配地质成因与燃料）：看到 Coal 联想到古代陆生植物与淡水沼泽（terrestrial swamps/peat）；看到 Crude Oil / Natural Gas 联想到古代海洋浮游生物（marine plankton）、缺氧沉积与盖层圈闭。",
      "步骤 2（R/P 储采比单位核对）：把 billion 写成 × 10⁹、million 写成 × 10⁶（或直接统一换算成 billion），如 240 billion ÷ 0.6 billion/yr = 400 years，杜绝数量级差 1,000 倍。",
      "步骤 3（区分地质总资源与探明储量）：当题干问为何“探明储量在过去 30 年反而增加”，绝不能回答“化石燃料正在快速再生”，正确机制是新勘探发现、油价上涨或压裂等新技术使低品位矿藏变得经济可采。",
      "步骤 4（FRQ 2 能源安全对策）：针对资源分布不均导致的进口依赖问题，提出具体可行方案：发展本地可再生能源（风电/光伏/地热）、提高交通与建筑能效、实现进口来源多元化。"
    ]
  },
  "environmental-science:6.5": {
    "rule": "Fossil fuel electricity follows one universal thermodynamic chain (Fuel → Heat → Steam → Turbine → Generator → Electricity), while hydraulic fracturing trades abundant shale gas for groundwater contamination, VOC/methane emissions, and wastewater hazards（化石燃料发电遵循“燃料→热→蒸汽→涡轮→发电机→电”统一链条；水力压裂在释放页岩油气的同时带来地下水污染、VOCs/CH₄ 泄漏与返排废水风险）。",
    "formulas": [
      {
        "label": "甲烷完全燃烧化学方程式 · Complete Combustion of Methane",
        "expr": "CH4 + 2 O2 -> CO2 + 2 H2O + Thermal Energy",
        "latex": [
          "\\mathrm{CH}_4 + 2\\,\\mathrm{O}_2 \\longrightarrow \\mathrm{CO}_2 + 2\\,\\mathrm{H}_2\\mathrm{O} + \\text{Energy}"
        ],
        "note": "APES CED ENG-3.E.1 核心反应：碳氢燃料 + O₂ 产生 CO₂ 与 H₂O 并释放热能；若氧气不足（不完全燃烧）还会产生有毒的一氧化碳（CO）与烟尘颗粒。"
      },
      {
        "label": "火力发电厂热效率计算 · Thermal Power Plant Efficiency",
        "expr": "Efficiency = (Electrical Energy Output / Fuel Energy Input) * 100%; Waste Heat = Input - Output",
        "latex": [
          "\\eta = \\frac{E_{\\text{elec}}}{E_{\\text{fuel}}} \\times 100\\%, \\quad E_{\\text{fuel}} = \\frac{E_{\\text{elec}}}{\\eta}"
        ],
        "note": "反求所需燃料能量时务必“输出除以效率”（而非相乘！），例如输出 700 MWh、效率 35%，所需煤能 = 700 ÷ 0.35 = 2,000 MWh，散失废热 1,300 MWh。"
      }
    ],
    "mechanisms": [
      {
        "title": "火电厂四级能量转化链路（Thermal Power Generation Chain）",
        "detail": "锅炉燃烧煤、油或天然气将化学能转化为热能 → 加热锅炉水管产生高温高压水蒸气 → 蒸汽冲击涡轮叶片旋转（热能→机械动能）→ 涡轮转轴驱动发电机切割磁感线输出交流电（机械能→电能），凝汽器再将乏汽冷却循环。"
      },
      {
        "title": "水力压裂的地下水与大气双路径污染（Fracking Groundwater & Air Pathways）",
        "detail": "水力压裂通过高压向页岩层注入数百万加仑含砂与化学添加剂的压裂液以撑开微裂缝。若钻井水泥套管（well casing）破裂或地表返排废水池泄漏，压裂化学液与甲烷会渗入浅层饮用水含水层；同时井口与储罐会挥发苯类 VOCs 并逃逸强温室气体 CH₄。"
      },
      {
        "title": "煤炭开采与燃烧的多介质生态破坏（Coal Mining & Combustion Impacts）",
        "detail": "露天开采与山顶剥采直接摧毁森林表土并填埋河谷，裸露黄铁矿遇水氧化产生酸性矿山排水（AMD）；燃烧除释放 CO₂ 外，还排放形成酸雨的 SO₂ 与 NOₓ、神经毒物汞（Hg）以及含重金属的粉煤灰（coal ash）。"
      }
    ],
    "diagram": {
      "type": "apes-fossil-fuels-fracking",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "火电厂发电流程与水力压裂污染路径图（Fossil Fuel Plant & Fracking Diagram）",
      "axes": "上半图：锅炉燃烧 → 蒸汽 → 涡轮 → 发电机 → 电网与冷却塔；下半图：垂直+水平井穿过浅层含水层进入深层页岩气层",
      "steps": [
        "1. 识发电闭环：燃烧燃料仅负责“烧开水”，真正切割磁感线发电的是由蒸汽推动的涡轮+发电机组。",
        "2. 找压裂风险点：井筒套管穿越浅层饮用水含水层（aquifer），套管渗漏或返排液溢出可直接污染地下水。",
        "3. 记两类主污染物：APES CED 明确必考水力压裂引发 groundwater contamination 与 VOCs（及 CH₄）释放。"
      ],
      "caption": "核电、煤电、气电与地热电站后半段共用同一套“蒸汽→涡轮→发电机”物理装置，差异仅在于热源与污染类型。"
    },
    "apply": "发电流程严守四步顺序，压裂危害必写“地下水污染 + VOCs/甲烷 + 废水诱发地震”，效率反算牢记“输出除以效率”。",
    "applySteps": [
      "步骤 1（核对发电能量顺序）：确认顺序为 Chemical → Thermal → Kinetic (steam) → Mechanical (turbine) → Electrical (generator)，排除跳过蒸汽/涡轮直接从燃烧产电的错误选项。",
      "步骤 2（FRQ 2 压裂危害高分写法）：绝对禁止只写“fracking pollutes water and air”；必须精准写明“leaking well casings or flowback wastewater spills can contaminate groundwater aquifers with fracking chemicals and methane”以及“releases volatile organic compounds (VOCs) that contribute to tropospheric ozone/smog”。",
      "步骤 3（效率计算防错校验）：计算完燃料输入后务必检验物理合理性——燃料输入能量必须严格大于输出电能，否则说明误把除法算成了乘法。",
      "步骤 4（识别组合循环优势）：若题干提及 Combined-Cycle Natural Gas（CCGT），理解其先用燃气直接驱动燃气轮机、再用排气余热烧水驱动蒸汽轮机，因此热效率高达 ~60%（远高于传统煤电 ~35%）。"
    ]
  },
  "environmental-science:6.6": {
    "rule": "Nuclear fission emits zero operational air pollutants (CO₂, SO₂, NOₓ) yet remains nonrenewable because U-235 is finite, while radioactive decay cuts remaining mass in half every single half-life regardless of temperature or pressure（核裂变运行零大气污染但仍属不可再生，且带来热污染与长寿期核废料；放射性物质每经过一个半衰期剩余质量严格减半）。",
    "formulas": [
      {
        "label": "铀-235 典型核裂变链式反应 · Uranium-235 Fission Reaction",
        "expr": "235U + 1n -> 141Ba + 92Kr + 3 1n + Thermal Energy",
        "latex": [
          "^{235}_{92}\\mathrm{U} + ^{1}_{0}n \\longrightarrow ^{141}_{56}\\mathrm{Ba} + ^{92}_{36}\\mathrm{Kr} + 3\\,^{1}_{0}n + \\text{Energy}"
        ],
        "note": "每次裂变释放 2–3 个新中子，由慢化剂（水）减速维持链式反应，并由控制棒（硼/镉）吸收多余中子防止失控。"
      },
      {
        "label": "放射性同位素半衰期衰变公式 · Radioactive Half-Life Decay",
        "expr": "n = t / t_(1/2); N(t) = N_0 * (1/2)^n",
        "latex": [
          "n = \\frac{t}{t_{1/2}}, \\quad N(t) = N_0 \\left(\\frac{1}{2}\\right)^n"
        ],
        "note": "APES 必考算式：每过 1 个半衰期剩 1/2，2 个剩 1/4，3 个剩 1/8，4 个剩 1/16（6.25%），5 个剩 1/32（3.125%）；通常需储存至少 10 个半衰期才衰减至原始活度的 1/1024（<0.1%）。"
      }
    ],
    "mechanisms": [
      {
        "title": "压水堆闭路循环与冷却水热污染（PWR Loop & Thermal Pollution）",
        "detail": "反应堆堆芯内燃料棒裂变放热加热一回路高压水，经蒸汽发生器把二回路水煮沸为蒸汽推动涡轮发电；三回路从江河或海洋取冷水冷凝蒸汽后排回自然水体，导致受纳水体升温、溶解氧（DO）下降并加速水生生物代谢耗氧。"
      },
      {
        "title": "高放废料长期隔离难题（Spent Fuel Storage Bottleneck）",
        "detail": "乏燃料虽不再高效发电，但其中的裂变产物（如 Cs-137，t₁/₂ = 30 年）与超铀元素（如 Pu-239，t₁/₂ = 24,100 年）仍持续释放强电离辐射与衰变热，目前美国尚无永久性深层地质处置库（尤卡山项目停滞），只能暂存于电站乏燃料水池与干式混凝土贮存桶（dry casks）。"
      },
      {
        "title": "三大历史核事故成因与生态后果（Three Mile Island, Chernobyl, Fukushima）",
        "detail": "① 1979 年美国三里岛（Three Mile Island）：冷却阀故障叠加人为误判致部分堆芯熔毁，但安全壳阻挡了绝大部分辐射，引发美国长期停建新核电；② 1986 年苏联切尔诺贝利（Chernobyl）：安全测试违规叠加石墨慢化堆设计缺陷与无安全壳，引发爆炸大火，大量 I-131 与 Cs-137 随风扩散，致周边甲状腺癌激增并形成永久隔离区；③ 2011 年日本福岛第一核电站（Fukushima）：9.0 级地震引发海啸淹没备用柴油发电机，冷却丧失致三座反应堆熔毁并向大气与太平洋释放放射性物质。"
      }
    ],
    "diagram": {
      "type": "apes-nuclear-fission",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "核裂变反应堆发电结构与半衰期衰减规律图（Nuclear Reactor & Decay Model）",
      "axes": "左侧：安全壳内燃料棒（U-235）、控制棒、蒸汽发生器、涡轮机、发电机与冷却水排放；右侧：质量随半衰期数 n 呈指数减半曲线",
      "steps": [
        "1. 辨核心部件：燃料棒提供 U-235，控制棒插入吸收中子降功率/停堆，安全壳（containment structure）防止辐射外泄。",
        "2. 判环境得失：运行零 CO₂/SO₂/NOₓ（大气更清洁），但存在不可再生铀矿开采、热污染（降 DO）与高放固废三大痛点。",
        "3. 读半衰期图：先在纵轴找初始值一半（N₀/2）对应的横轴时间即 t₁/₂，再计算总时间包含几个半衰期 n = t / t₁/₂ 并连续除以 2。"
      ],
      "caption": "核电与火电后半段同为蒸汽发电，但核电将大气污染问题置换为长寿期放射性固废、热污染与低概率高后果事故风险。"
    },
    "apply": "半衰期题先定 t₁/₂ 再数半衰期步数连除以 2；部件题牢记控制棒吸中子；事故题精准区分三里岛、切尔诺贝利与福岛诱因。",
    "applySteps": [
      "步骤 1（半衰期阶梯列表法）：遇到半衰期计算或读图题，直接写出阶梯表（0→N₀，1 t₁/₂→N₀/2，2 t₁/₂→N₀/4，3 t₁/₂→N₀/8，4 t₁/₂→N₀/16），既防算错又完全满足 FRQ 3 展示步骤要求。",
      "步骤 2（严控核电环境表述）：在 FRQ 2 讨论核电缺点时，切忌笼统写“causes pollution”，必须明确写出“releases thermal pollution that decreases dissolved oxygen in aquatic ecosystems”或“generates long-lived high-level radioactive waste requiring secure geologic storage for thousands of years”。",
      "步骤 3（区分核裂变与核聚变）：当前所有商用核电站均采用铀-235 核裂变（fission，重核分裂），而非太阳中的氢核聚变（fusion，轻核聚合，尚未商业化）。",
      "步骤 4（冷却塔白烟防陷阱）：核电站巨型双曲线冷却塔冒出的白色烟羽是无毒水蒸气（water vapor），并非二氧化碳或放射性烟尘。"
    ]
  },
  "environmental-science:6.7": {
    "rule": "Solid biomass is inexpensive yet emits CO, NOₓ, PM, VOCs, and drives deforestation when overharvested; corn ethanol recycles modern carbon at combustion yet delivers a low EROEI due to heavy fossil-fuel farming inputs（固体生物质廉价但排放多种空气污染物并易致毁林；玉米乙醇燃烧虽属现代碳循环，但因农业与蒸馏高耗能导致 EROEI 偏低）。",
    "formulas": [
      {
        "label": "现代碳光合—燃烧循环 · Modern Biogenic Carbon Loop",
        "expr": "6 CO2 + 6 H2O + sunlight <-> C6H12O6 + 6 O2",
        "latex": [
          "6\\,\\mathrm{CO}_2 + 6\\,\\mathrm{H}_2\\mathrm{O} + \\text{Sunlight} \\rightleftharpoons \\mathrm{C}_6\\mathrm{H}_{12}\\mathrm{O}_6 + 6\\,\\mathrm{O}_2"
        ],
        "note": "仅就燃烧一步而言，乙醇释放的 CO₂ 等于作物生长时吸收的现代碳；但若计入化肥生产、农机柴油与毁林开荒，全生命周期通常并非严格零净碳排放。"
      },
      {
        "label": "生物燃料 EROEI 与净能量计算 · Biofuel EROEI & Net Energy",
        "expr": "EROEI = Energy Output / Energy Input; Net Energy = Energy Output - Energy Input",
        "latex": [
          "\\text{EROEI} = \\frac{E_{\\text{output}}}{E_{\\text{input}}}, \\quad E_{\\text{net}} = E_{\\text{output}} - E_{\\text{input}}"
        ],
        "note": "对比参考值：玉米乙醇 EROEI ≈ 1.1–1.3（极低），甘蔗乙醇 ≈ 8，风能 ≈ 18–20；EROEI 越接近 1，意味着生产过程消耗掉的能量几乎抵消了燃料产出。"
      }
    ],
    "mechanisms": [
      {
        "title": "固体生物质燃烧的多污染物与健康效应（Solid Biomass Air Pollutants）",
        "detail": "薪柴、农秆和干粪在低温开放灶具中往往不完全燃烧，释放大量细颗粒物（PM₂.₅）、一氧化碳（CO）、氮氧化物（NOₓ）与挥发性有机物（VOCs），导致发展中国家妇女儿童慢性支气管炎、哮喘与肺炎发病率显著升高；同时周边林木超采诱发毁林、水土流失与沙漠化。"
      },
      {
        "title": "玉米乙醇低 EROEI 的隐性化石能耗链（Corn Ethanol Energy Inputs）",
        "detail": "玉米属于高耗水高耗肥作物：合成氮肥（哈伯法耗天然气）、耕作与收割农机柴油、灌溉抽水电耗以及发酵液高温蒸馏浓缩均需投入巨量化石燃料，使每投入 1 单位能量仅产出约 1.1–1.3 单位乙醇能量，同时推高粮食价格并加剧富营养化径流。"
      },
      {
        "title": "高效率二代与废弃物生物质路径（Advanced Biofuels & Biogas）",
        "detail": "相比食用玉米，利用非粮纤维素废弃物（柳枝稷、秸秆）、高产热带甘蔗、高油脂微藻或畜禽粪便厌氧发酵产沼气（CH₄）可大幅提高 EROEI，并避免占用优质耕地与“以粮代油”的粮食安全冲突。"
      }
    ],
    "diagram": {
      "type": "apes-biomass-energy",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "固体生物质污染链与玉米乙醇 EROEI 权衡图（Biomass Pollutants & Ethanol EROEI）",
      "axes": "左侧：现代碳吸收与燃烧释放闭环及 5 种污染物（CO₂、CO、NOₓ、PM、VOCs）；右侧：不同燃料 EROEI 柱状对比（玉米乙醇 vs. 甘蔗乙醇 vs. 常规石油）",
      "steps": [
        "1. 记固体生物质五类排放：CO₂、CO、NOₓ、particulates（PM）与 VOCs，外加过量采伐引发 deforestation。",
        "2. 辨乙醇“现代碳”考法：直接燃烧乙醇不新增古代化石碳，但玉米乙醇因 EROEI 极低而效益受限。",
        "3. 提改进对策（Skill 7.B）：改用高效通风改良炉灶（improved cookstoves）、可持续人工林、甘蔗/纤维素乙醇或沼气池。"
      ],
      "caption": "生物质属于可再生能源，但绝不等于“无污染”或“高效能源”——室内颗粒物毒害、毁林风险与玉米乙醇低 EROEI 是 APES 三大高频考点。"
    },
    "apply": "固体生物质必答具体五种污染物+毁林；液体乙醇紧扣“现代碳不增化石碳，但玉米 EROEI 低”；计算题直接算 Output ÷ Input。",
    "applySteps": [
      "步骤 1（背准 ENG-3.I.1 污染物清单）：在 FRQ 2 中写生物质燃烧空气污染时，具体点名至少两种——carbon monoxide (CO)、particulate matter (PM)、nitrogen oxides (NOₓ) 或 volatile organic compounds (VOCs)，切忌只写“air pollution”。",
      "步骤 2（精准区分乙醇利弊）：优势写“substitute for gasoline that recycles modern carbon without introducing additional fossil carbon via combustion”；劣势必写“low EROEI for corn ethanol”以及化肥径流、耕地竞争与土地利用变化碳排放。",
      "步骤 3（提出针对性治理方案）：针对发展中国家薪柴污染与毁林（Skill 7.B），推荐高效清洁炉灶（减少耗柴与室内 PM/CO）、太阳能灶（solar cookers）、小型沼气池或可持续社区林业轮伐。",
      "步骤 4（校验 EROEI 数值含义）：若算得 EROEI = 1.2，表明每产出 1.2 单位能量就要消耗 1.0 单位投入，净能量仅 0.2 单位，远低于风电或水电。"
    ]
  },
  "environmental-science:6.8": {
    "rule": "Passive solar uses zero pumps or electricity, active solar uses mechanical equipment to heat and store fluid, and photovoltaic cells convert photons directly into electricity—clean in operation yet limited by sunlight intermittency and desert habitat impacts（被动太阳能无机械耗电、主动太阳能借泵与集热器储热、光伏直接光电转换；运行零排放，但受光照间歇性与荒漠生态破坏制约）。",
    "formulas": [
      {
        "label": "光伏年发电量与电费节省 · Solar PV Output & Annual Savings",
        "expr": "Annual kWh = Rated Capacity (kW) * Peak Sun Hours/day * Days/yr; Annual Savings ($) = Annual kWh * Rate ($/kWh)",
        "latex": [
          "E_{\\text{annual}}\\,(\\text{kWh}) = P_{\\text{PV}}\\,(\\text{kW}) \\times \\text{Peak Sun Hours/day} \\times \\text{Days/yr}",
          "\\text{Annual Savings}\\,(\\$) = E_{\\text{annual}} \\times \\text{Electricity Rate}\\,(\\$/\\text{kWh})"
        ],
        "note": "审题注意是全年 365 天还是题干给定的等效晴天数（如 300 days/yr）；峰日照时数（peak sun hours）已折算光照强度。"
      },
      {
        "label": "太阳能投资回收期 · Simple Payback Period",
        "expr": "Payback Period (years) = Net Installation Cost ($) / Annual Electricity Savings ($/yr)",
        "latex": [
          "\\text{Payback Period}\\,(\\text{yr}) = \\frac{\\text{Net Installation Cost}\\,(\\$)}{\\text{Annual Savings}\\,(\\$/\\text{yr})}"
        ],
        "note": "若题干提到政府补贴或税收抵免（tax credit），务必先从总价中减去补贴得到净成本（Net Cost），再除以年节省电费。"
      }
    ],
    "mechanisms": [
      {
        "title": "硅半导体光电效应直流发电（Photovoltaic Direct Conversion）",
        "detail": "太阳光子撞击光伏电池中掺杂的 n 型与 p 型硅片，将电子激发跃迁产生定向直流电（DC），经逆变器（inverter）转为交流电（AC）并网。整个过程无需燃烧、无需烧水、无涡轮转动，维护成本极低，但受限于日照时段与阴云天气。"
      },
      {
        "title": "被动式建筑的冬暖夏凉几何原理（Passive Solar Seasonal Geometry）",
        "detail": "在北半球，冬季太阳高度角低，阳光可透过朝南大面积低辐射玻璃直射室内高热容深色石材/混凝土地板蓄热并夜间缓释；夏季太阳高度角高，屋檐挑檐（overhang）与南侧落叶乔木遮挡烈日，零耗电大幅降低暖通空调负荷。"
      },
      {
        "title": "大型荒漠电站的生态与材料隐忧（Desert Farm & Lifecycle Trade-Offs）",
        "detail": "大型地面光伏或光热电站常建于光照充沛的莫哈韦或索诺兰荒漠，大面积清表与围栏会割裂荒漠陆龟（desert tortoise）等脆弱物种栖息地，聚光光热塔高温光束可灼伤飞过鸟类并消耗稀缺荒漠水清洗镜面；此外光伏板制造消耗能量且退役含镉、铅等重金属需规范回收。"
      }
    ],
    "diagram": {
      "type": "apes-solar-pv-thermal",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "被动太阳能、主动集热与光伏发电对比模型（Passive, Active & PV Solar Systems）",
      "axes": "三栏结构对比：被动式建筑南窗+蓄热体、主动式屋顶液体集热器+水泵储水罐、硅光伏阵列+逆变器+储能电池",
      "steps": [
        "1. 判有无机械电力部件：完全不用水泵风扇的建筑采光蓄热 = Passive Solar；带水泵循环液体的热水器或 CSP = Active Solar。",
        "2. 判是否直接产电：唯一不经过“烧水→蒸汽→涡轮”直接把光变电的是光伏电池（PV）。",
        "3. 看午晚供需错配：正午光伏出力达峰而居民用电晚高峰（日落后）缺口最大，需配套锂电池或抽水蓄能平抑波动。"
      ],
      "caption": "APES 极爱对比被动太阳能、主动太阳能与光伏电池三者边界：看清“是否用泵/电”以及“产出是热还是电”即可一秒锁定。"
    },
    "apply": "概念题严分 Passive / Active / PV 三类；数据题盯住日落后晚高峰间歇性；计算题套“净成本 ÷ 年省电费”求回收期。",
    "applySteps": [
      "步骤 1（三分类快速排查）：题干出现 south-facing windows / overhangs / brick floor（无水泵）→ Passive Solar；出现 pumps / circulating liquid / rooftop solar water heater / mirrors heating molten salt → Active Solar；出现 silicon panels / direct electricity → Photovoltaic。",
      "步骤 2（解读发电曲线数据表，Skill 5.C）：观察光伏发电量在正午最高、清晨与夜晚归零的规律，指出必须配置电池储能（battery storage）、跨区电网或地热/水电等调峰电源。",
      "步骤 3（FRQ 2 荒漠电站影响规范写法）：避免写“hurts desert wildlife”，精准写出“clearing and fencing large expanses of fragile desert soil fragments habitat for endemic species such as desert tortoises and increases dust/erosion”，并提出“install solar panels on existing rooftops, parking canopies, and brownfields”作为减缓方案。",
      "步骤 4（回收期计算核验）：确认先扣除补贴/退税得到 Net Cost，再用 kW × peak sun hours × days × $/kWh 求年节省额，最后相除并保留清晰单位（years）。"
    ]
  },
  "environmental-science:6.9": {
    "rule": "Hydroelectric dams generate clean, dispatchable renewable power without combustion emissions, yet trade upstream flooding, blocked fish migration, and downstream silt starvation for electricity and flood control（水电无燃烧废气且可灵活调峰，但大型蓄水坝以淹没上游生境、阻断鱼类洄游与下游缺沙侵蚀为生态代价）。",
    "formulas": [
      {
        "label": "水力发电重力势能功率公式 · Hydroelectric Power Equation",
        "expr": "P = efficiency * rho * g * Q * h",
        "latex": [
          "P = \\eta \\, \\rho \\, g \\, Q \\, h"
        ],
        "note": "其中 ρ 为水密度（1,000 kg/m³），g = 9.8 m/s²，Q 为体积流量（m³/s），h 为大坝落差水头（m）。落差越大、流量越大，发电功率越高。"
      },
      {
        "label": "水库蓄能转换链 · Hydro & Tidal Energy Conversion Chain",
        "expr": "Gravitational Potential Energy (Reservoir) -> Kinetic Energy (Flowing Water) -> Mechanical Energy (Turbine) -> Electrical Energy (Generator)",
        "latex": [
          "\\text{GPE (Reservoir Water)} \\longrightarrow \\text{KE (Flowing Penstock Water)}",
          "\\longrightarrow \\text{Mechanical KE (Turbine)} \\longrightarrow \\text{Electrical Energy (Generator)}"
        ],
        "note": "水电与风电一样直接用流体动能推动涡轮，不需要“燃烧燃料或烧开水产蒸汽”，因此能量转换效率极高（可达 85%–90%）。"
      }
    ],
    "mechanisms": [
      {
        "title": "上游淹没与水体理化性质改变（Upstream Inundation & Habitat Shift）",
        "detail": "建坝蓄水将原本湍急、高溶氧的河流生境（lotic）转变为静水深水库（lentic），淹没广袤河谷森林、农田与居民点；静水层化使库底冷水缺氧，且温暖水面蒸发加剧干旱区水资源净损失。"
      },
      {
        "title": "截沙效应引发的下游退化链（Downstream Silt Starvation）",
        "detail": "河水入库后流速骤降，携带的泥沙与天然养分沉降淤积在坝前（缩短水库寿命）；下泄“清水”侵蚀力增强却不再向泛滥平原与入海三角洲补充泥沙与有机肥，引发海岸侵蚀倒退，并迫使下游农民加大合成化肥施用量。"
      },
      {
        "title": "洄游鱼类受阻与生态修复方案（Migration Barriers & Mitigation）",
        "detail": "大坝物理阻断鲑鱼（salmon）等溯河洄游鱼类前往上游冷清砾石河床产卵，涡轮叶片亦会伤害下海幼鱼。工程缓解措施包括修建阶梯式鱼道（fish ladders）、改建小型径流式电站（run-of-the-river）或拆除老旧低效大坝恢复自然河道。"
      }
    ],
    "diagram": {
      "type": "apes-hydroelectric-dam",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "蓄水大坝水电结构、上下游生态影响与鱼道图解（Hydroelectric Dam & Ecological Impacts）",
      "axes": "左侧上游：蓄水库（水头高度 h）、泥沙淤积层、淹没森林与水库蒸发；中央大坝：压力钢管（penstock）→ 水轮机 → 发电机 + 鱼道；右侧下游：泥沙匮乏河道与三角洲侵蚀",
      "steps": [
        "1. 识发电路径：水库高水位储存重力势能 → 沿压力钢管高速下冲推动水轮机 → 带动发电机产电（效率 ~90%，零燃烧排放）。",
        "2. 找上游代价：淹没陆地生境与社区、水库蒸发失水、淹没植被厌氧分解产 CH₄、坝前泥沙淤积。",
        "3. 找下游代价与缓解：下游缺沙导致肥力下降与海岸侵蚀、阻断鱼类洄游；可通过鱼道（fish ladders）或径流式发电缓解。"
      ],
      "caption": "大型水坝虽不排放燃煤污染物，却深刻重塑整条流域的水文、泥沙通量与生物迁徙通道。"
    },
    "apply": "论证方案优势（Skill 7.F）要具体对比“径流式 vs. 大坝”或“水电 vs. 煤电”；答生态影响必从上游、坝体、下游三条线精准展开。",
    "applySteps": [
      "步骤 1（区分三种水电形式）：大水库可按需调峰但淹地截沙 = Impoundment Dam；无大水库生态干扰小但随丰枯水期波动 = Run-of-the-River；海岸利用月球引力涨落潮发电 = Tidal Energy。",
      "步骤 2（FRQ 2 合理化方案，Skill 7.F）：若题目要求论证用径流式水电或风/光替代新建大坝的优势，必须指出具体生态益处：“maintains natural river flow and sediment transport to downstream deltas, avoids flooding upstream terrestrial habitats, and preserves migratory pathways for fish such as salmon”。",
      "步骤 3（锁定潮汐能限制条件）：潮汐能优势是“highly predictable（由天文潮汐决定，不像风光随机）”且零燃烧排放；劣势是受限于潮差大的特定河口海湾、建设维护抗腐蚀成本高、干扰河口底栖生物与鱼类迁徙。",
      "步骤 4（排除常见混淆项）：水电虽然也会改变下游水温（深水放冷水造成热冲击），但运行过程不排放 SO₂、NOₓ 或煤灰，也绝不会导致酸雨。"
    ]
  },
  "environmental-science:6.10": {
    "rule": "Deep geothermal power delivers continuous, weather-proof baseload electricity but is locked to tectonic plate boundaries, expensive to drill, and can vent toxic H₂S—whereas shallow ground-source heat pumps heat and cool buildings almost anywhere（深层地热能提供全天候基荷电力，但受限于板块边界、钻探昂贵且可释放 H₂S；浅层地源热泵则几乎不受地质区位限制）。",
    "formulas": [
      {
        "label": "地热发电能量转换链 · Geothermal Electricity Conversion Chain",
        "expr": "Earth Internal Heat -> Underground Steam -> Spinning Turbine -> Electric Generator -> Baseload Electricity",
        "latex": [
          "\\text{Earth Interior Heat} \\longrightarrow \\text{Pressurized Steam} \\longrightarrow \\text{Turbine} \\longrightarrow \\text{Generator} \\longrightarrow \\text{Electricity}"
        ],
        "note": "地热能源于地幔与地壳中铀、钍、钾等放射性同位素衰变放热及地球原始余热，是 APES 唯一不直接或间接源自太阳辐射的可再生能源（潮汐能亦源自日月引力）。"
      },
      {
        "label": "地热与风光容量因子对比 · Geothermal vs. Intermittent Renewables",
        "expr": "CF_geothermal (~90%) >> CF_wind (~35-45%) > CF_solar (~20-25%)",
        "latex": [
          "\\text{CF}_{\\text{geothermal}} \\approx 85\\text{--}95\\% \\gg \\text{CF}_{\\text{wind}} \\approx 35\\text{--}45\\% > \\text{CF}_{\\text{solar}} \\approx 20\\text{--}25\\%"
        ],
        "note": "极高的容量因子使地热成为极少数能像核电或火电一样稳定承担全天候基荷（baseload）的可再生能源。"
      }
    ],
    "mechanisms": [
      {
        "title": "板块边界浅层地热梯度与蒸汽发电（Tectonic Steam Generation）",
        "detail": "在离散边界（如冰岛大西洋中脊）、俯冲带（环太平洋火环）或热点下方，岩浆囊距离地表较浅，地下渗水被岩石加热至数百摄氏度并呈高压蒸汽喷出（或通过人工注水提取），推动汽轮机带动发电机全天候发电。"
      },
      {
        "title": "硫化氢（H₂S）释放与闭式回注减排（H₂S Release & Reinjection Control）",
        "detail": "地下深层地热卤水常溶解有硫化氢（H₂S）、微量 CO₂ 与砷/硼等矿物质。传统开式闪蒸电站排汽时会将恶臭有毒的 H₂S 排入大气（氧化后还可生成酸雨前体 SO₂）；改用闭式双循环换热器并将冷却水全部回注地下（reinjection），既能封堵 H₂S 逸散，又能防止局部地下水位枯竭与地面沉降。"
      },
      {
        "title": "地源热泵的双向传热原理（GSHP Bidirectional Heat Exchange）",
        "detail": "地下数米深的浅层土壤不受寒暑气温剧变影响，常年保持约 10–15°C 恒温。冬季地源热泵从相对温暖的土壤中吸热并泵入室内取暖；夏季则反向把室内废热排入相对凉爽的土壤中制冷，大幅削减住宅空调与取暖耗电量。"
      }
    ],
    "diagram": {
      "type": "apes-geothermal-energy",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "深层地热电站回注闭环与浅层地源热泵对照图（Geothermal Plant vs. Ground-Source Heat Pump）",
      "axes": "左侧：深层板块边界岩浆热源 → 生产井抽蒸汽 → 涡轮/发电机 → 冷凝回注井（标注 H₂S 风险）；右侧：浅层恒温土壤（~12°C）地源热泵冬暖夏凉循环",
      "steps": [
        "1. 辨热源来源：深层地热发电依赖板块边界高温蒸汽，运行零燃煤排放且 24/7 稳定基荷输出。",
        "2. 记三大痛点（ENG-3.O.1）：前期钻探造价高（prohibitively expensive）、地理区位高度受限（not easily accessible everywhere）、释放硫化氢（hydrogen sulfide, H₂S）。",
        "3. 分清地源热泵（GSHP）：不发电、不需火山岩浆，利用浅层恒温土层在全球多数住宅实现高效冬暖夏凉。"
      ],
      "caption": "区分“板块边界地热发电厂”与“随处可用的浅层地源热泵”，即可轻松破解 APES 地热高频混淆题。"
    },
    "apply": "发电原理锁定“地热烧水→蒸汽→涡轮→发电机”；选址限制必提板块边界与高昂钻井费；污染物精准写出 H₂S；住宅采暖辨清地源热泵。",
    "applySteps": [
      "步骤 1（必背 ENG-3.O.1 关键词）：在 FRQ 2 中写地热发电局限性时，切勿笼统写“releases toxic gases”，务必精准拼写出 hydrogen sulfide (H₂S)，并补充高昂的钻探初期成本与仅限板块活跃区分布。",
      "步骤 2（强调基荷供电优势）：当题目比较地热与风电/光伏优势时，突出“provides continuous 24/7 baseload electricity unaffected by weather, cloud cover, or wind intermittency”。",
      "步骤 3（严防“局部不可再生”考点）：若地热电站长期抽取地下热水却不回注（no reinjection），会导致局部含水层干涸或岩层冷却，使该地热田在数十年内暂时枯竭；提出水回注（water reinjection）作为可持续管理方案。",
      "步骤 4（判别热泵与发电厂）：若题干场景位于远离板块边界的美国中西部平原住宅，提问如何利用地热降低采暖制冷电费，立即锁定 Ground-Source Heat Pump（GSHP）。"
    ]
  },
  "environmental-science:6.11": {
    "rule": "A hydrogen fuel cell emits only water (H₂O) at the tailpipe, but because free H₂ must be manufactured using an external energy source, hydrogen is truly carbon-free only when produced by renewable-powered electrolysis（氢燃料电池终端仅排放水蒸气，但因自然界无游离氢矿、制氢必须耗能，唯有可再生电力电解水制得的绿氢才能实现全生命周期零碳）。",
    "formulas": [
      {
        "label": "氢燃料电池电化学总反应 · Hydrogen Fuel Cell Reaction",
        "expr": "2 H2 + O2 -> 2 H2O + Electrical Energy (+ Heat)",
        "latex": [
          "2\\,\\mathrm{H}_2 + \\mathrm{O}_2 \\longrightarrow 2\\,\\mathrm{H}_2\\mathrm{O} + \\text{Electrical Energy} + \\text{Heat}",
          "\\text{Anode: } 2\\,\\mathrm{H}_2 \\rightarrow 4\\,\\mathrm{H}^+ + 4\\,e^-, \\quad \\text{Cathode: } \\mathrm{O}_2 + 4\\,\\mathrm{H}^+ + 4\\,e^- \\rightarrow 2\\,\\mathrm{H}_2\\mathrm{O}"
        ],
        "note": "直接发生电化学氧化还原，不经燃烧或蒸汽涡轮，燃料电池单步效率约 50%–60%，显著高于燃油内燃机（~20%–30%），唯一化学产物为 H₂O。"
      },
      {
        "label": "电解水（绿氢）与甲烷重整（灰氢）制氢反应 · H₂ Production Pathways",
        "expr": "Electrolysis: 2 H2O + Electricity -> 2 H2 + O2; SMR: CH4 + 2 H2O -> CO2 + 4 H2",
        "latex": [
          "\\text{Electrolysis: } 2\\,\\mathrm{H}_2\\mathrm{O} + \\text{Electricity} \\longrightarrow 2\\,\\mathrm{H}_2 + \\mathrm{O}_2",
          "\\text{SMR (Grey H}_2\\text{): } \\mathrm{CH}_4 + 2\\,\\mathrm{H}_2\\mathrm{O} \\longrightarrow \\mathrm{CO}_2 + 4\\,\\mathrm{H}_2"
        ],
        "note": "多级效率连乘规则：总效率 = 电解槽效率 × 燃料电池效率（例如 0.70 × 0.50 = 0.35 = 35%），证明制氢再发电比直接给纯电动车电池充电损失更多能量。"
      }
    ],
    "mechanisms": [
      {
        "title": "质子交换膜电化学发电过程（PEM Fuel Cell Operation）",
        "detail": "氢气进入阳极，在铂催化剂作用下解离为质子（H⁺）和电子（e⁻）；质子交换膜只允许 H⁺ 穿过到达阴极，迫使电子沿外部导线流向阴极从而驱动电动机做功；到达阴极的电子、质子与空气中的 O₂ 结合生成纯净水蒸气（H₂O）排出。"
      },
      {
        "title": "“上游制氢”决定真实碳足迹（Upstream Production Carbon Loophole）",
        "detail": "尽管氢能汽车尾气管只冒水蒸气，但目前全球约 95% 工业氢气通过天然气蒸汽重整（SMR）生产，直接向大气排放大量 CO₂；即使采用电解水，若电网电力来自燃煤电厂，上游发电仍会排放大量 CO₂、SO₂ 与 NOₓ。唯有利用风能、太阳能或水电电解水，才能兑现零碳承诺。"
      },
      {
        "title": "成本、储运与能量转换瓶颈（Cost, Infrastructure & Efficiency Hurdles）",
        "detail": "燃料电池依赖昂贵的稀缺金属铂（platinum）作催化剂；氢气密度极低且易燃易渗漏，需极高压储罐（700 bar）或极低温液化（−253°C）并新建专用加氢站；此外“电→氢→电”两次转换造成严重热力学损耗，使其在乘用车效率上逊于直接充电的纯电动车（BEV），但更适合重型卡车、航运与长时储能。"
      }
    ],
    "diagram": {
      "type": "apes-hydrogen-fuel-cell",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "氢燃料电池电化学结构与制氢路径碳足迹图（Hydrogen Fuel Cell & Production Pathways）",
      "axes": "主图：阳极（输入 H₂）→ 质子交换膜（H⁺ 通过）+ 外电路（e⁻ 供电）→ 阴极（输入 O₂，排出 H₂O）；底栏：绿氢（可再生电解）vs. 灰氢（天然气 SMR）对比",
      "steps": [
        "1. 记输入输出：输入 H₂ + 空气中 O₂ → 输出电能 + 唯一排放物 H₂O（水蒸气）。",
        "2. 查氢的来源（ENG-3.Q.1）：自然界无游离氢矿，制氢必须消耗能源；仅靠水+可再生电电解才能零 CO₂。",
        "3. 算串联损耗：电解槽效率 × 燃料电池效率 = 往返总效率，每次能量转换均按热力学第二定律散失废热。"
      ],
      "caption": "审题遇到氢燃料电池，永远同时检查两件事：尾气排放（仅 H₂O）与上游制氢能源来源（绿氢 vs. 化石能源制氢）。"
    },
    "apply": "反应题盯住 H₂ + O₂ → H₂O + 电；环境评价题必查“上游氢气怎么造”；效率计算题将各环节效率小数直接连乘。",
    "applySteps": [
      "步骤 1（秒认电池反应物与产物）：燃料电池阳极吃 H₂、阴极吃空气中 O₂、排气管仅吐 H₂O（水蒸气），零 CO₂、零 NOₓ、零 PM₂.₅ 尾气排放。",
      "步骤 2（FRQ 2 制氢瓶颈精准作答）：回答氢燃料电池为何尚未全面普及或为何可能间接排碳时，必写两点：① energy is required to produce H₂ gas（currently mostly from fossil fuels like natural gas via steam methane reforming, emitting CO₂）；② expensive technology（platinum catalysts）and lack of hydrogen refueling/storage infrastructure。",
      "步骤 3（多级效率连乘计算）：将各串联步骤的百分比先化为小数（如 70% = 0.70，50% = 0.50），直接相乘得到总效率（0.70 × 0.50 = 0.35 = 35%），再乘输入总电量得最终可用输出。",
      "步骤 4（辨析能源载体概念）：若选项声称“hydrogen gas is mined from large underground renewable reservoirs”，立刻排除——氢是能量载体而非地下天然矿产。"
    ]
  },
  "environmental-science:6.12": {
    "rule": "Wind turbines generate clean renewable electricity scaling with the cube of wind speed (P ∝ v³) and allow dual agricultural land use, while bird and bat deaths are mitigated primarily through flyway avoidance and low-wind curtailment（风电出力与风速三次方成正比且兼容农牧用地；减少鸟类与蝙蝠死亡的核心对策是避开迁徙廊道与低风时段停机管控）。",
    "formulas": [
      {
        "label": "风能功率与风速三次方定律 · Wind Power Cubic Law",
        "expr": "P = (1/2) * rho * A * v^3",
        "latex": [
          "P = \\frac{1}{2}\\,\\rho\\,A\\,v^3"
        ],
        "note": "风速 v 翻倍（2v），可用风能功率变为 2³ = 8 倍！这就是为什么建造更高塔筒与开发风速更强更稳的海上风电（offshore wind）能大幅提升发电量。"
      },
      {
        "label": "风电场年发电量与供电户数计算 · Wind Farm Annual Output",
        "expr": "E_annual (kWh) = N_turbines * P_rated (kW) * CF * 8,760 h/yr",
        "latex": [
          "E_{\\text{annual}}\\,(\\text{kWh}) = N_{\\text{turbines}} \\times P_{\\text{rated}}\\,(\\text{kW}) \\times \\text{CF} \\times 8{,}760\\,\\text{h/yr}",
          "\\text{Homes Powered} = \\frac{E_{\\text{annual}}}{E_{\\text{per home/yr}}}"
        ],
        "note": "1 年 = 365 天 × 24 小时 = 8,760 小时；陆上风电容量因子通常 30%–40%，海上风电可达 45%–55%。"
      }
    ],
    "mechanisms": [
      {
        "title": "风能动能到电能的直接机械转化（Direct Kinetic-to-Electrical Path）",
        "detail": "太阳不均匀加热陆海表面形成气压梯度驱动气流（风），流动空气流经翼型叶片产生升力带动转子旋转，经增速齿轮箱驱动发电机切割磁感线输出交流电；无需燃料燃烧、无需冷却水，全运行阶段零热污染与零大气排放。"
      },
      {
        "title": "鸟类与蝙蝠致死机制及科学减缓（Wildlife Mitigation Solutions）",
        "detail": "猛禽（如金雕）与迁徙鸣禽易撞击叶尖线速度极高的叶片，蝙蝠更易在叶片尾流低压区发生肺部气压创伤（barotrauma）。通过将风场选址避开湿地与主要迁徙廊道（migratory flyways）、在低风速夏秋黄昏/夜间提高切入风速（feathering/curtailment）、涂黑单支叶片提升视觉辨识度以及部署雷达预警停机，可将死亡率降低 50%–80%。"
      },
      {
        "title": "海上风电与陆上农牧复合风电权衡（Offshore vs. Onshore Trade-Offs）",
        "detail": "海上风电享受无地形摩擦的高风速（P ∝ v³）与贴近沿海用电中心的优势，且减轻陆上邻避视觉矛盾，但海底打桩、抗盐雾腐蚀与海底电缆造价高昂并可能施工惊扰海洋哺乳动物；陆上风电造价低且可向农民支付地租实现“上发电、下种粮放牧”的双赢。"
      }
    ],
    "diagram": {
      "type": "apes-wind-energy",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "风力涡轮机发电结构与鸟类/蝙蝠保护权衡图（Wind Turbine Mechanics & Wildlife Mitigation）",
      "axes": "主图：机舱剖面（叶片捕捉风动能 → 主轴 → 齿轮箱 → 发电机 → 输电网）+ 下方农田复合用地；右栏：风速三次方曲线与四大生态缓解措施",
      "steps": [
        "1. 记能量转换：移动空气动能 → 旋转叶片/涡轮机械能 → 发电机电能（无燃烧、无蒸汽、无耗水）。",
        "2. 判选址规律：高塔筒与近海风速更强且更稳，因 P ∝ v³ 发电量呈立方级跃升。",
        "3. 答生态对策（Skill 7.B）：针对鸟类与蝙蝠撞击，优先写“避开迁徙廊道（flyways）+ 迁徙夜/低风速停机（curtailment）+ 单叶片涂黑增可见度”。"
      ],
      "caption": "风电虽有鸟类与蝙蝠碰撞代价，但同等发电量下燃煤电厂因气候变暖、酸雨与栖息地破坏导致的鸟类死亡率实际上远高于风电。"
    },
    "apply": "保护对策题（Skill 7.B）牢记“避迁徙廊道 + 低风停机 + 涂黑叶片”；选址对比题套用 P ∝ v³；年发电量计算牢记 1 年 = 8,760 小时。",
    "applySteps": [
      "步骤 1（FRQ 2 鸟类/蝙蝠缓解高分表述，Skill 7.B）：切忌只写“protect birds”；必须给出具体可操作方案，如“site turbines outside major avian migratory flyways”、“curtail turbine rotation (raise cut-in wind speed) during low-wind nights when bats forage”或“paint one turbine blade black to increase motion visibility to birds”。",
      "步骤 2（风场选址多指标评估）：分析数据表时，综合权衡平均风速（决定发电量 P ∝ v³）、是否与迁徙湿地重叠、距输电干线距离以及是否支持农牧复合利用。",
      "步骤 3（年发电量因次分析）：务必写出 Turbines × MW/turbine × 1,000 kW/MW × CF × 8,760 h/yr = kWh/yr，最后除以单户年用电量（kWh/home/yr），确认单位层层抵消。",
      "步骤 4（驳斥风电常见误区）：风电不排放 CO₂、不产生热污染、不消耗淡水，但需要电池储能、跨区高压输电网或水电/天然气调峰来应对无风时段。"
    ]
  },
  "environmental-science:6.13": {
    "rule": "Every kilowatt-hour or gallon of fuel saved through conservation and efficiency avoids 100% of extraction, conversion, and waste-heat losses—making demand reduction the cheapest, cleanest energy resource（通过行为节能与技术提效省下的每一度电或每一加仑油都避免了上游全链路损耗与排放，是最廉价、最清洁的能源策略）。",
    "formulas": [
      {
        "label": "车辆油耗升级与 CO₂ 减排计算 · Vehicle Fuel & CO₂ Savings",
        "expr": "Gallons = Miles / MPG; Fuel Saved = (Miles / MPG_1) - (Miles / MPG_2); CO2 Saved = Fuel Saved * CO2_per_gal",
        "latex": [
          "\\text{Fuel Saved}\\,(\\text{gal}) = \\frac{D}{\\text{MPG}_{\\text{old}}} - \\frac{D}{\\text{MPG}_{\\text{new}}}",
          "\\%\\,\\text{Reduction} = \\frac{\\text{Fuel}_{\\text{old}} - \\text{Fuel}_{\\text{new}}}{\\text{Fuel}_{\\text{old}}} \\times 100\\%, \\quad \\Delta\\mathrm{CO}_2 = \\text{Fuel Saved} \\times e_{\\mathrm{CO}_2}"
        ],
        "note": "APES FRQ 3 超高频题型：燃油消耗与 MPG 成反比！从 15 mpg 升到 25 mpg 省的油量远多于从 40 mpg 升到 50 mpg，切勿直接对 MPG 做简单减法。"
      },
      {
        "label": "节能电器/LED 节电与回收期 · Appliance / LED Energy & Cost Savings",
        "expr": "kWh Saved = N * ((P_old - P_new) / 1,000) * Hours; Annual Savings ($) = kWh Saved * Rate",
        "latex": [
          "\\Delta E\\,(\\text{kWh}) = N \\times \\frac{P_{\\text{old}} - P_{\\text{new}}}{1{,}000} \\times t\\,(\\text{h})",
          "\\text{Payback}\\,(\\text{yr}) = \\frac{\\text{Upgrade Cost}\\,(\\$)}{\\Delta E \\times \\text{Rate}\\,(\\$/\\text{kWh})}"
        ],
        "note": "灯泡功率通常以瓦特（W）给出，计算电费前必须除以 1,000 换算为千瓦（kW）再乘运行小时数得 kWh。"
      }
    ],
    "mechanisms": [
      {
        "title": "节水为何同步节能（Water-Energy Nexus in Homes）",
        "detail": "市政供水需耗电抽水、净水处理并加压输送，污水处理亦耗电曝气，家庭内部热水淋浴和洗衣更是住宅耗能大户；因此安装低流量花洒（low-flow showerheads）与修复漏水管道既节约淡水，又直接削减热水器燃气/电力消耗与市政水厂电耗。"
      },
      {
        "title": "保护性园林的季节光热调控（Seasonal Shade via Deciduous Trees）",
        "detail": "在北半球住宅南侧与西侧种植本土落叶乔木（deciduous trees）：夏季浓密树冠阻挡炽热太阳辐射并借蒸腾降温，显著减少空调耗电；冬季树叶落尽后阳光直射南窗，实现免费被动太阳能采暖（相比之下常绿针叶树宜种在北侧作为冬季挡风林）。"
      },
      {
        "title": "宏观交通电动化与公共交通减排杠杆（Large-Scale Mobility & Green Buildings）",
        "detail": "交通与建筑占发达国家终端能耗大头：混合动力车借再生制动（regenerative braking）回收刹车动能，纯电动车（BEV）电机效率达 ~80%（内燃机仅 ~25%），而地铁与公交的人均乘客公里能耗仅为单人驾车的几分之一；搭配绿色建筑高阻保温层与绿化屋顶（缓解城市热岛），可在社会尺度大幅压低化石燃料峰值需求。"
      }
    ],
    "diagram": {
      "type": "apes-energy-conservation",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "家庭尺度与社会宏观尺度节能提效全景图（Home vs. Large-Scale Energy Conservation）",
      "axes": "左半区（家庭尺度 ENG-3.T.1）：恒温器、节水、LED/ENERGY STAR 家电、南侧落叶乔木保护性园林；右半区（宏观尺度 ENG-3.T.2）：高 MPG/CAFE、BEV/混动车、公共交通、LEED 绿色建筑",
      "steps": [
        "1. 分清两层尺度：个人家庭行动（调温、节水、换 LED、节能绿化）vs. 社会系统策略（高油耗标准、BEV/混动、公交、绿色建筑）。",
        "2. 算透两类神题：车辆换代油耗计算（Miles ÷ MPG₁ − Miles ÷ MPG₂）与灯泡/家电升级节电回收期（ΔW ÷ 1,000 × h × $/kWh）。",
        "3. 记清绿化方位（北半球）：南/西侧种落叶树（夏遮阳、冬采光），北侧种常绿树（冬挡寒风）。"
      ],
      "caption": "节能与提效不仅削减家庭账单，更通过压低电网晚高峰需求直接避免新建高污染化石燃料调峰电厂。"
    },
    "apply": "油耗题严用“里程 ÷ MPG”再相减；灯泡题牢记“瓦转千瓦 ÷ 1,000”；概念题精准对应家庭与宏观措施，落叶树绿化强调“夏遮阳、冬透光”。",
    "applySteps": [
      "步骤 1（车辆油耗计算铁律）：分别算旧车年耗油（Miles ÷ 旧 MPG）和新车年耗油（Miles ÷ 新 MPG），二者相减得省油加仑数，再乘每加仑油价或 CO₂ 排放系数；降幅百分比分母永远是旧车油耗。",
      "步骤 2（灯泡与家电瓦特换算）：先算单盏功率差（旧功率 − 新功率），乘灯泡盏数 N，再除以 1,000 变为 kW，乘年运行小时数得 kWh，最后乘电价得年省电费。",
      "步骤 3（FRQ 2 具体对策书写）：要求提出家庭节能方案时，写出具体可验证动作（如“lower winter thermostat by 2°C and install a programmable thermostat”或“plant deciduous shade trees on the south/west side of the house”）；宏观方案写出“expand electrified public rail transit”、“tighten CAFE fuel economy standards”或“incentivize BEVs and LEED green building retrofits”。",
      "步骤 4（警惕反弹效应 Jevons Paradox）：了解若高能效降低单次出行成本，人们可能开更多里程部分抵消节油收益，因此需搭配公交投资或碳定价政策锁定减排成果。"
    ]
  },
  "environmental-science:7.1": {
    "rule": "Primary pollutants exit the smokestack or tailpipe directly; secondary pollutants are synthesized in the atmosphere from primary precursors plus O₂, H₂O, or UV sunlight（一次污染物直接排放自源头，二次污染物则在大气中经氧化、水合或光解反应生成）。",
    "formulas": [
      {
        "label": "一次污染物向二次污染物转化路径 · Primary-to-Secondary Atmospheric Conversions",
        "expr": "SO₂ + O₂ + H₂O -> H₂SO₄ ; NOₓ + O₂ + H₂O -> HNO₃ ; NOₓ + VOCs + UV -> O₃",
        "latex": [
          "2\\mathrm{SO}_2 + \\mathrm{O}_2 \\rightarrow 2\\mathrm{SO}_3, \\qquad \\mathrm{SO}_3 + \\mathrm{H}_2\\mathrm{O} \\rightarrow \\mathrm{H}_2\\mathrm{SO}_4",
          "2\\mathrm{NO} + \\mathrm{O}_2 \\rightarrow 2\\mathrm{NO}_2, \\qquad 3\\mathrm{NO}_2 + \\mathrm{H}_2\\mathrm{O} \\rightarrow 2\\mathrm{HNO}_3 + \\mathrm{NO}"
        ],
        "note": "SO₂ 与 NO 均为一次污染物；经大气氧化与水合生成的 SO₃、H₂SO₄、HNO₃ 以及光化学生成的对流层 O₃ 均为典型二次污染物（NO₂ 既可直接少量排放，又大量由 NO 氧化二次生成）。"
      },
      {
        "label": "清洁空气法减排百分比 · Percent Reduction Under Air Quality Policy",
        "expr": "% Reduction = ((C_initial - C_final) / C_initial) * 100%",
        "latex": [
          "\\%\\ \\text{Reduction} = \\frac{C_{\\text{initial}} - C_{\\text{final}}}{C_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "APES FRQ 3 高频计算：评估《清洁空气法》实施前后铅（Pb）或 SO₂ 浓度降幅时，分母必须是初始基准浓度，作答务必列出算式、单位与百分比。"
      }
    ],
    "mechanisms": [
      {
        "title": "燃煤与柴油燃烧的典型排放谱（Coal vs. Diesel Emission Profiles）",
        "detail": "煤含硫量高且富集微量重金属，燃煤发电会同时释放 CO₂、SO₂、有毒重金属（汞 Hg、铅 Pb）与大量飞灰颗粒物；柴油发动机在高温高压下燃烧高沸点馏分，是交通运输中 SO₂、NOₓ 与细颗粒物（PM₂.₅）的关键来源。"
      },
      {
        "title": "氮氧化物的三重环境链式反应（Triple Impact of NOₓ）",
        "detail": "化石燃料高温燃烧促使空气中 N₂ 与 O₂ 结合生成 NOₓ。NOₓ 进入对流层后：① 与 VOCs 和紫外线反应生成对流层臭氧（O₃）与光化学烟雾；② 与水汽结合生成硝酸（HNO₃）引发酸沉降；③ 直接刺激肺部黏膜并诱发哮喘。"
      },
      {
        "title": "《清洁空气法》与无铅汽油政策（Clean Air Act & Lead Phase-Out）",
        "detail": "20 世纪中叶汽车汽油普遍添加四乙基铅以抗爆震，导致城市大气铅严重超标并损害儿童神经发育。1970 年《清洁空气法》颁布后，EPA 强制分阶段淘汰含铅汽油（同时也保护三元催化器免受铅中毒），使美国大气铅浓度在数十年内锐减超过 95%。"
      }
    ],
    "diagram": {
      "type": "apes-air-pollutants-caa",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "一次与二次大气污染物转化及清洁空气法六大标准污染物框架（Primary vs. Secondary Pollutants & CAA）",
      "axes": "左栏：人为与自然排放源（燃煤电厂、柴油与机动车尾气）；中栏：一次污染物（CO、SO₂、NO、VOCs、PM、Pb）；右栏：大气化学转化产物（O₃、HNO₃、H₂SO₄、PANs）",
      "steps": [
        "1. 辨源头：先区分排放主体——燃煤电厂锁定 CO₂ + SO₂ + 重金属（Hg/Pb）+ PM；柴油车/机动车锁定 NOₓ + SO₂（柴油）+ CO + 烃类 + PM。",
        "2. 判一/二次：直接从烟囱或排气管出来的是 Primary（SO₂、NO、CO、Pb、VOCs）；在空气中遇到 O₂、H₂O 或 UV 才生成的才是 Secondary（O₃、HNO₃、H₂SO₄、PANs）。",
        "3. 联法规：牢记《清洁空气法》（CAA）与 EPA 管控的六大标准污染物，以及淘汰含铅汽油令大气 Pb 急剧下降这一 CED 必考史实。"
      ],
      "caption": "切勿将对流层臭氧 O₃ 或硫酸/硝酸误判为一次污染物：它们并非直接由排气管喷出，而是在大气中由 NOₓ、SO₂、VOCs 经二次化学反应合成。"
    },
    "apply": "先精准锁定燃料类型（煤 vs. 柴油 vs. 汽油）对应的一二次污染物清单，再套用《清洁空气法》法规效果或实验变量控制逻辑解题。",
    "applySteps": [
      "步骤 1（匹配燃料与污染物）：看到 coal combustion 立刻联想到 CO₂、SO₂、toxic metals（Hg/Pb）、PM 和 NOₓ；看到 diesel fuel 优先锁定 SO₂、NOₓ 和 PM；看到 unleaded fuel / CAA 锁定 Pb 大幅下降。",
      "步骤 2（严分一二次污染物）：判断某物质是否为 secondary pollutant 时，检查它是否必须经大气光解、氧化或水合生成（如 O₃、H₂SO₄、HNO₃、PANs），若是则绝非一次污染物。",
      "步骤 3（FRQ 2 得分表述规范）：严禁笼统写“fossil fuels cause air pollution”或“harms human health”，必须点名具体污染物及其机制（如“SO₂ emitted from coal combustion forms H₂SO₄ in the atmosphere, causing acid deposition that lowers lake pH and irritates human respiratory airways”）。",
      "步骤 4（FRQ 1 与 Skill 4.E 实验改动分析）：若实验调整采样点位（如从下风向改至上风向）、更换燃料类型（高硫柴油换为超低硫燃料）或改变气象时段（雨天湿沉降冲刷），必须指明该改动如何定量拉高或拉低目标污染物的测定值。"
    ]
  },
  "environmental-science:7.2": {
    "rule": "Morning rush-hour NOₓ + anthropogenic & biogenic VOCs + afternoon UV sunlight and heat = peak secondary tropospheric O₃ and respiratory/eye damage（早高峰 NOₓ + 人为/植物 VOCs + 午后高温强紫外线 = 午后与夏季臭氧峰值）。",
    "formulas": [
      {
        "label": "对流层臭氧光化学合成反应 · Photochemical Ozone Formation",
        "expr": "NO₂ + UV -> NO + O ; O + O₂ -> O₃",
        "latex": [
          "\\mathrm{NO}_2 + h\\nu\\ (\\text{UV}) \\rightarrow \\mathrm{NO} + \\mathrm{O}",
          "\\mathrm{O} + \\mathrm{O}_2 \\rightarrow \\mathrm{O}_3\\ (\\text{Tropospheric Ozone})"
        ],
        "note": "在无 VOCs 干扰时，夜间或傍晚 NO 会与 O₃ 发生逆反应（NO + O₃ → NO₂ + O₂）消耗臭氧；一旦环境中存在 VOCs，它们会结合 NO 生成 PANs 与过氧自由基，阻止 O₃ 被分解，从而令午后臭氧浓度居高不下。"
      },
      {
        "label": "光化学烟雾总反应式 · Overall Photochemical Smog Reaction",
        "expr": "NOₓ + VOCs + Sunlight + Heat -> O₃ + PANs + Aldehydes",
        "latex": [
          "\\mathrm{NO}_x + \\mathrm{VOCs} + \\text{Sunlight} + \\text{Heat} \\rightarrow \\mathrm{O}_3 + \\text{PANs} + \\text{Aldehydes}"
        ],
        "note": "削减光化学烟雾必须从源头同时削减两大一次前体物——NOₓ 与 VOCs（光与热属于气象因子，人类无法直接关闭太阳）。"
      }
    ],
    "mechanisms": [
      {
        "title": "24 小时浓度错峰机制（Morning NO Peak → Afternoon O₃ Peak）",
        "detail": "清晨 6–8 点通勤高峰释放大量一次污染物 NO 与烃类 VOCs；随后 9–11 点 NO 经大气氧化与 VOC 过氧自由基作用转化为红棕色 NO₂；正午至下午 2–3 点太阳紫外线与气温达到全天峰值，NO₂ 光解释放游离氧原子并与 O₂ 结合，使二次污染物 O₃ 冲上最高点；日落后光解停止，O₃ 浓度迅速回落。"
      },
      {
        "title": "夏季高发与城市盆地放大效应（Seasonal & Urban Amplification）",
        "detail": "夏季日照时间长、紫外线辐射强、气温高（加速反应速率并增加汽油及树木 VOCs 挥发），因此夏季光化学烟雾远重于冬季；同时城市密集机动车带来巨量 NOₓ，若叠加上风向或周围山脉阻挡扩散，污染物滞留时间大幅延长。"
      },
      {
        "title": "人体呼吸系统与植被毒害机制（Health & Phytotoxic Impacts）",
        "detail": "对流层 O₃ 是强氧化剂，吸入后会灼伤气道上皮细胞、诱发支气管炎与哮喘发作、降低肺活量，并与 PANs 一同引起剧烈眼部刺激；O₃ 通过叶片气孔进入植物体内后破坏叶绿体膜，造成叶片褐斑并显著降低农作物产量。"
      }
    ],
    "diagram": {
      "type": "apes-photochemical-smog",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "光化学烟雾日变化曲线与化学反应链（Diurnal Photochemical Smog Dynamics）",
      "axes": "核心模块布局：Morning Rush Hour ｜ + UV Light ｜ Photochemical Rxn ｜ Afternoon Peak ★",
      "steps": [
        "1. 找早高峰峰：清晨 7:00 左右率先达峰的是汽车尾气直接排放的一次污染物 NO（及烃类 VOCs）。",
        "2. 找过渡峰：上午 9:00–11:00 左右 NO 下降、NO₂ 升至峰值，标志大气氧化转化阶段。",
        "3. 找午后臭氧峰：13:00–15:00 日照与气温最高时，二次污染物 O₃ 达到全天峰值；日落后 O₃ 随紫外线消失而回落。"
      ],
      "caption": "记住时间差就是因果链：早高峰排放 NO 与 VOCs → 上午生成 NO₂ → 午后强紫外线催化产生最高浓度 O₃。"
    },
    "apply": "读图先辨时间错峰（早 NO、午后 O₃），做对策题锁定“同时削减 NOₓ 与 VOCs”，切记区分对流层坏臭氧与平流层好臭氧。",
    "applySteps": [
      "步骤 1（Skill 5.B 读日变化图）：看到纵轴浓度随时间变化曲线，先定位清晨峰值（一次污染物 NO/烃类），再定位午后峰值（二次污染物 O₃），明确两者的前体—产物与光照驱动因果。",
      "步骤 2（核查全部反应条件）：光化学烟雾四要素缺一不可——NOₓ + VOCs + 紫外线阳光 + 高温；若题干提到阴雨低温冬季或缺少机动车，光化学臭氧水平必定较低。",
      "步骤 3（识别自然源 VOCs）：不要被“Trees emit VOCs”迷惑而误以为砍树治霾——树木确实是天然 VOCs 源（STB-2.B.4），但真正可控的污染根源是人为机动车 NOₓ 与化石燃料 VOCs，且树木还提供降温与固碳生态服务。",
      "步骤 4（FRQ 2 对策与健康书写规范）：写危害时具体到“exacerbates asthma, causes eye irritation, reduces lung function, and damages plant leaves”；写减排措施时明确对象，如“mandate vapor recovery nozzles at gas stations to capture VOCs”或“expand electric public transit to lower vehicle NOₓ emissions”。"
    ]
  },
  "environmental-science:7.3": {
    "rule": "Cool dense air under a warm buoyant lid cannot rise—so thermal inversions trap smog and particulates at breathing height（冷重空气压在暖轻盖层之下无法上升，导致烟雾与颗粒物滞留于近地面呼吸带）。",
    "formulas": [
      {
        "label": "正常递减率与逆温梯度判据 · Normal Lapse Rate vs. Inversion Gradient",
        "expr": "Normal: dT/dz < 0 (disperses pollutants) ; Inversion: dT/dz > 0 (traps pollutants)",
        "latex": [
          "\\text{Normal Troposphere:}\\quad \\frac{\\Delta T}{\\Delta z} < 0 \\implies \\text{Vertical Mixing and Dispersion}",
          "\\text{Thermal Inversion:}\\quad \\frac{\\Delta T}{\\Delta z} > 0 \\implies \\text{Pollutant Trapping at Surface}"
        ],
        "note": "读高空探测数据表或温度-海拔折线图时，只要出现随海拔 z 升高、气温 T 反常上升的区间（ΔT/Δz > 0），即存在逆温层。"
      },
      {
        "label": "浮力密度关系 · Density-Buoyancy Stability Condition",
        "expr": "T_surface < T_aloft => rho_surface > rho_aloft (Stably Stratified, No Rising Plumes)",
        "latex": [
          "T_{\\text{surface}} < T_{\\text{aloft}} \\implies \\rho_{\\text{surface}} > \\rho_{\\text{aloft}}"
        ],
        "note": "冷空气密度大（ρ 大）、暖空气密度小（ρ 小），密度大的地表冷空气缺乏向上浮力，因此烟囱与汽车排出的污染物被死死封锁在逆温层下方。"
      }
    ],
    "mechanisms": [
      {
        "title": "辐射逆温与冬季山谷冷空气池（Radiation & Valley Inversion）",
        "detail": "晴朗无风的夜晚，地表通过长波辐射迅速散热冷却，紧贴地面的冷而重空气沿山坡滑入谷底积聚，而上方高空仍维持相对较暖空气，清晨在盆地或河谷（如盐湖城冬季）形成强烈逆温，锁住居民采暖木柴烟雾与早高峰尾气。"
      },
      {
        "title": "海陆冷气楔入与下沉逆温（Coastal Subsidence Inversion）",
        "detail": "在洛杉矶等西岸盆地城市，来自冷洋流的凉爽海洋气团贴地向内陆推进，滑入高压下沉增温的暖干气团下方，同时东部与北部山脉阻挡水平风散逸，使机动车释放的 NOₓ 与 VOCs 在强烈阳光下被反复封闭酝酿成极重光化学烟雾。"
      },
      {
        "title": "历史级污染灾害的物理放大器（Acute Pollution Episodes）",
        "detail": "逆温本身并不“产生”污染物，但它是灾难性污染事件的放大器：1948 年美国宾夕法尼亚州多诺拉（Donora）锌冶炼谷地毒雾与 1952 年伦敦大烟雾均由持续数日的强逆温锁定燃煤 SO₂ 与烟尘所致，直接促成欧美现代空气质量立法。"
      }
    ],
    "diagram": {
      "type": "apes-thermal-inversion",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "正常大气对流与逆温层困阻污染对比模型（Normal Conditions vs. Thermal Inversion）",
      "axes": "左图：正常状态（近地暖 → 中空凉 → 高空冷，烟羽向上扩散）；右图：逆温状态（近地冷空气 + 污染物 → 上方暖空气逆温盖 → 高空冷空气，烟羽横向平铺滞留）",
      "steps": [
        "1. 看正常大气：地表空气受热变暖、密度变小而向上对流，带走并稀释地面烟雾与颗粒物。",
        "2. 看逆温结构：中低空出现一层暖空气盖（Warm Inversion Layer），其下方紧压着更冷、密度更大的地表空气。",
        "3. 判污染去向：地表冷空气无法穿透暖空气盖上升，若两侧还有山体阻挡，烟雾与 PM₂.₅ 只能在近地面不断累积至危害健康的浓度。"
      ],
      "caption": "逆温层不制造新污染物，而是通过阻断垂直对流将已有烟雾与颗粒物困锁在人群呼吸高度。"
    },
    "apply": "判断逆温必看两项证据：气温是否随海拔反常升高（冷在下、暖在上）以及垂直对流是否中断；结合山谷地形即可锁定高污染风险。",
    "applySteps": [
      "步骤 1（读图/读表抓逆温）：拿到海拔-温度剖面图或数据表时，逐层检查从 0 m 向上温度的变化——若某高度气温高于地表气温，立即判定存在 thermal inversion。",
      "步骤 2（写清物理因果链）：FRQ 中解释为何逆温加重污染时，必须完整写出“cool, dense air at the surface is trapped beneath a layer of warmer, less dense air aloft, preventing vertical mixing/convection and trapping smog/particulates near ground level”。",
      "步骤 3（严禁混淆“生成”与“滞留”）：绝不能说“thermal inversion creates/produces NOₓ or particulates”；准确表述是逆温 traps / concentrates 已有排放源释放的污染物。",
      "步骤 4（评估应急减排对策）：逆温期间无法靠人工吹风消除高压系统，有效应急措施只能是削减近地面排放源（如实施 wood-burning bans、提倡公共交通免费日、限制工业启停与车辆怠速）。"
    ]
  },
  "environmental-science:7.4": {
    "rule": "Respiration, decomposition, and volcanoes naturally supply atmospheric CO₂, while wildfires, volcanoes, dust, pollen, and sea spray supply natural PM—and smaller PM₂.₅ penetrates deepest into lungs and bloodstream（呼吸、分解与火山是自然 CO₂ 源，野火/火山灰/沙尘/花粉/海盐是自然 PM 源；粒径越小，穿透肺泡越深）。",
    "formulas": [
      {
        "label": "自然呼吸 CO₂ 排放与粒径分级 · Respiration Flux & PM Size Classes",
        "expr": "C₆H₁₂O₆ + 6 O₂ -> 6 CO₂ + 6 H₂O ; PM₁₀ (d <= 10 um) vs. PM₂.₅ (d <= 2.5 um)",
        "latex": [
          "\\mathrm{C}_6\\mathrm{H}_{12}\\mathrm{O}_6 + 6\\mathrm{O}_2 \\rightarrow 6\\mathrm{CO}_2 + 6\\mathrm{H}_2\\mathrm{O} + \\text{ATP}",
          "\\text{PM}_{10}: d \\le 10\\ \\mu\\text{m} \\qquad \\text{vs.} \\qquad \\text{PM}_{2.5}: d \\le 2.5\\ \\mu\\text{m}"
        ],
        "note": "切记 PM₂.₅ 是 PM₁₀ 的子集（所有直径 ≤ 2.5 μm 的颗粒也都满足 ≤ 10 μm），但 PM₂.₅ 比表面积更大、易吸附重金属且能深入肺泡引发心血管与呼吸疾病。"
      },
      {
        "label": "颗粒物浓度与日吸入量量纲换算 · Gravimetric PM Concentration & Daily Inhaled Mass",
        "expr": "C_PM = (m_after - m_before) / V_air ; Inhaled Mass = C_PM * V_breathed",
        "latex": [
          "C_{\\text{PM}}\\,(\\mu\\text{g/m}^3) = \\frac{m_{\\text{final}} - m_{\\text{initial}}}{V_{\\text{air}}}",
          "M_{\\text{inhaled}}\\,(\\mu\\text{g/day}) = C_{\\text{PM}}\\,(\\mu\\text{g/m}^3) \\times V_{\\text{breathed}}\\,(\\text{m}^3/\\text{day})"
        ],
        "note": "APES FRQ 3 与 Skill 4.C 高频组合：既可用滤膜前后质量差除以抽气体积测算环境 PM 浓度，也可用浓度乘以人体日通气量计算吸入颗粒物总质量。"
      }
    ],
    "mechanisms": [
      {
        "title": "自然碳通量平衡与季节波动（Natural CO₂ Fluxes & Baseline Balance）",
        "detail": "陆地与海洋生物的细胞呼吸及微生物分解每年向大气释放大量 CO₂，但在无人类干扰时几乎完全被植物与浮游植物的光合作用吸收，从而在长期尺度上维持近乎零净增量（仅在基林曲线上呈现北半球秋冬上升、春夏下降的锯齿季节波动）。"
      },
      {
        "title": "火山喷发的双重气候与大气效应（Volcanic CO₂ vs. Particulate Cooling）",
        "detail": "火山喷发同时释放自然 CO₂、火山灰颗粒物与 SO₂。短期内（1–3 年），进入平流层的火山硫酸盐细颗粒与火山灰反射入射太阳辐射，导致短暂全球降温（如 1991 年皮纳图博火山）；在地质百万年尺度上，火山 CO₂ 才构成缓慢碳源。"
      },
      {
        "title": "自然颗粒物的粒径差异与呼吸沉积机制（PM₁₀ vs. PM₂.₅ Deposition）",
        "detail": "花粉、风沙与霉菌孢子多属粗颗粒（PM₁₀），大部分会被鼻毛与气管纤毛黏液拦截并咳出；而自然野火烟雾与细灰属细颗粒（PM₂.₅），可直接穿透细支气管抵达肺泡囊甚至进入毛细血管，诱发哮喘急性发作、肺部炎症、心脏病与早逝。"
      }
    ],
    "diagram": {
      "type": "apes-co2-particulates",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "大气 CO₂ 与 PM₁₀/PM₂.₅ 自然来源及呼吸道穿透深度图解（Natural CO₂ & Particulate Sources and Lung Penetration）",
      "axes": "左栏：自然 CO₂ 源（呼吸、分解、火山）与自然 PM 源（野火、沙尘、花粉、火山灰、海盐）；右栏：粒径对比（人类头发 ~70 μm > PM₁₀ ≤ 10 μm > PM₂.₅ ≤ 2.5 μm）与呼吸道沉积深度",
      "steps": [
        "1. 分清自然源清单：自然 CO₂ 锁定呼吸（respiration）、分解（decomposition）与火山（volcanoes）；自然 PM 锁定火山灰、野火烟、风沙、花粉、孢子与海盐。",
        "2. 对比粒径尺度：PM₁₀ 约人类头发直径的 1/7，主要停留在鼻腔与上呼吸道；PM₂.₅ 不足头发的 1/25，直达肺泡与血液。",
        "3. 衔接测量方法：监测特定粒径需配置分级切割头（size-selective inlet）加预称重滤膜，并在恒湿条件下复称计算 μg/m³。"
      ],
      "caption": "自然界确实存在大量 CO₂ 与颗粒物排放源，但人类燃烧化石燃料打破了自然碳收支平衡，且野火与燃煤释放的 PM₂.₅ 因其极小粒径构成最深层的呼吸与心血管威胁。"
    },
    "apply": "先辨别题干考查的是“自然源清单”、“PM₂.₅/PM₁₀ 健康差异与量纲计算”，还是“空气采样实验方法（Skill 4.C）”，严格区分自然与人为来源。",
    "applySteps": [
      "步骤 1（核对自然源专属清单）：当题目问 natural sources of CO₂ 时，迅速锚定 respiration、decomposition、volcanic eruptions；问 natural sources of PM 时，锚定 wildfires、volcanic ash、windblown dust、pollen、mold spores、sea spray。",
      "步骤 2（比较 PM 危害抓粒径机制）：解释为何 PM₂.₅ 比 PM₁₀ 更危险时，切勿只写“smaller is worse”，必须明确“PM₂.₅ bypasses upper-respiratory filtration (mucus/cilia) and penetrates deep into lung alveoli and the bloodstream, causing asthma, lung damage, and cardiovascular disease”。",
      "步骤 3（Skill 6.C 浓度与吸入量计算）：明确题目要求的是“总吸入量（total）”还是“增量吸入量（additional above background）”，写出完整单位消去过程（μg/m³ × m³ = μg）。",
      "步骤 4（Skill 4.C 实验测量方法描述）：描述颗粒物或 CO₂ 野外监测设计时，指明关键仪器控制细节——如先将滤膜干燥并称重（pre-weighed dry filter）、记录泵抽气总体积（m³）、或将背景站设于远离局地烟囱的高海拔站点（如夏威夷冒纳罗亚山）。"
    ]
  },
  "environmental-science:7.5": {
    "rule": "Indoor air quality hinges on source control and ventilation: seal foundations and ventilate basements for radon, vent combustion for CO/PM, leave intact asbestos undisturbed, and use low-VOC materials for formaldehyde（室内治污重在源头管控与通风换气：封缝排氡、烟道防 CO、石棉防扰动、低挥发材料防甲醛）。",
    "formulas": [
      {
        "label": "铀衰变生成氡气链与半衰期 · Uranium-to-Radon Decay & EPA Action Level",
        "expr": "U-238 -> ... -> Ra-226 -> Rn-222 (t_1/2 = 3.8 days) ; EPA Action Level = 4.0 pCi/L",
        "latex": [
          "{}^{238}\\mathrm{U} \\xrightarrow{\\text{decay chain}} {}^{226}\\mathrm{Ra} \\xrightarrow{\\alpha} {}^{222}\\mathrm{Rn}\\quad (t_{1/2} = 3.8\\text{ days})",
          "\\text{EPA Radon Mitigation Action Level} \\ge 4.0\\ \\text{pCi/L}"
        ],
        "note": "地下花岗岩或页岩中的铀-238持续衰变产生氡-222，尽管氡气自身半衰期仅 3.8 天，但土壤源源不断通过地基裂缝向上补给，其 α 衰变子体附着于肺部上皮诱发肺癌。"
      },
      {
        "label": "一氧化碳窒息结合机制 · Carbon Monoxide Hemoglobin Binding",
        "expr": "Hb + CO -> HbCO (Carboxyhemoglobin, blocks O₂ transport)",
        "latex": [
          "\\mathrm{Hb} + \\mathrm{CO} \\rightleftharpoons \\mathrm{HbCO}\\quad (\\text{Affinity } \\approx 200\\times\\text{ greater than }\\mathrm{O}_2)"
        ],
        "note": "CED STB-2.E.1 明确要求将 CO 归类为 asphyxiant（窒息剂），源自燃气炉、壁炉、炭火或车库内发动机未充分通风时的不完全燃烧。"
      }
    ],
    "mechanisms": [
      {
        "title": "氡气从基岩入室致癌路径（Radon-222 Infiltration & Lung Cancer）",
        "detail": "含铀基岩与土壤中不断衰变生成的放射性气体 ²²²Rn 随土壤孔隙气向上迁移，受建筑内部负压（烟囱效应）抽吸，经地下室墙体裂缝、地基接缝、集水坑或深井水进入室内并在低层积聚；吸入后其放射性衰变产物释放高能 α 粒子损伤肺细胞 DNA，成为美国仅次于吸烟的第二大肺癌诱因。"
      },
      {
        "title": "发达国家与发展中国家室内污染格局分化（Developed vs. Developing Nations）",
        "detail": "发达国家住宅保温气密性强，核心室内风险来自人造建材释放的甲醛与 VOCs（病态建筑综合征）、老房石棉/含铅油漆以及地下室氡气；发展中国家农村家庭普遍在无烟囱室内明火焚烧木柴、木炭或动物粪便取暖做饭，导致妇女儿童长期暴露于极高浓度 PM₂.₅ 与 CO 中。"
      },
      {
        "title": "石棉扰动风险与安全处置原则（Asbestos Disturbance Hazard）",
        "detail": "老旧建筑管网保温层或地砖中的石棉若完好封闭，纤维不会飞扬；一旦业主自行干磨、拆除或破碎，微米级锋利纤维便悬浮于空气中被深吸入肺，数十年后引发肺纤维化（石棉肺）与恶性间皮瘤（mesothelioma）。因此完好石棉最佳方案是原地封固（encapsulation）或由持证人员湿法清除。"
      }
    ],
    "diagram": {
      "type": "apes-indoor-air-pollutants",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "典型住宅室内空气污染物分布剖面图（Residential Indoor Air Pollutant Sources）",
      "axes": "建筑纵剖面：地下室/地基（氡气 ²²²Rn、霉菌）→ 一层厨房/车库/客厅（CO、NOₓ、PM₂.₅、甲醛、VOCs、香烟烟雾）→ 老旧墙漆/管线/阁楼（含铅漆、石棉保温层）",
      "steps": [
        "1. 查地下室与土壤：遇到花岗岩基岩与地基裂缝 → 锁定自然源放射性气体氡-222（²²²Rn），治理靠封堵裂缝 + 地基下抽气减压通风。",
        "2. 查厨房、壁炉与车库：遇到无烟道炉灶、炭火、燃气热水器或怠速汽车 → 锁定燃烧源 CO（窒息剂）、NOₓ 与 PM₂.₅。",
        "3. 查新装修家具与老旧建材：新压木板/地毯/胶水 → 甲醛与 VOCs；1978 年前剥落油漆 → 铅（神经毒素）；老管线隔热层 → 石棉纤维（颗粒物）。"
      ],
      "caption": "精准区分“自然源（氡/霉菌/灰尘）”、“人造建材源（甲醛/VOCs/石棉/铅）”与“燃烧源（CO/NOₓ/SO₂/烟尘）”三大类别，即可秒解一切室内污染题。"
    },
    "apply": "先按三大来源分类定位污染物，再匹配精准毒理机制（如 CO = 窒息剂、Rn-222 = 肺癌、Pb = 神经毒、甲醛 = VOC 刺激/致癌），最后对应实操治理手段。",
    "applySteps": [
      "步骤 1（按场所线索定位污染物）：出现 basement/foundation cracks/granite/uranium → 选 Radon-222；出现 pressed wood/new carpet/tightly sealed office → 选 Formaldehyde/VOCs；出现 unvented stove/charcoal/biomass/garage → 选 CO & PM₂.₅；出现 old pipe insulation → 选 Asbestos。",
      "步骤 2（Skill 5.C 读室内监测数据表）：横向比对各房间 CO、甲醛、氡气、PM₂.₅ 读数，找出远超基线或 EPA 行动限值（如氡 ≥ 4 pCi/L）的异常指标，据此反推建筑年代、燃料或通风缺陷。",
      "步骤 3（避开石棉与铅的错误改造）：FRQ 若问老房含石棉保温材料如何处理，切忌写“homeowners should scrape it off themselves”；必须写“seal/encapsulate if intact, or hire certified professionals using wet-removal containment”。",
      "步骤 4（FRQ 2 提出低成本可行方案）：针对发展中国家室内生物质污染，可提出“install vented improved cookstoves with chimneys”或“transition to solar cookers / clean-burning biogas or LPG”；针对氡气，明确写出“seal foundation cracks and install a sub-slab depressurization/ventilation system”。"
    ]
  },
  "environmental-science:7.6": {
    "rule": "Match every control device to its exact target pollutant: vapor recovery nozzles trap VOCs, catalytic converters transform CO/NOₓ/HCs into CO₂/N₂/O₂/H₂O, scrubbers neutralize SO₂ (+ some PM), and electrostatic precipitators capture PM only（治污装置必须精准对靶：油气回收枪抓 VOCs，催化器转 CO/NOₓ/烃类，脱硫塔除 SO₂，静电除尘专抓 PM）。",
    "formulas": [
      {
        "label": "三元催化器与石灰石湿法脱硫反应 · Catalytic Converter & Wet Scrubber Chemistry",
        "expr": "NOₓ -> N₂ + O₂ ; CO + HC + O₂ -> CO₂ + H₂O ; CaCO₃ + SO₂ -> CaSO₃ + CO₂",
        "latex": [
          "2\\mathrm{NO}_x \\rightarrow \\mathrm{N}_2 + x\\mathrm{O}_2, \\qquad 2\\mathrm{CO} + \\mathrm{O}_2 \\rightarrow 2\\mathrm{CO}_2",
          "\\mathrm{CaCO}_3(s) + \\mathrm{SO}_2(g) \\rightarrow \\mathrm{CaSO}_3(s) + \\mathrm{CO}_2(g)"
        ],
        "note": "超级高频陷阱：三元催化器与石灰石脱硫塔都会生成 CO₂，因此两者都不是“温室气体 CO₂ 减排设备”，而是用来削减剧毒/致酸/致霾的 CO、NOₓ、烃类与 SO₂！"
      },
      {
        "label": "治污设备去除效率与残留排放量 · Control Efficiency & Remaining Emissions",
        "expr": "E_remaining = E_initial * (1 - efficiency) ; E_removed = E_initial * efficiency",
        "latex": [
          "E_{\\text{removed}} = E_{\\text{initial}} \\times \\eta, \\qquad E_{\\text{remaining}} = E_{\\text{initial}} \\times (1 - \\eta)"
        ],
        "note": "APES FRQ 3 必考算式：审题务必看清所求是“被去除的量（removed）”还是“仍然排入大气的残留量（remaining / still emitted）”！"
      }
    ],
    "mechanisms": [
      {
        "title": "三元催化器的双室氧化还原机制（Reduction-Oxidation Catalysis）",
        "detail": "汽车尾气流经覆有铂（Pt）、钯（Pd）、铑（Rh）贵金属的蜂窝陶瓷载体时，先在还原催化剂表面将 NOₓ 拆解为无害的 N₂ 和 O₂；随后在氧化催化剂表面将剧毒 CO 与未燃烃类（VOCs）氧化为 CO₂ 与 H₂O。若汽油含铅，铅会覆盖催化剂表面造成“催化器中毒”失效。"
      },
      {
        "title": "燃煤电厂“静电除尘 + 脱硫塔”协同机制（ESP + Scrubber Train）",
        "detail": "燃煤烟气先经过静电除尘器（ESP）：高压放电电极使飞灰颗粒带负电，带电颗粒在电场力驱动下吸附于带正电的集尘极板并振落收集，可去除 ~98–99% 颗粒物；随后烟气进入湿式石灰石洗涤塔，碱性 CaCO₃ 浆液与酸性 SO₂ 反应生成亚硫酸钙/石膏沉渣，去除 90%+ 的 SO₂。"
      },
      {
        "title": "末端治污的环境权衡与副产物处理（Pollution-Control Trade-Offs）",
        "detail": "末端治污装置并非零代价：静电除尘器收集的含重金属（Hg、As、Pb）煤灰与湿式脱硫塔产生的含硫污泥均属于工业固体废弃物，若堆放在无防渗衬垫的煤灰池中极易渗漏污染地下水；此外设备本身还消耗电厂约 2–5% 的自用电，略微增加单位发电煤耗。"
      }
    ],
    "diagram": {
      "type": "apes-air-pollution-control",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "机动车与燃煤电厂大气污染控制设备矩阵（Mobile & Stationary Pollution-Control Systems）",
      "axes": "上部（移动源）：加油枪油气回收（VOCs）+ 三元催化器（CO/NOₓ/HCs → CO₂/N₂/O₂/H₂O）；下部（燃煤固定源）：静电除尘器（带电吸附 PM）+ 湿/干式脱硫塔（碱液中和 SO₂）",
      "steps": [
        "1. 辨源头类别：汽车加油阶段用油气回收枪截留 VOCs；尾气排放阶段用三元催化器转化 CO、NOₓ 和烃类。",
        "2. 辨电厂除尘：去颗粒物（fly ash/PM）找静电除尘器（Electrostatic Precipitator）或布袋除尘器（Baghouse Filter）。",
        "3. 辨电厂脱硫：去酸性气体 SO₂ 找湿式/干式脱硫塔（Wet/Dry Scrubber）或流化床燃烧（Fluidized-Bed Combustion）。"
      ],
      "caption": "记住每个设备的“盲区”：静电除尘器除不了 SO₂ 或 CO₂，三元催化器除不了 CO₂ 或 SO₂，湿式脱硫塔会产生需要妥善防渗处置的含硫污泥。"
    },
    "apply": "先做“设备—污染物”一对一精准映射，再用数据对比去除率与副产物权衡（Skill 7.D），算题时盯紧 remaining 与 removed 的一字之差。",
    "applySteps": [
      "步骤 1（背熟四大设备精准配对）：Vapor recovery nozzle → VOCs；Catalytic converter → CO, NOₓ, HCs（产物为 CO₂, N₂, O₂, H₂O）；Wet/Dry scrubber → SO₂（+ 部分 PM）；Electrostatic precipitator → PM（fly ash）。",
      "步骤 2（Skill 7.D 结合数据论证方案）：面对污染治理设备选型表，若电厂需同时达标 SO₂ 与 PM 限值，必须检查单一设备是否两者皆高去除率，还是必须串联“湿式脱硫塔 + 静电除尘器”组合，并引用表中具体百分比数值作为证据。",
      "步骤 3（Skill 6.C 效率计算防错）：写出 E_remaining = E_initial × (1 − η) 并标明单位（metric tons/yr），完成后反算检验：removed + remaining 是否恰好等于 initial。",
      "步骤 4（FRQ 2 权衡与局限得分点）：若题目要求描述某一控制技术的 drawback/limitation，避免空泛写“it costs money”，应给出具体环境或工程权衡，如“wet scrubbers consume large volumes of water and generate toxic coal-ash/sulfate sludge that must be disposed of in lined landfills to prevent groundwater leaching”。"
    ]
  },
  "environmental-science:7.7": {
    "rule": "Coal SO₂ and vehicle/coal NOₓ acidify downwind ecosystems below pH 5.6 by leaching nutrients and toxic Al³⁺, unless neutralized by CaCO₃-rich limestone bedrock（燃煤 SO₂ 与车/煤 NOₓ 经下风向沉降引发淋溶与 Al³⁺ 毒害，石灰岩 CaCO₃ 缓冲可大幅减轻酸化）。",
    "formulas": [
      {
        "label": "正常雨水、酸雨形成与石灰岩中和反应 · Normal Rain, Acid Rain & Limestone Buffering",
        "expr": "CO₂ + H₂O <-> H₂CO₃ (pH ~5.6) ; CaCO₃ + 2 H⁺ -> Ca²⁺ + H₂O + CO₂",
        "latex": [
          "\\text{Normal Rain:}\\quad \\mathrm{CO}_2 + \\mathrm{H}_2\\mathrm{O} \\rightleftharpoons \\mathrm{H}_2\\mathrm{CO}_3\\quad (\\text{pH} \\approx 5.6)",
          "\\text{Limestone Buffering:}\\quad \\mathrm{CaCO}_3(s) + 2\\mathrm{H}^+(aq) \\rightarrow \\mathrm{Ca}^{2+}(aq) + \\mathrm{H}_2\\mathrm{O}(l) + \\mathrm{CO}_2(g)"
        ],
        "note": "天然雨水因溶解 CO₂ 生成弱碳酸而本就呈微酸性（pH ≈ 5.6），绝非 pH = 7.0！石灰岩（CaCO₃）消耗酸雨中的 H⁺ 离子，从而保护湖泊免于剧烈酸化。"
      },
      {
        "label": "pH 对数标度与氢离子浓度倍数 · Logarithmic pH Scale & Acidity Factor",
        "expr": "pH = -log10[H⁺] ; [H⁺]_2 / [H⁺]_1 = 10^(pH_1 - pH_2)",
        "latex": [
          "\\text{pH} = -\\log_{10}[\\mathrm{H}^+], \\qquad \\frac{[\\mathrm{H}^+]_2}{[\\mathrm{H}^+]_1} = 10^{\\text{pH}_1 - \\text{pH}_2}"
        ],
        "note": "APES 必考对数换算：pH 每下降 1 个单位，[H⁺] 升高 10 倍；下降 2 个单位（如 5.6 降至 3.6）升高 10² = 100 倍；下降 3 个单位升高 1,000 倍。"
      }
    ],
    "mechanisms": [
      {
        "title": "土壤养分淋溶与铝离子毒害链（Nutrient Leaching & Al³⁺ Toxicity）",
        "detail": "酸雨带入土壤的过量 H⁺ 离子通过阳离子交换置换并冲走植物必需营养盐（Ca²⁺、Mg²⁺、K⁺），导致森林营养不良；同时低 pH 使原本固态锁定的土壤铝矿物溶解为游离态剧毒 Al³⁺，既抑制树根吸水与抗冻抗病能力，又随径流汇入湖泊刺激鱼鳃分泌厚重黏液导致鱼类窒息死亡。"
      },
      {
        "title": "下风向地理错位与花岗岩脆弱区（Downwind Transport & Granite Vulnerability）",
        "detail": "燃煤电厂兴建高烟囱虽改善了厂区本地空气，却把 SO₂ 与 NOₓ 送入高空盛行西风带，经数日氧化转化为酸雨后降落在数百公里外的下风向地区（如美国阿迪朗达克山脉、加拿大地盾与北欧）。这些区域多为花岗岩基岩，缺乏碳酸钙缓冲，导致大批湖泊沦为“死湖”。"
      },
      {
        "title": "建筑腐蚀与《清洁空气法》1990 修正案成效（Corrosion & SO₂ Cap-and-Trade）",
        "detail": "酸雨直接溶解大理石/石灰岩（CaCO₃）雕塑与建筑立面，并加速钢铁桥梁与汽车漆面锈蚀。1990 年美国《清洁空气法》修正案针对燃煤电厂推行 SO₂ 总量控制与排污权交易（Cap-and-Trade）及湿法脱硫，使北美酸雨沉降量较 1980 年代大幅下降。"
      }
    ],
    "diagram": {
      "type": "apes-acid-rain",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "酸雨跨境输送、铝离子淋溶与基岩缓冲对比图（Acid Deposition, Al³⁺ Leaching & Bedrock Buffering）",
      "axes": "左：上风向燃煤电厂（SO₂ + NOₓ）与机动车（NOₓ）→ 中：大气氧化生成 H₂SO₄/HNO₃ 随盛行风东移 → 右：下风向石灰岩湖泊（高缓冲、pH 稳定）vs. 花岗岩湖泊（低缓冲、Al³⁺ 淋溶、鱼类死亡）",
      "steps": [
        "1. 找上风向源头：燃煤电厂排放 SO₂ 与 NOₓ，机动车主要排放 NOₓ，经高空盛行风吹向下风向社区与山脉。",
        "2. 判土壤与水体毒理：pH 下降导致 Ca²⁺/Mg²⁺ 养分流失并释放剧毒 Al³⁺，削弱森林根系并堵塞鱼鳃。",
        "3. 比基岩缓冲力：石灰岩（CaCO₃）基岩中和 H⁺ 使湖泊 pH 保持近中性；花岗岩基岩缺乏碳酸盐，湖水急剧酸化。"
      ],
      "caption": "同场酸雨落入相邻两湖却结局迥异——关键几乎总是石灰岩（CaCO₃）基岩的高缓冲能力 vs. 花岗岩基岩的低缓冲能力。"
    },
    "apply": "先辨酸雨前体（SO₂/NOₓ，绝非 CO₂！）与 pH 10ⁿ 对数计算，再把生态损伤落脚到“养分淋溶 + Al³⁺ 活化 + 基岩缓冲差异”，实验题按 Skill 4.B 精准锁定 IV/DV/Control。",
    "applySteps": [
      "步骤 1（Skill 6.B pH 对数速算）：算酸性倍数时先求 ΔpH = pH₁ − pH₂，立刻代回 10^(ΔpH)；切记未受污染正常雨水基准是 pH 5.6 而非 7.0。",
      "步骤 2（双湖对比题抓基岩）：若两湖距燃煤电厂距离相同、降水 pH 相同但湖水 pH 悬殊，答案必指向 bedrock geology——较高 pH 的湖位于 limestone（CaCO₃）基岩上，较低 pH 的湖位于 granite/sandstone 基岩上。",
      "步骤 3（FRQ 2 生态危害得分写法）：严禁写“acid rain melts trees”或“burns human skin”，必须写出具体化学与生理机制：“leaches essential soil nutrients (Ca²⁺, Mg²⁺), mobilizes toxic Al³⁺ ions that damage tree roots and clog fish gills, and corrodes CaCO₃ statues/buildings”。",
      "步骤 4（FRQ 1 与 Skill 4.B 实验要素识别）：模拟酸雨盆栽或土柱实验中，自变量（IV）通常是模拟降水 pH（或基岩类型 limestone vs. granite），对照组（Control）必须用接近正常雨水的 pH ~5.6 溶液，因变量（DV）是渗滤液 pH、淋溶 Al³⁺/Ca²⁺ 浓度或幼苗生物量/发芽率。"
    ]
  },
  "environmental-science:7.8": {
    "rule": "Every +10 dB multiplies sound intensity by 10×, and chronic urban or marine noise harms humans and wildlife via stress, hearing damage, masked communication/hunting cues, and shifted migration routes（每升 10 分贝声强增至 10 倍，陆海噪声通过应激、听损、声音遮蔽与改道迁徙重创生态系统）。",
    "formulas": [
      {
        "label": "分贝对数声强比公式 · Logarithmic Decibel Sound Intensity Ratio",
        "expr": "dB = 10 * log10(I / I_0) ; I_2 / I_1 = 10^((dB_2 - dB_1) / 10)",
        "latex": [
          "\\beta\\,(\\text{dB}) = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right), \\qquad \\frac{I_2}{I_1} = 10^{(\\beta_2 - \\beta_1)/10}"
        ],
        "note": "与 pH 类似但系数为 10：每增加 10 dB 声强变为 10 倍，增加 20 dB 变为 100 倍，增加 30 dB 变为 1,000 倍！日常对话 ~60 dB，持续超过 ~85 dB 引发永久性听力损伤，喷气机起飞 ~120–140 dB。"
      }
    ],
    "mechanisms": [
      {
        "title": "城市噪声对人体健康与陆生鸣禽的双重冲击（Urban Noise on Humans & Songbirds）",
        "detail": "公路交通、航空与建筑施工噪声会破坏人类内耳毛细胞导致永久性听损，并激活交感神经诱发皮质醇升高、失眠与心血管疾病；对鸣禽、蛙类和猫头鹰而言，低频交通轰鸣直接遮蔽求偶鸣唱与猎物细微声响，迫使鸟类耗能提高鸣叫音调、放弃公路沿线优质巢址或降低雏鸟存活率。"
      },
      {
        "title": "水下声波远距离传导与海洋哺乳动物危机（Marine Acoustic Disruption）",
        "detail": "声波在海水中的传播速度（~1,500 m/s）是空气中的 4 倍多且衰减极慢，使远洋商船螺旋桨、海底油气地震气枪与军用声呐能覆盖数百公里海域。这会遮蔽须鲸远距离低频通讯、干扰齿鲸回声定位捕猎、造成听觉器官损伤，并迫使鲸群偏离原有迁徙与育幼路线甚至搁浅。"
      },
      {
        "title": "声屏障、降速与气泡幕减噪机制（Terrestrial & Marine Mitigation）",
        "detail": "陆地上可通过公路隔声墙、多孔吸声路面、绿化林带、飞机夜间起降宵禁及电动化交通（低速电机远比柴油内燃机安静）降低噪声；海洋中可通过商船减速航行（slow-steaming，既降噪又省油减排 CO₂）、静音螺旋桨设计、划设禁航保护区及海上打桩时部署水下气泡幕（bubble curtains）吸收冲击波。"
      }
    ],
    "diagram": {
      "type": "apes-noise-pollution",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "分贝对数声强标度与陆地/海洋噪声生态影响链（Decibel Scale & Terrestrial/Marine Ecological Impacts）",
      "axes": "左：分贝标度尺（30 dB 图书馆 → 60 dB 对话 → 85 dB 听损阈值 → 110 dB 施工电钻 → 140 dB 喷气机，每 +10 dB = 10× 声强）；右：城市交通/施工与海洋航运/声呐引发的四大生态后果",
      "steps": [
        "1. 读分贝倍数：切勿线性相减——先算分贝差 Δβ，再除以 10 作为 10 的指数（如 90 − 60 = 30 dB → 10³ = 1,000 倍声强）。",
        "2. 记人类两大伤害：生理应激（stress/hypertension）与听力损伤（hearing loss，>85 dB 长期暴露）。",
        "3. 记动物四大生态后果（CED STB-2.J.3）：生理应激（stress）、声音遮蔽（masking of communication/hunting）、听力受损（damaged hearing）与迁徙改道（altered migratory routes）。"
      ],
      "caption": "噪声污染虽不残留化学毒物，但通过遮蔽通讯捕猎、慢性应激与改变迁徙路线，在陆地公路带与全球海洋航道中造成深远的生物多样性损失。"
    },
    "apply": "先用 10^(ΔdB/10) 攻克分贝计算，再牢记 CED 动物四大生态影响，遇阅读题（Skill 3.C）精准拆解“作者论点（Claim）— 实证数据（Evidence）— 逻辑桥梁（Reasoning）”。",
    "applySteps": [
      "步骤 1（Skill 6.B 分贝对数计算）：写明公式 I₂/I₁ = 10^((β₂ − β₁)/10)，先除以 10 再取 10 的幂，避免把 30 dB 误写成 30 倍或 300 倍。",
      "步骤 2（套用 CED STB-2.J.3 四大动物影响）：FRQ 要求描述噪声对野生动物影响时，切忌空泛写“noise annoys animals”，必须具体列出如“masks acoustic mating calls or echolocation cues used for hunting, elevates physiological stress hormones, damages hearing, or forces whales/birds to alter migratory routes”。",
      "步骤 3（Skill 3.C 文本推理分析）：审读短文题时用两步拆分：① 找出作者的核心主张（claim，常位于首尾句）；② 找出作者用来支撑该主张的具体野外/实验证据（evidence，如距公路远近对比的繁殖成功率或皮质酮水平），检验选项是否准确还原“证据如何支撑论点”。",
      "步骤 4（FRQ 2 提出具体可行减噪对策）：针对公路提 sound barriers / quiet pavement / electric buses / speed limits；针对海洋提 vessel speed reductions (slow-steaming) / rerouting shipping lanes away from whale breeding areas / quieter propeller designs / bubble curtains。"
    ]
  },
  "environmental-science:8.1": {
    "rule": "Point sources can be traced to a single discrete outlet and regulated via discharge permits; nonpoint sources are spatially diffused across watersheds and require land-use management（点源可精确定位并实施排污许可监管，面源呈弥散分布，治理必须依靠全流域土地利用与缓冲带截留）。",
    "formulas": [
      {
        "label": "流域污染物总负荷核算 · Total Watershed Pollutant Load",
        "expr": "Total Load = Point Source Load + Nonpoint Source Load = Sum(C_i * Q_i)",
        "latex": [
          "L_{\\text{total}} = L_{\\text{point}} + L_{\\text{nonpoint}}",
          "L = C \\times Q \\quad \\left(\\frac{\\text{mg}}{\\text{L}} \\times \\frac{\\text{L}}{\\text{day}} = \\frac{\\text{mg}}{\\text{day}}\\right)"
        ],
        "note": "河流污染物通量等于浓度 C 与流量 Q 的乘积。点源排污口下游会出现急剧的局部浓度跃升，而面源径流在强降雨后表现为沿整个流域随距离逐步累积上升。"
      },
      {
        "label": "排放削减百分比 · Percent Pollutant Reduction",
        "expr": "% Reduction = ((C_before - C_after) / C_before) * 100%",
        "latex": [
          "\\%\\ \\text{Reduction} = \\frac{C_{\\text{initial}} - C_{\\text{final}}}{C_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "APES FRQ 3 常用计算：评估安装河岸缓冲带或排污口过滤装置后的减排效果时，分母必须是治理前的初始浓度或初始负荷，并完整标注百分号。"
      }
    ],
    "mechanisms": [
      {
        "title": "点源排放的空间特征与末端控制（Point-Source Localization & End-of-Pipe Control）",
        "detail": "工厂排污管或电厂烟囱将高浓度污染物集中在单一物理出口排放，因此监测人员可在排污口上下游设点直接取证，并在源头加装洗涤塔（scrubber）、静电除尘器或污水预处理系统，配合 CWA 排污许可证实现强制达标。"
      },
      {
        "title": "面源径流的降雨驱动与弥散累积（Precipitation-Driven Nonpoint Diffusion）",
        "detail": "暴雨冲刷不透水城市路面与大面积农田，将分散在数百平方公里上的机油、融雪盐、农药、化肥（NO₃⁻、PO₄³⁻）与泥沙汇入无数沟渠与雨水口；由于没有单一排污主谋，末端单管过滤难以奏效，必须依赖透水铺装、保护性耕作和河岸缓冲带等面源管理策略。"
      },
      {
        "title": "特殊边界案例的精准界定（Borderline APES Classifications）",
        "detail": "集中式动物饲养场（CAFO）的粪污泻湖决堤或管道直排属于点源，而分散牧场降雨冲刷的牲畜粪便属于面源；单座火电厂烟囱排放 SO₂ 属于点源，而全城数十万辆汽车尾气形成的区域 NOₓ 污染属于面源。"
      }
    ],
    "diagram": {
      "type": "apes-point-nonpoint",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "点源污染与面源污染流域空间分布对比（Point vs. Nonpoint Sources in a Watershed）",
      "axes": "空间维度：上游自然林地 → 工业排污口/电厂烟囱（离散点源） → 农田、牧场与城市不透水路面（弥散面源） → 下游河口",
      "steps": [
        "1. 识别单一出口：图中可直接用手指指向唯一排放管口或烟囱的来源均为点源（Point Source）。",
        "2. 识别弥散径流：随降雨沿大片农田、道路或郊区草坪多路径渗入水体的污染为面源（Nonpoint Source）。",
        "3. 匹配治理手段：点源优先配对末端处理技术与 CWA 排污许可；面源优先配对河岸缓冲带、透水路面、精准施肥与减少不透水面积。"
      ],
      "caption": "点源污染在空间上呈“单点突增”易于定位和立法管控，面源污染呈“全域弥散”且受降雨径流驱动，是当今水域达标治理的最大难点。"
    },
    "apply": "先问“能否指向唯一排放口/烟囱”，再结合水体沿程监测曲线（突跃=点源，缓升=面源）匹配对应法规与流域治理措施。",
    "applySteps": [
      "步骤 1（唯一出口测试）：判断污染源类型时，自问“能否拿一个采样瓶堵在单一出口截获全部污染物？”——能（排污管、烟囱、矿井排水口）即 Point Source；不能（农田喷药、城市道路径流、酸雨沉降）即 Nonpoint Source。",
      "步骤 2（解读沿程监测数据）：若河流监测表显示某两站点间污染物浓度骤增数十倍且此后因稀释缓降，提示中间存在点源排污口；若跨越 10–30 km 农业/城市河段后浓度随距离持续累积且暴雨后飙升，提示面源径流。",
      "步骤 3（FRQ 2 对策落地规范）：提出削减面源污染方案时，切忌空泛写“stop pollution”或“make laws against runoff”，必须具体写出生态或工程机制（如“plant vegetated riparian buffer strips along streambanks to trap sediment and uptake excess NO₃⁻ and PO₄³⁻ from agricultural runoff”）。",
      "步骤 4（FRQ 1 调查设计）：若设计野外水样对比实验，明确上游清洁对照点（control site）、下游采样距离作为自变量（IV）、特定污染物浓度如 NO₃⁻（mg/L）或浊度（NTU）作为因变量（DV），并控制采样深度与天气条件。"
    ]
  },
  "environmental-science:8.2": {
    "rule": "Pollutants damage ecosystems when concentrations exceed an organism's range of tolerance, disrupting physical habitats (oil, sediment, plastics) or biochemical homeostasis (thermal bleaching, methylmercury, hypoxia)（污染物突破生物耐受阈值后，通过物理窒息遮光与生化毒理双重路径破坏水生生态系统与沿海经济）。",
    "formulas": [
      {
        "label": "原油泄漏残留量与回收核算 · Oil Spill Mass Balance",
        "expr": "V_remaining = V_spilled * (1 - f_skimmed - f_burned - f_evaporated)",
        "latex": [
          "V_{\\text{remaining}} = V_{\\text{spilled}} \\times \\left(1 - f_{\\text{skimmed}} - f_{\\text{burned}} - f_{\\text{evaporated}}\\right)"
        ],
        "note": "APES Skill 6.B 常考溢油体积换算（1 barrel = 42 U.S. gallons ≈ 159 L）及各处置途径占比核算；注意将百分数化为小数并写清单位。"
      },
      {
        "label": "水体汞的微生物甲基化转化 · Bacterial Mercury Methylation",
        "expr": "Hg(elemental/inorganic) --[aquatic bacteria]--> CH3Hg+ (toxic methylmercury)",
        "latex": [
          "\\mathrm{Hg}^{0} / \\mathrm{Hg}^{2+} \\xrightarrow{\\text{aquatic bacteria}} \\mathrm{CH}_3\\mathrm{Hg}^{+} \\text{ (methylmercury)}"
        ],
        "note": "燃煤电厂与金属采矿释放的单质或无机汞沉降入水体后，由水生厌氧细菌转化为脂溶性、剧毒且易生物放大的甲基汞（CED STB-3.B.10）。"
      }
    ],
    "mechanisms": [
      {
        "title": "珊瑚礁多重胁迫崩溃链（Multi-Stressor Coral Reef Degradation）",
        "detail": "海洋变暖超过珊瑚热耐受上限 → 珊瑚虫驱逐共生虫黄藻（zooxanthellae）引发白化与饥饿死亡；同时沿海砍伐与农田侵蚀带来的泥沙径流增加水体浊度、遮蔽光照并掩埋珊瑚群体，叠加氰化物/炸药捕鱼与底拖网等破坏性捕捞，导致高生物多样性珊瑚礁坍塌。"
      },
      {
        "title": "海洋溢油的立体生态与经济打击（Surface, Benthic & Economic Oil Impacts）",
        "detail": "表层浮油覆盖海鸟羽毛与海獭毛皮，破坏防水隔热层导致失温溺亡；挥发性与溶解性石油烃直接毒杀鱼卵、浮游生物与海洋哺乳动物；较重组分沉降海底窒息底栖无脊椎动物；冲上岸滩的原油摧毁渔场并重创滨海旅游业。"
      },
      {
        "title": "重金属与塑料垃圾的长期侵入（Heavy Metals & Aquatic Plastic Pathways）",
        "detail": "工业采矿与化石燃料燃烧释放的重金属（Pb、Cd、Hg、As）可渗入地下水威胁饮用水源，其中汞在水体经细菌转化为甲基汞进入食物链；进入海洋的塑料垃圾既造成海龟、海鸟缠绕和肠道阻塞，又降解为微塑料并吸附疏水毒物进入食物网。"
      }
    ],
    "diagram": {
      "type": "apes-human-ecosystem-impacts",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "耐受范围曲线与水生生态系统多重人类冲击（Tolerance Curve & Aquatic Impacts）",
      "axes": "核心模块布局：Coral Reefs &amp; Oil Spills · 珊瑚与漏油 ｜ Ocean Plastics &amp; Heavy Metals · 塑料与重金属",
      "steps": [
        "1. 定位最适区（Optimum Range）：钟形曲线中央峰值带，生物维持稳态并正常生长繁殖。",
        "2. 识别生理胁迫区（Zone of Physiological Stress）：一旦升温、泥沙或毒物把个体推入两侧斜坡区，生长放缓、繁殖力下降（如珊瑚开始驱逐虫黄藻）。",
        "3. 判别致死区（Zone of Intolerance）：超出上下阈值后发生大规模死亡，引发整条食物网与渔业旅游经济连锁受损。"
      ],
      "caption": "任何单一或叠加的人类污染只要将关键种（如造礁珊瑚）推离其最适耐受区间，就会引发栖息地瓦解、生物多样性锐减与经济损失。"
    },
    "apply": "紧扣“具体污染物 → 生理/物理作用机制 → 生态或经济后果”三步链条，计算题务必列明量纲抵消与单位。",
    "applySteps": [
      "步骤 1（精准匹配污染物与受损部位）：溢油写 hydrocarbon toxicity + feather/fur insulation loss + benthic smothering + tourism/fishery economic loss；泥沙写 reduced light infiltration + suppressed photosynthesis + smothered benthic habitat；塑料写 choking/intestinal blockage + entanglement。",
      "步骤 2（牢记汞的生物转化考点）：题干问“燃煤释放的单质汞为何在鱼体中剧毒”时，必须点出水体中的细菌（bacteria）将其转化为甲基汞（methylmercury, STB-3.B.10）。",
      "步骤 3（FRQ 3 溢油/浓度量纲计算）：写出完整算式、百分比转小数过程以及单位抵消（如 barrels → L 或 mg/L × L → kg），最后核查数量级是否合理。",
      "步骤 4（FRQ 2 避免笼统作答）：绝不写“oil spills hurt animals”或“coral reefs are damaged by pollution”；必须写明具体生态或经济机制（如“floating crude oil mats seabird feathers, causing loss of thermoregulation and hypothermia”）。"
    ]
  },
  "environmental-science:8.3": {
    "rule": "Endocrine disruptors do not need lethal doses to collapse populations—trace ppb exposures mimic or block natural hormones, triggering birth defects, developmental disorders, and skewed sex ratios（内分泌干扰物无需达到急性致死剂量，极微量的激素模拟或受体阻断即可通过出生缺陷、发育障碍与雄性雌化导致野生种群衰退）。",
    "formulas": [
      {
        "label": "内分泌干扰受体干扰路径 · Hormone-Receptor Disruption Pathway",
        "expr": "EDC + Hormone Receptor -> False Signal (Mimic) OR Blocked Signal (Antagonist) -> Developmental/Reproductive Defect",
        "latex": [
          "\\text{EDC} + \\text{Receptor} \\rightarrow \\begin{cases} \\text{Agonist (mimics hormone)} \\\\ \\text{Antagonist (blocks hormone)} \\end{cases}",
          "\\implies \\text{Birth Defects / Gender Imbalance}"
        ],
        "note": "许多内分泌干扰物呈现非单调剂量反应（极低浓度如 0.1–1 ppb 即可产生显著生殖发育畸变），因此不能单凭高剂量 LD₅₀ 判断其生态安全性。"
      },
      {
        "label": "间性/畸形发生率计算 · Developmental Disorder Prevalence Rate",
        "expr": "Prevalence (%) = (Affected Individuals / Total Sampled Individuals) * 100%",
        "latex": [
          "\\text{Prevalence (\\%)} = \\frac{N_{\\text{affected}}}{N_{\\text{total}}} \\times 100\\%"
        ],
        "note": "实验与野外调查中常通过比较暴露组与对照组雄性鱼/蛙出现卵巢卵泡或生殖畸形的比例，评估内分泌干扰效应的统计显著性。"
      }
    ],
    "mechanisms": [
      {
        "title": "市政污水与农田径流进入水体（Aquatic Entry Pathways）",
        "detail": "人类排泄或丢弃的合成雌激素（口服避孕药等药物）通过市政污水管网进入污水处理厂，但常规一、二级工艺难以彻底降解微量激素；农田施用的阿特拉津与填埋场渗滤液中的 BPA、邻苯二甲酸酯则随径流和渗滤进入河流湖泊。"
      },
      {
        "title": "激素信号劫持与器官发育错乱（Hormone Signaling Disruption）",
        "detail": "水生动物通过鳃、皮肤或食物摄取 EDCs 后，这些分子与雌激素、雄激素或甲状腺激素受体结合，或诱导芳香化酶将睾酮转化为雌激素，在胚胎与幼体关键发育窗口期发出错误转录指令。"
      },
      {
        "title": "个体畸变到种群衰退的生态级联（Individual to Population Cascade）",
        "detail": "受干扰的鱼类、两栖类与爬行类出现雄性睾丸内长出卵母细胞（intersex）、精子活力锐减、出生缺陷和甲状腺发育迟缓；随着有效繁殖雄性比例骤降，整个物种的出生率与种群存续力陷入长期衰退。"
      }
    ],
    "diagram": {
      "type": "apes-endocrine-disruptors",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "内分泌干扰物分子作用机制与野生种群后果（Endocrine Disruption Mechanism）",
      "axes": "层级传导：污染源（塑料 BPA / 农用阿特拉津 / 污水雌激素） → 细胞激素受体（模拟激活或占位阻断） → 个体与种群效应",
      "steps": [
        "1. 正常状态：天然激素精准嵌入目标细胞受体，启动正常发育与生殖基因表达。",
        "2. 干扰状态：外源 EDC 抢先结合受体——要么冒充天然激素过早/过强触发信号（模拟），要么堵死受体阻止真激素发挥作用（阻断）。",
        "3. 生态后果：输出 CED 必考三联症——出生缺陷（birth defects）、发育障碍（developmental disorders）与性别失衡（gender imbalances）。"
      ],
      "caption": "内分泌干扰物专攻动物体内的激素通信网络，常在远低于致死浓度的微量暴露下造成鱼类和两栖类性别失衡与繁殖崩溃。"
    },
    "apply": "先辨识典型化学物（BPA/邻苯二甲酸酯/阿特拉津/合成雌激素/PCBs/DDT），再锁定 CED 三大生态后果（birth defects, developmental disorders, gender imbalances），实验题严查对照组设置。",
    "applySteps": [
      "步骤 1（牢记 CED 必考关键词）：阅读题干时，一旦看到 hormones, feminization, intersex fish, skewed sex ratio, birth defects, BPA, atrazine, birth control wastewater，立即锁定 Topic 8.3 Endocrine Disruptors。",
      "步骤 2（区分内分泌干扰与急性致死）：内分泌干扰物往往不会让鱼立即死亡（不是急性缺氧或高剂量 LD₅₀ 致死），而是表现为亚致死性的生殖畸形、雌雄比例失衡与幼体发育缺陷。",
      "步骤 3（FRQ 1 受控实验设计规范）：设计水生毒理实验（如测试阿特拉津对雄蛙发育的影响）时，写清 IV（atrazine concentration, e.g., 0, 0.1, 1, 10 ppb）、DV（% of male frogs exhibiting intersex gonads）、对照组（0 ppb dechlorinated water）及常量（water temperature, pH, frog genetic strain, food supply, tank volume）。",
      "步骤 4（FRQ 2 减排对策）：提出解决水体内分泌干扰物的可行方案——如升级污水厂三级深度处理（活性炭吸附/臭氧高级氧化/反渗透）、设立过期药物回收点（避免冲入马桶）、推广无 BPA 替代品或采用综合害虫管理（IPM）减少阿特拉津喷洒。"
    ]
  },
  "environmental-science:8.4": {
    "rule": "Destroying wetlands and mangroves trades away free flood attenuation, water filtration, and nursery habitat for short-term land conversion, magnifying coastal storm damage and downstream eutrophication（排干湿地或砍伐红树林等于拆除免费天然海堤、净水器与育幼场，必然导致洪涝灾害、海岸侵蚀与下游富营养化急剧恶化）。",
    "formulas": [
      {
        "label": "湿地风暴潮/洪峰削减率 · Flood or Wave Attenuation Rate",
        "expr": "% Attenuation = ((H_open - H_behind_wetland) / H_open) * 100%",
        "latex": [
          "\\%\\ \\text{Attenuation} = \\frac{H_{\\text{open}} - H_{\\text{buffered}}}{H_{\\text{open}}} \\times 100\\%"
        ],
        "note": "红树林密集支柱根（prop roots）通过水动力阻力显著削减波高与风暴潮水位；林带越宽，削减百分比与海岸防灾经济价值越高。"
      },
      {
        "label": "湿地营养盐截留效率 · Wetland Nutrient Removal Efficiency",
        "expr": "Removal Efficiency (%) = ((C_inflow - C_outflow) / C_inflow) * 100%",
        "latex": [
          "E_{\\text{removal}} = \\frac{C_{\\text{inflow}} - C_{\\text{outflow}}}{C_{\\text{inflow}}} \\times 100\\%"
        ],
        "note": "对比水流进入湿地前的入水口浓度与流出湿地后的出水口浓度，可量化湿地对 NO₃⁻、PO₄³⁻ 与悬浮泥沙的净化过滤效率。"
      }
    ],
    "mechanisms": [
      {
        "title": "红树林根系消浪固岸与育幼机制（Mangrove Prop-Root Buffering & Nursery）",
        "detail": "红树植物交错纵横的支柱根和呼吸根在潮间带形成致密立体屏障：既耗散飓风巨浪与风暴潮动能、拦截泥沙防止海岸侵蚀，又为幼鱼、幼虾和蟹类提供躲避大型海洋捕食者的浅水庇护所，维系近海渔业产量。"
      },
      {
        "title": "湿地生物地球化学净水机制（Wetland Filtration & Denitrification）",
        "detail": "当农业或城市径流进入湿地后，流速骤降使悬浮泥沙沉降；湿地植物根系吸收硝酸盐与磷酸盐；同时厌氧浸水土壤中的反硝化细菌将多余 NO₃⁻ 转化为无害 N₂ 气体排回大气，显著缓解下游水体富营养化。"
      },
      {
        "title": "筑坝、围垦与排污的叠加瓦解（Anthropogenic Wetland Loss Cascade）",
        "detail": "上游大坝截留泥沙与洪峰，使下游三角洲湿地因得不到泥沙补给而沉降萎缩；滨海开发与养虾场砍伐红树林直接剥离防浪屏障；过度捕捞破坏湿地食物网，工农业废水与重金属则毒害耐污阈值较低的湿地底栖生物与两栖类。"
      }
    ],
    "diagram": {
      "type": "apes-wetlands-mangroves",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "湿地与红树林核心生态服务及人类威胁剖面图（Wetland & Mangrove Services vs. Threats）",
      "axes": "空间剖面：陆地农田/城镇 → 淡水湿地/河口红树林缓冲带 → 近海珊瑚礁与渔场",
      "steps": [
        "1. 看陆侧拦截：湿地与红树林拦截来自农田和城市的悬浮泥沙、化肥（NO₃⁻/PO₄³⁻）和工业污染物，净化入海水质。",
        "2. 看海侧防灾：茂密支柱根吸收热带风暴潮与海浪能量，大幅减轻内陆社区洪涝与海岸侵蚀。",
        "3. 看破坏后果：一旦因商业开发、养虾场、筑坝或过捕而丧失湿地，洪灾损失、海岸退缩、近海富营养化与渔业减产同步暴发。"
      ],
      "caption": "完整的湿地与红树林兼具“净水器、蓄洪海绵、消浪海堤与鱼虾育幼场”四大不可替代的生态服务功能。"
    },
    "apply": "先区分题目问的是“生态服务（water purification, flood protection, filtration, habitat）”还是“人为威胁（development, dams, overfishing, pollution）”，对策题优先选恢复原生湿地/红树林等基于自然的方案。",
    "applySteps": [
      "步骤 1（背熟 CED 四大生态服务与四大威胁）：生态服务 = water purification, flood protection, water filtration, habitat；人为威胁 = commercial development, dam construction, overfishing, agricultural/industrial pollutants。",
      "步骤 2（解读水文与防灾对比数据）：看到不同红树林带宽或湿地保留率对应的风暴潮高度、经济损失或出水口硝酸盐数据时，用具体数值对比支撑结论（Skill 5.E）。",
      "步骤 3（FRQ 2 提出湿地保护/修复方案）：推荐“restore native mangrove forests / living shorelines”“enforce Clean Water Act Section 404 wetland protection / no-net-loss mitigation”“install riparian buffers or regulate shrimp aquaculture zoning”，并说明该方案如何恢复具体生态服务。",
      "步骤 4（避免常见概念滑坡）：不要只写“wetlands are good for nature”；必须精准说明生态功能机制（如“wetland soils and vegetation absorb excess storm runoff, reducing downstream flood peak height”）。"
    ]
  },
  "environmental-science:8.5": {
    "rule": "Excess nutrients trigger algal blooms, but aerobic bacteria decomposing the DEAD algae consume dissolved oxygen—driving BOD up, DO down, and fish into hypoxic die-offs（营养盐诱发藻华，真正抽干溶解氧的是分解“死藻”的好氧细菌：BOD 飙升、DO 暴跌、水体低氧致死）。",
    "formulas": [
      {
        "label": "人为富营养化完整因果链 · Cultural Eutrophication Causal Chain",
        "expr": "Excess NO3-/PO4^3- -> Algal Bloom -> Algae Die -> Aerobic Bacteria Decompose -> BOD Up, DO Down -> Hypoxia/Fish Kill",
        "latex": [
          "\\mathrm{NO}_3^- / \\mathrm{PO}_4^{3-} \\uparrow \\;\\rightarrow\\; \\text{Algal Bloom} \\;\\rightarrow\\; \\text{Algal Death}",
          "\\rightarrow\\; \\text{Aerobic Microbial Decomposition} \\;\\rightarrow\\; \\text{BOD} \\uparrow,\\; \\text{DO} \\downarrow \\;\\rightarrow\\; \\text{Hypoxia (< 2 mg/L)}"
        ],
        "note": "FRQ 阅卷绝对关键步：必须明确写出“当藻类死亡后，微生物/好氧细菌分解藻类并消耗水中溶解氧（microbes decompose dead algae and consume O₂ via cellular respiration）”，漏写细菌分解步骤极易丢分！"
      },
      {
        "label": "溶解氧下降百分比 · Percent Decrease in Dissolved Oxygen",
        "expr": "% Change in DO = ((DO_final - DO_initial) / DO_initial) * 100%",
        "latex": [
          "\\%\\ \\Delta \\text{DO} = \\frac{\\text{DO}_{\\text{final}} - \\text{DO}_{\\text{initial}}}{\\text{DO}_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "水体 DO < 2.0 mg/L 即界定为低氧（hypoxic）；河流氧垂曲线中，BOD 峰值通常出现在污染源紧下游的分解区，而 DO 最低谷（septic zone）略微滞后于 BOD 峰值。"
      }
    ],
    "mechanisms": [
      {
        "title": "营养盐富集与藻华遮光（Nutrient Enrichment & Shading）",
        "detail": "氮（多为海洋限制因子）与磷（多为淡水限制因子）经农田径流或污水排入水体后，表层藻类爆发性繁殖形成密集藻华，首先遮蔽阳光导致水底沉水植物（SAV）无法光合产氧而死亡。"
      },
      {
        "title": "好氧细菌分解与氧债爆发（Microbial Decomposition & Hypoxia）",
        "detail": "藻华生命周期极短，大量死藻与沉水植物残体沉入水底；好氧分解细菌数量激增，通过有氧呼吸（C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O）猛烈消耗溶解氧，导致水体 BOD 飙升而 DO 跌破 2 mg/L（低氧区），鱼类与底栖生物窒息死亡，甚至进一步形成正反馈。"
      },
      {
        "title": "河流氧垂曲线四分区动态（Four Zones of the Oxygen Sag Curve）",
        "detail": "上游清洁区（Clean Zone）：DO 高（~8–10 mg/L）、BOD 低、耐污敏感鱼类丰富；分解区（Decomposition Zone）：污水排入点下游，BOD 骤升，好氧细菌耗氧使 DO 急降；腐化/低氧区（Septic Zone）：DO 跌至谷底（< 2 mg/L），仅厌氧菌与耐低氧污泥蠕虫存活；恢复区（Recovery Zone）：有机物被消化殆尽，BOD 下降，河水流动复氧与光合作用使 DO 回升至清洁水平。"
      }
    ],
    "diagram": {
      "type": "apes-eutrophication-bod",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "水体富营养化级联与河流氧垂曲线（Eutrophication & Oxygen Sag Curve）",
      "axes": "横轴：距排污口下游距离（Distance Downstream）；纵轴：溶解氧 DO 与生化需氧量 BOD（mg/L）",
      "steps": [
        "1. 读上游本底（Site A 清洁区）：DO 处于高位（~9 mg/L），BOD 极低，生物多样性高。",
        "2. 读排污口与分解区（Site B）：有机物/营养盐注入后 BOD 瞬间拉升，DO 曲线陡峭下坠。",
        "3. 读低氧谷底（Site C 腐化区）：DO 触及最低点（~1.5 mg/L，低氧死区），鱼类大量死亡。",
        "4. 读恢复区（Site D）：随水流稀释、曝气复氧且有机物耗尽，BOD 降回低位，DO 逐步回升恢复。"
      ],
      "caption": "DO 曲线的“深谷”与 BOD 曲线的“高峰”呈镜像反相关，核心推手是分解有机废物与死藻的好氧微生物呼吸耗氧。"
    },
    "apply": "紧扣“化肥/污水 → 藻华 → 藻死 → 好氧菌分解耗氧（BOD↑, DO↓）→ 低氧鱼死”全链条；读氧垂曲线务必同时看 DO 曲线与 BOD 曲线位置。",
    "applySteps": [
      "步骤 1（氧垂曲线定位四站点）：清洁上游 = 高 DO + 低 BOD；紧靠排污口分解区 = BOD 飙升 + DO 急降；最低谷腐化区 = DO 最低（< 2 mg/L，仅耐污种）；下游恢复区 = BOD 回落 + DO 上升。",
      "步骤 2（对比贫营养 vs. 富营养）：Oligotrophic = 低营养盐、少藻、水清、低 BOD、高 DO；Eutrophic = 高营养盐、藻华、水浑、高 BOD、低 DO。",
      "步骤 3（FRQ 2 富营养化对策规范）：源头削减选“precision fertilizer application / riparian buffer strips / ban phosphate detergents / upgrade sewage plants to tertiary treatment (nutrient removal)”，切忌泛泛写“stop dumping chemicals”。",
      "步骤 4（FRQ 3 百分比变化计算）：计算 DO 降幅或 BOD 增幅时，严格用 (Final − Initial) / Initial × 100%，写出完整算式与 mg/L 单位，并依据 DO < 2 mg/L 精准定性为 hypoxic。"
    ]
  },
  "environmental-science:8.6": {
    "rule": "Warm water holds less dissolved oxygen than cold water while forcing ectothermic fish to consume MORE oxygen—creating a lethal supply–demand squeeze（水温越高溶解氧越低，同时变温鱼类代谢耗氧越高，供氧跌与需氧升形成双重窒息夹击）。",
    "formulas": [
      {
        "label": "水温、溶解氧供给与代谢耗氧关系 · Thermal Supply–Demand Squeeze",
        "expr": "Water Temp UP -> DO Saturation DOWN (Supply) AND Ectotherm Respiration UP (Demand) -> Hypoxic Stress / Thermal Shock",
        "latex": [
          "T_{\\text{water}} \\uparrow \\;\\implies\\; [\\mathrm{O}_2]_{\\text{sat}} \\downarrow \\quad \\text{AND} \\quad R_{\\text{metabolic}} \\uparrow \\;\\implies\\; \\text{Thermal Shock / Suffocation}"
        ],
        "note": "典型饱和溶解氧参考值（1 atm 淡水）：0°C 约 14.6 mg/L，15°C 约 10.1 mg/L，25°C 约 8.3 mg/L，30°C 约 7.5 mg/L。冷水鱼类（如鳟鱼、鲑鱼）对高温低氧尤为敏感。"
      },
      {
        "label": "排水温升与溶解氧变化核算 · Thermal Plume Temperature & DO Shift",
        "expr": "Delta T = T_downstream - T_upstream; % DO Loss = ((DO_up - DO_down) / DO_up) * 100%",
        "latex": [
          "\\Delta T = T_{\\text{downstream}} - T_{\\text{upstream}}, \\qquad \\%\\ \\text{DO Loss} = \\frac{\\text{DO}_{\\text{up}} - \\text{DO}_{\\text{down}}}{\\text{DO}_{\\text{up}}} \\times 100\\%"
        ],
        "note": "即使水体完全没有有机污水或营养盐注入，仅靠纯物理升温即可使 DO 显著下降并把冷水物种逐出栖息地。"
      }
    ],
    "mechanisms": [
      {
        "title": "热电与核电冷却水直排路径（Power Plant Waste-Heat Discharge）",
        "detail": "燃煤、天然气与核电站通过蒸汽推动汽轮机发电后，必须用大量河水或湖水冷却废气蒸汽；采用直流冷却（once-through cooling）时，温度升高 8–15°C 的尾水直接排入河道，在下游形成绵延数公里的热羽流（thermal plume）。"
      },
      {
        "title": "氧供给下降与呼吸需氧飙升的双重绞杀（Double-Jeopardy Hypoxia）",
        "detail": "气体在水中的溶解度随温度升高而下降（亨利定律效应），因此温水天然容纳的 O₂ 分子更少；与此同时，水温每升高约 10°C，冷水变温鱼类的基础代谢率与需氧量近乎翻倍，令鱼类在低氧热水中迅速窒息，且更易感染寄生虫与病原体。"
      },
      {
        "title": "停机骤冷与生态错配（Shutdown Cold Shock & Phenology Disruption）",
        "detail": "不仅排水升温致命，当电厂冬季突然停机检修时，聚集在温水羽流中越冬的鱼群会因水温骤降遭遇冷休克（cold shock）而大批死亡；同时热污染还会扰乱鱼卵孵化与昆虫羽化的季节节律。"
      }
    ],
    "diagram": {
      "type": "apes-thermal-pollution",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "水温—溶解氧反比曲线与电厂热污染冷却塔治理（Temperature vs. DO & Cooling Mitigation）",
      "axes": "核心模块布局：Thermal Pollution Mechanism · 热污染机制 ｜ Other Causes &amp; Solutions · 缓解对策",
      "steps": [
        "1. 读反比主曲线：随水温向右升高，饱和溶解氧曲线单调下行（冷水高氧、温水低氧）。",
        "2. 叠加热代谢需求：鱼类呼吸需氧曲线随水温向右攀升，两条曲线在高温段出现供氧低于需氧的致命缺口。",
        "3. 看工程治理节点：将“直流直排”改造为“冷却塔/冷却池循环散热”，并在河岸保留遮荫林带，把排水温升压回生物耐受范围内。"
      ],
      "caption": "热污染的本质不是化学毒物，而是物理热量打破气体溶解度与变温生物代谢的平衡；冷却塔和冷却池是工业端最有效的解决方案。"
    },
    "apply": "先锁定“温水溶氧低（STB-3.G.2）+ 鱼类代谢耗氧高”双机制，再辨识数据表中冷水鱼耐受阈值，对策题首选冷却塔（cooling towers）或冷却池（cooling ponds）。",
    "applySteps": [
      "步骤 1（区分热污染缺氧 vs. 富营养化缺氧）：题干未提化肥/藻华/BOD，而是提到 nuclear/coal power plant cooling water、urban asphalt runoff 或 clear-cutting riverside trees → 立即锁定 Topic 8.6 热污染。",
      "步骤 2（严查物种耐受双阈值）：面对水温、DO 与鱼类耐受表题（Skill 5.C），需同时核对最高耐受温度上限与最低溶解氧需求（minimum DO）——只要其中任意一项超限，该物种就会在热羽流区受胁迫或消失。",
      "步骤 3（FRQ 2 提出热污染缓解方案）：工业端必须具体写出“install closed-loop cooling towers or artificial cooling ponds to dissipate waste heat before returning water to the river”；流域端写出“replant riparian shade trees along streambanks”或“replace dark asphalt with permeable/reflective surfaces”。",
      "步骤 4（FRQ 1 实验设计）：若检验水温对金鱼呼吸频率（鳃盖开合次数）或溶氧的影响，设置不同恒温水浴（IV：15°C, 20°C, 25°C, 30°C），测定饱和 DO（mg/L）与鱼鳃呼吸频率（operculum beats/min，DV），控制鱼体大小、水体体积与大气压。"
    ]
  },
  "environmental-science:8.7": {
    "rule": "POPs combine three hazardous traits—synthetic persistence, fat solubility, and long-range wind/water transport—making local releases a global, multi-generational threat（POPs 兼具人工碳基难降解、亲脂囤积脂肪、随风和水远距离迁移三大特征，导致局地排放演变为跨代、跨纬度的全球毒害）。",
    "formulas": [
      {
        "label": "POPs 持久性半衰期衰减模型 · POP Environmental Persistence Decay",
        "expr": "C(t) = C_0 * (1/2)^(t / t_1/2)",
        "latex": [
          "C(t) = C_0 \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}"
        ],
        "note": "DDT 及其代谢物 DDE 在土壤和沉积物中的半衰期可达 10–30 年，PCBs 亦达数十年，因此即便某地已禁用 40–50 年，环境与食物网中仍能检出显著残留。"
      },
      {
        "label": "辛醇-水分配系数与亲脂倾向 · Lipophilicity Criterion",
        "expr": "K_ow = [POP in lipid/octanol] / [POP in water] >> 1  =>  Stores in fatty tissue",
        "latex": [
          "K_{\\text{ow}} = \\frac{[\\text{POP}]_{\\text{lipid}}}{[\\text{POP}]_{\\text{water}}} \\gg 1 \\;\\implies\\; \\text{Accumulates in Adipose Tissue}"
        ],
        "note": "极高的脂水分配比决定了 POPs 难以像水溶性毒素那样经尿液快速排出，而是牢牢锁在动物脂肪与母乳脂质中。"
      }
    ],
    "mechanisms": [
      {
        "title": "人工碳-卤素键抗降解机制（Synthetic Carbon-Based Persistence）",
        "detail": "DDT、PCBs 等分子含有高度稳定的人工碳-氯键，自然界微生物缺乏高效裂解此类化学键的酶系，因此 POPs 在土壤、河床泥沙与生物体内能抵抗光解与生物分解长达数十年。"
      },
      {
        "title": "亲脂性脂肪囤积与母体传递（Fat-Soluble Tissue Storage）",
        "detail": "由于 POPs 疏水亲脂，进入动物体内后优先溶入皮下脂肪、肝脏脂质与细胞膜，难以经肾脏水相尿液代谢排出；在饥饿动用脂肪或哺乳期分泌富含脂肪的乳汁时，蓄积的 POPs 会集中释放入血，毒害自身及后代。"
      },
      {
        "title": "风海输送与极地冷捕集（Wind/Water Transport & Polar Redeposition）",
        "detail": "低中纬度农田与工业区释放的 POPs 在温暖气候下挥发进入大气，随盛行风系和洋流向高纬度输送；抵达寒冷的北极地区后因低温凝结沉降入海水与苔原，难再挥发（冷捕集效应），导致远离工业源的北极熊、海豹与因纽特人群体内检出惊人浓度的 PCBs 与 DDT。"
      }
    ],
    "diagram": {
      "type": "apes-pops-persistent",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "持久性有机污染物（POPs）全球迁移与亲脂蓄积模型（POPs Global Transport & Fat Storage）",
      "axes": "空间尺度：中低纬度工业/农业排放源 → 大气盛行风与洋流迁移（蚱蜢效应） → 极地低温沉降与海洋脂肪食物网",
      "steps": [
        "1. 看分子源头：人工合成碳基化合物（DDT、PCBs）结构稳定、极难自然分解。",
        "2. 追跨区路径：在温暖地区挥发或随径流入海，借风力和洋流跨国长距离输送并在寒冷极地再沉降。",
        "3. 锁生物归宿：因高度脂溶性（fat-soluble），进入海豹、北极熊等动物脂肪组织长期囤积并引发毒性与内分泌干扰。"
      ],
      "caption": "POPs 不受国界约束——即便仅在温带或热带使用，也会借风海长途跋涉至北极并在高脂肪顶级捕食者体内高度浓缩。"
    },
    "apply": "答题牢牢抓住 CED 三大核心特征（synthetic carbon-based / fat-soluble / long-range wind & water transport），并将“禁用多年仍检出”与“极地生物高浓度”直接关联到持久性与远距离传输。",
    "applySteps": [
      "步骤 1（背熟 CED POPs 三连击）：① 难分解（synthetic, carbon-based molecules resist breakdown）；② 脂溶性（soluble in fat → accumulate in fatty tissues）；③ 远距离迁移（travel long distances via wind and water before redepositing）。",
      "步骤 2（辨识典型 POPs 名单）：看到 DDT、PCBs、dioxins（二噁英）、chlordane 或 PBDEs，直接激活 Topic 8.7（持久性/亲脂/远传）与 Topic 8.8（生物富集/放大）双考点。",
      "步骤 3（区分水溶性 vs. 脂溶性毒物）：水溶性毒素易随尿液快速排泄、较少在脂肪囤积；POPs 是脂溶性毒素，留在脂肪组织内持久释放并沿食物链放大。",
      "步骤 4（FRQ 2 国际治理与评估规范）：提出管控 POPs 方案时，引用国际协定《斯德哥尔摩公约》（Stockholm Convention）、严格遵守 RCRA 安全销毁（高温焚烧/化学脱氯）以及改用短半衰期、可生物降解替代品或 IPM，并解释为何即使禁产后仍需数十年监测和疏浚污染底泥。"
    ]
  },
  "environmental-science:8.8": {
    "rule": "Bioaccumulation builds up toxins inside ONE aging individual; biomagnification multiplies toxin concentration UP the food chain because energy dissipates (~90% lost per trophic step) while fat-soluble toxins stay behind（富集看个体一生囤积，放大看食物链跨级倍增——能量逐级散失九成，脂溶毒物原封保留）。",
    "formulas": [
      {
        "label": "跨营养级生物放大浓度计算 · Multi-Trophic Biomagnification Formula",
        "expr": "C_n = C_1 * (BMF)^(n - 1)",
        "latex": [
          "C_n = C_1 \\times (\\text{BMF})^{\\,n - 1}"
        ],
        "note": "切记指数是营养级转移次数 (n − 1) 而非 n！例如从第 1 营养级（浮游植物）到第 4 营养级（金枪鱼）经历 3 次捕食传递，放大倍数为 BMF³。"
      },
      {
        "label": "生物放大机制的生态效率根源 · Energy-Loss vs. Toxin-Retention Asymmetry",
        "expr": "Biomass transferred ~ 10% per trophic step, Toxin retained ~ 100%  =>  Concentration ~ 10x higher per step",
        "latex": [
          "\\text{Next Trophic Concentration} \\approx \\frac{\\text{Retained Toxin (}\\approx 100\\%\\text{)}}{\\text{Assimilated Biomass (}\\approx 10\\%\\text{)}} \\approx 10 \\times C_{\\text{prey}}"
        ],
        "note": "把 Unit 1 的 10% 能量传递定律与 Unit 8 的生物放大打通理解：猎物 90% 的生物量通过呼吸变成 CO₂ 与热量散失，但脂溶性 DDT/甲基汞却留在了捕食者体内，因此单位体重毒物浓度约放大 10 倍！"
      }
    ],
    "mechanisms": [
      {
        "title": "个体内选择性吸收与生物富集（Intraindividual Bioaccumulation）",
        "detail": "某一条年老的湖鳟一生持续摄取含微量 PCBs 或甲基汞的猎物与水体，由于排泄和降解速率远慢于吸收速率，脂溶性毒物逐年累积在该个体脂肪与肌肉细胞内——同一物种中年龄越老、体型越大的个体体内浓度越高。"
      },
      {
        "title": "沿食物链逐级浓缩与生物放大（Cross-Trophic Biomagnification）",
        "detail": "浮游植物吸收水中微量 DDT → 浮游动物摄食大量浮游植物 → 小鱼摄食大量浮游动物 → 鱼鹰/白头海雕捕食大量鱼类。每上升一个营养级，因能量转化效率仅约 10%，捕食者必须吃下数倍于自身体重的猎物，将持久毒物高度浓缩在顶级肉食动物组织中。"
      },
      {
        "title": "猛禽蛋壳变薄与人类多系统毒害（Wildlife & Human System Damage）",
        "detail": "在野生动物中，高浓度 DDT 干扰鸟类钙离子泵使蛋壳变薄易碎、造成幼雏发育畸形，曾一度将美国白头海雕与游隼推向濒危（后经 1972 年禁 DDT 与 ESA 保护成功复苏）；在人类中，长期食用金枪鱼、箭鱼等顶级海洋捕食鱼类会摄入高浓度甲基汞和 PCBs，损害神经系统（neurological）、生殖系统（reproductive）和循环系统（circulatory, CED STB-3.J.2）。"
      }
    ],
    "diagram": {
      "type": "apes-bioaccum-biomagnif",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "生物富集（单一个体）与生物放大（营养级倒金字塔）对比模型（Bioaccumulation vs. Biomagnification）",
      "axes": "左栏：单一个体随年龄增长的毒素累积（Bioaccumulation）；右栏：能量正金字塔（上窄）叠加毒素浓度倒金字塔（上宽，Biomagnification）",
      "steps": [
        "1. 辨左栏（单一个体维度）：同一条鱼从幼鱼到老鱼体内毒物不断增加 → Bioaccumulation。",
        "2. 辨右栏（跨营养级维度）：浮游植物（0.025 ppm）→ 浮游动物（0.25 ppm）→ 小鱼（2.5 ppm）→ 金枪鱼/海雕（25 ppm）→ Biomagnification。",
        "3. 记三大代表物质：CED STB-3.J.3 明确点名 DDT、mercury（甲基汞）、PCBs，并对应鸟类蛋壳变薄与人类神经/生殖/循环系统损害。"
      ],
      "caption": "生物量沿食物链呈正金字塔锐减，持久脂溶性毒物浓度则沿食物链呈倒金字塔飙升——营养级越高，中毒风险越大。"
    },
    "apply": "先看主语是“单一个体随时间累积（Bioaccumulation）”还是“食物链不同营养级比较（Biomagnification）”，算放大浓度务必数清捕食传递步数（n − 1），实验题写可检验因果假设（Skill 4.A）。",
    "applySteps": [
      "步骤 1（秒辨两词绝不混）：句中出现 single organism / over its lifetime / older fish has more toxin than younger fish of the same species → Bioaccumulation；出现 food chain / successively higher trophic levels / osprey has higher concentration than minnows → Biomagnification。",
      "步骤 2（FRQ 3 跨级放大计算）：先列出每个营养级编号（TL1, TL2, TL3, TL4），确认从 TL1 到 TL4 是 3 次传递（4 − 1 = 3），再用 C₄ = C₁ × (BMF)³ 计算并保留精确单位（ppm 或 mg/kg）。",
      "步骤 3（FRQ 1 可检验假设写法，Skill 4.A）：优秀假设必须明确自变量、因变量及预测方向，例如：“If osprey populations consume fish with higher concentrations of DDT, then the mean eggshell thickness of osprey eggs will decrease compared to ospreys eating uncontaminated fish.”",
      "步骤 4（人类饮食风险减缓方案）：降低人体甲基汞暴露的最实用个人/公共卫生策略是“eat lower on the aquatic food web”（改食沙丁鱼、凤尾鱼、罗非鱼或贝类等低营养级短寿命水产，减少鲨鱼、箭鱼、大眼金枪鱼等顶级掠食鱼摄入），源头政策则是依据 CAA 削减燃煤电厂汞排放。"
    ]
  },
  "environmental-science:8.9": {
    "rule": "Sanitary landfills isolate waste from groundwater and air—trading slow anaerobic decomposition and methane generation for groundwater protection—whereas incineration slashes volume (~75–90%) at the cost of air emissions and toxic ash（卫生填埋以厌氧慢分解换取防渗护水，焚烧以减容 75%–90% 换取烟气污染与有毒焚烧灰控制成本）。",
    "formulas": [
      {
        "label": "填埋场厌氧产甲烷反应 · Anaerobic Landfill Decomposition",
        "expr": "Organic Waste --[anaerobic methanogens, low O2]--> CH4 (methane) + CO2 + Leachate",
        "latex": [
          "\\text{Organic MSW} \\xrightarrow{\\text{anaerobic microbes (low } \\mathrm{O}_2 \\text{)}} \\mathrm{CH}_4\\uparrow + \\mathrm{CO}_2\\uparrow + \\text{Leachate}"
        ],
        "note": "卫生填埋场压实封土后处于缺氧、低湿状态，有机垃圾分解极慢（报纸数十年仍可读），且微生物经厌氧发酵产生强效温室气体与易燃气体 CH₄，因此必须安装甲烷收集管网。"
      },
      {
        "label": "焚烧减容体积核算 · Incineration Volume Reduction",
        "expr": "V_ash = V_initial * (1 - f_reduced); typical f_reduced = 75% to 90%",
        "latex": [
          "V_{\\text{ash}} = V_{\\text{initial}} \\times (1 - f_{\\text{volume reduction}})"
        ],
        "note": "焚烧虽将固体垃圾体积缩减至原来的 10%–25%，但残留飞灰（fly ash）富集重金属与二噁英，通常须按危险废物标准送入特制填埋场处置。"
      }
    ],
    "mechanisms": [
      {
        "title": "卫生填埋场五重工程防护体系（Five-Part Sanitary Landfill Engineering）",
        "detail": "① 底部防渗衬层（压实粘土 + 高密度聚乙烯 HDPE 塑料膜）阻挡渗滤液下渗；② 渗滤液收集管网将底部积液抽送至污水处理厂；③ 雨水导排系统防止地表径流冲入垃圾堆体；④ 甲烷收集井抽取厌氧分解产生的 CH₄ 用于火炬燃烧或发电（防止爆炸并降低温室效应）；⑤ 封场粘土+覆土植被盖层隔绝雨水渗入、臭味与鼠虫。"
      },
      {
        "title": "焚烧、电子垃圾与拒收物处置权衡（Incineration, E-Waste & Banned-Item Risks）",
        "detail": "焚烧厂大幅节省填埋土地并可余热发电，但燃烧含氯塑料与电子垃圾会排放二噁英、酸性气体（HCl、SO₂）、颗粒物与汞/铅，并留下剧毒飞灰；废旧轮胎因在填埋场中易积气上浮顶破防渗盖层而被拒收，非法露天堆放时内部积水成为登革热/西尼罗河病毒蚊虫的理想繁殖温床，且一旦起火极难扑灭。"
      },
      {
        "title": "海洋倾废与大太平洋垃圾带（Ocean Dumping & Marine Gyres）",
        "detail": "部分国家和沿海地区直接向海洋倾倒固废，叠加陆源塑料径流，在副热带海洋环流（gyres）汇聚下形成巨型漂浮垃圾带；光降解生成的微塑料和完整塑料袋、渔网造成海龟、鲸类与海鸟缠绕窒息及胃部填塞饥饿致死。"
      }
    ],
    "diagram": {
      "type": "apes-solid-waste-landfill",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "现代市政卫生填埋场五层防护剖面图（Sanitary Municipal Landfill Cross-Section）",
      "axes": "垂直结构：底层地下水监测井 → 粘土/HDPE 复合防渗衬层 → 渗滤液收集管 → 压实垃圾层+每日覆土 → 甲烷抽气管 → 顶部封场粘土植被盖层与雨水沟",
      "steps": [
        "1. 查防地下水污染结构：底部粘土/HDPE 衬层 + 渗滤液收集管（Leachate Collection）+ 周边地下水监测井。",
        "2. 查防大气温室气体与爆炸结构：垂直甲烷收集管（Methane Collection）将 CH₄ 抽出燃烧发电或火炬销毁。",
        "3. 查防雨水入渗与生态修复结构：顶部封场盖层（Clay Cap）+ 雨水导排沟（Storm Water System），封场后可复绿为公园。"
      ],
      "caption": "卫生填埋场的核心工程逻辑是“上盖防雨、下衬防渗、抽液治污、抽气发电”，缺一不可；但厌氧压实也使其分解速度极为缓慢。"
    },
    "apply": "先精准对应卫生填埋场五大构件功能，再用数据/利弊权衡评估焚烧 vs. 填埋 vs. 电子垃圾处置，并准确区分 RCRA 与 CERCLA 两部必考法律。",
    "applySteps": [
      "步骤 1（熟记填埋场 5 大部件与对应污染介质）：Bottom liner + Leachate pipes → 护地下水；Methane pipes → 控 CH₄ 温室气体与防爆；Cap + Storm water drains → 阻雨水入渗、降渗滤液量与除臭防虫。",
      "步骤 2（严辨 RCRA vs. CERCLA）：题目问“现行危废从产生到处置的全程追踪（cradle-to-grave）及规范现代垃圾填埋场建设标准”→ RCRA；题目问“筹集资金清理历史上已废弃的剧毒污染场地（如 Love Canal 超级基金场地）”→ CERCLA (Superfund)。",
      "步骤 3（数据题权衡填埋与焚烧，Skill 7.D）：依据题干给出的土地稀缺度、减容率、空气排放数据与建造成本做有理有据的方案论证，务必既讲优点（如焚烧减容 85%+发电）又指出真实权衡（空气毒物/有毒飞灰）。",
      "步骤 4（牢记 CED 特色考点废轮胎）：看到 used rubber tires 拒收/非法堆放 → 立即联想到积水滋生传播疾病的蚊虫（breeding grounds for mosquitoes, STB-3.L.3）及黑烟火灾风险。"
    ]
  },
  "environmental-science:8.10": {
    "rule": "Reduce prevents waste entirely; composting turns organics into fertilizer while cutting landfill CH₄; recycling saves virgin minerals but costs energy and money; landfill-gas turbines turn waste CH₄ into electricity（减量最优，堆肥变废为肥但防鼠臭，回收省矿但耗能费钱，填埋甲烷发电化害为利）。",
    "formulas": [
      {
        "label": "城市固废分流率与填埋费节省核算 · Waste Diversion & Tipping Fee Savings",
        "expr": "Diverted Mass = Total MSW * (%Recycled + %Composted); Savings = Diverted Mass * Tipping Fee",
        "latex": [
          "M_{\\text{diverted}} = M_{\\text{total}} \\times (f_{\\text{recycled}} + f_{\\text{composted}})",
          "\\text{Cost Savings} = M_{\\text{diverted}} \\times \\text{Tipping Fee (}\\$/\\text{metric ton)}"
        ],
        "note": "APES Skill 6.B 典型市政垃圾计算题：务必先核对各分流比例是否以“总 MSW”为基准，再乘以每吨填埋倾倒费（tipping fee）并标明单位。"
      },
      {
        "label": "填埋甲烷燃烧发电化学转化 · Landfill Methane Combustion",
        "expr": "CH4 + 2 O2 -> CO2 + 2 H2O + Heat (spins steam/gas turbine -> Electricity)",
        "latex": [
          "\\mathrm{CH}_4 + 2\\,\\mathrm{O}_2 \\rightarrow \\mathrm{CO}_2 + 2\\,\\mathrm{H}_2\\mathrm{O} + \\text{Thermal Energy} \\rightarrow \\text{Electricity}"
        ],
        "note": "虽然燃烧 CH₄ 会生成 CO₂，但 CH₄ 的百年全球变暖潜势（GWP）是 CO₂ 的 25–28 倍，因此捕集燃烧发电既大幅削减净温室效应，又替代了化石燃料发电。"
      }
    ],
    "mechanisms": [
      {
        "title": "3R 能源与矿产权衡链（3Rs Energy & Mineral Conservation Trade-Offs）",
        "detail": "源头减量（如自带水杯、减少过度包装）与直接重用无需熔炼再造，环保效益最高；回收（如回收铝罐比开采铝土矿节省约 95% 能源）虽显著降低原生矿产开采与尾矿破坏，但收集、分拣、清洗与再熔过程仍需大量能源与财政补贴，且受单流回收污染率高和再生塑料市场波动制约。"
      },
      {
        "title": "好氧堆肥替代厌氧填埋（Aerobic Composting vs. Anaerobic Landfilling）",
        "detail": "将占市政垃圾 30%–40% 的厨余、园林修剪物与纸张分流至有氧翻堆堆肥系统，好氧微生物将其分解为富含氮磷与有机质的腐殖土肥料，同时避免这些有机物进入缺氧填埋场发酵产生 CH₄；缺点是若通风碳氮比管理不当会产生恶臭并招引鼠类与苍蝇（STB-3.M.3）。"
      },
      {
        "title": "电子垃圾循环与填埋场能源/生境缓解（E-Waste & Landfill Mitigation）",
        "detail": "延长电子设备寿命、翻新重用与规范拆解回收可挽回金、铜、稀土等稀缺金属，并阻止铅（Pb）和汞（Hg）在填埋场渗滤入地下水（STB-3.M.4）；对已建填埋场则通过焚烧废转能、抽取填埋气发电以及封场复绿为公园湿地，实现减容、产能与生境恢复多重效益（STB-3.M.5–6）。"
      }
    ],
    "diagram": {
      "type": "apes-waste-reduction-3r",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "可持续减废倒金字塔与资源循环路径（Waste Management Hierarchy & 3Rs）",
      "axes": "优先级从上至下（最优 → 末选）：Reduce 源头减量 → Reuse 重用 → Recycle 回收 / Compost 堆肥 → Waste-to-Energy 废转能 → Sanitary Landfill 填埋",
      "steps": [
        "1. 顶层最优解：Reduce（源头减量）与 Reuse（直接重用）从根源削减垃圾与能耗。",
        "2. 中层物质循环：金属/纸/电子垃圾进 Recycle（省矿产但耗能费钱）；厨余/庭院草木进 Compost（产有机肥但需控异味与鼠患）。",
        "3. 底层末端缓解：不可回收残余垃圾经废转能发电或卫生填埋场甲烷发电，封场后覆土复绿为公园。"
      ],
      "caption": "越靠上的减废层级消耗的能源与环境代价越小；将有机物从填埋场分流至堆肥是削减城市垃圾体积与 CH₄ 排放的最快抓手。"
    },
    "apply": "先按 3R 优先级排序，再精准配对各方法的利弊（回收省矿但耗能费钱；堆肥产肥但易生臭招鼠；填埋气发电减容减甲烷），计算题严格写清分流质量与单位。",
    "applySteps": [
      "步骤 1（背熟 CED 明确点名的利与弊）：Recycling 利 = reduces demand on virgin minerals，弊 = energy-intensive and costly；Composting 利 = produces organic fertilizer / cuts landfill volume & CH₄，弊 = odor and rodents；E-waste reuse/recycling 利 = prevents Pb and Hg leaching into groundwater。",
      "步骤 2（FRQ 3 垃圾分流与成本/发电计算）：用总垃圾量 × 各分流百分比求和得出总分流量；若涉及人均日产垃圾（如 2 kg/person/day），别忘乘以 365 days/yr 和总人口数，步步写出量纲抵消。",
      "步骤 3（FRQ 2 提出市政减废政策）：可推荐“Pay-As-You-Throw (PAYT) 按量收费制”“bottle deposit/refund bills 押金返还”“curbside municipal composting”“extended producer responsibility (EPR) 电子产品生产者责任延伸回收”，并具体解释其减少填埋与重金属污染的机制。",
      "步骤 4（避免常见概念陷阱）：不要把 composting 说成能处理塑料或重金属（只能处理可生物降解有机物）；也不要说 recycling 完全不耗能。"
    ]
  },
  "environmental-science:8.11": {
    "rule": "Primary is physical (screens + settling), secondary is biological (aerated bacteria cut BOD), tertiary is chemical/ecological (strips NO₃⁻/PO₄³⁻ to prevent eutrophication), and disinfection (Cl₂/O₃/UV) kills pathogens before release（一级物理拦沉、二级曝气降 BOD、三级脱氮除磷防藻华、末段氯/臭氧/紫外线杀菌）。",
    "formulas": [
      {
        "label": "二级曝气池好氧生物降解反应 · Secondary Aerobic Oxidation",
        "expr": "Organic Matter + O2 (aeration) --[aerobic bacteria]--> CO2 + H2O + Settled Inorganic Sludge (BOD drops ~85-95%)",
        "latex": [
          "\\text{Organic Waste} + \\mathrm{O}_2\\text{ (aeration)} \\xrightarrow{\\text{aerobic bacteria}} \\mathrm{CO}_2\\uparrow + \\mathrm{H}_2\\mathrm{O} + \\text{Inorganic Sludge}\\downarrow"
        ],
        "note": "二级处理把本会在受纳河流中发生的“细菌耗氧分解”提前转移到人工曝气池内完成，从而避免排污口下游出现致命的氧垂低氧死区。"
      },
      {
        "label": "污水处理去除效率核算 · Wastewater Pollutant Removal Efficiency",
        "expr": "Removal (%) = ((BOD_influent - BOD_effluent) / BOD_influent) * 100%",
        "latex": [
          "\\%\\ \\text{BOD Removal} = \\frac{\\text{BOD}_{\\text{influent}} - \\text{BOD}_{\\text{effluent}}}{\\text{BOD}_{\\text{influent}}} \\times 100\\%"
        ],
        "note": "一级处理通常仅去除约 25%–35% BOD 与 50%–60% 悬浮固体；经二级曝气处理后，总 BOD 去除率可达 85%–95%，但水中仍残留大量溶解态 NO₃⁻ 与 PO₄³⁻。"
      }
    ],
    "mechanisms": [
      {
        "title": "一级与二级工艺的分工接力（Physical Screening to Biological Oxidation）",
        "detail": "原污水先通过格栅与滤网截留塑料、树枝等大颗粒杂物，进入沉砂池和初沉池让砂砾与较重粪便固体沉底形成初沉污泥（Primary）；上清液随后流向二级曝气池，鼓风机向池内持续泵入空气，促成好氧细菌高速繁殖，将溶解性有机物转化为 CO₂ 与无机活性污泥并在二沉池沉淀分离（Secondary）。"
      },
      {
        "title": "三级深度脱氮除磷与受纳水体保护（Tertiary Nutrient Stripping）",
        "detail": "因为普通二级好氧细菌主要消耗有机碳（BOD）而无法彻底移除无机营养盐，直接排放二级出水至封闭湖泊或海湾仍会触发富营养化；三级处理利用化学沉淀（投加明矾/铁盐沉磷）、缺氧反硝化（NO₃⁻ → N₂）或人工湿地植物吸收，大幅削减氮磷、重金属与痕量药物（但造价和能耗较高，并非所有城镇配备）。"
      },
      {
        "title": "三种出水消毒技术的利弊权衡（Chlorine vs. Ozone vs. UV Disinfection）",
        "detail": "排入自然水体前必须杀灭大肠杆菌、霍乱弧菌等病原体：① 加氯（chlorine）成本低且能维持管网余氯，但过量残氯可生成致癌三卤甲烷并毒害河鱼（常需脱氯）；② 臭氧（O₃）杀菌强、除味且不留氯副产物，但耗电贵且无持续余效；③ 紫外线（UV）不投加任何化学药剂、无毒副产物，但要求水质极清澈（低浊度）且电费与灯管维护成本较高。"
      }
    ],
    "diagram": {
      "type": "apes-sewage-treatment",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "市政污水处理一、二、三级工艺与消毒流程图（Municipal Sewage Treatment Stages）",
      "axes": "工艺流程（左 → 右）：原污水 → [1. 一级物理格栅与初沉] → [2. 二级曝气池与二沉池] → [3. 三级化学/生态脱氮除磷] → [4. 氯/臭氧/UV 消毒] → 达标排入水体",
      "steps": [
        "1. 认一级（Physical）：格栅（screens/grates）+ 初沉池（settling tank）→ 去大块垃圾与悬浮污泥。",
        "2. 认二级（Biological）：曝气池（aeration tank）泵氧 + 好氧细菌分解有机物为 CO₂ 与污泥 → 剧降 BOD。",
        "3. 认三级（Chemical/Ecological）与消毒：三级去残余 NO₃⁻/PO₄³⁻ 防富营养化；末段用 Cl₂/O₃/UV 杀菌防痢疾霍乱。"
      ],
      "caption": "一级除大渣、二级曝气细菌除 BOD、三级除氮磷防藻华、末段消毒杀病原菌——每一步对应一类截然不同的水污染威胁。"
    },
    "apply": "紧扣“1=物理（筛+沉）、2=生物（曝气+细菌降 BOD）、3=化学/生态（脱氮磷防富营养化）、4=消毒（氯/臭氧/UV 杀菌）”四段口诀，精准定位流程图与故障排查题。",
    "applySteps": [
      "步骤 1（流程图秒杀定位，Skill 2.A）：看到 bar screens / grit chamber / primary clarifier → Primary；看到 aeration tank / aerobic bacteria / activated sludge / BOD reduction → Secondary；看到 nitrogen/phosphorus removal / wetland / chemical precipitation → Tertiary；看到 Cl₂ / O₃ / UV light → Disinfection。",
      "步骤 2（合流制管网溢流 CSO 考点）：老旧城市在特大暴雨时，雨水混入生活污水超过污水厂处理能力，触发合流制溢流（combined sewer overflow, CSO），导致未经处理的原污水直排河流，引发高粪大肠菌群（fecal coliforms）与痢疾风险。",
      "步骤 3（FRQ 2 污水升级与法规衔接）：若二级污水厂下游海湾仍暴发藻华，应提出“add tertiary treatment (e.g., biological nutrient removal or constructed wetlands) to strip dissolved NO₃⁻ and PO₄³⁻”，并指出美国《清洁水法》（CWA）监管排污达标标准，而《安全饮用水法》（SDWA）监管自来水厂出厂饮用水。",
      "步骤 4（避免消毒与三级处理混写）：消毒（Cl₂/O₃/UV）杀灭的是细菌病原体，不能去除硝酸盐或磷酸盐；若题干问“如何防止下游富营养化”，选三级处理而非加大加氯量！"
    ]
  },
  "environmental-science:8.12": {
    "rule": "Lower LD₅₀ = MORE toxic; scale total lethal mass by multiplying LD₅₀ (mg/kg) by body mass (kg) and watch unit conversions between mg and g（LD₅₀ 越小毒性越烈；按体重求总致死量用 LD₅₀ × 体重 kg，严盯 mg 与 g 的千倍换算）。",
    "formulas": [
      {
        "label": "按体重推算半数致死总剂量与单位换算 · Total Lethal Mass & Unit Conversion",
        "expr": "Total Mass (g) = LD50 (mg/kg) * Body Mass (kg) * (1 g / 1000 mg)",
        "latex": [
          "m_{\\text{total}}(\\text{mg}) = \\text{LD}_{50}\\left(\\frac{\\text{mg}}{\\text{kg}}\\right) \\times M_{\\text{body}}(\\text{kg})",
          "m_{\\text{total}}(\\text{g}) = \\text{LD}_{50}\\left(\\frac{\\text{mg}}{\\text{kg}}\\right) \\times M_{\\text{body}}(\\text{kg}) \\times \\frac{1\\text{ g}}{1{,}000\\text{ mg}}"
        ],
        "note": "APES FRQ 3 高频失分点：题目若问“多少克（grams）”而给的是 mg/kg，千万别忘了除以 1,000（× 1 g / 1,000 mg）！若给的是磅（lb），按 1 kg ≈ 2.2 lb 先转 kg。"
      },
      {
        "label": "两种化学物相对急性毒性倍数 · Relative Acute Toxicity Ratio",
        "expr": "Toxicity of A relative to B = LD50(B) / LD50(A)",
        "latex": [
          "\\frac{\\text{Toxicity}_A}{\\text{Toxicity}_B} = \\frac{\\text{LD}_{50,B}}{\\text{LD}_{50,A}}"
        ],
        "note": "例如物质 X 的 LD₅₀ = 12 mg/kg，物质 Z 的 LD₅₀ = 60 mg/kg，则 X 的急性毒性是 Z 的 60 / 12 = 5 倍！"
      }
    ],
    "mechanisms": [
      {
        "title": "标准化每千克体重剂量的生理意义（Why mg/kg Body Mass?）",
        "detail": "体型越大的动物血液与组织容积越大，稀释毒素的能力越强；将致死量标准化为单位体重（mg/kg）后，科学家才能跨物种比较不同实验动物（小鼠、大鼠、犬类）的毒性并外推评估人类暴露风险，但不同物种因代谢酶系差异，同一化学物的 LD₅₀ 仍可能不同。"
      },
      {
        "title": "LD₅₀ 的局限性与慢性/亚致死盲区（Limitations of LD₅₀）",
        "detail": "LD₅₀ 仅反映单次或短期大剂量暴露下的“50% 死亡”急性终点，无法捕捉低剂量长期暴露诱发的致癌（如石棉间皮瘤）、致畸、神经发育迟缓或内分泌干扰（如阿特拉津使雄蛙雌化）等慢性与亚致死危害，因此监管机构必须结合慢性毒理实验与保守安全系数。"
      },
      {
        "title": "伦理考量与替代测试（Animal Welfare & Alternatives）",
        "detail": "传统 LD₅₀ 生物测定需消耗大量实验动物并引发死亡痛苦；现代毒理学逐步引入体外细胞培养、计算机定量构效模型（QSAR）与上下法（Up-and-Down Procedure）以大幅减少实验动物用量。"
      }
    ],
    "diagram": {
      "type": "apes-ld50-toxicity",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "不同化学物质 LD₅₀ 柱状对比与急性毒性反向标尺（Comparative LD₅₀ Toxicity Scale）",
      "axes": "核心模块布局：LD₅₀ Inverse Rule (MOST TESTED!) ★ ｜ Toxicity Math &amp; Types · 剂量换算",
      "steps": [
        "1. 找最短柱（最小 LD₅₀）：数值最小者只需最少剂量即可杀灭 50% 个体，是急性毒性最强的物质。",
        "2. 算相对倍数：用较大 LD₅₀ 除以较小 LD₅₀，得出剧毒物比低毒物毒多少倍。",
        "3. 按体重换算总剂量：将表中 mg/kg 乘以目标生物体重（kg），必要时除以 1,000 换算为克（g）。"
      ],
      "caption": "记住毒理学铁律：LD₅₀ 数值越低 = 毒性越强（例如 12 mg/kg 比 60 mg/kg 剧毒 5 倍），切忌把高数值误判为高毒性！"
    },
    "apply": "先默念“LD₅₀ 越小越毒”，再严格检查体重（kg）、剂量（mg vs. g）与安全系数（1/100 或 1/1000）的量纲抵消，绝不跳步。",
    "applySteps": [
      "步骤 1（毒性大小秒杀）：比较多种农药或污染物毒性时，直接圈出 LD₅₀ 数值最小的一项作为最毒物质；求倍数则用“大 LD₅₀ ÷ 小 LD₅₀”。",
      "步骤 2（Skill 6.A 量纲列式检查）：在选算式题中逐一划掉分子分母相同的单位——(mg / kg) × kg × (g / mg) 最终精确剩下 g，任何单位抵消不掉或分子分母颠倒（如 1,000 g / 1 mg）的选项立刻淘汰。",
      "步骤 3（FRQ 3 满分书写模板）：① 写出公式与完整单位代入；② 清晰标明 mg → g 的除以 1,000 步骤；③ 若要求人类安全阈值，按题干给出的安全系数（如 ÷ 100 或 ÷ 1,000）继续除以安全因子并保留单位。",
      "步骤 4（辨析 LD₅₀ 的适用边界）：若题干提到“长期低浓度致癌”或“使鱼不死但雄性雌化”，应指出 LD₅₀ 仅测急性致死效应，需改用 ED₅₀ 或慢性流行病学/剂量反应研究评估。"
    ]
  },
  "environmental-science:8.13": {
    "rule": "On a dose-response curve, trace 0% end for the threshold, trace 50% over and down for LD₅₀, and remember left-shifted curves are MORE toxic while steeper slopes leave narrower safety margins（读图找三大点：起翘点为阈值、50% 水平向右再向下读 LD₅₀、曲线越偏左越剧毒、斜率越陡安全缓冲越窄）。",
    "formulas": [
      {
        "label": "剂量-反应曲线核心读图与安全限值换算 · Curve Threshold & Regulatory Safe Limit",
        "expr": "Threshold = dose where mortality rises above 0%; Safe Human Limit = Threshold (or LD50) / Safety Factor",
        "latex": [
          "\\text{Dose} \\le D_{\\text{threshold}} \\implies \\text{Mortality} = 0\\%, \\qquad \\text{Mortality}(\\text{LD}_{50}) = 50\\%",
          "\\text{Safe Exposure Limit} = \\frac{D_{\\text{threshold}}\\text{ (or NOAEL)}}{\\text{Safety Factor (e.g., } 100 \\text{ or } 1{,}000\\text{)}}"
        ],
        "note": "监管部门设定人类每日允许摄入量（ADI）时，通常从动物试验阈值（NOAEL）再除以 100 倍（物种差异 10× × 人群敏感差异 10×）或 1,000 倍安全系数。"
      },
      {
        "label": "多毒物复合效应判别式 · Additive vs. Synergistic vs. Antagonistic",
        "expr": "Synergistic: Effect(A+B) > Effect(A) + Effect(B); Additive: = ; Antagonistic: <",
        "latex": [
          "E(A+B) \\begin{cases} > E(A) + E(B) & \\text{Synergistic} \\\\ = E(A) + E(B) & \\text{Additive} \\\\ < E(A) + E(B) & \\text{Antagonistic} \\end{cases}"
        ],
        "note": "APES 高频协同案例：石棉（asbestos）+ 吸烟（tobacco smoke）导致肺癌风险飙升，以及氡气（radon）+ 吸烟协同致癌。"
      }
    ],
    "mechanisms": [
      {
        "title": "S 型曲线三阶段生物学成因（Why Curves Are Sigmoidal）",
        "detail": "低剂量平缓段（0 到 Threshold）：肝脏解毒酶与细胞修复机制可完全抵消微量毒素，死亡率为 0%；中段陡升区（含 LD₅₀）：群体内遗传与生理敏感度呈正态分布，超过阈值的剂量陆续击垮最敏感、中等敏感直至耐受较强的个体；顶部平台段（100% 死亡）：剂量已超越全种群最高耐受上限。"
      },
      {
        "title": "同一坐标系下双曲线横向比较（Comparing Two Curves）",
        "detail": "将毒素 P 与毒素 Q 画在同一张图上：若 P 位于 Q 的左侧，说明在任意相同死亡率（包括 50%）下 P 所需剂量远小于 Q，即 P 急性毒性更强；若 P 的中段斜率远比 Q 陡峭，意味着一旦跨过阈值，只需微小加量就会迅速从 10% 跃升至 90% 死亡，操作容错窗口极窄。"
      },
      {
        "title": "无阈值致癌模型与《德莱尼条款》（Non-Threshold Carcinogens & Delaney Clause）",
        "detail": "对非致癌急性毒物通常存在安全阈值（Threshold），但对于能直接诱发 DNA 突变的致癌物（carcinogens）与电离辐射，毒理学常采用直线过原点的无阈值模型——理论上不存在绝对零风险剂量；美国《德莱尼条款》（Delaney Clause）正是基于这一防癌预防原则，禁止在加工食品中使用任何经动物或人体证实致癌的食品添加剂。"
      }
    ],
    "diagram": {
      "type": "apes-dose-response-curve",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "S 型剂量-反应曲线阈值与 LD₅₀ 读图模型（Sigmoidal Dose-Response Curve）",
      "axes": "横轴：化学物质剂量（mg/kg 体重）；纵轴：受试种群累计死亡率（% Mortality，0%–100%）",
      "steps": [
        "1. 找阈值点（Threshold）：沿横轴向右找曲线刚脱离 0% 死亡率开始上升的拐点（图中为 10 mg/kg）。",
        "2. 读 LD₅₀：从纵轴 50% 刻度画水平线交于曲线，再垂直向下读横轴剂量（图中为 40 mg/kg）。",
        "3. 看顶部平台与斜率：曲线抵达 100% 死亡（约 70–80 mg/kg）后趋平；若另一条曲线在左侧则毒性更强。"
      ],
      "caption": "阈值下方为无死亡安全带，50% 处水平映射横轴即得 LD₅₀；监管限值须设在远低于阈值处以保护儿童等脆弱人群。"
    },
    "apply": "严格按“起翘读 Threshold → 50% 水平向右转向下读 LD₅₀ → 左移更毒、陡坡窄容错”三步读图，并区分阈值模型与无阈值致癌/协同效应。",
    "applySteps": [
      "步骤 1（精读刺激图，Skill 5.E）：先核对横纵坐标单位（mg/kg vs. % mortality）；找曲线刚离 0% 的点定阈值（Threshold），从纵轴 50% 水平投射到曲线再垂落到横轴定 LD₅₀，绝不要把 50 mg/kg 当成 LD₅₀ 倒着读！",
      "步骤 2（双曲线对比题，Skill 5.B）：比较两种化学物时，先比哪条曲线更靠左（LD₅₀ 更小 → 更毒），再比谁的斜率更陡（剂量微增即致死亡率飙升）。",
      "步骤 3（数据外推与政策建议）：当题干问“该曲线对制定人类饮水或食品暴露标准有何启示”时，指出安全标准不能设在 LD₅₀（那会杀一半人！），甚至不能直接设在动物阈值上，而应远低于阈值（应用 1/100 或 1/1000 安全系数）以兼顾物种差异与敏感群体。",
      "步骤 4（FRQ 1 生物测定实验设计）：如设计盐水（NaCl）对萝卜种子发芽率的剂量-反应实验，明确 IV（盐溶液浓度梯度 0%, 0.5%, 1%, 2%, 4%）、DV（发芽百分比或胚根长度）、对照组（0% 蒸馏水）以及每组大样本量（如 20–30 粒种子）与恒定温光照。"
    ]
  },
  "environmental-science:8.14": {
    "rule": "Untreated sewage causes dysentery, asbestos causes mesothelioma, and tropospheric O₃ impairs lung function—while chronic co-exposure to diverse chemical mixtures makes single-cause proof in humans inherently difficult（原污水致痢疾、石棉致间皮瘤、对流层臭氧伤肺；人类多毒物混杂暴露使单一因果认定极为棘手）。",
    "formulas": [
      {
        "label": "环境污染疾病归因三大必考配对 · CED Pollutant–Health Triad",
        "expr": "Untreated Sewage -> Dysentery; Asbestos -> Mesothelioma; Tropospheric O3 -> Reduced Lung Function / Respiratory Illness",
        "latex": [
          "\\text{Untreated Sewage} \\rightarrow \\text{Dysentery}, \\qquad \\text{Asbestos Fibers} \\rightarrow \\text{Mesothelioma}",
          "\\text{Tropospheric } \\mathrm{O}_3 \\uparrow \\;\\rightarrow\\; \\text{Airway Inflammation \\& Reduced Lung Function}"
        ],
        "note": "注意区分：对流层臭氧（tropospheric O₃，“bad nearby”）直接损伤人类呼吸系统与肺功能；平流层臭氧损耗（stratospheric O₃ depletion，Unit 9）则因 UVB 增强导致皮肤癌与白内障。"
      },
      {
        "label": "流行病学相对危险度 · Epidemiological Relative Risk",
        "expr": "Relative Risk (RR) = (Incidence Rate in Exposed Group) / (Incidence Rate in Unexposed Group)",
        "latex": [
          "\\text{RR} = \\frac{\\text{Incidence}_{\\text{exposed}}}{\\text{Incidence}_{\\text{unexposed}}}"
        ],
        "note": "由于不能在人类身上做投毒对照实验，环境健康研究主要依赖队列研究（cohort）与病例对照研究（case-control），必须统计控制吸烟、职业、收入与其他并存污染物等混杂因素。"
      }
    ],
    "mechanisms": [
      {
        "title": "水体粪污路径与痢疾暴发（Sewage-to-Dysentery Pathway）",
        "detail": "缺乏污水处理或暴雨引发合流制管网溢流时，人类粪便中的志贺氏菌（Shigella）或溶组织内阿米巴直接进入河流和取水口；下游居民饮用未经消毒处理的水源后感染痢疾，引发剧烈腹泻、肠道溃疡与脱水。"
      },
      {
        "title": "石棉纤维吸入与间皮瘤潜伏（Asbestos Inhalation & Mesothelioma）",
        "detail": "老旧建筑拆除、翻修或管材破损会释放肉眼难见的针状石棉纤维；吸入后纤维深嵌肺泡并迁移至胸膜，巨噬细胞无法分解而引起长达 20–50 年的慢性炎症与基因突变，最终诱发高度致命的间皮瘤（未破损封存的石棉原地封装往往比粗糙拆除更安全）。"
      },
      {
        "title": "对流层臭氧氧化损伤与流行病学归因难题（O₃ Lung Injury & Causal Difficulty）",
        "detail": "城市高温晴朗天气下汽车尾气 NOₓ 与 VOCs 光化学生成的地面臭氧（O₃）具强氧化性，吸入后灼伤支气管上皮细胞、诱发哮喘与肺功能下降；但城市居民同时吸入 PM₂.₅、NO₂、室内甲醛与二手烟，这种多化学物叠加暴露（EIN-3.C.1）使得研究人员极难将某位患者的肺病或癌症唯一归因于单一污染物。"
      }
    ],
    "diagram": {
      "type": "apes-pollution-human-health",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "环境污染介质—人类健康疾病谱与混杂归因模型（Pollution-to-Health Pathways & Confounders）",
      "axes": "介质流向：水体污染（原污水 → 痢疾）/ 室内建材（石棉 → 间皮瘤）/ 大气烟雾（对流层 O₃ → 肺功能受损） → 人类复合暴露云",
      "steps": [
        "1. 精准一对一配对：水（原污水）→ 痢疾；建材纤维（石棉）→ 间皮瘤；光化学烟雾（对流层 O₃）→ 肺功能下降/哮喘。",
        "2. 识别归因阻力（EIN-3.C.1）：人体同时承受空气、饮水、食物、职业与生活方式多重暴露，混杂因素使单一因果验证困难。",
        "3. 匹配法规防线：CWA + 污水消毒防痢疾，SDWA 守饮水安全，CAA 降 NOₓ/VOCs 控对流层 O₃，石棉安全封装/合规拆除防间皮瘤。"
      ],
      "caption": "记住“污水—痢疾、石棉—间皮瘤、地面臭氧—肺功能”三大硬考点，同时牢记多化学物混杂暴露是人类环境流行病学的核心方法论障碍。"
    },
    "apply": "先精准锁定 CED 三大疾病与污染物配对，研究方法题（Skill 4.C）紧扣“多重污染物混杂暴露（confounding exposures）与伦理限制”，方案题对接 CWA/SDWA/CAA 法规。",
    "applySteps": [
      "步骤 1（背死三大污染疾病直连）：Dysentery ↔ untreated sewage in streams/rivers；Mesothelioma ↔ asbestos exposure；Reduced lung function / respiratory problems ↔ elevated tropospheric ozone (O₃)。",
      "步骤 2（攻克研究方法题，Skill 4.C）：若题干问“为何难以证明某工厂排放的化学物 X 唯一导致周边居民发病率上升”，首选提及“humans are simultaneously exposed to a variety of other chemicals/pollutants and confounding lifestyle factors（多源复合暴露与混杂变量）”以及“long latency periods / inability to conduct controlled human toxicity experiments”。",
      "步骤 3（严防石棉处理陷阱）：建筑内完好无损的石棉保温层应就地密封封装（encapsulation）而非盲目砸拆，因为暴力拆除反而会把原本固定的石棉变成可吸入悬浮纤维，剧增间皮瘤风险。",
      "步骤 4（FRQ 2 卫生与环保法规联动）：防痢疾写“municipal sewage treatment with Cl₂/O₃/UV disinfection under CWA + drinking water treatment under SDWA”；降对流层 O₃ 写“catalytic converters / mass transit / reducing NOₓ and VOC emissions under CAA”。"
    ]
  },
  "environmental-science:8.15": {
    "rule": "Poverty and unsanitary water fuel waterborne bacteria like cholera, while climate warming expands equatorial zones poleward—carrying mosquito vectors (malaria, Zika, West Nile) into subtropical and temperate latitudes（贫困缺洁净水助燃霍乱等水媒菌病，气候变暖推赤道气候向两极扩张，携疟疾、寨卡与西尼罗河等蚊媒病侵入亚热带和温带）。",
    "formulas": [
      {
        "label": "气候变暖与病媒地理分布扩张链 · Climate-Driven Disease Range Expansion",
        "expr": "Global Warming -> Equatorial Climate Zones Expand Poleward -> Longer Breeding Season & Frost-Free Range -> Mosquito Vectors (Malaria/Zika/West Nile) Invade Temperate Zones",
        "latex": [
          "T_{\\text{global}} \\uparrow \\;\\rightarrow\\; \\text{Poleward Climate Shift} \\;\\rightarrow\\; \\text{Vector Habitat } \\uparrow",
          "\\implies \\text{Subtropical / Temperate Disease Outbreaks}"
        ],
        "note": "更高气温不仅扩大蚊虫可越冬的地理纬度与海拔，还缩短病原体在蚊体内的外潜伏期（extrinsic incubation period）并加快蚊卵孵化频率。"
      },
      {
        "label": "APES CED 八大必考传染病速查矩阵 · Eight Required CED Pathogens",
        "expr": "Bacteria: Plague (flea), TB (droplets), Cholera (water) | Parasite: Malaria (mosquito) | Viruses: West Nile (mosquito), Zika (mosquito/sexual), SARS (fluids), MERS (animal->human)",
        "latex": [
          "\\text{Bacteria: Plague, TB, Cholera} \\quad|\\quad \\text{Parasite (Protist): Malaria}",
          "\\text{Viruses: West Nile, Zika, SARS, MERS}"
        ],
        "note": "高频易混对比：疟疾（Malaria）是寄生虫（parasite/protist）而非病毒或细菌；霍乱（Cholera）是污水传播细菌；寨卡（Zika）既是蚊媒也能经性接触传播；MERS 明确强调动物传人（zoonotic）。"
      }
    ],
    "mechanisms": [
      {
        "title": "气候带向两极迁移与媒介传染病入侵（Poleward Vector Expansion）",
        "detail": "随着全球变暖使赤道型温暖湿润气候带向南北方向推进至原本属于亚热带和温带的地区（CED EIN-3.D.3），原本受冬季低温霜冻限制的按蚊（传播疟疾）、伊蚊（传播寨卡/登革热）和库蚊（传播西尼罗河病毒）得以在更高纬度和更高海拔地区越冬繁殖，把传染病带入缺乏群体免疫力的全新区域。"
      },
      {
        "title": "贫困、卫生基础设施缺失与病原体适应（Sanitation Gaps & Pathogen Adaptation）",
        "detail": "低收入贫困社区常缺乏市政污水处理与安全自来水消毒，导致人畜粪污污染饮用水源，成为霍乱（Vibrio cholerae）和痢疾暴发的温床（EIN-3.D.4）；同时病原体通过高频突变（如抗生素耐药结核菌 MDR-TB、病毒跨种溢出）持续适应人类新环境，且部分病原体（如军团菌、诺如病毒或蚊媒病毒）即便在外观整洁的社区仍能传播（EIN-3.D.1–2）。"
      },
      {
        "title": "人兽共患溢出与密集城镇空气传播（Zoonotic Spillover & Airborne Spread）",
        "detail": "生境破坏、野生动物贸易与集约化畜牧增加了人类与动物宿主的接触界面，促使鼠疫（啮齿动物跳蚤叮咬或接触体液）与 MERS（单峰骆驼传人）跨越物种屏障；高密度人口聚集与全球航空网络则使肺结核（TB）与 SARS 等飞沫/体液传播呼吸道疾病迅速跨国扩散。"
      }
    ],
    "diagram": {
      "type": "apes-pathogens-vectors",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "气候带向两极扩张与八大传染病传播途径总览（Climate Vector Expansion & Pathogen Pathways）",
      "axes": "纬度地图：赤道热带区（原疫区） → 变暖扩张带（亚热带与温带新疫区） | 右栏：四大传播渠道（蚊/蚤媒介、污水、飞沫体液、动物传人）",
      "steps": [
        "1. 读气候扩张箭头：赤道型暖湿气候向南北两极推进，带动疟疾、寨卡、西尼罗河病毒的蚊媒突破原纬度线。",
        "2. 按病原体三分法归类：细菌（鼠疫、肺结核、霍乱）；寄生虫（疟疾）；病毒（西尼罗河、寨卡、SARS、MERS）。",
        "3. 对接防控靶点：水媒病（霍乱）靠污水消毒与净水；蚊媒病靠清除积水/废轮胎、蚊帐与减缓变暖；飞沫病（TB/SARS）靠隔离、疫苗与通风。"
      ],
      "caption": "全球变暖正在重绘蚊媒传染病世界地图，而清洁饮水与卫生排污仍是阻断贫困地区霍乱等水媒传染病最具性价比的防线。"
    },
    "apply": "读地图/气候变化题直扣“赤道气候向两极扩张 → 病媒入侵亚热带/温带”，配对题背熟 CED 八大传染病的“病原体类型 + 传播途径”，社会经济题紧扣“贫困缺排污净水 → 霍乱/水媒病”。",
    "applySteps": [
      "步骤 1（读病媒分布地图，Skill 2.B）：若地图显示某蚊媒传染病（如疟疾、寨卡或西尼罗河病毒）的适宜分布区随 2050/2100 升温情景向北（北半球）或向南（南半球）及高海拔移动，答题必须点明“equatorial-type climate zones expanding poleward into subtropical and temperate zones allow vectors and pathogens to survive in new regions”。",
      "步骤 2（速查 CED 八大疾病防混点）：Malaria = parasite + mosquito (sub-Saharan Africa)；Cholera = bacterium + contaminated water；Plague = bacterium + flea bite / infected fluids；TB = bacterium + inhaling droplets；SARS = pneumonia virus + inhaling/touching fluids；MERS = virus + animal-to-human；West Nile = virus + mosquito；Zika = virus + mosquito AND sexual contact。",
      "步骤 3（FRQ 2 综合公共卫生对策）：控蚊媒写“eliminate standing water (including illegal tire piles), distribute insecticide-treated bed nets, mitigate GHG climate warming”；控霍乱写“build sewage treatment and chlorinate/UV-disinfect drinking water supplies”；控人兽共患病写“protect wildlife habitat buffers and monitor livestock/camel reservoirs”。",
      "步骤 4（警惕绝对化陷阱）：CED EIN-3.D.2 明确指出特定病原体不管表面卫生条件是否洁净（regardless of the appearance of sanitary conditions）都可能存在于多种环境中，切忌选中“发达洁净城市绝不会出现传染病”的绝对选项！"
    ]
  },
  "environmental-science:9.1": {
    "rule": "UV photolysis splits CFCs into catalytic chlorine radicals (Cl•) that are regenerated after destroying O₃, while Antarctic spring ice-crystal melting amplifies seasonal depletion and elevates surface UV-B exposure（紫外光解 CFC 释放可不断再生的氯自由基催化破坏臭氧，南极春季冰晶融化叠加日照回归显著放大季节性臭氧空洞，进而抬升地表 UV-B 危害）。",
    "formulas": [
      {
        "label": "氯自由基催化破坏臭氧循环 · Catalytic Ozone Destruction Cycle",
        "expr": "CFCl3 + UV -> CFCl2 + Cl• ; Cl• + O3 -> ClO + O2 ; ClO + O -> Cl• + O2 ; Net: O3 + O -> 2 O2",
        "latex": [
          "\\mathrm{CFCl}_3 + \\text{UV} \\rightarrow \\mathrm{CFCl}_2 + \\mathrm{Cl}\\cdot",
          "\\mathrm{Cl}\\cdot + \\mathrm{O}_3 \\rightarrow \\mathrm{ClO} + \\mathrm{O}_2 \\quad ; \\quad \\mathrm{ClO} + \\mathrm{O} \\rightarrow \\mathrm{Cl}\\cdot + \\mathrm{O}_2",
          "\\text{Net Reaction: } \\mathrm{O}_3 + \\mathrm{O} \\xrightarrow{\\mathrm{Cl}\\cdot\\text{ (catalyst)}} 2\\,\\mathrm{O}_2"
        ],
        "note": "关键得分点：Cl• 在第一步消耗、第二步重新生成，属于真正的催化剂（catalyst），因此在移出平流层前可循环破坏数万至十万个 O₃ 分子。"
      },
      {
        "label": "自然臭氧-氧动态平衡 · Natural Chapman Ozone Cycle",
        "expr": "O2 + UV -> 2 O ; O + O2 -> O3 ; O3 + UV -> O2 + O",
        "latex": [
          "\\mathrm{O}_2 + \\text{UV-C} \\rightarrow 2\\,\\mathrm{O} \\quad ; \\quad \\mathrm{O} + \\mathrm{O}_2 \\rightleftharpoons \\mathrm{O}_3 + \\text{heat (via UV-B absorption)}"
        ],
        "note": "自然状态下平流层臭氧持续生成并吸收 UV 分解形成稳态平衡；CFCs 释放的 Cl• 打破该平衡，使破坏速率远超自然生成速率。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. CFCs 对流层惰性迁移与平流层光解（Tropospheric Stability → Stratospheric Photolysis）",
        "detail": "CFCs 在对流层中极度稳定、不溶于水，因此不会被雨水冲刷沉降，可经数年至十余年垂直扩散进入平流层。一旦抵达平流层，高能 UV 辐射打断 C–Cl 键，释放高度活泼的氯自由基（Cl•）。"
      },
      {
        "title": "2. 氯自由基链式催化循环（Catalytic Destruction & Regeneration）",
        "detail": "单个 Cl• 从 O₃ 中夺取一个氧原子生成一氧化氯（ClO）和 O₂；随后 ClO 与平流层中的游离氧原子（O）反应，生成 O₂ 并重新释放出完整的 Cl•。由于 Cl• 未被净消耗，催化循环持续高速消耗臭氧层。"
      },
      {
        "title": "3. 南极春季极地平流层云放大机制（Antarctic Spring PSC Melting）",
        "detail": "南极冬季极地涡旋将极寒空气（< −78 °C）封锁在极地上空，形成极地平流层冰晶云（PSCs），冰晶表面将原本稳定的氯储库分子（如 HCl、ClONO₂）转化为易光解的 Cl₂。南极春季（9–10 月）阳光回归且冰晶融化时，大量 Cl₂ 瞬间光解为 Cl•，造成南极臭氧柱浓度急剧暴跌（< 220 DU）。"
      },
      {
        "title": "4. 地表 UV-B 增强引发人体与生态损伤（Surface UV-B → Health & Ecosystem Damage）",
        "detail": "平流层臭氧变薄使更多 UV-B 辐射穿透至地表。UV-B 直接导致 DNA 碱基突变，显著提高人类黑色素瘤及其他皮肤癌发病率、晶状体浑浊引发白内障（cataracts）并抑制免疫系统；在生态层面，UV-B 损伤海洋表层浮游植物（phytoplankton）与两栖类卵的 DNA，削弱海洋食物网底部的初级生产力。"
      }
    ],
    "diagram": {
      "type": "apes-ozone-depletion",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "平流层臭氧层与氯自由基催化损耗机制 · Stratospheric Ozone & Cl• Catalytic Cycle",
      "axes": "核心模块布局：Catalytic Cl Cycle (Stratosphere) ★ ｜ Harm from Increased UV-B Radiation ｜ Infrared Heat (Troposphere)!",
      "steps": [
        "1. 先定位大气层高度：平流层 O₃ 为“好臭氧”（阻挡 UV-B/UV-C），对流层 O₃ 为光化学烟雾次级污染物（“坏臭氧”）。",
        "2. 追踪 CFCs 上升至平流层受 UV 光解释放 Cl•，注意 Cl• 经 ClO 中间体后重新再生。",
        "3. 结合南极春季（9–10 月）冰晶融化与日照回归，解释臭氧柱（DU）季节性谷值及地表 UV-B 增加后果。"
      ],
      "caption": "高频考法：APES 极爱将“平流层臭氧损耗（增加 UV-B → 皮肤癌/白内障）”与“温室效应/全球变暖（吸收红外 IR）”混作干扰项——二者机制截然不同！"
    },
    "apply": "审题先锁定大气层位（平流层 vs. 对流层），再分清“催化机理（Cl•再生）— 季节放大（南极春季冰晶融化）— 健康生态后果（UV-B → 皮肤癌/白内障/浮游植物）”。",
    "applySteps": [
      "步骤 1（层位定性）：看到 stratospheric ozone、UV-B/UV-C、CFCs、Dobson Units 立即锁定 Topic 9.1；若出现 NOₓ + VOCs + sunlight 在近地面生成 O₃，则属于 Unit 7 光化学烟雾（对流层臭氧），切勿混淆。",
      "步骤 2（机制写出催化本质）：在 FRQ 2 解释为何少量 CFCs 就能造成严重臭氧损耗，必须写明 UV 打破 CFC 释放氯自由基（Cl•），且 Cl• 作为催化剂在反应后被重新生成（regenerated），可反复破坏大量 O₃ 分子。",
      "步骤 3（区分人为与自然因素）：CED 明确要求同时掌握人为因素（CFCs 等卤代烃）和自然因素（南极春季大气冰晶/极地平流层云融化与日照回归触发活性氯集中释放）。",
      "步骤 4（规避阅卷模糊失分）：FRQ 回答臭氧损耗对人类或生态的影响时，严禁只写“causes health problems”或“harms ecosystems”；必须精准写出“increased UV radiation reaching Earth's surface causes skin cancer and cataracts in humans”或“reduces marine phytoplankton primary productivity due to DNA damage”。"
    ]
  },
  "environmental-science:9.2": {
    "rule": "Replacing CFCs with chlorine-free HFCs under the Montreal Protocol halts stratospheric ozone destruction (ODP = 0), but creates a climate trade-off because many HFCs have high GWP and must be phased down toward low-GWP refrigerants（《蒙特利尔议定书》用无氯 HFCs 替代 CFCs 成功阻止了臭氧继续损耗，但高 GWP 的 HFCs 加剧气候变暖，因此需进一步转向低 GWP 替代品）。",
    "formulas": [
      {
        "label": "制冷剂代际演进权衡矩阵 · Refrigerant Substitution Trade-off Matrix",
        "expr": "CFCs (High ODP, High GWP) -> HCFCs (Low ODP, High GWP) -> HFCs (0 ODP, High GWP) -> HFOs / Natural (0 ODP, Very Low GWP)",
        "latex": [
          "\\text{CFCs } (\\mathrm{ODP} \\approx 1.0,\\; \\mathrm{GWP} \\approx 10{,}900) \\;\\xrightarrow{\\text{Montreal Protocol}}\\;",
          "\\text{HFCs } (\\mathrm{ODP} = 0,\\; \\mathrm{GWP} \\approx 1{,}300\\text{--}14{,}800) \\;\\xrightarrow{\\text{Kigali Amendment}}\\;",
          "\\text{HFOs / Natural Refrigerants } (\\mathrm{ODP} = 0,\\; \\mathrm{GWP} < 10)"
        ],
        "note": "化学结构决定功能：去氯（Cl）使 ODP 归零；而引入不饱和双键（HFOs）或改用自然制冷剂（如丙烷、氨、CO₂）则缩短大气寿命，从而大幅降低 GWP。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 无氯替代阻断平流层催化循环（Chlorine Removal → ODP = 0）",
        "detail": "臭氧催化破坏的关键在于平流层释放的 Cl• 或 Br• 自由基。HFCs 分子仅含 H、F、C 三种元素而完全不含 Cl 或 Br，且 C–F 键键能极强不会生成氟自由基破坏臭氧，因此彻底切断臭氧催化损耗链条。"
      },
      {
        "title": "2. HFCs 的“环保替代悖论”（Unintended Climate Trade-off）",
        "detail": "尽管 HFCs 拯救了臭氧层，但许多 HFCs（如 HFC-134a 的 100 年 GWP ≈ 1,300–1,430）在红外大气窗口区具有极强的长波辐射吸收能力，导致原本解决臭氧问题的技术方案意外加剧了全球气候变暖（APES Skill 7.C 经典考点）。"
      },
      {
        "title": "3. 臭氧恢复的长期滞后性与存量设备管控（Legacy CFC Persistence）",
        "detail": "《蒙特利尔议定书》于 1987 年签署、1989 年生效后，全球 CFCs 新产量断崖式下降，但大气氯浓度到 2000 年前后才见顶并缓慢回落。原因在于：① 既有 CFCs 大气寿命长达 50–100 年；② 老旧冰箱、空调和泡沫保温材料中仍封存大量存量 CFCs，必须在报废时专业回收销毁而非直接排空。"
      }
    ],
    "diagram": {
      "type": "apes-montreal-protocol",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "蒙特利尔议定书治理路径与 CFC→HFC 权衡对比 · Montreal Protocol & Substitute Trade-offs",
      "axes": "左图：1980–2065 年平流层有效等价氯（EESC）与南极臭氧恢复趋势；右图：CFCs / HCFCs / HFCs / HFOs 的 ODP 与 GWP 双指标对比",
      "steps": [
        "1. 检查分子是否含氯/溴（Cl/Br）：CFCs 与 HCFCs 含氯（ODP > 0），HFCs 与 HFOs 无氯（ODP = 0）。",
        "2. 评估气候副作用（GWP）：对比 HFCs 的高 GWP 与低 GWP 替代品（如 HFO-1234yf、CO₂、氨），识别“治臭氧却增变暖”的权衡。",
        "3. 读时间曲线时，用 CFCs 长大气滞留时间（50–100 年）解释为何禁令生效后仍需数十年才能完全恢复至 1980 年水平。"
      ],
      "caption": "核心区分：《蒙特利尔议定书》（1987）主攻 CFCs 与平流层臭氧保护；《京都议定书》（1997）主攻 CO₂ 等温室气体减排。考试切勿张冠李戴！"
    },
    "apply": "面对臭氧治理与替代方案类试题，按“锁定法案（Montreal Protocol）→ 验元素判 ODP → 查 GWP 判气候权衡 → 审滞留期判恢复速度”四步作答。",
    "applySteps": [
      "步骤 1（必考法案精准匹配）：题干提及国际条约淘汰 CFCs/ODS 或臭氧层修复，直接锁定 Montreal Protocol (1987)；若题目追问进一步削减高 GWP 的 HFCs，可补充 Kigali Amendment。",
      "步骤 2（FRQ 2 提出解决方案与权衡分析）：描述如何替代 CFCs 时，写出“replace CFCs with hydrofluorocarbons (HFCs) or low-GWP alternatives (HFOs/natural refrigerants) that contain no chlorine”；若题目要求指出 HFCs 的 disadvantage/unintended consequence，必答“HFCs are potent greenhouse gases with high GWP that contribute to global climate change”。",
      "步骤 3（数据表综合决策）：面对含 ODP、GWP、大气寿命的制冷剂对比表，优先选择同时满足 ODP = 0 且 GWP 最低、寿命最短的化学品（如 HFO-1234yf 或自然制冷剂），并结合成本或易燃性权衡分析。",
      "步骤 4（工程与政策实操）：除了源头停产，老旧制冷设备的规范回收（refrigerant recovery and safe destruction）也是减少存量 CFCs 泄漏的关键可落地举措。"
    ]
  },
  "environmental-science:9.3": {
    "rule": "Shortwave solar energy warms Earth's surface and greenhouse gases absorb outgoing longwave IR; with CO₂ set at GWP = 1, potency ranks CFCs > N₂O > CH₄ > CO₂, while water vapor has too short a residence time to directly drive climate change（短波入射暖地表、温室气体截留长波红外；增温潜势排序为 CFCs > N₂O > CH₄ > CO₂，水蒸气因滞留期极短而不直接主导气候变化）。",
    "formulas": [
      {
        "label": "温室气体增温潜势排序与 CO₂ 当量计算 · GWP Ranking & CO₂e Conversion",
        "expr": "GWP Ranking: CFCs (>4,750–10,900) > N2O (~265–300) > CH4 (~25–28) > CO2 (1) ; Total CO2e = Sum(Mass_i × GWP_i)",
        "latex": [
          "\\text{GWP}_{100}:\\; \\mathrm{CFCs}\\;(4{,}750\\text{--}10{,}900) ;>; \\mathrm{N}_2\\mathrm{O}\\;(\\approx 265\\text{--}298)",
          "\\;>\\; \\mathrm{CH}_4\\;(\\approx 25\\text{--}28) ;>; \\mathrm{CO}_2\\;(1,\\text{ baseline})",
          "\\text{Total } \\mathrm{CO}_2\\mathrm{e} = \\sum_{i} \\left(\\text{Mass}_{i} \\times \\mathrm{GWP}_{i}\\right)"
        ],
        "note": "计算 CO₂e 时，务必使用题干或数据表给定的 GWP 数值，并在 FRQ 3 中完整写出每一种气体的乘法列式与单位（metric tons CO₂e）。注意：尽管 CO₂ 的 GWP 最小（为 1），但其排放总量最大且寿命长，仍是人为全球变暖的首要贡献者。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 短波透射与长波红外重辐射机制（Shortwave In, Longwave IR Trapped）",
        "detail": "太阳表面高温发射短波辐射（可见光与部分紫外线），大部分可顺利穿过大气层加热陆地与海洋；受热后的地球表面向外发射低能长波红外辐射（IR）。CO₂、CH₄、N₂O 等三原子及以上分子具有不对称振动偶极矩，能强烈吸收 outgoing IR 并向各个方向（包括返回地表）重新辐射，从而减缓热量散失、维持宜居温度。"
      },
      {
        "title": "2. 水蒸气短滞留期与气候正反馈角色（Short Residence Time vs. Feedback）",
        "detail": "人类冷却塔或灌溉排放的水蒸气约在 9–10 天内即因饱和凝结形成降水回到地表，大气水汽容量受气温（克劳修斯-克拉佩龙关系）严格控制。因此水蒸气不会像 CO₂ 那样在大气中跨世纪累积，而是作为“被动放大器”——当长寿命温室气体升高气温后，更暖的空气容纳更多水蒸气，进一步放大增温。"
      },
      {
        "title": "3. 分子吸热效能、寿命与总量区分（GWP vs. Total Radiative Forcing）",
        "detail": "GWP 取决于两大物理因素：① 气体分子吸收红外辐射的效率；② 气体在大气中的滞留寿命。CFCs 与 N₂O 的单分子吸热能力极强且寿命长达百年以上，故 GWP 远超 CO₂；但全球每年人类排放数百亿吨 CO₂，因此 CO₂ 仍占据人为辐射强迫（radiative forcing）的最大总份额。"
      }
    ],
    "diagram": {
      "type": "apes-greenhouse-effect",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "自然温室效应能量收支与主要温室气体机制 · Natural Greenhouse Effect Energy Budget",
      "axes": "左向箭束：入射短波太阳辐射（可见光/UV）与反射（反照率）；右向箭束：地表发射长波红外（IR）与温室气体向地表重辐射",
      "steps": [
        "1. 确认能量波长转换：入射太阳光为短波（shortwave），地表向外散热为长波红外（longwave infrared / IR）。",
        "2. 识别哪些气体吸收 IR（CO₂、CH₄、H₂O、N₂O、CFCs），排除大气主成分 N₂（78%）与 O₂（21%）（双原子对称分子几乎不吸收 IR）。",
        "3. 结合 GWP 基准（CO₂ = 1）比较单位质量增温效力（CFCs > N₂O > CH₄ > CO₂）与水蒸气短滞留期。"
      ],
      "caption": "核心辨析：自然温室效应并非“坏事”——没有它地球平均气温约 −18 °C 无法孕育液态水与生命；真正导致气候危机的是人类活动引发的“增强型温室效应（enhanced greenhouse effect）”。"
    },
    "apply": "先区分辐射波长（短波进、红外截留），再用“滞留期”解释水蒸气，最后用“GWP × 排放质量”完成 CO₂e 定量比较。",
    "applySteps": [
      "步骤 1（辐射机理防错）：描述温室效应时必须写明“greenhouse gases absorb and re-emit outgoing infrared (IR) radiation emitted by Earth's warmed surface”，切勿写成“trapping incoming UV light”或“heat bouncing off the ozone layer”。",
      "步骤 2（识别非温室气体）：大气占比最高的 N₂（78%）、O₂（21%）与 Ar（~0.9%）均不是温室气体；在多选题中一眼排除。",
      "步骤 3（GWP 排序与来源配对）：牢记 CED 排序 CFCs > N₂O > CH₄ > CO₂；遇到“synthetic nitrogen fertilizer”配对 N₂O，遇到“livestock enteric fermentation / anaerobic landfills / rice paddies”配对 CH₄。",
      "步骤 4（FRQ 3 CO₂e 数学步骤）：将每种气体的质量乘以其对应 GWP 后求和，清晰写出 dimensional analysis（如 metric tons CH₄ × 28 metric tons CO₂e / metric ton CH₄）以拿满 setup + answer 双分。"
    ]
  },
  "environmental-science:9.4": {
    "rule": "Rising atmospheric GHGs elevate sea levels via BOTH melting land ice sheets and ocean thermal expansion, while expanding tropical disease vectors poleward and displacing coastal populations（温室气体激增通过“陆地冰盖融化 + 海水热膨胀”双重机制推高海平面，并驱使热带病媒向极地扩张及沿海人口迁移）。",
    "formulas": [
      {
        "label": "大气 CO₂ 浓度增长百分比 · Percent Change in Atmospheric CO₂",
        "expr": "% Change = ((Final - Initial) / Initial) × 100%",
        "latex": [
          "\\%\\text{ Increase} = \\frac{\\mathrm{CO}_{2,\\text{final}} - \\mathrm{CO}_{2,\\text{initial}}}{\\mathrm{CO}_{2,\\text{initial}}} \\times 100\\%",
          "\\text{Mauna Loa (1960}\\rightarrow\\text{2024): } \\frac{420 - 315}{315} \\times 100\\% = \\frac{105}{315} \\times 100\\% \\approx 33.3\\%",
          "\\text{Pre-industrial (280 ppm}\\rightarrow\\text{420 ppm): } \\frac{420 - 280}{280} \\times 100\\% = 50.0\\%"
        ],
        "note": "FRQ 3 阅卷黄金法则：分母永远是初始值（Initial / Old），绝不能误用终值（Final）！同时务必保留完整列式与“%”单位。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 基林曲线双尺度成因（Long-Term Anthropogenic Trend + Seasonal Biospheric Sawtooth）",
        "detail": "莫纳罗亚 CO₂ 曲线由两条信号叠加：① 数十年单调抬升的主趋势源于化石燃料燃烧（释放地质碳库）和大规模毁林；② 每年约 5–7 ppm 的规则锯齿波动源于北半球陆地面积与温带/寒带森林远多于南半球——北半球春夏季（5–9 月）植物净光合吸收 CO₂ 大于呼吸导致曲线下探，秋冬季落叶休眠与分解呼吸占主导导致曲线回升。"
      },
      {
        "title": "2. 海平面上升的双引擎机制（Thermal Expansion + Land Ice Sheet Melt）",
        "detail": "随着温室气体截留热量，海洋吸收超过 90% 的额外热能，引发海水热膨胀（thermal expansion）；与此同时，格陵兰与南极等陆基冰盖及高山冰川加速消融向海洋输入液态水。两大机制叠加造成全球海平面上升、低洼沿海淹没、湿地盐碱化与地下水咸水入侵（saltwater intrusion）。"
      },
      {
        "title": "3. 病媒扩散与人口迁移级联效应（Warming → Vector Expansion & Human Displacement）",
        "detail": "变温动物媒介（如按蚊、伊蚊）的发育周期、越冬存活率和病原体复制速率对低温高度敏感。全球变暖使冬季霜冻线向两极退缩，令热带虫媒传染病进入原本温和的中高纬度地区；加之海平面上升与农田干旱，迫使人口向内陆或高纬度迁移，重塑人类与野生生物的种群动态。"
      }
    ],
    "diagram": {
      "type": "apes-ghg-gwp",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "温室气体浓度攀升、GWP 对比与气候威胁链 · Rising GHGs, GWP & Climate Threats",
      "axes": "左图：1960–2024 年莫纳罗亚大气 CO₂（ppm）锯齿攀升趋势；右图：CO₂/CH₄/N₂O/CFCs 增温贡献与海平面/病媒扩散级联",
      "steps": [
        "1. 读基林曲线先拆分“长期斜率”（化石燃料 + 毁林）与“年度波谷”（北半球夏季光合作用吸收 CO₂）。",
        "2. 算增长率套用 (New − Old) / Old × 100%，核对分母确为较早年份的初始 ppm。",
        "3. 识别健康与环境后果时，同步勾选“陆地冰融化 + 热膨胀致海面上升”和“病媒向极地扩散”。"
      ],
      "caption": "高频考法：基林曲线（Keeling Curve）在 APES 选择题与 FRQ 几乎隔年必考，务必能同时解释其总体上升与每年 5–9 月下降的原因！"
    },
    "apply": "先用图/数定位温室气体增幅，再紧扣“陆地冰融化 + 热膨胀”“病媒极向扩散”“京都议定书减排”精准踩点。",
    "applySteps": [
      "步骤 1（图表双向解读）：遇到莫纳罗亚 CO₂ 曲线，任何问“seasonal fluctuations / oscillations”的题，必选 Northern Hemisphere summer photosynthesis；问“long-term upward trend”，必选 fossil fuel combustion & deforestation。",
      "步骤 2（严防海平面陷阱）：问及海平面上升两大原因时，必须同时提及 thermal expansion of seawater 与 melting of land-based glaciers/ice sheets；若选项写“melting of floating sea ice directly raises sea level”，立即排错！",
      "步骤 3（FRQ 3 百分比计算规范）：先写公式 % change = (Final − Initial) / Initial × 100%，代入带单位数值（如 ppm），最后按有效数字给出清晰结果。",
      "步骤 4（政策法案匹配）：减排 CO₂、CH₄、N₂O 等温室气体的核心国际协定选 Kyoto Protocol (1997)（以及延伸背景 Paris Agreement），切勿误选仅针对臭氧层 CFCs 的 Montreal Protocol。"
    ]
  },
  "environmental-science:9.5": {
    "rule": "Polar regions warm fastest because melting high-albedo snow/ice exposes low-albedo dark surfaces and thawing permafrost releases CH₄—two positive feedback loops that compound shifts in sea level, photic zones, Hadley cells, and thermohaline circulation（极地因“高反照率冰雪消融露深色下垫面”与“冻土解冻释放 CH₄”双重正反馈加速变暖，进而级联扰动海平面、透光层、大气环流与大洋温盐环流）。",
    "formulas": [
      {
        "label": "地表反照率与正反馈放大链 · Surface Albedo & Positive Feedback Loops",
        "expr": "Albedo (alpha) = Reflected Solar Radiation / Incoming Solar Radiation (Fresh Snow ~0.85 > Open Ocean ~0.06)",
        "latex": [
          "\\alpha = \\frac{\\text{Reflected Solar Radiation}}{\\text{Incoming Solar Radiation}} \\quad (\\alpha_{\\text{snow/ice}} \\approx 0.80\\text{--}0.90 \\;\\gg\\; \\alpha_{\\text{ocean}} \\approx 0.06)",
          "T \\uparrow \\;\\rightarrow\\; \\text{Ice/Snow} \\downarrow \\;\\rightarrow\\; \\alpha \\downarrow \\;\\rightarrow\\; \\text{Absorbed Solar Energy} \\uparrow \\;\\rightarrow\\; T \\uparrow\\uparrow",
          "T \\uparrow \\;\\rightarrow\\; \\text{Permafrost Thaw} \\uparrow \\;\\rightarrow\\; \\text{Anaerobic } \\mathrm{CH}_4\\text{ Release} \\uparrow \\;\\rightarrow\\; T \\uparrow\\uparrow"
        ],
        "note": "正反馈（positive feedback）在环境科学中不代表“好结果”，而指“输出强化原始变化方向（destabilizing / amplifying）”；APES 阅卷要求写出完整因果链，切勿跳过“albedo decreases → more solar radiation absorbed”。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 冰芯古气候记录揭示 CO₂ 与温度耦合（Ice Cores → Historic Climate Shifts）",
        "detail": "地球在地质历史中历经多次冰期（glacial）与间冰期（interglacial）交替。南极沃斯托克与穹顶 C 冰芯显示过去 80 万年间大气 CO₂ 一直在 180–300 ppm 间随温度同步涨落，而当前 420 ppm 已远超 80 万年自然波动上限且上升速率空前。"
      },
      {
        "title": "2. 极地放大效应：反照率与冻土双重正反馈（Polar Amplification）",
        "detail": "北极变暖速率约为全球平均值的 2–4 倍。一方面，明亮积雪和海冰（反照率 ~0.85）融化后暴露出深色海水或苔原土壤（反照率 ~0.06–0.15），吸热暴增；另一方面，永久冻土解冻激活微生物厌氧分解，释放大量 CH₄ 与 CO₂，双重正反馈叠加并摧毁北极熊、环斑海豹等冰依赖物种的捕猎与繁育平台。"
      },
      {
        "title": "3. 海洋垂直光带与大洋环流重组（Photic Zone & Thermohaline Disruption）",
        "detail": "海平面上升对海洋生态兼具正负效应：新淹没的浅滩大陆架为鱼类和无脊椎动物拓展新栖息地；但原位于透光层下限的造礁珊瑚与海草床会因水深增加、阳光不足而衰亡。同时，格陵兰冰盖融水涌入北大西洋稀释表层海水盐度、降低密度，削弱深层水下沉动力，威胁大西洋经向翻转环流（AMOC）向欧洲输送热量的能力。"
      },
      {
        "title": "4. 大气环流与土壤活力变化（Hadley Cells, Jet Stream & Soil Viability）",
        "detail": "极地快速变暖缩小了赤道与极地的温差，导致中纬度高空急流（jet stream）减弱且南北摆动加剧，使极端热浪、寒潮与洪涝在同一地区停滞更久；哈德莱环流向极地拓展则扩大副热带干旱带，配合高温蒸发加剧土壤水分流失与有机质分解，降低农业土壤适宜性（soil viability）。"
      }
    ],
    "diagram": {
      "type": "apes-global-climate-change",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "极地冰面反照率正反馈与海-气环流扰动 · Ice-Albedo Feedback & Circulation Shifts",
      "axes": "左图：冰面反照率（α ≈ 0.85 → 0.06）与冻土 CH₄ 闭环正反馈；右图：海平面上升透光层效应与北大西洋淡水削弱温盐环流",
      "steps": [
        "1. 判反馈类型：若终末结果进一步放大初始升温（冰融→反照率降→更吸热→更暖），必为 positive feedback loop。",
        "2. 析海洋双重影响：紧记大陆架新浅海生境（+）与深处群落落出 photic zone（−）。",
        "3. 析温盐环流：融冰淡水 → 盐度下降（salinity ↓）→ 密度下降（density ↓）→ 海水不易下沉 → 环流减缓。"
      ],
      "caption": "高频考法：APES 常在实验数据题（Skill 5.D）中给出不同下垫面反照率或海冰面积曲线，考查学生如何用正反馈机制验证“极地升温快于赤道”的假设。"
    },
    "apply": "拆解气候变化综合题时，依次套用“正反馈因果链（反照率/冻土）”“海洋双面影响（大陆架 vs. 透光层）”“盐度—密度—温盐环流”三大模板。",
    "applySteps": [
      "步骤 1（正反馈满分表达）：写冰面反照率正反馈必须包含全部四环：① warming melts high-albedo ice/snow → ② darker, low-albedo ocean/land is exposed → ③ surface absorbs more solar radiation (reflects less) → ④ regional temperatures rise further, melting more ice。",
      "步骤 2（严防正负反馈术语误读）：positive feedback = amplifying（自我强化，往往加剧气候失稳），negative feedback = stabilizing（自我抑制回归稳态）。绝不能把 positive 理解为“好影响”！",
      "步骤 3（Skill 5.D 实验数据验证假设）：评估表/图数据是否支持给定假设时，必须直接引用数据变化趋势与具体数值（如反照率从 0.82 降至 0.07 或 1980–2020 年海冰缩减幅度），再连接到物理机制。",
      "步骤 4（温盐环流因果关键词）：解释融冰为何减缓北大西洋洋流时，务必写出“freshwater input lowers surface water salinity and density, reducing downwelling/sinking of North Atlantic Deep Water”。"
    ]
  },
  "environmental-science:9.6": {
    "rule": "Ocean warming driven by excess GHGs reduces dissolved oxygen while raising marine metabolic demand, and triggers coral bleaching when thermal stress causes coral polyps to expel their symbiotic zooxanthellae algae（温室气体驱动的海洋变暖降低海水溶解氧并抬升生物代谢耗氧，同时热胁迫促使珊瑚虫排出共生虫黄藻引发珊瑚白化）。",
    "formulas": [
      {
        "label": "海洋变暖双重胁迫机制 · Ocean Warming Dual Stress Pathways",
        "expr": "GHGs ↑ -> Sea Temp ↑ -> (1) Corals expel zooxanthellae -> Bleaching -> Starvation/Death ; (2) DO Solubility ↓ & Ectotherm Metabolism ↑ -> Habitat Loss / Poleward Migration",
        "latex": [
          "\\text{GHGs} \\uparrow \\;\\rightarrow\\; T_{\\text{ocean}} \\uparrow \\;\\rightarrow\\; \\text{Expulsion of Zooxanthellae}",
          "\\implies \\text{Coral Bleaching (White } \\mathrm{CaCO}_3\\text{)} \\;\\rightarrow\\; \\text{Recovery or Death}",
          "T_{\\text{ocean}} \\uparrow \\;\\Rightarrow\\; \\mathrm{DO}_{\\text{solubility}} \\downarrow \\;\\land\\; \\text{Metabolic } \\mathrm{O}_2\\text{ Demand} \\uparrow",
          "\\implies \\text{Poleward Range Shift or Mortality}"
        ],
        "note": "APES 核心区分：珊瑚白化（coral bleaching）主要是水温升高（Topic 9.6 Ocean Warming）导致排出虫黄藻；珊瑚骨骼难以钙化/溶解主要是大气 CO₂ 溶于水使 pH 下降（Topic 9.7 Ocean Acidification）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 珊瑚虫–虫黄藻互利共生瓦解（Thermal Stress → Bleaching）",
        "detail": "健康热带珊瑚礁中，虫黄藻为珊瑚虫提供高达 90% 的有机能量。当海洋热浪使水温比夏季正常极值高出仅 1–2 °C 并持续数周时，虫黄藻光合系统产生有毒活性氧自由基（ROS），珊瑚虫被迫将其排出体外。失去带色素的藻类后，透明的珊瑚虫组织显露出下方白色的 CaCO₃ 骨骼，即“白化”。若水温迅速回落，珊瑚可重新吸收藻类恢复；若热浪持久，珊瑚终因饥饿死亡并引发整个珊瑚礁生物群落崩溃。"
      },
      {
        "title": "2. 代谢耗氧上升与暖水缺氧的双重挤压（DO ↓ vs. Metabolic Demand ↑）",
        "detail": "气体溶解度随液体温度升高而降低，因此变暖的海水溶解氧（DO）含量下降，且海水表层升温加剧垂直热分层（stratification），阻碍富含氧气的表层水向深层混合。与此同时，鱼类和无脊椎动物多为变温动物，水温升高直接加速其代谢与耗氧需求，迫使冷水性鱼类（如大西洋鳕鱼、龙虾）向极地高纬或更深冷水域迁移。"
      },
      {
        "title": "3. 繁殖错配与温度依赖型性别偏斜（Reproductive Disruption）",
        "detail": "海温变化打破物种的繁殖节律：部分鱼类或贝类提前产卵，与春季浮游植物/浮游动物高峰脱节，导致幼体饥饿；此外，海龟巢穴沙温与海温升高导致孵化幼龟严重偏向雌性，威胁种群长期繁殖遗传平衡。"
      }
    ],
    "diagram": {
      "type": "apes-ocean-warming-coral",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "海洋变暖、珊瑚白化过程与溶解氧代谢胁迫 · Ocean Warming & Coral Bleaching",
      "axes": "左图：健康珊瑚（含虫黄藻）→ 热胁迫白化（排出藻类）→ 恢复或藻类覆盖死亡三阶段；右图：水温（°C）对海水溶解氧（mg/L）与鱼类代谢率的相反曲线",
      "steps": [
        "1. 确认白化直接诱因是海温异常升高（thermal stress），直接生物机制是珊瑚虫排出共生虫黄藻（expulsion of zooxanthellae）。",
        "2. 明确白化珊瑚“尚未立刻死亡”（some recover, some die），但因失去主要光合营养源且更易染病而死亡风险激增。",
        "3. 读温度—DO 曲线时牢记：水温升高导致 DO 下降，却同时推高变温生物的耗氧代谢率。"
      ],
      "caption": "高频考法：APES 极爱考查“白化（Topic 9.6 升温排藻）”与“钙化受阻（Topic 9.7 酸化缺 CO₃²⁻）”的区别，以及设计控温对比实验（FRQ 1）检验珊瑚白化。"
    },
    "apply": "先精准切割“海洋变暖（升温排藻、缺氧代谢）”与“海洋酸化（降 pH、损钙化）”，再在实验设计题中严控 pH、盐度和光照等无关变量。",
    "applySteps": [
      "步骤 1（白化答题金句）：解释 coral bleaching 必须同时点出两点：① cause = elevated ocean water temperature / ocean warming；② biological mechanism = coral polyps expel their symbiotic zooxanthellae algae, losing their primary food/energy source and turning white。",
      "步骤 2（生理胁迫因果链）：看到水温升高问鱼类或底栖生物响应，紧扣“warmer water holds less dissolved oxygen (DO) while increasing ectothermic metabolic demand → habitat loss / poleward migration”。",
      "步骤 3（FRQ 1 控温实验设计要点）：若设计验证海洋变暖引发珊瑚白化的实验室实验，自变量（IV）= 海水温度梯度（如 26 °C 对照组 vs. 29 °C、31 °C 处理组）；因变量（DV）= 珊瑚白化面积百分比或单位面积虫黄藻密度；必须保持恒定的关键变量 = 海水 pH（排除酸化干扰！）、盐度、光照强度与珊瑚物种。",
      "步骤 4（避免常见失分）：绝不要写“coral bleaching means the coral is bleached by chlorine pollution”或“bleached corals are always immediately dead”——CED 明确指出“Some corals recover and some die”。"
    ]
  },
  "environmental-science:9.7": {
    "rule": "Excess atmospheric CO₂ dissolves in seawater to form H₂CO₃, raising [H⁺] on a 10× logarithmic pH scale and binding free CO₃²⁻ ions—impairing CaCO₃ shell and skeleton formation in corals and shellfish（大气过量 CO₂ 溶入海水生成碳酸释放 H⁺，按 10 倍对数标尺降低 pH 并消耗游离 CO₃²⁻，严重阻碍珊瑚与贝类合成 CaCO₃ 骨骼和外壳）。",
    "formulas": [
      {
        "label": "海洋酸化三步化学平衡方程 · Ocean Acidification Chemical Equations",
        "expr": "CO2 + H2O <-> H2CO3 ; H2CO3 <-> H+ + HCO3- ; H+ + CO3^2- <-> HCO3- (less CO3^2- for Ca2+ + CO3^2- -> CaCO3)",
        "latex": [
          "\\mathrm{CO}_2\\text{(aq)} + \\mathrm{H}_2\\mathrm{O} \\rightleftharpoons \\mathrm{H}_2\\mathrm{CO}_3 \\rightleftharpoons \\mathrm{H}^+ + \\mathrm{HCO}_3^-",
          "\\mathrm{H}^+ + \\mathrm{CO}_3^{2-} \\rightleftharpoons \\mathrm{HCO}_3^- \\quad \\Rightarrow \\quad [\\mathrm{CO}_3^{2-}] \\downarrow \\;\\Rightarrow\\; \\mathrm{CaCO}_3\\text{ calcification} \\downarrow"
        ],
        "note": "FRQ 满分关键：务必同时写出两步机制——① CO₂ + H₂O → H₂CO₃ 释放 H⁺ 降低 pH；② 过量 H⁺ 结合游离 CO₃²⁻ 形成 HCO₃⁻，减少珊瑚与贝类合成 CaCO₃ 骨骼所需的碳酸根。"
      },
      {
        "label": "pH 对数标尺与氢离子倍数换算 · Logarithmic pH 10× Scale",
        "expr": "pH = -log10[H+] ; [H+]_2 / [H+]_1 = 10^(pH_1 - pH_2)",
        "latex": [
          "\\mathrm{pH} = -\\log_{10}[\\mathrm{H}^+] \\quad ; \\quad \\frac{[\\mathrm{H}^+]_2}{[\\mathrm{H}^+]_1} = 10^{\\mathrm{pH}_1 - \\mathrm{pH}_2}",
          "\\Delta\\mathrm{pH} = -1.0 \\;\\Rightarrow\\; 10^{1.0} = 10\\times [\\mathrm{H}^+]",
          "\\mathrm{pH}\\; 8.2 \\rightarrow 8.1:\\; 10^{0.1} \\approx 1.26 \\;(+26\\%\\text{ to }30\\%\\;[\\mathrm{H}^+])"
        ],
        "note": "pH 越低酸性越强（[H⁺] 越大）！计算倍数时用高 pH 减低 pH 作为 10 的指数：下降 1 单位 = 10×，下降 2 单位 = 100×，下降 0.3 单位 ≈ 2×。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 人为 CO₂ 排放与海洋碳汇吸收（Anthropogenic CO₂ → Oceanic Uptake）",
        "detail": "燃烧化石燃料（煤、石油、天然气）、机动车尾气排放以及毁林（削弱陆地光合碳汇并释放生物质碳）共同推高大气 CO₂ 分压。根据亨利定律，大气 CO₂ 浓度越高，越多的 CO₂ 净溶解进入表层海水，启动酸化反应。"
      },
      {
        "title": "2. 氢离子抢夺碳酸根阻碍钙化（H⁺ Consumes CO₃²⁻ → Weakened CaCO₃ Shells）",
        "detail": "海水中约 90% 的无机碳以碳酸氢根形式存在，但珊瑚和双壳贝类形成碳酸钙骨骼（Ca²⁺ + CO₃²⁻ → CaCO₃）依赖的是游离碳酸根（CO₃²⁻）。碳酸解离出的额外 H⁺ 优先与 CO₃²⁻ 结合转化为 HCO₃⁻，令海水碳酸钙饱和度骤降：幼体贝壳难以钙化、成体珊瑚骨骼变脆甚至在强酸局部海域发生溶解。"
      },
      {
        "title": "3. 海洋食物网与经济渔业级联冲击（Pteropods & Shellfish Collapse）",
        "detail": "不仅是热带珊瑚礁受损，极地与温带海域的浮游软体动物（如翼足类 pteropods，海蝴蝶）是鲑鱼、鳕鱼与鲸类的重要饵料，其薄脆的文石（aragonite）外壳对酸化极为敏感；同时沿海牡蛎、蛤蜊养殖场在深层富 CO₂ 酸性冷水上涌（upwelling）时常爆发幼贝大规模死亡，重创水产经济。"
      }
    ],
    "diagram": {
      "type": "apes-ocean-acidification",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "海洋酸化化学平衡与钙化受损模型 · Ocean Acidification Chemistry & Calcification Loss",
      "axes": "左图：大气 CO₂ → H₂CO₃ → H⁺ + HCO₃⁻ 抢夺 CO₃²⁻ 化学反应链；右图：工业革命至今大气 CO₂ 上升与表层海水 pH（8.2 → 8.1）反向演变",
      "steps": [
        "1. 追踪化学箭线：大气 CO₂↑ → 溶水生成 H₂CO₃ → 释放 H⁺（pH↓）→ H⁺ 与 CO₃²⁻ 结合生成 HCO₃⁻。",
        "2. 锁定生物后果：CO₃²⁻ 浓度下降直接阻碍珊瑚、牡蛎、翼足类合成 CaCO₃ 外壳与骨骼。",
        "3. 遇到 pH 数值比较，立刻使用 10^(ΔpH) 对数法则，切忌当作线性加减！"
      ],
      "caption": "核心辨析：酸雨（Unit 7，由 SO₂ 与 NOₓ 引起，主要危害淡水湖泊与森林土壤）≠ 海洋酸化（Unit 9，由大气 CO₂ 引起，降低海水 pH 并消耗 CO₃²⁻）。"
    },
    "apply": "先写出三步 CO₂–H₂CO₃–CO₃²⁻ 化学链，再用 10^(ΔpH) 精准换算氢离子倍数，最后锁定“减排 CO₂”这一唯一治本方案。",
    "applySteps": [
      "步骤 1（精准化学表述）：FRQ 解释海洋酸化危害珊瑚时，切忌只写“acid burns the coral”；必须写明“excess atmospheric CO₂ dissolves in seawater to form carbonic acid (H₂CO₃), releasing H⁺ ions that lower pH and bind carbonate ions (CO₃²⁻), reducing the availability of CO₃²⁻ needed to form calcium carbonate (CaCO₃) shells/skeletons”。",
      "步骤 2（pH 对数计算防错）：核对 pH 是上升还是下降——pH 降低代表 [H⁺] 升高。套用倍数 = 10^(pH₁ − pH₂)，若 ΔpH = 1.0 则 [H⁺] 变为 10 倍，若 ΔpH = 2.0 则变为 100 倍。",
      "步骤 3（严格切割酸雨与海洋酸化）：考题若问如何从源头缓解 ocean acidification，必须选削减 CO₂ 的措施（可再生能源替代化石燃料、公共交通/电动车、植树造林与阻止毁林）；仅安装脱硫塔（scrubbers for SO₂）或催化转化器减 NOₓ 治的是酸雨与烟雾，无法解决 CO₂ 海洋酸化！",
      "步骤 4（辨析弱碱性语义）：海水当前 pH ≈ 8.1 仍大于 7（技术上仍属微碱性 slightly basic/alkaline），但“acidification”指 pH 向酸性方向持续降低的过程（[H⁺] 上升）。"
    ]
  },
  "environmental-science:9.8": {
    "rule": "Invasive species succeed because generalist, r-selected life histories and an absence of native predators allow them to outcompete native species; prevention is most cost-effective, whereas biocontrol risks secondary invasions（入侵物种凭借广适性、r-选择高繁殖力与缺乏天敌压倒本土物种；源头预防最具成本效益，而生物防治存在二次入侵风险）。",
    "formulas": [
      {
        "label": "入侵物种竞争优势与防控优先级框架 · Invasion Traits & Control Hierarchy",
        "expr": "Invasion Success = Generalist Niche + r-Selected High r + No Native Predators ; Control Priority: Prevention > Mechanical > Targeted Chemical > Screened Biocontrol",
        "latex": [
          "\\text{Invasive Success} = \\text{Generalist Niche} + r\\text{-Selected Reproduction } (r \\gg 0)",
          "+\\; \\text{Absence of Native Predators / Competitors}",
          "\\text{Priority: Prevention (Inspection / Ballast)} \\;>\\; \\text{Mechanical}",
          "\\;>\\; \\text{Targeted Chemical} \\;>\\; \\text{Screened Biocontrol}"
        ],
        "note": "判断控制方案（Skill 7.E/7.C）：任何尚未大规模定殖的场景，优先推荐“源头预防（prevention）”；一旦涉及生物防治，务必指出必须先做严格的宿主专一性测试以防攻击本土物种。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 人为跨区扩散与生态位抢占（Anthropogenic Vectors → Outcompeting Natives）",
        "detail": "全球贸易（船舶压舱水、木质包装箱）、异宠贸易遗弃（如佛罗里达大沼泽地缅甸蟒）及早期园艺/治沙引种（如葛藤 kudzu）打破了海洋与山脉等自然地理屏障。一旦少数个体在缺乏协同演化天敌的新环境立足，凭借广适性食性与 r-选择爆发式繁殖，迅速抢占食物、光照、筑巢空间与水分，导致本土物种衰退甚至灭绝。"
      },
      {
        "title": "2. 四大防控手段的利弊权衡（Prevention, Mechanical, Chemical, Biological）",
        "detail": "① 源头预防（口岸检疫、压舱水远洋置换/UV 消毒、船体清洗 “Clean, Drain, Dry”）：最经济有效，无生态次生伤害；② 物理/机械清除（人工拔除、捕杀、电栅栏阻拦亚洲鲤鱼）：精准无化学残留，但劳动密集、一旦扩散极难根除；③ 化学防治（除草剂/杀虫剂）：见效快，但易伤及非目标本土生物、引发抗药性并污染水土；④ 生物防治（引入天敌）：长期成本低且具自我维持潜力，但若天敌缺乏严格食性专一性，极可能反噬本土物种（如 1935 年澳大利亚引进蔗蟾蜍治甘蔗甲虫反而毒杀大量本土捕食者）。"
      }
    ],
    "diagram": {
      "type": "apes-invasive-species",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "入侵物种生态特征与四类防控方案权衡 · Invasive Species Traits & Control Matrix",
      "axes": "左图：r-选择广适入侵种与 K-选择专一本土种的种群竞争演替曲线；右图：预防/物理/化学/生物防治成本与非目标生态风险矩阵",
      "steps": [
        "1. 审题识别物种生活史标签：generalist + r-selected + no natural predators = 典型入侵物种画像。",
        "2. 提出最佳治理方案（Skill 7.E）：优先考虑阻断入侵途径的源头预防（压舱水处理、边境检疫、禁售异宠）；已建立种群则结合物理清除或综合防治。",
        "3. 评估副作用（Skill 7.C）：化学药剂必提 non-target mortality & water runoff；生物防治必提 introduced predator becoming invasive。"
      ],
      "caption": "高频考法：记住“外来种 ≠ 入侵种”（如许多农作物和授粉蜜蜂是有益外来种），只有威胁本土物种或破坏生态平衡时才定性为 invasive species。"
    },
    "apply": "先用“广适 + r-选择 + 无天敌”解释入侵机理，再按“源头预防最优先、生物/化学必谈副作用”作答方案题。",
    "applySteps": [
      "步骤 1（精准定性特征）：描述入侵物种为何能排挤本土物种时，至少写出两个 CED 关键词：generalist（宽生态位/广食性）、r-selected（高繁殖率/早熟/多后代）以及 lack of natural predators/diseases in the introduced habitat。",
      "步骤 2（FRQ 2 提出可执行方案）：切忌只写“stop invasive species”或“pass a law”；必须具体说明机制，例如“require cargo vessels to perform open-ocean ballast water exchange or UV treatment before entering freshwater ports”或“implement boat inspection and washing stations at lake ramps”。",
      "步骤 3（批判评估生物与化学防治）：若题干提议引入捕食者做 biocontrol，立刻警惕“unintended consequence：the introduced predator may prey on native species and become invasive itself”；若提议喷洒广谱农药，则指出“harms non-target native species and contaminates waterways”。",
      "步骤 4（区分为益外来种）：记住 CED EIN-4.A.1——non-native species can sometimes be beneficial（如部分园艺/农业作物），仅当威胁本土物种时才称 invasive。"
    ]
  },
  "environmental-science:9.9": {
    "rule": "Specialist, K-selected, immobile, and heavily hunted species face the highest extinction risk under selective pressures; combating endangerment relies on criminalizing poaching, protecting habitats, and enforcing domestic (ESA) and international (CITES) laws（专一型、K-选择、难迁移及遭过度捕猎的物种在选择压力下最易濒危；拯救濒危物种须依靠严打偷猎、栖息地保护及 ESA 与 CITES 双轨立法）。",
    "formulas": [
      {
        "label": "濒危脆弱性评估与立法分工矩阵 · Extinction Vulnerability & Policy Framework",
        "expr": "High Extinction Risk = Specialist + K-Selected + Endemic/Limited Habitat + Low Mobility + High Poaching ; ESA = U.S. Habitat/Recovery | CITES = International Trade Ban",
        "latex": [
          "\\text{Extinction Risk} \\uparrow \\;\\Longleftarrow\\; \\text{Specialist Niche} + K\\text{-Selected Reproduction}",
          "+\\; \\text{Small / Isolated Range} + \\text{Low Dispersal} + \\text{Overexploitation}",
          "\\text{ESA (1973, U.S.)} \\rightarrow \\text{Protects Listed Species \\& Critical Habitat}",
          "\\text{CITES (1973, International)} \\rightarrow \\text{Bans Cross-Border Wildlife Trade}"
        ],
        "note": "高频速判：凡涉及跨国走私象牙、犀牛角、穿山甲、珍稀鹦鹉贸易，必选 CITES；凡涉及美国境内禁止开发破坏关键栖息地、制定物种恢复计划，必选 ESA！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 为何同等剧变下物种命运迥异？（Adapt vs. Move vs. Extinct）",
        "detail": "当气候变暖、栖息地萎缩或入侵物种到来时，种群仅有三条出路：① 原地适应（adapt）——依赖丰富遗传多样性与较短世代时间经自然选择演化抗性；② 迁移扩散（move）——如迁徙鸟类或广布哺乳动物向高纬/高海拔寻找新适宜生境；③ 若既缺乏遗传变异与繁殖速率（K-选择），又被高山、海洋或城市阻隔而无法迁移且食性单一（如仅吃特定桉树叶的考拉或特定竹类的大熊猫），则迅速滑向濒危与灭绝。"
      },
      {
        "title": "2. 选择压力重塑表型与行为（Selective Pressure Example: Tuskless Elephants）",
        "detail": "人为高强度偷猎本身即构成极端选择压力（selective pressure）。例如莫桑比克内战期间象牙偷猎猖獗，天生无象牙的雌性非洲象因不被偷猎者射杀而获得显著更高的存活与繁殖适合度，导致战后新生代无象牙雌象比例大幅飙升——生动体现了 EIN-4.B.3 中选择压力对物种性状的快速改变。"
      },
      {
        "title": "3. 保护濒危种群的“法制 + 生境 + 执法”三支柱（EIN-4.B.5）",
        "detail": "单一禁猎往往不足以挽救物种：必须同步推进① 偷猎入刑与加强保护区巡护执法（降低直接死亡率）；② 划定并修复关键栖息地（解决核心生境丧失）；③ 国内法（ESA）保护本土栖息地与禁止伤害，叠加国际条约（CITES）斩断跨国黑市利益链，并辅以人工繁育野化（captive breeding & reintroduction，如加州秃鹫与黑足雪貂）。"
      }
    ],
    "diagram": {
      "type": "apes-endangered-hippco",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "物种濒危脆弱性光谱与保护策略框架 · Species Vulnerability Spectrum & Conservation",
      "axes": "左图：高风险特征（狭食性/K-选择/特有生境/低迁移）vs. 低风险特征（广食性/r-选择/强适应与迁移）；右图：ESA（栖息地与恢复）与 CITES（国际贸易禁令）协同",
      "steps": [
        "1. 读物种特征对比表，逐项勾选“狭食性、窄生境、低繁殖力、低迁移力、遭盗猎”标签最集中的物种作为最濒危对象。",
        "2. 审选择压力题，确认该外部因子是否通过差异化存活/繁殖（differential fitness）改变了群体性状或行为。",
        "3. 审立法保护题，先看是“跨国贸易/走私（CITES）”还是“美国国内栖息地保护与禁止猎杀（ESA）”。"
      ],
      "caption": "高频考法：APES 极爱给出 4 种虚构或真实物种的生态特征表（食性、栖息地、产仔数、迁移能力），要求选出面对环境变化时灭绝风险最高或最低的物种。"
    },
    "apply": "紧扣“适应/迁移能力决定生死”“选择压力改适合度”“CITES 管跨国贸易、ESA 管国内生境”三大判题准则。",
    "applySteps": [
      "步骤 1（物种对比表秒杀法）：灭绝风险最高 = K-selected（产仔少、成熟晚）+ specialist（食性/栖息地专一）+ endemic（局限小范围/孤岛）+ low dispersal（不能飞/难迁移）；风险最低则相反（r-selected generalist + 强迁移能力）。",
      "步骤 2（FRQ 2 选择压力阐述）：回答 selective pressure 时，必须写出具体压力源如何改变存活率或繁殖成功率（fitness），例如“intense ivory poaching acts as a selective pressure that lowers the survival of tusked elephants while increasing the relative reproductive fitness of tuskless individuals”。",
      "步骤 3（Skill 7.D 用数据支持保护方案）：在基于偷猎或种群监测数据的题目中，引用具体前后变化趋势支持立法或执法对策（如 CITES 象牙禁贸令生效后非法贸易查获量或种群数量的转折点）。",
      "步骤 4（精准区分 ESA 与 CITES）：CITES 只约束跨国商业贸易（international trade），无权直接阻止某主权国家在境内砍伐本国森林；而美国 ESA 具有强约束力的国内关键栖息地保护与联邦项目审查权。"
    ]
  },
  "environmental-science:9.10": {
    "rule": "HIPPCO—led by habitat fragmentation—and economic domestication erode genetic and species diversity; mitigating biodiversity loss requires protected areas, habitat corridors (weighing gene flow against disease/invasive spread), sustainable land use, habitat restoration, and targeted environmental legislation（以栖息地破碎化为首的 HIPPCO 因子与经济驯化削弱生物多样性；保护须综合运用保护区、生态廊道、可持续用地、生境修复与精准环保立法，并权衡措施利弊）。",
    "formulas": [
      {
        "label": "HIPPCO 框架与岛屿生物地理学保护推论 · HIPPCO & Island Biogeography Conservation",
        "expr": "HIPPCO = Habitat loss + Invasives + Population growth + Pollution + Climate change + Overexploitation ; Large Connected Patches > Small Isolated Patches",
        "latex": [
          "\\text{HIPPCO} = \\mathbf{H}\\text{abitat loss} + \\mathbf{I}\\text{nvasives} + \\mathbf{P}\\text{opulation}",
          "+\\; \\mathbf{P}\\text{ollution} + \\mathbf{C}\\text{limate change} + \\mathbf{O}\\text{verexploitation}",
          "\\text{Fragmentation} \\uparrow \\;\\Rightarrow\\; \\frac{\\text{Edge Area}}{\\text{Interior Area}} \\uparrow \\;\\land\\; \\text{Gene Flow} \\downarrow",
          "\\xrightarrow{\\text{Habitat Corridor}} \\text{Gene Flow} \\uparrow \\;(\\text{trade-off: disease / invasives})"
        ],
        "note": "空间几何直观：将一块正方形大森林用十字道路切分为 4 块小斑块后，总边界周长翻倍、核心深林面积锐减，边缘物种受益而深林专一物种剧烈衰退。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 栖息地破碎化的边缘效应与物种尺度差异（EIN-4.C.2 & 4.C.3）",
        "detail": "公路、油气管道、农田扩张和商业伐木将大面积栖息地切割成“生境孤岛”。这引发三大后果：① 边缘比例暴增（edge effects），边缘区阳光更强、风速更大、湿度更低，更易招致外来杂草和巢寄生鸟类（如褐头牛鹂）；② 小斑块种群隔离引发近亲繁殖衰退（inbreeding depression）与遗传漂变；③ 尺度因物种而异——一条双车道公路对行动缓慢的两栖类或需大领地的美洲狮是致命屏障，但对高飞迁徙的鸣禽影响相对较小。"
      },
      {
        "title": "2. 经济驯化导致的遗传瓶颈（EIN-4.C.5）",
        "detail": "人类为最大化产蜜、产奶、产肉或农作物单产，对欧洲蜜蜂（Apis mellifera）、荷斯坦奶牛及单一玉米品种进行高强度定向选育与无性/近交繁育。虽然短期经济回报提高，却大幅抹平了物种内部遗传变异（genetic diversity ↓），导致单一寄生虫（如蜜蜂瓦螨 Varroa destructor）或新型疫病即可席卷全群，同时密集管理的驯化蜂群还可能与野生独居蜂竞争花蜜并传播病原。"
      },
      {
        "title": "3. 生态廊道与保护区的利弊权衡（EIN-4.C.6 & Skill 7.C）",
        "detail": "生态廊道（habitat corridors）与公路野生动物天桥能显著降低路杀、连接孤立种群、恢复基因流与季节性迁徙；但其劣势与潜在副作用（unintended consequences）同样是 APES 高频考点：建设与征地成本高，且狭长廊道本身边缘比例极高，可能充当外来入侵物种、捕食者、山火或传染病在斑块间加速蔓延的通道。自然保护区则需配合外围缓冲带（buffer zones）与社区可持续生计（如生态旅游、混农林业）方能长效运行。"
      },
      {
        "title": "4. APES 十大必考环保法案全景速查（Capstone Legislation Synthesis）",
        "detail": "① 生物与全球变化：ESA（美国濒危物种与关键栖息地）、CITES（濒危物种国际贸易禁令）、Montreal Protocol（淘汰 CFCs 护臭氧）、Kyoto Protocol（削减 CO₂ 等温室气体）；② 大气与水体：CAA（空气污染六大标准污染物）、CWA（地表水排污许可与湿地）、SDWA（公共饮用水安全标准）；③ 固危废与健康：RCRA（危废从摇篮到坟墓管控）、CERCLA/Superfund（废弃有毒场地清理追责）、Delaney Clause（禁止加工食品添加致癌物）。"
      }
    ],
    "diagram": {
      "type": "apes-conservation-laws",
      "badge": "APES CED 标准图解 · Visual Model",
      "title": "HIPPCO、栖息地破碎化修复与十大环保法案总览 · Biodiversity Protection & Core Laws",
      "axes": "左图：连续栖息地 → 道路破碎化（边缘效应↑）→ 生态廊道连通修复；右图：生物多样性与污染治理十大必考法案分类矩阵",
      "steps": [
        "1. 遇到生态破坏场景先套 HIPPCO 锁定首要驱动（尤其是道路/伐木/开垦 = Habitat fragmentation）。",
        "2. 评价保护区或生态廊道时，按 Skill 7.C 同时准备至少 1 个优势（基因流/降路杀）与 1 个劣势/副作用（传病/入侵种/造价）。",
        "3. 涉及驯化蜂群、单一作物或选育家畜，立即联想遗传多样性下降与抗病抗逆能力削弱。"
      ],
      "caption": "收官总复习要点：APES 考试几乎每年都会把“栖息地破碎化 + 生态廊道权衡 + ESA/CITES/Montreal/Kyoto 四大 Unit 9 相关法案”组合成综合选择题或 FRQ 2 大题！"
    },
    "apply": "紧扣“HIPPCO 归因 → 破碎化边缘与尺度效应 → 生态廊道正反权衡 → 十大法案精准对位”四步决胜 Unit 9 综合题。",
    "applySteps": [
      "步骤 1（HIPPCO 精准定位）：任何问“single greatest global threat to biodiversity”的题目，直选 Habitat destruction / fragmentation（HIPPCO 的 H）；若题干描述公路/输油管穿过森林，精准用词为 habitat fragmentation 与 edge effects。",
      "步骤 2（FRQ 2 权衡分析 Skill 7.C 满分公式）：评估生态廊道（habitat corridor）时——Advantage：connects isolated populations to increase gene flow/genetic diversity and reduce vehicle collisions；Disadvantage/Unintended Consequence：may facilitate the spread of invasive species, pathogens/diseases, or predators between patches, and requires high land/construction costs。",
      "步骤 3（驯化题得分点）：解释商业蜜蜂或单一奶牛品种对生物多样性的负面影响（EIN-4.C.5）时，必写“selective breeding for economic traits reduces genetic diversity, making populations more vulnerable to diseases, parasites, and environmental change”。",
      "步骤 4（十大必考法案防混速查）：考前最后复核——臭氧选 Montreal、温室选 Kyoto、跨国野贸选 CITES、美国濒危栖息地选 ESA、废弃毒地清理选 CERCLA/Superfund、在用危废追踪选 RCRA、饮用水选 SDWA、地表水选 CWA、空气选 CAA、食品致癌添加剂选 Delaney Clause。"
    ]
  }
};
