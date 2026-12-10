// Expanded CIE IGCSE Economics 0455 (2027–2029 Syllabus) study focus, LaTeX formulas, diagrams, and Paper 2 frameworks.
export const igcseExpandedLessonFocus = {
  "igcse:1.1": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 1 · Topic 1.1",
    "titleEn": "The nature of the basic economic problem",
    "titleZh": "基本经济问题的本质",
    "concept": "The basic economic problem arises because finite resources are insufficient to satisfy infinite human wants, creating permanent scarcity that forces all economic agents to make choices about resource allocation.",
    "conceptZh": "基本经济问题（The basic economic problem）源于有限资源（Finite resources）与无限欲望（Infinite wants）之间的永恒矛盾。由此产生的稀缺性（Scarcity）迫使消费者、劳动者、企业与政府必须做出选择，并决定“生产什么、如何生产、为谁生产”三大资源配置问题，同时也是区分经济物品与自由物品的根本标准。",
    "goal": "Explain scarcity as the mismatch between finite resources and infinite wants, apply the three resource allocation questions across economic agents, and distinguish economic goods from free goods（理解有限资源与无限欲望构成的稀缺性，将三大资源配置问题应用于四大经济主体，并准确区分经济物品与自由物品）。",
    "rule": "Finite resources combined with infinite wants create permanent scarcity, forcing every economic agent to answer what, how, and for whom to produce; any product requiring scarce resources is an economic good with a positive opportunity cost（有限资源与无限欲望造就永恒的稀缺性，迫使所有经济主体回答三大配置问题；凡耗费稀缺资源的产出均为有机会成本的经济物品）。",
    "formulas": [
      {
        "label": "稀缺性与基本经济问题核心式 (Scarcity Condition)",
        "expr": "Infinite Wants（无限欲望） > Finite Resources（有限资源） ⟹ Scarcity（稀缺性） ⟹ Choice（必须选择）",
        "latex": [
          "\\text{Infinite Wants} > \\text{Finite Resources} \\;\\Longrightarrow\\; \\text{Scarcity} \\;\\Longrightarrow\\; \\text{Choice}"
        ],
        "note": "因为人类欲望的扩张速度永远快于资源与技术增长，所以稀缺性在富国与穷国都无法被彻底消除。"
      },
      {
        "label": "三大资源配置决策问题 (Three Allocation Questions)",
        "expr": "1. What to produce（生产什么） ｜ 2. How to produce（如何生产） ｜ 3. Who to produce for（为谁生产）",
        "latex": [
          "1.\\; \\text{What to produce?} \\qquad 2.\\; \\text{How to produce?} \\qquad 3.\\; \\text{Who to produce for?}"
        ],
        "note": "What 关乎产品组合（如消费品与资本品）；How 关乎劳动密集型还是资本密集型技术；Who 关乎收入分配与谁获得产品。"
      },
      {
        "label": "经济物品 vs 自由物品判别准则 (Economic vs Free Goods)",
        "expr": "Economic Good: Resources Used > 0 ⟹ OC > 0 ｜ Free Good: Resources Used = 0 ⟹ OC = 0",
        "latex": [
          "\\text{Economic Good:} \\quad \\text{Scarce Resources Used} > 0 \\;\\Longrightarrow\\; \\text{Opportunity Cost} > 0",
          "\\text{Free Good:} \\quad \\text{Scarce Resources Used} = 0 \\;\\Longrightarrow\\; \\text{Opportunity Cost} = 0"
        ],
        "note": "判别唯一标准是“是否耗费稀缺资源”，绝非“消费者付的价格是否为零”。"
      }
    ],
    "mechanisms": [
      {
        "title": "四大经济主体面临的稀缺性约束（Consumers, Workers, Firms, Governments）",
        "detail": "消费者（Consumers）受限于有限可支配收入与时间，必须在商品间取舍；劳动者（Workers）受限于每天 24 小时与自身技能，必须在工作、闲暇与职业间选择；企业（Producers/Firms）受限于有限资金、厂房与设备，必须决定生产何种产品及投入何种技术；政府（Governments）受限于有限税收与举债能力，必须在医疗、教育、国防与环保之间分配预算。"
      },
      {
        "title": "三大资源配置问题与生产方式的对应关系",
        "detail": "面对稀缺资源，任何经济体都必须回答：① What to produce——决定将土地、劳动力与资本配置于哪些商品（例如多产粮食还是多建太阳能电站）；② How to produce——决定采用劳动密集型（Labour-intensive）还是资本密集型（Capital-intensive）以及是否采用环保低碳技术；③ Who to produce for——决定产出按购买力分配还是由政府向低收入群体补贴分配。"
      },
      {
        "title": "“免费提供”不等于“自由物品”的资源消耗链条",
        "detail": "公立医院就诊、义务教育、市政公园或免费发放的试用品，对个人而言价格可能为零（Free at the point of use），但生产它们仍然消耗了医生、教师、土地、建筑材料和财政资金等稀缺生产要素。这些要素本可用于其他项目，因此存在明确的机会成本，全部属于经济物品（Economic goods）而非自由物品（Free goods）。"
      }
    ],
    "diagram": {
      "type": "igcse-scarcity-choice",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "基本经济问题与资源配置传导模型 (Scarcity, Economic Agents & Resource Allocation)",
      "axes": "概念框架：Finite Resources vs Infinite Wants → Scarcity → 4 Economic Agents → 3 Allocation Questions",
      "steps": [
        "1. 锁定逻辑起点：左侧对比有限生产要素（Finite resources）与无限人类欲望（Infinite wants），两者缺口即为稀缺性（Scarcity）。",
        "2. 拆解四大主体：中段将稀缺约束映射到 Consumers、Workers、Producers/Firms 与 Governments，对应不同的预算/时间/要素限制。",
        "3. 落地三大配置：右侧指向 What、How、Who to produce for 三大资源配置问题，并标注消耗稀缺资源的产出均属于 Economic Goods。"
      ],
      "caption": "CIE 0455 高频考点：只要耗费稀缺要素（即便售价 $0）就是 Economic Good；自然界极少数零资源投入的物品（如自然阳光）才是 Free Good。"
    },
    "apply": "For Paper 1, test whether scarce resources are consumed rather than looking at price; for Paper 2, anchor every definition to finite resources vs infinite wants and link each agent's choice to resource allocation（Paper 1 判断自由物品要看是否耗费稀缺资源而非价格是否为零；Paper 2 须紧扣有限资源与无限欲望，并把主体决策与三大资源配置问题挂钩）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：看到 free good / economic good 题目，立刻追问“生产或供应它是否消耗了土地、劳动力或资本？”——公立医疗、净化自来水、商家赠品全耗费要素，直接判定为 economic good。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：Define the basic economic problem 必须同时写出 finite/limited resources 与 infinite/unlimited wants（各 1 分）；Explain why scarcity cannot be eliminated 须指出 wants grow faster than resources。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：分析某主体面临的基本经济问题时，按“稀缺约束（如政府税收有限）→ 无法同时满足全部目标 → 做出资源配置选择（如优先投资可再生能源而非扩建公路）→ 产生机会成本”四步写清。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：若讨论“经济增长能否消除稀缺性”或“高收入国家是否不再面临基本经济问题”，须双面展开：一方面产能提升可满足更多基本需求（Needs），但另一方面欲望随收入不断升级且不可再生资源枯竭、环境承载力有限，长期内稀缺性依然存在。"
    ],
    "pitfall": "Treating state-funded services such as free public healthcare or clean piped tap water as free goods is a classic CIE error, because producing them uses scarce resources and incurs an opportunity cost（把政府免费提供的公立医疗或自来水误判为自由物品是剑桥最高频失分点，因其消耗了稀缺资源且有机会成本）。",
    "pitfalls": [
      "⚠️ 误将“零价格（Free of charge）”等同于“自由物品（Free good）”：政府免费公立教育、公立医院、免费试吃、经净化输送的自来水都消耗了人力、资本和资金，属于 Economic goods；只有无需耗费稀缺资源的自然阳光、充裕自然空气等才算 Free goods。",
      "⚠️ 混淆稀缺性（Scarcity）与市场短缺（Shortage）：Scarcity 是有限资源对无限欲望的永恒状态，任何国家（包括最富裕国家）都无法消除；Shortage 是 2.4 节中特定价格低于均衡价导致 Qd > Qs 的暂时失衡。",
      "⚠️ 忽略资源环境变化对自由物品边界的影响：2027–2029 考纲强调环境可持续性（Environmental sustainability）——严重空气污染地区的清洁过滤空气或干旱地区经过淡化的饮用水，因需耗费资本与能源净化，已转化为经济物品。",
      "⚠️ Paper 2 回答三大问题时漏掉具体对应：把“使用机器人还是雇佣更多工人”错归为 What to produce，其实它属于 How to produce（生产方式与要素组合）。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 1 · The basic economic problem",
        "Topic 1.1 · The nature of the basic economic problem"
      ]
    }
  },
  "igcse:1.2": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 1 · Topic 1.2",
    "titleEn": "Factors of production",
    "titleZh": "生产要素",
    "concept": "Factors of production are the scarce economic inputs—land, labour, capital, and enterprise—used to produce goods and services, each earning a distinct factor reward and varying over time in quantity and quality.",
    "conceptZh": "生产要素（Factors of production）是一切商品与服务生产的物质和人力投入，分为土地（Land）、劳动力（Labour）、资本（Capital）和企业家才能（Enterprise）四类，分别获得地租、工资、利息与利润报酬。掌握各类要素的界定以及驱动其数量（Quantity）与质量（Quality）变化的因素，是理解产能扩张与经济增长的基础。",
    "goal": "Define land, labour, capital, and enterprise with their factor rewards, and analyse the causes of changes in the quantity and quality of each factor of production（定义四大生产要素及其报酬，并分析各类生产要素数量与质量变动的原因）。",
    "rule": "Production combines land (rent), labour (wages), human-made capital (interest), and risk-bearing enterprise (profit), while productive capacity expands when either the quantity or the quality of these factors increases（生产整合土地、劳动力、人造资本与企业家才能四类要素并支付对应报酬，要素数量或质量的提升都会扩大经济生产能力）。",
    "formulas": [
      {
        "label": "四大生产要素与对应报酬映射 (Factors & Rewards)",
        "expr": "Land → Rent（地租） ｜ Labour → Wages（工资） ｜ Capital → Interest（利息） ｜ Enterprise → Profit（利润）",
        "latex": [
          "\\text{Land} \\rightarrow \\text{Rent}, \\qquad \\text{Labour} \\rightarrow \\text{Wages}",
          "\\text{Capital} \\rightarrow \\text{Interest}, \\qquad \\text{Enterprise} \\rightarrow \\text{Profit}"
        ],
        "note": "注意区分：银行存款/现金/股票是金融资产，不是生产要素中的 Capital；只有机器、设备、厂房等人造生产工具才是 Capital。"
      },
      {
        "label": "资本品净增量公式 (Net Investment in Capital)",
        "expr": "Net Investment（净投资） = Gross Investment（总投资） − Depreciation（折旧/资本损耗）",
        "latex": [
          "\\text{Net Investment} = \\text{Gross Investment} - \\text{Depreciation}"
        ],
        "note": "只有当新增资本品支出大于旧机器的自然磨损与报废（Net Investment > 0）时，一国资本要素的总数量才会上升。"
      }
    ],
    "mechanisms": [
      {
        "title": "土地（Land）的数量与质量变动机制",
        "detail": "土地总面积大致固定，但可用自然资源数量会因填海造地（Land reclamation）、新矿藏发现或植树造林而增加，也会因过度开采不可再生资源（Depletion）、水土流失与荒漠化而减少。土地质量则通过施用化肥、改进灌溉、生态修复与减少工业污染（Environmental sustainability）得以提高，而土壤退化或河流污染会降低土地质量。"
      },
      {
        "title": "劳动力（Labour）的数量与质量变动机制",
        "detail": "劳动力数量取决于劳动年龄人口规模（出生率与死亡率差值、净移民流入）、法定退休年龄提高、女性劳动参与率上升以及每周工作时长；若提高最低离校年龄或人口外流，则劳动力数量减少。劳动力质量由教育水平、职业技能培训（Education & training）、工作经验以及医疗健康改善（Improved healthcare）驱动，直接提升劳动生产率。"
      },
      {
        "title": "资本（Capital）与企业家才能（Enterprise）的增长机制",
        "detail": "资本数量随企业净投资（Net investment > 0）增加，随机器老旧报废而减少；资本质量主要依靠技术进步（Advances in technology），例如更精准、更节能的自动化设备替代旧式机械。企业家才能的数量与质量受企业所得税率（低税率激励创业）、政府创业补助与放松管制、商科教育培训以及吸引外籍创业者政策的影响。"
      }
    ],
    "diagram": {
      "type": "igcse-fop-rewards",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "四大生产要素、报酬及数量/质量驱动模型 (Factors of Production, Rewards & Drivers)",
      "axes": "结构模型：4 Factors of Production ↔ 4 Factor Rewards ｜ Quantity Drivers vs Quality Drivers",
      "steps": [
        "1. 核对四要素分类：区分自然禀赋（Land）、人力投入（Labour）、人造生产工具（Capital）与风险决策者（Enterprise），排除货币与金融证券。",
        "2. 配对四类报酬：牢记 Land–Rent、Labour–Wages、Capital–Interest、Enterprise–Profit 的严格对应关系。",
        "3. 拆分数量与质量：右侧横向比对各要素的 Quantity 驱动（如净移民、净投资、矿藏开发）与 Quality 驱动（如教育医疗、技术进步、减污治污）。"
      ],
      "caption": "2027–2029 新考纲提示：Topic 1.2 不再考查土地、资本与企业家才能的流动性；仅劳动力流动性保留在 Topic 3.3。"
    },
    "apply": "Classify real-world business inputs strictly by physical economic role rather than everyday language, and always separate quantity changes from quality improvements in Paper 2 analysis（按经济学物理职能而非日常词义分类要素，在 Paper 2 分析中严格区分数量变动与质量提升）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：遇到分类题先划掉 cash/money/bank loan/shares（金融资产不属于 Capital），再辨析人造建筑设备（Capital）与自然资源（Land）、普通雇员（Labour）与担责创始人（Enterprise）。",
      "Step 2 · Paper 2 Define / State (2–4 marks) 得分点：定义 Capital 务必写清 human-made goods used in the production of other goods and services；定义 Enterprise 必须包含 risk-bearing 与 organising/decision-making 两层要点。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：若题干问“如何提升生产要素质量”，须分别锚定具体要素并写出传导链，如“增加职业培训 → 提升工人技能与劳动生产率 → 提高劳动力质量”及“引入自动化技术 → 提高资本效率与质量”。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：讨论“某国未来劳动力或资本数量是否必然增加”时，正反双向权衡（如提高退休年龄与移民流入增加劳动力 vs 人口老龄化、延长受教育年限与人才外流减少劳动力），并指出取决于政策力度与人口结构变化。"
    ],
    "pitfall": "Classifying money, bank loans, or company shares as the factor of production capital—or revising the removed 2026 topic of mobility of land, capital, and enterprise—leads to lost marks under the 2027–2029 syllabus（把货币、贷款或股票误当成生产要素资本，或混淆 2027–2029 已从 1.2 删去的土地/资本/企业家流动性，都是典型失分点）。",
    "pitfalls": [
      "⚠️ 把金融资金误认为 Capital：日常语境中的“资金/贷款/股票”在经济学中是金融资产，只能用来购买设备，本身不能直接生产商品；CIE 0455 中 Capital 专指机器、工具、厂房、商用货车等人造资本品。",
      "⚠️ 混淆 Land 与建在土地上的建筑：森林、河流、土壤、地下铁矿属于 Land；但修建在土地上的机场跑道、酒店大楼、工厂厂房是人类建造的，属于 Capital！",
      "⚠️ 2027–2029 考纲边界变更：旧大纲 1.2 中的“土地、资本与企业家才能的流动性（Mobility of land, capital and enterprise）”已于 2027–2029 考纲正式移除，仅“劳动力职业与地理流动性”保留在 Topic 3.3 中考查。",
      "⚠️ 混淆要素数量（Quantity）与质量（Quality）：修建更多工厂或增加工人数量属于 Quantity 增加；用人工智能数控机床替换旧车床或提升工人医疗与教育水平属于 Quality 提升。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 1 · The basic economic problem",
        "Topic 1.2 · Factors of production"
      ]
    }
  },
  "igcse:1.3": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 1 · Topic 1.3",
    "titleEn": "Opportunity cost",
    "titleZh": "机会成本",
    "concept": "Opportunity cost is the next best alternative forgone when making an economic choice, guiding how consumers, workers, producers, and governments allocate scarce resources.",
    "conceptZh": "机会成本（Opportunity cost）是稀缺性迫使人们做出选择后付出的真实经济代价，即所放弃的次优单一替代方案（The next best alternative forgone）。理解机会成本如何塑造消费者购物、劳动者择业、企业投资以及政府公共预算决策，是贯通微观与宏观评价题的核心钥匙。",
    "goal": "Define opportunity cost precisely and evaluate how opportunity cost influences resource allocation decisions made by consumers, workers, producers/firms, and governments（精准定义机会成本，并分析机会成本如何影响消费者、劳动者、企业与政府的资源配置决策）。",
    "rule": "Opportunity cost equals the single next best alternative forgone when scarce resources are allocated to a chosen option, shaping every decision made by consumers, workers, firms, and governments（机会成本等于资源投入选定方案时所放弃的单一最优替代方案，支配着消费者、劳动者、企业与政府的每一项决策）。",
    "formulas": [
      {
        "label": "机会成本定义与排序判定 (Opportunity Cost Rule)",
        "expr": "Ranking: Option 1 > Option 2 > Option 3 ⟹ Choose Option 1 ⇒ Opportunity Cost = Option 2",
        "latex": [
          "\\text{Rank: } A > B > C \\;\\Longrightarrow\\; \\text{Choose } A \\;\\Longrightarrow\\; \\text{Opportunity Cost} = B \\;(\\text{not } B + C)"
        ],
        "note": "无论未选中的备选方案有多少个，机会成本永远只等于排在第二位的那一个“次优替代方案”。"
      },
      {
        "label": "政府财政预算取舍约束 (Government Budget Trade-off)",
        "expr": "Fixed Budget: ΔSpending on Project X > 0 ⟹ ΔSpending on Next Best Project Y < 0",
        "latex": [
          "\\Delta G_X > 0 \\;(\\text{fixed budget}) \\;\\Longrightarrow\\; \\Delta G_Y < 0 \\;\\Longrightarrow\\; \\text{OC of } X = \\text{Forgone Public Output of } Y"
        ],
        "note": "即使政府通过加税融资而非削减其他公共项目，其机会成本也会转嫁为家庭与企业被削减的私人消费与投资。"
      }
    ],
    "mechanisms": [
      {
        "title": "消费者与劳动者的机会成本权衡",
        "detail": "对消费者而言，有限可支配收入意味着将 $500 购买新手机的机会成本是放弃排名第二的笔记本电脑或同等金额的银行储蓄利息。对劳动者而言，选择成为教师的机会成本是其原本最可能从事的次优职业所能获得的工资与非工资福利（如晋升机会、通勤时间与闲暇），因此高薪从业者转行或全职深造的机会成本通常高于低薪者。"
      },
      {
        "title": "企业生产与资本配置的机会成本",
        "detail": "一家农场若把有限耕地全部改种大豆，其机会成本是同一块土地原本最盈利的次优作物（例如小麦）的产量与利润；一家汽车制造商把留存利润用于扩建燃油车产线，其机会成本是放弃研发电动汽车或升级自动化工厂所带来的长期收益。"
      },
      {
        "title": "政府支出的短期与长期机会成本",
        "detail": "政府把有限财政资金优先投入高等教育或环保设施，短期机会成本是减少医疗、公路或国防等次优公共领域的支出；但从长期看，高等教育提升劳动生产率、改善环保减少疾病支出，反而可能带动经济增长与税收增加，减轻未来的财政机会成本。"
      }
    ],
    "diagram": {
      "type": "igcse-opp-cost-agents",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "机会成本在四大经济主体中的决策映射 (Opportunity Cost Across Economic Agents)",
      "axes": "概念框架：Choice Ranking (1st Chosen vs 2nd Forgone) → Consumers / Workers / Firms / Governments",
      "steps": [
        "1. 排序所有方案：将决策者面临的有限资源用途按价值或偏好从高到低排列（1st, 2nd, 3rd...）。",
        "2. 锁定唯一次优：选中第 1 位方案时，仅将第 2 位方案（Next best alternative）标为 Opportunity Cost，切勿叠加第 3、第 4 位。",
        "3. 对应主体场景：分别检视 Consumers（购物/储蓄）、Workers（职业/深造）、Firms（产线/投资）与 Governments（公共支出/环保）的真实牺牲。"
      ],
      "caption": "Paper 2 万能评估句式：Every government subsidy or public project carries an opportunity cost, as the funds could have been spent on the next best alternative such as healthcare or education."
    },
    "apply": "Always name the exact single next best alternative forgone rather than writing 'money spent', and deploy opportunity cost as a high-scoring AO3 evaluation point in Paper 2 Discuss questions（表述机会成本时须指明具体的次优替代物而非仅仅说“花掉的钱”，并在 Paper 2 的 Discuss 题中善用机会成本作为高分 AO3 评价论点）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：若题干给出多个排序选项（如 1st、2nd、3rd），立刻圈出排第 2 位的唯一选项；看到“all other alternatives”或“sum of forgone options”直接排除。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：Define opportunity cost 标准满分表述为“the (next) best alternative forgone”（2 分）；Explain 题须结合题干主体给出具体次优替代物（如上大学放弃的工资）。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：分析不同劳动者或政府面临的机会成本差异时，从两层展开：不仅比较直接货币收入/支出，还要说明非工资因素（如闲暇、晋升）或国家层面真实资源的转移。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：评价“是否应将更多资源配置于消费品而非资本品”时，正面写短期提升家庭生活水平与就业，反面写减少资本品投资会牺牲未来产能扩张与长期经济增长，最后以国家发展阶段作权衡总结。"
    ],
    "pitfall": "Calculating opportunity cost as the sum of all rejected options or equating it simply with the monetary price paid instead of the single next best alternative forgone is the top exam error（把所有未选方案累加作为机会成本，或将其简单等同于支付的货币价格而非放弃的次优替代物，是最常见的考试错误）。",
    "pitfalls": [
      "⚠️ 误将所有放弃选项相加：假如你周末有三件事想做（第 1 踢球、第 2 兼职、第 3 看电影），选择踢球的机会成本仅仅是“兼职”，绝对不是“兼职 + 看电影”。",
      "⚠️ 只写“花掉的钱”而不写次优用途：在 Paper 2 中写“建机场的机会成本是 10 亿美元”往往不能拿满分，必须写明这笔资金和资源本可用于建造的次优替代项目（如建造新医院或学校）。",
      "⚠️ 忽略非货币与时间机会成本：劳动者决定全职读大学时，即使获得全额免学费奖学金，其机会成本依然包括这几年放弃的全职工作工资（Forgone earnings）。",
      "⚠️ 误认为自由物品也有机会成本：Free goods（如自然阳光）不消耗稀缺资源，因此没有替代用途的牺牲，机会成本为零；只有经济物品才存在机会成本。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 1 · The basic economic problem",
        "Topic 1.3 · Opportunity cost"
      ]
    }
  },
  "igcse:1.4": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 1 · Topic 1.4",
    "titleEn": "Production possibility curve (PPC) diagrams",
    "titleZh": "生产可能性曲线（PPC）图解",
    "concept": "Production possibility curve (PPC) diagrams show the maximum combinations of two goods an economy can produce with given resources and technology, illustrating efficiency, unemployment, opportunity cost, and changes in productive capacity.",
    "conceptZh": "生产可能性曲线（PPC）图解用二维图形精准刻画一个经济体在既定资源与技术条件下的最大产出边界。通过曲线内、曲线上、曲线外的点位判读，沿曲线移动的机会成本计算，以及整条曲线外移/内移所代表的潜在产能变动，学生可以将 Section 1 全部核心概念直观落地到图像分析中。",
    "goal": "Draw and interpret production possibility curve (PPC) diagrams to analyse production points, opportunity cost from movements along the curve, and causes and consequences of PPC shifts（绘制并解读 PPC 图解，分析不同生产点位的含义、沿曲线移动的机会成本，以及 PPC 整体移动的原因与增长后果）。",
    "rule": "Points on a PPC show full and efficient resource use, points inside show unemployed resources, movements along a PPC show opportunity cost, and shifts of a PPC show changes in productive capacity（PPC 上的点代表资源充分高效利用，曲线内代表闲置低效，沿曲线移动体现机会成本，曲线整体移动反映生产潜能增减）。",
    "formulas": [
      {
        "label": "沿 PPC 移动的机会成本计算 (Opportunity Cost Along PPC)",
        "expr": "Total Opportunity Cost = |ΔGood Y Forgone| ｜ Per-Unit OC of 1 Good X = |ΔY| ÷ |ΔX|",
        "latex": [
          "\\text{Total Opportunity Cost} = \\left|\\Delta Y_{\\text{forgone}}\\right|, \\qquad \\text{Unit OC of } 1\\,X = \\frac{\\left|\\Delta Y_{\\text{forgone}}\\right|}{\\left|\\Delta X_{\\text{gained}}\\right|}"
        ],
        "note": "注意：只有当生产点在 PPC 上移动时，增产 X 才必然产生机会成本；若从曲线内部点向曲线上移动，可以同时增加两种产品而无须牺牲另一种。"
      },
      {
        "label": "实际产出增长 vs 潜在产能增长 (Actual vs Potential Growth on PPC)",
        "expr": "Point Inside → Point On PPC: Actual Growth（减少失业） ｜ PPC₁ → PPC₂ Outward: Potential Growth（产能扩张）",
        "latex": [
          "\\text{Inside } PPC \\rightarrow \\text{On } PPC \\;\\Longleftrightarrow\\; \\text{Actual Output Growth (Less Unemployment)}",
          "PPC_1 \\rightarrow PPC_2 \\;(\\text{Outward}) \\;\\Longleftrightarrow\\; \\text{Productive Capacity} \\uparrow \\;(\\text{Potential Growth})"
        ],
        "note": "失业率下降不会使 PPC 外移！它只会让生产点从曲线内部移向曲线边缘；唯有资源数量/质量或技术进步才会使 PPC 整体外移。"
      }
    ],
    "mechanisms": [
      {
        "title": "曲线内、上、外三类点位的经济含义",
        "detail": "位于 PPC 内部的点（如 X 点）说明经济体存在劳动力失业或机器闲置，未达最大潜能；位于 PPC 上的点（如 Y、Z 点）说明资源充分利用且生产有效率，经济体必须在两种产品间做出取舍；位于 PPC 之外的点（如 W 点）在当前资源和技术下不可达（Unattainable），除非整条 PPC 向外移动。"
      },
      {
        "title": "沿 PPC 移动与机会成本（凹向原点 vs 直线）",
        "detail": "当经济体从 PPC 上的 Y 点移动到 Z 点（增产资本品、减产消费品），要素从消费品部门转向资本品部门，减少的消费品数量即为增产资本品的机会成本。若 PPC 向外凸出（Bowed-out），表明要素在不同行业间并非完全替代，机会成本递增；若 PPC 为向下倾斜直线，表明要素完全可替代，机会成本恒定。"
      },
      {
        "title": "资本品投资、环境可持续性与 PPC 移动方向",
        "detail": "若一国当下将更多资源配置到资本品（机器、基础设施）及教育研发，净投资增加与技术进步将推动未来 PPC 向右上方外移（经济长期增长，生活水平提升）。反之，战争破坏、极端气候灾害、人口外流或过度耗竭不可再生自然资源会削减要素总量，导致 PPC 向左下方内移，生产能力萎缩。"
      }
    ],
    "diagram": {
      "type": "igcse-ppc-model",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "生产可能性曲线（PPC）点位、移动与外移标准图解 (PPC Points, Movements & Shifts)",
      "axes": "纵轴 (Y)：Consumer Goods（消费品） ｜ 横轴 (X)：Capital Goods（资本品），原点标注 O",
      "steps": [
        "1. 标全坐标与曲线：纵轴写 Consumer Goods，横轴写 Capital Goods，标原点 O；画出向外凸出的原始曲线 PPC₁ 与外移后的新曲线 PPC₂，并用箭头标注外移方向。",
        "2. 判读关键点位：曲线内点（Unemployed resources）代表实际产出低于潜能；曲线上两点移动（Y → Z）须用虚线对应到双轴，标出资本品增量与消费品减量（即机会成本）。",
        "3. 区分点移与线移：把“失业减少（点从内到上）”与“技术进步/投资增加（曲线 PPC₁ → PPC₂ 外移）”清晰区分，切勿画混。"
      ],
      "caption": "CIE Paper 2 作图评分铁律：双轴必须写清具体两类商品名称（绝不能写成 Price/Quantity！），曲线标 PPC₁/PPC₂ 并用箭头标明方向。"
    },
    "apply": "Check immediately whether an event changes actual resource utilisation (moving a production point) or changes total productive capacity (shifting the entire PPC), and always read both axes before calculating opportunity cost（先判断事件改变的是资源利用率“点移动”还是生产潜能“线移动”，算机会成本前务必看清横纵轴商品名称）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：凡题干出现 recession / rise in unemployment / idle factories，锁定“点从曲线上移到曲线内”；凡出现 investment / training / new technology / natural disaster，锁定“整条 PPC 外移或内移”。",
      "Step 2 · Paper 2 Define / Draw (2–4 marks) 得分点：Define PPC 须包含 maximum combinations of two goods 与 given resources and technology；画图题标齐双轴产品名、原点 O、PPC₁/PPC₂ 曲线及移动箭头即可拿满 4 分作图分。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：分析如“网速提升/技术进步对 PPC 的影响”时，先画 PPC 右移图，再写文字链：高速网络提升企业沟通与生产效率 → 提高资本与劳动力质量 → 扩大经济体最大生产能力 → PPC 向外移动，实现潜在经济增长。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：若讨论“经济体应多生产资本品还是消费品”，沿 PPC 对比：选高消费品点可短期改善民众生活水平，但资本折旧后未来 PPC 可能停滞甚至内移；选高资本品点短期牺牲消费，但长期推动 PPC 大幅外移，须权衡短期福利与长期可持续增长。"
    ],
    "pitfall": "Shifting the PPC inward when unemployment rises (or outward when unemployment falls) is the #1 CIE diagram error—changes in unemployment move a production point inside/toward the curve without shifting the PPC itself（将失业上升画成 PPC 内移、或将失业下降画成 PPC 外移是剑桥作图头号错误——失业变动只改变点位，不移动曲线）。",
    "pitfalls": [
      "⚠️ 混淆“失业变动（点移）”与“产能变动（线移）”：失业率上升意味着现有劳动力未被使用，生产点从 PPC 上落入 PPC 内部，但国家潜在生产能力并未消失，PPC 本身不移动；只有工人永久移民离开、自然灾害摧毁厂房或资源耗竭才会使 PPC 内移。",
      "⚠️ 错标 PPC 坐标轴：不少学生受供求图习惯影响把纵横轴写成 Price 和 Quantity，直接扣光作图分！PPC 双轴必须是两种具体商品或产品大类（如 Capital goods 与 Consumer goods）。",
      "⚠️ 读错机会成本增减方向：计算从 Y 到 Z 的机会成本时，必须用“放弃掉的商品减少量”作答，切勿误把新坐标读数（剩余量）或增加的那种商品数量当成机会成本。",
      "⚠️ 2027–2029 考纲定位提醒：PPC 图解现集中于 Topic 1.4 考查（Topic 4.5 经济增长与衰退部分已移除显性 PPC 要求），但本节关于 PPC 外移代表潜在经济增长的核心逻辑仍是高分重点。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 1 · The basic economic problem",
        "Topic 1.4 · Production possibility curve (PPC) diagrams"
      ]
    }
  },
  "igcse:2.1": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.1",
    "titleEn": "The role of markets in allocating resources",
    "titleZh": "市场在资源配置中的作用",
    "concept": "Market arrangements bring buyers and sellers together to exchange goods, services, and factors of production, enabling prices and consumer preferences to guide how scarce resources are allocated.",
    "conceptZh": "在 2027–2029 新考纲中，Topic 2.1 聚焦“市场如何运作（How markets work）”——解释市场的定义、各类实体与虚拟市场实例，以及买方（Buyers）与卖方（Sellers）在商品与要素交易中所扮演的角色，说明市场互动如何将稀缺资源引导至社会最需要的领域。",
    "goal": "Define a market, identify physical and virtual examples of markets, and explain the roles of buyers and sellers in allocating scarce resources（定义市场，列举实体与线上市场实例，并阐述买方与卖方在配置稀缺资源中的各自作用）。",
    "rule": "A market is any physical or virtual arrangement linking buyers and sellers to exchange goods, services, or factors of production, allowing buyer demand and seller profit motives to direct scarce resources（市场是连接买卖双方完成交易的实体或虚拟机制，借助买方需求与卖方逐利动机引导稀缺资源配置）。",
    "formulas": [
      {
        "label": "市场交易与资源配置传导链 (Market Allocation Loop)",
        "expr": "Buyers' Preferences（买方偏好与支付能力） → Price Signal（价格信号） → Sellers Reallocate FOP（卖方重配要素）",
        "latex": [
          "\\text{Buyers' Demand} \\uparrow \\;\\Longrightarrow\\; \\text{Price Signal} \\uparrow \\;\\Longrightarrow\\; \\text{Sellers' Profit Incentive} \\uparrow \\;\\Longrightarrow\\; \\text{FOP Allocated In}"
        ],
        "note": "买方通过“货币投票”表达想要什么，卖方为追求利润将稀缺要素从滞销品抽离并投入畅销品。"
      },
      {
        "label": "市场构成双要素条件 (Core Elements of Any Market)",
        "expr": "Market = Buyers（买方需求） + Sellers（卖方供给） + Exchange Arrangement（实体或线上交易机制）",
        "latex": [
          "\\text{Market} \\;\\Longleftrightarrow\\; \\text{Buyers (Demand)} + \\text{Sellers (Supply)} + \\text{Means of Exchange}"
        ],
        "note": "市场既可以是街角蔬果摊，也可以是 24 小时电子撮合的全球外汇或网购平台，关键在于促成双方交换。"
      }
    ],
    "mechanisms": [
      {
        "title": "市场的形态演进：从实体场所到全球电子网络",
        "detail": "传统市场如本地农贸集市、商场零售店需要买卖双方在同一地点面对面交割；现代市场借助互联网、移动支付与物流网络突破地域限制，如跨境电商平台、股票交易所、国际原油市场和在线自由职业劳动力平台，大幅扩展了交易规模并降低了搜寻成本。"
      },
      {
        "title": "买方与卖方在资源配置中的互补角色",
        "detail": "买方（消费者或采购企业）通过购买意愿与支付能力决定市场上哪些产品受欢迎——当买方偏爱环保可重复使用水杯而减少购买一次性塑料杯时，买方就发出了明确信号。卖方（生产者与零售商）为了获取利润并避免积压亏损，会主动减少塑料杯产出、将资本与劳动力转向环保水杯生产，完成资源重配。"
      },
      {
        "title": "产品市场与要素市场的联动运作",
        "detail": "家庭与企业在不同市场中的买卖角色会互换：在产品市场（Product market）中，家庭是买方、企业是卖方；而在要素市场（Factor market，如劳动力市场）中，企业是雇佣工人的买方、家庭则是出售劳动时间的卖方。产品市场需求扩张会直接带动要素市场对相关技能工人和设备的需求。"
      }
    ],
    "diagram": {
      "type": "igcse-market-allocation",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "市场运作与买卖双方资源配置模型 (How Markets Work: Buyers, Sellers & Resource Allocation)",
      "axes": "概念框架：Buyers (Demand / Preferences) ↔ Market (Physical & Online Exchange) ↔ Sellers (Supply / FOP Allocation)",
      "steps": [
        "1. 辨明市场内核：中央枢纽展示市场可以是 Physical（农贸市场/商店）或 Virtual/Online（电商/外汇/股市），核心功能是撮合交换。",
        "2. 追踪买方信号：左侧 Buyers 表达购买意愿与支付能力，驱动产品销量与价格变动，决定“生产什么”。",
        "3. 观察卖方响应：右侧 Sellers 受利润激励调整要素投入与生产方式，将稀缺资源自发流向买方最重视的商品与服务。"
      ],
      "caption": "2027–2029 新考纲变更提醒：原旧大纲 2.1（微观与宏观经济学区分）已移除，新 2.1 专攻市场运作与买卖双方角色！"
    },
    "apply": "Anchor Paper 1 answers on the broad definition of a market (not limited to physical shops), and link buyers' demand signals directly to sellers' profit-driven reallocation of factors of production in Paper 2（Paper 1 切忌把市场局限为实体商店，Paper 2 须将买方需求信号与卖方逐利重配要素清晰串联）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：若选项声称“市场必须有实体地点/必须面对面交易/只能交易实物商品”，立刻排除——服务、劳动力、外汇与网购平台都是标准市场。",
      "Step 2 · Paper 2 Define / Identify (2–4 marks) 得分点：Define a market 标准表达为“any arrangement that brings buyers and sellers together to exchange goods or services”（2 分）；举例时最好一实一虚（如 local fruit market 与 online retail/foreign exchange market）。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：分析市场如何配置资源时，写出完整闭环：消费者偏好变化（买方需求上升）→ 产品售价与潜在利润上升 → 卖方扩大产量并吸引新企业进入 → 土地、劳动力与资本自动流向该行业。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：讨论“市场机制是否总能最有效地配置资源”时，肯定其对买方偏好的快速响应与竞争降本优势，但同时指出若买方缺乏支付能力（穷人需求被忽视）或卖方忽略环境污染（外部成本），单靠市场可能配置失灵，需要适当政府监管。"
    ],
    "pitfall": "Assuming a market must be a physical building where buyers and sellers meet face to face—or confusing the 2027–2029 Topic 2.1 with the removed 2026 Micro vs Macro topic—are common pitfalls（误认为市场必须是有实体建筑的面对面交易场所，或仍按旧考纲将 2.1 当作微观/宏观区分来复习，都是常见误区）。",
    "pitfalls": [
      "⚠️ 把“市场”狭隘理解为实体集市或商店：经济学中的 Market 不要求买卖双方见面，只要存在撮合交易的渠道（网购 App、电话下单、电子外汇系统、线上招聘网站）就构成市场。",
      "⚠️ 2027–2029 考纲结构更新：旧大纲的 Topic 2.1（Microeconomics and macroeconomics）已从 2027–2029 考纲独立章节中移除，新 Topic 2.1 是 The role of markets in allocating resources（2.1.1 How markets work）。",
      "⚠️ 混淆家庭与企业在两类市场中的买卖身份：在商品市场中家庭是买方、企业是卖方；但在劳动力市场（Factor market）中，提供劳动的工人是卖方，雇佣劳动力的企业才是买方！",
      "⚠️ 忽视买方的“支付能力”：在市场配置中，只有同时具备购买意愿和支付能力（Effective demand）的买方偏好才能转化为市场信号，单纯的渴望不会促使卖方投入资源。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.1 · The role of markets in allocating resources"
      ]
    }
  },
  "igcse:2.2": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.2",
    "titleEn": "Demand",
    "titleZh": "需求",
    "concept": "Demand is the willingness and ability of consumers to buy a product at a given price over a period of time, showing an inverse relationship with price while shifting when non-price factors change.",
    "conceptZh": "需求（Demand）必须是“购买意愿 + 支付能力”结合的有效需求。本节核心在于精准区分剑桥考纲专有术语：由商品自身价格变动引发的沿需求曲线点移动——需求扩张（Extension in demand）与需求收缩（Contraction in demand）；以及由收入、替代品/互补品价格、偏好、人口与广告等非价格因素引发的整条曲线平移——需求增加（Increase in demand）与需求减少（Decrease in demand）。",
    "goal": "Distinguish individual from market demand, explain extensions and contractions along a demand curve, and analyse non-price causes of shifts of a demand curve with accurate diagrams（区分个人与市场需求，阐明沿需求曲线的扩张与收缩，并用标准图解分析导致需求曲线移动的非价格因素）。",
    "rule": "A change in a product's own price causes an extension or contraction along the demand curve, whereas a change in any non-price factor shifts the entire demand curve right (increase) or left (decrease)（商品自身价格变动仅引起沿需求曲线的扩张或收缩，唯有非价格因素变动才会使整条需求曲线向右增加或向左减少平移）。",
    "formulas": [
      {
        "label": "市场需求水平加总公式 (Market Demand Aggregation)",
        "expr": "Market Qd(P) = Individual Qd₁(P) + Qd₂(P) + ... + Qdₙ(P)",
        "latex": [
          "Q_{d,\\text{market}}(P) = Q_{d,1}(P) + Q_{d,2}(P) + \\dots + Q_{d,n}(P)"
        ],
        "note": "在每一个固定价格 P 上把所有买方的需求量横向相加，即可得到市场需求表与市场需求曲线。"
      },
      {
        "label": "沿线移动（自身价格）判定式 (Extension vs Contraction)",
        "expr": "P↓ ⟹ Extension in Demand (Qd↑ along D) ｜ P↑ ⟹ Contraction in Demand (Qd↓ along D)",
        "latex": [
          "P \\downarrow \\;\\Longrightarrow\\; \\text{Extension in Demand } (Q_d \\uparrow \\text{ along } D)",
          "P \\uparrow \\;\\Longrightarrow\\; \\text{Contraction in Demand } (Q_d \\downarrow \\text{ along } D)"
        ],
        "note": "剑桥 0455 专用术语：务必使用 extension / contraction 描述沿曲线移动，避免与整线平移（increase / decrease）混用。"
      },
      {
        "label": "需求曲线平移（非价格因素）汇总 (Determinants of Demand Shifts)",
        "expr": "Income↑ (Normal), P_sub↑, P_comp↓, Population↑, Advertising↑, Tastes↑ ⟹ Demand Shifts Right (D₁ → D₂)",
        "latex": [
          "\\text{Income}\\uparrow (\\text{Normal}),\\; P_{\\text{sub}}\\uparrow,\\; P_{\\text{comp}}\\downarrow,\\; \\text{Pop}\\uparrow,\\; \\text{Tastes}\\uparrow \\;\\Longrightarrow\\; D \\text{ shifts Right}"
        ],
        "note": "若为劣等品（Inferior good，如廉价公共交通或低档主食），消费者收入上升反而导致其需求左移（转向更高质量替代品）。"
      }
    ],
    "mechanisms": [
      {
        "title": "需求曲线为何向右下方倾斜（Inverse Relationship）",
        "detail": "当商品自身价格上升时，一方面部分消费者的有限收入不再负担得起（购买力下降），另一方面该商品相对于替代品变得更贵，消费者会转向购买替代品，因此需求量减少（Contraction in demand）。反之，价格下降使更多人有能力且愿意购买，需求量增加（Extension in demand）。"
      },
      {
        "title": "替代品与互补品价格联动机制",
        "detail": "对于替代品（如苹果与橙子），若橙子涨价，消费者会减少购买橙子并转而多买苹果，导致苹果在任意既定价格下需求增加（D 右移）。对于互补品（如自行车与骑行头盔），若政府补贴使自行车降价、销量大增，人们需要配套购买更多头盔，导致头盔需求曲线向右移动。"
      },
      {
        "title": "收入、人口结构与环保偏好的曲线平移效应",
        "detail": "可支配收入上升通常使正常品（Normal goods）需求右移，但可能使劣等品（Inferior goods）需求左移。人口总规模增长会推高食品、住房等总体市场需求；人口老龄化会拉升医疗服务需求而减少儿童玩具需求。2027–2029 考纲还关注环保意识提升（如绿色出行偏好推动电动汽车与铁路需求右移、燃油车需求左移）。"
      }
    ],
    "diagram": {
      "type": "igcse-demand-shift",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "需求曲线沿线移动与整体平移对比图解 (Movement Along vs Shift of Demand Curve)",
      "axes": "纵轴 (Y)：Price（价格，P） ｜ 横轴 (X)：Quantity（数量，Q），原点标注 O",
      "steps": [
        "1. 辨识沿线点移（左/单线部分）：仅当商品自身价格从 P₁ 降至 P₂ 时，点沿同一条曲线 D₁ 向下移至 Q₂（Extension）；价升则向上移（Contraction）。",
        "2. 辨识整线平移（D₁ → D₂）：当收入、偏好、替代品/互补品价格、广告或人口变动时，画新平行曲线 D₂ 并用水平箭头标注向右（Increase）或向左（Decrease）移动。",
        "3. 读图核对同一价格：在固定价格 P₁ 上做水平虚线，可见右移后的新曲线 D₂ 对应更大的需求量 Q₂ > Q₁。"
      ],
      "caption": "CIE 阅卷严格规则：写“Price falls causes demand to increase (shift right)”会被判概念混淆，正确表述是“causes an extension in demand”！"
    },
    "apply": "Always diagnose the trigger first: own price moves along the curve (extension/contraction), while any non-price determinant shifts the entire curve (increase/decrease)（解题先查诱因：自身价格变→沿线扩张/收缩；任何非价格因素变→整线右移/左移）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：先标出目标商品名称（如 coffee），再判断变动的价格是目标商品“自身价格”还是“相关商品（tea / milk）价格”——自身价格只沿线移动，相关品价格导致整线平移。",
      "Step 2 · Paper 2 Define / Draw (2–4 marks) 得分点：Define demand 必写 willingness AND ability to buy at a given price；画需求增加图须标注 Price/Quantity 双轴、原点 O、向下倾斜的 D₁ 与右移后的 D₂ 及水平方向箭头。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：分析某商品需求左移或右移原因时，每个因素写满“因素变动 → 消费者行为变化 → 需求曲线移动方向”三步（如“替代品降价 → 消费者转向更便宜的替代品 → 本商品需求减少、D 曲线左移”）。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：讨论“某国未来自行车或食品需求是否必然上升”时，正反面结合正常品/劣等品属性、人口增速与年龄结构、环保健康意识以及替代品（汽车/公交）价格变化进行权衡判断。"
    ],
    "pitfall": "Stating that a fall in a good's own price shifts its demand curve to the right—instead of causing an extension along the existing demand curve—is one of the most frequent IGCSE Paper 1 & Paper 2 errors（把商品自身降价错说成“需求曲线右移”，而非“沿既有需求曲线扩张”，是 IGCSE 最高频错误之一）。",
    "pitfalls": [
      "⚠️ 混淆 Extension in demand 与 Increase in demand：剑桥考纲严格区分两者——自身价格下降导致的是 Extension in demand（需求量沿曲线增加），非价格因素利好导致的才是 Increase in demand（整条需求曲线右移）。",
      "⚠️ 定义 Demand 时漏掉支付能力（Ability to pay）：仅有愿望（Want/Willingness）买不起跑车并不构成经济学中的 Demand，必须同时具备 Willingness and ability to buy。",
      "⚠️ 搞反替代品与互补品的价格方向：替代品（Substitutes）价格与本品需求同向变动（橙子涨价 → 苹果需求右移）；互补品（Complements）价格与本品需求反向变动（汽油大涨 → 燃油车需求左移）。",
      "⚠️ 忽略劣等品（Inferior goods）的收入反向效应：并非所有商品都会随收入上升而需求右移——若某商品在题干语境下为低档劣等品（如廉价二手车、低档泡面），居民富裕后会转向更优质替代品，导致其需求左移。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.2 · Demand"
      ]
    }
  },
  "igcse:2.3": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.3",
    "titleEn": "Supply",
    "titleZh": "供给",
    "concept": "Supply is the willingness and ability of producers to sell a product at a given price over a period of time, rising with the product's own price and shifting when costs, technology, taxes, subsidies, or external conditions change.",
    "conceptZh": "供给（Supply）反映生产者在各价格水平下提供商品的意愿与能力。与需求对称，商品自身价格变动仅造成沿供给曲线的点移动——供给扩张（Extension in supply）与供给收缩（Contraction in supply）；而生产成本、技术进步、间接税、政府补贴、气候灾害与厂商数量等非价格因素变动，则会推动整条供给曲线向右（增加）或向左（减少）平移。",
    "goal": "Distinguish individual from market supply, explain extensions and contractions along a supply curve, and analyse non-price causes of shifts of a supply curve with accurate diagrams（区分单个企业与市场供给，说明沿供给曲线的扩张与收缩，并用标准图解分析引起供给曲线移动的非价格因素）。",
    "rule": "A change in a product's own price causes an extension or contraction along the supply curve, whereas a change in production costs, technology, indirect taxes, subsidies, weather, or number of firms shifts the entire supply curve（商品自身价格变动导致沿供给曲线的扩张或收缩，而生产成本、技术、间接税、补贴、天气或企业数量变动会使整条供给曲线平移）。",
    "formulas": [
      {
        "label": "市场供给水平加总公式 (Market Supply Aggregation)",
        "expr": "Market Qs(P) = Firm Qs₁(P) + Qs₂(P) + ... + Qsₘ(P)",
        "latex": [
          "Q_{s,\\text{market}}(P) = Q_{s,1}(P) + Q_{s,2}(P) + \\dots + Q_{s,m}(P)"
        ],
        "note": "若市场中有 m 家企业，且每家因成本变化在各价格下均减产 Δq，则市场总供给在各价格下减少 m × Δq。"
      },
      {
        "label": "沿线移动（自身价格）判定式 (Extension vs Contraction)",
        "expr": "P↑ ⟹ Extension in Supply (Qs↑ along S) ｜ P↓ ⟹ Contraction in Supply (Qs↓ along S)",
        "latex": [
          "P \\uparrow \\;\\Longrightarrow\\; \\text{Extension in Supply } (Q_s \\uparrow \\text{ along } S)",
          "P \\downarrow \\;\\Longrightarrow\\; \\text{Contraction in Supply } (Q_s \\downarrow \\text{ along } S)"
        ],
        "note": "正向关系（Positive relationship）：价格越高，单位利润越大，企业越有动力扩大供给量。"
      },
      {
        "label": "供给曲线平移（非价格因素）汇总 (Determinants of Supply Shifts)",
        "expr": "Costs↓, Tech↑, Subsidy↑, Indirect Tax↓, Good Weather, Firms↑ ⟹ Supply Shifts Right (S₁ → S₂)",
        "latex": [
          "\\text{Costs}\\downarrow,\\; \\text{Tech}\\uparrow,\\; \\text{Subsidy}\\uparrow,\\; \\text{Firms}\\uparrow \\;\\Longrightarrow\\; S \\text{ shifts Right}",
          "\\text{Costs}\\uparrow,\\; \\text{Indirect Tax}\\uparrow,\\; \\text{Bad Weather} \\;\\Longrightarrow\\; S \\text{ shifts Left}"
        ],
        "note": "记忆口诀：凡是“降成本、提效率、增盈利、增产能”的外部冲击，供给曲线向右移（向下右移）；反之向左移（向上左移）。"
      }
    ],
    "mechanisms": [
      {
        "title": "供给曲线为何向右上方倾斜（Profit Motive & Rising Costs）",
        "detail": "价格与供给量之间呈正向关系：第一，当市场价格上升时，在成本不变的情况下单位利润增加，激励现有企业增产并吸引新企业加入；第二，扩大产量往往需要支付加班工资或启用成本更高的备用设备，因此只有更高的市场价格才能覆盖新增边际成本，促使供给量扩张（Extension in supply）。"
      },
      {
        "title": "生产成本、技术进步与环保政策的供给传导链",
        "detail": "原材料（如钢材、硅料）、能源或工人工资下降，会直接降低单位生产成本，企业在每一价格水平下更有利可图，供给增加（S 右移）。采用自动化技术或提升工人培训可提高生产率、减少浪费，同样使 S 右移。若政府为推动环保而对高排放工厂征收碳税或加强环保合规要求，则增加合规成本，使高污染行业供给左移。"
      },
      {
        "title": "农业气候、间接税、补贴与替代生产商品的影响",
        "detail": "农产品供给极易受天气、病虫害和气候变化影响：风调雨顺使收成增加、S 右移，严重干旱或霜冻摧毁作物使 S 左移。此外，若农户既能种洋葱也能种番茄，当洋葱售价大涨时，农民会把耕地转向种植洋葱，导致番茄供给减少（S 左移）。政府补贴降低成本使 S 右移，间接税抬高成本使 S 左移。"
      }
    ],
    "diagram": {
      "type": "igcse-supply-shift",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "供给曲线沿线移动与整体平移对比图解 (Movement Along vs Shift of Supply Curve)",
      "axes": "纵轴 (Y)：Price（价格，P） ｜ 横轴 (X)：Quantity（数量，Q），原点标注 O",
      "steps": [
        "1. 辨识沿线点移：当商品自身价格从 P₁ 升至 P₂ 时，点沿既有供给曲线 S₁ 向右上方移动至 Q₂（Extension in supply）；自身降价则向左下方移动（Contraction）。",
        "2. 辨识整线平移：当生产成本、技术、补贴、间接税、天气或厂商数量改变时，画新曲线 S₂ 并用水平箭头明确标出向右（Increase）或向左（Decrease）移动。",
        "3. 核对同价数量：在固定价格 P₁ 上横向读数，右移后（S₂）供给量大于原水平（Q₂ > Q₁），切勿把“供给增加”误画成向上移动！"
      ],
      "caption": "高频致命易错点：供给增加是“向右/向下移动（S₂ 在 S₁ 右下方）”，绝对不是“向上移动”——向上移实际上是向左移动（供给减少）！"
    },
    "apply": "Check visually along a horizontal price line whether quantity supplied rises (rightward shift = increase) or falls (leftward shift = decrease), and trace every non-price shock through unit production cost（务必沿水平价格线核对向右增、向左减，并把每个非价格冲击通过“单位生产成本”展开因果链）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：先问“是产品自身售价变了，还是企业成本/税收/补贴/技术/天气变了？”——自身售价只引发 extension/contraction；其余才移动 S 曲线。",
      "Step 2 · Paper 2 Define / Draw (2–4 marks) 得分点：Define supply 必写 willingness AND ability to sell at a given price；画供给右移图须标齐双轴 Price/Quantity、原点 O、向上倾斜的 S₁ 与右移后的 S₂ 及水平向右箭头。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：分析如“汽车工人培训提升对汽车供给的影响”，须写全四步：培训改善 → 工人技能与劳动生产率提高 → 单位汽车生产成本下降 → 汽车供给增加，S 曲线向右移动。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：讨论“农业商品价格波动主要由需求还是供给主导”时，对比需求因素（收入、人口、健康报告）与供给因素（天气、病虫害、化肥成本、种植替代），指出农产品生产周期长且高度依赖气候，短期往往供给冲击更占主导。"
    ],
    "pitfall": "Drawing an 'increase in supply' as an upward shift of the supply curve—which actually represents a leftward shift (decrease in supply)—is one of the costliest Cambridge diagram mistakes（把“供给增加”错画成供给曲线向上移动——其实向上移等于向左移即供给减少——是剑桥阅卷中最致命的作图错误之一）。",
    "pitfalls": [
      "⚠️ 把“供给增加”画成向上移：永远用“向右（Right = Increase）”和“向左（Left = Decrease）”思考！在直角坐标系中，向右平移的供给曲线视觉上在原曲线右下方，代表同一价格下供给更多（或同一产量下愿意接受更低售价）。",
      "⚠️ 混淆原料涨价与成品涨价：钢材涨价提高汽车生产成本，导致汽车供给曲线**左移**（Decrease in supply）；汽车自身售价上涨，才会导致汽车供给**沿线扩张**（Extension in supply）。",
      "⚠️ 混淆直接税（所得税）与间接税（消费税/增值税）：消费者个人所得税（Direct tax）变动影响居民可支配收入，主要移动需求曲线 D；对商品征收的间接税（Indirect tax）直接增加企业销售成本，使供给曲线 S 左移。",
      "⚠️ 混淆补贴（Subsidy）归属：政府向生产者发放补贴降低生产成本，使供给曲线 S 右移；向消费者直接发补贴券则增加购买力，移动需求曲线 D。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.3 · Supply"
      ]
    }
  },
  "igcse:2.4": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.4",
    "titleEn": "Price determination",
    "titleZh": "价格决定",
    "concept": "Market equilibrium occurs where quantity demanded equals quantity supplied at the market-clearing price, while the price mechanism eliminates shortages and surpluses and answers what, how, and for whom to produce.",
    "conceptZh": "价格决定（Price determination）揭示了市场如何通过价格机制（Price mechanism）回答三大资源配置问题，并把需求与供给整合到同一张供求表和供求图中。当市场处于均衡（Market equilibrium，Qd = Qs）时价格稳定；当价格偏离均衡而出现短缺（Shortage/Excess demand）或过剩（Surplus/Excess supply）时，供求力量会自动推动价格升降并恢复均衡。",
    "goal": "Explain how the price mechanism allocates resources, determine market equilibrium from schedules and diagrams, and analyse how market forces eliminate shortages and surpluses（阐明价格机制如何配置资源，运用供求表与供求图识别市场均衡，并分析市场力量如何消除短缺与过剩）。",
    "rule": "Market equilibrium exists where Qd equals Qs with no pressure for price to change; prices above equilibrium create a surplus that drives prices down, while prices below equilibrium create a shortage that drives prices up（当 Qd 等于 Qs 时市场达到无变动压力的均衡；高于均衡的价格产生过剩并压低价格，低于均衡的价格产生短缺并推高价格）。",
    "formulas": [
      {
        "label": "市场均衡条件 (Market Equilibrium Condition)",
        "expr": "Equilibrium: P = Pₑ ⟺ Qd = Qs = Qₑ（无短缺、无过剩、市场出清）",
        "latex": [
          "\\text{Market Equilibrium:} \\quad Q_d(P_e) = Q_s(P_e) = Q_e"
        ],
        "note": "在供求表中找到 Qd 与 Qs 完全相等的那一行，其对应价格即为均衡价格 Pe，对应数量即为均衡数量 Qe。"
      },
      {
        "label": "过剩（超额供给）计算与调节式 (Surplus / Excess Supply)",
        "expr": "P > Pₑ ⟹ Qs > Qd ｜ Surplus = Qs − Qd ⟹ P↓（需求扩张、供给收缩至均衡）",
        "latex": [
          "P > P_e \\;\\Longrightarrow\\; \\text{Surplus (Excess Supply)} = Q_s - Q_d > 0 \\;\\Longrightarrow\\; P \\downarrow"
        ],
        "note": "降价过程中，需求沿 D 曲线扩张（Qd↑）、供给沿 S 曲线收缩（Qs↓），两条曲线本身都不移动！"
      },
      {
        "label": "短缺（超额需求）计算与调节式 (Shortage / Excess Demand)",
        "expr": "P < Pₑ ⟹ Qd > Qs ｜ Shortage = Qd − Qs ⟹ P↑（需求收缩、供给扩张至均衡）",
        "latex": [
          "P < P_e \\;\\Longrightarrow\\; \\text{Shortage (Excess Demand)} = Q_d - Q_s > 0 \\;\\Longrightarrow\\; P \\uparrow"
        ],
        "note": "涨价过程中，需求沿 D 曲线收缩（Qd↓）、供给沿 S 曲线扩张（Qs↑），直至缺口清零回到均衡。"
      }
    ],
    "mechanisms": [
      {
        "title": "价格机制如何回答三大基本经济问题",
        "detail": "① What to produce：消费者需求旺盛的商品价格上涨、利润提高，吸引企业增产，实现消费者主权；② How to produce：企业在市场竞争与成本压力下会选择要素价格更低、效率更高的生产组合（如工资贵时偏向资本密集）；③ Who to produce for：价格发挥配给作用，愿意且有能力支付均衡价格的买方获得商品。"
      },
      {
        "title": "市场力量消除过剩（Surplus）的自动调节链",
        "detail": "若某商品标价高于均衡价（P₁ > Pe），卖方愿供数量远超买方愿买数量（Qs > Qd），仓库产生未售出的过剩存货（Surplus = Qs − Qd）。为清理库存并回笼资金，卖方被迫降价；降价使消费者需求沿曲线扩张（Extension in demand）、生产者供给沿曲线收缩（Contraction in supply），缺口不断收窄直至回到均衡点（Pe, Qe）。"
      },
      {
        "title": "市场力量消除短缺（Shortage）的自动调节链",
        "detail": "若某商品价格低于均衡价（P₂ < Pe），低价吸引大量买方抢购而卖方盈利不足，导致需求量超过供给量（Qd > Qs），形成短缺（Shortage = Qd − Qs）。面对买方竞价与供不应求，卖方发现提价仍能卖光且利润更高，于是推动价格上涨；涨价促使需求收缩（Contraction in demand）、供给扩张（Extension in supply），短缺最终消除。"
      }
    ],
    "diagram": {
      "type": "igcse-market-equilibrium",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "市场均衡与失衡（过剩/短缺）标准供求图解 (Market Equilibrium, Surplus & Shortage)",
      "axes": "纵轴 (Y)：Price（价格，P） ｜ 横轴 (X)：Quantity（数量，Q），原点标注 O",
      "steps": [
        "1. 标定市场均衡：画出向下倾斜的 D 与向上倾斜的 S，交点标为 E，向双轴引虚线分别标出 Pe 与 Qe（市场出清点）。",
        "2. 识别高价过剩：在 Pe 上方取价格 P₁，横向对比与 D、S 的交点，右侧 Qs 大于左侧 Qd，水平间距 (Qs − Qd) 即为 Surplus（Excess supply），用向下箭头标示价格回落。",
        "3. 识别低价短缺：在 Pe 下方取价格 P₂，横向对比可见右侧 Qd 大于左侧 Qs，水平间距 (Qd − Qs) 即为 Shortage（Excess demand），用向上箭头标示价格上升。"
      ],
      "caption": "CIE 判分关键：消除失衡时必须写清“价格升降引起沿曲线的需求/供给扩张与收缩”，切忌写成“需求曲线或供给曲线移动”！"
    },
    "apply": "Measure surplus or shortage strictly as the horizontal gap between Qs and Qd at the given price, and describe self-correction using extension/contraction along the existing curves（在给定价格水平上横向计算 Qs 与 Qd 之差得出过剩或短缺，并用沿既有曲线的扩张与收缩来描述市场自发纠偏）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：先找交点（Pe, Qe）；若题干价格 P > Pe，立刻锁定 Excess supply / Surplus = Qs − Qd；若 P < Pe，锁定 Excess demand / Shortage = Qd − Qs，注意核对谁减谁。",
      "Step 2 · Paper 2 Define / Draw (2–4 marks) 得分点：Define market equilibrium 须写明 Qd = Qs 且 price has no tendency to change；画失衡图必须标出高于或低于 Pe 的具体价格线、对应的 Qd 和 Qs 以及大括号标注 Surplus 或 Shortage。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：分析市场如何消除过剩（如苹果过剩）时，按“P > Pe 导致 Qs > Qd（过剩）→ 厂商库存积压被迫降价 → 需求沿 D 扩张、供给沿 S 收缩 → 过剩消除，恢复 Qd = Qs 的新均衡”四步完整作答。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：讨论“消费者是否能从市场失衡中获益”时，全面评估三种情形：过剩时买方付高价且购买量低（受损）；短缺时部分买方虽买到低价品，但另一些买方排队买不到且可能面临黑市高价；综合而言，均衡状态能使最多愿意支付均衡价的消费者买到商品，整体福利更优。"
    ],
    "pitfall": "Claiming that a surplus or shortage causes the demand or supply curve to shift—rather than causing price to change and inducing extensions and contractions along the existing curves—loses analysis marks（声称过剩或短缺会引起需求曲线或供给曲线平移，而非通过价格升降引发沿原曲线的扩张与收缩，是 Paper 2 常见扣分点）。",
    "pitfalls": [
      "⚠️ 误把消除失衡写成曲线平移：价格从 $16 降回均衡价 $12 消除过剩时，D 曲线与 S 曲线位置丝毫未动！发生变化的是沿着既有曲线的需求扩张（Qd↑）与供给收缩（Qs↓）。",
      "⚠️ 读图混淆过剩与短缺的横轴间距：在 P > Pe 处，D 在左、S 在右（Qs > Qd），是 Surplus；在 P < Pe 处，S 在左、D 在右（Qd > Qs），是 Shortage。绝不要把纵轴价格差当成过剩/短缺数量。",
      "⚠️ 混淆 AP 概念与 IGCSE 概念：IGCSE 0455 2.4 中的 Surplus 专指“Excess supply（供给过剩，Qs − Qd）”，而不是 AP 微观里的 Consumer/Producer Surplus 面积三角形！",
      "⚠️ 忽略失衡下的实际成交量：当 P = $8 出现短缺（Qs = 300, Qd = 700）时，市场上实际能成交的数量只有 300 单位（受限于较短的一侧），而不是 700 单位。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.4 · Price determination"
      ]
    }
  },
  "igcse:2.5": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.5",
    "titleEn": "Price changes",
    "titleZh": "价格变动",
    "concept": "Price changes occur whenever shifts in demand or supply disturb an existing market equilibrium, altering both the equilibrium price and the quantity of sales through market adjustment.",
    "conceptZh": "价格变动（Price changes）探讨动态市场条件变化如何重塑均衡价格与销售量（Sales）。当非价格因素推动需求曲线或供给曲线移动时，原价格水平立即出现暂时短缺或过剩，进而驱动价格变动并引发另一条未移动曲线上的扩张或收缩，最终确立新均衡。这也是 CIE Paper 1 图表题和 Paper 2 Data Response 最高频考查章节之一。",
    "goal": "Analyse how changes in demand and supply cause price changes, evaluate their effects on sales, and illustrate market adjustments using demand and supply diagrams（分析需求与供给变动如何引发价格变动，评估价格变动对销量的影响，并用供求图完整演示市场新均衡的形成）。",
    "rule": "A rightward demand shift raises both equilibrium price and sales, a rightward supply shift lowers price and raises sales, and simultaneous shifts leave either price or quantity uncertain depending on relative shift magnitudes（需求右移使价升量增，供给右移使价降量增，供求同移时价格或销量中必有一项取决于双方相对移动幅度）。",
    "formulas": [
      {
        "label": "单曲线移动四象限结论 (Single-Shift Outcomes)",
        "expr": "D→Right: P↑, Q↑ ｜ D→Left: P↓, Q↓ ｜ S→Right: P↓, Q↑ ｜ S→Left: P↑, Q↓",
        "latex": [
          "D \\text{ Right} \\Longrightarrow P\\uparrow,\\; Q\\uparrow, \\qquad D \\text{ Left} \\Longrightarrow P\\downarrow,\\; Q\\downarrow",
          "S \\text{ Right} \\Longrightarrow P\\downarrow,\\; Q\\uparrow, \\qquad S \\text{ Left} \\Longrightarrow P\\uparrow,\\; Q\\downarrow"
        ],
        "note": "快速记忆：需求移动使 P 与 Q 同向变动；供给移动使 P 与 Q 反向变动！"
      },
      {
        "label": "供求双曲线同时移动判别律 (Simultaneous-Shift Rules)",
        "expr": "D→Right & S→Left: P↑ (Certain), Q Uncertain ｜ D→Right & S→Right: Q↑ (Certain), P Uncertain",
        "latex": [
          "D \\text{ Right} + S \\text{ Left} \\;\\Longrightarrow\\; P \\uparrow \\;(\\text{certain}), \\quad Q \\text{ uncertain}",
          "D \\text{ Right} + S \\text{ Right} \\;\\Longrightarrow\\; Q \\uparrow \\;(\\text{certain}), \\quad P \\text{ uncertain}"
        ],
        "note": "双移必有一项确定、一项待定：待定项最终升还是降，取决于哪一条曲线移动的幅度更大。"
      },
      {
        "label": "市场从 E₁ 到 E₂ 的四步过渡链 (Adjustment Pathway)",
        "expr": "Shift (e.g. S→Right) → Temporary Surplus at P₁ → P Falls → Extension in D & Contraction in S → New E₂ (P₂, Q₂)",
        "latex": [
          "S_1 \\rightarrow S_2 \\;(\\text{Right}) \\;\\Longrightarrow\\; \\text{Surplus at } P_1 \\;\\Longrightarrow\\; P \\downarrow \\;\\Longrightarrow\\; Q_d \\text{ extends} \\;\\Longrightarrow\\; E_2(P_2, Q_2)"
        ],
        "note": "在 Paper 2 的 6 分 Analyse 题中写出“原价位产生暂时过剩/短缺 → 价格调整 → 另一条线扩张/收缩”是拉开高分差距的关键。"
      }
    ],
    "mechanisms": [
      {
        "title": "需求增加驱动的价格与销量变动链（如汽车热销带动轮胎市场）",
        "detail": "当居民收入提升或广告成功使某商品需求增加时，需求曲线从 D₁ 右移至 D₂。在原均衡价 P₁ 下，新需求量大于既有供给量，形成暂时短缺；买方竞价推高价格至 P₂，促使卖方沿既有供给曲线向上扩张供给量（Extension in supply），最终在新均衡 E₂ 实现“价升、销量增（P₂ > P₁, Q₂ > Q₁）”。"
      },
      {
        "title": "供给变动驱动的价格与销量变动链（如棉花降价对棉衬衫市场的影响）",
        "detail": "当棉花价格下跌或技术进步降低棉衬衫生产成本时，棉衬衫供给曲线从 S₁ 右移至 S₂。在原均衡价 P₁ 下，新供给量超过需求量，形成暂时过剩；卖方被迫降价至 P₂ 清库存，低价激发消费者沿原有需求曲线向右下方扩张需求量（Extension in demand），最终在 E₂ 实现“价降、销量增（P₂ < P₁, Q₂ > Q₁）”。反之，原料涨价或恶劣天气使 S 左移，导致“价升、销量减”。"
      },
      {
        "title": "关联市场与双重冲击下的综合均衡分析",
        "detail": "现实经济常出现双重冲击：例如人口持续增长（拉动食品需求 D 右移）叠加长期极端气候干旱（导致粮食供给 S 左移）。两股力量共同推高食品价格（P 必然大涨），但需求右移推高销量、供给左移压低销量，因此最终食品交易量（Sales）的变化是不确定的，取决于人口增长幅度与气候减产幅度孰大孰小。"
      }
    ],
    "diagram": {
      "type": "igcse-price-changes",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "需求与供给移动引发价格及销量变动标准图解 (Price & Sales Changes from D/S Shifts)",
      "axes": "纵轴 (Y)：Price（价格，P） ｜ 横轴 (X)：Quantity（数量，Q），原点标注 O",
      "steps": [
        "1. 绘制初始均衡：画出 D₁ 与 S₁，交点标为 E₁，向纵横轴引虚线标出原始价格 P₁ 与原始销量 Q₁。",
        "2. 精准平移对应曲线：若为需求冲击则移动 D₁ → D₂（S 不动）；若为供给冲击则移动 S₁ → S₂（D 不动），并用箭头标示平移方向。",
        "3. 锁定新均衡 E₂：在移动后的交点标出 E₂，引虚线标出 P₂ 与 Q₂，并用纵轴与横轴箭头清晰展示价格和销量的最终变动方向。"
      ],
      "caption": "Paper 2 拿满分细节：凡要求用供求图分析价格变动，务必完整标出 P₁/P₂、Q₁/Q₂、曲线编号与双轴变动箭头，并文字补全原价位短缺/过剩的过渡机理！"
    },
    "apply": "Trace every shock in three steps: identify which curve shifts and why, check the temporary shortage/surplus at the old price, and state the resulting change in equilibrium price and sales（三步拆解价格变动题：先判哪条曲线因何移动，再看原价位短缺还是过剩，最后写出新均衡价格与销量的方向）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：遇到双因素冲击题（如成功广告 + 原料涨价），直接在草稿纸分别画 D 右移（P↑Q↑）与 S 左移（P↑Q↓），立刻叠加读出“P 必升、Q 待定”或锁定网格交点。",
      "Step 2 · Paper 2 Define / State (2–4 marks) 得分点：先准确区分引起价格上涨的两大路径——需求增加（D 右移）或供给减少（S 左移），结合题干给出具体例证（如替代品涨价、极端天气）。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链要求：采用“4 分标准图 + 2–3 分过渡分析”结构：画全 D₁/S₁、新曲线与 P₁→P₂/Q₁→Q₂，文字明确写出“原价位产生暂时过剩/短缺 → 价格调整 → 另一条曲线发生扩张/收缩 → 达到新均衡”。",
      "Step 4 · Paper 2 Discuss (8 marks) AO3 评价视角：讨论“某次成本下降或需求上升是否必然大幅改变市场价格或企业销量”时，引入相对移动幅度（双移情形）、变化持续时间（短期 vs 长期）以及后续 2.6/2.7 将学的价格弹性大小作为高分权衡论据。"
    ],
    "pitfall": "Claiming that an increase in demand causes the supply curve to shift right—instead of causing a higher price and an extension along the unchanged supply curve—is the #1 causal-chain error in Topic 2.5（把“需求增加推高价格后卖方多供”误说成“供给曲线也向右移动”，而非沿原供给曲线扩张，是本节因果链头号扣分点）。",
    "pitfalls": [
      "⚠️ 误将单曲线冲击画成双曲线移动：例如广告成功使需求右移后，企业见价格上涨而扩大产量属于**沿原供给曲线的扩张（Extension in supply）**，供给曲线 S 绝不能跟着右移！",
      "⚠️ 双移题中武断判断不确定变量：当 D 右移且 S 左移时，均衡价格必然上升，但均衡销量可能上升、下降或不变——若图上只凭直觉画成销量上升并写成绝对结论，会丢失 Paper 1 分数与 Paper 2 评价分。",
      "⚠️ 漏写原价位失衡过渡环节：在 Paper 2 写“棉花降价 → 衬衫供给右移 → 价格下降”虽对，但补充“在原价 P₁ 下出现暂时过剩，迫使厂商降价清仓，带动需求沿曲线扩张”才能稳拿高阶分析分。",
      "⚠️ 混淆关联市场归属：分析“咖啡大涨对茶市场的影响”时，必须画**茶市场**的供求图（茶需求右移、价升量增），而不是画咖啡市场图！"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.5 · Price changes"
      ]
    }
  },
  "igcse:2.6": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.6",
    "titleEn": "Price elasticity of demand (PED)",
    "titleZh": "需求价格弹性 (PED)",
    "concept": "Price elasticity of demand (PED) measures the responsiveness of the quantity demanded of a product to a change in its price, guiding how price changes alter consumer expenditure and firms' total revenue.",
    "conceptZh": "需求价格弹性（PED）衡量商品价格变动所引发的需求量变动敏感度，是连接定价决策、消费者总支出与企业销售收入（TR = P × Q）的核心工具。CIE 0455 2027–2029 新考纲明确要求掌握初始值百分比计算公式、五种弹性分类图解，以及 PED 对消费者、工人、企业与政府决策的实际意义。",
    "goal": "Calculate and interpret all five PED categories, draw PED demand diagrams, explain determinants, and link PED to consumer expenditure, firms' revenue and policy decisions（掌握初始值法 PED 计算与五类弹性曲线识别，解释决定因素，并精准推导价格变动对消费支出、企业收益及政府税收的影响）。",
    "rule": "Use the initial-value percentage change formula for PED; when demand is price elastic (|PED| > 1), price and total revenue move in opposite directions, whereas when demand is price inelastic (|PED| < 1), price and total revenue move in the same direction（剑桥 0455 统一采用初始值百分比公式计算 PED；富有弹性时价格与总收益反向变动，缺乏弹性时价格与总收益同向变动，单一弹性时总收益不变）。",
    "formulas": [
      {
        "label": "PED Initial-Value Formula · 需求价格弹性公式",
        "expr": "PED = (%ΔQd) ÷ (%ΔP), where %Δ = (New − Initial) ÷ Initial × 100%",
        "latex": [
          "\\text{PED} = \\frac{\\%\\Delta Q_{d}}{\\%\\Delta P}",
          "\\%\\Delta Q_{d} = \\frac{Q_{2} - Q_{1}}{Q_{1}} \\times 100\\%, \\quad \\%\\Delta P = \\frac{P_{2} - P_{1}}{P_{1}} \\times 100\\%"
        ],
        "note": "CIE 0455 严格使用初始值（Q1、P1）作为分母计算变化百分比，绝不使用 AP 经济学的中点公式；最终 PED 一般带负号，判断弹性类别时看绝对值 |PED|。"
      },
      {
        "label": "Five Official PED Categories · 2027–2029 五类弹性",
        "expr": "|PED| = 0 (perfectly inelastic), 0 < |PED| < 1 (inelastic), |PED| = 1 (unitary), |PED| > 1 (elastic), |PED| = ∞ (perfectly elastic)",
        "latex": [
          "\\left|\\text{PED}\\right| = 0 \\text{ (perfectly inelastic)}, \\quad 0 < \\left|\\text{PED}\\right| < 1 \\text{ (inelastic)}, \\quad \\left|\\text{PED}\\right| = 1 \\text{ (unitary)}",
          "\\left|\\text{PED}\\right| > 1 \\text{ (elastic)}, \\quad \\left|\\text{PED}\\right| = \\infty \\text{ (perfectly elastic)}"
        ],
        "note": "2027–2029 考纲明确要求完整掌握全部五种术语及其对应需求曲线形态：垂直线（0）、陡峭线（<1）、双曲线（=1）、平缓线（>1）、水平线（∞）。"
      },
      {
        "label": "Total Revenue & PED Link · 总收益与弹性联动律",
        "expr": "TR = P × Q; Elastic: P↓ ⇒ TR↑; Inelastic: P↑ ⇒ TR↑; Unitary: TR constant",
        "latex": [
          "\\text{TR} = P \\times Q",
          "\\left|\\text{PED}\\right| > 1: P\\downarrow \\Longrightarrow \\text{TR}\\uparrow, \\quad \\left|\\text{PED}\\right| < 1: P\\uparrow \\Longrightarrow \\text{TR}\\uparrow"
        ],
        "note": "总收益变动方向由比例更大的那一项主导：弹性大看销量（降价薄利多销增收），弹性小看价格（涨价销量微降仍增收），单位弹性两相抵消。"
      }
    ],
    "mechanisms": [
      {
        "title": "价格变动如何通过弹性传导至企业总收益（TR = P × Q）",
        "detail": "当商品存在大量相近替代品（|PED| > 1）时，企业小幅降价会吸引竞争对手的顾客转向，引发需求量更大比例的扩张（%ΔQd > |%ΔP|），销量扩张带来的增量收益超过单价下降的损失，总收益上升；反之，若商品为缺乏替代品的必需品或成瘾品（|PED| < 1），涨价仅导致需求量小幅收缩，单价上升主导结果，总收益增加。"
      },
      {
        "title": "时间维度与替代品如何动态改变 PED",
        "detail": "短期内消费者受既有消费习惯与设备锁定（如刚买燃油车、尚未找到替代品牌），需求往往较缺乏弹性；进入长期后，消费者有充足时间搜寻低价替代品、改变消费习惯或转向新技术（如换购电动车、改乘公共交通），需求会显著变得更富有价格弹性。"
      },
      {
        "title": "PED 对政府税收、企业竞争与工人就业的决策传导",
        "detail": "政府若以筹集财政收入为目标，会对缺乏弹性的商品（如烟草、燃油）征收间接税，因为销量收缩幅度小、税基稳固；若目标是抑制有害品消费，但需求缺乏弹性，则需更高税率配合宣传或监管。对企业而言，通过广告与品牌差异化降低 |PED| 可增强提价能力；若企业产品需求弹性大，加薪推高成本后难以提价转嫁，会直接限制工人加薪空间或引发裁员。"
      }
    ],
    "diagram": {
      "type": "igcse-ped-five-cases",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "Five Categories of Price Elasticity of Demand (PED)",
      "axes": "纵轴 Price (P) / 横轴 Quantity demanded (Qd)",
      "steps": [
        "1. 极端两类先定位：完全无弹性（PED = 0）画垂直于横轴的直线；完全弹性（|PED| = ∞）画平行于横轴的水平线。",
        "2. 常规三类看斜率与形状：缺乏弹性（<1）画较陡峭的向下倾斜需求曲线；富有弹性（>1）画较平缓的向下倾斜需求曲线；单一弹性（=1）画凸向原点的双曲线（任意点矩形面积 P × Q 恒等）。",
        "3. 结合收益矩形判断 TR：在价格从 P1 变为 P2 时，比较损失面积与新增面积，即可在图上直观证明降价或涨价是否增加企业总收益。"
      ],
      "caption": "CIE 0455 考试要求熟练识别与绘制五类 PED 需求曲线，并在矩形面积图上标示价格变动前后消费支出 / 企业总收益的增减区域。"
    },
    "apply": "Compute PED with the initial-value percentage method, link |PED| directly to TR = P × Q, and evaluate pricing or tax policies using time horizon and substitute availability（先用初始值法算准 PED 并归类，再绑定总收益变动与四类主体决策，Discuss 题结合长期弹性变化与估算误差展开双面评价）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：凡出现具体 P1→P2 与 Q1→Q2 数值，立刻用 (新−旧)/旧×100% 算出两个百分比再相除，务必检查是否把分子分母倒置，以及价格与销量是否符合需求定律（负号）。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义必须出现 responsiveness of quantity demanded to a change in price；解释某商品弹性大小时，用『决定因素 → 消费者能否轻易转向 → 需求量变动比例大/小』三步写全。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链与画图：绘制对比陡峭（inelastic）与平缓（elastic）的需求曲线并标出 P1、P2、Q1、Q2 及总收益矩形面积变化，写出『价格变动 → 需求量更大/更小比例变动 → TR 增减 → 利润与就业影响』完整链条。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论『企业降价能否增收』或『征税能否有效控烟』时，反面需指出：① 企业很难精确测算 PED 且数值会随时间与收入变动；② 总收益增加不等于利润（TR − TC）必然增加，因为增产会推高总成本；③ 长期需求会变得更具弹性。"
    ],
    "pitfall": "Confusing the AP midpoint formula with Cambridge's initial-value percentage formula, or assuming higher total revenue automatically guarantees higher profit.",
    "pitfalls": [
      "AP vs IGCSE 公式陷阱：AP 经济学常用中点公式，但 CIE 0455 官方阅卷标准一律采用初始值公式 (New − Old) ÷ Old × 100%，用错分母会导致 Paper 1 计算题精准落入干扰项。",
      "收益与利润混淆：PED 直接决定的是总收益（Total Revenue = P × Q）而非利润（Profit = TR − TC）；降价虽在弹性需求下增加 TR，但扩大产量会带来更高可变成本，利润未必上升。",
      "分子分母颠倒错误：高频错因是将 (%ΔP) ÷ (%ΔQd) 当作 PED，记住字母口诀『Q 在上、P 在下』，且正常需求曲线的 PED 必为负值（比较弹性大小看绝对值 |PED|）。",
      "把斜率等同于弹性：沿同一条向下倾斜的直线需求曲线，斜率虽然恒定，但高价区弹性大（|PED| > 1）、中点为单位弹性（|PED| = 1）、低价区弹性小（|PED| < 1）。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.6 · Price elasticity of demand (PED)"
      ]
    }
  },
  "igcse:2.7": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.7",
    "titleEn": "Price elasticity of supply (PES)",
    "titleZh": "供给价格弹性 (PES)",
    "concept": "Price elasticity of supply (PES) measures the responsiveness of the quantity supplied of a product to a change in its price, reflecting how quickly and cheaply firms can adjust output.",
    "conceptZh": "供给价格弹性（PES）衡量商品价格变动时企业调整产量的灵活程度。它解释了为何农产品、房屋等短期供给僵硬而价格剧烈波动，而库存充足、拥有闲置产能的制成品能迅速扩产；CIE 0455 2027–2029 新考纲同样要求掌握全部五类 PES 分类及对应直线供给曲线判别法。",
    "goal": "Calculate and interpret all five PES categories, draw PES supply diagrams, and explain the key determinants of supply responsiveness（掌握初始值法 PES 计算与五类供给弹性曲线特征，并能结合生产周期、库存、闲置产能与时间维度解释不同行业的供给弹性差异）。",
    "rule": "PES is positive and calculated via the initial-value percentage change formula; supply is more price elastic when production is quick, stocks are easily stored, spare capacity exists and firms have a longer time period to adjust（PES 按初始值百分比公式计算且为正值；生产周期短、易储存、有闲置产能、要素易流动且调整时间越长，供给就越富有弹性）。",
    "formulas": [
      {
        "label": "PES Initial-Value Formula · 供给价格弹性公式",
        "expr": "PES = (%ΔQs) ÷ (%ΔP), where %Δ = (New − Initial) ÷ Initial × 100%",
        "latex": [
          "\\text{PES} = \\frac{\\%\\Delta Q_{s}}{\\%\\Delta P}",
          "\\%\\Delta Q_{s} = \\frac{Q_{2} - Q_{1}}{Q_{1}} \\times 100\\%, \\quad \\%\\Delta P = \\frac{P_{2} - P_{1}}{P_{1}} \\times 100\\%"
        ],
        "note": "同 PED 一样，CIE 0455 严格用初始值（Q1、P1）作为分母；因价格与供给量同向变动，PES 恒为正数（完全无弹性时为 0）。"
      },
      {
        "label": "Five Official PES Categories · 五类供给弹性区间",
        "expr": "PES = 0 (perfectly inelastic), 0 < PES < 1 (inelastic), PES = 1 (unitary), PES > 1 (elastic), PES = ∞ (perfectly elastic)",
        "latex": [
          "\\text{PES} = 0 \\text{ (perfectly inelastic)}, \\quad 0 < \\text{PES} < 1 \\text{ (inelastic)}, \\quad \\text{PES} = 1 \\text{ (unitary)}",
          "\\text{PES} > 1 \\text{ (elastic)}, \\quad \\text{PES} = \\infty \\text{ (perfectly elastic)}"
        ],
        "note": "2027–2029 考纲完整涵盖全部五种类别；农产品、矿产和短期住房常属 inelastic，制成品常属 elastic。"
      },
      {
        "label": "Linear Supply Intercept Rule · 直线供给曲线交点速判律",
        "expr": "Cuts P-axis ⇒ PES > 1; Through origin ⇒ PES = 1; Cuts Q-axis ⇒ PES < 1",
        "latex": [
          "\\text{Cuts } P\\text{-axis} \\Longrightarrow \\text{PES} > 1, \\quad \\text{Through origin} \\Longrightarrow \\text{PES} = 1",
          "\\text{Cuts } Q\\text{-axis} \\Longrightarrow 0 < \\text{PES} < 1"
        ],
        "note": "剑桥 Paper 1 高频神技：判别直线供给曲线弹性不要光凭肉眼看陡缓，看延长线与坐标轴的交点（交 P 轴弹性大，过原点等于 1，交 Q 轴弹性小）！"
      }
    ],
    "mechanisms": [
      {
        "title": "农业初级产品与工业制成品的 PES 结构性分化",
        "detail": "农产品（如咖啡豆、草莓）受自然生长周期制约（需数月甚至数年成熟），且易腐烂难以长期囤积，导致价格上涨时农户无法迅速增加供给，PES < 1；工业制成品可借助机器自动化快速加班增产，且易于仓储调货，价格上升能引发供给量大幅扩张，PES > 1。"
      },
      {
        "title": "短期（Short Run）向长期（Long Run）过渡对 PES 的放大效应",
        "detail": "在即时极短期，产量被既有库存或场馆座位数锁死（PES ≈ 0）；在短期，企业仅能调整原材料与加班工时等可变要素，产能受厂房规模限制（PES 偏小）；进入长期后，企业可新建工厂、购置设备、培训熟练工人，且新厂商得以进入行业，因此长期供给显著比短期更富有价格弹性。"
      },
      {
        "title": "PES 如何影响市场价格波动与企业应对能力",
        "detail": "当市场需求激增时，若供给高度缺乏弹性（曲线陡峭），大部分冲击只能通过价格暴涨来消化而销量增幅有限；反之，若企业通过保持灵活库存、提升生产要素流动性与技术自动化来提高 PES，便能在涨价时迅速扩产抢占利润、在跌价时及时减产止损。"
      }
    ],
    "diagram": {
      "type": "igcse-pes-five-cases",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "Five Categories of Price Elasticity of Supply (PES)",
      "axes": "纵轴 Price (P) / 横轴 Quantity supplied (Qs)",
      "steps": [
        "1. 先画两条极端供给线：垂直线表示完全无弹性（PES = 0，供给固定），水平线表示完全弹性（PES = ∞，既定价格下可无限供给）。",
        "2. 再画原点直线：任何从原点 (0,0) 出发的向上倾斜直线供给曲线都表示单一弹性（PES = 1）。",
        "3. 最后区分弹性与无弹性：延长线交于纵轴正半轴的直线表示富有弹性（PES > 1），交于横轴正半轴的直线表示缺乏弹性（0 < PES < 1）。"
      ],
      "caption": "判别直线供给曲线弹性的黄金法则是观察曲线与坐标轴的交点位置，而非单纯凭视觉角度猜测。"
    },
    "apply": "Compute PES with initial values, verify the positive sign, use axis intercepts to judge linear diagrams, and strictly separate supply-side PES determinants from demand-side PED determinants（算 PES 用初始值且必为正号，看图用坐标轴交点法，分析原因严防把消费者侧的 PED 因素混入生产者侧的 PES）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：先排除把『替代品多、必需品、占收入比重』等 PED 决定因素张冠李戴的干扰项；计算题核对初始值分母与正号，曲线题看交 P 轴、过原点还是交 Q 轴。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义写出 responsiveness of quantity supplied to a change in price；解释农产品或房屋供给缺乏弹性时，紧扣『生产周期长』『难储存/不可腐败库存』『土地或技能资源受限』得分点。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链与画图：绘制陡峭（交 Q 轴）与平缓（交 P 轴）的供给曲线对比图，分析『技术进步 / 增建仓库 / 提升要素流动性 → 价格上升时更快更低成本扩产 → %ΔQs > %ΔP → PES 变大』。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：例如讨论『企业是否总希望 PES 更大』，正面写高 PES 便于涨价时多供增利、跌价时快速减产避损；反面指出维持高 PES 往往意味着持有昂贵闲置产能或高额仓储成本，可能拉高平均成本、压低利润，具体取决于行业需求波动幅度与产品保质期。"
    ],
    "pitfall": "Confusing determinants of PED (such as consumer substitutes or necessities) with determinants of PES (production time, stocks, spare capacity and factor mobility).",
    "pitfalls": [
      "PED 与 PES 决定因素混用：考官报告最常见失分是写『面包供给无弹性因为面包是必需品』——必需品决定的是消费者需求弹性（PED），决定供给弹性（PES）的是生产周期、库存能力、闲置产能与要素流动性。",
      "误认过原点陡峭直线为无弹性：许多学生以为只要供给曲线画得陡就是 PES < 1；实际上任何穿过原点的直线供给曲线无论多陡或多缓，其 PES 均严格等于 1。",
      "PES 算出负号：不同于需求定律导致 PED 为负，供给定律决定价格与供给量同向变动，因此 PES 必定为正值（或 0），若出现负号应立即检查减法顺序。",
      "混淆生产与消费储存：判断 storability 时要看生产者能否把成品或原料低成本囤放并在涨价时迅速投放市场，而非消费者家里能不能囤货。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.7 · Price elasticity of supply (PES)"
      ]
    }
  },
  "igcse:2.8": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.8",
    "titleEn": "Market economic system",
    "titleZh": "市场经济体制",
    "concept": "Market economic system describes an economy that allocates scarce resources primarily through private ownership and the market forces of demand and supply via the price mechanism, with minimal or no government intervention.",
    "conceptZh": "市场经济体制依托私有产权、消费者主权与利润激励，由供求力量和价格机制自动解答『生产什么、如何生产、为谁生产』三大基本经济问题。掌握其高效响应与创新激励等优势，以及公共品缺失、外部环境成本与贫富悬殊等缺陷，是衔接 2.9 市场失灵与 2.10 混合经济的必经桥梁。",
    "goal": "Define the market economic system and evaluate its advantages and disadvantages in allocating scarce resources（精准定义市场经济体制与价格机制运作逻辑，并从效率、选择、创新、公平与环境可持续性等维度全面辩证评估其利弊）。",
    "rule": "In a market economic system, the price mechanism and profit motive promote efficiency, choice and rapid response to consumer sovereignty, but unregulated markets produce inequality, monopolies, missing public goods and unsustainable environmental damage（市场经济借价格机制与利润激励实现高效配置、多元选择与创新，但缺乏监管时会衍生贫富悬殊、私人垄断、公共品缺失及环境外部破坏）。",
    "formulas": [
      {
        "label": "Price Signal Reallocation Chain · 价格信号配置链",
        "expr": "Consumer Demand ↑ ⇒ Price ↑ ⇒ Profit Incentive ↑ ⇒ Factors of Production Move In",
        "latex": [
          "D\\uparrow \\Longrightarrow P\\uparrow \\Longrightarrow \\text{Profit}\\uparrow \\Longrightarrow \\text{Resources reallocated into market}",
          "D\\downarrow \\Longrightarrow P\\downarrow \\Longrightarrow \\text{Profit}\\downarrow \\Longrightarrow \\text{Resources leave market}"
        ],
        "note": "价格机制无需中央计划指令即可自动完成『生产什么』的动态调整，体现消费者主权。"
      },
      {
        "label": "Three Allocation Questions in Market Economy · 三大问题解答机制",
        "expr": "What: Consumer demand; How: Lowest-cost method; For whom: Willingness & ability to pay",
        "latex": [
          "\\text{What: } D \\text{ (Consumer sovereignty)}, \\quad \\text{How: Lowest } \\text{ATC} \\text{ (Profit motive)}",
          "\\text{For whom: Ability and willingness to pay (Income and Wealth)}"
        ],
        "note": "『为谁生产』取决于支付能力而非基本需要，这是市场经济导致低收入群体难以获得必需品与医疗教育的根源。"
      }
    ],
    "mechanisms": [
      {
        "title": "价格机制与消费者主权的自动配置传导",
        "detail": "当消费者偏好转向新产品（如新能源出行）时，该市场需求右移推高均衡价格，利润空间扩大向企业发出清晰信号；逐利厂商随即扩产并将劳动力与资本从衰退行业转移至高需求行业，而未能满足消费者需求的高成本低效企业则因亏损被淘汰。"
      },
      {
        "title": "竞争与利润激励如何驱动效率与创新",
        "detail": "在众多私营企业相互争夺顾客的环境下，为了留住消费者并赚取利润，企业必须压低生产成本（采用高效生产方式）、提高产品质量、扩充品种选择并持续投入研发创新；消费者因而享受相对更低价格与更丰富的商品。"
      },
      {
        "title": "无监管市场为何引发环境不可持续与社会失衡",
        "detail": "由于企业和消费者在做决策时仅计算自身私人成本与私人收益，既不愿为无法收费的公共品（如路灯、国防）买单，也不会把排污、砍伐森林等外部成本计入价格；同时资源只流向有购买力的群体，引发严重贫富差距与生态环境退化。"
      }
    ],
    "diagram": {
      "type": "igcse-market-system",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Resource Allocation in a Market Economic System",
      "axes": "概念结构：消费者主权 ↔ 价格机制（供求信号）↔ 私营企业利润激励与利弊权衡",
      "steps": [
        "1. 左侧消费者通过支出偏好释放需求信号（Consumer sovereignty），直接牵引市场价格变动。",
        "2. 中央价格机制（Price mechanism）将价格涨跌转化为利润信号，引导有限生产要素自动流向高需求、高效率领域。",
        "3. 下方呈现双面结果：正向带来效率、选择与创新，负向暴露出公共品缺失、外部环境破坏、垄断风险与收入不平等。"
      ],
      "caption": "本图为概念逻辑框架，用于帮助梳理市场经济如何依托价格机制运转及其引发市场失灵的结构根源。"
    },
    "apply": "Anchor Paper 2 answers in the price mechanism, consumer sovereignty and profit incentive, then balance efficiency gains against market failure, inequality and sustainability concerns（答题紧扣价格机制、消费者主权与利润激励三大支点，评估题将效率与选择优势与市场失灵、分配不公及环境可持续缺陷对称权衡）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：辨别市场经济与混合/计划经济的关键看『谁拥有资源』以及『价格由供求还是政府决定』；看到公共品缺失、河流污染或垄断高价，立刻归类为市场经济的劣势。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义市场经济必须涵盖『private sector ownership』『allocation via demand, supply / price mechanism』『minimal or no government intervention』三大要素。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析『价格机制如何重配资源』时，完整写出『需求增加 → 价格上升 → 利润激励增强 → 厂商增加产出并吸引要素流入 → 旧行业要素流出』；说明优势时把竞争关联到降成本、提质量与多选择。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论『消费者是否总能在市场经济中获益』或『某行业应由私人还是公共部门经营』时，正面讲竞争低价、高质、创新与消费者主权，反面讲私人垄断抬价、忽视环保外部成本、穷人缺乏支付能力及公共品无人供给；收尾指出实际效果取决于市场竞争程度（是否形成垄断）及该产品是否具有显著外部性。"
    ],
    "pitfall": "Assuming a market economic system automatically achieves low prices and fair outcomes, while ignoring monopoly power, environmental external costs and unequal ability to pay.",
    "pitfalls": [
      "把市场经济等同于完全竞争：现实中缺乏监管的市场经济极易因企业兼并或进入壁垒演化出私人垄断（monopoly），反而导致限产、高价与选择减少，并非永远低价高效。",
      "忽略『为谁生产』的支付能力门槛：市场经济只回应『有效需求』（willingness AND ability to pay），低收入群体即使急需医疗或基本食品，也会因无力支付而被市场排除在外。",
      "遗漏环境可持续性视角：2027–2029 新考纲强调 sustainability，评述市场经济劣势时务必点明私企为压缩私人成本而过度开采自然资源、排放污染导致不可持续发展。",
      "混淆现实经济与纯市场经济：现实中几乎不存在完全零政府干预的纯市场经济，绝大多数国家属于混合经济（2.10），答题时需清晰区分理论上的市场经济体制特征。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.8 · Market economic system"
      ]
    }
  },
  "igcse:2.9": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.9",
    "titleEn": "Market failure",
    "titleZh": "市场失灵",
    "concept": "Market failure occurs when the market mechanism fails to allocate scarce resources efficiently, resulting in over-consumption, under-consumption, non-provision or restricted supply.",
    "conceptZh": "市场失灵是指仅靠自由市场供求与价格机制无法实现资源最优配置的状态。CIE 0455 2027–2029 新考纲将全部 10 个核心术语（含新增的 monopoly）、四大失灵成因及对应的资源错配后果（过度消费、消费不足、公共品不提供、垄断限产抬价）明确列出，并强调结合环境可持续性作答；同时明确注明**不要求绘制市场失灵的供求外部性曲线图**。",
    "goal": "Define market failure and its ten key concepts, explain its causes and resource-misallocation consequences, and integrate environmental sustainability（精准掌握市场失灵及十大关联术语，厘清四大失灵成因与资源错配后果，并熟练运用私人、外部与社会成本收益公式进行案例分析）。",
    "rule": "Market failure arises when decisions consider only private costs and benefits rather than social costs (PC + EC) and social benefits (PB + EB), when non-excludable public goods go unprovided, or when a monopoly restricts supply to raise prices（市场失灵源于经济主体只计私人成本收益而忽视社会成本与社会收益、公共品因搭便车无人供给，或垄断者限产抬价；CIE 0455 不要求画外部性供求曲线图）。",
    "formulas": [
      {
        "label": "Social Cost Identity · 社会成本恒等式",
        "expr": "Social Cost (SC) = Private Cost (PC) + External Cost (EC)",
        "latex": [
          "\\text{SC} = \\text{PC} + \\text{EC}",
          "\\text{EC} > 0 \\Longrightarrow \\text{SC} > \\text{PC} \\Longrightarrow \\text{Over-production / Over-consumption}"
        ],
        "note": "当存在污染、拥堵或生态破坏等外部成本（EC > 0）时，市场价格过低、产出过多，威胁环境可持续性。"
      },
      {
        "label": "Social Benefit Identity · 社会收益恒等式",
        "expr": "Social Benefit (SB) = Private Benefit (PB) + External Benefit (EB)",
        "latex": [
          "\\text{SB} = \\text{PB} + \\text{EB}",
          "\\text{EB} > 0 \\Longrightarrow \\text{SB} > \\text{PB} \\Longrightarrow \\text{Under-production / Under-consumption}"
        ],
        "note": "教育与疫苗具有显著外部收益（EB > 0）且消费者常低估自身长远收益，因此自由市场下供给与消费均低于社会最优水平。"
      },
      {
        "label": "Socially Desirable Decision Rule · 社会净收益判据",
        "expr": "Socially beneficial if Social Benefit (SB) > Social Cost (SC)",
        "latex": [
          "\\text{PB} + \\text{EB} > \\text{PC} + \\text{EC} \\Longleftrightarrow \\text{SB} > \\text{SC}"
        ],
        "note": "Paper 2 Discuss 题（如『是否应扩建机场 / 砍伐雨林 / 建防洪堤』）的终极评价框架：逐项拆解 PB、EB 与 PC、EC 并比较 SB 与 SC。"
      }
    ],
    "mechanisms": [
      {
        "title": "外部成本、有害品与环境不可持续导致的过度消费",
        "detail": "工厂排污、燃油车尾气或吸烟者在决策时仅承担自身私人成本（原料、油费或烟价），不承担周边居民健康受损、气候变暖及水土污染等外部成本（EC > 0），且消费者往往低估有害品的长期危害，结果市场价格偏低、资源过度流向高污染与有害品行业。"
      },
      {
        "title": "外部收益、有益品导致的消费不足与公共品非提供",
        "detail": "接种疫苗或接受教育不仅提升个人健康与收入（PB），还阻断传染病传播、提升全社会劳动生产率（EB > 0）；但个体只愿为私人收益付费且信息不足，导致有益品消费不足。对路灯、国防等公共品而言，因具备非排他性与非竞争性，搭便车者（free-riders）不付费也能享用，私企完全无利可图而彻底拒绝提供（non-provision）。"
      },
      {
        "title": "垄断权力滥用（Abuse of monopoly power）引发的资源错配",
        "detail": "作为市场唯一卖家，垄断企业面对高进入壁垒缺乏竞争压力，为追逐高额利润往往人为限制供给量（restricted supply）并抬高售价（higher prices），使愿意按高于生产成本的价格购买的消费者被挤出市场，同时可能削弱创新动力与产品质量。"
      }
    ],
    "diagram": {
      "type": "igcse-market-failure",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Causes & Consequences of Market Failure (No D&S Externality Diagram Required)",
      "axes": "概念矩阵：四大成因（公共品 / 有益品 / 有害品与外部成本 / 垄断）→ 四大资源错配结果",
      "steps": [
        "1. 公共品（非排他 + 非竞争）→ 搭便车导致私企零盈利 → 完全不提供（Non-provision）。",
        "2. 有益品与正外部性（SB > PB）→ 个人低估收益且忽视第三方受益 → 消费与生产不足（Under-consumption）。",
        "3. 有害品与负外部性（SC > PC）→ 忽视第三方与环境伤害 → 过度消费（Over-consumption）；垄断缺乏竞争 → 限产高价（Restricted supply & higher prices）。"
      ],
      "caption": "2027–2029 官方考纲明确声明：市场失灵不要求绘制供求外部性曲线图（MSC/MPC/MSB），请聚焦四大成因、十大术语与社会成本收益分析。"
    },
    "apply": "Memorise all ten 2.9.2 definitions accurately, pair each failure cause with its exact misallocation outcome, and evaluate major projects by comparing social benefits (PB + EB) against social costs (PC + EC)（熟背十大术语并精准匹配四大错配后果，大型工程或环保争议题用『私人+外部=社会』框架做成本收益权衡，严禁浪费时间画超纲的 MSC/MSB 图）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：先锁准第三方受影响方向（伤害第三方=外部成本，惠及第三方=外部收益），再验证资源错配词汇：公共品必配 non-provision，有益品配 under-consumption，有害品配 over-consumption，垄断配 restricted supply & higher prices。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义 external cost/benefit 务必写出『third parties not directly involved in production or consumption』；定义 public good 必须同时写出『non-excludable』和『non-rival』两个词；定义 merit/demerit good 要兼顾『外部性』与『消费者低估益处/危害』。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析『为何开采石油/扩建机场存在市场失灵』时，明确拆分私人成本（钻井、建材）与具体外部成本（空气污染、温室气体、栖息地破坏、交通拥堵），写出 SC = PC + EC > PC → 企业忽视 EC → 产出过度导致环境退化与资源错配。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：面对『是否应允许砍伐雨林 / 扩建机场』等讨论题，一面列出私人收益与外部收益（就业、税收、旅游便利），另一面列出私人成本与外部成本（生态破坏、噪音、全球变暖与机会成本）；AO3 收尾指出最终决策取决于社会总收益（SB）是否大于社会总成本（SC），以及外部成本难以精确货币化估算和短期经济收益与长期环境可持续性的权衡。"
    ],
    "pitfall": "Drawing out-of-syllabus MSC/MSB externality diagrams or confusing public goods (non-excludable and non-rival) with publicly funded merit goods like healthcare and state schools.",
    "pitfalls": [
      "2027–2029 考纲边界与 AP 陷阱：CIE 0455 考纲明确加注『demand and supply diagrams relating to market failure are not required』，切勿套用 AP/A-Level 的 MSC/MPC/MSB 与无谓损失三角形浪费时间。",
      "把免费公立教育/医疗误当成公共品：公立学校和医院虽然常由政府提供，但它们具有排他性（可收费拒入）和竞争性（学位/病床有限），因此属于有益品（merit goods），而非公共品（public goods）。",
      "把外部成本误当成私人成本：工厂支付给工人的工资、购买原料的支出或吸烟者自己买烟花的钱都是私人成本（private costs）；只有强加给未参与交易的第三方（如二手烟受害者、下游渔民）的损害才是外部成本。",
      "把公共品与自由物品（free goods）混为一谈：公共品（如防洪堤、国防）消耗稀缺资源并有机会成本，属于经济物品；自由物品（如阳光）不消耗资源且无机会成本。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.9 · Market failure"
      ]
    }
  },
  "igcse:2.10": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 2 · Topic 2.10",
    "titleEn": "Mixed economic system",
    "titleZh": "混合经济体制",
    "concept": "Mixed economic system describes an economy that combines private-sector market forces with public-sector government intervention to enjoy market efficiency while correcting market failure and promoting fairness.",
    "conceptZh": "混合经济体制结合了私人部门的价格机制与公共部门的政府干预，旨在兼得市场竞争效率与纠偏市场失灵之利。CIE 0455 2027–2029 新考纲新增了『评估混合经济体制的利弊』考点，并要求对四大核心干预工具（最高限价、最低限价、间接税、补贴）能够**画图与算图**，对另外五大工具（监管、私有化、国有化、直接提供、自然资源配额）掌握定义与优缺点。",
    "goal": "Evaluate the mixed economic system, draw and interpret four key price/tax/subsidy intervention diagrams, and assess non-price tools including resource quotas（全面评析混合经济利弊，熟练绘制并定量解读最高限价、最低限价、间接税与补贴四类必考图，并掌握监管、私有化、国有化、直接提供与自然资源配额的纠偏逻辑与局限）。",
    "rule": "Effective price ceilings sit below equilibrium (creating shortages) and price floors sit above equilibrium (creating surpluses); indirect taxes shift supply upwards/left while subsidies shift supply downwards/right, and policy effectiveness depends heavily on PED and opportunity cost（有效最高限价低于均衡致短缺，有效最低限价高于均衡致过剩；间接税令供给左上移、补贴令供给右下移，干预实效高度取决于需求弹性与政府预算机会成本）。",
    "formulas": [
      {
        "label": "Binding Price Controls · 有效限价失衡公式",
        "expr": "Effective Max Price: Pmax < Pe ⇒ Shortage = Qd − Qs; Effective Min Price: Pmin > Pe ⇒ Surplus = Qs − Qd",
        "latex": [
          "P_{\\text{max}} < P_{e} \\Longrightarrow Q_{d} > Q_{s} \\text{ (Shortage} = Q_{d} - Q_{s}\\text{)}",
          "P_{\\text{min}} > P_{e} \\Longrightarrow Q_{s} > Q_{d} \\text{ (Surplus} = Q_{s} - Q_{d}\\text{)}"
        ],
        "note": "若最高限价定在均衡价之上，或最低限价定在均衡价之下，则市场仍停留在原均衡，限价完全无效（non-binding）。"
      },
      {
        "label": "Indirect Tax Revenue & Burden · 间接税收入与税负分摊",
        "expr": "Per-unit tax = P2 − Pproducer; Total tax revenue = (P2 − Pproducer) × Q2; Consumer burden = P2 − Pe; Producer burden = Pe − Pproducer",
        "latex": [
          "\\text{Tax per unit} = P_{2} - P_{\\text{producer}}, \\quad \\text{Total Tax Revenue} = (P_{2} - P_{\\text{producer}}) \\times Q_{2}",
          "\\text{Consumer burden} = P_{2} - P_{e}, \\quad \\text{Producer burden} = P_{e} - P_{\\text{producer}}"
        ],
        "note": "P_producer 是新均衡产量 Q2 在原供给曲线 S1 上对应的价格；当需求越缺乏弹性，消费者承担的税负比例（P2 − Pe）越高。"
      },
      {
        "label": "Subsidy Shift Chain · 政府补贴传导链",
        "expr": "Subsidy ⇒ Production cost ↓ ⇒ S1 → S2 (right) ⇒ Market price ↓, Quantity ↑",
        "latex": [
          "\\text{Subsidy} \\Longrightarrow \\text{Cost}\\downarrow \\Longrightarrow S_{1} \\rightarrow S_{2} \\Longrightarrow P\\downarrow, \\quad Q\\uparrow"
        ],
        "note": "补贴总额 = 单位补贴 × 新均衡产量 Q2，需评估政府财政的机会成本（如减少医疗教育支出）。"
      }
    ],
    "mechanisms": [
      {
        "title": "最高限价与最低限价引发的供求失衡与副作用",
        "detail": "政府为保障低收入群体购买基本食品或租房，将最高限价定于均衡价之下，导致需求扩张、供给收缩，出现 Qd > Qs 的短缺，进而诱发排队配给、偷工减料或非法高价黑市；反之，最低限价高于均衡价会刺激供给扩张、抑制需求，造成 Qs > Qd 的过剩，往往迫使政府出资收购过剩农产品。"
      },
      {
        "title": "间接税与补贴通过供给曲线移动纠偏外部性",
        "detail": "对含糖饮料、香烟或高碳燃料征收间接税会增加企业单位成本，供给曲线向左上方移动，新均衡价格上升、交易量下降，将部分外部成本内部化；对公交、太阳能或疫苗发放补贴则会降低成本，供给曲线向右下方移动，价格下降、消费量扩大，推动有益品与绿色能源普及。"
      },
      {
        "title": "监管、配额、直接提供与所有权转换的综合治理",
        "detail": "对外部危害极高或价格机制失灵的领域，政府可颁布法规（禁排毒物、设定法定饮酒年龄）、实施自然资源开采配额（如渔业捕捞配额保护可持续生态）或直接免费提供公共品与基础教育；此外，通过国有化接管自然垄断防止暴利，或通过私有化引入竞争激励提升原国企效率。"
      }
    ],
    "diagram": {
      "type": "igcse-govt-intervention",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "Government Intervention Diagrams: Price Controls, Indirect Tax & Subsidy",
      "axes": "纵轴 Price (P) / 横轴 Quantity (Q)",
      "steps": [
        "1. 限价图：标清原均衡 (Pe, Qe)；最高限价水平线画在 Pe 下方并标出短缺 (Qd − Qs)；最低限价水平线画在 Pe 上方并标出过剩 (Qs − Qd)。",
        "2. 间接税图：将供给曲线从 S1 向左上方平移至 S2，新均衡为 (P2, Q2)；自 Q2 向下找 S1 对应价 P_producer，竖直距离 (P2 − P_producer) 为单位税额，阴影矩形为总税收。",
        "3. 补贴图：将供给曲线从 S1 向右下方平移至 S2，新均衡价格下降（P2 < Pe）、数量上升（Q2 > Qe）。"
      ],
      "caption": "2.10 是全书画图密度最高的单元之一，考试必须确保坐标轴、原曲线、移动方向箭头、新旧均衡点及短缺/过剩/税收区间标注完整。"
    },
    "apply": "Check whether price controls are binding before reading disequilibrium, locate the vertical distance between S1 and S2 at Q2 for tax revenue, and always evaluate intervention using PED, opportunity cost and government failure（限价题先核是否有效再算短缺/过剩，间接税图在 Q2 处量取两供给线竖直距离算税收，讨论题紧扣需求弹性、机会成本与政府失灵风险）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：限价题必算 Qd − Qs（短缺）或 Qs − Qd（过剩），切勿只算 Qe 与 Qs 之差；间接税题务必用新均衡数量 Q2 乘以两供给曲线之间的垂直税额，分清消费者负担（P2 − Pe）与生产者负担（Pe − P_producer）。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义最高/最低限价时点明『legal maximum/minimum price』及有效条件（below / above equilibrium）；定义私有化与国有化紧扣『transfer of ownership between public and private sector』。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链与画图：规范画出 S1→S2 移动或限价水平线并写清文字链条，例如『补贴公交 → 运营成本下降 → 供给右移 → 票价降低、客流扩张 → 减少私家车拥堵与碳排放外部成本』。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：评价任意政府干预（食品限价、烟酒税、公交补贴、私有化）时，反面必写四张王牌：① 需求弹性限制（如成瘾品无弹性，间接税降消费效果小且具累退性伤穷人）；② 财政机会成本（补贴占用了教育医疗经费）；③ 信息不完全与政府失灵（误估外部成本导致征税过轻或过重）；④ 副作用（黑市、监管执法成本高、企业拿补贴后懈怠不降成本）。"
    ],
    "pitfall": "Calculating indirect tax revenue using the old equilibrium quantity (Qe) instead of the new quantity (Q2), or measuring a price-ceiling shortage as (Qe − Qs) instead of (Qd − Qs).",
    "pitfalls": [
      "最高限价短缺量算错：设最高限价低于均衡后，价格下跌同时引起供给收缩（Qe→Qs）和需求扩张（Qe→Qd），市场总短缺量是 Qd − Qs，而非仅仅是产量下降量 Qe − Qs。",
      "间接税税收与单位税看错：单位税额是新产量 Q2 处 S2 与 S1 的垂直距离（P2 − P_producer），而非价格涨幅（P2 − Pe）；总税收用新销量 Q2 而非原销量 Qe 相乘。",
      "把最高限价画在均衡之上、最低限价画在均衡之下：这是最高频的直觉陷阱——记口诀『最高限价往下压（压低物价，画在下面），最低限价往上托（托住价格，画在上面）』。",
      "忽视间接税与补贴的累退性与机会成本：Paper 2 Discuss 题若只谈纠正外部性而遗漏政府预算机会成本或穷人税负占比更高，很难拿满 AO3 高分。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 2 · The allocation of resources",
        "Topic 2.10 · Mixed economic system"
      ]
    }
  },
  "igcse:3.1": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 3 · Topic 3.1",
    "titleEn": "Money and banking",
    "titleZh": "货币与银行",
    "concept": "Money is any item generally acceptable as a means of payment, and commercial and central banks channel funds, facilitate payments and maintain stability across the financial system.",
    "conceptZh": "货币是克服物物交换『需求双重巧合』难题的现代交易基石，而商业银行与中央银行则构成了微观金融体系的两大核心支柱：商业银行面向家庭和企业开展存贷与支付中介服务以赚取利润，中央银行则代表国家发行货币、执行货币政策、监管银行业并充当最后贷款人。",
    "goal": "Explain the forms, functions and characteristics of money and contrast the roles and importance of central banks and commercial banks（清晰区分货币的形式、四大职能与核心特征，并精准对比中央银行与商业银行在服务对象、发钞权、货币政策及金融稳定中的角色差异）。",
    "rule": "Money performs four functions and relies on key characteristics led by general acceptability, while commercial banks intermediate deposits and loans for profit and the central bank issues currency, sets monetary policy and safeguards the banking system（货币借普遍接受等特征履行四大职能；商业银行面向公众存贷盈利，中央银行面向政府与商行统筹发钞、货币政策与最后贷款人护航）。",
    "formulas": [
      {
        "label": "Commercial Bank Intermediation · 商业银行利差与中介链",
        "expr": "Interest Spread = Lending Rate − Deposit Rate > 0; Deposits ⇒ Commercial Banks ⇒ Loans",
        "latex": [
          "\\text{Interest Spread} = r_{\\text{lending}} - r_{\\text{deposit}} > 0",
          "\\text{Household Deposits} \\Longrightarrow \\text{Commercial Banks} \\Longrightarrow \\text{Loans to Firms and Households}"
        ],
        "note": "商业银行在追求盈利（放贷赚取较高利息）与保持流动性（留足现金应付储户随时提现）之间必须取得平衡。"
      },
      {
        "label": "Central Bank Policy Transmission · 央行利率传导机制",
        "expr": "Central Bank Base Rate ↑ ⇒ Commercial Bank Rates ↑ ⇒ Borrowing ↓, Spending ↓",
        "latex": [
          "r_{\\text{central bank}}\\uparrow \\Longrightarrow r_{\\text{commercial banks}}\\uparrow \\Longrightarrow \\text{Borrowing}\\downarrow, \\quad \\text{Spending}\\downarrow"
        ],
        "note": "中央银行不直接向普通家庭放房贷，而是通过调整基准利率与监管间接调控商业银行信贷供给。"
      }
    ],
    "mechanisms": [
      {
        "title": "货币职能与特征如何支撑现代分工与信用经济",
        "detail": "当货币具备普遍接受、可分、便携与供给有限等特征时，它作为『交换媒介』消除了物物交换的高昂搜寻成本，作为『价值尺度（unit of account）』统一商品标价便于比较价值，作为『价值储藏』支持家庭积累储蓄，作为『延期支付标准』促成赊销与贷款，从而支撑起大规模专业化生产与贸易。"
      },
      {
        "title": "商业银行的金融中介与盈利—流动性权衡",
        "detail": "商业银行汇集家庭零散储蓄存款，打包转化为对企业的设备投资贷款与对家庭的按揭贷款，借此推动经济增长并依靠存贷利差盈利。但长期贷款不易立刻变现，若放贷过于激进，一旦出现集中提现便会面临流动性危机，因此商业银行必须兼顾盈利性（profitability）与流动性（liquidity）。"
      },
      {
        "title": "中央银行如何稳定币值与捍卫金融体系信心",
        "detail": "当通货膨胀高企威胁货币的『价值储藏』和『普遍接受』功能时，中央银行通过加息等紧缩货币政策抑制过度借贷与总需求；当个别商业银行突发流动性短缺时，央行作为『最后贷款人』提供应急贷款，阻断储户恐慌蔓延，避免系统性银行倒闭。"
      }
    ],
    "diagram": {
      "type": "igcse-money-banking",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Money Functions & Two-Tier Banking System (Central vs Commercial Banks)",
      "axes": "概念结构：央行顶层调控 → 商业银行存贷中介 → 家庭与企业及货币四大职能",
      "steps": [
        "1. 顶层中央银行（国有非盈利）：发钞、制定货币政策（调息）、充当政府银行与商业银行的最后贷款人，并监管银行体系。",
        "2. 中层商业银行（多为私营盈利）：吸收家庭和企业存款、发放贷款与按揭、处理转账支付并提供外汇与咨询服务。",
        "3. 底层货币运作：现金与银行存款共同履行交换媒介、价值尺度、价值储藏和延期支付标准四大职能。"
      ],
      "caption": "清晰区分央行（面向政府与商行）与商行（面向家庭与企业）的职责分工，是 Section 3.1 的核心拿分点。"
    },
    "apply": "Distinguish money's functions (what money does) from its characteristics (qualities an item needs), and contrast central banks with commercial banks across ownership, clients and policy powers（严防混淆货币职能与货币特征，并从所有权、客户群体、发钞权和政策职能四维度精准区隔央行与商行）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：看到『分期付款、借款、赊账』锁死 standard for deferred payments；看到『通胀破坏购买力』锁死 store of value 与 general acceptability；看到『给陷入挤兑的商行应急贷款』锁死 central bank / lender of last resort。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：解释商业银行或中央银行职能时，每个职能需配一句具体作用（如『lender of last resort → lends to commercial banks in temporary liquidity difficulty to prevent collapse』），切忌只甩名词清单。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析『为何银行存款而非黄金或信用卡属于货币』或『央行限制商行放贷的原因』时，将信贷扩张串联到总需求、通胀、进口与经常账户赤字以及金融风险。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论『某种物品（如金戒指、加密货币）能否充当货币』时，对照全部四大职能与七大特征正反论证（如便携稀缺但不可分、价格剧烈波动损价值储藏且缺乏普遍接受）；讨论『央行提高利率或限制放贷是否利大于弊』时，权衡抑通胀防坏账与抑制投资增长之间的取舍。"
    ],
    "pitfall": "Confusing functions of money (what money does) with characteristics of money (properties it possesses), or mistakenly classifying credit cards as money.",
    "pitfalls": [
      "职能（Functions）与特征（Characteristics）混写：题目问 functions 时写 portable/durable 得零分！职能只有 4 个（medium of exchange、measure of value/unit of account、store of value、standard for deferred payments）；特征才是普遍接受、耐用、便携、可分、稀缺等。",
      "误把信用卡（credit cards）当作货币：现金与商业银行活期存款才是货币形式；信用卡只是允许持卡人先消费后还款的短期借贷工具（依托延期支付标准），本身并非货币。",
      "混淆央行与商行的服务对象：中央银行不接受普通家庭的个人储蓄存款、也不直接向私营小企业发放商业贷款，它的客户只有政府与商业银行。",
      "误以为现金是最主要货币形式：在现代经济体中，按交易金额衡量，商业银行电子存款（bank deposits）在货币总量与日常大额支付中的占比远高于实体纸币和硬币。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 3 · Microeconomic decision-makers",
        "Topic 3.1 · Money and banking"
      ]
    }
  },
  "igcse:3.2": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 3 · Topic 3.2",
    "titleEn": "Households",
    "titleZh": "家庭的经济决策",
    "concept": "Disposable income is divided between household spending and saving, while borrowing allows current expenditure to exceed income; all three decisions depend on income, rate of interest, confidence, age and culture.",
    "conceptZh": "家庭是微观经济中消费需求与储蓄资金的主要来源，需要在『当前消费（spending）』『未来储蓄（saving）』与『信用借贷（borrowing）』三者间权衡。CIE 0455 2027–2029 新考纲正式确立了决定家庭财务决策的五大官方影响因素：收入（income）、利率（rate of interest）、信心（confidence），以及新增的年龄（age）与文化（culture）。",
    "goal": "Analyse how income, rate of interest, confidence, age and culture influence household spending, saving and borrowing, and calculate the savings ratio（系统掌握 2027–2029 五大官方影响因素如何驱动家庭支出、储蓄与借贷决策，并精准计算和区分总支出额与储蓄比例）。",
    "rule": "Higher disposable income raises both total spending and the savings ratio, higher interest rates encourage saving and deter borrowing, while confidence, age and culture shape households' willingness to spend now versus save for the future（可支配收入提高同步推高总消费额与储蓄比例，利率上升促储蓄抑借贷，而信心、年龄阶段与社会文化共同塑造家庭的当下消费与未来储蓄偏好）。",
    "formulas": [
      {
        "label": "Disposable Income Allocation · 可支配收入恒等式",
        "expr": "Disposable Income (Yd) = Gross Income − Direct Taxes + State Benefits = Spending (C) + Saving (S)",
        "latex": [
          "Y_{d} = \\text{Gross Income} - \\text{Direct Taxes} + \\text{State Benefits}",
          "Y_{d} = C + S \\Longleftrightarrow S = Y_{d} - C"
        ],
        "note": "收入增长未必等于消费必然增加：若所得税同步大幅提高，可支配收入可能持平甚至下降。"
      },
      {
        "label": "Savings Ratio Formula · 储蓄比率公式",
        "expr": "Savings Ratio = (Saving ÷ Disposable Income) × 100%",
        "latex": [
          "\\text{Savings Ratio} = \\frac{\\text{Saving}}{\\text{Disposable Income}} \\times 100\\%"
        ],
        "note": "分母必须是可支配收入（Yd），切勿误用消费支出（C）或税前总收入作为分母！"
      },
      {
        "label": "Interest Rate Channel · 利率对三项决策的传导方向",
        "expr": "Rate of Interest ↑ ⇒ Reward for Saving ↑ & Cost of Borrowing ↑ ⇒ Saving ↑, Borrowing ↓, Spending ↓",
        "latex": [
          "r\\uparrow \\Longrightarrow \\text{Saving}\\uparrow, \\quad \\text{Borrowing}\\downarrow, \\quad \\text{Spending}\\downarrow",
          "r\\downarrow \\Longrightarrow \\text{Saving}\\downarrow, \\quad \\text{Borrowing}\\uparrow, \\quad \\text{Spending}\\uparrow"
        ],
        "note": "注意反例：对已背负浮动利率房贷的家庭，加息直接抬高月供支出，进一步挤压日常可自由支配消费。"
      }
    ],
    "mechanisms": [
      {
        "title": "收入与利率如何同时重塑消费、储蓄与借贷格局",
        "detail": "低收入家庭须将绝大部分甚至全部可支配收入用于食物和房租等基本必需品，消费占比高、储蓄比例低（甚至借贷度日）；高收入家庭满足基本生活后仍有充裕盈余，因此总消费额高于穷人，但消费占比更低、储蓄额和储蓄比率显著更高。当利率上升时，储蓄利息回报增加、消费的机会成本上升，同时贷款利息变贵且银行审贷趋严，促使家庭多存钱、少借钱、少消费。"
      },
      {
        "title": "消费者信心与经济周期的预防性储蓄机制",
        "detail": "经济向好、就业稳固时，家庭预期未来加薪且不担心失业，信心高涨，敢于减少储蓄并借贷购置汽车、房产等耐用品；一旦面临经济衰退担忧或失业风险上升，家庭出于预防心理（precautionary motive）大幅削减非必需开支、避免新增负债并增加储蓄以备不时之需。"
      },
      {
        "title": "年龄（Age）与文化（Culture）两大 2027–2029 新增维度的深层作用",
        "detail": "沿生命周期看，年轻人初入职场收入偏低但置业成家开支大，储蓄率较低且借贷需求高（受限于抵押品不足）；中年群体处于收入高峰且开始为退休养老与子女高等教育积累财富，储蓄比率最高；退休老人不再领薪，常动用既有储蓄维持消费（dissaving）。文化方面，崇尚节俭、忌讳负债或重视代际传承的社会储蓄比率偏高，而普遍接受超前信用消费的文化则借贷率更高。"
      }
    ],
    "diagram": {
      "type": "igcse-households-decisions",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Five Official Influences on Households' Spending, Saving & Borrowing",
      "axes": "概念结构：五大输入因素（Income / Rate of interest / Confidence / Age / Culture）→ 支出、储蓄、借贷三端输出",
      "steps": [
        "1. 左侧列出 2027–2029 考纲规定的五大影响因素：收入、利率、信心、年龄与文化。",
        "2. 中间展示家庭可支配收入（Yd）在当期消费（C）与未来储蓄（S）间的切分，以及信用借贷对当期支出的放大。",
        "3. 右侧对照各因素升高或变化时对支出、储蓄与借贷的传导方向，帮助快速应对 Paper 1 情景判断与 Paper 2 讨论题。"
      ],
      "caption": "2027–2029 新考纲精简了旧表述，明确聚焦 income、rate of interest、confidence、age、culture 五大核心驱动变量。"
    },
    "apply": "Explicitly test all five 2027–2029 drivers (income, rate of interest, confidence, age, culture), separate total amounts from proportions, and weigh exceptions in Discuss answers（答题紧扣五大官方变量，严守『总金额 vs 占收入比例』界限，并在 Discuss 题中结合税收、通胀、目标储蓄者与抵押门槛给出高分反面论证）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：数值题先用 Saving = Yd − Spending 求出储蓄额，再除以 Yd（不是除以 Spending！）算储蓄比率；文字题辨清『spends more in total』与『spends a higher proportion』的字眼差异。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义 disposable income 要写出『after direct taxes and state benefits』；解释储蓄动机可写四大标准点：赚取利息、防意外风险（precautionary）、为购房购车等大额支出攒钱、养老与子女教育。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析『为何降息或信心上升推动家庭借贷增加』时，从『借款成本降低 / 还款预期乐观 → 银行更愿放贷且家庭更愿申请按揭或消费贷 → 当期支出超过当期收入』完整展开，也可结合年龄或文化因素补充维度。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：例如『收入上升是否必然增加消费』或『富人是否总比穷人储蓄更多』，反面要点包括：① 税率同步上调抵消可支配收入增幅；② 收入上升伴随储蓄占比提高或利率上升压抑消费；③ 穷人可能因缺乏社会保障或为大件消费攒钱而保持较高预防性储蓄，而高收入者若追求奢侈消费也可能储蓄有限；④ 加息时『目标储蓄者』（target savers）反而可能减少当期储蓄。"
    ],
    "pitfall": "Confusing a lower proportion of income spent by high-income households with lower total spending, or dividing saving by spending instead of disposable income when calculating the savings ratio.",
    "pitfalls": [
      "混淆『消费占比低』与『总消费额少』：高收入家庭消费占可支配收入的比例（如 70%）虽低于低收入家庭（如 90%），但其总消费美元数额（如 $5,600）仍远高于低收入家庭（如 $1,800），这是 Paper 1 经典文字陷阱。",
      "储蓄比率分母错位：计算 savings ratio 时必须用 Saving ÷ Disposable income × 100%，切不可用 Saving ÷ Spending 或用税前总收入替代可支配收入。",
      "遗漏 2027–2029 新增的 age 与 culture 考点：旧教辅往往只背收入、利率、信心三大因素，新考纲明确把年龄结构（生命周期）与文化观念（对债务与节俭的态度）列为独立考纲条目。",
      "忽视通胀对储蓄与消费的双向作用：物价涨幅超过工资会压缩实际购买力，但若家庭预期未来物价进一步飙升，短期反而可能提前抢购以避开涨价。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 3 · Microeconomic decision-makers",
        "Topic 3.2 · Households"
      ]
    }
  },
  "igcse:3.3": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 3 · Topic 3.3",
    "titleEn": "Workers",
    "titleZh": "劳动者与劳动力市场",
    "concept": "Wage determination in labour markets depends on the demand for and supply of labour, trade unions' relative bargaining power and government policies such as a national minimum wage (NMW).",
    "conceptZh": "劳动者作为生产要素的供给方，其职业选择兼顾工资与非工资因素；各行业工资水平与差异则由劳动力供求、工会相对议价能力（旧考纲 3.4 工会已整合至此）、歧视及政府政策共同决定。CIE 0455 2027–2029 新考纲新增要求**绘制与解读国家最低工资（NMW）劳动力市场图**，并保留劳动力职业/地理流动性与劳动分工考点。",
    "goal": "Analyse occupational choice, labour market and NMW diagrams, wage differentials, labour mobility and division of labour（全面掌握职业选择动因、劳动力供求与 NMW 必考图、工会作用与四类工资差异成因，以及劳动力流动性与劳动分工的利弊分析）。",
    "rule": "Equilibrium wages are set where DL equals SL, strengthened by skills, productivity and union bargaining power; a binding NMW above We raises pay for remaining workers but creates excess labour supply equal to (Qs − Qd) and job losses equal to (Qe − Qd)（均衡工资由劳动力供求决定并受技能与工会议价力放大；高于均衡的有效最低工资虽抬升在职者薪酬，但导致就业缩减 Qe − Qd 及总劳动力过剩 Qs − Qd）。",
    "formulas": [
      {
        "label": "Labour Market Equilibrium · 劳动力市场均衡",
        "expr": "Equilibrium Wage (We) & Employment (Qe) occur where DL = SL",
        "latex": [
          "D_{L} = S_{L} \\Longrightarrow W_{e}, \\quad Q_{e}"
        ],
        "note": "劳动力需求是派生需求（derived demand）：若最终产品需求或工人生产率提高，DL 右移推高工资与就业。"
      },
      {
        "label": "Binding National Minimum Wage (NMW) · 最低工资失衡公式",
        "expr": "NMW > We ⇒ Job losses = Qe − Qd; Total excess supply (unemployment) = Qs − Qd",
        "latex": [
          "\\text{NMW} > W_{e} \\Longrightarrow Q_{s} > Q_{d}",
          "\\text{Fall in employment} = Q_{e} - Q_{d}, \\quad \\text{Excess supply (unemployment)} = Q_{s} - Q_{d}"
        ],
        "note": "高频区分：就业减少量（Qe − Qd）仅含被裁原雇员；总过剩失业量（Qs − Qd）还包括被高薪吸引新涌入却找不到工作的求职者（Qs − Qe）。"
      },
      {
        "label": "Productivity & Division of Labour · 劳动生产率驱动工资",
        "expr": "Labour Productivity = Total Output ÷ Number of Workers (or Hours) ↑ ⇒ DL ↑ ⇒ Wage ↑",
        "latex": [
          "\\text{Labour Productivity} = \\frac{\\text{Total Output}}{\\text{Number of Workers}} \\uparrow \\Longrightarrow D_{L}\\uparrow \\Longrightarrow W\\uparrow"
        ],
        "note": "劳动分工与教育培训提升工人生产率，降低单位人工成本并提高雇主对熟练工的支付意愿。"
      }
    ],
    "mechanisms": [
      {
        "title": "劳动力供求与相对议价力如何造就跨行业与跨技能工资差",
        "detail": "高技能与第三产业专业岗位（如外科医生、软件工程师）既创造高附加值使雇主需求旺盛（DL 高），又因漫长学历培训和执业门槛导致供给稀缺且缺乏弹性（SL 窄），叠加专业协会/强力工会的集体议价力，工资远高于易被机器替代、培训门槛低的第一产业非熟练岗位；而私人部门（private sector）受利润激励往往在高层开出更高薪酬，公共部门（public sector）则侧重岗位稳定与养老福利；此外，性别歧视（discrimination, e.g. male/female wage differentials）或年龄歧视会人为压低特定群体的劳动力需求与薪酬。"
      },
      {
        "title": "国家最低工资（NMW）对就业与低收入工人的双面冲击",
        "detail": "当政府设定高于均衡价 We 的 NMW 时，雇主人工成本上升，沿 DL 收缩雇佣量（Qe → Qd），同时更高时薪吸引原本未求职者进入劳动力市场，沿 SL 扩张供给（Qe → Qs），形成 Qs − Qd 的劳动力过剩。但若企业因加薪提升员工士气与生产率，或员工收入提高拉动社会总消费，现实失业增幅可能远小于静态图预测。"
      },
      {
        "title": "流动性提升与劳动分工对工人、企业及经济的传导",
        "detail": "政府资助转岗再培训提升『职业流动性』，兴建可负担住房与高铁提升『地理流动性』，两者共同缓解地区与结构性失业，让劳动力快速流向新兴高薪行业。劳动分工通过熟能生巧与节省工序切换时间大幅拉升产出与质量，但也可能因单调重复造成士气滑坡、高离职率，且技能过度单一会削弱工人再就业的职业流动性。"
      }
    ],
    "diagram": {
      "type": "igcse-labour-nmw",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "Labour Market Equilibrium & Binding National Minimum Wage (NMW)",
      "axes": "纵轴 Wage rate (W) / 横轴 Quantity of labour (Q)",
      "steps": [
        "1. 绘制向下倾斜的劳动力需求曲线（DL）和向上倾斜的劳动力供给曲线（SL），交点标出市场均衡工资 We 与均衡就业量 Qe。",
        "2. 在 We 上方画一条水平线标注 NMW（National Minimum Wage），展示有效最低工资下限。",
        "3. 自 NMW 与 DL、SL 的两个交点分别向下引虚线至横轴，标出雇佣量 Qd、供给量 Qs，以及两者间距 Qs − Qd（Excess supply / unemployment）。"
      ],
      "caption": "2027–2029 新考纲新增要求：纵轴必须标注 Wage rate（不要误写成 Price），横轴标注 Quantity of labour，并准确区分就业降幅（Qe − Qd）与总过剩（Qs − Qd）。"
    },
    "apply": "Label labour diagrams with Wage rate and Quantity of labour, separate (Qe − Qd) job losses from (Qs − Qd) excess supply under an NMW, and evaluate wages using productivity, elasticity and non-wage factors（劳动力图纵轴务必写 Wage rate，精准区分就业降幅与总失业过剩，讨论加薪、NMW、工会或分工时引入生产率、替代难易度与非工资因素做双面评价）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：NMW 算图题务必读清题目问的是『fall in employment (Qe − Qd)』还是『excess supply / unemployment (Qs − Qd)』；流动性题看『学新技能换行业=职业流动性』，『住房/交通/签证跨地区搬迁=地理流动性』。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：解释职业选择时同时覆盖 wage 与 non-wage factors；解释工会相对议价力强弱时紧扣四大要素：会员规模占比、行业是否为必需公共服务、工人技能是否难被机器或他人替代、宏观经济与就业景气度。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链与画图：按题干绘制 DL/SL 移动或 NMW 水平线，规范标注 Wage rate 与 Quantity of labour，结合供求、议价力、行业属性与歧视四维度分析工资差异（如医生 vs 护士、第三产业 vs 第一产业）。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论『提高 NMW / 工会罢工 / 劳动分工是否惠及工人』时，对 NMW 正面写脱贫、提士气与生产率、刺激消费，反面写雇主裁员（尤其小微企业）、成本推动通胀与年轻低技能工人受损；AO3 收尾指出影响取决于 NMW 高出均衡的幅度、劳动力需求弹性以及企业能否通过生产率提升消化涨薪成本。"
    ],
    "pitfall": "Labelling the vertical axis 'Price' instead of 'Wage rate' on a labour market diagram, or confusing fall in employment (Qe − Qd) with total excess supply of labour (Qs − Qd) under a national minimum wage.",
    "pitfalls": [
      "劳动力市场图纵轴写错标签：剑桥阅卷严格区分产品市场与劳动力市场，画 3.3 劳动力供求图或 NMW 图时纵轴必须写 Wage rate（或 Wage），横轴写 Quantity of labour，写 Price 会痛失坐标轴分。",
      "NMW 失业人数与裁员人数混淆：当 NMW 高于均衡工资时，Qe − Qd 是原有岗位减少数（fall in employment），而 Qs − Qd 才是该工资水平下的总过剩劳动力（excess supply / unemployment），差额 Qs − Qe 是新吸引入场的求职者。",
      "2027–2029 考纲整合边界：旧考纲独立的 3.4 Trade unions 已精简并入本节 3.3.2，不必背诵繁琐的工会分类（craft/industrial/general unions），但必须掌握工会定义、集体谈判与影响相对议价能力的因素；同时土地/资本/企业家的流动性已从 1.2 移除，仅保留本节 3.3.4 劳动力流动性。",
      "把高薪唯一归因于技能：讨论『熟练工是否总比非熟练工工资高』时，别忘反例——衰退行业熟练工、高度看重非工资福利的职业，或发展中国家熟练工与发达国家非熟练工的跨国差异。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 3 · Microeconomic decision-makers",
        "Topic 3.3 · Workers"
      ]
    }
  },
  "igcse:3.4": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 3 · Topic 3.4",
    "titleEn": "Firms",
    "titleZh": "企业分类、并购与规模经济",
    "concept": "Economies of scale occur when expanding a firm's or industry's scale of production lowers long-run average total cost (ATC), shaping firm size, merger strategies and industrial structure.",
    "conceptZh": "企业可按第一/二/三产业与私人/公共部门划分，并以中小微企业或大型集团形式共存于市场；企业通过横向、纵向或混合并购扩大规模，既可享受内外部规模经济压低长期平均总成本（ATC），也可能因过度膨胀触发规模不经济。CIE 0455 2027–2029 新考纲新增要求**明确定义三类并购**并**绘制与解读 U 形 ATC 规模经济/规模不经济图**。",
    "goal": "Classify firms by sector and size, define and evaluate horizontal, vertical and conglomerate mergers, and draw ATC diagrams showing economies and diseconomies of scale（掌握企业分类与大小企业利弊、三类并购的定义与评估，以及内部与外部规模经济/规模不经济的原理与 U 形 ATC 必考图解）。",
    "rule": "Expanding scale lowers ATC while economies of scale dominate and raises ATC once diseconomies of scale set in, while mergers trade off cost savings, supply-chain security or risk diversification against reduced competition and coordination problems（规模扩张在规模经济阶段压低 ATC、越过最优点后因规模不经济抬升 ATC；企业并购则在降本、稳链与分散风险和削弱竞争、管理失控之间权衡）。",
    "formulas": [
      {
        "label": "Average Total Cost & Total Cost · 平均总成本与总成本互算",
        "expr": "ATC = TC ÷ Q; TC = ATC × Q",
        "latex": [
          "\\text{ATC} = \\frac{\\text{TC}}{Q}, \\quad \\text{TC} = \\text{ATC} \\times Q"
        ],
        "note": "规模经济看的是平均总成本（ATC）下降，而不是总成本（TC）下降——产量扩大时总成本几乎必定上升！"
      },
      {
        "label": "Scale Regions on U-Shaped ATC · U 形 ATC 区间规律",
        "expr": "Output ↑ & ATC ↓ ⇒ Economies of scale; Output ↑ & ATC ↑ ⇒ Diseconomies of scale",
        "latex": [
          "Q\\uparrow \\text{ and } \\text{ATC}\\downarrow \\Longrightarrow \\text{Economies of scale}",
          "Q\\uparrow \\text{ and } \\text{ATC}\\uparrow \\Longrightarrow \\text{Diseconomies of scale}"
        ],
        "note": "ATC 曲线最低点代表企业实现最高生产效率的最优产出规模；外部规模经济会使整条 ATC 曲线向下平移，而非沿曲线移动。"
      },
      {
        "label": "Three Merger Classifications · 三类并购速判框架",
        "expr": "Horizontal: same industry, same stage; Vertical: same industry, different stage; Conglomerate: different industries",
        "latex": [
          "\\text{Horizontal: same industry, same stage}",
          "\\text{Vertical: same industry, different stage; Conglomerate: different industries}"
        ],
        "note": "垂直并购需按产业链方向细分：向原料上游走是 backward vertical，向零售终端走是 forward vertical。"
      }
    ],
    "mechanisms": [
      {
        "title": "内部规模经济六大途径与规模不经济拐点",
        "detail": "企业扩张时可通过大宗采购折扣（purchasing）、高效流水线机器（technical）、低息融资发股（financial）、聘用专职会计营销专家（managerial）、摊薄广告费（marketing）及多产品分散风险（risk-bearing）压低单位成本，表现为沿 U 形 ATC 曲线向右下方滑行。但若企业膨胀过度，管理层级冗长导致沟通失真、决策僵化、员工疏离感与劳资冲突上升，单位成本由降转升，步入内部规模不经济。"
      },
      {
        "title": "外部规模经济/不经济与行业集聚效应",
        "detail": "当整个行业在某一区域壮大（如硅谷科技集群或金融中心），当地院校定向培养熟练技工、周边配套零部件商集聚、政府升级交通宽带基础设施，从而降低集群内所有企业的平均成本（external economies of scale）；反之，若集群过度拥挤推高地租、引发交通堵塞和抢人涨薪，则演变为外部规模不经济（external diseconomies of scale）。"
      },
      {
        "title": "私人/公共部门、大中小企业并存及三类并购的战略取舍",
        "detail": "按所有权划分，私人部门企业（private sector firms）由个人或股东出资经营、以利润为核心目标，而公共部门企业（public sector firms）由政府拥有并控制、优先提供公共服务与社会福利。按规模划分，大企业凭借规模经济、研发资金与品牌优势主导大众标准化市场，小企业则凭借高度灵活、个性化定制服务、专注利基细分市场（niche market）、紧贴本地客户与低创业门槛长期共存。企业借横向并购扩大份额与降本、借纵向并购保障原料或渠道、借混合并购分散单一行业风险，但均需防范裁员、垄断加价、跨界水土不服及规模不经济。"
      }
    ],
    "diagram": {
      "type": "igcse-atc-eos",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "Long-Run Average Total Cost (ATC): Economies & Diseconomies of Scale",
      "axes": "纵轴 Cost / Average total cost ($) / 横轴 Output (Q)",
      "steps": [
        "1. 坐标轴规范标明纵轴 Average total cost (ATC / Cost) 与横轴 Output (Q)，画一条平滑的 U 形 ATC 曲线。",
        "2. 在最低点左侧向下倾斜段标注 Economies of scale（产出增加伴随 ATC 下降），并标出最低成本对应的最优产出点。",
        "3. 在最低点右侧向上倾斜段标注 Diseconomies of scale（产出继续扩张反而推高 ATC），切勿与总成本曲线混淆。"
      ],
      "caption": "2027–2029 新考纲新增要求：熟练绘制 U 形 ATC 曲线并结合具体产量坐标计算 TC = ATC × Q 及解释各段成本走势。"
    },
    "apply": "Always link economies of scale to falling ATC (not falling TC), classify mergers precisely by industry and stage, and weigh cost reductions against monopoly power and diseconomies in Discuss answers（谈规模经济必说 ATC 下降而非 TC 下降，判并购按『行业+生产阶段』二分法秒杀，讨论并购或大企业利弊时把降本研发优势与垄断涨价、管理僵化及裁员风险对称评价）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：ATC 图计算总成本直接用 TC = ATC × Q；辨别内外规模经济看诱因是『单一企业变大』还是『整个行业/集群变大』；判断并购先查两家公司是否同行业，再查是否同生产阶段。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义 economies of scale 必须包含『lower average (total) cost』与『increase in scale of production / output』；定义三类并购务必精准写明 same/different industry 与 same/different stage of production。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链与画图：规范画出 U 形 ATC 曲线，标明 Economies of scale 与 Diseconomies of scale 区间，结合 2–3 类具体内部规模经济（如 purchasing、technical、financial）推导『并购/扩张 → ATC 下降 → 价格更具竞争力或利润增厚 → 投入研发』。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论『并购是否惠及消费者/经济』或『小企业能否长期生存』时，对并购正面写规模经济降价、研发提质、稳供应链，反面写横向并购削弱竞争导致高价少选择、重组裁员以及过度扩张触发规模不经济；AO3 总结强调结果取决于并购类型、管理整合能力、是否超过最优规模以及政府反垄断监管力度。"
    ],
    "pitfall": "Stating that economies of scale reduce 'total cost' instead of 'average total cost (ATC)', or confusing internal economies of scale with external economies of scale.",
    "pitfalls": [
      "把平均成本下降误写成总成本下降：这是考官报告高频致命失分——产量从 200 增至 500 时，TC 从 $3,600 升至 $5,000（总成本上升！），但 ATC 从 $18 降至 $10，规模经济衡量的是单位平均成本（ATC）而非总成本（TC）下降。",
      "内部与外部规模经济混淆：『大企业批量买原料打折』『大企业低息借款』属于单一企业扩张获得的内部规模经济；只有『整个行业壮大催生本地熟练技工池、专业供应商或公共基础设施改善』才是外部规模经济。",
      "前向与后向纵向并购方向判反：顺着产业链从原材料→加工→零售看，企业收购下游客户/零售渠道是 forward vertical，收购上游农场/矿山/零件供应商是 backward vertical。",
      "误以为小企业注定被大企业淘汰：在个性化定制（如裁缝、高端理发）、本地化便利服务及利基细分市场中，小企业因灵活、客户关系紧密且免受规模不经济拖累，往往比大企业更具生存优势。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 3 · Microeconomic decision-makers",
        "Topic 3.4 · Firms"
      ]
    }
  },
  "igcse:3.5": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 3 · Topic 3.5",
    "titleEn": "Firms and production",
    "titleZh": "企业与生产",
    "concept": "Firms combine factors of production based on product demand, factor prices, availability and productivity, choosing between labour-intensive and capital-intensive methods while using investment to raise Productivity over time.",
    "conceptZh": "企业如何决定雇佣多少工人、采购多少机器？本专题系统拆解生产要素的派生需求（Derived demand）、劳动密集型与资本密集型生产方式的权衡取舍，以及总产出（Production）与生产率（Productivity）的本质区别，并重点覆盖 2027–2029 新考纲新增考点——投资变化对生产率的影响。",
    "goal": "Analyse the determinants of firms' demand for factors of production, compare labour-intensive and capital-intensive production, distinguish production from productivity, and evaluate how investment alters productivity（分析企业对生产要素需求的决定因素，比较劳动密集型与资本密集型生产，区分生产与生产率，并评估投资变化对生产率的影响）。",
    "rule": "Demand for factors of production is derived from product demand, while rising productivity means more output per unit of input—most effectively boosted in the long run by investment in modern capital and workforce training（生产要素需求源自最终产品需求的派生需求；生产率提升意味着单位投入产出增加，长期内最有效地由资本投资与员工培训推动）。",
    "formulas": [
      {
        "label": "劳动生产率计算公式 (Labour Productivity)",
        "expr": "Labour Productivity = Total Output ÷ Number of Workers (or Total Hours Worked)",
        "latex": [
          "\\text{Labour Productivity} = \\frac{\\text{Total Output}}{\\text{Number of Workers}}",
          "\\text{Hourly Labour Productivity} = \\frac{\\text{Total Output}}{\\text{Total Hours Worked}}"
        ],
        "note": "计算题务必看清题干单位是“每位工人每周产出”还是“每工时产出”；只有分子与分母之比上升，才说明生产率提高。"
      },
      {
        "label": "生产率变动百分比 (Percentage Change in Productivity)",
        "expr": "%Δ Productivity = [(New Productivity − Initial Productivity) ÷ Initial Productivity] × 100%",
        "latex": [
          "\\%\\Delta\\text{Productivity} = \\frac{\\text{Productivity}_2 - \\text{Productivity}_1}{\\text{Productivity}_1} \\times 100\\%"
        ],
        "note": "切忌把总产量（Total Output）的增幅直接当成生产率增幅！当工人数量与总产量同时变动时，必须先分别算出前后两期的人均产出，再求变化百分比。"
      },
      {
        "label": "投资提升生产率传导链 (Investment → Productivity Chain)",
        "expr": "Investment ↑ → Capital per Worker & Technology ↑ → Labour Productivity ↑ → Unit Cost ↓",
        "latex": [
          "\\text{Investment} \\uparrow \\Longrightarrow \\text{Capital per Worker} \\uparrow \\Longrightarrow \\text{Productivity} \\uparrow \\Longrightarrow \\text{Average Cost} \\downarrow"
        ],
        "note": "2027–2029 新考纲新增考点：正向投资通过提供更先进设备提升生产率；但若缺乏配套培训或设备闲置，短期生产率可能不升反降。"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：生产要素派生需求的四大决定力量 (Derived Demand for Factors)",
        "detail": "当消费者对某最终产品（如电动汽车）的需求上升时，企业为扩大产量会增加对工程师、生产线机器人与电池原料的派生需求；同时，企业会根据要素相对价格（如工资上涨促使以机器替代人工）、要素可获得性（如某地熟练工短缺或资本充裕）以及要素生产率（高效率要素即使单价略高，单位产出成本反而更低）来动态调整投入组合。"
      },
      {
        "title": "机制二：劳动密集型与资本密集型的战略权衡 (Labour- vs Capital-Intensive Choice)",
        "detail": "劳动密集型生产适合劳动力充裕廉价、产品需个性化定制（bespoke goods）或市场规模较小的行业，优点是初始建厂成本低、能灵活响应口味变化并创造就业，缺点是人工易疲劳、易出错且难以享受大规模技术规模经济；资本密集型生产适合标准化大批量制造，优点是可 24 小时连续运转、精度高、单件平均成本低，缺点是前期购置与维护成本高昂、灵活性差且可能引发部分工人结构性失业。"
      },
      {
        "title": "机制三：投资变化对生产率的正反传导（2027–2029 新增考点）",
        "detail": "当企业增加对先进自动化机械、数字化系统与研发设备的投资时，每位工人配备的资本量增加且技术更先进，单位时间产出显著提高，失误率下降并降低平均成本；相反，若经济低迷导致企业削减投资，旧设备老化故障频发，生产率将停滞甚至下滑。需要注意的是，新增投资在短期内可能因员工尚不熟悉新机器操作或安装停机而出现暂时性生产率波动，必须配合员工培训才能在长期充分释放效率红利。"
      }
    ],
    "diagram": {
      "type": "igcse-production-productivity",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "生产要素需求、生产方式选择与投资—生产率模型 (Production & Productivity Model)",
      "axes": "概念结构图：四大要素需求因素 → 劳动密集 vs 资本密集选择 → 投资变化对生产率与总产出的双轨影响",
      "steps": [
        "1. 左侧识别要素需求来源：锁定最终产品需求（Derived demand）、要素相对价格、要素可获得性与生产率四个驱动变量。",
        "2. 中间对比两类生产方式：沿“低初始成本 + 高个性化灵活性”（Labour-intensive）与“高前期投入 + 低单位成本大规模产出”（Capital-intensive）两条路径权衡利弊。",
        "3. 右侧区分总产出与生产率：总产出扩大可仅靠投入翻倍实现，但真正的 Productivity 提升依赖投资升级资本品、改进技术与提升劳动者技能。"
      ],
      "caption": "CIE 0455 3.5 不要求绘制边际产量（MP）曲线图；考试重点在于计算生产率并清晰阐述投入选择与投资的因果链。"
    },
    "apply": "Read productivity tables by dividing output by workers or hours first, separate total production from efficiency in 4-mark explanations, and evaluate capital-intensive investment using skills, cost and employment trade-offs in 8-mark discussions（先算人均或每工时产出以防误读总量，4 分题严分产出与生产率，8 分讨论题从技能匹配、前期成本与就业影响多维权衡资本投资）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：遇到产出与工人数量表格题，立刻套用 Output ÷ Workers 计算前后两期生产率，绝不把总产量的增幅直接当成生产率增幅；遇到“为何改用机器人”，紧扣要素相对价格、生产率与规模化优势。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：区分 Production（总产出/生产过程）与 Productivity（单位要素在单位时间内的产出，即效率）；解释“为何选用劳动密集型”需写清两条因果，如“劳动力廉价易得 → 初始资本成本低”与“适合个性化定制服务”。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“投资如何提升生产率”时写满四步链条：企业增加资本品投资 → 引入更先进自动化设备 → 每位工人每小时产出提高且废品率下降 → 劳动生产率上升、单位平均成本降低，增强价格竞争力。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“某行业转向资本密集型是否有利”时，正方写效率提升、规模经济与产品一致性；反方写高昂前期采购与维护费用、设备故障停产风险、结构性失业及丧失手工定制特色；结尾按行业特性（如高端手工艺 vs 汽车量产）与长期技能再培训做出条件化判断。"
    ],
    "pitfall": "Total production can rise even when productivity falls if a firm hires less-skilled workers or forces overtime, so never equate higher output with higher productivity（总产量上升不等于生产率提高：若靠雇佣低技能新工或过度加班增产，人均产出反而可能下降）。",
    "pitfalls": [
      "⚠️ 混淆总产出（Production）与生产率（Productivity）：若工人数量从 10 人增至 20 人（+100%），总产量从 100 件增至 180 件（+80%），总产量增加了，但劳动生产率却从每人 10 件降至每人 9 件（-10%）。",
      "⚠️ 误以为“资本密集型一定比劳动密集型更先进、更省钱”：在劳动力成本极低的发展中国家，或理发、餐饮、高端手工定制等行业，强行资本密集化反而会因高额固定设备折旧与缺乏个性化而导致亏损。",
      "⚠️ 忽略 2027–2029 新增考点“投资对生产率的双面影响”：高投资通常提升长期生产率，但若员工缺乏操作培训或新设备利用率不足，短期内平均成本反而可能上升。",
      "⚠️ 勿套用 AP 微观边际产量（MP / Diminishing marginal returns）计算公式：CIE 0455 3.5 不考核边际产量曲线或 MRP = MFC 要素雇佣法则，紧扣总产出与平均生产率即可。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 3 · Microeconomic decision makers",
        "Topic 3.5 · Firms and production"
      ]
    }
  },
  "igcse:3.6": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 3 · Topic 3.6",
    "titleEn": "Firms’ costs, revenue and objectives",
    "titleZh": "企业成本、收益与经营目标",
    "concept": "Firms monitor Total cost, fixed and variable costs alongside total and average revenue to calculate profit and guide key objectives including survival, growth, social welfare and profit maximisation.",
    "conceptZh": "企业账本里的固定成本（FC）与可变成本（VC）如何随产量演变？平均固定成本（AFC）为何一路向下，而平均总成本（ATC）往往呈 U 形？本专题精准覆盖 CIE 0455 要求的全部六大成本与两大收益计算、标准成本曲线读图与四大企业经营目标，严格剔除考纲外的边际成本/边际收益内容。",
    "goal": "Define and calculate TC, ATC, FC, AFC, VC, AVC, TR and AR, draw and interpret cost-output diagrams, explain how sales affect revenue, and compare the four main objectives of firms（定义并计算 TC、ATC、FC、AFC、VC、AVC、TR 与 AR，绘制并解读产量与成本关系图，分析销量对收益的影响，并比较企业的四大经营目标）。",
    "rule": "Total cost equals fixed cost plus variable cost while average fixed cost falls continuously as output expands, and profit is maximised where the positive gap between total revenue and total cost is widest（总成本等于固定成本加可变成本，平均固定成本随产量增加持续下降，利润最大化发生在总收益超过总成本的正向差额最大处）。",
    "formulas": [
      {
        "label": "总成本与平均成本公式组 (Total & Average Costs)",
        "expr": "TC = FC + VC  |  ATC = TC ÷ Q = AFC + AVC  |  AFC = FC ÷ Q  |  AVC = VC ÷ Q",
        "latex": [
          "TC = FC + VC",
          "ATC = \\frac{TC}{Q} = AFC + AVC = \\frac{FC}{Q} + \\frac{VC}{Q}"
        ],
        "note": "任何产量下 TC 与 VC 的垂直间距都恒等于 FC；随着产量 Q 增大，AFC = FC/Q 不断摊薄，故 ATC 与 AVC 两条曲线之间的垂直距离不断收窄。"
      },
      {
        "label": "总收益与平均收益公式 (Total & Average Revenue)",
        "expr": "TR = P × Q  |  AR = TR ÷ Q = P",
        "latex": [
          "TR = P \\times Q",
          "AR = \\frac{TR}{Q} = P"
        ],
        "note": "若企业必须降价才能扩大销量（下倾需求曲线），销量增加时 TR 未必一直上升——需求富有弹性时降价增收，需求缺乏弹性时降价反而令 TR 下降。"
      },
      {
        "label": "企业利润公式 (Profit)",
        "expr": "Profit = TR − TC = (AR − ATC) × Q",
        "latex": [
          "\\text{Profit} = TR - TC = (AR - ATC) \\times Q"
        ],
        "note": "当 TR = TC 时企业处于盈亏平衡（Break-even）；当 TR < TC 时出现亏损（Loss），短期内亏损企业可能将首要目标从利润最大化切换为“生存（Survival）”。"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：产量变动如何驱动 FC、VC、TC 与平均成本曲线形态",
        "detail": "随着短期产量从零起步增加，FC 保持水平直线不变；VC 从原点出发随产量上升（原材料与计件人工消耗增多）；TC 从纵轴截距 FC 处出发，与 VC 保持恒定的垂直高度差向上延伸。折算为单位成本时，由于固定成本被分摊到越来越多产品上，AFC 呈向右下方单调递减曲线；AVC 与 ATC 则往往先随专业化分工提升效率而下降，随后在厂房设备过度拥挤或工人疲劳时转而上升。"
      },
      {
        "title": "机制二：销量变化对总收益（TR）的影响逻辑",
        "detail": "如果企业规模很小、按既定市场价格销售（售价 P 恒定），则销量 Q 每增加一单位，TR 呈匀速直线上升；但在现实中，许多较大企业需要降低售价 P 才能卖出更多商品，此时销量上升一方面带来“多卖件数”的增收效应，另一方面带来“每件降价”的减收效应。只有当销量增加百分比大于降价百分比（需求富有价格弹性）时，总收益才会随销量扩大而上升，否则 TR 会先升后降。"
      },
      {
        "title": "机制三：企业为何在不同阶段选择不同经营目标",
        "detail": "多数私营企业以利润最大化（Profit maximisation）为长期目标，以回报承担风险的企业家并提供再投资资金；但初创企业或遭遇经济衰退的亏损企业常以生存（Survival）为短期底线；渴望获取规模经济与更高市场份额的企业可能短期牺牲利润、优先追求成长（Growth）；而国有企业（State-owned enterprises）与慈善/社会企业则以社会福利（Social welfare）为宗旨，如低价提供公共交通、保障偏远地区供电或减少污染。"
      }
    ],
    "diagram": {
      "type": "igcse-costs-curves",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "企业成本曲线标准图解 (Total & Average Cost Curves)",
      "axes": "横轴：Output (Q，产量) ｜ 纵轴：Costs ($，成本)",
      "steps": [
        "1. 总成本图判读：FC 是平行于横轴的水平线；VC 过原点 (0, 0) 向上倾斜；TC 起步于纵轴上的 FC 截距，且在任意产量处满足 TC − VC = FC。",
        "2. 平均成本图判读：AFC 随产量增加一路向右下方倾斜逼近横轴（绝不触零）；ATC 始终位于 AVC 上方，二者垂直间距等于 AFC，因此产量越大间距越窄。",
        "3. 图表互算检验：在给定产量 Q₀ 处读出 FC、VC 与 TC，分别除以 Q₀ 即可一一验证 AFC、AVC 与 ATC（并核对 AFC + AVC = ATC）。"
      ],
      "caption": "CIE 0455 3.6 必考作图与读图：务必正确标注横轴 Output、纵轴 Cost ($)、FC 水平线、VC 过原点与 TC 截距等于 FC。"
    },
    "apply": "Check units on cost axes carefully, compute TR = AR × Q before comparing TR − TC for profit maximisation, and distinguish short-run survival or public-sector social welfare from long-run profit goals in Paper 2 discussions（读成本图先核对纵轴单位，判断利润最大化必先算出 TR 再比 TR − TC，Paper 2 讨论题要分清短期生存、成长扩张、国企社会福利与长期利润目标）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：成本读图题紧盯纵轴单位（如 $ 还是 $000）以及要求的是“总成本 TC/VC”还是“平均成本 ATC/AVC/AFC”；收益表格题若只给 AR（单价）与 Q，先逐行算出 TR = AR × Q，再看 TR 或 Profit = TR − TC 的变化趋势。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：定义 FC 必须写明“在短期内不随产量变化（does not change with output in the short run）”，并给典型例子（rent, insurance）；解释“为何 AFC 随产量上升而下降”需写出公式 AFC = FC ÷ Q 与“固定分子分摊到更大分母”。",
      "Step 3 · Paper 2 Analyse (6 marks) 画图与因果链：若题目要求画图展示产量增加对 FC 与 AFC 的影响，画两张（或规范标注）成本图：展示水平 FC 线与下倾 AFC 曲线，并结合实例（如面包房增产时租金总额不变、每条面包分摊的租金下降）说明对 ATC 与利润的推升作用。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“企业是否总是追求利润最大化”时，正方阐述私营企业回报股东与内部融资再投资的动机；反方列举国企的 Social welfare、衰退期或新创企业的 Survival、扩张期企业先抢占份额以获规模经济的 Growth；结尾指出“视所有制（私企 vs 国企）与所处发展阶段/经济周期而定”。"
    ],
    "pitfall": "Never confuse highest total revenue with profit maximisation, and remember IGCSE 0455 only tests total and average cost/revenue concepts rather than marginal cost or marginal revenue curves（切勿将总收益最大等同于利润最大，且 IGCSE 0455 仅考核总/平均成本与收益，不考边际成本 MC 与边际收益 MR 曲线）。",
    "pitfalls": [
      "⚠️ 把最大总收益（Max TR）误当成利润最大化（Profit maximisation）：扩大销量也许能把总收益推到最高点，但如果同时带来的总成本增幅更大，利润（TR − TC）反而会大幅萎缩。",
      "⚠️ 读总成本图时把 TC 与 VC 弄反：TC 起点在纵轴正截距（等于 FC），而 VC 必然从原点 (0, 0) 出发；求某产量下的 VC 时，既可直接读 VC 曲线，也可用 TC − FC 计算。",
      "⚠️ 误以为“产量翻倍则平均总成本一定减半”：只有 AFC 会随产量翻倍而减半；VC 随产量增加，故 ATC = AFC + AVC 不会按固定比例减半，甚至在产量过高时因效率下降而回升。",
      "⚠️ 避免混入 AP 微观的 MC / MR 理论：CIE 0455 2027–2029 考纲明确只列示 TC、ATC、FC、AFC、VC、AVC、TR、AR 八个指标，利润最大化用 TR − TC 最大差额分析即可，绝不要求画 MC 或 MR 曲线。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 3 · Microeconomic decision makers",
        "Topic 3.6 · Firms’ costs, revenue and objectives"
      ]
    }
  },
  "igcse:3.7": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 3 · Topic 3.7",
    "titleEn": "Types of markets",
    "titleZh": "市场类型：竞争市场与垄断市场",
    "concept": "Comparing Competitive markets with monopoly markets reveals how the number of firms and barriers to entry shape product prices, quality, consumer choice and firm profitability.",
    "conceptZh": "一个行业里是上百家小店激烈厮杀更好，还是由一家巨头独家供应更优？本专题紧扣 CIE 0455 2027–2029 新考纲 3.7，系统对比竞争市场（Competitive markets）与垄断市场（Monopoly markets）的特征、优缺点以及厂商数量对价格、质量、选择与利润的影响，同时严守考纲边界——完全不涉及完全/不完全竞争理论与市场结构图形。",
    "goal": "Compare the characteristics, advantages and disadvantages of competitive markets and monopoly markets, and analyse how the number of firms affects price, quality, choice and profit（比较竞争市场与垄断市场的特征及优缺点，并分析企业数量对价格、质量、选择与利润的影响）。",
    "rule": "Competitive markets use low barriers to entry and strong rivalry to keep prices low and choice wide, whereas monopolies restrict competition to earn higher profits that may either exploit consumers or fund economies of scale and innovation（竞争市场依靠低壁垒与充分竞争压低价格并丰富选择，而垄断市场虽可能限制产出抬高价格，却也可能凭借规模经济与高利润研发反哺消费者）。",
    "formulas": [
      {
        "label": "竞争市场四维效应 (Competitive Market Outcomes)",
        "expr": "Many Firms + Low Barriers to Entry → Price ↓, Choice ↑, Efficiency Incentive ↑, Long-Run Profit ↓",
        "latex": [
          "\\text{Many Firms} + \\text{Low Barriers} \\Longrightarrow P \\downarrow, \\text{ Choice} \\uparrow, \\text{ Long-Run Profit} \\downarrow"
        ],
        "note": "竞争市场中若某行业短期出现高利润，会迅速吸引新企业涌入、扩大市场供给并压低价格，使单个企业利润在长期回落至温和水平。"
      },
      {
        "label": "垄断市场四维效应与双面性 (Monopoly Market Trade-Off)",
        "expr": "Single Firm + High Barriers → Price ↑, Choice ↓, High Retained Profit (Potential Scale Economies & R&D)",
        "latex": [
          "\\text{Single Firm} + \\text{High Barriers} \\Longrightarrow P \\uparrow, \\text{ Choice} \\downarrow, \\text{ Profit} \\uparrow",
          "\\text{Large Scale} + \\text{Retained Profit} \\Longrightarrow \\text{Economies of Scale} \\text{ and } \\text{Innovation}"
        ],
        "note": "评价垄断必须坚持双面视角：既要指出其限产涨价、缺乏选择与懈怠低效的风险，也要看到其在规模经济与长期研发投入上的潜在优势。"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：企业数量多如何塑造竞争市场（价格、质量、选择与利润）",
        "detail": "当市场中有众多相互竞争的企业且进入壁垒较低时，消费者随时可以转向其他卖家，因此企业成为价格接受者（Price takers），被迫压低价格、控制生产成本并提升产品质量与服务以留住顾客。消费者享有多样化选择；不过，激烈竞争会摊薄单家企业利润，且单个小企业规模有限，可能难以享受大规模经济，也缺乏充足留存利润投入高昂的长期技术研发（R&D）。"
      },
      {
        "title": "机制二：单一供应商如何运作垄断市场及其弊端",
        "detail": "当市场只有一家供应商并受专利、特许经营或巨额初始投资等高进入壁垒保护时，该垄断者拥有价格制定权（Price maker）。由于消费者缺乏近似替代品，垄断企业可通过限制市场供给抬高价格，赚取持续高利润；消费者不仅支付更高价格、面临极窄选择，而且在缺乏竞争压力的环境下，垄断企业还可能滋生懈怠、疏于控制成本或放慢产品品质升级，造成资源配置失灵（Market failure）。"
      },
      {
        "title": "机制三：为何垄断并非绝对有害（规模经济、研发与自然垄断）",
        "detail": "尽管垄断常令消费者受损，但大尺度独家经营可实现显著的内部规模经济（如批量采购、专用大型设备与融资优势），若成本降幅足够大或配合政府限价监管，其售价甚至可能低于由许多高成本小企业组成的竞争市场。此外，在供水、电网等自然垄断领域，独家经营避免了多套管网重复建设的社会资源浪费；而垄断所积累的丰厚利润也为新药研发或高精尖技术创新提供了稳定资金。"
      }
    ],
    "diagram": {
      "type": "igcse-market-types",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "竞争市场与垄断市场四维对比模型 (Competitive vs Monopoly Markets)",
      "axes": "对比结构图：竞争市场（多厂商、低壁垒） vs 垄断市场（单一厂商、高壁垒）对 Price、Quality、Choice、Profit 的差异化影响",
      "steps": [
        "1. 比较市场准入与定价权：左栏竞争市场厂商众多、壁垒低，企业为 Price taker；右栏垄断市场仅一家厂商、壁垒高，企业为 Price maker。",
        "2. 逐项对照四大考纲结果：沿 Price（低 vs 偏高/受规模经济影响）、Quality（竞争倒逼提质 vs 可能懈怠或靠 R&D 领先）、Choice（丰富 vs 单一）、Profit（长期偏低 vs 持续高利润）展开比对。",
        "3. 识别评估反转条件：在右栏标注自然垄断（避免重复建设）、规模经济与政府监管三个使垄断也可能造福消费者的关键评估维度。"
      ],
      "caption": "2027–2029 官方考纲明确声明：3.7.1 与 3.7.2 均不要求绘制市场结构图，也不要求掌握完全/不完全竞争模型理论。"
    },
    "apply": "Structure every Paper 2 market-type answer around the four official dimensions—price, quality, choice and profit—and avoid drawing AP/A-Level market-structure diagrams that earn zero extra credit in IGCSE 0455（围绕官方四大维度——价格、质量、选择、利润组织 Paper 2 答案，切忌画考纲外的 AP/A-Level 市场结构曲线图）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：看到 many small firms / low start-up costs 立刻联想竞争市场（低价、多选择、长期低利润）；看到 sole supplier / high barriers to entry 立刻锁定垄断市场，同时警惕题干问的是“垄断的潜在优势（economies of scale / R&D）”还是“弊端”。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：定义垄断市场需点明 single supplier / dominant firm 与 high barriers to entry；解释“竞争市场为何能压低价格”需连贯写出“替代品多 → 某企业涨价会流失顾客 → 企业被迫控成本、降售价”。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“市场从多企业合并为垄断企业的影响”时，按四个官方维度逐条展开因果：竞争消失 → 提价限产增利润；替代品消失 → 选择缩窄；无竞争压力 → 可能降质；但产量集中 → 若出现规模经济且利润投入 R&D，亦可能降本提质。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“垄断是否总是损害消费者利益”时，正方（有害）论证限产高价、选择匮乏、效率松懈与规模不经济；反方（未必有害）论证自然垄断避免浪费、大规模经济压低成本、高利润支持新药/技术创新以及国际市场竞争或政府监管的约束，最后给出有条件的平衡结论。"
    ],
    "pitfall": "IGCSE 0455 (2027–2029) explicitly excludes market-structure diagrams and perfect/imperfect competition theory, and a monopoly does not automatically charge higher prices if huge economies of scale or regulation lower its costs and prices（2027–2029 考纲明确不考市场结构图及完全/不完全竞争理论，且垄断若享有巨大规模经济或受监管，售价未必高于小企业竞争市场）。",
    "pitfalls": [
      "⚠️ 2027–2029 考纲边界红线：官方考纲在 3.7.1 与 3.7.2 下方明确注明 'diagrams / perfect or imperfect competition theory are not required'，因此切勿死记硬背 AP/A-Level 的 MR = MC、完全竞争并排图、垄断死重损失图或寡头博弈矩阵。",
      "⚠️ 把垄断绝对化为“百害无一利”：在 Paper 2 8 分讨论题中，若只写垄断涨价和选择少，绝难拿到 AO3 评价高分；必须写出规模经济、R&D 研发资金与自然垄断（避免管道/电网重复铺设）等反方视角。",
      "⚠️ 误以为竞争市场一定能实现最低平均成本与最快技术创新：众多小微企业往往规模过小，无法享受技术与采购规模经济，且长期利润微薄，可能无力承担高风险前沿研发。",
      "⚠️ 误以为垄断者可以“无限抬高价格且销量不变”：垄断者虽然是价格制定者，但仍面对向下倾斜的市场需求曲线，提价过高仍会导致消费者放弃购买，因此需要在价格与销量之间权衡。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 3 · Microeconomic decision makers",
        "Topic 3.7 · Types of markets"
      ]
    }
  },
  "igcse:4.1": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 4 · Topic 4.1",
    "titleEn": "Government macroeconomic intervention",
    "titleZh": "政府宏观经济目标与冲突",
    "concept": "Governments set six core Macroeconomic aims—economic growth, full employment, stable prices, balance of payments stability, income redistribution and environmental sustainability—yet pursuing one aim often triggers policy conflicts with others.",
    "conceptZh": "政府治理整个国民经济究竟追求什么？2027–2029 新考纲将旧版 4.1“政府角色”整体删去，直接从宏观经济干预切入，并把“环境可持续性（Environmental sustainability）”正式列为第六大宏观目标，同时明确指定三大必考政策冲突。本专题帮你系统搭建整个 Section 4 的总纲视角。",
    "goal": "Identify all six government macroeconomic aims including environmental sustainability, explain the reasons and criteria behind each aim, and analyse the three key conflicts between macroeconomic aims（识别包含环境可持续性在内的六大政府宏观经济目标，解释各目标的设定原因与衡量标准，并分析三大宏观目标冲突）。",
    "rule": "Governments pursue six macroeconomic aims simultaneously, but demand-led expansion towards full employment and rapid growth frequently conflicts with stable prices, balance of payments stability and environmental sustainability（政府同时追求六大宏观经济目标，但依靠扩大总需求推动充分就业与高增长，往往会与物价稳定、国际收支稳定及环境可持续性产生冲突）。",
    "formulas": [
      {
        "label": "2027–2029 六大官方宏观目标清单 (Six Macroeconomic Aims)",
        "expr": "1. Growth | 2. Full Employment | 3. Stable Prices | 4. BOP Stability | 5. Redistribution | 6. Environmental Sustainability",
        "latex": [
          "\\text{Aims 1-3: Growth, Full Employment, Stable Prices}",
          "\\text{Aims 4-6: BOP Stability, Income Redistribution, Environmental Sustainability}"
        ],
        "note": "切记 2027–2029 新版考纲新增了第 6 项 Environmental sustainability；衡量标准如正实际 GDP 增速、低失业率（如 3%–4%）、约 2% 温和通胀率、长期经常账户接近平衡、基尼系数下降与碳排放达标。"
      },
      {
        "label": "核心冲突链 A：充分就业 vs 物价稳定与国际收支稳定",
        "expr": "Total Demand ↑ → Unemployment ↓ → Labour Shortages & Higher Incomes → Prices ↑ (Inflation) & Imports ↑ (BOP Deficit)",
        "latex": [
          "\\text{Total Demand} \\uparrow \\Longrightarrow \\text{Unemployment} \\downarrow \\Longrightarrow \\text{Wages and Prices} \\uparrow",
          "\\text{Employment and Incomes} \\uparrow \\Longrightarrow \\text{Spending on Imports} \\uparrow \\Longrightarrow \\text{Current Account Deficit} \\uparrow"
        ],
        "note": "当经济逼近充分就业时，刺激总需求既会引发需求拉动与工资推升型通胀，又会因居民收入增加多买进口品而恶化国际收支。"
      },
      {
        "label": "核心冲突链 B：经济增长 vs 环境可持续性（2027–2029 重点）",
        "expr": "Rapid Output Growth ↑ → Energy, Raw Material Extraction & Industrial Emissions ↑ → Environmental Damage ↑",
        "latex": [
          "\\text{Real Output} \\uparrow \\Longrightarrow \\text{Resource Extraction and Pollution} \\uparrow \\Longrightarrow \\text{Environmental Sustainability} \\downarrow"
        ],
        "note": "长期缓解该冲突需依赖绿色技术进步、可再生能源投资与碳税等环保规制，实现“绿色可持续增长”。"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：充分就业与物价稳定的冲突 (Full Employment vs Stable Prices)",
        "detail": "政府若通过减税、增支或降息刺激总需求以压低失业率，当经济逐渐接近充分就业时，闲置劳动力与设备变得稀缺。一方面过旺的总需求超过国内总供给，直接推高商品价格（需求拉动型通胀）；另一方面企业为了争抢熟练工人不得不竞相提高工资，工会谈判议价力也同步增强，上升的人工成本最终转嫁到商品售价上，引发工资—价格螺旋，损害物价稳定。"
      },
      {
        "title": "机制二：经济增长与环境可持续性的冲突 (Growth vs Environmental Sustainability)",
        "detail": "快速的传统经济增长意味着工厂产量扩张、建筑施工增加、物流运输加密与居民消费膨胀，这往往消耗大量化石能源、森林与矿产等不可再生资源，并产生空气污染、水污染、垃圾堆积与温室气体排放。反之，如果政府为了保护环境而实施严格的排污限令或高额环保税，短期内可能抬高企业生产成本、压缩重工业产出，从而放缓经济增长速度。"
      },
      {
        "title": "机制三：充分就业与国际收支稳定的冲突 (Full Employment vs BOP Stability)",
        "detail": "当政策成功降低失业率、提高全社会就业水平与家庭可支配收入时，消费者不仅多买本国商品，也会大幅增加对外国汽车、电子产品、奢侈品及海外旅游的进口支出；同时，如果高就业伴随国内通胀上升，本国出口商品在海外相对变贵、价格竞争力下降，出口收入随之下滑。进口大增叠加出口受阻，极易使经常账户出现或扩大赤字，冲击国际收支稳定。"
      }
    ],
    "diagram": {
      "type": "igcse-macro-aims-conflicts",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "政府六大宏观目标与三大政策冲突图谱 (Macroeconomic Aims & Conflicts)",
      "axes": "概念网络图：六大宏观经济目标节点（含新增环境可持续性）与三条红色冲突传导箭头",
      "steps": [
        "1. 熟记六大目标及标准：经济增长（真实 GDP 稳定正增长）、充分就业（低失业率）、物价稳定（低且稳定的温和通胀）、国际收支稳定（长期进出口大体平衡）、收入再分配（缩小贫富差距）与环境可持续性（降排放、保资源）。",
        "2. 追踪三条官方冲突线：连接“充分就业 ↔ 物价稳定”、“经济增长 ↔ 环境可持续性”以及“充分就业 ↔ 国际收支稳定”，理解每条冲突的因果传导。",
        "3. 寻找破局思路：在评价题中引入“供给侧政策（如教育、绿色科技）”或“经济初始存在大量闲置产能”，说明冲突在特定条件下可被缓解而非必然剧烈。"
      ],
      "caption": "2027–2029 新考纲 4.1 明确聚焦六大目标及上述三大政策冲突；注意旧版 4.1“政府作为本地/国家/国际角色”已被正式删除。"
    },
    "apply": "Name the exact syllabus aim and realistic target criterion (e.g. low and stable inflation rather than zero inflation), trace full causal links for policy conflicts, and evaluate when conflicts can be eased via spare capacity or supply-side policies（准确写出考纲目标名称与合理标准，完整推导冲突因果链，并在评价题中运用闲置产能与供给侧政策探讨如何缓解冲突）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：遇到政府推行减排/绿色能源/资源保护题干，直接锁定新增目标 Environmental sustainability；遇到政策冲突题，先判别经济是否已接近充分就业，以及传导链是指向工资物价（稳定物价冲突）还是进口扩大（国际收支冲突）。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：解释“政府为何追求充分就业/物价稳定”时写清至少两条经济收益（如充分就业 → 产出扩大、税收增加、福利支出减少；物价稳定 → 增强企业投资信心、维护出口竞争力与低收入群体购买力）。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“充分就业与国际收支稳定为何冲突”时，务必写出：就业上升 → 家庭收入增加 → 进口消费品需求增加，叠加国内企业增产多买进口原料与潜在通胀削弱出口竞争力 → 进口支出增速超过出口收入 → 经常账户赤字扩大。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“经济增长是否必然损害环境可持续性”时，正方论述工业扩张带来碳排放与资源枯竭；反方论述经济增长提高政府税收与企业盈利，可资助清洁能源、环保监管与低碳科技研发，从而走向绿色增长；结论取决于增长结构（重工业 vs 服务/绿色科技）及监管力度。"
    ],
    "pitfall": "Stable prices means low and steady inflation (typically around 2%) rather than zero price movement, and full employment never means 0% unemployment because frictional unemployment always exists（物价稳定指低且平稳的温和通胀而非物价绝对不动，充分就业也绝非 0% 失业率，因为总存在换工作的摩擦性失业）。",
    "pitfalls": [
      "⚠️ 2027–2029 新考纲编号与内容变化：旧版 4.1 The role of government（地方/国家/国际层面角色）已彻底删除！现行 4.1 直接是 Government macroeconomic intervention，并正式新增第 6 大目标 Environmental sustainability。",
      "⚠️ 误把“物价稳定”写成 0% 通胀或物价下跌：绝大多数政府追求的是约 2% 左右的低且稳定的温和通胀，而非完全静止的 0% 或通缩，因为温和通胀可鼓励消费投资并避免通缩陷阱。",
      "⚠️ 误认为低失业与低通胀在任何时候都必然激烈冲突：如果经济正处于深度衰退、存在大量闲置工厂与失业工人，此时扩大总需求增加就业并不会立刻引发严重通胀；冲突在接近充分就业时才最突出。",
      "⚠️ 避免使用 AP 宏观的菲利普斯曲线（SRPC/LRPC）作图：CIE 0455 4.1 仅用文字因果链分析充分就业与物价稳定冲突，不考菲利普斯曲线图形与自然失业率公式。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 4 · Government and the macroeconomy",
        "Topic 4.1 · Government macroeconomic intervention"
      ]
    }
  },
  "igcse:4.2": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 4 · Topic 4.2",
    "titleEn": "Fiscal policy",
    "titleZh": "财政政策与政府预算",
    "concept": "Fiscal policy involves government decisions on taxation and public spending to manage the government budget, influence total demand, redistribute income and achieve key macroeconomic aims.",
    "conceptZh": "政府每年收多少税、花多少钱、财政赤字怎么算？直接税与间接税、累进税与累退税究竟如何区分？本专题严格依据 2027–2029 新考纲编写，完整涵盖政府预算收支计算、六大征税目的（含新增环境可持续性）、税收对五类经济主体的影响以及扩张/紧缩性财政政策传导，同时剔除已删除的“亚当·斯密税收四原则”。",
    "goal": "Calculate government budget deficits or surpluses, classify direct/indirect and progressive/regressive/proportional taxes, explain the six reasons for taxation and government spending, and evaluate fiscal policy effects on macroeconomic aims（计算政府预算赤字与盈余，辨析直接/间接税及累进/累退/比例税，阐述政府支出与六大征税目的，并评估财政政策对宏观目标的影响）。",
    "rule": "Expansionary fiscal policy raises government spending or cuts taxes to boost total demand and employment, whereas contractionary fiscal policy cuts spending or raises taxes to curb demand-pull inflation and narrow a budget deficit（扩张性财政政策通过增支或减税提振总需求与就业，紧缩性财政政策通过减支或增税抑制需求拉动型通胀并收窄财政赤字）。",
    "formulas": [
      {
        "label": "政府预算余额计算公式 (Government Budget Balance)",
        "expr": "Budget Balance = Government Revenue (T) − Government Spending (G)",
        "latex": [
          "\\text{Budget Balance} = \\text{Government Revenue }(T) - \\text{Government Spending }(G)",
          "T < G \\Longrightarrow \\text{Budget Deficit } (G - T), \\text{ whereas } T > G \\Longrightarrow \\text{Budget Surplus } (T - G)"
        ],
        "note": "计算题务必把所有税收收入（如所得税 + 公司税 + VAT + 关税）加总得 T，把所有政府开支项加总得 G，再判断谁更大以及差额是多少。"
      },
      {
        "label": "扩张性与紧缩性财政政策传导 (Fiscal Policy Transmission)",
        "expr": "Expansionary: G ↑ or T ↓ → Total Demand ↑ → Growth ↑, Unemployment ↓  |  Contractionary: G ↓ or T ↑ → Total Demand ↓ → Inflation ↓",
        "latex": [
          "G \\uparrow \\text{ or } T \\downarrow \\Longrightarrow \\text{Total Demand} \\uparrow \\Longrightarrow \\text{Real GDP} \\uparrow, \\text{ Unemployment} \\downarrow",
          "G \\downarrow \\text{ or } T \\uparrow \\Longrightarrow \\text{Total Demand} \\downarrow \\Longrightarrow \\text{Demand-Pull Inflation} \\downarrow"
        ],
        "note": "扩张性财政政策往往会扩大短期预算赤字；但在长期，若经济增长带来更多就业与利润，自动增加的税收又可能帮助收窄赤字。"
      },
      {
        "label": "税负占比判断标准 (Tax Classification by Income Share)",
        "expr": "Average Tax Rate = (Tax Paid ÷ Income) × 100%",
        "latex": [
          "\\text{Average Tax Rate} = \\frac{\\text{Tax Paid}}{\\text{Income}} \\times 100\\%"
        ],
        "note": "随收入上升，该百分比升高 = Progressive（累进）；保持不变 = Proportional（比例）；下降 = Regressive（累退）。切勿只看“缴税绝对额”，关键看占收入的百分比！"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：政府支出的核心投向与六大官方征税目的（含 2027–2029 新增环保目的）",
        "detail": "政府支出主要投向教育、医疗、国防、交通基础设施、社会福利与环保项目，以提供公共品与有益品、消除贫困并刺激长期增长。政府征税则有六大考纲目的：①筹集财政收入（Raising revenue）；②抑制有害品消费（如烟酒糖税）；③通过关税减少进口以改善国际收支；④利用累进税实现收入再分配；⑤调节总需求以稳增长或控通胀；⑥（2027–2029 新增）通过碳税、燃油税或塑料税鼓励环境可持续性。"
      },
      {
        "title": "机制二：增税对五大经济主体的差异化冲击 (Impact of Taxation)",
        "detail": "提高所得税会减少消费者可支配收入（降低消费与储蓄），并可能削弱工人加班或求职的积极性；提高公司税会缩减企业留存利润与再投资能力，间接税上升则推高售价、压缩销量并可能迫使企业裁员；对政府而言，增税通常提升财政收入（但税率过高可能诱发避税、人才外流或经济萎缩反令税收下降）；对宏观经济而言，增税抑制需求拉动型通胀，却也可能拖累短期增长与就业。"
      },
      {
        "title": "机制三：财政政策在实现宏观目标时的有效性权衡",
        "detail": "衰退期推行扩张性财政政策（减税 + 增支）可直接拉动总需求、创造基建与公共部门岗位、缓解周期性失业；然而，减税效果取决于消费者信心（悲观家庭可能把减税省下的钱存起来而不消费），增支则面临决策与施工时间滞后、机会成本（多投体育场则少投医院）以及在接近充分就业时诱发需求拉动型通胀或恶化预算赤字与经常账户赤字的风险。"
      }
    ],
    "diagram": {
      "type": "igcse-fiscal-policy",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "财政政策、政府预算与税收分类传导模型 (Fiscal Policy & Budget Model)",
      "axes": "概念框架图：政府预算（T vs G）→ 税种矩阵（直接/间接 × 累进/比例/累退）→ 扩张/紧缩财政政策对总需求与六大目标的影响",
      "steps": [
        "1. 核算预算状态：比较总收入 T 与总支出 G，明确当前处于 Budget Surplus（T > G）、Balanced Budget（T = G）还是 Budget Deficit（G > T）。",
        "2. 识别税种性质：先按征税对象分清直接税（所得/利润/财富，不可转嫁）与间接税（消费支出，可转嫁），再按税额占收入比例变化判定累进、比例或累退。",
        "3. 追踪政策传导：扩张财政（G↑ / T↓）拉升总需求促增长降失业，紧缩财政（G↓ / T↑）压低总需求控通胀减赤字，同时关注通胀、赤字与激励效应等副产品。"
      ],
      "caption": "CIE 0455 4.2 采用总需求因果链分析财政政策，不要求绘制 AP 宏观 AD/AS 或可贷资金挤出效应图。"
    },
    "apply": "Total all revenue and spending rows carefully for budget calculations, classify taxes strictly by percentage of income paid rather than dollar amount, and evaluate fiscal policy in Paper 2 using confidence, time lags, budget deficits and how tax revenue is spent（预算题务必加总全部收支项，税种分类看占收入百分比而非绝对额，Paper 2 评价财政政策紧扣信心、时滞、财政赤字与税收用途）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：预算表格题先分别归类 Revenue（各类税）与 Spending（各项政府开支）再相减；遇到间接税（VAT、燃油税、香烟税）几乎总是 Regressive（累退），因为低收入群体把更高比例收入用于消费且按同一单价/税率纳税。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：对比直接税与间接税需同时写出征税对象（income/wealth vs expenditure on goods/services）、能否转嫁税负以及各举一个准确例子（如 income tax vs VAT）。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“减公司税或增教育支出如何促进宏观目标”时，先写需求端（投资/消费增加 → 总需求上升 → 产出与就业增加），再补充供给端长期收益（新设备/高技能工人 → 生产率上升 → 长期无通胀增长与出口竞争力增强）。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“提高所得税或增加政府支出是否有利经济”时，正方讲控通胀/筹资投入医疗教育/缩小贫富差距；反方讲打击工作与投资积极性、避税与人才流失、财政赤字与机会成本；结尾强调效果取决于“初始税率高低、经济周期位置及政府资金是否投向生产性领域”。"
    ],
    "pitfall": "Regressive tax does not mean the poor pay a larger dollar amount than the rich—it means the tax takes a higher percentage of a lower-income person's income, and remember Adam Smith's canons of taxation were removed from the 2027–2029 syllabus（累退税并非穷人缴的绝对金额更多，而是税款占穷人收入的百分比更高；另注意 2027–2029 新考纲已删除税收四原则）。",
    "pitfalls": [
      "⚠️ 2027–2029 考纲已删除内容：旧版 4.3.5 Principles of taxation（如公平、确定、便利、经济等亚当·斯密税收原则）已在 2027–2029 新考纲正式移除，不必花时间背诵；相反，新增的“鼓励环境可持续性”是六大征税目的必考点。",
      "⚠️ 误判累退税（Regressive tax）：即便富人比穷人买更多汽油、缴纳的汽油税绝对金额更高，只要按收入占比计算，低收入家庭负担的百分比更高，该税仍属累退税。",
      "⚠️ 混淆预算赤字（Budget deficit）与经常账户赤字（Current account deficit）：前者是政府财政 G > T，后者是国家对外贸易与收支中进口/流出 > 出口/流入，Paper 2 答题绝不能混写。",
      "⚠️ 避免混入 AP 财政乘数计算与挤出效应图：CIE 0455 4.2 不要求计算 MPC / Spending multiplier，也不要求画 Loanable Funds 挤出效应图。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 4 · Government and the macroeconomy",
        "Topic 4.2 · Fiscal policy"
      ]
    }
  },
  "igcse:4.3": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 4 · Topic 4.3",
    "titleEn": "Monetary policy",
    "titleZh": "货币政策",
    "concept": "Monetary policy consists of central bank decisions on the interest rate, money supply and foreign exchange rate designed to influence total demand and achieve macroeconomic aims.",
    "conceptZh": "中央银行加息或降息为什么能牵动全球股市、房贷族、工厂投资与本币汇率？本专题紧扣 CIE 0455 考纲 4.3，清晰拆解货币供应量与货币政策定义、三大官方工具（利率、货币供应量、汇率）的完整传导机制及其对增长、就业、通胀与国际收支的综合影响，严格避开 AP 专属的准备金市场与货币乘数体系。",
    "goal": "Define money supply and monetary policy, explain the three monetary policy measures—interest rate, money supply and foreign exchange rate—and evaluate their effects on government macroeconomic aims（定义货币供应量与货币政策，阐明利率、货币供应量与汇率三大工具的传导机制，并评估其对宏观经济目标的影响）。",
    "rule": "Higher interest rates or a smaller money supply raise borrowing costs and saving rewards to curb total demand and inflation, whereas lower interest rates or a larger money supply stimulate consumption, investment, net exports and economic growth（提高利率或缩减货币供应量会推高借贷成本与储蓄回报以抑制总需求与通胀，反之降息或扩张货币供应量会刺激消费、投资、净出口与经济增长）。",
    "formulas": [
      {
        "label": "紧缩性货币政策传导链 (Contractionary Monetary Policy)",
        "expr": "Interest Rate ↑ (or Money Supply ↓) → Saving ↑ & Borrowing ↓ → Consumption ↓ & Investment ↓ → Total Demand ↓ → Inflation ↓",
        "latex": [
          "r \\uparrow \\text{ or } M_s \\downarrow \\Longrightarrow \\text{Saving} \\uparrow, \\text{ Borrowing} \\downarrow \\Longrightarrow C \\downarrow, I \\downarrow \\Longrightarrow \\text{Total Demand} \\downarrow"
        ],
        "note": "加息还会增加已有浮动利率房贷家庭和贷款企业的还本付息压力，进一步压缩可支配收入与企业利润，但也可能拖慢经济增长并推高失业。"
      },
      {
        "label": "利率—汇率—净出口联动链 (Interest Rate & Exchange Rate Channel)",
        "expr": "Interest Rate ↓ → Foreign Savings Outflow ↑ → Exchange Rate ↓ → Exports Cheaper & Imports Dearer → Net Exports ↑ → Total Demand ↑",
        "latex": [
          "r \\downarrow \\Longrightarrow \\text{Capital Outflow} \\uparrow \\Longrightarrow \\text{Exchange Rate} \\downarrow \\Longrightarrow \\text{Exports} \\uparrow, \\text{ Imports} \\downarrow"
        ],
        "note": "反之，加息吸引海外热钱流入推升本币汇率，虽使进口更便宜、有助降通胀，却令出口变贵、可能恶化经常账户。"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：利率变动如何影响家庭消费、储蓄与企业投资",
        "detail": "当央行提高基准利率时，商业银行通常同步上调存贷款利率：对家庭而言，银行储蓄利息回报上升促使人们多存钱、少消费，而汽车贷款、信用卡与新房贷成本升高抑制借贷消费，已有浮动利率房贷的家庭月供增加也会压缩其他开支；对企业而言，借钱购买机器或扩建厂房的成本上升，同时把自有资金存入银行的机会成本变高，导致投资下滑。消费与投资双双收缩，总需求随之下降。"
      },
      {
        "title": "机制二：货币供应量变动如何作用于总需求与物价",
        "detail": "当央行扩大货币供应量（如增发货币或鼓励商业银行扩大信贷投放）时，家庭与企业手中可动用的资金和贷款额度变得充裕，居民消费与企业投资支出增加，总需求随之扩张，有助于拉动经济走出衰退并降低周期性失业。然而，如果货币供应量扩张速度远超国内商品与服务的实际产出增速（“过多货币追逐过少商品”），便会迅速引发严重的需求拉动型通货膨胀。"
      },
      {
        "title": "机制三：汇率传导渠道与货币政策的现实局限",
        "detail": "货币政策还通过汇率影响宏观目标：降息导致外资存入本国银行的利息吸引力下降、资金外流，本币汇率走软，本国出口商品在海外变便宜、进口商品在国内变贵，从而拉动净出口与总需求（但昂贵的进口原料也可能诱发成本推动型通胀）。在评估货币政策时，须注意三大局限：商业银行未必足额传递央行调息幅度；若经济衰退期信心极低，即便利率降至接近零，家庭与企业仍不愿借款投资；且利率调整往往存在数月至一年以上的时间滞后。"
      }
    ],
    "diagram": {
      "type": "igcse-monetary-policy",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "货币政策三大工具与总需求传导图 (Monetary Policy Transmission)",
      "axes": "概念流程图：央行三大工具（利率、货币供应量、汇率）→ 消费 C / 投资 I / 净出口 (X − M) → 总需求与四大宏观结果",
      "steps": [
        "1. 识别政策方向：确认央行采取扩张性措施（降息、增货币供给、促汇率走弱）还是紧缩性措施（加息、缩货币供给、推汇率走强）。",
        "2. 分拆三条传导支路：分别追踪家庭端（储蓄与消费借贷）、企业端（资本投资与既有贷款利息）以及国际端（热钱流动 → 汇率变化 → 进出口）。",
        "3. 权衡宏观利弊：例如加息有效压低需求拉动通胀并吸引外资，但代价是投资放缓、失业上升以及本币升值削弱出口竞争力。"
      ],
      "caption": "CIE 0455 4.3 聚焦货币政策对总需求及宏观目标的因果链，绝不要求绘制 AP 准备金市场或货币市场供求图。"
    },
    "apply": "Trace monetary policy through all three channels—household saving/borrowing, firm investment and exchange rates—and evaluate effectiveness using consumer/business confidence, commercial bank pass-through and the size of the rate change（沿家庭储蓄借贷、企业投资与汇率三条渠道完整展开货币政策传导，并从市场信心、商业银行传导程度及调息幅度评估政策效力）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：先区分政策执行主体与工具——凡涉及利率（Interest rate）、货币供应量（Money supply）与汇率（Exchange rate）均属央行货币政策，排除税率与政府开支（财政政策）及培训放松管制（供给侧政策）。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：定义货币政策须写全“中央银行（或政府）通过调整利率、货币供应量与汇率来影响总需求/经济活动”；解释降息为何促进投资需点明“借款成本下降 + 储蓄机会成本降低 + 预期消费需求扩大”。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“加息如何控制通胀”时，同时写出国内需求渠道（储蓄升、借贷与消费投资降 → 总需求降 → 需求拉动通胀缓解）与国际汇率渠道（外资流入 → 本币升值 → 进口商品与原料变便宜 → 成本推动通胀同步缓解）。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“央行是否应该加息/降息”时，正反结合宏观冲突（如加息控通胀但压抑投资就业、伤出口；降息促增长但可能推通胀、损害储户利益），并加入三大 AO3 评估视角：①利率变动幅度大小；②家庭与企业对未来的信心；③商业银行是否同步调整存贷利率及政策时间滞后。"
    ],
    "pitfall": "Lowering interest rates does not guarantee higher investment or consumption if business and consumer confidence is very weak during a recession, and IGCSE 0455 never tests AP Reserve Market or money multiplier formulas（衰退期若市场信心极差，降息未必能拉动投资与消费；且 IGCSE 0455 绝不考 AP 的准备金市场图、IOR 或货币乘数计算）。",
    "pitfalls": [
      "⚠️ 混淆财政政策与货币政策：改变税收与政府支出属于财政政策（由政府财政部执行）；改变利率、货币供应量与汇率属于货币政策（由中央银行执行）。",
      "⚠️ 忽略加息对“既有借款人”和“储户”的反向收入影响：加息虽令浮动利率房贷族和企业利息负担加重、消费下降，却会提高银行存款人的利息收入（例如依赖利息生活的退休人群），这在 Paper 2 8 分题中是极佳的反方亮点。",
      "⚠️ 忘记汇率传导渠道：CIE 0455 4.3.2 明确将 foreign exchange rate 列为货币政策三大工具之一，写大题时加上“利率变化 → 资金跨国流动 → 汇率升跌 → 进出口变化”能显著拉高分析深度。",
      "⚠️ 严禁套用 AP 宏观准备金市场与货币乘数：IGCSE 0455 不考核 Open Market Operations 详细资产负债表、Discount Rate 上限、IOR 下限或 1/RRR 货币乘数计算。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 4 · Government and the macroeconomy",
        "Topic 4.3 · Monetary policy"
      ]
    }
  },
  "igcse:4.4": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 4 · Topic 4.4",
    "titleEn": "Supply-side policy",
    "titleZh": "供给侧政策",
    "concept": "Supply-side policy comprises government measures designed to increase total supply, productive capacity and market efficiency so an economy can achieve sustained non-inflationary growth.",
    "conceptZh": "光靠刺激总需求很容易碰到“增长了就通胀”的天花板，如何把整个国家经济的生产上限真正做大？本专题完整覆盖 2027–2029 新考纲列明的全部七大供给侧政策工具（含新增“基础设施支出 Infrastructure spending”），深入拆解它们如何同时兼顾长期经济增长、控通胀、降结构性失业与改善国际收支，并梳理核心评价局限。",
    "goal": "Define supply-side policy, explain all seven 2027–2029 syllabus supply-side measures including infrastructure spending, and evaluate their long-run effects and limitations across government macroeconomic aims（定义供给侧政策，阐释包含基础设施支出在内的 2027–2029 考纲全部七大供给侧工具，并评估其对宏观经济目标的长期效果与局限）。",
    "rule": "Supply-side policies expand total supply and productive capacity by raising productivity, competition and incentives to work and invest, enabling non-inflationary growth in the long run despite time lags and upfront fiscal costs（供给侧政策通过提升生产率、竞争度以及工作与投资激励来扩大总供给与产能上限，虽面临较长时滞与前期财政成本，却能支撑长期无通胀经济增长）。",
    "formulas": [
      {
        "label": "供给侧政策核心传导 (Supply-Side Transmission to Macro Aims)",
        "expr": "Productivity ↑ + Competition ↑ + Incentives ↑ → Total Supply ↑ → Non-Inflationary Growth ↑, Structural Unemployment ↓",
        "latex": [
          "\\text{Productivity} \\uparrow + \\text{Efficiency} \\uparrow \\Longrightarrow \\text{Total Supply} \\uparrow \\Longrightarrow \\text{Real GDP} \\uparrow, \\text{ Inflation} \\downarrow"
        ],
        "note": "与需求管理政策容易触发“增长 vs 通胀”冲突不同，成功的供给侧政策在扩大产出的同时压低单位成本，能同步改善多项宏观目标。"
      },
      {
        "label": "基建与人力资本投资传导（2027–2029 重点）",
        "expr": "Education & Infrastructure Spending ↑ → Skills & Logistics Efficiency ↑ → Unit Costs ↓ → Export Competitiveness ↑",
        "latex": [
          "\\text{Education and Infrastructure} \\uparrow \\Longrightarrow \\text{Unit Costs} \\downarrow \\Longrightarrow \\text{Exports} \\uparrow, \\text{ BOP Stability} \\uparrow"
        ],
        "note": "教育与基础设施支出具有“双重效应”：短期直接增加政府支出拉升总需求，长期提升劳动力技能与物流效率扩大总供给。"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：政府主导型供给侧措施（教育培训 + 新增基础设施支出）",
        "detail": "投资教育与职业培训能提高劳动力技能水平、增强职业流动性并推升劳动生产率，不仅帮助结构性失业者转向新兴行业，还能吸引高科技企业落户；2027–2029 新考纲明确新增的基础设施支出（高速铁路、现代化港口、稳定电网与全国宽带）则能显著缩短物流耗时、降低企业运输与停电损失成本、促进区域间劳动力地理流动，使国内全行业平均生产成本下降。"
      },
      {
        "title": "机制二：市场化激励型措施（减直接税、放松管制、劳动市场改革、改善工作与投资激励、私有化）",
        "detail": "降低所得税与改革过高失业救济能提高工作相对于失业的净收益，激励更多人加入劳动力大军并提高工作效率；降低公司税与提供研发/设备投资补贴可激发企业购买先进资本品的意愿；放松管制与私有化通过打破行政垄断、引入竞争与利润约束，迫使企业削减冗余、改进技术；劳动力市场改革则降低企业雇佣成本并提升劳资灵活性。"
      },
      {
        "title": "机制三：供给侧政策为何常需与需求政策配合（评价核心）",
        "detail": "供给侧政策虽能从根源上化解宏观目标冲突，却存在显著现实掣肘：第一，时间滞后极长（建高铁、办大学、培养一代技术工人动辄数年乃至十余年）；第二，教育基建投入与减税在短期内会大幅加重政府预算赤字并带来机会成本；第三，私有化可能只是把“国有垄断”变成“私营垄断”导致涨价，放松管制可能牺牲环保或安全标准，减税与降福利则可能扩大收入不平等；第四，若经济深陷严重衰退、总需求极度疲软，单靠扩大产能却无人购买，无法立刻消除周期性失业。"
      }
    ],
    "diagram": {
      "type": "igcse-supply-side-policy",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "2027–2029 七大供给侧政策工具与宏观效应图 (Supply-Side Policy Map)",
      "axes": "概念结构图：七大供给侧工具（干预投资型 + 市场激励型）→ 生产率/竞争/激励提升 → 总供给扩张与四大宏观收益及三大局限",
      "steps": [
        "1. 核对七大官方措施：左侧牢记干预型投入（教育培训、新增基础设施支出）与市场激励型改革（劳动力市场改革、降低直接税、放松管制、改善工作与投资激励、私有化）。",
        "2. 贯通供给扩张逻辑：指出上述措施如何共同提升劳动力技能、资本效率与市场竞争度，从而压低企业平均成本、扩大全国总供给。",
        "3. 叠加 AO3 限制条件：在右端标注长时滞（Time lags）、短期财政赤字成本、潜在垄断/不平等副作用以及对需求不足型衰退的短期无力感。"
      ],
      "caption": "CIE 0455 4.4 严守考纲范围：聚焦七大供给侧工具及其对宏观目标的因果分析，不要求绘制 AP 宏观 LRAS/SRAS 曲线图。"
    },
    "apply": "Memorise all seven 2027–2029 supply-side tools—especially infrastructure spending—link each measure to lower unit costs or higher productivity, and always weigh long-run gains against time lags, fiscal costs and equity effects in 8-mark discussions（熟记全部七大供给侧工具特别是基础设施支出，将每项措施与降成本/提生产率挂钩，8 分评价题必谈时滞、财政成本与公平权衡）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：看到道路/港口/宽带基建、职业培训、取消牌照审批、私有化或降直接税刺激工作投资，立即归类为供给侧政策；注意区分“短期拉动需求”与“长期扩大总供给”两种作用。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：定义供给侧政策必写“旨在提高国民经济总供给（total supply / productive capacity）的政府措施”；解释“基础设施支出为何属供给侧政策”需写清“改善交通/能源/通信 → 降企业运营成本、提生产率 → 总供给增加”。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“供给侧政策如何同时降低通胀与改善国际收支”时，写全：培训与基建提升生产率 → 企业单位生产成本下降 → 缓解成本推动通胀、售价更具竞争力 → 出口上升、进口替代增强 → 经常账户改善。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“供给侧政策是否总能改善经济表现”时，正方写长期无通胀增长、降结构性失业、增强出口竞争力；反方写见效极慢、短期推高预算赤字、私有化演变为私营垄断、减税/改福利拉大贫富差距以及在总需求严重不足时效果有限；结尾建议“短期需求管理与长期供给侧改革配合”。"
    ],
    "pitfall": "Supply-side policies take years to expand productive capacity and cannot rapidly cure demand-deficient recessions on their own, while privatisation can fail if it simply converts a public monopoly into an unregulated private monopoly（供给侧政策见效周期长且无法单独快速医治需求不足型衰退，私有化若仅把国企垄断变成无监管私企垄断更可能事与愿违）。",
    "pitfalls": [
      "⚠️ 漏掉 2027–2029 新增核心措施“基础设施支出（Infrastructure spending）”：新版考纲在 4.4.2 显式增列七大措施，切记把修路、港口、电网、宽带等基建作为核心例子，且它兼有短期提总需求与长期扩总供给的双重效果。",
      "⚠️ 误把“降低直接税”仅当作财政政策：减所得税与公司税既是财政政策工具，在 CIE 0455 中也明确归入供给侧政策（4.4.2），答题时要写出它如何激励工人多工作、企业多投资，从而扩大总供给。",
      "⚠️ 忽略供给侧改革的公平与环保副作用：削减福利或降低所得税可能拉大贫富差距（损害收入再分配目标）；过度放松管制可能放松排污与安全监管（损害环境可持续性目标）。",
      "⚠️ 勿使用 AP 宏观 LRAS 曲线作图：CIE 0455 4.4 仅用文字逻辑阐述总供给与生产潜力扩张，不考 LRAS/SRAS 供求图。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 4 · Government and the macroeconomy",
        "Topic 4.4 · Supply-side policy"
      ]
    }
  },
  "igcse:4.5": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 4 · Topic 4.5",
    "titleEn": "Economic growth",
    "titleZh": "经济增长与经济衰退",
    "concept": "Economic growth is an increase in a country's real Gross Domestic Product over time—and its productive capacity in the long run—whereas a recession occurs when real GDP falls for two or more consecutive quarters.",
    "conceptZh": "一个国家经济是在增长还是陷入衰退，究竟靠什么衡量？为什么不能直接用名义 GDP 判断真实增长？本专题紧扣 2027–2029 新考纲 4.5，完整涵盖实际 GDP 衡量、经济增长的三大动因与利弊权衡，重点强化新版考纲显式增补的 4.5.4“经济衰退的成因与对四大主体的后果”，以及促进持续经济增长的政策组合。",
    "goal": "Measure economic growth using real GDP, analyse the causes and consequences of both economic growth and recession, and evaluate policies to promote sustained growth（使用实际 GDP 衡量经济增长，分析经济增长与经济衰退的成因和后果，并评估促进经济增长的政策）。",
    "rule": "True economic growth is measured by the percentage rise in real GDP driven by higher total demand or greater quantity and quality of resources, whereas two consecutive quarters of falling real GDP constitute a recession that harms households, firms and public finances（真实经济增长以实际 GDP 增长率衡量，源于总需求扩大或资源数量与质量提升；实际 GDP 连续两季下滑即构成经济衰退，全方位冲击家庭、企业与财政）。",
    "formulas": [
      {
        "label": "实际经济增长率公式 (Economic Growth Rate)",
        "expr": "Economic Growth Rate = [(Real GDP₂ − Real GDP₁) ÷ Real GDP₁] × 100%",
        "latex": [
          "\\text{Economic Growth Rate} = \\frac{\\text{Real GDP}_2 - \\text{Real GDP}_1}{\\text{Real GDP}_1} \\times 100\\%"
        ],
        "note": "计算增长率时必须使用 Real GDP（实际 GDP）而非 Nominal GDP（名义 GDP），分母始终是基期（第一年）的实际 GDP。"
      },
      {
        "label": "实际 GDP 辨析与衰退判定条件 (Real GDP & Recession Rule)",
        "expr": "Real GDP = Inflation-adjusted GDP  |  Recession ⇔ Real GDP falls for ≥ 2 consecutive quarters (≥ 6 months)",
        "latex": [
          "\\text{Real GDP} = \\text{GDP adjusted for inflation (at constant prices)}",
          "\\text{Recession} \\Longleftrightarrow \\Delta\\text{Real GDP} < 0 \\text{ for } \\ge 2 \\text{ consecutive quarters}"
        ],
        "note": "单个季度的负增长还不构成衰退，必须至少连续两个季度（6 个月）实际 GDP 萎缩；若增长率仅从 4% 放缓至 1%，仍是正增长而非衰退！"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：经济增长的三大成因与双面影响",
        "detail": "当经济尚有闲置产能时，消费、投资、政府支出或出口上升带动总需求（Total demand）增长，促使企业增产并雇佣闲置资源，拉动实际 GDP 上升；长期可持续增长则需依赖资源数量扩大（如人口与移民增补劳动力、资本品净投资、新自然资源开发）或资源质量跃升（如教育培训、医疗改善提升工人生产率，以及新科技提升资本效率）。增长虽能带来更高收入、更低贫困、更多就业与更充裕财政税收，但也可能引发需求拉动通胀、不可再生资源耗竭与环境污染、收入差距扩大以及进口激增导致的经常账户赤字。"
      },
      {
        "title": "机制二：经济衰退的三大成因与对四大主体的连锁冲击（2027–2029 新增 4.5.4）",
        "detail": "衰退既可能由总需求骤降引发（如加息、增税、市场信心崩塌或主要贸易伙伴衰退导致出口暴跌），也可能由资源数量或质量锐减造成（如严重自然灾害摧毁厂房农田、大规模人才外流、战争或长期投资不足导致设备老化）。衰退一旦发生，将全面冲击四大主体：①消费者信心低迷、收入下降、削减消费且生活水平下滑；②工人面临裁员（周期性失业飙升）、工时缩减、实际工资停滞与长期技能退化；③企业面临订单萎缩、库存积压、利润锐减甚至倒闭，被迫削减投资；④政府税收（所得税、公司税、VAT）大幅滑坡，同时失业救济支出飙升，财政预算赤字急剧扩大。"
      },
      {
        "title": "机制三：促进经济增长的政策组合与权衡",
        "detail": "在总需求不足导致的衰退期，政府可运用扩张性财政政策（减税、增基建与公共支出）及央行扩张性货币政策（降息、增货币供给）迅速托底总需求、拉回真实产出；然而，单靠需求刺激一旦越过产能上限便会酿成通胀与经常账户赤字。因此，实现长期健康增长必须叠加供给侧政策（教育培训、基础设施建设、研发激励与竞争改革），持续扩充资源数量与质量，同时辅以环保法规确保增长具有环境可持续性。"
      }
    ],
    "diagram": {
      "type": "igcse-growth-recession",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "经济增长与经济衰退双轨因果模型 (Economic Growth & Recession)",
      "axes": "概念对比图：三大驱动要素（总需求、资源数量、资源质量）正向扩张 → 经济增长利弊 vs 负向收缩 → 衰退对四大主体后果",
      "steps": [
        "1. 锁定衡量标尺：始终使用剔除通胀后的 Real GDP（实际 GDP）判断增长或衰退，核对是否连续两季以上负增长。",
        "2. 追踪上轨经济增长：总需求、资源数量或资源质量上升 → Real GDP 扩大 → 权衡高生活水平/税收增加与通胀/污染/贫富差距代价。",
        "3. 追踪下轨经济衰退：总需求、资源数量或资源质量下降 → 连续两季以上负增长 → 逐一展开对消费者、工人、企业与政府财政的四大连锁后果。"
      ],
      "caption": "2027–2029 考纲明确将 PPC 曲线移出 4.5 经济增长与衰退章节；考试须用 Real GDP、总需求与资源量质逻辑作答。"
    },
    "apply": "Always compute growth rates from real GDP rather than nominal GDP, check for at least two consecutive quarters of negative growth when identifying a recession, and evaluate growth policies by balancing short-run demand recovery against long-run sustainability（算增速必用实际 GDP，判衰退必查连续两季以上负增长，Paper 2 评价增长与政策兼顾短期复苏、通胀、公平与环境可持续性）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：GDP 表格同时给出 Nominal GDP 与 Real GDP 时，立刻划掉 Nominal GDP 只用 Real GDP 算增长率；季度增速题牢记“增速放缓但仍为正（如 +3% 降至 +1%）不是衰退，连续两季负值才是衰退”。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：定义衰退务必写全“实际 GDP 连续两个或以上季度（至少六个月）下降”；解释“为何用 Real GDP 而非 Nominal GDP”需点明“剔除了通货膨胀引起的价格虚增，反映真实产出量变化”。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“衰退如何影响政府预算”时写满双轨链条：衰退 → 失业增加与企业盈利下降 → 所得税、公司税与消费税收入同步减少；同时失业人口激增 → 失业救济与福利开支上升 → 政府预算赤字扩大（或盈余转为赤字）。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“经济增长是否总是惠及一国所有人”时，正方讲就业扩容、工资上升、税收支撑公共教育医疗与减贫；反方讲需求拉动通胀侵蚀固定收入者、结构性失业（机器换人）、污染与资源枯竭、以及收益过度集中于富人；结尾指出需结合增长来源（是否绿色可持续）与政府再分配政策判断。"
    ],
    "pitfall": "A slowdown in real GDP growth (such as from 4% to 1%) is NOT a recession—real GDP must actually fall for at least two consecutive quarters—and note that PPC diagrams were removed from Topic 4.5 in the 2027–2029 syllabus（实际 GDP 增速放缓但仍为正绝非经济衰退，必须连续至少两季负增长才算衰退；且 2027–2029 新考纲已将 PPC 曲线图从 4.5 移出）。",
    "pitfalls": [
      "⚠️ 2027–2029 考纲变动警示：官方考纲在 4.5 经济增长与衰退中正式移除了所有 PPC 图形要求，并显式新增了 4.5.4“衰退的成因与对消费者、工人、企业、政府的后果”，复习时务必按新框架作答。",
      "⚠️ 误把“名义 GDP 增长”当成“真实经济增长”：若名义 GDP 增长 10% 而物价上涨约 5%，真实产出仅增长约 5%，Paper 1 选择题常把名义增幅设为头号干扰项。",
      "⚠️ 混淆“经济增长放缓（Slowdown）”与“经济衰退（Recession）”：如果一国实际 GDP 连续两季分别增长 +0.5% 和 +0.2%，经济总量仍在扩大，绝不构成衰退。",
      "⚠️ 误以为经济增长必然提升所有人的生活水平：若人口增速快于实际 GDP 增速，人均实际 GDP 反而下降；且若增长伴随高污染、过度加班或严重贫富分化，普通人福利可能受损。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 4 · Government and the macroeconomy",
        "Topic 4.5 · Economic growth"
      ]
    }
  },
  "igcse:4.6": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 4 · Topic 4.6",
    "titleEn": "Employment and unemployment",
    "titleZh": "就业与失业",
    "concept": "Unemployment occurs when people who are willing and able to work cannot find a job, measured through the Labour Force Survey and classified into frictional, structural, cyclical and seasonal types.",
    "conceptZh": "没有工作的人都算失业人口吗？失业率的分母是全国总人口还是劳动力人口？本专题严格依据 2027–2029 新考纲 4.6 编写，聚焦官方唯一指定测算方法“劳动力调查法（Labour Force Survey）”与失业率计算公式，并完整覆盖摩擦性、结构性、周期性与新版显式增列的“季节性失业（Seasonal unemployment）”四大类型、后果与对症政策。",
    "goal": "Define employment, unemployment and full employment, measure unemployment via the Labour Force Survey and unemployment rate formula, distinguish all four types of unemployment, and evaluate consequences and remedial policies（定义就业、失业与充分就业，运用劳动力调查法与失业率公式测算失业，区分四大失业类型，并评估失业后果与治理政策）。",
    "rule": "The unemployment rate equals unemployed workers divided by the labour force (not total population), and reducing unemployment effectively requires matching each policy to its specific cause—demand policies for cyclical unemployment and training or mobility reforms for structural, frictional and seasonal unemployment（失业率等于失业人数除以劳动力总数而非总人口，治理失业必须对症下药：周期性失业靠需求刺激，结构性、摩擦性与季节性失业靠培训与流动性改革）。",
    "formulas": [
      {
        "label": "劳动力与失业率公式 (Labour Force & Unemployment Rate)",
        "expr": "Labour Force = Employed + Unemployed  |  Unemployment Rate = (Unemployed ÷ Labour Force) × 100%",
        "latex": [
          "\\text{Labour Force} = \\text{Employed} + \\text{Unemployed}",
          "\\text{Unemployment Rate} = \\frac{\\text{Number of Unemployed}}{\\text{Labour Force}} \\times 100\\%"
        ],
        "note": "计算题高频陷阱：分母是 Labour Force（就业 + 失业），绝不能把全日制学生、退休老人、家庭主妇等 Economically inactive（非经济活动人口）计入分母或分子！"
      },
      {
        "label": "四大失业类型与对症政策匹配 (Policy Matching Rule)",
        "expr": "Cyclical → Expansionary Fiscal/Monetary | Structural → Retraining & Relocation | Frictional/Seasonal → Job Info & Diversification",
        "latex": [
          "\\text{Cyclical} \\rightarrow \\text{Expansionary Fiscal or Monetary Policy}",
          "\\text{Structural, Frictional or Seasonal} \\rightarrow \\text{Training, Mobility and Supply-Side Policy}"
        ],
        "note": "在 Paper 2 写对策题时，先准确诊断题干属于哪一类失业，再开出精准“药方”，即可轻松拿下 AO2 分析高分。"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：劳动力调查法（LFS）的工作原理与统计优缺点",
        "detail": "政府统计机构定期抽取数万个代表性家庭样本开展劳动力调查（Labour Force Survey），依据统一国际标准（无工作、愿意并有能力在近期上岗、过去数周内积极求职）识别失业人口，并计算失业率。优点是包含未申领救济金的求职者、国际可比性强且能捕捉失业结构；局限在于抽样调查耗时耗资、可能存在抽样误差，且难以反映隐性失业（如想打全职却被迫做兼职的就业不足者或放弃求职的沮丧工人）。"
      },
      {
        "title": "机制二：失业对个人、企业、政府与宏观经济的四重后果",
        "detail": "①对个人而言，失业导致工资收入骤降、生活水平滑坡、陷入相对甚至绝对贫困，并伴随心理健康恶化与长期失业引发的职业技能退化；②对企业而言，社会购买力下降使销售与利润受损（尽管少量失业可能使企业更易招工且抑制工资上涨压力）；③对政府而言，所得税与间接税减少叠加失业救济与医疗支出增加，推高财政赤字并产生机会成本；④对整体经济而言，闲置劳动力意味着浪费宝贵生产要素，实际产出远低于潜在产出，经济增长放缓甚至引发社会治安问题。"
      },
      {
        "title": "机制三：对症下药治理四大失业及其效果边界",
        "detail": "针对总需求不足导致的周期性失业，政府需实施扩张性财政政策（减税增支）或央行实施扩张性货币政策（降息）以提振总需求、刺激企业扩招；针对结构性失业，须依靠政府资助的再培训、职业教育、搬迁补贴或地区产业扶持，提升劳动力职业与地理流动性；针对摩擦性失业，可完善公开招聘平台与求职信息服务、适度调整失业救济以激励加快求职；针对季节性失业，可鼓励淡季技能培训、发展全年多元化旅游/产业项目。需注意，需求刺激可能诱发通胀与进口大增，而培训等供给侧措施见效慢且可能出现技能错配。"
      }
    ],
    "diagram": {
      "type": "igcse-unemployment-types",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "2027–2029 四大失业类型、LFS 测算与对症治理图 (Unemployment Framework)",
      "axes": "概念结构图：人口拆分（劳动力 = 就业 + 失业 vs 非经济活动人口）→ 四大失业类型（摩擦、结构、周期、季节）→ 四主体后果与对症政策",
      "steps": [
        "1. 厘清人口口径：从工作年龄人口中剔除全职学生、退休者等 Economically inactive 群体，仅用 Employed + Unemployed 构成 Labour Force 计算失业率。",
        "2. 精准判定四大类型：按成因区分短期换岗（Frictional）、行业/技能错配（Structural）、衰退需求不足（Cyclical）与季节波动（Seasonal）。",
        "3. 匹配对症治理与评价：将周期性失业连向扩张性需求政策，将结构/摩擦/季节性失业连向供给侧培训与信息流动性改革，并评估通胀、财政赤字与时滞制约。"
      ],
      "caption": "2027–2029 考纲重点更新：仅考核 Labour Force Survey 测算法（已删 Claimant count），并显式纳入 Seasonal unemployment。"
    },
    "apply": "Exclude economically inactive people when calculating the unemployment rate, diagnose the exact unemployment type from keywords in the stem before selecting a policy, and evaluate unemployment remedies in Paper 2 by comparing demand-side speed with supply-side targeting（算失业率必剔除非经济活动人口，选政策前先从关键词锁定失业类型，Paper 2 评价时对比需求政策见效快与供给政策治本的优劣）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：失业率计算题立刻相加 Employed + Unemployed 作分母，跳过 Students / Retirees / Economically inactive；类型辨析题抓线索词——between jobs（摩擦）、declining industry / automation（结构）、recession / low total demand（周期）、winter / harvest / summer resort（季节）。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：定义失业必须写满三要素“without a job, willing and able to work (and actively seeking work)”；解释 LFS 测算法需指出“抽样调查家庭 + 国际统一求职标准 + 公式 Unemployed ÷ Labour force × 100%”。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“失业上升如何影响政府与经济”时，先写税收减与福利增导致财政赤字及机会成本（少投教育医疗），再写劳动力闲置、产出损失、技能退化与消费下滑进一步拖累企业与经济增长。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“供给侧政策或减失业政策是否总有效”时，区分失业成因——培训与就业信息能治结构性与摩擦性失业，但面临长时滞、方向错配及无法单靠其解决衰退期周期性失业的局限；甚至可讨论“极低失业未必全利企业”（招工难、工资飙升推高成本），给出平衡结论。"
    ],
    "pitfall": "Economically inactive people such as full-time students and retirees are excluded from both the numerator and denominator of the unemployment rate, and remember the claimant count measure was removed from the 2027–2029 syllabus（全职学生、退休者等非经济活动人口既不计入失业分子也不计入劳动力分母；且 2027–2029 新考纲已正式删除申领救济统计法 Claimant count）。",
    "pitfalls": [
      "⚠️ 2027–2029 考纲已删考点与新增考点：旧版考纲中的 Claimant count（申领失业救济人数统计法）以及旧版 4.7.2（就业结构变动）已被删除！新版 4.6.2 仅考核 Labour Force Survey，4.6.3 显式新增 Seasonal unemployment。",
      "⚠️ 失业率公式分母出错：最常见的计算丢分是拿“总人口”或“就业人数”作分母；正确分母永远是 Labour Force = Employed + Unemployed。",
      "⚠️ 混淆结构性失业（Structural）与周期性失业（Cyclical）：煤矿关闭或机器人替代手工属于长期行业/技术变革引发的结构性失业，即便全国经济繁荣、总需求旺盛，这类工人若无再培训依然找不到工作。",
      "⚠️ 误把“所有没有工作的人”都定义为失业：如果某人因照顾家人、全职读书或退休而并未积极寻找工作，他不属于失业人口（Unemployed），而是非经济活动人口（Economically inactive）。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 4 · Government and the macroeconomy",
        "Topic 4.6 · Employment and unemployment"
      ]
    }
  },
  "igcse:4.7": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 4 · Topic 4.7",
    "titleEn": "Inflation",
    "titleZh": "通货膨胀",
    "concept": "Inflation is a sustained rise in the general price level measured by the Consumer Prices Index (CPI), driven by demand-pull or cost-push pressures and affecting savers, lenders, borrowers, households, firms and the wider economy.",
    "conceptZh": "物价上涨为什么既会让储户与领固定养老金的老人缩水，却可能让固定利率借款人悄悄占便宜？CPI“一篮子商品加权指数”到底怎么算？本专题严格遵循 2027–2029 新考纲 4.7：在 4.7.1 精准区分通胀与通缩定义，深度精讲 CPI 权重测算、需求拉动与成本推动两大成因、对各类经济主体的后果以及控通胀政策，并严守考纲瘦身边界——不再展开已被删除的旧版通缩成因/后果/政策模块。",
    "goal": "Define inflation and deflation, explain CPI measurement with weighted baskets, distinguish demand-pull from cost-push inflation, analyse consequences for savers, lenders, borrowers and the wider economy, and evaluate anti-inflation policies（定义通货膨胀与通货紧缩，阐明加权 CPI 测算方法，区分需求拉动与成本推动型通胀，分析通胀对储户、放贷者、借款人及宏观经济的影响，并评估控通胀政策）。",
    "rule": "Inflation is tracked by the weighted Consumer Prices Index and caused by either excess total demand or rising production costs, eroding real purchasing power for savers and fixed-rate lenders while benefiting fixed-rate borrowers when inflation exceeds interest rates（通胀由加权消费者物价指数衡量，源于过度总需求或生产成本上升；当通胀率超过利率时，储户与固定利率放贷者实际受损，而固定利率借款人实际债务负担减轻）。",
    "formulas": [
      {
        "label": "CPI 通胀率与加权贡献公式 (CPI Inflation Rate)",
        "expr": "Inflation Rate = [(CPI₂ − CPI₁) ÷ CPI₁] × 100%  |  Weighted Change = Sum of (Weight Share × Category %ΔP)",
        "latex": [
          "\\text{Inflation Rate} = \\frac{\\text{CPI}_2 - \\text{CPI}_1}{\\text{CPI}_1} \\times 100\\%",
          "\\text{Weighted Inflation} = \\text{Sum of } (\\text{Category Weight Share} \\times \\%\\Delta P_{\\text{category}})"
        ],
        "note": "权重反映某类商品占平均家庭总支出的比例（如食品与住房权重高、奢侈品权重低），因此高权重必需品涨价对 CPI 的拉动远大于低权重商品。"
      },
      {
        "label": "通胀对储户、放贷者与借款人的实际效应 (Real Value Rule)",
        "expr": "If Inflation Rate > Nominal Interest Rate → Savers & Fixed Lenders Lose Real Value; Fixed Borrowers Gain",
        "latex": [
          "\\text{Inflation Rate} > \\text{Nominal Interest Rate} \\Longrightarrow \\text{Real Value of Savings} \\downarrow, \\text{ Real Debt Burden} \\downarrow"
        ],
        "note": "若银行存款利率为 3% 而年通胀高达 8%，一年后本息的实际购买力不增反降；同理，按 4% 固定利率借贷的人归还的货币已缩水，实际债务变轻。"
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：CPI 加权一篮子测算步骤与局限",
        "detail": "统计局首先开展家庭支出调查（Family Expenditure Survey），挑选约数百种代表普通家庭日常消费的商品与服务构成“一篮子”；接着按各类商品支出占家庭总预算的比重分配权重（Weights，如食品 30%、住房 25%）；然后每月到全国各类商店采集价格，计算与基期（指数设为 100）相比的加权价格指数及其同比变动率。需注意，CPI 反映的是“平均家庭”的物价压力，对于低收入家庭（食品能源占比更高）或高收入家庭的切身感受可能存在偏差，且篮子更新滞后于新产品与品质升级。"
      },
      {
        "title": "机制二：需求拉动 vs 成本推动通胀，以及对不同群体的分化冲击",
        "detail": "需求拉动型通胀多见于经济繁荣、减税降息或消费热潮推升总需求超过产能时；成本推动型通胀则由石油能源飙升、工会推高工资超出生产率增长、间接税上调或汇率贬值推升进口原材料价格引发。通胀后果高度分化：储户（尤其利率低于通胀时）、固定利率放贷者（银行）与固定收入群体（退休老人、低议价力低薪工人）实际购买力受损；固定利率借款人因债务实际贬值而获益；企业面临频繁改价的菜单成本（Menu costs）、未来预期不确定性削弱投资，且国内高通胀削弱出口国际竞争力、恶化经常账户（但温和需求拉动通胀下若售价涨幅快于成本，部分企业利润可能短暂上升）。"
      },
      {
        "title": "机制三：控通胀政策的对症匹配与宏观权衡",
        "detail": "治理需求拉动型通胀需采取紧缩性政策：紧缩性货币政策（央行加息、收紧货币供应）压抑借贷消费与投资，同时吸引外资推高本币汇率使进口更便宜；紧缩性财政政策（提高直接税、削减政府支出）直接抽减总需求。然而，紧缩需求政策往往以经济放缓、周期性失业上升为代价，且若面对的是成本推动型通胀，单纯加息可能加剧企业融资成本与经济停滞。因此，从长期看应叠加供给侧政策（教育培训、基建投资、鼓励竞争与降进口原料关税），通过提升生产率与总供给从根源上压低单位成本、遏制成本推动通胀。"
      }
    ],
    "diagram": {
      "type": "igcse-inflation-causes",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "通货膨胀测算、双因分化与治理模型 (Inflation Causes, Effects & Policies)",
      "axes": "概念结构图：加权 CPI 测算 → 需求拉动 vs 成本推动双因 → 赢家与输家分化（储户/放贷者 vs 借款人/出口/企业）→ 紧缩需求 + 供给侧治理",
      "steps": [
        "1. 掌握 CPI 权重逻辑：确认各类商品权重之和（如 100 或 1000），用每类权重占比乘以该类价格涨跌幅再求和得总通胀率。",
        "2. 甄别通胀成因：总需求过旺推价 = Demand-pull inflation；工资、油价、间接税或进口原料上涨推价 = Cost-push inflation。",
        "3. 对应赢家输家与对策：高通胀打击储户、固定利率放贷者、穷人与出口商，却有利固定利率借款人；控通胀需匹配紧缩财政/货币政策（治需求拉动）与长期供给侧政策（治成本推动）。"
      ],
      "caption": "2027–2029 考纲瘦身提示：Topic 4.7 聚焦通货膨胀，仅在 4.7.1 要求定义并对比 Deflation，旧版通缩成因/后果/政策已删除。"
    },
    "apply": "Weight every CPI category by its share of the basket rather than taking a simple average, separate disinflation from deflation on graphs, and evaluate inflation in Paper 2 by distinguishing mild demand-pull inflation from high cost-push inflation across winners and losers（算 CPI 必用权重加权而非简单算术平均，读图严分通胀放缓与通缩，Paper 2 评价通胀按成因、幅度与不同群体损益展开）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ 审题抓手：CPI 权重表题切忌把各栏涨跌幅简单平均或直接相加，务必算 Σ(权重占比 × 涨跌幅)；价格变动折线图题牢记：只要纵轴“通胀率”仍在 0% 以上（即使从 5% 降到 2%），物价仍在上涨而非通缩（只有跌破 0% 为负才算 Deflation）。",
      "Step 2 · Paper 2 Define/Explain (2–4 marks) 得分点：定义通胀必须包含“sustained rise（持续上升）”与“general/average price level（总体平均价格水平）”两大采分点（单一商品涨价不算通胀）；解释 CPI 须写出“家庭支出调查 → 一篮子代表商品 → 按支出占比加权 → 与基期比较”。",
      "Step 3 · Paper 2 Analyse (6 marks) 完整因果链：分析“通胀为何伤害低收入群体与出口企业”时，分两条链展开：①食品等必需品占穷人收入比重高且缺乏工会谈判涨薪，实际购买力大幅萎缩、加剧贫困；②国内物价涨幅快于贸易伙伴 → 出口商品价格竞争力下降、出口额减少 → 恶化经常账户并引发出口部门裁员。",
      "Step 4 · Paper 2 Discuss (8 marks) 正反双面评价（AO3）：讨论“通胀是否总是损害所有人/企业”时，正方讲储户缩水、固定收入者贫困、菜单成本、不确定性抑制投资与出口受挫；反方讲固定利率借款人债务减轻、温和需求拉动通胀（如 2%–3%）鼓励消费与企业盈利扩张并避免通缩陷阱、议价力强的高技能工人名义工资涨幅可跑赢通胀；结论指出取决于“通胀幅度（温和 vs 恶性）、成因（需求拉动 vs 成本推动）与是否可预期”。"
    ],
    "pitfall": "A fall in the inflation rate from 6% to 2% means prices are still rising more slowly (disinflation), NOT deflation—true deflation only occurs when the inflation rate falls below 0%—and remember 2027–2029 removed separate deflation causes, consequences and policies（通胀率从 6% 降至 2% 是通胀放缓而非通缩，只有跌破 0% 物价持续下跌才是通缩；另 2027–2029 已删除通缩成因、后果与政策考点）。",
    "pitfalls": [
      "⚠️ 2027–2029 考纲边界更新：旧版 4.8 关于通货紧缩的成因、后果及治理政策已全部移除！现行 4.7 仅在 4.7.1 要求定义 Inflation 与 Deflation 并做出概念区分，其余全部聚焦通货膨胀。",
      "⚠️ 混淆通胀率下降与物价下跌：Paper 1 折线图高频陷阱——只要年通胀率是正数（例如 +4% 变为 +1%），总体物价水平仍在上升（只是涨得慢了），绝不是 Deflation。",
      "⚠️ 把单一商品涨价说成通货膨胀：石油或苹果单独涨价属于相对价格变化，只有“总体平均价格水平持续上升”才叫 Inflation。",
      "⚠️ 算 CPI 时忘记加权或错把权重变化当成价格变化：如果某类商品 CPI 权重从 100 升至 200（总权重 1000），这只表明普通家庭把更高比例的支出花在该类商品上，并不直接证明该类商品价格上涨或下跌。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 4 · Government and the macroeconomy",
        "Topic 4.7 · Inflation"
      ]
    }
  },
  "igcse:5.1": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 5 · Topic 5.1",
    "titleEn": "Living standards",
    "titleZh": "生活水平",
    "concept": "Living standards measure the material and non-material quality of life enjoyed by a country's population, most commonly assessed using real GDP per head and the Human Development Index (HDI). Comparing these indicators reveals wide disparities in income distribution and well-being both within and between countries.",
    "conceptZh": "生活水平用于衡量一国居民的物质与非物质生活质量。CIE 0455 考纲聚焦两大核心指标：人均实际国内生产总值（real GDP per head）与人类发展指数（HDI，涵盖收入、教育与预期寿命），并重点考查两大指标的优缺点，以及国家内部和国家之间生活水平与收入分配差异的成因。",
    "goal": "Compare real GDP per head and HDI as indicators of living standards and explain why living standards and income distribution differ within and between countries（对比人均实际GDP与HDI作为生活水平指标的优缺点，并解释国内外生活水平与收入分配差异的原因）。",
    "rule": "Real GDP per head captures average inflation-adjusted material output, whereas HDI broadens measurement to health and education; yet both averages omit income inequality, leisure time and environmental quality（人均实际GDP仅衡量剔除通胀后的平均物质产出，HDI则扩展至健康与教育维度，但两者均为均值，均未反映收入不平等、闲暇时间与环境质量）。",
    "formulas": [
      {
        "label": "Real GDP per Head & Growth Condition（人均实际GDP与增长判定）",
        "expr": "Real GDP per head = Real GDP / Total Population; rises only when %ΔReal GDP > %ΔPopulation",
        "latex": [
          "\\text{Real GDP per head} = \\frac{\\text{Real GDP}}{\\text{Total Population}}",
          "\\%\\Delta\\text{Real GDP} > \\%\\Delta\\text{Population} \\Longrightarrow \\text{Real GDP per head} \\uparrow"
        ],
        "note": "计算人均实际GDP时必须先剔除物价通胀（用Real GDP而非Nominal GDP）再除以总人口；若实际GDP增速低于人口增速，人均实际GDP反而下降。"
      },
      {
        "label": "HDI Scale & Three Official Pillars（HDI取值范围与三大维度）",
        "expr": "0 ≤ HDI ≤ 1; composite of Health (life expectancy), Education (mean & expected years of schooling), and Income (GNI per head)",
        "latex": [
          "0 \\le \\text{HDI} \\le 1",
          "\\text{HDI} = f(\\text{Life Expectancy}, \\text{ Years of Schooling}, \\text{ GNI per head})"
        ],
        "note": "HDI越接近1代表人类发展水平越高；但它仅反映受教育“年限”而非教学“质量”，也未计入环境污染、治安、人权或性别/收入分配差距。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. Why Real GDP per Head Outperforms Nominal GDP（为何人均实际GDP优于名义GDP）",
        "detail": "名义GDP上升可能仅由通货膨胀推动，而非真实商品与服务产量增加；总实际GDP上升也可能被更快的人口增长所稀释。只有采用“实际GDP ÷ 总人口”，才能在消除物价干扰与人口规模差异后，比较不同年份或不同国家居民的平均物质产出水平。"
      },
      {
        "title": "2. How HDI Expands Beyond Material Output（HDI如何弥补单一收入指标的盲区）",
        "detail": "一国若将大量产值用于军备或高污染重工业，人均实际GDP虽高，但居民未必更健康或更有知识。HDI引入出生预期寿命（反映医疗与营养状况）以及平均与预期受教育年限（反映人力资本积累），使跨国生活质量比较更具多维度代表性。"
      },
      {
        "title": "3. Drivers of Disparities Within and Between Countries（国内外生活水平与收入分配差异的传导机制）",
        "detail": "国家内部差距源于城乡基础设施不均、教育与技能溢价、地区产业结构分化以及税制累进程度与福利覆盖差异；国家之间差距则源于劳动生产率、资本积累与技术水平、政治稳定、医疗教育公共支出及资源禀赋差异，进而形成高收入与低收入国家的持续分化。"
      }
    ],
    "diagram": {
      "type": "igcse-living-standards",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Indicators of Living Standards: Real GDP per Head vs HDI（生活水平指标对比模型）",
      "axes": "左栏：Real GDP per head（单一物质产出指标）｜中栏：HDI 三大支柱（健康 + 教育 + 收入）｜右栏：共同盲区（收入分配、闲暇、环境质量、非正规经济）",
      "steps": [
        "1. 对比 Real GDP per head：已剔除通胀并除以总人口，易于全球统计比较，但只衡量市场交易产出，忽略产出结构（如军费 vs 民生品）。",
        "2. 拆解 HDI 三大构成：Life expectancy at birth（健康）+ Mean & expected years of schooling（教育）+ GNI per head（收入），综合取值 0 至 1。",
        "3. 识别共同局限与差异原因：两者皆为平均值，均无法揭示收入不平等、每周工作时长、空气与水污染、非正规/自给产出及教育医疗真实质量。"
      ],
      "caption": "Paper 2 评价生活水平指标时，务必同时指出“已纳入维度”与“仍遗漏的非物质/分配/环境因素”。"
    },
    "apply": "Use precise component checks and per-head calculations in Paper 1, and structure Paper 2 evaluation around averages versus distribution, quality and sustainability（Paper 1 严审 HDI 构成与人均计算，Paper 2 紧扣“均值掩盖分配、数量不等同质量及环境代价”展开双面论证）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ审题抓手：遇到人均指标题先核对是否为 Real（已调通胀）且除以 Population；遇到 HDI 题牢记仅含“预期寿命、受教育年限、人均GNI”三项，凡出现通胀率、失业率、污染或基尼系数均为干扰项。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义 real GDP per head 须写清“total output adjusted for inflation divided by population”；解释高教育与高预期寿命关系时，可连接“高收入→更好营养与医疗”及“健康意识强→更安全职业与生活方式”。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链：分析为何一国人均实际GDP上升但生活水平未必同步改善，需写出完整逻辑链：如“产出增加伴随工厂排放→空气/水污染加剧→居民呼吸道疾病增加→健康质量下降”，或“高增长集中在高技能群体→收入差距拉大→低收入群体购买力停滞”。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：评价“real GDP per head 或 HDI 是否是最佳生活水平指标”时，先肯定其客观可比性与核心维度覆盖，再从收入分配不均、工作时长与闲暇损失、环境可持续性、非正规经济及教育医疗质量等角度反驳，结论点明二者互补且需结合分配与环境指标综合判断。"
    ],
    "pitfall": "Confusing whether omitted informal output causes real GDP per head to understate or overstate living standards, or mistakenly claiming that HDI includes income inequality and environmental quality.",
    "pitfalls": [
      "低估与高估方向颠倒：未计入GDP的自给农业、无偿家务和地下现金交易会使官方 real GDP per head「低估（understate）」而非高估真实生活水平；相反，忽略环境污染、超长工时和军备开支才会使其「高估（overstate）」生活水平。",
      "误增 HDI 构成项：HDI 官方三大维度严格为 life expectancy、years of schooling 与 GNI per head；标准 HDI 并不包含收入分配、闲暇时间、犯罪率或碳排放。",
      "混淆名义增长与人均实际增长：即使实际GDP上升，只要人口增速高于实际GDP增速，real GDP per head 仍会下降。",
      "忽视2027–2029环境可持续性视角：新考纲在全卷贯穿环境可持续性，评价生活水平差异时应主动讨论增长伴随的资源耗竭与污染外部成本。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 5 · Economic development",
        "Topic 5.1 · Living standards"
      ]
    }
  },
  "igcse:5.2": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 5 · Topic 5.2",
    "titleEn": "Poverty",
    "titleZh": "贫困",
    "concept": "Poverty takes two distinct forms: absolute poverty, where household income cannot meet basic survival needs, and relative poverty, where income falls significantly below a country's average standard of living. Governments tackle poverty through targeted redistribution and long-run policies that raise human capital and employment.",
    "conceptZh": "贫困分为绝对贫困（无力满足基本生存需求）与相对贫困（收入远低于本国平均水平）。2027–2029 CIE 0455 新考纲明确列出贫困的五大成因（失业、低工资、疾病、年龄及新增的环境因素）以及六大减贫与收入再分配政策（促进经济增长、改善教育、新增改善医疗供给、更慷慨的国家福利、累进税制及国家最低工资）。",
    "goal": "Distinguish absolute and relative poverty, analyse the five syllabus causes of poverty and evaluate the six policies to alleviate poverty and redistribute income（区分绝对与相对贫困，分析考纲五大贫困成因，并评估六大减贫与收入再分配政策的效果与权衡）。",
    "rule": "Short-run redistribution policies such as state benefits, progressive taxation and a national minimum wage immediately lift disposable incomes, whereas long-run growth, education and healthcare break the root causes of poverty by raising productivity（国家福利、累进税与最低工资在短期直接托底并再分配收入，而经济增长、教育与医疗投入则通过提升生产率从根源上打破贫困循环）。",
    "formulas": [
      {
        "label": "Absolute vs Relative Poverty Thresholds（绝对与相对贫困判定）",
        "expr": "Absolute: Income < Basic survival needs; Relative: Income < Benchmark % of national average/median income",
        "latex": [
          "\\text{Absolute poverty}: \\text{Income} < \\text{Basic needs threshold}",
          "\\text{Relative poverty}: \\text{Income} < \\text{Benchmark \\% of national average income}"
        ],
        "note": "绝对贫困以“能否满足基本生存需要”为刚性门槛；相对贫困随一国整体收入水平水涨船高，即使无人挨饿，只要收入差距过大依然存在。"
      },
      {
        "label": "Progressive Tax Rate Condition（累进税率判定）",
        "expr": "Average Tax Rate = (Tax Paid / Income) × 100%; rises as income increases",
        "latex": [
          "\\text{Average tax rate} = \\frac{\\text{Tax paid}}{\\text{Income}} \\times 100\\%",
          "\\text{Income} \\uparrow \\Longrightarrow \\text{Average tax rate} \\uparrow \\text{ (Progressive tax)}"
        ],
        "note": "注意区分“缴税总额增加”与“缴税比例上升”：比例税下富人缴税总额也更多，但只有税负占收入「百分比」随收入上升才是累进税。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. Five Causes Reinforcing the Poverty Cycle（五大贫困成因如何触发贫困循环）",
        "detail": "失业（失去劳动收入）、低工资（缺乏技能或议价力导致在职贫困）、疾病（无法工作且医疗支出沉重）、年龄（缺乏储蓄与养老金的老年人或抚养比高的儿童）以及环境因素（干旱、洪灾、土壤退化与气候变化摧毁农业生计），均会压低家庭收入，进而限制子女教育与健康投入，使贫困代际传递。"
      },
      {
        "title": "2. Human-Capital Policies: Education & Healthcare（教育与医疗改善的长期减贫传导）",
        "detail": "2027–2029 考纲新增的 improved healthcare provision 与 improved education 共同作用于人力资本：更好的医疗降低因病误工与早逝风险，更普及的优质教育提升工人技能与职业流动性→劳动生产率上升→工人获得更高工资与更稳定就业→从根本上消除绝对贫困并缩小长期收入差距。"
      },
      {
        "title": "3. Redistribution Tools & Side-Effect Trade-Offs（再分配工具的即时效应与副作用权衡）",
        "detail": "累进税结合定向福利支出可迅速提高低收入者可支配收入并降低相对贫困；但过高边际税率可能削弱高收入者工作与投资激励，过于慷慨的失业救济可能降低求职意愿，而定得过高的国家最低工资则可能推高企业人工成本并诱发低技能岗位裁员。"
      }
    ],
    "diagram": {
      "type": "igcse-poverty-policies",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Causes of Poverty & Policy Matrix（贫困五大成因与六大政策矩阵）",
      "axes": "左栏：5 大官方成因（失业、低工资、疾病、年龄、环境因素）→ 中栏：绝对/相对贫困 → 右栏：短期再分配政策 vs 长期赋能政策",
      "steps": [
        "1. 诊断贫困类型与成因：先区分绝对贫困（缺基本生存品）与相对贫困（低于平均水平），再定位五大成因中的主导冲击（特别注意干旱/洪灾等环境因素）。",
        "2. 匹配短期再分配工具：通过 progressive taxation 筹资并缩小差距，配合 more generous state benefits 保障失业、老年与患病群体，或用有效 NMW 提高低薪工人时薪。",
        "3. 匹配长期治本政策：依靠 promoting economic growth 创造就业，并通过 improved education 与 improved healthcare provision 提升劳动生产率与可持续增收能力。"
      ],
      "caption": "高分 Paper 2 论述需指出：单一政策各有短板，长期教育医疗赋能与短期精准再分配组合使用效果最佳。"
    },
    "apply": "Separate absolute from relative poverty precisely in Paper 1, and in Paper 2 evaluate policy trade-offs including opportunity cost, disincentives and employment effects（Paper 1 严分绝对与相对贫困边界，Paper 2 须从机会成本、工作激励与就业副作用三维度展开政策评估）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ审题抓手：看到“can afford basic food/shelter yet below average income”立刻锁定 relative poverty；看到干旱、气候灾害、疾病与长期生产率提升，优先对应 2027–2029 新增的 environmental factors 与 improved healthcare provision。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：对比绝对贫困与相对贫困必须两者各给完整定义；解释环境因素致贫时，写清“极端天气/土地退化→农作物减产或生计中断→家庭收入骤降→无力负担基本生活必需品”。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链：分析改善医疗如何减贫：政府增加诊所与疫苗投入→居民发病率与缺勤率下降→劳动生产率提升且家庭医疗负担减轻→就业更稳定、工资提高→消费与储蓄能力改善，打破贫困循环。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论“提高最低工资/增加政府支出能否有效减贫”时，正方写低薪者可支配收入增加、需求拉动增长与不平等缩小；反方写 NMW 过高致裁员、非正规部门覆盖不到、福利引发依赖、政府财政机会成本与通胀稀释穷人购买力，最终给出“取决于设定幅度、针对性与配套教育培训”的权衡结论。"
    ],
    "pitfall": "Assuming a national minimum wage or higher state benefits automatically reduces poverty without checking whether the NMW is binding, causes unemployment, or excludes informal-sector workers.",
    "pitfalls": [
      "误以为发达国家没有贫困：高收入国家或许基本消除了绝对贫困，但只要存在低工资、失业或累退税负，依然存在显著的相对贫困。",
      "漏掉 2027–2029 新考纲考点：新考纲在 5.2.2 明确加入 environmental factors（环境因素致贫），在 5.2.3 明确加入 improved healthcare provision（改善医疗供给减贫），备考不可只背旧版五项政策。",
      "混淆累进税与间接税的分配效应：增值税/销售税等间接税在低收入者收入中占比更高，属于累退税（regressive），会加重而非缓解相对贫困。",
      "忽略最低工资的生效前提：若 NMW 设定在市场均衡工资之下，对工资和减贫毫无实际作用；若定得远高于均衡工资，则可能引发企业裁员反而推高贫困。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 5 · Economic development",
        "Topic 5.2 · Poverty"
      ]
    }
  },
  "igcse:5.3": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 5 · Topic 5.3",
    "titleEn": "Population",
    "titleZh": "人口",
    "concept": "Population size and structure evolve through variations in birth rates, death rates and net migration across countries. Economists evaluate these demographic shifts against the concept of optimum population to assess their effects on output per head, the labour force, dependency ratios and public finances.",
    "conceptZh": "一国人口规模与结构由出生率、死亡率及净迁移（迁入减迁出）共同决定。CIE 0455 考纲重点考查三大人口变动因素的跨国差异及原因、最适人口（optimum population）曲线图解，以及人口增减与年龄/性别结构变化（如人口老龄化、抚养比变化）对经济的综合影响。",
    "goal": "Explain cross-country variations in birth rates, death rates and net migration, interpret the optimum population model and analyse the economic effects of population size and age/gender changes（解释出生率、死亡率与净迁移的跨国差异，掌握最适人口模型，并分析人口规模及年龄/性别分布变化对经济的影响）。",
    "rule": "A country's population grows when natural increase plus net migration is positive, and whether population growth raises or lowers living standards depends on whether the economy is currently under-populated or over-populated relative to its optimum population（自然增长与净迁移之和决定总人口变动方向，而人口增长究竟提升还是拉低生活水平，关键取决于该国当前处于最适人口左侧的人口不足区还是右侧的人口过剩区）。",
    "formulas": [
      {
        "label": "Natural Change & Net Migration（自然变动与净迁移）",
        "expr": "Natural change = Birth rate − Death rate; Net migration = Immigration − Emigration",
        "latex": [
          "\\text{Natural change} = \\text{Birth rate} - \\text{Death rate}",
          "\\text{Net migration} = \\text{Immigration} - \\text{Emigration}"
        ],
        "note": "出生率与死亡率均以“每1,000人每年”计量；净迁移大于0为净迁入（net immigration），小于0为净迁出（net emigration）。"
      },
      {
        "label": "Total Population Change & Dependency Ratio（总人口变动与抚养比）",
        "expr": "Total population change rate = (Birth rate − Death rate) + Net migration rate; Dependency ratio = Dependent population / Working-age population",
        "latex": [
          "\\Delta\\text{Population rate} = (\\text{Birth rate} - \\text{Death rate}) + \\text{Net migration rate}",
          "\\text{Dependency ratio} = \\frac{\\text{Young dependents} + \\text{Elderly dependents}}{\\text{Working-age population}}"
        ],
        "note": "即使自然增长为正，若大规模净迁出超过自然增长，总人口仍可能下降；抚养比上升会加重在职劳动者税负与政府养老医疗支出压力。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. Why Demographic Rates Diverge Between Countries（为何不同国家的出生率、死亡率与净迁移迥异）",
        "detail": "发达国家女性教育与就业率高、育儿成本昂贵、避孕普及、完善养老金体系降低养儿防老需求，故出生率低；医疗与营养优越使死亡率低且预期寿命长，但老龄化严重时死亡率可能略有回升。高工资、低失业与良好公共服务吸引净迁入，而低收入、战乱或失业则导致劳动年龄人口净迁出。"
      },
      {
        "title": "2. Optimum Population: Under- vs Over-Population（最适人口机制：人口不足与人口过剩的分野）",
        "detail": "当人口低于最适规模（under-populated）时，自然资源与基础设施未充分利用，增加人口可促进劳动分工、扩大国内市场与规模经济，推动人均产出上升；超过最适人口（over-populated）后，资源、土地与公共设施过度拥挤，边际效率下降，继续增加人口将拉低人均产出并加剧环境退化。"
      },
      {
        "title": "3. Economic Effects of Ageing & Gender Imbalances（老龄化与性别分布变化的宏观后果）",
        "detail": "人口老龄化推高抚养比→政府养老金与医疗支出剧增（产生财政机会成本或被迫加税），劳动力供给萎缩推高工资成本，需求结构从教育/育儿转向护理与医疗；而若青年男性大规模外迁或性别比失衡，则会扭曲劳动参与率、家庭组建与长期出生率。"
      }
    ],
    "diagram": {
      "type": "igcse-optimum-population",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "Optimum Population Curve（最适人口与人均产出曲线）",
      "axes": "纵轴 Y：Output per head（人均产出）｜横轴 X：Population size（人口规模）",
      "steps": [
        "1. 绘制倒 U 形曲线：纵轴标注 Output per head，横轴标注 Population size，曲线先上升至顶点后下降。",
        "2. 标出顶点 Optimum Population：该人口规模下，现有资源与技术组合使人均产出达到最大值。",
        "3. 划分左右两区：顶点左侧为 Under-populated（资源未充分利用，增人可提高人均产出）；顶点右侧为 Over-populated（资源过度负荷，增人会拉低人均产出）。"
      ],
      "caption": "2027–2029 新考纲移除人口金字塔读图要求，Optimum Population 曲线成为本节核心标准图解。"
    },
    "apply": "Check exact rate signs for natural change and net migration in Paper 1, and in Paper 2 always evaluate demographic shifts by distinguishing short-run dependency costs from long-run labour-force gains and under- vs over-population context（Paper 1 严审正负号与最适人口左右区间，Paper 2 须区分短期抚养压力与长期劳动力增长，并结合人口不足或过剩国情作双面评价）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ审题抓手：计算人口变动务必同时加总 Natural change（Birth − Death）与 Net migration（Immigration − Emigration）；读最适人口图先定位峰值点，再判别左右两点分别属于 under-populated 还是 over-populated。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义 birth/death rate 必须写明“per 1,000 of the population in a year”；定义 optimum population 须写清“maximises output per head given existing resources”。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链：分析老龄化对政府预算的影响：老年占比上升→养老金与公共医疗支出增加→同时在职劳动人口缩减→个人所得税与间接税收入下降→政府财政赤字扩大或产生高昂机会成本。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论“出生率上升/净迁入是否惠及经济”时，正方写扩大劳动力、降低抚养比、补充技能缺口、拉动总需求与税收；反方写短期育儿/基建压力、本土低技能就业竞争、汇款外流及环境资源负荷，最后以“取决于是否处于最适人口以下、移民技能结构及政府配套投入”收束。"
    ],
    "pitfall": "Treating population growth as automatically harmful without checking whether the economy is under-populated or over-populated, or wasting revision time on population pyramid interpretation removed from the 2027–2029 syllabus.",
    "pitfalls": [
      "2027–2029 考纲明确删减提示：旧考纲 5.3.3 的「人口金字塔图解判读（interpretation of population pyramid diagrams）」已正式移除，复习重心应转向最适人口曲线与年龄/性别分布的数据分析。",
      "忽略净迁移的正负方向：不少考生误把自然增长（Birth − Death）当成总人口变动，漏算净迁出（Immigration < Emigration）可能抵消自然增长。",
      "混淆总产出与人均产出：在最适人口右侧（over-populated），人口继续增加时「人均产出（output per head）」下降，但经济体的「总产出」并不一定降为零，仍可能缓慢上升。",
      "混淆高死亡率与落后医疗：部分高度老龄化的发达国家医疗先进、预期寿命极高，但因老年人口占比极大，其粗死亡率（death rate per 1,000）有时反而高于年轻人口占主体的发展中国家。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 5 · Economic development",
        "Topic 5.3 · Population"
      ]
    }
  },
  "igcse:5.4": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 5 · Topic 5.4",
    "titleEn": "Differences in economic development between countries",
    "titleZh": "国家间经济发展差异",
    "concept": "Economic development is a broad process of improving incomes, productivity, institutional capacity and overall quality of life across an economy. International differences in economic development stem from eight interconnected factors: income, productivity, population growth, sectoral structure, saving and investment, education, healthcare and natural resources.",
    "conceptZh": "国家间经济发展水平存在显著差距，并非单一产值高低所致。CIE 0455 考纲 5.4.1 明确要求从八大维度系统剖析跨国经济发展差异的成因与后果：收入、生产率、人口增长、第一/二/三产业规模结构、储蓄与投资、教育、医疗以及自然资源，并理解各维度如何相互强化形成良性或恶性循环。",
    "goal": "Analyse the causes and consequences of international differences in economic development across all eight official syllabus dimensions（围绕考纲八大官方维度，系统分析国家间经济发展差异的成因、交互机制与经济社会后果）。",
    "rule": "Economic development diverges across countries because income, saving, investment, education, healthcare and productivity reinforce one another, while structural shifts from primary farming to higher-value secondary and tertiary industries raise output per head（国家间经济发展分化源于收入、储蓄、投资、教育、医疗与生产率之间的循环强化，而产业结构由低附加值第一产业向高附加值第二、第三产业演进则是提高人均产出的关键路径）。",
    "formulas": [
      {
        "label": "Labour Productivity & Human Capital Engine（劳动生产率与人力资本引擎）",
        "expr": "Labour productivity = Total output / Number of workers (or hours); Education↑ + Healthcare↑ + Investment↑ → Productivity↑",
        "latex": [
          "\\text{Labour productivity} = \\frac{\\text{Total output}}{\\text{Number of workers}}",
          "\\text{Education} \\uparrow + \\text{Healthcare} \\uparrow + \\text{Capital investment} \\uparrow \\Longrightarrow \\text{Productivity} \\uparrow"
        ],
        "note": "发达国家与发展中国家最核心的效率差距体现在劳动生产率：优质教育、健全医疗与先进资本设备共同放大每名工人的产出。"
      },
      {
        "label": "Savings–Investment Cycle & Structural Shift（储蓄投资循环与产业演进）",
        "expr": "Income↑ → Saving↑ → Investment↑ → Real GDP per head↑; Primary share↓ → Secondary↑ → Tertiary↑",
        "latex": [
          "\\text{Income} \\uparrow \\Longrightarrow \\text{Saving} \\uparrow \\Longrightarrow \\text{Investment} \\uparrow \\Longrightarrow \\text{Real GDP per head} \\uparrow",
          "\\text{Primary share} \\downarrow \\rightarrow \\text{Secondary share} \\uparrow \\rightarrow \\text{Tertiary share} \\uparrow"
        ],
        "note": "低收入国家因绝大部分收入用于基本生存消费，储蓄率偏低，难以自我融资购置资本品；随着技术与收入提升，劳动力逐步由农业转向制造业与高附加值服务业。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. The Savings–Investment–Productivity Loop（储蓄—投资—生产率闭环机制）",
        "detail": "高收入国家家庭储蓄能力强、金融体系健全→企业易于筹资投资先进机器与基础设施→人均资本与技术含量提高→劳动生产率与国际竞争力上升→收入进一步增长。相反，低收入国家因基本消费挤占储蓄，陷入低储蓄、低投资与低生产率的恶性循环。"
      },
      {
        "title": "2. Population Growth & Sectoral Transformation（人口增速与三大产业结构转型）",
        "detail": "许多低收入国家出生率高、人口快速增长，高抚养比迫使政府将有限预算用于基础食物与小学建设，压缩生产性资本投资，且容易稀释人均GDP；同时经济高度依赖价格波动剧烈、附加值偏低的第一产业（农矿业），而发达国家多以高附加值第三产业及高端制造业为主，收入更稳定。"
      },
      {
        "title": "3. Education, Healthcare & the Natural Resource Paradox（教育、医疗与自然资源悖论）",
        "detail": "教育与医疗不仅直接提升生活质量，更是生产率基石：健康且受过良好教育的劳动力能操作复杂技术并推动创新。相比之下，自然资源匮乏的国家（如新加坡、日本）可通过人力资本与资本投资跻身发达行列，而自然资源丰富的国家若缺乏多元投资、技能与可持续治理，反易受商品价格波动和资源枯竭拖累。"
      }
    ],
    "diagram": {
      "type": "igcse-dev-differences",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Eight Dimensions of International Economic Development（跨国经济发展差异八维模型）",
      "axes": "核心循环：Income ↔ Saving & Investment ↔ Productivity ↔ Education & Healthcare｜结构对照：Population growth + Primary/Secondary/Tertiary mix + Natural resources",
      "steps": [
        "1. 对比人力与资本引擎：高发展水平经济体通常兼具高教育/医疗投入、高储蓄与资本投资以及高劳动生产率。",
        "2. 对比人口与产业结构：发展中经济体往往人口增速较高且第一产业占比较大；发达经济体人口增速较低且第三产业占主导。",
        "3. 客观看待自然资源：丰富自然资源可提供出口收入与启动资金，但唯有通过再投资于教育、基建与产业多元化，才能实现持久发展。"
      ],
      "caption": "Paper 2 遇到跨国发展比较题时，从八大官方维度中挑选 3–4 个建立“原因→生产率/收入→生活水平”完整链条最易拿满分析分。"
    },
    "apply": "Anchor every Paper 1 and Paper 2 comparison of developed versus developing economies in the eight syllabus dimensions and link them causally to productivity, real income and sustainability（无论是 Paper 1 还是 Paper 2，均紧扣考纲八大维度，并将每一维度因果连接到生产率、实际收入与可持续发展）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ审题抓手：凡考查发展中国家转向发达国家的典型变化，紧盯“第一产业比重下降、第二/三产业上升”“储蓄投资与生产率上升”“人口增速放缓”三大核心规律；警惕“自然资源多就必然发达”的绝对化干扰项。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：解释发达国家特征或发展差距成因时，每一点必须给足机制（如不能只写“better education”，须补充“raises labour skills and productivity, enabling higher wages and output”）。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链：分析储蓄与投资如何扩大国家发展差距：高收入→居民储蓄率上升→银行可贷资金充裕→企业投资资本品与新技术→生产潜力与劳动生产率提高→出口竞争力增强、人均实际GDP持续拉开差距。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论“发达国家居民生活水平是否一定高于发展中国家”或“丰富自然资源是否必然促进发展”时，正方写高收入、高教育医疗与高第三产业占比带来的整体优势；反方写发达国家内部不平等、环境污染与长工时，或资源出口国的价格波动、资源枯竭与缺乏技能转化，最后结合治理质量与收入分配作出平衡结论。"
    ],
    "pitfall": "Assuming abundant natural resources automatically guarantee high economic development, or treating low-income countries as homogeneous without linking structural factors back to productivity and investment.",
    "pitfalls": [
      "自然资源决定论误区：自然资源既非经济发展的充分条件，也非必要条件；缺乏教育、医疗、资本投资与产业多元化，资源大国依然可能停留在低发展水平。",
      "遗漏八大维度中的“储蓄与投资”和“人口增长”：许多考生只谈收入、教育、医疗，忽略了低储蓄制约资本品投资、高人口增速稀释人均产出与加重抚养比这两大高频得分点。",
      "误以为产业转型意味着农业总产量必然下降：经济发达后第一产业的「就业与GDP占比」下降，但因农业机械化与高生产率，农业总产出往往反而高于过去。",
      "混淆经济增长（GDP扩张）与经济发展（多维质量提升）：若GDP增长仅靠掠夺性开采不可再生资源且收益高度集中，未必带来广泛的经济发展。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 5 · Economic development",
        "Topic 5.4 · Differences in economic development between countries"
      ]
    }
  },
  "igcse:6.1": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 6 · Topic 6.1",
    "titleEn": "Specialisation and free trade",
    "titleZh": "国际专业化与自由贸易",
    "concept": "Through specialisation by country, nations concentrate their scarce resources on producing the goods and services they can supply most efficiently or at lowest cost, and then exchange surpluses through free trade. Together, international specialisation and barrier-free trade expand global output and choice, though they also carry risks of over-dependence and domestic disruption.",
    "conceptZh": "2027–2029 CIE 0455 新考纲在本节新增了国家专业化（specialisation by country）与自由贸易（free trade）的明确定义要求。国家根据自身资源禀赋与低成本优势专注于特定产品生产，并通过无壁垒的自由贸易互补余缺，由此带来效率提升、规模经济与更低价格，但同时也伴随过度依赖、不可再生资源耗竭及冲击本土脆弱产业等风险。",
    "goal": "Define specialisation by country and free trade, explain the resource and cost basis for international specialisation, and evaluate the advantages and disadvantages of both（掌握国家专业化与自由贸易的官方定义，解释国际专业化的资源与成本基础，并全面评估二者的优势与弊端）。",
    "rule": "Specialisation by country combined with free trade raises global efficiency, lowers average costs via economies of scale and widens consumer choice, yet exposes economies to external demand shocks, resource depletion and intense foreign competition（国家专业化叠加自由贸易能够提升全球资源配置效率、借规模经济降本并丰富消费选择，但也会使经济体暴露于外部需求冲击、资源耗竭与激烈外国竞争风险之中）。",
    "formulas": [
      {
        "label": "Specialisation & Cost Efficiency Chain（专业化与降本增效链）",
        "expr": "Best resource allocation + Large export market → Output↑ and Average Total Cost (ATC)↓",
        "latex": [
          "\\text{Specialisation by country} \\Longrightarrow \\text{Global output} \\uparrow \\text{ and } \\text{ATC} \\downarrow"
        ],
        "note": "国家集中资源生产最擅长产品，不仅提高要素配置效率，还能借出口市场扩大规模，实现规模经济与更低单价。"
      },
      {
        "label": "Free Trade Market Impact（自由贸易的市场效应）",
        "expr": "Trade barriers = 0 → Import prices↓, Consumer choice↑, Competition & Innovation↑",
        "latex": [
          "\\text{Trade barriers} = 0 \\Longrightarrow P_{\\text{imports}} \\downarrow + \\text{Choice} \\uparrow + \\text{Competition} \\uparrow"
        ],
        "note": "自由贸易取消关税与配额等壁垒，降低进口消费品及企业进口原材料成本，同时以国际竞争倒逼本土企业创新提效。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. Resource Endowment & Low-Cost Basis（资源禀赋与低成本专业化基础）",
        "detail": "不同国家在气候土壤（土地）、技能结构（劳动力）、机器技术（资本）与企业创新上各有优劣。例如热带国家低成本种植咖啡或可可，高技能资本充裕国家高效制造精密机械；各自专注优势领域后，单位资源创造的全球总产出远高于自给自足。"
      },
      {
        "title": "2. How Free Trade Benefits Consumers & Efficient Firms（自由贸易如何惠及消费者与高效企业）",
        "detail": "取消关税、配额与禁运后，消费者以更低价格买到全球多样化商品与服务，实际购买力与生活水平提高；出口企业面对更大国际市场获得规模经济，同时能低价进口所需原材料与先进资本品，降低生产成本并在全球竞争压力下持续创新。"
      },
      {
        "title": "3. Risks of Over-Specialisation & Unrestricted Trade（过度专业化与完全自由贸易的隐患）",
        "detail": "过度专注单一商品（尤其农产品或矿产）一旦遭遇全球衰退、口味变化、极端天气或矿藏枯竭，出口收入与就业会剧烈震荡；完全自由贸易也可能令本国幼稚产业或高成本行业在外国廉价竞争甚至倾销下倒闭，引发结构性失业、经常账户赤字以及长途运输带来的碳排放增加。"
      }
    ],
    "diagram": {
      "type": "igcse-specialisation-trade",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "International Specialisation & Free Trade Flow（国际专业化与自由贸易效益/风险模型）",
      "axes": "左栏：国家A/B依据最优资源与低成本分工 → 中栏：无壁垒自由贸易交换 → 右栏：收益（总产出↑、规模经济、低价多选）vs 风险（过度依赖、资源耗竭、结构性失业）",
      "steps": [
        "1. 确定分工依据：各国基于气候、自然资源、劳动力技能与资本技术，将资源配置到成本最低、效率最高的优势产业。",
        "2. 开展自由贸易：在零关税、零配额、零禁运条件下出口盈余产品、进口本国劣势产品，扩大市场边界并形成规模经济。",
        "3. 权衡双向结果：评估消费者低价与多样性红利的同时，必须考量单一出口波动、关键物资对外依赖、本土脆弱行业受损与环境成本。"
      ],
      "caption": "CIE 0455 聚焦定性资源与低成本依据及利弊分析，不要求 AP 微观/宏观的比较优势机会成本比值或贸易条件区间计算。"
    },
    "apply": "Keep Paper 1 definitions exact for specialisation by country and free trade, and in Paper 2 balance efficiency and consumer-choice gains against over-dependence, structural unemployment and sustainability risks（Paper 1 精准辨析国家专业化与自由贸易定义，Paper 2 须在效率/低价红利与过度依赖、结构性失业及环境可持续性风险间做出均衡论证）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ审题抓手：牢记 free trade 是“无贸易壁垒（no tariffs/quotas/embargoes）”而非“免费交易”；见到单一矿产或农产品出口国题干，立即关联“价格波动、天气/病虫害冲击、不可再生资源枯竭与过度依赖”。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：2027–2029 新增定义考点——定义 specialisation by country 须写清“concentrating resources on producing specific goods/services at lowest cost/best allocation”；定义 free trade 须写清“international trade without government trade restrictions/barriers”。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链：分析自由贸易如何惠及国内生产者：他国取消关税与配额→本国出口品海外售价下降→出口需求与销量扩大→企业扩大产出享受规模经济、降低平均总成本→利润增加用于研发与再投资；同时低价进口原材料与资本品进一步降本提效。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论“发展中国家是否应专业化生产单一农产品或旅游业”时，正方写气候资源契合、劳动密集促就业、规模经济与外汇创收；反方写全球需求衰退、天气/灾害冲击、高波动性及资源耗竭，结论强调“适度发挥比较优势的同时逐步多元化产业结构”。"
    ],
    "pitfall": "Misinterpreting free trade as goods being exchanged for zero price, or assuming international specialisation is risk-free for primary-commodity exporters.",
    "pitfalls": [
      "字面误解 free trade：free trade 的“free”指免于政府关税、配额、禁运等贸易限制（free from trade barriers），绝不是商品零价格免费赠送。",
      "混淆考纲深度边界：CIE 0455 仅要求从最优资源配置与低成本生产角度定性解释国家专业化，无需引入 AP 体系中复杂的机会成本数值比值或贸易条件（terms of trade）区间公式。",
      "忽略对国内企业的双重影响：自由贸易既能帮助本土高效企业扩大出口、降低进口原材料成本，也会让缺乏竞争力的本土企业面临更激烈外国竞争甚至倒闭。",
      "遗漏环境可持续性维度：过度专业化开采矿产或砍伐森林出口会加速不可再生资源枯竭，且国际长途货运会增加温室气体排放。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 6 · International trade and globalisation",
        "Topic 6.1 · Specialisation and free trade"
      ]
    }
  },
  "igcse:6.2": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 6 · Topic 6.2",
    "titleEn": "Globalisation and trade restrictions",
    "titleZh": "全球化与贸易限制",
    "concept": "Globalisation is the growing interconnectedness and interdependence of the world's economies driven by falling trade restrictions, transport and communication costs and the expansion of multinational companies (MNCs). While globalisation expands trade and competition, governments frequently apply trade restrictions—tariffs, import quotas, subsidies and embargoes—for strategic, economic and environmental reasons.",
    "conceptZh": "本节是 2027–2029 CIE 0455 考纲增补最密集的核心章节之一：新增了全球化变动的四大驱动因素与六大经济环境影响；系统考查跨国公司（MNCs）对东道国与母国的双向利弊；同时要求精准掌握四种贸易限制工具（关税、进口配额、补贴、禁运）、八大保护理由（含新增的“促进环境可持续性”）以及贸易限制对本国与贸易伙伴的综合后果。",
    "goal": "Analyse the causes and effects of globalisation, evaluate the role of MNCs in host and home countries, and assess the methods, reasons and consequences of trade restrictions（分析全球化的成因与六大影响，评估跨国公司对东道国与母国的利弊，并掌握贸易限制的工具、八大理由及后果）。",
    "rule": "Globalisation accelerates as trade barriers, transport and communication costs fall and MNCs expand, while trade restrictions protect selected industries and environmental goals at the cost of higher prices, lower efficiency and possible retaliation（随着贸易壁垒、运输与通信成本下降及跨国公司扩张，全球化持续深化；而贸易限制虽可保护特定产业与环境目标，却会带来物价上涨、效率损失与贸易伙伴报复的代价）。",
    "formulas": [
      {
        "label": "Tariff Price & Tax Revenue Effect（关税的价格与税收效应）",
        "expr": "Domestic import price = World price + Tariff; Government tariff revenue = Tariff per unit × Quantity imported",
        "latex": [
          "P_{\\text{import (after tariff)}} = P_{\\text{world}} + \\text{Tariff}",
          "\\text{Tariff revenue} = \\text{Tariff per unit} \\times Q_{\\text{imported}}"
        ],
        "note": "只要加税后仍有进口量，关税即可为政府创收；而普通进口配额（quota）不直接带来政府税收，禁运（embargo）则将进口量强制清零。"
      },
      {
        "label": "Globalisation Drivers & Elasticity Condition（全球化驱动与关税弹性条件）",
        "expr": "Transport costs↓ + Communication costs↓ + Trade barriers↓ → Globalisation↑; Tariff cuts imports most when |PED_import| > 1",
        "latex": [
          "\\text{Transport costs} \\downarrow + \\text{Communication costs} \\downarrow + \\text{Trade barriers} \\downarrow \\Longrightarrow \\text{Globalisation} \\uparrow",
          "\\text{Tariff} \\uparrow \\Longrightarrow Q_{\\text{import}} \\downarrow \\text{ (largest drop when } \\left|\\text{PED}_{\\text{import}}\\right| > 1\\text{)}"
        ],
        "note": "若进口商品需求富有弹性（|PED| > 1，如存在本土良好替代品），加征关税最能有效压减进口并保护本土就业；若进口为必需原材料（|PED| < 1），关税只会推高国内成本推动型通胀。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. Causes & Six-Dimensional Impacts of Globalisation（全球化四大动因与六大经济环境后果）",
        "detail": "集装箱航运与航空降低运输成本、互联网大幅压低通信与协调成本、多边协议削减关税配额以及跨国公司全球布局，共同推进全球化。它扩大国际贸易、加剧竞争并促进技术扩散与经济发展，但也引发跨境人口迁移、技能工人与低技能工人的收入分化，以及货运与高耗能产业转移带来的环境退化。"
      },
      {
        "title": "2. MNCs: Host Country vs Home Country Trade-Offs（跨国公司对东道国与母国的双向博弈）",
        "detail": "对东道国（host country）：MNCs 带来外商直接投资、就业、税收、基础设施与先进技术；但也可能汇回利润（profit repatriation）、挤垮本土中小企业、支付低工资或规避严格环保监管。对母国（home country）：企业降低生产成本、扩大全球份额并将利润汇回母国惠及股东与消费者；但生产外迁可能导致母国制造业工人失业并减少国内税收。"
      },
      {
        "title": "3. Four Protection Tools, Eight Reasons & Retaliation Risk（四大保护工具、八大理由与报复风险）",
        "detail": "政府可利用关税、进口配额、国内补贴或禁运，以保护幼稚产业（infant/sunrise industries）、延缓衰退产业（declining/sunset industries）萎缩以避免突发大规模结构性失业、守护国防与粮食等战略产业（strategic industries）、反倾销、改善经常账户赤字、增加财政税收、限制有害品进口或促进环境可持续性（如限制高污染产品进口）。然而保护措施会推高国内消费品与进口原料价格、削弱本土企业创新激励，并极易招致贸易伙伴对等报复（retaliation），令本国出口反受重创。"
      }
    ],
    "diagram": {
      "type": "igcse-globalisation-protection",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Globalisation, MNCs & Trade Protection Framework（全球化、跨国公司与贸易限制框架）",
      "axes": "左半区：全球化 4 动因 + 6 影响 + MNC 东道国/母国对比｜右半区：4 限制工具 + 8 官方理由 + 本国/伙伴国后果",
      "steps": [
        "1. 梳理全球化因果：由贸易壁垒、运输成本、通信成本下降及 MNC 流动驱动，辐射贸易、竞争、环境、迁移、收入分配与经济发展六大领域。",
        "2. 双向评估 MNCs：明确区分东道国（获投资就业技术 vs 利润外流、挤出本土企业、环境劳工风险）与母国（低价商品与利润回流 vs 本土岗位外流）。",
        "3. 对照保护工具与理由：区分关税（加税创收）、配额（限数量）、补贴（降本助产）、禁运（全禁），并将八大官方理由与“通胀+低效+报复”代价并列评估。"
      ],
      "caption": "2027–2029 新考纲特别强化了“全球化变动原因与后果”及“以贸易限制促进环境可持续性”两大新考点。"
    },
    "apply": "Differentiate all four trade restriction tools precisely in Paper 1, and in Paper 2 evaluate MNCs and protectionism by separating host/home impacts, PED of imports, time horizon and retaliation risk（Paper 1 严分四大贸易限制工具及东道国/母国视角，Paper 2 从进口弹性、短期与长期效果、环境影响及贸易报复风险展开立体评价）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ审题抓手：看到“raise tax revenue”只选 tariff（不选 quota/embargo）；看到“complete ban”锁定 embargo；看到“effectiveness of a tariff”优先检查进口品 PED 是否富有弹性（|PED| > 1）；遇到 MNC 题务必看清问的是 host country 还是 home country。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义 globalisation 紧扣“increasingly interconnected and interdependent economies”；区分 tariffs（tax on imports）与 import quotas（physical limit on import quantity）；解释反倾销时写明外国售价低于生产成本以排挤本土对手。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链：分析加征进口关税的传导链：关税→进口品国内售价上升→消费者转向本土替代品→本土厂商产量与就业增加、政府获得关税收入；但同时进口原材料变贵→企业成本上升→国内成本推动型通胀，且外国报复导致本国出口下降。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论“政府是否应限制自由贸易”或“MNCs 是否惠及东道国”时，正反各展开 2–3 条完整因果链，并在结论中融入 AO3 权衡视角——如短期保护幼稚产业可行但长期应撤除以免滋生低效，以及东道国能否借助环保法规、最低工资与本地采购要求来放大 MNC 正效应。"
    ],
    "pitfall": "Confusing import quotas with tariffs as sources of government tax revenue, or overlooking home-country impacts of MNCs and the new 2027–2029 environmental sustainability rationale for trade restrictions.",
    "pitfalls": [
      "混淆四种限制工具的特征：只有关税（tariff）会直接为政府带来税收收入；进口配额（quota）是数量上限，政府补贴（subsidy）反而消耗财政支出，禁运（embargo）是全面禁止进口。",
      "评价 MNCs 时只写东道国、漏掉母国：6.2.3 明确要求双向掌握 MNCs 对东道国（host country）与母国（home country）的利弊，审题切勿张冠李戴。",
      "忽略 2027–2029 新增考点：新考纲新增 6.2.2 全球化变动原因与六大后果，以及 6.2.5 第八条保护理由——promote environmental sustainability（例如限制高排放或破坏雨林产品进口）。",
      "忽略进口需求弹性对关税有效性的影响：若进口的是本国无法替代的必需能源或关键零件（价格无弹性），关税几乎无法大幅减少进口，反而直接推高国内通胀与企业成本。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 6 · International trade and globalisation",
        "Topic 6.2 · Globalisation and trade restrictions"
      ]
    }
  },
  "igcse:6.3": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 6 · Topic 6.3",
    "titleEn": "Foreign exchange rates",
    "titleZh": "汇率",
    "concept": "A foreign exchange rate is the price of one currency expressed in terms of another currency. Under a floating exchange rate, currency values appreciate or depreciate according to market demand and supply driven by trade, interest rates, speculation and cross-border flows, directly altering export and import prices and demand.",
    "conceptZh": "汇率是一种货币以另一种货币计价的价格。2027–2029 CIE 0455 新考纲全面聚焦浮动汇率体系（正式移除固定汇率及固定与浮动对比），并新增了买卖外汇的六大官方动因、浮动汇率/升值/贬值的明确定义，以及运用外汇供求图分析汇率波动原因及其对进出口价格与需求的影响。",
    "goal": "Define foreign exchange rate, floating exchange rate, appreciation and depreciation, analyse currency demand and supply fluctuations with diagrams and evaluate their effects on export and import prices and demand（掌握汇率、浮动汇率、升值与贬值的定义，用外汇供求图分析波动成因，并评估其对进出口价格与需求的影响）。",
    "rule": "In a floating exchange rate market, currency appreciation makes exports dearer in foreign currency and imports cheaper in domestic currency, whereas depreciation makes exports cheaper abroad and imports dearer at home（在浮动汇率市场中，本币升值使出口品外币标价变贵、进口品本币标价变便宜；本币贬值则使出口品外币标价变便宜、进口品本币标价变贵）。",
    "formulas": [
      {
        "label": "Export & Import Price Conversion（进出口价格汇率换算）",
        "expr": "Foreign price of export = Domestic price × e; Domestic price of import = Foreign price / e (where e = foreign currency per 1 unit of domestic currency)",
        "latex": [
          "P_{\\text{export (foreign)}} = P_{\\text{domestic}} \\times e",
          "P_{\\text{import (domestic)}} = \\frac{P_{\\text{foreign}}}{e}"
        ],
        "note": "令 e 表示“每 1 单位本币可兑换的外币数量”（如 $/£）。e 上升即本币升值：本国出口品的外币价格同步上涨，外国进口品的本币价格同步下降。"
      },
      {
        "label": "Appreciation vs Depreciation Trade Direction（升值与贬值的贸易效应）",
        "expr": "Appreciation: Export foreign price↑ (Q_x↓), Import domestic price↓ (Q_m↑); Depreciation: Export foreign price↓ (Q_x↑), Import domestic price↑ (Q_m↓)",
        "latex": [
          "\\text{Appreciation}: P_{\\text{export (foreign)}} \\uparrow \\Longrightarrow Q_{\\text{exports}} \\downarrow \\text{ and } P_{\\text{import (domestic)}} \\downarrow \\Longrightarrow Q_{\\text{imports}} \\uparrow",
          "\\text{Depreciation}: P_{\\text{export (foreign)}} \\downarrow \\Longrightarrow Q_{\\text{exports}} \\uparrow \\text{ and } P_{\\text{import (domestic)}} \\uparrow \\Longrightarrow Q_{\\text{imports}} \\downarrow"
        ],
        "note": "升值压制出口需求、刺激进口需求（通常削弱贸易顺差或扩大逆差）；贬值增强出口价格竞争力、抑制进口（但也会推高进口原材料成本）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. Six Reasons Driving Currency Demand & Supply（买卖外汇的六大动因与供求方向）",
        "detail": "凡引起资金「流入本国」的交易——外国买本国出口商品与服务、外国投资者购置本国资本品、海外利润/利息/股息汇回本国、海外侨民汇款回本国、投机者看涨买入本币或政府入市买入本币——均增加本币需求（D 右移）；反之，凡引起资金「流出本国」的交易（如本国进口、对外投资、汇出利润或看跌抛售本币）均增加本币供给（S 右移）。"
      },
      {
        "title": "2. Interest Rates & Speculation Shifting Equilibrium（利率变动与投机如何重塑均衡汇率）",
        "detail": "当本国央行提高利率时，本国银行存款与金融资产回报更具吸引力→海外资金涌入需先兑换本币（本币需求 D₁→D₂ 右移），同时本国居民减少向海外转移资金（本币供给左移）→推动本币升值。若外汇投机者预期本币将走强并提前大举买入，同样会直接拉动本币需求曲线右移并实现升值。"
      },
      {
        "title": "3. Exchange Rate Impact on Trade Prices & Demand（汇率变动对进出口价格与需求的传导）",
        "detail": "本币升值后，同样以本币标价的出口品折算为外币后价格上涨，外国买家需求减少；而以外币标价的进口品折算为本币后变得更便宜，本国消费者与企业进口需求上升。本币贬值则正好相反：出口外币价下跌提振出口销量，进口本币价上涨抑制进口，但进口能源与原材料涨价可能触发成本推动型通胀。"
      }
    ],
    "diagram": {
      "type": "igcse-forex-floating",
      "badge": "CIE 0455 标准图解 · Exam Diagram",
      "title": "Floating Foreign Exchange Market Diagram（浮动汇率供求均衡图）",
      "axes": "纵轴 Y：Exchange rate（外币/本币，如 $/£）｜横轴 X：Quantity of domestic currency（本币数量）",
      "steps": [
        "1. 绘制初始外汇均衡：向下倾斜的本币需求曲线 D₁ 与向上倾斜的本币供给曲线 S₁ 交于初始均衡汇率 E₁。",
        "2. 判断曲线移动方向：出口需求增加、本国加息吸引外资或看涨投机使本币需求右移（D₁→D₂）；进口增加、本国降息或资本外流使本币供给右移（S₁→S₂）。",
        "3. 读出新均衡与升贬值结果：均衡汇率上升即本币升值（appreciation），下降即本币贬值（depreciation），随后据图推导出出口与进口价格及数量变化。"
      ],
      "caption": "2027–2029 考纲仅考查浮动汇率供求图（移除固定汇率），画图时务必写清纵轴汇率单位与横轴货币名称。"
    },
    "apply": "Always label which currency is on the horizontal axis in Paper 1 and Paper 2 forex diagrams, verify price conversion numerically, and evaluate trade revenue effects using elasticity of demand（画图与审题必须先盯紧横轴是哪一种货币，用具体数值核验进出口换算方向，并在 Paper 2 评价中引入进出口需求价格弹性）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ审题抓手：先看清交易主体是在“买入本币（D 右移）”还是“卖出本币换外币（S 右移）”；遇到汇率报价变化（如 $1.20/£ → $1.35/£），立刻用 1 单位本币能换更多还是更少外币来判断升贬值，绝不凭直觉猜测。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义 floating exchange rate 必写“determined by demand and supply in the foreign exchange market”；定义 appreciation / depreciation 必须明确“in a floating exchange rate”且说明相对他国货币价值的上升或下降。",
      "Step 3 · Paper 2 Analyse (6 marks) 画图与因果链：若题目要求用供求图分析加息对汇率的影响，须画出 D₁→D₂ 右移与均衡汇率上升，并写出完整逻辑链：加息→外资套利流入→对本币需求增加→本币升值→出口外币价上升、出口需求下降，进口本币价下降、进口需求上升。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论“本币贬值/升值是否惠及经济”时，正反分别分析进出口竞争力、就业增长、通胀（进口原料价）与经常账户，关键 AO3 权衡点在于进出口需求价格弹性（PED）、企业能否用本土原料替代进口以及他国经济景气度。"
    ],
    "pitfall": "Mixing up which currency appreciates when reading an exchange rate quote, or revising fixed exchange rates, devaluation and revaluation which were removed in the 2027–2029 syllabus.",
    "pitfalls": [
      "2027–2029 考纲明确删减提示：旧考纲 6.3.5 固定汇率体系（fixed exchange rates）、法定升值（revaluation）、法定贬值（devaluation）以及固定与浮动汇率优缺点对比均已正式移除；请严格使用 floating exchange rate、appreciation 与 depreciation！",
      "看反汇率报价的升贬方向：当汇率从 $1.20/£ 变为 $1.35/£ 时，1 英镑能买到更多美元，说明英镑升值（appreciation）、美元贬值（depreciation），切勿误以为英镑贬值。",
      "混淆出口与进口对本币供求的影响：本国出口增加→外国人要买本币支付→本币需求（D）右移；本国进口增加→本国人要卖本币换外币→本币供给（S）右移。",
      "忽略需求价格弹性对贸易总额的制约：本币贬值虽使出口外币价变便宜，但仅当出口与进口需求富有弹性时，出口总收入才会显著上升、进口总支出才会显著下降。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 6 · International trade and globalisation",
        "Topic 6.3 · Foreign exchange rates"
      ]
    }
  },
  "igcse:6.4": {
    "curriculum": "cie-0455",
    "unitBadge": "Section 6 · Topic 6.4",
    "titleEn": "Current account of the balance of payments",
    "titleZh": "国际收支经常账户",
    "concept": "The current account of the balance of payments records a country's international income inflows and expenditure outflows across four components: trade in goods, trade in services, primary income and secondary income. Persistent current account deficits or surpluses directly affect GDP, employment, inflation and the foreign exchange rate, guiding government policies for balance of payments stability.",
    "conceptZh": "国际收支经常账户（current account of the balance of payments）全面记录一国与世界其他地区在货物贸易、服务贸易、初次收入与二次收入四大项目上的资金流入与流出。CIE 0455 考纲要求准确计算各分项及经常账户总赤字/盈余，剖析失衡成因，评估其对 GDP、就业、通胀与汇率的宏观后果，并比较财政/货币政策、贸易限制与供给侧政策的有效性。",
    "goal": "Calculate balances across the four components of the current account, explain causes of deficits and surpluses, analyse impacts on GDP, employment, inflation and exchange rates, and evaluate policies for balance of payments stability（精确计算经常账户四大分项及总余额，解释赤字与盈余成因，分析其对 GDP、就业、通胀与汇率的影响，并评估国际收支稳定政策）。",
    "rule": "The overall current account balance equals the sum of trade in goods, trade in services, primary income and secondary income; while demand-side cuts and tariffs reduce deficits quickly with side effects, supply-side policies build lasting competitiveness without retaliation（经常账户总余额等于货物贸易、服务贸易、初次收入与二次收入之和；紧缩需求或加征关税虽见效快却伴随衰退、通胀或报复代价，供给侧政策则能在避免贸易报复的同时持久提升出口竞争力）。",
    "formulas": [
      {
        "label": "Current Account Balance Identity（经常账户总余额公式）",
        "expr": "Current Account = Trade in Goods + Trade in Services + Primary Income + Secondary Income",
        "latex": [
          "\\text{Current Account} = \\text{Trade in Goods} + \\text{Trade in Services} + \\text{Primary Income} + \\text{Secondary Income}"
        ],
        "note": "即使某国出现货物贸易顺差，若服务贸易、初次收入与二次收入之和呈现更大逆差，整体经常账户仍可能处于赤字状态。"
      },
      {
        "label": "Trade Balance & Surplus/Deficit Rule（贸易余额与顺逆差判定）",
        "expr": "Component balance = Credits (inflows) − Debits (outflows); > 0 means surplus, < 0 means deficit",
        "latex": [
          "\\text{Component Balance} = \\text{Credits (Inflows)} - \\text{Debits (Outflows)}",
          "\\text{Balance} > 0 \\Longrightarrow \\text{Surplus}; \\quad \\text{Balance} < 0 \\Longrightarrow \\text{Deficit}"
        ],
        "note": "任何让外汇流入本国的项目（如出口、外资股息回流、接受外援）均为正项 Credits；任何让外汇流出本国的项目（如进口、利润外流、对外援助）均为负项 Debits。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. Causes of Current Account Deficits & Surpluses（经常账户赤字与盈余的成因）",
        "detail": "本国通胀率高于贸易伙伴、劳动生产率偏低、本币升值（令出口变贵、进口变便宜）、国内经济高速增长拉动强劲进口需求，或大量外资利润汇出（初次收入逆差），均会引发经常账户赤字；相反，高生产率、优质高附加值产品、温和通胀、贸易伙伴经济繁荣及本币贬值则有助于形成经常账户盈余。"
      },
      {
        "title": "2. Consequences on GDP, Employment, Inflation & Exchange Rate（对四大宏观指标的传导后果）",
        "detail": "经常账户赤字意味着净出口偏低→压低总需求，拖慢 GDP 增长并可能导致出口及本土竞争行业失业上升，同时缓解部分需求拉动通胀；此外，进口支出超过出口收入会增加本币供给、减少本币需求→推动浮动汇率贬值（随后进口变贵可能诱发成本推动通胀）。经常账户盈余则相反：推高总需求、GDP 与就业，但若经济逼近满负荷易引发需求拉动通胀，并推动本币升值进而逐步削弱出口价格优势。"
      },
      {
        "title": "3. Comparing Policies for BOP Stability（国际收支稳定政策的效果对比）",
        "detail": "紧缩性财政/货币政策（增税、减支、加息）虽能压低国内总需求从而减少进口，但会拖累 GDP 增长并增加周期性失业（加息还可能推升汇率反伤出口）；关税与配额等贸易限制可短期抑进口，却易引发物价上涨与外国报复；供给侧政策（教育培训、研发创新、基础设施建设）通过提高生产率与出口质量根治赤字且无报复风险，但需要较长见效时间与政府前期投入。"
      }
    ],
    "diagram": {
      "type": "igcse-current-account",
      "badge": "CIE 0455 概念模型 · Conceptual Model",
      "title": "Current Account Structure, Macro Impacts & Policy Levers（经常账户结构、宏观影响与治理政策模型）",
      "axes": "顶栏：4 大分项加总（货物 + 服务 + 初次收入 + 二次收入）｜ 中栏：经常账户余额公式 ｜ 底栏：逆差与顺差宏观后果",
      "steps": [
        "1. 汇总四大分项余额：分别计算 Trade in goods、Trade in services、Primary income 与 Secondary income 的净流入/净流出，求和判定总顺逆差。",
        "2. 追踪四大宏观后果：由净出口与外汇供求变化，依次推演对 GDP、employment、inflation 与 foreign exchange rate 的方向性冲击。",
        "3. 匹配治理政策组合：区分短期抑制进口（紧缩财政/货币政策、关税配额）与长期提质降本（供给侧政策），并权衡衰退、通胀与报复副作用。"
      ],
      "caption": "CIE 0455 聚焦经常账户自身结构与宏观政策评估，不考查 AP 宏观中的资本与金融账户恒等式（CA + CFA = 0）。"
    },
    "apply": "Calculate every current account component cleanly with exact signs in Paper 1, and in Paper 2 evaluate whether a deficit is harmful (consumer imports vs capital-goods imports) and compare short-run demand policies against long-run supply-side reforms（Paper 1 严审四大分项归类与加减符号，Paper 2 须区分赤字来源——消费品进口 vs 资本品进口——并权衡短期需求/限制政策与长期供给侧改革的利弊）。",
    "applySteps": [
      "Step 1 · Paper 1 MCQ审题抓手：归类题紧扣四项边界（实物=goods，旅游/银行/运输=services，投资利润/利息/股息与跨境薪酬=primary income，无对价援助/赠款=secondary income）；计算题务必把所有四项全部纳入，不要漏算初次与二次收入。",
      "Step 2 · Paper 2 Define / Explain (2–4 marks) 得分点：定义经常账户赤字须指出“total outflows exceed total inflows across trade in goods, services, primary and secondary income”；解释为何货物顺差仍可能出现经常账户赤字时，明确点出服务、初次与二次收入的净逆差超过了货物顺差。",
      "Step 3 · Paper 2 Analyse (6 marks) 因果链：分析持续经常账户赤字的后果时，按考纲 6.4.3 明确展开四大指标链条：如出口不足、进口偏高→总需求下降→GDP 放缓与就业下滑；同时本币供给大于需求→汇率贬值→进口原料涨价→成本推动型通胀。",
      "Step 4 · Paper 2 Discuss (8 marks) 双面评价与 AO3 权衡：讨论“经常账户赤字是否必然有害”或“供给侧政策是否是最佳治理手段”时，正方写消耗外汇、外债风险与本土失业，反方写若赤字源于进口先进资本品则长期能扩产增出口、小额短期赤字易被浮动汇率自动调节；治理政策评价则权衡供给侧的长期无报复优势与其高财政成本及较长时滞。"
    ],
    "pitfall": "Confusing primary income (investment returns and factor income) with secondary income (unrequited transfers like foreign aid), or stopping current account calculations after trade in goods and services.",
    "pitfalls": [
      "漏算初次与二次收入：许多考生计算经常账户余额时只算了“货物贸易 + 服务贸易”（即贸易余额 balance of trade），忘加 primary income 与 secondary income 导致失分。",
      "混淆初次收入与二次收入：股息、利息、利润及跨境劳工报酬属于有要素投入回报的 primary income；国际援助、慈善捐款等无对价单向转移属于 secondary income。",
      "误以为加息必然改善经常账户赤字：虽然紧缩性货币政策（加息）会压低国内消费从而减少进口，但高利率同时吸引外资流入推高浮动汇率（appreciation），反而使出口变贵、进口变便宜，削弱缩减赤字的效果。",
      "切忌混入 AP 宏观考纲：CIE 0455 6.4 严格限定于 Current Account（经常账户），不要在答题中生搬 AP 的 Capital & Financial Account（CA + CFA = 0）或贷款基金模型。"
    ],
    "source": {
      "book": "Cambridge IGCSE Economics 0455 (2027–2029 Syllabus)",
      "path": [
        "Section 6 · International trade and globalisation",
        "Topic 6.4 · Current account of the balance of payments"
      ]
    }
  }
};
