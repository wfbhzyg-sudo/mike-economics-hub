// Compiled Study Focus (expanded formulas, mechanisms, diagrams, steps) for psychology (ap-psych).
export const psychExpandedLessonFocus = {
  "psychology:0.1": {
    "rule": "Only a controlled experiment using manipulation of an independent variable and random assignment can establish causation, whereas random sampling governs generalizability to the wider population（只有操纵自变量并实施随机分组的受控实验才能确立因果关系，而随机抽样决定结论能否推广至目标总体）。",
    "formulas": [
      {
        "label": "均值、Z 分数与正态分布经验法则 / Mean, Z-Score & Normal Curve",
        "expr": "Mean = sum(x)/n; z = (x - mean)/SD; Normal Curve: 68% / 95% / 99.7%",
        "latex": [
          "\\bar{x} = \\frac{\\sum x_i}{n}, \\quad z = \\frac{x - \\mu}{\\sigma}",
          "\\mu \\pm 1\\sigma \\approx 68\\%, \\quad \\mu \\pm 2\\sigma \\approx 95\\%, \\quad \\mu \\pm 3\\sigma \\approx 99.7\\%"
        ],
        "note": "正态分布下均值=中位数=众数；百分等级（Percentile Rank）表示低于或等于该分数的群体百分比，例如 +1 SD 约对应第 84 百分位（50% + 34%）。"
      },
      {
        "label": "偏态分布规律与相关系数区间 / Skewness & Correlation Coefficient",
        "expr": "Positive skew: Mean > Median; Negative skew: Mean < Median; -1 <= r <= +1",
        "latex": [
          "\\text{Positive (Right) Skew: } \\bar{x} > \\text{Median}",
          "\\text{Negative (Left) Skew: } \\bar{x} < \\text{Median}",
          "-1.00 \\le r \\le +1.00 \\quad (|r| \\to 1 \\implies \\text{stronger})"
        ],
        "note": "极端值（outliers）会拉扯均值（mean），故偏态数据应优先用中位数（median）代表集中趋势；r = -0.82 的相关强度大于 r = +0.65。"
      },
      {
        "label": "统计显著性与效应量标准 / Statistical Significance & Effect Size",
        "expr": "p < 0.05 (statistically significant); Effect size: <=0.2 small, 0.3-0.7 medium, >=0.8 large",
        "latex": [
          "p < 0.05 \\implies \\text{Unlikely due to chance (Statistically Significant)}",
          "\\text{Effect Size: } \\le 0.2 \\text{ (Small)}, \\quad 0.3\\text{--}0.7 \\text{ (Medium)}, \\quad \\ge 0.8 \\text{ (Large)}"
        ],
        "note": "2024 CED 明确考察效应量分级：统计显著仅说明非偶然，但大样本下微弱差异也可显著，需结合效应量评估实际意义。"
      }
    ],
    "mechanisms": [
      {
        "title": "因果推断机制：实验法 vs. 非实验法（Experiment vs. Non-Experimental）",
        "detail": "1. 实验法（Experimental）：研究者主动操纵自变量（IV），用随机分组（random assignment）平衡被试个体差异，测量因变量（DV），借助对照组、安慰剂（placebo）和双盲（double-blind）排除混淆变量，从而建立因果关系。\n2. 非实验法（Non-Experimental）：相关研究（correlational）只测量两个自然变量的关系，存在双向因果问题（directionality problem）与第三变量问题（third-variable problem）；个案研究（case study）、自然观察（naturalistic observation）、问卷调查（survey，常含李克特量表 Likert scale 或结构化访谈，易受社会期许偏差 social desirability bias 与措辞影响）以及元分析（meta-analysis，综合多项研究）均不能单独证明因果。"
      },
      {
        "title": "伦理审查与科学纠错机制（APA Ethics, Peer Review & Replication）",
        "detail": "1. 伦理底线：所有人类与动物研究须经机构审查委员会（IRB/IACUC）批准；参与者须签署知情同意（informed consent，未成年人需监护人同意加本人知情赞同 assent）；全程保护免受身心伤害并维护保密性/匿名性；若因研究需要采用欺瞒（deception）或同谋（confederates），结束后必须进行彻底的事后说明（debriefing）。\n2. 科学演化：单次显著结果并非定论，结论必须经过同行评审（peer review）和基于明确操作性定义的重复验证（replication），同时随样本量增加避免极端均值误判（回归均值 regression toward the mean）。"
      },
      {
        "title": "2024+ 新考纲 FRQ 双题型得分逻辑（AAQ & EBQ）",
        "detail": "1. AAQ（Article Analysis Question，7分）：给出一篇同行评审研究摘要，依次要求识别研究方法、变量的操作性定义、解读统计量（如均值/SD/r/p/效应量）、分析伦理合规性、判断样本推广性（generalizability），并结合数据论证是否支持原假设。\n2. EBQ（Evidence-Based Question，7分）：给出心理学议题与 3 篇研究材料，须先提出明确无骑墙的可辩护主张（defensible claim），再分别引用两篇不同材料的具体证据，并各运用一个不同的心理学概念完整阐释证据如何支撑该主张。"
      }
    ],
    "diagram": {
      "type": "psych-research-methods",
      "badge": "AP Psychology CED 标准图解 · Research & Data Pipeline",
      "title": "心理学研究设计、抽样分组与数据推断全流程 / Research Methods & Statistical Inference Map",
      "axes": "上栏三列：实验法（因果推断）｜相关法（r 预测无因果）｜描述法（随机抽样推广）；下栏：统计推断（p < 0.05、偏态与效应量）与 APA 伦理规范",
      "steps": [
        "1. 先看抽样（Sampling）：是否为随机抽样？这决定结果能否推广（Generalize）到目标总体。",
        "2. 再看设计（Design）：有没有主动操纵 IV + 随机分组（Random Assignment）？有才能下因果结论，否则仅为相关或描述。",
        "3. 读数与伦理（Stats & Ethics）：检查分布偏态、|r| 大小、p < 0.05、效应量以及 IRB/知情同意/事后说明是否完整。"
      ],
      "caption": "黄金区分法则：Random Sampling 管推广（Generalizability），Random Assignment 管因果（Causation），二者绝不互换。"
    },
    "apply": "先定位题干考查的是方法设计（2.A–2.C）、伦理审查（2.D）、数据统计（3.B–3.C）还是论证逻辑（4.A–4.B），再用关键词逐项排除超范围推断。",
    "applySteps": [
      "步骤 1（定方法）：在题干中找 manipulate / randomly assigned（实验法），否则若仅测两变量关系则为相关法，观察/访谈/个案/汇总为描述或元分析。",
      "步骤 2（查操作与控制）：在 MCQ 与 AAQ 中，操作性定义必须具体到可测量的数值或行为标准；同时排查混淆变量、安慰剂效应与主试期望偏差（双盲）。",
      "步骤 3（算与读统计）：有极端值时优先选 median；相关系数只看绝对值比强弱、看正负定方向，绝不把高相关写成 causes/proves；p < 0.05 仅表非偶然。",
      "步骤 4（核伦理与推广）：检查样本是否为 convenience sample（限制 generalizability），以及是否满足 IRB、consent/assent、confidentiality、harm protection、debriefing。",
      "步骤 5（写 EBQ 论证）：立论必须明确选边站（不可“视情况而定”），每段严格遵循“引用具体材料数据 + 定义并链接心理学概念 + 回扣总主张”。"
    ]
  },
  "psychology:1.1": {
    "rule": "Heredity establishes biological predispositions while environment shapes how those predispositions are expressed, so twin, family, and adoption studies quantify their interaction rather than treating nature and nurture as mutually exclusive（遗传奠定先天倾向而环境调节其表达，双生子、家系与领养研究旨在分离并衡量二者的交互作用而非非此即彼）。",
    "formulas": [
      {
        "label": "先天与后天交互模型 / Nature × Nurture Interaction",
        "expr": "Heredity (Predisposition) × Environment (Experience) => Behavior & Mental Processes",
        "latex": [
          "\\text{Heredity (Nature)} \\times \\text{Environment (Nurture)} \\Longrightarrow \\text{Behavior \\& Mental Processes}"
        ],
        "note": "切忌写成纯加法或单一决定论；同一遗传倾向在不同家庭/文化环境下可表现出截然不同的行为结果。"
      },
      {
        "label": "双生子与领养研究推断法则 / Behavioral Genetics Inference Logic",
        "expr": "MZ (~100% genes) > DZ (~50% genes) => Genetic factor; MZ together > MZ apart => Environmental factor",
        "latex": [
          "r_{\\text{MZ}} > r_{\\text{DZ}} \\implies \\text{Genetic Influence}, \\quad r_{\\text{MZ together}} > r_{\\text{MZ apart}} \\implies \\text{Environmental Influence}"
        ],
        "note": "领养研究中：领养子女特质更接近亲生父母提示遗传影响，更接近养父母则提示共同家庭环境影响。"
      }
    ],
    "mechanisms": [
      {
        "title": "行为遗传三大研究范式的分离机制（Twin, Adoption & Family Designs）",
        "detail": "1. 双生子研究（Twin Studies）：同卵双胞胎（MZ）共享近 100% 基因，异卵双胞胎（DZ）约共享 50% 基因；若两者在相同家庭长大但 MZ 相似度显著高于 DZ，说明遗传起重要作用；若同卵双胞胎相似度小于 1.00 或同养高于分养，则直接证明环境同样不可或缺。\n2. 领养研究（Adoption Studies）：将基因来源（亲生父母）与成长环境（养父母）自然拆开，观察被试在人格、智力或心理障碍上更靠近哪一方。\n3. 家系研究（Family Studies）：观察家族中特质聚集程度，但因亲属通常既共享基因又共享家庭环境，分离先天与后天的能力弱于双生子与领养研究。注意：三者均属于非实验研究（non-experimental），不能随机分配基因。"
      },
      {
        "title": "自然选择与演化视角的科学边界（Evolutionary Theory vs. Eugenics Misuse）",
        "detail": "1. 科学应用：演化心理学从“是否提升祖先的生存率（survival）与繁殖成功率（reproductive success）”解释普遍心理倾向，如对蛇类/高空的快速警觉、婴儿哭声引发照料者回应等。\n2. 伦理警示（Skill 1.B）：历史上部分人将自然选择曲解为社会达尔文主义与优生学（eugenics），鼓吹强制绝育或歧视特定族群/残障群体。AP 考纲明确要求学生能识别心理学理论被不当或歧视性滥用的社会后果。"
      }
    ],
    "diagram": {
      "type": "psych-heredity-environment",
      "badge": "AP Psychology CED 标准图解 · Biopsychosocial Interaction",
      "title": "遗传与环境交互及双生子/领养研究对照模型 / Heredity–Environment & Twin/Adoption Logic",
      "axes": "左栏：遗传相似性（MZ 100% / DZ 50% / 亲生父母）；右栏：环境共享度（同养 / 分养 / 养父母）",
      "steps": [
        "1. 看研究类型（2.A）：涉及 MZ/DZ 对比为双生子研究，涉及亲生/养父母对比为领养研究，均为非实验设计。",
        "2. 比遗传效应：基因越相似（MZ > DZ，或更似亲生父母），相关越高说明遗传贡献越明显。",
        "3. 比环境效应：即使 MZ 基因几乎完全一致，只要相关性 < 1.00 或同养 > 分养，就表明环境交互作用不可或缺。"
      ],
      "caption": "核心原则：没有“纯基因”或“纯环境”的复杂心理特质；高遗传度也绝不意味着环境干预无效。"
    },
    "apply": "先识别题干描述的是行为遗传研究数据（2.A）、演化适应机制（1.A）还是优生学等理论误用（1.B），再紧扣“交互作用”排除绝对决定论选项。",
    "applySteps": [
      "步骤 1（辨方法）：凡是对比同卵/异卵双胞胎、亲生/养父母的研究均属非实验（correlational/quasi-experimental）研究，排除声称“随机分配基因”或“实验操纵遗传”的选项。",
      "步骤 2（读相关表）：若表格中 MZ apart 的相关依然较高，说明遗传有贡献；若 MZ together > MZ apart 或 MZ 相关远低于 1.00，说明环境同样关键。",
      "步骤 3（识演化）：题干若出现 survival advantage、reproductive success、ancestral environment、natural selection 等信号，锁定 evolutionary perspective。",
      "步骤 4（判伦理滥用）：若题干提到依据遗传/演化论点剥夺群体权利、限制生育或宣称群体天生优劣，直接对应 eugenics 及 Skill 1.B 的歧视性误用考点。"
    ]
  },
  "psychology:1.2": {
    "rule": "Voluntary skeletal actions belong to the somatic nervous system, whereas involuntary internal regulation is balanced between the arousing sympathetic and calming parasympathetic divisions of the autonomic nervous system（有意识的骨骼肌动作归躯体神经系统掌管，而无意识的内脏调节由自主神经系统内的交感唤醒与副交感平复两分支动态平衡）。",
    "formulas": [
      {
        "label": "神经系统层级结构 / Nervous System Hierarchy",
        "expr": "Nervous System -> CNS (Brain + Spinal Cord) <-> PNS [Somatic (Voluntary) + Autonomic (Involuntary)]",
        "latex": [
          "\\text{CNS (Brain + Spinal Cord)} \\longleftrightarrow \\text{PNS} = \\text{Somatic (Voluntary)} + \\text{Autonomic (Involuntary)}"
        ],
        "note": "任何从脑或脊髓以外发出并连接肢体/内脏的指令都需经过 PNS；脑和脊髓本身才属于 CNS。"
      },
      {
        "label": "自主神经动态拮抗平衡 / Autonomic Homeostatic Balance",
        "expr": "Sympathetic (Arousal: HR up, Pupils dilate, Digestion down) <=> Parasympathetic (Calm: HR down, Pupils constrict, Digestion up)",
        "latex": [
          "\\text{Sympathetic (Fight-or-Flight): } \\text{HR}\\uparrow,\\; \\text{Digestion}\\downarrow",
          "\\text{Parasympathetic (Rest-and-Digest): } \\text{HR}\\downarrow,\\; \\text{Digestion}\\uparrow"
        ],
        "note": "助记法：Para-sympathetic 就像 Parachute（降落伞），把应激后飙升的生理唤醒安全降回稳态。"
      }
    ],
    "mechanisms": [
      {
        "title": "自上而下与双分支协同机制（CNS ↔ PNS Coordination）",
        "detail": "1. 信息输入与整合：外部感受器经 PNS 将刺激上传至脊髓和大脑（CNS）；CNS 评估情境后同时下达两条输出指令。\n2. 躯体 vs 自主并行执行：例如演讲前看到台下观众时，躯体神经系统（Somatic）控制双腿走上讲台、手握麦克风并开口发声（自主控制骨骼肌）；与此同时，自主神经系统（Autonomic）无需意识指令便自动调节心率、掌心出汗和胃肠蠕动。"
      },
      {
        "title": "交感唤醒与副交感回落的生理切换（Fight-or-Flight → Rest-and-Digest）",
        "detail": "1. 威胁期（Sympathetic 激活）：面对突发危险（如急刹车或野兽），交感神经迅速提高心率与血压、扩张支气管与瞳孔、刺激肾上腺释放肾上腺素（adrenaline）并调动血糖，同时暂停消化以把血液集中供给骨骼肌。\n2. 恢复期（Parasympathetic 激活）：确认安全后，副交感神经接管，减缓心率、收缩瞳孔、重启消化腺分泌并降低血糖消耗，使机体回归内环境稳态（homeostasis）。"
      }
    ],
    "diagram": {
      "type": "psych-nervous-system",
      "badge": "AP Psychology CED 标准图解 · Anatomical Hierarchy",
      "title": "人类神经系统四级树状架构图 / Human Nervous System Subdivisions",
      "axes": "顶层：Nervous System → 第二层：CNS / PNS → 第三层：Somatic / Autonomic → 第四层：Sympathetic / Parasympathetic",
      "steps": [
        "1. 第一问“在哪”：仅涉及脑或脊髓内部处理 → CNS；涉及传递到肌肉/腺体/感官 → PNS。",
        "2. 第二问“能否有意识控制”：骨骼肌主动动作 → Somatic；心跳/瞳孔/出汗/消化 → Autonomic。",
        "3. 第三问“紧张还是放松”：备战加速/抑制消化 → Sympathetic；平静减速/促进消化 → Parasympathetic。"
      ],
      "caption": "高频混淆警示：Sympathetic 抑制消化、放大瞳孔；Parasympathetic 促进消化、收缩瞳孔，切勿搞反消化方向。"
    },
    "apply": "解题采用“两步二分法”：先判 CNS 还是 PNS，若属 PNS 再判自主（voluntary→Somatic）还是非自主（involuntary→Sympathetic/Parasympathetic）。",
    "applySteps": [
      "步骤 1（切分动作）：若题干同时描述“伸手抓方向盘”和“心跳骤增”，先看问句指向哪一个具体表现，避免把同一场景里不同分支张冠李戴。",
      "步骤 2（判断自主性）：凡是书写、奔跑、挥手、弹琴等有意识的骨骼肌运动，一律归入 Somatic Nervous System。",
      "步骤 3（判断唤醒方向）：凡是心率/呼吸加快、出汗、瞳孔扩大、口干/消化减缓，选 Sympathetic；反之危机后心率回落、恢复胃口、深呼吸放松，选 Parasympathetic。",
      "步骤 4（读生理数据表）：遇到 Skill 3.A 数据表时，注意“心率↑ + 消化酶↓ + 瞳孔↑”是典型的交感神经同步指标，勿被单一非自主指标迷惑。"
    ]
  },
  "psychology:1.3": {
    "rule": "Neural communication fires electrically down the axon by the all-or-none principle and bridges the synapse chemically via neurotransmitters, whose activity can be amplified by agonists or reuptake inhibitors and blocked by antagonists（神经信号在轴突内按“全或无”原则电传导、在突触间隙经神经递质化学传递，其效应可被激动剂和再摄取抑制剂增强、被拮抗剂阻断）。",
    "formulas": [
      {
        "label": "动作电位时序与全或无原则 / Action Potential Sequence",
        "expr": "Resting (-70 mV) -> [Input >= Threshold (-55 mV)] -> Depolarization (+40 mV) -> Repolarization -> Refractory Dip (-85 mV) -> Resting",
        "latex": [
          "\\text{Resting } (-70\\text{ mV}) \\xrightarrow{\\ge \\text{Threshold } (-55\\text{ mV})} \\text{Depolarization } (+40\\text{ mV})",
          "\\longrightarrow \\text{Repolarization \\& Refractory Period } (-85\\text{ mV})"
        ],
        "note": "刺激强弱并不改变单个动作电位的峰值幅度（永远是全或无），而是通过提高发放频率（firing rate）和动员更多神经元来编码。"
      },
      {
        "label": "脊髓反射弧与突触药物调控 / Reflex Arc & Synaptic Drug Action",
        "expr": "Sensory -> Interneuron (Spinal Cord) -> Motor; Agonist / Reuptake Inhibitor => Signal Up, Antagonist => Signal Down",
        "latex": [
          "\\text{Sensory Neuron} \\longrightarrow \\text{Interneuron (Spinal Cord)} \\longrightarrow \\text{Motor Neuron}",
          "\\text{Agonist / Reuptake Inhibitor } (\\uparrow \\text{Synaptic Activity})",
          "\\text{vs.}\\quad \\text{Antagonist } (\\downarrow \\text{Receptor Action})"
        ],
        "note": "四大精神活性药物分类：兴奋剂 Stimulants（↑神经活动）、抑制剂 Depressants（↓神经活动）、致幻剂 Hallucinogens（知觉/认知扭曲）、阿片类 Opioids（镇痛与欣快）。"
      }
    ],
    "mechanisms": [
      {
        "title": "神经元内部电传导与脱髓鞘/突触疾病（Neural Firing & Disorders）",
        "detail": "1. 传导路径：树突（dendrites）接收上游递质信号并在胞体整合；当兴奋性输入总和超过阈限（threshold）时，细胞膜去极化（depolarization）并触发动作电位沿轴突（axon）向终末传导；随后进入不应期（refractory period，短暂超极化至约 -85 mV），恢复静息电位（-70 mV）后方可再次发放。\n2. 两大考纲典型病理：多发性硬化症（Multiple Sclerosis, MS）源于胶质细胞形成的髓鞘退化，导致电传导减速或中断、出现运动迟缓与麻木；重症肌无力（Myasthenia Gravis）源于神经肌肉接头处的乙酰胆碱（ACh）受体受损，信号无法有效激活肌肉而引发极度肌无力。"
      },
      {
        "title": "神经递质、激素与精神活性药物的突触博弈（Chemical Messengers & Drug Use）",
        "detail": "1. 递质 vs 激素：神经递质跨越微米级突触间隙，快发快止（经再摄取 reuptake 或酶分解清除）；激素由内分泌腺分泌入血，起效较慢但作用持久（2024 CED 重点考 adrenaline、leptin、ghrelin、melatonin、oxytocin）。\n2. 药物作用与成瘾循环：阿片类（opioids，如吗啡/海洛因）充当内啡肽激动剂镇痛，而纳洛酮充当拮抗剂阻断受体解毒；SSRIs 与可卡因属于再摄取抑制剂（reuptake inhibitors），分别令血清素或多巴胺在突触间隙停留更久。长期反复用药会使大脑适应并产生耐受性（tolerance，需加大剂量才能获得同等效应）、成瘾（addiction，明知有害仍强迫性渴求使用）以及停药后的戒断反应（withdrawal）。"
      }
    ],
    "diagram": {
      "type": "psych-action-potential",
      "badge": "AP Psychology CED 标准图解 · Electrophysiology",
      "title": "动作电位膜电位-时间曲线与突触传递 / Action Potential Curve & Synaptic Transmission",
      "axes": "横轴：Time (ms)；纵轴：Membrane Potential (mV)，关键水平线：-70 mV 静息、-55 mV 阈限、+40 mV 峰值、-85 mV 不应期低谷",
      "steps": [
        "1. 静息段（-70 mV）：细胞内相对带负电，等待兴奋与抑制性输入汇总。",
        "2. 达阈与去极化（Rising → +40 mV）：跨过阈值线即触发全或无飙升，电位翻转呈正值。",
        "3. 复极化与不应期（Dip to -85 mV）：电位短暂低于静息值，神经元在此窗口难以再次激发，确保冲动单向传导。"
      ],
      "caption": "2024 CED 排除提示：只需掌握电位变化阶段与概念，无需背诵钠钾泵（sodium-potassium pump）具体生化机制。"
    },
    "apply": "面对神经传导与药物考题，按“电传导曲线位置 → 神经元类型 → 递质/激素对应功能 → 药物机理与大类”四步精准定位。",
    "applySteps": [
      "步骤 1（读电压曲线）：-70 mV 平线=resting potential；急剧上升段=depolarization；顶点=+40 mV；跌破 -70 mV 的下冲低谷=refractory period（hyperpolarization）。",
      "步骤 2（判反射弧）：若题干强调“手在感觉到烫之前已经缩回”，说明信号在脊髓经 sensory → interneuron → motor 完成，未等大脑皮层下达指令。",
      "步骤 3（配递质与激素）：记牢“镇痛内啡肽、传痛 P 物质；主抑制 GABA、主兴奋谷氨酸；饿了胃饥饿素 ghrelin（咕噜叫）、饱了瘦素 leptin、睡眠褪黑素 melatonin、亲密催产素 oxytocin”。",
      "步骤 4（辨药物机理）：先问“增强还是阻断递质信号”：直接模仿结合=agonist；挡住受体不让结合=antagonist；阻止突触前回收=reuptake inhibitor（本质也增强突触内效应）。"
    ]
  },
  "psychology:1.4": {
    "rule": "Although specific brain regions specialize in distinct sensory, motor, emotional, and cognitive functions across contralateral hemispheres, neuroplasticity allows undamaged circuits to reorganize and compensate over time（尽管大脑各结构及对侧半球存在明确的功能定位，但神经可塑性使未受损的神经回路能够随经验与损伤持续重组与代偿）。",
    "formulas": [
      {
        "label": "裂脑对侧视觉与语言加工法则 / Split-Brain Contralateral Rule",
        "expr": "Right Visual Field -> Left Hemisphere (Speech: Can Name Aloud); Left Visual Field -> Right Hemisphere (Cannot Name Aloud, Left Hand Can Select)",
        "latex": [
          "\\text{Right Visual Field} \\longrightarrow \\text{Left Hemisphere (Speech Output)}",
          "\\text{Left Visual Field} \\longrightarrow \\text{Right Hemisphere (Left Hand Control, No Speech)}"
        ],
        "note": "裂脑病人切断胼胝体后两半球无法互通：右视野看到的物体能说出名称，左视野看到的物体说不出但能用左手准确摸出或画出。"
      },
      {
        "label": "脑成像技术时空分辨对比 / EEG vs. fMRI Resolution",
        "expr": "EEG = Electrical Waves (High Temporal Resolution); fMRI = Blood Oxygen Flow (High Spatial Resolution)",
        "latex": [
          "\\text{EEG: Electrical Brain Waves (High Temporal Resolution)}",
          "\\text{fMRI: Blood-Oxygen Flow (High Spatial Resolution)}"
        ],
        "note": "看“什么时候/脑电波睡眠分期”选 EEG；看“做某认知任务时大脑哪个精确部位被激活”选 fMRI。"
      }
    ],
    "mechanisms": [
      {
        "title": "皮层语言分工与失语症对比（Broca's vs. Wernicke's Aphasia）",
        "detail": "1. 布罗卡区（Broca's area，左额叶靠近运动皮层）：负责将想法转化为流畅的发声肌肉指令。受损后表现为布罗卡失语症——能听懂别人说话，但自己开口极其吃力、断断续续、缺乏语法词。\n2. 韦尼克区（Wernicke's area，左颞叶靠近听觉皮层）：负责解码词汇意义与组织语义连贯的语句。受损后表现为韦尼克失语症——语速流畅且语调自然，但内容毫无逻辑（“语词沙拉”），同时难以理解他人的口语或文字。"
      },
      {
        "title": "边缘系统与皮层协同（Limbic System & Prefrontal Executive Control）",
        "detail": "1. 快速情绪与记忆编码：感官刺激先经丘脑（thalamus，嗅觉除外）分流，一方面直达杏仁核（amygdala）触发恐惧或警觉反应，另一方面送至皮层精细评估；海马体（hippocampus）则将新经历整合为可提取的长时外显记忆（受损会导致无法形成新记忆）。\n2. 稳态与理性刹车：下丘脑（hypothalamus）调节体温、饥渴与昼夜节律并调控垂体分泌激素；额叶前端的前额叶皮层（prefrontal cortex）承担计划、冲动抑制与社会判断（如经典个案 Phineas Gage 额叶受损后性格巨变、冲动失控）。"
      },
      {
        "title": "大脑研究的伦理边界与可塑性代偿（Ethics of Lesion Studies & Neuroplasticity）",
        "detail": "1. 伦理限制（Skill 2.D）：研究者绝不能为了实验目的故意损毁健康人类大脑组织（违反 protection from harm 伦理原则），因此只能依托意外创伤、中风或必要医疗手术（如裂脑术）的个案研究（case study），结合无创的 EEG 与 fMRI 推断脑区功能。\n2. 神经可塑性（Neuroplasticity）：大脑并非一成不变，尤其在儿童期可塑性极强——当某一皮层区受损或长期缺失某种感官输入时，邻近未受损脑区可重新布线接管部分功能。"
      }
    ],
    "diagram": {
      "type": "psych-brain-structures",
      "badge": "AP Psychology CED 标准图解 · Functional Neuroanatomy",
      "title": "大脑四大脑叶、边缘系统与脑干功能定位图 / Brain Lobes, Limbic System & Brain Stem",
      "axes": "外层：额/顶/颞/枕四叶（含布罗卡、韦尼克、运动与体感带）；深层：胼胝体、边缘系统五结构、小脑与延髓",
      "steps": [
        "1. 定位症状类别：生命体征→延髓；平衡协调→小脑；情绪恐惧→杏仁核；新记忆→海马体；内稳态饥渴→下丘脑。",
        "2. 定位皮层四叶：看→枕叶；听与懂语言→颞叶；摸与空间→顶叶；规划决策/动肌肉/开口说→额叶。",
        "3. 遇到左右视野/左右手题目，立刻画交叉箭头：右视野→左脑（能说）+ 右手；左视野→右脑（不能说）+ 左手。"
      ],
      "caption": "高频区分：海马体管“记住事实/事件”，小脑管“平衡与骑车等程序动作”；布罗卡区“说不出”，韦尼克区“听不懂且胡说”。"
    },
    "apply": "审题时先圈出患者“受损/缺失的能力”与“保留完好的能力”，利用排除法精准匹配单一脑区或成像工具。",
    "applySteps": [
      "步骤 1（抓症状关键词）：记不住新名字=hippocampus；失去恐惧反应=amygdala；走路摇晃拿杯手抖=cerebellum；呼吸心跳危机=medulla；暴躁失控难计划=prefrontal cortex。",
      "步骤 2（解语言题）：能听懂但说得磕磕巴巴=Broca's area（左额叶）；说得流利但答非所问、听不懂=Wernicke's area（左颞叶）。",
      "步骤 3（解裂脑题）：记住“视野先交叉、语言在左脑、左手归右脑”。左视野呈现的词，病人嘴上说“没看见”，但左手却能从幕布后精准挑出对应实物。",
      "步骤 4（解脑研究方法与伦理题）：若题目问为何采用中风个案而非随机分组损毁人脑，直接紧扣 APA 保护免受伤害原则（protection from harm, 2.D）与非实验个案研究局限（2.C，个体特殊难推广）。"
    ]
  },
  "psychology:1.5": {
    "rule": "Across recurring ~90-minute cycles, deep NREM Stage 3 sleep declines while paradoxical REM sleep lengthens toward morning, supporting both physical restoration and memory consolidation（在反复约 90 分钟的睡眠周期中，深睡 NREM 3 期越往后越短、矛盾性 REM 期越往后越长，协同完成生理修复与记忆巩固）。",
    "formulas": [
      {
        "label": "单周期睡眠阶段演替 / ~90-Minute Sleep Cycle Progression",
        "expr": "Awake -> NREM 1 (Hypnagogic) -> NREM 2 -> NREM 3 (Deep Slow-Wave) -> NREM 2 -> REM (Paradoxical)",
        "latex": [
          "\\text{NREM 1} \\longrightarrow \\text{NREM 2} \\longrightarrow \\text{NREM 3 (Deep)} \\longrightarrow \\text{NREM 2} \\longrightarrow \\text{REM (Paradoxical)}"
        ],
        "note": "并非直接从深睡 3 期跳进 REM，而是先回到 NREM 2 期再进入 REM；完整一轮约 90 分钟。"
      },
      {
        "label": "整夜睡眠占比消长规律 / Nighttime Shift in Sleep Architecture",
        "expr": "As hours asleep increase: NREM-3 duration decreases, REM duration increases",
        "latex": [
          "\\text{Time Asleep } \\uparrow \\implies \\text{NREM 3 Duration } \\downarrow, \\quad \\text{REM Duration } \\uparrow"
        ],
        "note": "因此前半夜以深睡修复为主（梦游多发于前半夜），后半夜与清晨前以 REM 睡眠和鲜明梦境为主。"
      }
    ],
    "mechanisms": [
      {
        "title": "昼夜节律与褪黑素同步机制（Circadian Clock & Disruptions）",
        "detail": "1. 光照驱动时钟：视网膜感知外界明暗变化并向脑内昼夜节律中枢传递信号；夜幕降临时促发松果体分泌褪黑素（melatonin）诱导困意，晨光照射则抑制褪黑素分泌。\n2. 节律失调：跨时区飞行（jet lag）或夜班轮岗（shift work）使内在 ~24 小时生物钟与外界昼夜光照错位，叠加文化作息期待与环境噪音（Skill 1.B），导致日间警觉下降、情绪波动及认知效率受损。"
      },
      {
        "title": "REM“矛盾睡眠”与两大运动性障碍的本质分化（RBD vs. Somnambulism）",
        "detail": "1. 为何称“矛盾睡眠（Paradoxical Sleep）”：REM 期大脑皮层代谢活跃、EEG 脑电波快而低幅近似清醒状态且眼球快速转动，但脑干向下抑制运动神经元，使全身骨骼肌处于极度松弛/瘫痪状态（muscle atonia），防止个体在睡梦中受伤。\n2. 精准区分两类易混障碍：若 REM 期的肌肉抑制失灵，个体会在 REM 梦中拳打脚踢、演译梦境，这是 REM 睡眠行为障碍（RBD）；而 梦游症（somnambulism） 发生在前半夜的 NREM 3 期慢波深睡，大脑处于深度睡眠而非生动的 REM 梦境，患者难以叫醒且次日几乎毫无记忆。"
      }
    ],
    "diagram": {
      "type": "psych-sleep-cycles",
      "badge": "AP Psychology CED 标准图解 · Hypnogram & Sleep Architecture",
      "title": "整夜 8 小时睡眠分期图（Hypnogram）与 NREM/REM 消长 / Overnight Sleep Cycle Hypnogram",
      "axes": "横轴：Hours of Sleep (0–8 h)；纵轴：Sleep Stage (Awake, REM, NREM 1, NREM 2, NREM 3)",
      "steps": [
        "1. 看纵轴深度：第 1–2 个周期深探至 NREM 3 谷底，停留时间最长。",
        "2. 看 REM 柱宽：每次回到顶部附近的 REM 平台，持续时间从首周期的约 10 分钟逐步延展至清晨的 40+ 分钟。",
        "3. 联系剥夺效应：若被试反复在进入 REM 时被唤醒，下一晚无干扰睡眠的 REM 占比将大幅反跳（REM Rebound）。"
      ],
      "caption": "2024 CED 更新提醒：传统 4 期 NREM 已合并为 NREM 1–3 期；弗洛伊德“愿望满足/显梦隐梦”理论已移出考纲。"
    },
    "apply": "先辨题干问的是睡眠分期特征（3.A）、五大障碍鉴别（1.A）、文化/作息影响（1.B）还是研究证据论证睡眠功能（4.A/4.B），精准套用 CED 术语。",
    "applySteps": [
      "步骤 1（读睡眠表/脑电图）：慢波深睡=NREM 3（前半夜多）；清醒样快波 + 肌肉瘫痪 + 鲜明梦=REM（后半夜多）；刚入睡坠落抽动=NREM 1 hypnagogic sensations。",
      "步骤 2（秒杀五大障碍）：难入睡/易醒=insomnia；白天突发猝睡直入 REM=narcolepsy；打鼾憋醒缺氧=sleep apnea；REM 期打人演梦=REM sleep behavior disorder；深睡 NREM 3 起身行走无记忆=somnambulism。",
      "步骤 3（分致梦理论）：强调随机脑干神经脉冲被皮层拼凑成故事=activation-synthesis；强调梦境整理白天学习记忆=consolidation theory。",
      "步骤 4（写 EBQ 睡眠论证）：若材料显示“考前充足睡眠组记忆留存率显著高于熬夜组（p < 0.05）”，明确立论支持睡眠有助学业，并链接 memory consolidation 与 restoration 解释机制。"
    ]
  },
  "psychology:1.6": {
    "rule": "Sensory receptors transduce physical energy into neural signals whose detectability follows proportional Weber ratios, while specialized cortical and subcortical pathways process vision, hearing, chemical senses, pain, and balance（感觉感受器将物理能量换能为神经信号，差异察觉服从韦伯比例法则，视觉、听觉、化学感官、痛觉与平衡动觉各循特化通路处理）。",
    "formulas": [
      {
        "label": "韦伯定律（最小可觉差比例法则）/ Weber's Law",
        "expr": "Delta_I / I = k  =>  Delta_I = k * I",
        "latex": [
          "\\frac{\\Delta I}{I} = k \\implies \\Delta I = k \\cdot I"
        ],
        "note": "其中 I 为原始刺激强度，Delta I 为刚好能察觉的变化量（JND），k 为该感官的常数比例。基数越大，所需的绝对增量越大。"
      },
      {
        "label": "感觉换能与丘脑中转路径 / Transduction & Thalamic Relay",
        "expr": "Physical Stimulus (>= 50% Absolute Threshold) -> Transduction -> Thalamus (All senses except Olfaction) -> Sensory Cortex",
        "latex": [
          "\\text{Stimulus } (\\ge 50\\%) \\xrightarrow{\\text{Transduction}} \\text{Neural Signal} \\xrightarrow{\\text{Thalamus (except Smell)}} \\text{Cortex}"
        ],
        "note": "记住唯一例外：嗅觉（Olfaction）不经丘脑中转，直接投射至嗅球并与边缘系统（海马体、杏仁核）紧密相连，故气味极易唤起情绪记忆。"
      },
      {
        "label": "视觉双阶段色彩加工模型 / Two-Stage Color Vision",
        "expr": "Stage 1: Cones (R / G / B Trichromatic) -> Stage 2: Ganglion Cells (R-G, B-Y, Black-White Opponent-Process)",
        "latex": [
          "\\text{Cones (R, G, B)} \\longrightarrow \\text{Ganglion Cells (R--G, B--Y, B--W)} \\implies \\text{Color \\& Afterimages}"
        ],
        "note": "三色说与拮抗说并非互相推翻，而是先后衔接的两个视觉加工阶段；红绿色盲（dichromatism）与全色盲（monochromatism）均源于视锥缺陷。"
      }
    ],
    "mechanisms": [
      {
        "title": "视觉系统加工与两大神经视觉异常（Vision, Prosopagnosia & Blindsight）",
        "detail": "1. 聚焦与感光：晶状体经调节作用（accommodation）改变曲度将影像投射至视网膜（聚焦在视网膜前为近视 nearsightedness，后为远视 farsightedness）；视锥细胞（cones）在中央凹（fovea）处理强光色彩与细节，视杆细胞（rods）负责周边与暗适应（dark adaptation）；视觉信息经视神经穿出盲点后送至枕叶。\n2. 皮层特化障碍：面孔失认症（prosopagnosia）患者看得见五官细节却无法识别熟悉面孔；盲视（blindsight）患者虽初级视皮层受损、主观报告完全失明，却仍可依托皮层下无意识视觉通路避开障碍物或“猜中”移动方向。"
      },
      {
        "title": "听觉编码、皮肤温度与痛觉门控机制（Audition, Touch & Gate-Control Pain）",
        "detail": "1. 听觉：声波频率（frequency）决定音高（pitch），振幅（amplitude）决定响度（loudness）；双耳接收声音的时间差与强度差实现声源定位（sound localization）。中耳听小骨等机械传导受损属传导性耳聋（conduction deafness，助听器有效）；内耳耳蜗毛细胞或听神经受损属感音神经性耳聋（sensorineural deafness，常需人工耳蜗 cochlear implant）。\n2. 触温痛觉：皮肤机械与温度感受器转导触压与冷暖，其中“滚烫（hot）”的痛热感源于温觉与冷觉感受器被同时激活；痛觉受脊髓门控理论（gate-control theory）调控——小纤维传痛开门，大纤维（如揉搓伤处）或大脑下行的注意力分散/内啡肽可关门减痛。截肢者仍感到缺失肢体疼痛或瘙痒称幻肢觉（phantom limb sensation）。"
      }
    ],
    "diagram": {
      "type": "psych-sensation-transduction",
      "badge": "AP Psychology CED 标准图解 · Sensory Pathways",
      "title": "感觉换能、双阶段色觉与六大感觉系统总览 / Transduction & Sensory Systems Overview",
      "axes": "左：物理/化学刺激与阈限（Weber k）→ 中：特化感受器换能（视/听/嗅/味/触痛/前庭动觉）→ 右：大脑对应皮层与加工理论",
      "steps": [
        "1. 心理物理题：先看“50% 最低察觉（absolute threshold）”、“恒定比例差（Weber's law）”还是“久居鲍鱼之肆不闻其臭（sensory adaptation）”。",
        "2. 视觉与听觉题：颜色后像→opponent-process；暗光周边→rods；高音位置/低音频率/中高音齐射；毛细胞损伤→sensorineural。",
        "3. 化学与体觉题：不经丘脑→olfaction；脂肪味→oleogustus；揉搓止痛→gate-control；半规管平衡→vestibular；闭眼摸鼻→kinesthetic。"
      ],
      "caption": "超级高频区分：前庭觉（vestibular）靠内耳半规管管头部平衡与眩晕；动觉（kinesthetic）靠肌肉关节感受器管四肢位置与动作。"
    },
    "apply": "先定位感官通道（心理物理、视、听、嗅味、触痛或平衡动觉），遇到韦伯定律先算常数比例 k 再乘新基数，遇到理论配对则紧抓机制关键词。",
    "applySteps": [
      "步骤 1（算韦伯定律）：从已知条件算 k = Delta_I / I（如 25 / 500 = 0.05），再用新基准强度乘以 k 得出新的最小可觉差，切忌直接照搬旧差值。",
      "步骤 2（辨色彩与视觉障碍）：问红/绿/蓝视锥=trichromatic；问长时间凝视后看白墙出现补色后像=opponent-process；认不出亲人脸=prosopagnosia；宣称失明却能绕障=blindsight。",
      "步骤 3（分耳聋与音高）：耳膜/听小骨机械受损=conduction deafness；长期噪音震坏耳蜗毛细胞或需人工耳蜗=sensorineural deafness。",
      "步骤 4（辨体觉与化学感官）：嗅觉不经丘脑、感冒鼻塞食不知味=sensory interaction；同时激活冷暖感受器=hot；揉搓碰撞处止痛=gate-control theory；旋转后头晕=vestibular；黑暗中精准系鞋带=kinesthetic。"
    ]
  },
  "psychology:2.1": {
    "rule": "Perception blends bottom-up sensory data with top-down schemas, cultural contexts, Gestalt grouping, attentional filters, and depth/constancy cues so the brain constructs stable—yet fallible—interpretations of the world（知觉将自下而上的感觉数据与自上而下的图式、文化语境、格式塔组织、注意过滤及深度恒常性线索融合，使大脑建构出稳定但可能产生错觉的世界图景）。",
    "formulas": [
      {
        "label": "知觉双路径整合模型 (Dual-Pathway Perceptual Integration)",
        "expr": "Bottom-Up (Sensory Features -> Perception) + Top-Down (Schemas / Perceptual Set / Culture -> Filtered Interpretation)",
        "latex": [
          "\\text{Sensory Input} \\longrightarrow \\text{Feature Detection (Bottom-Up)} \\Longrightarrow \\text{Perception}",
          "\\text{Schemas} + \\text{Perceptual Set} + \\text{Culture} \\longrightarrow \\text{Top-Down Filter} \\Longrightarrow \\text{Interpretation}"
        ],
        "note": "陌生、无先验线索的刺激主要依赖 Bottom-up；模糊、残缺或语境强烈的刺激主要依赖 Top-down。"
      },
      {
        "label": "2024 CED 深度知觉线索清单 (Binocular vs. Monocular Depth Cues)",
        "expr": "Binocular (2 eyes) = {Retinal Disparity, Convergence}; Monocular (1 eye / 2D) = {Relative Size, Interposition, Linear Perspective, Texture Gradient, Relative Clarity}",
        "latex": [
          "\\text{Binocular (2 Eyes)} = \\{\\text{Retinal Disparity},\\; \\text{Convergence}\\}",
          "\\text{Monocular (1 Eye)} = \\{\\text{Relative Size},\\; \\text{Interposition},\\; \\text{Linear Perspective}\\}",
          "\\text{Monocular (cont.)} = \\{\\text{Texture Gradient},\\; \\text{Relative Clarity}\\}"
        ],
        "note": "重要边界：2024 CED 将必考单眼深度线索严格限定为上述 5 项，且平面绘画/照片仅能使用单眼线索。"
      },
      {
        "label": "知觉恒常性与似动机制 (Perceptual Constancy & Apparent Movement)",
        "expr": "Changing Retinal Image + Contextual Depth/Angle Correction => Stable Perceived Size / Shape / Color; Sequential Static Frames => Apparent Movement",
        "latex": [
          "\\Delta \\text{Retinal Image (Distance / Angle / Illumination)}",
          "\\longrightarrow \\text{Perceptual Constancy} \\Longrightarrow \\text{Stable Size, Shape, or Color}",
          "\\text{Rapid Sequential Static Stimuli} \\longrightarrow \\text{Apparent Movement} \\Longrightarrow \\text{Perceived Motion}"
        ],
        "note": "门打开时视网膜成像由矩形变梯形但仍知觉为矩形（Shape constancy）；电影胶片与闪烁霓虹灯体现 Apparent movement。"
      }
    ],
    "mechanisms": [
      {
        "title": "内部与外部过滤机制：图式、知觉定势与文化语境",
        "detail": "大脑并非中立的照相机。内部因素方面，个体已有图式（Schemas）和当下形成的知觉定势（Perceptual set）会预先激活特定预期，引导自上而下加工（如把模糊字符“13”在数字列中看作 13、在字母列中看作 B）。外部因素方面，周围情境（Context）、既往经验及文化规范同样重塑知觉——例如成长在直角建筑密集（Carpentered world）文化中的人更易受 Müller-Lyer 错觉影响。"
      },
      {
        "title": "格式塔组织与选择性注意的交互作用",
        "detail": "格式塔原则（Figure-ground 区分主体与背景、Proximity 按空间邻近成组、Similarity 按外观相似成组、Closure 自动补全缺口）使杂乱的视觉输入瞬间变得井然有序。同时，注意作为感觉与知觉的交互关口，既能通过选择性注意（Selective attention）让我们在喧闹聚会中屏蔽无关噪音并在听到自己名字时立刻转向（Cocktail party effect），也会因认知带宽有限而导致对未注意目标或环境突变的视而不见（Inattentional blindness 与 Change blindness）。"
      },
      {
        "title": "二维视网膜到三维立体世界的重建：深度线索与恒常性",
        "detail": "视网膜本质上是二维平面，大脑靠两类线索重建第三维：近距离立体感高度依赖双眼线索——双眼间距导致左右眼成像存在视网膜视差（Retinal disparity，物体越近视差越大），且双眼注视近物时眼肌内聚（Convergence，张力越大越近）；远距离及平面图像则依赖 5 种单眼线索（遮挡 Interposition、线性透视 Linear perspective、相对大小 Relative size、纹理梯度 Texture gradient、相对清晰度 Relative clarity）。借助距离估算，知觉恒常性（Size/Shape/Color constancy）让我们在视网膜投影剧烈变化时仍维持物体属性稳定；若线索被刻意操纵，则会触发视错觉或似动（Apparent movement）。"
      }
    ],
    "diagram": {
      "type": "psych-perception-gestalt",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "格式塔组织原则与双路径知觉加工图 (Gestalt Grouping & Perceptual Processing)",
      "axes": "左栏：格式塔四大组织原则（Figure-Ground / Proximity / Similarity / Closure） ｜ 右栏：Bottom-Up 与 Top-Down 双向箭头汇入深度线索与注意过滤",
      "steps": [
        "1. 判别加工方向：先看题干强调“从零散像素/笔画拼出整体”（Bottom-up），还是“受先入为主的期望/语境引导解读”（Top-down / Perceptual set）。",
        "2. 匹配格式塔四原则：区分主体背景选 Figure-ground；按距离成群选 Proximity；按形状颜色归类选 Similarity；脑补缺失轮廓选 Closure。",
        "3. 核对深度线索维度：只要题干涉及照片、油画或单眼观察，立即排除 Binocular cues（Retinal disparity / Convergence），只在 5 个 Monocular cues 中作答。"
      ],
      "caption": "核心速记：二维平面只能用单眼线索（Monocular）；双眼视差（Retinal disparity）随物体变近而增大，随物体变远而减小。"
    },
    "apply": "Solve AP Perception items by separating internal vs. external filters, distinguishing 2D monocular cues from 3D binocular cues, and checking whether an attentional error involves an unnoticed new object or an unnoticed alteration（解题三步：先分内外过滤方向，再分二维单眼与三维双眼线索，最后辨析注意盲视类型）。",
    "applySteps": [
      "第一步（定方向）：问自己“知觉是被外部物理特征驱动，还是被内部预期/文化背景驱动？”——前者对应 Bottom-up processing，后者对应 Top-down processing / Perceptual set / Schema。",
      "第二步（辨线索）：遇到深度知觉题，先看有几只眼参与或媒介是否为平面画作/照片。平面媒介必选单眼线索（遮挡=Interposition、平行线汇聚=Linear perspective、近大远小=Relative size、近粗远细=Texture gradient、近清远糊=Relative clarity）；真实三维近物看左右像差（Retinal disparity）或眼球内转肌张力（Convergence）。",
      "第三步（分盲视）：未能看到视野中突然出现的意外物体（如大猩猩走过篮球场）是 Inattentional blindness；未能发现原本存在的对象发生前后替换或改动（如问路人换了人）是 Change blindness。",
      "第四步（联 AAQ/EBQ 题型）：在 2024+ 新考纲 AAQ（Article Analysis Question）中，若实验操纵“语境启动词”或“视觉干扰负荷”，需精准写出操作性定义（如“正确察觉换人比例”作为 Change blindness 的 DV），并结合技能 1.B 阐述文化与预期如何系统性偏向知觉判断。"
    ]
  },
  "psychology:2.2": {
    "rule": "Human decision-makers rely on concepts, schemas, and executive functions alongside fast heuristics, making judgments vulnerable to availability, representativeness, framing, mental set, functional fixedness, gambler's fallacy, and sunk-cost fallacy（人类决策在概念、图式与执行功能之外广泛依赖快速启发式，因而极易受到可得性、代表性、框架效应、心理定势、功能固着、赌徒谬误与沉没成本谬误的偏差影响）。",
    "formulas": [
      {
        "label": "图式动态修正路径 (Schema Modification: Assimilation vs. Accommodation)",
        "expr": "New Info + Existing Schema (Unchanged) -> Assimilation; New Info + Schema Conflict -> Accommodation (Modified Schema)",
        "latex": [
          "\\text{New Info} + \\text{Unchanged Schema} \\longrightarrow \\text{Assimilation} \\Longrightarrow \\text{Integrated Example}",
          "\\text{New Info} + \\text{Schema Conflict} \\longrightarrow \\text{Accommodation} \\Longrightarrow \\text{Revised / New Schema}"
        ],
        "note": "同化（Assimilation）不改结构，顺应（Accommodation）重构框架——在 Unit 2 认知与 Unit 3 发展中均为核心必考。"
      },
      {
        "label": "问题解决双策略权衡 (Algorithm vs. Heuristic Trade-off)",
        "expr": "Algorithm = Exhaustive Search => Guaranteed Accuracy (High Time Cost); Heuristic = Mental Shortcut => High Speed (Systematic Bias Risk)",
        "latex": [
          "\\text{Algorithm}:\\; \\text{Step-by-Step Exhaustive Search} \\Longrightarrow \\text{Guaranteed Solution (Slower)}",
          "\\text{Heuristic}:\\; \\text{Availability / Representativeness} \\Longrightarrow \\text{Rapid Judgment (Error-Prone)}"
        ],
        "note": "高频考法：区分“靠鲜活记忆估概率”（Availability）与“靠刻板原型判身份”（Representativeness）。"
      },
      {
        "label": "创造力思维对比 (Divergent vs. Convergent Thinking)",
        "expr": "Divergent Thinking (1 Problem -> Many Novel Solutions) vs. Convergent Thinking (Many Clues -> 1 Best Answer)",
        "latex": [
          "\\text{Divergent Thinking}:\\; 1\\text{ Problem} \\longrightarrow \\text{Many Novel Solutions}",
          "(\\text{Impeded by Functional Fixedness \\& Mental Set})",
          "\\text{Convergent Thinking}:\\; \\text{Multiple Clues} \\longrightarrow 1\\text{ Single Correct Answer}"
        ],
        "note": "多项选择题测试收敛思维（Convergent thinking）；头脑风暴“回形针的一百种用法”测试发散思维（Divergent thinking）。"
      }
    ],
    "mechanisms": [
      {
        "title": "概念建构与图式演化的双机制（原型、同化与顺应）",
        "detail": "面对海量信息，大脑用概念（Concepts）打包同类事物，并以原型（Prototype，如“知更鸟”之于鸟类）作为快速比对模板——越接近原型的对象识别越快。随着新经验涌入，人们通过同化（Assimilation）将兼容信息直接套入旧图式（如把斑马叫作“条纹马”）；当新信息与旧图式冲突时，则通过顺应（Accommodation）修正原有认知结构（如建立“斑马是独立物种”的新图式）。"
      },
      {
        "title": "启发式与情境效应如何制造系统性判断偏差",
        "detail": "代表性启发式（Representativeness heuristic）让人仅凭表面特征与原型的匹配度下结论（如因某人戴眼镜、爱读诗就断定他是古典文学教授而非占比高出百倍的卡车司机），忽略基础概率；可得性启发式（Availability heuristic）让人把脑中最容易想起、情绪最鲜活的画面当作高频事件（如看了空难新闻后高估飞行风险）。此外，框架效应（Framing）通过“80%存活”与“20%死亡”的等价表述切换风险偏好；启动效应（Priming）通过先前接触的词汇或线索无意识激活联想网络，悄悄左右后续判断。"
      },
      {
        "title": "决策陷阱与问题解决障碍：定势、固着、谬误与执行功能",
        "detail": "心理定势（Mental set）指执着于过去曾奏效的解题套路而忽视更简捷的新方法；功能固着（Functional fixedness）是其特例，特指只看见物品的常规用途（如只把硬币当钱花，想不到用它拧螺丝），直接压制发散思维（Divergent thinking）。在经济与概率决策中，赌徒谬误（Gambler's fallacy）错误地认为连续抛硬币出五次正面后“下一次更可能出反面”；沉没成本谬误（Sunk-cost fallacy）则因不甘心放弃已经花掉的钱、时间或精力，继续坚持注定亏损的选择。唯有借助前额叶主导的执行功能（Executive functions：规划、抑制冲动、监控目标与批判性思维），人才能跳出惯性偏差。"
      }
    ],
    "diagram": {
      "type": "psych-cognition-heuristics",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "认知决策双轨模型与偏差地图 (Problem-Solving & Cognitive Bias Map)",
      "axes": "左轨：算法与执行功能（慢速、系统、目标导向） ｜ 右轨：启发式与情境捷径（快速、省力、易偏误）",
      "steps": [
        "1. 查偏差源头：问判断错误来自“记忆鲜活易提取”（Availability）、“像不像某类人的原型”（Representativeness），还是“等价措辞换了正负表述”（Framing）。",
        "2. 辨两大障碍：重复套用过去成功的解题步骤是 Mental set；被物品常规功能框死想不到新用途是 Functional fixedness。",
        "3. 分两大谬误：误信随机事件有“拉平补偿趋势”是 Gambler's fallacy；因为“已经买票/投入太久”而不愿止损是 Sunk-cost fallacy。"
      ],
      "caption": "核心速记：记忆提取容易 = 可得性（Availability）；套用刻板原型 = 代表性（Representativeness）；已花成本难割舍 = 沉没成本（Sunk-cost）。"
    },
    "apply": "Distinguish biases by identifying what drives the error—vivid recall (availability), prototype matching (representativeness), wording (framing), prior object use (functional fixedness), or irrecoverable past investment (sunk-cost)—and verify experimental causality via random assignment（解题关键：锁定误差驱动源并结合实验随机分组判断因果）。",
    "applySteps": [
      "第一步（秒分两大启发式）：题干出现“最近新闻报道/亲眼目睹/瞬间想到”→ 选 Availability heuristic；题干出现“符合对某职业的典型印象/忽略人群总比例”→ 选 Representativeness heuristic。",
      "第二步（秒分定势与固着）：反复套用先前成功过的解题策略或算术步骤 → Mental set；只看到工具的传统用途（如用鞋跟砸核桃想不到）→ Functional fixedness。",
      "第三步（秒分两大谬误）：涉及抛硬币、轮盘赌、投篮手感认为“连输多次该轮到赢了”→ Gambler's fallacy；涉及“票已买/课已报/项目已投百万所以必须硬着头皮继续”→ Sunk-cost fallacy。",
      "第四步（攻克 AAQ 技能 2.A）：遇到决策偏差研究材料时，先看研究者是否主动操纵表述或情境（如随机分配至“收益框架”与“损失框架”组）——只要有自变量操纵与随机分配，即为 Experiment（实验法），可下因果结论；若仅调查日常决策习惯，则为非实验的相关或调查研究。"
    ]
  },
  "psychology:2.3": {
    "rule": "Distinct explicit, implicit, and prospective memory systems rely on synaptic long-term potentiation and are best understood by integrating the multi-store pathway, active working memory components, and semantic levels of processing（外显、内隐与前瞻性记忆系统以突触长时程增强为生理基础，认知上需综合多存储流程、主动工作记忆组件与深度语义加工层次加以解释）。",
    "formulas": [
      {
        "label": "多存储模型与工作记忆架构 (Multi-Store & Working Memory Architecture)",
        "expr": "Sensory (Iconic / Echoic) -> [Attention] -> STM / Working Memory -> [Encoding] -> LTM; Working Memory = Central Executive + Phonological Loop + Visuospatial Sketchpad",
        "latex": [
          "\\text{Sensory (Iconic / Echoic)} \\longrightarrow \\text{Attention} \\longrightarrow \\text{STM / Working Memory} \\longrightarrow \\text{LTM}",
          "\\text{Working Memory} = \\text{Central Executive} + \\text{Phonological Loop} + \\text{Visuospatial Sketchpad}"
        ],
        "note": "语音环路与视空间画板相对独立：同时做“听觉言语+视觉空间”双任务干扰小，同时做两个言语任务则严重冲突。"
      },
      {
        "label": "加工层次深度排序 (Levels of Processing Hierarchy)",
        "expr": "Shallow (Structural: Visual) < Intermediate (Phonemic: Sound) < Deep (Semantic: Meaning) => Strongest Retention",
        "latex": [
          "\\text{Structural (Appearance)} < \\text{Phonemic (Sound)} < \\text{Semantic (Meaning)}",
          "\\text{Deeper Semantic Processing} \\Longrightarrow \\text{Stronger Retention \\& Retrieval}"
        ],
        "note": "Craik & Lockhart 模型解释为何“死盯字形/默念押韵”远不如“用新词造句解释含义”记得牢。"
      },
      {
        "label": "记忆的突触生物学基础 (Long-Term Potentiation)",
        "expr": "Repeated Neural Firing => Increased Synaptic Efficiency (LTP) => Durable Memory Trace",
        "latex": [
          "\\text{Frequent Synaptic Activation} \\longrightarrow \\text{LTP} \\Longrightarrow \\uparrow \\text{Synaptic Connection Strength}"
        ],
        "note": "LTP（长时程增强）是 2024 CED 在记忆章节明确强调的生物机制：“一起放电的神经元连得更紧”。"
      }
    ],
    "mechanisms": [
      {
        "title": "记忆类型三维区分：外显、内隐与前瞻性记忆",
        "detail": "按提取意识与内容划分：外显记忆（Explicit memory）易于有意识提取并向他人讲述，分为记录“何时何地发生在我身上的事”的情景记忆（Episodic memory，如高中毕业典礼）与记录“客观事实与词义”的语义记忆（Semantic memory，如知道法国首都是巴黎）。内隐记忆（Implicit memory）难以用语言拆解说明，最典型的是程序性记忆（Procedural memory，如无须思考便能流利弹奏钢琴曲或系鞋带）。前瞻性记忆（Prospective memory）则面向未来，负责在恰当时刻触发预定动作（如看到药盒或闹钟响起时记得服药）。"
      },
      {
        "title": "工作记忆（Working Memory）如何升级传统短时记忆",
        "detail": "经典多存储模型（Multi-store model）把短时记忆视为被动暂存盒，信息经感觉记忆（视觉 Iconic memory 约 0.2–0.5 秒；听觉 Echoic memory 约 2–4 秒）靠注意进入 STM，再经努力加工（Effortful processing）转入 LTM。工作记忆模型进一步揭示 STM 其实是一个积极处理信息的心理工作台：中央执行系统（Central executive）像总指挥一样分配注意力并调控任务，语音环路（Phonological loop）暂存并默读口语/文字语音，视空间画板（Visuospatial sketchpad）操纵心理图像与空间路径，二者各司其职、并行协作。"
      },
      {
        "title": "加工层次模型与神经突触长时程增强（LTP）的衔接",
        "detail": "加工层次模型（Levels of processing）指出，记忆留存率不只取决于在短时记忆里待了多久，而主要取决于加工深度：仅看大小写或字体（Structural 结构加工）最浅，判断押韵（Phonemic 语音加工）居中，分析词义与个人联系（Semantic 语义加工）最深。从神经生物学看，持续而深入的神经回路激活会诱发突触后受体敏感性提高与神经递质释放效率上升，即长时程增强（Long-term potentiation, LTP），使神经元间的连接在物理层面持久加固。"
      }
    ],
    "diagram": {
      "type": "psych-memory-models",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "多存储记忆流程、工作记忆组件与长时记忆分类模型 (Multi-Store, Working Memory & LTM Systems)",
      "axes": "上层：多存储流程（Sensory → Working/STM ⇄ LTM）；下层左：外显记忆（情景/语义）与前瞻记忆；下层右：内隐记忆（程序性/条件反射/自动加工）",
      "steps": [
        "1. 追踪信息流向：感觉记忆（图像 <1s、声像 3–4s）经注意（Attention）进入工作/短时记忆，再经编码进入容量无限的长时记忆（LTM）。",
        "2. 辨工作记忆组件：心里默念号码看语音环路（Phonological Loop）；心理旋转图形看视空间画板（Visuospatial Sketchpad）；统筹分心看中央执行系统（Central Executive）。",
        "3. 辨 LTM 与前瞻记忆：能言传的经历/事实=Explicit（Episodic/Semantic，依赖海马体与额叶）；动作技能/条件反射=Implicit（依赖小脑与基底核）；记得未来待办事项=Prospective。"
      ],
      "caption": "核心速记：外显记忆重“说出是什么”（Episodic/Semantic），内隐程序性记忆重“身体怎么做”（Procedural），前瞻性记忆重“未来别忘做”（Prospective）。"
    },
    "apply": "Classify any memory scenario first by memory type (explicit episodic/semantic, implicit procedural, or prospective), then pinpoint the exact cognitive model component (multi-store, working memory subsystem, or processing depth)（解题先定记忆类型，再精确匹配多存储、工作记忆子系统或加工深度）。",
    "applySteps": [
      "第一步（判记忆类型）：先看时间指向——“记住明天交作业/下班买牛奶”立即选 Prospective memory；再看能否口述——具体个人往事选 Episodic，通用知识选 Semantic，骑车/滑冰/盲打技能选 Procedural（Implicit）。",
      "第二步（拆工作记忆双任务题）：题干出现“同时做两件事互不干扰”时，检查是否一件事占语音环路（如听播客/背数字）、另一件事占视空间画板（如脑中拼图/认路）；若两件同属听觉语言任务则发生通道竞争。",
      "第三步（判多存储 vs. 加工层次）：题干强调视觉残像（Iconic）或回声延迟（Echoic）属于 Multi-store model；题干对比“看字母大小写 vs. 判读音 vs. 判词义”属于 Levels of processing model。",
      "第四步（攻克 AAQ 技能 2.A）：在分析记忆模型实验论文时，确认研究者是否随机分组并操纵加工任务（如 Structural/Phonemic/Semantic 三组），精准定性为 Experiment 并说明操纵任务即自变量（IV）、回忆正确率即因变量（DV）。"
    ]
  },
  "psychology:2.4": {
    "rule": "Encoding effectiveness rises dramatically when learners organize material into meaningful chunks, hierarchies, or spatial mnemonics and use distributed practice rather than massed cramming, while presentation order creates primacy and recency advantages（通过组块、层级组织、位置助记法以及分散练习而非集中突击可大幅提升编码效率，而呈现顺序则会产生首因与近因优势）。",
    "formulas": [
      {
        "label": "间隔效应与系列位置规律 (Spacing & Serial Position Laws)",
        "expr": "Retention(Distributed Practice) > Retention(Massed Practice) for equal total time; Recall(Start: Primacy) & Recall(End: Recency) > Recall(Middle)",
        "latex": [
          "\\text{Retention}_{\\text{Distributed}} > \\text{Retention}_{\\text{Massed}} \\qquad (\\text{Equal Total Study Time})",
          "P(\\text{Recall}_{\\text{Primacy}}) \\;\\&\\; P(\\text{Recall}_{\\text{Recency}}) > P(\\text{Recall}_{\\text{Middle}})"
        ],
        "note": "对比两种练习方式时，核心实验控制条件是“总学习时长相等”（例如每天 20 分钟 × 6 天 vs. 考前一次性 120 分钟）。"
      },
      {
        "label": "组块化扩容关系 (Chunking Capacity Expansion)",
        "expr": "Effective Items Encoded = Number of Meaningful Chunks x Items per Chunk",
        "latex": [
          "\\text{Effective Encoded Items} = (\\text{Chunks in Working Memory}) \\times (\\text{Items per Chunk})"
        ],
        "note": "工作记忆一次约可容纳 4–7 个组块；若每组块打包 3–4 个熟悉字母或数字（如 FBI-CIA-NBA），总信息量成倍增加。"
      },
      {
        "label": "编码实验数据的描述统计 (Descriptive Statistics — Skill 3.B)",
        "expr": "Mean x-bar = Sum(x_i) / n; Range = x_max - x_min; Median resists extreme outliers",
        "latex": [
          "\\bar{x} = \\frac{\\sum x_i}{n}, \\qquad \\text{Range} = x_{\\text{max}} - x_{\\text{min}}"
        ],
        "note": "AP 技能 3.B 高频考法：数据存在极端异常值（Outlier）导致偏态分布时，中位数（Median）比均值（Mean）更稳健地反映中心趋势。"
      }
    ],
    "mechanisms": [
      {
        "title": "组织化编码与助记策略：组块、层级与位置记忆法",
        "detail": "工作记忆的带宽极其有限，死记硬背孤立符号会迅速超载。组块化（Chunking）利用长时记忆中已有的熟悉模式把零散符号打包为更少的有意义单元（如把 1-9-9-9-2-0-2-4 拆为两个年份 1999 与 2024）。更进一步，分类（Categories）与层级组织（Hierarchies）把知识点编织成树状概念网络，而位置记忆法（Method of loci）则调动人类高度发达的视空间导航记忆，将抽象清单逐一“摆放”在熟悉居室或校园路线的地标上，在编码阶段就预埋了极具辨识度的空间提取线索。"
      },
      {
        "title": "间隔效应为何击败考前突击（Distributed vs. Massed Practice）",
        "detail": "集中练习（Massed practice，即考前通宵“抱佛脚”）在短时间内造成熟悉感幻觉，但神经系统缺乏巩固窗口，且重复刺激导致注意力迅速衰减。相反，分散练习（Distributed practice）把同等总学习时长拆分为多个间隔时段，每次间隔后的重新编码都迫使大脑重新激活并重构记忆痕迹，配合睡眠中的记忆巩固（Consolidation）与突触长时程增强（LTP），使长时保持率显著领先。"
      },
      {
        "title": "系列位置效应的成因：首因效应与近因效应的双重来源",
        "detail": "按顺序听读一串词表后立即回忆，成绩往往呈 U 形曲线。开头条目享有首因效应（Primacy effect），因为它们最先进入工作记忆，竞争最少，获得了最充分的复述与编码时间，因而顺利进入长时记忆；结尾条目享有近因效应（Recency effect），因为它们刚刚呈现完毕，仍新鲜地停留在短时/工作记忆中尚未被后续信息挤出；中间条目既不够早以获充分复述，又已被后续条目冲淡，因此最容易遗忘。"
      }
    ],
    "diagram": {
      "type": "psych-encoding-levels",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "加工深度阶梯、助记编码与间隔效应图 (Encoding Depth, Mnemonics & Spacing)",
      "axes": "左栏：由浅入深的编码阶梯（Structural → Phonemic → Semantic） ｜ 右栏：组块化、位置记忆法与分散练习（Spacing Effect）巩固增益",
      "steps": [
        "1. 沿阶梯比较深度：从浅层的结构视觉（Structural）与语音押韵（Phonemic）迈向深层的语义理解（Semantic），记忆留存率逐级跃升。",
        "2. 匹配具体编码工具：把条目放进熟悉房间路线=Method of loci；把零散数字字母按意义打包=Chunking；按概念树分大类小类=Hierarchies。",
        "3. 判断练习分布与顺序：总时长相等时拆开多日学=Distributed practice（触发 Spacing effect）；清单首尾（Primacy/Recency）回忆率显著高于中间。"
      ],
      "caption": "核心速记：深层语义加工 + 组块/位置记忆法 + 分散练习（Spacing effect）构成高效编码的三大支柱。"
    },
    "apply": "Match the scenario to the exact encoding tool (method of loci, chunking, hierarchy, distributed practice, or serial position), and on experimental or data items check random assignment (Skill 2.B) and outlier-resistant statistics (Skill 3.B)（先精准匹配编码策略，再从实验控制与描述统计双维度检验数据题）。",
    "applySteps": [
      "第一步（策略精准配对）：涉及想象沿着熟悉的回家路线摆放词汇 → Method of loci；涉及把 12 位代码拆成 3 个熟悉年份 → Chunking；涉及画思维导图分大类子类 → Hierarchies/Categories。",
      "第二步（检验间隔效应实验设计 — 技能 2.B）：在 AAQ 或实验评估题中，检查两组的总学习时间是否相等、是否进行了随机分组（Random assignment）；若直接拿“尖子班”和“普通班”比较，立刻锁定缺乏随机分组引发的混淆变量（Confounding variable）。",
      "第三步（处理编码数据计算 — 技能 3.B）：计算均值 x̄ = ∑xᵢ / n、极差 Range = x_max − x_min 与排序后的中位数（Median）；若发现单个极端高分或低分拉偏均值，明确指出 Median 比 Mean 更能代表典型水平。",
      "第四步（串联 EBQ 证据写作）：当 EBQ 要求围绕“如何提高长期学业记忆”提出主张时，可直接引用 Distributed practice（Spacing effect）与 Chunking/Hierarchies 实证研究作为两条独立且互补的科学证据。"
    ]
  },
  "psychology:2.5": {
    "rule": "Durable storage depends on moving information beyond brief, capacity-limited sensory and short-term buffers into virtually unlimited long-term memory through elaborative rehearsal, autobiographical relevance, and biological consolidation, whereas brain damage, disease, or early immaturity disrupts retention（持久记忆存储依赖通过精细复述、自传体联结与生物巩固将信息从短暂有限的感觉与短时缓冲转入近乎无限的长时记忆，而脑损伤、退行性疾病或早期发育不成熟会破坏存储过程）。",
    "formulas": [
      {
        "label": "四大记忆存储系统参数对照 (Storage Duration & Capacity Comparison)",
        "expr": "Sensory (Iconic ~0.2-0.5 s, Echoic ~2-4 s) -> STM / Working (~15-30 s, ~4-7 chunks) -> LTM (Virtually Unlimited Capacity, Days to Lifetime)",
        "latex": [
          "\\text{Sensory}:\\; \\text{Iconic} \\approx 0.2\\text{–}0.5\\text{ s},\\; \\text{Echoic} \\approx 2\\text{–}4\\text{ s} \\quad | \\quad \\text{STM} \\approx 15\\text{–}30\\text{ s}\\; (\\text{Limited})",
          "\\text{LTM}:\\; \\text{Capacity} \\approx \\text{Virtually Unlimited}, \\qquad \\text{Duration} = \\text{Days to Lifetime}"
        ],
        "note": "Working memory 并非单纯时长不同的仓库，而是对短时信息进行主动加工与暂存的动态工作空间。"
      },
      {
        "label": "复述类型与突触巩固路径 (Rehearsal & Consolidation Pathway)",
        "expr": "Maintenance Rehearsal -> Prolongs STM; Elaborative Rehearsal + Autobiographical Link + LTP -> Enduring LTM",
        "latex": [
          "\\text{Maintenance Rehearsal} \\longrightarrow \\text{Temporarily Extends STM}",
          "\\text{Elaborative Rehearsal} + \\text{Autobiographical Link}",
          "\\longrightarrow \\text{Consolidation / LTP} \\Longrightarrow \\text{Durable LTM}"
        ],
        "note": "仅靠默念重复（Maintenance）一被打断就迅速丢失；赋予意义并联系自身生活（Elaborative）才能稳固入库。"
      }
    ],
    "mechanisms": [
      {
        "title": "四大存储系统的容量、时长与内容分工",
        "detail": "感觉记忆（Sensory memory）以高保真度瞬时记录原始感官印象，但视觉图像记忆（Iconic）仅存不足半秒、听觉回声记忆（Echoic）约 2–4 秒。短时记忆（STM）未经复述仅维持约 15–30 秒且容量有限，而工作记忆（Working memory）在此基础上强调主动操作与信息整合。相比之下，长时记忆（LTM）容量近乎无限，可保存数天至终生，涵盖语义知识、情景经历与内隐程序技能。"
      },
      {
        "title": "维持性复述 vs. 精细复述与自传体记忆优势",
        "detail": "在记下验证码前不断默念属于维持性复述（Maintenance rehearsal），只能延长信息在 STM 中的滞留时间；而把新学概念改写成自己的话、举出生活实例并联系已有知识网络属于精细复述（Elaborative rehearsal），能大幅加速记忆巩固（Consolidation）与突触长时程增强（LTP）。此外，与个人生命历程相连的自传体记忆（Autobiographical memory）具有极强的情绪与自我参照优势；极少数拥有超强自传体记忆（HSAM）的个体表现出异常精准的日期事件存储及特定脑区结构特征，佐证了优异存储背后存在生物学机制。"
      },
      {
        "title": "记忆存储受损的三种路径：脑创伤、退行性疾病与发育局限",
        "detail": "脑外伤或手术（尤其是双侧海马体受损，如著名病例 H.M.）可导致两类遗忘症：逆行性遗忘（Retrograde amnesia）使患者丢失伤前已有的过去记忆，顺行性遗忘（Anterograde amnesia）使患者无法把伤后的新外显信息巩固进 LTM（但内隐程序性技能往往保留，说明小脑/基底神经节负责的程序存储与海马体负责的外显巩固相互分离）。阿尔茨海默病（Alzheimer's disease）随神经元与乙酰胆碱通路进行性退化而逐步瓦解记忆存储。至于婴儿期遗忘（Infantile amnesia），则是因为 0–3 岁时海马体、前额叶与语言叙事系统尚未发育成熟，导致成年后难以提取婴幼儿期的情景记忆。"
      }
    ],
    "diagram": {
      "type": "psych-memory-storage",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "记忆存储巩固脑网络与长时程增强图 (Memory Storage, Brain Systems & LTP)",
      "axes": "核心路径：外显记忆巩固（海马体 Hippocampus → 大脑皮层 Cortex） ｜ 内隐技能（小脑 Cerebellum）与情绪强化（杏仁核 Amygdala） + 突触 LTP",
      "steps": [
        "1. 辨外显与内隐脑区：海马体负责巩固新的外显长时记忆并逐步转存至皮层（受损导致 Anterograde amnesia）；小脑负责内隐程序性动作技能，杏仁核强化高情绪记忆。",
        "2. 核对复述与时间线：只重复字面声音=Maintenance rehearsal（保 STM）；联系词义与自身经历=Elaborative rehearsal（入 LTM）；伤前忘=Retrograde，伤后存不进=Anterograde。",
        "3. 评估证据方法：HSAM 与罕见脑损伤患者研究多为 Case study（非实验个案研究），提供丰富临床洞见但不能直接推广到总体或证明因果。"
      ],
      "caption": "核心速记：海马体管新外显记忆巩固（受损→顺行性遗忘），小脑管程序技能；突触 LTP 是长时存储的细胞基础。"
    },
    "apply": "Anchor amnesia items to the moment of brain injury (before = retrograde, after = anterograde), distinguish verbatim repetition from meaningful elaboration, and critically evaluate non-experimental case study limits on Skill 2.C items（遗忘症先画伤前伤后时间线，复述先辨字面机械还是意义联结，个案题牢记不能随意推广与推因果）。",
    "applySteps": [
      "第一步（秒杀遗忘症方向）：遇到脑损伤病例，立刻在草稿纸画一条竖线代表受伤时刻。若患者“忘了过去几年的经历但能记住刚认识的护士”→ Retrograde amnesia；若患者“清楚记得童年往事，却每隔五分钟就忘记刚刚见过的医生”→ Anterograde amnesia。",
      "第二步（区分内隐保留现象）：若顺行性遗忘患者记不住自己做过某项拼图或镜像描图实验，但操作速度却一天比一天快，说明外显巩固受损而内隐程序性记忆（Procedural memory）完好。",
      "第三步（识别婴儿期遗忘与阿尔茨海默病）：记不起两岁生日派对 → Infantile amnesia（正常发育局限）；老年人记忆、定向与认知功能随脑萎缩持续恶化 → Alzheimer's disease。",
      "第四步（攻克 AAQ 技能 2.C）：当文章报道单一个体或极少数 HSAM / 遗忘症患者的脑扫描与记忆测试时，指出其非实验设计为 Case study（个案研究），核心局限是样本高度特殊、缺乏代表性（低推广性 Low generalizability）且未操纵自变量（不可确立因果）。"
    ]
  },
  "psychology:2.6": {
    "rule": "Retrieval succeeds best when external contexts, emotional moods, or physiological states reinstate encoding cues and when learners strengthen neural pathways via active retrieval practice (the testing effect) guided by accurate metacognition（当外部环境、情绪心境或生理状态重现编码线索，且学习者借助准确元认知开展主动提取练习[测试效应]时，记忆提取效率达到最高）。",
    "formulas": [
      {
        "label": "提取方式效率与编码特异性关系 (Retrieval Modes & Cue Matching)",
        "expr": "Retrieval Accuracy: Recognition (With Cues) > Free Recall (No Cues); Encoding-Retrieval Match (Context / State / Mood) => Higher Retrieval",
        "latex": [
          "\\text{Accuracy}:\\quad \\text{Recognition (Cued)} > \\text{Free Recall (Uncued)}",
          "\\text{Match}(\\text{Context / State / Mood}_{\\text{Encode}},\\; \\text{Retrieve}) \\Longrightarrow \\uparrow \\text{Retrieval Success}"
        ],
        "note": "同考一个知识点，AP 选择题（Recognition）的正确率通常高于纯填空或自由简答（Recall）。"
      },
      {
        "label": "测试效应与元认知监控公式 (Testing Effect & Metacognition)",
        "expr": "Long-Term Retention(Active Retrieval Testing) > Long-Term Retention(Passive Rereading)",
        "latex": [
          "\\text{Long-Term Retention}_{\\text{Retrieval Practice (Testing)}} > \\text{Long-Term Retention}_{\\text{Passive Rereading}}"
        ],
        "note": "警惕元认知错觉：考前反复重读虽然让即时流畅感与自信心偏高，但一周后的长时提取率远低于自测练习。"
      }
    ],
    "mechanisms": [
      {
        "title": "回忆与再认的区别，以及系列位置曲线揭示的双重提取机制",
        "detail": "回忆（Recall）要求大脑在没有外部提示的情况下自行搜索并生成答案（如默写 15 个词表或写 FRQ），提取门槛最高；再认（Recognition）则给出候选线索供比对确认（如 AP 四选一 MCQ），因此通常更容易。在经典的系列位置自由回忆实验中，若立刻测试，词表开头（Primacy，已编入 LTM）和结尾（Recency，仍留在 STM/工作记忆）提取率双高；但如果在学习后插入 30 秒倒数分心任务，工作记忆里的结尾词汇迅速被置换清除，导致近因效应崩塌，而早已存入长时记忆的首因效应依然稳健保留——这成为区分 STM 与 LTM 提取机制的经典实证证据。"
      },
      {
        "title": "三大编提匹配线索：情境依赖、状态依赖与心境一致",
        "detail": "记忆痕迹在编码时会顺带绑定周围的环境、身体与情绪背景作为“提取钥匙”。情境依赖记忆（Context-dependent memory）关注外部物理空间（如潜水员在水下背的词在水下考得更好，学生在原考场复习在原考场考得更好）；状态依赖记忆（State-dependent memory）关注内部生理状态（如喝咖啡提神时背的内容，在类似觉醒生理状态下更易提取）；心境一致记忆（Mood-congruent memory）关注情绪色彩匹配（如处于焦虑或悲伤心境时，大脑更容易把过往同样焦虑或悲伤的记忆调取出来，从而可能强化情绪循环）。"
      },
      {
        "title": "测试效应（提取练习）如何打破被动重读的元认知幻觉",
        "detail": "许多学生习惯一遍遍划重点、重读笔记，因为文本越看越顺眼，会触发错误的元认知（Metacognition）判断——误把“眼熟（Familiarity）”当成“会提取（Mastery）”。相反，提取练习（Retrieval practice / Testing effect）强迫大脑在没有原文对照的情况下主动搜寻并重建神经通路：即便初期自测感觉吃力且即刻成绩略低，但每次成功（乃至带反馈的失败）提取都能极大巩固 LTM 连接，一周后遗忘率显著低于纯重读组。"
      }
    ],
    "diagram": {
      "type": "psych-retrieval-cues",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "系列位置曲线与记忆提取线索匹配图 (Serial Position Curve & Retrieval Cues)",
      "axes": "左栏：系列位置回忆曲线（Primacy 首因效应 vs. Recency 近因效应） ｜ 右栏：Recall vs. Recognition 与 Context / State / Mood 三大提取线索",
      "steps": [
        "1. 读系列位置曲线：首部高点（Primacy）源于充分复述进入 LTM；尾部高点（Recency）源于信息暂留 STM，插入 30 秒分心任务后尾部骤降而首部稳健保留。",
        "2. 判提取任务类型：无外部提示直接输出=Recall（如简答/自由回忆）；借助选项线索识别=Recognition（如选择题）。",
        "3. 精准三选一（Context vs. State vs. Mood）：外部场所/物理空间=Context-dependent；体内生理/药物状态=State-dependent；情绪基调与回忆内容喜悲一致=Mood-congruent。"
      ],
      "caption": "核心速记：外在物理空间=Context，内在生理状态=State，情绪同频回忆=Mood-congruent；长时记忆靠自测（Testing effect）不靠眼熟。"
    },
    "apply": "Check whether the cue is external environment (context), internal physiology (state), or emotional tone (mood), read retrieval graphs for immediate vs. delayed divergence, and connect active self-testing to metacognitive accuracy（辨清外境/内态/心境三线索，读图紧盯即时与延迟曲线分化，解题关联主动自测与元认知）。",
    "applySteps": [
      "第一步（秒辨三类依赖/一致记忆）：问“匹配的是什么？”——教室/游泳池/气味场景 → Context-dependent；咖啡因/饥饿/清醒度/药物生理状态 → State-dependent；当下心情高兴就想起开心事、难过就想起委屈事 → Mood-congruent。",
      "第二步（解读系列位置曲线 — 技能 3.C）：看到横轴为 Word Position (1–15)、纵轴为 % Recalled 的双曲线图时，立刻对比“即时回忆”与“延迟 30 秒分心”曲线的右端（位置 12–15）：尾部暴跌而首部不变，证明近因靠 STM、首因靠 LTM。",
      "第三步（区分 Recall 与 Recognition 场景）：填词题/问答题/证人自由口述 = Recall；多项选择题/指认嫌疑人队列/老照片认同学 = Recognition。",
      "第四步（攻克 EBQ 实证写作）：遇到“如何提升学生期中考试成绩”的 EBQ 题干，可将 Testing effect（用抽认卡和闭卷小测替代反复通读）与 Metacognition（用自测结果客观校准薄弱点、纠正熟悉感错觉）结合作为强力证据链。"
    ]
  },
  "psychology:2.7": {
    "rule": "Forgetting follows a steep initial drop that levels off over time due to encoding failure, proactive or retroactive interference, and inadequate retrieval cues, whereas constructive memory reconsolidation makes recollections vulnerable to the misinformation effect, source amnesia, and imagination inflation（遗忘因编码失败、前摄/倒摄干扰及提取不足呈现先快后缓的遗忘曲线，而记忆的重构与再巩固特性使其极易受误导信息效应、来源失忆与想象膨胀的扭曲）。",
    "formulas": [
      {
        "label": "艾宾浩斯遗忘曲线规律 (Ebbinghaus Forgetting Curve)",
        "expr": "R(t) ~ e^(-t/S) => Steep Rapid Initial Drop, Followed by Gradual Plateau",
        "latex": [
          "R(t) \\approx e^{-t/S} \\quad\\Longrightarrow\\quad \\text{Rapid Initial Forgetting} \\longrightarrow \\text{Levels Off Over Time}"
        ],
        "note": "考试高频读图点：遗忘速度并非匀速直线下降，而是刚学完的最初几小时至几天暴跌最快，之后曲线趋平。"
      },
      {
        "label": "前摄与倒摄干扰方向判别式 (Direction of Memory Interference)",
        "expr": "Proactive (Forward): Old -> Disrupts New; Retroactive (Backward): New -> Disrupts Old",
        "latex": [
          "\\text{Proactive Interference (Forward)}: \\quad \\text{Old Info} \\longrightarrow \\text{Disrupts New Info}",
          "\\text{Retroactive Interference (Backward)}: \\quad \\text{New Info} \\longrightarrow \\text{Disrupts Old Info}"
        ],
        "note": "口诀 PORN（Proactive = Old blocks New；Retroactive = New blocks Old）——先看“被忘掉的是新的还是旧的”即可秒杀！"
      },
      {
        "label": "建构性错误记忆形成链 (Constructive Memory Distortion Chain)",
        "expr": "Original Memory + Post-Event Misinformation / Repeated Imagination -> Reconsolidation -> Altered / False Memory (Often with Source Amnesia)",
        "latex": [
          "\\text{Original Trace} + \\text{Misinformation / Imagination} \\longrightarrow \\text{Reconsolidation}",
          "\\text{Reconsolidation} \\Longrightarrow \\text{Constructive False Memory}"
        ],
        "note": "每次回忆都不是“播放录像带”，而是重新提取并再巩固（Reconsolidation），因此极易混入事后建议与来源错位。"
      }
    ],
    "mechanisms": [
      {
        "title": "遗忘曲线与三大认知遗忘原因：未编码、相干扰、提不出",
        "detail": "艾宾浩斯通过记忆无意义音节绘制出经典的遗忘曲线（Forgetting curve）：时间流逝引发的遗忘在学习后初期最剧烈，随后迅速趋于平稳。现代认知心理学将日常遗忘拆解为三个环节的故障：①编码失败（Encoding failure）——信息压根没认真进入 LTM（如大多数人画不出每天摸到的硬币正反面细节）；②干扰效应（Interference）——旧记忆阻碍新记忆为前摄干扰（Proactive，如新年伊始总把年份写成去年），新记忆冲淡旧记忆为倒摄干扰（Retroactive，如学会新手机号后反而忘了用了五年的旧号码）；③提取不足（Inadequate retrieval）——记忆明明在库里却缺少精准线索，典型表现为舌尖效应（Tip-of-the-tongue phenomenon）。"
      },
      {
        "title": "精神动力学压抑（Repression）的定位与科学审视",
        "detail": "依据精神动力学理论（Psychodynamic perspective），人们可能会通过无意识的压抑（Repression）将令人极度痛苦或引发焦虑的创伤记忆排斥在意识之外，以此保护自我（Ego）。但在 AP 心理学考试中需准确区分理论归属与实证现状：虽然压抑是经典的精神动力学概念，但现代认知与临床研究表明，强烈情绪创伤往往因杏仁核激活而被刻骨铭心地记住，缺乏广泛可靠的实验证据支持“完整创伤记忆被彻底潜意识封存后又能原封不动恢复”。"
      },
      {
        "title": "记忆的重构本质：误导信息效应、来源失忆与想象膨胀",
        "detail": "长时记忆不是一成不变的视频档案，而是每次提取时都会重新组装并经历巩固/再巩固（Consolidation / Reconsolidation）的建构性记忆（Constructive memory）。在 Elizabeth Loftus 的经典研究中，事后诱导性提问（如用“smashed into 猛撞”代替“hit 碰到”）会把未曾发生的碎玻璃植入目击者记忆，即误导信息效应（Misinformation effect）。同时，个体常发生来源失忆（Source amnesia）——清楚记得某细节却忘了它是自己亲眼所见还是别人事后提起的；而反复在脑中勾勒一件虚构事件甚至会引发想象膨胀（Imagination inflation），让当事人对从未发生过的童年往事深信不疑。"
      }
    ],
    "diagram": {
      "type": "psych-forgetting-curve",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "艾宾浩斯遗忘曲线与干扰/错误记忆图谱 (Forgetting Curve & Memory Distortion Map)",
      "axes": "横轴：学习后经过的时间（Time Since Learning） ｜ 纵轴：记忆保持率（% Retained，先陡降后趋平）",
      "steps": [
        "1. 读曲线形态：识别遗忘曲线的核心特征——起初急剧下跌（Rapid initial drop），随后进入平缓平台期（Levels off），绝非恒定斜率直线。",
        "2. 判干扰方向（PORN 法则）：先找题干中“记错/忘掉的是哪一个”——忘掉“新的”选 Proactive（旧干新）；忘掉“旧的”选 Retroactive（新干旧）。",
        "3. 辨失真机制：事后误导词/假新闻改写原记忆=Misinformation effect；记混信息出处=Source amnesia；反复想象假事件误当真=Imagination inflation。"
      ],
      "caption": "核心速记：PORN 法则（Proactive = Old blocks New；Retroactive = New blocks Old）；记忆是“拼图重构”，不是“录像回放”。"
    },
    "apply": "Diagnose memory errors by stage—never entered (encoding failure), blocked by old vs. new info (proactive/retroactive interference), temporarily stuck (tip-of-the-tongue), or distorted after the fact (misinformation, source amnesia, imagination inflation)（按阶段定位遗忘与失真原因：未入库、新旧互扰、线索卡壳或事后建构扭曲）。",
    "applySteps": [
      "第一步（阶段排查）：从未注意过细节（如认不出常见硬币图案）→ Encoding failure；知道自己会却卡在嘴边 → Tip-of-the-tongue（Inadequate retrieval）；情绪创伤按精神动力学术语解释 → Repression。",
      "第二步（PORN 秒判干扰）：只看“受害者是谁”——受害的是新密码/新名字/新学外语 → Proactive interference；受害的是旧密码/旧地址/先学外语 → Retroactive interference。",
      "第三步（拆解目击证词实验 — 技能 2.B）：若实验操纵“事后提问的动词强度”并测量速度估计或虚假碎玻璃报告率，识别自变量为提问措辞（Verb wording）、因变量为估算车速或虚假记忆比例，结论指向 Misinformation effect。",
      "第四步（构思 EBQ / 技能 4.A 主张）：当题目要求就“法庭采信目击证词或催眠诱导回忆的可靠性”提出可辩护主张（Defensible claim）时，明确提出“目击记忆易受建构性扭曲，高自信不等于高准确”，并用 Misinformation effect、Source amnesia 与 Imagination inflation 作为证据支撑。"
    ]
  },
  "psychology:2.8": {
    "rule": "Valid and reliable intelligence assessments require uniform standardization and sociocultural fairness, yet test scores remain heavily shaped by environmental factors—evidenced by the Flynn effect, greater within-group than between-group variation, stereotype threat, and growth mindset（高质量智力测评需满足统一标准化、高信效度与社会文化公平，但测验成绩仍深受环境塑造——弗林效应、组内差异大于组间差异、刻板印象威胁与成长型思维均提供了有力佐证）。",
    "formulas": [
      {
        "label": "传统比率智商与现代标准分智商 (Ratio IQ vs. Modern Deviation IQ)",
        "expr": "Ratio IQ = (Mental Age / Chronological Age) x 100; Modern Standardized IQ: z = (x - mu) / sigma with mu = 100, sigma = 15",
        "latex": [
          "\\text{Ratio IQ} = \\frac{\\text{Mental Age (MA)}}{\\text{Chronological Age (CA)}} \\times 100",
          "z = \\frac{x - \\mu}{\\sigma}, \\qquad \\text{Modern IQ}:\\; \\mu = 100,\\; \\sigma = 15"
        ],
        "note": "比率智商在成年后失效（生理年龄增长但心理年龄不再线性增长），因此现代智商改用同龄常模正态标准分（均值 100，标准差 15）。"
      },
      {
        "label": "智商正态分布经验法则 (Normal Curve Empirical Rule: 68–95–99.7%)",
        "expr": "mu +/- 1 SD (85-115) ~ 68%; mu +/- 2 SD (70-130) ~ 95%; mu +/- 3 SD (55-145) ~ 99.7%",
        "latex": [
          "\\mu \\pm 1\\sigma\\; (85\\text{–}115) \\approx 68\\%, \\qquad \\mu \\pm 2\\sigma\\; (70\\text{–}130) \\approx 95\\%",
          "\\mu \\pm 3\\sigma\\; (55\\text{–}145) \\approx 99.7\\%"
        ],
        "note": "单侧尾部速算：高于 115（+1 SD）约占 (100%-68%)/2 = 16%（即第 84 百分位）；高于 130（+2 SD）约占 2.5%（约第 97.5 百分位）。"
      },
      {
        "label": "信度与效度的逻辑约束 (Reliability–Validity Constraint)",
        "expr": "High Validity => Must Have High Reliability; High Reliability Alone Does NOT Guarantee High Validity",
        "latex": [
          "\\text{High Validity} \\Longrightarrow \\text{Requires High Reliability}",
          "\\text{High Reliability Alone} \\not\\Rightarrow \\text{High Validity}"
        ],
        "note": "经典比喻：每次都偏高 5 公斤的体重秤“信度很高”（读数稳定一致），但“效度很低”（没测准真实体重）。"
      }
    ],
    "mechanisms": [
      {
        "title": "心理测验三大基石：标准化、信度与效度的协同关系",
        "detail": "一份科学的测验必须同时满足三项标准：①标准化（Standardization）确保所有考生在一致的指导语、限时与环境下作答，并借助大规模代表性样本建立常模分布（现代智商以 μ = 100, σ = 15 呈对称钟形曲线，且需随弗林效应定期重定常模）；②信度（Reliability）检验测量一致性——间隔一段时间重测相关高为重测信度（Test-retest），同份试卷拆分为奇数/偶数题得分相关高为分半信度（Split-half）；③效度（Validity）检验是否真正在测目标构念——构念效度（Construct validity）关注理论契合度，预测效度（Predictive validity）关注分数能否准确预测未来学业或职业绩效。信度是效度的必要非充分条件。"
      },
      {
        "title": "社会环境、系统性不公与智力测验的科学解读",
        "detail": "大量实证证据反驳了“智力分数纯粹由遗传决定”的片面观点：首先，弗林效应（Flynn effect）显示全球多国智商测验原始分在几十年内持续大幅攀升，速度远超基因演化，归因于营养、医疗、教育普及与信息环境改善；其次，统计上同一群体内部的个体智商差异远大于不同群体平均分之间的差异（Within-group variation > Between-group variation），而贫困、系统性歧视与教育资源匮乏会显著压低受影响群体的测验成绩；第三，考场中的刻板印象威胁（Stereotype threat）会通过工作记忆焦虑直接拉低成绩，而有利社会比较则可能产生刻板印象提升（Stereotype lift）。此外，2024 CED 强调需正视智力测验在历史上曾被滥用来限制就业、军衔晋升、入学与美国移民准入的教训，推动发展更具社会文化公平性的测评。"
      },
      {
        "title": "学业测评分类与思维模式（Fixed vs. Growth Mindset）的作用",
        "detail": "教育测量区分两类核心工具：成就测验（Achievement tests）评估个体已经学到什么（如期末考、AP 心理学考试），能力倾向测验（Aptitude tests）则侧重预测个体未来的学习潜力或表现（如大学入学选拔测试）。同时，学生对智力本质的信念深刻塑造学业成就：持有固定型思维（Fixed mindset）的学生把失败视为“自己天生不够聪明”的铁证，因而回避挑战、易受挫折；持有成长型思维（Growth mindset）的学生相信智力可以通过刻意努力、优化策略、吸取反馈与良师指导不断成长，在面对难题时表现出更强的韧性与学业进步。"
      }
    ],
    "diagram": {
      "type": "psych-intelligence-curve",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "标准化智商正态分布与心理测量三要素图解 (IQ Normal Curve & Psychometric Criteria)",
      "axes": "左图：智商正态钟形曲线（横轴 55, 70, 85, 100, 115, 130, 145；μ = 100, σ = 15）；右栏：标准化、信度、效度与考纲核心概念卡片",
      "steps": [
        "1. 读钟形曲线比例：先算距均值 100 的标准差个数 z = (x − 100)/15，再套 68%（85–115）、95%（70–130）、99.7%（55–145），求单侧尾部务必除以 2。",
        "2. 辨心理测量三要素：重测/分半稳定一致=高信度（Reliability）；真正测到目标构念或准确预测未来表现=高效度（Validity，高效度必以高信度为前提）。",
        "3. 辨环境与社会效应：跨世代常模升分=Flynn Effect；担心印证负面刻板印象导致发挥失常=Stereotype Threat；相信能力可经努力提升=Growth Mindset。"
      ],
      "caption": "核心速记：高信度 ≠ 高效度，但高效度必然高信度；2024 CED 考纲已排除对“智力障碍/天才”等能力标签的界定考查。"
    },
    "apply": "Compute bell-curve percentiles via symmetry around mean 100 (SD = 15), separate score consistency (reliability) from predictive accuracy (validity), and use empirical evidence (Flynn effect, within-group variance, socioeconomic inequities) to evaluate claims on Skill 4.B/EBQ items（钟形曲线靠对称性速算百分位，信度看稳定、效度看准确，EBQ 题善用弗林效应与组内差异反驳决定论主张）。",
    "applySteps": [
      "第一步（正态分布速算 — 技能 3.B）：遇到 IQ 钟形曲线图，立刻标出 z 值与区间比例：低于 100 占 50%；100–115 占 34%（故 115 为第 84 百分位，高于 115 占 16%）；115–130 占 13.5%（故 130 约第 97.5 百分位，高于 130 占 2.5%）。",
      "第二步（信效度数据诊断 — 技能 3.A）：看到重测或分半相关 r 很高（如 +0.90）→ 高信度（High reliability）；看到测验分与未来大学 GPA 或工作绩效相关接近零（如 +0.06）→ 低预测效度（Low predictive validity）。",
      "第三步（区分成就测验与能力倾向测验）：问测验指向“过去已学掌握度”（AP Exam / 驾照笔试 → Achievement test）还是“预测未来成功潜力”（入学潜能测验 → Aptitude test）。",
      "第四步（攻克 EBQ 技能 4.B）：当题目给出“某两地区智商均分差异证明天生基因优劣”等论断要求反驳时，精准援引两项科学证据：①Flynn effect 证明营养、医疗与教育改变可在短短几代人内大幅提升 IQ；②Within-group variation 远大于 Between-group variation，且贫困、教育不公与 Stereotype threat 会压低测验表现。"
    ]
  },
  "psychology:3.1": {
    "rule": "Developmental psychologists frame lifespan growth around stability vs. change, nature vs. nurture, and continuous vs. discontinuous trajectories, using cross-sectional designs to compare age cohorts quickly and longitudinal designs to track true within-person change over time（发展心理学以稳定性与变化、先天与后天、连续与阶段三大主题为框架，并用横断设计快速比较不同年龄组、用纵向设计排除队列效应并追踪同一群体的真实毕生变化）。",
    "formulas": [
      {
        "label": "横断研究混淆分解模型 (Cross-Sectional Confound Decomposition)",
        "expr": "Observed Group Difference = True Age Effect + Cohort Effect",
        "latex": [
          "\\text{Cross-Sectional Difference} = \\text{True Age Effect} + \\text{Cohort Effect}"
        ],
        "note": "因为不同年龄组出生在不同时代，横断数据无法单独拆离“年龄增长”与“成长年代差异（Cohort Effect）”。"
      },
      {
        "label": "纵向研究被试流失率 (Longitudinal Attrition Rate)",
        "expr": "Attrition Rate = ((N_initial - N_final) / N_initial) × 100%",
        "latex": [
          "\\text{Attrition Rate} = \\frac{N_{\\text{initial}} - N_{\\text{final}}}{N_{\\text{initial}}} \\times 100\\%"
        ],
        "note": "高流失率尤其是选择性流失（如低收入或健康较差被试更易退出）会破坏纵向研究的外部效度（Generalizability）。"
      }
    ],
    "mechanisms": [
      {
        "title": "三大永恒主题的辩证统一（Enduring Themes）",
        "detail": "现代发展心理学很少采取非此即彼的极端立场：在 Nature vs. Nurture 上，基因设定潜能范围，环境触发表达（交互作用）；在 Stability vs. Change 上，基础气质（Temperament）常呈现跨年龄稳定，而社交技能与自我概念则可随生活事件显著改变；在 Continuous vs. Discontinuous 上，技能积累如记忆容量多呈连续增长，而质变跃迁（如守恒概念顿悟）则呈现阶段特征。"
      },
      {
        "title": "横断设计与纵向设计的方法学权衡（Methodological Trade-Offs）",
        "detail": "横断研究在单一时间点取样多个年龄组，能够快速描绘年龄相关差异，但将“年龄”与“出生世代（Cohort）”捆绑在一起，可能高估衰老导致的认知下降（例如早年未接触数字设备的老年人测试分数更低）。纵向研究长期重复测量同一队列，消除了队列混淆并允许分析个体发展轨迹，但面临高成本、研究周期长、被试流失（Attrition）以及重复测验导致的练习效应（Practice Effects）。"
      },
      {
        "title": "非实验性本质与因果边界（Why Age Cannot Be Randomly Assigned）",
        "detail": "由于研究者无法将婴儿随机分配到“成为 20 岁”或“成为 70 岁”，也不可能把人随机分配到特定历史年代，绝大多数发展心理学研究本质上属于非实验/准实验或相关设计。因此在解读发展研究时，必须警惕将年龄相关差异直接表述为“年龄单独导致”的因果断言。"
      }
    ],
    "diagram": {
      "type": "psych-dev-designs",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "发展心理学研究设计与三大主题对照图 (Developmental Designs & Enduring Themes)",
      "axes": "核心模块布局：Cross-Sectional · 横断研究 ｜ Longitudinal · 纵向研究 ｜ Stability vs Change ｜ Nature vs Nurture",
      "steps": [
        "1. 先看时间跨度：如果只在一个年份采集多个年龄段的数据，立即锁定 Cross-Sectional（横断设计）；如果跨多年重复测同一批人，锁定 Longitudinal（纵向设计）。",
        "2. 再查核心偏差：横断设计默认第一排查 Cohort Effect（世代经历混淆）；纵向设计优先排查 Attrition（选择性流失）与 Practice Effects（重复测验熟悉度）。",
        "3. 最后匹配三大主题：看到“渐进量变 vs. 阶段质变”对应 Continuous/Discontinuous；看到“一生不变 vs. 后期重塑”对应 Stability/Change；看到“基因 vs. 环境”对应 Nature/Nurture。"
      ],
      "caption": "横断看“同年多龄”（警惕队列效应），纵向看“同群多年”（警惕被试流失与练习效应）。"
    },
    "apply": "先判研究设计（同一年多组 vs. 同一组多年），再检核心局限（队列效应 vs. 流失/练习效应），并把场景精准映射到三大发展主题；在 AAQ 文章分析题中用明确方法学术语评述可推广性。",
    "applySteps": [
      "步骤 1（主题定位）：阅读题干判断研究者在问“基因还是环境”（Nature/Nurture）、“从小到大变不变”（Stability/Change）还是“平滑增长还是分阶跃迁”（Continuous/Discontinuous）。",
      "步骤 2（设计识别 · Skill 2.A）：扫描样本与时间词——出现“tested 10-, 30-, and 50-year-olds in 2025”必为 Cross-Sectional；出现“followed the same 200 children from age 4 to age 18”必为 Longitudinal。",
      "步骤 3（局限诊断 · Skill 2.C）：横断研究若声称“衰老导致下降”，立即反驳可能存在 Cohort Effect；纵向研究若损失大量特定群体被试，指出 Selective Attrition 损害 Generalizability。",
      "步骤 4（AAQ 写作模板）：在 2024+ AP 心理学 AAQ（Article Analysis Question）中，若原文为发展研究，需先准确写出研究设计类型，再用原文具体样本细节解释该设计对推广性（Generalizability）的制约。"
    ]
  },
  "psychology:3.2": {
    "rule": "Human physical milestones follow a broadly universal biological sequence whose timing and trajectory are continuously shaped by prenatal teratogens, maturational readiness, puberty hormones, and variable adult senescence（人类生理发育遵循大致普遍的生物成熟顺序，但其出现时机与毕生轨迹持续受产前致畸原、动作与知觉成熟、青春期激素以及成年期个体差异化衰退的影响）。",
    "formulas": [
      {
        "label": "产前发育风险交互模型 (Prenatal Developmental Risk)",
        "expr": "Prenatal Impact = f(Teratogen Dose, Timing of Exposure, Genetic & Maternal Factors)",
        "latex": [
          "\\text{Prenatal Risk} = f(\\text{Teratogen Dose},\\, \\text{Exposure Timing},\\, \\text{Genetics/Maternal Health})"
        ],
        "note": "同一种致畸原的危害程度取决于暴露剂量、孕期关键时间窗以及母体健康与基因易感性。"
      },
      {
        "label": "毕生动作与感官发育轨迹 (Lifespan Motor & Sensory Trajectory)",
        "expr": "Reflexes → Gross Motor → Fine Motor → Puberty Peak → Adult Leveling Off → Varying Decline",
        "latex": [
          "\\text{Reflexes} \\longrightarrow \\text{Gross/Fine Motor} \\longrightarrow \\text{Puberty}",
          "\\text{Early Adult Peak} \\longrightarrow \\text{Gradual, Variable Decline}"
        ],
        "note": "婴幼儿动作发展“顺序高度一致，时间因人而异”；成年中后期衰退幅度因遗传与生活方式差异极大。"
      }
    ],
    "mechanisms": [
      {
        "title": "产前环境与神经发育的脆弱性（Prenatal Influences）",
        "detail": "母体并非完全隔离外界的屏障：酒精、病毒感染（Maternal illness）、环境毒素（Teratogens）、激素异常与基因突变（Genetic mutations）均可干扰细胞增殖与神经迁移，引发长期生理或认知发展障碍（如胎儿酒精谱系障碍引起的注意力与学习受损）。"
      },
      {
        "title": "婴幼儿成熟顺序与视崖深度知觉（Maturation & Visual Cliff）",
        "detail": "出生时的新生儿反射（如 Rooting reflex 寻乳反射）既是生存适应也是神经成熟指标；随着神经髓鞘化与小脑发育，婴儿通常按“翻身→独坐→爬行→独走”的大致顺序发展粗大动作，随后精细动作（抓握、系扣、执笔）带来独立性。Gibson & Walk 利用视崖（Visual cliff）证明，多数刚学会爬行的婴儿即使面对母亲呼唤也拒绝爬向看似陡降的玻璃深侧，说明深度知觉发育极早，且动作/心率等非语言行为可有效测量婴儿心理能力。"
      },
      {
        "title": "青春期性成熟与成年期渐进衰退（Puberty to Senescence）",
        "detail": "青春期下丘脑—垂体—性腺轴激活带来生长突增（Growth spurt）与第一性征（Menarche 初潮、Spermarche 首次遗精）及第二性征（体毛、变声、体形变化）发育。进入成年后，体能与感官敏锐度在青年期达到平台（Leveling off），此后出现速率因人而异的下降：女性经历绝经（Menopause），两性均常见关节灵活性（Flexibility）、行动能力（Mobility）、反应时（Reaction time）及视觉与高频听觉敏锐度（Visual & auditory acuity）逐步减退。"
      }
    ],
    "diagram": {
      "type": "psych-physical-lifespan",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "毕生生理与动作发展四阶段模型 (Physical & Motor Development Across the Lifespan)",
      "axes": "横向四阶段演进卡片：1. 产前（母体营养/致畸剂）→ 2. 婴儿期（先天反射/突触修剪/关键期）→ 3. 青春期（生长突增/性征/边缘系先于前额叶成熟）→ 4. 成年期（20多岁达峰/更年期/感官与反应时变化）",
      "steps": [
        "1. 产前与婴儿段：识别致畸剂（如酒精致 FAS）在关键期的风险、新生儿先天反射（觅食/抓握）及“翻身→坐→爬→走”的普遍成熟顺序（排除受精卵/胚胎/胎儿三阶段命名）。",
        "2. 青春期段：锁定生长突增（Growth Spurt）、初潮/首次遗精（Menarche/Spermarche）及边缘系统早于前额叶皮层成熟所带来的冲动冒险倾向。",
        "3. 成年与老年段：生理机能在 20 多岁达峰；随年龄增长女性经历更年期（Menopause），感官敏锐度与灵活性渐降、反应时延长（数值变大代表反应变慢，且个体差异显著）。"
      ],
      "caption": "顺序普遍、时机有别；成年中后期反应时变长、高频听觉与视觉敏锐度渐降，但个体差异显著。"
    },
    "apply": "先定位题干所处的生命阶段（产前 / 婴幼儿 / 青春期 / 成年期），再用 CED 专属术语区分第一与第二性征、粗大与精细动作以及图表中的反应时方向。",
    "applySteps": [
      "步骤 1（阶段定位）：快速锁定被试年龄段——孕期问题查 Teratogens/Maternal illness/Genetic mutations；婴幼儿查 Reflexes/Motor milestones/Visual cliff；青少年查 Puberty/Primary vs. Secondary sex characteristics；中老年查 Menopause/Sensory acuity/Reaction time。",
      "步骤 2（区分第一与第二性征）：凡直接关联生育功能的器官或事件（卵巢、睾丸、Menarche、Spermarche）均为 Primary；仅作为外显性别信号（胡须、变声、髋部增宽）则为 Secondary。",
      "步骤 3（数据图表读数 · Skill 3.C）：遇到反应时（Reaction time, ms）或听阈（Hearing threshold, dB）表格/折线图时，牢记“数值越高 = 反应越慢 / 听力越不敏锐”，切勿把曲线上升误读为能力增强。",
      "步骤 4（提出可辩护主张 · Skill 4.A & EBQ）：在 EBQ 论证题中，若基于视崖研究或老年衰退数据提出主张（Claim），务必同时说明行为操作定义（如拒绝爬过深侧）与个体差异边界。"
    ]
  },
  "psychology:3.3": {
    "rule": "While biological sex reflects physical reproductive traits, gender roles are culturally constructed expectations transmitted through socialization, observational modeling, and active cognitive gender schemas（生理性别反映生物学特征，而性别角色是受文化建构的社会期待，经由社会化、观察模仿与主动的性别图式加工而习得）。",
    "formulas": [
      {
        "label": "性别发展双路径模型 (Dual Mechanisms of Gender Development)",
        "expr": "Social Learning (Modeling + Reinforcement) + Gender Schemas (Cognitive Filtering) → Gender-Typed Behavior",
        "latex": [
          "\\text{Social Learning (Modeling / Reinforcement)} + \\text{Gender Schema}",
          "\\Longrightarrow \\text{Gender-Typed Attitudes \\& Behavior}"
        ],
        "note": "社会学习理论强调外部榜样与奖惩；性别图式理论强调儿童大脑主动归类并以此指导自我行为。"
      },
      {
        "label": "非实验性别研究因果边界 (Non-Experimental Inference Limit)",
        "expr": "Observed Gender Group Difference ≠ Proof of Pure Biological Causation (Socialization Confound)",
        "latex": [
          "\\text{Observed Group Difference (Sex / Gender)} \\not\\Rightarrow \\text{Purely Biological Cause}",
          "(\\text{Confounded by Non-Manipulable Socialization})"
        ],
        "note": "因为无法对生理性别或性别认同进行随机分配，仅靠群体比较不能排除文化社会化等混杂变量。"
      }
    ],
    "mechanisms": [
      {
        "title": "社会学习理论路径（Social Learning Theory of Gender）",
        "detail": "儿童从幼年开始观察父母、同龄人与媒体中的同性别榜样，模仿其行为，并因符合文化性别期待的行为获得表扬或接纳（正强化），因违背期待的行为遭到嘲笑或纠正（惩罚）。这种外显强化与替代性学习共同巩固了性别定型化（Gender typing）。"
      },
      {
        "title": "性别图式理论路径（Gender Schema Theory）",
        "detail": "与单纯依赖外部奖惩不同，性别图式理论指出儿童是主动的认知建构者：一旦形成“男孩类/女孩类”的心理图式（Schema），儿童会自动把新玩具、职业或情绪标签分类归档，优先记住与自身图式一致的信息，并主动调整行为以契合内在性别概念。"
      },
      {
        "title": "文化规范、双性化与研究设计评估（Cultural Norms & Skill 2.C）",
        "detail": "跨文化研究表明，许多性别角色分工（如家务、情绪表达或领导风格）在不同社会和历史时期差异显著，说明社会化作用强大。同时，由于性别与性取向研究几乎全为非实验设计（调查、自然观察或准实验），研究者必须警惕便利抽样偏差（Convenience sampling）、社会期许偏差（Social desirability bias）以及将相关误作生物决定论的推论错误。"
      }
    ],
    "diagram": {
      "type": "psych-gender-development",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "性别社会化、性别图式与研究评估模型 (Gender Socialization & Cognitive Schema Model)",
      "axes": "左栏：生物与文化输入（Biological Sex & Cultural Norms）；中栏：双加工机制（Social Learning vs. Gender Schema）；右栏：发展结果（Gender Identity, Gender Roles, Androgyny）",
      "steps": [
        "1. 厘清核心概念边界：把 Biological Sex（解剖/染色体）、Gender Identity（内在自我认同）、Gender Roles（社会文化期待）与 Sexual Orientation（持久情感/性吸引模式）严格区分。",
        "2. 判别理论机制：题干出现“父母奖励/同伴嘲笑/模仿榜样”锁定 Social Learning Theory；出现“孩子自己用心理分类框筛选、记忆并过滤玩具/职业”锁定 Gender Schema Theory。",
        "3. 执行方法审视（Skill 2.C）：阅读性别差异研究数据时，先查样本是否具有代表性、构念如何操作化定义，以及是否混淆了社会化经历。"
      ],
      "caption": "外部强化看社会学习，内部心理分类滤镜看性别图式；非实验组间差异绝不等同于单一生物因果。"
    },
    "apply": "先辨清四大核心术语（Sex / Gender Identity / Gender Roles / Sexual Orientation），再区分社会学习与性别图式，并在涉及研究方法时重点应用 Skill 2.C 评估非实验设计的局限。",
    "applySteps": [
      "步骤 1（术语精准辨析）：先看题干问的是身体生物学特征（Biological sex）、内在性别自我认知（Gender identity）、文化行为期待（Gender roles）还是情感/浪漫吸引取向（Sexual orientation）。",
      "步骤 2（机制二选一）：若儿童因观察榜样或获得他人赞许/批评而改变行为，选 Social learning theory；若儿童在无外在奖惩时主动用“男生/女生”分类框架加工信息或扭曲记忆，选 Gender schema theory。",
      "步骤 3（文化变量视角 · Skill 1.B）：题目对比不同国家或年代的性别行为差异时，优先紧扣 Cultural norms 与 Socialization 的塑形作用。",
      "步骤 4（非实验设计批判 · Skill 2.C & AAQ）：在 AAQ 或选择题中评估性别调查研究时，检查三点——无随机分配不能确立因果、自陈量表易受 Social desirability bias 影响、非随机样本（如单一网站招募）限制 Generalizability。"
    ]
  },
  "psychology:3.4": {
    "rule": "Cognitive growth reflects both internal schema reorganization across Piagetian stages and socially scaffolded learning inside Vygotsky's ZPD, followed in adulthood by stable crystallized knowledge and gradually waning fluid reasoning（认知发展既体现皮亚杰式的内在图式重组与阶段跃迁，也依赖维果茨基式的社会文化脚手架与最近发展区；进入成年后晶体智力保持稳定而流体智力趋于渐降）。",
    "formulas": [
      {
        "label": "皮亚杰图式平衡机制 (Piagetian Schema Adaptation)",
        "expr": "New Info fits Schema → Assimilation ｜ New Info conflicts with Schema → Accommodation",
        "latex": [
          "\\text{New Info} \\xrightarrow{\\text{Fits Existing Schema}} \\text{Assimilation}",
          "\\text{New Info} \\xrightarrow{\\text{Modifies/Creates Schema}} \\text{Accommodation}"
        ],
        "note": "同化不改图式结构（直接归入旧框）；顺应修改或新建图式结构（更新认知框架）。"
      },
      {
        "label": "维果茨基最近发展区区间 (Vygotsky's ZPD Window)",
        "expr": "Independent Mastery < ZPD (Optimal Learning with Scaffolding) < Beyond Reach",
        "latex": [
          "\\text{Independent Level} < \\text{ZPD (Scaffolding Zone)} < \\text{Frustration Level}"
        ],
        "note": "教学最佳发力点不在孩子已经会做的区域，而在“需借助提示刚好能完成”的 ZPD 内。"
      },
      {
        "label": "成年智力双轨趋势 (Adult Cognitive Trajectories)",
        "expr": "Crystallized Intelligence (Gc): Relatively Stable ｜ Fluid Intelligence (Gf): Declines with Age",
        "latex": [
          "G_c \\text{ (Vocabulary/Facts)} \\approx \\text{Stable}, \\qquad G_f \\text{ (Novel Abstract Reasoning)} \\downarrow \\text{ with Age}"
        ],
        "note": "正常老化的流体智力缓降绝不等同于痴呆症（Dementia，属于损害日常功能的神经退行性障碍）。"
      }
    ],
    "mechanisms": [
      {
        "title": "皮亚杰四大认知阶段演进链（Piaget's Four Stages）",
        "detail": "① 感知运动期（Sensorimotor，婴儿至学步期）：通过感官与动作认识世界，核心里程碑是客体永久性（Object permanence）。② 前运算期（Preoperational，学步期至幼儿期）：掌握心理符号与假装游戏（Pretend play），开始发展心理理论（Theory of mind），但常表现万物有灵论（Animism，认为玩具会伤心）与自我中心（Egocentrism），且缺乏守恒（Conservation）与可逆性（Reversibility）。③ 具体运算期（Concrete operational，儿童早至晚期）：克服前运算错误，能对具体现实事物进行合乎逻辑、直白的推理，但仍难以系统地进行纯抽象推演。④ 形式运算期（Formal operational，儿童晚期至成年）：获得抽象与假设演绎推理能力（Abstract & hypothetical thinking）；皮亚杰特别指出并非所有人都能达到形式运算阶段。"
      },
      {
        "title": "维果茨基社会文化建构机制（Vygotsky's Sociocultural Approach）",
        "detail": "与皮亚杰侧重个体独立探索物理环境不同，维果茨基认为儿童本质上是社会学习者（Social learners），语言与文化工具通过与成人或能力更强同伴的互动内化为高级思维。指导者在儿童的最近发展区（ZPD）内提供示范、分步提示与反馈（Scaffolding），随着儿童能力增长逐步减少支架，最终实现独立胜任。"
      },
      {
        "title": "成年期认知分化与神经认知障碍（Adult Cognition & Dementia）",
        "detail": "成年后的认知变化并非全面衰退：依赖语言和经验沉淀的晶体智力（Crystallized intelligence，如词汇、历史常识、专业判断）在绝大多数健康老年人中保持稳定；而依赖加工速度与工作记忆的流体智力（Fluid intelligence，如限时图形矩阵推理）则随年龄渐进走低。与之相对，痴呆症（Dementia，如阿尔茨海默病引发）并非正常老化，而是导致记忆、语言与日常功能显著受损的病理性认知障碍。"
      }
    ],
    "diagram": {
      "type": "psych-piaget-vygotsky",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "皮亚杰认知发展四阶段与维果茨基社会文化模型 (Piaget’s 4 Stages vs. Vygotsky’s ZPD)",
      "axes": "上栏：皮亚杰四阶段演进卡片（Sensorimotor → Preoperational → Concrete Operational → Formal Operational）；下栏左：同化与顺应机制；下栏右：维果茨基最近发展区（ZPD）与脚手架（Scaffolding）",
      "steps": [
        "1. 速判皮亚杰阶段：客体永存与陌生人焦虑→Sensorimotor（0–2岁）；自我中心/泛灵论/缺守恒/心理理论萌芽→Preoperational（2–7岁）；掌握守恒与可逆具体逻辑→Concrete（7–11岁）；抽象假设演绎推理→Formal（12+岁）。",
        "2. 区分同化与顺应：套用旧图式解释新事物=Assimilation（同化）；修改旧图式以适应新特征=Accommodation（顺应）。",
        "3. 对比皮亚杰与维果茨基：强调儿童独立探索与阶段跃迁选 Piaget；强调社会对话、最近发展区（ZPD）与导师临时脚手架（Scaffolding）选 Vygotsky（另记成年后晶体智力平稳上升、流体智力缓降）。"
      ],
      "caption": "皮亚杰重“内在阶段与图式”，维果茨基重“社会互动与 ZPD 脚手架”；成年晶体稳、流体降。"
    },
    "apply": "先用关键行为线索精准锁定皮亚杰阶段或同化/顺应，再区分皮亚杰与维果茨基的理论立场，并用成年双智力数据反驳“衰老导致全面智退”的错误断言。",
    "applySteps": [
      "步骤 1（同化 vs. 顺应秒杀）：看到孩子“套用旧名字/旧规则解释新事物”（如叫奶牛“大狗狗”）选 Assimilation；看到孩子“发现旧规则行不通后改写概念或新开类别”选 Accommodation。",
      "步骤 2（皮亚杰四阶段排雷）：前运算阶段常考“缺失项”（缺 Conservation、缺 Reversibility）与“典型特征”（Animism、Egocentrism、Pretend play、初现 Theory of mind）；若已掌握守恒但只能处理真实具体情境，必选 Concrete operational。",
      "步骤 3（维果茨基证据链 · Skill 4.B）：当题目要求用证据修正或反驳“认知发展全靠孤立自然成熟”的主张时，援引跨文化差异及 ZPD 内脚手架教学加速掌握的实证结果。",
      "步骤 4（成年认知数据分析 · Skill 3.C）：看到词汇/常识测验分数与限时新奇图形推理分数对比表时，立即对应 Crystallized vs. Fluid intelligence，并注意区分正常流体衰退与 Dementia。"
    ]
  },
  "psychology:3.5": {
    "rule": "Human language combines finite arbitrary phonemes and morphemes via semantics and syntax into infinite novel meanings, unfolding across cultures from manual gestures through cooing, babbling, one-word utterances, and telegraphic speech（人类语言通过语义与句法把有限的任意音素和语素组合成无限新意义，并在各文化中普遍历经手势沟通、咕咕声、牙牙学语、单词句与电报语等发展阶段）。",
    "formulas": [
      {
        "label": "语言层级生成公式 (Hierarchical Generativity of Language)",
        "expr": "Phonemes (Sounds) → Morphemes (Meaning Units) → Semantics (Meaning) + Syntax (Word Order) → ∞ Ideas",
        "latex": [
          "\\text{Phonemes} \\longrightarrow \\text{Morphemes} \\xrightarrow{\\text{Semantics + Syntax}} \\infty \\text{ Novel Ideas}"
        ],
        "note": "音素是最小“语音”单位，语素是最小“意义”单位；句法改变词序可直接改写整句语义。"
      },
      {
        "label": "跨文化语言发展时序链 (Universal Language Acquisition Sequence)",
        "expr": "Manual Gestures (Pointing) & Cooing → Babbling → One-Word Stage → Telegraphic Speech → Rule Mastery (with Overgeneralization)",
        "latex": [
          "\\text{Gestures/Cooing} \\longrightarrow \\text{Babbling} \\longrightarrow \\text{One-Word} \\longrightarrow \\text{Telegraphic Speech}"
        ],
        "note": "所有文化中的婴儿（包括手语环境的聋儿）都会使用指向等手势并遵循大致一致的发展序列。"
      }
    ],
    "mechanisms": [
      {
        "title": "任意性、规则性与生成性（Arbitrary, Rule-Governed, Generative System）",
        "detail": "符号与所指对象之间并无必然物理联系（例如英语称 dog、中文称“狗”、法语称 chien，即 Arbitrary symbols），只要群体达成共识（Shared）即可交流。借助语法（Grammar）中的语义（Semantics）与句法（Syntax）规则，人类无需提前背诵每个句子，就能创造并理解从未听过的无限多新句子（Generativity）。"
      },
      {
        "title": "跨文化语言阶段与手势脚手架（Cross-Cultural Milestones & Gestures）",
        "detail": "早在说出第一个词之前，全球不同文化中的婴儿都广泛使用非语言手部动作（Nonverbal manual gestures，如指物 Pointing、招手）建立共同注意与交流意图。口语发展依次经历咕咕声（Cooing，元音发声）→ 牙牙学语（Babbling，辅元音组合，聋儿亦会出现“手语牙牙学语”）→ 单词句阶段（One-word stage）→ 电报语（Telegraphic speech，省去功能词但保留主谓/动宾句法结构）。"
      },
      {
        "title": "过度泛化为何证明“规则习得”（Why Overgeneralization Matters）",
        "detail": "幼儿常常先通过机械模仿正确说出“went”或“feet”，随后突然改口说出从未听成人说过的“goed”或“foots”。这一 U 型现象被称为过度泛化（Overgeneralization）：它证明儿童并非单纯被动复读成人语句，而是大脑主动提取出了“动词加 -ed 表过去、名词加 -s 表复数”的通用语法规则。"
      }
    ],
    "diagram": {
      "type": "psych-language-milestones",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "语言结构金字塔与毕生早期语言阶段图 (Language Structure & Acquisition Milestones)",
      "axes": "左栏：语言结构层级（Phonemes → Morphemes → Semantics → Syntax → Infinite Ideas）；右栏：发展时间轴（Manual Gestures & Cooing → Babbling → One-Word → Telegraphic Speech → Overgeneralization）",
      "steps": [
        "1. 拆解语言结构：听到“拆音/发音单位（/ch/、/a/、/t/）”找 Phoneme；听到“带意义的词根或词缀（un-、-ed、-s）”找 Morpheme；听到“词义解释”找 Semantics；听到“词序排列”找 Syntax。",
        "2. 定位语言阶段：拉长元音（ooo）= Cooing；重复辅元音（ma-ma/ba-ba，无明确指代）= Babbling；一词表整句（“Up!”）= One-word；精简实词缺介词冠词（“Daddy car”）= Telegraphic speech。",
        "3. 识别规则错用：看到“holded、tooths、runned”等把规则套在不规则词上的造词，秒锁 Overgeneralization。"
      ],
      "caption": "音素管声音、语素管意义、句法管词序；过度泛化是儿童掌握抽象语法规则的黄金证据。"
    },
    "apply": "结构题先分“音素 vs. 语素”与“语义 vs. 句法”；发展题先看儿童话语长度与实词结构定位阶段；研究情景题紧扣 IRB 保护被试免受伤害等伦理规范（Skill 2.D）。",
    "applySteps": [
      "步骤 1（音素 vs. 语素辨析）：数 Phonemes 要按“读音音标”而非拼写字母数（如 chat 有 4 个字母但只有 /ch/-/æ/-/t/ 3 个音素）；数 Morphemes 要按“独立意义块”切分（如 unhelpful = un + help + ful = 3 个语素）。",
      "步骤 2（语义 vs. 句法判断）：如果两组词语完全相同但调换顺序后意思大变（“Dog bites man” vs. “Man bites dog”），变化的是 Syntax（词序），进而改变了 Semantics（句意）。",
      "步骤 3（发育阶段定位）：先确认是否出现指向等 Manual gestures，再按发声复杂度区分 Cooing（纯元音）、Babbling（无义音节重复）、One-word（有义单词）与 Telegraphic speech（精炼多词实词句）。",
      "步骤 4（伦理审查 · Skill 2.D & AAQ）：若研究提议人为剥夺婴儿语言输入以验证关键期，在 MCQ 或 AAQ 伦理题中必须立刻指出其严重违背 Protection from harm 与 Informed consent 原则，只允许利用自然个案或观察研究。"
    ]
  },
  "psychology:3.6": {
    "rule": "Social-emotional development emerges from nested ecological contexts, culturally shaped caregiving and attachment bonds, lifelong Eriksonian psychosocial crises, and active exploration of multifaceted possible selves（社会情感发展源于嵌套的生态环境、受文化塑造的教养与依恋联结、埃里克森毕生心理社会冲突以及个体对多元可能自我的主动探索）。",
    "formulas": [
      {
        "label": "布朗芬布伦纳五层嵌套结构 (Bronfenbrenner's Nested Systems)",
        "expr": "Microsystem ⊂ Mesosystem ⊂ Exosystem ⊂ Macrosystem (evolving across Chronosystem)",
        "latex": [
          "\\text{Micro} \\subset \\text{Meso} \\subset \\text{Exo} \\subset \\text{Macro} \\quad (\\text{across } \\text{Chronosystem})"
        ],
        "note": "Micro = 直接接触；Meso = 两个 Micro 之间的互动（如家校联系）；Exo = 间接影响（如父母公司政策）；Macro = 文化/法律；Chrono = 生命阶段与历史变迁。"
      },
      {
        "label": "玛西亚自我同一性 2×2 矩阵 (Marcia's 2×2 Identity Matrix)",
        "expr": "Achievement (+Exp,+Com) ｜ Moratorium (+Exp,−Com) ｜ Foreclosure (−Exp,+Com) ｜ Diffusion (−Exp,−Com)",
        "latex": [
          "\\text{Status} = (\\text{Exploration} \\in \\{+,-\\}) \\times (\\text{Commitment} \\in \\{+,-\\})"
        ],
        "note": "先问“有没有自己探索过？”，再问“有没有做出明确选择承诺？”，一秒锁定四种状态。"
      }
    ],
    "mechanisms": [
      {
        "title": "教养方式、气质与依恋的交互机制（Parenting, Temperament & Attachment）",
        "detail": "权威型教养（Authoritative：温暖回应 + 清晰合理规则）在许多西方研究中与高自尊、高自律相关，但跨文化研究表明专制型（Authoritarian）在强调孝道与集体和谐的文化中可能呈现不同结果。在依恋发展中，照料者的敏感回应与婴儿先天气质（Temperament）交互作用：安全型婴儿（Secure）以照料者为安全基地，分离难过、重逢易安抚；回避型（Avoidant）看似冷漠不求安抚；焦虑型（Anxious）极度焦虑且重逢时既粘人又推拒；混乱型（Disorganized）表现出僵住或矛盾行为。童年依恋模式往往延续影响成年后的亲密关系。"
      },
      {
        "title": "同伴互动、青春期自我中心与同一性建构（Peers & Identity）",
        "detail": "儿童早期同伴游戏从平行游戏（Parallel play，各玩各的互不协同）发展为假装/合作游戏（Pretend play）。进入青春期，个体逐渐更依赖同伴关系，常呈现假想观众（Imaginary audience）与个人神话（Personal fable）。与此同时，青少年在埃里克森的“同一性 vs. 角色混乱”阶段，通过构想可能自我（Possible selves）及玛西亚四种状态，整合种族/民族、性别、性取向、宗教、职业与家庭等多元同一性。"
      },
      {
        "title": "埃里克森毕生八阶段与 ACEs 长期效应（Erikson's 8 Stages & ACEs）",
        "detail": "埃里克森将弗洛伊德理论重构为贯穿一生的八个心理社会冲突：婴儿期 Trust vs. mistrust → 学步期 Autonomy vs. shame and doubt → 学龄前 Initiative vs. guilt → 小学期 Industry vs. inferiority → 青春期 Identity vs. role confusion → 成年早期 Intimacy vs. isolation → 中年期 Generativity vs. stagnation → 老年期 Integrity vs. despair。童年不良经历（ACEs）可能破坏早期信任与安全依恋，并跨生命历程影响后续情绪调节与成年关系，但文化背景会影响其界定与保护性因素。"
      }
    ],
    "diagram": {
      "type": "psych-erikson-attachment",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "依恋类型、教养风格与埃里克森心理社会八阶段模型 (Attachment, Parenting & Erikson’s 8 Stages)",
      "axes": "上左：安斯沃思陌生情境依恋类型与哈洛接触安慰；上右：鲍姆林德教养风格（温暖度 × 规则要求）；下栏：埃里克森毕生八阶段冲突、玛西亚同一性状态与生态系统提示",
      "steps": [
        "1. 判读依恋重逢反应：分离不安+重逢易安抚=Secure；分离冷漠+重逢回避=Avoidant；分离极度焦虑+重逢矛盾抗拒=Anxious；行为僵硬混乱=Disorganized（哈洛恒河猴证明接触安慰重于单纯喂食）。",
        "2. 区分教养风格：高温暖+合理界限=Authoritative（权威型，发展结果最优）；低温暖+僵硬强控=Authoritarian（专制型）；高温暖+少规则=Permissive（放任型）。",
        "3. 定位心理社会阶段：按年龄匹配埃里克森八大冲突（如青春期同一性 vs. 角色混乱，结合玛西亚探索×承诺四状态；成年早期亲密 vs. 孤独；老年完美 vs. 绝望）及布朗芬布伦纳生态系统层次。"
      ],
      "caption": "记住区分 Authoritative（温暖有界限）与 Authoritarian（冷硬强控制），以及 Meso（微系统互联）与 Exo（间接影响）。"
    },
    "apply": "面对长情景题先按框架分类（生态五层 / 三大教养 / 四种依恋 / 埃里克森八阶 / 玛西亚四态），在干预实验题中严格运用 Skill 2.B 检查随机分配与盲法评估。",
    "applySteps": [
      "步骤 1（布朗芬布伦纳速分）：把题干里的环境事件放进“直接接触→Micro；微系统间联动→Meso；间接波及→Exo；文化大背景→Macro；时间/阶段转折→Chrono”过滤器。",
      "步骤 2（教养方式排错）：Authoritative = 高要求 + 高温暖（讲道理、听孩子意见）；Authoritarian = 高要求 + 低温暖（“因为我说了算”）；Permissive = 低要求 + 高温暖（几乎不设限）。",
      "步骤 3（埃里克森与玛西亚联动）：先由年龄与主题锁定埃里克森阶段（如中学生找自我=Identity vs. role confusion；中年人回馈下一代=Generativity vs. stagnation），若细化到自我选择机制则转入玛西亚 2×2 矩阵。",
      "步骤 4（实验方法审视 · Skill 2.B & AAQ）：若题干呈现随机对照教养干预实验，重点检查 Random assignment（平衡先天气质与家庭背景等混杂）与 Blind raters（防止观察者在评定依恋类型时产生期望偏差）。"
    ]
  },
  "psychology:3.7": {
    "rule": "Classical conditioning links a predictive neutral stimulus presented before an unconditioned stimulus to elicit an involuntary conditioned response, bounded by extinction, generalization, higher-order chaining, and biological preparedness（经典条件反射通过将具有预测性的中性刺激呈现在无条件刺激之前，使其引发非自主条件反应，并受消退、泛化、高级条件联结及生物准备性规律制约）。",
    "formulas": [
      {
        "label": "经典条件反射三阶段符号链 (Classical Conditioning Paradigm)",
        "expr": "Before: UCS → UCR; NS → No CR ｜ During: NS + UCS → UCR ｜ After: CS → CR",
        "latex": [
          "\\text{Before: } \\text{UCS} \\longrightarrow \\text{UCR}, \\quad \\text{NS} \\longrightarrow \\text{No CR}",
          "\\text{During: } \\text{NS (before)} + \\text{UCS} \\longrightarrow \\text{UCR}",
          "\\text{After: } \\text{CS} \\longrightarrow \\text{CR}"
        ],
        "note": "呈现顺序（Order of presentation）极关键：NS 必须在 UCS 之前出现（CS 预测 UCS），习得才最有效。"
      },
      {
        "label": "高级条件反射递推式 (Higher-Order Conditioning)",
        "expr": "Established CS1 acts as UCS: NS2 + CS1 → CR ⟹ CS2 → CR",
        "latex": [
          "\\text{NS}_2 + \\text{CS}_1 \\longrightarrow \\text{CR} \\Longrightarrow \\text{CS}_2 \\longrightarrow \\text{CR}"
        ],
        "note": "二级条件反射形成的 CR 通常弱于一级 CR，且更易消退。"
      }
    ],
    "mechanisms": [
      {
        "title": "刺激联结习得、消退与自发恢复（Acquisition, Extinction & Recovery）",
        "detail": "经典条件反射核心是“刺激预测刺激”（S–S 联结）：当钟声（NS）稳定出现在食物（UCS）之前，大脑习得钟声预示食物，于是钟声（CS）单独即可诱发唾液分泌（CR）。若此后反复只摇铃不给食物，预测失效，CR 减弱直至消退（Extinction）。然而消退并非彻底抹除记忆，只是新抑制覆盖了旧联结——因此休息一段时间后再摇铃，CR 会再度短暂回升（Spontaneous recovery）。"
      },
      {
        "title": "情绪条件反射、反条件作用与伦理反思（Emotional Conditioning & Therapy）",
        "detail": "Watson 与 Rayner 的“小阿尔伯特（Little Albert）”实验证明恐惧等情绪也可被经典条件反射习得（白鼠 NS + 巨响 UCS → 哭泣恐惧 CR），且会泛化至白兔、白胡须等毛茸茸物体。这一机制奠定了现代恐惧症干预的基础——反条件作用（Counterconditioning）通过把恐惧刺激与深层放松等愉悦刺激配对来改写情绪联结。同时，小阿尔伯特研究因蓄意诱发婴儿恐惧、未充分知情同意及未在事后消退恐惧，成为现代心理学伦理教学（Skill 2.D）的典型反面案例。"
      },
      {
        "title": "生物准备性（味觉厌恶）与非联结习惯化（Biological Constraints & Habituation）",
        "detail": "传统行为主义曾假设任意两个刺激都能同等容易地配对，但 John Garcia 的味觉厌恶（Taste aversion）研究推翻了这一假设：动物与人类极易把“新奇味觉”与“数小时后的恶心呕吐”通过单次配对（One-trial conditioning）迅速建立持久厌恶，却很难把闪光或声音与恶心联系在一起——体现了演化塑造的生物准备性（Biological preparedness）。此外，习惯化（Habituation）属于非联结学习（无需配对两刺激），指重复接触无害恒定刺激后行为反应自然降低（如住久了不再对火车声惊跳）。"
      }
    ],
    "diagram": {
      "type": "psych-classical-conditioning",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "经典条件反射习得、消退、自发恢复与泛化图解 (Classical Conditioning & Extinction Curve)",
      "axes": "上栏：UCS/UCR/NS/CS/CR 转换流程；下栏：横轴为试验次数与休息间隔（Trials & Rest Pause），纵轴为 CR 反应强度（Acquisition 上升 → Extinction 下降 → Rest Pause → Spontaneous Recovery 回弹）",
      "steps": [
        "1. 倒推四要素：先在题干里找“天生自动引发的生理/情绪反应”锁定 UCR，再找自然触发它的刺激锁定 UCS；然后找原本无关、后因配对才引发同种反应的刺激锁定 CS，对 CS 的反应即为 CR。",
        "2. 读懂曲线三段：配对期 CR 爬升 = Acquisition；单给 CS 不给 UCS 曲线下落 = Extinction；停顿休息后单给 CS 曲线突然回弹 = Spontaneous recovery。",
        "3. 识别特例：看到“吃坏一次就吐、间隔几小时从此讨厌该食物”= Taste aversion / One-trial conditioning / Biological preparedness；看到“单刺激反复出现、反应变弱（无配对）”= Habituation。"
      ],
      "caption": "先找天生反应（UCR/UCS），再锁习得触发器（CS/CR）；休息后重现必是自发恢复，无配对递减必是习惯化。"
    },
    "apply": "解题先用“四步倒推法”拆出 UCS/UCR/CS/CR，再看是否有相似刺激（泛化/分化）、停止配对与休息（消退/自发恢复）、单次味觉配对（生物准备性）或伦理违规（Skill 2.D）。",
    "applySteps": [
      "步骤 1（四要素速拆）：永远先找“不需要学习就会自动发生的反应”（如流口水、眨眼、惊跳、恶心、心率加快）确定 UCR 与 UCS，再把原先无关的信号定为 NS→CS。",
      "步骤 2（呈现顺序与联结检验）：确认 CS 是否在 UCS 之前呈现；若将已有的 CS1 拿去配对一个全新的 NS2，则判定为 Higher-order conditioning。",
      "步骤 3（数据表/曲线定位 · Skill 3.A）：在试验数据中区分“持续不配对→下降（Extinction）”与“间隔一段时间后再次单给 CS→回弹（Spontaneous recovery）”，切勿与无配对的 Habituation 混淆。",
      "步骤 4（伦理审查 · Skill 2.D）：遇到情绪条件反射（如恐惧诱导）研究情景时，重点审查是否做到 Informed consent、Protection from harm 以及 Debriefing/Counterconditioning（消除残留恐惧）。"
    ]
  },
  "psychology:3.8": {
    "rule": "In operant conditioning, reinforcement always increases behavior and punishment always decreases behavior—with positive adding and negative removing a stimulus—while partial schedules, especially variable-ratio, generate superior resistance to extinction（操作性条件反射中，强化恒增行为、惩罚恒减行为，正为施加、负为移除；部分强化程序尤其是可变比率程序具有最强的抗消退性）。",
    "formulas": [
      {
        "label": "操作性奖惩 2×2 判定法则 (2×2 Operant Contingency Matrix)",
        "expr": "Reinforcement ⇒ P(Behavior) ↑ ｜ Punishment ⇒ P(Behavior) ↓ ｜ Positive (+) = Add ｜ Negative (−) = Remove",
        "latex": [
          "\\text{Reinforcement} \\implies P(\\text{Behavior}) \\uparrow, \\qquad \\text{Punishment} \\implies P(\\text{Behavior}) \\downarrow",
          "\\text{Positive } (+): \\text{Add Stimulus}, \\qquad \\text{Negative } (-): \\text{Remove Stimulus}"
        ],
        "note": "先判结果（行为变多还是变少→强化/惩罚），再判操作（加上还是拿走刺激→正/负），绝不会把负强化错判为惩罚！"
      },
      {
        "label": "强化程序抗消退强弱排序 (Resistance to Extinction Order)",
        "expr": "Variable-Ratio (VR) > Variable-Interval (VI) > Fixed-Ratio (FR) > Fixed-Interval (FI) > Continuous",
        "latex": [
          "\\text{VR} > \\text{VI} > \\text{FR} > \\text{FI} > \\text{Continuous}"
        ],
        "note": "不可预测（Variable）比固定（Fixed）更难消退；按次数（Ratio）通常比按时间（Interval）产生更高的反应速率。"
      },
      {
        "label": "行为数据统计指标 (Descriptive Statistics · Skill 3.B)",
        "expr": "Mean x̄ = (Σx_i)/n ｜ Median = Middle Value (Robust to Outliers) ｜ Range = Max − Min",
        "latex": [
          "\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}, \\qquad \\text{Range} = x_{\\max} - x_{\\min}"
        ],
        "note": "当行为数据存在极端异常值（Outliers）时，中位数（Median）比均值（Mean）更能准确代表集中趋势。"
      }
    ],
    "mechanisms": [
      {
        "title": "四象限后果控制与塑造流程（Contingencies & Shaping）",
        "detail": "依据桑代克效果律（Law of Effect）与斯金纳箱研究，环境后果塑造自主操作行为：正强化（给糖/加薪）与负强化（关掉刺耳闹钟/免除家务）都提高行为复现率；正惩罚（罚款/电击）与负惩罚（没收游戏机/禁足）都压低行为频率。若目标行为极少自然出现，训练者采用塑造（Shaping），从最粗略的接近动作开始逐级强化连续近似（Successive approximations）；但动物仍受生物本能制约——当训练动作与觅食等天性冲突时，会出现本能漂移（Instinctive drift，如浣熊忍不住搓洗硬币而不投进储蓄罐）。"
      },
      {
        "title": "四大间歇强化程序的累积曲线特征（Cumulative Record Signatures）",
        "detail": "连续强化（Continuous）习得最快但一旦停止奖励消退也最快。四种部分强化程序在“累积反应次数—时间”曲线上各具鲜明指纹：① 可变比率（VR，如老虎机、按单随机成单的推销）：最陡峭平滑的直线，反应率最高且抗消退最强；② 固定比率（FR，如计件工资每做 10 件发钱）：高斜率阶梯状，每次获奖后有短暂“强化后停顿（Post-reinforcement pause）”；③ 固定时距（FI，如每周五固定小测前突击复习）：典型“扇贝状曲线（Scalloped curve）”，刚获奖后几乎停摆，临近下个时间点前反应骤增；④ 可变时距（VI，如不定时随堂抽查、刷社交动态）：中等斜率、平稳持续的直线。"
      },
      {
        "title": "偶发联结与失控学习（Superstition & Learned Helplessness）",
        "detail": "如果强化物按固定时间随机掉落、与行为并无因果关系，个体却会把当时恰巧正在做的动作归因于奖励，形成迷信行为（Superstitious behavior）。相反，当个体长期暴露于无法预测且无法控制的厌恶刺激中，就会产生习得性无助（Learned helplessness）——习得“无论做什么都无济于事”的认知，即便后续逃避通道敞开也不再尝试主动应对。"
      }
    ],
    "diagram": {
      "type": "psych-operant-conditioning",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "操作性奖惩 2×2 矩阵与四种部分强化累积曲线图 (Operant Matrix & Schedules of Reinforcement)",
      "axes": "左栏：2×2 后果矩阵（Positive/Negative × Reinforcement/Punishment）；右栏：累积反应曲线（横轴 Time，纵轴 Cumulative Responses，斜线刻度代表强化交付）",
      "steps": [
        "1. 两步秒判四象限：第一步看未来行为变多（Reinforcement）还是变少（Punishment）；第二步看环境是添加了刺激（Positive）还是移除了厌恶/喜爱刺激（Negative）。",
        "2. 两问秒判强化程序：第一问“拿奖励靠‘做够次数’还是‘等够时间’？”（次数=Ratio，时间=Interval）；第二问“标准是‘固定不变’还是‘平均随机波动’？”（固定=Fixed，波动=Variable）。",
        "3. 看图辨曲线：最陡稳直线 = VR；高陡带小停顿阶梯 = FR；一浪一浪扇贝弯弧 = FI；中等平缓稳直线 = VI。"
      ],
      "caption": "“负强化 ≠ 惩罚”！负强化是拿走痛苦让行为变多；固定时距（FI）独有的“扇贝曲线”是 AP 读图必考标志。"
    },
    "apply": "先用两步法稳拆正负强化与惩罚，再用“次数 vs. 时间 × 固定 vs. 可变”速判强化程序，遇到数据表/累积曲线题时结合 Skill 3.A 与 3.B 精确计算集中趋势与变异度。",
    "applySteps": [
      "步骤 1（正负奖惩两步校验）：绝不凭字面“好/坏”猜正负！先写行为趋势（↑=Reinforcement，↓=Punishment），再写刺激操作（+=加入，−=移除），两词拼接即可零失误。",
      "步骤 2（部分强化程序定位）：先区分 Ratio（取决于反应次数，做得越快拿得越多）与 Interval（必须熬过规定时间窗口，提前猛按无效），再区分 Fixed（可预测）与 Variable（不可预测）。",
      "步骤 3（累积曲线读图 · Skill 3.A）：在累积反应图上，斜率越陡 = 反应频率越高；水平段 = 暂停不反应；每次刻度后平躺再陡升呈扇贝状 = Fixed-Interval（FI）。",
      "步骤 4（数据计算 · Skill 3.B）：计算中位数先从小到大排序，偶数个样本取中间两数平均；检查是否存在极端高值或低值（Outliers）拉伸均值，据此判断中位数还是均值更合适。"
    ]
  },
  "psychology:3.9": {
    "rule": "Learning frequently occurs without direct personal reinforcement through observational modeling and vicarious consequences, sudden cognitive insight, or unreinforced latent learning stored in cognitive maps（许多学习无需亲历直接强化即可发生，包括经由榜样示范与替代性后果的观察学习、突然的认知顿悟，以及储存在认知地图中的无强化潜伏学习）。",
    "formulas": [
      {
        "label": "社会观察与替代学习链 (Social & Vicarious Learning Pathway)",
        "expr": "Observe Model + Vicarious Consequence + High Model Similarity → Imitation Without Direct Reward",
        "latex": [
          "\\text{Model Behavior} + \\text{Vicarious Consequence} \\xrightarrow{\\text{Model Similarity } \\uparrow} \\text{Observer Imitation}"
        ],
        "note": "不需要观察者自己挨罚或拿奖；看到相似榜样被奖，模仿率升，看到相似榜样被罚，模仿率降。"
      },
      {
        "label": "潜伏学习与表现分离公式 (Latent Learning vs. Performance)",
        "expr": "Unreinforced Exploration → Cognitive Map (Learning) → + Incentive → Immediate Performance Jump",
        "latex": [
          "\\text{Exploration (No Reward)} \\longrightarrow \\text{Cognitive Map} \\xrightarrow{+\\text{Incentive}} \\text{Sudden Performance Gain}"
        ],
        "note": "托尔曼的核心洞见：学习（Learning）与外显表现（Performance）是两回事，强化影响表现但并非学习的必要前提。"
      }
    ],
    "mechanisms": [
      {
        "title": "班杜拉的社会学习与替代条件作用（Social Learning & Vicarious Conditioning）",
        "detail": "在经典的波波玩偶（Bobo doll）系列实验中，观看成人暴力攻击玩偶的儿童随后不仅模仿相同攻击动作，还自创新攻击行为；更重要的是，如果儿童看到榜样因攻击行为受表扬（替代强化），模仿显著增加，若看到榜样受斥责（替代惩罚），模仿则大幅减少。研究进一步表明，榜样与观察者越相似（Model similarity，如年龄、性别、身份相近），或榜样越具权威与亲和力，观察学习效应越强。"
      },
      {
        "title": "托尔曼的潜伏学习与认知地图（Latent Learning & Cognitive Maps）",
        "detail": "传统行为主义认为“没有强化就没有学习”，但托尔曼与 Honzik 让三组大鼠走复杂迷宫：A 组每天终点都有食物，错误率稳步下降；B 组从未给食物，错误率居高不下；C 组前 10 天无食物（错误率与 B 组一样高），但第 11 天开始给食物后，C 组错误率在次日骤降至与 A 组持平甚至更低！这证明 C 组大鼠前 10 天其实早已在脑中建好了迷宫的认知地图（Cognitive map），只是没有动机表现出来——直到诱因出现，潜伏学习（Latent learning）才瞬间转化为外显表现。"
      },
      {
        "title": "苛勒的顿悟学习（Insight Learning）",
        "detail": "面对挂在高处的香蕉，黑猩猩“苏丹”在多次直接跳跃失败后停下来静坐观察环境，随后突然把两个木箱叠在一起并拿起长棍把香蕉打落。这种“啊哈！（Aha!）”式顿悟并非通过经典条件配对、逐级操作塑造（Shaping）或模仿榜样获得，而是大脑对问题要素进行认知重组（Cognitive restructuring）的结果。"
      }
    ],
    "diagram": {
      "type": "psych-cognitive-social-learning",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "观察学习、潜伏学习、顿悟学习与生物学限制模型 (Social, Cognitive & Biological Learning)",
      "axes": "四象限核心模型卡片：左上 班杜拉观察学习与替代强化 ｜ 右上 托尔曼潜伏学习与认知地图 ｜ 左下 苛勒顿悟学习与习得性无助 ｜ 右下 本能漂移与生物预备性",
      "steps": [
        "1. 识别观察学习（左上）：个体未亲历奖惩，仅通过观察榜样行为及榜样所受奖惩（替代强化/惩罚）而习得亲社会或攻击行为。",
        "2. 识别潜伏学习（右上）：托尔曼迷宫大鼠在无食物奖励时已暗中建立认知地图（Cognitive Map），一旦引入奖励诱因，外显表现即刻跃升，证伪“无强化即无学习”。",
        "3. 区分顿悟、无助与生物限制（下栏）：顿悟（Insight）是无试错突然领悟；不可控电击导致被动放弃是习得性无助（Learned Helplessness）；受奖训练后退回先天觅食动作是本能漂移（Instinctive Drift）。"
      ],
      "caption": "看人受奖学 = 替代学习；无奖先记图、有奖秒爆发 = 潜伏学习；静思后突然灵光一闪 = 顿悟学习。"
    },
    "apply": "先区分三大非传统行为主义机制（观察/替代学习 vs. 潜伏/认知地图 vs. 顿悟学习），在 EBQ 与 4.B 题中善用托尔曼与班杜拉实证数据修正“纯刺激-反应强化论”。",
    "applySteps": [
      "步骤 1（有无榜样过滤）：题干出现他人示范、视频人物、同龄人被夸/被罚且主角照着做，立即锁定 Social learning theory / Vicarious conditioning，并检查 Model similarity。",
      "步骤 2（有无既往探索 vs. 突发灵光）：若主角此前在无奖励情况下熟悉了环境/路径，后来因为紧急情况或奖励立刻展示该知识，选 Latent learning + Cognitive map；若主角此前从未走通或被示范，沉思片刻后突然想通全新解法，选 Insight learning。",
      "步骤 3（迷宫数据解读 · Skill 4.B）：看到 Tolman 风格的三组错误数表格或折线图，重点指出延迟奖励组在获得奖励后的“瞬间追平”无法用渐进试错（Shaping）解释，必须引入内部心理表征（Cognitive map）来修正严格行为主义观点。",
      "步骤 4（EBQ 写作加分点）：在 Evidence-Based Question 中引用 Bandura 或 Tolman 的研究支持认知/社会学习主张时，务必明确区分“未直接经历强化（No direct consequence）”这一关键证据细节。"
    ]
  },
  "psychology:4.1": {
    "rule": "When judging others we default to dispositional causes, whereas when explaining our own setbacks we shift toward situational causes, and our repeated exposures, expectations, and social comparisons actively reshape interpersonal perception（评价他人时偏向内部归因，解释自己失利时偏向外部情境；重复接触、预期引导与社会比较共同重塑人际知觉）。",
    "formulas": [
      {
        "label": "归因偏差三联对比模型 · Attribution Bias Matrix",
        "expr": "FAE: Others -> Dispositional | Actor-Observer: Self -> Situational vs. Others -> Dispositional | Self-Serving: Own Success -> Internal, Own Failure -> External",
        "latex": [
          "\\text{FAE}:\\ \\text{Others' Behavior} \\longrightarrow \\text{Overweight Dispositional} \\gg \\text{Situational}",
          "\\text{Self-Serving}:\\ \\text{Success} \\to \\text{Internal}, \\quad \\text{Failure} \\to \\text{External}"
        ],
        "note": "区分三者的唯一抓手是“看谁的行为”与“成败结果”：仅评判他人=基本归因错误；同时对比自己vs他人=行动者-观察者偏差；仅看自己成败双标=自我服务偏差。"
      },
      {
        "label": "自我实现预言闭环 · Self-Fulfilling Prophecy Loop",
        "expr": "Expectation -> Altered Treatment -> Target's Matching Response -> Confirmed Belief",
        "latex": [
          "\\text{Initial Expectation} \\longrightarrow \\text{Expectancy-Consistent Behavior}",
          "\\longrightarrow \\text{Target’s Confirmatory Action} \\Longrightarrow \\text{Belief Confirmed}"
        ],
        "note": "考试中必须出现“行为互动导致对方真的变了”的因果链；若仅是单方面选择性看证据，则是 4.2 的确认偏差（confirmation bias）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 从归因类型到控制点与解释风格（Dispositional vs. Situational, Locus of Control & Explanatory Style）",
        "detail": "当个体观察到某一行为（如考试不及格或同事迟到）时，大脑会自动检索两类原因：内部特质归因（dispositional attribution，如能力、性格）或外部情境归因（situational attribution，如堵车、试卷超纲）。这种日常归因若形成稳定习惯，便构成解释风格（explanatory style）：乐观型将挫折视为暂时、局部且受情境影响，悲观型则将挫折视为永久、全面且源于自身缺陷。与之紧密相关的是控制点（locus of control）：内控型（internal locus）相信努力能改变结果，往往学业表现更佳、抗压更强；外控型（external locus）认为成败取决于运气或权威，更易产生习得性无助。"
      },
      {
        "title": "2. 单纯曝光效应与熟悉感偏好（Mere Exposure Effect）",
        "detail": "人际知觉并非完全理性计算。研究表明，只要一个中性刺激（陌生面孔、外语词汇、新歌旋律）在无负面后果的前提下反复出现，大脑对其加工流畅度（processing fluency）提升，会自动将其解读为“安全与熟悉”，从而提高喜爱评分（mere exposure effect）。这解释了为何高频见面的同班同学更易建立友谊，也解释了广告反复曝光为何能提升品牌好感度。"
      },
      {
        "title": "3. 社会比较与相对剥夺感（Social Comparison & Relative Deprivation）",
        "detail": "人际知觉不仅用于评价他人，也用于校准自我。向上社会比较（upward social comparison，与更优秀者相比）既可能激发上进心，也可能引发自卑；向下社会比较（downward social comparison，与处境更差者相比）常用于安抚自尊。当人们对比参照群体后觉得自己获得的回报低于应得水平时，即便绝对条件改善，仍会产生相对剥夺感（relative deprivation），触发不满甚至社会抗议。"
      }
    ],
    "diagram": {
      "type": "psych-attribution-biases",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "归因偏差与人际知觉决策图 · Attribution Biases & Person Perception Map",
      "axes": "目标对象（Self 自己 vs. Others 他人）× 归因方向（Dispositional 内部 vs. Situational 外部）",
      "steps": [
        "1. 锁定归因主体：题干只评价“别人”的行为，还是同时比较“自己”和“别人”，还是比较自己的“成功与失败”。",
        "2. 判定归因维度：找关键词——性格/懒惰/聪明属 dispositional（内部），堵车/生病/环境嘈杂属 situational（外部）。",
        "3. 检查人际知觉机制：若是重复见面变喜欢→mere exposure；若是预期改变互动并诱发一致表现→self-fulfilling prophecy；若是横向对比引发心理落差→social comparison / relative deprivation。"
      ],
      "caption": "文化差异提示（Skill 1.B）：基本归因错误在个人主义文化（强调独立个体）中比在集体主义文化（更关注情境与关系）中更为显著。"
    },
    "apply": "Identify the actor, outcome valence, and whether perception changes behavior across interaction loops—and evaluate operational definitions & confounding variables in AAQ/EBQ study prompts.",
    "applySteps": [
      "步骤 1（切分归因对象）：先画箭头标出“谁在解释谁的行为”——单看他人选 FAE，自他对照选 Actor-Observer，自身成败双标选 Self-Serving。",
      "步骤 2（区分解释风格与控制点）：关注“对好坏事件的乐观/悲观习惯”选 Explanatory Style；关注“命运由自己掌控还是由运气/外界决定”选 Internal/External Locus of Control。",
      "步骤 3（锁定人际知觉关键词）：出现 repeated exposure → liking 选 Mere Exposure Effect；出现 expectation → altered behavior → target fulfills expectation 选 Self-Fulfilling Prophecy。",
      "步骤 4（AAQ/EBQ 得分策略）：在 AAQ 研究题中，检查实验是否使用 random assignment（随机分组）和明确 operational definition（如用 1–7 喜欢量表测量 mere exposure）；在 EBQ 论证中，用具体归因概念支撑或修正题干论点。"
    ]
  },
  "psychology:4.2": {
    "rule": "Stereotypes shape thoughts, prejudice shapes feelings, and discrimination shapes actions, whereas cognitive dissonance drives internal attitude change whenever conflicting behavior lacks strong external justification（刻板印象管认知、偏见管态度、歧视管行为；当行为与信念冲突且缺乏充分外部理由时，认知失调会迫使态度转向）。",
    "formulas": [
      {
        "label": "群体偏差三步层级 · ABC of Intergroup Bias",
        "expr": "Stereotype (Cognition) -> Prejudice (Attitude/Affect) -> Discrimination (Behavior)",
        "latex": [
          "\\text{Stereotype (Cognitive)} \\longrightarrow \\text{Prejudice (Affective)} \\longrightarrow \\text{Discrimination (Behavioral)}"
        ],
        "note": "AP 考试极爱考三者区分：大脑里的标签/想法=Stereotype；心里的厌恶/评价=Prejudice；具体拒绝雇佣或排斥动作=Discrimination。"
      },
      {
        "label": "认知失调缓解方程 · Cognitive Dissonance Resolution",
        "expr": "Attitude != Behavior + Low External Justification -> Mental Discomfort -> Attitude Shift",
        "latex": [
          "\\text{Attitude} \\neq \\text{Behavior} \\quad (\\text{Low External Justification}) \\Longrightarrow \\text{Discomfort} \\longrightarrow \\Delta\\text{Attitude}"
        ],
        "note": "若外部报酬极高（如拿 $100 撒谎），个体可用“为了钱”合理化行为，失调小、态度不变；若外部报酬极低（如拿 $1 撒谎），失调最大，最易说服自己改变态度！外部说服路径（ELM）详见 Topic 4.3。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 内隐态度与四类群体偏差（In-Group Bias, Out-Group Homogeneity, Ethnocentrism & Just-World）",
        "detail": "即使人们口头上支持平等，内隐态度（implicit attitudes）仍会在毫秒级的自动联结中影响判断。2024 CED 重点要求辨析四种表现：① 内群体偏差（in-group bias）：偏袒自己所属群体；② 外群体同质性偏差（out-group homogeneity bias）：觉得“他们那帮人都一个样”，而“我们各有特色”；③ 民族中心主义（ethnocentrism）：以本文化标准去评判其他文化并视己方更优越；④ 公正世界现象（just-world phenomenon）：假设好人有好报、坏人有坏报，因而将贫困或受害者的遭遇归咎于其自身过错。"
      },
      {
        "title": "2. 信念固着与确认偏差的自我加固（Belief Perseverance & Confirmation Bias）",
        "detail": "一旦人们形成某个观念或第一印象，即使最初的依据被明确宣告为虚构数据，该观念仍会留存（belief perseverance）。这是因为大脑在形成信念时已经构建了支持性的因果解释网络，随后又通过确认偏差（confirmation bias）主动搜索、记忆符合原信念的信息而忽略反证。有效削弱信念固着的方法之一，是要求个体主动思考“相反观点为何也可能成立”（consider-the-opposite）。"
      },
      {
        "title": "3. 认知失调如何倒逼态度改变（Cognitive Dissonance Mechanism）",
        "detail": "当一个人的行为与其固有态度矛盾时（例如一向认为吸烟有害健康，却在聚会中抽烟；或觉得某实验很无聊，却只拿了 1 美元报酬就告诉下位同学实验很有趣），会产生紧张与心理不适（cognitive dissonance）。由于已经做出的行为难以撤销，且缺乏高额外部报酬作为借口，个体最省力的缓解路径就是修改原有态度（“其实这实验挺有意思的”或“偶尔抽一根能减压”），从而恢复认知一致。"
      }
    ],
    "diagram": {
      "type": "psych-attitudes-persuasion",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "态度形成、偏差防御与认知失调转变模型 · Attitude Bias & Dissonance Model",
      "axes": "左支：内隐态度与偏见升级路径（Stereotype → Prejudice → Discrimination） | 右支：信念固着 vs. 认知失调转变路径",
      "steps": [
        "1. 辨别表现层面：想法归类选 stereotype，负性评价选 prejudice，差别对待行动选 discrimination。",
        "2. 识别内隐偏差类型：偏袒自己人→in-group bias；觉得外人千篇一律→out-group homogeneity；拿己文化当标尺→ethnocentrism；责怪受害者→just-world。",
        "3. 判断态度变化方向：反证出现却不改口→belief perseverance；行为与态度冲突且低报酬→cognitive dissonance 驱动态度改变（外部说服策略如 ELM/登门坎效应归于 4.3）。"
      ],
      "caption": "2024 CED 考纲提示：Topic 4.2 聚焦内部态度机制（刻板印象、内隐态度、信念固着、认知失调），而 ELM 中心/外周说服路径与顺从技巧正式编入 Topic 4.3.A.3。"
    },
    "apply": "Distinguish cognition, affect, and behavior in bias scenarios, verify skew/central tendency in implicit-attitude datasets, and link cognitive dissonance to insufficient external justification.",
    "applySteps": [
      "步骤 1（ABC 三分法秒杀偏见题）：只问“信念/概括”选 Stereotype，问“厌恶/负性态度”选 Prejudice，问“拒绝录用/回避行为”选 Discrimination。",
      "步骤 2（核查失调关键条件）：判断认知失调时，找“行为与态度背道而驰”+“产生不适后调整态度以自圆其说”，特别注意“低报酬反而态度变化更大”。",
      "步骤 3（数据题 Skill 3.B 策略）：遇到内隐联结测验（IAT）反应时差值数据，先按从小到大排序求中位数（median）与极差（range），再看是否存在极端值把均值（mean）拉偏。",
      "步骤 4（EBQ 证据反驳法）：若题目声称“只要给大众看准确事实就能消除偏见”，可引用 belief perseverance 与 confirmation bias 的实验证据予以修正或反驳。"
    ]
  },
  "psychology:4.3": {
    "rule": "Social situations reshape individual conduct through normative approval, informational cues, persuasion pathways, authority directives, and crowd anonymity, while group cohesion can amplify existing stances or diffuse personal responsibility（社会情境通过规范认同、信息线索、说服路径、权威指令与匿名唤醒重塑行为；群体互动既可能极化立场，也会稀释个人责任）。",
    "formulas": [
      {
        "label": "ELM 说服双路径模型 · Elaboration Likelihood Model",
        "expr": "Central Route: High Motivation + Evidence -> Durable Change | Peripheral Route: Low Motivation + Halo/Cues -> Temporary Change",
        "latex": [
          "\\text{Central Route}:\\ \\text{High Elaboration} + \\text{Logic/Data} \\Longrightarrow \\text{Durable Attitude Change}",
          "\\text{Peripheral Route}:\\ \\text{Low Elaboration} + \\text{Halo/Celebrity Cues} \\Longrightarrow \\text{Fragile Shift}"
        ],
        "note": "2024 CED 特别点名：光环效应（halo effect，因某人外表迷人或单一优点就推论其全部特质/论点都可信）是外周说服路径的典型例子。"
      },
      {
        "label": "社会助长与群体责任稀释 · Arousal & Responsibility Dynamics",
        "expr": "Audience -> Higher Arousal -> Dominant Response (Simple ↑, Complex ↓) | Group Size ↑ -> Personal Accountability ↓ -> Social Loafing / Bystander Effect",
        "latex": [
          "\\text{Audience} \\longrightarrow \\text{Arousal}\\uparrow \\Longrightarrow \\text{Simple Task}\\uparrow,\\ \\text{Complex Task}\\downarrow",
          "\\text{Group Size}\\uparrow \\longrightarrow \\text{Diffusion of Responsibility}\\uparrow \\Longrightarrow \\text{Helping}\\downarrow \\text{ or } \\text{Effort}\\downarrow"
        ],
        "note": "社会助长对应优势反应（dominant response）；群体规模扩大导致责任扩散（diffusion of responsibility），在工作场景表现为社会懈怠，在急救场景表现为旁观者效应。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 说服与顺从策略：ELM、登门槛与留面子（Persuasion & Sequential Requests）",
        "detail": "当受众关注议题且有精力深思时，中心路径说服（central route，摆事实讲逻辑）最能带来持久态度转变；当受众分心或缺乏专业知识时，外周路径说服（peripheral route，依赖名人代言、外表吸引力或光环效应 halo effect）起主导作用。在行为顺从层面，登门槛效应（foot-in-the-door）先让对方答应小请求（如贴小标语），利用承诺一致性促使其接受大请求；留面子效应（door-in-the-face）先提苛刻要求遭拒，再退让为适中请求，借助社会互惠规范（social reciprocity norm）让对方不好意思再拒绝。"
      },
      {
        "title": "2. 从众、服从的强化条件与伦理红线（Conformity, Obedience & Ethics）",
        "detail": "经典从众研究（如线段判断范式）表明：群体一致同意、至少 3–4 人、需公开作答、任务模糊、文化偏向集体主义（collectivism）时，从众率最高；只要出现一位盟友打破一致，从众率骤降。权威服从研究（如电击指令范式）显示：权威就在身旁、背靠知名机构、受害者与施令者距离远、且无人带头反抗时，服从率最高。在 2024 CED 的 Skill 2.D 考法中，权威服从实验常被用于审视伦理违规——尤其是欺骗（deception）、未保护被试免受严重心理伤害（protection from harm）以及阻碍撤回权利（right to withdraw）。"
      },
      {
        "title": "3. 群体动力学、文化取向与亲社会行为（Group Dynamics, Culture & Prosocial Norms）",
        "detail": "在群体决策中，意见相近者讨论后观点更极端为群体极化（group polarization）；高度凝聚群体因追求表面和谐而排斥异见为群体思维（groupthink）；高估他人与自己看法一致为虚假共识效应（false consensus effect）；个体追逐私利损害集体利益为社会陷阱（social trap）。文化方面，个人主义（individualism）强调独立自我，集体主义（collectivism）强调群体和谐，多元文化主义（multiculturalism）主张共存尊重。助人行为既可能出于无私利他（altruism），也可能受互惠规范（reciprocity norm，投桃报李）与社会责任规范（social responsibility norm，帮扶弱者）驱动，但在人多目击时会因责任扩散引发旁观者效应（bystander effect）。"
      }
    ],
    "diagram": {
      "type": "psych-social-situations",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "社会影响、说服路径与群体效应全景图 · Social Influence & Group Dynamics Map",
      "axes": "社会压力类型（Norms / Persuasion / Obedience）× 群体行为结果（Polarization / Loafing / Helping）",
      "steps": [
        "1. 判别压力来源：同辈隐性规则→Conformity；权威明确命令→Obedience；逻辑 vs. 表面线索→ELM Central vs. Peripheral。",
        "2. 区分顺序请求：先小答应再变大→Foot-in-the-door；先大被拒再折中→Door-in-the-face。",
        "3. 秒辨群体概念：讨论后更极端→Group polarization；压制反对求和谐→Groupthink；匿名失控→Deindividuation；集体偷懒→Social loafing；他人在场熟练变好/生疏变差→Social facilitation。"
      ],
      "caption": "高频区分：群体极化是“原有立场变极端”，群体思维是“为保团结不敢提反对意见”；两者常同场出现但定义不同。"
    },
    "apply": "Match exact social-influence mechanisms to scenario triggers, audit obedience/conformity studies against APA ethics (Skill 2.D), and calculate mean/median effort drops in group-performance datasets (Skill 3.B).",
    "applySteps": [
      "步骤 1（精准拆解说服场景）：看受众是否仔细分析论据（central route）还是受明星/美貌光环打动（peripheral route / halo effect）；有两次请求则比较两次请求大小顺序。",
      "步骤 2（区分规范性与信息性从众）：问自己“主角是不是心里知道答案，只是怕丢脸被排斥？”（是→Normative）；“主角是不是不确定真相，以为别人更懂？”（是→Informational）。",
      "步骤 3（AAQ 伦理审查 Skill 2.D）：遇到模拟服从或欺骗实验，逐项核查五条 APA 伦理底线：知情同意（informed consent）、免受伤害（protection from harm）、随时退出权（right to withdraw）、保密（confidentiality）与事后说明（debriefing）。",
      "步骤 4（数据题量化群体效应）：在社会懈怠或旁观者效应表格中，计算单人 vs. 多人条件下的平均出力或助人比例差值，并用 diffusion of responsibility 解释机制。"
    ]
  },
  "psychology:4.4": {
    "rule": "Psychodynamic theory traces personality to unconscious ego defenses probed by projective tests, whereas humanistic theory centers on growth fueled by unconditional positive regard and the self-actualizing tendency（心理动力学以潜意识防御与投射测验为核心，人本主义则以无条件积极关注与自我实现倾向为核心）。",
    "formulas": [
      {
        "label": "心理动力学防御反应链 · Unconscious Anxiety Defense Chain",
        "expr": "Unconscious Threat -> Anxiety -> Ego Defense Mechanism (e.g., Projection / Sublimation) -> Reduced Conscious Distress",
        "latex": [
          "\\text{Unconscious Conflict} \\longrightarrow \\text{Ego Anxiety} \\longrightarrow \\text{Defense Mechanism}",
          "\\Longrightarrow \\text{Temporary Anxiety Relief (Distorts Reality)}"
        ],
        "note": "所有自我防御机制均为“无意识（unconscious）”运作；其中升华（sublimation）被视为最具建设性的成熟防御方式。"
      },
      {
        "label": "人本主义成长公式 · Humanistic Growth Model",
        "expr": "Unconditional Positive Regard + Congruence -> Self-Actualizing Tendency -> Healthy Personality",
        "latex": [
          "\\text{Unconditional Positive Regard} + \\text{Acceptance} \\Longrightarrow \\text{Self-Actualizing Tendency}"
        ],
        "note": "2024 CED 明确排除马斯洛需求层次（Maslow's hierarchy of needs）与弗洛伊德性心理阶段（psychosexual stages），考试请将火力全开放在上述机制上！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 精准辨析 2024 CED 必考的八大自我防御机制（The 8 Ego Defense Mechanisms）",
        "detail": "AP 选择题极爱通过生活故事考查 8 种防御机制的细微差异：① Denial（否认）：拒绝承认已发生的客观事实（如确诊重病后坚持认为化验单弄错）；② Repression（压抑）：把痛苦记忆彻底挤出意识之外（最基础的防御）；③ Regression（退行）：遇挫后退回幼年行为（如高中生落榜后抱毛绒玩具吮手指）；④ Rationalization（合理化）：编造合情合理的借口掩盖真实动机（“本来我也没打算去那所大学”）；⑤ Displacement（移置）：把怒气发泄到更安全的替罪羊身上（被老板骂后回家踢门或吼弟弟）；⑥ Projection（投射）：把自己的不良念头安在别人头上（自己嫉妒同事却坚称同事嫉妒自己）；⑦ Reaction formation（反向形成）：外在表现与内心冲动正好 180° 相反（深恨某人却对其过分殷勤）；⑧ Sublimation（升华）：把攻击/本能冲动转化为艺术、体育等社会赞许的成就（把满腔怒火投入拳击训练夺冠）。"
      },
      {
        "title": "2. 投射测验的原理与心理测量缺陷（Projective Tests & Psychometric Limits）",
        "detail": "心理动力学评估人格时，不用直白的自陈问卷，而是采用投射测验（projective tests，如罗夏墨迹测验 Rorschach 或主题统觉测验 TAT），向受测者呈现模糊无结构的墨迹或图画，假定他们会无意识地将潜意识冲突与愿望“投射”到解读故事中。然而从科学方法论（Skill 2.C）来看，投射测验因缺乏统一客观评分标准，常存在评分者间信度低（low inter-rater reliability，两位专家解读同一份报告结论迥异）以及预测效度不足（low validity）的问题。"
      },
      {
        "title": "3. 人本主义：从条件价值到无条件积极关注（Humanistic Growth & Self-Actualization）",
        "detail": "与心理动力学强调潜意识阴暗冲动不同，人本主义（以卡尔·罗杰斯为代表）相信人性本善且天生具有自我实现倾向（self-actualizing tendency）。当父母或咨询师提供无条件积极关注（unconditional positive regard）——即无论成绩高低、是否犯错都始终接纳并尊重个体本身——个体就能诚实面对真实自我，实现自我概念与真实体验的一致，充分发挥潜能；反之，苛刻的条件式关爱会阻碍成长。"
      }
    ],
    "diagram": {
      "type": "psych-psychodynamic-humanistic",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "心理动力学 vs. 人本主义人格理论对照图 · Psychodynamic vs. Humanistic Personality",
      "axes": "左栏：心理动力学（潜意识驱动 · 八大防御 · 投射测验） | 右栏：人本主义（成长驱动 · 无条件积极关注 · 自我实现）",
      "steps": [
        "1. 看驱动力假设：强调潜意识焦虑、防御扭曲→Psychodynamic；强调成长潜能、真诚接纳→Humanistic。",
        "2. 拆解防御机制动作：推给别人=Projection；反着表现=Reaction formation；迁怒替罪羊=Displacement；化作正能量成就=Sublimation；找借口=Rationalization；退回幼稚=Regression；不认现实=Denial；彻底忘掉=Repression。",
        "3. 评估测量工具（Skill 2.C）：模糊刺激探测潜意识=Projective test，必考其信度与效度缺陷。"
      ],
      "caption": "2024 CED 剔除提醒：性心理发展五阶段（oral/anal/phallic）与马斯洛需求金字塔（Maslow's hierarchy of needs）已正式移出 AP 考试范围！"
    },
    "apply": "Map every defense scenario to its exact unconscious transformation pattern, evaluate projective-test reliability using correlational evidence, and focus humanistic items strictly on unconditional positive regard and self-actualizing tendency.",
    "applySteps": [
      "步骤 1（八大防御速判口诀）：先问“能量去哪了？”——归到别人头上选 Projection，变成相反举动选 Reaction formation，转嫁安全对象选 Displacement，升格为积极贡献选 Sublimation。",
      "步骤 2（区分 Repression 与 Denial）：彻底想不起创伤事件是 Repression（藏进潜意识）；明明摆在眼前却矢口不认是 Denial（拒绝事实）。",
      "步骤 3（非实验评估 Skill 2.C）：遇到两位临床心理师对同一组墨迹测验打分相关性很低的数据表，立刻锁定 low inter-rater reliability（评分者信度低）与低效度。",
      "步骤 4（人本主义定位）：只要题干强调“不以成绩或服从为前提的接纳尊重”或“激发个体发挥全部潜能的内在成长动力”，直选 Unconditional positive regard 与 Self-actualizing tendency。"
    ]
  },
  "psychology:4.5": {
    "rule": "Social-cognitive theory emphasizes dynamic person-behavior-environment interaction via reciprocal determinism, whereas Big Five trait theory uses factor-analyzed inventories to map five enduring behavioral dimensions（社会认知理论通过交互决定论强调认知、行为与环境的动态互塑；大五特质理论则借助因素分析量表刻画五大跨情境稳定维度）。",
    "formulas": [
      {
        "label": "交互决定论三角互塑 · Reciprocal Determinism Triad",
        "expr": "Personal/Cognitive Factors <-> Behavior <-> Environment",
        "latex": [
          "\\text{Cognitive / Personal Factors} \\longleftrightarrow \\text{Behavior} \\longleftrightarrow \\text{Environment}"
        ],
        "note": "三者两两双向影响：例如高自我效能感（认知）促使学生选修高阶课程（行为），进而结识勤奋同学并获老师鼓励（环境），再反过来提升其自我效能感。"
      },
      {
        "label": "大五人格维度缩略 · Big Five (OCEAN) Continuum",
        "expr": "O (Openness) | C (Conscientiousness) | E (Extraversion) | A (Agreeableness) | ES (Emotional Stability <-> Neuroticism)",
        "latex": [
          "\\text{Big Five (OCEAN)} = \\{\\text{Openness},\\ \\text{Conscientiousness},\\ \\text{Extraversion},",
          "\\text{Agreeableness},\\ \\text{Emotional Stability (vs. Neuroticism)}\\}"
        ],
        "note": "特别注意 2024 CED 术语：第五维度官方写作 Emotional Stability（情绪稳定性），其高分端为冷静稳健，低分端即传统教材中的 Neuroticism（神经质/情绪不稳）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 社会认知理论：区分 Self-Concept、Self-Efficacy 与 Self-Esteem",
        "detail": "许多学生容易混淆这三个“Self-”术语，而 AP 考试极爱在选项中并列设障：① Self-concept（自我概念）是中性描述的“我是谁”（如“我是一名擅长数学、有点内向的辩手”）；② Self-esteem（自尊）是全局性的自我价值感（“我喜欢并认可自己”）；③ Self-efficacy（自我效能感）则是高度情境化、针对具体任务的胜任信心（“我相信自己能通过下周的 AP 微积分考试”，即使同时觉得自己不擅长篮球）。在交互决定论（reciprocal determinism）中，这三个自我变量不断与个体行为和外部社会环境双向反馈。"
      },
      {
        "title": "2. 因素分析如何从数千个形容词中提炼出大五人格（Factor Analysis → Big Five）",
        "detail": "特质心理学家让大量被试在人格自陈量表（personality inventory）上回答数百道题项，随后运行因素分析（factor analysis）——寻找彼此高度相关的题目簇。例如“准时交作业”“制定计划”“做事有条理”彼此强正相关，便聚类为尽责性（Conscientiousness）。跨文化重复验证最终收敛出五大独立连续维度：Openness（好奇、富有想象力 vs. 保守务实）、Conscientiousness（自律有条理 vs. 散漫冲动）、Extraversion（社交活跃寻刺激 vs. 安静内敛）、Agreeableness（信任合作有同理心 vs. 多疑好斗）、Emotional stability（镇定抗压 vs. 焦虑易怒）。"
      }
    ],
    "diagram": {
      "type": "psych-trait-social-cognitive",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "交互决定论与大五人格光谱图 · Reciprocal Determinism & Big Five Spectrum",
      "axes": "左区：认知-行为-环境双向三角（Social-Cognitive） | 右区：OCEAN 五维连续量尺（Trait Theory）",
      "steps": [
        "1. 遇到“个人信念 ↔ 行动选择 ↔ 环境反馈”双向循环，直选 Reciprocal determinism。",
        "2. 精准拆分三自概念：全局自我价值=Self-esteem；特定任务信心=Self-efficacy；自我身份全貌=Self-concept。",
        "3. 大五维度秒判：爱探索创意=Openness；自律靠谱=Conscientiousness；爱社交=Extraversion；温和善合作=Agreeableness；情绪稳/抗压=Emotional stability。"
      ],
      "caption": "统计素养提示（Skill 3.C）：人格特质研究绝大多数为相关或纵向设计，显著相关（p < 0.05）说明可预测关联，但绝不可声称“某特质单向导致了成绩”！"
    },
    "apply": "Differentiate task-specific self-efficacy from global self-esteem, map OCEAN behavioral clues accurately, and interpret p-values and correlation coefficients without making causal leaps (Skill 3.C).",
    "applySteps": [
      "步骤 1（抓交互循环）：如果题干描述性格/信念改变了所选环境，而新环境又反过来重塑性格与行为，必选 Reciprocal determinism。",
      "步骤 2（区分自我效能感与自尊）：看信心是“针对某一项具体技能/考试”（Self-efficacy）还是“对整个人生价值的总体肯定”（Self-esteem）。",
      "步骤 3（审读大五相关表 Skill 3.C）：先看 p 值是否小于 0.05（统计显著），再看 r 的正负方向与绝对值大小；剔除所有含 'causes' / 'proves causation' 的干扰项。",
      "步骤 4（识别研究设计 Skill 2.A）：长期追踪同一批人随年龄变化的大五得分属纵向研究（longitudinal non-experimental design），用于检验特质的跨时间稳定性。"
    ]
  },
  "psychology:4.6": {
    "rule": "Biological drives restore homeostasis while arousal, incentives, motivational conflicts, sensation seeking, and belongingness push behavior toward optimal stimulation, rewards, and social connection（生理驱力维持稳态，而最佳唤醒、内外诱因、选择冲突、感觉寻求与归属需求共同推动行为走向平衡、回报与联结）。",
    "formulas": [
      {
        "label": "驱力减低稳态链 · Drive-Reduction Homeostasis Loop",
        "expr": "Physiological Need -> Aroused Drive -> Goal-Directed Behavior -> Homeostasis Restored",
        "latex": [
          "\\text{Need (Deficit)} \\longrightarrow \\text{Drive (Tension)} \\longrightarrow \\text{Behavior} \\Longrightarrow \\text{Homeostasis}"
        ],
        "note": "驱力减低解释“缺水喝水、饿了吃饭”，但无法解释为何吃饱喝足后仍去蹦极或解数独——后者需用唤醒理论（arousal theory）与感觉寻求理论解释。"
      },
      {
        "label": "进食激素拮抗调控 · Hormonal Appetite Balance",
        "expr": "Ghrelin (Stomach) -> Hypothalamus -> Hunger ↑ | Leptin (Fat Cells) -> Hypothalamus -> Satiety ↑",
        "latex": [
          "\\text{Ghrelin}\\uparrow \\;\\longrightarrow\\; \\text{Hypothalamus} \\;\\Longrightarrow\\; \\text{Hunger}\\uparrow",
          "\\text{Leptin}\\uparrow \\;\\longrightarrow\\; \\text{Hypothalamus} \\;\\Longrightarrow\\; \\text{Satiety}\\uparrow"
        ],
        "note": "速记口诀：Ghrelin 像肚子咕噜叫（Growl → 饿了）；Leptin 提醒停嘴（Leave the plate → 饱了）。同时环境线索（气味、份量、社交聚餐）也强烈影响进食。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 耶基斯-多德森定律：任务难度决定最佳唤醒峰值（Yerkes-Dodson Law）",
        "detail": "唤醒理论（arousal theory）认为人并非总是追求“零紧张”，而是追求最佳唤醒水平（optimal arousal）。耶基斯-多德森定律指出表现与唤醒呈倒 U 形曲线，且峰值取决于任务难度：面对简单、高度熟练或体力爆发型任务（如百米冲刺、拧螺丝），较高唤醒度表现最佳；面对复杂、陌生或需精密判断的任务（如显微外科手术、解高难微积分），中低唤醒度表现最佳，过度焦虑会严重拖垮成绩。"
      },
      {
        "title": "2. 内在动机、外在诱因与勒温三大冲突（Self-Determination, Incentive & Lewin's Conflicts）",
        "detail": "自我决定理论（self-determination theory）区分内在动机（因兴趣与胜任感而做）与外在动机（为报酬、评分或免受惩罚而做），诱因理论（incentive theory）进一步强调外部奖赏对行为的拉动作用。研究发现，若对原本出于热爱的活动强加预期物质奖励，有时会削弱后续内在动机（过度理由效应）。在面对抉择时，勒温动机冲突理论描述了三种经典困境：双趋冲突（approach-approach，两个好 offer 选其一，最易解决）、双避冲突（avoidance-avoidance，两害相权，常诱发拖延逃避）与趋避冲突（approach-avoidance，同一目标既诱人又有风险，如梦校录取但学费昂贵）。"
      },
      {
        "title": "3. 感觉寻求四维度、进食调控与归属感（Sensation Seeking, Eating & Belongingness）",
        "detail": "感觉寻求理论（sensation-seeking theory）将个体对新奇高刺激的偏好拆解为四类：① 体验寻求（experience seeking，探索艺术、异域旅行与新观念）；② 刺激与冒险寻求（thrill/adventure seeking，跳伞、极限运动）；③ 去抑制（disinhibition，派对狂欢、寻求社会释放）；④ 厌倦易感性（boredom susceptibility，难以忍受单调重复）。在生理与社会动机层面，进食同时受下丘脑（hypothalamus）、饥饿素（ghrelin）、瘦素（leptin）及外部食物/社交线索调节；而归属感（belongingness）则驱使人类建立亲密联结，长期社会排斥会引发显著的身心痛苦。"
      }
    ],
    "diagram": {
      "type": "psych-motivation-arousal",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "唤醒倒 U 曲线与动机理论全景图 · Yerkes-Dodson & Motivation Framework",
      "axes": "横轴：生理唤醒水平（Arousal: Low → High） | 纵轴：任务表现水平（Performance: Low → High）",
      "steps": [
        "1. 读懂双倒 U 曲线：左移峰值=复杂/困难任务（需中低唤醒）；右移峰值=简单/熟练任务（耐受并受益于较高唤醒）。",
        "2. 判别冲突结构：2 个好选项=Approach-approach；2 个坏选项=Avoidance-avoidance；1 个选项兼具利弊=Approach-avoidance。",
        "3. 核查 CED 细节：动物有固定本能（instincts），人类没有；饥饿素促食、瘦素抑食，均经下丘脑整合。"
      ],
      "caption": "高频考法：图标题会给出一位新手与一位大师、或一项精密考试与一项常规跑步，要求用 Yerkes-Dodson 曲线判断各自最佳唤醒区间。"
    },
    "apply": "Match task complexity to the Yerkes-Dodson curve, audit motivation experiments for IV/DV/control groups (Skill 2.B), and distinguish approach-avoidance from two-option conflicts.",
    "applySteps": [
      "步骤 1（读图定唤醒）：先看任务是“复杂/生疏”还是“简单/熟练”，再看曲线峰值位置——复杂任务高唤醒会崩盘，简单任务低唤醒会懈怠。",
      "步骤 2（动机理论归类）：求生理稳态→Drive-reduction；求外部奖励→Incentive/Extrinsic；出于热爱→Intrinsic (Self-determination)；求新奇刺激→Sensation-seeking。",
      "步骤 3（冲突数量法秒判勒温理论）：题干只有“一个选择”但同时有优缺点→必选 Approach-avoidance；有“两个好选择”→Approach-approach；有“两个坏选择”→Avoidance-avoidance。",
      "步骤 4（AAQ 实验拆解 Skill 2.B）：在内外部动机实验题中，快速定位自变量（奖励类型）、因变量（后续自由选择投入时间）以及对照组（无奖励基线）。"
    ]
  },
  "psychology:4.7": {
    "rule": "Emotion theories differ in whether physiological arousal precedes, parallels, or requires cognitive labeling to produce feeling, while positive emotions broaden thought and cultural display rules govern outward expression（情绪理论核心分歧在于生理唤醒与认知评估是先后、同步还是贴标关系；积极情绪拓宽认知资源，文化表达规则塑造外显表情）。",
    "formulas": [
      {
        "label": "三类情绪产生时序模型 · Emotion Sequence Models (No Theorist Names Required)",
        "expr": "Model 1: Stimulus -> Arousal -> Emotion | Model 2: Stimulus -> Arousal + Emotion (Simultaneous) | Model 3: Stimulus -> Arousal + Cognitive Label -> Emotion",
        "latex": [
          "\\text{Sequential}:\\ \\text{Stimulus} \\to \\text{Physiological Arousal} \\to \\text{Emotion}",
          "\\text{Cognitive Label}:\\ \\text{Stimulus} \\to \\text{Arousal} + \\text{Cognitive Appraisal} \\Longrightarrow \\text{Emotion}"
        ],
        "note": "2024 CED 官方排除声明：特定情绪理论名称（James-Lange / Cannon-Bard / Schachter-Singer）不在 AP 考纲范围内，考试直接考查上述生理与认知的机制差异！"
      },
      {
        "label": "拓宽建构对比 · Broaden-and-Build Polarity",
        "expr": "Positive Emotion -> Broadened Awareness + Novel Actions | Negative Emotion -> Narrowed Focus + Threat Action",
        "latex": [
          "\\text{Positive Affect} \\Longrightarrow \\text{Broadened Attention} + \\text{Cognitive/Social Resources}",
          "\\text{Negative Affect} \\Longrightarrow \\text{Narrowed Threat-Focused Attention}"
        ],
        "note": "积极情绪并非仅仅让人“开心”，而是通过拓宽思维广度（broaden）帮助个体长期积累社交、认知与心理韧性资源（build）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 生理唤醒与认知评估之争及面部反馈假说的混合证据（Emotion Models & Facial Feedback）",
        "detail": "早期情绪理论围绕“先心跳还是先害怕”分化出三条主线：① 先后论主张刺激先引发身体反应（心率飙升、肌肉紧绷），大脑觉察这些生理变化后才体验到情绪；② 同步论主张丘脑等脑区同时触发身体唤醒与主观情绪；③ 认知标签论主张相同的生理唤醒（如肾上腺素飙升）本身含义模糊，必须结合情境认知贴标（cognitive label，例如“这是惊喜”还是“这是威胁”）才形成特定情绪。面部反馈假说（facial-feedback hypothesis，如咬笔微笑提升愉悦感）曾支持“生理先于认知”，但大规模跨实验室重复研究发现了混合证据（mixed results），效应量微弱且高度依赖情境意识，这是 AP Skill 4.B 循证推理的明星案例。"
      },
      {
        "title": "2. 拓宽建构理论：积极与消极情绪的认知带宽差异（Broaden-and-Build Theory）",
        "detail": "芭芭拉·弗雷德里克森提出的拓宽建构理论指出，恐惧、愤怒等消极情绪具有进化上的紧急防御价值，因此会迅速收窄注意力与行动选项（narrow thinking and action，如立刻逃跑或反击）；相反，喜悦、敬畏、满足等积极情绪能打开认知视野（broaden awareness），促使人们尝试新思路、建立人脉并学习新技能，进而日积月累建构（build）抗逆力与持久的心理资源。"
      },
      {
        "title": "3. 基本表情的普遍性与文化表达规则/诱发源（Universality, Display Rules & Elicitors）",
        "detail": "跨文化研究表明，快乐、悲伤、愤怒、恐惧、厌恶、惊讶等基本情绪面部模式在全球不同文化乃至先天失明儿童中具有较高一致性（universality）。但情绪的“诱发源（elicitors，什么事会让人觉得丢脸或愤怒）”与“表达规则（display rules，在长辈或公众面前能否哭泣或发怒）”深受文化、性别、年龄与社会经济阶层塑造。例如在集体主义文化或权威在场时，人们更倾向用礼貌微笑掩饰负面情绪以维护群体和谐。"
      }
    ],
    "diagram": {
      "type": "psych-emotion-theories",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "情绪机制、拓宽建构与文化规则模型 · Emotion Mechanisms & Display Rules",
      "axes": "上层：生理唤醒与认知评估三条时序路径 | 下层：拓宽建构效应 & 普遍表情 × 文化表达规则",
      "steps": [
        "1. 拆解情绪发生顺序：只写“身体先变化再产生情绪”→生理先行；写“身体反应与主观感受同时发生”→同步论；写“必须结合情境给唤醒贴标签”→认知标签论。",
        "2. 紧盯重复研究证据：面部反馈假说并非铁律，CED 明确标注 research has produced mixed results。",
        "3. 区分普遍性与规则：独自看片表情相同→Universal expression；有权威/他人在场时掩饰表情→Cultural display rules。"
      ],
      "caption": "2024 CED 剔除提醒：不必死背 James-Lange、Cannon-Bard、Schachter-Singer 人名标签，重点理解三种“生理 vs. 认知”的作用机制！"
    },
    "apply": "Focus on physiological-vs-cognitive timing rather than legacy theorist names, weigh replication data when evaluating the facial-feedback hypothesis (Skill 4.B), and separate universal expressions from cultural display rules.",
    "applySteps": [
      "步骤 1（抓时序关键词）：看到 'precedes' / 'after noticing physiological arousal' 选生理先行模型；看到 'simultaneously' 选同步模型；看到 'interpret the context / cognitive label' 选认知标签模型。",
      "步骤 2（审读面部反馈证据 Skill 4.B）：若题干给出原研究与大规模重复研究的分歧表，选出“结果存在分歧（mixed results）/效应不可过度夸大”的谨慎科学结论。",
      "步骤 3（锁定拓宽建构信号）：题干出现“看喜剧后想出更多创意解法（broaden）”对比“焦虑后只盯着单一办法（narrow）”，直选 Broaden-and-build theory。",
      "步骤 4（辨析诱发源与表达规则）：问“为什么同一件事让 A 文化开心却让 B 文化尴尬”→Elicitors；问“为什么同样感到厌恶却有人笑着遮掩”→Display rules。"
    ]
  },
  "psychology:5.1": {
    "rule": "Chronic distress and ACEs erode health by driving the body through GAS alarm and resistance into resource-depleted exhaustion, where illness peaks unless buffered by adaptive coping or social support（长期消极压力与童年逆境会推动身体走完 GAS 警觉期与抵抗期并跌入衰竭期致免疫崩溃；合理匹配问题/情绪应对与社会联结是护盾）。",
    "formulas": [
      {
        "label": "GAS 三阶段压力生理模型 · General Adaptation Syndrome Trajectory",
        "expr": "Phase 1: Alarm (Fight-Flight-Freeze) -> Phase 2: Resistance (High Cortisol Coping) -> Phase 3: Exhaustion (Resource Depletion -> Illness Risk Max)",
        "latex": [
          "\\text{1. Alarm (Sympathetic)} \\longrightarrow \\text{2. Resistance (Sustained Coping)}",
          "\\longrightarrow \\text{3. Exhaustion} \\Longrightarrow \\text{Illness Susceptibility}\\uparrow"
        ],
        "note": "高频考点：感冒、感染或心身崩溃往往发生在“连续高压冲刺刚刚结束或彻底透支”的衰竭期（Exhaustion phase），因为资源耗尽叠加免疫抑制！"
      },
      {
        "label": "应对策略匹配原则 · Coping Fit Rule",
        "expr": "Controllable Stressor -> Problem-Focused Coping | Uncontrollable Stressor -> Emotion-Focused Coping",
        "latex": [
          "\\text{Controllable Stressor} \\Longrightarrow \\text{Problem-Focused Coping}",
          "\\text{Uncontrollable Stressor} \\Longrightarrow \\text{Emotion-Focused Coping}"
        ],
        "note": "并非问题导向就一定优于情绪导向：面对亲人离世或不可逆天气延误，情绪导向应对（接纳、倾诉、正念）更符合心理适应需求。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 一般适应综合征（GAS）三阶段与压力致病通路",
        "detail": "面对压力源时，身体按固定三步响应（GAS）：① 警觉期（Alarm reaction）：交感神经系统迅速拉响警报，释放肾上腺素触发战-逃-僵（fight-flight-freeze）反应，心率与血压飙升以动员能量；② 抵抗期（Resistance phase）：若压力持续，身体维持高皮质醇与高警觉状态顽强对抗，表面看似扛住了压力，但体内能量储备持续消耗；③ 衰竭期（Exhaustion phase）：当压力拖延过久耗尽生理资源（或长期紧绷突然松懈），副交感过度补偿叠加免疫抑制（immune suppression），高血压（hypertension）、偏头痛与病毒感染的风险飙升至最高点。"
      },
      {
        "title": "2. 压力源分类：Eustress、Distress、日常琐事与 ACEs",
        "detail": "并非所有压力皆有害：被评估为可激发潜能的挑战（如筹备期待已久的演出或适度备赛）属于积极压力（eustress）；被评估为超出负荷的威胁则构成消极压力（distress）。除了重大创伤事件，频繁累加的日常琐事（daily hassles，如天天堵车、丢钥匙、设备故障）同样能显著推高慢性血压与抑郁风险。更具终身影响的是童年逆境经历（Adverse Childhood Experiences, ACEs，如虐待、忽视、家庭暴力或照料者成瘾），高 ACE 分数通过慢性应激轴失调，在数十年后依然大幅提高心血管疾病、免疫失调与心理障碍发病率。"
      },
      {
        "title": "3. 照料联结理论与双轨应对（Tend-and-Befriend & Coping）",
        "detail": "早期压力研究多以雄性样本为主，因此聚焦“战或逃”。谢莉·泰勒提出的照料与联结理论（tend-and-befriend theory）指出，在催产素（oxytocin）与社会规范共同作用下，部分个体（在研究中主要见于女性）面对压力时更倾向照料自己与弱小（tending）并主动结盟寻求社会支持（befriending）。在认知行为应对层面，个体可选择改变压力源本身（问题导向应对，如找导师补课、重排预算）或安抚情绪痛苦（情绪导向应对，如深呼吸、写情绪日记或找挚友倾诉）。"
      }
    ],
    "diagram": {
      "type": "psych-stress-gas",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "一般适应综合征（GAS）抗压曲线与应对策略图 · GAS Curve & Stress Coping",
      "axes": "横轴：持续受压时间（Time under Stress） | 纵轴：生理抗压水平（Level of Resistance）",
      "steps": [
        "1. 识别 GAS 三段波形：初期短促骤降再拉升=Alarm（交感战-逃-僵）；高位平台苦撑=Resistance；断崖跌破基线=Exhaustion（免疫崩盘、最易生病）。",
        "2. 区分压力源性质：激励成长=Eustress；消耗击垮=Distress；高频小摩擦累积=Daily hassles；早年创伤遗留终身风险=ACEs。",
        "3. 匹配应对方式：直接改问题=Problem-focused；调节内心情绪=Emotion-focused；照料他人+寻求陪伴支持=Tend-and-befriend。"
      ],
      "caption": "考试陷阱提示：ACEs 与慢性压力通过免疫抑制（immune suppression）间接提高感染风险——压力本身不是病毒，而是削弱了免疫防线！"
    },
    "apply": "Trace physiological timelines along the three GAS phases, compute mean/median/range cleanly in ACEs/hypertension datasets (Skill 3.B), and pair stressors with problem-focused, emotion-focused, or tend-and-befriend strategies.",
    "applySteps": [
      "步骤 1（时间轴定 GAS 阶段）：刚遇突发惊吓/心跳飙升→Alarm；连续熬夜数周咬牙坚持→Resistance；任务刚结束或长期透支后发高烧/感染→Exhaustion。",
      "步骤 2（区分两种应对策略）：动作针对“解决事情本身”（列计划、改方案、求助专家修车）→Problem-focused；动作针对“安抚自己心情”（冥想、倾诉、幽默自嘲）→Emotion-focused。",
      "步骤 3（数据题 Skill 3.B）：遇到高/低 ACE 分组血压表，先逐组算均值（mean）、中位数（median）和极差（range），确认差值符号与健康心理学结论一致。",
      "步骤 4（文化与性别语境 Skill 1.B）：题目涉及女性在危机中优先安抚子女并联系社区互助网时，立即锁定 Tend-and-befriend theory。"
    ]
  },
  "psychology:5.2": {
    "rule": "Positive psychology complements clinical psychology by targeting what builds flourishing—showing that gratitude, daily use of signature strengths across six virtues, and posttraumatic growth actively elevate subjective well-being（积极心理学弥补了仅关注病症的局限，证实感恩表达、践行六大美德标志性优势与创伤后成长能有效提升主观幸福感与韧性）。",
    "formulas": [
      {
        "label": "积极心理幸福感驱动模型 · Positive Subjective Experiences Model",
        "expr": "Gratitude + Exercising Signature Strengths (6 Virtues) + Resilience -> Higher Subjective Well-Being",
        "latex": [
          "\\text{Gratitude} + \\text{Signature Strengths (6 Virtues)} \\Longrightarrow \\text{Subjective Well-Being}\\uparrow"
        ],
        "note": "六大美德（6 virtues）必背清单：Wisdom（智慧）、Courage（勇气）、Humanity（仁爱）、Justice（正义）、Temperance（节制）、Transcendence（超越）。"
      },
      {
        "label": "创伤后成长路径 · Posttraumatic Growth Pathway",
        "expr": "Severe Trauma/Adversity -> Cognitive Processing & Social Support -> Posttraumatic Growth (Not Denial of Distress)",
        "latex": [
          "\\text{Trauma / Crisis} + \\text{Meaning-Making} \\Longrightarrow \\text{Posttraumatic Growth (PTG)}"
        ],
        "note": "关键区分：PTG 不意味着“创伤是好事”或“没有痛苦”，而是指痛苦与积极成长可以并存，个体在经历危机后重建出更深的人生意义与心理力量。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 感恩干预如何提升主观幸福感（Gratitude & Subjective Well-Being）",
        "detail": "大量随机对照干预（例如每周撰写“感恩日记”或亲自朗读“感恩信”）表明，主动觉察并表达感恩（expressing gratitude）能够将注意力从匮乏与威胁转向积极资源，减少社会比较焦虑，强化亲密人际联结，进而显著提升主观幸福感（subjective well-being）和睡眠质量，降低抑郁情绪。"
      },
      {
        "title": "2. 六大美德体系与践行标志性优势（Signature Strengths & 6 Virtues）",
        "detail": "塞利格曼与彼得森通过跨文化文献分析，构建了以六大美德为核心的品格优势分类（VIA Classification）：① Wisdom（智慧：好奇心、爱学习、创造力）；② Courage（勇气：勇敢、坚毅、真诚）；③ Humanity（仁爱：爱、善良、社交智慧）；④ Justice（正义：团队精神、公平、领导力）；⑤ Temperance（节制：宽恕、谦逊、审慎、自律）；⑥ Transcendence（超越：敬畏美、感恩、希望、幽默、灵性）。当个体识别并在工作/生活中以新方式日常践行自己的标志性优势（signature strengths）时，幸福感与投入感持续攀升。"
      },
      {
        "title": "3. 创伤后成长（PTG）与心理韧性（Resilience）的本质区别",
        "detail": "面对重大灾变、重病或丧亲，不同个体轨迹各异：一部分人可能发展为创伤后应激障碍（PTSD，见 5.4）；一部分人表现出心理韧性（resilience，迅速恢复至创伤前的基线功能水平）；还有一部分人在经历真实痛苦与深层意义重构后，不仅恢复了功能，更在人际关系、生命珍惜度、个人力量感与人生优先级上实现了超越创伤前水平的飞跃——即创伤后成长（posttraumatic growth, PTG）。"
      }
    ],
    "diagram": {
      "type": "psych-positive-psychology",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "积极心理学三大支柱与六大美德罗盘 · Positive Psychology & 6 Virtues",
      "axes": "核心目标：主观幸福感与心理韧性 ← 三大引擎：感恩 · 六大美德优势 · 创伤后成长",
      "steps": [
        "1. 辨析学科定位：研究“如何预防/治疗心理障碍”偏传统临床；研究“如何提升幸福、美德、韧性与繁荣”属 Positive psychology。",
        "2. 核对六大美德清单：Wisdom / Courage / Humanity / Justice / Temperance / Transcendence（缺一不可，选择题常混入干扰词）。",
        "3. 区分 Resilience 与 Posttraumatic growth：反弹回原先基线=Resilience；经历创伤挣扎后比灾前更成熟、更有意义感=Posttraumatic growth。"
      ],
      "caption": "方法论提示（Skill 2.C）：许多积极心理学研究采用问卷相关设计（如优势使用频率与幸福感的相关），切记不能仅凭相关断言单向因果，除非采用了随机对照实验（如感恩信实验）！"
    },
    "apply": "Identify positive-psychology pillars cleanly, distinguish experimental gratitude trials from correlational strength surveys (Skill 2.C), and frame nuanced defensible claims about posttraumatic growth (Skill 4.A).",
    "applySteps": [
      "步骤 1（抓取积极体验信号）：写感谢信/记录每日好事→Gratitude；发挥个人天赋美德（如善意、自律、智慧）→Signature strengths；重创后重塑人生意义与亲密关系→Posttraumatic growth。",
      "步骤 2（严防“毒性积极”误区）：遇到创伤后成长（PTG）主张题，排除声称“创伤毫无痛苦”或“所有创伤幸存者必然成长”的极端选项，选择严谨、有科学分寸的主张（Skill 4.A）。",
      "步骤 3（非实验研究审计 Skill 2.C）：遇到问卷调查“践行标志性优势越高、幸福感越高（r = +0.51）”的题干，立刻识别其局限：无法确立因果（可能是本来就快乐的人更愿意发挥优势，或存在社会支持等第三变量）。",
      "步骤 4（跨单元串联 EBQ 得分点）：在写 EBQ 时，可将 5.2 的感恩/积极情绪与 4.7 的 Broaden-and-build theory 以及 5.1 的压力缓冲机制有机串联，拿满循证分析分。"
    ]
  },
  "psychology:5.3": {
    "rule": "Valid diagnosis weighs dysfunction, distress, and cultural norms using DSM/ICD standards while guarding against stigma, and modern etiology relies on biopsychosocial and diathesis-stress interactions rather than single-cause views（科学诊断需在文化语境下综合评估功能受损、痛苦与规范偏离并严防污名偏见；现代病因学以生物-心理-社会与素质-压力交互模型为核心）。",
    "formulas": [
      {
        "label": "素质-压力交互公式 · Diathesis-Stress Interaction",
        "expr": "Genetic/Biological Vulnerability (Diathesis) x Environmental Stressors (Stress) -> Elevated Disorder Onset",
        "latex": [
          "\\text{Genetic Vulnerability (Diathesis)} \\times \\text{Life Stressors (Stress)} \\Longrightarrow \\text{Disorder Risk}\\uparrow\\uparrow"
        ],
        "note": "经典比喻：“基因装填子弹，环境扣动扳机”。高易感基因在低压力下未必发病，低易感者在高压下发病率也较低，二者叠加时发病率呈非线性激增！"
      },
      {
        "label": "生物-心理-社会三环模型 · Biopsychosocial Triad",
        "expr": "Biological (Genes / Neurotransmitters) + Psychological (Thoughts / Learning) + Sociocultural (Norms / Support) -> Mental Health Outcome",
        "latex": [
          "\\text{Biological} + \\text{Psychological} + \\text{Sociocultural} \\Longrightarrow \\text{Comprehensive Etiology}"
        ],
        "note": "对照 2024 CED 5.3.B 七大单一视角：Biological（生理/基因）、Behavioral（习得联结）、Cognitive（不良信念）、Psychodynamic（童年潜意识）、Humanistic（缺支持/潜能受阻）、Evolutionary（降低生存适应）、Sociocultural（社会文化失调）。"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 三大界定标准与诊断分类的双刃剑（Dysfunction, Distress, Deviation & Stigma）",
        "detail": "单靠“与众不同（偏离社会规范）”绝不足以诊断为心理障碍！临床工作者必须同时考察功能受损程度（level of dysfunction，能否正常学习、工作、社交）与主观痛苦体验（perception of distress），并把行为放回个体所属的文化规范中审视。规范使用 DSM（APA 发布，现行 DSM-5-TR）与 ICD（WHO 发布）具有积极面——促进专业沟通、匹配循证治疗与医保报销、验证患者经历；但也伴随消极风险——一旦标签化处理不当，可能引发污名化（stigma）、雇佣歧视、自我实现预言，以及因种族主义、性别歧视、年龄歧视或忽视文化差异造成的系统性偏见（CED 5.3.A.2）。"
      },
      {
        "title": "2. 七大心理学视角与折中取向（Eclectic Approach & 7 Perspectives）",
        "detail": "2024 CED 5.3.B 明确列出了七种解释心理障碍成因的视角：① 生物视角（physiological/genetic issues，如神经递质失衡、脑结构差异）；② 行为视角（maladaptive learned associations，如经典/操作性条件反射习得的恐惧）；③ 认知视角（maladaptive thoughts/beliefs/attitudes，如灾难化思维）；④ 心理动力学视角（unconscious childhood thoughts and experiences）；⑤ 人本主义视角（lack of social support & blocked personal potential）；⑥ 进化视角（behaviors reducing likelihood of survival）；⑦ 社会文化视角（maladaptive social and cultural dynamics）。现代绝大多数临床心理师采用折中取向（eclectic approach），结合多种视角全面评估与干预。"
      },
      {
        "title": "3. 两大交互模型：Biopsychosocial vs. Diathesis-Stress",
        "detail": "生物-心理-社会模型（biopsychosocial model）从宏观三维度整合所有影响因素（生理基因 + 认知情绪习得 + 家庭文化经济）；素质-压力模型（diathesis-stress model）则进一步揭示了基因与环境的乘数交互机制——先天遗传或生理脆弱性（diathesis）本身只是潜伏风险，唯有遭遇童年逆境、长期贫困、重大创伤等压力源（stress）的触发，心理障碍的发病率才会急剧攀升。"
      }
    ],
    "diagram": {
      "type": "psych-biopsychosocial-dsm",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "心理障碍界定、DSM/ICD 分类与交互病因模型 · Biopsychosocial & Diathesis-Stress Model",
      "axes": "上层：界定三标准（Dysfunction / Distress / Cultural Norm）→ DSM & ICD | 下层：生物-心理-社会三环 & 素质×压力矩阵",
      "steps": [
        "1. 审查是否构成障碍：仅偏离西方/主流规范但无痛苦、无功能受损且符合本文化习俗 → 不是心理障碍！",
        "2. 精准匹配单一视角：习得联结=Behavioral；歪曲念头=Cognitive；童年潜意识=Psychodynamic；缺支持阻潜能=Humanistic；降生存率=Evolutionary；基因递质=Biological；社会关系文化=Sociocultural。",
        "3. 识别交互模型：三维度并列整合=Biopsychosocial；明确对比“基因高/低风险 × 压力高/低水平”发病率飙升=Diathesis-stress。"
      ],
      "caption": "高频考法（Skill 4.B）：看到 2×2 发病率表（高基因风险+高压力组合发病率远超另外三组之和），秒选 Diathesis-stress model！"
    },
    "apply": "Evaluate cultural context before applying diagnostic criteria, distinguish biopsychosocial integration from diathesis-stress interaction data (Skill 4.B), and critique stigma/bias in diagnostic scenarios (Skill 2.D).",
    "applySteps": [
      "步骤 1（文化校验三步法）：读病例题先查三要素——有无功能受损（dysfunction）？有无痛苦（distress）？在其本土文化中是否属正常仪式或规范？",
      "步骤 2（区分 DSM 与 ICD）：APA 美国精神医学学会→DSM；WHO 世界卫生组织→ICD；二者均需专业临床培训并随新研究定期修订。",
      "步骤 3（循证辨析交互模型 Skill 4.B）：数据若突出“基因脆弱性只有在高压力下才大幅诱发障碍”，锁定 Diathesis-stress model；若综合列出基因、负性思维与家庭贫困三类并行成因，锁定 Biopsychosocial model。",
      "步骤 4（伦理与去污名审查 Skill 2.D）：遇到无资质人员随意贴标签、忽视性别/种族/文化背景导致过度诊断的情境，指出其违反专业胜任力与文化谦逊原则，且可能造成污名与歧视伤害。"
    ]
  },
  "psychology:5.4": {
    "rule": "Accurate clinical categorization hinges on hallmark symptom profiles—separating positive vs. negative psychosis, mania vs. hypomania, intrusive OCD vs. ego-syntonic OCPD, and culture-bound anxiety expressions（精准鉴别临床类别须抓核心症状指纹：区分精神分裂阳性与阴性症状、躁狂与轻躁狂、强迫症与强迫型人格障碍以及文化特定焦虑表达）。",
    "formulas": [
      {
        "label": "精神分裂症阳性 vs. 阴性症状 · Schizophrenia Symptom Polarity",
        "expr": "Positive Symptoms (Added Excesses: Hallucinations, Delusions, Disorganized Speech) | Negative Symptoms (Absent Deficits: Flat Affect, Avolition)",
        "latex": [
          "\\text{Positive Symptoms (+ Added)}: \\text{Delusions, Hallucinations, Disorganization}",
          "\\text{Negative Symptoms (- Absent)}: \\text{Flat Affect, Avolition / Withdrawal}"
        ],
        "note": "绝对高频陷阱：“Positive”不是“好的”，而是“多出来的异常表现”（如幻听、妄想）；“Negative”不是“坏的”，而是“正常功能的缺失”（如情感平淡、意志缺乏）。"
      },
      {
        "label": "人格障碍三簇速记矩阵 · Personality Disorder Clusters A–B–C",
        "expr": "Cluster A (Odd/Eccentric) | Cluster B (Dramatic/Emotional/Erratic) | Cluster C (Anxious/Fearful)",
        "latex": [
          "\\text{Cluster A (Odd/Eccentric)}: \\text{Paranoid, Schizoid, Schizotypal}",
          "\\text{Cluster B (Dramatic/Erratic)}: \\text{Antisocial, Borderline, Histrionic, Narcissistic}",
          "\\text{C (Anxious)}: \\text{Avoidant, Dependent, Obsessive-Compulsive PD (OCPD)}"
        ],
        "note": "速记口诀“A 怪、B 飙、C 怕”：特别注意 Cluster C 的 OCPD（完美主义、固执控秩序、自认为没错）与 OCD（痛苦的侵入念头+仪式动作）完全不同！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 精神分裂症谱系与心境障碍的精准边界（Schizophrenia, Depressive & Bipolar）",
        "detail": "精神分裂症谱系障碍（5.4.B）涵盖五大症状域：妄想（delusions，错误坚信如被害妄想）、幻觉（hallucinations，无外界刺激的知觉如幻听）、言语紊乱（disorganized speech）、动作异常或木僵（disorganized/catatonic motor behavior）及阴性症状（negative symptoms，如情感平淡、言语贫乏、意志减退）；生物学上以多巴胺假说（dopamine hypothesis，多巴胺通路活动亢进，尤其关联阳性症状）、脑室扩大与产前感染/遗传因素解释。心境障碍需精准区分：重性抑郁障碍（MDD）为短期但严重的抑郁发作，持续性抑郁障碍（PDD）为持续两年以上的慢性较轻抑郁；双相 I 型（Bipolar I）必须出现至少一次严重影响功能甚至需住院的完全躁狂发作（mania），而双相 II 型（Bipolar II）表现为较轻的轻躁狂（hypomania）与重性抑郁发作交替。"
      },
      {
        "title": "2. 焦虑障碍、文化特定综合征、OCD 与 PTSD（Anxiety, Culture-Bound, OCD & PTSD）",
        "detail": "焦虑障碍（5.4.E）包含特定恐惧症（specific phobia）、广场恐惧症（agoraphobia，害怕身处难以逃离或求助的场所）、惊恐障碍（panic disorder，反复突发濒死感惊恐发作）、社交焦虑障碍（害怕被他人审视评判）及广泛性焦虑障碍（GAD，持续数月对多领域莫名担忧）。2024 CED 特意纳入两种文化特定综合征：① *ataque de nervios*（拉美/加勒比或伊比利亚文化中由家庭压力诱发的强烈情绪爆发、失控感、尖叫颤抖或解离）；② *taijin kyofusho*（日本文化中极度害怕自己的外貌、脸红、眼神或体味冒犯、令他人不适）。此外，OCD 的核心是侵入性焦虑念头（obsessions）+ 缓解焦虑的重复仪式（compulsions），而 PTSD 明确由真实创伤事件诱发，表现为闪回噩梦、刻意回避、高警觉与负性认知情绪。"
      },
      {
        "title": "3. 神经发育、解离、进食与三大簇人格障碍（Neurodevelopmental, Dissociative, Eating & Personality）",
        "detail": "神经发育障碍（ADHD、ASD）起病于早年发育期，病因涉基因、神经生理与环境。解离障碍包括创伤后丧失重要个人记忆的解离性遗忘（dissociative amnesia）与呈现两个及以上独立身份状态的解离性身份障碍（DID，切勿与精神分裂症混淆！）。进食障碍中，神经性厌食症（anorexia nervosa）以显著低体重和扭曲体像为核心，神经性贪食症（bulimia nervosa）以反复暴食+代偿行为（催吐、泻药、过度运动）为核心且体重常属正常或偏高。人格障碍（5.4.J）则是从青春期/成年前期即开始、跨情境持久僵化的模式，按“A 簇古怪、B 簇戏剧冲动（如反社会型漠视他人权利、边缘型极度怕被抛弃与情绪剧烈波动）、C 簇焦虑恐惧（如回避型、依赖型、强迫型人格障碍 OCPD）”归类。"
      }
    ],
    "diagram": {
      "type": "psych-disorder-categories",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "2024 CED 十大心理障碍鉴别总图 · AP Disorder Categories Decision Matrix",
      "axes": "核心主诉维度（思维知觉 / 心境波动 / 焦虑创伤 / 发育进食人格）× 关键鉴别指纹",
      "steps": [
        "1. 先抓核心主诉：幻觉妄想脱离现实→Schizophrenia；情绪两极狂飙低落→Bipolar I/II；侵入念头+仪式→OCD；创伤后闪回回避→PTSD。",
        "2. 核对文化与细节指纹：怕自己冒犯别人（日本）→taijin kyofusho；家庭冲突突发情绪崩溃（拉美/加勒比）→ataque de nervios；显著低体重→Anorexia；暴食+催吐→Bulimia。",
        "3. 严分四大易混对：Schizophrenia ≠ DID；OCD ≠ OCPD；Bipolar I (Mania) ≠ Bipolar II (Hypomania)；Borderline PD (怕被抛弃/自伤) ≠ Antisocial PD (漠视他人权利/无愧疚)。"
      ],
      "caption": "2024 CED 范围声明：AP 考试聚焦 Topic 5.4 列出的十类代表性障碍，熟练掌握每类的核心鉴别症状与生物-心理-社会成因即可通杀临床题！"
    },
    "apply": "Anchor every clinical vignette to hallmark DSM symptoms, map multi-client tables systematically (Skill 3.A), and frame evidence-based differential claims separating similar diagnoses (Skill 4.A).",
    "applySteps": [
      "步骤 1（症状指纹速配）：先圈出最排他的决定性线索——如“听见不存在的声音”（幻觉→精神分裂）、“两周几乎不睡且疯狂挥霍”（躁狂→双相 I 型）、“害怕脸红冒犯他人”（taijin kyofusho）。",
      "步骤 2（攻克阳性/阴性症状陷阱）：读到精神分裂题先在草稿纸标上“+ 多出来的异常 = Positive，- 少了的正常功能 = Negative”，绝不被字面褒贬误导。",
      "步骤 3（审读多病例对比表 Skill 3.A）：用排除法逐行核对患者核心症状，确认每一行匹配无误后再选最终组合。",
      "步骤 4（鉴别诊断主张 Skill 4.A）：当题目对比两种易混障碍（如 OCD vs. OCPD 或 DID vs. Schizophrenia），紧扣“持续僵化人格特质 vs. 侵入性痛苦强迫”或“身份解离 vs. 现实检验丧失（幻觉妄想）”给出严谨论证。"
    ]
  },
  "psychology:5.5": {
    "rule": "Meta-analyses confirm that evidence-based psychotherapies—anchored by therapeutic alliance, cultural humility, and APA ethics—are broadly effective, often working best alongside targeted biomedical treatments（元分析证实基于循证与良好治疗联盟、文化谦逊及伦理规范的心理治疗总体有效，且常与精准生物医学疗法联合发挥最佳疗效）。",
    "formulas": [
      {
        "label": "五大心理治疗流派技术映射 · Psychotherapy Techniques Map",
        "expr": "Psychodynamic (Free Association / Dreams) | Cognitive (Restructuring / Triad) | Behavioral/ABA (Systematic Desensitization / Token / Biofeedback) | CBT (DBT / REBT) | Humanistic (Active Listening / UPR)",
        "latex": [
          "\\text{Behavioral/ABA}:\\ \\text{Relaxation} + \\text{Fear Hierarchy} \\Longrightarrow \\text{Systematic Desensitization}",
          "\\text{CBT (DBT/REBT)} = \\text{Cognitive Restructuring} + \\text{Behavioral Skills}"
        ],
        "note": "高频速配：看到“无条件积极关注 + 积极倾听”→Person-centered；看到“自由联想 + 解梦”→Psychodynamic；看到“焦虑阶梯 + 渐进放松”→Systematic desensitization；看到“实时监测心率学会调控交感/副交感神经”→Biofeedback。"
      },
      {
        "label": "四大精神药物靶点与副作用 · Psychotropic Drug Targets",
        "expr": "Antidepressants (SSRIs: Serotonin ↑) | Antianxiety (GABA ↑) | Lithium (Mood Stabilizer: Bipolar) | Antipsychotics (Dopamine Antagonist -> Tardive Dyskinesia risk)",
        "latex": [
          "\\text{Antipsychotics} \\longrightarrow \\text{Block Dopamine Receptors} \\quad (\\text{Side Effect: Tardive Dyskinesia})"
        ],
        "note": "特别牢记：迟发性运动障碍（tardive dyskinesia，面部/舌部/四肢不自主抽动）是长期服用传统抗精神病药（多巴胺拮抗剂）的经典必考副作用！"
      }
    ],
    "mechanisms": [
      {
        "title": "1. 五大心理治疗流派、团体治疗与催眠的科学边界（Psychotherapies, Group Therapy & Hypnosis）",
        "detail": "临床心理治疗并非千篇一律：① 心理动力学（psychodynamic）通过自由联想（free association）与梦的解析（dream interpretation）探索潜意识；② 认知疗法（cognitive）运用认知重构（cognitive restructuring）打破针对自我、世界与未来的消极认知三联征（cognitive triad）；③ 行为疗法/ABA 依托条件反射原理，涵盖暴露疗法（如配合恐惧阶梯与肌肉放松的系统脱敏 systematic desensitization）、厌恶疗法（aversion therapy）、代币经济（token economies）以及训练自主神经自我调控的生物反馈（biofeedback）；④ CBT（含辩证行为疗法 DBT 与理性情绪行为疗法 REBT）双管齐下矫正思维与行为；⑤ 人本主义以人为中心疗法（person-centered）核心是积极倾听（active listening）与无条件积极关注（unconditional positive regard）。团体治疗（group therapy）相比个体治疗更具成本效益，能提供同伴共鸣与人际反馈；而催眠（hypnosis）经研究证实对缓解疼痛与焦虑有效，但科学证据明确不支持用催眠准确找回被压抑记忆或进行年龄回溯（CED 5.5.F.1）！"
      },
      {
        "title": "2. 生物医学干预与去机构化浪潮（Biomedical Therapies & Deinstitutionalization）",
        "detail": "20 世纪中后期抗精神病药、抗抑郁药等精神药物（psychotropic medications）的问世推动了大规模去机构化（deinstitutionalization），让患者得以走出封闭精神病院，在社区接受药物与心理结合的分散式治疗。四大药物类别各司其职：抗抑郁药（如 SSRIs 增加突触间隙血清素）、抗焦虑药（如增强抑制性递质 GABA 活性）、锂盐（lithium，稳定双相障碍躁狂与抑郁波动）及抗精神病药（阻断多巴胺受体以缓解幻觉妄想，但长期使用可能诱发迟发性运动障碍 tardive dyskinesia）。对于药物难治性重度抑郁，临床还可采用无创经颅磁刺激（TMS）或电休克疗法（ECT）；精神外科（psychosurgery，如精准损毁 lesioning，历史上曾滥用前额叶切除术 lobotomy）现今仅作为极端最后的手段。"
      },
      {
        "title": "3. 元分析证据、文化谦逊与 APA 伦理底线（Meta-Analysis, Cultural Humility & APA Ethics）",
        "detail": "大规模元分析（meta-analyses）反复证明：接受心理治疗者的改善幅度显著优于未治疗等待组，且治疗成败高度依赖治疗联盟（therapeutic alliance）与治疗师的文化谦逊（cultural humility，尊重来访者文化背景而非居高临下）。同时，临床心理师必须严守 APA 伦理准则（CED 5.5.C.1）：无伤害（nonmaleficence，绝不使用已被证伪或有害的伪科学手段）、忠诚守信（fidelity，保护保密与专业边界）、正直诚实（integrity，不夸大疗效或欺骗）以及尊重权利与尊严（respect for people's rights and dignity）。"
      }
    ],
    "diagram": {
      "type": "psych-therapy-comparison",
      "badge": "AP Psychology CED 标准图解 · Visual Model",
      "title": "心理治疗流派与生物医学疗法全景对比图 · Psychotherapy & Biomedical Comparison",
      "axes": "左半区：五大心理治疗流派 + 团体/催眠循证边界 | 右半区：四大精神药物 + TMS/ECT/精神外科 + APA 临床伦理",
      "steps": [
        "1. 抓技术动词定流派：自由联想/解梦=Psychodynamic；认知重构/三联征=Cognitive；阶梯放松/代币/厌恶/生物反馈=Behavioral(ABA)；思想+行动并治=CBT(DBT/REBT)；积极倾听+无条件积极关注=Person-centered。",
        "2. 核对生物疗法靶点与副作用：躁狂抑郁稳情绪=Lithium；精神分裂阻多巴胺+防迟发性运动障碍=Antipsychotics；难治重度抑郁=ECT/TMS。",
        "3. 牢记两大循证红线：催眠只对疼痛和焦虑有效（不能精准找回童年记忆！）；临床实践必须符合非伤害、忠诚、正直与尊重尊严四项 APA 伦理。"
      ],
      "caption": "RCT 数据题技巧（Skill 3.C）：看到临床随机对照试验表格时，既要看各组相对等待对照组的 p < 0.05 显著下降，也要检查两种活性疗法之间是否无显著差异（p > 0.05）！"
    },
    "apply": "Pair clinical interventions to their exact theoretical mechanism, interpret RCT meta-analytic p-values and effect sizes rigorously (Skill 3.C), and audit therapeutic scenarios against APA ethical principles and hypnosis evidence limits (Skill 2.D).",
    "applySteps": [
      "步骤 1（场景技术精准配对）：先识别治疗师“具体在做什么动作”（如做放松训练+分步接触蜘蛛照片→Systematic desensitization / Exposure；挑战“我一无是处、世界险恶、未来无望”→Cognitive triad & restructuring）。",
      "步骤 2（核查 RCT/元分析数据 Skill 3.C）：先比对各治疗组与对照组（Waitlist/Placebo）的 p 值，再比对联合疗法 vs. 单一疗法的差异显著性，切忌把 p > 0.05 误读为显著优效。",
      "步骤 3（审查临床伦理与伪科学 Skill 2.D）：凡涉及“用催眠挖出两岁时的压抑创伤记忆”“未经授权向外界泄露病历”“与来访者建立不当双重关系”，直接锁定违反 Nonmaleficence / Fidelity / Integrity 与循证原则。",
      "步骤 4（区分药物与脑刺激）：问神经递质作用与副作用→Psychotropic meds（如 SSRIs、Lithium、Antipsychotics → tardive dyskinesia）；问严重难治抑郁的电流/磁场干预→ECT / TMS。"
    ]
  }
};
