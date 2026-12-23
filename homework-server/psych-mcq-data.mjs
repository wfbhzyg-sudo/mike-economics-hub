// Compiled Exam-Style 4-Option MCQs for psychology (ap-psych).
export const psychLessonExamples = {
  "psychology:0.1": [
    {
      "term": "Confounding Variable & Double-Blind Control",
      "translation": "混淆变量与双盲控制",
      "skill": "2.B",
      "rule": "主试知晓分组并表现出预期暗示时，构成主试偏差/混淆变量，须用双盲程序消除。",
      "stem": "A psychologist tests whether a new mindfulness app reduces exam anxiety among 120 college students. Students are randomly assigned to use either the mindfulness app or a neutral reading app for 15 minutes daily for two weeks. The study protocol is summarized in the table below. However, the researcher conducting the post-study interviews knew which app each student used and unintentionally smiled and nodded more warmly when interviewing students from the mindfulness group. Which research design flaw most threatens the internal validity of this study, and how could it best be corrected?",
      "clue": "knew which app each student used and unintentionally smiled and nodded more warmly",
      "table": {
        "columns": [
          "Design Element",
          "Study Procedure"
        ],
        "rows": [
          [
            "Independent Variable",
            "App type (mindfulness app vs. neutral reading app)"
          ],
          [
            "Operational Definition of DV",
            "Score on a 10-item, 5-point Likert anxiety scale + structured interview rating"
          ],
          [
            "Assignment Method",
            "Random assignment (n = 60 per group)"
          ],
          [
            "Blinding Status",
            "Single-blind (participants unaware of hypothesis; interviewer aware of group)"
          ]
        ]
      },
      "coach": "抓手：题干中已做随机分组且有操作性定义，但访谈主试知道分组并流露出不同态度——这属于什么偏差？需要用哪种盲法控制？",
      "options": [
        "Sampling bias, which can be corrected by replacing the Likert scale with naturalistic observation",
        "Experimenter bias acting as a confounding variable, which can be corrected by using a double-blind procedure",
        "Directionality problem, which can be corrected by calculating a correlation coefficient instead of group means",
        "Lack of a falsifiable hypothesis, which can be corrected by removing the control group"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。主试知晓分组并在访谈中无意对实验组表现得更热情，属于典型的主试期望偏差（experimenter bias），它作为混淆变量可能人为压低实验组的焦虑评分；将其改为双盲程序（double-blind procedure，令访谈主试也不知分组）即可有效消除。A 错在题干问题出在主试知情而非抽样方式，且替换测量量表不能解决主试偏差；C 错在双向因果问题属于相关研究局限，而本题是随机分组实验；D 错在原假设完全可证伪，且移除对照组会彻底破坏实验设计。"
    },
    {
      "term": "Correlational Scatterplot & Causation Limits",
      "translation": "相关散点图解读与因果边界",
      "skill": "3.C",
      "rule": "散点向右下倾斜且紧密聚合为强负相关（r 接近 -1），仅能预测趋势而不能断言因果。",
      "stem": "A cognitive researcher surveyed 80 adult volunteers about their hours of sleep deprivation prior to a simulated driving test and recorded their reaction accuracy percentage. The resulting scatterplot displays a correlation coefficient of r = -0.82. Based on the scatterplot and statistical summary, which conclusion is most scientifically justified?",
      "clue": "correlation coefficient of r = -0.82",
      "figure": "psych-fig-scatter-corr",
      "coach": "抓手：先看相关系数 r = -0.82 的符号（方向）与绝对值（强度），再判断这是“调查+相关研究”还是“受控实验”，严防因果动词陷阱！",
      "options": [
        "Sleep deprivation directly causes a severe decline in driving reaction accuracy among all adults.",
        "There is a weak inverse relationship between hours of sleep deprivation and reaction accuracy.",
        "Greater hours of sleep deprivation are strongly associated with lower reaction accuracy, though a third variable cannot be ruled out.",
        "Because the correlation is negative, the relationship is less statistically reliable than a positive correlation of r = +0.50."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。r = -0.82 表示强负相关（绝对值接近 1 表明关联紧密，负号表明随着睡眠剥夺时长增加，反应准确率显著下降），但由于本研究采用调查与相关设计（非随机分组操纵自变量的实验），无法排除第三变量（如咖啡因摄入、压力水平或基础健康状况），因此只能表述为强关联而不能下因果定论。A 错在“directly causes”违背“相关不等于因果”，且志愿者样本难以推广到“all adults”；B 错在将 |-0.82| 误判为弱相关；D 错在负相关不代表不可靠，|-0.82| 的相关强度远高于 |+0.50|。"
    },
    {
      "term": "Skewed Distribution & Central Tendency",
      "translation": "偏态分布与集中趋势选择",
      "skill": "3.B",
      "rule": "极端高值向右拉高均值（Mean > Median）形成正偏态，此时中位数最稳健。",
      "stem": "A researcher records the number of errors made by seven participants during a complex attention task, shown in the table below. Calculating the descriptive statistics yields a mean of 20 errors, a median of 15 errors, a mode of 15 errors, and a range of 38 errors. How should the researcher describe the shape of this distribution and choose the most representative measure of central tendency?",
      "clue": "mean of 20 errors, a median of 15 errors",
      "table": {
        "columns": [
          "Participant",
          "P1",
          "P2",
          "P3",
          "P4",
          "P5",
          "P6",
          "P7"
        ],
        "rows": [
          [
            "Errors Made",
            "12",
            "14",
            "15",
            "15",
            "16",
            "18",
            "50"
          ]
        ]
      },
      "coach": "抓手：核对数据中 P7 = 50 这一极端高值把 Mean（20）拉到了 Median（15）右侧——这是正偏还是负偏？哪种指标不受极端值扭曲？",
      "options": [
        "The distribution is positively skewed due to an extreme high outlier, so the median is the most representative measure of central tendency.",
        "The distribution is negatively skewed because most scores cluster below the mean, so the mean is the most representative measure.",
        "The distribution is bimodal and symmetrical, so the range should be reported as the measure of central tendency.",
        "The distribution follows a standard normal curve where 68% of participants scored above 20 errors."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。7 位被试的错误数之和为 12+14+15+15+16+18+50 = 140，均值 Mean = 140/7 = 20，中位数 Median = 15，全距 Range = 50-12 = 38。由于极端高值 50 将尾部向右拉长（Mean > Median），分布呈正偏态（positively/right skewed），此时均值被高估，中位数（15）最能代表典型水平。B 错在正偏与负偏方向颠倒，且偏态下不应首选均值；C 错在数据只有一个众数（15）并非双峰，且全距（range）是离散趋势而非集中趋势指标；D 错在正态曲线要求均值等于中位数且高度对称，此处明显偏态，且正态曲线中高于均值的数据仅占 50%。"
    }
  ],
  "psychology:1.1": [
    {
      "term": "Twin & Adoption Study Design",
      "translation": "双生子与领养研究推断",
      "skill": "2.A",
      "rule": "MZ 分养仍高相关→遗传起作用；MZ 同养高于分养且相关低于 1.0→环境同样起作用，属非实验设计。",
      "stem": "Behavioral geneticists compiled correlations for a standardized extraversion trait across four sibling groups, summarized in the table below. Which statement accurately identifies the research methodology and best interprets these data?",
      "clue": "correlations for a standardized extraversion trait across four sibling groups",
      "table": {
        "columns": [
          "Sibling Group",
          "Genetic Relatedness",
          "Shared Home Environment",
          "Extraversion Correlation (r)"
        ],
        "rows": [
          [
            "Identical (MZ) twins reared together",
            "~100%",
            "Yes",
            "+0.56"
          ],
          [
            "Identical (MZ) twins reared apart",
            "~100%",
            "No",
            "+0.44"
          ],
          [
            "Fraternal (DZ) twins reared together",
            "~50%",
            "Yes",
            "+0.23"
          ],
          [
            "Unrelated adoptive siblings reared together",
            "0%",
            "Yes",
            "+0.08"
          ]
        ]
      },
      "coach": "抓手：第一步判断该设计是实验法还是非实验法；第二步同时对比 MZ vs DZ（基因差）与 MZ 同养 vs 分养（环境差）。",
      "options": [
        "This is an experimental study proving that shared home environment is the sole cause of extraversion.",
        "This is a case study demonstrating that heredity determines 100% of extraversion because identical twins share all genes.",
        "This is a naturalistic observation showing that adoptive siblings are more similar in extraversion than fraternal twins.",
        "This is a non-experimental twin and adoption design showing that both heredity and environmental factors interact to shape extraversion."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。研究者无法随机操纵基因，因此双生子与领养对比属于非实验研究设计（non-experimental）；数据中 MZ 分养（r = +0.44）明显高于 DZ 同养（r = +0.23）和无血缘领养兄弟姐妹（r = +0.08），证明遗传有重要作用，但 MZ 同养（+0.56）高于分养（+0.44）且均远低于 +1.00，说明环境同样显著塑造外向性，即遗传与环境共同交互作用。A 错在将其误判为实验法且夸大为单一家庭环境原因；B 错在既非个案研究，MZ 相关也远非 1.00；C 错在并非自然观察，且数据中领养兄弟姐妹（+0.08）远低于异卵双胞胎（+0.23）。"
    },
    {
      "term": "Evolutionary Perspective",
      "translation": "演化视角与自然选择",
      "skill": "1.A",
      "rule": "用“祖先环境中提升存活与繁殖概率”解释普遍行为倾向即演化视角。",
      "stem": "Dr. Morales notes that across diverse cultures, human infants rapidly develop wariness of sudden loud noises and steep drop-offs, and caregivers readily respond to high-pitched infant cries. Dr. Morales argues that these behavioral tendencies became widespread over millennia because ancestors who displayed them were more likely to survive and pass on their genes. Which psychological perspective best aligns with Dr. Morales's explanation?",
      "clue": "more likely to survive and pass on their genes",
      "coach": "抓手：题干核心线索是跨文化普遍行为倾向 + 祖先存活与繁衍后代（survive and pass on their genes），对应哪一心理学视角？",
      "options": [
        "Evolutionary perspective",
        "Humanistic perspective",
        "Behavioral perspective",
        "Psychodynamic perspective"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。演化视角（evolutionary perspective）通过自然选择机制，从“是否提升生存率与繁殖成功率”来解释跨文化普遍存在的心理与行为倾向，与 Dr. Morales 的论证完全一致。B 错在人本主义视角强调自由意志、自我实现与无条件积极关注；C 错在行为主义视角强调后天刺激-反应联结与强化/惩罚学习，而非祖先自然选择；D 错在心理动力学视角强调无意识冲突与早期童年经历。"
    },
    {
      "term": "Discriminatory Misapplication (Eugenics)",
      "translation": "演化理论的歧视性误用（优生学）",
      "skill": "1.B",
      "rule": "借“自然选择/基因优越论”主张限制特定群体生育或权利，属于优生学的歧视性误用。",
      "stem": "In the early twentieth century, certain policymakers cited misinterpretations of natural selection and heredity to justify laws restricting marriage, immigration, and reproduction among people with disabilities and marginalized ethnic groups. Which concept best describes this inappropriate and discriminatory application of evolutionary ideas?",
      "clue": "restricting marriage, immigration, and reproduction among people with disabilities and marginalized ethnic groups",
      "coach": "抓手：考查 Skill 1.B 与 EK 1.1.A.2——历史上滥用遗传与自然选择概念推行歧视性生育限制政策的专有名词是什么？",
      "options": [
        "Hindsight bias",
        "Naturalistic observation",
        "Eugenics",
        "Regression toward the mean"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。优生学（eugenics）正是历史上将演化与遗传概念歪曲用于限制残障群体和弱势族群婚育与移民权利的歧视性运动，是 2024 CED Topic 1.1.A.2 与 Skill 1.B 明确列出的核心考点。A 错在后见之明偏差指事后觉得“我早就知道会这样”；B 错在自然观察是一种在真实环境中不干预记录行为的研究方法；D 错在回归均值是指极端测量结果在重复测量中趋近平均水平的统计现象。"
    }
  ],
  "psychology:1.2": [
    {
      "term": "Sympathetic vs. Parasympathetic Nervous System",
      "translation": "交感神经与副交感神经的切换",
      "skill": "1.A",
      "rule": "遇险生理飙升找 Sympathetic，险情解除恢复平静与消化找 Parasympathetic。",
      "stem": "While hiking alone, Elena suddenly hears a loud rustling in the bushes and sees a bear step onto the trail. Her heart immediately pounds, her pupils dilate, and her breathing accelerates. After the bear wanders away and Elena reaches the safety of the ranger station, her heart rate gradually slows and she suddenly feels hungry for lunch. Which divisions of the nervous system were primarily responsible for Elena's initial physiological surge and her subsequent recovery, respectively?",
      "clue": "Her heart immediately pounds, her pupils dilate, and her breathing accelerates.",
      "coach": "抓手：题目按顺序（respectively）问“初始遇险生理飙升”和“脱险后心率回落并感到饥饿”，二者均属非自主内脏变化，对应自主神经的哪两个分支？",
      "options": [
        "Somatic nervous system; central nervous system",
        "Sympathetic nervous system; parasympathetic nervous system",
        "Parasympathetic nervous system; sympathetic nervous system",
        "Autonomic nervous system; somatic nervous system"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。遇熊时心跳加速、瞳孔放大、呼吸急促是交感神经系统（sympathetic）启动“战斗或逃跑”唤醒反应的典型表现；脱险后心率回落、消化系统重启并产生饥饿感则由副交感神经系统（parasympathetic）的“休息与消化”机制主导。A 错在心率与瞳孔变化是非自主的，不归躯体神经掌管；C 错在将交感与副交感的先后顺序颠倒；D 错在两者都属于自主神经系统内部的子分支，恢复平静并不属于躯体神经系统。"
    },
    {
      "term": "Somatic Nervous System",
      "translation": "躯体神经系统的自主运动功能",
      "skill": "1.A",
      "rule": "有意识操控骨骼肌执行精细动作归 Somatic Nervous System。",
      "stem": "During a solo violin recital, Mateo's palms sweat slightly and his pulse quickens, yet he deliberately presses his left fingers onto the strings and glides the bow smoothly with his right arm to play a difficult passage. Which division of the peripheral nervous system directly controls Mateo's deliberate finger and arm movements?",
      "clue": "deliberately presses his left fingers onto the strings and glides the bow smoothly",
      "coach": "抓手：不要被前半句“手心出汗、脉搏加快”带偏！看清问题问的是“deliberate finger and arm movements”（有意识的骨骼肌精细动作）。",
      "options": [
        "Sympathetic nervous system",
        "Parasympathetic nervous system",
        "Autonomic nervous system",
        "Somatic nervous system"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。有意识地操控手指按弦和右臂拉弓属于骨骼肌的自主运动（voluntary movement），由周围神经系统中的躯体神经系统（somatic nervous system）直接执行。A 和 C 错在交感神经及更宽泛的自主神经系统负责题干前半句中非自主的“出汗与心率加快”，而非刻意控制的手指和手臂骨骼肌动作；B 错在副交感神经负责放松状态下的非自主内脏调节。"
    },
    {
      "term": "Autonomic Arousal Data Interpretation",
      "translation": "自主神经唤醒指标的数据解读",
      "skill": "3.A",
      "rule": "心率↑、瞳孔↑、唾液/消化↓同步出现即交感神经激活特征。",
      "stem": "In a psychophysiology lab, researchers measured participants' physiological indicators during a calm baseline period and immediately after an unexpected loud alarm sounded in the room, as displayed in the table below. The pattern of changes from Baseline to Post-Alarm best illustrates activation of which nervous system subdivision?",
      "clue": "immediately after an unexpected loud alarm sounded in the room",
      "table": {
        "columns": [
          "Physiological Measure",
          "Calm Baseline Mean",
          "Post-Alarm Mean"
        ],
        "rows": [
          [
            "Heart Rate (bpm)",
            "68",
            "104"
          ],
          [
            "Pupil Diameter (mm)",
            "3.4",
            "5.9"
          ],
          [
            "Digestive Enzyme Secretion",
            "High",
            "Low"
          ],
          [
            "Skin Conductance (Sweat Response)",
            "Low",
            "High"
          ]
        ]
      },
      "coach": "抓手：表中四项全是非自主生理指标，且呈“心跳↑、瞳孔↑、出汗↑、消化↓”的一致变化方向，对应哪个子系统？",
      "options": [
        "Sympathetic division of the autonomic nervous system",
        "Parasympathetic division of the autonomic nervous system",
        "Somatic division of the peripheral nervous system",
        "Spinal reflex arc of the somatic nervous system"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。警报响起后，心率由 68 升至 104 次/分、瞳孔由 3.4 扩至 5.9 毫米、皮肤电导（出汗）升高而消化酶分泌下降，四项指标完美符合自主神经系统中交感神经分支（sympathetic division）的应激唤醒模式。B 错在副交感神经激活会导致完全相反的趋势（心率下降、瞳孔收缩、消化增强）；C 和 D 错在表中全部为平滑肌、心肌与腺体的非自主反应，而非躯体神经系统控制的骨骼肌自主动作或脊髓缩手反射弧。"
    }
  ],
  "psychology:1.3": [
    {
      "term": "Refractory Period on Action Potential Curve",
      "translation": "动作电位曲线中的不应期识别",
      "skill": "3.A",
      "rule": "曲线回落并短暂跌破 -70 mV 至 -85 mV 的下冲阶段是不应期（超极化），此时神经元难以立刻再次激发。",
      "stem": "The graph displays voltage changes across a neuron's membrane over several milliseconds during neural firing, with four labeled points: Point A (-70 mV), Point B (-30 mV rising), Point C (+40 mV peak), and Point D (-85 mV dip). Which physiological state is depicted at Point D?",
      "clue": "Point D (-85 mV dip)",
      "figure": "psych-fig-action-pot",
      "coach": "抓手：对比四个标点电压——A 为 -70 mV（静息），B 为上升段（去极化），C 为 +40 mV 峰值，D 跌到比静息电位更负的 -85 mV，是哪一阶段？",
      "options": [
        "Resting potential prior to stimulation",
        "Depolarization as excitatory signals surpass threshold",
        "Refractory period of brief hyperpolarization resisting refiring",
        "Reuptake of neurotransmitters across the myelin sheath"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。图中 Point D 的膜电位回落并短暂超极化至 -85 mV（低于 -70 mV 静息水平），正对应不应期（refractory period），在此短暂恢复期内神经元难以立即再次触发动作电位，从而保障信号单向传导。A 错在静息电位对应 Point A（-70 mV）；B 错在去极化对应跨过阈限急剧上升的 Point B（-30 mV）；D 错在再摄取发生于突触间隙而非髓鞘上，且不属于电压曲线的 D 点机制。"
    },
    {
      "term": "Reuptake Inhibitor Mechanism",
      "translation": "再摄取抑制剂的突触机制",
      "skill": "1.A",
      "rule": "阻止突触前神经元回收递质、令递质在突触间隙停留更久即 Reuptake Inhibitor。",
      "stem": "A psychiatrist prescribes a medication for depression that prevents the sending neuron from reabsorbing serotonin after it has been released into the synaptic gap, thereby increasing serotonin availability for the receiving neuron. Based on this mechanism, how is the medication functioning at the synapse?",
      "clue": "prevents the sending neuron from reabsorbing serotonin after it has been released into the synaptic gap",
      "coach": "抓手：定位关键词“prevents the sending neuron from reabsorbing...”，区分“阻断受体（antagonist）”与“阻断回收（reuptake inhibitor）”！",
      "options": [
        "As an antagonist that blocks serotonin receptors on the receiving neuron",
        "As a reuptake inhibitor that prolongs serotonin's presence in the synaptic gap",
        "As an opioid that mimics endorphins to suppress substance P",
        "As a myelin-degrading agent that slows action potential speed"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。该药物阻止突触前发送神经元对血清素（serotonin）的再吸收（reuptake），使血清素在突触间隙停留更久、持续激活突触后受体，这正是典型再摄取抑制剂（reuptake inhibitor，如 SSRI）的作用机制。A 错在拮抗剂是占据并封闭接收神经元上的受体以削弱信号，而不是阻止回收；C 错在阿片类药物作用于内啡肽通路以镇痛，而非阻止血清素再摄取；D 错在破坏髓鞘属于多发性硬化症的病理过程，与该抗抑郁药机制无关。"
    },
    {
      "term": "Spinal Reflex Arc Pathway",
      "translation": "脊髓反射弧的三神经元通路",
      "skill": "1.A",
      "rule": "手遇烫瞬间缩回先走脊髓短回路：Sensory Neuron → Interneuron → Motor Neuron。",
      "stem": "When Devon accidentally touches a scorching metal handle, he jerks his hand away a split second before he consciously feels the sharp pain in his brain. Which sequence of neural cells in the spinal cord reflex arc directly produced this rapid withdrawal?",
      "clue": "jerks his hand away a split second before he consciously feels the sharp pain",
      "coach": "抓手：回忆脊髓反射弧中三大神经元的精准传递顺序——谁收刺激、谁在脊髓中转、谁发指令给手臂肌肉？",
      "options": [
        "Motor neuron -> sensory neuron -> glial cell",
        "Interneuron -> endocrine gland -> sensory neuron",
        "Sensory neuron -> cerebral cortex -> parasympathetic neuron",
        "Sensory neuron -> interneuron -> motor neuron"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。脊髓反射弧（reflex arc）由外周感觉神经元（sensory neuron）将高温痛觉信号送入脊髓，经脊髓内的中间神经元（interneuron）迅速中转，直接激活运动神经元（motor neuron）令手臂骨骼肌缩回，整个过程在大脑皮层产生有意识痛感之前即已完成。A 错在顺序颠倒且胶质细胞不直接传递收缩指令；B 错在内分泌腺经血液起效缓慢，不可能主导毫秒级缩手反射；C 错在无需先经大脑皮层决策，且骨骼肌收缩也不归副交感神经控制。"
    }
  ],
  "psychology:1.4": [
    {
      "term": "Split-Brain Hemispheric Specialization",
      "translation": "裂脑患者的对侧视野与言语分离",
      "skill": "1.A",
      "rule": "右视野→左半球（可口头说出）；左视野→右半球（口头说不出，但左手能摸出）。",
      "stem": "A split-brain patient whose corpus callosum was surgically severed to treat severe epilepsy fixates on a center dot on a screen. For a fraction of a second, a picture of a spoon is flashed to her left visual field while a picture of a hammer is flashed simultaneously to her right visual field. Assuming typical left-hemisphere language lateralization, what will the patient most likely do when asked what she saw and asked to reach behind an opaque screen with her left hand to pick up the object?",
      "clue": "spoon is flashed to her left visual field while a picture of a hammer is flashed simultaneously to her right visual field",
      "coach": "抓手：画两条交叉线！右视野（hammer）→ 左半球（管说话）；左视野（spoon）→ 右半球（管左手），胼胝体已切断无法互通。",
      "options": [
        "Verbally report seeing a hammer, while picking up a spoon with her left hand",
        "Verbally report seeing a spoon, while picking up a hammer with her left hand",
        "Verbally report seeing both objects, while being unable to pick up either object",
        "Be unable to name either object, while picking up a hammer with her left hand"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。由于视觉通路对侧投射且胼胝体已切断：右侧视野的锤子（hammer）传入左半球，左半球掌管绝大多数人的语言产出，因此她会口头报告看到“hammer”；左侧视野的勺子（spoon）传入右半球，右半球无法向左脑传递词汇，却直接控制对侧的左手，因此她的左手会准确摸出“spoon”。B 错在左右视野投射方向完全写反；C 错在忽略了胼胝体切断导致两半球无法共享信息；D 错在左半球已清晰接收到右视野的 hammer，完全可以口头说出。"
    },
    {
      "term": "Cortical Localization & Wernicke's Aphasia",
      "translation": "脑区功能定位与韦尼克失语症",
      "skill": "1.A",
      "rule": "说话流利但语义混乱、难以理解他人语言 = 左颞叶韦尼克区（Wernicke's area）受损。",
      "stem": "A neurologist compiles clinical notes from four stroke patients with localized brain damage, shown in the table below. Based on the symptoms documented for Patient 1, which brain structure was most likely damaged?",
      "clue": "symptoms documented for Patient 1",
      "table": {
        "columns": [
          "Patient",
          "Primary Post-Stroke Symptom"
        ],
        "rows": [
          [
            "Patient 1",
            "Speaks effortlessly in long, grammatical sentences that lack coherent meaning; struggles to understand spoken questions"
          ],
          [
            "Patient 2",
            "Cannot form new explicit memories of daily conversations, though childhood memories remain intact"
          ],
          [
            "Patient 3",
            "Experiences severe loss of balance and jerky, uncoordinated hand movements when reaching for objects"
          ],
          [
            "Patient 4",
            "Reports complete blindness in the right visual field despite healthy eyes and optic nerves"
          ]
        ]
      },
      "coach": "抓手：聚焦 Patient 1 的双特征——“说得毫不费力（流畅）却毫无意义”+“听不懂提问”，注意与布罗卡失语症区分！",
      "options": [
        "Broca's area in the left frontal lobe",
        "Wernicke's area in the left temporal lobe",
        "Hippocampus in the limbic system",
        "Cerebellum behind the brain stem"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。Patient 1 说话流畅、语调语法看似正常但语义支离破碎，且无法理解口头提问，这是典型韦尼克失语症（Wernicke's aphasia）的表现，指向左颞叶韦尼克区（Wernicke's area）受损。A 错在布罗卡区受损表现为说话极度艰难、断续，但语言理解基本保留；C 错在海马体受损对应表中无法形成新外显记忆的 Patient 2；D 错在小脑受损对应表中失去平衡与运动协调的 Patient 3（表中 Patient 4 则对应左枕叶视觉皮层受损）。"
    },
    {
      "term": "Ethics of Lesion Research & Noninvasive Neuroimaging",
      "translation": "脑损伤研究的伦理限制与无创成像替代",
      "skill": "2.D",
      "rule": "不能为了实验故意损毁健康人脑组织（保护免受伤害），故借助自然损伤个案与 fMRI/EEG 研究人脑。",
      "stem": "A neuroscientist wants to investigate how the human amygdala responds to frightening facial expressions. An institutional review board (IRB) would prohibit the researcher from randomly assigning healthy volunteers to undergo surgical amygdala lesions, requiring instead noninvasive methods such as fMRI or case studies of existing medical patients. Which APA ethical guideline primarily explains this restriction?",
      "clue": "prohibit the researcher from randomly assigning healthy volunteers to undergo surgical amygdala lesions",
      "coach": "抓手：IRB 禁止对健康志愿者实施破坏性脑手术，最直接体现的是哪一条 APA 核心伦理规范？",
      "options": [
        "Ensuring debriefing after using research confederates",
        "Avoiding sampling bias through random sampling",
        "Protecting research participants from physical and psychological harm",
        "Guaranteeing anonymity in Likert-scale survey data"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。对健康人类志愿者人为制造不可逆的脑损伤（surgical lesions）会造成严重生理与心理伤害，直接违背 APA 伦理中“保护被试免受身心伤害（protection from harm）”的核心准则，因此 IRB 必须予以禁止，改由 fMRI 等无创成像或既有病患个案研究替代。A 错在题干未涉及同谋欺瞒或事后说明问题；B 错在抽样偏差属于研究方法推广性问题，而非禁止手术损毁的伦理依据；D 错在题干与问卷匿名性无关。"
    }
  ],
  "psychology:1.5": [
    {
      "term": "Overnight Sleep Architecture & Paradoxical REM",
      "translation": "整夜睡眠周期变化与矛盾性 REM 睡眠",
      "skill": "3.A",
      "rule": "随睡眠周期推进，NREM 3 深睡递减而 REM 递增；REM 具清醒样脑波与肌肉松弛。",
      "stem": "A sleep laboratory recorded a healthy adult's overnight sleep stages across four consecutive ~90-minute cycles using an EEG and muscle-tone sensors, summarized in the table below. Which concept from sleep research is directly illustrated by the data across Cycles 1 through 4?",
      "clue": "four consecutive ~90-minute cycles using an EEG and muscle-tone sensors",
      "table": {
        "columns": [
          "Cycle",
          "NREM Stage 3 (min)",
          "REM Sleep (min)",
          "REM Brain Waves / Muscle Tone"
        ],
        "rows": [
          [
            "Cycle 1",
            "40",
            "10",
            "Wake-like rapid waves / Near paralysis"
          ],
          [
            "Cycle 2",
            "25",
            "20",
            "Wake-like rapid waves / Near paralysis"
          ],
          [
            "Cycle 3",
            "10",
            "30",
            "Wake-like rapid waves / Near paralysis"
          ],
          [
            "Cycle 4",
            "0",
            "45",
            "Wake-like rapid waves / Near paralysis"
          ]
        ]
      },
      "coach": "抓手：横向观察两列数值的相反趋势（NREM 3 从 40 降到 0；REM 从 10 升到 45），并结合最后一列 REM 特征选择最贴合概念。",
      "options": [
        "Hypnagogic sensations intensify exclusively during Cycle 4.",
        "Sleep apnea progressively eliminates NREM Stage 3 by blocking melatonin secretion.",
        "Activation-synthesis occurs only during NREM Stage 3 slow-wave sleep.",
        "Deep NREM sleep declines across the night while paradoxical REM sleep increases in duration."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。表中数据清晰呈现了正常整夜睡眠结构的典型规律：NREM 3 期深睡从第 1 周期的 40 分钟逐步递减至第 4 周期的 0 分钟，而 REM 睡眠从 10 分钟增至 45 分钟，且表格记录的“清醒样快波 + 接近肌肉瘫痪”正是矛盾性睡眠（paradoxical sleep）的定义特征。A 错在入睡前幻觉（hypnagogic sensations）发生于最初进入 NREM 1 期时；B 错在题干明确说明被试为健康成人，这一变化是正常睡眠节律而非呼吸暂停；C 错在激活-整合理论解释的是 REM 期而非 NREM 3 期的梦境。"
    },
    {
      "term": "REM Sleep Behavior Disorder vs. Somnambulism",
      "translation": "REM 睡眠行为障碍与梦游症鉴别",
      "skill": "1.A",
      "rule": "REM 期缺乏肌肉瘫痪而踢打演译生动梦境 = REM Sleep Behavior Disorder；NREM 3 期起身行走 = Somnambulism。",
      "stem": "Sixty-two-year-old Marcus regularly kicks the bedsheets, shouts, and swings his arms while dreaming that he is fighting off an intruder. Polysomnography confirms that these movements happen during REM sleep because his body fails to maintain normal muscle paralysis. Upon waking, Marcus vividly remembers the dream. Which sleep disorder best accounts for Marcus's symptoms?",
      "clue": "happen during REM sleep because his body fails to maintain normal muscle paralysis",
      "coach": "抓手：锁定两个决定性线索——发生于“REM sleep”且因“缺乏肌肉麻痹（muscle paralysis）”而演译梦境，千万别误选梦游症！",
      "options": [
        "Somnambulism (sleepwalking)",
        "REM sleep behavior disorder",
        "Narcolepsy",
        "Insomnia"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。REM 睡眠行为障碍（REM sleep behavior disorder）的标志是患者在 REM 期丧失正常的骨骼肌麻痹（atonia），从而在睡梦中拳打脚踢、喊叫并真实演译梦境，醒来后往往清晰记得梦的内容，与 Marcus 的监测结果完全吻合。A 错在梦游症（somnambulism）发生于前半夜的 NREM 3 期慢波深睡，并非在 REM 期演译梦境且醒后通常失忆；C 错在发作性睡病表现为白天不可控的突发猝睡直入 REM 期；D 错在失眠的核心症状是难以入睡或难以维持睡眠。"
    },
    {
      "term": "Evidence-Based Reasoning on Memory Consolidation",
      "translation": "基于睡眠实验证据论证记忆巩固",
      "skill": "4.B",
      "rule": "睡眠组在延迟记忆测验上显著优于清醒等待组且效应量大，直接支持记忆巩固理论。",
      "stem": "In a controlled study, 90 college students learned a complex sequence of finger-tapping movements at 9:00 a.m. or 9:00 p.m. and were retested 12 hours later. Students whose 12-hour interval included a full night of sleep improved their speed and accuracy significantly more than students who remained awake during the 12-hour interval (p = 0.008, effect size = 0.84). Which evidence-based conclusion best uses these findings to support a psychological theory of sleep?",
      "clue": "interval included a full night of sleep improved their speed and accuracy significantly more",
      "coach": "抓手：典型的 EBQ 风格推理题（Skill 4.B）——结果显著（p = 0.008）且效应量大（0.84），这强有力地支撑哪一种睡眠功能理论？",
      "options": [
        "The large, significant post-sleep gain supports memory consolidation theory by showing sleep stabilizes newly learned skills.",
        "The results prove activation-synthesis theory because participants only improved after dreaming randomly about finger tapping.",
        "Because the effect size is 0.84, the difference between groups is too small to be practically meaningful.",
        "The findings refute restoration theory by demonstrating that remaining awake is superior for neural recovery."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。经过一整夜睡眠的组别在 12 小时后重测中的表现显著优于持续清醒组（p = 0.008 < 0.05，非随机偶然），且效应量 0.84 属于大效应（≥ 0.8），这直接为记忆巩固理论（memory consolidation theory）提供了坚实证据——睡眠并非被动消磨时间，而是积极稳定和强化新习得的记忆与技能。B 错在激活-整合理论解释的是梦境内容来源，且研究并未测量梦境内容；C 错在效应量 ≥ 0.8 属于大效应而非微弱效应；D 错在实验数据恰恰显示睡眠组优于清醒组，并未反驳修复理论。"
    }
  ],
  "psychology:1.6": [
    {
      "term": "Weber's Law Calculation",
      "translation": "韦伯定律定量计算",
      "skill": "3.B",
      "rule": "先求恒定比例 k = Delta_I / I，再以新基准乘 k 得到新的最小可觉差。",
      "stem": "In a psychophysics experiment on weight perception, participants holding a 500-gram standard weight must have at least 25 grams added before they can reliably detect that the weight has become heavier. According to Weber's law, what is the minimum weight that must be added to a 1,200-gram weight for participants to notice a difference?",
      "clue": "500-gram standard weight must have at least 25 grams added",
      "coach": "抓手：先用 25 ÷ 500 求出该感官的韦伯常数比例 k，再用 k 乘以新的基准重量 1,200 g，切勿误选相同的 25 g！",
      "options": [
        "25 grams",
        "50 grams",
        "60 grams",
        "120 grams"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。根据韦伯定律 ΔI / I = k，由 500 g 基数下最小可觉差为 25 g 可算出常数比例 k = 25 / 500 = 0.05（即 5%）。当基准重量变为 1,200 g 时，新的最小可觉差 ΔI = 0.05 × 1,200 = 60 g。A 错在将最小可觉差误认为恒定绝对值而非恒定比例；B 错在比例计算错误（50 / 1,200 ≈ 4.17%）；D 错在将比例误算为 10%（0.10 × 1,200 = 120 g）。"
    },
    {
      "term": "Opponent-Process Theory & Afterimages",
      "translation": "拮抗加工理论与色觉后像",
      "skill": "1.A",
      "rule": "凝视某色后看白墙出现互补色后像（如绿→红、蓝→黄）由拮抗加工理论解释。",
      "stem": "During a visual sensation demonstration, students stare intently at a bright green star for 45 seconds and then immediately shift their gaze to a blank white projection screen. Nearly all students report seeing a vivid red star floating on the white screen for several seconds. Which theory best explains this perceptual phenomenon?",
      "clue": "report seeing a vivid red star floating on the white screen",
      "coach": "抓手：凝视绿色产生红色补色后像（afterimage），对应哪一色彩视觉理论（注意区分三色说与拮抗说）？",
      "options": [
        "Trichromatic theory",
        "Opponent-process theory",
        "Place theory",
        "Gate-control theory"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。拮抗加工理论（opponent-process theory）指出视网膜神经节细胞及后续视觉通路以红-绿、蓝-黄、黑-白三对拮抗通道编码颜色；长时间凝视亮绿色会使红-绿通道中的绿反应神经元疲劳适应，随后看向白屏（含各色光）时，未疲劳的拮抗红反应占据主导，从而产生鲜明的红色后像（afterimage）。A 错在三色理论（trichromatic theory）仅解释红/绿/蓝三种视锥细胞对光波的初始感光组合，无法单独解释补色后像；C 错在位置理论属于听觉音高编码理论；D 错在门控理论用于解释脊髓对痛觉信号的调节。"
    },
    {
      "term": "Sensorineural vs. Conduction Deafness",
      "translation": "感音神经性耳聋与传导性耳聋鉴别",
      "skill": "1.A",
      "rule": "耳蜗毛细胞或听神经受损且人工耳蜗有效 = 感音神经性耳聋；外/中耳机械传音受阻 = 传导性耳聋。",
      "stem": "An audiologist evaluates two adult patients experiencing hearing loss and summarizes their diagnostic findings in the table below. Based on the findings for Patient A, which type of hearing loss does Patient A have?",
      "clue": "Based on the findings for Patient A, which type of hearing loss",
      "table": {
        "columns": [
          "Patient",
          "Anatomical Finding",
          "Recommended Intervention"
        ],
        "rows": [
          [
            "Patient A",
            "Extensive damage to cochlear hair cells and auditory nerve fibers after prolonged loud noise exposure",
            "Cochlear implant bypassing damaged hair cells"
          ],
          [
            "Patient B",
            "Stiffening of tiny middle-ear bones restricting mechanical vibration to the cochlea",
            "Surgical repair or sound-amplifying hearing aid"
          ]
        ]
      },
      "coach": "抓手：对比 Patient A（内耳耳蜗毛细胞与听神经受损 + 需人工耳蜗）与 Patient B（中耳机械传音受阻），锁定 Patient A 的耳聋类别。",
      "options": [
        "Conduction deafness",
        "Blindsight",
        "Synesthesia",
        "Sensorineural deafness"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。长期高分贝噪音震伤内耳耳蜗毛细胞（cochlear hair cells）或听神经纤维导致的听力丧失属于感音神经性耳聋（sensorineural deafness，又称神经性耳聋），由于感受器换能环节损坏，常需通过人工耳蜗（cochlear implant）绕过受损毛细胞直接电刺激听神经。A 错在传导性耳聋（conduction deafness）对应表中中耳听小骨机械振动受阻的 Patient B；B 错在盲视属于初级视皮层受损引起的无意识视觉保留；C 错在联觉是跨感官混合体验（如听音见色），并非听力损伤。"
    }
  ],
  "psychology:2.1": [
    {
      "term": "Perceptual set",
      "translation": "知觉定势与自上而下加工",
      "skill": "1.B",
      "rule": "Prior context and expectations create a perceptual set that drives top-down interpretation of ambiguous stimuli（先前语境与期望形成知觉定势，通过自上而下加工引导对模糊刺激的解读）。",
      "stem": "In a perception study, Group 1 views a sequence of farm animal drawings before seeing an ambiguous line drawing, whereas Group 2 views a sequence of human portraits before seeing the exact same ambiguous drawing. Eighty-four percent of Group 1 report seeing a rat, while seventy-nine percent of Group 2 report seeing a bald man wearing glasses. Which concept best explains this difference?",
      "clue": "views a sequence of farm animal drawings before seeing an ambiguous line drawing",
      "coach": "审题抓手：两组被试看到的是完全相同的模糊线条图（相同的自下而上物理刺激），唯一差异在于观看前的引导序列建立了不同的心理预期（Expectation）。思考哪一概念专门描述“由先前预期与语境形成的倾向性知觉准备”。",
      "options": [
        "Bottom-up processing driven by retinal disparity",
        "Shape constancy across changing viewing angles",
        "Top-down processing guided by a perceptual set",
        "Change blindness caused by divided attention"
      ],
      "correct": 2,
      "explanation": "正确答案为 C。两组被试接收到的物理视觉刺激完全一致，但先前看到的动物图或人物肖像在脑中激活了不同的预期与图式，形成了知觉定势（Perceptual set），进而通过自上而下加工（Top-down processing）将同一模糊图形分别解释为老鼠或戴眼镜的老人。A 错在 Bottom-up 仅由外部感官特征驱动，且题干不涉及双眼视差；B 错在 Shape constancy 指视角变化时维持形状不变，而本题观看角度未变；D 错在 Change blindness 指未能发现环境中的替换或变化，而非对同一模糊图产生不同解释。"
    },
    {
      "term": "Monocular depth cues",
      "translation": "单眼深度线索辨析",
      "skill": "1.A",
      "rule": "Flat 2D images create depth solely through monocular cues such as interposition and linear perspective（二维平面图像只能通过遮挡、线性透视等单眼线索营造深度感）。",
      "stem": "An architectural illustrator paints a flat, two-dimensional street scene in which a streetlight partially blocks the view of a café awning behind it, and the parallel curbs of the boulevard angle inward toward a single point on the horizon. Which pair of depth cues is the artist using to convey three-dimensional space?",
      "clue": "partially blocks the view of a café awning behind it, and the parallel curbs of the boulevard angle inward",
      "coach": "审题抓手：先锁定“flat, two-dimensional”——二维平面立刻排除双眼线索！再拆解画面中的两个具体视觉线索：①路灯遮挡后面的遮阳棚；②平行路缘向地平线汇聚。",
      "options": [
        "Interposition and linear perspective",
        "Retinal disparity and convergence",
        "Texture gradient and retinal disparity",
        "Relative clarity and convergence"
      ],
      "correct": 0,
      "explanation": "正确答案为 A。路灯部分遮挡后面的咖啡馆遮阳棚，使观者判断路灯更近，这是单眼线索中的遮挡/重叠（Interposition）；平行路缘随距离变远向地平线一点汇聚，这是线性透视（Linear perspective），两者均属于适用于二维平面的单眼深度线索（Monocular depth cues）。B、C、D 均包含了双眼深度线索（Retinal disparity 视网膜视差或 Convergence 辐合），它们需要真实三维空间中双眼的成像差异或眼球肌肉内聚，无法通过二维平面画作本身提供。"
    },
    {
      "term": "Change blindness",
      "translation": "变化盲视与数据分析",
      "skill": "3.A",
      "rule": "Failing to detect a visible swap during a brief visual interruption demonstrates change blindness driven by limited attention（在短暂视觉中断期间未察觉明显人物替换，体现注意局限导致的变化盲视）。",
      "stem": "Researchers staged a field study in which a confederate asked pedestrians for directions. Midway through each interaction, two workers carrying an opaque wooden door walked between the confederate and the pedestrian, allowing a second confederate of different height and clothing to swap places with the first. The table summarizes the percentage of pedestrians who failed to notice the swap under two cognitive-load conditions. Which psychological phenomenon is most clearly demonstrated by these data?",
      "clue": "failed to notice the swap under two cognitive-load conditions",
      "table": {
        "columns": [
          "Condition",
          "Sample Size (n)",
          "Failed to Notice Swap (%)"
        ],
        "rows": [
          [
            "Low Load (Walking alone)",
            "50",
            "42%"
          ],
          [
            "High Load (Reading phone map)",
            "50",
            "78%"
          ]
        ]
      },
      "coach": "审题抓手：结合实验流程与表格数据——原本交谈的人在木门遮挡瞬间被身高、衣着完全不同的另一人替换，低负荷组有 42%、高负荷组高达 78% 的行人毫无察觉。思考这对应哪一种注意失灵现象。",
      "options": [
        "The cocktail party effect",
        "Apparent movement",
        "Size constancy",
        "Change blindness"
      ],
      "correct": 3,
      "explanation": "正确答案为 D。在木门短暂遮挡视线期间，对话者发生了明显替换，但大量行人（尤其在看手机地图的高认知负荷条件下高达 78%）未察觉这一视觉改变，这是典型的变化盲视（Change blindness），说明注意资源有限时人们对环境细节的变化极其迟钝。A 错在 Cocktail party effect 是选择性注意成功捕捉到个人相关听觉线索（如名字）的能力；B 错在 Apparent movement 是将静止刺激序列知觉为运动（如动画/闪灯）；C 错在 Size constancy 是距离改变时维持物体真实大小不变的恒常知觉。"
    }
  ],
  "psychology:2.2": [
    {
      "term": "Availability heuristic",
      "translation": "可得性启发式",
      "skill": "1.B",
      "rule": "Overestimating rare risks because vivid media examples come rapidly to mind reflects the availability heuristic（因鲜活媒体案例容易浮现而高估小概率风险，属于可得性启发式）。",
      "stem": "After watching a week of dramatic television coverage about a single commercial airplane mechanical failure, Devon cancels his flight and decides to drive 900 miles instead, even though traffic safety statistics show driving that distance carries a substantially higher fatality risk than flying. Devon's judgment best illustrates which cognitive shortcut?",
      "clue": "watching a week of dramatic television coverage about a single commercial airplane mechanical failure",
      "coach": "审题抓手：注意题干触发 Devon 恐惧的直接原因——连续一周戏剧性的电视新闻画面，使空难场景极其容易浮现在脑海中，从而压倒了客观统计概率。对比“鲜活记忆易提取”与“刻板原型匹配”。",
      "options": [
        "Representativeness heuristic",
        "Availability heuristic",
        "Gambler's fallacy",
        "Sunk-cost fallacy"
      ],
      "correct": 1,
      "explanation": "正确答案为 B。连续一周的震撼新闻让飞机故障的鲜活实例在 Devon 脑中极易提取，导致他高估了坐飞机的客观风险而选择实际上更危险的自驾，这是典型的可得性启发式（Availability heuristic）。A 错在 Representativeness heuristic 是依据某对象与原型的相似性判断类别归属；C 错在 Gambler's fallacy 是误认为独立随机事件连续出现某种结果后下一次会反转；D 错在 Sunk-cost fallacy 是因舍不得已投入的不可收回成本而继续原计划（恰恰相反，Devon 主动取消了机票）。"
    },
    {
      "term": "Framing effect & Experimental design",
      "translation": "框架效应与实验设计辨析",
      "skill": "2.A",
      "rule": "Randomly assigning participants to identically equivalent wording conditions (survival vs. mortality) is an experiment demonstrating the framing effect（将参与者随机分配至等价的正负表述组属于实验法，用于检验框架效应）。",
      "stem": "A psychologist randomly assigned 200 adult volunteers to read one of two descriptions of an identical surgical procedure for a heart condition before choosing whether to recommend it. The results are shown in the table below. Which statement accurately identifies BOTH the research design used and the cognitive phenomenon demonstrated?",
      "clue": "randomly assigned 200 adult volunteers to read one of two descriptions of an identical surgical procedure",
      "table": {
        "columns": [
          "Assigned Wording Condition",
          "Sample Size (n)",
          "Recommended Surgery (%)"
        ],
        "rows": [
          [
            "Gain Frame: \"85% survival rate\"",
            "100",
            "79%"
          ],
          [
            "Loss Frame: \"15% mortality rate\"",
            "100",
            "46%"
          ]
        ]
      },
      "coach": "审题抓手：本题同时考查研究设计识别（Skill 2.A）与认知效应辨析。①看到“randomly assigned”且主动操纵了两种表述条件，立刻锁定研究设计类型；②“85%存活率”与“15%死亡率”数学完全等价，却令推荐率相差 33 个百分点，对应哪个决策偏差？",
      "options": [
        "Correlational study demonstrating the representativeness heuristic",
        "Naturalistic observation demonstrating functional fixedness",
        "Case study demonstrating the sunk-cost fallacy",
        "Experiment demonstrating the framing effect"
      ],
      "correct": 3,
      "explanation": "正确答案为 D。研究者主动操纵了自变量（表述方式：收益框架 vs. 损失框架）并对 200 名志愿者进行了随机分组（Random assignment），因此研究设计为实验法（Experiment），能够得出因果推论；数据表明数学完全等价的“85%存活率”与“15%死亡率”导致推荐率从 79% 骤降至 46%，这正是经典的框架效应（Framing effect）。A、B、C 既错误判定了研究设计（均非实验法），又错误匹配了认知概念。"
    },
    {
      "term": "Functional fixedness",
      "translation": "功能固着与创造性问题解决",
      "skill": "1.B",
      "rule": "Failing to see an unconventional use for an everyday object reflects functional fixedness, which blocks divergent creative problem-solving（看不见日常物品的非常规用途属于功能固着，它会阻碍发散性创造解题）。",
      "stem": "While working in a breezy architectural studio, Lin needs to keep four large blueprints from curling off her drafting table. A heavy metal stapler sits right next to her elbow, yet she walks across the building to search for paperweights because she thinks of the stapler solely as a tool for fastening sheets together. Lin's difficulty best illustrates",
      "clue": "thinks of the stapler solely as a tool for fastening sheets together",
      "coach": "审题抓手：抓住题干关键表述——Lin 只把沉重的金属订书机看作“装订纸张的工具”，完全没有想到它可以临时充当镇纸压住图纸。这是限制创造性思维的哪一种经典障碍？",
      "options": [
        "functional fixedness",
        "algorithmic thinking",
        "accommodation",
        "convergent thinking"
      ],
      "correct": 0,
      "explanation": "正确答案为 A。功能固着（Functional fixedness）指个体把某物体局限在其传统、常规用途上，从而看不到它解决新问题的替代功能（如把重金属订书机当作镇纸），直接妨碍了发散思维与创造力。B 错在 Algorithmic thinking 是按固定步骤逐一排查所有可能解的系统方法；C 错在 Accommodation 是调整认知图式以容纳新信息；D 错在 Convergent thinking 是综合线索收敛到唯一标准答案的思维方式，并非导致忽略订书机替代用途的认知偏差。"
    }
  ],
  "psychology:2.3": [
    {
      "term": "Procedural (implicit) memory",
      "translation": "程序性内隐记忆",
      "skill": "1.A",
      "rule": "Motor and skill memories executed smoothly without conscious verbal explanation exemplify implicit procedural memory（无需意识逐条言语解释即可流畅执行的动作技能属于内隐程序性记忆）。",
      "stem": "Although Elena has not ridden a bicycle in twelve years, she balances effortlessly and pedals down the neighborhood path within seconds of getting back on a bike. When her younger cousin asks her to explain step-by-step how to keep the bicycle upright while turning, Elena struggles to put the exact muscle adjustments into words. Elena's biking skill best illustrates",
      "clue": "balances effortlessly and pedals down the neighborhood path within seconds of getting back on a bike",
      "coach": "审题抓手：抓住两个关键特征——①十二年没骑车仍瞬间恢复流畅动作技能；②很难用语言向表弟解释清楚肌肉协调细节。这属于外显记忆、前瞻性记忆还是内隐程序性记忆？",
      "options": [
        "prospective memory",
        "semantic memory",
        "procedural memory",
        "episodic memory"
      ],
      "correct": 2,
      "explanation": "正确答案为 C。骑自行车属于典型的动作操作技能，即使间隔多年仍能自动执行，且难以用语言清晰描述给他人，符合内隐记忆（Implicit memory）中程序性记忆（Procedural memory）的核心定义。A 错在 Prospective memory 指记住未来要执行的计划任务（如明天吃药）；B 错在 Semantic memory 是易于表述的客观事实知识；D 错在 Episodic memory 是对特定个人过往事件的情景回忆（如记得自己第一次学骑车摔倒的那一天）。"
    },
    {
      "term": "Working memory model",
      "translation": "工作记忆模型子系统协作",
      "skill": "1.A",
      "rule": "The phonological loop handles verbal-auditory input while the visuospatial sketchpad handles mental imagery, allowing dual tasks across separate subsystems to interfere less（语音环路处理言语听觉，视空间画板处理心理图像，跨子系统双任务干扰较小）。",
      "stem": "In a dual-task laboratory study, participants mentally rotate complex three-dimensional block shapes while simultaneously repeating a spoken string of six digits aloud. Compared with participants who must visually track moving dots while mentally rotating the shapes, the digit-repeating group performs significantly better on mental rotation. According to Baddeley's working memory model, why did the digit-repeating group show less interference?",
      "clue": "mentally rotate complex three-dimensional block shapes while simultaneously repeating a spoken string of six digits aloud",
      "coach": "审题抓手：拆解两组任务各自占用的工作记忆通道——“心理旋转三维积木”和“视觉追踪移动圆点”都需要处理视觉空间信息；而“口头复述数字”处理的是听觉言语信息。对照工作记忆三大组件作答。",
      "options": [
        "Repeating digits relies on echoic memory, which completely bypasses the central executive.",
        "Mental rotation uses the visuospatial sketchpad, whereas repeating digits uses the phonological loop, reducing competition within the same subsystem.",
        "Both tasks are processed automatically in long-term procedural memory without engaging working memory.",
        "Mental rotation relies on semantic encoding, whereas repeating digits relies on structural encoding."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。依据 Baddeley 工作记忆模型，心理旋转三维图形依赖视空间画板（Visuospatial sketchpad），而口头复述听到的数字串依赖语音环路（Phonological loop）；两项任务分属不同子系统，中央执行系统可并行协调，故干扰较小；相反，“视觉追踪圆点+三维心理旋转”同时争夺视空间画板的有限资源，导致绩效显著下降。A 错在复述 6 位数字需要主动工作记忆与中央执行系统参与，并非仅靠回声记忆；C 错在复杂心理旋转属于高负荷努力加工而非自动程序性记忆；D 错在混淆了加工层次模型的编码类型。"
    },
    {
      "term": "Levels of processing model & Research design",
      "translation": "加工层次模型与实验研究设计",
      "skill": "2.A",
      "rule": "Random assignment across structural, phonemic, and semantic tasks defines an experiment testing the levels of processing model（将参与者随机分配到结构、语音与语义加工任务属于检验加工层次模型的实验研究）。",
      "stem": "A cognitive researcher randomly assigned 90 college students to three equal groups to view the same 40 target words for two seconds each. Group 1 judged whether each word appeared in capital letters, Group 2 judged whether each word rhymed with a cue word, and Group 3 judged whether each word fit meaningfully into a sentence. Afterward, all groups completed a surprise recall test. Based on the study procedure and data table, which conclusion is most accurate?",
      "clue": "randomly assigned 90 college students to three equal groups to view the same 40 target words",
      "table": {
        "columns": [
          "Assigned Encoding Task",
          "Processing Level",
          "Mean Words Recalled (%)"
        ],
        "rows": [
          [
            "Group 1: Capital letters?",
            "Structural",
            "19%"
          ],
          [
            "Group 2: Rhymes with cue?",
            "Phonemic",
            "45%"
          ],
          [
            "Group 3: Fits in sentence?",
            "Semantic",
            "78%"
          ]
        ]
      },
      "coach": "审题抓手：先看研究方法特征（随机分配 90 人至三个加工条件组），再看表格结果规律（Structural 19% < Phonemic 45% < Semantic 78%）。注意排除把实验说成相关研究、或把加工深度顺序说反的选项。",
      "options": [
        "This experiment demonstrates the levels of processing model, showing that deeper semantic encoding causes substantially higher recall than shallower structural or phonemic encoding.",
        "This correlational study demonstrates the multi-store model, showing that echoic memory holds more words than iconic memory.",
        "This quasi-experiment demonstrates automatic processing, showing that capital-letter judgments require greater effort than sentence judgments.",
        "This naturalistic observation demonstrates long-term potentiation, showing that repeating words aloud is superior to analyzing meaning."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。研究者将 90 名学生随机分配（Random assignment）至三个不同编码任务组并保持词表和呈现时间恒定，因此这是一项真正的实验（Experiment）；数据呈现 19%（结构加工）< 45%（语音加工）< 78%（语义加工）的显著递增，精准支持加工层次模型（Levels of processing model）关于“语义深加工产生最佳记忆保持”的核心预测。B 错在研究有随机分组与自变量操纵，不是相关研究，且未比较回声与图像记忆；C 错在已随机分组不是准实验，且数据表明语义加工而非大写判断回忆率最高；D 错在实验室控制任务并非自然观察法，且结论与数据相反。"
    }
  ],
  "psychology:2.4": [
    {
      "term": "Method of loci",
      "translation": "位置记忆法（助记策略）",
      "skill": "1.A",
      "rule": "Mentally placing items to be remembered along familiar physical landmarks exemplifies the method of loci mnemonic（将待记内容想象放置在熟悉空间地标上属于位置记忆法）。",
      "stem": "To memorize the twelve cranial nerves in order for an anatomy exam, Priya imagines walking through her childhood home and picturing the first nerve resting on the front doormat, the second hanging on the coat rack, the third sitting on the kitchen stove, and so on through each room. Which encoding strategy is Priya using?",
      "clue": "imagines walking through her childhood home and picturing the first nerve resting on the front doormat",
      "coach": "审题抓手：聚焦 Priya 的具体操作——在脑海中沿着童年故居的房间路线，将每条脑神经依次“摆放在”门垫、衣架、炉灶等熟悉地点。对照 2024 CED 中明确点名的空间助记法名称。",
      "options": [
        "Massed practice",
        "Chunking into numerical blocks",
        "The recency effect",
        "The method of loci"
      ],
      "correct": 3,
      "explanation": "正确答案为 D。位置记忆法（Method of loci）是一种经典的空间助记法（Mnemonic device），学习者将待记忆条目依次与熟悉空间路线中的具体地点建立鲜活视觉联结，从而极大提高编码与有序提取效率。A 错在 Massed practice 是把学习时间集中成一整块突击背诵；B 错在 Chunking 是把碎片合并成更少的有意义单元，而非空间定位；C 错在 Recency effect 是列表末尾条目更容易回忆的呈现顺序效应。"
    },
    {
      "term": "Spacing effect & Experimental design evaluation",
      "translation": "间隔效应实验的混淆变量评估",
      "skill": "2.B",
      "rule": "Comparing preexisting intact classes without random assignment introduces confounding variables that undermine causal conclusions about the spacing effect（未经随机分组直接比较既有班级会引入混淆变量，削弱间隔效应的因果结论）。",
      "stem": "A psychology teacher wants to test whether distributed practice improves vocabulary retention more than massed practice. She assigns her first-period Honors AP Spanish class to study 20 minutes per day for six days, and assigns her sixth-period introductory Spanish class to study for 120 minutes in one evening. Both classes take the same vocabulary test the next morning, and the Honors class scores significantly higher. Which methodological flaw most seriously limits the teacher's causal conclusion?",
      "clue": "assigns her first-period Honors AP Spanish class to study 20 minutes per day for six days, and assigns her sixth-period introductory Spanish class",
      "coach": "审题抓手：本题测试技能 2.B（评估实验设计要素）。虽然两组总学习时长都是 120 分钟，但请仔细检查分组方式——第一组是“荣誉 AP 西语班”，第二组是“入门西语班”！这破坏了真实验的哪一项关键控制？",
      "options": [
        "The two groups spent unequal total amounts of time studying the vocabulary list.",
        "Lack of random assignment introduced confounding variables such as prior language proficiency and time of day.",
        "Using an identical vocabulary test for both groups violated test standardization.",
        "Having students study for six days introduced the recency effect in the Honors class."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。尽管两组总学习时间相等（均为 120 分钟），但教师直接沿用了两个既有班级而未实施随机分组（Random assignment），导致先验西语基础（Honors AP vs. Introductory）、学习动机以及上课时段（第一节 vs. 第六节）成为严重的混淆变量（Confounding variables），无法断定高分究竟来自间隔练习还是学生原有水平差异。A 错在 20 × 6 = 120 分钟，两组总时长相等；C 错在使用相同测试恰恰保证了标准化控制；D 错在近因效应针对列表末尾条目，与 6 天分散学习的分组缺陷无关。"
    },
    {
      "term": "Chunking & Descriptive statistics",
      "translation": "组块化编码与描述统计计算",
      "skill": "3.B",
      "rule": "Calculate the median from the middle value of the ordered data and range as max minus min; an extreme high outlier pulls the mean upward above the median（排序取中值算中位数、最大减最小算极差；极端高异常值会将均值拉高于中位数）。",
      "stem": "In a memory-encoding study, nine participants in a chunking condition and nine participants in an unchunked control condition attempted to recall a 24-digit sequence after 30 seconds of study. Their ordered recall scores are shown in the table below. What are the median and range of the chunking group, and why is the median preferred over the mean to summarize that group's typical performance?",
      "clue": "median and range of the chunking group, and why is the median preferred over the mean",
      "table": {
        "columns": [
          "Condition (n = 9)",
          "Ordered Digits Recalled",
          "Mean"
        ],
        "rows": [
          [
            "Unchunked Control",
            "5, 5, 6, 6, 7, 7, 8, 9, 10",
            "7.0"
          ],
          [
            "Chunking Group",
            "8, 10, 11, 12, 12, 13, 14, 15, 22",
            "13.0"
          ]
        ]
      },
      "coach": "审题抓手：先对 Chunking Group 的 9 个已排序数据动手算两项指标：①共 9 个数，第 5 个数即中位数（Median）；②极差（Range）= 最大值 − 最小值。再观察极高分 22 对均值（13.0）与分布偏态的影响。",
      "options": [
        "Median = 13 and Range = 14; the mean is less affected than the median by extreme scores.",
        "Median = 12 and Range = 12; the distribution is negatively skewed by the lowest score of 8.",
        "Median = 12 and Range = 14; the high outlier score of 22 pulls the mean upward to 13.0, creating a positive skew.",
        "Median = 11.5 and Range = 22; the median equals half of the maximum score when sample size is odd."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。Chunking Group 已按升序排列的 9 个数据为 8, 10, 11, 12, 12, 13, 14, 15, 22：①由于 n = 9，第 5 个数即中位数 Median = 12；②极差 Range = 22 − 8 = 14；③均值 x̄ = (8 + 10 + 11 + 12 + 12 + 13 + 14 + 15 + 22) / 9 = 117 / 9 = 13.0，由于存在明显偏高的异常值 22（正偏态 Positive skew），均值被向上拉偏，因此中位数 12 比均值更能准确反映该组典型表现。A 错在算错中位数且说反了异常值对均值的影响；B 错在极差误算为 12 且偏态方向说反；D 错在将极差误当作最大值且中位数计算错误。"
    }
  ],
  "psychology:2.5": [
    {
      "term": "Anterograde amnesia",
      "translation": "顺行性遗忘",
      "skill": "1.A",
      "rule": "Inability to form new explicit long-term memories after brain injury while retaining pre-injury memories defines anterograde amnesia（脑损伤后无法形成新外显长时记忆但保留伤前旧记忆属于顺行性遗忘）。",
      "stem": "Following severe encephalitis that damaged both hippocampi, Marcus can accurately describe his high school graduation and childhood vacations from twenty years ago, and he steadily improves at solving a mirror-tracing motor puzzle across five daily sessions. However, each time his neurologist re-enters the room after a ten-minute break, Marcus greets her as if they have never met and has no recollection of ever attempting the puzzle. Marcus is most clearly experiencing",
      "clue": "greets her as if they have never met and has no recollection of ever attempting the puzzle",
      "coach": "审题抓手：画出脑炎发病的时间分界线——二十年前的旧记忆完好无损，但发病之后新发生的会面与做题经历每隔十分钟就无法转入外显长时记忆（尽管手部运动技能有进步）。这属于哪类遗忘症？",
      "options": [
        "anterograde amnesia",
        "retrograde amnesia",
        "infantile amnesia",
        "highly superior autobiographical memory"
      ],
      "correct": 0,
      "explanation": "正确答案为 A。Marcus 因双侧海马体受损，能够清晰回忆二十年前（病前）的旧记忆，也能在镜像描图这一内隐程序性技能上取得进步，却无法在病后将新认识的医生和刚做过的任务巩固为新的外显长时记忆，这是经典的顺行性遗忘（Anterograde amnesia）。B 错在 Retrograde amnesia 表现为丢失病前已有记忆，而 Marcus 的童年与高中记忆完好；C 错在 Infantile amnesia 指成年人难以回忆三岁前婴幼儿经历；D 错在 HSAM 指极其超常的个人自传体记忆能力，与症状完全相反。"
    },
    {
      "term": "Elaborative rehearsal & Autobiographical memory",
      "translation": "精细复述与自传体记忆",
      "skill": "1.A",
      "rule": "Linking new terms to meaning and personal life experiences uses elaborative rehearsal and autobiographical connection to strengthen long-term storage（将新术语与词义及个人经历相联结，借助精细复述与自传体记忆显著增强长时存储）。",
      "stem": "While preparing for a psychology exam, Jordan tries two study techniques. For Unit 1 terms, he repeats each textbook definition aloud ten times without pausing. For Unit 2 terms, he explains each concept in his own words and connects every term to a specific personal event from his own life. Two weeks later, Jordan remembers far more Unit 2 terms than Unit 1 terms. Which explanation best accounts for this difference?",
      "clue": "explains each concept in his own words and connects every term to a specific personal event from his own life",
      "coach": "审题抓手：对比两种复习策略——Unit 1 是机械大声重复十遍（浅层维持），Unit 2 是用自己的话阐释含义并挂钩个人真实生活事件。这对应 2024 CED 中哪一组核心存储机制？",
      "options": [
        "Maintenance rehearsal of Unit 2 terms enlarged the capacity of iconic sensory memory.",
        "Echoic memory preserved Unit 2 definitions longer because they were spoken aloud.",
        "Elaborative rehearsal and autobiographical connections promoted deeper consolidation of Unit 2 terms into long-term memory.",
        "Infantile amnesia selectively erased the Unit 1 terms from working memory."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。Jordan 在复习 Unit 2 时既用自己的话深度加工词义（Elaborative rehearsal 精细复述），又将其与自身生活事件绑定（Autobiographical memory 自传体/自我参照联结），大幅促进了长时记忆巩固；相反，Unit 1 仅靠机械复读（Maintenance rehearsal），只能短时维持而难以长久留存。A 错在把精细复述错称作维持性复述，且图像记忆容量无法借此扩大；B 错在回声记忆仅持续 2–4 秒，无法解释两周后的差异，且大声朗读的是 Unit 1；D 错在婴儿期遗忘仅涉及婴幼儿期记忆。"
    },
    {
      "term": "HSAM & Non-experimental case study evaluation",
      "translation": "超强自传体记忆与个案研究局限性",
      "skill": "2.C",
      "rule": "A case study of a rare HSAM individual cannot establish universal biological causation or generalize to the broader population（针对罕见超强自传体记忆个体的个案研究无法确立普适因果关系或直接推广至一般人群）。",
      "stem": "A memory researcher conducts an intensive two-year investigation of a single adult, \"Patient J.R.,\" who exhibits highly superior autobiographical memory (HSAM). The researcher verifies J.R.'s recall against archived newspapers and compares J.R.'s calendar-date recall accuracy and brain-scan findings with average scores from a small comparison group, as summarized below. Which limitation of the researcher's non-experimental methodology is most important when interpreting these findings?",
      "clue": "intensive two-year investigation of a single adult, \"Patient J.R.,\" who exhibits highly superior autobiographical memory",
      "table": {
        "columns": [
          "Assessment Measure",
          "Patient J.R. (n = 1)",
          "Comparison Mean (n = 10)"
        ],
        "rows": [
          [
            "Verified Personal Calendar Dates (%)",
            "96%",
            "14%"
          ],
          [
            "Unrelated Word-List Recall (%)",
            "52%",
            "50%"
          ],
          [
            "Uncinate Fasciculus White-Matter Density",
            "Markedly elevated",
            "Typical range"
          ]
        ]
      },
      "coach": "审题抓手：本题测试技能 2.C（评估非实验研究设计要素）。研究者历时两年深度追踪单一个体 Patient J.R.（n = 1），这是哪种非实验方法？面对单一个案与脑扫描相关数据，研究者绝不能犯哪一种推论越界错误？",
      "options": [
        "Because the researcher failed to randomly assign J.R. to a placebo condition, the calendar verification test is unreliable.",
        "Because J.R. scored 52% on word-list recall, the study proves that HSAM impairs working memory.",
        "Because the study used naturalistic observation, J.R.'s recall scores were inflated by experimenter bias.",
        "Because the study is a case study of one atypical individual, the findings cannot be generalized to the general population or prove that the brain difference caused HSAM."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。对单一名罕见个体 Patient J.R. 进行深入追踪属于非实验方法中的个案研究（Case study）。尽管该研究极具启发价值（且有趣地显示 J.R. 在无关词表记忆上仅与常人相当），但由于仅研究了一名极度特殊的个体且未操纵脑结构变量，其结果既不能推广到普通人群（Low generalizability），也无法证明更高的白质密度是导致 HSAM 的原因（也可能是多年频繁回忆个人经历反向塑造了脑结构）。A 错在 HSAM 无法也不应实施安慰剂随机分配，且这与日期核验信度无关；B 错在 52% 与对照组 50% 几乎相同，并未受损；C 错在本研究是有结构测试与脑成像的个案研究而非自然观察。"
    }
  ],
  "psychology:2.6": [
    {
      "term": "Serial position curve & Retrieval",
      "translation": "系列位置曲线的延迟提取解读",
      "skill": "3.C",
      "rule": "A 30-second distractor delay eliminates the recency effect (STM) while preserving the primacy effect (LTM)（30 秒分心延迟会消除依赖短时记忆的近因效应，而保留已入长时记忆的首因效应）。",
      "stem": "A cognitive psychologist read a 15-word list aloud to two randomly assigned groups of participants. One group completed free recall immediately after the final word, whereas the second group counted backward by threes for 30 seconds before recalling the list. The resulting recall percentages by word position are displayed in the graph. Which conclusion is best supported by the data?",
      "clue": "counted backward by threes for 30 seconds before recalling the list",
      "figure": "psych-fig-serial-pos",
      "coach": "审题抓手：仔细观察图中两条曲线在首段（Word Position 1–4）与尾段（Word Position 12–15）的对比：30 秒倒数分心任务后，哪一段几乎纹丝不动（约 82%）？哪一段从约 80% 骤降至约 25%？思考这两段各自依赖哪种记忆存储系统。",
      "options": [
        "The 30-second counting delay caused retroactive interference that selectively erased the first four words while sparing the final four words.",
        "Primacy persisted because early words entered long-term memory, whereas recency vanished as the delay displaced final words from short-term memory.",
        "Both the primacy and recency effects depend solely on echoic sensory memory, which automatically retains words for 30 seconds without rehearsal.",
        "Counting backward provided strong context-dependent retrieval cues that boosted recall of middle-of-the-list words above 80%."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。图中两条曲线对比鲜明：30 秒倒数任务后，位置 1–4 的回忆率仍稳定在约 82%（首因效应 Primacy effect 得以保留），说明最先呈现的词已通过充分复述编码并存储进长时记忆（LTM）；而位置 12–15 的回忆率从约 80% 暴跌至约 25%（近因效应 Recency effect 消失），说明末尾词汇原本仅暂存于短时/工作记忆（STM）中，在 30 秒倒数分心任务中被迅速置换清除。A 错在结论与曲线完全相反（被消除的是末尾而非开头）；C 错在回声记忆仅存 2–4 秒，且不能解释首因与近因的分离；D 错在图中中间词回忆率仍处于低谷，并未升至 80% 以上。"
    },
    {
      "term": "Context-dependent memory",
      "translation": "情境依赖记忆",
      "skill": "1.A",
      "rule": "Matching the external physical environment between encoding and testing enhances retrieval via context-dependent memory（编码与测试处于相同的外部物理环境可通过情境依赖记忆提升提取成绩）。",
      "stem": "In a classic memory experiment modeled on scuba-diving studies, swimmers learned a list of 40 words either while sitting on a quiet pool deck or while submerged underwater using waterproof tablets. The next day, half of each group was tested in the same location where they had studied, and the other half was tested in the opposite location. Participants recalled roughly 40% more words when tested in the same physical environment where they learned the list. These findings best illustrate",
      "clue": "tested in the same physical environment where they learned the list",
      "coach": "审题抓手：聚焦提升回忆成绩的匹配维度——不是药物/咖啡因等体内生理状态，也不是喜怒哀乐的情绪状态，而是“泳池甲板 vs. 水下”这一外部物理空间是否与学习时一致。",
      "options": [
        "mood-congruent memory",
        "state-dependent memory",
        "the testing effect",
        "context-dependent memory"
      ],
      "correct": 3,
      "explanation": "正确答案为 D。当提取时的外部物理环境（泳池甲板或水下）与最初编码时的物理环境一致时，环境特征成为有效的提取线索，显著提升自由回忆成绩，这是经典的情境依赖记忆（Context-dependent memory，源自 Godden & Baddeley 的潜水员研究）。A 错在 Mood-congruent memory 涉及情绪色彩一致（如悲伤时更易回忆悲伤往事）；B 错在 State-dependent memory 涉及体内生理/化学状态一致（如咖啡因或醉酒状态）；C 错在 Testing effect 强调自测练习优于被动重读，与地点匹配无关。"
    },
    {
      "term": "Testing effect & Metacognition",
      "translation": "测试效应与元认知偏差",
      "skill": "3.A",
      "rule": "Active retrieval practice yields stronger delayed retention than passive rereading, even when rereaders hold inflated metacognitive confidence（即便重读者表现出过高的元认知自信，主动提取练习在延迟测试中的长时留存率仍显著更高）。",
      "stem": "Researchers randomly assigned students reading a science passage to either a Repeated Study group (four consecutive reading periods) or a Retrieval Practice group (one reading period followed by three closed-book free-recall quizzes). After finishing, students predicted how much they would remember one week later, and all took a final test after 5 minutes and again after 1 week. Based on the data table, which pair of memory concepts is best illustrated?",
      "clue": "predicted how much they would remember one week later, and all took a final test after 5 minutes and again after 1 week",
      "table": {
        "columns": [
          "Study Condition",
          "Predicted 1-Week Recall (%)",
          "5-Minute Test (%)",
          "1-Week Delayed Test (%)"
        ],
        "rows": [
          [
            "Repeated Study (Read x 4)",
            "78%",
            "81%",
            "40%"
          ],
          [
            "Retrieval Practice (Read + 3 Quizzes)",
            "56%",
            "75%",
            "68%"
          ]
        ]
      },
      "coach": "审题抓手：逐列对比表格中的两大反差：①“1-Week Delayed Test”列显示闭卷自测组（68%）远超反复重读组（40%）；②“Predicted 1-Week Recall”列显示反复重读组盲目预测自己能记住 78%（实际仅 40%），反映其对自己学习效果的自我评估失准。",
      "options": [
        "The testing effect and inaccurate metacognitive monitoring",
        "State-dependent memory and procedural consolidation",
        "Recognition superiority and proactive interference",
        "Method of loci and echoic memory decay"
      ],
      "correct": 0,
      "explanation": "正确答案为 A。表格呈现出两大核心现象：①尽管 5 分钟即时测验中反复重读组略高（81% vs. 75%），但一周后的延迟测验中提取练习组高达 68%，远超重读组的 40%，强有力地证明了测试效应（Testing effect / Retrieval practice）；②重读组因文本流畅感高而过度乐观地预测自己一周后能记住 78%（高出实际成绩 38 个百分点），体现了不准确的元认知监控（Metacognition）。B、C、D 中的概念均未在实验操纵或表格数据中体现。"
    }
  ],
  "psychology:2.7": [
    {
      "term": "Proactive interference",
      "translation": "前摄干扰",
      "skill": "1.A",
      "rule": "When previously learned old information disrupts recall of newly learned information, proactive interference has occurred（先前学过的旧信息阻碍新信息的提取属于前摄干扰）。",
      "stem": "At the start of her senior year, Maya is assigned a new gym locker with a three-number combination. During the first two weeks of school, she repeatedly dials the combination from her junior-year locker by mistake and struggles to remember the new sequence. Maya's difficulty best exemplifies",
      "clue": "repeatedly dials the combination from her junior-year locker by mistake and struggles to remember the new sequence",
      "coach": "审题抓手：套用 PORN 口诀先找“受害者”——Maya 想不起来的是“高三新密码”（New），出来捣乱的是“高二旧密码”（Old）。旧干扰新，对应哪一种干扰？",
      "options": [
        "retroactive interference",
        "source amnesia",
        "proactive interference",
        "encoding failure"
      ],
      "correct": 2,
      "explanation": "正确答案为 C。高二使用了一年的旧锁密码（Old information）向前干扰了高三新分配密码（New information）的回忆，即“旧干扰新”，这是典型的前摄干扰（Proactive interference）。A 错在 Retroactive interference 是新信息向后干扰旧信息（例如熟记高三新密码后彻底忘了高二旧密码）；B 错在 Source amnesia 指混淆或忘记记忆的来源出处；D 错在 Encoding failure 指新密码从未被编码过，而题干强调的是旧密码不断冒出来干扰新密码的提取。"
    },
    {
      "term": "Misinformation effect & Experimental elements",
      "translation": "误导信息效应与实验变量评估",
      "skill": "2.B",
      "rule": "Manipulating post-event question wording across randomly assigned groups isolates the misinformation effect as the cause of altered eyewitness reports（通过随机分组操纵事后提问措辞，可验证误导信息效应对目击记忆的因果扭曲）。",
      "stem": "After all participants watched the same 30-second video of a two-car traffic collision containing no broken glass, a researcher randomly assigned them to three groups differing only in a single verb used in the post-video question: \"How fast were the cars going when they [contacted / bumped / smashed into] each other?\" One week later, participants answered whether they saw broken glass in the video. Based on the experimental design and data table, which evaluation is most accurate?",
      "clue": "differing only in a single verb used in the post-video question",
      "table": {
        "columns": [
          "Assigned Verb Condition (IV)",
          "Mean Estimated Speed (mph)",
          "Falsely Reported Broken Glass 1 Week Later (%)"
        ],
        "rows": [
          [
            "\"Contacted\"",
            "31",
            "12%"
          ],
          [
            "\"Bumped\"",
            "38",
            "16%"
          ],
          [
            "\"Smashed into\"",
            "41",
            "32%"
          ]
        ]
      },
      "coach": "审题抓手：结合实验设计与数据表审题——视频中原本根本没有碎玻璃，唯一操纵的变量是事后提问里的单个动词，结果“smashed into”组估算车速最高（41 mph）且一周后高达 32% 虚假报告看见碎玻璃。判断自变量、因变量与记忆效应的正确配对。",
      "options": [
        "The verb wording is the independent variable, and the elevated false reports of broken glass in the \"smashed into\" group demonstrate the misinformation effect.",
        "The speed estimate is the independent variable, and the data demonstrate the tip-of-the-tongue phenomenon.",
        "Because participants watched the exact same video, the study lacks a control condition and cannot test constructive memory.",
        "The 32% false-report rate demonstrates repression caused by viewing a distressing traffic collision."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。研究者随机分配参与者并仅操纵事后提问中的动词强度（contacted / bumped / smashed into），因此动词措辞为自变量（Independent variable），车速估算值与一周后是否虚假报告碎玻璃为因变量（Dependent variables）；“smashed into”组高达 32% 虚构出并不存在的碎玻璃，经典验证了事后诱导信息改写原始记忆的误导信息效应（Misinformation effect）。B 错在混淆了自变量与因变量，且与舌尖效应无关；C 错在所有被试观看相同视频正是保持恒定的控制程序，不同动词组之间已构成实验对照；D 错在数据反映的是事后语言诱导虚构了新细节，而非精神动力学所说的遗忘创伤（压抑）。"
    },
    {
      "term": "Imagination inflation & Source amnesia",
      "translation": "想象膨胀与来源失忆的可辩护主张",
      "skill": "4.A",
      "rule": "Repeatedly imagining a fictitious event increases false belief via imagination inflation, often accompanied by source amnesia regarding where the memory originated（反复想象虚构事件会借由想象膨胀提升虚假确信度，并常伴随混淆记忆出处的来源失忆）。",
      "stem": "In a constructive-memory study, adult participants were asked to vividly imagine several childhood events—including an event their parents confirmed had never happened, such as taking a hot-air balloon ride at age five. After three guided imagination sessions across two weeks, nearly half of the participants reported believing the balloon ride had truly occurred and claimed they remembered seeing a family photograph of it. Which defensible claim is best supported by these findings?",
      "clue": "After three guided imagination sessions across two weeks, nearly half of the participants reported believing the balloon ride had truly occurred",
      "coach": "审题抓手：本题测试技能 4.A（提出可辩护主张）。核心事实有二：①反复生动想象一件从未发生过的童年事件后，近半数成年人开始信以为真；②他们还把脑海里的画面错归功于“看过家庭照片”。锁定同时概括这两种重构失真机制的主张。",
      "options": [
        "Childhood episodic memories are permanently recorded with photographic accuracy and cannot be altered once consolidated.",
        "Repeatedly visualizing a fictional scenario can generate false memories through imagination inflation and lead individuals to misattribute those mental images via source amnesia.",
        "Adult participants remembered a real forgotten balloon ride because guided imagination reversed infantile amnesia.",
        "Forgetting follows a linear decline over two weeks unless participants rehearse memories with maintenance rehearsal."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。参与者原本未经历过热气球之旅，但经过三轮引导想象后，近半数人开始坚信该事件真实发生，体现了想象膨胀（Imagination inflation）；他们还把实验引导产生的心理表象错误归因于“见过家庭照片”，体现了来源失忆（Source amnesia），两者共同印证了记忆的建构性（Constructive memory）。A 错在记忆并非永久精准的照相式记录；C 错在父母已证实该事件从未发生，并非恢复真实记忆；D 错在艾宾浩斯遗忘曲线呈先陡降后趋平的非线性形态，且与本研究机制无关。"
    }
  ],
  "psychology:2.8": [
    {
      "term": "Normal distribution & Percentile rank",
      "translation": "智商正态分布与百分位计算",
      "skill": "3.B",
      "rule": "In a normal IQ distribution (mean = 100, SD = 15), 68% score between 85 and 115, leaving 16% above 115 (84th percentile)（均值 100、标准差 15 的正态分布中，85–115 占 68%，故高于 115 占 16%，对应第 84 百分位）。",
      "stem": "A modern standardized intelligence test is normed to follow the normal distribution shown in the figure, with a mean of 100 and a standard deviation of 15. If a test-taker earns a score of 115, approximately what percentage of the standardization sample scored higher than this individual, and what is the test-taker's approximate percentile rank?",
      "clue": "earns a score of 115, approximately what percentage of the standardization sample scored higher",
      "figure": "psych-fig-iq-bell",
      "coach": "审题抓手：先在钟形曲线上定位分数 115（恰好为 μ + 1σ）。图中标明 85 至 115 之间占 68%，利用正态曲线的左右完全对称性，算出总尾部 32% 分摊到右尾（>115）的比例，以及低于等于 115 的累计百分位。",
      "options": [
        "Approximately 32% scored higher; roughly the 68th percentile",
        "Approximately 5% scored higher; roughly the 95th percentile",
        "Approximately 34% scored higher; roughly the 66th percentile",
        "Approximately 16% scored higher; roughly the 84th percentile"
      ],
      "correct": 3,
      "explanation": "正确答案为 D。在均值 μ = 100、标准差 σ = 15 的正态分布中，分数 115 位于 +1σ 处。85 至 115（μ ± 1σ）覆盖 68% 的人群，其余 32% 对称分布在左右两尾，即低于 85 占 16%、高于 115 占 16%。因此约 16% 的常模样本得分高于 115，而得分在 115 及以下的比例为 50% + 34% = 84%，对应第 84 百分位。A 错在未将双侧尾部 32% 除以 2；B 错在把 +1σ（115）与 +2σ（130，双尾外合占 5%）混淆；C 错在把 100 至 115 之间的 34% 误当作高于 115 的右尾比例。"
    },
    {
      "term": "Reliability vs. Predictive validity",
      "translation": "高信度与低预测效度的辨析",
      "skill": "3.A",
      "rule": "High test-retest and split-half correlations show strong reliability, whereas a near-zero correlation with future outcomes indicates low predictive validity（高重测与分半相关代表高信度，但与未来绩效接近零相关表明低预测效度）。",
      "stem": "A testing company pilots a new college aptitude test with 70 incoming students and evaluates its psychometric properties before releasing it nationwide. The validation summary appears in the table below. Which conclusion is best supported by these psychometric data?",
      "clue": "evaluates its psychometric properties before releasing it nationwide",
      "table": {
        "columns": [
          "Psychometric Evaluation",
          "Correlation (r)",
          "Statistical Significance"
        ],
        "rows": [
          [
            "Test-retest (4-week interval)",
            "+0.92",
            "p < 0.001"
          ],
          [
            "Split-half (odd vs. even items)",
            "+0.90",
            "p < 0.001"
          ],
          [
            "Correlation with first-year college GPA",
            "+0.06",
            "p = 0.62 (not significant)"
          ]
        ]
      },
      "coach": "审题抓手：逐行解读表格中的三个相关系数：①4 周重测（r = +0.92）与奇偶分半（r = +0.90）衡量的是哪项指标？②测验分与大一 GPA 的相关（r = +0.06, p = 0.62）衡量的又是哪项指标？回忆“可靠但不准确”的经典区分。",
      "options": [
        "The test has low reliability but high predictive validity.",
        "The test has high reliability but low predictive validity.",
        "The test has both high construct validity and high predictive validity.",
        "The test failed standardization because its correlation with GPA is positive."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。重测相关 r = +0.92 与分半相关 r = +0.90（均 p < 0.001）表明该测验得分高度稳定一致，具有极高的信度（High reliability）；但作为旨在预测大学学业表现的能力倾向测验，其与大一 GPA 的相关仅为 r = +0.06（p = 0.62，统计不显著），表明它几乎无法预测未来学业成绩，预测效度极低（Low predictive validity）。这印证了“高信度并不自动保证高效度”。A 说反了信度与效度；C 与极低的 GPA 相关直接矛盾；D 错在标准化关注施测程序统一与常模建立，且 +0.06 是统计不显著的微弱相关。"
    },
    {
      "term": "Flynn effect & Within-group vs. Between-group variance",
      "translation": "弗林效应与组内组间差异的科学反驳",
      "skill": "4.B",
      "rule": "Rapid generational IQ gains (Flynn effect) and greater within-group than between-group variation provide empirical evidence against purely genetic explanations of group score gaps（弗林效应揭示的跨代快速升分以及组内差异大于组间差异的事实，有力反驳了群体均分差距纯属遗传决定的观点）。",
      "stem": "In a public policy debate, a commentator argues that a 9-point gap in average standardized intelligence scores between students from a wealthy urban district and an underfunded rural region proves that intelligence differences between groups are fixed by genetics and cannot be narrowed by educational policy. Which scientifically grounded reasoning best refutes this claim?",
      "clue": "proves that intelligence differences between groups are fixed by genetics and cannot be narrowed by educational policy",
      "coach": "审题抓手：本题测试技能 4.B（以科学实证反驳给定论断，契合新考纲 EBQ 思维）。找出哪两项 2024 CED 核心实证发现直接说明：环境资源深刻塑造智商测验表现，且群体间均分差距远不能归结为不可改变的基因差异。",
      "options": [
        "Ratio IQ scores always increase as chronological age rises, so adults automatically outscore children regardless of schooling.",
        "Because aptitude tests measure only fixed personality traits, standardized scores cannot reflect environmental conditions.",
        "Generational Flynn effect gains and far greater within-group than between-group IQ variation demonstrate strong environmental influence.",
        "Students with a fixed mindset consistently outperform students with a growth mindset when funding disparities are removed."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。两项强有力的实证证据直接反驳了该评论者的遗传决定论主张：①弗林效应（Flynn effect）表明在短短几代人内（远不足以发生人类基因库突变），伴随营养、医疗、教育质量和社会经济条件改善，人群智商测验平均分显著上升；②统计规律显示，群体内部个体之间的智商差异远大于不同群体均分之间的差异（Within-group variation > Between-group variation），贫困与教育资源不公显著拉低了欠发达地区学生的分数，说明改善教育与社会条件能有效缩小差距。A 错在比率智商并非随年龄自动上升；B 错在能力倾向测验并不测固定人格特质，且受环境显著影响；D 错在实证研究表明成长型思维（Growth mindset）而非固定型思维更能促进面对挑战时的学业韧性与进步。"
    }
  ],
  "psychology:3.1": [
    {
      "term": "Continuous vs. Discontinuous Development",
      "translation": "连续性发展与阶段性发展",
      "skill": "1.A",
      "rule": "平滑渐进量变 = Continuous；分立阶段质变 = Discontinuous。",
      "stem": "Dr. Morales proposes that children's reasoning transforms abruptly at distinct ages as they reorganize their mental frameworks into qualitatively new ways of thinking. In contrast, Dr. Chen argues that reasoning improves gradually through the steady accumulation of memory capacity and processing efficiency. Their disagreement directly reflects which enduring theme in developmental psychology?",
      "clue": "transforms abruptly at distinct ages",
      "coach": "先抓两位心理学家争论的焦点：一方强调“在不同年龄发生质的跃迁（abruptly, qualitatively new）”，另一方强调“稳步渐进累积（gradually, steady accumulation）”，对应三大发展主题中的哪一组？",
      "options": [
        "Continuous versus discontinuous stages of development",
        "Stability versus change across the lifespan",
        "Nature versus nurture influences on behavior",
        "Cross-sectional versus longitudinal research designs"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。Dr. Morales 认为认知在特定年龄发生质的突跃（discontinuous stages，阶段性/不连续发展，如皮亚杰理论），而 Dr. Chen 认为能力通过记忆与加工效率平滑累积（continuous，连续性发展），这正是连续性与阶段性发展（Continuous vs. discontinuous）的核心争论。B 错在 stability vs. change 讨论特质一生是否保持不变，而非变化路径是渐进还是分阶段；C 错在题干未比较遗传基因与环境因素；D 错在横断与纵向属于研究方法设计，而非发展心理学的理论主题。"
    },
    {
      "term": "Cross-Sectional Design & Cohort Effects",
      "translation": "横断研究与队列效应",
      "skill": "2.A",
      "rule": "同一时间测多个年龄组 = Cross-sectional，最大混淆是 Cohort effects。",
      "stem": "In 2025, a developmental psychologist measured digital multitasking performance across four age groups during a single testing session, obtaining the mean accuracy scores shown in the table. Based on these results, the researcher concluded that biological aging causes a steady decline in multitasking ability. Which research design did the psychologist use, and what major limitation undermines this conclusion?",
      "clue": "during a single testing session",
      "table": {
        "columns": [
          "Age Group (Tested in 2025)",
          "Sample Size (n)",
          "Mean Multitasking Score (0–100)"
        ],
        "rows": [
          [
            "20–29 years",
            "60",
            "82"
          ],
          [
            "40–49 years",
            "60",
            "68"
          ],
          [
            "60–69 years",
            "60",
            "49"
          ],
          [
            "80–89 years",
            "60",
            "31"
          ]
        ]
      },
      "coach": "观察表格标题和题干时间词：所有四个年龄组都是在 2025 年“单次测试”中完成的！这种设计叫什么？为什么不能仅凭 80–89 岁组分数低就断言是“生理衰老”导致的？",
      "options": [
        "Longitudinal design; participant attrition likely inflated the scores of younger adults.",
        "Experimental design; random assignment to age groups failed to control for practice effects.",
        "Cross-sectional design; cohort differences in lifelong exposure to digital technology confound the effect of age.",
        "Naturalistic observation; observer bias prevented accurate scoring across the four age groups."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。研究者在 2025 年同一时间点比较四个不同年龄组，属于典型的横断研究（Cross-sectional design）。由于 20–29 岁组自幼成长在智能手机与数字多任务环境中，而 80–89 岁组终生数字接触有限，代际经历差异即队列效应（Cohort effect）与生理年龄完全混淆，不能据此断言纯粹由生理衰老导致。A 错在未跨多年追踪同一批人，不是纵向设计；B 错在年龄无法随机分配，不是真实验；D 错在这是标准化测验得分，并非自然观察法。"
    },
    {
      "term": "Longitudinal Design & Selective Attrition",
      "translation": "纵向研究与选择性流失",
      "skill": "2.C",
      "rule": "长期追踪同一群体若特定子群大量退出，会产生选择性流失并削弱可推广性。",
      "stem": "Researchers followed a single group of 500 children from age 5 to age 25, assessing their academic resilience every five years. By age 25, only 290 participants remained in the study, and analysis showed that families experiencing chronic financial stress were twice as likely to drop out as affluent families. How does this methodological issue primarily affect the study's findings?",
      "clue": "families experiencing chronic financial stress were twice as likely to drop out",
      "coach": "先计算流失比例（500 人剩 290 人，流失 42%），更关键的是看“谁退出了”——经济压力大的家庭退出率高一倍。这种非随机退出会怎样影响最终结论的适用范围？",
      "options": [
        "It introduces cohort effects because participants were born in different historical decades.",
        "It creates selective attrition, reducing the generalizability of the age-25 findings to the original target population.",
        "It eliminates the possibility of practice effects on the repeated resilience assessments.",
        "It converts the longitudinal study into a double-blind randomized experiment."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。该研究对同一批被试追踪 20 年，属于纵向研究；从 500 人降至 290 人（流失率 42%），且高经济压力家庭的退出率是富裕家庭的两倍，属于选择性被试流失（Selective attrition）。留存样本偏向较富裕群体，因而显著降低了 25 岁结果对原始总体人群的可推广性（Generalizability）。A 错在所有被试为同一年龄队列，纵向研究正是用来避免队列效应的；C 错在留存者依然每五年重复做同一量表，仍可能存在练习效应；D 错在流失不会把非实验追踪变成双盲随机实验。"
    }
  ],
  "psychology:3.2": [
    {
      "term": "Teratogens",
      "translation": "致畸原",
      "skill": "1.A",
      "rule": "孕期来自母体外部环境、损害产前发育的有害物质或病原体 = Teratogen。",
      "stem": "A clinical study examines infants born to mothers who contracted a severe viral infection during pregnancy and finds higher rates of congenital hearing loss and delayed motor coordination compared with infants whose mothers remained healthy. In developmental psychology, the virus acting to disrupt prenatal physical and neurological milestones is best classified as a",
      "clue": "acting to disrupt prenatal physical and neurological milestones",
      "coach": "注意题干强调的是“产前（prenatal）”期间干扰生理与神经发育的外界有害因素（病毒感染），不要与先天反射或基因突变混淆。",
      "options": [
        "rooting reflex",
        "secondary sex characteristic",
        "genetic mutation",
        "teratogen"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。致畸原（Teratogen）是指任何在产前发育阶段进入母体并能损害胚胎/胎儿生理或心理神经发育的外界环境因子，包括酒精、药物以及导致母体感染的病毒（如风疹或巨细胞病毒）。A 错在 rooting reflex 是出生后轻触面颊引发的新生儿先天反射；B 错在 secondary sex characteristic 出现于青春期；C 错在病毒感染属于外部母体疾病/环境暴露，而非胚胎自身 DNA 复制产生的基因突变。"
    },
    {
      "term": "Visual Cliff & Infant Depth Perception",
      "translation": "视崖装置与婴儿深度知觉",
      "skill": "4.A",
      "rule": "视崖研究通过婴儿拒绝爬向“深侧”，为早期深度知觉与非语言评估范式提供证据。",
      "stem": "In a replication of the visual cliff study, 32 of 36 crawling 9-month-old infants readily crossed the 'shallow' checkerboard side toward their caregiver, whereas only 4 of the 36 infants crossed the glass-covered 'deep' side despite identical caregiver encouragement. Which of the following is the most defensible claim supported by these findings?",
      "clue": "only 4 of the 36 infants crossed the glass-covered 'deep' side",
      "coach": "对比两组数据（浅侧 32/36 通过 vs. 深侧仅 4/36 通过），且照料者呼唤完全相同。这一经典实验最能支持关于婴儿知觉与研究方法的哪一项合理主张？",
      "options": [
        "Crawling infants possess an early ability to perceive depth, which can be assessed through nonverbal behavioral choices.",
        "Nine-month-old infants lack gross motor coordination needed to move across transparent glass surfaces.",
        "Caregiver vocal encouragement overrides visual perception in almost all infants before age one.",
        "Depth perception cannot emerge until children develop formal language skills to label heights."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。尽管两侧均覆盖同样平整的玻璃且照料者呼唤完全一致，绝大多数已会爬行的 9 个月大婴儿（32/36）主动避开了看似悬空的“深侧”，为“婴儿早期即具备深度知觉”以及“可通过非语言行为选择有效评估婴儿认知与知觉”提供了强有力的可辩护主张（Defensible claim）。B 错在 32 名婴儿在同为玻璃覆盖的浅侧爬行自如，说明并非粗大动作不足；C 错在数据恰好相反，绝大多数婴儿未因照料者呼唤而冒险；D 错在 9 个月大婴儿尚未掌握正式语言却已表现出清晰的深度知觉。"
    },
    {
      "term": "Adult Physical & Sensory Decline",
      "translation": "成年期生理与感官衰退",
      "skill": "3.C",
      "rule": "成年期先在青年期趋于平稳，随后反应时延长、高频听觉与灵活性呈个体差异化下降。",
      "stem": "A lifespan health survey measured simple visual reaction time, high-frequency auditory threshold (higher decibels indicate poorer hearing sensitivity), and joint flexibility across five adult age groups. Based on the inferential summary table, which conclusion is best supported by the data?",
      "clue": "higher decibels indicate poorer hearing sensitivity",
      "table": {
        "columns": [
          "Age Group",
          "Mean Reaction Time (ms)",
          "High-Frequency Hearing Threshold (dB)",
          "Flexibility Index (0–100, SD)"
        ],
        "rows": [
          [
            "20–29",
            "235",
            "10 dB",
            "86 (SD = 6)"
          ],
          [
            "30–39",
            "242",
            "12 dB",
            "84 (SD = 7)"
          ],
          [
            "50–59",
            "278",
            "24 dB",
            "73 (SD = 11)"
          ],
          [
            "70–79",
            "336",
            "41 dB",
            "58 (SD = 16)"
          ]
        ]
      },
      "coach": "仔细核对三列数据的变化趋势：20–39 岁之间几乎平稳，50 岁后反应时（ms）和听阈（dB）上升、灵活性下降，同时注意灵活性列括号里的标准差（SD）也在变大！",
      "options": [
        "Auditory acuity improves substantially from young adulthood to late adulthood as threshold decibels increase.",
        "Physical decline occurs at an identical rate for every older adult, as shown by decreasing standard deviations.",
        "After a period of relative stability in early adulthood, reaction time, auditory acuity, and flexibility show progressive but variable decline across later adulthood.",
        "Reaction time improves across the lifespan because older adults accumulate more practice with visual stimuli."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。表格清晰呈现了 CED 3.2.D.1 的典型成年发展规律：20–29 岁与 30–39 岁之间各项指标相对平稳（Leveling off），随后进入中老年期，反应时从 242 ms 延长至 336 ms（变慢）、高频听阈从 12 dB 升至 41 dB（听觉敏锐度下降）、灵活性从 84 降至 58，且标准差（SD）从 6 增至 16，表明衰退程度存在显著的个体差异（Varying decline）。A 错在把听阈分贝升高误读为听力提高；B 错在标准差是上升而非下降；D 错在反应时毫秒数增加意味着反应变慢而非更快。"
    }
  ],
  "psychology:3.3": [
    {
      "term": "Gender Schema Theory",
      "translation": "性别图式理论",
      "skill": "1.A",
      "rule": "儿童主动构建性别心理框架来分类、过滤和记忆新事物 = Gender schema theory。",
      "stem": "Even though no adult ever praised or discouraged her toy choices, 5-year-old Maya mentally sorts unfamiliar tools and games into 'for girls' and 'for boys' categories. Weeks later, she accurately recalls details about tools she categorized as 'for girls' while forgetting or misremembering details about tools she labeled 'for boys.' Maya's selective processing and memory best illustrate which concept?",
      "clue": "mentally sorts unfamiliar tools and games into 'for girls' and 'for boys' categories",
      "coach": "注意关键排除条件：题干特意强调“没有成人表扬或劝阻（no adult ever praised or discouraged）”，核心是她大脑内部主动进行分类并影响了后续记忆。这属于哪种认知理论？",
      "options": [
        "Androgyny",
        "Gender schema theory",
        "Classical conditioning",
        "Biological determinism"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。性别图式理论（Gender schema theory）认为儿童一旦形成关于性别的心理框架（图式），就会在没有外部直接奖惩的情况下，主动按性别类别组织新信息，并更深刻地编码和回忆与自身性别图式一致的内容。A 错在 androgyny 指兼具传统男性与女性特质，而非按性别严格分类；C 错在题干不涉及无关刺激与无条件刺激的配对；D 错在题干展现的是认知分类加工，而非基因决定论。"
    },
    {
      "term": "Gender Roles & Cultural Socialization",
      "translation": "性别角色与文化社会化",
      "skill": "1.B",
      "rule": "跨文化或跨时代显著变化的性别行为期待 = 文化建构的 Gender roles。",
      "stem": "Anthropological studies reveal that while some societies expect men to perform primary childcare and express vulnerability openly, other societies assign those behaviors almost exclusively to women. Across several countries, expectations regarding women in engineering and men in nursing have also shifted dramatically over the past fifty years. These findings most directly illustrate that",
      "clue": "shifted dramatically over the past fifty years",
      "coach": "抓住两大证据：不同文化之间期待相反，且同一社会在 50 年间发生剧变。这说明被讨论的“男性/女性该做什么”属于什么性质的心理概念？",
      "options": [
        "biological sex chromosomes change rapidly across generations in response to workplace demands",
        "sexual orientation determines which occupational roles individuals prefer in every culture",
        "secondary sex characteristics are identical across all developmental stages",
        "gender roles are socially constructed expectations shaped by cultural norms and socialization"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。不同社会对育儿与情绪表达的期待截然不同，且 50 年间职业性别分工大幅变化，这直接证明性别角色（Gender roles）是由文化规范（Cultural norms）和社会化（Socialization）建构并随时代演变的期待，而非一成不变的纯生物本能。A 错在人类性染色体不会在 50 年内因职业需求改变；B 错在题干未涉及性取向；C 错在第二性征是生理成熟特征且并非所有年龄段相同。"
    },
    {
      "term": "Evaluating Non-Experimental Research Design",
      "translation": "评估非实验研究设计局限",
      "skill": "2.C",
      "rule": "便利抽样 + 非实验组间比较无法确立生物因果，也限制向总体的推广。",
      "stem": "To study how children's play preferences relate to gender, a researcher posted an online survey on a single suburban parenting blog and collected parent-reported play ratings for 120 children. Based on the summary table, the researcher claimed that innate biological differences cause all boys to prefer construction toys over caregiving toys. Which methodological evaluation best identifies the flaws in this claim?",
      "clue": "posted an online survey on a single suburban parenting blog",
      "table": {
        "columns": [
          "Child Group (Parent-Reported)",
          "n",
          "Mean Construction Play Rating (1–7)",
          "Mean Caregiving Play Rating (1–7)"
        ],
        "rows": [
          [
            "Boys (ages 4–6)",
            "62",
            "5.8",
            "3.4"
          ],
          [
            "Girls (ages 4–6)",
            "58",
            "4.1",
            "5.5"
          ]
        ]
      },
      "coach": "从 Skill 2.C（评估非实验研究要素）出发检查两点：样本是怎么来的（单一郊区育儿博客）？这是不是操纵变量的真实验？家长之前是否已经给孩子买了不同玩具？",
      "options": [
        "The study used a non-experimental convenience sample, so neither causal claims about innate biology nor broad generalizations to all children are warranted.",
        "The sample size of 120 children is too large for non-experimental survey data to calculate accurate group means.",
        "Parent ratings represent an experimental independent variable that eliminates social desirability bias.",
        "Because girls scored above 4.0 on construction play, the study successfully proved that socialization has zero influence on play."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。该研究属于非实验调查（无随机分配与变量操纵），无法剥离家庭与媒体性别社会化等混杂因素，因而不能确立“先天生物因素导致”的因果结论；同时，仅在单一郊区育儿博客招募属于便利抽样（Convenience sample），不具备人口代表性，不能推广至“所有男孩/所有儿童”。B 错在更大样本通常提升估计精度而非妨碍计算均值；C 错在家长自陈评分既非实验自变量，反而容易受社会期许与刻板印象偏差影响；D 错在女生在积木得分 4.1 恰恰说明偏好存在重叠，绝不能证明社会化无影响。"
    }
  ],
  "psychology:3.4": [
    {
      "term": "Preoperational Stage (Conservation & Egocentrism)",
      "translation": "前运算阶段（守恒缺失与自我中心）",
      "skill": "1.A",
      "rule": "被容器外形迷惑（缺守恒）+ 以为他人看到与自己相同画面（自我中心）= Preoperational stage。",
      "stem": "Four-year-old Leo watches his mother pour equal amounts of juice from two identical wide cups into one tall, narrow glass and one wide cup. Leo insists the tall glass now has 'more juice.' Later, while talking to his grandfather on a voice-only phone call, Leo nods silently and points at his toy truck, assuming his grandfather can see it. According to Piaget, Leo is in which stage of cognitive development, and what two concepts do his behaviors illustrate?",
      "clue": "Leo insists the tall glass now has 'more juice.'",
      "coach": "提取两个经典行为线索：① 误以为高瘦杯里果汁变多；② 打纯语音电话时以为爷爷能看见自己的玩具卡车。它们分别对应哪两个皮亚杰核心概念，又属于哪个阶段？",
      "options": [
        "Sensorimotor stage; lack of object permanence and animism",
        "Concrete operational stage; reversibility and accommodation",
        "Preoperational stage; lack of conservation and egocentrism",
        "Formal operational stage; abstract reasoning and theory of mind"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。Leo 认为等量果汁倒入细高杯后变多，体现了前运算阶段（Preoperational stage）典型的守恒缺失（Lack of conservation，只关注高度单一维度而忽视可逆性）；他在语音通话中假设爷爷能看见自己面前的玩具车，体现了无法采纳他人视角的自我中心（Egocentrism）。A 错在客体永久性属于感知运动期且题干未出现给无生命物赋予情感的万物有灵论；B 错在具体运算阶段儿童已经掌握守恒与可逆性；D 错在形式运算阶段面向抽象假设推理，且心理理论成熟后会意识到爷爷听电话看不见画面。"
    },
    {
      "term": "Vygotsky's Scaffolding & Zone of Proximal Development",
      "translation": "维果茨基的脚手架与最近发展区",
      "skill": "4.B",
      "rule": "根据学习者表现动态提供并逐步撤除支持、使其在最近发展区独立胜任 = Scaffolding in ZPD。",
      "stem": "An educational administrator claims that young children should never receive guided assistance on math tasks because cognitive growth unfolds solely through solitary, biologically timed stages. In a controlled classroom study, 7-year-olds who could not solve two-digit borrowing problems alone mastered the skill significantly faster when teachers modeled steps, gave tailored hints, and gradually withdrew support as competence grew. Which theoretical reasoning best uses this evidence to modify the administrator's claim?",
      "clue": "modeled steps, gave tailored hints, and gradually withdrew support",
      "coach": "这是一道典型的 Skill 4.B（用科学证据修正主张）题！先看课堂实验发生了什么：孩子独自不会，但教师示范、提供针对性提示并逐步撤除支持后掌握更快。这精确印证了哪位理论家的哪些核心机制？",
      "options": [
        "The evidence supports Piaget's sensorimotor theory because children learned borrowing strictly through motor reflexes.",
        "The evidence aligns with Vygotsky's sociocultural theory, showing that scaffolding within a child's zone of proximal development accelerates cognitive mastery.",
        "The evidence proves that all 7-year-olds have already attained Piaget's formal operational thinking.",
        "The evidence demonstrates that crystallized intelligence declines when teachers provide verbal cues."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。该实验表明，对于孩子独自尚无法完成但经由协助即可掌握的任务（即处于最近发展区 Zone of proximal development, ZPD 内），教师先示范、再提供针对性提示并随熟练度提高逐步撤去协助——即脚手架（Scaffolding）——能够显著促进认知掌握，从而有力修正了管理者“发展全靠孤立自然成熟”的片面说法，完全契合维果茨基（Vygotsky）的社会文化理论。A 错在 7 岁儿童做两位数借位减法与婴儿感知运动反射无关；C 错在两位数具体计算并非抽象假设的形式运算；D 错在晶体智力讨论成年期知识保持，且数据表明提示加速而非削弱学习。"
    },
    {
      "term": "Crystallized vs. Fluid Intelligence in Adulthood",
      "translation": "成年期的晶体智力与流体智力",
      "skill": "3.C",
      "rule": "词汇/常识分数随龄稳定 = Crystallized intelligence；限时新图形推理随龄下降 = Fluid intelligence。",
      "stem": "A lifespan cognitive study assessed adults aged 25 to 75 on two standardized subtests: a Vocabulary and General Knowledge subtest and a Timed Novel Pattern Reasoning subtest. Based on the mean standardized scores in the table, which developmental conclusion is best supported?",
      "clue": "Vocabulary and General Knowledge subtest and a Timed Novel Pattern Reasoning subtest",
      "table": {
        "columns": [
          "Age Group",
          "Vocabulary & General Knowledge (0–100)",
          "Timed Novel Pattern Reasoning (0–100)"
        ],
        "rows": [
          [
            "25 years",
            "80",
            "88"
          ],
          [
            "45 years",
            "85",
            "83"
          ],
          [
            "60 years",
            "87",
            "74"
          ],
          [
            "75 years",
            "86",
            "63"
          ]
        ]
      },
      "coach": "先把两个分测验映射到 CED 概念：Vocabulary & General Knowledge 测的是哪类智力？Timed Novel Pattern Reasoning 测的是哪类智力？再核对它们从 25 岁到 75 岁的走势。",
      "options": [
        "Both crystallized intelligence and fluid intelligence decline sharply after age 45.",
        "Fluid intelligence increases steadily across adulthood while crystallized intelligence deteriorates.",
        "The 75-year-old group's pattern score proves that most healthy 75-year-olds suffer from dementia.",
        "Crystallized intelligence remains relatively stable across adulthood, whereas fluid intelligence tends to wane with age."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。表格中“词汇与常识”测验反映晶体智力（Crystallized intelligence），从 25 岁的 80 分升至 60 岁的 87 分并在 75 岁保持 86 分，整体相对稳定；而“限时新颖模式推理”测验反映流体智力（Fluid intelligence），从 25 岁的 88 分逐步降至 75 岁的 63 分，呈现随年龄渐降的趋势（符合 CED 3.4.A.3）。A 错在词汇常识分数并未大幅下降；B 把晶体智力与流体智力的走势完全颠倒；C 错在正常老化的流体智力下降不等于痴呆症（Dementia）。"
    }
  ],
  "psychology:3.5": [
    {
      "term": "Morphemes vs. Phonemes & Syntax",
      "translation": "语素、音素与句法区分",
      "skill": "1.A",
      "rule": "最小意义单元（词根/前后缀）= Morpheme；最小语音单元 = Phoneme；词序规则 = Syntax。",
      "stem": "A linguistics student analyzes the English word 'unhelpful' and breaks it into three meaningful components: the prefix 'un-' (meaning 'not'), the root 'help', and the suffix '-ful' (meaning 'characterized by'). Each of these three smallest units of meaning is best described as a",
      "clue": "three smallest units of meaning",
      "coach": "抓准最核心的定义关键词：“meaning（意义）”还是“sound（声音）”？词根、前缀 un- 和后缀 -ful 各自都带有独立含义，对应哪一个语言结构术语？",
      "options": [
        "morpheme",
        "phoneme",
        "syntax rule",
        "telegraphic utterance"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。语素（Morpheme）是语言中承载意义的最小单位，既包括独立词根（help），也包括改变词义或语法功能的前缀（un-）和后缀（-ful），因此 unhelpful 包含 3 个语素。B 错在 phoneme（音素）是区分词义的最小语音单位（如 /h/、/ɛ/），单个音素通常不含独立意义；C 错在 syntax 规范词与词组合成句子的顺序；D 错在 telegraphic utterance 指幼儿省略功能词的两三词电报式短句。"
    },
    {
      "term": "Overgeneralization & Telegraphic Speech",
      "translation": "语法规则过度泛化",
      "skill": "1.B",
      "rule": "把一般词缀规则套用于不规则词（如 goed、mouses）= Overgeneralization。",
      "stem": "Three-year-old Sofia previously used the irregular past-tense verb 'went' correctly after hearing her parents say it. Recently, however, she began saying, 'We goed to the zoo and saw three mouses!' Even though no adult in her bilingual home uses those forms, Sofia applies the '-ed' and '-s' endings consistently. Sofia's errors best demonstrate",
      "clue": "saying, 'We goed to the zoo and saw three mouses!'",
      "coach": "注意 Sofia 以前曾跟着父母说对过 went，现在反而造出成人从未说过的 goed 和 mouses——这说明她大脑里发生了什么语法规则习得现象？",
      "options": [
        "cooing",
        "telegraphic speech",
        "overgeneralization",
        "stimulus discrimination"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。过度泛化（Overgeneralization）指儿童在习得通用语法规则（如过去式加 -ed、复数加 -s）后，将其过度套用到不规则变化词（went → goed，mice → mouses）上。这一现象表明儿童并非单纯机械模仿成人，而是主动推演语言规则。A 错在 cooing 是婴儿约 2 个月大时发出的拉长元音声；B 错在 telegraphic speech 的特征是省略冠词/介词等虚词，而 Sofia 的完整句子包含了冠词 the 与连词 and，且核心问题是规则词缀过用；D 错在 stimulus discrimination 属于条件反射概念，并非语言规则过度泛化。"
    },
    {
      "term": "Ethical Procedures in Language Research",
      "translation": "语言发展研究中的伦理审查",
      "skill": "2.D",
      "rule": "凡对人类被试造成严重、不可逆身心伤害的实验操控，必然违背 Protection from harm 伦理底线。",
      "stem": "To test whether early social interaction is strictly required for grammar acquisition, a researcher submits a proposal to an Institutional Review Board (IRB) asking to randomly assign 20 newborns to an experimental group raised with zero spoken or signed language input until age 4. Why must the IRB reject this research proposal?",
      "clue": "raised with zero spoken or signed language input until age 4",
      "coach": "运用 Skill 2.D（评估心理学研究的伦理合规性）：人为把 20 名新生儿隔离在完全无语言的环境中长达 4 年，这最直接触犯了 APA 伦理准则中的哪条红线？",
      "options": [
        "It uses random assignment, which is prohibited in all developmental psychology studies.",
        "It violates protection from harm by deliberately causing severe, irreversible developmental injury.",
        "It fails to include a cross-sectional comparison group of adults who speak multiple languages.",
        "It violates confidentiality because newborns cannot sign written anonymity agreements."
      ],
      "correct": 1,
      "explanation": "正确答案是 B。伦理审查委员会（IRB）必须保护人类参与者免受身心伤害（Protection from harm）。在出生后头四年人为剥夺全部口语与手语输入，将对婴儿的语言、认知与社会情感发展造成严重且可能不可逆的伤害，因此绝对违反伦理规范；研究者只能研究自然发生的案例或开展无害观察研究。A 错在发展心理学允许对无害干预（如早期阅读项目）进行随机分配；C 错在方法学分组问题并非伦理否决核心；D 错在保密原则可通过匿名编码保障，且婴儿由监护人代为知情同意，核心致命问题是严重伤害被试。"
    }
  ],
  "psychology:3.6": [
    {
      "term": "Bronfenbrenner's Ecological Systems Theory",
      "translation": "布朗芬布伦纳生态系统理论",
      "skill": "1.A",
      "rule": "个体从未直接置身其中、但通过家人间接影响个体的环境因素 = Exosystem。",
      "stem": "Ten-year-old Devon has never visited his father's manufacturing plant. However, after the plant's corporate leadership eliminates flexible shift scheduling, Devon's father must work late every evening, leaving him too exhausted to help Devon with homework or attend family dinners. In Bronfenbrenner's ecological systems theory, the plant's shift-scheduling policy is best classified as part of Devon's",
      "clue": "has never visited his father's manufacturing plant",
      "coach": "抓关键判据：Devon 本人从未去过父亲的工厂，但工厂排班政策通过改变父亲的作息间接影响了 Devon 的家庭生活。这对应布朗芬布伦纳的哪一层系统？",
      "options": [
        "microsystem",
        "mesosystem",
        "macrosystem",
        "exosystem"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。外系统（Exosystem）指发展个体并未直接参与、但通过影响其微系统成员（如父母）而间接作用于个体的环境因素。Devon 从未去过父亲的工厂，但工厂管理层的排班政策间接减少了父亲对他的陪伴，正是典型的 Exosystem。A 错在 microsystem 是 Devon 直接面对面接触的环境（如家庭、班级）；B 错在 mesosystem 是 Devon 两个微系统之间的直接互动（如父母与老师开家长会）；C 错在 macrosystem 指宏观文化价值观、经济体制或社会风俗。"
    },
    {
      "term": "Attachment Styles & Experimental Controls",
      "translation": "依恋类型与实验方法控制",
      "skill": "2.B",
      "rule": "盲法评分（Blind coding）防止观察者期望偏差；随机分配平衡先天气质与家庭混杂。",
      "stem": "Developmental researchers randomly assigned 80 expectant families to either a Responsive Caregiving Workshop (n = 40) or a Standard Infant Nutrition Control group (n = 40). When the infants reached 14 months old, trained observers who did not know each family's group assignment classified infant attachment during a caregiver separation-and-reunion procedure, yielding the results in the table. Why was keeping the observers unaware of group assignment an essential experimental design element?",
      "clue": "trained observers who did not know each family's group assignment",
      "table": {
        "columns": [
          "Experimental Group",
          "Secure",
          "Insecure-Avoidant",
          "Insecure-Anxious",
          "Disorganized"
        ],
        "rows": [
          [
            "Responsive Caregiving Workshop (n = 40)",
            "30 (75.0%)",
            "4 (10.0%)",
            "4 (10.0%)",
            "2 (5.0%)"
          ],
          [
            "Standard Nutrition Control (n = 40)",
            "22 (55.0%)",
            "8 (20.0%)",
            "7 (17.5%)",
            "3 (7.5%)"
          ]
        ]
      },
      "coach": "看准 Skill 2.B 考点：数据表显示干预组安全依恋高达 75%（对照组 55%）。但题目问的是为什么必须让“评定依恋类型的观察者不知道家庭分在哪一组（single-blind / blind observers）”？",
      "options": [
        "It minimized experimenter/observer bias so raters would not subconsciously score workshop infants as more securely attached.",
        "It eliminated the need for random assignment by ensuring all infants had identical innate temperaments.",
        "It prevented parents from forming emotional attachments with their infants during the first 14 months.",
        "It converted the experiment into a cross-sectional study immune to cohort effects."
      ],
      "correct": 0,
      "explanation": "正确答案是 A。让负责对陌生情境视频进行依恋编码的观察者不知道家庭属于干预组还是对照组（盲法评估，Blind coding），能够有效防止研究者/观察者期望偏差（Experimenter/observer bias），避免评分者在潜意识中更倾向把工作坊组婴儿判定为安全型依恋（Secure）。B 错在盲法不能取代随机分配，随机分配才是用来在组间平衡婴儿先天气质等混杂变量的；C 错在盲法对象是观察者而非阻碍亲子依恋；D 错在这是追踪 14 个月的随机对照实验，而非横断研究。"
    },
    {
      "term": "Marcia's Identity Statuses (Foreclosure)",
      "translation": "玛西亚自我同一性状态（早闭）",
      "skill": "1.A",
      "rule": "未经自主探索（−Exploration）却直接接受他人安排并做出承诺（+Commitment）= Foreclosure。",
      "stem": "Seventeen-year-old Marcus has never explored career options outside his family's dental practice, nor has he questioned whether dentistry matches his personal interests. Yet he has firmly committed to majoring in pre-dentistry simply because his parents expect him to take over the clinic. Within Erikson's identity versus role confusion stage, which of Marcia's identity statuses best describes Marcus?",
      "clue": "never explored career options outside his family's dental practice, nor has he questioned",
      "coach": "用玛西亚 2×2 矩阵逐一打勾：Marcus 自己探索过吗（No）？他做出明确决定承诺了吗（Yes）？“低探索 + 高承诺”对应哪一种同一性状态？",
      "options": [
        "Identity achievement",
        "Identity moratorium",
        "Identity foreclosure",
        "Identity diffusion"
      ],
      "correct": 2,
      "explanation": "正确答案是 C。同一性早闭（Identity foreclosure）的特征是在没有经历个人探索与思考危机（Low exploration）的情况下，直接采纳父母或权威期望并过早做出明确承诺（High commitment），与 Marcus 不加质疑就决定继承牙科诊所的表现完全吻合。A 错在 identity achievement 需同时具备积极探索与自主承诺；B 错在 identity moratorium 指正在积极探索各种可能自我但尚未做出最终承诺；D 错在 identity diffusion 指既不探索也不承诺。"
    }
  ],
  "psychology:3.7": [
    {
      "term": "CS, CR & Stimulus Generalization",
      "translation": "条件刺激与刺激泛化",
      "skill": "1.A",
      "rule": "原本中性的预警信号成为 CS；对与 CS 相似的新刺激也产生 CR = Stimulus generalization。",
      "stem": "During a series of allergy treatments, a nurse plays a soft, high-pitched chime immediately before administering each painful injection, causing 6-year-old Noah to flinch and cry. After five visits, Noah begins to flinch and cry as soon as he hears the clinic's chime—and later also flinches when he hears a grocery store scanner emit a similar high-pitched beep. In this scenario, the clinic's chime and Noah's reaction to the grocery scanner respectively illustrate",
      "clue": "also flinches when he hears a grocery store scanner emit a similar high-pitched beep",
      "coach": "分两步拆解：① 诊所的提示音原本无关，因每次都在打针（UCS）前响起而触发躲闪哭泣，它是哪类刺激？② 超市扫码器发出“相似高音”也让他躲闪，属于什么现象？",
      "options": [
        "an unconditioned stimulus; stimulus discrimination",
        "a conditioned stimulus; stimulus generalization",
        "a primary reinforcer; higher-order conditioning",
        "an unconditioned response; habituation"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。疼痛注射是无条件刺激（UCS），自然引发躲闪哭泣（UCR）；原本中性的诊所提示音因在注射前反复配对，变成了条件刺激（CS），单独响起即可触发条件反应（CR）。当 Noah 对超市扫码器发出的相似高音也产生躲闪反应时，体现了刺激泛化（Stimulus generalization，反应迁移至与 CS 相似的刺激）。A 错在提示音并非天生令人疼痛的 UCS，且对相似音都反应是泛化而非分化；C 错在初级强化物属于操作性条件反射，且扫码器并未与诊所提示音刻意配对形成二级条件反射；D 错在提示音是刺激而非反应，且习惯化是反应减弱。"
    },
    {
      "term": "Extinction & Spontaneous Recovery",
      "translation": "消退与自发恢复",
      "skill": "3.A",
      "rule": "CS 反复不配对 UCS 后 CR 趋近于零 = Extinction；休息一段时间后再给 CS 时 CR 突然回升 = Spontaneous recovery。",
      "stem": "In a classical conditioning experiment, a tone (CS) was paired with a gentle puff of air to the eye (UCS) across 20 acquisition trials, followed by 20 trials in which the tone was presented without the air puff. After a 24-hour rest period, researchers presented the tone alone again on Trial 41. Based on the eyeblink response data in the table, the abrupt rebound on Trial 41 best illustrates which phenomenon?",
      "clue": "After a 24-hour rest period, researchers presented the tone alone again on Trial 41",
      "table": {
        "columns": [
          "Phase",
          "Trial Block",
          "Stimulus Presented",
          "Conditioned Eyeblink Response (%)"
        ],
        "rows": [
          [
            "Acquisition",
            "Trials 1–5",
            "Tone + Air puff",
            "25%"
          ],
          [
            "Acquisition",
            "Trials 16–20",
            "Tone + Air puff",
            "90%"
          ],
          [
            "Extinction",
            "Trials 36–40",
            "Tone alone",
            "5%"
          ],
          [
            "Post-Rest Test",
            "Trial 41 (after 24-hr rest)",
            "Tone alone",
            "55%"
          ]
        ]
      },
      "coach": "追踪百分比轨迹：习得期升至 90% → 单独给声音后消退降至 5% → 经过 24 小时休息后，依然只给声音（没有吹气），眨眼率却突然回弹至 55%！这是哪个经典术语？",
      "options": [
        "Habituation",
        "One-trial taste aversion",
        "Higher-order conditioning",
        "Spontaneous recovery"
      ],
      "correct": 3,
      "explanation": "正确答案是 D。在第 21–40 试次中只呈现声音（CS）而不配对吹气（UCS），条件眨眼率降至 5%，即发生了消退（Extinction）；经过 24 小时休息期后，第 41 试次再次单独呈现声音，反应骤然回升至 55%，正是自发恢复（Spontaneous recovery）的典型数据特征，表明消退并非永久擦除原有联结。A 错在习惯化是非联结的持续下降而非休息后回弹；B 错在题干不涉及味觉与恶心；C 错在没有引入第二个新中性刺激与声音配对。"
    },
    {
      "term": "Ethical Evaluation of Emotional Conditioning",
      "translation": "情绪条件反射研究的伦理评估",
      "skill": "2.D",
      "rule": "诱发儿童恐惧却未充分知情同意、未保护免受伤害且未实施消退/反条件作用，严重违背现代 APA 伦理准则。",
      "stem": "In a classic 1920 study, researchers conditioned an infant known as 'Little Albert' to fear a white rat by pairing the rat with a loud, startling metal clang behind his head. The child's fear generalized to other furry objects, and the study ended before researchers attempted to extinguish or countercondition his distress. Evaluated under contemporary APA ethical guidelines, which set of ethical violations is most directly evident in this study?",
      "clue": "ended before researchers attempted to extinguish or countercondition his distress",
      "coach": "用现代 APA 伦理四大支柱对照“小阿尔伯特”研究：蓄意吓哭婴儿造成痛苦、事后未消退恐惧、且家长未获充分知情说明，这违背了哪些核心伦理原则？",
      "options": [
        "Failure to ensure protection from harm and failure to provide full informed consent and restorative debriefing/counterconditioning",
        "Failure to use a variable-ratio reinforcement schedule during the acquisition trials",
        "Failure to obtain double-blind peer reviews before measuring the infant's unconditioned startle reflex",
        "Failure to establish biological preparedness by using food rather than a loud noise as the unconditioned stimulus"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。按现代 APA 伦理规范审查，小阿尔伯特实验最严重的伦理违规在于：蓄意诱发婴儿强烈恐惧却未保护参与者免受心理伤害（Protection from harm）、缺乏对监护人充分告知研究风险的知情同意（Informed consent），并在实验结束时未进行事后说明与消退/反条件作用恢复（Debriefing/counterconditioning）。B、C、D 均为方法学或理论细节，而非现代伦理准则的核心违规项。"
    }
  ],
  "psychology:3.8": [
    {
      "term": "Negative Reinforcement",
      "translation": "负强化",
      "skill": "1.A",
      "rule": "移除厌恶刺激（−）并使未来该行为频率上升（↑）= Negative reinforcement。",
      "stem": "Whenever Maya gets into her car, an irritating seatbelt alarm chimes continuously until she buckles her seatbelt, which immediately stops the noise. Over time, Maya buckles her seatbelt as soon as she sits down to silence the alarm. The immediate termination of the irritating chime strengthens her buckling behavior through",
      "clue": "immediately stops the noise. Over time, Maya buckles her seatbelt",
      "coach": "使用两步法：① Maya 系安全带的行为频率变高了还是变低了？② 促使她这么做的是“加上了奖励”，还是“消除了讨厌的噪音”？",
      "options": [
        "positive reinforcement",
        "negative reinforcement",
        "positive punishment",
        "negative punishment"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。系安全带后刺耳警报声（厌恶刺激）立刻被移除（Negative），结果 Maya 系安全带的自主行为频率提高（Reinforcement），因此是典型的负强化（Negative reinforcement）。A 错在正强化是添加愉悦刺激（如给糖或发奖金）；C 错在正惩罚是通过施加厌恶刺激来减少行为；D 错在负惩罚是通过拿走喜爱事物来减少行为。"
    },
    {
      "term": "Schedules of Reinforcement (Cumulative Record)",
      "translation": "强化程序累积反应曲线（固定时距 FI）",
      "skill": "3.A",
      "rule": "强化后停顿、临近固定时间点骤然加速的“扇贝状曲线（Scalloped）”= Fixed-Interval (FI)。",
      "stem": "A behavioral psychologist trains four groups of rats to press a lever under different partial reinforcement schedules, generating the four cumulative response curves shown in the graph (diagonal hatch marks indicate when reinforcement is delivered). Which labeled curve illustrates a fixed-interval (FI) schedule—analogous to a student who barely studies right after a weekly Friday quiz and then studies intensely right before the next Friday?",
      "clue": "barely studies right after a weekly Friday quiz and then studies intensely right before the next Friday",
      "figure": "psych-fig-schedules",
      "coach": "结合曲线图特征读图：纵轴是累积反应次数，水平段代表几乎不按压，向上弯折陡升代表临近强化时突然猛按。哪一条曲线呈现典型的“扇贝状（Scalloped）”周期波形？",
      "options": [
        "Curve I, which displays the steepest, most consistent response rate with no pauses.",
        "Curve II, which displays high-rate stair-step bursts interrupted only by brief post-reinforcement pauses after a set number of responses.",
        "Curve III, which displays a scalloped pattern with minimal responding immediately after reinforcement followed by rapid acceleration as the fixed time approaches.",
        "Curve IV, which displays a moderate, steady slope reflecting unpredictable time intervals."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。图中曲线 III 呈现经典的扇贝状形态（Scalloped curve）：每次斜杠标记的强化物交付后，曲线短暂趋平（几乎不反应），随着下一个固定时间间隔临近，反应率迅速抬头加速——这正是固定时距程序（Fixed-Interval, FI）的标志性图形，与学生周五测验后松懈、周四晚突击复习完全一致。A 错在曲线 I（最陡稳直线）代表可变比率（VR）；B 错在曲线 II（高斜率阶梯加短暂强化后停顿）代表固定比率（FR）；D 错在曲线 IV（中等平稳直线）代表可变时距（VI）。"
    },
    {
      "term": "Partial Reinforcement Effect & Descriptive Statistics",
      "translation": "部分强化抗消退效应与描述统计计算",
      "skill": "3.B",
      "rule": "偶数样本中位数取排序后中间两数均值；VR 部分强化在消退期反应次数显著高于连续强化。",
      "stem": "In a Skinner box experiment, 8 rats were trained on a continuous reinforcement schedule and 8 rats were trained on a variable-ratio (VR-5) schedule. Researchers then stopped delivering food pellets and recorded each rat's total lever presses during a 10-minute extinction session (see table). What are the median and mean number of extinction presses for the VR-5 group, and which operant principle explains why the VR-5 group pressed far more times than the continuous group?",
      "clue": "median and mean number of extinction presses for the VR-5 group",
      "table": {
        "columns": [
          "Training Schedule",
          "Extinction Lever Presses per Rat (n = 8, sorted)"
        ],
        "rows": [
          [
            "Continuous Reinforcement",
            "12, 14, 15, 16, 18, 19, 20, 22"
          ],
          [
            "Variable-Ratio (VR-5)",
            "38, 42, 46, 50, 54, 58, 62, 90"
          ]
        ]
      },
      "coach": "按 Skill 3.B 动手算一遍 VR-5 组（已排好序的 8 个数）：第 4 个和第 5 个数的平均值是多少（中位数）？8 个数相加再除以 8 是多少（均值）？注意高异常值 90 对均值的影响！",
      "options": [
        "Median = 17.0, Mean = 17.0; continuous reinforcement produces the strongest resistance to extinction.",
        "Median = 55.0, Mean = 52.0; shaping prevented the VR-5 rats from noticing the food had stopped.",
        "Median = 50.0, Mean = 55.0; instinctive drift caused the VR-5 rats to press the lever compulsively.",
        "Median = 52.0, Mean = 55.0; partial (variable-ratio) reinforcement creates greater resistance to extinction than continuous reinforcement."
      ],
      "correct": 3,
      "explanation": "正确答案是 D。计算 VR-5 组（n = 8，已排序：38, 42, 46, 50, 54, 58, 62, 90）：中位数（Median）为第 4、5 项的均值 (50 + 54) / 2 = 52.0；总和为 38 + 42 + 46 + 50 + 54 + 58 + 62 + 90 = 440，均值（Mean）为 440 / 8 = 55.0（因异常值 90 拉高了均值）。由于 VR-5 组大鼠原本就习惯多次按压才偶尔获奖，停奖后不易察觉规律已变，表现出显著更强的抗消退性（部分强化效应）。A 错在 17.0 是连续强化组的统计量，且连续强化抗消退最弱；B 把中位数与均值数值互换且机制错误；C 错在偶数样本中位数需取 50 与 54 的均值 52.0 而非 50.0，且本能漂移是指动物退回本能而非抗消退效应。"
    }
  ],
  "psychology:3.9": [
    {
      "term": "Social Learning Theory & Vicarious Conditioning",
      "translation": "社会学习理论与替代性条件作用",
      "skill": "1.A",
      "rule": "观察相似榜样因某行为获赞（替代强化）而自己也模仿该行为 = Social learning / Vicarious conditioning。",
      "stem": "In an elementary school study, 8-year-old students watched a short video of another 8-year-old peer volunteering to help clean up art supplies and receiving warm praise from a teacher. A second group watched an older unfamiliar adult receive the exact same warm praise for helping, and a third group watched an 8-year-old peer help without receiving any reaction. Although none of the observing students were promised a reward, helping increased most in the praised-peer group, moderately in the praised-adult group, and least in the unpraised group. These findings best illustrate",
      "clue": "watched a short video of another 8-year-old peer volunteering to help clean up art supplies and receiving warm praise",
      "coach": "提取两个核心机制：学生自己并没有被许诺奖励，却因为看到“同龄人（高相似度榜样）”受到老师表扬而增加了助人行为。这完整体现了哪种学习理论？",
      "options": [
        "social learning theory, specifically vicarious conditioning enhanced by model similarity",
        "classical conditioning, specifically higher-order conditioning through stimulus generalization",
        "insight learning, specifically sudden problem solving without observing any model",
        "operant shaping through a fixed-ratio reinforcement schedule"
      ],
      "correct": 0,
      "explanation": "正确答案是 A。三组对照清晰分离了两个核心变量：①有老师表扬的两组均显著高于无反馈组，体现了观察者未获直接奖励却因目睹榜样受奖而模仿的替代性条件作用（Vicarious conditioning）；②同样获得表扬时，观看同龄同伴（高榜样相似度 Model similarity）的小组助人率又显著高于观看陌生年长成人的小组，精准印证了班杜拉的社会学习理论（CED 3.9.A.1）。B 错在题干不涉及条件刺激配对；C 错在顿悟学习强调无榜样试错后的突然领悟；D 错在题干未对学生本人实施固定比率强化塑造。"
    },
    {
      "term": "Latent Learning & Cognitive Maps",
      "translation": "潜伏学习与认知地图",
      "skill": "4.B",
      "rule": "延迟奖励组在引入食物次日错误数断崖式追平全程奖励组，反驳“无强化则无学习”并证明认知地图。",
      "stem": "Radical behaviorists claimed that learning cannot occur unless an organism receives direct reinforcement during practice. To test this claim, researchers replicated Tolman's maze study with three groups of rats over 14 days, obtaining the mean maze errors shown in the table. How do the results for Group C on Days 12 and 14 best modify the radical behaviorist claim?",
      "clue": "the results for Group C on Days 12 and 14",
      "table": {
        "columns": [
          "Rat Group",
          "Day 1 Mean Errors",
          "Day 10 Mean Errors",
          "Day 12 Mean Errors",
          "Day 14 Mean Errors"
        ],
        "rows": [
          [
            "Group A (Always rewarded)",
            "9.5",
            "2.1",
            "1.9",
            "1.6"
          ],
          [
            "Group B (Never rewarded)",
            "9.8",
            "7.0",
            "6.8",
            "6.6"
          ],
          [
            "Group C (Rewarded starting Day 11)",
            "9.6",
            "7.1",
            "1.8",
            "1.4"
          ]
        ]
      },
      "coach": "对比三组在第 10 天和第 12 天的数据：C 组前 10 天完全没食物，错误率像 B 组一样高（7.1）；第 11 天刚给食物，第 12 天错误率立刻暴跌到 1.8，甚至比天天有奖励的 A 组（1.9）还低！这说明 C 组前 10 天其实干了什么？",
      "options": [
        "They confirm the radical behaviorist claim because Group C made as many errors as Group B during the first 10 days.",
        "They show that Group C acquired the maze through classical taste aversion rather than spatial exploration.",
        "They demonstrate latent learning via cognitive maps, showing that Group C learned the maze layout without reinforcement and displayed it once an incentive was introduced.",
        "They prove that Group A suffered from learned helplessness due to receiving continuous reinforcement."
      ],
      "correct": 2,
      "explanation": "正确答案是 C。Group C 在第 1–10 天无奖励期间表现看似未学习（第 10 天平均 7.1 次错误），但第 11 天首次引入食物诱因后，第 12 天错误数瞬间骤降至 1.8 次（追平甚至优于全程领奖的 Group A 的 1.9 次）。如果强化是学习的绝对前提，Group C 理应像 Group A 前期那样花多天慢慢下降；这一断崖式飞跃证明大鼠在无强化探索时已在脑中建构了迷宫的认知地图（Cognitive map），属于潜伏学习（Latent learning），从而修正了严格行为主义“无强化则无学习”的主张。A 错在忽视了第 12 天的骤降；B 错在与味觉厌恶无关；D 错在 Group A 表现极佳（1.6 次错误），根本不是习得性无助。"
    },
    {
      "term": "Insight Learning",
      "translation": "顿悟学习",
      "skill": "1.A",
      "rule": "无既往配对、无外部奖惩试错、无榜样示范，经停顿思考突然一次性想通解法 = Insight learning。",
      "stem": "After unsuccessfully jumping to grab a bunch of bananas suspended from the ceiling, a chimpanzee stops jumping, sits quietly scanning the enclosure, and then suddenly stacks two wooden crates directly beneath the bananas and climbs up to retrieve them. Because no trainer shaped this sequence and the chimpanzee never watched another animal stack crates, this sudden solution best illustrates",
      "clue": "sits quietly scanning the enclosure, and then suddenly stacks two wooden crates",
      "coach": "注意题干里的三个“排除线索”：既没有训练师逐步塑造（no trainer shaped），也没有模仿同类榜样（never watched another animal），而是静坐观察后“突然（suddenly）”拼出完整解法。锁定哪个概念？",
      "options": [
        "vicarious conditioning",
        "insight learning",
        "spontaneous recovery",
        "instinctive drift"
      ],
      "correct": 1,
      "explanation": "正确答案是 B。顿悟学习（Insight learning，苛勒经典研究）指问题解决者在没有任何既有刺激联结、外部奖惩塑造或榜样观察的情况下，通过对环境关系的内部认知重组，突然一次性领悟完整解决方案的过程（CED 3.9.B.1）。A 错在题干明确说明黑猩猩从未观察过其他动物叠箱子；C 错在自发恢复是指经典条件反射消退休息后 CR 重现；D 错在本能漂移是指动物在操作训练中退回到天生本能行为从而干扰训练目标。"
    }
  ],
  "psychology:4.1": [
    {
      "term": "Fundamental Attribution Error",
      "translation": "基本归因错误",
      "skill": "1.B",
      "rule": "只评价他人失礼行为且忽略明显外部处境→基本归因错误（FAE）。",
      "stem": "While waiting in a crowded airport security line, Jordan watches another passenger snap impatiently at a TSA agent. Jordan immediately assumes the passenger is naturally rude and aggressive, failing to consider that the passenger's connecting flight was just canceled and she is trying to reach a hospitalized relative. Jordan's judgment best illustrates which social-psychological bias?",
      "clue": "naturally rude and aggressive, failing to consider that the passenger's connecting flight was just canceled",
      "coach": "抓手：先看评价对象是谁——Jordan 只在评价“另一名乘客（others）”，没有对比自己的行为，也没有涉及个人成败。他把对方急躁归因于内在性格（dispositional），忽略了航班取消与亲人住院的外部情境（situational）。",
      "options": [
        "Self-serving bias",
        "Fundamental attribution error",
        "Mere exposure effect",
        "External locus of control"
      ],
      "correct": 1,
      "explanation": "正确答案为 B（Fundamental attribution error）。Jordan 作为观察者，过度强调另一名乘客的内在特质（naturally rude and aggressive，dispositional attribution），同时低估了航班取消与家人住院的强烈情境压力（situational attribution），这正是基本归因错误的标准定义。A 错在自我服务偏差涉及解释“自己的”成功（内部）与失败（外部）；C 错在单纯曝光效应指重复接触提升好感；D 错在外控点指个体认为自己的人生结果由外界或运气决定。"
    },
    {
      "term": "Mere Exposure Effect & Experimental Design",
      "translation": "单纯曝光效应与实验设计评估",
      "skill": "2.B",
      "rule": "控制自变量以外的混淆变量需靠随机分组（random assignment），确保因果推断成立。",
      "stem": "A psychologist tests the mere exposure effect by showing college students unfamiliar geometric symbols on a computer screen. Participants are assigned to view specific symbols 0, 2, 10, or 25 times over three days and then rate how much they like each symbol on a 1–7 scale. The mean liking ratings are summarized in the table below. Which research design procedure is most essential to conclude that repeated exposure caused the higher liking ratings?",
      "clue": "most essential to conclude that repeated exposure caused the higher liking ratings",
      "table": {
        "columns": [
          "Exposure Frequency",
          "Sample Size (n)",
          "Mean Liking Rating (1–7)",
          "Standard Deviation"
        ],
        "rows": [
          [
            "0 exposures (Control)",
            "30",
            "3.1",
            "0.8"
          ],
          [
            "2 exposures",
            "30",
            "3.9",
            "0.9"
          ],
          [
            "10 exposures",
            "30",
            "4.8",
            "0.7"
          ],
          [
            "25 exposures",
            "30",
            "5.6",
            "0.8"
          ]
        ]
      },
      "coach": "抓手（AAQ 实验设计高频考点）：题目问要确立因果关系（caused），哪种实验程序最核心？区分随机抽样（random sampling，管推广性）与随机分配（random assignment，管因果与消除混淆变量）。",
      "options": [
        "Randomly assigning participants to the four exposure-frequency conditions to minimize pre-existing group differences",
        "Allowing participants to choose which exposure condition they prefer so motivation remains high",
        "Using a naturalistic observation design instead of a laboratory setting to eliminate demand characteristics",
        "Calculating the median instead of the mean to prove statistical significance across groups"
      ],
      "correct": 0,
      "explanation": "正确答案为 A。要从表中数据（0 次曝光均值 3.1 升至 25 次曝光均值 5.6）得出“重复曝光导致喜爱度上升”的因果结论，必须通过随机分组（random assignment）平衡各组在审美偏好、情绪状态等无关变量上的先天差异，避免混淆变量（confounding variables）。B 错在让被试自选分组会引入严重的自我选择偏差；C 错在自然观察属于非实验法，无法操纵自变量确立因果；D 错在中位数是描述统计指标，无法替代推论统计检验或解决因果设计问题。"
    },
    {
      "term": "Self-Fulfilling Prophecy",
      "translation": "自我实现预言",
      "skill": "4.A",
      "rule": "信念→改变对待方式→诱发对方做出符合信念的表现→最初预期成真。",
      "stem": "At the start of a summer debate camp, coaches are told—purely by random assignment—that half of the new students scored in the top 5% on a persuasive-reasoning aptitude test. Throughout the camp, coaches unintentionally give those labeled students more eye contact, extra feedback, and longer speaking opportunities. By the final tournament, the labeled students win significantly more rounds than the unlabeled students. Which defensible claim is best supported by this finding?",
      "clue": "coaches unintentionally give those labeled students more eye contact, extra feedback, and longer speaking opportunities",
      "coach": "抓手（Skill 4.A 提出合理主张）：关注完整因果链——标签原本是随机的，但教练因预期改变了互动方式，最终真的提升了这批学生的表现。哪个主张准确对应这一人际知觉机制？",
      "options": [
        "Students' tournament success reflects an internal locus of control rather than environmental support.",
        "Coaches displayed pessimistic explanatory styles when evaluating unlabeled students' arguments.",
        "Initial expectations can alter interpersonal behavior in ways that elicit confirmatory performance through a self-fulfilling prophecy.",
        "Unlabeled students performed worse solely because downward social comparison reduced their motivation."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。该情境复刻了经典的罗森塔尔效应（Rosenthal & Jacobson）范式：教练原本接受的是随机标签，却因高预期在无意间给予更多眼神交流、反馈与发言机会，进而促使这些学生真实表现优异，完整体现了自我实现预言（self-fulfilling prophecy）。A 错在题干凸显的是外部教练互动（环境因素）而非学生内控点；B 错在题干未提及教练的悲观归因风格；D 错在题干未说明未贴标签学生进行了向下社会比较。"
    }
  ],
  "psychology:4.2": [
    {
      "term": "Cognitive Dissonance",
      "translation": "认知失调",
      "skill": "1.B",
      "rule": "态度与自愿行为冲突 + 外部报酬极低 → 失调最强烈 → 改变态度以合理化行为。",
      "stem": "In a classic-style experiment, volunteers spend an hour sorting identical pegs into trays—a task they all privately find extremely boring. Afterward, the researcher asks each participant to tell the next arriving student that the task was exciting. Group 1 receives $1 for making this statement, whereas Group 2 receives $20. On a later anonymous survey, Group 1 rates the peg-sorting task as significantly more enjoyable than Group 2 does. Which concept best accounts for Group 1's attitude shift?",
      "clue": "Group 1 receives $1 for making this statement, whereas Group 2 receives $20",
      "coach": "抓手：两组人都做了违心行为（把无聊任务说成有趣），为何只拿 $1 的人反而真的觉得任务更有趣？思考“外部理由不足”如何放大行为与态度之间的心理不适。",
      "options": [
        "Out-group homogeneity bias",
        "Belief perseverance",
        "Just-world phenomenon",
        "Cognitive dissonance"
      ],
      "correct": 3,
      "explanation": "正确答案为 D（Cognitive dissonance）。Group 1 仅获得 $1 报酬，无法用“为了丰厚报酬”来合理化自己“撒谎称任务有趣”的行为，因此态度（无聊）与行为（说它有趣）之间产生强烈认知失调；为缓解心理不适，他们将真实态度调整为“任务其实挺有意思”。Group 2 拿了 $20，外部理由充足，失调很小，态度几乎不变。A 错在外群体同质性偏差指把外群体看作千篇一律；B 错在信念固着指面对反证仍坚持原信念，此处态度发生了改变；C 错在公正世界现象指认为人皆自食其果。"
    },
    {
      "term": "Implicit Attitudes & Measures of Central Tendency",
      "translation": "内隐态度与集中趋势统计",
      "skill": "3.B",
      "rule": "先将反应时差值从小到大排序求中位数，再识别极端值如何拉高平均数。",
      "stem": "A researcher administers an Implicit Association Test (IAT) to 7 participants to assess automatic implicit attitudes. Each score in the table represents the participant's mean reaction-time delay (in milliseconds) when pairing counter-stereotypical terms compared with stereotypical terms, where higher positive values indicate stronger implicit bias. Based on the dataset, which statement accurately interprets the central tendency and variation of these scores?",
      "clue": "accurately interprets the central tendency and variation of these scores",
      "table": {
        "columns": [
          "Participant",
          "P1",
          "P2",
          "P3",
          "P4",
          "P5",
          "P6",
          "P7"
        ],
        "rows": [
          [
            "IAT Delay Score (ms)",
            "40",
            "120",
            "95",
            "260",
            "80",
            "110",
            "135"
          ]
        ]
      },
      "coach": "抓手（Skill 3.B 必算题）：先把 7 个数据升序排列（40, 80, 95, 110, 120, 135, 260），分别算出中位数（第 4 个数）、平均数（总和除以 7）和极差（最大值减最小值），观察极端值 260 对均值的影响。",
      "options": [
        "The median is 120 ms and the range is 220 ms, indicating a negatively skewed distribution.",
        "The median is 110 ms and the mean is 120 ms, because the extreme high score of 260 ms pulls the mean above the median.",
        "The mean is 110 ms and the mode is 95 ms, showing that implicit bias scores are perfectly symmetrical.",
        "The range is 135 ms and the median is 95 ms, proving that most participants held no implicit attitudes."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。将 7 个得分升序排列为 40, 80, 95, 110, 120, 135, 260：中位数（第 4 个值）= 110 ms；总和 = 840 ms，均值 = 840 / 7 = 120 ms；极差 = 260 - 40 = 220 ms。由于 P4 的极端高分（260 ms）向右拉升均值，使均值（120 ms）大于中位数（110 ms），分布呈正偏态（positively skewed）。A 错在把中位数与均值颠倒，且右尾长属正偏态而非负偏态；C 错在均值计算错误且数据无众数（所有值均只出现一次）；D 错在极差与中位数均计算错误，且全部为正值说明存在内隐延迟。"
    },
    {
      "term": "Belief Perseverance & Confirmation Bias",
      "translation": "信念固着与确认偏差",
      "skill": "4.B",
      "rule": "原始证据被证伪后信念依然顽固留存 → 用信念固着与确认偏差反驳“事实即能瞬间纠偏”的主张。",
      "stem": "A school board member claims, 'If we simply show students an official fact-check proving a viral social-media rumor about a rival school is completely fabricated, every student will immediately abandon the stereotype.' In a laboratory study testing this issue, students first read fictitious data linking personality traits to firefighting success; even after researchers explicitly revealed that the data were fabricated, most participants continued to endorse their initial theory and selectively recalled details supporting it. Which scientifically grounded reasoning best refutes the board member's claim?",
      "clue": "even after researchers explicitly revealed that the data were fabricated, most participants continued to endorse their initial theory",
      "coach": "抓手（Skill 4.B 循证反驳）：结合题干里的实验发现——“被告知数据纯属虚构后仍坚持原观点并选择性回忆支持细节”——选出精准对应 CED 概念的科学反驳。",
      "options": [
        "Because belief perseverance and confirmation bias lead individuals to cling to discredited beliefs and favor confirming details, factual corrections alone often fail to erase initial stereotypes.",
        "Because ethnocentrism prevents adolescents from understanding written fact-checks, rumors can only be changed through biological interventions.",
        "Because cognitive dissonance automatically makes students accept any new evidence presented by authority figures, rumors disappear on their own.",
        "Because stereotypes increase cognitive load during decision making, students rapidly discard them once new statistics appear."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。题干中“明知数据造假仍坚持原理论”体现了信念固着（belief perseverance），“选择性回忆支持性细节”体现了确认偏差（confirmation bias），二者共同提供科学证据反驳“仅凭辟谣就能立刻消除刻板印象”的观点。B 错在民族中心主义指文化优越评判，且与无法读懂文字或生物干预无关；C 错在认知失调常促使个体通过贬低反证来维持原有态度，而非自动接受权威证据；D 错在 CED 4.2.A.1 明确指出刻板印象是“减轻（reduce）”而非增加认知负荷。"
    }
  ],
  "psychology:4.3": [
    {
      "term": "Peripheral Route to Persuasion & Halo Effect",
      "translation": "外周说服路径与光环效应",
      "skill": "1.B",
      "rule": "跳过逻辑与成分数据，仅凭明星魅力或单一好感推断产品可信 → 外周路径（光环效应）。",
      "stem": "A beverage company launches an advertisement for a new vitamin drink featuring a beloved Olympic gold medalist smiling warmly beside the bottle. The ad provides no clinical data about the drink's ingredients, yet consumers who admire the athlete's charm immediately assume the drink is scientifically superior and trustworthy. According to the elaboration likelihood model, which process best explains this persuasion effect?",
      "clue": "provides no clinical data about the drink's ingredients, yet consumers who admire the athlete's charm immediately assume the drink is scientifically superior",
      "coach": "抓手：广告完全没有提供成分数据或逻辑论据，消费者仅因运动员个人魅力就推断产品“科学且可信”。对照 ELM 的两条路径及 2024 CED 中点名的具体示例。",
      "options": [
        "Central route to persuasion through systematic argument analysis",
        "Door-in-the-face compliance triggered by reciprocity norms",
        "Peripheral route to persuasion illustrated by the halo effect",
        "Informational social influence resulting from task ambiguity"
      ],
      "correct": 2,
      "explanation": "正确答案为 C。根据精细加工可能性模型（ELM），消费者未对产品成分或临床数据进行深入逻辑分析，而是依据代言人的正面光环（charm/celebrity status）直接推断产品科学可靠，这正是外周说服路径（peripheral route）与光环效应（halo effect，CED 4.3.A.3.i 明确列为外周路径实例）的结合。A 错在中心路径需要基于论据和数据的深入加工；B 错在广告不含“先提大要求被拒再折中”的两次请求；D 错在题干未涉及模棱两可的群体共识信息采纳。"
    },
    {
      "term": "Obedience Research & Ethical Procedures",
      "translation": "服从研究与心理实验伦理",
      "skill": "2.D",
      "rule": "当被试出现明显焦虑并要求停止却被权威施压继续，直接违反“随时退出权”与“免受心理伤害”。",
      "stem": "A researcher replicates a classic obedience study in which participants are told by a lab-coated experimenter to deliver progressively stronger electric shocks to an unseen learner whenever the learner errs. Although the shocks are fake, several participants tremble, sweat profusely, and verbally ask to stop. Each time a participant asks to quit, the experimenter sternly says, 'You have no other choice; you must go on.' Which APA ethical guideline is most directly violated by the experimenter's response?",
      "clue": "verbally ask to stop. Each time a participant asks to quit, the experimenter sternly says, 'You have no other choice; you must go on.'",
      "coach": "抓手（Skill 2.D 伦理审查高频题）：锁定实验员拒绝被试停止请求的这句话，对应 APA 人类研究伦理中最直接被侵犯的核心权利。",
      "options": [
        "Failure to maintain confidentiality of participant identities in published results",
        "Failure to use random sampling to ensure external validity across cultures",
        "Failure to provide monetary compensation equal to participants' time commitment",
        "Failure to protect participants from psychological harm and honor their right to withdraw"
      ],
      "correct": 3,
      "explanation": "正确答案为 D。尽管电击是虚假的，但被试出现颤抖、冒汗等剧烈心理痛苦，并且明确口头要求停止时被实验员强硬拒绝（'You have no other choice; you must go on'），这直接违反了 APA 研究伦理中“保护被试免受伤害（protection from harm）”与“无惩罚随时退出权（right to withdraw）”的核心原则。A 错在题干未提及泄露个人隐私；B 错在随机抽样是方法论问题而非伦理准则；C 错在 APA 伦理并未要求必须支付等额报酬。"
    },
    {
      "term": "Social Loafing & Statistical Interpretation",
      "translation": "社会懈怠与群体数据统计",
      "skill": "3.B",
      "rule": "先分别算单人组与多人组的平均数，再结合“集体任务中个人出力下降”识别社会懈怠。",
      "stem": "In a tug-of-war experiment, 5 blindfolded participants pull a rope as hard as they can under two conditions: when they believe they are pulling alone and when they believe they are pulling simultaneously with 5 other teammates (though only their own pulling force is actually recorded). Based on the data table below, which conclusion accurately combines the statistical calculation with the corresponding psychological concept?",
      "clue": "when they believe they are pulling alone and when they believe they are pulling simultaneously with 5 other teammates",
      "table": {
        "columns": [
          "Participant",
          "Pulling Alone (Newtons)",
          "Pulling in 6-Person Group (Newtons)"
        ],
        "rows": [
          [
            "A",
            "620",
            "440"
          ],
          [
            "B",
            "580",
            "400"
          ],
          [
            "C",
            "600",
            "420"
          ],
          [
            "D",
            "640",
            "460"
          ],
          [
            "E",
            "560",
            "380"
          ]
        ]
      },
      "coach": "抓手（Skill 3.B）：计算两列的均值（Mean）和差值，再判断“在匿名集体协作中个体平均出力明显下降”属于哪一项群体动力学现象。",
      "options": [
        "Mean individual force decreased by 180 Newtons (30%) in the group condition, illustrating social loafing driven by diffusion of responsibility.",
        "Mean individual force decreased by 180 Newtons (30%) in the group condition, illustrating social facilitation on a well-learned physical task.",
        "Median individual force decreased by 80 Newtons in the group condition, illustrating deindividuation in a high-arousal crowd.",
        "Mean individual force remained unchanged at 600 Newtons because group polarization equalized individual effort across teammates."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。单人组均值 = (620+580+600+640+560)/5 = 3000/5 = 600 N；6人组均值 = (440+400+420+460+380)/5 = 2100/5 = 420 N。差值 = 600 - 420 = 180 N，降幅 = 180/600 = 30%。被试以为多人合力且个人贡献不被单独评价，责任扩散引发个体出力下降，这正是经典的社会懈怠（social loafing）。B 错在社会助长在简单熟练任务上应使表现“提升”而非下降；C 错在中位数差值同样为 600 - 420 = 180 N（80 N 是每组的极差 range），且不属于去个性化；D 错在均值计算错误且与群体极化无关。"
    }
  ],
  "psychology:4.4": [
    {
      "term": "Ego Defense Mechanisms (Reaction Formation)",
      "translation": "自我防御机制：反向形成",
      "skill": "1.A",
      "rule": "内心厌恶却表现得极度热忱赞美（行为与真实冲动 180° 相反）→ 反向形成（Reaction formation）。",
      "stem": "Marcus harbors strong unconscious resentment toward his older brother, who consistently wins their parents' praise. Instead of expressing any anger, Marcus behaves with exaggerated warmth, showering his brother with overly enthusiastic compliments and volunteering to do his brother's chores every day. According to psychodynamic theory, which ego defense mechanism is Marcus displaying?",
      "clue": "Instead of expressing any anger, Marcus behaves with exaggerated warmth, showering his brother with overly enthusiastic compliments",
      "coach": "抓手：对比 Marcus 内心真实情绪（怨恨）与外在行为表现（过度热情赞美、主动包揽家务）——两者正好完全相反，而不是把怨恨安在哥哥头上或迁怒他人。",
      "options": [
        "Projection",
        "Reaction formation",
        "Displacement",
        "Sublimation"
      ],
      "correct": 1,
      "explanation": "正确答案为 B（Reaction formation，反向形成）。Marcus 通过在意识层面对哥哥表现出极度相反的夸大热情与赞美，来掩饰并抵御潜意识中不被接受的怨恨情绪。A 错在投射（projection）表现为坚称“是哥哥在嫉妒、讨厌我”；C 错在移置（displacement）表现为把对哥哥的怒火发泄到无关的宠物或同学身上；D 错在升华（sublimation）表现为将怨恨冲动转化为体育、音乐等社会认可的建设性成就。"
    },
    {
      "term": "Projective Tests & Non-Experimental Evaluation",
      "translation": "投射测验的信度与效度评估",
      "skill": "2.C",
      "rule": "不同评分者对同一批投射测验给出高度分歧的评分（低 r 值）→ 评分者间信度低。",
      "stem": "A clinical research team evaluates two personality assessment tools by having two independently trained clinicians score the same 40 clients' responses on an ambiguous inkblot projective test and on a standardized personality inventory. The table below reports the agreement correlation (r) between the two clinicians' scores and the correlation with subsequent behavioral observations. Which methodological weakness of projective tests is most directly demonstrated by these data?",
      "clue": "two independently trained clinicians score the same 40 clients' responses on an ambiguous inkblot projective test",
      "table": {
        "columns": [
          "Assessment Tool",
          "Agreement Between Two Clinicians (r)",
          "Prediction of Observed Behavior (r)"
        ],
        "rows": [
          [
            "Ambiguous Inkblot Projective Test",
            "+0.22",
            "+0.18"
          ],
          [
            "Standardized Personality Inventory",
            "+0.91",
            "+0.54"
          ]
        ]
      },
      "coach": "抓手（Skill 2.C）：观察表格两列数字——第一位与第二位临床师对墨迹测验的打分一致性仅为 +0.22，预测实际行为仅为 +0.18，远低于标准化问卷。这分别对应哪两个核心心理测量概念？",
      "options": [
        "Failure to include a double-blind control group during random assignment",
        "Excessive social desirability bias caused by forced-choice true/false items",
        "Confounding due to participants' deliberate faking of unconscious wishes",
        "Low inter-rater reliability and weak predictive validity relative to standardized inventories"
      ],
      "correct": 3,
      "explanation": "正确答案为 D。两位独立受训的临床专家对相同 40 份墨迹测验作答的评分一致性极低（r = +0.22），直接反映评分者间信度差（low inter-rater reliability）；其与后续实际行为观察的相关性同样微弱（r = +0.18），反映预测效度弱（weak predictive validity），显著劣于标准化人格量表（+0.91 与 +0.54）。A 错在该研究属非实验信效度评估而非随机对照实验；B 错在投射测验是开放模糊刺激而非是非题问卷；C 错在表格数据直接揭示的是评分主观分歧与低预测力，而非故意伪装。"
    },
    {
      "term": "Humanistic Theory: Unconditional Positive Regard & Self-Actualization",
      "translation": "人本主义：无条件积极关注与自我实现",
      "skill": "1.A",
      "rule": "无论成败都给予不附带条件的接纳尊重，促进个体发掘潜能 → 无条件积极关注与自我实现倾向。",
      "stem": "After Elena misses a crucial free throw that costs her varsity basketball team the championship, her coach sits beside her and says, 'My care and respect for you never depend on whether a shot goes in; you are valued as a whole person here, and I believe in your capacity to keep growing.' According to humanistic theory of personality, the coach's response is most likely to foster Elena's healthy development by providing what?",
      "clue": "My care and respect for you never depend on whether a shot goes in; you are valued as a whole person here",
      "coach": "抓手：识别教练话语中的核心人本主义要素——“关爱与尊重从不以进球与否为条件”，并相信她的持续成长潜能。",
      "options": [
        "Unconditional positive regard that supports Elena's innate self-actualizing tendency",
        "Rationalization that helps Elena unconsciously blame the referees for the missed shot",
        "Secondary reinforcement that extinguishes Elena's fear of competitive sports",
        "Projection that shifts Elena's disappointment onto her teammates"
      ],
      "correct": 0,
      "explanation": "正确答案为 A。人本主义人格理论（CED 4.4.B.1）强调无条件积极关注（unconditional positive regard）与自我实现倾向（self-actualizing tendency）是健康人格成长的核心动力；教练明确表达接纳与尊重不以成败为条件，帮助 Elena 保持真实自我并继续成长。B 与 D 均为心理动力学的防御机制，与人本主义框架不符；C 属行为主义操作性条件反射术语，不符合题干视角要求。"
    }
  ],
  "psychology:4.5": [
    {
      "term": "Reciprocal Determinism & Self-Efficacy",
      "translation": "交互决定论与自我效能感",
      "skill": "1.A",
      "rule": "认知信念（高自我效能感）→ 主动选择行为 → 塑造支持环境 → 反哺强化信念，即交互决定论。",
      "stem": "Priya believes she is capable of mastering computer programming, so she chooses to enroll in a robotics elective. Her enthusiastic participation prompts the teacher to invite her onto the competitive robotics team, where supportive teammates further strengthen Priya's confidence in her coding abilities. Which social-cognitive concept best describes this ongoing three-way interaction?",
      "clue": "ongoing three-way interaction",
      "coach": "抓手：追踪三个要素如何形成双向循环——个人信念（相信能学好编程）→ 行为（选修并积极参与）→ 环境（老师邀请、队友鼓励）→ 回到个人信心增强。",
      "options": [
        "Unconditional positive regard",
        "Factor analysis of enduring traits",
        "Reciprocal determinism",
        "Reaction formation"
      ],
      "correct": 2,
      "explanation": "正确答案为 C（Reciprocal determinism，交互决定论）。社会认知理论认为个人认知因素（此处为高自我效能感 self-efficacy）、行为选择（选课与积极参与）和环境因素（老师邀请与队友支持）并非单向决定，而是持续三向互动、彼此塑造。A 属人本主义理论；B 属特质理论的量表统计技术；D 属心理动力学自我防御机制。"
    },
    {
      "term": "Big Five Traits & Inferential Correlation Data",
      "translation": "大五人格特质与推论统计解读",
      "skill": "3.C",
      "rule": "先查 p < 0.05 锁定统计显著项，再核对 r 正负方向，并坚决排除因果措辞。",
      "stem": "Using a factor-analyzed Big Five personality inventory, researchers surveyed 320 first-year university students and examined correlations between their five trait scores and end-of-year grade point average (GPA). Based on the inferential results in the table below, which conclusion is best supported?",
      "clue": "correlations between their five trait scores and end-of-year grade point average (GPA)",
      "table": {
        "columns": [
          "Big Five Trait Dimension",
          "Correlation with GPA (r)",
          "p-value"
        ],
        "rows": [
          [
            "Openness to Experience",
            "+0.14",
            "0.012"
          ],
          [
            "Conscientiousness",
            "+0.44",
            "< 0.001"
          ],
          [
            "Extraversion",
            "-0.05",
            "0.370"
          ],
          [
            "Agreeableness",
            "+0.11",
            "0.049"
          ],
          [
            "Emotional Stability",
            "+0.19",
            "0.001"
          ]
        ]
      },
      "coach": "抓手（Skill 3.C 推论统计解读）：比对五行的 r 大小、正负号与 p 值（以 α = 0.05 为显著阈值），同时警惕任何把相关偷换成“导致（causes）”的选项。",
      "options": [
        "High conscientiousness directly causes university students to earn higher GPAs.",
        "Conscientiousness has the strongest significant positive correlation with GPA, while extraversion is not significant.",
        "Extraversion is negatively correlated with GPA at a statistically significant level (p < 0.05).",
        "Emotional stability has a weaker correlation with GPA than openness to experience and is not statistically significant."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。表中尽责性（Conscientiousness）与 GPA 的正相关最强且高度统计显著（r = +0.44, p < 0.001）；外向性（Extraversion）的 r = -0.05, p = 0.370（大于 0.05），无统计显著关联。A 错在相关问卷研究不能得出因果结论（directly causes）；C 错在外向性 p = 0.370 > 0.05，未达统计显著；D 错在情绪稳定性（r = +0.19, p = 0.001）相关性强于开放性（r = +0.14）且高度显著。"
    },
    {
      "term": "Trait Research Design (Longitudinal Study)",
      "translation": "特质稳定性研究设计识别",
      "skill": "2.A",
      "rule": "长期反复追踪同一批样本的 Big Five 得分变化、不操纵自变量 → 纵向非实验设计。",
      "stem": "To examine whether Big Five personality traits remain enduring across adulthood, a psychologist administers a factor-analyzed personality inventory to the same cohort of 600 adults when they are 20, 35, and 50 years old, without manipulating any variables. Which research design is the psychologist using?",
      "clue": "administers a factor-analyzed personality inventory to the same cohort of 600 adults when they are 20, 35, and 50 years old, without manipulating any variables",
      "coach": "抓手（Skill 2.A 研究设计识别）：盯住两个关键信号——“the same cohort（同一批人）”跨 20、35、50 岁多次测量，且“without manipulating any variables（无自变量操纵）”。",
      "options": [
        "Double-blind experimental design",
        "Cross-sectional design",
        "Single-participant case study",
        "Longitudinal non-experimental design"
      ],
      "correct": 3,
      "explanation": "正确答案为 D（Longitudinal non-experimental design，纵向非实验研究）。研究者在 30 年间多次测量“同一批（same cohort）”600 名成年人的人格问卷得分，且未操纵任何自变量，这正是纵向非实验设计。A 错在未操纵自变量，不是实验法；B 错在横断研究（cross-sectional）是在同一时间点比较不同年龄组的不同人群；C 错在样本量为 600 人，并非个案研究。"
    }
  ],
  "psychology:4.6": [
    {
      "term": "Yerkes-Dodson Law (Optimal Arousal)",
      "translation": "耶基斯-多德森定律与最佳唤醒",
      "skill": "1.A",
      "rule": "复杂/生疏任务在中低唤醒达到峰值，简单/熟练任务在较高唤醒表现最佳。",
      "stem": "Refer to the Yerkes-Dodson Law graph showing how physiological arousal relates to performance on two different types of tasks. A surgeon is performing an intricate, unfamiliar microsurgical procedure for the first time, whereas an experienced sprinter is running a routine, well-learned 100-meter dash. Based on the graph, which prediction about their optimal performance is most accurate?",
      "clue": "intricate, unfamiliar microsurgical procedure for the first time, whereas an experienced sprinter is running a routine, well-learned 100-meter dash",
      "figure": "psych-fig-yerkes-dodson",
      "coach": "抓手：先对应两条倒 U 曲线——“首次进行的精密显微手术”属于复杂/困难任务（左侧峰值），“熟练的百米冲刺”属于简单/熟练任务（右侧峰值）。比较二者各自的最佳唤醒水平。",
      "options": [
        "The surgeon will perform best at a low-to-moderate arousal level, whereas the sprinter will perform best at a higher arousal level.",
        "Both the surgeon and the sprinter will perform best when arousal reaches its absolute maximum.",
        "The surgeon will perform best at a high arousal level, whereas the sprinter will perform best at minimal arousal.",
        "Performance on the intricate surgery increases linearly as arousal rises, whereas sprinting follows an inverted-U pattern."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。根据耶基斯-多德森定律（Yerkes-Dodson Law）图示：复杂/困难任务（如首次精密显微手术）的倒 U 曲线峰值偏左，在低至中等唤醒水平时表现最佳，过高唤醒反而导致失误；简单/高度熟练任务（如资深选手的百米冲刺）的峰值偏右，在较高唤醒水平下表现最佳。B 错在极端过高唤醒会导致两类任务均下滑；C 把两类任务的峰值方向完全说反；D 错在复杂任务同样呈倒 U 形而非线性上升。"
    },
    {
      "term": "Self-Determination Theory & Experimental Control",
      "translation": "自我决定理论与实验设计评估",
      "skill": "2.B",
      "rule": "检验预期奖励是否削弱内在动机，必须靠“无奖励对照组”提供基线对比。",
      "stem": "To test self-determination theory and incentive theory, researchers recruit 90 elementary students who already enjoy drawing during free play. Students are randomly assigned to one of three conditions while drawing for 15 minutes: Expected Award (promised a certificate beforehand), Unexpected Award (given a certificate afterward with no prior promise), or No Award. One week later, observers secretly record how many minutes each child voluntarily spends drawing during unstructured play (shown below). What is the primary methodological purpose of the No Award condition?",
      "clue": "primary methodological purpose of the No Award condition",
      "table": {
        "columns": [
          "Experimental Condition",
          "Sample Size (n)",
          "Mean Voluntary Drawing Time 1 Week Later (min)"
        ],
        "rows": [
          [
            "Expected Award",
            "30",
            "8.2"
          ],
          [
            "Unexpected Award",
            "30",
            "16.4"
          ],
          [
            "No Award",
            "30",
            "16.8"
          ]
        ]
      },
      "coach": "抓手（Skill 2.B）：表格显示“预期奖励组”一周后自发画画时间暴跌至 8.2 分钟，而“意外奖励组”（16.4）与“无奖励组”（16.8）保持高位。思考“No Award”作为对照条件在实验中的核心作用。",
      "options": [
        "To eliminate the need for operational definitions of voluntary drawing behavior",
        "To ensure that participants represent the entire global population of children",
        "To serve as a baseline control group so researchers can determine whether external rewards altered intrinsic motivation",
        "To prevent participants from experiencing approach-avoidance conflict during the initial drawing session"
      ],
      "correct": 2,
      "explanation": "正确答案为 C。No Award 组是实验中的对照组（control group），提供了未施加任何外部奖励时的自然内在动机基线（16.8 分钟）；只有与该基线对比，研究者才能确认“预期奖励（8.2 分钟）”显著削弱了原有的内在动机，而“事后意外奖励（16.4 分钟）”未造成削弱。A 错在所有组仍需明确操作性定义（自由活动画画分钟数）；B 错在对照组管内部效度，推广至全球总体需随机抽样；D 错在对照组的目的并非消除趋避冲突。"
    },
    {
      "term": "Lewin's Motivational Conflicts",
      "translation": "勒温动机冲突类型判断",
      "skill": "1.A",
      "rule": "同一目标兼具强烈吸引力与显著负面代价 → 趋避冲突（Approach-avoidance conflict）。",
      "stem": "Nadia receives an offer for her dream internship at a prestigious wildlife reserve in another country. She is thrilled by the career advancement and adventure it offers, yet she feels deeply anxious about leaving her close-knit family and taking on significant travel debt. According to Lewin's motivational conflicts theory, Nadia is experiencing which type of conflict?",
      "clue": "thrilled by the career advancement and adventure it offers, yet she feels deeply anxious about leaving her close-knit family and taking on significant travel debt",
      "coach": "抓手：数一数 Nadia 面对的是“几个目标”——只有一个跨国实习机会，但它同时带有诱人好处（职业晋升与冒险）和痛苦代价（离开家人与负债）。",
      "options": [
        "Approach-approach conflict",
        "Approach-avoidance conflict",
        "Avoidance-avoidance conflict",
        "Drive-reduction conflict"
      ],
      "correct": 1,
      "explanation": "正确答案为 B（Approach-avoidance conflict，趋避冲突）。勒温动机冲突理论将单一选项同时包含正性吸引（梦寐以求的职业发展）与负性排斥（离家焦虑与债务负担）的心理拉锯定义为趋避冲突。A 错在双趋冲突涉及两个同样诱人的选项二选一；C 错在双避冲突涉及两个均令人厌恶的选项二选一；D 并非勒温冲突分类。"
    }
  ],
  "psychology:4.7": [
    {
      "term": "Cognitive-Labeling Model of Emotion",
      "translation": "情绪的认知标签机制",
      "skill": "1.A",
      "rule": "同样的生理唤醒必须结合情境认知解释（贴标签），才能转化为特定情绪体验。",
      "stem": "After drinking two strong espressos, Leo walks across a swaying suspension bridge and notices his heart pounding and palms sweating. When he looks down at the steep canyon below, he consciously interprets his racing pulse as a sign of danger and immediately feels intense fear. Which theoretical view of emotion best explains Leo's experience?",
      "clue": "consciously interprets his racing pulse as a sign of danger and immediately feels intense fear",
      "coach": "抓手（紧扣 2024 CED 不考理论人名的考法）：注意 Leo 先体验到咖啡因与吊桥共同造成的生理唤醒，随后经由“有意识的情境解读/贴标签”才转化为恐惧。",
      "options": [
        "Physiological arousal and subjective emotional experience always occur independently and simultaneously without appraisal.",
        "Facial muscle contractions directly generate fear without requiring any awareness of the surrounding canyon.",
        "Negative emotions broaden cognitive awareness so individuals can discover novel bridge-crossing strategies.",
        "Experiencing a specific emotion requires applying a cognitive label to physiological arousal based on situational cues."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。Leo 先出现心跳加速、手心出汗等一般生理唤醒，再结合悬崖情境对其作出“危险”的认知贴标（cognitive label），由此体验到恐惧——这精准对应 2024 CED 4.7.A.1 中“认知标签决定具体情绪体验”的理论视角。A 错在同步模型认为生理与情绪同时发生且不依赖事后贴标；B 错在面部反馈假说聚焦面部肌肉对情绪的影响，题干未提及表情；C 错在拓宽建构理论指出消极情绪会“收窄（narrow）”而非拓宽认知视野。"
    },
    {
      "term": "Facial-Feedback Hypothesis & Replication Evidence",
      "translation": "面部反馈假说与重复实验循证评估",
      "skill": "4.B",
      "rule": "大规模多实验室重复研究未复现原始显著差异 → 证据呈混合状态，不能支持绝对化主张。",
      "stem": "A motivational speaker claims, 'Science has conclusively proven that forcing your mouth into a smile automatically creates strong happiness in every situation.' To evaluate this claim, consider the summary table comparing an original facial-feedback study with a large-scale multi-lab registered replication in which participants held a pen either with their teeth (forcing a smile) or with their lips (preventing a smile) while rating cartoons on a 0–9 funniness scale. Which evidence-based conclusion best modifies the speaker's claim?",
      "clue": "Science has conclusively proven that forcing your mouth into a smile automatically creates strong happiness in every situation",
      "table": {
        "columns": [
          "Study",
          "Total Participants (N)",
          "Mean Difference (Teeth - Lips)",
          "Statistical Significance"
        ],
        "rows": [
          [
            "Original Study (1988)",
            "92",
            "+0.82 points",
            "p = 0.02 (Significant)"
          ],
          [
            "17-Lab Replication (2016)",
            "1,894",
            "+0.03 points",
            "p = 0.78 (Not Significant)"
          ]
        ]
      },
      "coach": "抓手（Skill 4.B / EBQ 核心思维）：对比原始小样本显著结果（N=92, p=0.02）与 17 家实验室大样本重复实验的非显著结果（N=1,894, p=0.78），思考这如何修正演讲者的绝对化宣称。",
      "options": [
        "The replication proves that emotional expressions are never universal across human cultures.",
        "The original study must be correct because smaller sample sizes reduce random error in p-values.",
        "Because facial-feedback replications show mixed results, claiming forced smiles always cause strong joy overstates the evidence.",
        "The data prove that cognitive appraisal plays zero role in how people evaluate humor."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。原始研究（N=92, +0.82, p=0.02）发现了显著的面部反馈效应，但 17 个实验室的大规模重复研究（N=1,894, +0.03, p=0.78）未发现统计显著差异。这一正一反直接印证了 CED 4.7.A.1 中“面部反馈假说研究产生了混合结果（mixed results）”的严谨表述，说明演讲者的绝对断言夸大了实证证据。A 错在表格检验的是面部反馈而非跨文化普遍性；B 错在较小样本通常抽样误差更大而非更小；D 错在数据恰好质疑了纯肌肉触发的普遍性，绝不能证明认知评估毫无作用。"
    },
    {
      "term": "Universal Expressions & Cultural Display Rules",
      "translation": "普遍情绪表情与文化表达规则",
      "skill": "1.B",
      "rule": "独处时各文化流露相同厌恶表情（普遍性），有权威在场时用微笑掩饰（文化表达规则）。",
      "stem": "In a cross-cultural study, university students from Country A and Country B watch a graphic surgical video under two conditions. When watching alone, students from both countries show nearly identical facial expressions of disgust. However, when a high-status professor sits beside them, students from Country A mask their disgust with polite smiles, whereas students from Country B continue to grimace openly. Which pair of concepts best explains these two findings?",
      "clue": "When watching alone, students from both countries show nearly identical facial expressions of disgust. However, when a high-status professor sits beside them, students from Country A mask their disgust with polite smiles",
      "coach": "抓手：拆开两个实验条件——独处时表情几乎一致说明了什么？权威教授在旁时出现明显的文化掩饰差异又说明了什么？",
      "options": [
        "Universal basic emotional expressions when alone, modified by cultural display rules when an authority figure is present",
        "Broaden-and-build theory when alone, modified by cognitive dissonance when an authority figure is present",
        "Sensation-seeking theory when alone, modified by belief perseverance when an authority figure is present",
        "Facial-feedback hypothesis when alone, modified by out-group homogeneity bias when an authority figure is present"
      ],
      "correct": 0,
      "explanation": "正确答案为 A。两地学生在独处条件下面对同一手术视频表现出几乎一致的厌恶表情，支持基本面部表情的跨文化普遍性（universality of emotions，CED 4.7.B.1）；而在权威教授在场时，A 国学生用礼貌微笑掩饰厌恶，正体现了文化习得的表达规则（cultural display rules，CED 4.7.B.2）对公开情绪展露的约束。B、C、D 各项中的理论均与跨文化表情一致及权威前掩饰现象无关。"
    }
  ],
  "psychology:5.1": [
    {
      "term": "General Adaptation Syndrome (Exhaustion Phase)",
      "translation": "一般适应综合征：衰竭期",
      "skill": "1.B",
      "rule": "长期高压持续数周耗尽资源，随后爆发病毒感染与血压升高 → GAS 衰竭期（Exhaustion phase）。",
      "stem": "When Sofia first learns her family business is facing bankruptcy, her heart races and she feels an immediate jolt of adrenaline. Over the next six weeks, she sleeps four hours a night while tirelessly reorganizing invoices and negotiating with creditors, managing to stay healthy despite constant pressure. The day after the restructuring finally concludes, Sofia develops severe migraines, elevated blood pressure, and a persistent respiratory infection. According to the general adaptation syndrome (GAS), Sofia's sudden illness occurs during which phase?",
      "clue": "The day after the restructuring finally concludes, Sofia develops severe migraines, elevated blood pressure, and a persistent respiratory infection",
      "coach": "抓手：沿时间线切分 GAS 三阶段——刚得知消息心跳飙升是第 1 阶段，连续六周每天只睡四小时硬扛是第 2 阶段，六周后资源耗尽/压力刚落幕便头痛、高血压并感染是第 3 阶段。",
      "options": [
        "Alarm reaction phase, when sympathetic fight-flight-freeze responses first begin",
        "Exhaustion phase, when depleted physiological resources and immune suppression create peak susceptibility to illness",
        "Resistance phase, when the body achieves permanent immunity against chronic stressors",
        "Eustress phase, when motivating challenges eliminate stress hormones from the bloodstream"
      ],
      "correct": 1,
      "explanation": "正确答案为 B（Exhaustion phase，衰竭期）。Sofia 经历了典型的 GAS 三阶段：得知危机时的肾上腺素飙升属警觉期（alarm reaction），六周熬夜苦撑属抵抗期（resistance phase），而在重压持续消耗生理储备并于尾声爆发偏头痛、高血压与呼吸道感染，正对应资源枯竭且免疫抑制最严重的衰竭期（CED 5.1.C.1 明确指出：The greatest susceptibility to illness occurs during the exhaustion phase）。A 错在警觉期发生在最初遇险瞬间；C 错在抵抗期不会产生永久免疫；D 错在 GAS 不存在“积极压力期”。"
    },
    {
      "term": "Adverse Childhood Experiences (ACEs) & Descriptive Statistics",
      "translation": "童年逆境（ACEs）与描述统计计算",
      "skill": "3.B",
      "rule": "分别计算低 ACE 与高 ACE 两组的均值与极差，验证高 ACE 组平均血压及离散度均更高。",
      "stem": "Health psychologists studying the long-term impact of adverse childhood experiences (ACEs) measure resting systolic blood pressure (in mm Hg) in two groups of 40-year-old adults: a Low-ACE group (0–1 ACEs) and a High-ACE group (4 or more ACEs). Based on the sample data below, which statistical interpretation is accurate?",
      "clue": "measure resting systolic blood pressure (in mm Hg) in two groups of 40-year-old adults",
      "table": {
        "columns": [
          "Participant #",
          "Low-ACE Group Systolic BP (mm Hg)",
          "High-ACE Group Systolic BP (mm Hg)"
        ],
        "rows": [
          [
            "1",
            "110",
            "128"
          ],
          [
            "2",
            "114",
            "134"
          ],
          [
            "3",
            "118",
            "136"
          ],
          [
            "4",
            "120",
            "140"
          ],
          [
            "5",
            "118",
            "162"
          ]
        ]
      },
      "coach": "抓手（Skill 3.B 精确计算）：分别求两列的平均数（Mean = 总和/5）、中位数（Median）和极差（Range = 最大值 - 最小值），然后逐项核对数值与健康心理含义。",
      "options": [
        "The Low-ACE group has a higher mean systolic blood pressure (118 mm Hg) than the High-ACE group (136 mm Hg).",
        "Both groups share the exact same range of 10 mm Hg, showing no difference in blood pressure variation.",
        "The High-ACE group's median systolic blood pressure is 140 mm Hg, which is 24 mm Hg higher than the Low-ACE group's mean.",
        "The High-ACE group has a mean systolic blood pressure of 140 mm Hg (24 mm Hg higher than the Low-ACE mean of 116 mm Hg) and a wider range (34 vs. 10 mm Hg)."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。精确验算：Low-ACE 组总和 = 110+114+118+120+118 = 580，均值 = 580/5 = 116 mm Hg，升序排列为 110, 114, 118, 118, 120（中位数 = 118，众数 = 118），极差 = 120 - 110 = 10 mm Hg。High-ACE 组总和 = 128+134+136+140+162 = 700，均值 = 700/5 = 140 mm Hg，中位数 = 136 mm Hg，极差 = 162 - 128 = 34 mm Hg。两组均值差 = 140 - 116 = 24 mm Hg，且高 ACE 组极差更大（34 vs. 10），呼应了 ACEs 增加成年高血压（hypertension）风险的研究趋势。A 错在把两组的均值写错且方向颠倒；B 错在高 ACE 组极差为 34 而非 10；C 错在高 ACE 组中位数为 136 而非 140。"
    },
    {
      "term": "Problem-Focused vs. Emotion-Focused Coping",
      "translation": "问题导向应对与情绪导向应对",
      "skill": "1.B",
      "rule": "直接采取行动消除或改善可控压力源本身 → 问题导向应对（Problem-focused coping）。",
      "stem": "After earning a failing grade on his first organic chemistry midterm, Devon feels intense distress. Rather than simply distracting himself, he analyzes every missed exam question, attends his professor's weekly office hours, and creates a structured daily study schedule to master the material before the next test. Which coping strategy is Devon primarily demonstrating?",
      "clue": "analyzes every missed exam question, attends his professor's weekly office hours, and creates a structured daily study schedule",
      "coach": "抓手：看 Devon 的行动是指向“改变造成压力的问题本身”（考不好的知识漏洞），还是指向“安抚情绪”或“照料社交联结”。",
      "options": [
        "Problem-focused coping",
        "Emotion-focused coping",
        "Tend-and-befriend response",
        "General adaptation alarm reaction"
      ],
      "correct": 0,
      "explanation": "正确答案为 A（Problem-focused coping，问题导向应对）。期中失利属于可控的压力源，Devon 通过逐题分析错因、参加教授答疑和制定每日学习计划，直接着手消除压力源本身，属于典型的问题导向应对。B 错在情绪导向应对侧重缓解内部焦虑情绪（如深呼吸、运动发泄、寻求安慰）而非直接解决知识短板；C 错在照料联结指通过照顾自己/他人及维系亲密人际支持缓解压力；D 错在警觉期是遇险瞬间的自动交感神经反应，非主动认知行为应对策略。"
    }
  ],
  "psychology:5.2": [
    {
      "term": "Gratitude & Subjective Well-Being",
      "translation": "感恩表达与主观幸福感",
      "skill": "1.B",
      "rule": "定期书写并表达对他人善意的感激能直接提升主观幸福感，属于积极心理学核心干预。",
      "stem": "In a 6-week intervention study, college students are randomly assigned to two groups. Every Sunday evening, Group A writes a detailed letter thanking a mentor or family member for specific kindnesses and shares it with them, whereas Group B writes an objective list of routine weekly errands. At the end of six weeks, Group A reports significantly higher life satisfaction and positive mood than Group B. Which positive-psychology concept best explains Group A's outcome?",
      "clue": "writes a detailed letter thanking a mentor or family member for specific kindnesses and shares it with them",
      "coach": "抓手：锁定 Group A 的核心操作——向导师或家人书写并分享具体的感谢信，随后生活满意度与积极情绪显著高于控制组。",
      "options": [
        "Posttraumatic growth following acute distress",
        "Emotion-focused suppression of negative memories",
        "Expressing gratitude to enhance subjective well-being",
        "Temperance virtue developed through social comparison"
      ],
      "correct": 2,
      "explanation": "正确答案为 C（Expressing gratitude to enhance subjective well-being）。CED 5.2.B.1 明确指出：表达感恩（expressing gratitude）作为一种积极主观体验，能够显著提升主观幸福感（subjective well-being），题干中的感恩信随机干预正是积极心理学的代表性实证范式。A 错在题干未涉及任何创伤经历；B 错在写感恩信不是压抑负面记忆；D 错在感恩属于超越（transcendence）美德而非节制（temperance），且题干不涉及社会比较。"
    },
    {
      "term": "Signature Strengths & Non-Experimental Limitations",
      "translation": "标志性优势与非实验相关研究的局限",
      "skill": "2.C",
      "rule": "横断问卷发现践行标志性优势与幸福感正相关，但非实验设计无法排除反向因果与第三变量。",
      "stem": "A positive psychologist administers a cross-sectional survey to 450 working adults measuring both how frequently they exercise their signature strengths (across the six virtues of wisdom, courage, humanity, justice, temperance, and transcendence) and their current subjective well-being. The survey yields a strong positive correlation (r = +0.52, p < 0.001), leading a journalist to headline the story, 'Using Character Strengths Causes Workplace Happiness.' Why is the journalist's conclusion methodologically flawed?",
      "clue": "administers a cross-sectional survey to 450 working adults measuring both how frequently they exercise their signature strengths",
      "coach": "抓手（Skill 2.C 非实验方法论评估）：这是一项横断问卷调查（cross-sectional survey），没有任何自变量操纵或随机分组，因此记者标题里的 'Causes' 犯了什么经典研究方法错误？",
      "options": [
        "Because the study used a non-experimental correlational survey without random assignment, it cannot rule out reverse causation or confounding third variables.",
        "Because a correlation coefficient of r = +0.52 is too weak to be statistically significant even when p < 0.001.",
        "Because the six categories of virtues cannot be operationally defined using standardized self-report questionnaires.",
        "Because positive psychology research requires case studies of clinical disorders rather than large community samples."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。横断问卷属于非实验相关研究（non-experimental correlational design），未对“使用标志性优势”进行实验操纵和随机分组，因此存在方向性问题（可能本来就更快乐的员工更有动力发挥优势）和第三变量问题（例如友好职场环境或充裕收入同时推高两者），绝不能仅凭 r = +0.52 断言因果关系。B 错在 p < 0.001 明确表示统计高度显著且 r = +0.52 属中等偏强相关；C 错在 VIA 优势量表正是标准化操作性定义；D 错在积极心理学特意面向普通人群大样本开展实证研究。"
    },
    {
      "term": "Posttraumatic Growth",
      "translation": "创伤后成长的科学主张",
      "skill": "4.A",
      "rule": "经历严重创伤与真实痛苦之后，个体可能发展出更深的人生意义、人际珍视与韧性 → 创伤后成长。",
      "stem": "Two years after surviving a devastating wildfire that destroyed his neighborhood, Mateo acknowledges that the months immediately following the disaster were intensely painful and frightening. However, he also reports that rebuilding alongside neighbors gave him deeper gratitude for close relationships, newfound confidence in his ability to endure hardship, and clearer life priorities than he had before the fire. Which defensible claim is best supported by Mateo's experience?",
      "clue": "rebuilding alongside neighbors gave him deeper gratitude for close relationships, newfound confidence in his ability to endure hardship, and clearer life priorities than he had before the fire",
      "coach": "抓手（Skill 4.A 提出严谨可辩护主张）：注意 Mateo 既承认灾后数月非常痛苦，又在重建后获得了超越灾前的关系深度、抗压信心与人生清晰度。排除过于极端或混淆防御机制的选项。",
      "options": [
        "Mateo is displaying unconscious denial because genuine trauma survivors can never experience positive personal change.",
        "Natural disasters automatically guarantee greater happiness for every survivor regardless of social support.",
        "Mateo's shift reflects eustress rather than distress because wildfires stimulate optimal Yerkes-Dodson arousal.",
        "Although trauma causes real suffering, some individuals experience posttraumatic growth characterized by stronger relationships, resilience, and renewed meaning."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。Mateo 的经历精准诠释了创伤后成长（posttraumatic growth, CED 5.2.B.3）：创伤确实带来真实痛苦，但在应对与社会重建过程中，部分个体可能萌发出更紧密的人际连结、更强韧性与更清晰的人生意义（注意措辞使用谨慎科学的 'some individuals'）。A 错在否认（denial）是拒绝承认创伤发生，而 Mateo 坦然面对过痛苦；B 错在“必然保证所有人更快乐”过于绝对，无视 PTSD 等负面结局；C 错在毁灭性野火属极端创伤性压力（traumatic distress），绝非积极压力 eustress。"
    }
  ],
  "psychology:5.3": [
    {
      "term": "Criteria for Psychological Disorders & Cultural Norms",
      "translation": "心理障碍界定标准与文化规范",
      "skill": "1.B",
      "rule": "符合本文化习俗、既无个人痛苦又无日常功能受损的行为，不应诊断为心理障碍。",
      "stem": "During a traditional month-long mourning ritual practiced across his rural community, Kwame speaks aloud daily to his late grandfather's portrait and reports feeling deeply comforted by a sensed spiritual presence. Kwame continues to manage his farm effectively, enjoys strong family relationships, and experiences no personal suffering from this practice. When an unfamiliar clinician from another country evaluates whether Kwame has a psychological disorder, which reasoning best aligns with DSM and ICD diagnostic principles?",
      "clue": "practiced across his rural community, Kwame speaks aloud daily to his late grandfather's portrait and reports feeling deeply comforted",
      "coach": "抓手（Skill 1.B 文化规范与障碍判定）：逐一核查三大标准——是否偏离其所属文化规范？是否存在主观痛苦（distress）？是否存在日常功能受损（dysfunction）？",
      "options": [
        "Kwame should be diagnosed with a schizophrenia spectrum disorder because speaking aloud to deceased relatives deviates from Western statistical norms.",
        "Kwame should not be diagnosed with a psychological disorder because his behavior aligns with cultural norms and causes neither personal distress nor daily dysfunction.",
        "Kwame should be diagnosed under the evolutionary perspective because mourning rituals do not directly increase physical survival.",
        "Kwame should be diagnosed only if he scores low on a projective inkblot personality test."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。根据 CED 5.3.A.1 与 DSM/ICD 原则，界定心理障碍需综合评估功能受损（dysfunction）、主观痛苦（distress）以及特定文化背景下的社会规范偏离（deviation from social norms）。Kwame 的哀悼行为符合其社区文化规范，不仅未引起痛苦反而带来安慰，且农务与家庭功能完好，因此不应诊断为心理障碍。A 错在用西方文化标准误判本土习俗（民族中心主义误诊）；C 错在哀悼仪式属正常文化行为；D 错在投射测验不是 DSM/ICD 诊断依据。"
    },
    {
      "term": "Diathesis-Stress Model & Evidence Reasoning",
      "translation": "素质-压力模型的实证推理",
      "skill": "4.B",
      "rule": "高遗传风险与高生活压力叠加时发病率非线性暴增（远高于单独一项）→ 素质-压力交互模型。",
      "stem": "A commentator argues, 'Major psychological disorders are purely genetic; environmental stress makes almost no difference once someone inherits high-risk genes.' A longitudinal epidemiological study tracks 2,000 adults over ten years, grouping them by genetic vulnerability and chronic severe life stress, and records disorder onset rates in the table below. Which evidence-based conclusion best refutes the commentator's claim?",
      "clue": "purely genetic; environmental stress makes almost no difference once someone inherits high-risk genes",
      "table": {
        "columns": [
          "Genetic Vulnerability (Diathesis)",
          "Chronic Severe Life Stress",
          "10-Year Disorder Onset Rate"
        ],
        "rows": [
          [
            "Low Genetic Risk",
            "Low Life Stress",
            "2%"
          ],
          [
            "Low Genetic Risk",
            "High Life Stress",
            "7%"
          ],
          [
            "High Genetic Risk",
            "Low Life Stress",
            "11%"
          ],
          [
            "High Genetic Risk",
            "High Life Stress",
            "42%"
          ]
        ]
      },
      "coach": "抓手（Skill 4.B 循证反驳）：对比“高遗传风险+低压力（11%）”与“高遗传风险+高压力（42%）”的巨大落差，看出这最直接支持哪一个交互模型。",
      "options": [
        "The data prove that genetic factors play no role because 7% of low-risk adults still developed a disorder.",
        "The data support the purely behavioral perspective because only learned stimulus-response associations produce disorders.",
        "The jump from 11% to 42% onset under high stress in high-risk adults supports the diathesis-stress gene-environment interaction.",
        "The data demonstrate that diagnostic manuals such as the DSM and ICD overestimate disorder prevalence due to cultural stigma."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。表中拥有高遗传易感性的群体在低压力下 10 年发病率仅 11%，但当叠加严重慢性生活压力时，发病率跃升至 42%（几乎翻四倍），远超单一因素的简单相加。这为素质-压力模型（diathesis-stress model，CED 5.3.C.2）提供了强有力的实证支撑，直接反驳了“纯基因决定、环境无关紧要”的论点。A 错在高基因风险在两类压力下均高于低基因风险组，说明基因明显起作用；B 错在忽略了明显的基因差异；D 错在表格测量发病率交互作用，与诊断手册高估或污名无关。"
    },
    {
      "term": "Diagnostic Ethics, Training & Stigma",
      "translation": "诊断伦理、专业资质与标签污名风险",
      "skill": "2.D",
      "rule": "未经专业训练的诊断标签会放大污名化、确认偏差与系统性歧视，违背循证诊断与伦理规范。",
      "stem": "A high school administrator who has no clinical training downloads an unverified online checklist, informally labels several outspoken female and minority students as having 'conduct and mood disorders,' and places those labels in their permanent school files without parental consent or evidence-based assessment. Which critique best reflects psychological standards and ethical concerns regarding classification?",
      "clue": "has no clinical training downloads an unverified online checklist, informally labels several outspoken female and minority students",
      "coach": "抓手（Skill 2.D 伦理与专业规范评估）：找出题干中的多重违规点——缺乏专业临床训练、使用未经验证工具、无知情同意、可能受性别/种族刻板印象影响并留下永久性污名标签。",
      "options": [
        "Accurate diagnosis requires specialized clinical training and evidence-based tools like the DSM or ICD; informal labeling risks severe stigma, discrimination, and sexist or racist bias.",
        "Informal checklists are ethically acceptable as long as the administrator adopts a humanistic perspective when interviewing students.",
        "The administrator's only error is failing to use random assignment before adding labels to permanent student records.",
        "Labeling students early always yields purely positive outcomes because it automatically guarantees access to biomedical treatments."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。CED 5.3.A.2–3 明确指出：诊断心理障碍必须由接受过专门训练的专业人士使用循证诊断工具（如 DSM 或 ICD）完成；缺乏资质的随意贴标签不仅无效，还可能受种族歧视（racism）、性别歧视（sexism）与文化偏见扭曲，给学生带来长期污名化（stigma）与不公对待。B 错在任何视角下无资质随意诊断都严重违背专业伦理；C 错在临床诊断并非随机实验；D 错在诊断具有正反双面后果，错误标签弊大于利。"
    }
  ],
  "psychology:5.4": [
    {
      "term": "Schizophrenia Spectrum Disorders (Positive/Negative Symptoms & Dopamine Hypothesis)",
      "translation": "精神分裂症谱系：阳性/阴性症状与多巴胺假说",
      "skill": "1.A",
      "rule": "幻听与被害妄想属阳性症状（多出异常），情感平淡与意志减退属阴性症状（功能缺失），生物机制关联多巴胺亢进。",
      "stem": "At age 22, Malik begins hearing commanding voices when no one is in the room and firmly insists that radio towers are broadcasting his private thoughts to spies. At the same time, his facial expressions become completely flat, his speech loses emotional tone, and he loses all motivation to attend classes or shower. Which classification accurately distinguishes Malik's symptoms and identifies a biological hypothesis linked to his condition?",
      "clue": "hearing commanding voices when no one is in the room and firmly insists that radio towers are broadcasting his private thoughts to spies. At the same time, his facial expressions become completely flat",
      "coach": "抓手：先拆分前半段“听见不存在的声音 + 坚信电台广播其思想”（多出来的异常知觉/信念）与后半段“面部表情彻底平淡 + 丧失动力”（正常功能缺失），再对应生物假说。",
      "options": [
        "Dissociative identity disorder caused by serotonin excess, where flat affect represents a positive symptom",
        "Bipolar I disorder characterized by hypomania, where delusions represent a negative symptom",
        "Schizophrenia spectrum disorder where flat affect is a positive symptom and hallucinations are a negative symptom linked to low GABA",
        "Schizophrenia spectrum disorder with positive hallucinations/delusions, negative flat affect/avolition, and excess dopamine activity"
      ],
      "correct": 3,
      "explanation": "正确答案为 D。Malik 的幻听（hallucinations）与被害/思维广播妄想（delusions）属于在正常体验之外额外增添的阳性症状（positive symptoms）；情感平淡（flat affect）与意志缺乏（avolition）属于正常情感与动机功能缺失的阴性症状（negative symptoms）。在生物学成因上，精神分裂症谱系障碍（尤其阳性症状）与多巴胺假说（dopamine hypothesis，多巴胺过度活跃）高度相关。A 错在精神分裂症不是解离性身份障碍；B 错在妄想不是阴性症状且非双相轻躁狂；C 把阳性与阴性症状完全写反。"
    },
    {
      "term": "Identifying Selected Psychological Disorders from Clinical Profiles",
      "translation": "多病例临床症状表识别（含文化特定综合征）",
      "skill": "3.A",
      "rule": "逐一比对侵入仪式（OCD）、躁狂抑郁交替（Bipolar I）、创伤闪回（PTSD）与日本文化冒犯恐惧（taijin kyofusho）。",
      "stem": "A clinical psychology seminar reviews intake summaries for four clients (W, X, Y, and Z) shown in the table below. Which row accurately matches all four clients to their corresponding psychological disorder or culture-bound syndrome from the AP Psychology framework?",
      "clue": "accurately matches all four clients to their corresponding psychological disorder or culture-bound syndrome",
      "table": {
        "columns": [
          "Client",
          "Primary Clinical Presentation"
        ],
        "rows": [
          [
            "W",
            "Recurrent intrusive thoughts of deadly germs relieved only by washing hands 40 times daily"
          ],
          [
            "X",
            "Alternating two-week periods of grandiose sleepless euphoria with reckless spending and severe depressive episodes"
          ],
          [
            "Y",
            "Six months after surviving a highway crash, experiences vivid flashbacks, nightmares, avoidance of cars, and hypervigilance"
          ],
          [
            "Z",
            "A young adult in Japan experiencing intense dread that his blushing and eye contact will offend or embarrass other people"
          ]
        ]
      },
      "coach": "抓手（Skill 3.A 信息识别）：快速为四位客户贴上核心标签——W：侵入念头+40次洗手；X：两周浮夸失眠狂喜+重度抑郁；Y：车祸后闪回噩梦高警觉；Z：在日本害怕自己脸红/眼神冒犯他人。",
      "options": [
        "W: Hoarding disorder; X: Persistent depressive disorder; Y: Panic disorder; Z: Ataque de nervios",
        "W: Obsessive-compulsive disorder; X: Bipolar I disorder; Y: Posttraumatic stress disorder; Z: Taijin kyofusho",
        "W: Obsessive-compulsive personality disorder; X: Bipolar II disorder; Y: Generalized anxiety disorder; Z: Agoraphobia",
        "W: Specific phobia; X: Schizophrenia; Y: Dissociative amnesia; Z: Social anxiety disorder exclusively found in Western cultures"
      ],
      "correct": 1,
      "explanation": "正确答案为 B。逐一核对完全精准：W 的侵入性细菌念头（obsession）+ 每天洗手 40 次中和焦虑（compulsion）= 强迫症（OCD）；X 持续两周的夸大失眠亢奋伴冲动挥霍（完全躁狂发作 mania）与严重抑郁交替 = 双相 I 型障碍（Bipolar I）；Y 在车祸创伤后出现闪回、噩梦、回避驾车与高警觉 = 创伤后应激障碍（PTSD）；Z 在日本文化中强烈恐惧自己脸红或眼神冒犯/令他人尴尬 = 对人恐怖症（*taijin kyofusho*，CED 5.4.E 文化特定综合征）。A、C、D 均存在多项症状错配（例如 C 将躁狂误作双相 II 型轻躁狂，将 OCD 误作 OCPD；A 将对人恐怖症误作拉美文化中的 *ataque de nervios*）。"
    },
    {
      "term": "Personality Disorders (Cluster B & Cluster C) Differential Claim",
      "translation": "人格障碍分类与鉴别诊断主张",
      "skill": "4.A",
      "rule": "反社会型人格障碍（B 簇）核心是漠视他人权利与无悔意，与内向怕拒的回避型（C 簇）本质迥异。",
      "stem": "A student reviewing personality disorders writes, 'Because antisocial personality disorder includes the word antisocial, it describes extremely shy people who avoid parties because they fear criticism and rejection.' Based on DSM classification of personality disorder clusters, which defensible claim corrects this misconception?",
      "clue": "includes the word antisocial, it describes extremely shy people who avoid parties because they fear criticism and rejection",
      "coach": "抓手（Skill 4.A 精准纠偏主张）：拆穿字面望文生义的陷阱——心理学中的 'Antisocial'（反社会）指的是什么行为特征、属哪一簇？而“极度怕批评与被拒绝而回避社交”又对应哪一种人格障碍、属哪一簇？",
      "options": [
        "Antisocial personality disorder belongs to Cluster A and is defined primarily by odd magical thinking and paranoid suspicion.",
        "Both shyness and criminal violence fall under Cluster B narcissistic personality disorder, so the student's definition is mostly accurate.",
        "Antisocial PD (Cluster B) involves remorse-free violation of others' rights, whereas shyness from fear of rejection defines avoidant PD (Cluster C).",
        "Antisocial personality disorder is a neurodevelopmental disorder beginning in infancy and is unrelated to personality disorder clusters."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。这是 AP 心理学临床板块最经典的望文生义陷阱：反社会型人格障碍（Antisocial PD）属于 B 簇（Cluster B，戏剧/情绪/不稳定型），特征是长期漠视并侵犯他人权利、欺骗冲动且缺乏悔意；而因害怕被批评和拒绝而极力回避社交，对应的是 C 簇（Cluster C，焦虑/恐惧型）中的回避型人格障碍（Avoidant PD）。A 错在 A 簇古怪怪异型含偏执型、分裂样与分裂型；B 错在两者分属不同簇且非自恋型；D 错在反社会型属成年人格障碍而非婴儿期神经发育障碍。"
    }
  ],
  "psychology:5.5": [
    {
      "term": "Behavioral Exposure Therapy (Systematic Desensitization)",
      "translation": "行为暴露疗法：系统脱敏",
      "skill": "1.A",
      "rule": "将渐进式肌肉放松与由浅入深的恐惧阶梯逐步配对以消除恐惧 → 系统脱敏（行为/ABA 暴露疗法）。",
      "stem": "To treat a client's severe specific phobia of elevators, a therapist first teaches the client deep breathing and progressive muscle relaxation. Together, they construct a ranked fear hierarchy ranging from looking at a photograph of an elevator to riding alone to the tenth floor, practicing relaxation at each step until anxiety subsides before advancing. Which therapeutic technique is the clinician using?",
      "clue": "progressive muscle relaxation. Together, they construct a ranked fear hierarchy ranging from looking at a photograph of an elevator to riding alone",
      "coach": "抓手：锁定两大核心步骤——先教“渐进式肌肉放松”，再搭建由弱到强的“恐惧阶梯（fear hierarchy）”逐级暴露并保持放松，这对应应用行为分析（ABA）下的哪项经典技术？",
      "options": [
        "Free association derived from psychodynamic therapy",
        "Aversion therapy pairing elevators with an unpleasant physical stimulus",
        "Person-centered active listening focused solely on unconditional positive regard",
        "Systematic desensitization, an exposure therapy grounded in applied behavior analysis and conditioning"
      ],
      "correct": 3,
      "explanation": "正确答案为 D（Systematic desensitization，系统脱敏）。系统脱敏属于应用行为分析（ABA）框架下的暴露疗法（CED 5.5.D.3），通过反条件反射原理将放松状态与恐惧阶梯（fear hierarchy）中的刺激由低到高逐步配对，最终消退电梯恐惧。A 错在自由联想属于心理动力学疗法；B 错在厌恶疗法是把不良行为与痛苦刺激配对；C 错在以人为中心疗法不采用行为放松训练与恐惧阶梯。"
    },
    {
      "term": "Inferential Data in Psychotherapy & Medication Clinical Trials",
      "translation": "抑郁症心理与药物临床试验推论数据解读",
      "skill": "3.C",
      "rule": "先查各组相对等待对照组的 p 值，再检查两项单一疗法间及联合疗法的统计显著性。",
      "stem": "Researchers conduct a 12-week randomized controlled trial evaluating treatments for major depressive disorder across four randomly assigned groups (n = 60 per group). Depression severity is measured on a 0–50 standardized scale before and after treatment, where larger score drops indicate greater improvement. Based on the inferential comparisons in the table below, which conclusion is best supported?",
      "clue": "12-week randomized controlled trial evaluating treatments for major depressive disorder across four randomly assigned groups",
      "table": {
        "columns": [
          "Treatment Group",
          "Mean Symptom Drop (0–50 scale)",
          "p-value vs. Waitlist Control",
          "Key Pairwise Comparison"
        ],
        "rows": [
          [
            "Waitlist Control",
            "3.1",
            "—",
            "Baseline"
          ],
          [
            "SSRI Antidepressant Only",
            "13.8",
            "p < 0.001",
            "vs. CBT Only: p = 0.41 (NS)"
          ],
          [
            "CBT Only",
            "14.4",
            "p < 0.001",
            "vs. SSRI Only: p = 0.41 (NS)"
          ],
          [
            "Combined SSRI + CBT",
            "21.6",
            "p < 0.001",
            "vs. Either Monotherapy: p = 0.004"
          ]
        ]
      },
      "coach": "抓手（Skill 3.C 推论统计核验）：看清三个统计结论——① 三种活性治疗相对 Waitlist 均 p < 0.001；② SSRI 单独 vs. CBT 单独的 p = 0.41（无显著差异）；③ 联合治疗 vs. 任一单独疗法 p = 0.004（显著更优）。",
      "options": [
        "CBT alone produced a statistically significantly greater improvement than SSRI medication alone.",
        "Neither SSRI medication nor CBT outperformed the waitlist control group.",
        "SSRI and CBT each significantly outperformed the waitlist control, and combined SSRI + CBT yielded the largest reduction.",
        "The waitlist control group's 3.1-point drop proves that antidepressant medications act purely as placebos."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。表中 SSRI 单药组（降 13.8 分，p < 0.001）与 CBT 单独组（降 14.4 分，p < 0.001）均显著优于等待对照组（3.1 分），两者之间无统计显著差异（p = 0.41）；而联合 SSRI + CBT 组降幅达 21.6 分，显著优于任一单一疗法（p = 0.004），完美呼应了 CED 5.5.B.1 现代临床“常将药物与心理治疗联合”的循证趋势。A 错在 CBT 与 SSRI 单用对比 p = 0.41 > 0.05，不具统计显著差异；B 与 p < 0.001 矛盾；D 错在三种治疗降幅均显著超过基线自然缓解，绝非纯安慰剂。"
    },
    {
      "term": "APA Clinical Ethics & Empirical Limits of Hypnosis",
      "translation": "APA 临床伦理原则与催眠的循证边界",
      "skill": "2.D",
      "rule": "宣称用催眠找回婴儿期压抑记忆违背实证证据，擅自泄露来访者信息违反保密/忠诚伦理。",
      "stem": "A licensed therapist advertises that she can use hypnosis to regress clients back to age two and retrieve 100% accurate repressed memories of childhood trauma. During an intake session, she guarantees recovery to an anxious client and later discusses the client's identifiable case details on a public podcast without permission. Which evaluation accurately identifies the empirical and APA ethical violations in this scenario?",
      "clue": "use hypnosis to regress clients back to age two and retrieve 100% accurate repressed memories of childhood trauma",
      "coach": "抓手（Skill 2.D 伦理与循证双核查）：一查催眠到底对什么有效、对什么没科学证据（CED 5.5.F.1）；二查在公开播客擅自谈论可识别来访者信息与夸大承诺违反了哪些 APA 临床伦理原则（CED 5.5.C.1）。",
      "options": [
        "The therapist followed appropriate ethical standards because hypnosis is scientifically validated for accurate age regression, though she should have used group therapy instead.",
        "Evidence does not support hypnosis for accurate age-regressed recall, and false guarantees plus disclosing client details violate nonmaleficence, fidelity, integrity, and respect.",
        "The scenario violates only research debriefing rules for laboratory experiments and does not apply to clinical psychotherapy.",
        "Hypnosis is scientifically proven to cure schizophrenia spectrum disorders, so the only ethical issue is failing to prescribe lithium alongside hypnosis."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。一方面，CED 5.5.F.1 明确指出：催眠虽对缓解疼痛与焦虑有效，但科学研究不支持使用催眠来找回准确记忆或进行年龄回溯（易引发虚假记忆伤害来访者）；另一方面，治疗师做出 100% 准确的虚假承诺并在播客公开泄露可识别的来访者隐私，严重违背了 APA 临床伦理原则（CED 5.5.C.1）中的无伤害（nonmaleficence）、忠诚保密（fidelity）、正直诚实（integrity）以及尊重个人权利与尊严（respect for people's rights and dignity）。A 与 D 均违背关于催眠的实证科学结论；C 错在临床实践同样受严格 APA 伦理约束。"
    }
  ]
};
