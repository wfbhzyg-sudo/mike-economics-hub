// Expanded bilingual CED formulas, causal mechanisms, visual diagram guides, and problem-solving steps.
export const expandedLessonFocus = {
  "micro:1.1": {
    "goal": "Classify land, labor, physical capital, and entrepreneurship in production decisions and calculate the opportunity cost of scarce resource choices（准确划分四大生产要素及其报酬，并识别稀缺资源选择中的机会成本）。",
    "rule": "Limited resources (Land, Labor, Physical Capital, Entrepreneurship) relative to unlimited wants create scarcity, making every choice carry an opportunity cost equal to the value of the single next-best alternative forgone（有限资源面对无限欲望产生稀缺性，任何选择的机会成本等于所放弃的次优单一方案的价值）。",
    "formulas": [
      {
        "label": "四大生产要素与对应要素报酬 (Factors & Factor Payments)",
        "expr": "Land → Rent（地租） ｜ Labor → Wages（工资） ｜ Capital → Interest（利息） ｜ Entrepreneurship → Profit（利润）",
        "note": "未经加工的自然资源归入 Land；体力与脑力工时归入 Labor；人造生产工具归入 Physical Capital；创新组织与担责归入 Entrepreneurship。",
        "latex": [
          "\\text{Land (土地)} \\rightarrow \\text{Rent (地租)}, \\qquad \\text{Labor (劳动)} \\rightarrow \\text{Wages (工资)}",
          "\\text{Physical Capital (实物资本)} \\rightarrow \\text{Interest (利息)}, \\qquad \\text{Entrepreneurship (企业家)} \\rightarrow \\text{Profit (利润)}"
        ]
      },
      {
        "label": "完整机会成本计价公式 (Total Economic Opportunity Cost)",
        "expr": "Opportunity Cost = Explicit Cost（显性直接货币支出） + Implicit Cost（隐性放弃的次优净收益）",
        "note": "即使某项活动门票免费（Explicit Cost = $0），只要占用具有次优用途的时间或资源，其机会成本依然严格大于零。",
        "latex": [
          "\\text{Opportunity Cost} = \\text{Explicit Cost (直接货币支出)} + \\text{Implicit Cost (放弃的次优净收益)}"
        ]
      },
      {
        "label": "无稀缺物品（Free Good）的严格判定条件",
        "expr": "Not Scarce (Free Good) ⟺ Opportunity Cost = 0 at Price = $0",
        "note": "只有当人们获取更多该物品无需放弃任何其他有价值资源时，它才不稀缺；政府免费发放但耗费税款生产的物品依然是稀缺品（Scarce good）。",
        "latex": [
          "\\text{Free Good (非稀缺品)} \\;\\Longleftrightarrow\\; \\text{Opportunity Cost} = 0 \\quad (\\text{at } P = \\$0)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "因果主线：Scarcity ↑ → Choice → Trade-off → Opportunity Cost",
        "detail": "因为资源总量有限（Finite resources）且具有多种竞争性用途（Competing uses），将资源投入用途 A 就必然减少对用途 B 的投入（Trade-off）；所有被放弃用途中价值最高那一项的价值，就是选择 A 的 Opportunity Cost。"
      },
      {
        "title": "四大生产要素（FOP）快速判别准则",
        "detail": "按投入品在生产过程中的物理角色区分：矿藏、森林、耕地、水与原油属于 Land；工程师、教师、装配工工时属于 Labor；装配线、货车、商用电脑、厂房属于 Physical Capital；创办企业并承担盈亏风险的组织者属于 Entrepreneurship。"
      },
      {
        "title": "非竞争性知识与稀缺性的特殊边界（CED MKT-1.A.2）",
        "detail": "绝大多数土地、劳动力与实物资本具有竞争性（Rivalrous）因而稀缺；但已确立的公开知识（Established knowledge，如勾股定理）具有非竞争性（Non-rivalrous，一人使用不减少他人可用量），在复制与使用环节不呈现传统物理稀缺。"
      }
    ],
    "diagram": {
      "type": "fop-scarcity",
      "title": "稀缺性、四大生产要素与机会成本逻辑图 (Scarcity & Factors of Production)",
      "axes": "结构流向：四大生产要素（4 Inputs） → 稀缺生产约束（Scarcity Constraint） → 选择与次优机会成本（Choice & OC）",
      "steps": [
        "1. 识别左端生产要素：区分自然资源（Land）、人力工时（Labor）、人造机器厂房（Physical Capital）与承担风险的组织者（Entrepreneurship），剔除现金与证券。",
        "2. 追踪中部稀缺约束：有限要素撞上无限人类需求，箭头分叉表示必须在互斥生产或消费方案之间做取舍（Trade-offs）。",
        "3. 锁定右端机会成本：未被选中的各方案按净收益排序，【排名第一的放弃方案（Next-best alternative）】再加上直接费用，即为 Opportunity Cost。"
      ],
      "caption": "核心铁律：“There is no such thing as a free lunch”——零价格（Zero price）绝不等于零机会成本（Zero opportunity cost）。"
    },
    "apply": "解题时先排查金融资产干扰项锁定实物资本；再把决策者的所有互斥备选方案按净价值从高到低排序，取直接支出加上【被放弃的最高单一备选价值】得出机会成本。",
    "applySteps": [
      "第一步（辨要素 / 排金融）：遇到生产要素分类题，先划掉 Money / Bank Loan / Stocks / Bonds（金融资产），锁定直接参与生产的人造设备为 Physical Capital。",
      "第二步（排备选 / 取单一最高）：遇到机会成本题，列出若不选当前方案，同一时段或同一笔资源最可能从事的互斥替代方案，只挑价值最高的那一项。",
      "第三步（算总额 / 显隐相加）：例：花 $15 买票看球赛 4 小时，若不去看球可兼职赚 $72 或帮邻居辅导赚 $50，则看球赛的机会成本 = $15 + max($72, $50) = $87（切勿算成 $15 + $72 + $50 = $137）。"
    ],
    "pitfall": "Produced tools and machines count as physical capital, whereas money, stocks, and bonds are financial assets; a zero-price good is still scarce whenever producing or obtaining it requires giving up alternative uses of resources（人造生产工具才算实物资本，现金股债属于金融资产；免费发放的商品只要耗费有替代用途的资源就依然稀缺）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 5,
      "printedPage": 5
    }
  },
  "micro:1.2": {
    "goal": "Contrast how command, market, and mixed economic systems answer what, how, and for whom to produce using central planning versus price signals and property rights（对比三种经济体制如何通过中央指令或价格与产权机制回答三大配置问题）。",
    "rule": "Command economies allocate state-owned resources through centralized government directives, whereas market economies allocate privately owned resources through decentralized price signals and profit incentives backed by enforceable property rights（指令经济靠国有制与中央计划配置资源，市场经济靠受保护的私人产权与价格激励分散配置资源）。",
    "formulas": [
      {
        "label": "三大核心资源配置问题 (Three Fundamental Allocation Questions)",
        "expr": "1. What to produce?（生产什么） ｜ 2. How to produce?（如何生产） ｜ 3. For whom to produce?（谁来消费）",
        "note": "市场经济分别靠：消费者支付意愿与利润信号（What）、厂商最小成本要素组合（How）、要素报酬决定的购买力（For whom）来回答。",
        "latex": [
          "1.\\; \\text{What to produce? (生产什么)} \\qquad 2.\\; \\text{How to produce? (如何生产)} \\qquad 3.\\; \\text{For whom? (谁消费)}"
        ]
      },
      {
        "label": "经济体制连续谱定位 (Economic Systems Spectrum)",
        "expr": "Pure Command（纯中央计划 / 国有） ⟷ Mixed Economy（市场 + 政府干预） ⟷ Pure Market（纯价格机制 / 私有）",
        "note": "区分体制的两个核心标尺：① 生产要素归谁所有（Public vs. Private ownership）；② 谁做配置决策（Central planners vs. Price system）。",
        "latex": [
          "\\text{Command (中央计划/公有)} \\;\\longleftrightarrow\\; \\text{Mixed (市场+政府)} \\;\\longleftrightarrow\\; \\text{Free Market (价格机制/私有)}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "价格信号（Price Signals）如何自动引导要素流动",
        "detail": "当消费者对某商品偏好上升 → 市场价格 P ↑ → 行业利润上升 → 吸引更多资本与劳动力流入该行业（回答 What）；同时厂商为使利润最大化会主动采用成本最低的要素比例与技术（回答 How）。"
      },
      {
        "title": "私人产权（Property Rights）为何是市场运转的必要前提",
        "detail": "只有当法律保障资产所有者的排他使用权、收益权与自由转让权时，企业家才愿意投资研发与购置实物资本，买卖双方才能放心达成自愿互利交易（Voluntary exchange）。"
      },
      {
        "title": "混合经济（Mixed Economy）中政府介入的经济逻辑",
        "detail": "自由市场能高效配置私人物品，但在国防等公共物品（Public goods）、污染等外部性（Externalities）、反垄断及低收入保障领域可能出现市场失灵或分配悬殊，因此混合经济结合了市场效率与政府政策。"
      }
    ],
    "diagram": {
      "type": "econ-systems",
      "title": "经济体制连续谱与三大资源配置机制对比图 (Economic Systems & Resource Allocation)",
      "axes": "横向连续谱：政府控制度与公有制比重（左端 Command 高 → 中部 Mixed → 右端 Market 低 / 私人产权与价格主导）",
      "steps": [
        "1. 查所有权归属（Ownership）：左端 Command 由政府拥有土地与资本；右端 Market 由私人家庭与企业拥有生产要素；中部 Mixed 兼具私营主体与公共部门。",
        "2. 查协调机制（Coordinating Mechanism）：左端靠中央计划配额（Central planning quotas）；右端靠市场价格与利润/效用激励（Prices & incentives）。",
        "3. 对照三大问题（What / How / For Whom）：沿着连续谱向右移动，决策权从政府计划委员会转向无数分散的消费者与厂商。"
      ],
      "caption": "高频考点：判断一个体制更偏向 Market 还是 Command，关键看“谁拥有生产要素”以及“价格由市场供求决定还是政府指令决定”。"
    },
    "apply": "做经济体制辨析题时，紧扣“要素所有权（私人 vs 国家）”与“协调机制（价格激励 vs 行政计划）”两条主线；凡问市场经济特有的制度前提，优先锁定私人产权保护（Protection of property rights）。",
    "applySteps": [
      "第一步（剔除共性干扰项）：若选项出现 Scarcity（稀缺性）、Opportunity cost（机会成本）或 Specialization（专业化分工），它们在计划经济和市场经济中都存在，不能作为区分两者的本质差异。",
      "第二步（核对产权与价格）：若题干问 Market / Capitalist economy 的核心特征，锁定 Private property rights（私人产权）与 Prices acting as incentives（价格作为资源流动激励）。",
      "第三步（判断体制转型影响）：例：某国取消政府钢材生产配额、允许钢厂自负盈亏并按市场价格销售，这代表从 Command 向 Mixed/Market 转型，价格信号将替代行政命令引导钢材产量。"
    ],
    "pitfall": "Scarcity exists in every economic system; command and market economies differ in who owns factors of production and whether central planners or market prices coordinate allocation（稀缺性在一切体制下都存在；计划经济与市场经济的根本区别在于要素归谁所有、靠行政指令还是价格信号配置资源）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 6,
      "printedPage": 6
    }
  },
  "micro:1.3": {
    "goal": "Read points, slopes, and shifts on a PPC to calculate opportunity costs and distinguish resource underutilization from long-run economic growth（通过 PPC 点位、曲率与移动准确计算机会成本，并区分资源闲置恢复与长期经济增长）。",
    "rule": "Points on the PPC are productively efficient, points inside represent unemployment/inefficiency, points outside are currently unattainable without trade or growth, and a bowed-out curve reflects increasing opportunity cost from specialized resources（线上有效率、线内有闲置、线外不可达；要素专用性导致机会成本递增和曲线外凸）。",
    "formulas": [
      {
        "label": "PPC 区间与单位机会成本公式 (Total & Per-Unit Opportunity Cost)",
        "expr": "Total OC of ΔX = |ΔY forgone| ｜ Per-Unit OC of 1 X = |ΔY forgone| / |ΔX gained|",
        "note": "若 X 在横轴、Y 在纵轴，获得 1 单位横轴商品 X 的机会成本等于该段 PPC 斜率的绝对值 |ΔY / ΔX|；从曲线内低效点垂直/水平移到曲线上时，无需放弃任何产出（OC = 0）。",
        "latex": [
          "\\text{Total OC of } \\Delta X = |\\Delta Y_{\\text{forgone}}|, \\qquad \\text{Per-Unit OC of } 1\\,X = \\frac{|\\Delta Y_{\\text{forgone}}|}{|\\Delta X_{\\text{gained}}|}"
        ]
      },
      {
        "label": "资本品投资与未来 PPC 外移速度 (Capital Goods & Future Growth)",
        "expr": "More Capital Goods Today（当前选偏纵轴资本品的点） → Larger Future Capital Stock → Faster Outward Shift of Future PPC",
        "note": "消费品（Consumer goods）满足当期效用但不扩大产能；实物资本品（Capital goods）增加未来生产要素存量，使未来 PPC 外移幅度更大。",
        "latex": [
          "\\text{More Capital Goods Today} \\;\\Longrightarrow\\; \\Delta K \\uparrow \\;\\Longrightarrow\\; \\text{Faster Outward Shift of Future } PPC"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么真实世界的 PPC 向外凸出（Bowed-Out）？",
        "detail": "资源并非完全同质（Resources are not equally adaptable）：起初扩产消费品时，会先调拨最擅长做消费品、最不擅长做资本品的工人与设备（放弃资本品极少）；继续扩产则被迫抽调原本最擅长制造精密机器的工程师（放弃资本品剧增），导致边际机会成本递增。"
      },
      {
        "title": "对称外移（Symmetric Shift）vs. 单一行业技术进步（Pivotal Shift）",
        "detail": "通用资源增加（如劳动力或电力普及）使两轴截距同时外扩；若仅 X 行业发生技术进步，则 X 轴最大截距外移、Y 轴最大截距不变（绕 Y 轴截距向外旋转），但这同样允许经济体同时多生产 X 和 Y！"
      },
      {
        "title": "经济衰退/高失业 vs. 自然灾害毁损要素",
        "detail": "经济衰退导致工厂停工、失业率上升，资源依然存在只是闲置 → 点移向 PPC 内部；而地震、战争永久摧毁厂房与耕地，导致可用生产要素存量减少 → 整条 PPC 向内移动（Inward shift）。"
      }
    ],
    "diagram": {
      "type": "ppc-bowed",
      "title": "外凸型生产可能性曲线：效率、机会成本递增与增长 (Bowed-Out PPC Model)",
      "axes": "横轴（X-axis）：Consumer Goods（消费品） ｜ 纵轴（Y-axis）：Capital Goods（资本品）",
      "steps": [
        "1. 判点位状态：曲线上的点（如 A、B、C、D）代表充分就业与生产有效率（Efficient）；内部点 U 代表失业或低效（Inefficient）；外部点 W 在不贸易、不增长时不可达（Unattainable）。",
        "2. 读切线陡峭度：向右下方移动（横轴消费品 ↑）时，曲线越来越陡（|ΔY/ΔX| ↑），直观显示每多产 1 单位消费品所放弃的资本品越来越多（Increasing OC）。",
        "3. 辨点移与线移：失业率下降是 U → B/C（点向线靠拢）；资本积累或技术进步是整条 PPC 向右上方外推，使原本不可达的 W 变为可达。"
      ],
      "caption": "读图秒杀技巧：横轴产品机会成本直接看斜率绝对值 |ΔY/ΔX|——曲线越陡，横轴产品的边际机会成本越高！"
    },
    "apply": "做 PPC 题先定性质（点移动还是线移动）、再看形状（外凸=递增 OC，直线=不变 OC）、最后做坐标减法：永远看清题目问的是“这一整段放弃多少”还是“平均每 1 单位放弃多少”。",
    "applySteps": [
      "第一步（锁定起止坐标）：在图或表中标出起点 (X1, Y1) 与终点 (X2, Y2)；若起点在曲线内部而终点在曲线上且两产出一增一平，则放弃量为 0。",
      "第二步（做减法辨总/单）：例：在标准外凸 PPC 上从 B(10, 24) 移至 C(20, 14)，消费品增加 10 单位，资本品从 24 降至 14，获得这 10 单位消费品的总机会成本 = 24 − 14 = 10 单位资本品（单位机会成本 = 10 / 10 = 1 单位资本品）。",
      "第三步（区分点移与线移）：凡见“减少失业 / 启用闲置机器”选内部点移向曲线；凡见“新增劳动力 / 投资资本品 / 技术突破”选 PPC 向外移动；凡见“自然灾害摧毁工厂”选 PPC 向内移动。"
    ],
    "pitfall": "Reducing unemployment moves the economy from a point inside the PPC toward the curve without shifting the PPC outward; only an increase in resource quantity/quality or technology shifts the PPC outward（降低失业率只会让生产点从曲线内部移向曲线，不会使 PPC 外移；只有要素总量/质量提升或技术进步才会使 PPC 外移）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 6,
      "printedPage": 6
    }
  },
  "micro:1.4": {
    "goal": "Solve output and input tables or linear PPCs to identify absolute advantage, comparative advantage, specialization, and mutually beneficial terms of trade（熟练运用 OOO 与 IOU 法则判定绝对优势、比较优势、出口方向及互利贸易条件区间）。",
    "rule": "Specialize in the good with the lower opportunity cost (Output: Other Over; Input: Other Under), and trade at a price strictly between the two producers' domestic opportunity costs so both consume beyond their PPCs（按更低机会成本分工：产出题另一项在上 OOO，投入题另一项在下 IOU；互利贸易比价严格介于两国机会成本之间）。",
    "formulas": [
      {
        "label": "产出题机会成本口诀：OOO (Output: Other Goes Over)",
        "expr": "OC of 1 unit of Good X = (Maximum Output of Y) / (Maximum Output of X)",
        "note": "标志词：units produced per hour / per day / with fixed resources。绝对优势看产量更大（More output）；比较优势看 OOO 算出的机会成本更小。",
        "latex": [
          "\\text{Output Problem (OOO):} \\quad OC_X = \\frac{\\text{Max Output of } Y}{\\text{Max Output of } X} \\;\\text{units of } Y"
        ]
      },
      {
        "label": "投入题机会成本口诀：IOU (Input: Other Goes Under)",
        "expr": "OC of 1 unit of Good X = (Input Required for 1 X) / (Input Required for 1 Y)",
        "note": "标志词：hours / workers / acres needed to produce ONE unit。绝对优势看耗时更少（Fewer hours）！例如造 1 辆车花 6 小时、造 1 辆单车花 2 小时，造 1 辆车的成本 = 6 / 2 = 3 辆单车。",
        "latex": [
          "\\text{Input Problem (IOU):} \\quad OC_X = \\frac{\\text{Input Required for } 1\\,X}{\\text{Input Required for } 1\\,Y} \\;\\text{units of } Y"
        ]
      },
      {
        "label": "互利贸易条件不等式 (Mutually Beneficial Terms of Trade)",
        "expr": "OC_Exporter(X) < Terms of Trade Price of 1 X (in units of Y) < OC_Importer(X)",
        "note": "出口国（低成本方）卖 1X 换回的 Y 必须高于自己的生产成本 OC_Exporter；进口国（高成本方）买 1X 付出的 Y 必须低于自己国内造 X 的成本 OC_Importer。",
        "latex": [
          "OC_{\\text{Exporter}}(X) \\; < \\; \\text{Terms of Trade Price of } 1\\,X \\; < \\; OC_{\\text{Importer}}(X)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么绝对优势不决定贸易方向？",
        "detail": "即便名医打字速度比秘书快一倍（名医在看病和打字上都有绝对优势），名医打字 1 小时放弃的是高额诊疗产出（机会成本极高），让秘书专门打字、名医专门看病再交换，总产出依然更高。"
      },
      {
        "title": "互为倒数定理：为什么一人不可能包揽两项比较优势？",
        "detail": "设甲国 1X 的机会成本为 a 单位 Y，乙国为 b 单位 Y。若 a < b（甲在 X 有比较优势），取倒数必有 1/a > 1/b，即乙国生产 1Y 的机会成本（1/b 单位 X）必然低于甲国（1/a 单位 X），故乙必在 Y 有比较优势；若 a = b，则双方均无比较优势，无互利贸易空间。"
      },
      {
        "title": "贸易如何让消费点落到国内 PPC 之外（CPC > PPC）",
        "detail": "一国将资源全部移至比较优势产品的轴截距点进行专业化生产（生产点仍在自身 PPC 端点上），然后按优于国内斜率的国际贸易比价（Terms of Trade line）向另一轴交换，其消费可能性线（Trading possibilities line）会整体位于国内 PPC 外侧。"
      }
    ],
    "diagram": {
      "type": "comparative-advantage-ppc",
      "title": "两国线性 PPC 比较优势与贸易后消费可能性线 (Comparative Advantage & Trading Possibilities)",
      "axes": "横轴（X-axis）：Good X 产量与消费量 ｜ 纵轴（Y-axis）：Good Y 产量与消费量（对比两国斜率与贸易线）",
      "steps": [
        "1. 比截距判绝对优势：在同等资源下，哪国在 X 轴（或 Y 轴）上的最大产量截距更靠外，哪国就在该商品上拥有 Absolute Advantage。",
        "2. 比斜率判比较优势：PPC 越平坦（|ΔY/ΔX| 越小），横轴商品 X 的机会成本越低 → 平坦方出口 X；PPC 越陡峭，纵轴商品 Y 的机会成本越低 → 陡峭方出口 Y。",
        "3. 画贸易线超 PPC：从专业化生产的截距端点出发，按斜率介于两国 PPC 斜率之间的 Terms of Trade 折线进行交换，消费点（Consumption point）即可越出国内 PPC 边界！"
      ],
      "caption": "秒杀口诀：平的曲线专攻横轴（Flatter PPC specializes in X-axis good），陡的曲线专攻纵轴（Steeper PPC specializes in Y-axis good）！"
    },
    "apply": "先花 3 秒看清表头是 Output（产多少）还是 Input（花多少时间）！立刻在草稿纸上写出 2×2 机会成本小表格，圈出每列较小的数字即为比较优势，两个数字的开区间即为互利贸易条件。",
    "applySteps": [
      "第一步（定题型 OOO vs IOU）：若表头写“Units per day”用 OOO（另一产量÷本产量）；若表头写“Hours per unit”用 IOU（本工时÷另一工时，且工时小者有绝对优势！）。",
      "第二步（圈小值定分工）：算出两国生产 1X 和 1Y 的机会成本后，在 X 列圈出数值更小者（出口 X），在 Y 列圈出数值更小者（出口 Y），两圈必在对角线上！",
      "第三步（卡区间定贸易价）：例：Alpha 产 1 吨钢放弃 2 块太阳能板，Beta 产 1 吨钢放弃 4 块太阳能板 → Alpha 出口钢、Beta 出口太阳能板，1 吨钢的互利比价必须满足 2 块 < 价格 < 4 块（如 1 吨钢换 3 块太阳能板）。"
    ],
    "pitfall": "Never confuse input tables (hours needed per unit, where fewer hours = absolute advantage and IOU = Other Under) with output tables (units produced per hour, where more units = absolute advantage and OOO = Other Over); trade lets nations consume, not produce, outside their PPC（切勿把投入表当产出表算反；贸易只能让一国在 PPC 之外消费，而不能在 PPC 之外生产）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 10,
      "printedPage": 10
    }
  },
  "micro:1.5": {
    "goal": "Compute total economic costs (explicit + implicit), ignore sunk costs, and find the optimal quantity or choice that maximizes total net benefit from tables or scenarios（准确加总显性与隐性成本、排除沉没成本，并通过总收益与边际分析锁定总净收益最大化的最优决策）。",
    "rule": "Total economic cost equals explicit plus implicit costs (excluding sunk costs); optimal choice maximizes Total Net Benefit (TB − TC), which for incremental decisions occurs by expanding up to the last unit where MB ≥ MC（总经济成本 = 显性 + 隐性成本且不含沉没成本；最优决策最大化 TB − TC，即增量扩张至 MB ≥ MC 的最后一单位）。",
    "formulas": [
      {
        "label": "总经济成本构成公式 (Total Economic Cost)",
        "expr": "Total Economic Cost = Explicit Costs（直接货币支出） + Implicit Costs（自有资源放弃的次优收益）",
        "note": "自有资金投入开店放弃的银行存款利息、店主辞职放弃的原工资、自有房产自用放弃的租金，全部必须计入 Implicit Costs。",
        "latex": [
          "\\text{Total Economic Cost} = \\text{Explicit Costs (显性成本)} + \\text{Implicit Costs (隐性机会成本)}"
        ]
      },
      {
        "label": "总净收益最大化准则 (Total Net Benefit Maximization)",
        "expr": "Maximize TNB(Q) = TB(Q) − TC(Q)  ⟺  Expand Q while MB(Q) ≥ MC(Q), stop before MB < MC",
        "note": "不可拆分的整体项目（All-or-nothing choices）直接比较各方案的 TB − TC；可逐单位调整的活动（Incremental choices）吸收所有 MB > MC 的单位。",
        "latex": [
          "\\max\\; TNB(Q) = TB(Q) - TC(Q) \\;\\Longleftrightarrow\\; \\text{Expand } Q \\text{ while } MB(Q) \\ge MC(Q)"
        ]
      },
      {
        "label": "沉没成本无关性法则 (Sunk Cost Irrelevance Rule)",
        "expr": "Proceed with current action ⟺ Additional Benefit (MB) ≥ Additional Recoverable Cost (MC)",
        "note": "过去已付且不可退还的支出（Sunk cost）在“做”与“不做”两种情形下都已失去，两相抵消，对当前最优决策的影响严格为 0。",
        "latex": [
          "\\text{Optimal Marginal Choice:} \\quad MB \\ge MC \\quad (\\text{Ignore Sunk Costs } FC_{\\text{sunk}})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么 MB > MC 时必须继续增加、MB < MC 时必须削减？",
        "detail": "总净收益的变化量 ΔTNB = ΔTB − ΔTC = MB − MC。当 MB > MC 时，每多做 1 单位都给总净收益带来正增量（ΔTNB > 0）；一旦越过交点进入 MB < MC 区域，每多做 1 单位都会吞噬之前积累的净收益（ΔTNB < 0），因此 MB = MC（离散表中 MB ≥ MC 的最后整数）令总净收益达到顶峰。"
      },
      {
        "title": "隐性成本如何改变“看似赚钱”的商业决策",
        "detail": "若某创业者年营业收入 $90,000，显性原料租金支出 $30,000（会计账面赚 $60,000），但他为此辞去了年薪 $52,000 的工作并占用了原本年收租 $18,000 的自有商铺（隐性成本 $70,000），则总经济成本高达 $100,000，总净收益为 −$10,000，转回原工作并出租商铺反而多赚 $10,000！"
      },
      {
        "title": "不可细分决策（Discrete）与边际增量决策（Incremental）的衔接（CED CBA-1.B.2）",
        "detail": "当决策只能整包选择（如在 A、B、C 三个城市中选一处建厂）时，无法按 1 单位递增求边际，必须直接算出每个方案的 TB − TC 取最大值；当决策可按小时/件数连续微调时，比较 MB 与 MC 与最大化 TB − TC 完全等价。"
      }
    ],
    "diagram": {
      "type": "marginal-cost-benefit",
      "title": "边际收益 (MB) 与边际成本 (MC) 决定总净收益最大化 (Marginal Cost-Benefit Analysis)",
      "axes": "横轴（X-axis）：Quantity of Activity (Q) ｜ 纵轴（Y-axis）：Marginal Benefit & Marginal Cost ($ per unit)",
      "steps": [
        "1. 读两条曲线走势：MB 因边际效用/收益递减而向右下方倾斜；MC 因机会成本递增而水平或向右上方倾斜。",
        "2. 找交点左侧区域（Q < Q*）：MB 位于 MC 上方（MB > MC），两线之间围成的三角形面积即为累积的总净收益（Total Net Benefit），应继续向右扩产/扩消至 Q*。",
        "3. 避开交点右侧区域（Q > Q*）：MC 高于 MB（MC > MB），若强行超过 Q*，超出部分会产生净损失（无谓损失三角形），把原本最大的总净收益拉低。"
      ],
      "caption": "核心结论：总净收益（TB − TC）在 MB = MC 的最优数量 Q* 处达到最大值，而非在 MB 最大或 TB 最大处！"
    },
    "apply": "遇到成本计算题先列“显性清单 + 隐性清单（放弃薪水/租金/利息） − 划掉沉没成本”；遇到表格最优化题，立刻在旁边加一列 MB 和 MC（若表给的是 TB/TC 就做逐行相减求差），选最后一个 MB > MC 的数量。",
    "applySteps": [
      "第一步（识别并划掉沉没成本）：看到 nonrefundable（不可退还）、already spent（已支出）等字眼，直接打叉清零，绝不带入后续比较。",
      "第二步（补齐显性与隐性成本）：将直接掏钱付出的账单（Explicit）与自有时间/资金/房产放弃的最优替代回报（Implicit）相加，得到真实经济成本。",
      "第三步（逐行核对 MB 与 MC）：例：运营第 1、2、3、4 辆班车的 MB 分别为 $900、$750、$600、$480，MC 分别为 $300、$350、$450、$550 → 前 3 辆均满足 MB > MC（净增 +$600、+$400、+$150），第 4 辆 MB ($480) < MC ($550)（净亏 $70），故最优数量为 3 辆，最大总净收益 = $1,150。"
    ],
    "pitfall": "Never stop where MB − MC is largest (usually unit 1), and never expand just because Total Benefit exceeds Total Cost; total net benefit is maximized by continuing up to the last unit where MB ≥ MC while ignoring sunk costs（切勿停在边际净收益最大的第 1 单位，也别只看 TB > TC 就盲目扩张；忽略沉没成本并推进到 MB ≥ MC 的最后一单位才能使总净收益最大）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 13,
      "printedPage": 13
    }
  },
  "micro:1.6": {
    "goal": "Use marginal utility per dollar (MU/P) and the budget constraint to solve consumer choice tables and predict consumption adjustments after price or income changes（结合每美元边际效用 MU/P 与预算约束求解最优消费组合，并判断失衡调整方向）。",
    "rule": "Total utility rises as long as MU > 0 (peaking at MU = 0 for a free good), and constrained utility maximization requires both exhausting income (Px·Qx + Py·Qy = I) and equating marginal utility per dollar across goods (MUx / Px = MUy / Py)（只要 MU > 0 总效用就递增；预算约束下效用最大化必须同时满足花光预算且各商品 MU/P 相等）。",
    "formulas": [
      {
        "label": "边际效用与总效用换算公式 (Total & Marginal Utility)",
        "expr": "MU_n = TU_n − TU_{n−1}  ｜  TU_n = MU_1 + MU_2 + … + MU_n",
        "note": "当商品免费（P = $0）时，消费者一直消费到 MU = 0（此时 TU 最大）；当商品有正价格 P > 0 时，消费停在 MB = P（或跨商品 MU/P 相等）处。",
        "latex": [
          "MU_n = \\frac{\\Delta TU}{\\Delta Q} = TU_n - TU_{n-1}, \\qquad TU_n = \\sum_{k=1}^{n} MU_k"
        ]
      },
      {
        "label": "双商品效用最大化双条件 (Utility-Maximization Conditions)",
        "expr": "① MU_X / P_X = MU_Y / P_Y   且   ② P_X · Q_X + P_Y · Q_Y = Income",
        "note": "注意 AP Micro CED 明确规定：不考无差异曲线（Indifference curves），所有多商品消费者均衡题一律用 MU_X / P_X = MU_Y / P_Y 求解！",
        "latex": [
          "\\frac{MU_X}{P_X} = \\frac{MU_Y}{P_Y} \\qquad \\text{and} \\qquad P_X Q_X + P_Y Q_Y = \\text{Income}"
        ]
      },
      {
        "label": "失衡调整不等式法则 (Reallocation Rule when Dis-equilibrated)",
        "expr": "If MU_X / P_X > MU_Y / P_Y  ⇒  Buy MORE X and LESS Y",
        "note": "多买 X → 因边际效用递减，MU_X ↓ → MU_X/P_X ↓；少买 Y → 退回更高边际效用单位，MU_Y ↑ → MU_Y/P_Y ↑，直至两边重新相等！",
        "latex": [
          "\\frac{MU_X}{P_X} > \\frac{MU_Y}{P_Y} \\;\\Longrightarrow\\; Q_X \\uparrow,\\; Q_Y \\downarrow \\;\\Longrightarrow\\; MU_X \\downarrow,\\; MU_Y \\uparrow \\;\\text{until equal}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么 MUx/Px > MUy/Py 时挪动 1 美元能净赚总效用？",
        "detail": "假设 MUx/Px = 9 utils/$，MUy/Py = 6 utils/$。从商品 Y 上撤回 $1 支出，损失 6 utils；把这 $1 改花在商品 X 上，新增 9 utils！总支出分文未增，总效用却立刻净涨 +3 utils（9 − 6 = +3）。只要两者不等，这种套利式腾挪就能继续提高总效用。"
      },
      {
        "title": "水与钻石悖论（Paradox of Value）的边际效用解答",
        "detail": "水对维持生命的总效用（Total Utility）远大于钻石，但市场日常供水充裕，人们喝到最后一瓶水时的边际效用（MU_water）很低；而钻石极其稀少，第一颗钻石的边际效用（MU_diamond）极高。消费者对额外 1 单位的最高支付意愿取决于边际效用（MU）而非总效用（TU）！"
      },
      {
        "title": "价格与名义收入同比例翻倍时的“零货币幻觉”性质",
        "detail": "若消费者收入 I 翻倍（×2），同时商品 X 和 Y 的价格 Px、Py 也全部翻倍（×2），预算方程 (2Px)Qx + (2Py)Qy = 2I 两边同除以 2 与原方程完全一致，且 (MUx/2Px) = (MUy/2Py) 比值关系不变，因此最优购买量 Qx*、Qy* 保持完全不变！"
      }
    ],
    "diagram": {
      "type": "utility-maximization",
      "title": "总效用 (TU)、边际效用递减 (MU) 与等边际均衡图 (Utility Maximization & Diminishing MU)",
      "axes": "上图纵轴：Total Utility (TU) ｜ 下图纵轴：Marginal Utility (MU) & MU/P ｜ 共同横轴：Quantity Consumed (Q)",
      "steps": [
        "1. 上下对照看斜率：上图 TU 曲线切线斜率等于下图 MU 数值；随着 Q 增加，MU 向右下方倾斜（> 0），对应 TU 向上攀升但越来越平缓（增速递减）。",
        "2. 锁定免费极值点：当下图 MU 穿过横轴等于 0 时，正上方 TU 恰好到达抛物线最高顶点（Satiation point）；越过该点 MU < 0，TU 开始掉头下降。",
        "3. 匹配多商品 MU/P 高度：在双商品预算分配中，分别除以各自价格得到 MUx/Px 与 MUy/Py，调整两商品购买量直至最后一美元的柱高相等且恰好花完预算。"
      ],
      "caption": "必背对应关系：MU > 0 且递减 ⟺ TU 以递减速率增加；MU = 0 ⟺ TU 最大；MUx/Px = MUy/Py ⟺ 预算内总效用最大！"
    },
    "apply": "做消费者均衡表格题只需机械执行“一除、二配、三验钱”三步法，30 秒内必出唯一正确答案，绝对零失误！",
    "applySteps": [
      "第一步（一除：补齐 MU/P 列）：若表给的是 TU，先逐行减出 MU；然后立刻把 X 列的 MU 全除以 Px，把 Y 列的 MU 全除以 Py，绝不裸看 MU！",
      "第二步（二配：圈出所有 MUx/Px = MUy/Py 的相等对）：找出两列中 MU/P 数值相同的所有候选组合 (Qx, Qy)。",
      "第三步（三验钱：代入预算 Px·Qx + Py·Qy = I）：例：Taco 单价 $2、Smoothie 单价 $4、总预算 $20。当 Q_taco = 4（MU/P = 16/$2 = 8）且 Q_smoothie = 3（MU/P = 32/$4 = 8）时，总花费 = 4×$2 + 3×$4 = $20 恰好花完预算，即为唯一最优解！"
    ],
    "pitfall": "Never equate raw marginal utilities (MUx = MUy) when prices differ—always divide by price (MUx / Px = MUy / Py) AND verify that total spending (Px·Qx + Py·Qy) exactly equals the consumer's budget（价格不同时绝不能直接令 MUx = MUy，必须先除以单价算 MU/P，并核对总支出恰好等于预算收入）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 15,
      "printedPage": 15
    }
  },
  "micro:2.1": {
    "goal": "Separate own-price movements along a demand curve from curve shifts caused by income, related goods, tastes, expectations, and buyer count, and sum individual demands horizontally（精准区分自身价格点移与五大非价格因素线移，并掌握个人需求水平加总）。",
    "rule": "Only a change in the good's own price moves along the demand curve (ΔQd); changes in Income (Normal/Inferior), Related goods' prices (Substitutes/Complements), Tastes, Buyer expectations, or Number of buyers shift the entire demand curve (ΔD)（仅自身价格变动引起沿线移动 ΔQd；收入、相关品价格、偏好、预期和买家人数变动引起整条需求曲线平移 ΔD）。",
    "formulas": [
      {
        "label": "需求法则与三大微观机制 (Law of Demand & 3 Underlying Reasons)",
        "expr": "Own Price (P_X) ↓  ⇒  Quantity Demanded (Qd_X) ↑  (Movement down along D)",
        "note": "三大原因：① Substitution effect（相对变便宜）；② Income effect（实际购买力 ↑）；③ Diminishing marginal utility（需降价才愿买边际效用更低的额外单位）。",
        "latex": [
          "P_X \\downarrow \\;\\Longrightarrow\\; Q_{d,X} \\uparrow \\quad (\\text{Movement along } D: \\text{ Substitution + Income + Diminishing } MU)"
        ]
      },
      {
        "label": "市场需求水平加总公式 (Horizontal Summation of Market Demand)",
        "expr": "At any given price P:   Qd_market(P) = Qd_buyer1(P) + Qd_buyer2(P) + … + Qd_buyerN(P)",
        "note": "固定纵轴价格 P 不变，把所有买家的横轴购买数量相加，因此市场需求曲线比单个买家的需求曲线更平坦（更靠右）。",
        "latex": [
          "Q_{d,\\text{market}}(P) = \\sum_{i=1}^{N} Q_{d,i}(P) = Q_{d,1}(P) + Q_{d,2}(P) + \\dots + Q_{d,N}(P)"
        ]
      },
      {
        "label": "五大需求移动决定因素速记表 (5 Shifters of Demand — TRIBE)",
        "expr": "Tastes ↑ → D 右移 ｜ Related Goods: P_sub ↑ or P_comp ↓ → D 右移 ｜ Income ↑ → Normal 右移 / Inferior 左移 ｜ Buyers # ↑ → D 右移 ｜ Expected future P ↑ → 当前 D 右移",
        "note": "注意：预计该商品下周涨价（Expected future P ↑），消费者会抢在今天囤货，导致【今天当前的需求曲线向右移动】！",
        "latex": [
          "\\text{Tastes}\\uparrow,\\; P_{\\text{sub}}\\uparrow,\\; P_{\\text{comp}}\\downarrow,\\; \\text{Buyers}\\uparrow,\\; P^e_{\\text{future}}\\uparrow \\;\\Longrightarrow\\; D \\text{ shifts Right}",
          "\\text{Income}\\uparrow \\;\\Longrightarrow\\; D_{\\text{Normal}} \\text{ shifts Right}, \\quad D_{\\text{Inferior}} \\text{ shifts Left}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "替代品（Substitutes）跨市场联动链条",
        "detail": "茶与咖啡互为替代品：若霜冻导致茶叶涨价（P_tea ↑）→ 在茶叶市场上沿 D_tea 左上移（Qd_tea ↓）→ 消费者转向购买咖啡 → 在任何既定咖啡价格下买得更多 → 咖啡需求曲线整条右移（D_coffee shifts right）！"
      },
      {
        "title": "互补品（Complements）跨市场联动链条",
        "detail": "电动车与家用充电桩互为互补品：若电池补贴使电动车降价（P_EV ↓）→ 在电动车市场沿 D_EV 右下移（Qd_EV ↑）→ 更多车主需要配装充电桩 → 家用充电桩需求曲线整条右移（D_charger shifts right）！"
      },
      {
        "title": "正常品（Normal）与劣等品（Inferior）在经济周期中的反向表现",
        "detail": "经济衰退期居民收入下降（Income ↓）：有机牛排、出国旅游等正常品的需求曲线向左移动（Demand ↓）；而长途大巴车票、速食方便面等劣等品因消费者消费降级，需求曲线反而向右移动（Demand ↑）。"
      }
    ],
    "diagram": {
      "type": "demand-move-vs-shift",
      "title": "需求量沿线点移 (ΔQd) vs. 需求整线平移 (ΔD) 对比图 (Movement Along vs. Shift of Demand)",
      "axes": "横轴（X-axis）：Quantity (Q) ｜ 纵轴（Y-axis）：Price ($ per unit)",
      "steps": [
        "1. 辨认沿线点移动（左图 A → B）：纵轴自身价格从 P1 降至 P2，点在同一条曲线 D1 上向右下方滑动，只能表述为 Increase in Quantity Demanded（绝不能叫 Increase in Demand）。",
        "2. 辨认整条线平移（右图 D1 → D2 / D3）：纵轴价格保持在任意 P 不变，因非价格因素（收入、相关品、偏好、预期、人数）变化，整条曲线向右移至 D2（Increase in Demand）或向左移至 D3（Decrease in Demand）。",
        "3. 验证水平加总：给定同一水平高度 P，把个人曲线 d1、d2 的横坐标相加，即得市场曲线 D_market 在该价格下的横坐标。"
      ],
      "caption": "考场保命口诀：“本品变价点沿线（Change in Qd），外因变动线平移（Change in D）；供给变动移 S 线，买方沿 D 走点位！”"
    },
    "apply": "审题第一步永远先看“变化的那个变量是不是目标市场商品自己的当期价格”：若是，锁定沿线移动（Quantity demanded）；若不是（或是供给端成本变化推动了均衡价格变化），再分清是本市场 D 线平移还是 S 线平移导致沿 D 线走。",
    "applySteps": [
      "第一步（锁定目标市场）：划出题干最后问的是哪个商品的市场（例如“对无线耳机市场的影响”）。",
      "第二步（排查自身价格与供给干扰）：若选项写“无线耳机自身降价”→ 只改 Qd 不移 D 线，排除！若选项写“耳机芯片生产成本下降”→ 移的是 S 线而非 D 线，排除！",
      "第三步（核对 TRIBE 方向）：例：有线耳机（替代品）涨价 → 消费者转买无线耳机 → 无线耳机在每一价格下购买量均上升 → D_无线耳机 整条向右移动！"
    ],
    "pitfall": "A change in a good's own price (or a shift in supply that alters equilibrium price) changes quantity demanded along the existing demand curve; it NEVER shifts the demand curve（商品自身价格变动或供给曲线移动引起的价格变化，只会改变需求量 Qd 沿现有需求曲线移动，绝不会移动需求曲线本身）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 22,
      "printedPage": 22
    }
  },
  "micro:2.2": {
    "goal": "Distinguish own-price movements along an upward-sloping supply curve from supply shifts driven by input costs, technology, government taxes/subsidies, expectations, and number of firms（准确区分自身价格引起的供给量点移与成本、技术、税补、预期及厂商数量引起的供给线平移）。",
    "rule": "Changes in a product's own price move along the supply curve (ΔQs), whereas lower input prices, improved technology, per-unit subsidies, lower expected future prices, or entry of new sellers shift the supply curve rightward (ΔS ↑)（自身变价引起沿线点移 ΔQs；要素降价、技术进步、政府补贴、预期未来降价或新厂商进入使供给曲线右移 ΔS ↑）。",
    "formulas": [
      {
        "label": "供给法则与边际成本基础 (Law of Supply & Marginal Cost Link)",
        "expr": "Own Price (P_X) ↑  ⇒  Quantity Supplied (Qs_X) ↑  (Movement up along S)",
        "note": "短期内由于边际报酬递减，多产额外单位的边际成本（MC）递增，只有更高的产品售价才能覆盖更高 MC 并吸引厂商扩产。",
        "latex": [
          "P_X \\uparrow \\;\\Longrightarrow\\; Q_{s,X} \\uparrow \\quad (\\text{Movement up along } S)"
        ]
      },
      {
        "label": "市场供给水平加总公式 (Horizontal Summation of Market Supply)",
        "expr": "At any given price P:   Qs_market(P) = Qs_firm1(P) + Qs_firm2(P) + … + Qs_firmM(P)",
        "note": "新厂商进入行业（Number of sellers M ↑）会使每一价格水平下的市场总供给量增大，整条市场供给曲线向右移动。",
        "latex": [
          "Q_{s,\\text{market}}(P) = \\sum_{j=1}^{M} Q_{s,j}(P) = Q_{s,1}(P) + Q_{s,2}(P) + \\dots + Q_{s,M}(P)"
        ]
      },
      {
        "label": "五大供给平移决定因素速查 (5 Shifters of Supply — ROTTEN)",
        "expr": "Resource/Input cost ↓ → S 右移 ｜ Other producible goods' P ↓ → S 右移 ｜ Technology ↑ → S 右移 ｜ Taxes ↓ / Subsidies ↑ → S 右移 ｜ Expected future P ↓ → 当前 S 右移 ｜ Number of sellers ↑ → S 右移",
        "note": "永远站在厂商成本与盈利视角记忆：凡让“今天生产每件产品更省钱、更有赚头”的非自身当期价格因素，一律使 S 右移！",
        "latex": [
          "\\text{Input Price}\\downarrow,\\; \\text{Tech}\\uparrow,\\; \\text{Subsidy}\\uparrow,\\; \\text{Sellers}\\uparrow,\\; P^e_{\\text{future}}\\downarrow \\;\\Longrightarrow\\; S \\text{ shifts Right}",
          "\\text{Input Price}\\uparrow,\\; \\text{Per-Unit Tax}\\uparrow,\\; P^e_{\\text{future}}\\uparrow \\;\\Longrightarrow\\; S \\text{ shifts Left}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "投入品成本冲击（Input Cost Shock）传导机制",
        "detail": "工人罢工导致农场采摘工资上涨（Input wage ↑）或化肥涨价 → 每一产量水平下的边际生产成本 MC 上升 → 在任意既定售价下农场愿意提供的草莓减少 → 短期市场供给曲线整条向左移动（Supply decreases / shifts left）。"
      },
      {
        "title": "技术进步（Technology / Productivity ↑）如何右移供给",
        "detail": "引入自动化装配机器人提高全要素生产率 → 相同数量的劳动力与原料能产出更多电脑（或每台电脑耗费的要素成本下降，MC 曲线下移）→ 在每一价格下厂商愿意出售更多产品 → 供给曲线整条向右（向下）移动。"
      },
      {
        "title": "生产端替代品（Alternative Outputs in Production）的资源争夺",
        "detail": "同一块农田既可种玉米也可种大豆：若大豆市场价格暴涨（P_soybeans ↑），农民会把更多耕地改种大豆，导致在任意玉米价格下种玉米的面积缩减 → 【玉米当期供给曲线向左移动】（注意区分消费端替代品与生产端替代品！）。"
      }
    ],
    "diagram": {
      "type": "supply-move-vs-shift",
      "title": "供给量沿线点移 (ΔQs) vs. 供给整线平移 (ΔS) 对比图 (Movement Along vs. Shift of Supply)",
      "axes": "横轴（X-axis）：Quantity (Q) ｜ 纵轴（Y-axis）：Price ($ per unit)",
      "steps": [
        "1. 辨认沿线点移动（左图 A → B）：由需求曲线移动或自身价格从 P1 升至 P2 引起，点在固定供给曲线 S1 上向右上方爬升，严格称为 Increase in Quantity Supplied。",
        "2. 辨认向右平移（右图 S1 → S2）：要素降价、技术提升、生产补贴或厂商进入使每一价格对应更大产量（或每一产量要求更低边际成本），称为 Increase in Supply（右移/下移）。",
        "3. 辨认向左平移（右图 S1 → S3）：原材料涨价、加征从量税（Excise tax）、自然灾害减产或厂商退出使每一价格对应更小产量，称为 Decrease in Supply（左移/上移）。"
      ],
      "caption": "防坑铁律：在纵轴 P、横轴 Q 坐标系里，千万别说“S 向上移代表供给增加”——S 向上移就是向左移，代表成本变高、供给减少！"
    },
    "apply": "遇到供给题先看清题干问的是“shift the supply curve（移线）”还是“change quantity supplied（移点）”；凡属买方收入、偏好、互补消费品变价，只移 D 线、绝不移 S 线！",
    "applySteps": [
      "第一步（剔除买方需求因素）：在选项中看到 Consumer income、Consumer tastes、Price of complementary consumer good，它们全部作用于买方 D 线，立刻排除！",
      "第二步（剔除自身当期价格）：看到 An increase/decrease in the price of the good itself，只产生沿 S 线的点移动（ΔQs），不移 S 线，排除！",
      "第三步（锁定生产成本与卖方因素）：例：小麦面粉（烘焙面包的核心原料）价格暴涨 → 面包房每烤一个面包的边际成本上升 → 面包市场短期供给曲线向左移动（Shifts left）。"
    ],
    "pitfall": "An upward shift of the supply curve is a LEFTWARD shift (a decrease in supply caused by higher marginal costs or an excise tax), whereas a RIGHTWARD/downward shift represents an increase in supply（供给曲线“向上移动”等同于“向左移动”，代表成本上升、供给减少；向右/向下移动才代表供给增加）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 27,
      "printedPage": 27
    }
  },
  "micro:2.3": {
    "goal": "Compute |Ed| via percentage or midpoint formulas, apply the Total Revenue Test (TR = P × Q), and compare elasticity across goods and along a linear demand curve（熟练运用中点法计算 |Ed|，结合总收益检验判断价格对 TR 的影响，并掌握线性需求曲线三段弹性分布）。",
    "rule": "Demand is elastic when |Ed| > 1 (P and TR move oppositely), unit elastic when |Ed| = 1 (TR stays constant/peaks), and inelastic when |Ed| < 1 (P and TR move together); more substitutes, larger budget share, luxuries, and longer adjustment time all raise |Ed|（|Ed|>1 时 P 与 TR 反向，|Ed|<1 时 P 与 TR 同向，|Ed|=1 时 TR 不变达峰值；替代品多、预算占比大、奢侈品与长期调整均增大 |Ed|）。",
    "formulas": [
      {
        "label": "需求价格弹性定义式与中点弧弹性公式 (PED & Midpoint Formula)",
        "expr": "|E_d| = |%ΔQ_d / %ΔP| = | [(Q_2 − Q_1) / ((Q_1 + Q_2)/2)] ÷ [(P_2 − P_1) / ((P_1 + P_2)/2)] |",
        "note": "中点公式用起止平均值 (Q1+Q2)/2 和 (P1+P2)/2 作基准，保证从 A 算到 B 与从 B 算回 A 得出完全相同的弹性值！",
        "latex": [
          "|E_d| = \\left|\\frac{\\%\\Delta Q_d}{\\%\\Delta P}\\right| = \\left|\\frac{\\dfrac{Q_2 - Q_1}{(Q_1 + Q_2)/2}}{\\dfrac{P_2 - P_1}{(P_1 + P_2)/2}}\\right|"
        ]
      },
      {
        "label": "总收益检验三大铁律 (Total Revenue Test: TR = P × Q)",
        "expr": "① Inelastic (|Ed| < 1): P ↑ ⇒ TR ↑, P ↓ ⇒ TR ↓ ｜ ② Elastic (|Ed| > 1): P ↑ ⇒ TR ↓, P ↓ ⇒ TR ↑ ｜ ③ Unit Elastic (|Ed| = 1): P 变动 ⇒ TR 不变（最大）",
        "note": "记忆诀窍：Inelastic（缺乏弹性）像字母 I 一样笔直同向（P ↑ → TR ↑）；Elastic（富有弹性）对价格极敏感，一涨价顾客跑光（P ↑ → TR ↓）！",
        "latex": [
          "|E_d| < 1 \\;(\\text{Inelastic 缺乏弹性}): \\quad P \\uparrow \\;\\Longrightarrow\\; TR \\uparrow, \\qquad P \\downarrow \\;\\Longrightarrow\\; TR \\downarrow",
          "|E_d| > 1 \\;(\\text{Elastic 富有弹性}): \\quad P \\uparrow \\;\\Longrightarrow\\; TR \\downarrow, \\qquad P \\downarrow \\;\\Longrightarrow\\; TR \\uparrow",
          "|E_d| = 1 \\;(\\text{Unit Elastic 单位弹性}): \\quad TR = P \\times Q \\text{ 达到最大值 (Max } TR\\text{)}"
        ]
      },
      {
        "label": "需求价格弹性四大决定因素 (Determinants of PED)",
        "expr": "Substitutes 多 ↑ ｜ Proportion of Income 预算占比大 ↑ ｜ Luxury vs. Necessity 奢侈品 ↑ ｜ Time Horizon 调整时间越长 ↑  ⇒  |E_d| 越大（更富有弹性）",
        "note": "品类定义越窄，替代品越多，弹性越大：例如“某单一品牌香草冰淇淋”的 |Ed| > “所有冰淇淋”的 |Ed| > “全部食品”的 |Ed|。",
        "latex": [
          "\\text{More Substitutes},\\; \\text{Higher Budget Share},\\; \\text{Luxury},\\; \\text{Longer Time} \\;\\Longrightarrow\\; |E_d| \\uparrow"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么总收益（TR = P × Q）受价格效应与数量效应的博弈决定？",
        "detail": "涨价（P ↑）必然伴随销量下滑（Q ↓）：一方面每卖出一件收更多钱（Price effect 拉升 TR），另一方面卖出的件数变少了（Quantity effect 拉低 TR）。当 |Ed| < 1 时，|%ΔQ| < |%ΔP|，价格涨幅盖过销量跌幅 → TR 上升；当 |Ed| > 1 时，|%ΔQ| > |%ΔP|，销量暴跌盖过涨价 → TR 下降！"
      },
      {
        "title": "为什么沿着向下倾斜的直线需求曲线向右下方走，|Ed| 不断变小？",
        "detail": "在线性需求曲线左上端（高 P、低 Q），基数 P 大、Q 小：P 从 $10 降到 $9 只是降了 10%，Q 从 1 涨到 2 却是暴涨 100%（|Ed| >> 1）；到了右下端（低 P、高 Q），P 从 $2 降到 $1 降了 50%，Q 从 9 涨到 10 只涨了 11%（|Ed| << 1）；正中间中点处两者百分比恰好相等（|Ed| = 1，TR 达顶峰）。"
      },
      {
        "title": "丰收悖论（Paradox of Bumper Harvest）与干旱增收现象",
        "detail": "粮食等农产品需求通常缺乏弹性（|Ed| < 1）：若发生干旱使供给左移 → 均衡价格大涨（%ΔP ↑↑）、销量微跌（%ΔQ ↓）→ 农民总销售收入 TR 反而上升！反之大丰收使供给右移、粮价暴跌时，农民总收入反而下降。"
      }
    ],
    "diagram": {
      "type": "ped-tr-test",
      "title": "线性需求曲线三段弹性与总收益 (TR) 抛物线对照图 (Linear Demand Elasticity & Total Revenue)",
      "axes": "上图：Price (P) vs. Quantity (Q) 线性需求线 ｜ 下图：Total Revenue (TR = P×Q) vs. Quantity (Q)",
      "steps": [
        "1. 定位上图中点 M（Midpoint）：中点处 |Ed| = 1（Unit elastic），正对应下图总收益抛物线 TR 的最高顶点（Maximum TR，此处边际收益 MR = 0）。",
        "2. 观察左上段（高价低量区，Q < Q_M）：|Ed| > 1（Elastic），当价格向下调降（Q 向右移向中点）时，下图 TR 曲线一路向上攀升（P ↓ → TR ↑）。",
        "3. 观察右下段（低价高量区，Q > Q_M）：|Ed| < 1（Inelastic），若继续降价扩销（Q 越过中点继续右移），下图 TR 曲线掉头向下滑落（P ↓ → TR ↓）。"
      ],
      "caption": "一图打通 Unit 2 与 Unit 4：垄断厂商绝不会在需求缺乏弹性段（右下段 |Ed| < 1）生产，因为提价减产既能让 TR 上升又能省成本！"
    },
    "apply": "已知起止两组 (P1, Q1) 和 (P2, Q2) 时：若只需判断属于 Elastic / Unit elastic / Inelastic，直接口算 P1×Q1 与 P2×Q2 比总收益快 5 倍；若题目要求具体弹性数值，严格套用中点公式先算 (ΔQ/均值Q) 再除以 (ΔP/均值P)。",
    "applySteps": [
      "第一步（定性秒判用 TR 法）：若题只问“该价格区间需求是富有弹性、缺乏弹性还是单位弹性”，立刻乘出 TR1 = P1×Q1 和 TR2 = P2×Q2，看 P 与 TR 同向（Inelastic）、反向（Elastic）还是相等（Unit elastic）！",
      "第二步（定量精算用中点法）：例：价格从 $8 涨到 $12（均值 $10，%ΔP = 4/10 = 40%），需求量从 130 降到 70（均值 100，|%ΔQd| = 60/100 = 60%），则 |Ed| = 60% / 40% = 1.50。",
      "第三步（核对量级防倒数）：算出 |Ed| = 1.50 > 1（富有弹性），顺手验算 TR1 = $8×130 = $1,040，TR2 = $12×70 = $840（涨价后 TR 确实下降！），彻底杜绝分子分母除反成 0.67 的失误！"
    ],
    "pitfall": "Slope is NOT elasticity: a straight-line downward-sloping demand curve has a constant slope everywhere, yet its price elasticity changes continuously from elastic at high prices to unit elastic at the midpoint to inelastic at low prices（斜率绝不等于弹性：斜直线需求曲线斜率处处不变，但弹性从左上高价区的富有弹性，经中点单位弹性，一直降到右下低价区的缺乏弹性）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 30,
      "printedPage": 30
    }
  },
  "micro:2.4": {
    "goal": "Compute Es (%ΔQs / %ΔP), interpret vertical, horizontal, and origin-ray supply curves, and evaluate how time, storability, and input mobility change supply elasticity（准确计算 Es，识别特殊供给曲线弹性特征，并判断时间周期、库存与要素流动性对 PES 的影响）。",
    "rule": "PES equals %ΔQs / %ΔP (benchmark = 1); supply is more price elastic when producers have longer time to adjust capacity, ample spare capacity, easily stored inventories, and readily available mobile inputs（Es = %ΔQs / %ΔP，以 1 为分界；调整时间越长、闲置产能越多、产品越易储存、通用要素越易获取，供给越富有弹性）。",
    "formulas": [
      {
        "label": "供给价格弹性定义式与中点公式 (PES & Midpoint Formula)",
        "expr": "E_s = %ΔQ_s / %ΔP = [(Q_2 − Q_1) / ((Q_1 + Q_2)/2)] ÷ [(P_2 − P_1) / ((P_1 + P_2)/2)]",
        "note": "因 P 与 Qs 同向变动，Es ≥ 0：Es = 0 完全无弹性；0 < Es < 1 缺乏弹性；Es = 1 单位弹性；Es > 1 富有弹性；Es = ∞ 完全有弹性。",
        "latex": [
          "E_s = \\frac{\\%\\Delta Q_s}{\\%\\Delta P} = \\frac{\\dfrac{Q_2 - Q_1}{(Q_1 + Q_2)/2}}{\\dfrac{P_2 - P_1}{(P_1 + P_2)/2}}"
        ]
      },
      {
        "label": "线性供给曲线截距判别秒杀法 (Intercept Rule for Linear Supply Curves)",
        "expr": "交于纵轴正半轴 (P-intercept > 0) ⇒ E_s > 1 ｜ 过原点 (0, 0) ⇒ E_s = 1 ｜ 交于横轴正半轴 (Q-intercept > 0) ⇒ E_s < 1",
        "note": "考试若在同一张图上给出多条线性供给曲线比较弹性，直接延长看它撞在哪个轴上，无需动笔算任何坐标！",
        "latex": [
          "P\\text{-intercept} > 0 \\Longrightarrow E_s > 1, \\qquad \\text{Origin } (0,0) \\Longrightarrow E_s = 1, \\qquad Q\\text{-intercept} > 0 \\Longrightarrow E_s < 1"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "时间维度三阶段：极短期（Momentary）→ 短期（Short Run）→ 长期（Long Run）",
        "detail": "价格突然上涨时：极短期内产量已定（如已摘下的草莓），Es ≈ 0；短期内厂商只能固定厂房机器、靠加班或多雇工人小幅扩产，Es 较小；长期内所有要素可变且新企业可建厂进入，产量大幅扩张，Es 显著变大。"
      },
      {
        "title": "闲置产能（Spare Capacity）与要素流动性（Input Mobility）",
        "detail": "若工厂开工率仅 60% 且所用塑料颗粒、普通工人在市场上随处可招，价格微涨即可迅速增产（Es > 1）；反之若工厂已 100% 满负荷且扩产需培训 5 年的稀缺核电焊工，涨价也很难在短期内撬动产量（Es < 1）。"
      },
      {
        "title": "库存成本与易腐性（Storability of Inventories）",
        "detail": "耐储存且仓储成本低的工业标准件（如螺栓、塑料收纳箱），涨价时厂商可立即释放仓库存货，跌价时可入库暂存，故 Es 大；易腐烂生鲜或无法储存的服务（如理发、航班空座）无法靠库存缓冲，故短期 Es 极小。"
      }
    ],
    "diagram": {
      "type": "pes-curves",
      "title": "五类供给价格弹性曲线对比与原点判别图 (Five Ranges of Price Elasticity of Supply)",
      "axes": "横轴（X-axis）：Quantity Supplied (Qs) ｜ 纵轴（Y-axis）：Price ($ per unit)",
      "steps": [
        "1. 认两个极端基准线：垂直线 S_vertical 代表 Es = 0（价格再涨 Qs 也不动，如固定土地面积）；水平线 S_horizontal 代表 Es = ∞（固定价格下无限供应）。",
        "2. 认过原点分界线：任何穿过原点 (0, 0) 的斜直线 S_unit，无论倾角是 30° 还是 60°，其线上每一点均严格满足 %ΔQs = %ΔP，即 Es = 1。",
        "3. 比相对弹性大小：在同一交点处，越平坦（或反向延长线交在纵轴 P 正半轴）的供给曲线 Es > 1；越陡峭（反向延长线交在横轴 Q 正半轴）的供给曲线 0 < Es < 1。"
      ],
      "caption": "高频联动考点：当需求突然大增（D 右移）时，供给越缺乏弹性（越接近垂直），均衡价格涨幅越猛、均衡产量增幅越小！"
    },
    "apply": "计算 PES 一律用“数量变动百分比 ÷ 价格变动百分比”；判断哪种商品 PES 更大，按“长期 > 短期、可储存耐用品 > 易腐生鲜、通用要素 > 专用稀缺要素、有闲置产能 > 满负荷”四把标尺打分。",
    "applySteps": [
      "第一步（套公式防除反）：看清谁是 %ΔQs（放分子）、谁是 %ΔP（放分母）；若给两组起止点数据且未指明基期，优先用中点公式计算。",
      "第二步（对照 1 定区间）：例：价格从 $18 涨至 $22（均值 $20，%ΔP = 4/20 = 20%），供给量从 95 增至 105（均值 100，%ΔQs = 10/100 = 10%），则 Es = 10% / 20% = 0.50 < 1（Relatively inelastic）。",
      "第三步（关联市场冲击与税负）：若 Es = 0（垂直供给），需求增加只会推高均衡价格而均衡数量完全不变，且若政府征从量税将 100% 由卖方承担！"
    ],
    "pitfall": "Never use the Total Revenue Test to determine price elasticity of supply (higher price along any upward-sloping supply curve ALWAYS raises P × Qs), and remember that any straight-line supply curve passing through the origin has Es = 1 everywhere（绝不能用总收益检验测供给弹性；且任何穿过坐标原点的直线供给曲线在所有点上均为单位弹性 Es = 1）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 34,
      "printedPage": 34
    }
  },
  "micro:2.5": {
    "goal": "Compute and interpret signed XED and YED coefficients to classify goods (substitutes vs. complements; inferior vs. normal necessity/luxury) and predict %ΔQd（带正负号精准计算并解读 XED 与 YED，准确归类商品属性并反推需求量变动百分比）。",
    "rule": "NEVER drop the sign on XED or YED: XED > 0 means substitutes, XED < 0 means complements, XED = 0 means unrelated; YED < 0 means inferior good, 0 < YED < 1 means normal necessity, and YED > 1 means normal luxury（计算 XED 与 YED 绝不取绝对值：XED 正替负补零无关；YED 负为劣等品，0 到 1 为正常必需品，大于 1 为正常奢侈品）。",
    "formulas": [
      {
        "label": "需求交叉价格弹性公式与符号判据 (Cross-Price Elasticity — XED)",
        "expr": "E_{XY} = (%ΔQ_{d,X}) / (%ΔP_Y)   ⇒   E_{XY} > 0: Substitutes ｜ E_{XY} < 0: Complements ｜ E_{XY} = 0: Unrelated",
        "note": "|Exy| 的绝对值越大，说明两商品之间的替代或互补捆绑关系越紧密（例如 +2.4 比 +0.3 替代性更强）。",
        "latex": [
          "E_{XY} = \\frac{\\%\\Delta Q_{d,X}}{\\%\\Delta P_Y}: \\quad E_{XY} > 0 \\;(\\text{Substitutes}), \\quad E_{XY} < 0 \\;(\\text{Complements}), \\quad E_{XY} = 0 \\;(\\text{Unrelated})"
        ]
      },
      {
        "label": "需求收入弹性公式与三档分类判据 (Income Elasticity — YED)",
        "expr": "E_Y = (%ΔQ_d) / (%ΔIncome)   ⇒   E_Y < 0: Inferior ｜ 0 < E_Y < 1: Normal Necessity ｜ E_Y > 1: Normal Luxury",
        "note": "特殊基准：若 Ey = 0，表示收入变化对该商品购买量毫无影响（消费量不随收入变动，如特定定量医疗耗材）。",
        "latex": [
          "E_Y = \\frac{\\%\\Delta Q_d}{\\%\\Delta \\text{Income}}: \\quad E_Y < 0 \\;(\\text{Inferior}), \\quad 0 < E_Y < 1 \\;(\\text{Necessity}), \\quad E_Y > 1 \\;(\\text{Luxury})"
        ]
      },
      {
        "label": "已知弹性系数反推销量变动公式 (Forecasting Quantity Change)",
        "expr": "%ΔQ_{d,X} = E_{XY} × (%ΔP_Y)    或    %ΔQ_d = E_Y × (%ΔIncome)",
        "note": "注意连同正负号一起相乘！例如 Exy = −2.0，当 P_Y 上涨 +10% 时，%ΔQd_X = (−2.0) × (+10%) = −20%（即 X 销量减少 20%）。",
        "latex": [
          "\\%\\Delta Q_{d,X} = E_{XY} \\times (\\%\\Delta P_Y), \\qquad \\%\\Delta Q_d = E_Y \\times (\\%\\Delta \\text{Income})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么替代品 XED > 0、互补品 XED < 0？",
        "detail": "替代品（如黄油与人造黄油）：黄油涨价（%ΔP_Y > 0）→ 人们改买人造黄油（%ΔQd_X > 0），正除以正得正（XED > 0）；互补品（如咖啡与奶精）：咖啡涨价（%ΔP_Y > 0）→ 人们少喝咖啡也少买奶精（%ΔQd_X < 0），负除以正得负（XED < 0）。"
      },
      {
        "title": "为什么 0 < YED < 1 依然是正常品而非劣等品？",
        "detail": "当家庭收入增长 +10% 时，对自来水或大米的消费量增长 +3%，此时 Ey = +3% / +10% = +0.3 > 0。因为收入增加时购买量【确实增加了】（需求曲线仍向右移），符合正常品定义；只是增速（3%）慢于收入增速（10%），说明它是收入缺乏弹性的日常必需品。"
      },
      {
        "title": "弹性测量的是“需求曲线在既定价格下的水平平移幅度”",
        "detail": "与 PED 测量沿同一条需求曲线滑动不同，XED 和 YED 衡量的是当商品自身价格 P_X 保持不变时，外部因素（P_Y 或 Income）变动 1% 所引发的 X 需求曲线向左或向右水平移动的百分比幅度！"
      }
    ],
    "diagram": {
      "type": "elasticity-sign-map",
      "title": "交叉价格弹性 (XED) 与收入弹性 (YED) 实数轴符号分类图 (XED & YED Number-Line Map)",
      "axes": "上轴：XED 实数轴（负半轴 Complements ← 0 Unrelated → 正半轴 Substitutes） ｜ 下轴：YED 实数轴（负半轴 Inferior ← 0 → (0,1) Necessity → >1 Luxury）",
      "steps": [
        "1. 先看题目提没提“第二个商品”：若涉及 Good A 价格变动引起 Good B 销量变动 → 走上轴 XED；若涉及消费者 Income 变动引起某商品销量变动 → 走下轴 YED。",
        "2. 定位上轴 XED 符号：负值落入左半轴 Complements（互补品，需求曲线反向移）；0 为无关品；正值落入右半轴 Substitutes（替代品，需求曲线与对方价格同向移）。",
        "3. 定位下轴 YED 区间：负值落入左半轴 Inferior（劣等品）；0 到 +1 之间为 Normal & Income-Inelastic（必需品）；大于 +1 为 Normal & Income-Elastic（奢侈品）。"
      ],
      "caption": "终极防混口诀：“XED 管两货关系（正替负补），YED 管收入档次（负劣正正常，破一算奢华），正负号半步不能丢！”"
    },
    "apply": "做其他弹性题严格遵循“一辨类型（两货用 XED / 收入用 YED）→ 二带正负号列分式 → 三按数轴落点对号入座”，绝对不要和自身价格弹性 PED 混谈！",
    "applySteps": [
      "第一步（圈出分子与分母正负号）：涨/增一律标“+”，跌/减一律标“−”，确保 %ΔQd 在分子，%ΔP_Y 或 %ΔIncome 在分母。",
      "第二步（算出带符号系数并归类）：例：收入涨 +8%，方便面需求量跌 −4%（Ey = −4%/+8% = −0.5 < 0 → Inferior good）；精品酒店需求量涨 +20%（Ey = +20%/+8% = +2.5 > 1 → Normal luxury）。",
      "第三步（反推新均衡/新需求量）：例：地铁月票对网约车车费的 XED = +0.8，原先月销 50,000 张；当网约车涨价 +15% 且收入不变时，地铁月票需求量变动 = (+0.8)×(+15%) = +12%，新需求量 = 50,000 × 1.12 = 56,000 张。"
    ],
    "pitfall": "A positive income elasticity between 0 and 1 (e.g., YED = +0.5) still indicates a NORMAL good (a necessity), NOT an inferior good; only a strictly negative YED (< 0) indicates an inferior good, and only XED—never YED—identifies substitutes or complements（YED = +0.5 仍是正常必需品而非劣等品，只有 YED < 0 才是劣等品；且只有 XED 才能判断替代品与互补品）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 35,
      "printedPage": 35
    }
  },
  "micro:2.6": {
    "goal": "Calculate consumer surplus, producer surplus, and total economic surplus from linear graphs and willingness-to-pay tables, and prove allocative efficiency at competitive equilibrium（精准计算图形三角形与离散表格中的 CS、PS 和 TS，并阐明均衡点的配置效率原理）。",
    "rule": "At competitive equilibrium (Qd = Qs), CS = 0.5 × (P_max − Pe) × Qe, PS = 0.5 × (Pe − P_min) × Qe, and Total Surplus (CS + PS) is maximized because every unit with MB ≥ MC is traded and no unit with MC > MB is produced（竞争均衡处 CS 与 PS 分别为价格线上下直角三角形，吸纳全部 MB ≥ MC 交易并杜绝 MC > MB 生产，使总经济剩余最大化）。",
    "formulas": [
      {
        "label": "线性需求/供给图消费者剩余与生产者剩余面积公式 (Graphical CS & PS)",
        "expr": "CS = ½ × (P_{D-intercept} − P_e) × Q_e   ｜   PS = ½ × (P_e − P_{S-intercept}) × Q_e",
        "note": "总经济剩余 TS = CS + PS = ½ × (P_{D-intercept} − P_{S-intercept}) × Q_e（直接合并为一个大三角形一步算完并互相验算！）。",
        "latex": [
          "CS = \\frac{1}{2}(P_{\\max} - P_e)Q_e, \\qquad PS = \\frac{1}{2}(P_e - P_{\\min})Q_e, \\qquad TS = CS + PS"
        ]
      },
      {
        "label": "离散个体消费者/生产者剩余求和公式 (Discrete Individual CS & PS)",
        "expr": "CS = ∑ (WTP_i − P_m)  for all buyers with WTP_i ≥ P_m   ｜   PS = ∑ (P_m − WTA_j)  for all sellers with WTA_j ≤ P_m",
        "note": "最高支付意愿 WTP < 市场价 Pm 的潜在买家不参与交易（计 $0）；最低接受价 WTA > Pm 的潜在卖家不出售（计 $0）。",
        "latex": [
          "CS = \\sum_{WTP_i \\ge P_m} (WTP_i - P_m), \\qquad PS = \\sum_{WTA_j \\le P_m} (P_m - WTA_j)"
        ]
      },
      {
        "label": "竞争均衡配置效率条件 (Allocative Efficiency Benchmark)",
        "expr": "At Q = Q_e:   Marginal Benefit (Demand height) = Marginal Cost (Supply height)  ⇒  Max TS,  DWL = 0",
        "note": "在无外部性、无垄断与无政府扭曲的完全竞争市场中，自由市场均衡自动最大化社会总经济剩余。",
        "latex": [
          "\\text{At } Q = Q_e: \\quad MB = MC \\;\\Longrightarrow\\; TS \\text{ Maximized}, \\quad DWL = 0"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么市场价格上涨时，消费者剩余（CS）会从两个渠道同时缩水？",
        "detail": "当供给左移使市场价格从 P1 升至 P2（销量从 Q1 降至 Q2）时，CS 减少一个梯形面积，包含两部分：① 退出市场的买家（Q1 − Q2 部分）失去原有剩余（小三角形）；② 继续留在市场购买 Q2 的老买家每件要多掏 (P2 − P1) 的钱（大矩形）。"
      },
      {
        "title": "为什么产量少于或多于均衡数量 Qe 都会损失总经济剩余？",
        "detail": "若 Q < Qe（生产不足）：存在消费者愿意支付的边际价值高于边际生产成本（MB > MC）的互利交易未能发生，错失净福利；若 Q > Qe（过度生产）：超出 Qe 的单位耗费的边际成本高于给消费者带来的边际收益（MC > MB），每多产一件都在倒贴亏损社会福利。"
      },
      {
        "title": "均衡价格作为稀缺资源配给信号（Rationing Function of Prices）",
        "detail": "均衡价格 Pe 自动将有限的均衡产出 Qe 分配给评价最高（WTP ≥ Pe）的消费者，并交由生产成本最低（MC ≤ Pe）的高效厂商负责生产，无需任何行政指令即可同时实现买方与卖方配对效率。"
      }
    ],
    "diagram": {
      "type": "market-surplus-eq",
      "title": "完全竞争市场均衡：消费者剩余 (CS)、生产者剩余 (PS) 与配置效率 (Market Equilibrium & Surplus)",
      "axes": "横轴（X-axis）：Quantity (Q) ｜ 纵轴（Y-axis）：Price ($ per unit)",
      "steps": [
        "1. 找交点定均衡 E(Qe, Pe)：向下倾斜的需求线 D（= MB）与向上倾斜的供给线 S（= MC）相交处，Qd = Qs = Qe，市场出清。",
        "2. 涂上半三角求 CS：以均衡价格水平线 Pe 为底边向上看、需求曲线 D 以下、纵轴右侧围成的上三角形即为 Consumer Surplus。",
        "3. 涂下半三角求 PS：以均衡价格水平线 Pe 为顶边向下看、供给曲线 S 以上、纵轴右侧围成的下三角形即为 Producer Surplus；两块拼成的大三角形即为最大化的 Total Surplus。"
      ],
      "caption": "读图必查：纵轴截距看清楚！供给曲线未必从 $0 出发（若从 $2 出发，PS 的高是 Pe − $2，绝不是 Pe − $0）！"
    },
    "apply": "算图形剩余面积严格执行“三点定位法”：标出 D 纵截距 P_max、均衡价 Pe、S 纵截距 P_min 以及均衡量 Qe，套 `0.5 × 底 × 高` 分别算出 CS 和 PS 再相加核验！",
    "applySteps": [
      "第一步（抄四个关键坐标）：在图上圈出需求纵轴截距 P_max、供给纵轴截距 P_min、交点均衡价 Pe 与交点均衡量 Qe。",
      "第二步（算上下两个直角三角形）：例：P_max = $10，Pe = $6，P_min = $2，Qe = 8 → CS = 0.5 × ($10 − $6) × 8 = $16；PS = 0.5 × ($6 − $2) × 8 = $16。",
      "第三步（合算大三角双保险验算）：Total Surplus = CS + PS = $16 + $16 = $32，同时用大三角形面积 0.5 × ($10 − $2) × 8 = $32 复核一致，100% 拿满分！"
    ],
    "pitfall": "Always remember the 1/2 factor in triangle surplus formulas (0.5 × base × height), check the supply curve's vertical intercept (it is often above $0!), and exclude non-buyers whose willingness to pay is below market price（三角形面积切勿漏乘 1/2，看准供给线纵轴起点未必是 0，且支付意愿低于市价的未购买者剩余计为 0）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 36,
      "printedPage": 36
    }
  },
  "micro:2.7": {
    "goal": "Quantify shortages/surpluses and actual units sold in disequilibrium, and deduce exact vs. indeterminate changes in Pe and Qe under single and simultaneous supply-and-demand shifts（准确计算失衡缺口与实际成交量，并零失误推导单线与双线移动下均衡价格和数量的确切与不确定变化）。",
    "rule": "Shortages (P < Pe) push price up and surpluses (P > Pe) push price down, with actual trade equal to min(Qd, Qs); for simultaneous double shifts without shift magnitudes, add the two individual effects—same-sign arrows give a definite change while opposite-sign arrows yield Indeterminate（短缺推价涨、过剩压价跌，实际交易取短边；双线同移把两个单移结果竖着相加：同号必确定，异号必选 Indeterminate）。",
    "formulas": [
      {
        "label": "市场失衡缺口与短边成交公式 (Shortage, Surplus & Actual Quantity Traded)",
        "expr": "P < P_e ⇒ Shortage = Q_d − Q_s (P 自动 ↑) ｜ P > P_e ⇒ Surplus = Q_s − Q_d (P 自动 ↓) ｜ Q_{traded} = min(Q_d, Q_s)",
        "note": "任何失衡状态下由于实际成交量 Q_traded < Qe，部分互利交易未能达成，社会总经济剩余均低于均衡水平。",
        "latex": [
          "P < P_e \\Longrightarrow \\text{Shortage} = Q_d - Q_s \\;(P\\uparrow), \\qquad P > P_e \\Longrightarrow \\text{Surplus} = Q_s - Q_d \\;(P\\downarrow)",
          "Q_{\\text{traded}} = \\min(Q_d,\\; Q_s)"
        ]
      },
      {
        "label": "四大单线移动速判表 (Four Single-Shift Rules)",
        "expr": "D ↑ (右移) ⇒ P ↑, Q ↑ ｜ D ↓ (左移) ⇒ P ↓, Q ↓ ｜ S ↑ (右移) ⇒ P ↓, Q ↑ ｜ S ↓ (左移) ⇒ P ↑, Q ↓",
        "note": "超强记忆法：D 动则 P、Q 同上同下；S 动则 P、Q 一上一下反向走！",
        "latex": [
          "D\\uparrow \\Longrightarrow P_e\\uparrow, Q_e\\uparrow, \\qquad D\\downarrow \\Longrightarrow P_e\\downarrow, Q_e\\downarrow",
          "S\\uparrow \\Longrightarrow P_e\\downarrow, Q_e\\uparrow, \\qquad S\\downarrow \\Longrightarrow P_e\\uparrow, Q_e\\downarrow"
        ]
      },
      {
        "label": "四大双线同移速算矩阵 (Four Simultaneous Double-Shift Rules)",
        "expr": "① D↑ + S↑ ⇒ P=?, Q↑ ｜ ② D↓ + S↓ ⇒ P=?, Q↓ ｜ ③ D↑ + S↓ ⇒ P↑, Q=? ｜ ④ D↓ + S↑ ⇒ P↓, Q=?",
        "note": "考场无需死背！直接把两行单移箭头上下对齐叠加：↑ + ↑ = ↑；↓ + ↓ = ↓；↑ + ↓ = ?（Indeterminate）！",
        "latex": [
          "D\\uparrow + S\\uparrow \\Longrightarrow Q_e\\uparrow,\\; P_e\\text{ ?} \\qquad D\\downarrow + S\\downarrow \\Longrightarrow Q_e\\downarrow,\\; P_e\\text{ ?}",
          "D\\uparrow + S\\downarrow \\Longrightarrow P_e\\uparrow,\\; Q_e\\text{ ?} \\qquad D\\downarrow + S\\uparrow \\Longrightarrow P_e\\downarrow,\\; Q_e\\text{ ?}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "不受管制的竞争市场如何自动消灭短缺（Shortage Self-Correction）",
        "detail": "例如供给突然左移后，在旧价格 P0 下出现短缺（Qd > Qs）→ 买方排队抢购并愿出更高价 → 市场价格 P 开始上升 → 一方面抑制部分买方需求量（沿新 D 左上移），另一方面激励厂商增产（沿新 S 右上移），直至在更高的新均衡价 P1 处重新实现 Qd = Qs。"
      },
      {
        "title": "双线同移“箭头叠加法”实战演示（D↑ + S↓）",
        "detail": "事件 1（健康报告夸赞牛油果）使需求右移 D↑ ⇒ (P↑, Q↑)；事件 2（干旱推高灌溉水费）使供给左移 S↓ ⇒ (P↑, Q↓)。把两行叠加：价格受到双重上推（↑ + ↑ = 必然上涨 P↑）；数量受到一拉一拽（↑ + ↓ = 取决于哪条线移得更远，幅度未知故必然 Q Indeterminate）！"
      },
      {
        "title": "逆向推理题：已知最终 P、Q 变化反推哪条线移了更多",
        "detail": "若考题已知“去年销量 1700 万吨、均价 $300，今年销量仍是 1700 万吨（Q 不变）、均价跌至 $285（P↓）”，由 Q 不变可知必定发生了反向等幅抵消的双移（D↓ 使 P↓Q↓，同时 S↑ 使 P↓Q↑，两者幅度相当令 ΔQ = 0 而 P 双重下降）！"
      }
    ],
    "diagram": {
      "type": "disequilibrium-and-shifts",
      "title": "市场短缺/过剩价格调节与供求双线移动综合图 (Disequilibrium Adjustment & Double Shifts)",
      "axes": "横轴（X-axis）：Quantity (Q) ｜ 纵轴（Y-axis）：Price ($ per unit)",
      "steps": [
        "1. 读失衡水平截线（左图）：在高于 Pe 的价格画水平线，S 在右、D 在左，水平间距为 Surplus（箭头向下压价）；在低于 Pe 处 D 在右、S 在左，水平间距为 Shortage（箭头向上抬价）。",
        "2. 追踪单移新交点：只移一条曲线时，沿着【没动的那条曲线】滑向新交点（例：S 右移是沿着不动的需求线 D 向右下方滑，故必然 P↓、Q↑）。",
        "3. 验证双移不确定性（右图）：D1→D2 右移且 S1→S2 右移时，无论画大移还是小移，新交点 E2 永远在 E1 右侧（Q 必↑），但高度可能高于、等于或低于 E1（P 不确定）！"
      ],
      "caption": "考场 5 秒自检：双线同移绝对不要只画一幅“等幅移动图”就被视觉骗成“P 不变”——“可能不变”在逻辑上叫 Indeterminate（不确定），绝不叫 No change！"
    },
    "apply": "做均衡变动题永远拿笔在题干旁写两行迷你箭头（第一行写事件 A 移哪条线→P? Q?；第二行写事件 B 移哪条线→P? Q?），两行竖直一加，100% 免疫任何文字绕口令！",
    "applySteps": [
      "第一步（处理表格失衡题）：找 Qd = Qs 的那一行锁定 Pe；对比现行价 P 与 Pe，用 |Qd − Qs| 算缺口大小，用 min(Qd, Qs) 锁定实际成交量。",
      "第二步（逐个事件翻成单移箭头）：例：事件① 消费者偏好看好（D↑ ⇒ P↑, Q↑）；事件② 原料涨价（S↓ ⇒ P↑, Q↓）。",
      "第三步（纵向相加得出双移结论）：P 列为（↑ + ↑ = Definitely increases）；Q 列为（↑ + ↓ = Indeterminate），切忌把视觉上的“差不多抵消”选成 Remain unchanged！"
    ],
    "pitfall": "When drawing a double shift on scratch paper, never draw only equal-sized shifts and falsely conclude that price or quantity 'stays the same'—unless shift magnitudes are explicitly specified, the opposing variable is ALWAYS indeterminate（草稿纸画双线移动切忌因随手画成等幅移动就误选“保持不变”；只要未指明移动幅度大小，方向相反的那个变量永远选 Indeterminate）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 39,
      "printedPage": 39
    }
  },
  "micro:2.8": {
    "goal": "Analyze binding/non-binding price controls and per-unit taxes/subsidies on supply-and-demand graphs to calculate shortages/surpluses, tax revenue, buyer/seller tax burdens, and deadweight loss（精准计算有效价格管制与从量税图形中的短缺/过剩量、税收总额、买卖税负分摊与无谓损失 DWL）。",
    "rule": "A price ceiling binds only below Pe (shortage, Q = Qs < Qe) and a price floor binds only above Pe (surplus, Q = Qd < Qe); a per-unit tax t = Pb − Ps raises Tax Revenue = t × Qt, creates DWL = 0.5 × t × (Qe − Qt), and places the larger burden on whichever side (demand or supply) is relatively more price inelastic（上限低才有效致短缺，下限高才有效致过剩；从量税楔子 t = Pb − Ps 产生税收 t×Qt 与无谓损失 0.5×t×ΔQ，更缺乏弹性的一方承担更大税负）。",
    "formulas": [
      {
        "label": "价格上限与价格下限有效性及成交量判据 (Price Ceiling & Floor Rules)",
        "expr": "Ceiling: P_c < P_e ⇒ Binding (Shortage = Q_d − Q_s, Q_{traded} = Q_s) ｜ Floor: P_f > P_e ⇒ Binding (Surplus = Q_s − Q_d, Q_{traded} = Q_d)",
        "note": "若 Pc ≥ Pe 或 Pf ≤ Pe，均为无效管制（Non-binding），市场直接停留在原均衡 (Pe, Qe)，短缺与过剩均为 0，DWL = 0！",
        "latex": [
          "\\text{Binding Ceiling } (P_c < P_e): \\quad \\text{Shortage} = Q_d - Q_s, \\quad Q_{\\text{traded}} = Q_s",
          "\\text{Binding Floor } (P_f > P_e): \\quad \\text{Surplus} = Q_s - Q_d, \\quad Q_{\\text{traded}} = Q_d"
        ]
      },
      {
        "label": "从量税楔子、税收总额与无谓损失公式 (Per-Unit Excise Tax Formulas)",
        "expr": "Per-Unit Tax t = P_b − P_s ｜ Tax Revenue = t × Q_t ｜ DWL = ½ × t × (Q_e − Q_t)",
        "note": "买方单位税负 = Pb − Pe（买方总税负 = (Pb − Pe)×Qt）；卖方单位税负 = Pe − Ps（卖方总税负 = (Pe − Ps)×Qt）；两者相加恒等于 t × Qt。",
        "latex": [
          "t = P_b - P_s, \\qquad \\text{Tax Revenue} = t \\times Q_t, \\qquad DWL = \\frac{1}{2} \\, t \\, (Q_e - Q_t)"
        ]
      },
      {
        "label": "税负归宿与相对价格弹性黄金法则 (Elasticity & Tax Incidence Rule)",
        "expr": "|E_d| < E_s (需求更缺乏弹性) ⇒ 买方承担大部分税负 (P_b − P_e > P_e − P_s) ｜ |E_d| > E_s (供给更缺乏弹性) ⇒ 卖方承担大部分税负",
        "note": "极端情形：若需求完全无弹性（|Ed| = 0，垂直 D），买方承担 100% 税负（Pb = Pe + t，Qt = Qe，DWL = 0）！",
        "latex": [
          "|E_d| < E_s \\Longrightarrow P_b - P_e > P_e - P_s \\;(\\text{买方扛大头}), \\qquad |E_d| > E_s \\Longrightarrow P_e - P_s > P_b - P_e \\;(\\text{卖方扛大头})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么有效价格上限（Pc < Pe）下无谓损失底高等于（D 在 Qs 处的高度 − Pc）？",
        "detail": "当限价锁在 Pc < Pe 时，厂商只肯生产 Qs（< Qe）。在横坐标 Q = Qs 处向上看：供给边际成本高度是 Pc，而需求曲线高度 P_D(Qs) 远高于 Pe！从 Qs 到 Qe 之间那段本可创造巨大净剩余的交易全部蒸发，形成底为 (P_D(Qs) − Pc)、高为 (Qe − Qs) 的右侧无谓损失三角形：DWL = ½ × [P_D(Qs) − P_c] × (Q_e − Q_s)。"
      },
      {
        "title": "为什么“谁缺乏弹性谁挨宰”（弹性小 = 逃跑能力差）？",
        "detail": "弹性本质是面对不利价格时“撤离该市场转向替代选项的能力”。若胰岛素买方需求极度缺乏弹性（无替代品，不买不行），而药厂供给富有弹性（资金设备可转产其他药品），征税后药厂一旦拿不到接近原价的净收入就会大幅减产撤离，最终迫使无处可逃的买方吞下绝大部分涨价税负！"
      },
      {
        "title": "为什么给完全竞争有效市场发“从量补贴（Per-Unit Subsidy）”也会产生无谓损失？",
        "detail": "在无正外部性的市场中，自由均衡 Qe 已经实现了 MB = MC。发放每单位补贴 s 使供给线右移，把产量推到 Q_sub > Qe：在第 Qe 到 Q_sub 这批超额产品上，真实社会边际生产成本 MC 高于消费者边际收益 MB（MC > MB），政府补贴支出大于买卖双方新增剩余之和，差额即为过度生产的右侧 DWL 三角形！"
      }
    ],
    "diagram": {
      "type": "price-controls-and-tax",
      "title": "有效价格管制与从量税楔子：税收矩形、税负分摊与无谓损失图 (Price Controls & Excise Tax Wedge)",
      "axes": "横轴（X-axis）：Quantity (Q) ｜ 纵轴（Y-axis）：Price ($ per unit)",
      "steps": [
        "1. 读价格管制线（左图）：Pc 画在 Pe 下方截出 Qs < Qe < Qd（短缺 Qd − Qs，Q = Qs 竖线右侧与供求夹出 DWL 三角形）；Pf 画在 Pe 上方截出 Qd < Qe < Qs（过剩 Qs − Qd）。",
        "2. 读从量税楔子（右图）：S 上移至 S_tax，在税后新交点横坐标 Qt 处画竖线交 D 于买价 Pb、交原 S 于卖方实得价 Ps，竖直间距 Pb − Ps 即为单位税额 t。",
        "3. 切分税后四大区块：Pb 以上为缩水后的新 CS；Ps 以下为缩水后的新 PS；中间左矩形 [Pb − Ps] × Qt 为政府税收（Pe 线将其上下切成买方税负与卖方税负）；Qt 与 Qe 之间夹出的小三角形为 DWL！"
      ],
      "caption": "读从量税图第一铁律：竖直间距（S 与 S_tax 在同一数量下的高度差 = Pb − Ps）才是单位税额 t，绝不是 (Pb − Pe)！"
    },
    "apply": "做政府干预图形计算题：遇到限价先验 Binding 还是 Non-binding（不有效直接答原均衡 Pe、Qe、DWL=0）；遇到从量税先找新数量 Qt 竖线上的三个价格（Pb、Pe、Ps），所有面积迎刃而解！",
    "applySteps": [
      "第一步（验限价有效性）：先比管制价与 Pe！例：Pe = $8, Qe = 40，设上限 Pc = $5 < $8 → 有效！在 $5 处读出 Qs = 20、Qd = 60 → 短缺 = 60 − 20 = 40，且 Q = 20 处需求高度为 $11 → DWL = 0.5 × ($11 − $5) × (40 − 20) = $60。",
      "第二步（扒从量税三价格）：例：原均衡 Pe = $10, Qe = 50；征税后 Qt = 30，对应买价 Pb = $13、原供给线上卖方实得价 Ps = $8 → 单位税 t = $13 − $8 = $5。",
      "第三步（算税收、分摊与 DWL）：总税收 = $5 × 30 = $150（买方每件扛 $13−$10 = $3 共 $90；卖方每件扛 $10−$8 = $2 共 $60，说明需求比供给更缺乏弹性！）；DWL = 0.5 × $5 × (50 − 30) = $50。"
    ],
    "pitfall": "Per-unit tax equals the full vertical gap Pb − Ps (NOT Pb − Pe!), tax revenue equals t × Qt (using post-tax quantity Qt, NOT Qe!), and a price ceiling above Pe or a price floor below Pe is non-binding with zero effect（单位税额是完整垂直间距 Pb − Ps 而非买方涨价额 Pb − Pe；税收必须乘税后销量 Qt；高于 Pe 的上限或低于 Pe 的下限均无效）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 43,
      "printedPage": 43
    }
  },
  "micro:2.9": {
    "goal": "Read world-price trade and tariff graphs to calculate imports/exports, CS/PS changes, government tariff revenue, and combined deadweight loss, and contrast tariffs with import quotas（熟练读算国际贸易与关税图中的进出口量、福利变动、关税收入与双三角形无谓损失，并准确对比关税与配额）。",
    "rule": "Opening to free trade raises total domestic surplus whether importing (Pw < Pe: CS gains exceed PS losses) or exporting (Pw > Pe: PS gains exceed CS losses); a tariff T raises price to Pt = Pw + T, collects Tariff Revenue = T × (Qd_post − Qs_post), and creates total DWL equal to the sum of the production and consumption DWL triangles（无论自由进口还是出口均净增本国总剩余；关税将价格抬至 Pw+T，关税收入仅乘税后进口量，总无谓损失为左右两块小三角形之和）。",
    "formulas": [
      {
        "label": "自由贸易进出口流向与福利净增益 (Free-Trade Flow & Welfare Gains)",
        "expr": "P_w < P_e ⇒ Import = Q_d(P_w) − Q_s(P_w) (CS ↑↑, PS ↓, TS ↑) ｜ P_w > P_e ⇒ Export = Q_s(P_w) − Q_d(P_w) (PS ↑↑, CS ↓, TS ↑)",
        "note": "记忆口诀：“进口利买方（CS 大涨盖过 PS 缩水），出口利卖方（PS 大涨盖过 CS 缩水），自由贸易本国总蛋糕 TS 永远变大！”",
        "latex": [
          "P_w < P_e \\Longrightarrow \\text{Imports} = Q_d(P_w) - Q_s(P_w) \\quad (CS\\upuparrows,\\; PS\\downarrow,\\; TS\\uparrow)",
          "P_w > P_e \\Longrightarrow \\text{Exports} = Q_s(P_w) - Q_d(P_w) \\quad (PS\\upuparrows,\\; CS\\downarrow,\\; TS\\uparrow)"
        ]
      },
      {
        "label": "进口关税价格、进口量与政府关税收入公式 (Import Tariff & Revenue)",
        "expr": "P_t = P_w + Tariff (T) ｜ Post-Tariff Imports = Q_{d2} − Q_{s2} ｜ Tariff Revenue = T × (Q_{d2} − Q_{s2})",
        "note": "对比自由贸易时进口量 (Qd1 − Qs1)：征关税后国内产量从 Qs1 增至 Qs2，国内消费量从 Qd1 降至 Qd2，进口量两头缩水！",
        "latex": [
          "P_t = P_w + T, \\qquad \\text{Imports}_{\\text{post}} = Q_{d2} - Q_{s2}, \\qquad \\text{Tariff Revenue} = T \\times (Q_{d2} - Q_{s2})"
        ]
      },
      {
        "label": "关税总无谓损失双三角形公式 (Total Tariff Deadweight Loss)",
        "expr": "Total DWL = ½ × T × (Q_{s2} − Q_{s1}) [左：生产低效损失]  +  ½ × T × (Q_{d1} − Q_{d2}) [右：消费缩减损失]",
        "note": "左三角形源于用高边际成本（> Pw）的本国生产替代了低价进口品；右三角形源于边际价值高于 Pw（但低于 Pt）的国内消费被挤出。",
        "latex": [
          "DWL_{\\text{total}} = \\frac{1}{2} T (Q_{s2} - Q_{s1}) + \\frac{1}{2} T (Q_{d1} - Q_{d2})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "消费者损失大梯形的“四块拼图去向”（关税福利分解核心）",
        "detail": "价格从 Pw 升至 Pt 后，国内消费者损失一整条大梯形 CS = A + B + C + D：① 最左侧梯形 A 转移为本国生产商新增的 PS；② 中间矩形 C 转化为本国政府的关税收入（Tariff revenue）；③ 夹在 A 与 C 之间的左小三角形 B 和最右侧小三角形 D 谁也没得到，彻底蒸发为社会无谓损失（DWL = B + D）！"
      },
      {
        "title": "进口配额（Import Quota）与进口关税（Tariff）的精准对比（CED POL-1.B.3）",
        "detail": "注：AP Micro CED 明确规定不要求学生亲手绘制配额曲线图，但必须掌握配额的经济结果——若配额把进口限制在与关税相同的 (Qd2 − Qs2) 水平，国内价格同样升至 Pt，对国内产量、消费量、CS、PS 的影响与关税完全相同；唯一核心差别是原来归本国财政的矩形 C（关税收入）变成了归配额许可证持有者或外国出口商的“配额租（Quota rent）”。"
      },
      {
        "title": "为什么开放出口（Pw > Pe）时国内消费者买贵了，全国总福利反而增加了？",
        "detail": "当世界价 Pw 高于国内封闭价 Pe 时，国内价格涨至 Pw：虽然国内消费者因涨价减购损失了一块梯形 CS，但这块梯形完全转移给了本国出口生产商，而且本国生产商还额外通过向国外高价出口 (Qs − Qd) 赚取了超出国内需求线上方的全新三角形 PS，故全国 TS 净增！"
      }
    ],
    "diagram": {
      "type": "international-trade-tariff",
      "title": "小国进口市场与加征关税：进口缩减、关税矩形与双三角形无谓损失图 (World Price & Import Tariff)",
      "axes": "横轴（X-axis）：Domestic Quantity (Q) ｜ 纵轴（Y-axis）：Price ($ per unit)",
      "steps": [
        "1. 画自由贸易基准线 Pw（< Pe）：水平线 Pw 截国内供给 S 于 Qs1、截国内需求 D 于 Qd1，水平总跨度 (Qd1 − Qs1) 即为自由贸易进口量。",
        "2. 上推关税价格线 Pt（= Pw + T）：新水平线 Pt 截 S 于 Qs2（> Qs1，国内扩产）、截 D 于 Qd2（< Qd1，国内减消），中间缩窄的水平跨度 (Qd2 − Qs2) 为税后新进口量。",
        "3. 框定中间矩形与两侧小三角：夹在 Pw 与 Pt 之间、横跨 Qs2 到 Qd2 的正中矩形是政府 Tariff Revenue；它左边的三角形（Qs1→Qs2）与右边的三角形（Qd2→Qd1）合起来是总 DWL！"
      ],
      "caption": "读关税图防错口诀：“正中矩形是关税（高 T × 宽 税后进口），左右两翼双三角，少算一边丢半条命！”"
    },
    "apply": "做国际贸易与关税图形计算题，先把水平线 Pw 和 Pt 上的四个横坐标从左到右按顺序排好：`Qs1 < Qs2 < Qd2 < Qd1`——正中间一段算关税，左右两段各算一个三角形 DWL，绝对不会乱！",
    "applySteps": [
      "第一步（排好四个横坐标）：例：封闭均衡 Pe = $12, Qe = 50；自由贸易 Pw = $6 时 Qs1 = 20, Qd1 = 80（原进口 60）；征 $2 关税升至 Pt = $8 时 Qs2 = 30, Qd2 = 70（税后进口 = 70 − 30 = 40）。",
      "第二步（算正中关税矩形）：Tariff Revenue = 单位关税 ($8 − $6) × 税后进口量 (70 − 30) = $2 × 40 = $80（绝不能乘原进口 60 或总需求 70！）。",
      "第三步（合算左右两翼 DWL）：左三角 = 0.5 × $2 × (30 − 20) = $10；右三角 = 0.5 × $2 × (80 − 70) = $10；总无谓损失 Total DWL = $10 + $10 = $20！"
    ],
    "pitfall": "Tariff revenue is collected ONLY on post-tariff imports T × (Qd2 − Qs2)—never on total domestic consumption Qd2 or pre-tariff imports—and total tariff deadweight loss is the sum of TWO triangles (domestic overproduction + domestic underconsumption)（关税仅对税后实际进口量 Qd2 − Qs2 征收；且关税总无谓损失必须把左翼生产低效三角形与右翼消费缩减三角形两个面积相加）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 48,
      "printedPage": 48
    }
  },
  "micro:3.1": {
    "goal": "Calculate TP, MP, and AP, identify where diminishing marginal returns begin, and trace how MP governs both TP slope and AP movement（熟练计算总产量、边际产量与平均产量，准确定位边际报酬递减起点及 MP 与 TP、AP 的几何联动）。",
    "rule": "In the short run, MP = ΔTP/ΔL and AP = TP/L: TP rises fastest when MP rises, grows at a decreasing rate when MP > 0 is falling, peaks when MP = 0, and MP intersects AP at AP's maximum（短期中 MP 决定 TP 增速并牵引 AP：MP > AP 时拉高 AP，MP < AP 时拉低 AP，故必交于 AP 最高点）。",
    "formulas": [
      {
        "label": "边际产量公式 (Marginal Product of Labor)",
        "expr": "MP = ΔTP / ΔL = (TP_new − TP_old) / (L_new − L_old)",
        "note": "当劳动力每次递增 1 人（ΔL = 1）时，第 L 个工人的 MP 直接等于 TP(L) − TP(L−1)；也可以由 TP = ΣMP 累加还原总产量。",
        "latex": [
          "MP_L = \\frac{\\Delta TP}{\\Delta L} = \\frac{TP_2 - TP_1}{L_2 - L_1}, \\qquad TP = \\sum MP_L"
        ]
      },
      {
        "label": "平均产量公式 (Average Product of Labor)",
        "expr": "AP = TP / L",
        "note": "也可逆推总产量：TP = AP × L。注意在 L = 0 时 AP 无定义。",
        "latex": [
          "AP_L = \\frac{TP}{L} \\quad (L > 0), \\qquad TP = AP_L \\times L"
        ]
      },
      {
        "label": "边际牵引平均法则 (Marginal-Average Rule)",
        "expr": "MP > AP ⇒ AP ↑ ｜ MP = AP ⇒ AP 达最大值 (Max AP) ｜ MP < AP ⇒ AP ↓",
        "note": "如同最新一门考试分数（MP）高于平时平均分（AP）就会拉高均分，低于平时均分就会拉低均分，无需看 MP 自身正在升还是降！",
        "latex": [
          "MP > AP \\Longrightarrow AP\\uparrow, \\qquad MP = AP \\Longrightarrow \\max AP, \\qquad MP < AP \\Longrightarrow AP\\downarrow"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "短期生产三阶段（Specialization → Diminishing → Negative Returns）",
        "detail": "阶段一（Increasing Returns）：初始工人太少，分工专业化（Specialization & division of labor）使 MP ↑，TP 以递增速度上升（曲线变陡）；阶段二（Diminishing Returns）：工人增多但机器空间固定，拥挤受限使 MP ↓ 但仍 > 0，TP 以递减速度上升；阶段三（Negative Returns）：过度拥挤使 MP < 0，TP 绝对下降（理性厂商绝不进入此区间）。"
      },
      {
        "title": "TP 峰值与拐点的斜率对应关系",
        "detail": "因为 MP 是 TP 曲线的切线斜率：当 MP 达到最高点时，TP 曲线处于拐点（Inflection point，斜率最陡）；当 MP = 0（穿过横轴）时，TP 恰好达到最大值（Maximum TP）。"
      },
      {
        "title": "短期生产函数向短期成本的桥梁（预告 Topic 3.2）",
        "detail": "在工资率 W 固定时，每个新增工人成本相同：分工阶段 MP ↑ → 每单位新增产出耗费的工时减少 → 边际成本 MC ↓；边际报酬递减阶段 MP ↓ → 生产每单位额外产品需要更多劳动投入 → 边际成本 MC ↑。"
      }
    ],
    "diagram": {
      "type": "production-tp-mp-ap",
      "title": "短期总产量（TP）与边际/平均产量（MP & AP）上下联动图",
      "axes": "上图：横轴 Variable Input (Labor, L)，纵轴 Total Product (TP)；下图：横轴 Labor (L)，纵轴 MP & AP",
      "steps": [
        "1. 找 MP 峰值对拐点：在下图找到 MP 最高点对应的劳动量 L₁，向上对齐上图 TP 曲线由凹转凸的最陡拐点，L₁ 之后正式进入边际报酬递减区间。",
        "2. 找 MP = AP 对 AP 顶点：在 MP 下降途中穿过 AP 曲线的交点 L₂，必是 AP 曲线的最高点（左侧 MP > AP 故 AP 上升，右侧 MP < AP 故 AP 下降）。",
        "3. 找 MP = 0 对 TP 顶点：在下图找到 MP 穿过横轴等于 0 的劳动量 L₃，向上对齐上图 TP 的最高点；L₃ 右侧 MP < 0，TP 向下倾斜。"
      ],
      "caption": "读图铁律：边际报酬递减始于 MP 最高点之后（第 1 个使 MP 变小的工人），而非 MP 变负之时！"
    },
    "apply": "遇到产量表选择题，先在草稿旁补出一列 MP = ΔTP/ΔL：找到 MP 由升转降的那一行即为边际报酬递减的起始工人；找到 MP 最后一个非负值即为最大总产量；用 TP ÷ L 核对 AP。",
    "applySteps": [
      "第一步（补算 MP 列）：对表格相邻行的 TP 做减法算出每位新增工人的 MP（注意核对 ΔL 是否为 1，若 L 从 2 跳到 4 则需除以 ΔL = 2）。",
      "第二步（定递减起点）：观察 MP 数值序列——例如 MP 依次为 12、16、20、16、11、−3，MP 在第 3 人达峰值 20，第 4 人降至 16，故边际报酬递减【从第 4 个工人】开始（Diminishing returns set in with the 4th worker）。",
      "第三步（判 AP 走向与理性区间）：第 4 人时 TP = 64，AP = 64/4 = 16 = MP，恰为 AP 最大值；第 6 人 MP = −3 < 0 使 TP 从 75 跌至 72，任何追求利润的厂商绝不会雇佣第 6 人。"
    ],
    "pitfall": "Diminishing marginal returns begin as soon as positive MP starts to decrease—not when MP becomes negative—and as long as MP > AP, AP continues to rise even if MP is already falling（边际报酬递减始于正的 MP 开始下降之时而非 MP < 0 时；只要 MP 仍高于 AP，即使 MP 已在下降，AP 依然继续上升）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 54,
      "printedPage": 54
    }
  },
  "micro:3.2": {
    "goal": "Compute all seven short-run cost measures (TFC, TVC, TC, AFC, AVC, ATC, MC), master curve intersections, and distinguish fixed-cost shifts from variable-cost shifts（打通七大短期成本指标换算，掌握 MC 穿最低点规律与固/变成本移动差异）。",
    "rule": "TC = TFC + TVC and ATC = AFC + AVC; diminishing MP forces MC (= W / MP) upward, intersecting AVC and ATC at their minimums; fixed cost shifts only AFC & ATC, whereas variable cost shifts MC, AVC, and ATC（产本呈镜像倒数关系，固变成本移动边界分明）。",
    "formulas": [
      {
        "label": "总量成本恒等式 (Total Cost Identities)",
        "expr": "TC = TFC + TVC ｜ 当 Q = 0 时：TVC = 0，TC(0) = TFC ｜ TVC(Q) = Σ MC",
        "note": "若已知各单位边际成本 MC₁, MC₂, ..., MC_Q，将它们全部相加得到的是 TVC（而非 TC！还需加上 TFC 才是 TC）。",
        "latex": [
          "TC = TFC + TVC, \\qquad TVC(0) = 0,\\; TC(0) = TFC, \\qquad TVC(Q) = \\sum_{k=1}^{Q} MC_k"
        ]
      },
      {
        "label": "单位平均成本与边际成本 (Per-Unit & Marginal Costs)",
        "expr": "AFC = TFC / Q ｜ AVC = TVC / Q ｜ ATC = TC / Q = AFC + AVC ｜ MC = ΔTC / ΔQ = ΔTVC / ΔQ",
        "note": "ATC 与 AVC 之间的垂直距离恒等于 AFC（ATC − AVC = AFC），随 Q 增加该间距越来越窄但永不相交。",
        "latex": [
          "AFC = \\frac{TFC}{Q}, \\qquad AVC = \\frac{TVC}{Q}, \\qquad ATC = \\frac{TC}{Q} = AFC + AVC",
          "MC = \\frac{\\Delta TC}{\\Delta Q} = \\frac{\\Delta TVC}{\\Delta Q}"
        ]
      },
      {
        "label": "短期产量与成本的镜像公式 (Productivity–Cost Mirror)",
        "expr": "MC = W / MP_L ｜ AVC = W / AP_L（假设劳动为唯一可变要素且工资率 W 恒定）",
        "note": "当 MP 达最高点时，MC 恰好达最低点；当 AP 达最高点时，AVC 恰好达最低点！",
        "latex": [
          "MC = \\frac{W}{MP_L}, \\qquad AVC = \\frac{W}{AP_L} \\quad (\\text{固定工资 } W \\text{ 且 } L \\text{ 为唯一可变要素})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么短期 MC 曲线呈钩状 / U 型向上倾斜？",
        "detail": "起初专业化分工使 MP ↑ → 新增每单位产出耗时减少 → MC ↓；越过分工拐点后，边际报酬递减规律生效（MP ↓） → 每多造 1 件产品需要投入越来越多额外工时 → MC = W / MP 持续上升。"
      },
      {
        "title": "为什么 min ATC 一定出现在 min AVC 的右上方？",
        "detail": "当产量刚越过 min AVC 时，虽然 AVC 开始微弱上升，但 AFC 仍在快速下降（摊薄效应强于 AVC 升幅），因此 ATC = AFC + AVC 还会继续向下走一段，直到 AVC 的上升幅度恰好抵消 AFC 的下降幅度（即 MC = ATC）才触底反弹。"
      },
      {
        "title": "成本曲线平移判别法则（定额 vs. 从量）",
        "detail": "① 固定成本变动（厂房租金、财产保险、Lump-sum tax / subsidy）：仅移动 TFC、AFC、TC、ATC，【MC 与 AVC 纹丝不动】；② 可变成本变动（工资率 W、原材料价格、Per-unit excise tax / subsidy）：同时移动 TVC、TC、AVC、ATC 与【MC】，仅 AFC 不变！"
      }
    ],
    "diagram": {
      "type": "short-run-cost-curves",
      "title": "短期单位成本曲线簇（MC、ATC、AVC、AFC）标准几何结构图",
      "axes": "横轴：Output / Quantity (Q)；纵轴：Cost per Unit ($)",
      "steps": [
        "1. 先画钩状 MC 与双 U 型均线：MC 先短暂下降再陡峭上升；AVC 在下、ATC 在上，两者皆呈 U 型，且右侧开口距离（即 AFC）随 Q 增加逐渐收窄。",
        "2. 锁定两个黄金交点：MC 上升段先在较小产量 Q₁ 处穿过 AVC 的最低点（min AVC），随后在较大产量 Q₂ 处穿过 ATC 的最低点（min ATC）。",
        "3. 识别单调递减的 AFC：AFC 从左上向右下渐近贴近横轴（直角双曲线），是短期中唯一随产量增加【全程连续下降】的成本指标。"
      ],
      "caption": "作图避坑：若你在 FRQ 中画的 ATC 最低点没有落在与 MC 的交点上，该曲线得分将被直接扣除！"
    },
    "apply": "做成本表计算题时，第一步先看 Q = 0 行或利用已知行的 TFC = TC − TVC 锁死固定成本常数 TFC（整张表每一行的 TFC 完全相同！），再用加减乘除像填数独一样推出任意行的 TVC、TC、MC、AVC 与 ATC。",
    "applySteps": [
      "第一步（锁定常数 TFC）：若题干给出 TFC = $48（或 Q = 0 时 TC = $48），立刻确认在 Q = 1, 2, 3, 4... 所有产量下 TFC 恒等于 $48。",
      "第二步（求总成本与平均成本）：例如 Q = 4 时 TVC = $112，则 TC(4) = $48 + $112 = $160；进而 AFC(4) = 48/4 = $12，AVC(4) = 112/4 = $28，ATC(4) = 160/4 = $40。",
      "第三步（求边际成本与检验移动）：若 Q = 3 时 TVC = $75，则第 4 单位的 MC(4) = ($112 − $75)/(4 − 3) = $37；因为 MC($37) < ATC($40)，可知此时 ATC 仍处于下降阶段！"
    ],
    "pitfall": "Changes in fixed costs (like rent or lump-sum taxes) shift AFC and ATC but NEVER shift MC or AVC; summing marginal costs gives TVC rather than TC（固定成本变动绝不移动 MC 和 AVC；将各单位 MC 累加得到的是 TVC 而非 TC）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 55,
      "printedPage": 55
    }
  },
  "micro:3.3": {
    "goal": "Diagnose economies of scale, constant returns to scale, diseconomies of scale, and minimum efficient scale from LRTC tables, input-output scaling ratios, and LRATC graphs（从长期成本表、投入产出缩放比例和 LRATC 图中精准判定规模经济三区间与最小有效规模）。",
    "rule": "Assuming constant input prices, %ΔOutput > %ΔAll Inputs lowers LRATC (Economies of Scale), %ΔOutput = %ΔAll Inputs keeps LRATC flat (Constant Returns), and %ΔOutput < %ΔAll Inputs raises LRATC (Diseconomies of Scale)（全部要素同比例变动时，产出增幅与投入增幅之比决定 LRATC 的升降）。",
    "formulas": [
      {
        "label": "长期平均总成本公式 (Long-Run Average Total Cost)",
        "expr": "LRATC = LRTC / Q（长期内 TFC = 0，所有成本均为可变成本）",
        "note": "判断表格属于哪类规模效应，必须先算出每一行的 LRATC = LRTC / Q 并观察其随 Q 增大的变化方向！",
        "latex": [
          "LRATC = \\frac{LRTC}{Q} \\qquad (\\text{Long Run: } TFC = 0)"
        ]
      },
      {
        "label": "全要素缩放判别准则 (Returns to Scale vs. LRATC Slope)",
        "expr": "全要素 ×k ⇒ 产出 > k倍 → LRATC ↓（规模经济）｜ 产出 = k倍 → LRATC 不变 ｜ 产出 < k倍 → LRATC ↑（规模不经济）",
        "note": "前提是要素价格不变：例如所有投入增加 50%（×1.5），总成本变成 1.5 倍；若产出增加 80%（×1.8），则新 LRATC 变为原来的 1.5/1.8 = 5/6，明显下降！",
        "latex": [
          "\\text{Inputs} \\times k: \\quad Q > kQ_0 \\Longrightarrow LRATC\\downarrow \\;(\\text{规模经济}), \\quad Q = kQ_0 \\Longrightarrow LRATC\\text{ 不变}, \\quad Q < kQ_0 \\Longrightarrow LRATC\\uparrow"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "短期工厂曲线（SRATC）如何拼成长期包络线（LRATC）？",
        "detail": "短期内厂商被锁死在某一条特定厂房规模的 SRATC₁ 上；长期内厂商可根据目标产量改建更大厂房（切换到 SRATC₂、SRATC₃...）。把每个产量下成本最低的短期曲线下缘连起来，就构成大碗状的 LRATC 包络线。"
      },
      {
        "title": "规模经济与规模不经济的现实微观根源",
        "detail": "扩张初期：大型专用设备启用 + 管理与技术岗位精细分工 + 原材料批量折扣 → 单位成本随规模扩大下降（Economies of scale）；扩张过度：跨国多层官僚机构信息失真 + 监管扯皮与协调摩擦（Coordination & monitoring problems） → 单位成本反升（Diseconomies of scale）。"
      },
      {
        "title": "最小有效规模（MES）如何决定市场结构？",
        "detail": "若 MES 极小（如奶茶店、理发店日销百单即可达最低 LRATC），市场需求可容纳成百上千家企业（完全竞争或垄断竞争）；若 MES 极大甚至覆盖整个市场需求（如城市自来水电网，LRATC 全程下降），则形成自然垄断（Natural Monopoly，详见 Topic 4.2）。"
      }
    ],
    "diagram": {
      "type": "long-run-atc-scale",
      "title": "长期平均总成本包络线（LRATC）与规模经济三阶段图",
      "axes": "横轴：Output / Quantity (Q)；纵轴：Average Total Cost ($)",
      "steps": [
        "1. 左段向下倾斜（Q < Q_MES）：多条小型工厂 SRATC 依次下移，LRATC 随产量增加而下降，代表 Economies of Scale（规模经济 / 规模报酬递增）。",
        "2. 中段水平底部（Q_MES ≤ Q ≤ Q₂）：LRATC 触达最低点并保持水平，左端点 Q_MES 即为 Minimum Efficient Scale（最小有效规模），水平段代表 Constant Returns to Scale。",
        "3. 右段向上倾斜（Q > Q₂）：超大工厂 SRATC 反弹上移，LRATC 随产量增加而上升，代表 Diseconomies of Scale（规模不经济 / 规模报酬递减）。"
      ],
      "caption": "高频对比：左图短期 SRATC 变陡是因为【固定要素受限（边际报酬递减）】；本图长期 LRATC 右端上翘是因为【全要素扩张后管理协调失灵（规模不经济）】。"
    },
    "apply": "遇到长期成本表或缩放题：① 给表格就逐行算 LRTC ÷ Q 得到 LRATC 列，看数值往哪走；② 给“全部投入增加 X%，产出增加 Y%”，直接比 Y% 与 X% 的大小（Y% > X% 为规模经济，Y% = X% 为规模报酬不变，Y% < X% 为规模不经济）。",
    "applySteps": [
      "第一步（确认长期全要素可变）：检查题干是否有“in the long run”、“doubles all inputs”或“long-run total cost”，确认不是只变单一要素的短期情景。",
      "第二步（逐行计算 LRATC）：例：Q = 100, 200, 300, 400, 500 对应的 LRTC 为 $2,400, $4,000, $5,400, $7,200, $10,000，除以 Q 得 LRATC 依次为 $24 → $20 → $18 → $18 → $20。",
      "第三步（分段贴标签与找 MES）：100~300 区间 LRATC 从 $24 降至 $18（Economies of scale）；Q = 300 首次触底 $18 即为 MES；300~400 保持 $18（Constant returns to scale）；400~500 升至 $20（Diseconomies of scale）。"
    ],
    "pitfall": "Economies of scale mean decreasing Long-Run AVERAGE Total Cost (LRATC)—Long-Run Total Cost still rises as output increases—and never confuse long-run diseconomies of scale with short-run diminishing marginal returns（规模经济是长期平均成本下降而非总成本下降；切勿把长期规模不经济与短期边际报酬递减混为一谈）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 60,
      "printedPage": 60
    }
  },
  "micro:3.4": {
    "goal": "Classify explicit and implicit costs accurately, compute accounting and economic profit without double-counting capital principal, and interpret zero economic profit as normal profit（精准区分显隐性成本、避开本金误扣陷阱计算两类利润，并深刻理解正常利润的留存含义）。",
    "rule": "Accounting Profit = TR − Explicit Costs, while Economic Profit = TR − (Explicit Costs + Implicit Costs) = Accounting Profit − Implicit Costs; whenever Implicit Costs > 0, Economic Profit is strictly less than Accounting Profit（只要存在正的隐性成本，经济利润必小于会计利润；经济利润 > 0 吸引进入，< 0 导致长期退出，= 0 获得正常利润并留存）。",
    "formulas": [
      {
        "label": "会计利润公式 (Accounting Profit)",
        "expr": "Accounting Profit = Total Revenue (TR) − Explicit Costs",
        "note": "只认发票和银行流水账单：发给雇员的工资、付给房东的房租、水电材料、银行贷款利息均属 Explicit Costs。",
        "latex": [
          "\\text{Accounting Profit} = TR - \\text{Explicit Costs}"
        ]
      },
      {
        "label": "经济利润公式 (Economic Profit)",
        "expr": "Economic Profit = TR − (Explicit Costs + Implicit Costs) = Accounting Profit − Implicit Costs",
        "note": "AP 必考三大隐性成本：Forgone salary（放弃的原工作年薪）+ Forgone rent（自有房屋放弃的租金）+ Forgone interest（自有资金本金 × 利率）。",
        "latex": [
          "\\text{Economic Profit} = TR - (\\text{Explicit} + \\text{Implicit}) = \\text{Accounting Profit} - \\text{Implicit Costs}"
        ]
      },
      {
        "label": "正常利润判据 (Normal Profit Benchmark)",
        "expr": "Economic Profit = 0 ⇔ TR = Explicit + Implicit ⇔ Accounting Profit = Implicit Costs",
        "note": "微观图中所有成本曲线（ATC、MC）均已包含隐性成本！因此图上 P = ATC（零经济利润）就代表厂商正赚取 Normal Profit。",
        "latex": [
          "\\text{Normal Profit} \\;\\Longleftrightarrow\\; \\text{Economic Profit} = 0 \\;\\Longleftrightarrow\\; \\text{Accounting Profit} = \\text{Implicit Costs}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么经济利润（而非会计利润）指挥资源配置？",
        "detail": "假设创业者账面赚了 $45,000（Accounting Profit > 0），但她若去大厂上班能拿 $75,000（Implicit Cost = $75,000），则开店使她比上班净少赚 $30,000（Economic Profit = −$30,000）。负的经济利润发出明确信号：资源配置在次优用途价值更高，促使她在长期退出并重返职场。"
      },
      {
        "title": "超额利润（Economic Profit > 0）对市场进入的磁吸效应",
        "detail": "在无进入壁垒的行业中，Economic Profit > 0 意味着该行业的回报【高于】经济社会中其他行业的次优机会成本，必然吸引外部企业家携资源涌入，直至供给增加把价格压回 P = ATC（Economic Profit = 0，回归正常利润）。"
      },
      {
        "title": "自有资金 vs. 银行贷款的成本归类对比",
        "detail": "向银行贷款 $40,000（年息 5%）：每年付给银行的 $2,000 利息是真金白银支出 → 计入【Explicit Cost】；动用自己储蓄账户的 $40,000（原存款年息 5%）：没有向外付钱，但少收了 $2,000 存款利息 → 计入【Implicit Cost】。两种融资方式下，$40,000 本金本身都不算当期费用！"
      }
    ],
    "diagram": {
      "type": "profit-accounting-economic",
      "title": "总收益分解柱状对比图：会计视角 vs. 经济学视角",
      "axes": "左柱：Total Revenue = Explicit Costs + Accounting Profit；右柱：Total Revenue = Explicit Costs + Implicit Costs + Economic Profit",
      "steps": [
        "1. 对比等高的总收益总柱（TR）：无论会计师还是经济学家，计算的总营业收入 TR = P × Q 完全相同。",
        "2. 识别会计视角（左柱）：仅切掉底部的 Explicit Costs，剩余整块全部算作 Accounting Profit（账面利润偏大）。",
        "3. 识别经济学视角（右柱）：在 Explicit Costs 之上继续切掉中间的 Implicit Costs（正常利润补偿额），最顶端多出来的部分才是 Economic Profit（若顶端刚好切平则为 Normal Profit）。"
      ],
      "caption": "核心不等式：因为 Implicit Costs ≥ 0，所以恒有 Economic Profit ≤ Accounting Profit！"
    },
    "apply": "解利润计算应用题分三步清点账单：先圈出总收入 TR，再把所有“实际付款项”相加得 Explicit Costs 算出会计利润，最后把“放弃的工资 + 放弃的房租 + 自有资金×利率”相加得 Implicit Costs，相减即得经济利润。",
    "applySteps": [
      "第一步（算会计利润）：例：Elena 工作室年学费收入 TR = $210,000，支付助教工资、水电与耗材共 $95,000（Explicit Costs） → Accounting Profit = $210,000 − $95,000 = $115,000。",
      "第二步（清点隐性成本，防本金陷阱）：她辞去 $75,000 年薪工作 + 自有商铺放弃 $24,000 年租金 + 动用 $40,000 储蓄（原年利率 5%）损失利息 $40,000 × 5% = $2,000（切记别加 $40,000 本金！） → Implicit Costs = $75,000 + $24,000 + $2,000 = $101,000。",
      "第三步（算经济利润并判去留）：Economic Profit = $115,000 − $101,000 = +$14,000 > 0，说明创业比去打工并收租收息还多赚 $14,000，决策完全理性！"
    ],
    "pitfall": "When an entrepreneur invests personal savings in a business, only the forgone interest (Principal × Interest Rate)—NOT the principal itself—counts as an annual implicit cost, and zero economic profit means normal profit so the firm stays open（动用自有存款创业只把放弃的利息计入当年隐性成本，绝不扣本金；经济利润为 0 即赚取正常利润，企业不会关门）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 62,
      "printedPage": 62
    }
  },
  "micro:3.5": {
    "goal": "Apply the MR = MC marginal decision rule to pinpoint Q* on tables and graphs, advise whether a firm should expand or cut output, and compute total profit (P − ATC) × Q*（运用 MR = MC 在图表与离散数据中锁定最优产量 Q*、判断增减产方向并计算总利润矩形）。",
    "rule": "If MR > MC, expand output to raise profit; if MR < MC, reduce output to raise profit; optimal operating output Q* occurs at the last unit where MR ≥ MC (MR = MC on continuous curves), yielding Total Profit = (P − ATC) × Q*（MR 定产量，ATC 算盈亏）。",
    "formulas": [
      {
        "label": "边际收益与边际决策调整法则 (Marginal Decision Rule)",
        "expr": "MR = ΔTR / ΔQ ｜ MR > MC ⇒ 增产 (Q ↑) ｜ MR < MC ⇒ 减产 (Q ↓) ｜ MR = MC ⇒ 最优产量 Q*",
        "note": "若 MC 曲线呈先降后升钩状且与 MR 有两个交点，利润最大化点必在【MC 向上倾斜段（Upward-sloping MC）】的第二个交点！",
        "latex": [
          "MR = \\frac{\\Delta TR}{\\Delta Q}: \\quad MR > MC \\Longrightarrow Q\\uparrow, \\quad MR < MC \\Longrightarrow Q\\downarrow, \\quad MR = MC \\Longrightarrow Q^*"
        ]
      },
      {
        "label": "总经济利润双等价公式 (Total Economic Profit / Loss)",
        "expr": "Economic Profit = TR − TC = (P × Q*) − (ATC × Q*) = (P − ATC) × Q*",
        "note": "注意：这里代入的 ATC 必须是【最优产量 Q* 处对应的 ATC 数值】，而不能盲目代入整条 ATC 曲线的最低值（除非恰好交在最低点）！",
        "latex": [
          "\\text{Economic Profit} = TR - TC = (P - ATC) \\times Q^*"
        ]
      },
      {
        "label": "由 AVC 与 AFC 组合求总利润 (Component Cost Shortcut)",
        "expr": "ATC(Q*) = AVC(Q*) + AFC(Q*) ⇒ Total Profit = [P − AVC(Q*) − AFC(Q*)] × Q*",
        "note": "选择题常只给 P、Q*、AVC 和 AFC（不直接写 ATC），千万记得先把 AVC + AFC 合成为 ATC 再减！",
        "latex": [
          "ATC(Q^*) = AVC(Q^*) + AFC(Q^*) \\;\\Longrightarrow\\; \\text{Profit} = \\left[P - AVC(Q^*) - AFC(Q^*)\\right] \\times Q^*"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "边际比较的直觉：为什么 P > ATC 不能作为继续增产的理由？",
        "detail": "假设 Q = 500 时 P = MR = $24，ATC = $22，而 MC = $30。虽然平均来看每件还赚 $2（P > ATC），但生产【第 500 件】本身花掉了 $30 却只收回 $24，单这一件就吃掉了前面攒下的 $6 利润！砍掉第 500 件反而能让总利润立刻回升 $6。"
      },
      {
        "title": "“MR 与 MC 定产量，P 与 ATC 算面积”两步铁律",
        "detail": "初学者常犯的最大错误是用 MR = ATC 或 P = ATC 去找利润最大化产量。切记分工明确：① 找横轴产量 Q* 只看【MR 与 MC 的交点】；② 找完 Q* 画一条竖线，看竖线上【D(即 P) 与 ATC 的高度差】，乘以横宽 Q* 得出盈亏总额。"
      },
      {
        "title": "TR–TC 总量曲线图上的利润最大化几何特征",
        "detail": "若题目给出横轴 Q、纵轴总金额的 TR 与 TC 两条总量曲线：在 TR 高于 TC 的区间内，【TR 与 TC 垂直距离最宽】且【TR 切线斜率（即 MR）等于 TC 切线斜率（即 MC）】的产量就是 Q*（而非 TR 与 TC 相交的盈亏平衡点！）。"
      }
    ],
    "diagram": {
      "type": "mr-mc-rule",
      "title": "边际收益等于边际成本（MR = MC）及总利润矩形判定图",
      "axes": "横轴：Quantity (Q)；纵轴：Price, Revenue, and Cost per Unit ($)",
      "steps": [
        "1. 第一步锁交点定 Q*：找到 MR 曲线与 MC 上升段的唯一交点 E，向下投射到横轴直接锁死最优产量 Q*（左侧灰区 MR > MC 为未赚足利润，右侧 MR < MC 为过度生产侵蚀利润）。",
        "2. 第二步沿着 Q* 竖线找两个高度：在竖线 Q* 上分别标出产品售价高度 P（需求线高度）与平均总成本高度 ATC(Q*)。",
        "3. 第三步涂色算矩形面积：以横宽 0 到 Q* 为底、纵高 |P − ATC(Q*)| 为高围成矩形——若 P > ATC 则为正经济利润，若 P < ATC 则为经济亏损。"
      ],
      "caption": "口诀：横坐标 Q* 永远由 MR = MC 说了算；ATC 只负责在 Q* 确定之后上场量高度算盈亏！"
    },
    "apply": "处理表格利润最大化题，既可以逐行算“TR − TC”直接比哪一行的总利润数字最大，也可以逐行算 MR = ΔTR/ΔQ 与 MC = ΔTC/ΔQ 找满足 MR ≥ MC 的最后一单位——两种方法算出的 Q* 100% 一致，互为验算神器！",
    "applySteps": [
      "第一步（算边际列 MR 与 MC）：例：每件售价恒为 $60（MR = $60），Q = 1..5 的 TC 依次为 $55, $90, $135, $190, $260（Q=0 时 TC=$25），则各单位 MC 依次为 $30, $35, $45, $55, $70。",
      "第二步（用 MR ≥ MC 锁定 Q*）：第 1~4 件 MC（$30, $35, $45, $55）均小于 MR（$60），每多产一件都在净增利润；第 5 件 MC（$70）> MR（$60），净亏 $10 → 故最优产量严格锁定在 Q* = 4！",
      "第三步（用 TR − TC 双重验算）：Q = 3 时 Profit = $180 − $135 = $45；Q = 4 时 Profit = $240 − $190 = $50（全场最高！）；Q = 5 时回落至 $300 − $260 = $40，验证无误。"
    ],
    "pitfall": "Firms maximize TOTAL economic profit where MR = MC, NOT per-unit profit (min ATC) and NOT total revenue (MR = 0); when MC > MR at current output, the firm must decrease output even if P > ATC（厂商最大化的是总利润而非单件利润或总收益；只要当前 MC > MR，即便 P > ATC 正在赚钱也必须减产以进一步扩大利润）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 62,
      "printedPage": 62
    }
  },
  "micro:3.6": {
    "goal": "Decide whether a firm should operate with profit, operate at a loss, shut down in the short run, or enter/exit in the long run by comparing P against min AVC and min ATC（通过对比价格 P 与 min AVC、min ATC 两大阈值，精准判定短期开工/停产与长期进入/退出，并计算最小亏损额）。",
    "rule": "Short Run: if P ≥ min AVC, produce Q* where MR = MC (earning profit if P > ATC, breaking even if P = ATC, minimizing loss < TFC if min AVC < P < ATC); if P < min AVC, shut down (Q = 0, loss = TFC). Long Run: enter if P > ATC, exit if P < ATC（短期生死线看 min AVC，长期去留线看 min ATC）。",
    "formulas": [
      {
        "label": "短期停产与开工判别不等式 (Short-Run Shutdown vs. Operate Rule)",
        "expr": "开工生产条件：P ≥ AVC  ⇔  TR ≥ TVC ｜ 短期停产条件：P < min AVC  ⇔  TR < TVC（停产后 Q = 0，亏损 = TFC）",
        "note": "当 P 恰好等于 min AVC 时，开工亏损与停产亏损均等于 TFC，厂商处于无差异临界点（AP 约定短期供给曲线包含 min AVC 端点）。",
        "latex": [
          "\\text{Operate in SR:} \\quad P \\ge \\min AVC \\;\\Longleftrightarrow\\; TR \\ge TVC",
          "\\text{Shut Down in SR:} \\quad P < \\min AVC \\;\\Longleftrightarrow\\; TR < TVC \\quad (Q = 0,\\; \\text{Loss} = TFC)"
        ]
      },
      {
        "label": "短期亏损最小化金额对比 (Operating Loss vs. Shutdown Loss)",
        "expr": "开工亏损 = (ATC − P) × Q* = TFC − (P − AVC) × Q*  ＜  停产亏损 = TFC（当 min AVC < P < ATC 时）",
        "note": "(P − AVC) × Q* 称为准租金 / 固定成本贡献额（Contribution toward fixed costs），代表开门营业比关门停产【少亏】的金额！",
        "latex": [
          "\\text{When } \\min AVC < P < ATC: \\quad \\text{Operating Loss } (ATC - P)Q^* = TFC - (P - AVC)Q^* < TFC"
        ]
      },
      {
        "label": "长期进退与盈亏平衡阈值 (Long-Run Entry & Exit Rule)",
        "expr": "P > min ATC（TR > TC）⇒ 新厂商进入 (Enter) ｜ P = min ATC ⇒ 长期均衡 ｜ P < min ATC（TR < TC）⇒ 亏损厂商永久退出 (Exit)",
        "note": "长期退出（Exit）与短期停产（Shut down）不同：Exit 意味着退租变卖全部设备离开行业，长期内 Q = 0 且 TC = 0（不再亏固定成本）。",
        "latex": [
          "P > \\min ATC \\Longrightarrow \\text{Entry}, \\qquad P = \\min ATC \\Longrightarrow \\text{LR Eq.}, \\qquad P < \\min ATC \\Longrightarrow \\text{Exit}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "价格三明治四区间全景决策地图（AP 必背！）",
        "detail": "把价格 P 与两个谷底（min AVC 和 min ATC）比大小：① P > min ATC：短期生产（赚正经济利润），长期新企业进入；② P = min ATC：短期生产（零经济利润/正常利润），长期均衡无进出；③ min AVC < P < min ATC：短期【继续生产】（亏损但比停产少亏），长期若不改善则【退出】；④ P < min AVC：短期【立刻停产】（只亏 TFC），长期【退出】。"
      },
      {
        "title": "为什么亏钱还要开门？（餐厅淡季营业的经济学直觉）",
        "detail": "假设餐厅每月房租 TFC = $1,400（已签死约）：若关门停业，净亏 $1,400；若开门卖 200 份简餐，每份售价 P = $12，食材小时工 AVC = $9（总可变成本 $1,800，总收入 $2,400），付清食材人工后还多出 $600 帮着交房租，总亏损从 $1,400 降到 $800！但如果每份只能卖 $7（< AVC $9），每做一份还要倒贴 $2 食材钱，总亏 $1,800，此时才必须立刻关门止损在 $1,400。"
      },
      {
        "title": "厂商短期供给曲线如何汇聚成市场短期供给曲线？",
        "detail": "单个竞争厂商在 P < min AVC 时供给量为 0，在 P ≥ min AVC 时沿 P = MC 决定产量，故其个体短期供给曲线就是 min AVC 以上的 MC 线段；将行业内所有现存厂商的这段 MC 沿【水平方向】产量相加，即得向右上方倾斜的市场短期供给曲线。"
      }
    ],
    "diagram": {
      "type": "shutdown-vs-exit",
      "title": "厂商短期停产点（Shutdown Point）与长期退出点（Exit Point）分区图",
      "axes": "横轴：Quantity (Q)；纵轴：Price and Cost ($)",
      "steps": [
        "1. 标定两条水平分界线：下分界线穿过 MC 与 AVC 交点（P_shutdown = min AVC）；上分界线穿过 MC 与 ATC 交点（P_breakeven = min ATC）。",
        "2. 描粗厂商短期供给曲线：从（Q_shutdown, min AVC）这一点起，沿着 MC 曲线向右上方加粗延伸——低于 min AVC 的价格对应横轴 Q = 0。",
        "3. 对号入座三大价格带：P 在 min ATC 之上为盈利区（Profit）；P 夹在 min AVC 与 min ATC 之间为“短期咬牙开工、长期准备撤退”的减亏区（Operate at loss in SR, Exit in LR）；P 在 min AVC 之下为短期立即停产区（Shut down in SR）。"
      ],
      "caption": "一眼辨图：min AVC 是短期停产生死线（Shutdown Point）；min ATC 是盈亏平衡与长期退出线（Break-even / Exit Point）。"
    },
    "apply": "做成本曲线读图或数字决策题时，先圈出 min AVC 和 min ATC 两个锚点价格，把题目给的市场价格 P 放进数轴比位置：只要 P ≥ min AVC 就顺着水平价格线找与 MC 的交点读 Q*，再用 (P − ATC(Q*)) × Q* 算盈亏。",
    "applySteps": [
      "第一步（比 P 与 min AVC 判开/停）：例：图上 min AVC = $6（在 Q = 10），min ATC = $10（在 Q = 15）。若市价跌到 $5 < $6，直接判短期停产 Q = 0；若市价为 $8 或 $14（均 ≥ $6），则短期正常开工！",
      "第二步（若开工，找 P = MC 锁 Q*）：当市价 P = $14 时，水平线 P = $14 与 MC 交于 Q* = 20。",
      "第三步（在 Q* 竖线上读 ATC 算盈亏）：在 Q* = 20 处读出对应的 ATC = $11（切记不能错读 Q = 15 处的 min ATC = $10！），算总经济利润 = ($14 − $11) × 20 = $60。"
    ],
    "pitfall": "Do NOT shut down in the short run just because P < ATC: as long as min AVC ≤ P < ATC, operating minimizes short-run loss below TFC; also when reading profit at Q*, always read ATC directly at Q* rather than using minimum ATC（只要 P ≥ min AVC 短期绝不停产；读图算利润必须取 Q* 正上方的 ATC 值，切勿误代左侧的 min ATC）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 63,
      "printedPage": 63
    }
  },
  "micro:3.7": {
    "goal": "Master side-by-side market-firm linkage, trace short-run to long-run entry/exit dynamics for demand and cost shocks, and verify P = MR = MC = min ATC in calculations and FRQs（精通完全竞争双联图传导、需求与成本冲击的短长期全链路推演及双效率判定计算）。",
    "rule": "Market S & D set Pm = Pf = MR = AR; firm sets Qf at P = MC. Short-run profit (P > ATC) triggers entry (Market S shifts right → P ↓ to min ATC); short-run loss (P < ATC) triggers exit (Market S shifts left → P ↑ to min ATC), restoring zero economic profit（市场定价、厂商定产；盈利引进入压价，亏损促退出抬价，终归 P = MC = min ATC）。",
    "formulas": [
      {
        "label": "完全竞争厂商水平需求恒等式 (Mr. DARP Identity)",
        "expr": "P_market = P_firm = MR = AR = d_firm（水平完全弹性线，Ed = ∞）",
        "note": "因为每多卖 1 件无须对前序产品降价，完全竞争是唯一在单一定价下始终满足 P = MR 的市场结构！",
        "latex": [
          "P_{\\text{market}} = P_{\\text{firm}} = MR = AR = D_{\\text{firm}} \\quad (|E_d| = \\infty)"
        ]
      },
      {
        "label": "完全竞争长期均衡四连等式 (Long-Run Equilibrium & Dual Efficiency)",
        "expr": "P = MR = MC = minimum ATC  ⇒  Economic Profit = 0（Normal Profit）",
        "note": "一式拆三义：① MR = MC（利润最大化）；② P = MC（Allocative efficiency，CS + PS 最大）；③ P = min ATC（Productive efficiency & 零经济利润）。",
        "latex": [
          "P = MR = MC = \\min ATC \\;\\Longrightarrow\\; \\text{Economic Profit} = 0 \\;(\\text{Dual Efficiency})"
        ]
      },
      {
        "label": "长期均衡隐含数据速算技巧 (LR Equilibrium Hidden-Info Formula)",
        "expr": "在长期均衡中已知 TR 和 Q：P = TR / Q ⇒ 直接得出 MC = P 且 ATC = P，进而 TC = TR，TVC = TR − TFC！",
        "note": "AP 选择题极爱不给价格和成本，只说“处于长期均衡，卖 400 件总收入 $8,000，固定成本 $1,200”，立刻秒推 P = MC = ATC = $20，AFC = $3，AVC = $17！",
        "latex": [
          "P = \\frac{TR}{Q} = MC = ATC \\;\\Longrightarrow\\; TC = TR, \\quad TVC = TR - TFC, \\quad AVC = \\frac{TR - TFC}{Q}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "经典全链路推演一：成本不变行业中【市场需求增加（Dm ↑）】的短长期轨迹",
        "detail": "初始长期均衡价 P₀ = min ATC → ① 短期：市场需求 Dm 右移 → 市场价升至 P₁ > P₀、市场量 Qm ↑ → 右图厂商水平线 Pf 上移至 P₁，沿 MC 增产（Qf ↑）并赚取正经济利润（P₁ > ATC）；② 长期：正利润吸引新厂商进入（厂商数 N ↑） → 市场供给 Sm 右移 → 因属 Constant-cost 行业，要素价格与 ATC 不变，Sm 一直右移直到价格【跌回原价 P₀ = min ATC】！最终结果：市场价格回到 P₀，市场总产量 Qm 大幅增加，老厂商个体产量 Qf 退回初始值，厂商数量变多，经济利润归零。"
      },
      {
        "title": "经典全链路推演二：成本递增行业（Increasing-Cost Industry）的差异",
        "detail": "若为成本递增行业，新厂商进入抢购稀缺专门要素会推高要素价格 → 每个厂商的【ATC 与 MC 曲线向上移动】 → 新的 min ATC 高于原来的 P₀ → 因此市场供给 Sm 右移幅度受限，新的长期均衡价格 P₂ 虽然比短期高点 P₁ 低，但【高于初始价格 P₀】（连接初始点与新长期均衡点即得向右上方倾斜的长期行业供给曲线 LRS）。"
      },
      {
        "title": "经典全链路推演三：行业固定成本上升（如全行业厂房租金上涨）的短长期陷阱（FRQ 原题！）",
        "detail": "初始长期均衡 → 房租（Fixed cost）上涨：① 短期：仅每个厂商的 ATC 上移，【MC 不动】！故市场供给 Sm 不动，市场价 P₀ 不变，每个厂商短期最优产量【Qf 完全不变】，但因 P₀ < 新 ATC 而陷入短期亏损；② 长期：部分亏损厂商退出（N ↓） → 市场供给 Sm 左移 → 市场总量 Qm ↓、市场价 Pm ↑，直至涨到等于新的更高 min ATC，留存厂商恢复零经济利润（且单个留存厂商产量比原来更大，因为沿不变的 MC 走到了更高的价格交点！）。"
      }
    ],
    "diagram": {
      "type": "perfect-comp-side-by-side",
      "title": "完全竞争市场与代表性厂商双联长期均衡图 (Side-by-Side Graphs)",
      "axes": "左图（Market）：横轴 Q_M，纵轴 P_M（画交叉的 S 与 D）；右图（Firm）：横轴 q_F，纵轴 P_F（画水平 d=MR=AR=P、MC 与相切的 ATC）",
      "steps": [
        "1. 左图定市价并水平虚线向右拉通：先在左图找到市场 S 与 D 的交点（Q_M, P_M），画一条严格水平的虚线延伸进右图，生成厂商的水平需求线 P_F = MR = AR = d（左图 P_M 与右图 P_F 必须在同一水平高度！）。",
        "2. 右图定厂产：在右图找到水平线 P_F = MR 与向上倾斜 MC 的交点，向下投射标出厂商均衡产量 q_F。",
        "3. 画长期相切的三线共点：在长期均衡下，让 U 型 ATC 曲线的【最低点】精准落在该（q_F, P_F）交点上（MC、ATC 最低点与水平价格线三线汇于一点！）。"
      ],
      "caption": "FRQ 双联图满分核对单：左图 S/D/P_M/Q_M 标全 + 水平虚线对齐 P_F + 右图 d=MR=P、MC 穿 ATC 最低点相切、q_F 标全！"
    },
    "apply": "遇到完全竞争长短期推理题，按“初始均衡 → 短期哪条线先动（盈还是亏） → 长期吸引进入还是逼迫退出（Sm 右移还是左移） → 新均衡停在新 min ATC”四拍节推演，绝不跳步。",
    "applySteps": [
      "第一步（确认行业成本类型与初始锚点）：看清题干是否写明 constant-cost industry（min ATC 恒定不变，如 $4）与 initially in long-run equilibrium（初始经济利润 = 0）。",
      "第二步（推短期价格与盈亏）：市场需求永久增加 → 短期厂商来不及进入，Dm 右移直接把短期价格推高至 > $4，现有厂商在 P > ATC 下赚取短期正经济利润。",
      "第三步（推长期进入与终局价格）：正经济利润吸引新厂商自由进入 → Sm 右移压低市价；因成本不变行业 ATC 谷底仍锁在 $4，长期均衡价格必精确回到 $4！"
    ],
    "pitfall": "In a constant-cost competitive industry, a permanent increase in market demand raises price ONLY in the short run; in the long run, firm entry shifts market supply right until price returns all the way back to the original minimum ATC（在成本不变的完全竞争行业中，需求增加仅在短期推高价格；长期新厂商进入必将价格压回最初的 min ATC 原值）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 64,
      "printedPage": 64
    }
  },
  "micro:4.1": {
    "goal": "Compute MR from a price-maker's demand schedule, explain why MR slopes down twice as fast as linear Demand, and link MR sign to demand elasticity and revenue optimization（从价格制定者需求表精准计算 MR，掌握线性需求下 MR 两倍斜率规律及 MR 正负与弹性的联动）。",
    "rule": "For any single-price firm facing downward-sloping demand (P = a − bQ), MR = a − 2bQ < P for Q > 0; MR > 0 in the elastic half of demand, MR = 0 at the unit-elastic midpoint where TR peaks, and MR < 0 in the inelastic half（单一定价下 MR 恒在 D 下方且斜率为 2 倍；MR = MC ≥ 0 决定了均衡必落在非缺乏弹性区间）。",
    "formulas": [
      {
        "label": "不完全竞争厂商 MR 计算与分解公式 (MR < P Decomposition)",
        "expr": "TR = P × Q ｜ MR = ΔTR / ΔQ = P_new − (P_old − P_new) × Q_old  ＜  P_new（当 Q ≥ 2）",
        "note": "平均收益 AR = TR / Q = P（故需求曲线 D 永远重合于 AR 曲线），但单一定价下 MR 曲线严格位于 D (= AR) 曲线下方！",
        "latex": [
          "TR = P \\times Q, \\qquad MR = \\frac{\\Delta TR}{\\Delta Q} = P_{\\text{new}} - (P_{\\text{old}} - P_{\\text{new}})Q_{\\text{old}} < P_{\\text{new}}"
        ]
      },
      {
        "label": "线性需求曲线与两倍斜率 MR 方程 (Linear Demand & Twice-Steep MR)",
        "expr": "若 D: P = a − bQ  ⇒  MR = a − 2bQ（同纵截距 a，斜率 2b，横截距 a/(2b) 恰为 D 横截距的一半！）",
        "note": "FRQ 画图硬性采分点：线性需求曲线下，MR 起点与 D 在纵轴重合，且穿过横轴的位置必须画在 D 横截距的中点附近！",
        "latex": [
          "D:\\; P = a - bQ \\;\\Longrightarrow\\; MR = a - 2bQ \\quad \\left(Q_{MR=0} = \\frac{a}{2b} = \\frac{1}{2}Q_{P=0}\\right)"
        ]
      },
      {
        "label": "边际收益、总收益与需求价格弹性三联表 (MR – TR – PED Link)",
        "expr": "MR > 0 ⇔ |Ed| > 1（富有弹性，降价使 TR ↑）｜ MR = 0 ⇔ |Ed| = 1（Max TR）｜ MR < 0 ⇔ |Ed| < 1（缺乏弹性，提价使 TR ↑）",
        "note": "若某厂商发现当前 MR < 0（处于缺乏弹性段），立刻【提价减产】既能让总收入 TR 上升，又能让总成本 TC 下降，利润双重暴涨！",
        "latex": [
          "MR > 0 \\Longleftrightarrow |E_d| > 1, \\qquad MR = 0 \\Longleftrightarrow |E_d| = 1 \\;(\\max TR), \\qquad MR < 0 \\Longleftrightarrow |E_d| < 1"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "四大产品市场结构横向速览（Perfect Comp → Monopolistic Comp → Oligopoly → Monopoly）",
        "detail": "按市场势力从零到极强排列：① 完全竞争：无数小厂 + 同质品 + 零壁垒 → P = MR；② 垄断竞争：许多厂商 + 差异化产品 + 低壁垒 → D 较平坦但向下倾斜（MR < P）；③ 寡头：少数几家大厂 + 同质或差异化 + 高壁垒 → 战略相互依存；④ 完全垄断：唯一卖家 + 无相近替代品 + 极高壁垒 → 企业即行业（MR < P）。"
      },
      {
        "title": "为什么单一定价下 MR < P？（一行数字秒懂价格效应）",
        "detail": "当定价 $42 时能卖 3 件（TR = $126）；为了卖出第 4 件，必须把标价降到 $38。若只看第 4 件看似进账 +$38（产量效应），但原本能卖 $42 的前 3 件现在也只能收 $38，前 3 件每件倒亏 $4 共损失 −$12（价格效应）！因此第 4 件的真实净边际收益 MR = $38 − $12 = $26 < $38（验证：$38×4 − $126 = $152 − $126 = $26）。"
      },
      {
        "title": "为什么不完全竞争的价格信号无法自发实现配置效率？",
        "detail": "完全竞争中 P = MR = MC，市场价格精准传递边际生产成本；而在不完全竞争中 P > MR = MC，意味着在厂商停产的边际外，仍有大量愿意支付高于 MC 价格的消费者（P > WTP > MC）被高价挡在门外，互利交易未能发生，形成社会福利净损失（DWL）。"
      }
    ],
    "diagram": {
      "type": "imperfect-mr-demand",
      "title": "不完全竞争向下倾斜需求曲线（D = AR）、边际收益（MR）与总收益（TR）联动图",
      "axes": "上图：横轴 Quantity (Q)，纵轴 Price & MR ($)；下图：横轴 Quantity (Q)，纵轴 Total Revenue ($)",
      "steps": [
        "1. 绘出同起点双倍斜率的 D 与 MR：上图 D (= AR = P) 与 MR 从纵轴同一最高点出发，MR 以两倍陡度向下，在 D 横截距正中点 Q_mid 处穿过横轴（MR = 0）。",
        "2. 划分上半段弹性区与下半段非弹性区：Q < Q_mid 对应 D 的左上半段（Elastic, |Ed| > 1, MR > 0）；Q = Q_mid 对应中点（Unit elastic, |Ed| = 1, MR = 0）；Q > Q_mid 对应右下半段（Inelastic, |Ed| < 1, MR < 0）。",
        "3. 上下对齐锁定倒 U 型 TR 顶点：下图总收益曲线 TR 呈拱桥抛物线——在 MR > 0 段爬坡上升，在 MR = 0 处精准触达最高峰（Maximum TR），在 MR < 0 段掉头下跌。"
      ],
      "caption": "核心铁律：因为 MC ≥ 0，MR = MC 的交点永远只能落在 Q ≤ Q_mid 的左半侧（即绝不踏入缺乏弹性区间）！"
    },
    "apply": "遇到不完全竞争需求表计算题，绝对不要跳步猜 MR！老老实实在表旁先乘出一列 TR = P × Q，再用相邻两行 TR 相减得出精确的 MR（会发现除第 1 行外每一行 MR 都严格小于该行价格 P）。",
    "applySteps": [
      "第一步（先乘出总收益列 TR = P × Q）：例：Q = 1, 2, 3, 4 对应售价 P = $50, $46, $42, $38，先算 TR 依次为 $50, $92, $126, $152。",
      "第二步（相邻行相减求精确 MR）：第 4 单位的 MR(4) = TR(4) − TR(3) = $152 − $126 = $26（绝不是售价 $38！）。",
      "第三步（若给负 MR，判弹性与调价方向）：若题干告知当前产量处 MR = −$5 < 0，立即判定处于【需求缺乏弹性（Inelastic）】段，应【提高价格、减少产量】以同时推高 TR 并降低 TC！"
    ],
    "pitfall": "Never set MR equal to P for a single-price imperfectly competitive firm (MR < P for all Q > 1), and remember that when MR < 0 the firm is in the inelastic range of demand and must RAISE price and CUT output to boost profit（单一定价不完全竞争厂商 Q > 1 时恒有 MR < P；一旦 MR < 0 必处缺乏弹性段，必须提价减产）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 74,
      "printedPage": 74
    }
  },
  "micro:4.2": {
    "goal": "Pinpoint Qm and Pm on monopoly graphs, compute exact profit rectangles and DWL triangles, and evaluate P = MC versus P = ATC regulation plus lump-sum versus per-unit policies（在垄断图上精准定位价格产量、计算利润矩形与 DWL 三角形，并辨析自然垄断两大管制价格及定额/从量政策差异）。",
    "rule": "Unregulated monopoly sets MR = MC for Qm, reads Pm on D, earns (Pm − ATC) × Qm, and creates DWL between D and MC from Qm to Qc (where D = MC). Natural monopoly has MC < ATC across market demand: P = MC achieves zero DWL (needs lump-sum subsidy); P = ATC achieves zero economic profit without subsidy（MR=MC 定量上顶 D 定价；自然垄断中 P=MC 零死重损失但需补贴，P=ATC 零经济利润免补贴）。",
    "formulas": [
      {
        "label": "垄断四大坐标锚点速查表 (Four Key Monopoly Graph Coordinates)",
        "expr": "① 最大利润：MR = MC ｜ ② 最大总收益：MR = 0 ｜ ③ 社会最优（配置有效）：D = MC (P = MC) ｜ ④ 公平回报（零经济利润）：D = ATC (P = ATC)",
        "note": "无论是普通垄断还是自然垄断，这四个锚点的找法 100% 通用！读题先圈出题目问的是哪一个锚点。",
        "latex": [
          "\\text{Max Profit: } MR = MC, \\qquad \\text{Max } TR\\text{: } MR = 0",
          "\\text{Allocative Eff.: } P = MC, \\qquad \\text{Fair-Return (Zero Profit): } P = ATC"
        ]
      },
      {
        "label": "单一定价垄断利润矩形与死重损失三角形 (Profit & DWL Formulas)",
        "expr": "Economic Profit = [Pm − ATC(Qm)] × Qm ｜ DWL = 0.5 × [Pm − MC(Qm)] × (Qc − Qm)（当 MC 水平时）",
        "note": "算利润减的是【ATC(Qm)】；算死重损失三角形高减的是【MC(Qm)】（千万别把 ATC 和 MC 用反！），底为竞争产量 Qc（D=MC 处）减去垄断产量 Qm。",
        "latex": [
          "\\text{Profit} = \\left[P_m - ATC(Q_m)\\right] \\times Q_m, \\qquad DWL = \\frac{1}{2}\\left[P_m - MC(Q_m)\\right](Q_c - Q_m)"
        ]
      },
      {
        "label": "单一定价垄断 vs. 完全竞争（相同市场需求与成本下）",
        "expr": "P_monopoly > P_competitive ｜ Q_monopoly < Q_competitive ｜ CS_m < CS_c ｜ DWL_m > 0 (= DWL_c)",
        "note": "口诀：垄断相比竞争“价更高、量更少、消费者剩余被剥夺、产生死重损失”。",
        "latex": [
          "P_m > P_c, \\qquad Q_m < Q_c, \\qquad CS_m < CS_c, \\qquad DWL_m > 0"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "自然垄断的两难困境与两大监管处方（AP 选择 & FRQ 必考）",
        "detail": "自然垄断在有效需求区间内 ATC 持续下降 → 根据边际拉动平均原理，MC 必然全程躺在 ATC 下方（MC < ATC）。① 处方 A（追求 100% 配置效率）：强制最高限价在 D = MC（P_opt = MC）→ DWL 彻底归零，但此时 P_opt < ATC，水电厂每卖一度都亏本，政府必须发一笔【定额补贴 Lump-sum subsidy = (ATC − P_opt) × Q_opt】保其不倒闭；② 处方 B（政府不想掏钱补贴）：设限价于 D = ATC（P_fair = ATC）→ 企业恰好保本赚正常利润，虽残留一小块 DWL，但已远优于无管制暴利高价。"
      },
      {
        "title": "为什么对无管制垄断征【定额税】不改变价格，而征【从量税】会推高价格？",
        "detail": "① 定额税（Lump-sum tax）属于固定成本 TFC ↑ → 仅上移 ATC，不改变 MC 与 MR → 交点 Qm 不变，需求线上的 Pm 也不变，税负 100% 由垄断利润承担（前提是税后未倒闭）；② 从量税（Per-unit tax）使每件边际成本增加 → MC 曲线上移 → 新交点 Qm ↓，顺着 D 上移导致消费者支付的 Pm ↑（由消费者与垄断者共同分担税负）。"
      },
      {
        "title": "若不用限价，用哪种补贴能消除无管制垄断的死重损失？",
        "detail": "很多同学误选定额补贴！注意：若【不加价格上限管制】，给垄断者发定额补贴（Lump-sum subsidy）只会白送它更多利润，MC 不动故它半件都不会多产（DWL 丝毫不减）！必须发放【从量补贴（Per-unit subsidy）】把它的私人 MC 向下压低，才能让新的 MR = MC_subsidized 交点向右移到社会最优产量 Qc！"
      }
    ],
    "diagram": {
      "type": "monopoly-profit-dwl",
      "title": "单一定价垄断均衡：利润矩形、消费者剩余与死重损失（DWL）标准图",
      "axes": "横轴：Quantity (Q)；纵轴：Price, Cost, and Revenue ($)",
      "steps": [
        "1. 三步锁死垄断均衡（Qm, Pm）：先找 MR = MC 交点定横轴产量 Qm → 沿 Qm 竖直向上【穿过 MC 和 ATC 直达需求线 D】标出垄断价格 Pm → 在 Pm 以上的三角形即为垄断下的消费者剩余 CS。",
        "2. 画出经济利润矩形：在 Qm 竖线上读出 ATC 曲线高度 ATC(Qm)，当 Pm > ATC(Qm) 时，纵轴上由 ATC(Qm) 到 Pm、横宽 0 到 Qm 围成的阴影长方形即为 Economic Profit。",
        "3. 画出死重损失三角形（DWL）：找到需求线 D 与 MC 曲线的交点（社会最优竞争基准 Qc），在横轴 Qm 到 Qc 之间，由上界 D、下界 MC 与左竖边 Qm 夹成的尖角三角形即为 DWL。"
      ],
      "caption": "读图防错：算利润矩形用【Pm 减 ATC】；算死重损失三角形用【Pm 减 MC】并乘 0.5 × (Qc − Qm)！"
    },
    "apply": "拿到垄断计算图，立刻在草稿上抄下四个核心数字：Qm（MR=MC 横坐标）、Pm（Qm 对上去在 D 上的价格）、ATC(Qm)（Qm 对上去在 ATC 上的成本）、以及 Qc 和 MC（D=MC 交点），代入矩形和三角形面积公式秒出答案。",
    "applySteps": [
      "第一步（找 MR = MC 定 Qm 与 Pm）：例：图中水平 MC = $8 与 MR 交于 Qm = 10，沿 Q = 10 向上顶到需求线 D 读出垄断售价 Pm = $18。",
      "第二步（读 ATC(Qm) 算经济利润矩形）：在 Qm = 10 处读出 ATC = $12（切勿错减 MC = $8！），经济利润 = ($18 − $12) × 10 = $60。",
      "第三步（找 D = MC 定 Qc 算 DWL 三角形）：D 与水平 MC = $8 交于 Qc = 20，故 DWL = 0.5 × ($18 − $8) × (20 − 10) = 0.5 × 10 × 10 = $50。"
    ],
    "pitfall": "Never read monopoly price from the MR = MC intersection (always go UP to the Demand curve D!), never confuse ATC with MC when computing profit vs. DWL, and remember a lump-sum tax or subsidy does NOT change an unregulated monopolist's output or price（定价必上顶需求线 D；算利润减 ATC、算 DWL 看 D 与 MC；定额税补绝不改变无管制垄断的产量与价格）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 75,
      "printedPage": 75
    }
  },
  "micro:4.3": {
    "goal": "Verify the three prerequisites for price discrimination, match higher/lower prices to inelastic/elastic customer segments, and calculate output, profit, CS, and DWL under perfect price discrimination（核验价格歧视三要素、判定弹性分组定价高低，并精准计算完全价格歧视下的产量、利润与剩余转化）。",
    "rule": "Price discrimination requires market power, separable WTP/elasticity groups, and no resale (charging higher P to less elastic buyers). Under Perfect Price Discrimination, MR = D: output rises to Qc (where D = MC), CS = 0, DWL = 0, and profit captures the entire total surplus area between D and cost（完全价格歧视下 MR=D，扩产至 D=MC，CS 与 DWL 皆归零，垄断者独吞全部总剩余）。",
    "formulas": [
      {
        "label": "价格歧视三大必要前提 (Three Necessary Conditions)",
        "expr": "① Market Power（向下倾斜 D） ＋ ② Segregable Groups（不同 WTP / 弹性可识别） ＋ ③ No Resale（禁止低买高卖套利）",
        "note": "完全竞争厂商因无任何定价权（一旦高于市价销量归零），绝对不可能实施价格歧视！",
        "latex": [
          "\\text{Price Discrimination} \\Longleftrightarrow \\text{1. Market Power} + \\text{2. Group Separation by } |E_d| + \\text{3. No Resale}"
        ]
      },
      {
        "label": "完全价格歧视 vs. 单一定价垄断五大指标全对比",
        "expr": "MR_ppd = D ｜ Q_ppd = Qc > Qm ｜ CS_ppd = 0 < CS_m ｜ DWL_ppd = 0 < DWL_m ｜ Profit_ppd > Profit_m",
        "note": "注意题目问“最后一单位售出产品的价格（Price of the last unit sold）”时，在完全价格歧视下等于【D 与 MC 交点处的价格 Pc】（而前序各单位价格沿着需求线 D 逐级更高）！",
        "latex": [
          "MR_{\\text{PPD}} = D, \\qquad Q_{\\text{PPD}} = Q_c > Q_m, \\qquad CS_{\\text{PPD}} = 0, \\qquad DWL_{\\text{PPD}} = 0, \\qquad \\text{Profit}_{\\text{PPD}} > \\text{Profit}_m"
        ]
      },
      {
        "label": "完全价格歧视下的总收益与经济利润面积公式 (PPD TR & Profit Area)",
        "expr": "TR_ppd = 需求线 D 下方从 0 到 Qc 的梯形总面积 ｜ 当 MC = ATC = c 水平时：Profit_ppd = 0.5 × (P_max − c) × Qc",
        "note": "相比单一定价垄断，完全价格歧视增加的利润 = 原来的消费者剩余 CS_m + 原来的死重损失 DWL_m（两块一网打尽）！",
        "latex": [
          "\\text{When } MC = ATC = c: \\quad \\text{Profit}_{\\text{PPD}} = \\frac{1}{2}(P_{\\max} - c)Q_c = \\text{Profit}_m + CS_m + DWL_m"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么完全价格歧视会让 MR 曲线跳上去与需求曲线 D 合二为一？",
        "detail": "回忆 Topic 4.1：单一定价垄断之所以 MR < P，唯一原因是为了卖第 4 件（$38）不得不给前 3 件也退差价降到 $38（价格效应为负）。而在完全价格歧视下，第 1 位顾客照收 $50、第 2 位照收 $46、第 3 位照收 $42、第 4 位收 $38——前 3 件一分钱都不用降！价格效应彻底消失，卖第 4 件增加的总收益就等于第 4 件自身的售价 $38，故【MR = D】！"
      },
      {
        "title": "为什么完全价格歧视既“榨干消费者（CS = 0）”又“实现配置效率（DWL = 0）”？",
        "detail": "配置效率（Allocative efficiency）只看“所有边际评价 WTP ≥ 边际成本 MC 的产品是否都被生产出来了”，不看剩余归谁所有！因为 MR = D，厂商按 MR = MC 决策等价于一路生产到 D = MC（Qc），社会上每一个评价高于成本的潜在需求都得到了满足，无一笔互利交易漏失（DWL = 0），只是原本属于买家的 CS 100% 转移进了卖家的 PS / Profit 口袋。"
      },
      {
        "title": "现实中的三级（分组）价格歧视微观机理",
        "detail": "电影院学生票、航空早鸟票、软件教育版：厂商虽做不到一人一价的完全价格歧视，但通过年龄/身份/购票时间筛选出价格敏感型（Elastic）顾客给予低价以扩大增量销量（只要 P_low > MC 就净赚增量利润），同时维持对价格不敏感型（Inelastic）高意愿顾客的高价以保住厚利。"
      }
    ],
    "diagram": {
      "type": "perfect-price-discrim",
      "title": "完全（一级）价格歧视垄断图：MR = D、零消费者剩余与最大利润三角形",
      "axes": "横轴：Quantity (Q)；纵轴：Price and Cost ($)",
      "steps": [
        "1. 标记双线合一（D = MR_PPD）：原本下垂的单一定价虚线 MR 失效，整条需求曲线 D 本身直接兼任完全价格歧视者的边际收益曲线（D = MR）。",
        "2. 锁定扩产后的最优产量 Qc：找到 D (= MR) 与 MC 曲线的交点，向下投射得到完全价格歧视产量 Qc（恰好等于完全竞争与社会最优产量，严格大于原单一定价产量 Qm）。",
        "3. 识别整块利润面积并确认 CS = 0、DWL = 0：当 MC = ATC 水平时，需求线 D 以下、成本线以上从 0 到 Qc 的【整个大三角形】全部涂为 Economic Profit（吞并了原单一定价下的顶角 CS、中间原利润长方形与右侧 DWL 三块区域）！"
      ],
      "caption": "必背结论：完全价格歧视与完全竞争在【总产量 Qc】和【零死重损失 DWL = 0】上完全相同，但在【CS 归属（0 vs. 最大）】上截然相反！"
    },
    "apply": "解完全价格歧视对比或计算题时，先把单一定价下的三块拼图（顶角 CS + 中间单一定价 Profit + 右角 DWL）算出来：一旦切换为完全价格歧视，直接把这三块拼图的金额全部加进厂商利润，同时把 CS 和 DWL 设为 0，产量设为 D = MC 交点！",
    "applySteps": [
      "第一步（算单一定价基准）：例：线性需求 P = 30 − 2Q（故单一定价 MR = 30 − 4Q），水平 MC = ATC = $10。单一定价下 30 − 4Q = 10 ⇒ Qm = 5，Pm = $20，单一定价利润 = ($20 − $10) × 5 = $50（另有 CS = $25，DWL = $25）。",
      "第二步（切到完全价格歧视 MR = D）：令 D = MC，即 30 − 2Q = 10 ⇒ 产量翻倍扩至 Q_ppd = 10（最后一单位售价 $10）。",
      "第三步（算完全价格歧视新总利润）：需求线 D 与水平成本线 $10 围成的大直角三角形面积 = 0.5 × ($30 − $10) × 10 = $100（恰好等于原利润 $50 + 原 CS $25 + 原 DWL $25），利润从 $50 翻倍至 $100！"
    ],
    "pitfall": "Perfect price discrimination INCREASES output to the socially optimal D = MC level and REDUCES deadweight loss to ZERO (do not say it restricts output or increases DWL!), and in group price discrimination the HIGHER price always goes to the MORE INELASTIC group（完全价格歧视扩产至社会最优并彻底消除 DWL；分组歧视中永远是对缺乏弹性的群体收更高价）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 84,
      "printedPage": 84
    }
  },
  "micro:4.4": {
    "goal": "Contrast monopolistic competition with perfect competition and monopoly, draw the exact long-run D–ATC tangency aligned vertically with MR = MC, and calculate excess capacity in output units（横向对比三大市场结构，精准掌握长期相切竖直对齐几何法则并按产量单位计算过剩产能）。",
    "rule": "In long-run monopolistic competition, free entry/exit shifts firm D until D is tangent to ATC directly above MR = MC: thus MR = MC, P = ATC (zero economic profit), P > MC (allocatively inefficient), and Q_mc < Q_minATC (productively inefficient with Excess Capacity = Q_minATC − Q_mc)（长期自由进出使 D 相切于 ATC 下降段，零经济利润但双效率皆失）。",
    "formulas": [
      {
        "label": "垄断竞争长期均衡三大核心关系式 (LR Equilibrium Trio)",
        "expr": "① MR = MC（利润最大化） ｜ ② P = ATC（零经济利润 / 正常利润） ｜ ③ P > MC 且 ATC > min ATC（双无效率）",
        "note": "对比完全竞争长期均衡（P = MR = MC = min ATC）：两者共同点是【MR = MC 且 P = ATC（零经济利润）】；核心差异是垄断竞争【P > MR = MC 且 P > min ATC】！",
        "latex": [
          "1.\\; MR = MC \\;(\\text{Max Profit}), \\qquad 2.\\; P = ATC \\;(\\text{Profit} = 0), \\qquad 3.\\; P > MC \\;\\&\\; ATC > \\min ATC"
        ]
      },
      {
        "label": "过剩产能定量计算公式 (Excess Capacity Formula)",
        "expr": "Excess Capacity = Q_(at minimum ATC) − Q_(profit-maximizing MR=MC)  （单位：Units of Output）",
        "note": "例：长期均衡产 120 件（ATC = $18），而最低 ATC（$15）对应的产量为 160 件，则过剩产能 = 160 − 120 = 40 件（切忌算成 $18 − $15 = $3）！",
        "latex": [
          "\\text{Excess Capacity} = Q_{\\min ATC} - Q_{MR=MC} > 0"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "从短期超额盈利到长期相切归零的动态传导链",
        "detail": "短期：某网红奶茶店 P > ATC 赚取正经济利润 → 长期：因进入壁垒极低，周边涌现大量新品牌茶饮店（相近替代品 N ↑） → 该老店客流被分流，个体需求曲线【D 与 MR 向左下方移动】且变得【更平坦/更富有弹性】 → 一直左移到 D 仅在 Q_mc 一点与 ATC 擦肩相切（其余所有产量处 D 均低于 ATC） → P = ATC，经济利润归零，进入停止。（反之若短期亏损，部分同行关店退出 → 留存老店客流回升，D 与 MR 右移回相切态）。"
      },
      {
        "title": "广告宣传（Advertising）在垄断竞争中的双重经济学目标",
        "detail": "垄断竞争厂商投广告并非为了降平均成本，而是为了强力塑造品牌差异化与顾客忠诚度：① 把本厂需求曲线 D【向右移动】（抢占更高市场份额）；② 让本厂需求曲线变得【更陡峭 / 更缺乏价格弹性（Less price elastic）】，从而在提价时留住死忠顾客、扩大加成空间。"
      },
      {
        "title": "为什么消费者有时仍能从“不具双效率”的垄断竞争中受益？",
        "detail": "虽然垄断竞争相比完全竞争价格略高（P > min ATC）且有未充分利用的过剩产能，但社会借此获得了丰富的【产品多样性（Product variety / diversity）】——消费者不必人人穿同款制服、吃同一种标准餐，多样化选择本身提升了消费者效用。"
      }
    ],
    "diagram": {
      "type": "monopolistic-comp-tangency",
      "title": "垄断竞争厂商长期相切均衡与过剩产能（Excess Capacity）几何精析图",
      "axes": "横轴：Quantity (Q)；纵轴：Price, Cost, and Revenue ($)",
      "steps": [
        "1. 先画 D、MR 与 MC 锁死竖线 Q_mc：画出较平缓向下倾斜的 D 与两倍斜率 MR，找 MR = MC 交点，先用铅笔虚线画出竖直基准线 Q_mc，向上在 D 上标定切点（Q_mc, P_mc）。",
        "2. 再贴着切点画 U 型 ATC（先定切点再画碗！）：让 U 型 ATC 曲线在（Q_mc, P_mc）处与直线 D 精准相切，然后继续向右下方延伸到更右侧的 Q_minATC 处才触达谷底（此时 MC 穿过该最低点 min ATC），随后再向上翘起！",
        "3. 标注过剩产能与死重损失：横轴上从 Q_mc 到 Q_minATC 的水平跨度即为 Excess Capacity；D 与 MC 之间从 Q_mc 到 D=MC 交点的三角区即为 DWL。"
      ],
      "caption": "作图秘籍：在 FRQ 中永远【先定 (Q_mc, P_mc) 切点，再顺势画 ATC 碗底在切点右侧】，100% 保证竖直对齐不扣分！"
    },
    "apply": "做垄断竞争与完全竞争的比较选择题时，默念“同在零利润（P=ATC, MR=MC），异在斜需求（P>MC, 切左坡有余能）”十二字真言，一秒筛除所有混淆项。",
    "applySteps": [
      "第一步（辨明短期还是长期）：看题干说 in the short run（可盈、可亏、可保本）还是 in long-run equilibrium（必有 P = ATC，零经济利润 / Normal profit）。",
      "第二步（核对不等式链条）：长期均衡下在 Q_mc 处严格满足：P = ATC > min ATC，且 P > MR = MC（绝不能选 P = MC 或 P = min ATC）。",
      "第三步（算过剩产能看产量差）：用最低平均成本对应的产量 Q_minATC 减去实际均衡产量 Q_mc，得出以产品件数计量的 Excess Capacity。"
    ],
    "pitfall": "In long-run monopolistic competition, P = ATC does NOT mean P = minimum ATC! Because D slopes downward, tangency MUST occur to the LEFT of minimum ATC (creating excess capacity Q_minATC − Q_mc in units of output) and P > MC（P = ATC 绝不等于 P = min ATC！斜需求线必切于 ATC 最低点左侧，产生以产量单位计的过剩产能且 P > MC）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 85,
      "printedPage": 85
    }
  },
  "micro:4.5": {
    "goal": "Solve any 2×2 payoff matrix using the underline best-response method to find dominant strategies and Nash equilibria, explain cartel cheating dynamics, and compute strategy-altering incentives（用最优反应下划线法秒解一切 2×2 支付矩阵，阐明卡特尔违约机制并计算改变占优策略所需的最小奖惩激励）。",
    "rule": "Underline Row Player's higher 1st payoff in each column and Column Player's higher 2nd payoff in each row: a player has a Dominant Strategy iff both underlines fall on the same action; any cell with BOTH payoffs underlined is a Nash Equilibrium（同行动双划线即为占优策略；同格子双划线即为纳什均衡）。",
    "formulas": [
      {
        "label": "最优反应“双下划线法”三步口诀 (Underline Method for 2×2 Games)",
        "expr": "① 锁左列上下比第1数划线 + 锁右列上下比第1数划线 ｜ ② 锁上行左右比第2数划线 + 锁下行左右比第2数划线 ｜ ③ 同一格两个数都有下划线 ⇔ Nash Equilibrium",
        "note": "若行玩家的两次划线都在同一行（如都在 Low 行），则 Low 就是行玩家的占优策略；若一次在上行、一次在下行，则行玩家【无占优策略（No dominant strategy）】！",
        "latex": [
          "\\text{1. Fix Col } B \\rightarrow \\text{Best } A, \\quad \\text{2. Fix Row } A \\rightarrow \\text{Best } B, \\quad \\text{3. Both Underlined} \\Longleftrightarrow \\text{Nash Equilibrium}"
        ]
      },
      {
        "label": "卡特尔单方违约（Cheating）的短期损益方向",
        "expr": "单家厂商秘密违约（降价/扩产）⇒ 违约者自身利润 ↑ ，守约对手利润 ↓↓ ，整个行业总利润 ↓（偏离联合垄断最大总利润）",
        "note": "虽然非合作寡头均衡（如双低价）不如成功卡特尔暴利，但其均衡价格通常仍高于完全竞争价格、产量仍低于完全竞争产量（P > MC，存在无效率）。",
        "latex": [
          "\\text{Unilateral Cheating on Cartel} \\;\\Longrightarrow\\; \\pi_{\\text{cheater}}\\uparrow,\\quad \\pi_{\\text{rival}}\\downdownarrows,\\quad \\pi_{\\text{industry}}\\downarrow"
        ]
      },
      {
        "label": "改变占优策略所需的最小奖惩激励公式 (CED LO PRD-3.C.c)",
        "expr": "若在两种对手情形下原策略优势差分别为 Δ₁ 和 Δ₂：彻底逆转占优策略需补贴/罚款 > max(Δ₁, Δ₂)；打破原占优策略只需 > min(Δ₁, Δ₂)",
        "note": "例：矩阵中 A 选 Low 比选 High 在 B=High 时多赚 $10−$7 = $3，在 B=Low 时多赚 $4−$2 = $2；若对选 Low 罚款超过 $3（如罚 $4），High 就反转成为 A 的新占优策略！",
        "latex": [
          "\\text{Reverse Dominant Strategy:} \\quad \\text{Incentive} > \\max(\\Delta_1, \\Delta_2); \\qquad \\text{Break Dominance:} \\quad > \\min(\\Delta_1, \\Delta_2)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "经典囚徒困境定价矩阵全拆解：High (7, 7) vs. Low (4, 4)",
        "detail": "设双寡头 Firm A 与 Firm B 选择 High 或 Low 价格：同选 High 得 (7, 7)；A 选 High、B 选 Low 得 (2, 10)；A 选 Low、B 选 High 得 (10, 2)；同选 Low 得 (4, 4)。① 看 A：若 B 选 High，A 选 Low 得 10 > 7；若 B 选 Low，A 选 Low 得 4 > 2 → A 占优策略是 Low！② 看 B：对称同理（10 > 7 且 4 > 2） → B 占优策略也是 Low！③ 结局：无强制协议下双方必落入【(Low, Low) = (4, 4)】的纳什均衡，双双比合作解 (7, 7) 少赚 3，正是卡特尔极易崩盘的博弈论根源。"
      },
      {
        "title": "非对称博弈：当仅有一方拥有占优策略时如何推演？",
        "detail": "假设 Alpha 无论 Beta 怎么选，选 Upgrade 都赚更多（Alpha 有占优策略 Upgrade）；而 Beta 在 Alpha 选 Upgrade 时选 Upgrade 更赚，在 Alpha 选 Maintain 时选 Maintain 更赚（Beta 无占优策略）。在完全信息下，Beta 深知理性的 Alpha 一定会选其占优策略 Upgrade，于是 Beta 顺势选出针对 Upgrade 的最优反应 Upgrade，博弈稳稳停在唯一的纳什均衡 (Upgrade, Upgrade)！"
      },
      {
        "title": "为什么寡头市场是唯一高度依赖博弈论的市场结构？",
        "detail": "完全竞争与垄断竞争厂商太多太小，单家动作如沧海一粟不会引发特定对手针对性报复；完全垄断没有现存对手；唯独寡头市场只有寥寥数家巨头，一家降价促销立刻抢走对手显著份额并招致反击（Mutual interdependence），故必须借助博弈论分析战略互动。"
      }
    ],
    "diagram": {
      "type": "game-theory-payoff",
      "title": "2×2 寡头博弈支付矩阵（Payoff Matrix）与双下划线求纳什均衡示范图",
      "axes": "行（Rows）：左侧玩家 Firm A 的策略（High / Low）；列（Columns）：上方玩家 Firm B 的策略（High / Low）；格内格式：(Payoff_A, Payoff_B)",
      "steps": [
        "1. 竖看两列划第 1 个数（求 Firm A 最优反应）：先盖住右列只看 B=High 列，对比 A 的 7 与 10，给 10 划下划线；再盖住左列只看 B=Low 列，对比 A 的 2 与 4，给 4 划下划线（两次都在 Low 行 ⇒ A 的占优策略为 Low）。",
        "2. 横看两行划第 2 个数（求 Firm B 最优反应）：先盖住下行只看 A=High 行，对比 B 的 7 与 10，给 10 划下划线；再盖住上行只看 A=Low 行，对比 B 的 2 与 4，给 4 划下划线（两次都在 Low 列 ⇒ B 的占优策略为 Low）。",
        "3. 圈出双划线单元格定纳什均衡：检查四个格子，唯有右下角（Low, Low）格内的（4, 4）两个数字同时带有下划线，故（Low, Low）为唯一纯策略纳什均衡（对比左上角无划线的合作解 (7, 7) 构成囚徒困境）。"
      ],
      "caption": "考场保命习惯：拿到任何矩阵题，花 10 秒钟用铅笔按“竖比一、横比二”划完 4 条下划线，占优策略与纳什均衡准确率 100%！"
    },
    "apply": "无论题目问占优策略、纳什均衡、勾结利润还是改变策略的补贴额，一律先在矩阵上严格做完“竖比第 1 数、横比第 2 数”的四条下划线标注，所有结论直接从下划线位置读出，零心算失误！",
    "applySteps": [
      "第一步（确认收益顺序并划行玩家线）：确认第 1 个数归行玩家 A → 在左列上下比第 1 数划大者，在右列上下比第 1 数划大者；若两线同行则有占优策略，异行则无占优策略。",
      "第二步（划列玩家线）：确认第 2 个数归列玩家 B → 在上行左右比第 2 数划大者，在下行左右比第 2 数划大者；若两线同列则有占优策略，异列则无占优策略。",
      "第三步（读双划线格与检验激励）：两个数字全被划线的格子就是 Nash Equilibrium（可能 1 个、2 个或 0 个）；若要让行玩家放弃原占优策略改选另一行，补贴额必须大于两列中两行第 1 数差值的较大者！"
    ],
    "pitfall": "Always check row player payoffs VERTICALLY (comparing 1st numbers within each column) and column player payoffs HORIZONTALLY (comparing 2nd numbers within each row); never assume the joint-profit-maximizing cell is a Nash equilibrium, and remember a Nash equilibrium can still exist when one or both players lack a dominant strategy（行玩家竖着比第1数，列玩家横着比第2数；总利润最大的合作格往往不是纳什均衡；没有占优策略时照样可能存在纳什均衡）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 90,
      "printedPage": 90
    }
  },
  "micro:5.1": {
    "goal": "Calculate MRP and MFC from production schedules and determine a firm's profit-maximizing input employment level（根据产量与价格数据计算 MRP 与 MFC，确定厂商利润最大化的要素雇佣量）。",
    "rule": "Factor demand equals the downward-sloping Marginal Revenue Product curve (MRP = ΔTR / ΔL = MP × MR), and a profit-maximizing firm hires additional factor units as long as MRP ≥ MFC up to MRP = MFC（厂商要素需求曲线即向下倾斜的 MRP 曲线，只要 MRP ≥ MFC 就继续雇佣直至 MRP = MFC）。",
    "formulas": [
      {
        "label": "边际收益产品通用公式 (Marginal Revenue Product)",
        "expr": "MRP = ΔTR / ΔL = MP × MR",
        "note": "衡量多雇佣 1 单位要素带来的总收益变化；当产品市场完全竞争（P = MR）时，MRP = VMPL = MPL × P。",
        "latex": [
          "MRP_L = \\frac{\\Delta TR}{\\Delta L} = MP_L \\times MR \\qquad (\\text{Competitive Output: } MRP_L = VMP_L = MP_L \\times P)"
        ]
      },
      {
        "label": "边际要素/资源成本公式 (Marginal Factor / Resource Cost)",
        "expr": "MFC (or MRC) = ΔTC_factor / ΔL",
        "note": "衡量多雇佣 1 单位要素增加的要素支出；若厂商是工资接受者（Wage taker），每多招 1 人只多付工资 W，故 MFC = W。",
        "latex": [
          "MFC_L = MRC_L = \\frac{\\Delta TC_L}{\\Delta L} \\qquad (\\text{Wage Taker: } MFC_L = W)"
        ]
      },
      {
        "label": "要素市场利润最大化雇佣条件 (Optimal Input Hiring Rule)",
        "expr": "Hire while MRP ≥ MFC  ⇒  Equilibrium at MRP = MFC",
        "note": "与产品市场 MR = MC 完全等价：因 MC = MFC / MP，故 MRP = MFC（即 MP × MR = MFC）变形后正是 MR = MFC / MP = MC。",
        "latex": [
          "\\text{Hire while } MRP_L \\ge MFC_L \\;\\Longrightarrow\\; \\text{Optimal } L^* \\text{ at } MRP_L = MFC_L"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "派生需求传导链：Product Demand ↑ → P ↑ → MRP ↑ → Labor Demand ↑",
        "detail": "消费者对终端产品需求上升会推高产品均衡价格 P（及边际收益 MR）；由于 MRP = MP × MR，每一名工人在原产量下创造的收益增加，导致厂商在任意工资水平下都愿意雇佣更多工人。"
      },
      {
        "title": "为什么劳动需求曲线（MRP）向右下方倾斜？",
        "detail": "短期内资本等要素固定，随着劳动雇佣量 L 增加，边际收益递减规律（Diminishing Marginal Returns）使边际产量 MP 下降；若厂商在产品市场还有垄断力，扩产还会使 MR 进一步下降，双重作用令 MRP 随 L 增加而递减。"
      },
      {
        "title": "为什么市场劳动供给曲线向右上方倾斜？",
        "detail": "工资率 W 是闲暇（Leisure）的机会成本。当某个行业或市场工资上升时，闲暇的机会成本提高，不仅促使现有工人愿意工作更长工时，还吸引其他行业或非劳动力人口进入该行业，使劳动供给量与工资呈正向关系。"
      }
    ],
    "diagram": {
      "type": "derived-mrp-demand",
      "title": "厂商边际收益产品曲线与劳动需求推导图 (Derived Demand & Firm's MRP Curve)",
      "axes": "横轴：Quantity of Labor (L，雇佣工人数) ｜ 纵轴：Wage Rate / MRP (W & $，工资率与边际收益产品)",
      "steps": [
        "1. 识别向下倾斜的 d_L = MRP 曲线：受短期边际产量递减（Diminishing MP）影响，曲线在越过初期递增段后持续向右下倾斜，构成厂商的短期劳动需求曲线。",
        "2. 对照边际要素成本线（MFC）：给定市场工资率 W（完全竞争要素市场下为水平线 MFC = W），逐单位比较每名工人的 MRP 与 W。",
        "3. 锁定最优雇佣量 L*：在 MRP 曲线与 MFC 线相交处（或离散表格中最后一个满足 MRP ≥ MFC 的整数工人）向下读出利润最大化雇佣人数 L*。"
      ],
      "caption": "核心直觉：产品市场看 MR 与 MC（决定产多少 Q*），要素市场看 MRP 与 MFC（决定招多少人 L*），两者是同一枚利润最大化硬币的两面。"
    },
    "apply": "遇到产量表求最优雇佣人数的题目：先由相邻总产量之差算出每名工人的 MP，再乘以产品价格 P（或用 ΔTR/ΔL）得到 MRP，最后逐行对比工资 W，选出最后一个满足 MRP ≥ W 的工人编号。",
    "applySteps": [
      "第一步（算边际产量 MP）：切勿直接用总产量 TP 乘价格！必须先做差分求每名新增工人的边际贡献 MP = ΔTP / ΔL。",
      "第二步（算边际收益产品 MRP）：若题干说明产品市场完全竞争，用 MRP = MP × P；若产品价格随销量下降，先算每行 TR = TP × P，再用 MRP = ΔTR / ΔL。",
      "第三步（比工资定人数）：例：P = $8，日薪 W = $80；第 3、4、5 名工人的 MP 分别为 14、11、8，则 MRP 分别为 $112、$88、$64。第 4 人 MRP ($88) ≥ $80 应招，第 5 人 MRP ($64) < $80 不招，最优雇佣 4 人。"
    ],
    "pitfall": "Never multiply Total Product by price or stop hiring where MP peaks; always compute incremental MRP = ΔTR / ΔL and continue hiring every worker whose MRP is greater than or equal to MFC（切勿拿总产量乘价格或在 MP 最高点停招，必须算增量 MRP 并雇佣所有满足 MRP ≥ MFC 的工人）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 97,
      "printedPage": 97
    }
  },
  "micro:5.2": {
    "goal": "Identify the determinants of factor demand and factor supply and predict how single or simultaneous shifts affect equilibrium wage and employment（识别要素供求决定因素，推演单一或双向移动对均衡工资和就业量的影响）。",
    "rule": "Labor demand (MRP) shifts when output price, worker productivity, or related input prices change; labor supply shifts when worker population, licensing, alternative job wages, working conditions, or leisure preferences change（产品价格、生产率、相关要素价格移动劳动需求；人口移民、准入门槛、替代职业工资、工作条件与闲暇偏好移动劳动供给）。",
    "formulas": [
      {
        "label": "劳动需求曲线移动判别式 (Labor Demand Shift Mechanism)",
        "expr": "DL = MRP = MPL × MR (or MPL × P)  ⇒  P ↑ or MPL ↑ → DL shifts right",
        "note": "凡是提高产品售价 P、技术进步提升 MPL、互补资本降价或替代资本涨价（替代效应主导），均使 DL 右移 → We ↑, Le ↑。",
        "latex": [
          "D_L = MRP_L = MP_L \\times MR: \\quad P\\uparrow \\text{ or } MP_L\\uparrow \\;\\Longrightarrow\\; D_L \\text{ shifts Right}"
        ]
      },
      {
        "label": "劳动供给曲线移动判别式 (Labor Supply Shift Mechanism)",
        "expr": "Immigration ↑ / Licensing ↓ / Leisure Preference ↓ / Alt. Wage ↓ → SL shifts right",
        "note": "SL 右移导致市场均衡工资下降、均衡就业量增加（We ↓, Le ↑）；反之 SL 左移导致 We ↑, Le ↓。",
        "latex": [
          "\\text{Immigration}\\uparrow,\\; \\text{Barriers}\\downarrow,\\; W_{\\text{alt}}\\downarrow \\;\\Longrightarrow\\; S_L \\text{ shifts Right } (W_e\\downarrow,\\; L_e\\uparrow)"
        ]
      },
      {
        "label": "供求同时移动的合成法则 (Simultaneous Factor Market Shifts)",
        "expr": "DL ↑ + SL ↑ ⇒ Le definitely ↑, We indeterminate ｜ DL ↑ + SL ↓ ⇒ We definitely ↑, Le indeterminate",
        "note": "与产品市场供求双移法则完全一致：分别写出每次移动对 W 和 L 的方向，同向叠加为确定变化，反向抵消为不确定（Indeterminate）。",
        "latex": [
          "D_L\\uparrow + S_L\\uparrow \\Longrightarrow L_e\\uparrow,\\; W_e\\text{ ?} \\qquad D_L\\uparrow + S_L\\downarrow \\Longrightarrow W_e\\uparrow,\\; L_e\\text{ ?}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "贸易与产品冲击如何传导至本国要素市场",
        "detail": "例如外国廉价钢铁大量进口 → 本国钢铁产品需求与价格 P 下降 → 本国钢铁工人 MRP = MP × P 下降 → 本国钢铁工人需求曲线 DL 左移 → 钢铁行业均衡工资 We 与就业人数 Le 双双下降。"
      },
      {
        "title": "技术进步与人力资本对熟练/非熟练工人工资差距的拉大",
        "detail": "偏向技能型技术进步（Skill-biased technology）一方面提升高技能程序员的边际生产率（DL_skilled 右移 → W_skilled ↑），另一方面作为自动化替代要素取代低技能流水线工人（DL_unskilled 左移 → W_unskilled ↓），从而扩大技能工资溢价。"
      },
      {
        "title": "跨职业套利与长期工资收敛机制",
        "detail": "若会计师与经济学家技能相近但当前会计师工资显著更高：劳动者长期内会离开经济学转向会计行业 → 经济学家劳动供给左移（SL_econ ←，工资回升），同时会计师劳动供给右移（SL_acct →，工资回落），直至经非货币工作条件调整后的报酬趋于平衡。"
      }
    ],
    "diagram": {
      "type": "derived-mrp-demand",
      "title": "要素市场供求曲线移动与均衡工资调整图 (Shifts in Factor Demand & Supply)",
      "axes": "横轴：Quantity of Labor (L，市场就业人数) ｜ 纵轴：Wage Rate (W，市场工资率)",
      "steps": [
        "1. 先辨点移还是线移：审题看诱因是不是“该工种自身工资 W 变化”。若是 W 变化，只沿原曲线找 Qd 与 Qs；若是外部非工资因素，进入下一步。",
        "2. 判定移动哪条曲线：影响雇主用人收益（产品价格 P、技术/生产率 MP、机器价格）画 DL（= MRP）平移；影响打工人入行意愿与人数（移民、执照、闲暇、别处薪水）画 SL 平移。",
        "3. 对照新旧交点读结果：从旧交点 E1(L1, W1) 追踪到新交点 E2(L2, W2)，读出均衡工资率 W 与均衡雇佣量 L 的升降方向。"
      ],
      "caption": "高频口诀：雇主算账看 MRP（动 DL），工人择业看机会成本与门槛（动 SL）。"
    },
    "apply": "做要素供求变动题遵循“三问法”：① 是不是本市场工资自身变动？（是则点移）；② 该事件直接改变的是厂商雇人的收益（动 DL）还是工人求职的意愿/人数（动 SL）？③ 向左还是向右移？画十字草图即可秒判 We 和 Le。",
    "applySteps": [
      "第一步（定市场）：看清题干问的是【哪个工种的劳动市场】（例如问“手游程序员市场”，那云安全行业涨薪就是外部替代职业冲击）。",
      "第二步（判曲线与方向）：替代行业涨薪吸引人才外流 → 本市场劳动供给减少（SL 左移）；互补设备降价提升工人产出 → 本市场劳动需求增加（DL 右移）。",
      "第三步（读均衡）：例：手游程序员市场 SL 左移而 DL 不变，新交点位于左上角 ⇒ 均衡工资 We 上升，均衡就业量 Le 减少。"
    ],
    "pitfall": "A change in the good's price shifts labor demand (MRP) without altering physical Marginal Product at a given L, whereas a change in the wage rate causes only a movement along the existing labor demand and supply curves（产品价格变动移动 MRP 而不改变既定人数下的物理 MP；工资本身变动只引起沿曲线移动而不平移曲线）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 100,
      "printedPage": 100
    }
  },
  "micro:5.3": {
    "goal": "Analyze side-by-side competitive labor market graphs and determine cost-minimizing and profit-maximizing multi-input combinations（掌握完全竞争劳动市场并列图传导，熟练运用多要素成本最小化与利润最大化法则）。",
    "rule": "A wage-taking firm faces horizontal SL = MFC = We and hires up to MRPL = We; with labor and capital, cost minimization requires MPL / PL = MPK / PK, while profit maximization requires MRPL / PL = MRPK / PK = 1（工资接受型厂商面临水平 SL = MFC = We，按 MRPL = We 雇人；多要素成本最小化需 MPL/PL = MPK/PK，利润最大化需 MRPL/PL = MRPK/PK = 1）。",
    "formulas": [
      {
        "label": "单个工资接受型厂商雇佣均衡 (Competitive Factor Firm Equilibrium)",
        "expr": "SL_firm = MFC = MRC = We   and   Hire Lf where MRPL = We",
        "note": "若当前 MRPL > We，应增雇工人（MPL 因递减规律下降直至 MRPL = We）；若当前 MRPL < We，应裁减工人（MPL 回升直至 MRPL = We）。",
        "latex": [
          "S_{L,\\text{firm}} = MFC = MRC = W_e, \\qquad \\text{Hire } L_f^* \\text{ where } MRP_L = W_e"
        ]
      },
      {
        "label": "多要素成本最小化法则 (Least-Cost Combination Rule)",
        "expr": "MPL / PL = MPK / PK",
        "note": "若 MPL / PL > MPK / PK，说明花 1 美元雇工人产出的产品多于租机器，维持原产量应【多用劳动 L、少用资本 K】，使 MPL ↓ 且 MPK ↑ 直至相等。",
        "latex": [
          "\\text{Least-Cost Input Rule:} \\quad \\frac{MP_L}{P_L} = \\frac{MP_K}{P_K}"
        ]
      },
      {
        "label": "多要素利润最大化法则 (Multi-Input Profit-Maximizing Rule)",
        "expr": "MRPL / PL = MRPK / PK = 1   (i.e., MRPL = PL and MRPK = PK)",
        "note": "注意：满足利润最大化（比值全等于 1）必然满足成本最小化；但若 MPL/PL = MPK/PK 而 MRPL/PL = 2 ≠ 1，说明虽成本最小但总产量偏低，应同时扩招 L 和 K！",
        "latex": [
          "\\text{Multi-Input Profit Maximization:} \\quad \\frac{MRP_L}{P_L} = \\frac{MRP_K}{P_K} = 1"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "并列图传导：市场供求变动 vs. 单一厂商技术突破",
        "detail": "① 若全行业产品涨价或移民涌入：左图市场 DL 或 SL 移动 → 市场均衡工资 We 改变 → 右图单个厂商的水平线 MFC = We 上下平移，改变雇佣量 Lf；② 若【仅某一家小厂商】独享新技术提升了本厂 MPL：因体量太小不影响左图市场 We，右图水平线 We 不动，仅该厂 MRP 右移，按原工资 We 雇佣更多工人。"
      },
      {
        "title": "同工同酬背后的边际定价逻辑",
        "detail": "在技能同质的完全竞争劳动市场中，尽管第 1 名工人的边际产量高于最后一名工人，但所有工人都具有完全替代性（任何人都可以充当“最后一名工人”），因此每名工人拿到的工资均等于【最后一名被雇佣工人的 MRP（即市场工资 We）】。"
      },
      {
        "title": "边际收益递减如何让 MPL/PL 与 MPK/PK 自动收敛？",
        "detail": "当 MPL / PL > MPK / PK 时，厂商增加劳动 L、减少资本 K：随着 L 增加，劳动边际产量 MPL 递减；随着 K 减少，留存机器的边际产量 MPK 递增。一降一升使左端比值减小、右端比值增大，最终精准收敛于 MPL / PL = MPK / PK。"
      }
    ],
    "diagram": {
      "type": "comp-labor-side-by-side",
      "title": "完全竞争劳动市场与单个厂商并列均衡图 (Side-by-Side Competitive Labor Market & Firm)",
      "axes": "左图（Market）：横轴市场劳动量 L_M，纵轴工资 W ｜ 右图（Firm）：横轴厂商雇佣量 L_F，纵轴工资与 MRP",
      "steps": [
        "1. 左图定市场工资 WM：画出向右下倾斜的市场劳动需求 DL 与向右上倾斜的市场劳动供给 SL，交点决定市场均衡工资 WM 与市场总就业量 LM。",
        "2. 水平虚线引至右图：将左图的 WM 水平延伸至右图，画出单个厂商面临的水平劳动供给线 SL_firm = MFC = MRC = WM。",
        "3. 右图交点定厂商雇佣量 LF：画出向右下倾斜的厂商边际收益产品线 MRP，其与水平线 MFC = WM 的交点向下对应单个厂商的最优雇佣人数 LF。"
      ],
      "caption": "作图铁律：产品市场完全竞争并列图是“左定价格 Pe → 右画水平 d = MR = Pe”；要素市场完全竞争并列图是“左定工资 We → 右画水平 s = MFC = We”！"
    },
    "apply": "遇到劳动与资本组合题，第一步先算两个性价比分数：劳动性价比 = MPL ÷ PL，资本性价比 = MPK ÷ PK。谁的分数大就多用谁、少用另一个；若两分数相等，再乘以产品价格 P 看 MRPL 是否等于 PL 来判断是否已达利润最大化。",
    "applySteps": [
      "第一步（算每美元产出）：分别计算 MPL / PL 与 MPK / PK（绝不要漏除要素价格 PL 和 PK！）。",
      "第二步（比大小定增减）：若 MPL / PL > MPK / PK ⇒ 增加 Labor、减少 Capital；若 MPL / PL < MPK / PK ⇒ 减少 Labor、增加 Capital；若相等 ⇒ 维持当前要素比例以实现该产量的成本最小化。",
      "第三步（数值验算）：例：PL = $15, MPL = 60 ⇒ 60/15 = 4 件/美元；PK = $50, MPK = 150 ⇒ 150/50 = 3 件/美元。因 4 > 3，应多雇工人、少租机器。"
    ],
    "pitfall": "A single competitive firm cannot change the market wage or competitive output price when MRP ≠ W—it can only adjust the quantity of workers hired; and cost minimization equalizes MP per dollar (MPL/PL = MPK/PK), not raw MP（竞争性厂商在 MRP ≠ W 时无权改工资或改产品价，只能增减雇佣人数；成本最小化令每美元边际产量相等而非直接令 MPL = MPK）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 103,
      "printedPage": 103
    }
  },
  "micro:5.4": {
    "goal": "Determine profit-maximizing employment and wage in a monopsonistic labor market from tables or graphs and evaluate minimum-wage interventions（从图表精准求解独买市场雇佣量与工资率，并评估最低工资干预效应）。",
    "rule": "Facing an upward-sloping labor supply curve without wage discrimination, MFC = W_new + L_old × ΔW > W; the monopsonist hires Lm where MRP = MFC and pays Wm read directly off the SL curve at Lm, yielding Lm < Lc and Wm < Wc（面对向右上倾斜的 SL，MFC 位于 SL 上方；独买厂商在 MRP = MFC 处定人数 Lm，再向下到 SL 读工资 Wm，导致雇佣量与工资双双低于完全竞争水平）。",
    "formulas": [
      {
        "label": "独买边际要素成本离散与线性公式 (Monopsony MFC Formula)",
        "expr": "MFC = Δ(W × L) / ΔL = W_new + L_old × ΔW  ｜  若 SL: W = a + bL，则 MFC = a + 2bL",
        "note": "线性劳动供给曲线下，MFC 与 SL 纵截距相同（第 1 人无老员工连带加薪），但斜率是 SL 的两倍！",
        "latex": [
          "MFC = \\frac{\\Delta(W \\times L)}{\\Delta L} = W_{\\text{new}} + L_{\\text{old}}\\Delta W \\qquad (S_L:\\; W = a + bL \\Longrightarrow MFC = a + 2bL)"
        ]
      },
      {
        "label": "独买利润最大化两步定位法则 (Two-Step Monopsony Equilibrium)",
        "expr": "Step 1: MRP(Lm) = MFC(Lm) → 定人数 Lm  ｜  Step 2: Wm = SL(Lm) → 向下到 SL 定工资 Wm",
        "note": "此时必有 MFC(Lm) = MRP(Lm) > Wm，中间差额体现了独买雇主对劳动力边际产出的买方市场势力折价。",
        "latex": [
          "\\text{Step 1: } MRP(L_m) = MFC(L_m) \\rightarrow L_m, \\qquad \\text{Step 2: } W_m = S_L(L_m) < MFC(L_m)"
        ]
      },
      {
        "label": "独买与完全竞争基准对比及无谓损失 (Monopsony vs. Competitive Benchmark)",
        "expr": "Lm < Lc ,  Wm < Wc ,  DWL = 0.5 × [MRP(Lm) − Wm] × (Lc − Lm) (线性曲线下)",
        "note": "完全竞争基准点位于劳动供给曲线 SL 与劳动需求曲线 MRP 的交点 (Lc, Wc)。",
        "latex": [
          "L_m < L_c, \\qquad W_m < W_c, \\qquad DWL = \\frac{1}{2}\\left[MRP(L_m) - W_m\\right](L_c - L_m)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "直观镜像记忆法：Monopoly（卖方垄断）vs. Monopsony（买方垄断）",
        "detail": "卖方垄断面对向右下倾斜的 D，想多卖 1 件得给前面所有买家降价 ⇒ MR 在 D 下方 ⇒ 交点定 Qm 后【向上去 D 找最高买价 Pm】；买方垄断面对向右上倾斜的 SL，想多招 1 人得给前面所有老员工加薪 ⇒ MFC 在 SL 上方 ⇒ 交点定 Lm 后【向下去 SL 找最低薪水 Wm】。"
      },
      {
        "title": "为什么独买市场会产生无谓损失（Deadweight Loss）？",
        "detail": "在 Lm 与 Lc 之间的每一名潜在工人，其为社会创造的边际产品价值（MRP）均高于其放弃闲暇或次优工作的机会成本（SL 高度），本应被雇佣以增进社会总剩余；但独买雇主为避免给在职老员工普涨工资而人为压减招聘至 Lm，损失了夹在 MRP 与 SL 之间的社会总剩余三角形。"
      },
      {
        "title": "有效最低工资如何在独买市场实现“涨薪又增岗”？",
        "detail": "若政府将最低工资设为竞争均衡工资 Wc（Wm < Wc < MFC(Lm)）：在雇佣人数未超过 Lc 前，厂商无论招 1 人还是招 Lc 人，都只需按法定标准一律支付 Wc，无需为多招 1 人再额外拉高全员薪资！因此 L ≤ Lc 区间的边际要素成本 MFC 变成高度为 Wc 的水平线，与 MRP 恰好交于 Lc，使就业量从 Lm 跃升至 Lc、无谓损失降为零。"
      }
    ],
    "diagram": {
      "type": "monopsony-market",
      "title": "买方垄断（独买）劳动市场均衡与无谓损失图 (Monopsony Labor Market Equilibrium & DWL)",
      "axes": "横轴：Quantity of Labor (L，雇佣工人数) ｜ 纵轴：Wage Rate / MFC / MRP ($，工资率与边际成本/收益)",
      "steps": [
        "1. 辨认三条核心曲线：向右下倾斜的是 MRP（劳动需求），向右上倾斜且位置较低的是市场劳动供给 SL，同起点但斜率两倍陡峭位于 SL 上方的是 MFC。",
        "2. 交点定雇佣量 Lm、下探 SL 定工资 Wm：先找 MRP 与 MFC 的交点 E_m，向下落垂线锁定雇佣人数 Lm；【顺着该垂线穿过 SL 的交点】向左读出实际支付工资 Wm（切忌从 E_m 直接向左读！）。",
        "3. 对照竞争基准与阴影 DWL：MRP 与 SL 的交点给出完全竞争基准 (Lc, Wc)，可见 Lm < Lc 且 Wm < Wc；Lm 与 Lc 之间夹在 MRP 与 SL 之间的三角形即为无谓损失（DWL）。"
      ],
      "caption": "考场保命口诀：MFC 交 MRP 定人数 Lm，竖直往下踩到 SL 才读工资 Wm！"
    },
    "apply": "做独买图表计算题牢记两套高频动作：① 表格题算第 k 人的 MFC，永远先算每一行的总工资支出 TC_L = L × W，再做相邻行差分 ΔTC_L；② 图形题找工资，找到 MRP = MFC 的横坐标 Lm 后，铅笔竖直向下戳到 SL 曲线再往纵轴看数字！",
    "applySteps": [
      "第一步（找雇佣人数 Lm）：在图中找 MRP 与 MFC 两条曲线的交点（或在表格中找最后一个 MRP ≥ MFC 的工人），读取横坐标人数 Lm。",
      "第二步（向下读实际工资 Wm）：保持横坐标 Lm 不变，向下移动到劳动供给曲线 SL（代表招募 Lm 名工人所需的最低市场工资），读取纵坐标 Wm。",
      "第三步（算竞争对比或最低工资）：例：若 Lm = 20 时 MFC = $24、SL = $14，而 MRP 与 SL 交于 Lc = 30、Wc = $18，则独买雇佣 20 人付薪 $14；若设最低工资 $18，雇佣量将增至 30 人。"
    ],
    "pitfall": "At the monopsony quantity Lm where MRP = MFC, the firm does NOT pay a wage equal to MFC; it pays the much lower wage on the labor supply curve SL directly below MRP = MFC（在 MRP = MFC 对应的雇佣量 Lm 处，独买厂商绝不会支付等于 MFC 的高工资，而是支付正下方 SL 曲线对应的低工资 Wm）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 110,
      "printedPage": 110
    }
  },
  "micro:6.1": {
    "goal": "Evaluate whether a market equilibrium maximizes total social economic surplus using MSB = MSC and calculate deadweight loss when Qm ≠ Qopt（利用 MSB = MSC 检验市场结果是否最大化社会总剩余，并在偏离社会最优时识别与计算无谓损失）。",
    "rule": "Total social surplus is maximized only at Qopt where MSB = MSC (with MSB = MPB + MEB and MSC = MPC + MEC); an unregulated market equating MPB and MPC is socially efficient if and only if there is no market power, symmetric information, and zero external costs or benefits（唯有在 MSB = MSC 处社会总剩余最大；自由市场仅在无市场势力、信息对称且无任何外部成本与外部收益时才能自动达成社会最优）。",
    "formulas": [
      {
        "label": "社会收益与社会成本恒等式 (Social Benefit & Cost Identities)",
        "expr": "MSB = MPB + MEB   ｜   MSC = MPC + MEC",
        "note": "当不存在外部性（MEB = 0 且 MEC = 0）时，MSB = MPB（市场需求 D）且 MSC = MPC（竞争市场供给 S）。",
        "latex": [
          "MSB = MPB + MEB, \\qquad MSC = MPC + MEC"
        ]
      },
      {
        "label": "社会最优与配置效率判据 (Socially Optimal Output Condition)",
        "expr": "At Qopt :  MSB = MSC   ⇒   Maximizes Total Social Surplus (DWL = 0)",
        "note": "若在当前产量 Q 处 MSB > MSC，说明社会扩产的净收益为正（当前产出不足 Q < Qopt）；若 MSC > MSB，说明最后几单位得不偿失（当前产出过剩 Q > Qopt）。",
        "latex": [
          "\\text{At } Q = Q_{\\text{opt}}: \\quad MSB = MSC \\;\\Longrightarrow\\; \\max TS, \\quad DWL = 0"
        ]
      },
      {
        "label": "无谓损失三角形通用面积公式 (General Deadweight Loss Area)",
        "expr": "DWL = 0.5 × |MSB(Qm) − MSC(Qm)| × |Qopt − Qm|",
        "note": "无论左偏（产出不足）还是右偏（产出过剩），无谓损失三角形的尖端（顶点）永远指向【社会最优产量 Qopt】！",
        "latex": [
          "DWL = \\frac{1}{2}\\,\\left|MSB(Q_m) - MSC(Q_m)\\right| \\times \\left|Q_{\\text{opt}} - Q_m\\right|"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么完全竞争市场（无外部性时）能自动实现社会效率？",
        "detail": "在完全竞争产品市场中，价格接受型买家的需求曲线反映边际私人收益（P = MPB），价格接受型卖家的供给曲线反映边际私人成本（P = MPC = MC）。当 MEB = 0、MEC = 0 时，市场出清 P = MPB = MPC 直接等价于 MSB = MSC，亚当·斯密“看不见的手”自动最大化社会总剩余。"
      },
      {
        "title": "四大核心市场失灵（Market Failures）如何打破 MSB = MSC？",
        "detail": "① 市场势力（Monopoly / Oligopoly / Monopolistic Comp / Monopsony）：厂商按 MR = MC 限产提价，使 P (MSB) > MC (MSC)，导致 Qm < Qopt；② 外部性（Externalities）：当事人只算 MPB = MPC，忽略 MEB 或 MEC；③ 公共物品与公共资源：非排他性引发搭便车（少产）或公地悲剧（滥用）；④ 信息不对称：柠檬市场逆向选择扼杀有效交易。"
      },
      {
        "title": "公共政策与污染减排的边际成本—收益准则（CED POL-2.B.3）",
        "detail": "决策者评估任何矫正政策（如治理河流污染）时，不能比较“总收益与总成本相等”，而应追踪边际量：最初清理剧毒污染物的边际社会收益极高而边际成本较低（MSB > MSC，值得治理）；随着水质越来越干净，进一步提纯的边际收益递减而边际成本飙升，最优治理量停在 MSB_clean = MSC_clean 处。"
      }
    ],
    "diagram": {
      "type": "externality-neg-pos",
      "title": "私人均衡与社会最优偏离及无谓损失对照图 (Social Optimum MSB = MSC vs. Market Failure)",
      "axes": "横轴：Quantity (Q，产品产量) ｜ 纵轴：Price / Marginal Benefit & Cost ($，价格、边际收益与边际成本)",
      "steps": [
        "1. 锚定私人市场均衡 Qm：不受干预的市场参与者只响应自身利益，在私人需求（MPB）与私人供给（MPC，或垄断 MR = MC）相交处决定实际市场产量 Qm。",
        "2. 锚定社会最优基准 Qopt：纳入第三方外部影响后，找到边际社会收益曲线（MSB）与边际社会成本曲线（MSC）的真正交点，向下锁定社会最优产量 Qopt。",
        "3. 识别无谓损失三角形（DWL）：在 Qm 与 Qopt 之间的产量区间内，夹在 MSB 与 MSC 两条社会曲线之间的阴影三角形即为无谓损失，其尖端永远指向 Qopt。"
      ],
      "caption": "读图金律：找私人产量看 Private 曲线交点（MPB = MPC），找社会最优看 Social 曲线交点（MSB = MSC），DWL 箭头永远指着 Qopt！"
    },
    "apply": "判断一个市场结果是“生产过多”还是“生产不足”，只需检查当前产量 Qm 处 MSB 与 MSC 的大小关系：若 MSB > MSC ⇒ 社会还想要更多（产出不足 Qm < Qopt）；若 MSC > MSB ⇒ 最后几件成本大于收益（产出过剩 Qm > Qopt）。",
    "applySteps": [
      "第一步（列全社会算式）：根据表格或图形，逐单位补齐 MSB = MPB + MEB 与 MSC = MPC + MEC。",
      "第二步（双交点定位）：令 MPB = MPC 解出自由市场产量 Qm；令 MSB = MSC 解出社会最优产量 Qopt。",
      "第三步（定偏差与政策方向）：例：流感疫苗在第 3 针处 MPB = $18 = MPC（故 Qm = 3），加上每针外部收益 MEB = $8 后，第 4 针 MSB = $14 + $8 = $22 = MSC（故 Qopt = 4）。因 Qm (3) < Qopt (4)，自由市场供给不足，需补贴扩产。"
    ],
    "pitfall": "Optimal policy equates marginal social benefit with marginal social cost (not total benefit with total cost, and rarely zero pollution), and deadweight loss occurs whenever Qm > Qopt just as much as when Qm < Qopt（最优政策令边际社会收益等于边际社会成本，而非令总收益等于总成本或追求零污染；产出过剩与产出不足同样产生无谓损失）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 114,
      "printedPage": 114
    }
  },
  "micro:6.2": {
    "goal": "Distinguish the four externality graphs, calculate exact Pigouvian per-unit taxes/subsidies and DWL, and evaluate Coase bargaining feasibility（精准区分四类外部性图形，计算庇古从量税/补贴额与无谓损失，并判断科斯私人谈判的适用条件）。",
    "rule": "Negative externalities cause overproduction (Qm > Qopt, MSC > MSB at Qm) and require a per-unit tax equal to MEC at Qopt; positive externalities cause underproduction (Qm < Qopt, MSB > MSC at Qm) and require a per-unit subsidy equal to MEB at Qopt（负外部性导致过度生产，在 Qm 处 MSC > MSB，需征收等于 Qopt 处 MEC 的从量税；正外部性导致生产不足，在 Qm 处 MSB > MSC，需发放等于 Qopt 处 MEB 的从量补贴）。",
    "formulas": [
      {
        "label": "四类外部性曲线位置与产量偏差总表 (Four Externality Graph Rules)",
        "expr": "Neg Prod: MSC > MPC (Qm > Qopt) ｜ Neg Cons: MSB < MPB (Qm > Qopt) ｜ Pos Cons: MSB > MPB (Qm < Qopt) ｜ Pos Prod: MSC < MPC (Qm < Qopt)",
        "note": "记忆诀窍：“生产看成本双线（MSC vs MPC），消费看收益双线（MSB vs MPB）；负外部性总是多产（Qm > Qopt），正外部性总是少产（Qm < Qopt）”。",
        "latex": [
          "\\text{Negative Externality:} \\quad MSC > MPC \\text{ or } MSB < MPB \\;\\Longrightarrow\\; Q_m > Q_{\\text{opt}} \\;(\\text{Overproduction})",
          "\\text{Positive Externality:} \\quad MSB > MPB \\text{ or } MSC < MPC \\;\\Longrightarrow\\; Q_m < Q_{\\text{opt}} \\;(\\text{Underproduction})"
        ]
      },
      {
        "label": "最优庇古从量税与矫正补贴公式 (Optimal Pigouvian Tax & Subsidy)",
        "expr": "Per-Unit Tax = MEC (at Qopt) = MSC − MPC   ｜   Per-Unit Subsidy = MEB (at Qopt) = MSB − MPB",
        "note": "切勿用 |Popt − Pm| 当税额或补贴额！必须取 Qopt 处两条平行/分叉成本线或收益线之间的【完整垂直距离】。",
        "latex": [
          "\\text{Pigouvian Tax} = MEC(Q_{\\text{opt}}) = MSC - MPC, \\qquad \\text{Pigouvian Subsidy} = MEB(Q_{\\text{opt}}) = MSB - MPB"
        ]
      },
      {
        "label": "自由市场均衡点处的边际不等式 (Inequality at Private Equilibrium Qm)",
        "expr": "At Qm (where MPB = MPC):  Negative Externality ⇒ MSC > MSB  ｜  Positive Externality ⇒ MSB > MSC",
        "note": "AP 选择题极爱考“在未受干预的私人均衡产量 Qm 处下列哪项必成立”：负外部性在 Qm 处必有 MSC > MSB，正外部性在 Qm 处必有 MSB > MSC！",
        "latex": [
          "\\text{At } Q_m \\;(MPB = MPC): \\quad \\text{Neg. Ext.} \\Longrightarrow MSC > MSB, \\qquad \\text{Pos. Ext.} \\Longrightarrow MSB > MSC"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "庇古从量税如何精准消除负外部性无谓损失？",
        "detail": "当钢铁厂每产 1 吨钢排放价值 $6 的河水污染（MEC = $6）时，私人供给线 MPC 比社会成本线 MSC 低 $6，导致产出过剩（Qm = 50 > Qopt = 35）。政府对每吨钢征收 $6 从量税后，厂商的新边际私人成本变为 MPC + $6 = MSC，排污外部成本被 100% 内部化，厂商自觉减产至 Qopt = 35，DWL 降为零。"
      },
      {
        "title": "从量补贴（或教育消费券）如何消除正外部性无谓损失？",
        "detail": "公民接种疫苗不仅保护自己（MPB），还阻断社区传播保护他人（MEB），使 MSB = MPB + MEB 位于私人需求线上方。若向接种者发放每针等于 MEB 的消费补贴（或补贴疫苗生产商），私人需求线 MPB 向上平移与 MSB 重合（或 MPC 下移），接种量从 Qm 扩张至 Qopt。"
      },
      {
        "title": "科斯定理（Coase Theorem）的协商逻辑与现实边界",
        "detail": "假设工厂排噪给隔壁录音棚造成 $5,000 损失，而工厂装隔音墙只需 $2,000（装隔音墙是社会最优方案）：① 若法律赋予录音棚安静权，工厂会花 $2,000 装墙以免赔 $5,000；② 若法律赋予工厂排噪权，录音棚愿付 $3,000 买断工厂装墙（双方各净赚 $1,000-$2,000）！可见只要产权明晰且无谈判摩擦，无论产权归谁结果都有效率；但若面对百万车主尾气污染，交易成本极高，科斯谈判便无法实现。"
      }
    ],
    "diagram": {
      "type": "externality-neg-pos",
      "title": "负外部性（MSC > MPC）与正外部性（MSB > MPB）双模型对比图 (Negative vs. Positive Externalities)",
      "axes": "横轴：Quantity (Q，产量) ｜ 纵轴：Price / Cost / Benefit ($，价格与边际成本/收益)",
      "steps": [
        "1. 先辨双线是谁：若图中是两条向上倾斜的成本线（MSC 在 MPC 上方），为【生产负外部性】；若图中是两条向下倾斜的收益线（MSB 在 MPB 上方），为【消费正外部性】。",
        "2. 标出 Qm 与 Qopt 比较大小：私人线交点定 Qm，社会线交点定 Qopt。负外部性 Qm 在右（Qm > Qopt，过度生产）；正外部性 Qm 在左（Qm < Qopt，生产不足）。",
        "3. 量垂直间距定税/补贴、算三角形定 DWL：在 Qopt 处量出双线垂直距离即为从量税额（MEC）或从量补贴额（MEB）；以该垂直距离为底、|Qm − Qopt| 为高乘 1/2 即得无谓损失 DWL。"
      ],
      "caption": "秒杀口诀：双成本线 MSC 在上 → 负外部性多产征税；双收益线 MSB 在上 → 正外部性少产发补贴；税和补贴永远看双线垂直距离！"
    },
    "apply": "遇到外部性读图计算题，先用手指圈出两个点：Private 交点 (Qm, Pm) 和 Social 交点 (Qopt, Popt)。求庇古税/补贴时，千万别拿 Popt 减 Pm，而是固定在 Qopt（或平行双线的任意 Q）找两条平行线的纵坐标差；求 DWL 用 0.5 × 双线垂直差 × |Qm − Qopt|。",
    "applySteps": [
      "第一步（识类型定偏差）：看 MSC 在 MPC 上方 ⇒ 生产负外部性，自由市场产量 Qm > Qopt，在 Qm 处 MSC > MSB。",
      "第二步（读垂直间距定庇古税）：在 Qopt 处读出 MSC 与 MPC 的垂直差值（即 MEC），该值直接等于最优从量税额（Per-unit Pigouvian tax）。",
      "第三步（算 DWL 三角形）：例：图中 Qm = 50（Pm = $14），Qopt = 35（Popt = $18），MSC 与 MPC 垂直间距 = $6。则最优庇古税 = $6/件（而非 $18 − $14 = $4），DWL = 0.5 × $6 × (50 − 35) = $45。"
    ],
    "pitfall": "The optimal Pigouvian per-unit tax equals the full vertical gap between MSC and MPC at Qopt (MEC), NOT the smaller price difference Popt − Pm between the social and private intersections（最优庇古从量税等于 Qopt 处 MSC 与 MPC 的完整垂直距离 MEC，绝不等于社会最优价格与私人均衡价格之差 Popt − Pm）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 117,
      "printedPage": 117
    }
  },
  "micro:6.3": {
    "goal": "Classify goods by rivalry and excludability, distinguish underprovision of public goods from overconsumption of common resources, and compute vertical MSB summation（按竞争性与排他性分类物品，区分公共物品供给不足与公共资源过度消耗，并掌握公共物品边际社会收益纵向加总）。",
    "rule": "Nonexcludable & nonrival pure public goods suffer from free riding and private underprovision (optimal where ΣMBi = MC via government provision/subsidy); nonexcludable & rival common resources suffer from the Tragedy of the Commons and overconsumption (corrected via property rights, quotas, licenses, or taxes)（非排他且非竞争的纯公共物品因搭便车而供给不足，最优量满足纵向加总 ΣMBi = MC；非排他但竞争的公共资源因公地悲剧而过度消耗，需用产权、配额或征税矫正）。",
    "formulas": [
      {
        "label": "四象限物品分类矩阵 (2×2 Goods Classification Matrix)",
        "expr": "Rival + Excludable = Private Good ｜ Nonrival + Excludable = Club / Artificially Scarce Good ｜ Rival + Nonexcludable = Common Resource ｜ Nonrival + Nonexcludable = Pure Public Good",
        "note": "典型实例：汉堡=私人物品；付费有线电视/流媒体=俱乐部物品；公海野生金枪鱼=公共资源；国防/防洪堤/城市路灯=纯公共物品。",
        "latex": [
          "\\text{Rival + Excludable} = \\text{Private Good}, \\qquad \\text{Nonrival + Excludable} = \\text{Club Good}",
          "\\text{Rival + Nonexcludable} = \\text{Common Resource}, \\qquad \\text{Nonrival + Nonexcludable} = \\text{Public Good}"
        ]
      },
      {
        "label": "纯公共物品边际社会收益纵向加总公式 (Vertical Summation for Public Goods)",
        "expr": "MSB(Q) = MB_1(Q) + MB_2(Q) + ... + MB_n(Q) = MC(Q)",
        "note": "非竞争性意味着同一单位 Q 同时被全部 n 名居民消费，因此第 Q 单位的社会总价值是所有人对该单位边际支付意愿的金额总和！",
        "latex": [
          "MSB(Q) = \\sum_{i=1}^{n} MB_i(Q) = MB_1(Q) + MB_2(Q) + \\dots + MB_n(Q) = MC(Q)"
        ]
      },
      {
        "label": "两类非排他物品的市场失灵方向对比 (Market Failure Direction)",
        "expr": "Pure Public Good (Free-Rider) ⇒ Qm < Qopt (Underproduced, often Qm = 0)  ｜  Common Resource (Tragedy of Commons) ⇒ Qm > Qopt (Overconsumed)",
        "note": "同样是非排他性（Nonexcludable）：要花成本去“造出来”的公共物品没人愿掏钱（少产）；大自然现成“摆在那”的公共资源人人抢着拿（滥用）！",
        "latex": [
          "\\text{Public Good (Free-Rider): } Q_m < Q_{\\text{opt}}, \\qquad \\text{Common Resource (Tragedy): } Q_m > Q_{\\text{opt}}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "非排他性 → 搭便车激励 → 私人市场有效需求坍塌",
        "detail": "假设全城居民合计愿意为海啸预警系统出资 500 万美元，而建设成本仅 100 万美元（MSB > MC，社会极度需要）。但一旦系统建成发声，未出钱的市民同样能听到警报逃生（Nonexcludable）。因此每个理性市民都等待别人捐款自己白听，私人企业无法向受益者收费，市场自发供给量跌至零，必须由政府征税直接提供。"
      },
      {
        "title": "非排他性 + 消费竞争性 → 负外部性 → 公地悲剧（Tragedy of the Commons）",
        "detail": "在无人拥有产权的开放草场或公海渔场（Nonexcludable），牧民每多放一只羊吃掉的草就不能给别人的羊吃（Rival），同时加剧草场退化。多放一只羊的收益 100% 归该牧民，草场退化成本却由全体牧民分摊（MSC > MPC），理性个体争相过度放牧/捕捞直至资源枯竭。赋予私人产权、发放可交易捕捞配额（ITQs）或征收许可证费即可重建排他性、消除过度消耗。"
      },
      {
        "title": "俱乐部物品（人为稀缺物品）的定价两难",
        "detail": "像加密卫星广播、付费网课或未拥堵的收费高速公路，既可低成本排除未付费者（Excludable），多一人观看/通行的边际拥挤成本又几乎为零（Nonrival，MC ≈ 0）。私企虽能靠收费盈利避免搭便车，但任何 P > 0 的收费都会把部分边际评价高于 0（MB > MC = 0）的消费者挡在门外，造成人为稀缺与一定无谓损失。"
      }
    ],
    "diagram": {
      "type": "goods-matrix-public",
      "title": "排他性×竞争性四象限物品分类矩阵与治理模型 (2×2 Rivalry & Excludability Matrix)",
      "axes": "列维度：Excludable（有排他性）vs. Nonexcludable（非排他性） ｜ 行维度：Rival（有竞争性）vs. Nonrival（非竞争性）",
      "steps": [
        "1. 第一问测排他性（Excludability）：不交钱能不能被拦在门外？能拦住归入左列（私人物品 / 俱乐部物品），拦不住归入右列（公共资源 / 纯公共物品，必出市场失灵）。",
        "2. 第二问测竞争性（Rivalry）：我多用一份，别人能同时用的那一份会不会变少？会变少归入上行（私人物品 / 公共资源），丝毫不减损他人享用归入下行（俱乐部物品 / 纯公共物品）。",
        "3. 对号入座匹配失灵与药方：落入“非排他+非竞争（纯公共物品）”⇒ 搭便车导致供给不足 ⇒ 政府税收直供；落入“非排他+有竞争（公共资源）”⇒ 公地悲剧导致过度消耗 ⇒ 界定产权、限额牌照或庇古税。"
      ],
      "caption": "一眼辨析：免费公路堵车时（有竞争+非排他）变成公共资源；不堵车收过路费时（非竞争+有排他）是俱乐部物品；路灯和国防（非竞争+非排他）才是纯公共物品！"
    },
    "apply": "做物品分类与公共物品计算题时，严格按“两步检验法”拆解：① 先遮住“谁提供的（政府还是私企）”，只做物理检验——能不能阻止白嫖（排他性）？一人用会不会挤占别人（竞争性）？② 若是纯公共物品求社会最优数量，把同一数量下所有人的 MB 纵向加总后与 MC 比较！",
    "applySteps": [
      "第一步（双维物理定性）：问“能拦住不付钱的人吗？”（不能 = Nonexcludable）；问“一人消费会减少别人同时消费吗？”（不会 = Nonrival）。",
      "第二步（算私人购买量）：对纯公共物品，检查单个消费者各自的最高 MB 是否 ≥ MC；若每个人单独的 MB < MC，私人无协调市场购买量为 0。",
      "第三步（纵向加总算社会最优量）：例：每盏路灯 MC = $300，甲对第 1、2、3 盏灯 MB 为 $240、$200、$160，乙为 $180、$140、$100。单买没人买得起（0 盏）；纵向加总 MSB 依次为 $420、$340、$260，前两盏 MSB ≥ $300，故社会最优为 2 盏。"
    ],
    "pitfall": "Government provision at zero price does not make a rival or excludable good a pure public good, and the free-rider problem stems specifically from nonexcludability rather than nonrivalry（政府免费提供并不会把有竞争性或可排他的物品变成纯公共物品；引发搭便车问题的直接根源是非排他性而非非竞争性）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 121,
      "printedPage": 121
    }
  },
  "micro:6.4": {
    "goal": "Predict how per-unit vs. lump-sum taxes/subsidies, price controls, and antitrust policies alter costs, output, price, profit, and deadweight loss across market structures（对比从量与总付税补、价格管制及反垄断政策在不同市场结构下对成本曲线、产量、价格、利润及无谓损失的影响）。",
    "rule": "Per-unit taxes/subsidies shift MC, AVC, and ATC (changing MR = MC output Q* and price P*), whereas lump-sum taxes/subsidies shift only AFC and ATC (leaving MC, short-run Q*, and P* unchanged); in imperfect markets, P = MC ceilings, per-unit subsidies, or binding minimum wages (in monopsony) can increase efficiency（从量税补移动 MC 从而改变 Q* 与 P*，总付税补只移动 AFC 与 ATC 而不改变短期 Q* 与 P*；在不完全竞争市场中，恰当的价格上限、从量补贴或最低工资可增进效率）。",
    "formulas": [
      {
        "label": "从量税/补贴 vs. 一次性总付税/补贴成本移动对照表 (Per-Unit vs. Lump-Sum Matrix)",
        "expr": "Per-Unit Tax ($t/unit): MC ↑, AVC ↑, ATC ↑, AFC 不变 ⇒ Q* ↓, P* ↑  ｜  Lump-Sum Tax ($T fixed): AFC ↑, ATC ↑, MC 不变, AVC 不变 ⇒ SR Q* 不变, P* 不变, Profit ↓",
        "note": "从量补贴方向与从量税完全相反（MC ↓, AVC ↓, ATC ↓ ⇒ Q* ↑, P* ↓）；长期内总付税若令竞争行业出现经济亏损，会引发厂商退出从而在长期减少市场供给。",
        "latex": [
          "\\text{Per-Unit Tax } (\\$t): \\quad MC\\uparrow,\\; AVC\\uparrow,\\; ATC\\uparrow \\;\\Longrightarrow\\; Q^*\\downarrow,\\; P^*\\uparrow",
          "\\text{Lump-Sum Tax } (\\$T): \\quad AFC\\uparrow,\\; ATC\\uparrow,\\; MC\\text{ unchanged} \\;\\Longrightarrow\\; Q^*\\text{ unchanged},\\; P^*\\text{ unchanged}"
        ]
      },
      {
        "label": "自然垄断两类价格上限规制对比 (Natural Monopoly Price Ceilings)",
        "expr": "Socially Optimal: P_c = MC (at D = MC) ⇒ Q_soc, DWL = 0, Economic Loss (needs Lump-Sum Subsidy)  ｜  Fair-Return: P_f = ATC (at D = ATC) ⇒ Q_fair < Q_soc, Zero Economic Profit",
        "note": "在规模经济区间（ATC 持续下降），MC 恒位于 ATC 下方，故三个产量的排序永远是：Q_monopoly < Q_fair-return < Q_socially-optimal！",
        "latex": [
          "\\text{Socially Optimal: } P_c = MC \\Longrightarrow Q_{\\text{soc}},\\; DWL = 0,\\; \\text{Loss (needs Lump-Sum Subsidy)}",
          "\\text{Fair-Return: } P_f = ATC \\Longrightarrow Q_{\\text{fair}} < Q_{\\text{soc}},\\; \\text{Economic Profit} = 0"
        ]
      },
      {
        "label": "相对弹性与从量税归宿法则 (Elasticity & Tax Incidence Rule)",
        "expr": "|Ed| < Es (Demand more inelastic) ⇒ Buyers bear larger burden  ｜  |Ed| > Es (Supply more inelastic) ⇒ Sellers bear larger burden",
        "note": "极端情形：若需求完全无弹性（Ed = 0，垂直 D），买方承担 100% 税负且均衡数量 Q 不变（DWL = 0）！",
        "latex": [
          "|E_d| < E_s \\Longrightarrow \\text{Buyers bear larger share}, \\qquad |E_d| > E_s \\Longrightarrow \\text{Sellers bear larger share}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么价格上限在完全竞争市场造成短缺，却能在垄断市场增加销售量？",
        "detail": "在完全竞争市场中，有效价格上限（Pc < Pe）迫使厂商沿向上倾斜的 MC（供给线）减产，成交量萎缩并产生短缺；而在单一价格垄断市场中，若政府将价格上限设在垄断高价 Pm 与竞争基准价（D = MC 交点）之间，垄断者在上限价格以下无法提价，其边际收益线 MR 在达标产量前变成高度为 Pc 的水平线，消除了“多卖一件要给老顾客降价”的顾虑，促使垄断者反而【扩大产量并降低无谓损失】！"
      },
      {
        "title": "双重市场失灵（垄断 + 负外部性）下的政策权衡",
        "detail": "单一价格垄断本身倾向于限产（Qm < Q_comp），而生产负外部性本身倾向于过度生产（Q_comp > Qopt）。两者同时存在时，自由垄断产量 Qm 既可能高于、低于，甚至可能碰巧等于社会最优产量 Qopt！因此在不知道 MR = MPC 与 MSB = MSC 具体位置前，盲目征税未必能改善社会总福利，必须做定量边际对比。"
      },
      {
        "title": "反垄断政策（Antitrust Policy）的经济效率逻辑与考纲边界（CED POL-4.A.7）",
        "detail": "寡头卡特尔串谋固定高价（Collusion & Price-fixing）或横向巨型并购会把竞争性市场推向垄断结果（P > MC，产生 DWL）。司法与监管机构实施反垄断法拆解卡特尔、否决反竞争并购，旨在恢复厂商间的价格竞争，迫使市场价格向边际成本 MC 靠拢，扩大消费者剩余并削减无谓损失（注：AP Micro CED 明确规定不考共谋低效率及反垄断政策的图形绘制）。"
      }
    ],
    "diagram": {
      "type": "tax-lump-vs-perunit",
      "title": "从量税（移动 MC）与一次性总付税（仅移动 ATC）对厂商产量影响对比图 (Per-Unit Tax vs. Lump-Sum Tax)",
      "axes": "横轴：Quantity (Q，厂商产量) ｜ 纵轴：Price / Cost ($，价格与边际/平均成本)",
      "steps": [
        "1. 左半视角看从量税（Per-Unit Tax）：每多产 1 件都要交税 $t，故 MC₁ 向上平移至 MC₂（ATC₁ 也同步上移至 ATC₂），新交点 MR = MC₂ 左移 ⇒ 短期产量 Q* 减少！（垄断下价格 P* 上升，完全竞争下单个厂商接受新市场高价）。",
        "2. 右半视角看一次性总付税（Lump-Sum Tax）：无论产 1 件还是 10,000 件都只交固定税额 $T，故【MC 曲线位置丝毫不变】，只有 ATC₁ 向上移动至 ATC₂（且随 Q 增大间距缩小）。",
        "3. 对比短期最优决策：在总付税图中，MR 与 MC 的交点横坐标 Q* 纹丝不动，需求曲线对应的价格 P* 也纹丝不动，唯一缩水的是 (P* − ATC) × Q* 这块经济利润矩形！"
      ],
      "caption": "考前必背铁律：动产量的税必动 MC（从量税/从量补贴）；只动固定成本的总付税（Lump-sum），短期产量 Q* 和价格 P* 永远选 No Change！"
    },
    "apply": "审题遇到政府征税或发补贴，第一眼先圈关键词是【Per-unit（按件/从量）】还是【Lump-sum（一次性定额/固定牌照费）】：看到 Lump-sum 问短期 Q 和 P，直接锁定“Q 不变、P 不变”；看到 Per-unit，立刻画 MC 上移（税）或下移（补贴）重新找 MR = MC！",
    "applySteps": [
      "第一步（辨政策工具）：区分 Per-unit tax/subsidy（动 MC、AVC、ATC）与 Lump-sum tax/subsidy（只动 AFC、ATC，不动 MC）；区分自然垄断 P = MC（最优但亏钱）与 P = ATC（保本但有少量 DWL）。",
      "第二步（重定位均衡产量 Q*）：在 MR = MC 框架下检验 MC 或 MR 是否移动——MC 上移则 Q* ↓，MC 下移则 Q* ↑，MC 与 MR 均不动则短期 Q* 不变。",
      "第三步（核查长期存续与税负归宿）：例：垄断厂商原短期经济利润 $50,000，被征 $10,000 总付税 ⇒ 利润仍为正 ($40,000)，继续营业，短期 Q* 不变、P* 不变、利润降为 $40,000。"
    ],
    "pitfall": "A lump-sum tax or lump-sum subsidy changes only fixed costs (AFC and ATC) and never shifts Marginal Cost, so a continuing firm's short-run profit-maximizing output and price do not change（一次性总付税或总付补贴只改变固定成本而不移动边际成本 MC，因此继续营业厂商的短期利润最大化产量与价格绝不改变）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 123,
      "printedPage": 123
    }
  },
  "micro:6.5": {
    "goal": "Interpret Lorenz curves and compare relative Gini coefficients, identify the economic sources of income and wealth gaps, and evaluate how progressive/regressive taxes and transfers alter inequality（精准解读洛伦兹曲线收入份额并比较基尼系数相对大小，识别不平等成因，判断不同税制与转移支付对分配格局的影响）。",
    "rule": "Greater bowing of the Lorenz curve away from the 45° line means a higher Gini coefficient [A / (A + B) closer to 1] and greater inequality; progressive taxes (rising Tax/Income ratio) and means-tested transfers shift the Lorenz curve inward toward the 45° line, whereas regressive taxes (falling Tax/Income ratio) shift it outward（洛伦兹曲线越远离 45° 线则基尼系数越高；平均税率递增的累进税与转移支付使曲线向内靠拢并降低基尼系数，平均税率递减的累退税则相反）。",
    "formulas": [
      {
        "label": "基尼系数概念定义与考纲边界 (Gini Coefficient Concept & CED Scope)",
        "expr": "Gini = Area A / (Area A + Area B)   (0 ≤ Gini ≤ 1: 0 = 完全均等, 1 = 完全不均等)",
        "note": "CED 考纲明确边界（Exclusion）：AP 考试不要求手绘洛伦兹曲线，也不要求对基尼系数做数值计算，重点考查根据曲线离 45° 线的远近比较两国或政策前后的基尼系数高低，以及读取高低收入群体的收入占比！",
        "latex": [
          "\\text{Gini} = \\frac{\\text{Area } A}{\\text{Area } A + \\text{Area } B}, \\qquad 0 \\le \\text{Gini} \\le 1"
        ]
      },
      {
        "label": "洛伦兹曲线底层与顶层份额互补公式 (Reading Bottom vs. Top Shares)",
        "expr": "若洛伦兹曲线过点 (H%, I%) ⇒ 最低收入的 H% 家庭占 I% 总收入 ｜ 最高收入的 (100 − H)% 家庭占 (100 − I)% 总收入",
        "note": "例：曲线经过 (60%, 15%)，代表底层 60% 家庭仅获 15% 总收入，而顶层 40%（= 100% − 60%）家庭获得了 85%（= 100% − 15%）的总收入！",
        "latex": [
          "\\text{Point } (H\\%,\\; I\\%): \\quad \\text{Bottom } H\\% \\rightarrow I\\% \\text{ Income}, \\qquad \\text{Top } (100 - H)\\% \\rightarrow (100 - I)\\% \\text{ Income}"
        ]
      },
      {
        "label": "三大税制结构判别公式 (Tax Structure Classification by Average Tax Rate)",
        "expr": "ATR = Tax Paid / Income  ⇒  Income ↑ → ATR ↑ (Progressive) ｜ ATR constant (Proportional) ｜ ATR ↓ (Regressive)",
        "note": "判定税制看且只看【平均税率 ATR = 税额 ÷ 收入】随收入增加的变化方向，绝不能只看纳税绝对美元额！",
        "latex": [
          "ATR = \\frac{\\text{Tax Paid}}{\\text{Income}}: \\quad Y\\uparrow \\Rightarrow ATR\\uparrow \\;(\\text{Progressive}), \\quad ATR\\text{ const.} \\;(\\text{Proportional}), \\quad ATR\\downarrow \\;(\\text{Regressive})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "要素市场边际定价（MRP）与人力资本如何内生出收入差距？",
        "detail": "在竞争性要素市场中，每个要素获得的报酬取决于其边际收益产品（MRP = MP × MR）。受教育程度更高、掌握稀缺专业技能（高 Human capital）的劳动者不仅边际生产率 MP 更高（MRP 右移），而且专业准入门槛使该领域劳动供给 SL 更稀缺，供求双重作用推高技能工资，与普通非熟练工拉开差距（CED POL-5.B.1）。"
      },
      {
        "title": "非市场与制度性不平等来源与存量财富累积（CED POL-5.B.2）",
        "detail": "收入（Income）是年度收益流量，而财富（Wealth = 资产 − 负债）是时点净存量。除个人生产力差异外，遗产继承（Inheritance）、社会关系网络（Social capital）、金融信贷市场准入差异、地域与职业流动性受限、劳动力市场歧视以及劳资议价能力失衡（企业、工会与家庭内部）都会显著扩大收入与财富差距。"
      },
      {
        "title": "再分配政策组合拳：累进税 + 转移支付 + 公共人力资本投资",
        "detail": "① 短期直接再分配：对高收入阶层征收累进个人所得税（降低高收入群体税后份额），并向低收入家庭发放收入调查型转移支付（Means-tested transfers，提高低收入群体份额），使税后转移后洛伦兹曲线向 45° 线内移（基尼系数下降）；② 长期治本之策：投资基础公共教育与职业培训，提升低收入群体的人力资本与 MRP。"
      }
    ],
    "diagram": {
      "type": "lorenz-gini",
      "title": "洛伦兹曲线、45°绝对平均线与不平等程度对比图 (Lorenz Curve & Inequality)",
      "axes": "横轴：Percentage of Households（从低到高累计家庭百分比 0%–100%） ｜ 纵轴：Percentage of Income（累计总收入百分比 0%–100%）",
      "steps": [
        "1. 锚定 45° 绝对平均基准线：对角线上任一点满足横纵坐标相等（如最底层 20% 家庭恰好获得 20% 总收入），代表完全均等（Gini = 0）。",
        "2. 读懂洛伦兹曲线坐标与顶层补集：若某国曲线经过 (60%, 25%)，代表收入最低的 60% 家庭合计赚取 25% 总收入，最富有的 40% 家庭赚走了剩余 75% 总收入。",
        "3. 比弯曲远近判基尼高低与政策方向：越靠近 45° 线的内侧曲线分配越均等（Gini 更低）；越向右下角弯曲的外侧曲线越不平等（Gini 更高）。累进税与转移支付会把曲线向内推向 45° 线。"
      ],
      "caption": "CED 考纲提示：AP 考试不要求考生亲手绘制洛伦兹曲线或数值计算基尼系数，但高频考查多国/政策前后洛伦兹曲线坐标读取与不平等程度对比！"
    },
    "apply": "做洛伦兹曲线与税制选择题牢记两个标准动作：① 读洛伦兹图时先看问的是“底层累计（直接读纵坐标 I%）”还是“顶层占比（用 100% − H% 配 100% − I%）”，谁的曲线向右下弯得更远谁的基尼系数就更高；② 判税制时立刻用“税额 ÷ 收入”算出每一档的平均税率百分比再看增减！",
    "applySteps": [
      "第一步（读坐标防颠倒）：在洛伦兹图上找准横坐标累计家庭百分比 H%，读出对应纵坐标累计收入 I%；若题目问最高收入群体，务必做减法 (100% − H%) 对应 (100% − I%)。",
      "第二步（比远近排绝对量干扰）：曲线越远离 45° 对角线 → Area A 越大 → 基尼系数越高、分配越不均等；凡是推断某国“人均 GDP 更高”或“贫困人数为零”的选项一律直接排除！",
      "第三步（算平均税率判税制）：对每个收入档计算 ATR = Tax ÷ Income：随收入升高 ATR 递增 ⇒ Progressive；ATR 不变 ⇒ Proportional；ATR 递减 ⇒ Regressive。"
    ],
    "pitfall": "A lower Gini coefficient only means income is distributed more equally in percentage terms—not that average income or GDP is higher—and a tax whose dollar payment rises slower than income is regressive, not progressive（基尼系数更低仅代表相对分配比例更均等，绝不代表人均收入或 GDP 更高；纳税绝对金额随收入增加但占比下降的税属于累退税而非累进税）。",
    "source": {
      "book": "AP Micro Study Guide Ed2",
      "filePage": 129,
      "printedPage": 129
    }
  },
  "macro:1.1": {
    "goal": "Accurately classify national economic resources into the four factors of production and identify macroeconomic trade-offs caused by scarcity（准确划分一国四大生产要素，并识别稀缺性引发的宏观资源配置取舍）。",
    "rule": "Finite national stocks of land, labor, physical capital, and entrepreneurship relative to unlimited societal wants create permanent scarcity, forcing every public and private allocation choice to incur an opportunity cost（有限的四大要素面对无限社会欲望产生永久稀缺性，使一切宏观资源配置都伴随机会成本）。",
    "formulas": [
      {
        "label": "四大生产要素与国民要素收入对应表 (Factors & Factor Incomes)",
        "expr": "Land → Rent（租金） ｜ Labor → Wages（工资） ｜ Physical Capital → Interest（利息） ｜ Entrepreneurship → Profit（利润）",
        "note": "这四项要素报酬之和构成了宏观国民收入核算（Income Approach to GDP）的核心基础。",
        "latex": [
          "\\text{Land} \\rightarrow \\text{Rent}, \\qquad \\text{Labor} \\rightarrow \\text{Wages}, \\qquad \\text{Physical Capital} \\rightarrow \\text{Interest}, \\qquad \\text{Entrepreneurship} \\rightarrow \\text{Profit}"
        ]
      },
      {
        "label": "宏观资源配置的机会成本准则 (Macro Allocation Opportunity Cost)",
        "expr": "Opportunity Cost of Choice A = Value of the Single Next-Best Alternative B Forgone",
        "note": "政府或社会将稀缺要素投入项目 A（如高铁建设）的机会成本，仅等于所放弃的【单一最优备选项目 B】（如新建公立医院）的价值，而非所有未建项目之和。",
        "latex": [
          "\\text{Opportunity Cost of } A = \\text{Value of the Single Next-Best Alternative } B \\text{ Forgone}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "宏观因果链：Finite Resources + Unlimited Wants → Scarcity → Trade-offs",
        "detail": "一国在任意时点的耕地矿产（Land）、技术工人（Labor）、机器基建（Physical Capital）与企业家（Entrepreneurship）总量固定 ↑ 约束了最大潜在产出 → 把钢铁与工程师调配去建造国防舰艇，就必须减少民用造船或桥梁建设（Trade-off）。"
      },
      {
        "title": "实物资本（Physical Capital）与金融资本（Financial Capital）的严格边界",
        "detail": "企业发行 $100 million 公司债券或贷款属于筹集 Financial Capital（金融融资）；只有当企业用这笔资金建造出自动化晶圆厂与工业机器人时，一国的 Physical Capital（实物资本存量）才真正增加并提升潜在产出。"
      },
      {
        "title": "实物资本与人力资本对长期生产潜力的协同作用",
        "detail": "添置先进数控机床属于增加 Physical Capital（实物资本），为工人提供编程培训属于增加 Human Capital（人力资本）；两者都能提高单位工时产出（Labor Productivity ↑），但均需放弃当期部分消费品生产。"
      }
    ],
    "diagram": {
      "type": "fop-scarcity",
      "title": "宏观稀缺性与四大生产要素配置逻辑图 (Macroeconomic Scarcity & Factors of Production)",
      "axes": "结构流向：四大要素存量（Land / Labor / Capital / Entrepreneurship） → 宏观产能约束（Scarcity） → 国家层面的选择与机会成本（Choice & OC）",
      "steps": [
        "1. 甄别左端真实要素：确认投入项属于自然资源（Land）、人力工时（Labor）、人造生产设备与基建（Physical Capital）或风险承担者（Entrepreneurship），剔除货币、股票与债券。",
        "2. 识别中间稀缺瓶颈：由于要素总量有限，任何经济体在同一时期无法满足所有公共品与私人品需求，分叉箭头体现宏观取舍（Guns vs. Butter / Infrastructure vs. Consumption）。",
        "3. 锁定右端机会成本：在所有被放弃的备选国家方案中，找出社会价值最高的那【唯一一项】，即为所选方案的 Opportunity Cost。"
      ],
      "caption": "核心铁律：Money is NOT economic capital（货币与证券绝不算生产要素中的资本）；零货币收费的公共资源只要有次优用途就存在正的机会成本。"
    },
    "apply": "做宏观要素与稀缺性选择题时，先执行“排金留实”法则划掉一切货币与金融证券，再按“自然赐予=Land、人脑体力=Labor、人造工具基建=Physical Capital、统筹担险=Entrepreneurship”精准归类。",
    "applySteps": [
      "第一步（排干扰）：看到选项中出现 Currency（货币）、Bank Loans（银行贷款）、Government Bonds（国债）或 Corporate Stock（企业股票），立即标记为 Financial Assets 并排除出 Factors of Production。",
      "第二步（对号入座）：自然矿藏、油气田、水力风能归 Land；程序员、建筑工人、教师工时归 Labor；装配线、货运铁路、数据中心服务器归 Physical Capital；承担盈亏风险创立新业态者归 Entrepreneurship。",
      "第三步（算宏观取舍）：例：财政部将一批稀缺工程团队用于修筑大坝，备选用途依次为建跨海大桥（社会估值 $8B）或翻修体育馆（估值 $3B），则修大坝的宏观机会成本 = max($8B, $3B) = $8B（绝非 $11B）。"
    ],
    "pitfall": "Never classify money, stocks, or government bonds as economic capital—in AP Macroeconomics, 'capital' strictly means human-made physical tools, machinery, and infrastructure used to produce output（切勿把货币、股票或国债算作经济学中的资本；AP 宏观中的 Capital 专指机器、厂房与基础设施等生产性实物资本）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 1",
        "Topic 1.1 Scarcity"
      ]
    }
  },
  "macro:1.2": {
    "goal": "Use the PPC model to calculate opportunity costs, diagnose macroeconomic unemployment versus full employment, and predict how current capital investment shifts the future PPC（运用PPC模型计算机会成本，区分短期失业与充分就业，并预测当期资本投资对未来PPC外移的影响）。",
    "rule": "Points inside the PPC represent unemployed or underutilized resources, points on a bowed-out PPC reflect full employment with increasing opportunity cost, and outward shifts represent long-run economic growth driven by more/better resources or technology（PPC内部代表失业闲置，向外凸出曲线上代表充分就业与递增机会成本，曲线外移代表要素或技术扩张带来的长期增长）。",
    "formulas": [
      {
        "label": "总机会成本与单位机会成本公式 (Total vs. Per-Unit Opportunity Cost)",
        "expr": "Total OC of ΔX = |Y₂ − Y₁| ｜ Per-Unit OC of 1 unit of X = |Y₂ − Y₁| / |X₂ − X₁|",
        "note": "口诀“Give up over Gain（放弃量 ÷ 获得量）”：求获得 X 的单位机会成本，务必把放弃的 Y 放在分子，把增加的 X 放在分母。",
        "latex": [
          "\\text{Total OC of } \\Delta X = |Y_2 - Y_1|, \\qquad \\text{Per-Unit OC of } 1\\,X = \\frac{|Y_2 - Y_1|}{|X_2 - X_1|}"
        ]
      },
      {
        "label": "PPC 形状与资源适应性判据 (PPC Curvature Rule)",
        "expr": "Bowed-out (Concave) PPC ↔ Increasing OC（要素专用性） ｜ Linear PPC ↔ Constant OC（要素完全通用）",
        "note": "现实宏观经济中，农业用地与芯片工程师难以无损互换，故国家级 PPC 通常向外凸出（Bowed out from the origin）。",
        "latex": [
          "\\text{Bowed-Out } PPC \\Longleftrightarrow \\text{Increasing OC}, \\qquad \\text{Linear } PPC \\Longleftrightarrow \\text{Constant OC}"
        ]
      },
      {
        "label": "PPC 长期外移驱动方程 (Determinants of Outward PPC Shift)",
        "expr": "ΔQuantity of Resources ↑ + ΔQuality (Human Capital) ↑ + ΔTechnology ↑ + Current Capital Goods ↑ → Future PPC Shifts Outward",
        "note": "若某项技术仅提升单一部门（如仅提升资本品生产率），PPC 呈单轴旋转外移，但因资源可调配，两种商品的最大可消费组合均可扩大。",
        "latex": [
          "\\Delta \\text{Resources}\\uparrow + \\Delta \\text{Human Capital}\\uparrow + \\Delta \\text{Tech}\\uparrow + K_{\\text{today}}\\uparrow \\;\\Longrightarrow\\; PPC \\text{ shifts Outward}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么 PPC 向外凸出（机会成本递增机制）？",
        "detail": "起初扩大消费品（Consumer Goods）生产时，会优先调用最擅长生产消费品、最不擅长制造机器的要素（放弃的 Capital Goods 极少）；随着消费品继续扩张，不得不抽调原本极擅长制造精密机器的工程师去生产消费品 → 每多产 1 单位消费品所牺牲的资本品急剧上升（Increasing OC）。"
      },
      {
        "title": "短期周期波动 vs. 长期经济增长（点移动 vs. 线移动）",
        "detail": "经济衰退（Recession / Cyclical Unemployment ↑）但厂房与劳动力未损毁 → 实际生产点从 PPC 边界跌入曲线内部（如向内移至 U 点）；唯有劳动力增长、教育升级、新机器投产或技术突破 → 潜在产能上限扩张 → 整条 PPC 向右上方外移。"
      },
      {
        "title": "当期资本品选择对未来 PPC 增速的跨期传导",
        "detail": "在当期 PPC 上选偏向 Capital Goods 一端（高投资/低当期消费）→ 下一期国内 Physical Capital Stock 净增更多 → 未来潜在产出上限大幅跃升 → 未来 PPC 外移距离显著大于当期偏向 Consumer Goods 的经济体。"
      }
    ],
    "diagram": {
      "type": "ppc-bowed",
      "title": "向外凸出的生产可能性曲线与增长动态 (Bowed-Out PPC & Macroeconomic Growth)",
      "axes": "横轴（X-axis）：Consumer Goods（消费品） ｜ 纵轴（Y-axis）：Capital Goods（资本品）",
      "steps": [
        "1. 定位三类点：曲线上的点（A、B、C、D）代表充分就业（Full Employment / Productive Efficiency）；内部点（U）代表资源闲置与周期性失业；外部点（W）代表当期单靠国内生产无法达到（Unattainable）。",
        "2. 读取斜率变化：从左上向右下沿曲线移动时，曲线越来越陡峭（斜率绝对值 |ΔCapital / ΔConsumer| 递增），直观证明消费品的机会成本递增。",
        "3. 对比跨期外移：在当期曲线上选择靠近纵轴的 B 点（高资本品产出）相比靠近横轴的 C 点（高消费品产出），能更快积累机器厂房，使下一期虚线 PPC 外移得更远。"
      ],
      "caption": "高频必考：降低失业率 = 从内部点 U 移向边界曲线；提升潜在 GDP（LRAS 右移）= 整条 PPC 向外扩张。"
    },
    "apply": "遇到 PPC 题目先走两步诊断：① 看“实际产出变了还是最大产能上限变了”来区分点移与线移；② 算机会成本时严格圈出题干问的是 Total（总放弃量）还是 Per-unit（每单位放弃量）。",
    "applySteps": [
      "第一步（定位置）：题干若说“经济陷入衰退、周期性失业上升”，锁定【从曲线上移向曲线内部点】；若说“移民增加劳动力、AI技术普及或实物资本增加”，锁定【整条 PPC 向外移动】。",
      "第二步（看字眼算成本）：在坐标 A(0,30) → B(10,24) → C(20,14) → D(30,0) 的凸出 PPC 上，从 B 移到 C 时，消费品从 10 增至 20（+10），资本品从 24 降至 14（−10）：总机会成本 = 10 单位资本品；每单位消费品的机会成本 = 10 ÷ 10 = 1 单位资本品。",
      "第三步（判递增与未来增长）：若继续从 C(20,14) 移到 D(30,0)，同样多产 10 单位消费品却要放弃 14 单位资本品（14 > 10），验证机会成本递增；且选 B 点的国家未来 PPC 外移幅度大于选 C 点的国家。"
    ],
    "pitfall": "A rise in cyclical unemployment moves the economy to an interior point inside an unchanged PPC rather than shifting the PPC inward; the PPC shifts inward only if productive resources or infrastructure are physically destroyed or lost（周期性失业上升只会使生产点移入PPC内部而不会使PPC内移；只有灾害战争真正摧毁要素存量才会使PPC内移）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 1",
        "Topic 1.2 Opportunity Cost and the Production Possibilities Curve (PPC)"
      ]
    }
  },
  "macro:1.3": {
    "goal": "Solve output and input trade tables to identify absolute and comparative advantage, direction of exports, mutually beneficial terms of trade, and post-trade consumption gains（熟练求解产出表与投入表，判定绝对与比较优势、进出口方向、互利贸易条件区间及贸易后消费突破PPC机制）。",
    "rule": "A country exports the good in which it has the lower opportunity cost (comparative advantage), and trade benefits both nations whenever the terms of trade for 1 unit of Good X lie strictly between the two nations' opportunity costs of producing Good X（一国出口其机会成本更低的比较优势产品；当1单位X的贸易价格严格介于两国X的机会成本开区间内时，双方均获益）。",
    "formulas": [
      {
        "label": "产出法机会成本口诀 OOO (Output Problem: Other Over)",
        "expr": "OC of 1 unit of X = (Max Output of Y) / (Max Output of X) units of Y",
        "note": "标志词：'units produced per day / with equal resources'。绝对优势选产量【更大】者；比较优势选 OC【更小】者。",
        "latex": [
          "\\text{Output Problem (OOO):} \\quad OC_X = \\frac{\\text{Max Output of } Y}{\\text{Max Output of } X} \\;\\text{units of } Y"
        ]
      },
      {
        "label": "投入法机会成本口诀 IOU (Input Problem: Other Under)",
        "expr": "OC of 1 unit of X = (Inputs needed for 1 X) / (Inputs needed for 1 Y) units of Y",
        "note": "标志词：'labor-hours / acres required to produce 1 unit'。例如造1件X需8小时、造1件Y需4小时，则造1件X的8小时本可造 8/4 = 2 件Y！绝对优势选耗时【更小】者。",
        "latex": [
          "\\text{Input Problem (IOU):} \\quad OC_X = \\frac{\\text{Inputs for } 1\\,X}{\\text{Inputs for } 1\\,Y} \\;\\text{units of } Y"
        ]
      },
      {
        "label": "互利贸易条件严格不等式 (Mutually Beneficial Terms of Trade)",
        "expr": "OC_Exporter(X) < Terms of Trade Price of 1 X (in units of Y) < OC_Importer(X)",
        "note": "出口国卖1单位X换回的Y必须【高于】本国生产X的成本；进口国买1单位X付出的Y必须【低于】本国自己造X的成本。若等于任一端点，则该国贸易利得为零。",
        "latex": [
          "OC_{\\text{Exporter}}(X) \\; < \\; \\text{Terms of Trade Price of } 1\\,X \\; < \\; OC_{\\text{Importer}}(X)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么比较优势永远“一人一个”（互为倒数原理）？",
        "detail": "设甲国 1X 的机会成本为 2Y（则 1Y = 0.5X），乙国 1X 的机会成本为 4Y（则 1Y = 0.25X）。既然 2Y < 4Y（甲国造 X 成本更低），取倒数后必然有 0.25X < 0.5X（乙国造 Y 成本必然更低）→ 除两国机会成本完全相等的特例外，两国必然各具一项比较优势。"
      },
      {
        "title": "贸易条件越界为何会导致贸易破裂？",
        "detail": "承上例（1X 在甲国成本 2Y，在乙国成本 4Y）：互利区间为 2Y < 1X < 4Y（如 1X = 3Y，甲国每出口 1X 净赚 1Y，乙国每进口 1X 省下 1Y）。若报价变成 1X = 5Y，乙国进口 1X 要付 5Y，比国内自己造（4Y）还贵，乙国会拒绝贸易。"
      },
      {
        "title": "贸易可能性曲线（Trading Possibilities Curve）如何超越 PPC？",
        "detail": "一国将国内资源全部集中于比较优势产品的 PPC 端点生产，再按优于本国国内转换率的国际贸易条件换回劣势产品 → 形成一条位于原国内 PPC 外侧的消费可能性折线/直线 → 实现 Consumption beyond the domestic PPC。"
      }
    ],
    "diagram": {
      "type": "comparative-advantage-ppc",
      "title": "两国线性PPC、比较优势分工与贸易后超越PPC消费图 (Comparative Advantage & Consumption Beyond PPC)",
      "axes": "横轴（X-axis）：Good X 产量与消费量 ｜ 纵轴（Y-axis）：Good Y 产量与消费量（对比两国 PPC 斜率与贸易线）",
      "steps": [
        "1. 读截距判绝对优势，读斜率判比较优势：横纵截距更大者拥有该商品的 Absolute Advantage；PPC 越平缓（|纵截距 / 横截距| 越小），横轴商品 X 的机会成本越低，拥有 X 的 Comparative Advantage。",
        "2. 定专业化生产端点：拥有 X 比较优势的国家完全专业化于横轴截距点（全力产 X，产 0 单位 Y）；另一国专业化于纵轴截距点（全力产 Y）。",
        "3. 画贸易线看消费突破：从专业化生产端点出发，按互利贸易条件（斜率介于两国 PPC 斜率之间）延伸出贸易可能性线（Trading Possibilities Line），该线落在原国内 PPC 外部，证明贸易后可消费原本无法企及的组合点。"
      ],
      "caption": "核心结论：Trade does NOT shift the domestic production possibilities curve, but it expands consumption possibilities beyond the PPC（贸易不改变国内生产边界，但能让消费突破PPC边界）。"
    },
    "apply": "拿到国际贸易题必须先养成“一判题型、二列双向OC表、三卡开区间”的固定肌肉记忆，彻底杜绝产出法与投入法混用。",
    "applySteps": [
      "第一步（定 Output 还是 Input）：看表头单位！若是 'tons / cars produced' → Output（OOO：另一商品在分子）；若是 'hours / workers per unit' → Input（IOU：另一商品在分母）。",
      "第二步（列 2×2 机会成本矩阵）：例（Output）：Solaria 产 60 太阳能板或 120 粮食（1 板 = 2 粮；1 粮 = 0.5 板）；Agraria 产 20 太阳能板或 80 粮食（1 板 = 4 粮；1 粮 = 0.25 板）。圈出每列较小数：Solaria 出口太阳能板（2 < 4），Agraria 出口粮食（0.25 < 0.5）。",
      "第三步（卡开区间验 Terms of Trade）：1 块太阳能板的互利价格严格满足 2 吨粮食 < 1 块太阳能板 < 4 吨粮食（反之 1 吨粮食满足 0.25 块太阳能板 < 1 吨粮食 < 0.5 块太阳能板）。"
    ],
    "pitfall": "Always check whether a table gives maximum outputs or required labor-hours per unit first—applying the output ratio to an input table reverses every comparative advantage conclusion（解题前务必先核对表格给的是最大产出还是单件所需工时；把产出公式套进投入表会把比较优势完全判反）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 1",
        "Topic 1.3 Comparative Advantage and Gains from Trade"
      ]
    }
  },
  "macro:1.4": {
    "goal": "Accurately separate own-price movements along a demand curve from non-price shifts of the entire demand curve across product and commodity markets（精准区分自身价格引发的沿需求曲线点移动与五大非价格因素引发的整条需求曲线平移）。",
    "rule": "A change in a good's own current price changes quantity demanded (movement along D), whereas a change in tastes, related-good prices, income, buyer population, or price expectations shifts the entire demand curve right or left（商品当期自身价格变化仅改变需求量即点移动；偏好、相关品价格、收入、买家人数或预期变化则使整条需求曲线右移或左移）。",
    "formulas": [
      {
        "label": "需求定理与自身价格点移法则 (Law of Demand & Movement Along D)",
        "expr": "Own Price P ↑ → Quantity Demanded Qd ↓ (Move up-left along D) ｜ Own Price P ↓ → Qd ↑ (Move down-right along D)",
        "note": "理论支撑：① 替代效应（Substitution Effect：该商品相对变贵，消费者改买替代品）；② 收入效应（Income Effect：涨价降低了既定货币收入的实际购买力）。",
        "latex": [
          "P \\uparrow \\;\\Longrightarrow\\; Q_d \\downarrow \\;(\\text{Along } D), \\qquad P \\downarrow \\;\\Longrightarrow\\; Q_d \\uparrow \\;(\\text{Along } D)"
        ]
      },
      {
        "label": "相关商品交叉影响法则 (Substitutes vs. Complements Rule)",
        "expr": "Substitutes (A & B): P_A ↑ → D_B ↑ (Right) ｜ Complements (A & B): P_A ↑ → D_B ↓ (Left)",
        "note": "注意链条：商品 A 自身价格上升 → 先引起 A 沿自身需求曲线点移（Qd_A ↓）→ 进而作为外部非价格因素引起相关商品 B 的整条需求曲线平移（ΔD_B）。",
        "latex": [
          "\\text{Substitutes: } P_A\\uparrow \\Longrightarrow D_B\\uparrow \\;(\\text{Right}), \\qquad \\text{Complements: } P_A\\uparrow \\Longrightarrow D_B\\downarrow \\;(\\text{Left})"
        ]
      },
      {
        "label": "收入效应分类判据与五大非价格移线口诀 (TRIBE / TONIE Shifters)",
        "expr": "Income ↑ → D_Normal ↑ (Right), D_Inferior ↓ (Left) ｜ Shifters: Tastes, Related Goods, Income, Buyers, Expectations",
        "note": "宏观经济扩张期居民可支配收入上升，正常品需求右移，劣等品（如廉价速食、二手衣物）需求左移。",
        "latex": [
          "\\text{Income}\\uparrow \\Longrightarrow D_{\\text{Normal}}\\uparrow,\\; D_{\\text{Inferior}}\\downarrow \\quad (\\text{Shifters: Tastes, Related, Income, Buyers, Expectations})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "替代品与互补品的双市场联动传导链",
        "detail": "发电用煤炭价格大涨（P_coal ↑）→ 电厂对煤炭的需求量沿煤炭需求曲线减少（Qd_coal ↓）→ 电厂转而采购替代燃料天然气 → 在天然气当前价格不变的情况下，天然气需求增加 → 天然气需求曲线向右平移（D_gas shifts right）。"
      },
      {
        "title": "消费者未来价格预期（Price Expectations）的跨期传导",
        "detail": "消费者预期下月电动汽车购置税减免即将取消、到手价将上涨（Expected future P ↑）→ 理性的消费者把下个月的购车计划提前到本月执行 → 本月在当前价格水平下的需求激增 → 当前需求曲线向右平移（Current D ↑）。"
      },
      {
        "title": "收入变动对正常品与劣等品的相反冲击",
        "detail": "宏观经济进入繁荣期，家庭实际可支配收入普遍上升（Disposable Income ↑）→ 居民增加新家电与航空旅行消费（Normal goods：D shifts right），同时减少对廉价方便面与长途硬座车票的依赖（Inferior goods：D shifts left）。"
      }
    ],
    "diagram": {
      "type": "demand-move-vs-shift",
      "title": "需求量变动（点移动）与需求变动（线移动）对比图 (Movement Along vs. Shift of Demand)",
      "axes": "横轴（X-axis）：Quantity（数量 Q） ｜ 纵轴（Y-axis）：Price（该商品自身价格 P）",
      "steps": [
        "1. 查纵轴判点移动：只要题干变化的变量就是纵轴上的“该商品当期自身价格 P”，曲线位置绝不移动，只能在原曲线 D₁ 上从 A 点滑向 B 点（称为 Change in Quantity Demanded）。",
        "2. 查表外因素判线移动：若自身价格 P 尚未改变，而是偏好、替代品/互补品价格、收入、买家数量或未来预期改变，整条曲线必须平移（称为 Change in Demand）。",
        "3. 定左右平移方向：同一价格下愿意买更多（Increase in Demand）一律【向右平移（D₁ → D₂）】；愿意买更少（Decrease in Demand）一律【向左平移（D₁ → D₃）】（切勿按“上下”记忆以免与供给搞混）。"
      ],
      "caption": "秒杀口诀：纵轴变量（自身当期价格）动 = 点沿线动（ΔQd）；纵轴以外买家因素动 = 整条线左右平移（ΔD）。"
    },
    "apply": "审题时先锁定目标市场（究竟画谁的图），再问一个终极问题：“触发事件是不是目标商品【今天的自身价格】变了？”——若是，选 movement along / quantity demanded；若不是，按 TRIBE 定左右移线。",
    "applySteps": [
      "第一步（锁市场）：在题干中圈出被研究的市场名称（例如 'in the market for natural gas'），明确纵轴是 P_natural_gas。",
      "第二步（辨点线）：若事件是“管道故障导致天然气涨价”，属于自身价格变动 → 选 'decrease in quantity demanded（沿 D 左上点移）'；若事件是“替代品煤炭涨价”，属于非价格因素 → 选 'shift of the demand curve'。",
      "第三步（判方向）：例：煤炭涨价 → 电厂改烧天然气 → 天然气需求增加 → D_gas 向右平移；反之若互补品燃气轮机涨价 → 建燃气电厂变贵 → 天然气需求减少 → D_gas 向左平移。"
    ],
    "pitfall": "An increase in the price of a good NEVER shifts its own demand curve left—it causes an upward-leftward movement along the existing demand curve, called a decrease in quantity demanded（商品自身涨价绝不会使其需求曲线左移，而只会引起沿原需求曲线向左上方的点移动，即需求量减少）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 1",
        "Topic 1.4 Demand"
      ]
    }
  },
  "macro:1.5": {
    "goal": "Differentiate movements along an upward-sloping supply curve from rightward or leftward shifts of the market supply curve driven by production-cost and non-price determinants（精准区分沿向上倾斜供给曲线的点移动与投入成本、技术、税补、预期及厂商数量引发的供给曲线左右平移）。",
    "rule": "A change in a product's own current price alters quantity supplied along a fixed supply curve, whereas lower production costs, better technology, subsidies, or more sellers shift the supply curve to the right (and higher input costs or taxes shift it to the left)（当期自身价格变化仅沿既定供给曲线改变供给量；投入降价、技术进步、补贴或厂商增加使供给曲线右移，投入涨价或征税则使其左移）。",
    "formulas": [
      {
        "label": "供给定理与自身价格点移法则 (Law of Supply & Movement Along S)",
        "expr": "Own Price P ↑ → Quantity Supplied Qs ↑ (Move up-right along S) ｜ Own Price P ↓ → Qs ↓ (Move down-left along S)",
        "note": "原因：随着产量扩大，边际生产机会成本递增，唯有更高的市场售价才能覆盖额外单位的边际成本并激励厂商扩产。",
        "latex": [
          "P \\uparrow \\;\\Longrightarrow\\; Q_s \\uparrow \\;(\\text{Along } S), \\qquad P \\downarrow \\;\\Longrightarrow\\; Q_s \\downarrow \\;(\\text{Along } S)"
        ]
      },
      {
        "label": "单位生产成本与供给移线总法则 (Unit Cost & Supply Shift Rule)",
        "expr": "Input Prices ↓ / Technology ↑ / Subsidy ↑ → Unit Cost ↓ → Supply Shifts Right (S ↑) ｜ Input Prices ↑ / Excise Tax ↑ → Supply Shifts Left (S ↓)",
        "note": "记忆口诀 ROTTEN / TIGERS：Resource prices（要素价）、Other goods produced（替代产出品价）、Technology（技术）、Taxes & Subsidies（税补）、Expectations of producers（卖家预期）、Number of sellers（卖家数）。",
        "latex": [
          "\\text{Input Cost}\\downarrow,\\; \\text{Tech}\\uparrow,\\; \\text{Subsidy}\\uparrow \\Longrightarrow S\\uparrow \\;(\\text{Right}), \\qquad \\text{Input Cost}\\uparrow,\\; \\text{Tax}\\uparrow \\Longrightarrow S\\downarrow \\;(\\text{Left})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "投入品价格与生产技术对供给曲线的反向拉动",
        "detail": "航空钛合金与技工工资上涨（Input prices ↑）→ 制造每架飞机的边际成本上升 → 同一售价下飞机制造商愿意交付的数量减少 → 供给曲线向左平移（S shifts left）；反之自动化铆接机器人普及（Productivity ↑）→ 单位成本下降 → 供给曲线向右平移（S shifts right）。"
      },
      {
        "title": "生产者未来价格预期（Producer Expectations）的惜售机制",
        "detail": "可储存大宗商品（如小麦、原油）生产商预计下月价格大涨 35%（Expected future P ↑）→ 厂商立即将当期产出的产品存入仓库留待下月高价出售 → 今天投放到市场的现期供给减少 → 当期供给曲线向左平移（Current S shifts left）。"
      },
      {
        "title": "买方冲击引起的“沿供给线点移”识别",
        "detail": "电动车线束需求激增（D_copper shifts right）→ 市场铜价上涨（P_copper ↑）→ 铜矿企业受高铜价激励加班扩产 → 由于铜矿开采技术与工人工资未变，铜的供给曲线本身不动，仅表现为沿既定供给曲线向右上方移动（Increase in Quantity Supplied Qs ↑）。"
      }
    ],
    "diagram": {
      "type": "supply-move-vs-shift",
      "title": "供给量变动（点移动）与供给变动（线移动）对比图 (Movement Along vs. Shift of Supply)",
      "axes": "横轴（X-axis）：Quantity（数量 Q） ｜ 纵轴（Y-axis）：Price（该商品自身价格 P）",
      "steps": [
        "1. 查纵轴判点移动：若仅该商品自身市场价格 P 上升（例如由买方需求曲线右移带动），供给曲线 S₁ 不动，生产点沿 S₁ 向右上方移动（Change in Quantity Supplied）。",
        "2. 查成本技术判线移动：若工资、原材料价格、生产技术、从量税/补贴、卖家数量或卖家未来价格预期变动，整条供给曲线发生平移（Change in Supply）。",
        "3. 严守“右增左减”铁律：供给增加（Increase in Supply）画【向右平移（S₁ → S₂，视觉上在右下方）】；供给减少（Decrease in Supply）画【向左平移（S₁ → S₃，视觉上在左上方）】。"
      ],
      "caption": "防坑铁律：供给曲线千万别说“上移/下移”！成本下降 = 供给增加 = 向右移（Rightward shift）；成本上升 = 供给减少 = 向左移（Leftward shift）。"
    },
    "apply": "做供给题先排除两类高频干扰项：① 该商品自身价格变动（只改 Qs，不移 S 线）；② 消费者收入或偏好变动（只移 D 线，不移 S 线），最后看卖家单位生产成本是升还是降。",
    "applySteps": [
      "第一步（排买方因素）：看到消费者收入、消费偏好、买家人数变化，直接判定那是移动 Demand 曲线的因素，不会直接移动 Supply 曲线。",
      "第二步（辨自身价格 vs. 要素价格）：区分【产成品自身售价（Product price）】与【上游投入品价格（Input price）】——手表涨价只引起手表 Qs ↑（点移）；制表工人工资或机芯零件涨价才引起手表 S 左移（线移）。",
      "第三步（核对卖家预期特例）：例：农场主得知下月粮价大涨 → 当期惜售入库 → 当期 S 向左移（Current S ↓），下月出库时下月 S 向右移。"
    ],
    "pitfall": "Never say 'upward shift' for an increase in supply—an upward-leftward shift of the supply curve actually represents higher marginal costs and a DECREASE in supply; always use rightward (increase) and leftward (decrease)（切勿把供给增加说成“曲线上移”；供给曲线向左上方移动代表成本上升和供给减少，务必统一使用“右移=增加、左移=减少”）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 1",
        "Topic 1.5 Supply"
      ]
    }
  },
  "macro:1.6": {
    "goal": "Calculate market shortages and surpluses from schedules or graphs, trace price-driven self-correction, and determine exact versus indeterminate equilibrium outcomes under single and simultaneous curve shifts（根据图表计算短缺与过剩规模，追踪价格自发纠偏过程，并判定单线及双线同时移动下的确定与不确定均衡结果）。",
    "rule": "Unregulated surpluses (P > Pe) push prices down and shortages (P < Pe) push prices up along fixed curves; when both D and S shift simultaneously without known magnitudes, the variable pushed in the same direction is determinate while the variable pulled in opposite directions is indeterminate（无管制过剩压低价格、短缺推高价格且沿原曲线收敛；供求幅度未知地同时移动时，同向叠加的变量方向确定，反向对冲的变量必定不确定）。",
    "formulas": [
      {
        "label": "市场失衡缺口计算公式 (Surplus & Shortage Formulas)",
        "expr": "If P > Pe → Surplus = Qs(P) − Qd(P) > 0 (Price falls ↓) ｜ If P < Pe → Shortage = Qd(P) − Qs(P) > 0 (Price rises ↑)",
        "note": "只有在有效价格下限（Binding price floor > Pe）或有效价格上限（Binding price ceiling < Pe）法定管制下，过剩或短缺才会长期存在。",
        "latex": [
          "P > P_e \\Longrightarrow \\text{Surplus} = Q_s - Q_d \\;(P\\downarrow), \\qquad P < P_e \\Longrightarrow \\text{Shortage} = Q_d - Q_s \\;(P\\uparrow)"
        ]
      },
      {
        "label": "单线移动四象限速查表 (Single-Shift Equilibrium Effects)",
        "expr": "D ↑ → Pe ↑, Qe ↑ ｜ D ↓ → Pe ↓, Qe ↓ ｜ S ↑ (Right) → Pe ↓, Qe ↑ ｜ S ↓ (Left) → Pe ↑, Qe ↓",
        "note": "记忆规律：需求变动（ΔD）使 Pe 与 Qe【同向变化】；供给变动（ΔS）使 Pe 与 Qe【反向变化】。",
        "latex": [
          "D\\uparrow \\Rightarrow P_e\\uparrow, Q_e\\uparrow, \\quad D\\downarrow \\Rightarrow P_e\\downarrow, Q_e\\downarrow, \\quad S\\uparrow \\Rightarrow P_e\\downarrow, Q_e\\uparrow, \\quad S\\downarrow \\Rightarrow P_e\\uparrow, Q_e\\downarrow"
        ]
      },
      {
        "label": "双重移动叠加法则 (Double-Shift Superposition Rule)",
        "expr": "D ↑ + S ↑ → Pe ?, Qe ↑ ｜ D ↓ + S ↓ → Pe ?, Qe ↓ ｜ D ↑ + S ↓ → Pe ↑, Qe ? ｜ D ↓ + S ↑ → Pe ↓, Qe ?",
        "note": "推导法：把两次单线移动结果上下叠写！例如 D ↑（P↑, Q↑）+ S ↑（P↓, Q↑）→ P 一升一降抵消为 Indeterminate（?），Q 两升叠加为必增（↑）。",
        "latex": [
          "D\\uparrow + S\\uparrow \\Rightarrow P_e\\text{ ?},\\; Q_e\\uparrow, \\qquad D\\downarrow + S\\downarrow \\Rightarrow P_e\\text{ ?},\\; Q_e\\downarrow",
          "D\\uparrow + S\\downarrow \\Rightarrow P_e\\uparrow,\\; Q_e\\text{ ?}, \\qquad D\\downarrow + S\\uparrow \\Rightarrow P_e\\downarrow,\\; Q_e\\text{ ?}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "自由市场消除暂时短缺（Temporary Shortage）的动态机制",
        "detail": "设需求突增（D₁ → D₂）→ 在初始旧价格 Pe₁ 下，新需求量瞬间大于供给量（Qd₂ > Qs₁，产生暂时短缺）→ 买方为抢购商品竞相出高价 → 市场价格 P 上升 → 一方面激励卖方沿 S₁ 扩产（Qs ↑），另一方面抑制部分买方沿 D₂ 退出（Qd ↓）→ 直至新交点（Pe₂, Qe₂）出清。"
      },
      {
        "title": "自由市场消除暂时过剩（Temporary Surplus）的动态机制",
        "detail": "若现行价格高于均衡价格（P > Pe）→ 卖方供给量超出买方需求量（Qs > Qd）→ 厂商仓库积压滞销存货（Unplanned inventory accumulation）→ 卖方打折降价促销 → 价格下降带动买方沿 D 线多买（Qd ↑）、卖方沿 S 线减产（Qs ↓）→ 收敛回 Pe。"
      },
      {
        "title": "双线同移“拆解叠加法”为何万无一失？",
        "detail": "考场上无需死记硬背或只画一幅特殊等幅图（等幅图极易让你误以为价格“保持不变”而错选 Remain unchanged）！只需分别写出冲击1和冲击2各自对 P 和 Q 的箭头：同向箭头=确定结论，反向箭头=必选 Indeterminate！"
      }
    ],
    "diagram": {
      "type": "disequilibrium-and-shifts",
      "title": "市场失衡纠偏与供求双线移动均衡分析图 (Market Disequilibrium & Equilibrium Shifts)",
      "axes": "横轴（X-axis）：Quantity（数量 Q） ｜ 纵轴（Y-axis）：Price（价格 P），含相交的 D 与 S 曲线",
      "steps": [
        "1. 读水平截距算失衡：在任意非均衡水平价格线 P₁ 上，读取其与 D、S 两条曲线交点的横坐标差值 |Qd − Qs|——交点上方（P > Pe）水平段为 Surplus，交点下方（P < Pe）水平段为 Shortage。",
        "2. 画单线移动箭头：先标初始均衡 E₁(Pe₁, Qe₁)，平移发生变化的曲线得到新交点 E₂(Pe₂, Qe₂)，向两轴作虚线明确标出价格与数量的增减箭头。",
        "3. 验双线同移陷阱：若 D 与 S 同时平移，不要被手绘等距图中恰好对齐的坐标欺骗——凡是两个分效应对 P（或 Q）方向相反，一律判定该变量为 Indeterminate。"
      ],
      "caption": "考场保命招：“价格不变（Remains unchanged）”≠“价格不确定（Indeterminate）”！幅度未知的双线同移题，抵消项只能选 Indeterminate！"
    },
    "apply": "遇到均衡变动题，一律执行“先拆单冲击写箭头，再做向量加法”：↑ + ↑ = ↑；↓ + ↓ = ↓；↑ + ↓ = Indeterminate（?）。",
    "applySteps": [
      "第一步（算表格/图形失衡）：给出供求表时，先找 Qd = Qs 的那一行锁定 Pe 与 Qe；再代入题目指定价格 P，比较 Qd 与 Qs 大小，做减法得 Shortage 或 Surplus 精确数值。",
      "第二步（拆解冲击1）：例：AI 数据中心建设热潮增加存储芯片买家需求 → D ↑ → 单独引起 P ↑, Q ↑。",
      "第三步（拆解冲击2并叠加）：同时晶圆机器人技术降低芯片制造成本 → S ↑（右移）→ 单独引起 P ↓, Q ↑。将两行相加：P（↑ + ↓ = Indeterminate 不确定），Q（↑ + ↑ = 确定增加 Increase）。"
    ],
    "pitfall": "When supply and demand shift simultaneously without given magnitudes, do NOT assume the opposing effects cancel out to 'no change'—the correct AP answer for the opposing variable is 'indeterminate'（当供求在未给移动幅度时同时移动，切勿把反向效应选成“保持不变 No change”；反向对冲变量的唯一标准答案是“不确定 Indeterminate”）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 1",
        "Topic 1.6 Market Equilibrium, Disequilibrium, and Changes in Equilibrium"
      ]
    }
  },
  "macro:2.1": {
    "goal": "Map circular-flow market roles, compute GDP accurately via expenditure, income, and value-added methods, and filter out non-production transactions（厘清循环流量模型双市场角色，熟练用支出法、收入法与增加值法计算GDP，并精准剔除非当期国内生产交易）。",
    "rule": "Total spending on domestically produced final output equals total factor income earned: GDP = C + I + G + (X − M), excluding intermediate inputs, transfer payments, financial securities, used goods, and nonmarket production（对本国生产的最终产出的总支出恒等于总要素收入；GDP核算严禁计入中间品、转移支付、金融证券、二手货及非市场家庭劳动）。",
    "formulas": [
      {
        "label": "支出法 GDP 核心恒等式 (Expenditure Approach)",
        "expr": "Nominal GDP (Y) = C + I + G + (X − M) = C + I + G + NX",
        "note": "其中 I = 新机器厂房 + 新建住宅 + 当期存货净变动（ΔInventory）；G 不含 Transfer payments；M 前面务必是【减号】！",
        "latex": [
          "GDP = Y = C + I + G + (X - M) = C + I + G + NX"
        ]
      },
      {
        "label": "收入法 GDP 核算公式 (Income Approach)",
        "expr": "Nominal GDP = National Income (Wages + Rent + Interest + Profits) + Adjustments (Indirect Sales Taxes + Depreciation + Net Foreign Factor Income)",
        "note": "循环流量原理保证：买方在产品市场花出的每一分最终支出，必然转化为要素市场上支付给要素所有者的工资、租金、利息、利润及折旧税项调整。",
        "latex": [
          "GDP = (\\text{Wages} + \\text{Rent} + \\text{Interest} + \\text{Profits}) + \\text{Indirect Taxes} + \\text{Depreciation} + \\text{NFFI}"
        ]
      },
      {
        "label": "增加值法与防重复计算公式 (Value-Added Approach)",
        "expr": "GDP = Σ Value Added = Σ (Firm's Sales Revenue − Cost of Intermediate Goods Purchased from Other Firms)",
        "note": "例：麦农卖麦 $2 → 面粉厂卖粉 $5（VA=$3）→ 面包店卖面包 $9（VA=$4）；GDP = 2 + 3 + 4 = $9（恰等于最终面包售价 $9，绝不能加总成 $16）。",
        "latex": [
          "GDP = \\sum \\text{Value Added} = \\sum (\\text{Sales Revenue} - \\text{Intermediate Goods Cost})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "循环流量模型中的双市场角色与漏出/注入平衡",
        "detail": "家庭（Households）是要素市场的【供给方】（提供 Land/Labor/Capital/Entrepreneurship 换取收入）和产品市场的【需求方】（花出 C）；企业（Firms）恰好相反。储蓄（S）、税收（T）与进口（M）是流出循环的漏出项（Leakages）；投资（I）、政府购买（G）与出口（X）是回流循环的注入项（Injections）。"
      },
      {
        "title": "存货跨期变动与进口品在 C + I + G + (X − M) 中的抵消机制",
        "detail": "① 2025年生产但未卖出的 $30,000 汽车 → 2025年存货增加（I +$30k），计入2025年 GDP；2026年消费者买走该车 → 2026年消费（C +$30k）且存货减少（I −$30k），2026年 GDP 净变动 = 0！② 家庭花 $50,000 买德国进口车 → C +$50k 且进口 M +$50k → C − M 净变动 = 0，本国 GDP 不变！"
      },
      {
        "title": "GDP 严守“地理国境（Within Borders）”而非“国籍”原则",
        "detail": "日本企业在俄亥俄州设厂生产的工业机器人 → 在美国国境之内生产 → 【计入美国 GDP】；美国企业设在意大利工厂生产的手提包 → 在意大利境内生产 → 计入意大利 GDP，【不计入美国 GDP】。"
      }
    ],
    "diagram": {
      "type": "circular-flow-gdp",
      "title": "宏观经济循环流量模型与三大GDP核算切面图 (Circular Flow Model & GDP Approaches)",
      "axes": "上环：Product Market（产品市场，核算 C+I+G+NX 总支出） ｜ 下环：Factor Market（要素市场，核算 Wages+Rent+Interest+Profit 总收入）",
      "steps": [
        "1. 辨认内外双环反向流动：内圈实物/要素流（家庭向企业输要素、企业向家庭供商品）与外圈货币流（企业向家庭付要素报酬、家庭向企业付消费支出）方向严格相反且金额相等。",
        "2. 在上半环切取支出法（Expenditure Approach）：汇总流向国内企业产品市场的四大最终购买流——家庭消费 C、企业投资 I（来自金融市场融资）、政府购买 G 与国外净出口（X − M）。",
        "3. 在下半环切取收入法（Income Approach）：汇总企业通过要素市场支付给家庭的工资、地租、利息与利润（加间接税与折旧调整），验证“总支出 ≡ 总收入 ≡ 最终产出总值”。"
      ],
      "caption": "核心口诀：产品市场家庭买、企业卖；要素市场家庭卖、企业买；转移支付、二手货、股票债券与中间品一律挡在 GDP 门外（但券商与二手车商赚取的【当期服务佣金】要计入 GDP！）。"
    },
    "apply": "遇到国民经济核算表计算 GDP 时，先拿铅笔划掉所有干扰行（Transfer payments、Stocks/Bonds、Used goods、Intermediate goods），再把机器投资、新建住宅与存货变动三项合并进 I，最后千万记住减去 Imports（M）！",
    "applySteps": [
      "第一步（划干扰行）：在表格中直接划掉 Government transfer payments / Social Security、Purchases of stocks and bonds、Sales of used goods（仅保留当期佣金服务）。",
      "第二步（凑齐完整投资 I）：把 Business equipment/structures + New residential construction + Changes/Additions in business inventories（注意若存货减少则为负数）全部加进 I。",
      "第三步（代入 C+I+G+X−M 验算）：例：C=$520, 机器=$110, 新房=$40, 存货增加=$15（故 I=$165）, G=$180（剔除转移支付 $95）, X=$65, M=$80 → GDP = 520 + 165 + 180 + 65 − 80 = $850。"
    ],
    "pitfall": "New residential housing and additions to business inventories are ALWAYS counted in Investment (I), whereas buying stocks/bonds and government transfer payments are NEVER counted in GDP（新建住宅与当期新增企业存货永远计入投资 I；购买股票债券与政府转移支付永远不计入 GDP）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 2",
        "TOPIC 2.1 &2.2 The Circular Flow and GDP"
      ]
    }
  },
  "macro:2.2": {
    "goal": "Evaluate when changes in GDP or real GDP per capita understate or overstate changes in true economic output and societal well-being（准确评估在非市场家务转化、地下经济、闲暇增减、环境污染治理及贫富分化情境下，GDP或人均实际GDP对真实产出与社会福利的高估或低估）。",
    "rule": "Real GDP per capita tracks average market output per person, but it understates well-being when household work, underground output, or leisure rises, and can overstate well-being when pollution, disaster-cleanup spending, or income inequality rises（人均实际GDP衡量人均市场产出，但在家务劳动、地下经济或闲暇增加时会低估产出或福利，在污染恶化、治污救灾支出增加或收入高度集中时则会高估社会福利）。",
    "formulas": [
      {
        "label": "人均实际 GDP 计算公式 (Real GDP per Capita)",
        "expr": "Real GDP per capita = Real GDP / Total Population",
        "note": "衡量一国平均生活水平（Standard of living）变化必须同时剔除【物价膨胀（用 Real 而非 Nominal）】与【人口膨胀（用 per capita）】。",
        "latex": [
          "\\text{Real } GDP \\text{ per Capita} = \\frac{\\text{Real } GDP}{\\text{Total Population}}"
        ]
      },
      {
        "label": "GDP 与真实社会福利的五大偏差平衡表 (Five Welfare Gaps of GDP)",
        "expr": "True Well-Being ≈ Market GDP + (Household & Volunteer Work + Leisure) − (Pollution & Resource Depletion) ± Distributional Equity",
        "note": "地下经济（Underground economy）扩大会使官方 GDP【低估（Underestimate）】一国真实生产的商品与服务总量。",
        "latex": [
          "\\text{Well-Being} \\approx \\text{Market } GDP + (\\text{Nonmarket Work} + \\text{Leisure}) - \\text{Pollution}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "家务劳动市场化（Nonmarket-to-Market Shift）如何夸大 GDP 增速？",
        "detail": "阶段1：家长在家自制三餐、照看幼儿 → 创造了真实服务价值，但因无市场交易价格，GDP 记为 $0；阶段2：家长外出雇商业托儿所并点外卖 → 同样的育儿餐饮服务进入市场计价 → 官方 GDP 跃升，【高估】了真实服务总量的实际增长。"
      },
      {
        "title": "环境负外部性与“破窗/治污支出”的福利悖论",
        "detail": "化工厂排污毁坏河流生态或飓风摧毁民宅 → 自然资本与既有财富受损（生活质量 ↓），但 GDP 只记流量产出、不扣减环境与存量资产损失；随后政府与家庭斥巨资买净水设备、清理油污或灾后重建（G ↑, C ↑, I ↑）→ 官方 GDP 反而上升，高估了居民真实福祉。"
      },
      {
        "title": "闲暇时间（Leisure）与收入分配（Income Distribution）的盲区",
        "detail": "① 若国民每周平均工时从 40 小时增至 60 小时，实际 GDP 上升，但牺牲了 20 小时闲暇与身心健康，福利未必同幅改善；② 若人均实际 GDP 增长 10% 全归顶层 1% 富豪所有，底层 90% 家庭实际收入停滞，人均平均值会掩盖中位数生活水平未改善的事实。"
      }
    ],
    "diagram": {
      "type": "circular-flow-gdp",
      "title": "循环流量边界内外的市场产出与非市场福利盲区图 (Market Circular Flow vs. Unmeasured Well-Being)",
      "axes": "圈内：经由 Product & Factor Markets 定价计入 GDP 的市场流量 ｜ 圈外：GDP 无法捕捉的五大真实福利维度",
      "steps": [
        "1. 识别圈内计价边界：唯有通过产品市场或政府采购形成合法货币交易的当期最终产出，才能被国民收入账户捕获进 GDP。",
        "2. 盘点圈外漏计正项（导致 GDP 低估福利/产出）：家庭内部家务育儿、社区无偿志愿劳动、合法未申报的地下现金经济，以及缩短工时换来的闲暇时光（Leisure）。",
        "3. 盘点圈内误计与盲区（导致 GDP 高估福利）：未扣除的空气水源污染与生态退化、灾后清理与治安防卫等“防御性支出”，以及人均均值背后隐藏的贫富差距。"
      ],
      "caption": "经典必背：区分“设计正确的不计入（中间品、二手货、金融证券）”与“作为福利指标的局限性（家务劳动、闲暇、环境污染、地下经济、收入分配）”！"
    },
    "apply": "做 Topic 2.2 选择题时，先看题干问的是“为什么 GDP 作为福利指标有缺陷（Criticized as a measure of well-being）”还是“哪项指标最能代表平均生活水平改善（Real GDP per capita）”，切勿把“不计入中间品/金融交易”误选为 GDP 的缺陷！",
    "applySteps": [
      "第一步（排伪缺陷）：若选项写 'GDP fails to include intermediate goods / financial transactions / used goods'，立刻排除！那些本来就不该计入，算进去反而会重复计算或虚增产出。",
      "第二步（判低估 Understate vs. 高估 Overstate）：家务自给自足增加、地下现金交易扩大、工时缩短闲暇增加 → 官方 GDP 低估真实产出或福利；家务转为市场购买、污染恶化及治污抢险支出激增 → 官方 GDP 增幅高估真实福利改善。",
      "第三步（选最佳生活水平指标）：尽管有上述局限，若在 Nominal GDP、Real GDP、CPI、Nominal GDP per capita、Real GDP per capita 五者中选“最能体现一国生活水平提升的单一指标”，永远选【An increase in real GDP per capita】！"
    ],
    "pitfall": "Excluding intermediate goods, used goods, and financial transactions is NOT a flaw of GDP—it correctly prevents double counting; true welfare limitations of GDP are omitting household work, leisure, underground activity, environmental damage, and income distribution（剔除中间品、二手货与金融交易是为了防止重复计算而非GDP的缺陷；GDP真正的福利局限性是遗漏家务劳动、闲暇、地下经济、环境损耗与收入分配）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 2",
        "TOPIC 2.1 &2.2 The Circular Flow and GDP"
      ]
    }
  },
  "macro:2.3": {
    "goal": "Compute UR and LFPR accurately, trace how discouraged and part-time workers bias official unemployment statistics, and distinguish frictional, structural, and cyclical unemployment relative to the NRU（精确计算失业率与劳动力参与率，推导丧失信心工人与兼职者对官方失业率的偏差影响，并区分三类失业与自然失业率的关系）。",
    "rule": "UR = (U / LF) × 100% and LFPR = (LF / Working-Age Population) × 100%, excluding discouraged workers from LF; at full employment, cyclical unemployment is zero and actual unemployment equals NRU = Frictional + Structural（失业率以劳动力为分母且剔除放弃求职者；充分就业意味着周期性失业为零，实际失业率等于摩擦性与结构性失业率之和）。",
    "formulas": [
      {
        "label": "劳动力、失业率与劳动力参与率三大公式 (Core Labor Market Formulas)",
        "expr": "LF = E + U ｜ UR = (U / LF) × 100% ｜ LFPR = (LF / Working-Age Population) × 100%",
        "note": "Employed (E) = 全职就业 + 兼职就业（含想找全职却只能干兼职者）；Not in LF = 退休人员 + 全日制不求职学生 + 全职家务/义工 + 丧失信心的工人（Discouraged workers）。",
        "latex": [
          "LF = E + U, \\qquad UR = \\frac{U}{LF} \\times 100\\%, \\qquad LFPR = \\frac{LF}{\\text{Working-Age Pop.}} \\times 100\\%"
        ]
      },
      {
        "label": "自然失业率与实际失业率分解恒等式 (NRU & Actual Unemployment Identity)",
        "expr": "NRU = Frictional UR + Structural UR ｜ Actual UR = NRU + Cyclical UR",
        "note": "经济衰退时 Cyclical UR > 0（Actual UR > NRU）；充分就业时 Cyclical UR = 0（Actual UR = NRU）；经济过热超负荷运转时 Cyclical UR < 0（Actual UR < NRU）。",
        "latex": [
          "NRU = u_{\\text{frictional}} + u_{\\text{structural}}, \\qquad u_{\\text{actual}} = NRU + u_{\\text{cyclical}}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "丧失信心工人（Discouraged Workers）引发的“失业率假摔/假升”悖论",
        "detail": "设初始 U = 10, LF = 100（UR = 10%）。衰退加剧使 2 名失业者心灰意冷放弃求职（变成 Discouraged workers）→ 他们同时退出 U 和 LF → 新 U = 8, 新 LF = 98 → 新 UR = 8/98 ≈ 8.16% < 10%（UR 与 LFPR 双双下降）！反之经济刚复苏时，这 2 人重返求职大军但尚未签约 → U 与 LF 同增 → 官方 UR 反而会短暂上升！"
      },
      {
        "title": "官方失业率为何低估（Understate）真实就业不足？",
        "detail": "两大根源：① 放弃求职的 Discouraged workers 实际上渴望工作却被直接剔除出失业统计；② 被迫缩短工时的非自愿兼职者（Involuntary part-time workers）或大材小用者（Underemployed）在统计中被视同全职充分就业。"
      },
      {
        "title": "三类失业的精准场景识别与 NRU 长期移动因素",
        "detail": "① 应届毕业找首份工作、辞职搬家找更好岗位 → Frictional；② 机器人/AI软件取代流水线与绘图员、传统煤矿萎缩技能过时、最低工资高于均衡工资 → Structural；③ 宏观总需求下滑、经济衰退裁员 → Cyclical。在线招聘平台普及或失业救济金下调会缩短求职期（Frictional ↓ → NRU ↓）；职业再培训提升技能匹配度也会降低 NRU（Structural ↓ → NRU ↓）。"
      }
    ],
    "diagram": {
      "type": "unemployment-breakdown",
      "title": "适龄人口分层树状图与三类失业构成模型 (Population Breakdown & NRU Composition)",
      "axes": "左树：Working-Age Population → [Labor Force (E + U)] vs. [Not in LF] ｜ 右柱：Actual UR = [NRU (Frictional + Structural)] + Cyclical",
      "steps": [
        "1. 先切第一刀算 LFPR：将适龄人口分为进入劳动力市场的 Labor Force（全职E + 兼职E + 积极求职U）与非劳动力人口（退休、全职学生、家务义工、Discouraged workers），LF ÷ 适龄人口 = LFPR。",
        "2. 再切第二刀算 UR：仅在 Labor Force 内部，用积极找工作的无业人数 U 除以 LF（绝不除以总人口），得到官方失业率 UR。",
        "3. 对照 NRU 基准线判宏观冷热：将实际失业率与自然失业率（NRU = Frictional + Structural）对比——高出 NRU 的部分即为衰退造成的正周期性失业（Cyclical > 0）。"
      ],
      "caption": "必考金句：Full employment means ZERO cyclical unemployment, NOT zero total unemployment（充分就业等于零周期性失业，绝不等于零总失业）！"
    },
    "apply": "做人口统计表计算题时，严格只挑【全职 + 兼职】求和得 E，只挑【无工作且积极找工作】得 U，先算出 LF = E + U 写在草稿纸最醒目处，再分别套 UR 与 LFPR 公式。",
    "applySteps": [
      "第一步（精准归类）：圈出全职（如 115M）+ 兼职（哪怕写着 seeking full-time 的 18M 也照算 E！）→ E = 133M；圈出无业且积极求职者 U = 7M；把 Discouraged workers（5M）和退休学生（55M）划入 Not in LF。",
      "第二步（算 LF、UR、LFPR）：LF = E + U = 133M + 7M = 140M；UR = (7M / 140M) × 100% = 5.0%；LFPR = (140M / 200M) × 100% = 70.0%。",
      "第三步（判人员流动冲击）：例：若兼职者辞掉兼职去全职找工作（从 E 转入 U），则 LF 不变、U 上升 → UR 上升；若失业者心灰意冷停止找工作（从 U 转入 Not in LF），则 E 不变、U 与 LF 同减 → UR 与 LFPR 同时下降！"
    ],
    "pitfall": "Part-time workers seeking full-time jobs are counted as fully employed, and discouraged workers are excluded from the labor force entirely—so when unemployed workers become discouraged and stop searching, the official unemployment rate actually FALLS（想找全职的兼职者仍算就业，放弃求职的气馁工人完全不算劳动力；因此失业者放弃找工作反而会使官方失业率下降）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 2",
        "TOPIC 2.3 Unemployment"
      ]
    }
  },
  "macro:2.4": {
    "goal": "Compute CPI values and multi-year inflation rates from market-basket tables, separate disinflation from deflation, and explain why fixed-basket biases make CPI overstate true inflation（根据市场篮子表准确计算CPI与跨期通胀率，严格区分反通胀与通缩，并阐明固定篮子三大偏差为何导致CPI高估真实生活成本涨幅）。",
    "rule": "CPI fixes quantities at the base-year basket (Base-Year CPI = 100), inflation equals the percentage change in CPI [(CPI₂ − CPI₁) / CPI₁ × 100%], and fixed-basket CPI systematically overstates true cost-of-living inflation due to substitution, quality, and new-goods biases（CPI锁定基期篮子数量，通胀率等于CPI的环比变动百分比，且固定篮子设计使CPI系统性高估真实生活成本通胀）。",
    "formulas": [
      {
        "label": "消费者价格指数 CPI 计算公式 (Consumer Price Index Formula)",
        "expr": "CPI_t = [ Σ(P_t × Q_base) / Σ(P_base × Q_base) ] × 100   (Base-Year CPI ≡ 100)",
        "note": "注意：CPI 最终写成纯数字（如 125 或 150），【不带 $ 符号也不带 % 号】！基年分子等于分母，故基年 CPI 永远等于 100。",
        "latex": [
          "CPI_t = \\frac{\\sum (P_t \\times Q_{\\text{base}})}{\\sum (P_{\\text{base}} \\times Q_{\\text{base}})} \\times 100 \\qquad (CPI_{\\text{base}} \\equiv 100)"
        ]
      },
      {
        "label": "通货膨胀率百分比变动公式 (Annual Inflation Rate Formula)",
        "expr": "Inflation Rate (π) = [ (CPI_new − CPI_old) / CPI_old ] × 100%",
        "note": "跨期换算等值购买力公式：当年与过去某年等购买力的名义金额 = Old Dollar Amount × (CPI_current / CPI_old)。",
        "latex": [
          "\\pi = \\frac{CPI_{\\text{new}} - CPI_{\\text{old}}}{CPI_{\\text{old}}} \\times 100\\%"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "Inflation vs. Disinflation vs. Deflation 的物价轨迹判别",
        "detail": "看各年 CPI 走势：200 → 220（π = +10%）→ 231（π = +5%）→ 235.62（π = +2%）→ 230.91（π = −2%）。第1到第2年为 Inflation；第2到第4年 CPI 一直在升高但增速从 10% 降至 2%，属于【Disinflation（通胀放缓，物价仍涨）】；第4到第5年 CPI 从 235.62 跌至 230.91（π < 0），才真正进入【Deflation（通货紧缩）】！"
      },
      {
        "title": "替代偏差（Substitution Bias）为何必然导致 CPI 高估生活成本？",
        "detail": "霜冻使橙子价格翻倍而苹果价格不变 → 理性家庭立刻少买橙子、多买苹果以维持同等营养效用，实际菜篮子支出增幅很小 → 但 CPI 算法死板假定家庭仍按基年原数量硬买高价橙子 → 算出的 CPI 涨幅显著高于消费者维持原生活水平实际所需的支出增幅（Overstates true cost of living）。"
      },
      {
        "title": "质量改进偏差（Quality Bias）与新产品偏差（New Goods Bias）",
        "detail": "① 新款笔记本电脑售价涨 10%，但算力与续航翻倍（单位性能实际降价），CPI 若直接把 10% 全记为涨价就会高估通胀；② 新发明商品上市初期极贵、普及后大幅降价，固定篮子滞后纳入该新产品，错失其早期大幅降价红利，同样高估通胀。"
      }
    ],
    "diagram": {
      "type": "cpi-inflation-fisher",
      "title": "固定篮子CPI指数构建、通胀率与实际变量平减逻辑图 (CPI Market Basket & Inflation Measurement)",
      "axes": "左端：固定基期篮子 Q_base × 各年价格 P_t → 中端：CPI_t 指数化（基年=100） → 右端：环比增长率 π = %ΔCPI",
      "steps": [
        "1. 锁死篮子数量算总价：无论表格给了多少年的数量，计算 CPI 时一律只取题干指定的固定市场篮子数量（通常为基年数量 Q_base），分别乘以基年价格与目标年价格求出篮子总成本。",
        "2. 除以基年成本乘100化为指数：将各年篮子成本除以【基年篮子成本】再乘 100 得到各年 CPI（务必核验基年 CPI = 100，若某年 CPI = 95 则代表相比基年通缩了 5%）。",
        "3. 用“新减旧除以旧”算区间通胀率：求任意第 t−1 年到第 t 年的通胀率时，务必以第 t−1 年的 CPI_old 为分母计算百分比变化，切勿直接相减。"
      ],
      "caption": "固定考法结论：CPI 的三大偏差（Substitution / Quality / New goods）方向高度一致——全部导致 CPI【高估（Overstate）】真实生活成本通胀率！"
    },
    "apply": "遇到市场篮子表格题，分两步稳拿满分：① 先算各年篮子总花费并化为 CPI；② 看清题干问的是“第 X 年的 CPI 指数是多少”还是“第 X−1 年到第 X 年的 Inflation Rate 是百分之几”！",
    "applySteps": [
      "第一步（算各年固定篮子花费）：例：固定篮子含 10 条面包 + 5 磅咖啡。Year 1（基年，$3 与 $10）花费 = 10×3 + 5×10 = $80；Year 2（$4 与 $12）花费 = 10×4 + 5×12 = $100；Year 3（$5 与 $14）花费 = 10×5 + 5×14 = $120。",
      "第二步（化为各年 CPI）：CPI₁ = (80/80)×100 = 100；CPI₂ = (100/80)×100 = 125；CPI₃ = (120/80)×100 = 150。",
      "第三步（算非基年跨期通胀率）：Year 2 到 Year 3 的通胀率 = [(150 − 125) / 125] × 100% = (25 / 125) × 100% = 20%（也可直接用篮子花费算：(120 − 100) / 100 = 20%，绝不能写成 150 − 125 = 25%！）。"
    ],
    "pitfall": "Never subtract CPI₂ − CPI₁ to find the inflation rate when CPI₁ is not 100—always divide by the starting year's CPI: [(CPI₂ − CPI₁) / CPI₁] × 100%（当起始年CPI不等于100时，切勿直接用两个CPI相减当通胀率，必须除以起始年CPI计算百分比变化）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 2",
        "TOPIC 2.4 &2.5&2.6 Price Indices and Inflation"
      ]
    }
  },
  "macro:2.5": {
    "goal": "Calculate real wages and ex-ante versus ex-post real interest rates, classify menu/shoe-leather/unit-of-account costs, and pinpoint winners and losers under unexpected inflation or deflation（精确计算实际工资与事前/事后实际利率，区分菜单成本与皮鞋成本，并准确判定意外通胀或意外通缩下的受益方与受损方）。",
    "rule": "Real growth ≈ Nominal growth − Inflation (r ≈ i − π); unexpected higher inflation (π_actual > π_expected) lowers the realized real interest rate—helping fixed-rate borrowers and hurting fixed-rate lenders and fixed-income earners—whereas unexpected disinflation or deflation (π_actual < π_expected) helps lenders and hurts borrowers（实际变量变化约等于名义变量减去通胀率；实际通胀高于预期会压低事后实际利率，利好固定利率借款人而损害贷款人与固定收入者；实际通胀低于预期或意外通缩则利好贷款人而损害借款人）。",
    "formulas": [
      {
        "label": "费雪方程式：事前预期 vs. 事后实现实际利率 (Ex-Ante vs. Ex-Post Fisher Equation)",
        "expr": "Expected Real Rate: r_e ≈ i − π_expected ｜ Realized (Actual) Real Rate: r_actual ≈ i − π_actual",
        "note": "对比法则：当 π_actual > π_expected 时，r_actual < r_e（借款人用缩水的廉价货币还债而获益，贷款人实际回报缩水甚至变负而受损）。",
        "latex": [
          "r_e \\approx i - \\pi^e, \\qquad r_{\\text{actual}} \\approx i - \\pi_{\\text{actual}}"
        ]
      },
      {
        "label": "实际工资水平与实际工资增长率公式 (Real Wage Level & Growth Formula)",
        "expr": "Real Wage = (Nominal Wage / CPI) × 100 ｜ %ΔReal Wage ≈ %ΔNominal Wage − Inflation Rate (π)",
        "note": "例：名义工资从 $80,000 涨到 $84,800（+6%），同期 CPI 从 200 涨到 218（π = +9%），则实际工资变化 ≈ +6% − 9% = −3%（实际购买力下降 3%）。",
        "latex": [
          "\\text{Real Wage} = \\frac{\\text{Nominal Wage}}{CPI} \\times 100, \\qquad \\%\\Delta \\text{Real Wage} \\approx \\%\\Delta \\text{Nominal Wage} - \\pi"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "未预期高通胀（π_actual > π_expected）的财富再分配链条",
        "detail": "银行与房贷客户预期 π_e = 2%，约定固定名义利率 i = 6%（双方预期真实利率 r_e = 4%）→ 随后突发通胀使 π_actual = 8% → 事后真实利率暴跌至 r_actual = 6% − 8% = −2% → 借款人（Borrower / Debtor）归还的固定月供真实购买力大幅缩水而大赚；银行贷款人（Lender / Creditor）、现金储户与领固定名义养老金者遭受真实购买力损失。"
      },
      {
        "title": "未预期通缩或低于预期的通胀（π_actual < π_expected）的反向再分配",
        "detail": "同样约定固定名义利率 i = 6%（预期 π_e = 2%, r_e = 4%），若经济陷入意外通货紧缩 π_actual = −3% → 事后真实利率飙升至 r_actual = 6% − (−3%) = +9%！→ 每 1 元债务的真实购买力变贵，未违约的固定利率借款人（Borrowers/Indebted firms）负担剧增而受损；贷款人（Lenders）与领固定名义退休金者的实际购买力大增而受益。"
      },
      {
        "title": "即使通胀被完全预期（π_actual = π_expected）仍无法消除的三大效率成本",
        "detail": "即便借贷双方提前把预期通胀加进名义利率（消除了财富任意转移），高通胀依然会制造：① Shoe-leather costs（为减少现金持有频繁跑银行理财的交易损耗）；② Menu costs（商家频繁改价贴签的耗费）；③ Unit-of-account distortion（货币标尺失真干扰长期投资与税档核算）。"
      }
    ],
    "diagram": {
      "type": "cpi-inflation-fisher",
      "title": "费雪方程式与意外通胀借贷财富转移机制图 (Fisher Equation & Wealth Redistribution)",
      "axes": "左栏：Nominal Rate (i) = r_expected + π_expected ｜ 右栏：对比 π_actual 与 π_expected 判定 r_actual 偏离与借贷输赢",
      "steps": [
        "1. 算事前契约基准（Ex-ante）：从贷款合同给定的固定名义利率 i 中减去签约时的预期通胀率 π_expected，得出借贷双方原本同意的预期实际利率 r_e。",
        "2. 算事后真实结果（Ex-post）：用同一个固定名义利率 i 减去真实发生的实际通胀率 π_actual（注意若发生通缩 π_actual < 0，减负数等于加正数！），得出实际实现的 r_actual。",
        "3. 比大小判输赢：若 r_actual < r_e（即 π_actual > π_expected）→ Fixed-rate Borrowers Win, Lenders Lose；若 r_actual > r_e（即 π_actual < π_expected）→ Fixed-rate Lenders Win, Borrowers Lose。"
      ],
      "caption": "秒杀记忆：意外通胀帮“欠钱的人（Fixed-rate borrowers/debtors）”；意外通缩帮“借钱给别人的人（Lenders/creditors）和拿固定死工资/养老金的人”！"
    },
    "apply": "做通胀损益题时，先在草稿纸上写出 `r_e = i − π_e` 和 `r_actual = i − π_actual` 两个数字直接比大小；做实际工资题时，先把名义工资和 CPI 各自化成增长百分比再做减法！",
    "applySteps": [
      "第一步（紧盯 Fixed vs. Adjustable）：确认合同是【固定名义利率（Fixed nominal rate）】或【固定名义养老金/工资】；若是随 CPI 自动上浮的指数化养老金（COLA）或浮动利率贷款，则受意外通胀冲击极小。",
      "第二步（代入费雪公式验正负）：例：i = 6%, π_e = 2%（r_e = 4%）；若实际通胀 π_actual = 8% → r_actual = 6% − 8% = −2% < 4% → 借款人（Borrower）大赚，银行（Lender）大亏。",
      "第三步（核算实际工资涨跌）：例：名义年薪 $80,000 → $84,800（涨幅 = 4,800/80,000 = +6%）；CPI 200 → 218（通胀率 = 18/200 = +9%）→ %ΔReal Salary ≈ 6% − 9% = −3%（别被涨薪 $4,800 的表象骗了，实际购买力降了 3%！）。"
    ],
    "pitfall": "When actual inflation is positive but LOWER than expected inflation (e.g., expected 6%, actual 2%), fixed-rate LENDERS gain and borrowers lose because the realized real interest rate exceeds the expected real interest rate（当实际通胀虽为正数但【低于预期通胀】时，事后实际利率高于预期实际利率，此时固定利率【贷款人获益、借款人受损】，切勿死背“只要有通胀借款人就赢”）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 2",
        "TOPIC 2.4 &2.5&2.6 Price Indices and Inflation"
      ]
    }
  },
  "macro:2.6": {
    "goal": "Compute Nominal GDP, Real GDP, and the GDP Deflator from multi-year production data or growth rates, and distinguish price shocks that move the CPI from those that move the GDP deflator（根据多年期产销表或增长率精确计算名义GDP、实际GDP与GDP平减指数，并区分仅影响CPI与仅影响GDP平减指数的价格冲击）。",
    "rule": "Real GDP locks prices at base-year levels [Σ(P_base × Q_t)], GDP Deflator = (Nominal GDP / Real GDP) × 100, and Real GDP = (Nominal GDP / GDP Deflator) × 100; in the base year, Nominal GDP = Real GDP and Deflator = 100（实际GDP固定使用基年价格乘当期产量；GDP平减指数等于名义GDP除以实际GDP乘100；基年名义GDP恒等于实际GDP且平减指数恒为100）。",
    "formulas": [
      {
        "label": "名义 GDP 与实际 GDP 表格核算法 (Table Calculation Formulas)",
        "expr": "Nominal GDP_t = Σ (P_t × Q_t) ｜ Real GDP_t = Σ (P_base × Q_t)   (In Base Year: Nominal GDP ≡ Real GDP)",
        "note": "口诀：Nominal 是“当年价 × 当年量”；Real 是“基年价 × 当年量（锁价看量）”！（对比 CPI 篮子是“当年价 × 基年量（锁量看价）”）。",
        "latex": [
          "\\text{Nominal } GDP_t = \\sum (P_t \\times Q_t), \\qquad \\text{Real } GDP_t = \\sum (P_{\\text{base}} \\times Q_t)"
        ]
      },
      {
        "label": "GDP 平减指数与名义转实际互换公式 (GDP Deflator & Deflating Formula)",
        "expr": "GDP Deflator = (Nominal GDP / Real GDP) × 100  ⇔  Real GDP = (Nominal GDP / GDP Deflator) × 100",
        "note": "若某年 GDP Deflator < 100（如 96），说明该年总体物价水平相比基年下跌了 4%（此时 Real GDP > Nominal GDP）；若 > 100（如 125），说明相比基年上涨了 25%（此时 Real GDP < Nominal GDP）。",
        "latex": [
          "GDP \\text{ Deflator} = \\frac{\\text{Nominal } GDP}{\\text{Real } GDP} \\times 100 \\;\\Longleftrightarrow\\; \\text{Real } GDP = \\frac{\\text{Nominal } GDP}{GDP \\text{ Deflator}} \\times 100"
        ]
      },
      {
        "label": "名义 GDP、实际 GDP 与通胀率近似增长率恒等式 (Growth Rate Approximation)",
        "expr": "%Δ Nominal GDP ≈ %Δ Real GDP + %Δ GDP Deflator (Inflation Rate π)",
        "note": "例：某年名义 GDP 增长 11%，实际 GDP 增长 4%，则当年通胀率 ≈ 11% − 4% = 7%；若名义 GDP 增长 8% 而平减指数上涨 10%，则实际 GDP 增长率 ≈ 8% − 10% = −2%（实际产出萎缩）！",
        "latex": [
          "\\%\\Delta \\text{Nominal } GDP \\approx \\%\\Delta \\text{Real } GDP + \\pi"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么名义 GDP 上升不一定代表经济增长？",
        "detail": "名义 GDP（P_t × Q_t）可能纯粹由通货膨胀（P_t ↑ 而 Q_t 不变甚至下降）推高。唯有剔除价格变动后的实际 GDP（P_base × Q_t）上升，才证明该国实际生产的商品与服务物理总量真正实现了增长。"
      },
      {
        "title": "GDP Deflator 与 CPI 的三大核心结构差异对比",
        "detail": "① 覆盖范围：GDP Deflator 覆盖国内生产的全部 C+I+G+X（含企业重型机械、政府军舰、出口品，【不含进口品 M】）；CPI 仅覆盖城市家庭购买的消费品与服务（【包含进口消费品】，不含工业投资品与军工采购）。② 权重更新：CPI 锁死基年固定数量篮子；GDP Deflator 随每年实际生产的商品组合自动更新权重。"
      },
      {
        "title": "用 GDP 平减指数判断跨期通胀与通缩",
        "detail": "比较相邻两年的 GDP Deflator：若从 2024 年的 110 降至 2025 年的 99，百分比变化为 (99 − 110) / 110 = −10%，说明 2025 年发生了 10% 的通货紧缩（Deflation）；千万不要看 99 接近 100 就误以为物价没怎么跌，必须跟上一年（110）比！"
      }
    ],
    "diagram": {
      "type": "cpi-inflation-fisher",
      "title": "名义GDP、实际GDP与GDP平减指数三角换算图 (Nominal GDP, Real GDP & GDP Deflator Conversion)",
      "axes": "顶角：Nominal GDP (P_t × Q_t) ｜ 左底角：Real GDP (P_base × Q_t) ｜ 右底角：GDP Deflator [(Nominal / Real) × 100]",
      "steps": [
        "1. 表格求值先标清角标：在表头标出 P₁, Q₁（基年）与 P₂, Q₂（目标年），用 P₂×Q₂ 求和得 Nominal GDP₂，用【P₁×Q₂】求和得 Real GDP₂。",
        "2. 核验基年基准线：基年当年 Nominal GDP₁ = Real GDP₁，故基年 GDP Deflator 恒为 100；非基年将 Nominal ÷ Real × 100 得出平减指数。",
        "3. 逆向平减求真实增速：已知多年名义 GDP 与各年平减指数时，先逐年算 `Real GDP = (Nominal / Deflator) × 100` 统一折算为基年不变美元，再算真实产出的百分比变化。"
      ],
      "caption": "终极防混口诀：Real GDP 锁基年【价格】（P₁ × Q₂）；CPI 篮子锁基年【数量】（P₂ × Q₁）；进口消费品涨价只动 CPI 不动 GDP Deflator！"
    },
    "apply": "做两商品两年期表格题时，把 `P₁ × Q₂` 四个字先写在表格旁边再动笔乘，彻底封印把 `P₂ × Q₁` 当实际 GDP 的常见失误！",
    "applySteps": [
      "第一步（算当年名义 GDP₂）：用 Year 2 价格乘 Year 2 产量求和。例：涡轮机（$13 × 30 = $390）+ 软件许可（$6 × 40 = $240）→ Nominal GDP₂ = $630。",
      "第二步（锁基年价算实际 GDP₂）：用基年 Year 1 价格乘 Year 2 产量求和。例：涡轮机（$10 × 30 = $300）+ 软件许可（$5 × 40 = $200）→ Real GDP₂ = $500。",
      "第三步（算平减指数或逆推实际 GDP）：GDP Deflator₂ = ($630 / $500) × 100 = 126（表明国内产出总体物价相比基年上涨了 26%）。"
    ],
    "pitfall": "Do NOT multiply Year 2 prices by Year 1 quantities when calculating Year 2 Real GDP—Real GDP always multiplies BASE-YEAR prices (P₁) by CURRENT-YEAR quantities (Q₂)（计算第2年实际GDP时切勿用第2年价格乘第1年产量；实际GDP永远是用【基年价格 P₁】乘以【当年产量 Q₂】）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 2",
        "TOPIC 2.4 &2.5&2.6 Price Indices and Inflation"
      ]
    }
  },
  "macro:2.7": {
    "goal": "Read business-cycle diagrams and GDP time-series tables to identify phases, turning points, output-gap signs and magnitudes, and whether actual unemployment is above, equal to, or below the NRU（读取经济周期图与GDP时间序列表，准确识别周期阶段、转折点、产出缺口正负与大小，并判定实际失业率高于、等于还是低于自然失业率）。",
    "rule": "Output Gap = Actual Real GDP (Y) − Potential Real GDP (Yf): on the potential trend line Y = Yf and u = NRU; above the trend line (positive/inflationary gap) Y > Yf and u < NRU; below the trend line (negative/recessionary gap) Y < Yf and u > NRU（产出缺口等于实际GDP减潜在GDP：趋势线上 u = NRU；趋势线上方为正/通胀缺口且 u < NRU；趋势线下方为负/衰退缺口且 u > NRU）。",
    "formulas": [
      {
        "label": "产出缺口计算公式与符号判据 (Output Gap Formula & Sign Rule)",
        "expr": "Output Gap = Actual Real GDP (Y) − Potential Real GDP (Y_f)",
        "note": "Y − Y_f > 0 → Positive / Inflationary Output Gap（经济过热）；Y − Y_f < 0 → Negative / Recessionary Output Gap（产能闲置）。",
        "latex": [
          "\\text{Output Gap} = Y_{\\text{actual}} - Y_f"
        ]
      },
      {
        "label": "产出位置与失业率反向映射铁律 (Output Gap ↔ Unemployment Mapping)",
        "expr": "Y > Y_f ↔ u < NRU (Cyclical < 0) ｜ Y = Y_f ↔ u = NRU (Cyclical = 0) ｜ Y < Y_f ↔ u > NRU (Cyclical > 0)",
        "note": "切记：产出（Y）与失业率（u）永远呈【反向镜像关系】！产出在趋势线上方 → 失业率必在 NRU 下方；产出在趋势线下方 → 失业率必在 NRU 上方！",
        "latex": [
          "Y > Y_f \\Longleftrightarrow u < NRU, \\qquad Y = Y_f \\Longleftrightarrow u = NRU, \\qquad Y < Y_f \\Longleftrightarrow u > NRU"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "经济周期四节点严格时序：Expansion → Peak → Contraction (Recession) → Trough",
        "detail": "扩张期（Expansion）总需求或生产扩张带动实际 GDP 上升、失业率回落 → 抵达上转折点波峰（Peak）→ 转入收缩/衰退期（Contraction/Recession），实际 GDP 连续下滑、企业裁员使周期性失业飙升 → 跌至下转折点波谷（Trough，产出缺口最负、失业率最高）→ 随后开启新一轮复苏扩张。"
      },
      {
        "title": "为什么潜在产出趋势线（Potential Output Trend Line）向右上方倾斜？",
        "detail": "虽然短期内总需求与总供给冲击造成波浪形商业周期起伏，但长期来看人口与劳动力增长、实物资本与人力资本积累以及技术进步不断提升一国充分就业产能（对应 PPC 持续外移），因此潜在产出趋势线稳定向右上方倾斜。"
      },
      {
        "title": "破解“早期复苏期（Early Expansion）”的高频考场陷阱",
        "detail": "区分两个维度：①【斜率方向】定阶段（Y 比去年升 = Expansion；Y 比去年降 = Contraction）；②【相对趋势线高低】定缺口与失业率（Y < Yf = Negative gap & u > NRU；Y > Yf = Positive gap & u < NRU）。刚过 Trough 向上爬升但尚未跨过趋势线时，【既是 Expansion，又是 Negative Output Gap（u > NRU）】！"
      }
    ],
    "diagram": {
      "type": "business-cycle-gaps",
      "title": "经济周期四阶段、潜在产出趋势线与正负产出缺口图 (Business Cycle Phases & Output Gaps)",
      "axes": "横轴（X-axis）：Time（时间） ｜ 纵轴（Y-axis）：Real GDP（实际国内生产总值），含斜向上直线 Potential Output 与波浪线 Actual Real GDP",
      "steps": [
        "1. 先看波浪线与趋势线交点：凡是波浪线（Actual Real GDP）与斜向上直线（Potential Real GDP）相交的点，产出缺口为 0，周期性失业为 0，实际失业率严格等于自然失业率（u = NRU）。",
        "2. 看趋势线上方波峰区（Y > Yf）：波浪线拱起于趋势线上方的垂直距离即为 Positive / Inflationary Output Gap，在最高转折点 Peak 处经济最热，实际失业率低于自然失业率（u < NRU）。",
        "3. 看趋势线下方波谷区（Y < Yf）：波浪线凹陷于趋势线下方的垂直距离即为 Negative / Recessionary Output Gap，在最低转折点 Trough 处产能闲置最严重，实际失业率显著高于自然失业率（u > NRU）。"
      ],
      "caption": "一眼判题口诀：涨跌看波浪斜率（升=扩张，降=衰退，顶=Peak，底=Trough）；失业看趋势线上下（线上 u=NRU，上方 u<NRU，下方 u>NRU）！"
    },
    "apply": "做经济周期图或表格题时，养成“两列分开判”的习惯：第一列比 `Y_t` 与 `Y_{t-1}` 定阶段/转折点；第二列比 `Y_t` 与 `Y_f` 定产出缺口和 `u` 与 `NRU` 的大小关系！",
    "applySteps": [
      "第一步（比前后年 Y 定阶段）：例：Actual Real GDP 依次为 $1,040B → $1,020B → $990B → $1,030B → $1,080B。Year 1→3 下降为 Contraction，Year 3（$990B）触底反弹为 Trough（波谷），Year 3→5 上升为 Expansion。",
      "第二步（比同一年 Y 与 Yf 定缺口）：若 Year 3 的 Potential GDP 为 $1,040B，则 Year 3 产出缺口 = $990B − $1,040B = −$50B（$50B 负产出缺口/衰退缺口）。",
      "第三步（反向映射判失业率）：若已知 NRU = 4.5%，因 Year 3 的 Y（$990B）< Yf（$1,040B），故 Year 3 存在正周期性失业，实际失业率必定 > 4.5%（同理 Year 4 虽已回升至 $1,030B，但仍低于当年潜在产出 $1,060B，故 Year 4 实际失业率依然 > 4.5%！）。"
    ],
    "pitfall": "At a business-cycle peak, actual unemployment is BELOW the NRU (not zero and not equal to NRU); actual unemployment equals the NRU ONLY where the actual real GDP curve crosses the potential output trend line（在经济周期波峰处，实际失业率低于自然失业率而非等于0或等于NRU；唯有实际GDP曲线与潜在产出趋势线相交时，实际失业率才等于NRU）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 2",
        "TOPIC 2.7 Business Cycles"
      ]
    }
  },
  "macro:3.1": {
    "goal": "Explain the three macroeconomic reasons for the downward-sloping AD curve and identify whether shocks cause a movement along AD or a shift of AD（掌握 AD 向右下倾斜的三大宏观机制，准确区分沿 AD 移动与 AD 整条平移）。",
    "rule": "A change in the aggregate price level (PL) causes a movement along the AD curve via wealth, interest rate, and exchange rate effects; any non-price-level change in C, I, G, or Xn shifts the entire AD curve（总体物价 PL 变动引起沿 AD 曲线移动；非物价因素引起的 C、I、G、Xn 变动使 AD 整条平移）。",
    "formulas": [
      {
        "label": "总需求支出构成恒等式 (Components of Aggregate Demand)",
        "expr": "AD = C + I + G + Xn = C + I + G + (X − M)",
        "note": "C 为居民消费，I 为企业总私人国内投资（新设备厂房 + 新建住宅 + 存货增加），G 为政府购买（不含转移支付），Xn 为出口减进口。",
        "latex": [
          "AD = C + I + G + X_n = C + I + G + (X - M)"
        ]
      },
      {
        "label": "AD 曲线向右下倾斜的三大传导链 (Three Reasons AD Slopes Downward)",
        "expr": "PL ↑ → ① Real Wealth ↓ → C ↓ ｜ ② MD ↑ → i ↑ → I & C ↓ ｜ ③ Domestic Goods Pricier / Currency Appreciates → Xn ↓",
        "note": "三条路径的起点都是总体价格水平（PL）变动，终点都是实际总产出需求量（Real GDP demanded）反向变动，属于沿 AD 曲线的点动。",
        "latex": [
          "PL \\uparrow \\;\\Longrightarrow\\; \\text{1. Real Wealth}\\downarrow (C\\downarrow), \\quad \\text{2. } MD\\uparrow \\Rightarrow i\\uparrow (I\\downarrow), \\quad \\text{3. } e\\uparrow (X_n\\downarrow)"
        ]
      },
      {
        "label": "AD 曲线左右平移判别法则 (Shifters of AD)",
        "expr": "在给定 PL 下：C ↑, I ↑, G ↑, 或 Xn ↑ → AD 向右平移 ｜ C ↓, I ↓, G ↓, 或 Xn ↓ → AD 向左平移",
        "note": "扩张性财政政策（G ↑ 或 T ↓）和扩张性货币政策（利率 ↓）均通过刺激上述支出项使 AD 右移。",
        "latex": [
          "\\text{At given } PL: \\quad C, I, G, X_n \\uparrow \\Longrightarrow AD \\text{ shifts Right}; \\qquad C, I, G, X_n \\downarrow \\Longrightarrow AD \\text{ shifts Left}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "实际财富效应（Real Wealth / Real Balances Effect）",
        "detail": "当总体价格水平 PL 上升时，居民手中持有的现金、银行存款等固定名义面值资产的实际购买力（Real purchasing power）缩水，家庭感到实际财富减少，从而削减消费支出（C ↓），沿 AD 曲线向左上方移动。"
      },
      {
        "title": "利率效应（Interest Rate Effect）",
        "detail": "当总体价格水平 PL 上升时，企业和家庭购买同样一篮子商品需要持有更多交易货币（Money Demand 右移），在货币供给不变时推高名义利率（i ↑）；借贷成本上升直接抑制企业投资（I ↓）及居民买车买房等信贷消费（C ↓）。"
      },
      {
        "title": "汇率/外国购买效应（Exchange Rate / Foreign Purchases Effect）",
        "detail": "当本国价格水平 PL 上升（且由此推高本国利率吸引外资流入令本币升值）时，本国商品对外国买家而言变贵（Exports X ↓），而外国进口商品对本国居民而言相对变便宜（Imports M ↑），净出口（Xn = X − M）下降。"
      },
      {
        "title": "四大支出分项的核心平移驱动力（Non-Price-Level Shifters）",
        "detail": "① C：消费者信心、家庭净财富（房价/股价）、个人所得税与转移支付；② I：企业预期回报率、实际利率、公司税/投资税收抵免；③ G：政府基建与防务采购；④ Xn：贸易伙伴国民收入（外国繁荣 → 本国 X ↑ → AD 右移）与外汇市场汇率变动。"
      }
    ],
    "diagram": {
      "type": "ad-downward-shifts",
      "title": "总需求曲线的沿线移动与整条平移 (Aggregate Demand: Movement vs. Shift)",
      "axes": "纵轴：Aggregate Price Level (PL，总体价格水平) ｜ 横轴：Real GDP (Y，实际国内生产总值)",
      "steps": [
        "1. 检查纵轴变量（PL）：若题干仅给出总体物价水平上升或下降，只能在原 AD 曲线上做点对点移动（Movement along AD），绝不画新曲线。",
        "2. 定位四大支出（C + I + G + Xn）：若题干给出信心、税率、政府采购、利率政策或外国收入变化，锁定受影响的支出分项。",
        "3. 绘制平移方向：外生支出增加将 AD1 整条向右平移至 AD2（在同一 PL 下对应更高 Real GDP）；外生支出减少则向左平移至 AD3。"
      ],
      "caption": "高频图形铁律：横轴必须标 Real GDP（或 Real Output），绝不能写成微观图表的 Quantity（Q）；纵轴必须标 Price Level（PL），绝不能写成单一商品 Price（P）。"
    },
    "apply": "判断 AD 题先问“起因是不是总体物价 PL 本身”：若是 PL 变化，选三大宏观效应与沿线点动；若是非物价冲击，归类到 C、I、G、Xn 四项之一，直接锁定 AD 左右平移方向。",
    "applySteps": [
      "第一步（排微观陷阱）：看到解释 AD 斜率的题，先划掉含有 substitute one domestic good for another 或 fixed nominal income 的微观干扰项。",
      "第二步（辨点动与线动）：确认冲击来源——若只是通胀/物价上升，答 quantity of aggregate output demanded decreases；若是外生政策或预期变化，答 AD shifts。",
      "第三步（追踪链条实例）：例：贸易伙伴日本经济繁荣（Japanese national income ↑）→ 对本国商品进口需求增加 → 本国出口 X ↑ → Xn ↑ → 本国 AD 曲线向右平移。"
    ],
    "pitfall": "Never explain the downward slope of AD using the microeconomic substitution effect; AD slopes downward strictly because of the real wealth effect, the interest rate effect, and the exchange rate effect（绝不能用微观替代效应解释 AD 向右下倾斜，必须用实际财富效应、利率效应与汇率效应）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 1 AD AND AS model",
        "TOPIC 3.1 Aggregate Demand (AD)"
      ]
    }
  },
  "macro:3.2": {
    "goal": "Calculate MPC, MPS, the spending multiplier, and the tax/transfer multiplier from schedules or word problems to determine the maximum shift in AD（根据表格或文字条件准确计算 MPC、MPS、支出乘数与税收乘数，求出 AD 的最大变动量）。",
    "rule": "MPC + MPS = 1; Spending Multiplier = 1 / MPS; Tax Multiplier = −MPC / MPS; equal changes in G and T yield ΔAD = 1 × ΔG（MPC 与 MPS 之和为 1；支出乘数为 1/MPS；税收乘数为 −MPC/MPS；G 与 T 等额同向变动使 AD 净变 1 × ΔG）。",
    "formulas": [
      {
        "label": "边际消费倾向与边际储蓄倾向 (MPC & MPS Identity)",
        "expr": "MPC = ΔC / ΔYD ｜ MPS = ΔS / ΔYD ｜ MPC + MPS = 1",
        "note": "可支配收入 YD 的增量只能在消费（ΔC）和储蓄（ΔS）之间分配；当 C > YD 时储蓄为负，称为负储蓄（Dissaving）。",
        "latex": [
          "MPC = \\frac{\\Delta C}{\\Delta Y_D}, \\qquad MPS = \\frac{\\Delta S}{\\Delta Y_D}, \\qquad MPC + MPS = 1"
        ]
      },
      {
        "label": "简单支出乘数与最大产出变动 (Expenditure / Spending Multiplier)",
        "expr": "k_E = 1 / (1 − MPC) = 1 / MPS ｜ Max ΔY (or ΔAD) = k_E × ΔAutonomous Spending (ΔC, ΔI, ΔG, ΔXn)",
        "note": "MPC 越大（或 MPS 越小），每一轮漏出到储蓄的比例越小，支出乘数 k_E 就越大。",
        "latex": [
          "k_E = \\frac{1}{1 - MPC} = \\frac{1}{MPS}, \\qquad \\max \\Delta Y = k_E \\times \\Delta \\text{Spending}"
        ]
      },
      {
        "label": "税收乘数与转移支付乘数 (Tax & Transfer Multipliers)",
        "expr": "k_T = −MPC / (1 − MPC) = −MPC / MPS ｜ k_TR = +MPC / MPS ｜ |k_E| − |k_T| = 1",
        "note": "减税（ΔT < 0）与负的税收乘数相乘得正的 ΔAD；增税（ΔT > 0）得负的 ΔAD。",
        "latex": [
          "k_T = -\\frac{MPC}{1 - MPC} = -\\frac{MPC}{MPS}, \\qquad k_{TR} = +\\frac{MPC}{MPS}, \\qquad |k_E| - |k_T| = 1"
        ]
      },
      {
        "label": "平衡预算乘数定理 (Balanced-Budget Multiplier)",
        "expr": "若 ΔG = ΔT，则 Max ΔAD = k_E × ΔG + k_T × ΔT = [1/(1−MPC) − MPC/(1−MPC)] × ΔG = 1 × ΔG",
        "note": "无论 MPC 取 0 到 1 之间的任何值（如 0.6、0.75、0.9），在定额税模型中平衡预算乘数恒等于 1！",
        "latex": [
          "\\text{When } \\Delta G = \\Delta T: \\quad \\max \\Delta AD = \\left(\\frac{1}{1 - MPC} - \\frac{MPC}{1 - MPC}\\right)\\Delta G = 1 \\times \\Delta G"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "乘数多轮无穷等比级数放大机制",
        "detail": "假设 MPC = 0.8，政府新建公路支出 ΔG = $100 亿：第 1 轮直接创造 $100 亿 GDP 与建筑工人收入；第 2 轮工人消费 0.8 × $100 亿 = $80 亿（储蓄 $20 亿）；第 3 轮商家再消费 0.8 × $80 亿 = $64 亿……无穷轮累加总和 = $100 亿 × (1 + 0.8 + 0.8² + …) = $100 亿 × [1/(1−0.8)] = $500 亿。"
      },
      {
        "title": "为什么支出乘数比税收乘数绝对值恰好大 1？",
        "detail": "同样是 $100 亿刺激（MPC = 0.8）：政府直接购买商品（ΔG = +$100 亿）在第 1 轮就产生了 $100 亿最终产出；而减税 $100 亿（ΔT = −$100 亿）本身不购买任何产出，居民拿到 $100 亿可支配收入后立刻存起 $20 亿，第 1 轮消费仅增加 $80 亿，相当于少了最初那一轮 $100 亿中的储蓄漏出，最终总效应为 $80 亿 × 5 = $400 亿（相差整整 1 倍初始金额）。"
      },
      {
        "title": "多冲击叠加时的净自发支出合并法",
        "detail": "若同一时期内既有政府购买增加（如 ΔG = +$200 亿），又有净出口下滑（如 ΔXn = −$50 亿），由于 G 和 Xn 都适用同一个支出乘数 k_E，可先求净自发支出变动（+$200 亿 − $50 亿 = +$150 亿），再乘以 k_E 一步得出最大 ΔGDP。"
      }
    ],
    "diagram": {
      "type": "multipliers-stabilizers",
      "title": "乘数多轮传导与总需求放大示意图 (Multiplier Rounds & AD Shift)",
      "axes": "左图：轮次支出柱状递减（ΔG → MPC·ΔG → MPC²·ΔG …） ｜ 右图：AD-AS 平面上的水平最大平移距离 ΔAD",
      "steps": [
        "1. 算首轮注入（Initial Injection）：若是 ΔC、ΔI、ΔG、ΔXn，首轮直接等于该变动额；若是 ΔT 或 ΔTR，首轮消费变动仅为 −MPC·ΔT 或 +MPC·ΔTR。",
        "2. 乘放大倍数（Apply 1/MPS）：将首轮支出注入乘以 1 / (1 − MPC)，得到给定价格水平下 AD 曲线的【水平平移总宽度】。",
        "3. 辨水平与倾斜 AS：若 AS 水平（价格不变），ΔReal GDP 等于全部水平平移宽度；若 SRAS 向右上倾斜，物价上升会挤掉一部分，实际 ΔY 小于该最大值。"
      ],
      "caption": "速记口诀：MPC = 0.5 → k_E = 2, k_T = −1；MPC = 0.75 → k_E = 4, k_T = −3；MPC = 0.8 → k_E = 5, k_T = −4；MPC = 0.9 → k_E = 10, k_T = −9。"
    },
    "apply": "做乘数计算题严格按三步走：先由 ΔC/ΔYD 或 1−MPS 锁定 MPC 与 MPS；再区分题干工具属于“直接支出（G/I/C/Xn）”还是“税收/转移支付（T/TR）”选对乘数；最后注意正负号求出最大 ΔGDP。",
    "applySteps": [
      "第一步（提炼 MPC 与 MPS）：若给表格，任取相邻两行算 ΔC ÷ ΔYD 得 MPC，再用 1 − MPC 得 MPS。",
      "第二步（匹配对应乘数）：直接支出项用 1 / MPS；税收用 −MPC / MPS；转移支付用 +MPC / MPS（切勿把转移支付套进支出乘数！）。",
      "第三步（代入验算实例）：例：MPS = 0.2（故 MPC = 0.8），政府增税 $25 亿（ΔT = +$25B），税收乘数 = −0.8 / 0.2 = −4，最大 ΔGDP = (−4) × (+$25B) = −$100 亿（即最多减少 $100 亿）。"
    ],
    "pitfall": "Government transfer payments (like unemployment benefits) use the transfer multiplier (+MPC / MPS), NOT the government spending multiplier (1 / MPS), because households save part of the transfer in round one（政府转移支付必须用转移支付乘数 MPC/MPS，绝不能套用政府购买支出乘数 1/MPS）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 2 Multipliers and Automatic Stabilizers",
        "TOPIC 3.2 Multipliers"
      ]
    }
  },
  "macro:3.3": {
    "goal": "Explain the sticky-wage microfoundation of the upward-sloping SRAS curve and determine how cost shocks shift SRAS left or right（阐明粘性工资导致 SRAS 向右上倾斜的机理，准确判断各类成本因素如何平移 SRAS）。",
    "rule": "Sticky nominal input prices make SRAS slope upward (PL ↑ → real wage W/PL ↓ → profit margin ↑ → Y ↑); any shock lowering per-unit production costs shifts SRAS right, whereas higher per-unit costs shift SRAS left（粘性工资使 SRAS 向右上倾斜；降低单位生产成本的因素使 SRAS 右移，推高单位成本的因素使 SRAS 左移）。",
    "formulas": [
      {
        "label": "短期单位利润与实际工资机制 (Short-Run Profit Margin & Real Wage)",
        "expr": "当 Nominal Wage (W) 短期粘性固定时：PL ↑ → Real Wage (W / PL) ↓ → Per-Unit Profit ↑ → Real Output Supplied (Y) ↑",
        "note": "若所有名义工资和要素价格能瞬间与 PL 同比例调整，实际工资不变，供给曲线就会变成垂直的 LRAS。",
        "latex": [
          "\\text{Sticky } W \\text{ in SR:} \\quad PL \\uparrow \\;\\Longrightarrow\\; \\frac{W}{PL} \\downarrow \\;\\Longrightarrow\\; \\text{Unit Profit}\\uparrow \\;\\Longrightarrow\\; Y_s \\uparrow"
        ]
      },
      {
        "label": "单位生产成本与生产率关系 (Per-Unit Cost & Productivity)",
        "expr": "Per-Unit Labor Cost = Nominal Wage (W) / Labor Productivity (Output per Hour)",
        "note": "生产率提升意味着用同样工时产出更多产品，降低单位成本（SRAS 右移）；若名义工资涨幅超过生产率涨幅，单位成本上升（SRAS 左移）。",
        "latex": [
          "\\text{Per-Unit Labor Cost} = \\frac{\\text{Nominal Wage } (W)}{\\text{Labor Productivity } (Y / L)}"
        ]
      },
      {
        "label": "SRAS 五大核心平移因子汇总 (Five Shifters of SRAS)",
        "expr": "① 名义工资/要素价格 ↓ ② 原油等大宗商品价 ↓ ③ 生产率 ↑ ④ 企业税 ↓ / 补贴 ↑ ⑤ 通胀预期 ↓  ⟹  SRAS 向右平移",
        "note": "上述五个方向若全部反转（工资涨、油价飙升、生产率降、对企加税、预期通胀升），则 SRAS 向左平移。",
        "latex": [
          "W\\downarrow,\\; P_{\\text{oil}}\\downarrow,\\; \\text{Productivity}\\uparrow,\\; \\text{Business Tax}\\downarrow,\\; \\pi^e\\downarrow \\;\\Longrightarrow\\; SRAS \\text{ shifts Right}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "粘性工资如何造就向右上倾斜的 SRAS？",
        "detail": "现实经济中劳资协议、长期供货合同往往锁定期为 1–3 年。短期内当总体价格水平 PL 上涨 5% 时，企业卖出的最终产品价格普遍上涨 5%，但支付给工人的名义工资 W 仍停留在旧合同水平（粘性），单位产出利润扩大，企业因此加班增产（Y ↑）。"
      },
      {
        "title": "沿 SRAS 曲线移动隐含的通胀—失业短期权衡",
        "detail": "沿着固定的 SRAS 曲线向右上方移动时，总体价格水平上升（PL ↑，对应更高通胀）伴随实际总产出增加（Y ↑）；企业增产必须多雇佣工人（Employment ↑），在劳动力规模不变时失业率必然下降（u ↓），这就是短期菲利普斯曲线（SRPC）负斜率的来源。"
      },
      {
        "title": "大宗商品冲击与通胀预期的传导",
        "detail": "石油、天然气、芯片或化肥等基础投入品涨价（Adverse commodity price shock），或劳方预期未来通胀走高而提前要求加薪（Higher inflationary expectations），都会在当前价格水平下直接抬升全行业单位生产成本，使 SRAS 曲线向左上方移动。"
      }
    ],
    "diagram": {
      "type": "sras-and-lras",
      "title": "短期总供给（SRAS）与长期总供给（LRAS）对比模型",
      "axes": "纵轴：Aggregate Price Level (PL，总体价格水平) ｜ 横轴：Real GDP (Y，实际产出)",
      "steps": [
        "1. 识别向右上倾斜的 SRAS：斜率为正代表短期名义工资粘性；PL 变化只引起沿 SRAS 的移动（产出 Y 与就业同向变化，与失业率反向变化）。",
        "2. 判定成本冲击方向：紧盯“单位生产成本（Per-unit production cost）”——成本下降画向右下方平移（SRAS1 → SRAS2），成本上升画向左上方平移（SRAS1 → SRAS3）。",
        "3. 检查是否联动 LRAS：单纯的名义工资、油价波动或短期通胀预期只移动 SRAS；只有技术进步或资本/劳动力存量永久扩张才同时移动 SRAS 与垂直的 LRAS。"
      ],
      "caption": "核心辨析：在经济极度萧条、大量资源闲置区间，SRAS 可能近似水平（扩产几乎不引发涨价）；接近产能极限时 SRAS 变得陡峭。"
    },
    "apply": "遇到 SRAS 选择题先问“企业的单位生产成本变了吗？”：只有工资、能源原材料价格、生产率、针对企业的税费法规或通胀预期改变时，才选 SRAS 平移；若是消费、货币供给或政府基建变动，那是移动 AD（引起沿 SRAS 移动）。",
    "applySteps": [
      "第一步（锁定成本端）：先排除纯需求端干扰项（如货币供给变动、个人消费信心、出口订单增减）。",
      "第二步（算净单位成本）：若题干同时给出名义工资与生产率变化，比较两者涨幅——例如工资涨 6% 而生产率只涨 2%，单位成本净上升，SRAS 左移。",
      "第三步（追踪实际工资实例）：例：经济初态均衡，突发干旱推高农产品原料成本 → SRAS 左移 → 短期均衡物价 PL ↑；在名义工资尚未调整前，工人实际工资 W/PL 因分母变大而下降。"
    ],
    "pitfall": "An increase in Aggregate Demand or the Aggregate Price Level moves the economy ALONG a fixed SRAS curve; it does NOT shift SRAS to the right（总需求增加或总体价格水平上升只会引起沿既有 SRAS 曲线向右上方点动，绝不会把 SRAS 向右平移）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 1 AD AND AS model",
        "TOPIC 3.3 Short-Run Aggregate Supply (SRAS)"
      ]
    }
  },
  "macro:3.4": {
    "goal": "Explain why full wage-price flexibility makes LRAS vertical at Yf (where u = NRU) and predict which resource or technology changes shift LRAS（解释工资物价完全弹性为何使 LRAS 垂直于 Yf，并准确识别令 LRAS 平移的长期增长因素）。",
    "rule": "LRAS is vertical at Yf (perfectly inelastic to PL) because input and output prices adjust proportionally in the long run; LRAS shifts right ONLY when resource quantity/quality or technology increases potential output（长期内投入与产出价格同比例调整，使 LRAS 垂直于 Yf；唯有资源数量、质量或技术进步提升潜在产能时 LRAS 才右移）。",
    "formulas": [
      {
        "label": "长期充分就业状态恒等关系 (Long-Run Full-Employment Conditions)",
        "expr": "Y = Yf  ⟺  Cyclical Unemployment = 0  ⟺  Actual Unemployment Rate (u) = NRU",
        "note": "此时经济运行在生产可能性曲线（PPC）边界上；实际 GDP 高于 Yf 对应 PPC 外部短暂超负荷运转（u < NRU），低于 Yf 对应 PPC 内部闲置（u > NRU）。",
        "latex": [
          "Y = Y_f \\;\\Longleftrightarrow\\; u_{\\text{cyclical}} = 0 \\;\\Longleftrightarrow\\; u_{\\text{actual}} = NRU"
        ]
      },
      {
        "label": "长期价格中性原理 (Long-Run Price-Level Inelasticity)",
        "expr": "Long Run: PL ↑ 10%  ⟹  Nominal Wages & Input Prices ↑ 10%  ⟹  Real Wage (W/PL) & Real Profit Unchanged  ⟹  ΔYf = 0",
        "note": "这就是为什么长期内通胀与失业之间不存在权衡取舍关系（LRAS 与长期菲利普斯曲线 LRPC 均为垂线）。",
        "latex": [
          "\\text{Long Run:} \\quad PL \\uparrow k\\% \\;\\Longrightarrow\\; W \\uparrow k\\% \\;\\Longrightarrow\\; \\frac{W}{PL} \\text{ unchanged} \\;\\Longrightarrow\\; \\Delta Y_f = 0"
        ]
      },
      {
        "label": "LRAS 右移（长期经济增长）四大引擎 (Four Engines Shifting LRAS Right)",
        "expr": "① Labor Force / Net Immigration ↑ ｜ ② Physical Capital Stock (Net Investment) ↑ ｜ ③ Human Capital (Education/Training) ↑ ｜ ④ Technology (R&D) & Natural Resources ↑",
        "note": "凡是令 LRAS 右移的因素，必然同时降低长期单位生产成本（使 SRAS 也右移），并使 PPC 向外扩张！",
        "latex": [
          "\\text{Labor Force}\\uparrow + \\text{Physical Capital } K\\uparrow + \\text{Human Capital } H\\uparrow + \\text{Tech } A\\uparrow \\;\\Longrightarrow\\; LRAS \\text{ shifts Right}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么 LRAS 对价格水平完全无弹性（垂直）？",
        "detail": "假设长期内总体物价水平翻倍（PL × 2）：在所有长期合同重新签订后，工人的名义工资、房租与原材料名义价格也会同步翻倍（× 2）。企业的实际利润率与工人的实际工资（W/PL）分毫未变，企业既无动力扩产也无理由减产，总产出稳固停留在由实体要素与技术决定的 Yf。"
      },
      {
        "title": "LRAS、PPC 与商业周期趋势线的三位一体映射",
        "detail": "AP 宏观三大模型的基准完全互通：① AD-AS 模型中的垂直 LRAS（横坐标 Yf） = ② PPC 模型中的可能性边界曲线本身 = ③ 商业周期图中的向上倾斜潜在产出长期趋势线（Potential GDP trend line）。LRAS 右移等价于 PPC 外移！"
      },
      {
        "title": "企业资本投资（I）与政府研发/教育支出的双重效应",
        "detail": "当企业增加新机器厂房投资（I ↑）或政府投资公共教育与基础研发时：在【短期】内它作为总支出的一部分使 AD 右移；在【长期】内新厂房与更高技能人才转化成更大的实物资本存量（Capital Formation）和更高全要素生产率，使 LRAS（及 SRAS）向右平移！"
      }
    ],
    "diagram": {
      "type": "sras-and-lras",
      "title": "长期总供给曲线（LRAS）垂直性与长期增长右移图",
      "axes": "纵轴：Aggregate Price Level (PL，总体价格水平) ｜ 横轴：Real GDP (Y，标注潜在产出 Yf → Yf')",
      "steps": [
        "1. 锚定横轴截距 Yf：垂直的 LRAS 立于横轴 Yf 处，代表所有生产要素在可持续水平下充分就业时的潜在产出（此时 u = NRU）。",
        "2. 检验物价独立性：无论纵轴 PL 在 80、100 还是 150，LRAS 上的实际产出恒为 Yf（斜率无穷大 / 价格弹性为 0）。",
        "3. 绘制长期增长（LRAS1 → LRAS2）：当资本形成、技术突破或劳动力扩张时，将垂直线 LRAS1 与倾斜线 SRAS1 一并向右平移至 Yf'。"
      ],
      "caption": "必背模型联动：LRAS 向右移动 ↔ PPC 向外扩张；若发生战争、重大自然灾害摧毁厂房或人口萎缩，LRAS 向左移动 ↔ PPC 向内收缩。"
    },
    "apply": "判断某事件是否移动 LRAS，只需用“PPC 等价检验法”：问自己“这件事会让国家的最大可持续生产可能性边界（PPC）向外扩张吗？”——能（新增机器、科技突破、教育升级、移民涌入）则 LRAS 右移；不能（单纯发消费券、短期油价小幅波动、央行买债）则 LRAS 不动。",
    "applySteps": [
      "第一步（区分名义冲击与实体产能）：看到货币供给变化、价格水平变化或单纯名义工资合同重签，立刻判定 LRAS 不移动。",
      "第二步（核查资本存量净增）：注意企业投资（Investment）必须超过资本折旧（Depreciation）形成净资本积累，实物资本存量增加才会推动 LRAS 右移。",
      "第三步（联动推理实例）：例：政府出台企业研发税收抵免（R&D tax credit）→ 企业研发与新设备投资 I ↑ → 短期 AD 右移；长期技术与实物资本存量增加 → LRAS 右移，潜在产出 Yf 提升。"
    ],
    "pitfall": "Full-employment output on the LRAS curve does NOT mean zero total unemployment; it means zero cyclical unemployment, so actual unemployment equals the natural rate (frictional + structural)（LRAS 上的充分就业绝不代表零失业，而是零周期性失业，即实际失业率等于摩擦性与结构性之和的自然失业率）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 1 AD AND AS model",
        "TOPIC 3.4 Long-Run Aggregate Supply (LRAS)"
      ]
    }
  },
  "macro:3.5": {
    "goal": "Locate short-run equilibrium vs. full-employment output on an AD–AS graph, diagnose the output gap and unemployment status, and compute the gap size（在 AD–AS 图上准确定位短期均衡与潜在产出，诊断缺口类型、失业率高低并计算缺口规模）。",
    "rule": "Actual output Y1 is always set by AD ∩ SRAS; comparing Y1 to vertical LRAS (Yf) reveals a recessionary gap (Y1 < Yf, u > NRU), full employment (Y1 = Yf, u = NRU), or an inflationary gap (Y1 > Yf, u < NRU)（实际产出恒由 AD 与 SRAS 交点决定，与 Yf 对比即可锁定三大状态与失业率关系）。",
    "formulas": [
      {
        "label": "三大宏观均衡状态判别表 (Three Equilibrium States in AD–AS)",
        "expr": "① Y1 < Yf (Recessionary Gap) ⟹ u > NRU ｜ ② Y1 = Yf (Long-Run Eq.) ⟹ u = NRU ｜ ③ Y1 > Yf (Inflationary Gap) ⟹ u < NRU",
        "note": "FRQ 画图题最常通过“当前实际失业率高于/低于自然失业率”间接告知你要画衰退缺口还是通胀缺口！",
        "latex": [
          "Y_1 < Y_f \\;(\\text{Recessionary}) \\Rightarrow u > NRU, \\quad Y_1 = Y_f \\Rightarrow u = NRU, \\quad Y_1 > Y_f \\;(\\text{Inflationary}) \\Rightarrow u < NRU"
        ]
      },
      {
        "label": "产出缺口规模计算公式 (Dollar & Percentage Output Gap)",
        "expr": "Dollar Output Gap = Y1 − Yf （规模取绝对值 |Yf − Y1|） ｜ Percentage Output Gap = [(Y1 − Yf) / Yf] × 100%",
        "note": "例如 Y1 = 80 billion，Yf = 100 billion，则负产出缺口为 −20 billion，衰退缺口大小（Size of recessionary gap）为 20 billion。",
        "latex": [
          "\\text{Output Gap} = Y_1 - Y_f, \\qquad \\text{\\% Output Gap} = \\frac{Y_1 - Y_f}{Y_f} \\times 100\\%"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "非均衡价格水平如何回归短期均衡（AD ∩ SRAS）？",
        "detail": "若当前价格水平高于短期均衡物价（PL > PLe），企业供给量超过总需求量（QS > QD），卖不出去的产品堆积为非计划存货增加（Unplanned inventory accumulation），迫使企业降价减产直至回到 PLe；反之 PL < PLe 时存货意外耗尽，价格上调回到 PLe。"
      },
      {
        "title": "衰退缺口（Recessionary Gap）的三图联动特征",
        "detail": "AD 与 SRAS 交于垂直 LRAS 的【左侧】（Y1 < Yf）：① AD–AS 图呈现负产出缺口；② 生产可能性曲线（PPC）表现为边界【内部】的低效闲置点；③ 商业周期图位于潜在 GDP 趋势线【下方】的低谷（Trough/Contraction），存在正的周期性失业（u > NRU）。"
      },
      {
        "title": "通胀缺口（Inflationary Gap）的三图联动特征",
        "detail": "AD 与 SRAS 交于垂直 LRAS 的【右侧】（Y1 > Yf）：① AD–AS 图呈现正产出缺口；② PPC 表现为超出常规可持续边界的短期超负荷点；③ 商业周期图位于潜在 GDP 趋势线【上方】的波峰（Peak/Expansion），摩擦性与结构性失业被极度压缩导致 u < NRU。"
      }
    ],
    "diagram": {
      "type": "adas-output-gaps",
      "title": "AD–AS 三种均衡状态对比：衰退缺口、长期均衡与通胀缺口",
      "axes": "纵轴：Aggregate Price Level (PL) ｜ 横轴：Real GDP (Y，对比当前 Y1 与垂直 LRAS 处的 Yf)",
      "steps": [
        "1. 先找真实落点（AD ∩ SRAS）：用虚线向纵轴标出当前物价 PL1，向横轴标出当前实际产出 Y1。",
        "2. 再看垂直标尺（LRAS）：读取垂直线 LRAS 在横轴上的位置 Yf（Full-employment output）。",
        "3. 左右比大小定缺口：Y1 在 Yf 左边即为衰退缺口（水平距离 Yf − Y1）；三线交于一点即为长期均衡；Y1 在 Yf 右边即为通胀缺口（水平距离 Y1 − Yf）。"
      ],
      "caption": "FRQ 满分画图规范：题目未明确说长期均衡时，切忌随手把三线画交于一点！务必先读清 u 与 NRU 的大小关系再落笔定 LRAS 在交点左还是右。"
    },
    "apply": "解题时先把题干中的失业率条件翻译成 Y1 与 Yf 的左右位置：看到 u > NRU 立刻写 Y1 < Yf（交点在 LRAS 左侧，衰退缺口）；看到 u < NRU 立刻写 Y1 > Yf（交点在 LRAS 右侧，通胀缺口）；求缺口大小直接将两者的 Real GDP 横坐标相减。",
    "applySteps": [
      "第一步（锁定短期交点）：在图表中读取 AD 与 SRAS 交点的横坐标 Y1（切勿误读 AD 与 LRAS 的交点纵坐标）。",
      "第二步（读取潜在基准）：读取垂直 LRAS 曲线对应的横坐标 Yf。",
      "第三步（作差定性实例）：例：AD 与 SRAS 交于 Real GDP = 80 billion（PL = 100），垂直 LRAS 位于 100 billion，因为 80B < 100B，经济存在规模为 100B − 80B = 20 billion 的衰退缺口（且 u > NRU）。"
    ],
    "pitfall": "When reading an AD–AS graph, actual real output and price level are ALWAYS at the intersection of AD and SRAS—never at the intersection of AD and LRAS unless SRAS also passes through that point（实际产出和物价永远看 AD 与 SRAS 的交点，绝不能看 AD 与 LRAS 的交点）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 1 AD AND AS model",
        "TOPIC 3.5 Equilibrium in the Aggregate Demand– Aggregate Supply (AD–AS) Model"
      ]
    }
  },
  "macro:3.6": {
    "goal": "Distinguish demand-pull from cost-push inflation and trace short-run changes in PL, Real GDP, real wages, and unemployment for single or simultaneous AD–AS shocks（准确区分两类通胀，并能推导单线或双线冲击下物价、产出、实际工资与失业率的短期变化）。",
    "rule": "AD shifts move PL and Real GDP in the SAME direction (and u opposite to Y); SRAS shifts move PL and Real GDP in OPPOSITE directions (SRAS left → PL ↑, Y ↓, u ↑ = Stagflation)（AD 冲击令物价与产出同向变化；SRAS 冲击令物价与产出反向变化，SRAS 左移产生滞胀）。",
    "formulas": [
      {
        "label": "四大单一短期冲击结果速查矩阵 (Four Short-Run Shocks Matrix)",
        "expr": "AD ↑ (右移): PL ↑, Y ↑, u ↓ ｜ AD ↓ (左移): PL ↓, Y ↓, u ↑ ｜ SRAS ↑ (右移): PL ↓, Y ↑, u ↓ ｜ SRAS ↓ (左移): PL ↑, Y ↓, u ↑",
        "note": "记忆诀窍：AD 冲击是“物价产出同升同降”；SRAS 冲击是“物价产出一升一降”（正向供给冲击一举两得，负向供给冲击两头恶化即滞胀）。",
        "latex": [
          "AD\\uparrow \\Rightarrow PL\\uparrow, Y\\uparrow, u\\downarrow, \\qquad AD\\downarrow \\Rightarrow PL\\downarrow, Y\\downarrow, u\\uparrow",
          "SRAS\\uparrow \\Rightarrow PL\\downarrow, Y\\uparrow, u\\downarrow, \\qquad SRAS\\downarrow \\Rightarrow PL\\uparrow, Y\\downarrow, u\\uparrow \\;(\\text{Stagflation})"
        ]
      },
      {
        "label": "双线同时平移叠加判定法则 (Simultaneous AD & SRAS Shifts)",
        "expr": "AD ↑ + SRAS ↑ ⟹ Y 必↑, PL 不确定 ｜ AD ↑ + SRAS ↓ ⟹ PL 必↑, Y 不确定 ｜ AD ↓ + SRAS ↓ ⟹ Y 必↓, PL 不确定 ｜ AD ↓ + SRAS ↑ ⟹ PL 必↓, Y 不确定",
        "note": "考场上把两条单线结论上下对齐相加：同号相加得确定方向（↑+↑=↑），异号相加立刻选 Indeterminate！",
        "latex": [
          "AD\\uparrow + SRAS\\uparrow \\Rightarrow Y\\uparrow,\\; PL\\text{ ?} \\qquad AD\\uparrow + SRAS\\downarrow \\Rightarrow PL\\uparrow,\\; Y\\text{ ?}",
          "AD\\downarrow + SRAS\\downarrow \\Rightarrow Y\\downarrow,\\; PL\\text{ ?} \\qquad AD\\downarrow + SRAS\\uparrow \\Rightarrow PL\\downarrow,\\; Y\\text{ ?}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "需求拉动型通胀（Demand-Pull Inflation）的传导链",
        "detail": "消费者/企业信心高涨、出口激增或扩张性政策 → AD 曲线向右平移 → 沿着向右上倾斜的 SRAS 移动 → 均衡价格水平上升（PL ↑）且均衡实际产出增加（Y ↑） → 企业扩招工人导致就业上升、失业率下降（u ↓）。"
      },
      {
        "title": "成本推动型通胀与滞胀（Stagflation）的政策两难",
        "detail": "全球石油危机、供应链断裂或恶劣气候 → 单位生产成本飙升 → SRAS 曲线向左平移 → 均衡价格水平上升（PL ↑，通胀恶化）的同时实际产出萎缩（Y ↓）、失业率攀升（u ↑）。此时若政府刺激 AD 救失业会火上浇油推高通胀；若紧缩 AD 控通胀又会加剧衰退失业！"
      },
      {
        "title": "短期冲击下的实际工资（Real Wage = W / PL）变化高频考点",
        "detail": "若冲击并非源于名义工资变动（例如突发干旱令 SRAS 左移，或消费热潮令 AD 右移），在短期名义工资 W 因旧合同粘性不变的瞬间，由于均衡物价 PL 上升，工人的实际工资（W / PL）在短期内会下降；反之若 AD 左移导致 PL 下降，短期粘性名义工资对应的实际工资（W / PL）反而上升。"
      }
    ],
    "diagram": {
      "type": "adas-shocks-stagflation",
      "title": "短期需求冲击（需求拉动通胀）与负向供给冲击（滞胀）对比图",
      "axes": "纵轴：Aggregate Price Level (PL) ｜ 横轴：Real GDP (Y)",
      "steps": [
        "1. 标定初态 E0（PL0, Yf）：从三线交于一点的长期充分就业均衡出发，作为比较基准。",
        "2. 追踪需求冲击（AD1 → AD2）：AD 右移交 SRAS1 于右上方的 E1，读出 PL1 > PL0 且 Y1 > Yf（同向双升，u < NRU）。",
        "3. 追踪滞胀冲击（SRAS1 → SRAS2）：SRAS 左移交 AD1 于左上方的 E2，读出 PL2 > PL0 但 Y2 < Yf（物价涨而产出跌，陷入滞胀，u > NRU）。"
      ],
      "caption": "逆向反推神技：题目给历史数据让反推哪条线动——看通胀与产出的符号：同向变化找 AD，反向变化找 SRAS（通胀降+失业降 = SRAS 右移！）。"
    },
    "apply": "做短期冲击题用“分步列符号法”：先判外生事件动 AD 还是动 SRAS（或双动）；写出每条线移动带来的（PL, Y, u）变化符号；若双线同动，把两个三维向量逐项叠加，同向留符号、反向标 Indeterminate。",
    "applySteps": [
      "第一步（定曲线）：支出需求端变动改 AD；生产投入成本/技术端变动改 SRAS。",
      "第二步（标三变量）：严格按 Y 与 u 反向的铁律写出（PL, Y, u）方向。",
      "第三步（叠加排错实例）：例：油价暴涨（SRAS 左移：PL ↑, Y ↓）后政府立刻采取扩张性政策刺激总需求（AD 右移：PL ↑, Y ↑）→ 叠加后 PL 确定上升（↑ + ↑），而 Y 变化不确定（↓ + ↑ = Indeterminate）。"
    ],
    "pitfall": "Stagflation (simultaneous high inflation and high unemployment) can NEVER be caused by a shift in Aggregate Demand alone; it requires a leftward shift of SRAS（滞胀即高通胀与高失业并存，绝不可能由 AD 单线移动造成，必定源于 SRAS 左移）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 1 AD AND AS model",
        "TOPIC 3.6 Changes in the AD–AS Model in the Short Run"
      ]
    }
  },
  "macro:3.7": {
    "goal": "Predict and graph how flexible nominal wages shift SRAS in the long run to close recessionary or inflationary gaps when policymakers take no action（在无政策干预假设下，准确推导并绘制弹性名义工资如何通过平移 SRAS 消除衰退或通胀缺口）。",
    "rule": "With no policy action: Recessionary gap (u > NRU) → nominal wages ↓ → SRAS shifts RIGHT to Yf (PL ↓); Inflationary gap (u < NRU) → nominal wages ↑ → SRAS shifts LEFT to Yf (PL ↑)（无政策干预时：衰退缺口令名义工资下降、SRAS 右移回 Yf；通胀缺口令名义工资上升、SRAS 左移回 Yf）。",
    "formulas": [
      {
        "label": "衰退缺口长期自动修正链 (Self-Correction of a Recessionary Gap)",
        "expr": "Y1 < Yf (u > NRU) ⟹ Labor Surplus ⟹ Nominal Wages ↓ ⟹ Production Costs ↓ ⟹ SRAS Shifts Right ⟹ Y = Yf (u = NRU), PL ↓",
        "note": "终点必定落在【当前那条 AD 曲线】与【垂直 LRAS 曲线】的交点上，因此物价比短期均衡点更低。",
        "latex": [
          "Y_1 < Y_f \\;(u > NRU) \\Longrightarrow W\\downarrow \\Longrightarrow SRAS \\text{ shifts Right} \\Longrightarrow Y = Y_f,\\; PL\\downarrow"
        ]
      },
      {
        "label": "通胀缺口长期自动修正链 (Self-Correction of an Inflationary Gap)",
        "expr": "Y1 > Yf (u < NRU) ⟹ Labor Shortage & π_e ↑ ⟹ Nominal Wages ↑ ⟹ Production Costs ↑ ⟹ SRAS Shifts Left ⟹ Y = Yf (u = NRU), PL ↑",
        "note": "同样终点落在当前 AD 与垂直 LRAS 的交点上，物价在短期通胀基础上进一步上升。",
        "latex": [
          "Y_1 > Y_f \\;(u < NRU) \\Longrightarrow W\\uparrow \\Longrightarrow SRAS \\text{ shifts Left} \\Longrightarrow Y = Y_f,\\; PL\\uparrow"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "考场识别暗号：“Takes No Policy Action”",
        "detail": "AP 宏观选择题与 FRQ 只要出现“Assume the government and central bank take no policy action / do not intervene, how does the economy adjust in the long run?”，就是在考 Topic 3.7！满分标准答法必须包含三步因果：① 劳动力市场松紧使 Nominal wages 上升/下降；② SRAS 向左/向右平移；③ 产出恢复到 Yf（失业率回到 NRU）。"
      },
      {
        "title": "正向需求冲击从短期到长期的两步完整轨迹",
        "detail": "初态 E0（Yf, PL0）→ 第一步（短期）：消费者乐观令 AD1 右移至 AD2，短期均衡移至 E1（Y1 > Yf, PL1 > PL0，出现通胀缺口且 u < NRU）→ 第二步（长期自我调节）：劳动力紧缺与高物价迫使新合同名义工资上涨，SRAS1 左移至 SRAS2，交 AD2 与 LRAS 于正上方 E2（Yf, PL2 > PL1）。结果：长期 ΔY = 0，只有 PL 永久上升！"
      },
      {
        "title": "为什么现实中政府往往不愿干等长期自我调节？",
        "detail": "虽然古典自我调节机制最终能把产出带回 Yf，但由于名义工资具有显著的向下粘性（工人强烈抵制降薪、长期合同缓慢到期），在严重衰退缺口中等待工资自然下跌可能需要数年之久，期间社会要承受漫长的高失业与产出损失，这正是凯恩斯主张用积极财政/货币政策主动干预的原因。"
      }
    ],
    "diagram": {
      "type": "adas-self-adjustment",
      "title": "长期自我调节机制图解：衰退缺口（SRAS 右移）与通胀缺口（SRAS 左移）",
      "axes": "纵轴：Aggregate Price Level (PL) ｜ 横轴：Real GDP (Y，终点必回归垂直 LRAS 处的 Yf)",
      "steps": [
        "1. 锁死 AD 与 LRAS 不动：无政策干预且无潜在产能变动时，图上的 AD 曲线和垂直 LRAS 曲线位置固定，先用圆点标出【AD 与 LRAS 的交点】——这就是长期必达终点 E_LR！",
        "2. 判断工资方向：若当前短期交点 E1 在 LRAS 左侧（衰退），写 Nominal wages fall；若 E1 在 LRAS 右侧（过热），写 Nominal wages rise。",
        "3. 平移 SRAS 穿过终点：画一条新的虚线 SRAS2 直接穿过第一步标好的目标点 E_LR，标出箭头与最终物价 PL2 及回归后的产出 Yf。"
      ],
      "caption": "画图秒杀技巧：先找当前 AD 与垂直 LRAS 的交点作为靶心，再把 SRAS 平移过去穿过靶心，方向与最终物价高低绝对零失误！"
    },
    "apply": "解长期自我调节题牢记“靶心法则”：不动 AD、不动 LRAS，先盯住当前 AD 与垂直 LRAS 的交点；看原有的 SRAS 需要往左还是往右移才能穿过这个交点——往右移就是降工资（救衰退），往左移就是涨工资（压过热）。",
    "applySteps": [
      "第一步（确认无干预暗号）：看到 no policy action + in the long run，立刻排除任何移动 AD 或 LRAS 的选项。",
      "第二步（由失业判工资）：u > NRU（衰退）→ 名义工资下跌；u < NRU（过热）→ 名义工资上涨。",
      "第三步（闭合三段论实例）：例：AD 突然下降造成衰退（短期 Y1 < Yf, PL1 < PL0）→ 长期无干预 → 高失业压低名义工资 → SRAS 右移 → 最终回到 Yf，物价进一步降至 PL2 < PL1。"
    ],
    "pitfall": "Long-run self-adjustment NEVER shifts the AD curve or the LRAS curve; it ALWAYS works through flexible nominal wages shifting the SRAS curve until it intersects AD on the LRAS curve（长期自我调节绝不移动 AD 或 LRAS，永远只通过弹性名义工资使 SRAS 平移至 AD 与 LRAS 的交点）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 1 AD AND AS model",
        "TOPIC 3.7 Long-Run Self-Adjustment"
      ]
    }
  },
  "macro:3.8": {
    "goal": "Select appropriate expansionary or contractionary fiscal tools, compute exact ΔG or ΔT required to close an output gap, and evaluate policy lags（准确匹配扩张或紧缩财政工具，用乘数反推填补产出缺口所需的 ΔG 或 ΔT，并理解三大政策时滞）。",
    "rule": "To close an output gap (Target ΔAD = Yf − Y1 assuming constant PL and no crowding out): Required ΔG = Target ΔAD / (1/MPS) and Required ΔT = Target ΔAD / (−MPC/MPS)（无物价变动与挤出效应时，填补缺口所需 ΔG = 缺口 ÷ 支出乘数，所需 ΔT = 缺口 ÷ 税收乘数）。",
    "formulas": [
      {
        "label": "财政政策对症下药处方表 (Fiscal Policy Prescriptions)",
        "expr": "Recessionary Gap (Y1 < Yf) ⟹ Expansionary (G ↑, T ↓, TR ↑) ⟹ AD ↑ ⟹ Y ↑, PL ↑, u ↓ ｜ Inflationary Gap (Y1 > Yf) ⟹ Contractionary (G ↓, T ↑, TR ↓) ⟹ AD ↓ ⟹ Y ↓, PL ↓, u ↑",
        "note": "注意预算结果：扩张性财政政策（增支减税）会使政府预算向赤字（Budget Deficit）方向移动；紧缩性财政政策使预算向盈余（Surplus）方向移动。",
        "latex": [
          "Y_1 < Y_f \\;\\Longrightarrow\\; G\\uparrow,\\; T\\downarrow,\\; TR\\uparrow \\;\\Longrightarrow\\; AD\\uparrow \\;\\Longrightarrow\\; Y\\uparrow,\\; PL\\uparrow,\\; u\\downarrow",
          "Y_1 > Y_f \\;\\Longrightarrow\\; G\\downarrow,\\; T\\uparrow,\\; TR\\downarrow \\;\\Longrightarrow\\; AD\\downarrow \\;\\Longrightarrow\\; Y\\downarrow,\\; PL\\downarrow,\\; u\\uparrow"
        ]
      },
      {
        "label": "填补产出缺口的逆向反推公式 (Closing an Output Gap via Multipliers)",
        "expr": "Target ΔY = Yf − Y1 ｜ Required ΔG = Target ΔY ÷ [1 / (1 − MPC)] ｜ Required ΔT = Target ΔY ÷ [−MPC / (1 − MPC)]",
        "note": "衰退缺口（Yf > Y1，Target ΔY > 0）算出的 ΔG > 0（增加购买）、ΔT < 0（减税）；通胀缺口（Yf < Y1，Target ΔY < 0）算出的 ΔG < 0（削减购买）、ΔT > 0（加税）。",
        "latex": [
          "\\Delta Y_{\\text{target}} = Y_f - Y_1, \\qquad \\Delta G = \\frac{\\Delta Y_{\\text{target}}}{k_E}, \\qquad \\Delta T = \\frac{\\Delta Y_{\\text{target}}}{k_T}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "直接传导（ΔG）与间接传导（ΔT / ΔTR）的效率差异",
        "detail": "政府斥资修建高铁或采购设备（ΔG）直接属于 GDP 四大组成部分之一，每一美元首轮全额推动 AD；而减税或发放现金补贴（ΔT / ΔTR）先改变家庭可支配收入（YD），由于家庭会把一部分新增收入存起来（MPS > 0），首轮进入消费（C）的比例只有 MPC，因此相同金额下 ΔG 对 AD 的拉动力永远强于等额减税。"
      },
      {
        "title": "相机抉择财政政策的三大时滞（Policy Lags）风险",
        "detail": "尤其是立法决策时滞（Administrative / Legislative lag）：在代议制下，一项大规模刺激或加税法案往往要在国会经历数月甚至一年以上的党派博弈；等法案终于通过且基建资金落地（Operational lag）时，经济可能早已靠自我调节走出了衰退，此时的扩张刺激反而变成顺周期火上浇油、引爆通胀！"
      },
      {
        "title": "企业税减免的供给侧附加效应（Supply-Side Effects of Business Taxes）",
        "detail": "需要细心区分税种：个人所得税（Personal income tax）和消费税主要通过居民可支配收入移动 AD；而下调企业生产税、营业税或提供研发投资补贴，不仅刺激企业投资（AD 右移），还会降低企业单位生产成本并促进长期资本形成（使 SRAS 乃至 LRAS 右移）。"
      }
    ],
    "diagram": {
      "type": "adas-fiscal-policy",
      "title": "相机抉择财政政策操作图解：扩张救衰退 vs. 紧缩控通胀",
      "axes": "纵轴：Aggregate Price Level (PL) ｜ 横轴：Real GDP (Y，目标回归垂直 LRAS 处的 Yf)",
      "steps": [
        "1. 诊断初始缺口：看 AD1 与 SRAS 交点 E1 在垂直 LRAS 的左侧（衰退缺口）还是右侧（通胀缺口）。",
        "2. 确定目标交点 E2：政策是通过移动 AD 主动迎合既有的 SRAS——因此目标点 E2 是【既有 SRAS 与垂直 LRAS 的交点】！",
        "3. 平移 AD 穿过 E2：衰退时用扩张性财政政策将 AD1 右移至 AD2 穿过 E2（Y ↑ 回 Yf，但代价是 PL ↑）；过热时用紧缩性财政政策将 AD1 左移至 AD3 穿过 E2（Y ↓ 回 Yf，PL ↓）。"
      ],
      "caption": "与 Topic 3.7 自我调节的终极对比：救衰退时，自我调节是【SRAS 右移】（物价降），而扩张性财政政策是【AD 右移】（物价升）！"
    },
    "apply": "遇到“政府应采取何种财政政策消除缺口”的计算与机制题：第一步先划掉所有央行买卖债券/准备金率/贴现率的货币政策伪装项；第二步算 Target ΔY = Yf − Y1 定正负号；第三步用 Target ΔY 除以对应乘数得出精确的 ΔG 或 ΔT。",
    "applySteps": [
      "第一步（验明主体身份）：确认选项执行主体是政府/国会（G、T、TR），绝不选中央银行（Bonds、OMO、Discount rate、RRR）。",
      "第二步（算缺口与乘数）：写出 Target ΔY = Yf − Y1，以及 k_E = 1/(1−MPC) 和 k_T = −MPC/(1−MPC)。",
      "第三步（反推政策量实例）：例：当前 Y1 = $920B，潜在 Yf = $1,000B（需 +$80B），MPC = 0.75（k_E = 4，k_T = −3）→ 方案一：ΔG = +$80B ÷ 4 = 增加政府购买 $20B；方案二：ΔT = +$80B ÷ (−3) = 减税 $26.67B。"
    ],
    "pitfall": "Buying or selling government bonds on the open market is MONETARY policy conducted by the central bank, NOT fiscal policy; fiscal policy involves ONLY government spending, transfer payments, and taxation（公开市场买卖政府债券属于央行的货币政策而非财政政策；财政政策仅限政府购买、转移支付与税收）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 3 Fiscal Policy",
        "TOPIC 3.8 Fiscal Policy"
      ]
    }
  },
  "macro:3.9": {
    "goal": "Distinguish automatic stabilizers from discretionary policy and explain how progressive taxes and transfer systems automatically dampen recessions and inflationary booms（区分自动稳定器与相机抉择政策，阐明累进税和失业救济如何自动平抑商业周期）。",
    "rule": "Without new legislation: Recession (Y ↓, u ↑) → progressive tax revenues automatically ↓ & unemployment transfers ↑ → cushions YD and AD; Expansion (Y ↑, u ↓) → tax revenues automatically ↑ & transfers ↓ → restrains YD and AD（无需新立法：衰退时税收自动降、救济自动升以托底 AD；繁荣时税收自动升、救济自动降以抑制过热）。",
    "formulas": [
      {
        "label": "衰退期自动扩张缓冲链 (Automatic Stabilization in a Recession)",
        "expr": "Real GDP ↓ & u ↑ ⟹ Tax Revenues (T) Automatically ↓ & Transfers (TR) Automatically ↑ ⟹ Cushions YD (Y − T + TR) ⟹ Moderates Fall in C & AD",
        "note": "预算自动走向赤字（Cyclical deficit），无任何立法决策时滞（Zero administrative/legislative lag）。",
        "latex": [
          "\\text{Recession } (Y\\downarrow,\\; u\\uparrow) \\;\\Longrightarrow\\; T_{\\text{auto}}\\downarrow,\\; TR_{\\text{auto}}\\uparrow \\;\\Longrightarrow\\; \\text{Cushions } Y_D,\\; C,\\; AD"
        ]
      },
      {
        "label": "繁荣过热期自动紧缩降温链 (Automatic Stabilization in an Expansion)",
        "expr": "Real GDP ↑ & u ↓ ⟹ Tax Revenues (T) Automatically ↑ & Transfers (TR) Automatically ↓ ⟹ Restrains Growth of YD ⟹ Dampens Overheating in C & AD",
        "note": "居民收入升入更高累进税档（Bracket creep / Higher marginal brackets），预算自动走向盈余（或赤字收窄）。",
        "latex": [
          "\\text{Expansion } (Y\\uparrow,\\; u\\downarrow) \\;\\Longrightarrow\\; T_{\\text{auto}}\\uparrow,\\; TR_{\\text{auto}}\\downarrow \\;\\Longrightarrow\\; \\text{Dampens Overheating in } AD"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "核心优势：零立法决策时滞（Zero Legislative Lag）",
        "detail": "相机抉择财政政策最大的软肋是国会漫长的争吵与投票时滞；而自动稳定器早在几十年前就已立法生效——工人失业的当天即可依法申领失业救济金，家庭收入下滑的当月预扣所得税即自动按更低档位减少，第一时间对可支配收入（YD）形成保护垫。"
      },
      {
        "title": "商业周期图上的振幅压缩效应（Moderating the Business Cycle）",
        "detail": "在横轴为时间、纵轴为实际 GDP 的商业周期图上，有强大自动稳定器的经济体，其实际 GDP 围绕潜在产出长期趋势线上下波动的波峰（Peak）更平缓、波谷（Trough）更浅——即压缩了周期振幅，但不会把波浪线拉成绝对直线。"
      },
      {
        "title": "为什么年度平衡预算修正案（Balanced-Budget Rule）是“反稳定器”？",
        "detail": "当经济遭遇负向需求冲击陷入衰退时，税收 T 自动暴跌、救济支出 TR 自动上升，必然产生周期性预算赤字。如果宪法强令政府每年必须消灭赤字，政府只能立刻加税（T ↑）或砍基建（G ↓），导致 AD 二次左移暴跌，彻底废掉自动稳定器功能。"
      }
    ],
    "diagram": {
      "type": "multipliers-stabilizers",
      "title": "自动稳定器对商业周期波动振幅的平滑缓冲机制图",
      "axes": "纵轴：Real GDP (实际产出) / Budget Balance ｜ 横轴：Time (时间周期)",
      "steps": [
        "1. 对比两条周期曲线：大幅震荡虚线代表无自动稳定器的经济，平缓实线代表有累进税与失业保险缓冲的经济（波峰更温和、波谷更浅）。",
        "2. 读取波谷（衰退期）机制：GDP 下行时，自动减税（T ↓）与自动增发失业金（TR ↑）托住可支配收入 YD，阻止消费 C 自由落体。",
        "3. 读取波峰（过热期）机制：GDP 冲高时，累进税档自动抽走更多税款（T ↑）且福利申领减少（TR ↓），给过热的消费 C 自动踩刹车。"
      ],
      "caption": "判别金标准：看到“without passage of new legislation（无需通过新法案）”100% 锁定 Automatic Stabilizers！"
    },
    "apply": "判断某项政策是否属于自动稳定器，只需做“国会休假测试”：假设所有国会议员和总统今天全部去休假、不签任何新文件，当经济突然衰退时这项机制会不会自动发生？会（所得税少收了、失业金多发了）就是自动稳定器；不会（修新桥、临时退税法案）就是相机抉择政策。",
    "applySteps": [
      "第一步（做休假测试）：剔除一切含有 pass a bill、enact a stimulus package、vote to cut tax rates 的相机抉择选项。",
      "第二步（核对逆周期方向）：确认衰退时净税收（T − TR）自动下降，繁荣时净税收自动上升。",
      "第三步（排除绝对化陷阱）：在作用效果题中，排除 completely eliminates recessions 或 restores full employment immediately，锁定 moderates / dampens business cycle fluctuations。"
    ],
    "pitfall": "Automatic stabilizers dampen and moderate business cycle swings without new legislation, but they CANNOT completely eliminate recessions or output gaps on their own（自动稳定器无需新立法即可缓冲减轻经济周期波动，但无法独自彻底消除衰退或产出缺口）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 3",
        "Chapter 2 Multipliers and Automatic Stabilizers",
        "TOPIC 3.9 Automatic Stabilizers"
      ]
    }
  },
  "macro:4.1": {
    "goal": "Classify financial assets by liquidity, risk, and return, and determine how changes in market interest rates alter the opportunity cost of money and prices of previously issued bonds（按流动性、风险与回报区分主要金融资产，精准推导市场利率变动对持币机会成本与已发行债券价格的影响）。",
    "rule": "Liquidity and return trade off inversely (Cash/Deposits = highest liquidity, lowest return); Nominal Interest Rate ↑ ⟹ Opportunity cost of holding money ↑ AND Price of previously issued fixed-rate bonds ↓（流动性与回报率反向权衡；名义利率上升使持币机会成本上升，同时令已发行固定票息旧债券价格下跌）。",
    "formulas": [
      {
        "label": "已发行旧债券价格与市场利率的跷跷板铁律 (Bond Price–Interest Rate Inverse Rule)",
        "expr": "Market Interest Rate (i) ↑  ⟺  Price of Previously Issued Bonds (P_bond) ↓ ｜ Market Interest Rate (i) ↓  ⟺  P_bond ↑",
        "note": "原因：旧债的到期兑付额或每年固定票息（Dollar coupon）在发行时已锁死，唯有靠二级市场交易价格反向涨跌来对齐市场新收益率。",
        "latex": [
          "i_{\\text{market}} \\uparrow \\;\\Longleftrightarrow\\; P_{\\text{bond}} \\downarrow, \\qquad i_{\\text{market}} \\downarrow \\;\\Longleftrightarrow\\; P_{\\text{bond}} \\uparrow"
        ]
      },
      {
        "label": "一年期零息债券与固定票息债券收益率公式 (Bond Yield Formulas)",
        "expr": "1-Year Zero-Coupon Yield = (Face Value − P_bond) / P_bond ｜ Current Yield = Fixed Annual Coupon / P_bond",
        "note": "例：面值 $1,100 的一年期零息债，若市场利率升至 10%，其现价必跌至 P = $1,100 / 1.10 = $1,000；若市场利率降至 5%，现价升至 $1,100 / 1.05 ≈ $1,047.62。",
        "latex": [
          "\\text{1-Yr Zero-Coupon Yield} = \\frac{\\text{Face Value} - P_{\\text{bond}}}{P_{\\text{bond}}}, \\qquad \\text{Current Yield} = \\frac{\\text{Annual Coupon}}{P_{\\text{bond}}}"
        ]
      },
      {
        "label": "三大核心金融资产属性排序 (Liquidity vs. Return/Risk Ranking)",
        "expr": "Liquidity: Currency & Checkable Deposits > Savings/Near-Moneys > Bonds/Stocks > Real Estate ｜ Risk & Expected Return: Cash < Bonds < Stocks",
        "note": "现金流动性满分但无名义利息收益，因此当市场名义利率 i 上升时，人们会减少持币量、转而增持生息资产。",
        "latex": [
          "\\text{Liquidity: } \\text{Cash/Checking} > \\text{Bonds/Stocks} > \\text{Real Estate}; \\qquad \\text{Return \\& Risk: } \\text{Cash} < \\text{Bonds} < \\text{Stocks}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么市场利率上升必然砸低已发行旧债券价格？",
        "detail": "假设你持有一张去年买的面值 $1,000、每年固定付息 $50（票面利率 5%）的旧国债。今天市场利率涨到 10%，新发行的 $1,000 国债每年付息 $100！如果你想在二级市场卖掉手里的旧债，绝不会有人花 $1,000 买只给 $50 利息的旧债；你必须把旧债价格大幅降价打折（跌破 $1,000），直到买家花更少本金拿到 $50 利息加到期差价的年化收益率也达到 10%。"
      },
      {
        "title": "持有货币的机会成本与资产组合转换",
        "detail": "家庭将财富分配在“高流动性不生息的货币”与“生息但流动性较低的债券”之间。名义利率（i）就是持有现金的机会成本：当 i 从 2% 飙升到 7% 时，把钱揣在钱包里不买债券的损失变大，公众就会压缩现金持有量（Quantity of money demanded ↓）。"
      },
      {
        "title": "同一家公司的股票风险为何高于其公司债券？",
        "detail": "法律规定企业必须先按约定向债券持有人（债权人）支付固定利息与到期本金，剩余利润才能作为股息（Dividends）分配给股东；若企业破产清算，债权人也排在股东之前受偿，因此股票的潜在收益与损失波动风险均高于同公司债券。"
      }
    ],
    "diagram": {
      "type": "bond-price-yield",
      "title": "债券价格与市场利率（收益率）反向跷跷板及金融资产谱系图",
      "axes": "左图：流动性—回报率权衡坐标（Cash → Bonds → Stocks） ｜ 右图：Bond Price (P_bond) 与 Market Interest Rate (i) 的负斜率对应关系",
      "steps": [
        "1. 定位资产象限：高流动性低收益端为现金与银行存款（M1），中等风险固定收益为债券（Bonds），高风险高预期收益为股票（Stocks）。",
        "2. 追踪利率冲击：当货币市场或可贷资金市场推高利率（i1 → i2）时，沿着债券定价关系向右下方读取，已发行旧债价格由 P1 跌至 P2。",
        "3. 反向双向互推：凡在考题中看到“央行买债推高债券价格（P_bond ↑）”，立即双向等价翻译为“市场利率下降（i ↓）”！"
      ],
      "caption": "AP 必背双向等价词：Bond prices rise ⟺ Interest rates fall；Bond prices fall ⟺ Interest rates rise（在所有单元 100% 成立）。"
    },
    "apply": "做债券与利率题牢记“跷跷板口诀（i 升 P 降，i 降 P 升）”：不管利率是因为通胀预期上升、央行卖债还是政府赤字借款而上升，只要市场利率上升，已发行旧债券的价格就一定下跌！算具体价格时用“到期兑付额 ÷ (1 + 新市场利率)”。",
    "applySteps": [
      "第一步（先判市场利率 i 方向）：根据宏观政策或通胀预期先确定当前市场名义利率是升还是降。",
      "第二步（用跷跷板翻出债券价格）：市场利率 i ↑ → 持币机会成本 ↑，已发行债券价格 P_bond ↓。",
      "第三步（精确计算实例）：例：一年后到期兑付 $1,100 的零息旧债原价 $1,050；若市场新债利率跳升至 10%，旧债现价必跌至 $1,100 ÷ (1 + 0.10) = $1,000（验证收益率 = [$1,100 − $1,000] / $1,000 = 10%）。"
    ],
    "pitfall": "Bond prices and market interest rates ALWAYS move in opposite directions: anything that raises nominal interest rates lowers the market price of previously issued bonds（已发行债券价格与市场利率永远反向运动：任何推高名义利率的事件必然压低存量债券价格）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 4",
        "Topic 4.1 Financial Assets"
      ]
    }
  },
  "macro:4.2": {
    "goal": "Calculate nominal, expected real, and actual real interest rates using the Fisher equation and evaluate wealth redistribution from unanticipated inflation（运用费雪公式精准计算名义利率、事前与事后实际利率，并判断通胀意外下的借贷双方得失）。",
    "rule": "Ex-ante pricing: i = r_expected + π_expected; Ex-post outcome: r_actual = i − π_actual. On fixed-rate loans, π_actual > π_expected lowers r_actual, helping borrowers and hurting lenders（事前定价 i = r_e + π_e，事后结算 r_实 = i − π_实；固定利率下实际通胀超预期会压低实际利率，利好借款人、损害放贷人）。",
    "formulas": [
      {
        "label": "事前借贷定价费雪公式 (Ex-Ante Fisher Equation)",
        "expr": "i ≈ r_expected + π_expected  ⟺  r_expected ≈ i − π_expected",
        "note": "若银行要求锁定 3% 的真实回报（r_e = 3%），当预期通胀率从 2% 升至 6% 时，银行会把新贷款合同名义利率从 5% 上调至 9%。",
        "latex": [
          "i \\approx r^e + \\pi^e \\;\\Longleftrightarrow\\; r^e \\approx i - \\pi^e"
        ]
      },
      {
        "label": "事后真实回报费雪公式 (Ex-Post Real Interest Rate)",
        "expr": "r_actual ≈ i − π_actual",
        "note": "三种特殊边界：① π = 0（零通胀）⟹ r = i；② π > i（高通胀）⟹ r < 0（负实际利率）；③ π < 0（通缩）⟹ r > i。",
        "latex": [
          "r_{\\text{actual}} \\approx i - \\pi_{\\text{actual}}"
        ]
      },
      {
        "label": "未预期通胀的借贷得失判别式 (Unanticipated Inflation Redistribution)",
        "expr": "固定名义利率 i 下：π_actual > π_expected ⟹ r_actual < r_expected（Borrower 赚, Lender 亏） ｜ π_actual < π_expected ⟹ r_actual > r_expected（Lender 赚, Borrower 亏）",
        "note": "直观理解：通胀意外飙升意味着借款人到期归还的是“购买力缩水变毛了的钞票”，真实还款负担减轻！",
        "latex": [
          "\\pi_{\\text{actual}} > \\pi^e \\Longrightarrow r_{\\text{actual}} < r^e \\;(\\text{Borrower Gains}), \\qquad \\pi_{\\text{actual}} < \\pi^e \\Longrightarrow r_{\\text{actual}} > r^e \\;(\\text{Lender Gains})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "通胀预期上升如何冲击债券市场？（Topic 4.1 + 4.2 综合大题考点）",
        "detail": "当市场公众的通货膨胀预期（π_e）上升时，根据费雪效应（i = r_e + π_e），放贷人要求更高的名义利率（i ↑）以补偿未来货币购买力贬值；新市场名义利率上升随即触发 Topic 4.1 的跷跷板机制，导致所有已发行固定利率旧债券的价格立即下跌（Bond prices ↓）！"
      },
      {
        "title": "事前（Ex-ante）签合同与事后（Ex-post）算总账的时间线拆解",
        "detail": "年初签一年期固定利率车贷时：名义利率 i = 8%，双方预期通胀 π_e = 3%，预期实际利率 r_e = 5%。到了年末一看 CPI：实际通胀竟然飙到了 π_actual = 7%！由于固定利率 i 锁死在 8% 不能改，银行事后真正到手购买力增长只有 r_actual = 8% − 7% = 1%（远低于预期的 5%），买车借款人实际少付了 4% 的真实购买力成本。"
      },
      {
        "title": "意外通缩或反通胀（Disinflation）对债务人的沉重打击",
        "detail": "反过来，若签合同时 i = 8%、预期通胀 π_e = 5%（预期实际利率 3%），结果当年实际通胀降至 1% 甚至发生 −2% 的通缩（π_actual = −2%），事后实际利率将高达 8% − (−2%) = 10%！借款人必须用越来越值钱的货币偿还债务，真实偿债负担暴增。"
      }
    ],
    "diagram": {
      "type": "bond-price-yield",
      "title": "费雪方程式构成拆解（i = r + π）与通胀意外再分配模型",
      "axes": "左栏：Nominal Rate (i) = Real Rate (r) + Inflation Compensation (π) ｜ 右栏：π_actual vs. π_expected 借贷损益天平",
      "steps": [
        "1. 事前定价（年初）：将目标实际利率 r_e 与预期通胀 π_e 叠高相加，锁定贷款合同上的名义利率刻度 i。",
        "2. 事后结算（年末）：在固定总高度 i 中扣除实际发生的通胀高度 π_actual，剩余部分即为事后实际利率 r_actual。",
        "3. 判定输赢归属：若 π_actual 吃掉了比预期更大的份额（r_actual 缩水），天平向固定利率借款人（Borrower）倾斜；反之向放贷人（Lender）倾斜。"
      ],
      "caption": "秒判口诀：固定利率合同下，“高通胀救欠债人（Borrowers win），低通胀/通缩利债主（Lenders win）”。"
    },
    "apply": "做费雪方程题先把题干数据贴上四个标签：`i`（名义）、`π_e`（预期通胀）、`π_actual`（实际通胀）、`r`（实际）。问签合同时怎么定价用 `i = r_e + π_e`；问年底真实赚了多少及谁占便宜用 `r_actual = i − π_actual` 并与 `r_e` 比较大小。",
    "applySteps": [
      "第一步（贴准事前与事后标签）：看清题目给的通胀率是 expected（事前预期）还是 actual（事后发生），切勿混减。",
      "第二步（严查正负号）：若题目出现 deflation of 2%，代入 π = −2%，则 r = i − (−2%) = i + 2%。",
      "第三步（核算损益实例）：例：合同固定 i = 7%，签约预期通胀 3%（r_e = 4%）；年末实际通胀 5% → r_actual = 7% − 5% = 2% < 4% → 银行少赚 2%，借款企业受益。"
    ],
    "pitfall": "Remember to subtract a negative number during deflation: if the nominal interest rate is 4% and deflation is 2% (π = −2%), the real interest rate is 4% − (−2%) = 6%, NOT 2%（通货紧缩时通胀率为负值，名义利率 4%、通缩 2% 时的实际利率等于 4% − (−2%) = 6%，绝不是 2%）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 4",
        "Topic 4.2 Nominal v. Real Interest Rates"
      ]
    }
  },
  "macro:4.3": {
    "goal": "Identify which function of money a scenario illustrates and compute M0, M1, and M2 levels and transfer impacts under the latest AP Macro CED rules（准确判断具体情境体现的货币职能，并严格按最新 AP 大纲计算 M0、M1、M2 数额及账户转换影响）。",
    "rule": "M0 = Currency in circulation + Bank Reserves; M1 = Currency in circulation + Checkable/Demand Deposits + Savings Deposits; M2 = M1 + Small Time Deposits (CDs) + Retail MMMFs（M0 含流通现金与银行准备金；最新大纲 M1 含流通现金、活期存款与储蓄存款；M2 = M1 + 小额定期存款 + 零售货币市场基金）。",
    "formulas": [
      {
        "label": "三大货币口径精确嵌套公式 (M0, M1, and M2 Aggregates — Latest CED)",
        "expr": "M0 = Currency in Circulation + Bank Reserves ｜ M1 = Currency in Circulation + Checkable Deposits + Savings Deposits ｜ M2 = M1 + Small Time Deposits (CDs) + Retail MMMFs",
        "note": "切记：M1 整个包含在 M2 里面（M2 = M1 + Near-moneys），但 M0 里的 Bank Reserves 不在 M1 或 M2 里！",
        "latex": [
          "M_0 = \\text{Currency in Circulation} + \\text{Bank Reserves}",
          "M_1 = \\text{Currency in Circulation} + \\text{Checkable Deposits} + \\text{Savings Deposits}",
          "M_2 = M_1 + \\text{Small Time Deposits (CDs)} + \\text{Retail MMMFs}"
        ]
      },
      {
        "label": "账户间资金转移对 M1 与 M2 的影响速查表 (Account Transfer Rules)",
        "expr": "① Cash ↔ Checking ↔ Savings 互转：M1 不变, M2 不变 ｜ ② Small CD / MMMF → Cash/Checking/Savings：M1 ↑, M2 不变 ｜ ③ Cash/Checking/Savings → Small CD / MMMF：M1 ↓, M2 不变",
        "note": "因为小额 CD 和货币市场基金属于“仅在 M2 而不在 M1”的近似货币（Near-moneys），把它们转入活期/储蓄会让 M1 增加，但总额仍在 M2 大家庭内部，故 M2 不变！",
        "latex": [
          "\\text{Cash} \\leftrightarrow \\text{Checking} \\leftrightarrow \\text{Savings}: \\quad \\Delta M_1 = 0,\\; \\Delta M_2 = 0",
          "\\text{Small CD / MMMF} \\rightarrow M_1 \\text{ Account}: \\quad M_1\\uparrow,\\; \\Delta M_2 = 0"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "货币三大职能的审题关键词秒杀法则",
        "detail": "考题考三大职能只需抓动词：① 正在花钱买东西、一手交钱一手交货（Buying, paying, settling transactions）→ Medium of exchange（交易媒介）；② 贴价签、比价格高低、记账估值（Price tags, comparing relative value, measuring worth）→ Unit of account（计价单位）；③ 把工资存起来留着明年买车或养老（Saving for future purchases, holding wealth over time）→ Store of value（价值储藏）。"
      },
      {
        "title": "商品货币（Commodity Money）与法定货币（Fiat Money）的本质分野",
        "detail": "黄金、白银、贝壳或香烟即便不当货币也有自身的使用价值（Intrinsic value，可做首饰或消费），称为商品货币；而现代美元纸币和电子存款本身没有内在价值（No intrinsic value），也不能找央行兑换成黄金，纯粹因国家法偿地位与社会信任而流通，属于法定货币（Fiat money）。"
      },
      {
        "title": "为什么最新大纲将储蓄存款（Savings Deposits）并入 M1？",
        "detail": "美联储取消了美国联邦法规 D 条例对储蓄账户每月提款/转账 6 次的历史限制，加上手机银行实时转账普及，储蓄账户的流动性已与支票活期账户（Checkable/Demand deposits）几乎无异，因此美联储自 2020 年 5 月起将储蓄存款正式纳入 M1，College Board AP 宏观大纲随之同步更新。"
      }
    ],
    "diagram": {
      "type": "money-m0-m1-m2",
      "title": "货币供应量层次（M0、M1、M2）包含关系与排除项结构图",
      "axes": "同心集合与交集模型：M0（流通现金 + 银行准备金） vs. M1（流通现金 + 活期存款 + 储蓄存款） ⊂ M2（M1 + 小额定期 CD + 零售货币基金）",
      "steps": [
        "1. 先划掉四大“非货币干扰项”：信用卡额度（Credit cards）、股票（Stocks）、政府/公司债券（Bonds）、黄金实物（Gold bullion）——统统不进 M0/M1/M2！",
        "2. 单独剥离银行准备金（Bank Reserves）：金库现金与央行准备金只进 M0，算 M1 和 M2 时严禁加进去。",
        "3. 由内向外累加 M1 与 M2：将公众流通现金 + 活期支票存款 + 储蓄存款三项相加得 M1；在 M1 基础上再加上小额定期存单（CDs）和零售货币市场基金得 M2。"
      ],
      "caption": "最新大纲警钟：做历年老真题遇到“从储蓄账户取现 $1,000 对 M1 和 M2 有何影响”时，老答案曾是 M1 增、M2 不变，但现在最新 AP 评分标准唯一正确答案是【M1 不变、M2 不变】！"
    },
    "apply": "遇到货币统计计算题，先拿笔在表格里把 Stocks、Bonds、Credit Cards 和 Bank Reserves 划掉（除非求 M0 才留 Bank Reserves）；再把 Currency + Checkable + Savings 三项打包算出 M1；最后加上 Small CDs + MMMFs 算出 M2。",
    "applySteps": [
      "第一步（清退干扰项）：算 M1/M2 时第一时间划掉 Bank Reserves、Credit Card Balances、Treasury Bonds、Corporate Stocks。",
      "第二步（三合一求 M1）：M1 = Currency in circulation + Checkable/Demand deposits + Savings deposits。",
      "第三步（加近似货币求 M2 实例）：例：流通现金 $400B、准备金 $250B、支票存款 $700B、储蓄存款 $900B、小额 CD $350B、零售货币基金 $150B → M0 = $650B；M1 = 400 + 700 + 900 = $2,000B；M2 = 2,000 + 350 + 150 = $2,500B。"
    ],
    "pitfall": "Under the current AP Macroeconomics CED, savings deposits are part of M1 (along with currency in circulation and checkable deposits), and credit cards are short-term loans—never part of M1 or M2（现行 AP 宏观考纲中储蓄存款已纳入 M1，而信用卡属于短期贷款，绝不计入 M1 或 M2）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 4",
        "Topic 4.3 Definition, Measurement, and Functions of Money"
      ]
    }
  },
  "macro:4.4": {
    "goal": "Solve T-account balance sheet problems accurately, distinguishing single-bank lending from system-wide money creation and public cash deposits from central bank open-market operations（精准求解 T 型账户资产负债表问题，严格区分单家银行与全系统扩张、公众现金存入与央行公开市场买债）。",
    "rule": "Assets (RR + ER + Loans + Bonds) = Liabilities (Deposits) + Equity; Single bank max new loans = ER; System max ΔMS from new loans = ER × (1 / rr)（资产恒等于负债加资本；单家银行最大新贷款等于超额准备金 ER；全系统通过放贷新增的最大货币供给等于 ER × 1/rr）。",
    "formulas": [
      {
        "label": "银行 T 型账户恒等式与准备金拆分 (T-Account & Reserve Identities)",
        "expr": "Total Reserves = RR + ER ｜ RR = rr × Demand Deposits ｜ Total Assets (Reserves + Loans + Bonds) = Liabilities (Deposits) + Bank Capital",
        "note": "注意：客户存款（Demand deposits）随时可被客户提走，是银行欠储户的钱，必须记在右侧【负债（Liabilities）】栏！银行放出的贷款（Loans）才是左侧【资产（Assets）】！",
        "latex": [
          "\\text{Total Reserves} = RR + ER, \\qquad RR = rr \\times \\text{Demand Deposits}",
          "\\text{Assets } (\\text{Reserves} + \\text{Loans} + \\text{Bonds}) = \\text{Liabilities } (\\text{Deposits}) + \\text{Bank Capital}"
        ]
      },
      {
        "label": "公众存入现金 $X 的三级精确公式 (Public Cash Deposit of $X)",
        "expr": "① Immediate ΔM1 = $0 ｜ ② Single Bank Max New Loan = ER = (1 − rr)X ｜ ③ System Max ΔDeposits = X · (1/rr), System Max ΔMS = ΔLoans = (1 − rr)X · (1/rr)",
        "note": "验证恒等关系：全系统 ΔMS = ΔCurrency (−$X) + ΔDeposits (+X/rr) = (1 − rr)X / rr，与用 ER × (1/rr) 算出的结果 100% 吻合！",
        "latex": [
          "\\text{Cash Deposit } X: \\quad \\Delta M_{1,\\text{init}} = 0, \\qquad \\Delta \\text{Loans}_{\\text{1-bank}} = ER = (1 - rr)X",
          "\\max \\Delta \\text{Deposits} = \\frac{X}{rr}, \\qquad \\max \\Delta MS = \\frac{ER}{rr} = \\frac{(1 - rr)X}{rr}"
        ]
      },
      {
        "label": "央行公开市场买债 $OMO 的扩张公式 (Central Bank Bond Purchase of $OMO)",
        "expr": "Buy Bonds from Bank: ΔRR = $0, ΔER = +$OMO ⟹ System Max ΔMS = $OMO × (1 / rr) ｜ Buy Bonds from Public: Immediate ΔM1 = +$OMO, Total Max ΔMS = $OMO × (1 / rr)",
        "note": "无论央行向商业银行还是向非银行公众购买 $OMO 国债，全系统货币供应量的最大变动额统统等于 `$OMO × (1 / rr)`！",
        "latex": [
          "\\text{Central Bank Buys Bonds } (\\$OMO): \\quad \\max \\Delta MS = \\$OMO \\times \\frac{1}{rr}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "商业银行“靠放贷创造货币”的微观链条",
        "detail": "银行接收存款本身并不创造新货币，【发放贷款（Making loans）】才创造新货币！当 A 银行把 $800 超额准备金贷给购车者，购车者付给车商并存入 B 银行后：原储户的 $1,000 活期存款分毫未少，车商在 B 银行又多出了 $800 活期存款！B 银行留足 rr×$800 法定准备金后再贷出剩余部分，如此循环派生。"
      },
      {
        "title": "现实货币扩张小于理论上限 `1 / rr` 的两大漏损原因",
        "detail": "简单货币乘数 `1 / rr` 建立在两个极端理想假设之上：① 银行把每一分超额准备金都全部贷光（Zero excess reserves held）；② 借款人没有留一分钱现金在口袋里，全额存回银行（Zero cash leakages）。现实中只要银行因谨慎留存部分超额准备金，或公众增持现金，实际乘数必然小于 `1 / rr`。"
      },
      {
        "title": "客户大额取现导致法定准备金不足时的救急渠道",
        "detail": "当某家原本没有超额准备金（Fully loaned up）的银行遭遇储户取现时，其实际准备金降幅大于法定准备金降幅，产生准备金缺口。在不提前催收贷款或变卖房产的前提下，该银行可通过两条核心渠道补足准备金：① 在联邦基金市场向其他商业银行拆借（付 Federal funds rate）；② 向中央银行贴现窗口借款（付 Discount rate），或出售持有的国债。"
      }
    ],
    "diagram": {
      "type": "t-account-multiplier",
      "title": "商业银行 T 型账户配平与多倍存款货币派生流程图",
      "axes": "左表：Assets（RR + ER + Loans + Securities） = Liabilities（Demand Deposits） + Equity ｜ 右图：Bank A → Bank B → Bank C 递减放贷链",
      "steps": [
        "1. 先算法定底线（RR）：看右侧 Demand Deposits 总额，乘以法定准备金率 rr，锁死左侧不可动用的 Required Reserves。",
        "2. 剥离可贷子弹（ER）：用左侧 Total Reserves 减去 RR 得出 Excess Reserves——这就是本行独自能新放贷款的天花板。",
        "3. 放大全系统（× 1/rr）：若问全银行体系最多新创造多少贷款与货币供给（ΔMS），将现有可贷出的 ER 乘以 1/rr。"
      ],
      "caption": "考场防坑三问：① 问单家银行还是全系统？② 问 ΔDeposits 还是 ΔMoney Supply？③ 钱来自居民床底现金还是央行新印钞买债？"
    },
    "apply": "做 T 型账户题养成“先切蛋糕再看问法”的肌肉记忆：先在草稿纸上把 Total Reserves 切成 RR（= rr × Deposits）和 ER 两块；问 single bank 就答 ER；问 banking system money supply 就答 `ER × (1 / rr)`（若是央行买公众债券则别忘了加上首轮已进 M1 的那笔存款）。",
    "applySteps": [
      "第一步（配平核查）：确认左侧资产合计等于右侧负债加所有者权益合计，读准法定准备金率 rr 与乘数 1/rr。",
      "第二步（切出 ER）：RR = rr × Demand Deposits；ER = Total Reserves − RR。",
      "第三步（区分单行与全系统实例）：例：存款 $300,000，总准备金 $50,000，rr = 10% → RR = $30,000，ER = $20,000 → 本行最多新放贷 $20,000；全系统利用这笔 ER 最多新增贷款及货币供给 $20,000 × (1/0.10) = $200,000。"
    ],
    "pitfall": "A single bank can lend out at most its own excess reserves (ER), NEVER ER × (1/rr); and depositing $10,000 of mattress cash into checking immediately changes M1 by $0, expanding M1 eventually by at most [(1 − rr) × $10,000] × (1/rr)（单家银行最多只能贷出自身超额准备金 ER；公众存入现金即时 ΔM1 为 0，最终最大 ΔM1 等于首轮超额准备金乘以 1/rr）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 4",
        "Topic 4.4 Banking and the Expansion of the Money Supply"
      ]
    }
  },
  "macro:4.5": {
    "goal": "Graph and analyze equilibrium and shifts in the Money Market, tracing how PL, Real GDP, technology, and MS changes alter the nominal interest rate and bond prices（规范绘制并分析货币市场均衡与平移，精准推导物价、实际产出、支付技术与货币供给变动对名义利率及债券价格的传导）。",
    "rule": "Vertical axis = Nominal Interest Rate (i), Horizontal = Quantity of Money (M). MD slopes down because i is the opportunity cost of holding money; PL ↑ or Real GDP ↑ shifts MD right (i ↑, M unchanged), while MS ↑ shifts vertical MS right (i ↓, M ↑)（纵轴为名义利率 i；物价或实际 GDP 上升使 MD 右移推高 i；货币供给增加使垂直 MS 右移压低 i）。",
    "formulas": [
      {
        "label": "货币需求（MD）三大平移驱动因子 (Three Shifters of Money Demand)",
        "expr": "① Aggregate Price Level (PL) ↑ ⟹ MD 右移 ｜ ② Real GDP / Income (Y) ↑ ⟹ MD 右移 ｜ ③ Mobile Payment / ATM / Credit Card Tech ↑ ⟹ MD 左移",
        "note": "前两项归结为【名义 GDP = PL × Y】增加，日常结账需要揣更多钞票/活期余额（交易需求 ↑）；第三项降低了变现交易成本，减少了日常闲置持币需求。",
        "latex": [
          "PL\\uparrow \\Longrightarrow MD \\text{ shifts Right}, \\qquad Y\\uparrow \\Longrightarrow MD \\text{ shifts Right}, \\qquad \\text{Payment Tech}\\uparrow \\Longrightarrow MD \\text{ shifts Left}"
        ]
      },
      {
        "label": "财政政策向货币市场与债券市场的跨图传导链 (AD–AS → Money Market → Bonds)",
        "expr": "扩张性财政政策 (G ↑ or T ↓) ⟹ AD 右移 ⟹ PL ↑ & Real GDP (Y) ↑ ⟹ 交易货币需求 MD 右移 ⟹ 名义利率 i ↑ ⟹ 已发行债券价格 P_bond ↓",
        "note": "这条五环跨模型传导链是 AP 宏观选择题与综合大题的最高频考法之一，完美解释为何“政府增加支出会推高名义利率并压低债券价格”！",
        "latex": [
          "G\\uparrow \\text{ or } T\\downarrow \\Longrightarrow AD\\uparrow \\Longrightarrow PL\\uparrow,\\; Y\\uparrow \\Longrightarrow MD\\uparrow \\Longrightarrow i\\uparrow \\Longrightarrow P_{\\text{bond}}\\downarrow"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "非均衡修复机制（一）：利率过高时的“货币过剩 → 抢购债券”",
        "detail": "当现行名义利率高于均衡利率（i > i*）时，持币机会成本极高，公众只想持有少量货币（MD < MS），市场上出现超额货币供给（Money surplus）。家庭与企业纷纷用多余现金去【购买生息债券】→ 债券需求上升推高债券价格（P_bond ↑）→ 债券收益率即名义利率随之回落至均衡值 i*。"
      },
      {
        "title": "非均衡修复机制（二）：利率过低时的“货币短缺 → 抛售债券”",
        "detail": "当现行名义利率低于均衡利率（i < i*）时，持币机会成本极低，公众想持有的货币量超过央行供给量（MD > MS），出现货币短缺（Money shortage）。为了换取日常交易所需的现金，公众纷纷【抛售手中持有的债券】→ 债券供给增加砸低债券价格（P_bond ↓）→ 名义利率被迫上升直至回到均衡值 i*。"
      },
      {
        "title": "为什么通胀（PL ↑）不会平移 AD，却会平移货币市场中的 MD？",
        "detail": "在 AD–AS 图中，物价 PL 是纵轴，PL 上升引起沿 AD 的移动；但在货币市场图中，纵轴是名义利率 i（没有 PL！），因此物价 PL 属于图外外生参数——一篮子菜从 $100 涨到 $150，哪怕买同样多的菜也需要多带 50% 的货币，故 MD 整条向右平移（这恰恰就是 Topic 3.1“利率效应”的底层图形！）。"
      }
    ],
    "diagram": {
      "type": "money-market-graph",
      "title": "货币市场模型：垂直货币供给（MS）、货币需求（MD）与均衡名义利率",
      "axes": "纵轴：Nominal Interest Rate (i，名义利率) ｜ 横轴：Quantity of Money (M，货币数量)",
      "steps": [
        "1. 严查双轴标注：落笔第一件事把纵轴写全 Nominal Interest Rate (i)，横轴写 Quantity of Money (M)，切忌简写成模糊的 Interest rate 或 r！",
        "2. 画出垂直 MS 与倾斜 MD：MS1 垂直于横轴 Q1 处（由央行锁定），MD1 向右下倾斜，交点确定初始均衡名义利率 i1。",
        "3. 区分两类平移结果：若 PL ↑ 或 Y ↑ 使 MD1 右移至 MD2，交点沿垂直 MS1 正上移（i1 → i2，货币量仍为 Q1）；若央行扩表使 MS1 右移至 MS2，交点沿 MD1 右下移（i ↓ 且货币量 Q ↑）。"
      ],
      "caption": "两大资金市场铁律对照：Money Market = 短期流动性 vs 债券 = 纵轴 Nominal Interest Rate (i) & 垂直 MS；Loanable Funds = 储蓄 vs 投资借款 = 纵轴 Real Interest Rate (r) & 向右上倾斜 SLF。"
    },
    "apply": "解货币市场题分三步：一看冲击是央行货币工具（动垂直 MS）还是物价/产出/支付科技（动倾斜 MD）；二读交点纵坐标确定名义利率 i 的升降；三若题目追问债券价格或总需求，立刻接上 `i ↑ → P_bond ↓` 与 `i ↑ → I ↓ → AD 左移`。",
    "applySteps": [
      "第一步（定动哪条线）：央行买债/卖债/调准备金率（有限准备金下）动垂直 MS；PL、Real GDP、移动支付技术动 MD；名义利率本身变化只沿 MD 移动。",
      "第二步（看横轴变不变）：若只动 MD 而 MS 不动，横轴均衡货币量 M 一定选 No change / Remains unchanged！",
      "第三步（跨图串联实例）：例：总需求激增引发经济扩张（PL ↑ 且 Real GDP ↑）→ 交易货币需求增加 → MD 右移 → 均衡名义利率 i ↑（货币量不变）→ 存量债券价格下跌。"
    ],
    "pitfall": "Always label the vertical axis of the Money Market graph as Nominal Interest Rate (i)—never Real Interest Rate (r)—and remember that shifting MD against a vertical MS curve changes i without changing the equilibrium quantity of money（货币市场纵轴必须标名义利率 i 而非实际利率 r；且在垂直 MS 下平移 MD 只改变均衡名义利率，不改变均衡货币数量）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 4",
        "Topic 4.5 The Money Market"
      ]
    }
  },
  "macro:4.6": {
    "goal": "Select the right monetary policy tool and graph (Money Market vs. Reserve Market) based on whether the banking system has limited or ample reserves, and trace short-run effects on AD, output, and inflation（先辨明有限准备金还是充足准备金体制，精准匹配工具与图形并推导对总需求、产出与物价的短期影响）。",
    "rule": "Limited Reserves: Expansionary = Buy bonds / Lower rr / Lower DR (MS ↑ → i ↓); Contractionary = Sell bonds / Raise rr / Raise DR (MS ↓ → i ↑). Ample Reserves: OMOs do NOT move the policy rate; Expansionary = Lower administered rates (IOR ↓ & DR ↓ → Policy rate ↓); Contractionary = Raise administered rates (IOR ↑ & DR ↑ → Policy rate ↑)（有限准备金靠买卖国债/调 rr/调 DR 改供给；充足准备金下买卖国债不改利率，必须靠升降管理利率 IOR 与 DR 上下平移需求阶梯底线！）。",
    "formulas": [
      {
        "label": "双框架工具全对照表 (Limited Reserves vs. Ample Reserves Side-by-Side)",
        "expr": "Limited Reserves (用 Money Market 或 SR 交斜线段): 救衰退 = Buy Bonds, rr ↓, DR ↓ ｜ 控通胀 = Sell Bonds, rr ↑, DR ↑  ‖  Ample Reserves (用 Reserve Market, SR 交 IOR 平底段): 救衰退 = Lower Administered Rates (IOR ↓, DR ↓) ｜ 控通胀 = Raise Administered Rates (IOR ↑, DR ↑)",
        "note": "为什么充足准备金下仍偶尔用 OMO？仅用于技术性维持银行体系准备金总量保持充足，不再作为调节政策利率的工具！",
        "latex": [
          "\\text{Limited Reserves: } \\quad \\text{Expansionary} = \\text{Buy Bonds},\\; rr\\downarrow,\\; DR\\downarrow; \\qquad \\text{Contractionary} = \\text{Sell Bonds},\\; rr\\uparrow,\\; DR\\uparrow",
          "\\text{Ample Reserves: } \\quad \\text{Expansionary} = IOR\\downarrow,\\; DR\\downarrow; \\qquad \\text{Contractionary} = IOR\\uparrow,\\; DR\\uparrow"
        ]
      },
      {
        "label": "准备金市场“阶梯形”需求曲线上下界法则 (Reserve Market Bounds)",
        "expr": "Upper Horizontal Ceiling = Discount Rate (DR) ｜ Middle Downward-Sloping Segment = Limited Reserves Region ｜ Lower Horizontal Floor = Interest on Reserves (IOR)",
        "note": "套利逻辑：没有银行愿意在同业市场以高于 DR 的利率借钱（不如直接找央行贴现窗口借）；也没有银行愿意以低于 IOR 的利率把钱借给同行（不如安全存在央行吃无风险的 IOR 利息）！",
        "latex": [
          "\\text{Upper Ceiling} = \\text{Discount Rate}, \\qquad \\text{Sloped Middle} = \\text{Limited}, \\qquad \\text{Lower Floor} = IOR"
        ]
      },
      {
        "label": "货币政策向实体经济传导总链条 (Monetary Transmission to AD–AS)",
        "expr": "Expansionary Policy ⟹ Policy Rate (FFR) ↓ ⟹ Market Interest Rates (i & r) ↓ ⟹ Business Investment (I) ↑ & Interest-Sensitive Consumption (C) ↑ ⟹ AD 右移 ⟹ Y ↑, PL ↑, u ↓",
        "note": "紧缩性货币政策将所有箭头全部反转（Policy Rate ↑ → i & r ↑ → I & C ↓ → AD 左移 → Y ↓, PL ↓, u ↑）；短期实际利率随名义利率同向变动。",
        "latex": [
          "\\text{Expansionary Policy} \\Longrightarrow FFR\\downarrow \\Longrightarrow i, r\\downarrow \\Longrightarrow I, C\\uparrow \\Longrightarrow AD\\uparrow \\Longrightarrow Y\\uparrow,\\; PL\\uparrow,\\; u\\downarrow"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么充足准备金下“公开市场买卖国债（OMO）”调节利率会失效？",
        "detail": "在准备金市场（Reserve Market）图中，当商业银行持有的准备金极其充裕（例如 $3,200 billion）时，垂直的准备金供给线（SR）已经远远落在右侧由准备金利率（IOR，如 4.0%）构成的【水平平底段】上。此时央行若在公开市场小幅买入或卖出 $50 billion 国债，只是把垂直的 SR 在这段 4.0% 的水平直线上往右挪到 $3,250B 或往左挪到 $3,150B——交点的高度依然死死钉在 4.0%，政策利率纹丝不动！"
      },
      {
        "title": "充足准备金下如何靠“管理利率（Administered Rates）”精准控温？",
        "detail": "既然左右挪垂直供给线 SR 没用，央行就直接上下搬动水平需求底线！若经济面临通胀过热，美联储直接宣布上调管理利率——把准备金利率（IOR）从 4.0% 提高到 4.5%（同时同步上调贴现率 DR），整条准备金需求曲线的水平下底线随之向上抬升至 4.5%，垂直 SR 与新底线的交点立刻升至 4.5%，银行间拆借政策利率（FFR）及全社会借贷利率应声上涨，抑制 I 和 C，使 AD 左移降温！"
      },
      {
        "title": "货币政策的时滞特点（与财政政策对比）",
        "detail": "货币政策同样存在识别时滞（Recognition lag），以及显著的【生效执行时滞（Operational / Implementation lag）】：利率下调后，企业重新评估项目、申请贷款、买机器开工建设往往需要 6–18 个月才能充分反映到 AD 与 GDP 上；但货币政策的【决策时滞（Administrative/Decision lag）极短】，央行货币政策委员会无需经过国会立法即可迅速调整政策。"
      }
    ],
    "diagram": {
      "type": "reserve-market-ample",
      "title": "准备金市场模型（阶梯形准备金需求曲线：有限准备金区 vs. 充足准备金区）",
      "axes": "纵轴：Policy Rate / Federal Funds Rate (政策利率 / 联邦基金利率) ｜ 横轴：Quantity of Reserves (银行准备金数量)",
      "steps": [
        "1. 画出三段阶梯形准备金需求线（DR）：左上端是高度等于贴现率（Discount Rate）的水平平顶 → 中间向右下倾斜段 → 右下端是高度等于准备金利率（IOR）的水平平底。",
        "2. 判断垂直供给线（SR）落点：若 SR 交在中间斜线段 = 【有限准备金体制】（OMO 左右平移 SR 即可升降政策利率）；若 SR 交在右下水平平底段 = 【充足准备金体制】（美联储现状）。",
        "3. 绘制充足准备金政策操作：在充足准备金区，降息救衰退时将水平下底 IOR（及上顶 DR）向下平移（SR 不必动，交点直接下移）；加息控通胀时将 IOR 水平底线向上平移！"
      ],
      "caption": "FRQ 双图必杀技：题目写 Limited reserves → 画 Money Market（移垂直 MS）；题目写 Ample reserves → 画 Reserve Market（上下移阶梯形 DR 的水平底线 IOR）！"
    },
    "apply": "做任何货币政策题，第一眼先在题干里搜关键词 `limited reserves` 还是 `ample reserves`：① 若写明 `ample reserves`，立刻枪毙所有 `buy/sell bonds` 和 `reserve requirement` 选项，只找 `administered rates / interest on reserves (IOR)`！② 若写明 `limited reserves`（或提及货币乘数与无超额准备金），则用 `Buy bonds = Bigger MS` / `Sell bonds = Smaller MS`。",
    "applySteps": [
      "第一步（先判准备金体制）：圈出题干是 Limited Reserves 还是 Ample Reserves（若完全未提体制但选项只有 IOR 或只有 OMO，按对应正确方向选；若同框对比则严守体制边界）。",
      "第二步（匹配扩张或紧缩工具）：救衰退（降利率）：有限体制选 Buy bonds / rr ↓ / DR ↓，充足体制选 Lower IOR / Lower administered rates；控通胀（升利率）全部反向。",
      "第三步（定量验算实例）：例：有限准备金且零超额准备金下，rr = 10%（乘数 = 10），央行公开市场买入 $200M 国债 → 最大 ΔMS = +$2,000M → MS 右移 → i ↓ → I ↑ → AD 右移。"
    ],
    "pitfall": "In an economy with AMPLE reserves, open-market operations and reserve requirement changes do NOT change the policy rate; the central bank MUST raise or lower administered interest rates (primarily Interest on Reserves, IOR)（在充足准备金银行体系中，公开市场操作和调整法定准备金率均无法改变政策利率，央行必须上调或下调以准备金利率 IOR 为核心的管理利率！）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 4",
        "Topic 4.6 Monetary Policy"
      ]
    }
  },
  "macro:4.7": {
    "goal": "Compute private saving, public saving, national savings, and open-economy investment, and trace shifts in SLF and DLF to predict changes in the real interest rate and capital formation（准确核算私人储蓄、公共储蓄、国民储蓄与开放经济投资，推导 SLF 与 DLF 平移对实际利率及长期资本积累的影响）。",
    "rule": "Vertical axis = Real Interest Rate (r). National Savings S = (Y − T − C) + (T − G) = Y − C − G; Open-economy I = S + Net Capital Inflow. Savers/Capital Inflows shift SLF; Business Investment Opportunities/Deficit Borrowing shift DLF（纵轴为实际利率 r；储蓄与外资流入移动 SLF，企业投资前景与赤字借款移动 DLF）。",
    "formulas": [
      {
        "label": "封闭与开放经济下的储蓄—投资恒等式 (Savings–Investment Identities)",
        "expr": "Private Saving = Y − T − C ｜ Public Saving = T − G ｜ National Savings (S) = Private + Public = Y − C − G ｜ Open Economy: I = S + Net Capital Inflow",
        "note": "当 T > G 时公共储蓄为正（Budget Surplus）；当 T < G 时公共储蓄为负（Budget Deficit）；当 T = G 时预算平衡（Public Saving = 0）。",
        "latex": [
          "S_{\\text{private}} = Y - T - C, \\qquad S_{\\text{public}} = T - G, \\qquad S_{\\text{national}} = Y - C - G",
          "\\text{Open Economy:} \\quad I = S_{\\text{national}} + \\text{Net Capital Inflow}"
        ]
      },
      {
        "label": "可贷资金供给（SLF）与需求（DLF）平移速查表 (Shifters of SLF & DLF)",
        "expr": "SLF 右移 (r ↓): 居民储蓄意愿 ↑, 利息税减免, 预算盈余 ↑, 外资净流入 ↑ ｜ DLF 右移 (r ↑): 企业预期投资回报率 ↑, 投资税收抵免 (ITC), 政府预算赤字借款 ↑",
        "note": "外资流出（Capital outflow / Capital flight）意味着外国撤走资金或本国储蓄外流，会使本国 SLF 向左平移，推高本国实际利率 r！",
        "latex": [
          "\\text{Saving}\\uparrow,\\; \\text{Surplus}\\uparrow,\\; \\text{Cap. Inflow}\\uparrow \\Longrightarrow S_{LF} \\text{ shifts Right } (r\\downarrow)",
          "\\text{Expected Return}\\uparrow,\\; ITC\\uparrow,\\; \\text{Deficit Borrowing}\\uparrow \\Longrightarrow D_{LF} \\text{ shifts Right } (r\\uparrow)"
        ]
      },
      {
        "label": "可贷资金市场到长期经济增长（LRAS）的黄金连接链 (r → I → Capital Stock → LRAS)",
        "expr": "National Savings ↑ (SLF 右移) ⟹ Real Interest Rate (r) ↓ ⟹ Business Investment in Physical Capital (I) ↑ ⟹ Capital Formation ↑ ⟹ Long-Run LRAS 右移 & PPC 外移",
        "note": "这是 AP 宏观 FRQ 第 1 题最经典的大结局最后一问：实际利率下降刺激当期新厂房设备投资 I，在长期扩大实物资本存量，提升潜在产出 Yf！",
        "latex": [
          "S_{LF}\\uparrow \\Longrightarrow r\\downarrow \\Longrightarrow I_{\\text{capital}}\\uparrow \\Longrightarrow \\Delta K\\uparrow \\Longrightarrow LRAS \\text{ shifts Right \\& } PPC \\text{ Outward}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "政府预算赤字的挤出效应前奏（Crowding-Out Preview in Loanable Funds）",
        "detail": "当政府实施扩张性财政政策（增加 G 或减税 T ↓）产生预算赤字且发债融资时，政府涌入可贷资金市场与私营企业争夺有限储蓄（DLF 向右平移，或公共储蓄为负使 SLF 向左平移），推高均衡实际利率（r ↑）。更高的实际借贷成本迫使部分私营企业放弃原本计划的厂房设备投资（Private I ↓），从而在长期减缓实物资本积累速度。"
      },
      {
        "title": "开放经济中的国际资本流动（Capital Inflows vs. Outflows）",
        "detail": "在全球化金融市场中，本国企业投资不仅靠本国国民储蓄，还可以借用外国储蓄。若外国投资者看好本国经济稳定或本国资产回报而将金融资本汇入本国（Capital inflow ↑），本国可贷资金池扩大，SLF 向右平移，压低实际利率（r ↓）；反之若本国政治经济风险上升引发资本外逃（Capital outflow ↑），SLF 向左平移，推高实际利率（r ↑）并打压存量债券价格。"
      },
      {
        "title": "央行货币政策 vs. 可贷资金市场：千万别混为一谈！",
        "detail": "考生常问：题目给“居民储蓄率上升”画哪个图？画【Loanable Funds Market（SLF 右移）】！题目给“央行公开市场买债（有限准备金）”画哪个图？优先画【Money Market（MS 右移）】！注意居民多存钱是把消费变成储蓄（改变 SLF），并不会直接改变货币供应量 M1/M2！"
      }
    ],
    "diagram": {
      "type": "loanable-funds-crowding",
      "title": "可贷资金市场模型：储蓄供给（SLF）、投资与赤字借款需求（DLF）及实际利率",
      "axes": "纵轴：Real Interest Rate (r，实际利率) ｜ 横轴：Quantity of Loanable Funds (QLF，可贷资金数量)",
      "steps": [
        "1. 严查双轴标注：纵轴一字不差写清 Real Interest Rate (r)，横轴写 Quantity of Loanable Funds (QLF)。",
        "2. 画出正常交叉双斜线：SLF1 向右上方倾斜（储户），DLF1 向右下方倾斜（借款人），交点定出初始均衡实际利率 r1 与资金量 Q1。",
        "3. 按身份平移读新利率：储户/外资变动移 SLF；企业投资项目/政府赤字发债移 DLF，标出新实际利率 r2 并顺势推导对私人实物投资 I 及长期 LRAS 的影响。"
      ],
      "caption": "FRQ 高分衔接句模板：“Because the real interest rate decreases, gross private domestic investment in plant and equipment increases, expanding the physical capital stock and shifting LRAS to the right in the long run.”"
    },
    "apply": "做可贷资金市场题先按“谁掏钱存（SLF）、谁伸手借（DLF）”给事件归队：① 核算题用 `Private (Y−T−C) + Public (T−G) = National Savings`，开放经济再加 `Net Capital Inflow` 得总投资 `I`；② 趋势题锁定实际利率 `r` 升降后，永远记住 `r ↓ → Private I ↑ → 长期 LRAS 右移`。",
    "applySteps": [
      "第一步（身份归队）：家庭储蓄习惯、利息免税、外资流入归 SLF；企业投资乐观、投资税收抵免、政府赤字借款归 DLF（或赤字减少公共储蓄归 SLF）。",
      "第二步（判实际利率 r）：SLF 右移或 DLF 左移 → r ↓；SLF 左移或 DLF 右移 → r ↑。",
      "第三步（国民储蓄核算实例）：例：Y = $5,000B，C = $3,200B，G = $1,100B，T = $950B，净外资流入 = $250B → 私人储蓄 = 5000−950−3200 = $850B，公共储蓄 = 950−1100 = −$150B → 国民储蓄 = $700B → 国内总投资 I = 700 + 250 = $950B。"
    ],
    "pitfall": "Label the vertical axis of the Loanable Funds Market strictly as Real Interest Rate (r), draw SLF upward sloping (NOT vertical!), and remember that an investment tax credit shifts DLF right (firms borrow more), whereas a savings tax incentive shifts SLF right (households save more)（可贷资金市场纵轴必标实际利率 r，SLF 向右上倾斜而非垂直；投资税收抵免使企业多借钱从而右移 DLF，储蓄利息减税使家庭多存钱从而右移 SLF）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 4",
        "Topic 4.7 The Loanable Funds Market"
      ]
    }
  },
  "macro:5.1": {
    "goal": "Analyze all four short-run combinations of fiscal and monetary policy to determine which macroeconomic variables change definitely and which remain indeterminate（拆解四种短期财政与货币政策组合，精准判断各宏观变量的确定变动与不确定性）。",
    "rule": "Same-direction policies yield a definite AD/Y/PL/u shift and an indeterminate interest rate; opposite-direction policies yield a definite interest-rate and private-investment change and an indeterminate AD/Y/PL/u shift（同向组合定产出与通胀、不定利率；反向组合定利率与私人投资、不定产出）。",
    "formulas": [
      {
        "label": "同向政策组合法则 (Reinforcing Policy Mixes)",
        "expr": "双扩张 (Exp. Fiscal + Exp. Monetary) → AD ↑, Y ↑, PL ↑, u ↓, r/i 不确定 ｜ 双紧缩 (Contr. Fiscal + Contr. Monetary) → AD ↓, Y ↓, PL ↓, u ↑, r/i 不确定",
        "note": "应对严重衰退首选双扩张；应对恶性需求拉动型通胀首选双紧缩。因两项政策对借贷市场/货币市场利率作用方向相反，利率净变化为 Indeterminate。",
        "latex": [
          "\\text{Exp. Fiscal + Exp. Monetary} \\Longrightarrow AD\\uparrow,\\; Y\\uparrow,\\; PL\\uparrow,\\; u\\downarrow,\\; r\\text{ Indeterminate}",
          "\\text{Con. Fiscal + Con. Monetary} \\Longrightarrow AD\\downarrow,\\; Y\\downarrow,\\; PL\\downarrow,\\; u\\uparrow,\\; r\\text{ Indeterminate}"
        ]
      },
      {
        "label": "反向政策组合法则 (Opposing Policy Mixes)",
        "expr": "扩财 + 紧货 → r/i 确定上升 (↑), I 确定下降 (↓), AD/Y/PL 不确定 ｜ 紧财 + 扩货 → r/i 确定下降 (↓), I 确定上升 (↑), AD/Y/PL 不确定",
        "note": "扩财（赤字借贷 r ↑）+ 紧货（卖债/加息 r ↑）双重推高利率；紧财（减少赤字借贷 r ↓）+ 扩货（买债/降息 r ↓）双重压低利率并刺激企业资本投资 I。",
        "latex": [
          "\\text{Exp. Fiscal + Con. Monetary} \\Longrightarrow r\\uparrow,\\; I\\downarrow,\\; AD\\text{ \\& } Y\\text{ Indeterminate}",
          "\\text{Con. Fiscal + Exp. Monetary} \\Longrightarrow r\\downarrow,\\; I\\uparrow,\\; AD\\text{ \\& } Y\\text{ Indeterminate}"
        ]
      },
      {
        "label": "双制度货币政策工具对照 (Limited vs. Ample Reserves Tools)",
        "expr": "扩张货币 = OMO 买债 / RRR ↓ / DR ↓（有限准备金） 或 下调 IOR 与 DR（充足准备金）",
        "note": "紧缩货币则相反（OMO 卖债 / RRR ↑ / DR ↑，或上调管理利率 IOR 与 DR）。解题时先将具体操作翻译为“扩货”或“紧货”，再套入四宫格。",
        "latex": [
          "\\text{Exp. Monetary} = \\text{OMO Buy / } rr\\downarrow \\text{ / } DR\\downarrow \\;(\\text{Limited}) \\quad \\text{or} \\quad IOR\\downarrow,\\; DR\\downarrow \\;(\\text{Ample})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：为什么“双扩张”会让利率变得不确定（Indeterminate）？",
        "detail": "政府实施赤字扩张性财政（G ↑ 或 T ↓）时：① 在可贷资金市场上政府发债使 D_LF 右移，推高实际利率 r；② 在货币市场上 AD 右移带动名义收入（PL × Y）上升，交易性货币需求 MD 右移，推高名义利率 i。与此同时，央行实施扩张性货币政策（买债使 MS 右移，或下调 IOR）压低利率 i 与 r。两股力量一上一下，若不知相对幅度，最终利率必为 Indeterminate。"
      },
      {
        "title": "机制二：为什么“紧财政 + 宽货币”是充分就业下促投资的黄金组合？",
        "detail": "当经济已处于充分就业（Y = Yf）时，若单纯使用宽松货币刺激私人投资（I ↑），会导致 AD 过度右移引发通胀；若搭配紧缩性财政（G ↓ 或 T ↑），一方面抵消 AD 右移从而稳住物价水平（PL 不变），另一方面政府减少借贷（D_LF 左移）与央行降息协同把实际利率 r 压到更低水平，使私人设备与厂房投资（I）显著增长，加速长期资本积累。"
      },
      {
        "title": "机制三：为什么“宽财政 + 紧货币”会造成最严重的私人投资萎缩？",
        "detail": "政府大幅减税或增加赤字支出（D_LF 右移 → r ↑），而央行同时为防通胀而抛售国债或上调管理利率（MS 左移或政策利率 ↑ → i, r ↑）。两条渠道同向推高借贷成本，利率确定大幅攀升，对利率敏感的私人部门投资（I）与耐用品消费遭到双重挤压。"
      }
    ],
    "diagram": {
      "type": "policy-mix-grid",
      "title": "短期财政与货币政策 2×2 四宫格效应矩阵 (Fiscal & Monetary Policy Mix Matrix)",
      "axes": "行维度：Fiscal Policy（扩张 G↑/T↓ vs. 紧缩 G↓/T↑） × 列维度：Monetary Policy（扩张 买债/降息 vs. 紧缩 卖债/加息）",
      "steps": [
        "1. 翻译工具定象限：先将题干中的具体操作翻译为政策方向（如“减税 + 央行公开市场卖债” = 扩张性财政 + 紧缩性货币），锁定对应象限。",
        "2. 分列两表的独立效应：分别写出财政政策对（AD, r）的箭头和货币政策对（AD, r）的箭头。例如扩财：(AD ↑, r ↑)；紧货：(AD ↓, r ↑)。",
        "3. 同向相加、反向标不确定：两个箭头方向一致的变量即为必然结论（如 r ↑ + r ↑ ⇒ r 确定上升，进而私人投资 I 确定下降）；箭头相反的变量（AD ↑ vs. AD ↓）标记为 Indeterminate。"
      ],
      "caption": "核心速记口诀：同向组合保产出（AD/Y/PL/u 确定，r 不定）；反向组合锁利率（r 与 I 确定，AD/Y/PL/u 不定）。"
    },
    "apply": "遇到政策组合选择题，切勿凭直觉猜净效应！严格执行“翻译政策方向 → 拆解(AD, r)双箭头 → 合并同类项”三步法，任何一正一负抵消的变量直接选 Indeterminate。",
    "applySteps": [
      "第一步（识主体、辨扩紧）：区分财政动作（G ↑ / TR ↑ / T ↓ 为扩财；反之为紧财）与央行动作（OMO Buy / RRR ↓ / DR ↓ / IOR ↓ 为扩货；反之为紧货）。",
      "第二步（画双行箭头表）：第一行写财政对 [AD, 利率 r] 的影响（扩财：AD ↑, r ↑；紧财：AD ↓, r ↓）；第二行写货币对 [AD, 利率 r] 的影响（扩货：AD ↑, r ↓；紧货：AD ↓, r ↑）。",
      "第三步（叠加判确定性）：例：政府削减支出 G ↓（AD ↓, r ↓）且央行买入国债（AD ↑, r ↓）→ 纵向相加得 r 确定下降（↓）、私人投资 I 确定上升（↑），而 AD、实际 GDP（Y）、物价（PL）与失业率（u）均为 Indeterminate。"
    ],
    "pitfall": "Never assume two expansionary policies lower interest rates: deficit-financed fiscal expansion pushes interest rates up while monetary expansion pushes them down, making the net interest rate change indeterminate（切忌误判双扩张会降息：扩财推高利率、扩货压低利率，叠加后利率变动不确定）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 5",
        "TOPIC 5.1 Fiscal and Monetary Policy Actions in the Short Run"
      ]
    }
  },
  "macro:5.2": {
    "goal": "Translate AD, SRAS, and NRU shocks accurately between the AD-AS model and the SRPC-LRPC diagram in both the short run and the long run（在短期与长期框架下，精准实现 AD-AS 模型冲击向菲利普斯曲线点移与线移的双向映射）。",
    "rule": "AD shifts move the economy along a fixed SRPC (opposite horizontally to Y); SRAS shocks and expected-inflation changes shift SRPC (opposite horizontally to SRAS); only changes in NRU shift the vertical LRPC（AD 变动沿 SRPC 点移，SRAS 与通胀预期变动使 SRPC 线移，唯有 NRU 变动才移动 LRPC）。",
    "formulas": [
      {
        "label": "缺口位置与周期性失业判别式 (Output Gaps on Phillips Curve)",
        "expr": "点在 LRPC 左侧 (u < NRU) ⇒ 通胀缺口 (Cyclical u < 0) ｜ 点在 LRPC 上 (u = NRU) ⇒ 长期均衡 ｜ 点在 LRPC 右侧 (u > NRU) ⇒ 衰退缺口 (Cyclical u = u − NRU > 0)",
        "note": "经济在任何时刻都必定运行在当期的某条 SRPC 上；只有同时位于 SRPC 与 LRPC 交点时才处于长期宏观均衡（此时实际通胀 π = 预期通胀 π_e）。",
        "latex": [
          "u < NRU \\;(\\text{Left of } LRPC): \\text{ Inflationary Gap}; \\quad u = NRU: \\text{ LR Eq.}; \\quad u > NRU \\;(\\text{Right}): \\text{ Recessionary Gap}"
        ]
      },
      {
        "label": "AD-AS 与菲利普斯曲线双向镜像映射表 (Mirror Mapping Rules)",
        "expr": "AD ↑ (右移) ↔ 沿 SRPC 向左上点移 ｜ AD ↓ (左移) ↔ 沿 SRPC 向右下点移 ｜ SRAS ↓ (左移) ↔ SRPC 右上移 ｜ SRAS ↑ (右移) ↔ SRPC 左下移",
        "note": "记忆诀窍：因为产出 Y 与失业 u 呈镜像反向，菲利普斯曲线上的一切水平运动方向都与 AD-AS 图上的水平方向【严格相反】！",
        "latex": [
          "AD\\uparrow \\Longleftrightarrow \\text{Move Up-Left on } SRPC, \\qquad AD\\downarrow \\Longleftrightarrow \\text{Move Down-Right on } SRPC",
          "SRAS\\downarrow \\Longleftrightarrow SRPC \\text{ shifts Right}, \\qquad SRAS\\uparrow \\Longleftrightarrow SRPC \\text{ shifts Left}"
        ]
      },
      {
        "label": "长期自动修正预期调整链 (Long-Run Adaptive Expectations)",
        "expr": "通胀缺口 (π > π_e) → π_e ↑ & 名义工资 W ↑ → SRAS 左移 & SRPC 右上移 → 回归 NRU（更高 π）",
        "note": "反之，衰退缺口（u > NRU, π < π_e）在无政策干预时 → π_e ↓ & 名义工资 W ↓ → SRAS 右移 & SRPC 左下移 → 回归 NRU（更低 π）。",
        "latex": [
          "\\pi > \\pi^e \\Longrightarrow \\pi^e\\uparrow,\\; W\\uparrow \\Longrightarrow SRAS\\downarrow \\text{ \\& } SRPC \\text{ shifts Right} \\Longrightarrow u = NRU \\;(\\text{higher } \\pi)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：短期权衡的根源——名义工资粘性（Sticky Nominal Wages）",
        "detail": "短期内劳动合同、菜单成本与效率工资使名义工资粘滞。当正需求冲击（AD ↑）推高物价水平（π ↑）时，企业产品售价涨幅快于名义工资成本，实际工资下降、利润上升，企业扩招工人使产出增加、周期性失业率下降（u ↓），从而沿着向下倾斜的 SRPC 向左上方移动。"
      },
      {
        "title": "机制二：负向供给冲击与预期通胀上升如何导致 SRPC 右移？",
        "detail": "当原材料/能源价格飙升（负向供给冲击）或工人上调预期通胀率（π_e ↑）并成功索取更高名义工资时，企业单位生产成本上升，SRAS 向左移动（滞胀：Y ↓ 且 PL ↑）。映射到菲利普斯曲线上，在任意给定的失业率下通胀率都更高，表现为整条 SRPC 向右上方移动。"
      },
      {
        "title": "机制三：长期菲利普斯曲线（LRPC）为何垂直且何时移动？",
        "detail": "长期内所有工资与价格完全弹性，预期通胀追平实际通胀（π_e = π），实际工资与企业雇佣恢复至充分就业水平，经济必然回到自然失业率 NRU（= 摩擦性失业 + 结构性失业），故 LRPC 垂直于 NRU。只有改变求职匹配效率或劳动技能结构从而改变 NRU 的真实因素，才会令 LRPC 左移（NRU ↓）或右移（NRU ↑）。"
      }
    ],
    "diagram": {
      "type": "phillips-srpc-lrpc",
      "title": "短期与长期菲利普斯曲线模型 (Short-Run & Long-Run Phillips Curves)",
      "axes": "纵轴 (Y-axis)：Inflation Rate, π (%) 通货膨胀率 ｜ 横轴 (X-axis)：Unemployment Rate, u (%) 失业率",
      "steps": [
        "1. 定位基准交点：垂直的 LRPC 立于横轴自然失业率 NRU（如 5%）处；向下倾斜的 SRPC 与 LRPC 相交于长期均衡点（u = NRU，且实际通胀等于该条 SRPC 锚定的预期通胀）。",
        "2. 判别缺口方位：与 AD-AS 相反，LRPC【左侧】区域（u < NRU）代表经济过热的通胀缺口（Inflationary Gap）；LRPC【右侧】区域（u > NRU）代表经济低迷的衰退缺口（Recessionary Gap）。",
        "3. 区分点移与线移：AD 扩张使均衡点沿当前 SRPC 滑向左上；负面成本冲击或通胀预期上调则将整条 SRPC 推向右上方（对应通胀与失业双升）。"
      ],
      "caption": "FRQ 绘图必背：纵轴写清 Inflation Rate（切勿写成 Price Level！），横轴写清 Unemployment Rate（切勿写成 Real GDP！）。"
    },
    "apply": "做菲利普斯曲线题，先在脑中画出 AD-AS 变动方向，再用“水平方向取反”一键转换：AD 动则沿 SRPC 点动（AD 右 → 点往左上；AD 左 → 点往右下）；SRAS 动则 SRPC 反方向线动（SRAS 左 → SRPC 右上移）。",
    "applySteps": [
      "第一步（查初始位置）：看当前点与垂直 LRPC（NRU）的左右关系——在 LRPC 左边说明 u < NRU（过热），在 LRPC 右边说明 u > NRU（衰退，周期性失业 = u − NRU）。",
      "第二步（判冲击类型）：若题干事件属于 C/I/G/NX 或货币政策（改变 AD），锁定“Movement along SRPC”；若属于工资/油价/生产率/预期通胀 π_e（改变 SRAS），锁定“Shift of SRPC”；若改变摩擦性或结构性失业，锁定“Shift of LRPC”。",
      "第三步（算坐标验证）：例：初始长期均衡在 (u = 5%, π = 3%)，若央行降息刺激 AD，短期移动到同一条 SRPC 左上方如 (u = 3%, π = 6%)；若无后续干预，长期内工人将 π_e 上调至 6%，SRPC 右上移，最终停在 LRPC 上的 (u = 5%, π = 6%)。"
    ],
    "pitfall": "Never label Phillips curve axes with Price Level and Real GDP, and remember horizontal positions flip relative to AD-AS: inflationary gaps lie to the LEFT of LRPC (low unemployment) while recessionary gaps lie to the RIGHT（切勿将坐标轴标成物价与 GDP；菲利普斯曲线上通胀缺口在 LRPC 左侧，衰退缺口在右侧）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 5",
        "TOPIC 5.2 The Phillips Curve"
      ]
    }
  },
  "macro:5.3": {
    "goal": "Calculate macroeconomic variables using M × V = P × Y and distinguish short-run real effects from long-run money neutrality（运用交换方程进行定量计算，并严格区分货币变动的短期真实效应与长期货币中性）。",
    "rule": "Because M × V = P × Y (= Nominal GDP), holding V constant and Y at full-employment Yf in the long run implies that an x% increase in M raises P, Nominal GDP, and nominal wages by x% while leaving real GDP, real wages, real interest rates, and NRU unchanged（长期 V 与 Yf 给定下，M 增长只会等比例推高所有名义变量，一切实际变量保持不变）。",
    "formulas": [
      {
        "label": "交换方程与流通速度公式 (Equation of Exchange & Velocity)",
        "expr": "M × V = P × Y = Nominal GDP  ⇒  V = Nominal GDP / M",
        "note": "M 为货币存量，V 为货币收入流通速度，P 为总体物价指数（GDP 平减指数/100），Y 为实际 GDP，P × Y 为名义 GDP。",
        "latex": [
          "M \\times V = P \\times Y = \\text{Nominal } GDP, \\qquad V = \\frac{P \\times Y}{M}"
        ]
      },
      {
        "label": "货币数量论增长率近似式 (Growth-Rate QTM Equation)",
        "expr": "%ΔM + %ΔV ≈ %ΔP + %ΔY   （其中 %ΔP = 通胀率 π）",
        "note": "若 V 固定（%ΔV = 0），则 π ≈ %ΔM − %ΔY。货币主义规则（Monetary rule）主张令 %ΔM 等于长期潜在实际 GDP 增速 %ΔYf，以实现零通胀（π = 0）。",
        "latex": [
          "\\%\\Delta M + \\%\\Delta V \\approx \\pi + \\%\\Delta Y \\qquad (\\text{Constant } V \\Longrightarrow \\pi \\approx \\%\\Delta M - \\%\\Delta Y)"
        ]
      },
      {
        "label": "长期货币中性二分表 (Classical Dichotomy: Nominal vs. Real)",
        "expr": "长期随 M 同比例变动的名义变量：PL, Nominal GDP, Nominal Wage (W), Nominal Interest Rate (i = r + π_e) ｜ 长期不变的实际变量：Real GDP (Yf), Unemployment (NRU), Real Wage (W/P), Real Interest Rate (r)",
        "note": "若货币供给长期一次性翻倍（+100%），P 与 W 均翻倍，故实际工资 W/P = (2W)/(2P) 毫发无损！",
        "latex": [
          "\\text{Long-Run } \\Delta M \\propto PL,\\; NGDP,\\; W,\\; i; \\qquad \\text{Unchanged: } Y_f,\\; NRU,\\; \\frac{W}{P},\\; r"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：货币扩张从短期非中性到长期中性的完整动态链",
        "detail": "假设经济初始处于充分就业均衡（Y = Yf）。央行增加货币供给（M ↑）：① 短期内，名义利率下降刺激投资与消费，AD 右移，实际产出升至 Y1 > Yf，失业率低于 NRU，物价初步上升；② 长期内，过热劳动力市场与更高通胀预期推动名义工资（W）上涨，SRAS 向左移回 LRAS（Yf），实际产出与失业率完全回到起点，唯一留下的永久变化是更高的物价水平 PL 与名义 GDP。"
      },
      {
        "title": "机制二：为什么说“长期持续通胀归根结底是一种货币现象”？",
        "detail": "负向供给冲击（成本推动）或财政刺激（需求拉动）若无货币持续扩张配合，只能造成物价水平的一次性跃升；只有在央行不断超发货币（%ΔM 持续显著超过潜在产出增速 %ΔYf）时，总需求才会被源源不断地向右推高，形成年复一年的持续通货膨胀甚至恶性通胀（Hyperinflation）。"
      },
      {
        "title": "机制三：未预期通胀（Unanticipated Inflation）与预期通胀的财富效应差异",
        "detail": "根据费雪方程 r = i − π：若实际通胀高于签约时的预期通胀（π > π_e，未预期通胀），事后实际利率 r 意外暴跌，固定利率借款人（Borrowers/Debtors）用贬值的货币还款而获益，贷款人（Lenders/Creditors）与固定名义收入者受损；若通胀被完全预期到（Anticipated inflation），贷款人会提前把名义利率 i 同幅调高（费雪效应），实际利率 r 不变。"
      }
    ],
    "diagram": {
      "type": "qtm-and-growth",
      "title": "货币数量论恒等传导与长期垂直 LRAS 模型 (QTM & Long-Run Neutrality)",
      "axes": "左栏：M × V = P × Y 数量映射 ｜ 右栏：AD-AS 长期图（纵轴 Price Level PL，横轴 Real GDP Y，垂直 LRAS 锚定 Yf）",
      "steps": [
        "1. 锁定长期真实锚点：在长期 AD-AS 图中，垂直的 LRAS 由劳动力、资本与技术锁定在 Yf（%ΔY 由真实经济增长决定），且支付习惯决定 V 短期至长期相对稳定。",
        "2. 追踪货币扩张冲击：当 M 增加（如翻倍）时，总支出 M × V 翻倍，AD 曲线向右大幅移动；若工资与价格完全弹性（长期），SRAS 同步左移调整。",
        "3. 读取名义与实际分离结果：新旧长期均衡点均在同一条垂直 LRAS（Yf）上——横轴实际产出 Y 不变，纵轴物价水平 P 同比例翻倍。"
      ],
      "caption": "核心判别词：看到题干出现“In the long run”+“increase in the money supply”，立刻给所有 Real 变量勾 No change，给所有 Nominal 变量勾 Increase！"
    },
    "apply": "遇到交换方程计算题，先看给的是“总量水平”还是“百分比增速”：给总量直接列 M × V = P × Y（记住名义 GDP 整体替换 P × Y）；给增速直接列 %ΔM + %ΔV = π + %ΔY 移项求解。",
    "applySteps": [
      "第一步（辨水平或增速）：若题目给出 M = $600B、V = 3、P = 2，直接代入 600 × 3 = 2 × Y ⇒ 名义 GDP = $1,800B，实际 GDP Y = $900B。",
      "第二步（查长期约束词）：若题干说明“velocity is constant and the economy is at full employment with flexible prices/in the long run”，则 V 与 Y 均为常数，M 变动 k% 必然导致 P 与名义 GDP 变动 k%。",
      "第三步（筛名义与实际选项）：在问长期影响的选项中，凡带 Real（Real GDP、Real wage、Real interest rate）或 Natural rate of unemployment 的一律判“不变（No change）”，凡带 Nominal 或 Price level 的判与 M 同向变动。"
    ],
    "pitfall": "In the long run, money is neutral: changing the money supply changes the price level, nominal GDP, and nominal wages proportionally, but does NOT change real GDP, real wages, the real interest rate, or the natural rate of unemployment（长期货币中性：货币供给变动只按比例改变名义变量，绝不改变实际 GDP、实际工资、实际利率或自然失业率）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 5",
        "TOPIC 5.3 Money Growth and Inflation"
      ]
    }
  },
  "macro:5.4": {
    "goal": "Compute annual budget deficits or surpluses (including transfer payments) and track how flow deficits and surpluses accumulate into the stock of national debt（准确纳入转移支付计算年度预算赤字或盈余，并追踪流量赤字如何累积为存量国债）。",
    "rule": "Annual Budget Balance = T − (G + TR + Net Interest); National Debt_end = National Debt_start + Deficit (or − Surplus)—so any positive deficit adds to the national debt, and only a budget surplus reduces it（年度预算差额含转移支付；任何正的赤字都会增加国债存量，唯有预算盈余才能削减国债）。",
    "formulas": [
      {
        "label": "政府年度预算差额公式 (Annual Government Budget Balance — Flow)",
        "expr": "Budget Balance = T − (G + TR + Net Interest)",
        "note": "结果 < 0 为 Budget Deficit（预算赤字）；结果 > 0 为 Budget Surplus（预算盈余）；结果 = 0 为 Balanced Budget（平衡预算）。切记不可漏掉转移支付 TR！",
        "latex": [
          "\\text{Budget Balance} = T - (G + TR + \\text{Net Interest})"
        ]
      },
      {
        "label": "国家债务跨期累积恒等式 (National Debt Accumulation — Stock)",
        "expr": "National Debt_t = National Debt_{t-1} − Budget Balance_t = National Debt_{t-1} + Deficit_t",
        "note": "若初值国债为 $1,000B，第 1 年赤字 $80B，第 2 年盈余 $30B，则第 2 年末国债 = 1,000 + 80 − 30 = $1,050B。",
        "latex": [
          "\\text{Debt}_t = \\text{Debt}_{t-1} - \\text{Budget Balance}_t = \\text{Debt}_{t-1} + \\text{Deficit}_t"
        ]
      },
      {
        "label": "债务占 GDP 比率 (Debt-to-GDP Ratio)",
        "expr": "Debt-to-GDP Ratio = (National Debt / Nominal GDP) × 100%",
        "note": "衡量一国国债可持续性与偿债能力的核心指标；若名义 GDP 增速快于国债增速，即使存在温和赤字，债务占 GDP 比率仍可能下降。",
        "latex": [
          "\\text{Debt-to-GDP Ratio} = \\frac{\\text{National Debt}}{\\text{Nominal } GDP} \\times 100\\%"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：流量（Deficit）与存量（Debt）的“浴缸注水”类比",
        "detail": "把国家债务（National Debt）想象成浴缸里的水（存量 Stock），把年度预算赤字（Budget Deficit）想象成水龙头每秒注入的水流（流量 Flow），把预算盈余（Budget Surplus）想象成拔掉塞子排出的水。关小水龙头（削减赤字，例如赤字从 $400B 降到 $150B）意味着水还在往浴缸里流，水位（国债总额）依然上升，只是涨得慢了；只有打开排水口（实现预算盈余 T > G + TR），水位才会真正下降。"
      },
      {
        "title": "机制二：经济周期与自动稳定器（Automatic Stabilizers）对预算的自动影响",
        "detail": "即便国会不通过任何新法案：当经济陷入衰退（Y ↓, u ↑）时，累进所得税与企业税收入自动下降（T ↓），同时申领失业救济与福利补贴的人数激增使转移支付自动上升（TR ↑），政府预算自动滑向周期性赤字（Cyclical deficit）；反之，经济繁荣扩张期 T 自动上升、TR 自动下降，预算自动移向盈余。"
      },
      {
        "title": "机制三：高额国债存量的双重长期负担（Debt Burden）",
        "detail": "① 财政机会成本（利息负担）：国债存量庞大意味着每年必须刚性兑付巨额利息，要么迫使未来增税，要么挤占教育、研发与公共基建支出；② 金融市场传导：政府持续发债融资推高可贷资金需求（D_LF 右移 → 实际利率 r ↑），挤出私人资本投资（见 Topic 5.5），拖累长期潜在经济增长。"
      }
    ],
    "diagram": {
      "type": "loanable-funds-crowding",
      "title": "政府预算赤字融资与可贷资金市场联动图 (Deficit Borrowing in the Loanable Funds Market)",
      "axes": "纵轴 (Y-axis)：Real Interest Rate, r 实际利率 ｜ 横轴 (X-axis)：Quantity of Loanable Funds, Q_LF 可贷资金数量",
      "steps": [
        "1. 核算预算缺口：先由 T − (G + TR) 判定当年预算状态；若出现赤字（T < G + TR），财政部必须在债券市场发行国债筹集差额资金。",
        "2. 映射市场曲线：政府发债借贷直接增加社会对可贷资金的总需求，使 D_LF 向右移动（或在国民储蓄口径下视为公共储蓄下降，使 S_LF 向左移动）。",
        "3. 读取利率与债务后果：均衡实际利率 r 上升，政府累计国债存量（National Debt）按当年赤字额等额累加，同时未来年度刚性利息支出随之上升。"
      ],
      "caption": "备考提示：AP 阅卷标准同时认可“政府赤字使 D_LF 右移”或“公共储蓄减少使 S_LF 左移”两种画法，但同一张图上【严禁两条线同时移动】！"
    },
    "apply": "做预算与国债计算题，先把每一年的总支出 Outlays = G + TR（若有 Debt interest 一并加上）算出来，再逐年求 Balance = T − Outlays；最后从期初国债出发“赤字相加、盈余相减”。",
    "applySteps": [
      "第一步（合算总支出，防漏 TR）：把表格中的 Government Purchases (G)、Transfer Payments (TR) 与 Interest Payments 相加得到政府总支出 Outlays（切勿套用 GDP 习惯把 TR 划掉！）。",
      "第二步（逐年定赤字/盈余）：计算每年 T − Outlays：负号代表当年 Deficit（国债增加额），正号代表当年 Surplus（国债减少额）。",
      "第三步（滚动累加求期末国债）：例：期初国债 $1,000B，第 1 年赤字 $80B、第 2 年赤字 $40B、第 3 年盈余 $30B ⇒ 第 3 年末国债 = $1,000B + $80B + $40B − $30B = $1,090B。"
    ],
    "pitfall": "Transfer payments are excluded from GDP, MUST be included when calculating a government budget deficit or surplus, and reducing an annual deficit still increases total national debt（转移支付不计入 GDP，但计算政府预算赤字时必须计入；削减年度赤字仍会令国债总额继续上升）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 5",
        "TOPIC 5.4 Government Deficits and the National Debt"
      ]
    }
  },
  "macro:5.5": {
    "goal": "Trace how government deficit borrowing raises the real interest rate in the loanable funds market, dampening short-run AD expansion and slowing long-run LRAS growth（完整推导政府赤字借贷如何推高可贷资金市场实际利率，在短期削弱 AD 乘数并在长期拖累 LRAS 增长）。",
    "rule": "Deficit-financed G ↑ or T ↓ → Government borrowing ↑ → D_LF shifts right (or S_LF shifts left) → Real interest rate r ↑ → Private investment I ↓ → Short-run AD increases by less than the simple multiplier, and long-run capital stock & LRAS grow more slowly（赤字扩张 → 借贷增加 → r 上升 → 私人投资 I 下降 → 短期削弱总需求增幅，长期放缓资本积累与潜在增长）。",
    "formulas": [
      {
        "label": "短期挤出传导链 (Short-Run Crowding-Out Chain)",
        "expr": "Budget Deficit ↑ (G ↑ or T ↓) → D_LF ↑ (右移) → Real Interest Rate r ↑ → Private Investment I ↓ → ΔAD_actual < Multiplier × ΔG",
        "note": "因为 AD = C + I + G + NX，G 增加的同时 I 反向减少，抵消了一部分扩张力度，使有效财政乘数变小。",
        "latex": [
          "\\text{Deficit}\\uparrow \\;(G\\uparrow \\text{ or } T\\downarrow) \\Longrightarrow D_{LF}\\uparrow \\Longrightarrow r\\uparrow \\Longrightarrow I_{\\text{private}}\\downarrow \\Longrightarrow \\Delta AD < k_E \\Delta G"
        ]
      },
      {
        "label": "长期增长拖累链 (Long-Run Growth Drag Chain)",
        "expr": "Persistent Deficits → r ↑ → Gross Private Investment I ↓ → Capital Accumulation ΔK ↓ → LRAS 右移速度与 PPC 外移速度放缓",
        "note": "这是 Unit 5“稳定政策的长期后果”最核心的跨期考点：短期救市的赤字财政可能以牺牲长期潜在 GDP 增速为代价。",
        "latex": [
          "\\text{Persistent Deficits} \\Longrightarrow r\\uparrow \\Longrightarrow I\\downarrow \\Longrightarrow \\Delta K\\downarrow \\Longrightarrow \\text{Slower } LRAS \\text{ Growth}"
        ]
      },
      {
        "label": "挤出效应强弱的决定条件 (Determinants of Crowding-Out Magnitude)",
        "expr": "接近充分就业 (Y ≈ Yf) 或 投资对利率高度敏感 (Elastic I) ⇒ 挤出效应强 ｜ 深度衰退 (大量闲置资金) 或 投资对利率不敏感 (Inelastic I) ⇒ 挤出效应弱",
        "note": "若投资需求对利率完全不敏感（垂直的投资需求曲线），即使 r 上升，I 也几乎不降，财政政策效力最强。",
        "latex": [
          "Y \\approx Y_f \\text{ or Interest-Elastic } I \\Longrightarrow \\text{Strong Crowding Out}; \\qquad \\text{Deep Recession / Inelastic } I \\Longrightarrow \\text{Weak}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：可贷资金市场的竞争机制——政府与私企争夺有限储蓄",
        "detail": "在未获央行印钞配合（货币供给不变）的前提下，社会当期总储蓄有限。当政府扩大预算赤字并发行大量国债融资时，财政部对主权违约不敏感，愿意支付更高利率吸纳资金（D_LF 右移），从而抬高整个金融市场的均衡实际利率 r。原本在旧利率下预期回报率合格的一批私企新建厂房、购置设备项目，在新高的实际借贷利率下因预期投资回报率低于借贷成本而被迫搁置（I ↓）。"
      },
      {
        "title": "机制二：为什么深度衰退期挤出效应较轻，而充分就业附近挤出严重？",
        "detail": "在严重衰退期，私人企业因产能过剩本就极少借钱扩产，可贷资金市场闲置资金充裕，政府发债不会与私企发生剧烈资金争夺，r 上升温和，挤出较弱；相反，当经济已接近充分就业（Yf）时，私企投资需求旺盛，政府再大举赤字借贷会令 r 急剧蹿升，严重挤出高效率的私人资本投资。"
      },
      {
        "title": "机制三：赤字削减（财政整顿）的“挤入效应”（Crowding In）",
        "detail": "反向推导同样高频：若政府通过削减支出（G ↓）或增税（T ↑）缩小预算赤字（或扩大预算盈余），政府借贷需求减少使 D_LF 左移（或公共储蓄增加使 S_LF 右移），均衡实际利率 r 下降，反而会吸引并“挤入（Crowd in）”更多私人企业设备与厂房投资（I ↑），加速长期资本形成与经济增长！"
      }
    ],
    "diagram": {
      "type": "loanable-funds-crowding",
      "title": "可贷资金市场上的挤出效应模型 (Crowding Out in the Loanable Funds Market)",
      "axes": "纵轴 (Y-axis)：Real Interest Rate (r) 实际利率 ｜ 横轴 (X-axis)：Quantity of Loanable Funds (Q_LF) 可贷资金量",
      "steps": [
        "1. 画出基准均衡：向下倾斜的 D_LF1（私人投资借贷 + 初始政府借贷）与向上倾斜的 S_LF1（私人储蓄 + 公共储蓄 + 外资净流入）交于 (Q1, r1)。",
        "2. 施加赤字借贷冲击：政府扩大赤字发债使 D_LF1 向右移至 D_LF2（推荐标准画法），均衡点沿 S_LF1 右上移至 (Q2, r2)，实际利率由 r1 升至 r2。",
        "3. 在原私人需求线上读出“被挤出的私人投资”：在更高实际利率 r2 下，对照原来的私人借贷需求线 D_LF1，私人部门借贷量从 Q1 向左收缩至 Q_private < Q1，这一水平缩减段即为被挤出的私人投资 ΔI！"
      ],
      "caption": "高分细节：总可贷资金成交量从 Q1 升至 Q2（因更高利率激励了更多储蓄量），但其中政府拿走了大头，留给私人企业的投资份额从 Q1 缩水至 Q_private！"
    },
    "apply": "遇到“赤字融资的财政扩张（deficit-financed G↑ or T↓）”题目，立刻串联四步因果锁链：Budget Deficit ↑ → D_LF 右移 → Real Interest Rate r ↑ → Private Investment I ↓ & Long-run Capital Stock growth ↓。",
    "applySteps": [
      "第一步（确认融资方式）：看题干是否指明“financed by borrowing / deficit-financed”且无央行买债配合；若是，必触发可贷资金市场挤出效应。",
      "第二步（锁定短期双市场结果）：在 Loanable Funds 市场判 r ↑、Private Investment I ↓；在 AD-AS 市场（若为部分挤出）判 AD 仍净右移，Y ↑、PL ↑，但增幅小于简单乘数。",
      "第三步（延伸长期增长后果）：若题目问“In the long run, how does this affect potential output / economic growth?”，直接锁定：I ↓ → 实物资本存量（Physical capital stock）积累变慢 → LRAS 右移放缓（长期经济增长率下降）。"
    ],
    "pitfall": "Label the loanable funds vertical axis as the REAL interest rate (never nominal), shift EITHER D_LF right OR S_LF left (never both at once), and remember partial crowding out dampens rather than reverses AD expansion（可贷资金市场纵轴必写实际利率，D_LF 右移与 S_LF 左移二选一切勿双移，部分挤出仅削弱而非逆转 AD 右移）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 5",
        "TOPIC 5.5 Crowding Out"
      ]
    }
  },
  "macro:5.6": {
    "goal": "Measure economic growth via real GDP per capita and link determinants of labor productivity to shifts in PPC, LRAS, and the aggregate production function（用人均实际 GDP 度量经济增长，并将劳动生产率决定因素准确映射到 PPC、LRAS 与总量生产函数模型中）。",
    "rule": "Long-run economic growth (%Δ Real GDP per capita > 0) is driven by rising labor productivity (K/L, human capital, technology), shifting PPC outward and LRAS rightward（人均实际 GDP 的长期增长源于人均实物资本、人力资本与技术推动的劳动生产率提升，表现为 PPC 外移与 LRAS 右移）。",
    "formulas": [
      {
        "label": "人均实际 GDP 及其增长率公式 (Real GDP per Capita & Growth Rate)",
        "expr": "Real GDP per capita = Real GDP / Population ｜ Growth Rate = [(New − Old) / Old] × 100% ≈ %ΔReal GDP − %ΔPopulation",
        "note": "拓展速算（70 法则 Rule of 70）：人均实际 GDP 翻倍所需年数 ≈ 70 / 年均增长率百分数（如年增 3.5%，约 70 / 3.5 = 20 年翻倍）。",
        "latex": [
          "\\text{Real } GDP \\text{ per Capita} = \\frac{\\text{Real } GDP}{\\text{Pop.}}, \\qquad g \\approx \\%\\Delta \\text{Real } GDP - \\%\\Delta \\text{Pop.}"
        ]
      },
      {
        "label": "净投资与实物资本存量变动公式 (Net Investment & Capital Stock)",
        "expr": "Net Investment (ΔK) = Gross Private Investment − Depreciation",
        "note": "当 Gross Investment > Depreciation 时，ΔK > 0，资本存量扩大，LRAS 右移；当 Gross Investment < Depreciation 时，ΔK < 0，资本存量萎缩，LRAS 左移！",
        "latex": [
          "\\Delta K = \\text{Net Investment} = \\text{Gross Private Investment} - \\text{Depreciation}"
        ]
      },
      {
        "label": "劳动生产率与总量生产函数关系 (Labor Productivity & Production Function)",
        "expr": "Labor Productivity = Real GDP / Labor (Y / L) = A × f(K/L, H/L)",
        "note": "提高人均实物资本（K/L ↑）表现为沿着人均总量生产函数向右上方点移（受边际报酬递减约束）；技术进步（A ↑）或人力资本提升（H/L ↑）则使整条生产函数曲线向上平移。",
        "latex": [
          "\\text{Labor Productivity} = \\frac{Y}{L} = A \\cdot f\\!\\left(\\frac{K}{L},\\; \\frac{H}{L}\\right)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：当期 PPC 上的“消费品 vs. 资本品”选择如何决定未来增长速度？",
        "detail": "假设甲、乙两国当前拥有完全相同的 PPC 且均处于曲线上（充分就业）。甲国选择生产更多资本品（Capital goods：机器、工厂）和较少消费品，乙国选择生产更多消费品（Consumer goods：餐饮、服装）。虽然两国当前都具有生产效率，但甲国更快的实物资本积累（ΔK 更大）会使其下一期的 PPC 向外扩张得比乙国更远、LRAS 右移更快。"
      },
      {
        "title": "机制二：总量生产函数（Aggregate Production Function）的凹向形状与点移/线移",
        "detail": "以纵轴表示人均实际产出（Y/L，或总实际 GDP）、横轴表示人均实物资本（K/L，或就业量 L）时，曲线向右上方倾斜但斜率逐渐变缓（凹向横轴），体现了资本或劳动的边际报酬递减（Diminishing returns）：单纯给工人配更多同类机器，每多一台机器带来的产出增量递减；唯有技术突破（A ↑）或工人教育技能升级（H/L ↑）能把整条生产函数向上推高，打破递减瓶颈。"
      },
      {
        "title": "机制三：劳动生产率跃升在 AD-AS 上的“高增长 + 低通胀”红利",
        "detail": "当技术进步或资本深化显著提升劳动生产率（Productivity ↑）时，不仅长期产能上限扩大（LRAS 右移），短期单位产出成本也随之下降（SRAS 右移）。因此在总需求给定的情况下，生产率驱动的增长能同时带来实际产出增加（Y ↑）、失业率下降以及物价通胀压力减轻（PL ↓）。"
      }
    ],
    "diagram": {
      "type": "qtm-and-growth",
      "title": "长期经济增长三大等价图形映射 (PPC Outward Shift, LRAS Rightward Shift & Production Function)",
      "axes": "模型联动：PPC（Capital Goods vs. Consumer Goods 外移） ↔ AD-AS（LRAS 右移 Yf1 → Yf2） ↔ 总量生产函数（Y/L vs. K/L 上移）",
      "steps": [
        "1. 区分内部点恢复与边界外移：PPC 内部点移向边界 = 短期周期性失业下降（AD 右移）；PPC 整条边界向外扩张 = 长期潜在产能增长（完美对应 AD-AS 图中垂直 LRAS 向右移动）。",
        "2. 比较边界上不同点的未来斜率：当前在 PPC 上越偏向 Capital Goods 一端设点，净投资越大，未来 PPC 外移幅度越大。",
        "3. 在总量生产函数上判别动力源：横轴 K/L 增加引起沿曲线右上移动（斜率递减）；技术进步（Technology）与人力资本（Human capital）增加引起整条曲线向上平移。"
      ],
      "caption": "必考对应：Outward shift of PPC ⇔ Rightward shift of LRAS ⇔ Sustained increase in Potential Real GDP！"
    },
    "apply": "遇到人均实际 GDP 增长率计算题，务必分两步走：① 先分别算出第 1 年和第 2 年的 Real GDP per capita = Real GDP / Population；② 再用 [(第 2 年人均 − 第 1 年人均) / 第 1 年人均] × 100% 求精准增长率。",
    "applySteps": [
      "第一步（剔通胀、算人均）：若表格给的是名义 GDP 和 GDP 平减指数，先用 Real GDP = (Nominal GDP / Deflator) × 100 还原实际 GDP，再除以当年人口得人均实际 GDP。",
      "第二步（算百分比增速）：代入 [(PerCapita_2 − PerCapita_1) / PerCapita_1] × 100%。（注意：近似式 %ΔY − %ΔPop 适合心算估算，有精确数据时优先算精确比值！）",
      "第三步（辨图形映射）：遇到概念题问“以下哪项代表长期经济增长”，直接锁定 PPC outward shift / LRAS rightward shift，排除一切单纯改变 AD 或货币供给的选项。"
    ],
    "pitfall": "Moving from a point inside the PPC to a point on the PPC represents short-run cyclical recovery, NOT long-run economic growth; true economic growth requires an outward shift of the PPC and a rightward shift of LRAS（从 PPC 内部移到曲线上只是短期复苏而非长期经济增长；真正的经济增长表现为 PPC 外移与 LRAS 右移）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 5",
        "TOPIC 5.6 Economic Growth"
      ]
    }
  },
  "macro:5.7": {
    "goal": "Evaluate how specific fiscal, regulatory, and institutional public policies affect saving, investment, productivity, and long-run economic growth（评估各类具体财政、监管与制度性公共政策如何通过储蓄、投资与生产率渠道影响长期经济增长）。",
    "rule": "Policies that increase human capital (education/training), public capital (infrastructure), technology (R&D credits/patents), private capital formation (investment tax credits / saving incentives), or labor force participation shift LRAS rightward and PPC outward（凡能扩充人力资本、公共基建、技术研发、私人资本形成或劳动参与率的政策，均推动 LRAS 右移与 PPC 外移）。",
    "formulas": [
      {
        "label": "投资税收抵免传导链 (Investment Tax Credit → Growth Chain)",
        "expr": "Investment Tax Credit ↑ → 企业税后投资回报率 ↑ → D_LF 右移 → 均衡借贷与投资量 I ↑ → 资本存量 K ↑ → LRAS 右移 & PPC 外移",
        "note": "注意：在可贷资金市场上 D_LF 右移虽令均衡利率 r 上升，但均衡融资成交量 Q_LF（即总投资支出 I）是【确定增加】的（主动扩投而非被政府挤出）！",
        "latex": [
          "ITC\\uparrow \\Longrightarrow D_{LF}\\uparrow \\Longrightarrow Q_{LF} (I)\\uparrow \\Longrightarrow K\\uparrow \\Longrightarrow LRAS \\text{ shifts Right}"
        ]
      },
      {
        "label": "居民储蓄税收激励传导链 (Saving Tax Incentive → Growth Chain)",
        "expr": "降低储蓄利息税 / 设免税储蓄账户 → 家庭储蓄意愿 ↑ → S_LF 右移 → 实际利率 r ↓ → 企业投资 I ↑ → 资本存量 K ↑ → LRAS 右移",
        "note": "这是 FRQ 常考的“储蓄驱动型增长”四步标准答题链：S_LF right → r down → I up → Capital formation increases LRAS。",
        "latex": [
          "\\text{Savings Tax Cut} \\Longrightarrow S_{LF}\\uparrow \\Longrightarrow r\\downarrow \\Longrightarrow I\\uparrow \\Longrightarrow K\\uparrow \\Longrightarrow LRAS \\text{ shifts Right}"
        ]
      },
      {
        "label": "人力资本、基建与研发直接传导链 (Direct Productivity Policies)",
        "expr": "Education / Job Training (H ↑) ＋ Infrastructure (Public K ↑) ＋ R&D Subsidies (Tech A ↑) → Labor Productivity (Y/L) ↑ → SRAS & LRAS 右移",
        "note": "技术与生产率提升使 SRAS 与 LRAS 同时右移，在扩大潜在产出的同时还能给物价水平带来下行（反通胀）缓冲。",
        "latex": [
          "\\text{Education } (H\\uparrow) + \\text{Infrastructure } (K_{\\text{pub}}\\uparrow) + \\text{R\\&D } (A\\uparrow) \\Longrightarrow \\frac{Y}{L}\\uparrow \\Longrightarrow SRAS \\text{ \\& } LRAS \\text{ shift Right}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "机制一：公共基础设施（Infrastructure）如何放大私营部门生产率？",
        "detail": "公路、桥梁、港口、机场、电网与宽带网络属于全社会共享的公共实物资本（Public capital goods）。政府增加基建投资不仅在建设期作为 G 计入 GDP，完工后更能大幅缩短私企物流时间、降低运输损耗与能源中断成本，相当于为全国每位工人配备了更高效的外部协同资本，推动总量生产函数上移与 LRAS 右移。"
      },
      {
        "title": "机制二：为什么同样是政府花钱，“教育与研发支出”比“转移支付”更能促增长？",
        "detail": "政府发放无条件现金转移支付（如养老金、消费券）主要转化为家庭当期非耐用消费（C ↑），消耗后不留存新增生产能力，仅在短期拉动 AD；而政府资助公立教育、职业技能培训与科研补贴（R&D），会沉淀为更高素质的劳动力（Human capital ↑）与新工艺专利（Technology ↑），永久抬高经济体的潜在产出天花板 Yf。"
      },
      {
        "title": "机制三：劳动参与率激励与制度环境（Rule of Law & Property Rights）",
        "detail": "① 降低过高的边际劳动所得税率可提高税后实际工资回报，激励更多人进入劳动力市场（LFPR ↑ → 劳动投入 L ↑ → 潜在总产出 Yf ↑）；② 清晰的产权保护、独立的司法契约执行与稳健的银行金融体系能消除资产被征用或违约的恐惧，吸引国内外长期实物资本投资落地。"
      }
    ],
    "diagram": {
      "type": "qtm-and-growth",
      "title": "促增长公共政策从可贷资金市场到长期总供给（LRAS）的跨图传导",
      "axes": "左图：可贷资金市场（r vs. Q_LF：储蓄激励 S_LF 右移或投资抵免 D_LF 右移 → I ↑） → 右图：AD-AS 与 PPC（SRAS & LRAS 右移，PPC 外移）",
      "steps": [
        "1. 在可贷资金市场定位政策起点：鼓励储蓄政策移动 S_LF 向右（r ↓, Q_LF ↑）；鼓励企业投资税收抵免移动 D_LF 向右（r ↑, Q_LF ↑）——两者都使实际私人投资量 I 增加！",
        "2. 连接资本形成桥梁：当期净投资增加（I ↑）意味着下一期经济体拥有的机器设备与厂房存量（K）扩大，人均实物资本 K/L 上升。",
        "3. 映射到长期产能图：资本存量 K、人力资本 H 或技术 A 的增长，在 AD-AS 图上推动 SRAS 与垂直的 LRAS 一同向右移动（Yf1 → Yf2），在 PPC 图上推动整条生产可能性边界向外移动。"
      ],
      "caption": "审题秒杀准则：问“Which policy promotes LONG-RUN economic growth?”，只选能增加【K（机器/基建）、H（教育/培训）、A（研发/技术）、L（劳动参与）或产权制度】的选项！"
    },
    "apply": "筛选“促长期经济增长政策”选择题时，用“K-H-A-L 四要素过滤器”逐项扫描：凡不能转化为机器基建（K）、教育技能（H）、研发技术（A）或劳动供给（L）的纯消费、转移支付、货币超发选项一律排除。",
    "applySteps": [
      "第一步（过四要素筛子）：检查选项是否直接增加实物资本 K（投资抵免、储蓄免税、公共基建）、人力资本 H（教育、职业培训）、技术 A（研发补贴、专利保护）或劳动参与 L。",
      "第二步（排纯需求与货币陷阱）：划掉“央行增加货币供给（长期货币中性，只涨物价不增 Yf）”、“增加福利转移支付/非耐用消费”以及“对进口机器加征关税”。",
      "第三步（写完整 FRQ 因果链）：若大题要求解释为何某项政策提高潜在 GDP，必须写出中间桥梁词——“increases investment in physical/human capital → increases capital formation / labor productivity → shifts LRAS to the right (increases potential real GDP)”。"
    ],
    "pitfall": "Increasing the money supply or increasing transfer payments/consumption spending boosts short-run AD, NOT long-run economic growth; long-run growth requires policies that expand capital, human capital, technology, or labor supply（增加货币供给、转移支付或日常消费只能短期拉动 AD，不能促进长期经济增长；长期增长必须依靠扩充资本、人力资本、技术或劳动供给的政策）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 5",
        "TOPIC 5.7 Public Policy and Economic Growth"
      ]
    }
  },
  "macro:6.1": {
    "goal": "Classify cross-border goods, income, transfer, and asset transactions into the current and financial accounts and compute account balances using CA + CFA = 0（准确将跨境贸易、投资收益、转移支付与资产交易归入 CA 或 CFA，并运用国际收支恒等式计算余额）。",
    "rule": "Goods/services trade (NX), net foreign investment income, and net unilateral transfers belong in the Current Account (CA); cross-border purchases of real or financial assets belong in the Capital and Financial Account (CFA); without official reserve intervention, CA + CFA = 0（商品服务、要素收益与单向转移入 CA；跨境资产买卖入 CFA；无央行外汇干预时 CA + CFA = 0）。",
    "formulas": [
      {
        "label": "经常账户余额公式 (Current Account Balance)",
        "expr": "CA = (Exports − Imports) + Net Factor Income from Abroad + Net Unilateral Transfers",
        "note": "CA > 0 为经常账户顺差（Surplus）；CA < 0 为经常账户逆差（Deficit）。",
        "latex": [
          "CA = (X - M) + \\text{Net Factor Income from Abroad} + \\text{Net Unilateral Transfers}"
        ]
      },
      {
        "label": "资本与金融账户余额公式 (Capital & Financial Account)",
        "expr": "CFA = Financial Inflows（外国购本国资产） − Financial Outflows（本国购外国资产）",
        "note": "包括外国直接投资（FDI，如外资在华建厂）与证券组合投资（Portfolio Investment，如购买股票债券）。",
        "latex": [
          "CFA = \\text{Financial Inflows (Foreign buys Domestic)} - \\text{Financial Outflows (Domestic buys Foreign)}"
        ]
      },
      {
        "label": "国际收支核心恒等式 (BOP Identity)",
        "expr": "Current Account (CA) + Capital and Financial Account (CFA) = 0   ⟹   CA = −CFA",
        "note": "任何经常账户逆差（买外国货花的钱多于卖货赚的钱）都必须通过向外国人出售本国资产或借债（CFA 顺差）来平衡。",
        "latex": [
          "CA + CFA = 0 \\;\\Longleftrightarrow\\; CA = -CFA"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "正负号速判法则：看货币资金流向谁（Follow the Money Flow）",
        "detail": "凡是导致外国资金流向本国居民的交易（出口本国商品、本国人收到海外股息、外国人购买本国国债）一律记为贷方正号（Credit, +）；凡是导致本国资金流向外国居民的交易（进口外国商品、向海外汇出援助款、本国人购买外国股票）一律记为借方负号（Debit, −）。"
      },
      {
        "title": "为什么 CA 逆差必然伴随 CFA 顺差？",
        "detail": "当美国对日本出现 $100B 贸易逆差时，日本出口商手中多出 $100B 美元；只要这些美元没有被用于购买美国商品（已算在 NX 中），日本居民或机构最终必然用这些美元持有美国银行存款、购买美债美股或美国地产，形成美国 CFA 上等额的 +$100B 净资本流入。"
      },
      {
        "title": "FDI（直接投资）与 Portfolio Investment（证券投资）均属 CFA",
        "detail": "无论一家德国车企在美国新建汽车组装厂（Foreign Direct Investment），还是德国养老基金购买美国十年期国债（Portfolio Investment），本质都是外国人取得美国境内的实物或金融资产所有权，二者都记入美国 CFA 的资金流入项。"
      }
    ],
    "diagram": {
      "type": "bop-accounts-balance",
      "title": "国际收支双账户结构与零和恒等式 (BOP: Current Account + Financial Account = 0)",
      "axes": "账户对照：Current Account (CA 当期产出/收益/转移) + Capital & Financial Account (CFA 资产所有权跨境买卖) = 0",
      "steps": [
        "1. 辨交易标的：先问交易对象是【当期商品服务/工资利息股息/无偿汇款】（归 CA），还是【股票/债券/房产/工厂股权】（归 CFA）。",
        "2. 判正负流向：外国人付钱给我们（出口商品或买我国资产）记 +；我们付钱给外国人（进口商品或买外国资产）记 −。",
        "3. 用恒等核验：不含官方储备变动时，CA 与 CFA 必然大小相等、符号相反（CA 逆差 ↔ CFA 顺差）。"
      ],
      "caption": "高频口诀：买货买服务入 CA，买股买债买厂入 CFA；本金买债入 CFA，往后收息入 CA！"
    },
    "apply": "解题时先按“货/息/赠 → CA，股/债/房/厂 → CFA”定账户，再按“钱进本国记 +，钱出本国记 −”定正负号；若已知 CA 余额，直接取相反数即可得 CFA 余额。",
    "applySteps": [
      "第一步（分账户）：逐笔划出商品进出口（X, M）、跨国股息利息（Net Income）、无偿援助/侨汇（Transfers）归入 CA；跨国买债、买股、建厂归入 CFA。",
      "第二步（定正负并求和）：例：出口 $200B (+)、进口 $260B (−)、对外净援助 $15B (−)、海外净投资收益 +$25B → CA = (200 − 260) + 25 − 15 = −$50B（逆差 $50B）。",
      "第三步（套用 CA + CFA = 0）：由 CA = −$50B 立即推出该国资本与金融账户余额 CFA = +$50B（顺差 $50B，即净资本流入 $50B）。"
    ],
    "pitfall": "Purchases of foreign stocks, bonds, or factories enter the Capital and Financial Account, whereas the subsequent interest and dividend payments earned on those assets enter the Current Account（买卖跨国股债厂房本金入金融账户 CFA，而持有这些资产赚取的利息与股息入经常账户 CA）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 6",
        "Topic 6.1 Balance of Payments Accounts"
      ]
    }
  },
  "macro:6.2": {
    "goal": "Interpret bilateral exchange-rate quotations, determine which currency appreciated or depreciated, and compute cross-border product prices（准确解读双向汇率报价、判定双边升贬值方向，并换算跨国商品价格）。",
    "rule": "If 1 unit of Currency A buys more units of Currency B than before, Currency A has appreciated and Currency B has depreciated; the price of B in terms of A is the exact reciprocal 1 / e（若 1 单位 A 能换更多 B，则 A 升值、B 贬值；反向汇率恒等于原汇率的倒数 1/e）。",
    "formulas": [
      {
        "label": "双向汇率倒数转换公式 (Reciprocal Quotation)",
        "expr": "Exchange Rate (Currency A per 1 B) = 1 ÷ Exchange Rate (Currency B per 1 A)",
        "note": "例：若 $1 = 20 Mexican pesos（20 pesos/$），则 1 peso = 1 ÷ 20 = $0.05（$0.05/peso）。",
        "latex": [
          "e_{A/B} = \\text{Units of } A \\text{ per } 1\\,B = \\frac{1}{e_{B/A}}"
        ]
      },
      {
        "label": "跨国商品本币价格换算 (Cross-Border Price Conversion)",
        "expr": "Price in Domestic Currency = Foreign Price × (Domestic Currency per 1 Foreign Currency)",
        "note": "用量纲约分检验：(Foreign Price in €) × ($ / €) = Price in $。本币升值会使进口外国商品折算成本币更便宜！",
        "latex": [
          "P_{\\text{domestic}} = P_{\\text{foreign}} \\times \\left(\\frac{\\text{Domestic Currency}}{1 \\text{ Foreign Currency}}\\right)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "三秒锁定升贬值：“1 单位基准货币”法则",
        "detail": "永远把等号左边固定为 1 单位某货币：例如『1 美元 = 7.0 人民币 → 1 美元 = 7.3 人民币』，1 美元能换到的人民币变多了，因此美元升值（USD appreciates），人民币相对美元贬值（CNY depreciates）。"
      },
      {
        "title": "汇率变动如何重塑跨国商品相对价格？",
        "detail": "假设美国制造的笔记本电脑国内售价固定为 $1,000：当美元从 €0.80/$ 升值到 €1.00/$ 时，欧洲买家购买这台电脑需支付的欧元从 €800 涨到 €1,000（本币升值令本国出口品对外国人变贵）；反之，标价 €100 的欧洲商品对美国买家从 $125 降到 $100（本币升值令进口品对本国人变便宜）。"
      },
      {
        "title": "浮动汇率（Floating）与固定汇率（Fixed）的考纲界限",
        "detail": "AP 宏观大纲主要考查市场供求决定的自由浮动汇率（Flexible/Floating exchange rate），因此使用『Appreciation（升值）』与『Depreciation（贬值）』描述市场汇率涨跌。"
      }
    ],
    "diagram": {
      "type": "forex-market-graph",
      "title": "双边汇率报价与外汇市场价格坐标解读 (Reading Exchange Rate Axes: $/€)",
      "axes": "纵轴 Vertical: Dollars per Euro ($/€，即 1 欧元的美元价格) ｜ 横轴 Horizontal: Quantity of Euros (Q€)",
      "steps": [
        "1. 先锁横轴主角：横轴写着 Quantity of Euros（欧元数量），整张图交易的商品就是『欧元』，纵轴必须是每 1 欧元的他币价格（Dollars per Euro, $/€）。",
        "2. 读纵轴涨跌：纵轴数值从 e₁ 上升到 e₂（如从 $1.10/€ 升至 $1.25/€），代表买 1 欧元要花更多美元 → 横轴货币【欧元升值（Euro appreciates）】，分子计价货币【美元贬值（Dollar depreciates）】。",
        "3. 换算反向报价：若需画美元市场（横轴为 Quantity of Dollars），纵轴则必须倒过来写 Euros per Dollar (€/$)，此时美元贬值表现为纵轴数值下降。"
      ],
      "caption": "铁律：纵轴写『A per B (A/B)』时，分母 B 就是横轴交易的主角货币；纵轴上升 = 分母 B 升值、分子 A 贬值！"
    },
    "apply": "做汇率换算题时，一律先写出带单位的分数（如 $1.25 / 1 €），检查哪国货币在分母上：数值变大即分母货币升值、分子货币贬值，再通过单位约分算出商品折算价。",
    "applySteps": [
      "第一步（写成『X 单位 A / 1 单位 B』）：把题干文字转成标准分式，锁定分母上的“1 单位基准货币”。",
      "第二步（判升贬并求倒数）：若 1 英镑从 $1.25 涨到 $1.50，英镑（分母）升值、美元贬值；1 美元的价格则从 £0.80（1/1.25）跌至 £0.67（1/1.50）。",
      "第三步（量纲相乘算商品价）：英国酒店一晚标价 £200，对美国游客的成本从 200 × $1.25 = $250 上升至 200 × $1.50 = $300（英镑升值使赴英旅游对美国人变贵）。"
    ],
    "pitfall": "An increase in the exchange-rate number does not automatically mean domestic currency appreciation—always check which currency equals 1 unit in the denominator（汇率数字变大不代表本币升值，必须先确认分母上代表“1 单位”的是哪国货币）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 6",
        "Topic 6.2 Exchange Rates"
      ]
    }
  },
  "macro:6.3": {
    "goal": "Model currency demand and supply on a correctly labeled FOREX graph and determine how cross-border trade and asset transactions shift curves and alter the equilibrium exchange rate（在坐标严格匹配的外汇市场图上建立供求模型，并推导跨境贸易与资产交易引起的曲线移动与汇率变化）。",
    "rule": "Foreigners buying a nation's exports or assets create Demand for its currency; domestic residents buying foreign imports or assets create Supply of its currency; on a graph of Currency B, the vertical axis must read 'Units of Currency A per 1 Unit of Currency B'（外国人买本国货与资产产生本币需求 D，本国人买外国货与资产产生本币供给 S；横轴为 B 币时纵轴必为 A/B）。",
    "formulas": [
      {
        "label": "外汇市场坐标轴黄金配对律 (FOREX Axis Matching Rule)",
        "expr": "Horizontal Axis = Quantity of Currency X  ⟺  Vertical Axis = Foreign Currency Y per 1 Unit of X (Y / X)",
        "note": "FRQ 画图题第 1 分全看坐标轴！例：画日元市场 → 横轴 Quantity of Yen，纵轴 Dollars per Yen ($/¥)。",
        "latex": [
          "\\text{X-Axis} = Q_X \\;\\Longleftrightarrow\\; \\text{Y-Axis} = \\frac{\\text{Units of Foreign Currency } Y}{1 \\text{ Unit of } X}"
        ]
      },
      {
        "label": "双边外汇市场镜像对偶律 (Mirror-Image Rule)",
        "expr": "Demand for Euros ↑ (D€ shifts right)  ⟺  Supply of U.S. Dollars ↑ (S$ shifts right)",
        "note": "美国人拿美元去买欧元资产：在欧元图上是『外国人求购欧元（D€ 右移 → €/升值）』，在美元图上是『本国人抛售美元换汇（S$ 右移 → $/贬值）』，结论 100% 一致！",
        "latex": [
          "D_{€} \\text{ shifts Right} \\;\\Longleftrightarrow\\; S_{\\$} \\text{ shifts Right} \\quad (€ \\text{ Appreciates},\\; \\$ \\text{ Depreciates})"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "为什么本币需求曲线（D）向右下方倾斜？",
        "detail": "当本币汇率（外币/本币）较低时，折算成外币的本国商品与服务对外国人更便宜，外国人购买更多本国出口品，因此在外汇市场上需要的本币数量（Quantity demanded）增加。"
      },
      {
        "title": "为什么本币供给曲线（S）向右上方倾斜（而非垂直）？",
        "detail": "外汇市场的供给者是想要换汇买外国货的本国居民和企业，而不是印钞的央行。当本币汇率走高时，每 1 单位本币能换更多外币，外国商品折算成木币显著便宜，刺激本国人扩大进口并在外汇市场上拿出更多本币换汇（在一定价格弹性区间内呈正斜率）。"
      },
      {
        "title": "外汇失衡的自动出清（Floating Exchange Rate Disequilibrium）",
        "detail": "若当前汇率低于均衡汇率，求购该货币的数量大于供给量（Shortage of currency），竞价压力会迅速推高汇率直至回到 D = S 的均衡点；反之高于均衡汇率时出现过剩（Surplus），汇率自动回落。"
      }
    ],
    "diagram": {
      "type": "forex-market-graph",
      "title": "欧元外汇市场标准供求图 (Foreign Exchange Market for Euros)",
      "axes": "纵轴 Vertical: Dollars per Euro ($/€) ｜ 横轴 Horizontal: Quantity of Euros (Q€)",
      "steps": [
        "1. 核对坐标配对：横轴是欧元数量（Q€），纵轴分母也是欧元（$/€）；向上倾斜的 S€ 来自欧元区居民换汇，向下倾斜的 D€ 来自外国买家。",
        "2. 追踪需求右移：当美国人对欧洲商品或债券需求上升时，外国人求购更多欧元，推动 D€₁ 向右移至 D€₂。",
        "3. 读出新均衡：交点从 E₁ 升至 E₂，均衡汇率由 e₁ 升至 e₂（欧元升值 Euro appreciates / 美元贬值 Dollar depreciates），均衡交易量由 Q₁ 增至 Q₂。"
      ],
      "caption": "切记：在美元图（横轴 Q$，纵轴 €/$）上画同一事件，则是美国人提供更多美元换欧元 → S$ 右移 → €/$ 下降！"
    },
    "apply": "判断 FOREX 曲线移动只需问自己一句话：『这群交易者手里原本拿的是哪国钱，要去买哪国钱？』——拿 A 币换 B 币，就是【供给 A 币（S_A 右移）】且【需求 B 币（D_B 右移）】！",
    "applySteps": [
      "第一步（看题目要求画哪国货币市场）：锁定横轴货币（假设为墨西哥比索 Peso），立刻把纵轴标为 Dollars per Peso ($/Peso)。",
      "第二步（问“谁掏什么钱换什么钱”）：若美国游客蜂拥前往墨西哥旅游 → 美国人掏美元【买比索】 → 在比索市场属于外国人买比索，故 D_Peso 向右移动（若画美元市场则是 S_Dollar 右移）。",
      "第三步（读交点定双币升贬）：D_Peso 右移使 $/Peso 上升 → 比索对美元升值（Peso appreciates），同时美元对比索贬值（Dollar depreciates）。"
    ],
    "pitfall": "Never draw a vertical supply curve in the foreign exchange market—vertical money supply belongs in the domestic Money Market, whereas FOREX currency supply slopes upward（切勿在外汇市场画垂直供给线——垂直 MS 属于国内货币市场，外汇市场的货币供给 S 向右上方倾斜）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 6",
        "Topic 6.3 The Foreign Exchange Market"
      ]
    }
  },
  "macro:6.4": {
    "goal": "Determine which FOREX curve shifts and whether a currency appreciates or depreciates following changes in relative incomes, inflation, interest rates, tariffs, or stabilization policies（准确判定相对收入、相对通胀、相对利率、关税及财政货币政策引发的外汇曲线移动与升贬值结果）。",
    "rule": "Higher domestic inflation or higher domestic income (via imports) depreciates the domestic currency; higher domestic real interest rates or higher domestic import tariffs appreciate the domestic currency（本国高通胀或高收入增进口令本币贬值；本国高实际利率或高进口关税令本币升值）。",
    "formulas": [
      {
        "label": "四大宏观变量对本币价值的单渠道传导表 (Single-Channel FOREX Rules)",
        "expr": "PL_dom ↑ → Depreciate ｜ Y_dom ↑ (Imports↑) → Depreciate ｜ r_dom ↑ (Cap Inflow) → Appreciate ｜ Tariff ↑ → Appreciate",
        "note": "对比始终是『相对外国（Relative to trading partners）』：若两国通胀同涨 3%，双边汇率不因物价因素移动。",
        "latex": [
          "PL_{\\text{dom}}\\uparrow \\Rightarrow \\text{Depreciate}, \\quad Y_{\\text{dom}}\\uparrow \\Rightarrow \\text{Depreciate}, \\quad r_{\\text{dom}}\\uparrow \\Rightarrow \\text{Appreciate}, \\quad \\text{Tariff}\\uparrow \\Rightarrow \\text{Appreciate}"
        ]
      },
      {
        "label": "财政政策 vs 货币政策（经由利率渠道）的汇率方向对比",
        "expr": "Expansionary Fiscal (Deficit) → r ↑ → Appreciate  ｜  Expansionary Monetary (Rate Cut) → r ↓ → Depreciate",
        "note": "紧缩政策完全相反：Contractionary Fiscal (Surplus) → r ↓ → Depreciate；Contractionary Monetary (Rate Hike) → r ↑ → Appreciate。",
        "latex": [
          "\\text{Exp. Fiscal (Deficit)} \\Longrightarrow r\\uparrow \\Longrightarrow \\text{Appreciate}, \\qquad \\text{Exp. Monetary} \\Longrightarrow r\\downarrow \\Longrightarrow \\text{Depreciate}"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "贸易渠道（Goods & Services Channel）：偏好、相对收入与相对通胀",
        "detail": "① 偏好转向本国货 → 外国人多买本国出口 → D_本币 右移 → 本币升值；② 本国实际 GDP 增速快于外国 → 本国居民进口增加 → S_本币 右移 → 本币贬值；③ 本国通胀高于外国 → 出口竞争力下降（D_本币 左移）且进口替代增强（S_本币 右移）→ 本币明确贬值。"
      },
      {
        "title": "金融资产渠道（Financial Asset Channel）：相对实际利率与政策传导",
        "detail": "当央行实施紧缩性货币政策（提高管理利率 IOR 或卖债）或政府实施赤字扩张财政政策时，本国实际利率 r 上升，本国债券经风险调整后的回报高于外国债券，吸引外资流入（D_本币 右移）并留住本国资金（S_本币 左移），促使本币升值。"
      },
      {
        "title": "贸易保护政策渠道：为什么加征关税会让本币升值？",
        "detail": "若美国对进口钢铁加征高额关税，美国买家减少购买外国钢铁，不再需要拿那么多美元去外汇市场兑换外币，因此美元供给减少（S$ 向左移动）（或外币需求减少），推动美元升值、外币贬值。"
      }
    ],
    "diagram": {
      "type": "forex-market-graph",
      "title": "宏观经济冲击与政策驱动的外汇供求移动 (Policy & Macro Shocks in FOREX)",
      "axes": "纵轴 Vertical: Foreign Currency per Domestic Currency ｜ 横轴 Horizontal: Quantity of Domestic Currency",
      "steps": [
        "1. 识别传导通道：先判断冲击走的是【商品贸易通道（看进出口 X/M）】还是【金融资产通道（看相对实际利率 r）】。",
        "2. 选定移动曲线：外国人改变购买行为移 D（D 右移升值、左移贬值）；本国居民改变对外购买行为移 S（S 右移贬值、左移升值）。",
        "3. 双向联动校验：相对物价与相对利率往往同时反向推动 D 与 S（如 r_本国 ↑ 使 D 右移且 S 左移），汇率变动方向完全确定（但交易量 Q 可能不确定，FRQ 一般只需移其中一条主线说明即可得分）。"
      ],
      "caption": "AP 阅卷提示：当相对实际利率上升时，画『外国人买债 → D 右移 → 升值』或『本国人少买外债 → S 左移 → 升值』在 College Board 评分指南中均得满分（切勿把两条线画成同向抵消）！"
    },
    "apply": "审题时先圈出题干指定的冲击变量（Income / Price Level / Real Interest Rate / Tariff），严格按对应的单一传导链判定是外国人买本国（移 D）还是本国人买外国（移 S），最后读出汇率升降。",
    "applySteps": [
      "第一步（圈冲击与限定条件）：看清题目说的是央行加息/减息、政府赤字、贸易伙伴衰退，还是加征关税，特别注意有无『solely due to...』限定。",
      "第二步（定买卖主体与曲线）：例：主要贸易伙伴欧洲陷入经济衰退（Eurozone Y ↓）→ 欧洲人收入下降，减少购买美国出口商品 → 外国人对美元的需求减少（D$ 向左移动）。",
      "第三步（得升贬值结论）：D$ 左移导致均衡汇率（€/$）下降 → 美元对欧元贬值（U.S. dollar depreciates），欧元相对升值。"
    ],
    "pitfall": "Higher domestic real GDP growth (holding interest rates constant) increases domestic imports, shifting domestic currency supply right and causing depreciation rather than appreciation（在利率不变的贸易渠道下，本国收入增长会扩大进口使本币供给右移，从而导致本币贬值而非升值）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 6",
        "Topic 6.4 Effect of Changes in Policies and Economic Conditions on the Foreign Exchange Market"
      ]
    }
  },
  "macro:6.5": {
    "goal": "Trace currency appreciation or depreciation through relative import/export prices to net exports, aggregate demand, real output, the price level, and unemployment（完整推导本币升贬值经由相对价格到净出口 NX、总需求 AD、实际产出、物价水平及失业率的传导链）。",
    "rule": "Domestic currency appreciation lowers net exports (X ↓, M ↑ → NX ↓) and shifts AD left (Y ↓, PL ↓, u ↑); domestic currency depreciation raises net exports (X ↑, M ↓ → NX ↑) and shifts AD right (Y ↑, PL ↑, u ↓)（本币升值压低净出口并使 AD 左移；本币贬值提高净出口并使 AD 右移）。",
    "formulas": [
      {
        "label": "本币升值完整宏观传导链 (Appreciation Transmission Chain)",
        "expr": "Domestic Currency Appreciates ⟹ Exports ↓ & Imports ↑ ⟹ NX ↓ ⟹ AD shifts Left ⟹ Real GDP ↓, PL ↓, u ↑",
        "note": "同时经常账户（Current Account）向逆差方向移动（CA ↓），SRPC 上沿着曲线向右下方移动（π ↓, u ↑）。",
        "latex": [
          "\\text{Appreciation} \\Longrightarrow X\\downarrow,\\; M\\uparrow \\Longrightarrow NX\\downarrow \\Longrightarrow AD \\text{ shifts Left} \\Longrightarrow Y\\downarrow,\\; PL\\downarrow,\\; u\\uparrow"
        ]
      },
      {
        "label": "本币贬值完整宏观传导链 (Depreciation Transmission Chain)",
        "expr": "Domestic Currency Depreciates ⟹ Exports ↑ & Imports ↓ ⟹ NX ↑ ⟹ AD shifts Right ⟹ Real GDP ↑, PL ↑, u ↓",
        "note": "同时经常账户（Current Account）向顺差方向移动（CA ↑），SRPC 上沿着曲线向左上方移动（π ↑, u ↓）。",
        "latex": [
          "\\text{Depreciation} \\Longrightarrow X\\uparrow,\\; M\\downarrow \\Longrightarrow NX\\uparrow \\Longrightarrow AD \\text{ shifts Right} \\Longrightarrow Y\\uparrow,\\; PL\\uparrow,\\; u\\downarrow"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "价格机制：为什么升值同时打击出口 X 并扩大进口 M？",
        "detail": "在短期国内标价尚未大幅调整时，本币升值意味着外国人买 1 单位本币要掏更多外币，本国出口商品在海外市场瞬间涨价，外国买家减少购买（X ↓）；与此同时，本国居民拿 1 单位本币能换更多外币，外国进口商品折算成木币打折降价，本国消费者纷纷用进口货替代国货（M ↑）。"
      },
      {
        "title": "为什么进口增加（M ↑）会让本国 AD 和 GDP 下降？",
        "detail": "在支出法 GDP = C + I + G + (X − M) 中，当居民把原本购买本国制造商品的消费支出转向购买外国进口品时，C 中包含的外国产出被 −M 扣减，流向本国企业的总支出（Planned expenditure on domestic output）净减少，故 AD 向左移动。"
      },
      {
        "title": "跨模型联动：FOREX → AD-AS → Phillips Curve (SRPC)",
        "detail": "这是 AP 宏观长简答题（Long FRQ）最经典的收尾三连问：先由外汇市场得出本币升/贬值 → 再写对 NX 和 AD 的方向并附理由（因为出口变贵/便宜）→ 最后落脚到实际 GDP、就业（Employment 与 u 反向！）或 SRPC 上的点位置。"
      }
    ],
    "diagram": {
      "type": "forex-market-graph",
      "title": "外汇汇率升贬值向净出口与 AD-AS 的跨市场传导 (FOREX → NX → AD)",
      "axes": "左端起因: FOREX Exchange Rate (e ↑ 升值 / e ↓ 贬值) ⟹ 中间桥梁: Net Exports (NX = X − M) ⟹ 右端结果: AD Shift",
      "steps": [
        "1. 确认哪国货币升贬：在 FOREX 图上先锁定题目所问国家（如欧元区）的货币是升值（e₁ → e₂ 上升）还是贬值。",
        "2. 写清 FRQ 必拿分的『相对价格理由』：若欧元升值，必须写出『Eurozone goods become relatively more expensive to foreigners (X↓) and foreign goods become cheaper to Eurozone residents (M↑)』。",
        "3. 传导至 AD-AS：NX 下降使欧元区 AD 向左移动，短期均衡实际产出 Y 下降、物价水平 PL 下降、周期性失业上升。"
      ],
      "caption": "FRQ 满分句式模板：Because Currency X appreciated, Country X's exports become more expensive for foreigners, so exports decrease and net exports decrease, shifting AD to the left."
    },
    "apply": "凡遇到“汇率变动后对该国宏观经济（Y, PL, u, CA）有何影响”的问题，一律按四步口诀推进：升贬值 → 进出口贵贱（X 与 M） → 净出口 NX → AD 左右移！",
    "applySteps": [
      "第一步（定升贬）：确认本国货币是升值（Appreciated）还是贬值（Depreciated）。",
      "第二步（判 X、M 与 NX）：升值 → 出口贵（X↓）、进口便宜（M↑）→ NX↓（经常账户 CA 恶化）；贬值反之 → NX↑（CA 改善）。",
      "第三步（连 AD-AS 与就业）：NX↓ → AD 左移 → Real GDP↓、Price Level↓、Employment（就业人数）↓、Unemployment Rate（失业率）↑！"
    ],
    "pitfall": "Do not confuse strong currency value with strong short-run output growth: currency appreciation reduces net exports and shifts Aggregate Demand leftward, lowering short-run real GDP and employment（切勿把“强势升值货币”等同于短期产出增长：本币升值会减少净出口并使 AD 左移，降低短期实际 GDP 和就业）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 6",
        "Topic 6.5 Changes in the Foreign Exchange Market and Net Exports"
      ]
    }
  },
  "macro:6.6": {
    "goal": "Trace changes in domestic fiscal or monetary policy through real interest rates to international financial capital flows, CFA/CA balances, exchange rates, and net exports（完整推导国内财政或货币政策经由实际利率到国际资本流动、金融/经常账户、汇率及净出口的开放经济总链条）。",
    "rule": "A higher domestic real interest rate relative to abroad attracts net financial capital inflows (CFA surplus ↑), increases demand for domestic currency (appreciation), and reduces net exports (CA moves toward deficit)（本国相对实际利率上升吸引净资本流入［CFA 顺差］，推升本币需求致本币升值，进而减少净出口［CA 趋向逆差］）。",
    "formulas": [
      {
        "label": "相对实际利率上升的开放经济五步总链条 (Higher Real Interest Rate Chain)",
        "expr": "r_dom > r_for ⟹ Net Capital Inflow (CFA ↑) ⟹ D_dom ↑ ( & S_dom ↓) ⟹ Currency Appreciates ⟹ NX ↓ (CA ↓)",
        "note": "典型触发源：① 扩张性赤字财政政策（政府借债推高 r）；② 紧缩性货币政策（央行加息/卖债推高 i 和短期 r）。",
        "latex": [
          "r_{\\text{dom}} > r_{\\text{for}} \\Longrightarrow \\text{Cap. Inflow } (CFA\\uparrow) \\Longrightarrow D_{\\text{dom}}\\uparrow \\Longrightarrow \\text{Appreciation} \\Longrightarrow NX\\downarrow \\;(CA\\downarrow)"
        ]
      },
      {
        "label": "相对实际利率下降的开放经济五步总链条 (Lower Real Interest Rate Chain)",
        "expr": "r_dom < r_for ⟹ Net Capital Outflow (CFA ↓) ⟹ S_dom ↑ ( & D_dom ↓) ⟹ Currency Depreciates ⟹ NX ↑ (CA ↑)",
        "note": "典型触发源：① 紧缩性财政盈余政策（政府减赤压低 r）；② 扩张性货币政策（央行降息/买债压低 i 和短期 r）。",
        "latex": [
          "r_{\\text{dom}} < r_{\\text{for}} \\Longrightarrow \\text{Cap. Outflow } (CFA\\downarrow) \\Longrightarrow S_{\\text{dom}}\\uparrow \\Longrightarrow \\text{Depreciation} \\Longrightarrow NX\\uparrow \\;(CA\\uparrow)"
        ]
      }
    ],
    "mechanisms": [
      {
        "title": "跨市场纽带：可贷资金市场（Loanable Funds）与外汇市场（FOREX）如何咬合？",
        "detail": "当一国实际利率 r 上升时，两件事联动发生：① 在可贷资金市场上，外资流入增加了国内可用资金供给（或缓解资金稀缺）；② 在外汇市场上，外国投资者必须先把手中的外币换成该国货币才能购买该国高息债券，直接导致该国货币需求曲线 D 向右移动（同时本国投资者减少换汇买低息外债，S 向左移动），使该国货币升值。"
      },
      {
        "title": "开放经济中的财政政策：“双挤出效应”（Domestic + International Crowding Out）",
        "detail": "政府扩大赤字支出（G ↑）本意是拉动 AD：但政府借债推高实际利率 r ↑，一方面在国内挤出私人企业投资（I ↓），另一方面吸引外资流入使本币升值，进而压低净出口（NX ↓）——因此开放经济下的净出口变动会进一步削弱财政政策的乘数效应。"
      },
      {
        "title": "开放经济中的货币政策：“双引擎强化”（Domestic + International Reinforcement）",
        "detail": "央行实施扩张性货币政策（下调管理利率 IOR 或买债）使国内利率下降（i ↓, 短期 r ↓）：一方面刺激国内利率敏感型消费和私人投资（C ↑, I ↑），另一方面引发金融资本外流使本币贬值，促进净出口扩张（NX ↑）——内外两个渠道同向推动 AD 大幅右移！"
      }
    ],
    "diagram": {
      "type": "forex-market-graph",
      "title": "利差驱动的国际资本流入与汇率升值模型 (Interest-Rate Capital Inflow in FOREX)",
      "axes": "纵轴 Vertical: Dollars per Euro ($/€) ｜ 横轴 Horizontal: Quantity of Euros (Q€)",
      "steps": [
        "1. 起点（利差变化）：假设欧洲央行加息或欧元区赤字扩张，使欧元区实际利率高于美国（r_Euro > r_US）。",
        "2. 金融市场动作：美国投资者追逐更高实际回报率，涌入购买欧元区债券（欧元区金融资本流入 Capital Inflow → CFA 顺差扩大），推动欧元需求 D€₁ 右移至 D€₂（同时欧洲人少买美债使 S€ 左移）。",
        "3. 汇率与贸易终局：均衡汇率从 e₁ 升至 e₂（欧元升值、美元贬值），随后欧元区出口变贵、进口变便宜，净出口 NX 下降（CA 向逆差移动，满足 CA + CFA = 0）！"
      ],
      "caption": "终极闭环验证：资本流入让 CFA 变正 (+)，随之而来的本币升值让 NX 与 CA 变负 (−)，完美印证 CA + CFA = 0！"
    },
    "apply": "遇到综合跨单元大题（Fiscal / Monetary → Loanable Funds / Reserve Market → FOREX → NX / BOP），严格锁定『国内实际利率 r 的升降』作为连接国内与国际的唯一主枢纽！",
    "applySteps": [
      "第一步（由国内政策定利率 r）：财政赤字扩张或货币紧缩 → r ↑；财政紧缩减赤或货币宽松降息 → r ↓。",
      "第二步（由利率 r 定资本流向与 CFA）：r ↑ → 吸引外资买本国债券 → Net Capital Inflow（CFA 趋向顺差）→ 外汇市场 D_本币 右移（或 S_本币 左移）→ 本币升值。",
      "第三步（由升贬值定 NX 与 CA）：本币升值 → 出口降、进口增 → NX ↓（CA 趋向逆差）；反之 r ↓ → 资本流出（CFA 逆差）→ 本币贬值 → NX ↑（CA 顺差）。"
    ],
    "pitfall": "Do not confuse expansionary fiscal policy with expansionary monetary policy in an open economy: deficit-financed fiscal expansion raises interest rates and appreciates the currency (lowering NX), whereas monetary expansion lowers interest rates and depreciates the currency (raising NX)（切勿混淆开放经济下两种扩张政策的汇率方向：赤字财政扩张推高利率使本币升值、NX 下降；货币扩张压低利率使本币贬值、NX 上升）。",
    "source": {
      "book": "AP Macro Study Guide ed2",
      "path": [
        "Unit 6",
        "Topic 6.6 Real Interest Rates and International Capital Flows"
      ]
    }
  }
};
