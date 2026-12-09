// AP Exam-aligned 5-option self-check practice questions with bilingual coaching and step-by-step explanations.
export const lessonExamples = {
  "micro:1.1": [
    {
      "term": "Physical capital",
      "translation": "实物资本辨析",
      "skill": "1.B",
      "rule": "Physical capital includes human-made durable tools, machinery, and buildings used directly in production, excluding financial assets（实物资本指直接用于生产的人造机器设备与厂房，不含现金、贷款与证券）。",
      "stem": "A commercial bakery expands its daily bread production. Which of the following inputs is classified by economists as physical capital?",
      "clue": "physical capital",
      "coach": "审题抓手：聚焦关键词 physical capital（实物资本）。逐项检验哪一项是直接投入烘焙生产的人造耐用品工具（Produced durable equipment），注意剔除银行贷款等金融资产、原始土地作物、劳动力工时以及创业风险承担。",
      "options": [
        "The industrial convection ovens installed in the bakery's kitchen",
        "The $50,000 bank loan used to finance the store expansion",
        "The hours worked each morning by the head pastry chef",
        "The unharvested wheat growing on a supplier's farmland",
        "The founder's willingness to risk personal savings on a new product line"
      ],
      "correct": 0,
      "explanation": "工业对流烤箱（Industrial convection ovens）是直接用于生产面包的人造机器设备，属于实物资本（Physical Capital），故 A 正确。B 中的银行贷款属于金融资产/融资手段（Financial asset），货币本身不能直接烤出面包；C 属于劳动力（Labor）；D 中农田里未收割的小麦依赖自然资源土地（Land）；E 承担创新与财务风险属于企业家才能（Entrepreneurship）。"
    },
    {
      "term": "Scarcity vs. free good",
      "translation": "稀缺性与零价格辨析",
      "skill": "1.A",
      "rule": "A good is scarce whenever obtaining more of it requires sacrificing something of value (positive opportunity cost), even if its market price is set to zero（只要获取更多某物品需要放弃其他有价值的资源或用途，即使标价为零它依然具有稀缺性）。",
      "stem": "A municipal government provides residents with admission to a public swimming pool at a price of $0, funded by local tax revenues. From an economic perspective, access to the public swimming pool is:",
      "clue": "at a price of $0",
      "coach": "审题抓手：看到 at a price of $0（零价格），立刻警惕“免费 ≠ 不稀缺”考点！思考建造和运营泳池所用的土地、水电与救生员劳动力是否有其他替代用途（即是否存在正的机会成本），同时区分永久稀缺性（Scarcity）与价格管制导致的短缺（Shortage）。",
      "options": [
        "Not scarce, because residents pay zero monetary price at the entrance",
        "Not scarce, unless a temporary crowd creates a waiting line outside the pool",
        "A financial capital asset, because it is funded out of municipal tax revenues",
        "Still scarce, because the land, labor, and equipment used to provide it have alternative uses",
        "In market equilibrium, because government provision eliminates all economic trade-offs"
      ],
      "correct": 3,
      "explanation": "判断物品是否稀缺（Scarce）不看消费者支付的门票价格是否为 $0，而看提供该物品是否消耗了具有其他替代用途的有限资源（即机会成本是否大于零）。建造与维护公共泳池占用了土地（Land）、救生员劳动力（Labor）与过滤设备（Physical Capital），这些资源本可用于建设公园或学校，因此它依然是稀缺的，故 D 正确。A、B 误把“零价格”或“不排队”当成无稀缺；C 混淆了公共设施与金融资产；E 错误，政府提供同样面临预算与资源取舍（Trade-offs）。"
    },
    {
      "term": "Opportunity cost calculation",
      "translation": "机会成本定量计算",
      "skill": "2.C",
      "rule": "Total opportunity cost equals direct explicit monetary outlay plus the net value of the single highest-valued alternative forgone（总机会成本 = 直接显性支出 + 所放弃的单一最高备选方案净收益）。",
      "stem": "Sophie has four free hours on Saturday afternoon and three mutually exclusive options: work a shift at a café earning $18 per hour, tutor a neighbor's child for a flat fee of $50, or attend a music festival whose nonrefundable ticket costs $15. If Sophie chooses to attend the music festival, what is the monetary opportunity cost of her choice?",
      "clue": "mutually exclusive options",
      "coach": "审题抓手：注意 mutually exclusive options（三选一互斥方案）。去音乐节的完整机会成本包含两部分：① 买票直接花掉的显性成本（Explicit cost）；② 若不去音乐节，在“咖啡馆打工 4 小时”与“家教赚 $50”两个放弃方案中【收益最高的那一个】（切勿把两个放弃方案累加！）。",
      "options": [
        "$15",
        "$72",
        "$87",
        "$122",
        "$137"
      ],
      "correct": 2,
      "explanation": "去音乐节的直接显性支出（Explicit cost）为门票 $15；放弃的两个互斥时间用途中，咖啡馆打工 4 小时可赚 4 × $18 = $72，做家教可赚 $50，二者不可兼得，因此隐性机会成本（Implicit cost）取最高单一备选项 max($72, $50) = $72。总机会成本 = $15 + $72 = $87，故 C 正确。A 只算了门票显性成本；B 只算了放弃的打工收入而漏了门票；D（$72 + $50）和 E（$15 + $72 + $50）犯了把所有放弃备选项重复累加的典型错误。"
    }
  ],
  "micro:1.2": [
    {
      "term": "Price system incentives",
      "translation": "市场经济的价格信号机制",
      "skill": "1.A",
      "rule": "In a market (capitalist) economy, changes in market prices act as signals and incentives guiding privately owned resources toward their highest-valued uses（在市场经济中，价格波动充当信号与激励，引导私有生产要素流向评价最高的用途）。",
      "stem": "In a market economy, the fundamental questions of what goods to produce, how to produce them, and who receives them are answered primarily through:",
      "clue": "what goods to produce",
      "coach": "审题抓手：紧扣题干 In a market economy（在市场经济中）和三大基本问题 what, how, and who。回想市场经济的协调机制（Coordinating mechanism）是分散的价格信号与市场供求力量，而非中央计划机构、全民公投或传统习俗。",
      "options": [
        "Production quotas established by a national planning ministry",
        "Decentralized price signals and incentives generated by buyers and sellers in markets",
        "Annual public referendums in which citizens vote on industry output targets",
        "Collective state ownership of land and physical capital across major industries",
        "Equal per-capita rationing of final consumer goods by local authorities"
      ],
      "correct": 1,
      "explanation": "在市场经济（Market economy）中，买卖双方在产品市场与要素市场中的自愿交易形成价格信号（Price signals）：价格与利润引导厂商决定“生产什么”和“如何以最低成本生产”，要素报酬收入决定“谁能购买并消费产品”，故 B 正确。A（国家计划配额）、D（生产要素公有）和 E（按人头行政配给）均为指令/计划经济（Command economy）的特征；C 混淆了政治投票与市场资源配置机制。"
    },
    {
      "term": "Protection of property rights",
      "translation": "市场经济的产权制度前提",
      "skill": "1.B",
      "rule": "A well-functioning market economy requires legally defined and enforced private property rights so economic agents have incentives to invest, produce, and trade voluntarily（良性运转的市场经济必须具备受法律保护的私人产权，以激励投资、生产与自愿交易）。",
      "stem": "Which of the following institutional features is essential for a well-functioning capitalist market economy, whereas a pure command economy operates without it?",
      "clue": "institutional features",
      "coach": "审题抓手：题目问哪项制度特征（institutional features）是资本主义市场经济（capitalist market economy）正常运转所必需、而纯指令经济（pure command economy）不依赖的。注意排除两种体制共有的自然状态（如资源稀缺性）以及市场失灵现象（如垄断或外部性）。",
      "options": [
        "The existence of resource scarcity and opportunity costs",
        "Centralized government setting of retail consumer prices",
        "Widespread monopoly power in basic manufacturing sectors",
        "Negative externalities in heavy industrial production",
        "Legal protection and enforcement of private property rights"
      ],
      "correct": 4,
      "explanation": "明晰且受法律保护的私人产权（Private property rights）是市场经济得以通过自愿交易和价格机制配置资源的制度基石；而在纯指令经济中，生产资料归国家公有、由中央计划调拨，故 E 正确。A 中的稀缺性与机会成本是所有经济体共有的客观约束，并非市场经济独有；B 是指令经济特征；C（垄断）与 D（负外部性）属于市场失灵（Market failures），不仅不是良性市场运转的必要条件，反而会降低市场配置效率。"
    },
    {
      "term": "Mixed economy resource allocation",
      "translation": "混合经济体制特征辨析",
      "skill": "1.D",
      "rule": "A mixed economy combines private ownership and market price allocation with government intervention through taxes, regulations, and public goods provision（混合经济将私人产权与市场价格配置同政府税收、监管及公共品提供结合起来）。",
      "stem": "Country Z allows private firms and households to determine most prices and output levels through competitive markets, while its government collects taxes to fund national defense, enforce environmental regulations, and provide income support. Country Z is best classified as:",
      "clue": "Country Z is best classified",
      "coach": "审题抓手：拆分题干两半信息——前半句“私营企业与家庭通过竞争市场决定大部分价格和产量”（Market 成分），后半句“政府征税提供国防、环保监管与收入转移支付”（Government/Command 成分）。兼具私营市场主导与政府公共干预的经济体属于哪一类？",
      "options": [
        "A pure command economy",
        "A pure laissez-faire economy with zero public sector intervention",
        "A mixed economy",
        "A traditional barter economy",
        "A post-scarcity economy"
      ],
      "correct": 2,
      "explanation": "题干中 Country Z 既依靠私营企业与市场价格决定绝大多数商品的产销（Market forces），又有政府通过税收提供国防公共品、实施环境监管与社会保障（Public sector involvement），这是典型的混合经济（Mixed economy），现实中绝大多数现代经济体均属此类，故 C 正确。A（纯指令经济）由政府掌控全部生产资料与价格；B（纯自由放任经济）不存在环境监管与再分配政策；D（传统易货经济）与 E（无稀缺经济）均与题意不符。"
    }
  ],
  "micro:1.3": [
    {
      "term": "Opportunity cost on a PPC",
      "translation": "PPC 图形机会成本计算",
      "skill": "2.C",
      "figure": "ppc-bowed-points",
      "rule": "Moving between two efficient points along a PPC, the opportunity cost of the output gained equals the quantity of the other good forgone（沿 PPC 在两个有效率点之间移动时，新增产出的机会成本等于所减少的另一种商品产量）。",
      "stem": "Based on the production possibilities curve shown, if the economy is currently producing at point B and reallocates its resources to produce at point C, what is the total opportunity cost of obtaining the additional 10 units of consumer goods?",
      "clue": "reallocates its resources to produce at point C",
      "coach": "审题抓手：在图中读出起点 B 和终点 C 的坐标（横轴为 Consumer Goods，纵轴为 Capital Goods）。B 点坐标为 (10, 24)，C 点坐标为 (20, 14)。注意题目问的是获得这额外 10 单位消费品的总机会成本（total opportunity cost），即纵轴资本品减少了多少，不要误选终点剩余的资本品数量！",
      "options": [
        "6 units of capital goods",
        "10 units of capital goods",
        "14 units of capital goods",
        "20 units of consumer goods",
        "24 units of capital goods"
      ],
      "correct": 1,
      "explanation": "读取图中坐标：B 点生产 10 单位消费品和 24 单位资本品，C 点生产 20 单位消费品和 14 单位资本品。从 B 移至 C，消费品增加 20 − 10 = 10 单位，为此必须将资本品产量从 24 削减到 14，放弃的资本品总量 = 24 − 14 = 10 单位，故 B 正确。A（6 单位资本品）是从 A(0, 30) 移到 B(10, 24) 的机会成本；C（14 单位）是 C 点剩余的资本品产量（也是从 C 移到 D(30, 0) 的机会成本，6 → 10 → 14 恰好体现了外凸 PPC 的机会成本递增！）；D 是 C 点的消费品总产量；E 是 B 点原有的资本品总产量。"
    },
    {
      "term": "Bowed-out PPC shape",
      "translation": "PPC 外凸形状成因",
      "skill": "1.B",
      "rule": "A PPC is bowed outward (concave to the origin) when economic resources are specialized and not equally adaptable to producing both goods, causing increasing opportunity costs（由于生产要素具有专用性、并非在两种产品间完全通用，机会成本递增，使 PPC 向外凸出）。",
      "stem": "A country's production possibilities curve for microchips and wheat is bowed outward from the origin primarily because:",
      "clue": "bowed outward from the origin",
      "coach": "审题抓手：锁定 bowed outward from the origin（相对于原点向外凸出）。回想决定 PPC 是“外凸曲线”还是“斜直线”的底层原因：造芯片的无尘车间与种小麦的肥沃农田能否按固定比例无损互换？这会导致边际机会成本递增、递减还是不变？",
      "options": [
        "Consumer preferences exhibit diminishing marginal utility as more wheat is eaten",
        "All land, labor, and capital are perfectly interchangeable between farming and chip fabrication",
        "The opportunity cost of producing additional microchips decreases as microchip output expands",
        "Productive resources are specialized and not equally adaptable to producing microchips and wheat",
        "Technological progress continuously shifts the economy's maximum output capacity outward"
      ],
      "correct": 3,
      "explanation": "PPC 向外凸出（Bowed outward / Concave to the origin）反映机会成本递增法则（Law of increasing opportunity cost），其根本原因是生产要素具有专业性，并非同样适用于生产所有商品（Resources are specialized and not equally adaptable），将擅长种粮的耕地和农民强行转去造芯片会付出越来越高的代价，故 D 正确。A（边际效用递减）解释的是需求曲线而非生产端 PPC；B（要素完全通用）会产生斜直线型 PPC（不变机会成本）；C（机会成本递减）会使 PPC 向原点内凹；E 解释的是 PPC 整条外移而非外凸形状。"
    },
    {
      "term": "Unemployment vs. PPC shift",
      "translation": "失业下降与 PPC 点移辨析",
      "skill": "3.A",
      "rule": "Employing previously idle labor or capital moves production from an interior point closer to the existing PPC, leaving the PPC boundary itself unchanged（启用闲置劳动力或设备只会使实际生产点从曲线内部移向现有 PPC，不会移动 PPC 本身）。",
      "stem": "Suppose an economy recovers from a recession, reducing its unemployment rate from 9 percent to 4 percent while its total labor force, capital stock, and technology remain unchanged. How is this recovery illustrated using the production possibilities curve model?",
      "clue": "reducing its unemployment rate",
      "coach": "审题抓手：关键条件是 reducing its unemployment rate（失业率从 9% 降到 4%），且题干明确说明劳动力总量、资本存量和技术均未改变（remain unchanged）！这意味着经济体的“最大潜在产能边界”没变，只是原本闲置的工人重新上岗了——应该选“线外移”还是“内部点向线移动”？",
      "options": [
        "A movement from a point inside the PPC to a point closer to or on the PPC",
        "An outward shift of the entire PPC away from the origin",
        "An inward shift of the entire PPC toward the origin",
        "A movement along the PPC boundary from capital goods toward consumer goods",
        "A transformation of the PPC from a bowed-out curve into a downward-sloping straight line"
      ],
      "correct": 0,
      "explanation": "当经济存在 9% 的高失业率时，可用劳动力未得到充分利用，经济处于 PPC 内部（Interior point）；经济复苏使失业工人重新就业，而劳动力规模、资本存量与技术水平均未增加，因此最大生产边界（PPC 本身）不发生移动，仅表现为实际产出点从 PPC 内部移向更靠近（或到达）PPC 曲线的位置，故 A 正确。B（PPC 外移）需要生产要素总量增加或技术进步；C（PPC 内移）发生在资源被永久毁损或流失时；D（沿线移动）代表充分就业下的结构调整；E 与资源通用性有关，与失业率无关。"
    }
  ],
  "micro:1.4": [
    {
      "term": "Comparative advantage (output table)",
      "translation": "产出表比较优势判定 (OOO)",
      "skill": "2.C",
      "table": {
        "columns": [
          "Country",
          "Solar Panels (units per day)",
          "Steel (tons per day)"
        ],
        "rows": [
          [
            "Alpha",
            "24",
            "12"
          ],
          [
            "Beta",
            "16",
            "4"
          ]
        ]
      },
      "rule": "In an output table (units produced with equal resources), opportunity cost of 1 unit of X equals max Y divided by max X (OOO: Other Goes Over), and the lower-cost producer holds the comparative advantage（产出题用 OOO：另一商品最大产量 ÷ 本商品最大产量，机会成本更低者拥有比较优势）。",
      "stem": "Using identical quantities of resources, Country Alpha and Country Beta can each produce the maximum daily amounts of solar panels or steel shown in the table, with constant opportunity costs. Which of the following statements is correct?",
      "clue": "maximum daily amounts",
      "coach": "审题抓手：看到 maximum daily amounts（每日最大产量），确认这是【产出题 Output Problem → 用 OOO（Other Goes Over）】！先对比两国产量看谁有绝对优势，再分别计算 Alpha 和 Beta 生产 1 块太阳能板和 1 吨钢的机会成本，圈出机会成本更低的一方。",
      "options": [
        "Alpha has a comparative advantage in both solar panels and steel.",
        "Beta has an absolute advantage in solar panels and a comparative advantage in steel.",
        "Alpha has an absolute advantage in both goods, while Beta has a comparative advantage in solar panels.",
        "Alpha has a comparative advantage in solar panels, and Beta has a comparative advantage in steel.",
        "No mutually beneficial trade can occur because Alpha is more productive in both industries."
      ],
      "correct": 2,
      "explanation": "第一步判绝对优势（产出表看大数）：Alpha 的太阳能板（24 > 16）和钢（12 > 4）日产量均高于 Beta，故 Alpha 在两种商品上都拥有绝对优势（Absolute advantage）。第二步用 OOO 算机会成本：Alpha 生产 1 块太阳能板的机会成本 = 12 / 24 = 0.5 吨钢（1 吨钢 = 24 / 12 = 2 块太阳能板）；Beta 生产 1 块太阳能板的机会成本 = 4 / 16 = 0.25 吨钢（1 吨钢 = 16 / 4 = 4 块太阳能板）。因为 0.25 < 0.5，Beta 在太阳能板上拥有比较优势，而 Alpha 在钢上拥有比较优势（2 < 4），故 C 正确。A 违背了“一方不可能在两种产品上同时有比较优势”的铁律；B、D 方向判断反了；E 误用绝对优势否定比较优势贸易。"
    },
    {
      "term": "Comparative advantage (input table)",
      "translation": "投入表比较优势判定 (IOU)",
      "skill": "2.C",
      "table": {
        "columns": [
          "Workshop",
          "Labor Hours per Bicycle",
          "Labor Hours per Scooter"
        ],
        "rows": [
          [
            "Workshop M",
            "2 hours",
            "6 hours"
          ],
          [
            "Workshop N",
            "4 hours",
            "8 hours"
          ]
        ]
      },
      "rule": "In an input table (hours required per unit), fewer hours indicate absolute advantage, and opportunity cost of 1 unit of X equals input for X divided by input for Y (IOU: Other Goes Under)（投入题耗时越少绝对优势越强；机会成本用 IOU：本产品工时 ÷ 另一产品工时）。",
      "stem": "The table shows the number of labor hours required by Workshop M and Workshop N to assemble either one bicycle or one scooter. If both workshops specialize according to comparative advantage, which assignment of tasks is efficient?",
      "clue": "number of labor hours required",
      "coach": "审题抓手：警报拉响！看到 number of labor hours required to assemble ONE unit（组装 1 辆所需的工时），这是高频易错的【投入题 Input Problem → 用 IOU（Other Goes Under）】！千万别按产出题做反了：算组装 1 辆单车放弃多少辆滑板车，应该拿“造单车的工时 ÷ 造滑板车的工时”。",
      "options": [
        "Workshop M should assemble both bicycles and scooters because it requires fewer hours for each.",
        "Workshop N should assemble both bicycles and scooters because its hour figures are larger.",
        "Workshop M should assemble scooters, and Workshop N should assemble bicycles.",
        "Neither workshop can gain from specialization because their input ratios are proportional.",
        "Workshop M should assemble bicycles, and Workshop N should assemble scooters."
      ],
      "correct": 4,
      "explanation": "这是投入题（Input problem，造 1 件耗费几小时），适用 IOU（Input: Other Goes Under）：① Workshop M 造 1 辆单车需 2 小时（相当于放弃 2 / 6 = 1/3 辆滑板车），造 1 辆滑板车需 6 小时（相当于放弃 6 / 2 = 3 辆单车）；② Workshop N 造 1 辆单车需 4 小时（相当于放弃 4 / 8 = 1/2 辆滑板车），造 1 辆滑板车需 8 小时（相当于放弃 8 / 4 = 2 辆单车）。对比机会成本：单车 M（1/3）< N（1/2），故 Workshop M 专门组装单车；滑板车 N（2）< M（3），故 Workshop N 专门组装滑板车，E 正确。C 是把投入表误当成产出表用 OOO 算反了的经典陷阱；A、B 混淆了绝对优势与比较优势。"
    },
    {
      "term": "Mutually beneficial terms of trade",
      "translation": "互利贸易条件与超 PPC 消费",
      "skill": "3.B",
      "rule": "Mutually beneficial terms of trade must lie strictly between the two countries' domestic opportunity costs, allowing both nations to consume outside their domestic PPCs（互利贸易条件必须严格介于两国国内机会成本之间，从而使双方均能在各自国内 PPC 之外消费）。",
      "stem": "In Country X, the domestic opportunity cost of producing 1 ton of wheat is 2 bolts of cloth. In Country Y, the domestic opportunity cost of producing 1 ton of wheat is 5 bolts of cloth. Which terms of trade would allow both countries to consume beyond their domestic production possibilities curves?",
      "clue": "consume beyond their domestic",
      "coach": "审题抓手：两国 1 吨小麦的国内机会成本已经直接给出：Country X 为 2 匹布（低成本出口方），Country Y 为 5 匹布（高成本进口方）。要让双方都能从贸易中获益（consume beyond their domestic PPCs），1 吨小麦换取的布匹数必须严格落在哪个开区间内？注意端点值只让一方获益，另一方收益为零！",
      "options": [
        "1 ton of wheat for 1.5 bolts of cloth",
        "1 ton of wheat for 3.5 bolts of cloth",
        "1 ton of wheat for 2 bolts of cloth",
        "1 ton of wheat for 5 bolts of cloth",
        "1 ton of wheat for 6 bolts of cloth"
      ],
      "correct": 1,
      "explanation": "Country X 产 1 吨小麦的机会成本为 2 匹布（2 < 5），故 X 专业化出口小麦，只有当 1 吨小麦换回超过 2 匹布时 X 才获利；Country Y 国内自己造 1 吨小麦要牺牲 5 匹布，故 Y 进口小麦，只有当买 1 吨小麦付出的布少于 5 匹时 Y 才获利。因此互利贸易条件必须严格满足：2 匹布 < 1 吨小麦的价格 < 5 匹布。1 吨小麦换 3.5 匹布恰好在 (2, 5) 区间内（X 每出口 1 吨小麦净赚 1.5 匹布，Y 每进口 1 吨小麦节省 1.5 匹布），双方均能消费到国内 PPC 之外，故 B 正确。A（1.5 < 2）使 X 亏损拒贸；E（6 > 5）使 Y 亏损拒贸；C（等于 2）与 D（等于 5）分别使 X 或 Y 的贸易净收益为零，无法让双方同时超越国内 PPC。"
    }
  ],
  "micro:1.5": [
    {
      "term": "Explicit and implicit economic costs",
      "translation": "显性成本与隐性成本加总",
      "skill": "2.C",
      "rule": "Total annual economic cost equals annual explicit monetary payments plus annual implicit opportunity costs of owner-supplied labor, property, and capital（年度总经济成本 = 年度显性货币支出 + 自有劳动力与资产放弃的年度隐性次优收益）。",
      "stem": "Elena quits her corporate job paying $52,000 per year to open a pastry shop in a building she already owns and previously rented out to a tenant for $18,000 per year. During her first year, she pays $30,000 for ingredients, utilities, and a part-time assistant. What is Elena's total economic cost of operating the pastry shop for the first year?",
      "clue": "previously rented out to a tenant",
      "coach": "审题抓手：求 total economic cost（总经济成本 = Explicit Costs + Implicit Costs）。把题中三个金额对号入座：① 买原料水电雇助手的直接支出 $30,000（显性成本）；② 辞职放弃的 $52,000 年薪（隐性成本 1）；③ 自有商铺 previously rented out to a tenant 原本每年能收的 $18,000 房租（隐性成本 2，切勿认为自有房产成本为零！）。",
      "options": [
        "$30,000",
        "$70,000",
        "$82,000",
        "$100,000",
        "$64,000"
      ],
      "correct": 3,
      "explanation": "总经济成本（Total economic cost）等于显性成本加隐性成本：① 显性成本（Explicit cost）为直接支付的原料、水电与助手工资 $30,000；② 隐性成本（Implicit costs）包括 Elena 辞职放弃的次优年薪 $52,000，以及将自有房产收归自用而放弃的年租金收入 $18,000（共 $52,000 + $18,000 = $70,000）。因此第一年总经济成本 = $30,000 + $70,000 = $100,000，故 D 正确。A 只算了显性会计成本；B 只算了隐性成本；C 漏算了自有房产放弃的 $18,000 隐性租金；E 为错误加减组合。"
    },
    {
      "term": "Maximizing total net benefit",
      "translation": "边际成本收益表求最优数量",
      "skill": "2.C",
      "table": {
        "columns": [
          "Number of Shuttle Buses",
          "Marginal Benefit ($ per day)",
          "Marginal Cost ($ per day)"
        ],
        "rows": [
          [
            "1",
            "$900",
            "$300"
          ],
          [
            "2",
            "$750",
            "$350"
          ],
          [
            "3",
            "$600",
            "$450"
          ],
          [
            "4",
            "$480",
            "$550"
          ],
          [
            "5",
            "$320",
            "$700"
          ]
        ]
      },
      "rule": "A rational decision-maker maximizes total net benefit (TB − TC) by increasing the activity for every unit where Marginal Benefit exceeds Marginal Cost and stopping before Marginal Cost exceeds Marginal Benefit（理性主体吸纳所有 MB > MC 的单位并在 MB < MC 前停止，从而使总净收益 TB − TC 最大化）。",
      "stem": "A university transit department evaluates how many campus shuttle buses to operate each day using the daily marginal benefit and marginal cost estimates in the table. What is the optimal number of shuttle buses to operate, and what is the resulting maximum daily total net benefit?",
      "clue": "maximum daily total net benefit",
      "coach": "审题抓手：表中直接给出了每一辆新增班车的 Marginal Benefit（MB）和 Marginal Cost（MC）！逐行算出每辆车的边际净收益（MB − MC）：只要 MB > MC，总净收益就会上升；一旦出现 MB < MC，增加该车就会让总净收益缩水。把所有 MB > MC 的行的（MB − MC）累加，即得 maximum daily total net benefit！",
      "options": [
        "1 shuttle bus; $600",
        "2 shuttle buses; $1,000",
        "3 shuttle buses; $1,150",
        "4 shuttle buses; $1,080",
        "5 shuttle buses; $700"
      ],
      "correct": 2,
      "explanation": "逐单位比较边际收益（MB）与边际成本（MC）：第 1 辆 MB ($900) > MC ($300)，净增 +$600；第 2 辆 MB ($750) > MC ($350)，净增 +$400（累计总净收益 $1,000）；第 3 辆 MB ($600) > MC ($450)，净增 +$150（累计总净收益 $600 + $400 + $150 = $1,150）；第 4 辆 MB ($480) < MC ($550)，若运营将净亏 $70，使总净收益降至 $1,080；第 5 辆净亏 $380，总净收益降至 $700。因此最优数量为 3 辆，最大每日总净收益为 $1,150，故 C 正确。A 误把“边际净收益最大”当成“总净收益最大”；D 误以为只要累计总收益（$2,730）大于累计总成本（$1,650）就该继续扩张。"
    },
    {
      "term": "Sunk cost irrelevance",
      "translation": "沉没成本与前瞻性边际决策",
      "skill": "1.C",
      "rule": "Past unrecoverable expenditures are sunk costs and must be ignored; a rational agent undertakes an action only if its future marginal benefit exceeds its future marginal cost（过去不可收回的支出属于沉没成本，理性决策应彻底忽略，仅比较未来的新增收益与新增成本）。",
      "stem": "Last month, Marcus paid a nonrefundable $35 registration fee for an outdoor charity road race. On race morning, freezing rain makes running unpleasant: Marcus values the experience of running in the rain at $15, and driving to the race venue will cost him $20 in gas and parking. If Marcus acts rationally, what should he do?",
      "clue": "nonrefundable $35 registration fee",
      "coach": "审题抓手：看到 nonrefundable $35 registration fee（不可退还的 $35 报名费），立刻贴上标签：Sunk Cost（沉没成本）！无论他今天去不去跑步，这 $35 都拿不回来了。只比较今天出门参赛的【未来新增收益 MB（$15）】与【未来可避免的新增支出 MC（$20）】即可得出理性选择。",
      "options": [
        "Stay home, because the $35 fee is a sunk cost and the $15 marginal benefit of running is less than the $20 marginal cost",
        "Run the race, because his total investment of $55 exceeds the $15 benefit only if he forfeits the registration fee",
        "Run the race, because staying home results in a guaranteed net loss of $35 whereas running recovers $15 of that fee",
        "Run the race, because the $35 registration fee exceeds the $20 additional cost of gas and parking",
        "Stay home only if the organizers agree to refund at least $5 of his registration fee"
      ],
      "correct": 0,
      "explanation": "上个月支付且不可退还的 $35 报名费属于沉没成本（Sunk cost）：若待在家里，最终结果是 −$35；若冒雨去参赛，获得 $15 效用但需额外付出 $20 油费与停车费（当前行动 MB = $15 < MC = $20，额外再亏 $5，最终结果变成 −$40，比待在家里更差！）。因此理性决策必须忽略不可收回的 $35 沉没成本，仅因当前参赛的边际收益（$15）小于边际成本（$20）而选择留在家中，故 A 正确。B、C、D 均陷入了试图“挽回沉没成本”的沉没成本谬误（Sunk cost fallacy）；E 错误，即便一分钱不退也应留在家中。"
    }
  ],
  "micro:1.6": [
    {
      "term": "Utility-maximization bundle",
      "translation": "每美元边际效用表求最优消费束",
      "skill": "2.C",
      "table": {
        "columns": [
          "Quantity (units)",
          "Marginal Utility of Tacos (utils)",
          "Marginal Utility of Smoothies (utils)"
        ],
        "rows": [
          [
            "1",
            "28",
            "48"
          ],
          [
            "2",
            "24",
            "40"
          ],
          [
            "3",
            "20",
            "32"
          ],
          [
            "4",
            "16",
            "24"
          ],
          [
            "5",
            "12",
            "16"
          ]
        ]
      },
      "rule": "A budget-constrained consumer maximizes total utility where MUx / Px = MUy / Py and total expenditure Px·Qx + Py·Qy equals available income（消费者效用最大化需同时满足两商品 MU/P 相等且总支出恰好花完预算）。",
      "stem": "Liam has a $20 lunch budget that he spends entirely on tacos priced at $2 each and smoothies priced at $4 each. Based on the marginal utility schedule in the table, which combination of tacos and smoothies maximizes Liam's total utility?",
      "clue": "$20 lunch budget",
      "coach": "审题抓手：执行“一除、二配、三验钱”！Taco 单价 $2（把左列 MU 全除以 2 得 MU/P：14, 12, 10, 8, 6），Smoothie 单价 $4（把右列 MU 全除以 4 得 MU/P：12, 10, 8, 6, 4）。找出两列 MU/P 相等的配对，再检验哪一对满足 2×Q_tacos + 4×Q_smoothies = $20 lunch budget！",
      "options": [
        "2 tacos and 4 smoothies",
        "4 tacos and 3 smoothies",
        "2 tacos and 1 smoothie",
        "3 tacos and 2 smoothies",
        "5 tacos and 2.5 smoothies"
      ],
      "correct": 1,
      "explanation": "第一步计算每美元边际效用（MU / P）：Tacos（$2/个）第 1~5 个的 MU/P 依次为 14、12、10、8、6 utils/$；Smoothies（$4/杯）第 1~5 杯的 MU/P 依次为 12、10、8、6、4 utils/$。第二步找出所有 MU_T/P_T = MU_S/P_S 的候选对并验算总支出：① (2 Tacos, 1 Smoothie)：MU/P 均为 12，花费 2×$2 + 1×$4 = $8 < $20（预算未花完）；② (3 Tacos, 2 Smoothies)：MU/P 均为 10，花费 3×$2 + 2×$4 = $14 < $20（未花完）；③ (4 Tacos, 3 Smoothies)：MU/P 均为 8，花费 4×$2 + 3×$4 = $8 + $12 = $20（恰好花完 $20 预算！总效用达到 88 + 120 = 208 utils 最大值），故 B 正确。A 虽然花完 $20，但第 2 个 Taco 的 MU/P (12) > 第 4 杯 Smoothie 的 MU/P (6)，总效用仅为 196 utils < 208 utils。"
    },
    {
      "term": "Equimarginal reallocation",
      "translation": "不等边际下的消费调整方向",
      "skill": "3.B",
      "rule": "Whenever MUx / Px exceeds MUy / Py while exhausting the budget, the consumer increases total utility by buying more of Good X and less of Good Y（当花完预算但 MUx/Px > MUy/Py 时，应多买性价比更高的 X、少买性价比更低的 Y）。",
      "stem": "Maya spends her entire weekly snack allowance on bags of pretzels priced at $2 each and fruit cups priced at $3 each. At her current consumption bundle, the marginal utility of the last bag of pretzels is 18 utils and the marginal utility of the last fruit cup is 18 utils. Assuming diminishing marginal utility, how should Maya adjust her purchases to maximize total utility?",
      "clue": "weekly snack allowance",
      "coach": "审题抓手：小心出题人设下的“MU 相等”陷阱！虽然最后一袋椒盐卷饼和最后一盒水果杯的边际效用都是 18 utils，但它们的价格不同（$2 vs $3）！分别算出两者的每美元边际效用（MU / P），在花光 weekly snack allowance 的前提下，把钱从低性价比商品挪向高性价比商品。",
      "options": [
        "Maintain her current bundle, because the marginal utility of both goods is already equal at 18 utils",
        "Buy more fruit cups and fewer bags of pretzels",
        "Buy more bags of pretzels and more fruit cups without changing her budget",
        "Buy more bags of pretzels and fewer fruit cups",
        "Buy fewer bags of pretzels and fewer fruit cups"
      ],
      "correct": 3,
      "explanation": "不能直接比较原始边际效用（18 utils = 18 utils），必须计算每美元边际效用（MU / P）：椒盐卷饼的 MU_P / P_P = 18 / $2 = 9 utils/$；水果杯的 MU_F / P_F = 18 / $3 = 6 utils/$。因为 9 utils/$ > 6 utils/$，说明花在椒盐卷饼上的最后 1 美元带来的满足感高于水果杯；由于预算已全部花完（Entire allowance spent），Maya 应少买水果杯、把省下的钱多买椒盐卷饼（随着卷饼消费增加 MU_P 递减，水果杯减少 MU_F 回升，直至两者 MU/P 相等），故 D 正确。A 掉入未除以价格的典型陷阱；B 调整方向相反；C 超出预算约束；E 未花完预算，会降低总效用。"
    },
    {
      "term": "Diminishing marginal utility and total utility",
      "translation": "边际效用递减与总效用关系",
      "skill": "1.B",
      "rule": "When marginal utility is decreasing with additional consumption but remains positive (MU > 0), total utility continues to increase at a decreasing rate（当边际效用随消费量增加而递减但仍大于零时，总效用持续上升，但上升速率递减）。",
      "stem": "As a consumer eats successive slices of pizza during a meal, her marginal utility from each additional slice decreases from 25 utils to 18 utils, 10 utils, and 4 utils. Over this range of consumption, her total utility is:",
      "clue": "successive slices of pizza",
      "coach": "审题抓手：观察消费者吃 successive slices of pizza 时的边际效用数值：25 → 18 → 10 → 4。注意两点：① 这些数字全都是正数（MU > 0），把它们累加起来看总效用 TU（25 → 43 → 53 → 57）是在变大还是变小？② 每次变大的幅度（斜率）是在加快还是放慢？",
      "options": [
        "Decreasing at an increasing rate",
        "Decreasing at a decreasing rate",
        "Remaining constant because marginal utility is falling",
        "Increasing at an increasing rate",
        "Increasing at a decreasing rate"
      ],
      "correct": 4,
      "explanation": "总效用（Total Utility, TU）等于各单位边际效用（MU）的累加和：吃第 1~4 片披萨的累计总效用依次为 25 → 43（+18）→ 53（+10）→ 57（+4）utils。因为每一片的边际效用仍严格大于零（MU > 0），总效用一直在增加（Increasing）；又因为每次新增的边际效用越来越小（25 > 18 > 10 > 4，边际效用递减），总效用增长的步伐越来越慢，即“以递减的速率增加（Increasing at a decreasing rate）”，故 E 正确。只有当 MU 变为负数（MU < 0）时，总效用才会下降（排除 A、B）。"
    }
  ],
  "micro:2.1": [
    {
      "term": "Income and substitution effects",
      "translation": "收入效应与替代效应解释需求法则",
      "skill": "1.B",
      "rule": "For a normal good, a decrease in its own price increases quantity demanded along the demand curve because both the substitution effect and the income effect (higher real purchasing power) encourage greater consumption（对正常品而言，自身降价使相对价格变低且实际购买力上升，替代效应与收入效应同向推动需求量沿曲线增加）。",
      "stem": "Assume fresh strawberries are a normal good. Which of the following best explains why a decrease in the market price of fresh strawberries leads to an increase in the quantity of fresh strawberries demanded?",
      "clue": "fresh strawberries are a normal good",
      "coach": "审题抓手：已知 fresh strawberries are a normal good（新鲜草莓是正常品），问草莓自身降价为何使需求量（quantity demanded）增加。回想需求曲线向下倾斜的微观机制：降价既让草莓相对蓝莓等替代水果更划算（替代效应），又让消费者兜里的钱实际购买力增强（收入效应），同时注意排除“边际效用递增”或“需求曲线右移”等错误表述！",
      "options": [
        "Consumers' real purchasing power rises and strawberries become relatively cheaper than substitute fruits, moving buyers down along the demand curve",
        "The entire demand curve for fresh strawberries shifts to the right when strawberries become less expensive",
        "The marginal utility of each additional carton of strawberries increases as a household consumes more cartons",
        "Consumers reduce their purchases of complementary goods such as whipped cream when strawberry prices fall",
        "Lower strawberry prices decrease consumers' marginal utility per dollar spent on strawberries"
      ],
      "correct": 0,
      "explanation": "当正常品（Normal good）自身价格下降时：① 收入效应（Income effect）使消费者名义收入的实际购买力（Real purchasing power）提高，购买更多草莓；② 替代效应（Substitution effect）使草莓相对于其他替代水果更便宜，吸引消费者用草莓替代其他水果。两者同向作用使消费者沿着原有需求曲线向右下方移动，增加需求量（Quantity demanded），故 A 正确。B 混淆了自身降价引起的“沿线移动”与“需求曲线平移”；C 违背边际效用递减法则；D 方向相反（草莓降价会增加对奶油等互补品的需求）；E 方向相反（价格 P 下降会使 MU/P 上升而非下降）。"
    },
    {
      "term": "Non-price determinants of demand",
      "translation": "需求曲线右移的非价格因素",
      "skill": "3.A",
      "rule": "An increase in the price of a substitute good shifts the demand curve for the target good to the right, whereas own-price changes and supply-side cost changes do not shift demand（替代品涨价会使目标商品需求曲线右移，而自身价格变动和生产成本变动不会移动需求曲线）。",
      "stem": "Assume wireless earbuds are a normal good. Which of the following events will cause the market demand curve for wireless earbuds to shift to the right?",
      "clue": "wireless earbuds are a normal good",
      "coach": "审题抓手：题目已知 wireless earbuds are a normal good，要求选出令【整条需求曲线向右平移（demand curve shift to the right）】的事件。逐项过筛：先踢掉“自身降价”（只沿线移点）和“生产成本/技术变化”（移供给线 S），再仔细核对收入、替代品与互补品的方向！",
      "options": [
        "A 20 percent holiday price discount on wireless earbuds",
        "An increase in the price of smartphones, a complement to wireless earbuds",
        "A recession that reduces average household disposable income",
        "An increase in the price of wired headphones, a substitute for wireless earbuds",
        "A robotics innovation that lowers the cost of manufacturing wireless earbuds"
      ],
      "correct": 3,
      "explanation": "有线耳机与无线耳机互为替代品（Substitutes）：当有线耳机涨价时，部分消费者放弃有线耳机转买无线耳机，导致在任意既定价格下无线耳机的购买量均上升，整条需求曲线向右移动（Increase in demand），故 D 正确。A（无线耳机自身打折降价）只引起沿现有需求曲线向右下方点移动（需求量 Qd 增加），需求曲线不平移；B（互补品智能手机涨价）会使无线耳机需求曲线左移；C（收入下降，且无线耳机为正常品）会使需求曲线左移；E（制造技术进步降低成本）使供给曲线（Supply curve）右移，需求曲线不动。"
    },
    {
      "term": "Horizontal summation of market demand",
      "translation": "个人需求水平加总求市场需求",
      "skill": "2.C",
      "table": {
        "columns": [
          "Price ($ per ticket)",
          "Noah's Qd",
          "Chloe's Qd",
          "Ethan's Qd"
        ],
        "rows": [
          [
            "$12",
            "1",
            "0",
            "2"
          ],
          [
            "$10",
            "2",
            "1",
            "3"
          ],
          [
            "$8",
            "4",
            "3",
            "5"
          ],
          [
            "$6",
            "6",
            "5",
            "8"
          ]
        ]
      },
      "rule": "Market quantity demanded at each price equals the horizontal sum of all individual buyers' quantities demanded at that price（每一价格水平下的市场总需求量等于所有单个消费者在该价格下需求量的水平加总）。",
      "stem": "Noah, Chloe, and Ethan are the only three buyers in the local market for outdoor movie tickets, with individual demand schedules shown in the table. Which of the following price-and-quantity combinations lies on the market demand curve?",
      "clue": "only three buyers in the local market",
      "coach": "审题抓手：因为他们是 only three buyers in the local market，市场需求曲线通过【水平加总（Horizontal summation）】得出——即保持每一行的价格 P 不变，把 Noah、Chloe 和 Ethan 三人在该价格下的购买量 Qd 横向加起来，逐一核对五个选项的 (P, Q_market) 配对！",
      "options": [
        "Price = $12, Quantity = 6 tickets",
        "Price = $8, Quantity = 12 tickets",
        "Price = $24, Quantity = 12 tickets",
        "Price = $10, Quantity = 8 tickets",
        "Price = $6, Quantity = 15 tickets"
      ],
      "correct": 1,
      "explanation": "将每一价格水平下三位买家的个人需求量水平相加（Horizontal summation）：① P = $12 时，Qd_market = 1 + 0 + 2 = 3 张（排除 A）；② P = $10 时，Qd_market = 2 + 1 + 3 = 6 张（排除 D）；③ P = $8 时，Qd_market = 4 + 3 + 5 = 12 张，与选项 B 完全吻合，故 B 正确；④ P = $6 时，Qd_market = 6 + 5 + 8 = 19 张（排除 E）。C（P = $24, Q = 12）犯了把三个买家的价格 $8 纵向相加成 $24 的“垂直加总”错误。"
    }
  ],
  "micro:2.2": [
    {
      "term": "Law of supply and marginal cost",
      "translation": "供给法则与沿供给曲线移动",
      "skill": "1.B",
      "rule": "An increase in a product's own market price causes an upward movement along the supply curve (an increase in quantity supplied) because higher prices compensate firms for rising short-run marginal costs（产品自身价格上升可弥补递增的短期边际成本并提供利润激励，使厂商沿现有供给曲线增加供给量）。",
      "stem": "According to the law of supply, an increase in the market price of copper, ceteris paribus, causes copper mining firms to:",
      "clue": "market price of copper",
      "coach": "审题抓手：变化的原因是商品自身价格（market price of copper）上升，且明确带有 ceteris paribus（其他条件不变，即矿工工资、采矿技术等均未改变）。这应该引起“整条供给曲线右移（increase supply）”还是“沿现有供给曲线增加供给量（increase quantity supplied）”？",
      "options": [
        "Shift the market supply curve for copper to the right",
        "Shift the market supply curve for copper to the left",
        "Increase the quantity of copper supplied by moving up along the existing supply curve",
        "Experience lower marginal costs of extracting each additional ton of copper ore",
        "Decrease the quantity of copper supplied because buyers will purchase less copper"
      ],
      "correct": 2,
      "explanation": "根据供给法则（Law of supply），在其他非价格因素不变（Ceteris paribus）的前提下，铜自身市场价格上涨能够覆盖开采更深矿层所带来的递增边际成本（Rising marginal cost）并提高边际盈利空间，从而激励矿企沿着原有供给曲线向右上方移动，增加铜的供给量（Increase the quantity of copper supplied），故 C 正确。A、B 混淆了自身变价引起的“供给量变动（ΔQs）”与外生因素引起的“供给曲线平移（ΔS）”；D 错误，扩产时短期边际成本通常上升而非下降；E 违背供给法则。"
    },
    {
      "term": "Determinants of supply shift",
      "translation": "要素价格推动供给曲线左移",
      "skill": "3.A",
      "rule": "An increase in the price of a productive input raises marginal production costs at every output level and shifts the short-run market supply curve to the left（生产要素涨价会推高各产量水平下的边际成本，导致短期市场供给曲线整条向左移动）。",
      "stem": "Which of the following events will cause a leftward shift of the short-run market supply curve for commercial bakery bread?",
      "clue": "commercial bakery bread",
      "coach": "审题抓手：目标是让 commercial bakery bread 的短期【供给曲线整条向左移动（leftward shift of supply = 供给减少）】。先排除消费者偏好（移 D 线）和面包自身降价（沿 S 线点移），再在剩余的生产端因素里挑出“让烤面包成本变贵”的那一项！",
      "options": [
        "A nationwide dietary trend away from carbohydrate consumption",
        "A decrease in the retail market price of commercial bakery bread",
        "A per-unit production subsidy granted by the government to commercial bakeries",
        "Adoption of high-efficiency dough mixers that raise bakery worker productivity",
        "A sharp increase in the price of wheat flour, a primary ingredient in bread"
      ],
      "correct": 4,
      "explanation": "小麦面粉是烘焙面包的核心原材料投入品（Primary input）。面粉价格大幅上涨会直接推高面包房每生产一条面包的边际成本（MC ↑），导致在任意既定面包售价下厂商愿意供应的数量减少，整条短期供给曲线向左移动（Decrease in supply），故 E 正确。A（低碳水饮食风潮）减少消费者需求，使需求曲线左移；B（面包自身零售价下降）只使供给量沿现有供给曲线向下减少，不移动供给曲线；C（从量生产补贴）和 D（高效和面机提升生产率）都会降低成本，使供给曲线向右移动。"
    },
    {
      "term": "Producer expectations and current supply",
      "translation": "卖方涨价预期对当期供给的影响",
      "skill": "3.B",
      "rule": "When sellers of a storable good expect its market price to rise significantly in the near future, they withhold inventory today, shifting the current market supply curve to the left（当可储存商品的生产商预期未来价格大涨时，当期会囤货惜售，使当期市场供给曲线向左移动）。",
      "stem": "Soybean farmers have just harvested their crop and own grain silos capable of storing soybeans for several months. If farmers suddenly expect the market price of soybeans to surge by 30 percent next month, how will the current market supply of soybeans be affected today?",
      "clue": "storing soybeans for several months",
      "coach": "审题抓手：注意大豆可储存数月（storing soybeans for several months），且豆农预计下个月大豆价格将暴涨 30%。站在理性豆农角度想：既然下个月卖能多赚 30%，今天在任意当前价格下他们是愿意多拿出来卖，还是把大豆锁进粮仓留到下个月卖？这对【今天（today）】的供给曲线意味着左移还是右移？",
      "options": [
        "Current market supply of soybeans will decrease, shifting today's supply curve to the left",
        "Current market supply of soybeans will increase, shifting today's supply curve to the right",
        "Today's supply curve will not shift; only today's demand curve will shift to the left",
        "Farmers will move down along today's existing supply curve to a lower quantity supplied",
        "Current market supply will become perfectly price elastic today"
      ],
      "correct": 0,
      "explanation": "对于可储存商品（Storable good），卖方的未来价格预期（Producer expectations）是当期供给的重要非价格决定因素：当豆农预期下个月大豆价格暴涨 30% 时，今天立刻出售的机会成本（放弃下个月的高售价）大幅上升，豆农会将刚收割的大豆存入粮仓惜售，在今天的任何既定价格下投放市场的数量都会减少，导致今天当期的市场供给曲线整条向左移动（Current supply decreases），故 A 正确。B 把当期供给与未来投放混淆了；C 忽略了卖方预期对供给曲线的直接移动作用；D 错误，预期改变属于非当期价格因素，引起整条曲线平移而非沿线移动。"
    }
  ],
  "micro:2.3": [
    {
      "term": "Midpoint PED calculation",
      "translation": "中点公式计算需求价格弹性",
      "skill": "2.C",
      "rule": "Using the midpoint method, |Ed| equals |(Q2 − Q1) / ((Q1 + Q2)/2)| divided by |(P2 − P1) / ((P1 + P2)/2)|（中点法下，|Ed| = 数量变化除以数量均值，再除以价格变化除以价格均值）。",
      "stem": "When a botanical garden increases its ticket price from $8 to $12, daily visitor attendance falls from 130 visitors to 70 visitors. Using the midpoint method, what is the absolute value of the price elasticity of demand for tickets over this price range?",
      "clue": "botanical garden increases its ticket price",
      "coach": "审题抓手：题目点名要求 Using the midpoint method（中点法）求 |Ed|！分两步稳稳算：① 数量均值 = (130 + 70)/2 = 100，|%ΔQd| = |70 − 130| / 100 = 60%；② 价格均值 = ($8 + $12)/2 = $10，|%ΔP| = |12 − 8| / 10 = 40%。牢记“数量百分比在分子 ÷ 价格百分比在分母”，最后用 TR1 vs TR2 验算方向！",
      "options": [
        "0.67",
        "1.50",
        "0.92",
        "2.50",
        "15.00"
      ],
      "correct": 1,
      "explanation": "套用中点公式（Midpoint formula）：① 平均数量 = (130 + 70) / 2 = 100，需求量变动百分比 |%ΔQd| = |70 − 130| / 100 = 60 / 100 = 60%；② 平均价格 = ($8 + $12) / 2 = $10，价格变动百分比 |%ΔP| = |$12 − $8| / $10 = 4 / 10 = 40%。因此 |Ed| = 60% / 40% = 1.50（> 1，富有弹性；总收益从 $8×130 = $1,040 降至 $12×70 = $840，验证无误），故 B 正确。A（40% / 60% = 0.67）犯了分子分母颠倒的错误；C（(60/130) ÷ (4/8) ≈ 0.92）未用中点均值而误用了起点法；E（60 / 4 = 15）把 ΔQ/ΔP 斜率倒数当成了弹性。"
    },
    {
      "term": "Total revenue test with supply shock",
      "translation": "供给冲击结合总收益检验判弹性",
      "skill": "3.B",
      "rule": "When a decrease in supply raises equilibrium price and total revenue earned by sellers increases, market demand over that price range must be relatively price inelastic (|Ed| < 1)（当供给减少推高均衡价格且卖方总收益上升时，说明价格与总收益同向变动，该区间市场需求必定缺乏价格弹性）。",
      "stem": "Suppose an unexpected late frost destroys a substantial portion of the citrus harvest, causing the equilibrium price of oranges to rise and total revenue earned by orange growers to increase. Over this observed range of prices, market demand for oranges must be:",
      "clue": "unexpected late frost destroys",
      "coach": "审题抓手：先顺着因果链理清方向：unexpected late frost destroys 柑橘收成 → 橙子供给曲线左移 → 市场均衡价格上升（P ↑）、均衡交易量下降（Q ↓）。关键结果来了：果农的总收益增加了（TR ↑）！当 P ↑ 导致 TR ↑（同向变动）时，根据总收益检验法，这属于哪种需求价格弹性？注意供给左移滑过的是【固定不动的需求曲线】，因此测出的是需求弹性而非供给弹性！",
      "options": [
        "Relatively price elastic",
        "Unit price elastic",
        "Relatively price inelastic",
        "Perfectly price elastic",
        "Characterized by unit price elastic supply"
      ],
      "correct": 2,
      "explanation": "霜冻减产使橙子供给曲线向左移动，沿着既定的市场需求曲线推高均衡价格（P ↑）并减少均衡销量（Q ↓）。题干指出果农总收益（TR = P × Q）随之上升（TR ↑）。根据总收益检验法（Total Revenue Test），当价格 P 上升带来总收益 TR 上升（P 与 TR 同向变动）时，说明销量减少的百分比小于价格上涨的百分比（|%ΔQd| < |%ΔP|），该价格区间内橙子的市场需求必定缺乏价格弹性（Relatively price inelastic, |Ed| < 1），故 C 正确。若需求富有弹性（A），涨价会使 TR 下降；若为单位弹性（B），TR 不变；若完全有弹性（D），价格无法上涨；E 误判为供给弹性（移动供给曲线测出的是所滑过的需求曲线的弹性）。"
    },
    {
      "term": "Elasticity along a linear demand curve",
      "translation": "线性需求曲线各段弹性变化规律",
      "skill": "1.D",
      "rule": "Moving down and to the right along a downward-sloping straight-line demand curve, slope stays constant while |Ed| decreases from elastic (>1) to unit elastic (=1 at the midpoint) to inelastic (<1)（沿向下倾斜的直线需求曲线向右下移动时，斜率不变，但弹性依次从富有弹性降为单位弹性，再降为缺乏弹性）。",
      "stem": "As a consumer moves downward and to the right from the vertical price intercept toward the horizontal quantity intercept along a downward-sloping linear demand curve, how does the price elasticity of demand change?",
      "clue": "vertical price intercept",
      "coach": "审题抓手：题目问沿着一条【向下倾斜的直线需求曲线（downward-sloping linear demand curve）】从左上方纵轴价格截距（vertical price intercept）一直走到右下方横轴数量截距，|Ed| 如何变化？千万别掉进“直线斜率不变所以弹性也不变”的大坑！代入 |Ed| = |(ΔQ/ΔP) × (P/Q)| 看看 P/Q 从极大变到 1 再变到接近 0 的顺序！",
      "options": [
        "It remains constant at all points because the slope of a linear demand curve is constant.",
        "It is inelastic in the upper-left segment, unit elastic at the midpoint, and elastic in the lower-right segment.",
        "It increases continuously from zero at the top to infinity at the bottom.",
        "It is elastic in the upper-left segment, unit elastic at the midpoint, and inelastic in the lower-right segment.",
        "It equals 1.0 at every point along the curve, keeping total revenue constant."
      ],
      "correct": 3,
      "explanation": "线性需求曲线的斜率（ΔP/ΔQ）处处恒定，但需求价格弹性 |Ed| = |ΔQ/ΔP| × (P/Q) 还取决于坐标比值 P/Q：在左上段（高价格 P、小数量 Q），价格基数大而数量基数小，微小降价百分比就能引发巨大数量增长百分比，故 |Ed| > 1（富有弹性 Elastic）；到达几何中点（Midpoint）时，|%ΔQd| = |%ΔP|，|Ed| = 1（单位弹性 Unit elastic，此时总收益最大）；继续向右下段（低价格 P、大数量 Q）移动，P/Q 越来越小，|Ed| < 1（缺乏弹性 Inelastic），直至横轴截距 P = 0 处 |Ed| = 0，故 D 正确。A 混淆了斜率与弹性；B、C 把顺序彻底颠倒；E 描述的是直角双曲线而非直线需求曲线。"
    }
  ],
  "micro:2.4": [
    {
      "term": "Midpoint PES calculation",
      "translation": "中点公式计算供给价格弹性",
      "skill": "2.C",
      "rule": "Price elasticity of supply equals percentage change in quantity supplied divided by percentage change in price; when 0 < Es < 1, supply is relatively price inelastic（供给价格弹性 Es = %ΔQs / %ΔP；当 0 < Es < 1 时，供给缺乏价格弹性）。",
      "stem": "When the market price of artisan cheese increases from $18 to $22 per wheel, local dairies increase the quantity supplied from 95 wheels to 105 wheels per week. Using the midpoint method, what is the price elasticity of supply, and how is supply classified over this range?",
      "clue": "artisan cheese increases",
      "coach": "审题抓手：题目给出 artisan cheese increases 从 $18 到 $22，供给量从 95 增至 105，要求用中点法（midpoint method）算 Es 并分类。先算数量百分比：%ΔQs = (105 − 95) / 100 = 10%；再算价格百分比：%ΔP = (22 − 18) / 20 = 20%。用 %ΔQs ÷ %ΔP 看看结果是大于 1 还是小于 1！",
      "options": [
        "0.50; relatively price inelastic",
        "2.00; relatively price elastic",
        "0.50; relatively price elastic",
        "1.00; unit price elastic",
        "2.50; perfectly price elastic"
      ],
      "correct": 0,
      "explanation": "套用中点公式计算：① 平均供给量 = (95 + 105) / 2 = 100，供给量变动百分比 %ΔQs = (105 − 95) / 100 = 10 / 100 = 10%；② 平均价格 = ($18 + $22) / 2 = $20，价格变动百分比 %ΔP = ($22 − $18) / $20 = 4 / 20 = 20%。因此供给价格弹性 Es = %ΔQs / %ΔP = 10% / 20% = 0.50。因为 0 < 0.50 < 1，供给量的响应幅度小于价格变动幅度，属于缺乏价格弹性（Relatively price inelastic），故 A 正确。B（20% / 10% = 2.00）把分子分母除反了；C 对 0.50 的弹性分类错误。"
    },
    {
      "term": "Determinants of supply elasticity",
      "translation": "影响供给价格弹性的四大因素",
      "skill": "1.B",
      "rule": "Supply is most price elastic over longer time horizons for durable, easily stored goods produced in industries with spare capacity and readily available inputs（时间周期越长、产品越耐储存、工厂闲置产能越充足且通用原料越易获取，供给价格弹性越大）。",
      "stem": "In which of the following situations would the price elasticity of supply for the product most likely be greatest?",
      "clue": "most likely be greatest",
      "coach": "审题抓手：找出供给价格弹性最大（most likely be greatest，即厂商最容易随价格上涨大幅迅速扩产）的情形。用四把标尺逐项打分：① 调整时间是当天/一周还是两年？② 产品是易腐生鲜/固定古董还是耐储存工业品？③ 产能是 100% 满载还是有闲置产能与充足原料？",
      "options": [
        "Freshly caught wild salmon sold at a harbor fish auction late on a Friday afternoon",
        "Reserved seating tickets for this weekend's championship football game in a fixed-capacity stadium",
        "Original oil paintings created by a deceased nineteenth-century impressionist artist",
        "Custom aerospace turbines over a two-week period when factories are operating at full capacity",
        "Standard plastic storage bins over a two-year period in an industry with spare factory capacity and abundant inputs"
      ],
      "correct": 4,
      "explanation": "供给价格弹性（PES）取决于厂商随价格调整产量的难易程度：标准塑料收纳箱耐储存、生产所用通用原料充裕、行业存在闲置工厂产能（Spare capacity），且观察期长达两年（Long-run horizon，足以新建生产线和扩招工人），因此 Es 最大（最富有弹性），故 E 正确。A（周五下午刚捕上岸的鲜野生三文鱼，易腐且当天捕捞量已定）、B（本周末固定容量球场门票）和 C（已故画家真迹）的供给几乎完全无弹性（Es ≈ 0）；D（满负荷运转下短短两周内的定制航空涡轮）受产能与时间严格限制，供给非常缺乏弹性。"
    },
    {
      "term": "Perfectly inelastic supply equilibrium effect",
      "translation": "完全无弹性供给下的需求变动效应",
      "skill": "2.A",
      "rule": "When market supply is perfectly price inelastic (Es = 0, a vertical supply curve), an increase in market demand raises equilibrium price while leaving equilibrium quantity completely unchanged（当供给完全无弹性即垂直供给线时，需求增加只会推高均衡价格，均衡数量完全不变）。",
      "stem": "The supply of beachfront land parcels on a small island is perfectly price inelastic. If a surge in tourism causes the market demand for beachfront land parcels on the island to increase, how will the equilibrium price and equilibrium quantity of parcels change?",
      "clue": "perfectly price inelastic",
      "coach": "审题抓手：抓住题干核心条件：海岛海滨地块的供给是 perfectly price inelastic（Es = 0，在脑海中立刻画出一条【垂直的供给线 S】！）。现在需求增加（向下倾斜的需求曲线 D 向右上方平移），观察新交点相对于旧交点：纵坐标 P 和横坐标 Q 分别怎么变？",
      "options": [
        "Equilibrium price will remain unchanged, and equilibrium quantity will increase.",
        "Equilibrium price will increase, and equilibrium quantity will increase.",
        "Equilibrium price will increase, and equilibrium quantity will remain unchanged.",
        "Equilibrium price will decrease, and equilibrium quantity will remain unchanged.",
        "Both equilibrium price and equilibrium quantity will become indeterminate."
      ],
      "correct": 2,
      "explanation": "完全无弹性供给（Perfectly price inelastic supply, Es = 0）在供求图上表现为一条垂直于横轴的直线（固定在岛上海滨地块总数量 Q0 处）。当旅游热潮推动市场需求增加（需求曲线 D 向右上方移动）时，新的供求交点沿着这条垂直供给线正上方移动：均衡价格大幅上升（Equilibrium price increases），而均衡交易数量保持在固定地块总量 Q0 处完全不变（Equilibrium quantity remains unchanged），故 C 正确。A 对应的是完全有弹性（水平）供给曲线的情形；B 对应普通向右上方倾斜的供给曲线。"
    }
  ],
  "micro:2.5": [
    {
      "term": "Cross-price elasticity sign and complements",
      "translation": "交叉价格弹性计算与互补品判定",
      "skill": "2.C",
      "rule": "Cross-price elasticity of demand Exy equals %ΔQd_X / %ΔP_Y (keeping the algebraic sign); a negative value (Exy < 0) proves that the two goods are complements（交叉价格弹性保留正负号：Exy < 0 表明一种商品涨价使另一种商品需求减少，二者互为互补品）。",
      "stem": "Ceteris paribus, when the price of espresso machines increases by 10 percent, the quantity demanded of whole-bean coffee decreases by 15 percent. What is the cross-price elasticity of demand for whole-bean coffee with respect to espresso machines, and how are the two goods related?",
      "clue": "whole-bean coffee decreases",
      "coach": "审题抓手：题目涉及两个相关商品——咖啡机涨价（+10%），导致 whole-bean coffee decreases（−15%）。列式计算交叉价格弹性 XED = (%ΔQd_咖啡豆) / (%ΔP_咖啡机)，【千万保留负号】！同时警惕不要把负的 XED 误选成“劣等品（inferior goods）”（劣等品归收入弹性管！）。",
      "options": [
        "+1.50; the two goods are substitutes",
        "−1.50; the two goods are complements",
        "−1.50; both goods are inferior goods",
        "−0.67; the two goods are complements",
        "+0.67; the two goods are substitutes"
      ],
      "correct": 1,
      "explanation": "套用需求交叉价格弹性公式（保留正负号）：E_XY = (%ΔQd_coffee) / (%ΔP_machines) = (−15%) / (+10%) = −1.50。因为交叉价格弹性严格小于零（−1.50 < 0），说明咖啡机涨价会导致消费者在既定咖啡豆价格下减少购买咖啡豆，两种商品搭配使用，互为互补品（Complements），故 B 正确。A 丢掉了关键的负号从而误判为替代品；C 算对了 −1.50 却混淆了交叉价格弹性（判断替代/互补）与收入弹性（判断正常/劣等）；D、E 把分子分母颠倒成了 10% / 15% = 0.67。"
    },
    {
      "term": "Income elasticity classification",
      "translation": "需求收入弹性区分劣等品与正常奢侈品",
      "skill": "2.C",
      "rule": "Income elasticity Ey = %ΔQd / %ΔIncome classifies goods into inferior goods (Ey < 0), normal necessities (0 < Ey < 1), and normal luxuries (Ey > 1)（收入弹性 Ey < 0 为劣等品，0 < Ey < 1 为正常必需品，Ey > 1 为正常奢侈品）。",
      "stem": "Following an 8 percent increase in average household income, the quantity demanded of instant ramen falls by 4 percent while the quantity demanded of boutique resort stays increases by 20 percent, ceteris paribus. Based on income elasticity of demand, how are these two goods classified?",
      "clue": "boutique resort stays",
      "coach": "审题抓手：分母统一是家庭收入增长 +8%！分别带符号计算两种商品的收入弹性 Ey = %ΔQd / (+8%)：① 速食拉面为 −4% / +8% = −0.5；② boutique resort stays 为 +20% / +8% = +2.5。对照实数轴三档标准（<0 劣等品，0~1 正常必需品，>1 正常奢侈品）锁定答案！",
      "options": [
        "Instant ramen and boutique resort stays are complements with cross-price elasticity −0.5.",
        "Instant ramen is a normal necessity (Ey = −0.5), and boutique resort stays are an inferior good (Ey = +2.5).",
        "Both goods are normal goods, because the absolute value of each elasticity coefficient is positive.",
        "Instant ramen is an inferior good (Ey = −0.5), and boutique resort stays are a normal luxury good (Ey = +2.5).",
        "Instant ramen is price inelastic, and boutique resort stays are unit elastic."
      ],
      "correct": 3,
      "explanation": "分别计算两种商品的需求收入弹性（Ey = %ΔQd / %ΔIncome）：① 速食拉面：Ey = (−4%) / (+8%) = −0.5 < 0，收入上升导致需求量减少，属于劣等品（Inferior good）；② 精品度假酒店：Ey = (+20%) / (+8%) = +2.5 > 1，收入上升导致需求量同向且更大幅度增加（收入富有弹性），属于正常奢侈品（Normal luxury good），故 D 正确。A 误把收入变动当成了交叉价格弹性；B 把正负符号含义说反了；C 错误地对收入弹性取了绝对值；E 混淆了收入弹性与自身需求价格弹性。"
    },
    {
      "term": "Forecasting quantity with XED and YED",
      "translation": "利用弹性系数表预测新需求量",
      "skill": "3.C",
      "table": {
        "columns": [
          "Elasticity Measure for City Rail Passes",
          "Estimated Coefficient"
        ],
        "rows": [
          [
            "Income elasticity of demand (YED)",
            "−0.40"
          ],
          [
            "Cross-price elasticity with respect to ride-share fares (XED)",
            "+0.80"
          ]
        ]
      },
      "rule": "When income is held constant, the percentage change in quantity demanded of Good X caused by a price change in Good Y equals XED × (%ΔP_Y)（当收入不变时，相关品 Y 价格变动引起 X 需求量的变动百分比 = XED × %ΔP_Y）。",
      "stem": "Currently, commuters purchase 50,000 city rail passes per month at a fixed pass price. Based on the elasticity estimates in the table, if average commuter income remains constant while ride-share fares increase by 15 percent, how many city rail passes will commuters demand per month?",
      "clue": "50,000 city rail passes",
      "coach": "审题抓手：注意题干明确说 average commuter income remains constant（收入变化 %ΔI = 0，因此表里第一行的 YED = −0.40 是干扰信息，本问用不上！）。只用第二行网约车车费的交叉价格弹性 XED = +0.80 乘以车费涨幅 +15%，算出需求量变动百分比，再作用在初始 50,000 city rail passes 上！",
      "options": [
        "56,000 passes",
        "44,000 passes",
        "53,000 passes",
        "47,000 passes",
        "57,500 passes"
      ],
      "correct": 0,
      "explanation": "由于通勤者平均收入保持不变（%ΔIncome = 0），收入弹性项不产生影响。网约车车费与城市轨道交通月票的交叉价格弹性 XED = +0.80（正号说明二者互为替代品）。当网约车车费上涨 +15% 时，月票需求量的变动百分比 %ΔQd = XED × (%ΔP_rideshare) = (+0.80) × (+15%) = +12%。因此新的月需求量 = 50,000 × (1 + 0.12) = 56,000 张，故 A 正确。B（44,000，−12%）把正号算成了负号；C（+6%）和 D（−6%，误用 −0.40 × 15%）误将收入弹性系数代入了车费变动；E（+15%）漏乘了弹性系数 0.80。"
    }
  ],
  "micro:2.6": [
    {
      "term": "Total economic surplus at equilibrium",
      "translation": "均衡点总经济剩余图形计算",
      "skill": "2.C",
      "figure": "market-surplus",
      "rule": "Total economic surplus at market equilibrium equals Consumer Surplus plus Producer Surplus: 0.5 × (P_D-intercept − Pe) × Qe + 0.5 × (Pe − P_S-intercept) × Qe（市场均衡处的总经济剩余等于消费者剩余三角形与生产者剩余三角形面积之和）。",
      "stem": "The graph shows the linear demand and supply curves for a competitive market. When this market operates at its market-clearing equilibrium, what is the value of total economic surplus?",
      "clue": "market-clearing equilibrium",
      "coach": "审题抓手：先在图中读出四个核心坐标：需求线纵轴起点 $10、供给线纵轴起点 $2（注意不是 $0！），以及 market-clearing equilibrium 交点 P = $6、Q = 8。分别用 `0.5 × 底 × 高` 算出上半部分消费者剩余（CS）和下半部分生产者剩余（PS），再把两者加起来（千万别忘乘 0.5，也别误算成 P × Q 总交易额）！",
      "options": [
        "$16",
        "$24",
        "$32",
        "$48",
        "$64"
      ],
      "correct": 2,
      "explanation": "由图读取均衡坐标：需求曲线与供给曲线相交于均衡价格 Pe = $6、均衡数量 Qe = 8；需求曲线纵轴截距为 $10，供给曲线纵轴截距为 $2。① 消费者剩余 CS = 0.5 × ($10 − $6) × 8 = 0.5 × $4 × 8 = $16；② 生产者剩余 PS = 0.5 × ($6 − $2) × 8 = 0.5 × $4 × 8 = $16；③ 总经济剩余（Total economic surplus）= CS + PS = $16 + $16 = $32（也可直接算总大三角形 0.5 × ($10 − $2) × 8 = $32），故 C 正确。A（$16）只算了 CS 或 PS 其中一半；D（$6 × 8 = $48）误把买卖总交易金额（Total expenditure/revenue）当成了总剩余；E（$8 × 8 = $64）忘记乘以三角形面积系数 1/2。"
    },
    {
      "term": "Discrete willingness-to-pay consumer surplus",
      "translation": "离散支付意愿表计算消费者剩余",
      "skill": "2.C",
      "table": {
        "columns": [
          "Potential Buyer",
          "Maximum Willingness to Pay ($)"
        ],
        "rows": [
          [
            "Ava",
            "$28"
          ],
          [
            "Ben",
            "$23"
          ],
          [
            "Cole",
            "$19"
          ],
          [
            "Dia",
            "$15"
          ],
          [
            "Eli",
            "$10"
          ]
        ]
      },
      "rule": "Total consumer surplus in a discrete table equals the sum of (Willingness to Pay − Market Price) across ONLY those consumers whose willingness to pay is greater than or equal to the market price（离散表中总消费者剩余仅对支付意愿 ≥ 市场价格的实际成交买家累加 WTP − P）。",
      "stem": "The table lists the maximum price each of five potential buyers is willing to pay for one museum audio guide. If the market price of an audio guide is $16, what is the total consumer surplus generated in this market?",
      "clue": "museum audio guide",
      "coach": "审题抓手：每人都最多买 1 个 museum audio guide，市场统一定价为 $16。先做筛选：五个人里谁的最高支付意愿 ≥ $16 才会真正掏钱购买？出价低于 $16 的人根本不买（个人剩余为 $0，千万别把负差额扣掉！），把所有成交买家的（WTP − $16）相加即可。",
      "options": [
        "$15",
        "$22",
        "$48",
        "$70",
        "$23"
      ],
      "correct": 1,
      "explanation": "当市场价格为 $16 时，只有最高支付意愿（WTP）≥ $16 的消费者才会购买：① Ava（$28 ≥ $16）购买，获得个人消费者剩余 $28 − $16 = $12；② Ben（$23 ≥ $16）购买，获得 $23 − $16 = $7；③ Cole（$19 ≥ $16）购买，获得 $19 − $16 = $3；④ Dia（$15 < $16）与 Eli（$10 < $16）因市价高于其最高支付意愿而选择不购买，剩余为 $0。因此市场总消费者剩余 = $12 + $7 + $3 = $22，故 B 正确。A（$22 − $1 − $6 = $15）错误地把未购买者的负差额扣减了进去；C（3 × $16 = $48）是实际支付总金额；D（$28 + $23 + $19 = $70）是三位买家的总支付意愿（总收益）而非消费者剩余。"
    },
    {
      "term": "Allocative efficiency at competitive equilibrium",
      "translation": "竞争市场均衡的配置效率",
      "skill": "1.B",
      "rule": "In the absence of externalities and market power, a competitive equilibrium is allocatively efficient because marginal benefit equals marginal cost on the last unit traded, maximizing total economic surplus（无外部性与市场势力时，竞争均衡处最后一单位的边际收益等于边际成本，实现配置效率并最大化总经济剩余）。",
      "stem": "In the absence of externalities or government intervention, a perfectly competitive market operating at its equilibrium price and quantity is allocatively efficient because:",
      "clue": "absence of externalities",
      "coach": "审题抓手：在 absence of externalities（无外部性与政府干预）的理想完全竞争市场均衡点 (Qe, Pe) 上，为什么说它达到了【配置效率（allocatively efficient）】？回想配置效率的核心定义：社会总经济剩余（CS + PS）达到最大，且在边际单位上买方边际收益 MB 与卖方边际成本 MC 满足什么关系？（注意：CS 与 PS 未必相等，只有供求斜率绝对值碰巧相等时才相等！）",
      "options": [
        "Consumer surplus is guaranteed to equal producer surplus in dollar value",
        "Every consumer who desires the good receives it at a price of zero",
        "Firms earn maximum positive economic profit by charging a price above marginal cost",
        "Total revenue collected by sellers is maximized at the midpoint of the demand curve",
        "The marginal benefit to consumers equals the marginal cost to producers for the last unit exchanged, maximizing total economic surplus"
      ],
      "correct": 4,
      "explanation": "在无外部性、无垄断与无政策干预的完全竞争市场中，需求曲线代表消费者的边际收益（MB），供给曲线代表生产者的边际成本（MC）。在供求交点均衡产量 Qe 处，所有满足 MB ≥ MC 的互利交易全部达成，最后一单位满足 MB = MC，而所有 MC > MB 的浪费性产出均未生产，因此总经济剩余（CS + PS）达到最大值（无谓损失为 0），实现配置效率（Allocative efficiency），故 E 正确。A 错误，当需求与供给弹性不同时 CS 与 PS 并不相等，但这不影响总剩余最大化；B 违背稀缺性；C（P > MC）是垄断低效率特征；D（最大化总收益 TR）与最大化社会总经济剩余（CS + PS）是完全不同的概念。"
    }
  ],
  "micro:2.7": [
    {
      "term": "Market surplus and short-side exchange",
      "translation": "市场过剩、短边成交量与价格回调",
      "skill": "2.C",
      "table": {
        "columns": [
          "Price ($ per bushel)",
          "Quantity Demanded (bushels)",
          "Quantity Supplied (bushels)"
        ],
        "rows": [
          [
            "$14",
            "120",
            "260"
          ],
          [
            "$12",
            "160",
            "230"
          ],
          [
            "$10",
            "200",
            "200"
          ],
          [
            "$8",
            "240",
            "170"
          ],
          [
            "$6",
            "280",
            "140"
          ]
        ]
      },
      "rule": "When current market price exceeds equilibrium price, a surplus of (Qs − Qd) occurs, actual units exchanged equal min(Qd, Qs) = Qd, and competition among sellers drives price downward toward Pe（当现行市价高于均衡价时产生 Qs − Qd 的过剩，实际成交量由短边 Qd 决定，且卖方竞争推动价格回落至均衡价）。",
      "stem": "The table shows the weekly demand and supply schedules for bushels of sweet corn in an unregulated competitive market. If the market price is temporarily $12 per bushel, which of the following accurately describes the current market state, the quantity actually bought and sold at $12, and the direction of price adjustment?",
      "clue": "bushels of sweet corn",
      "coach": "审题抓手：先扫一眼表格第 3 行：P = $10 时 Qd = Qs = 200（均衡价为 $10）。现在市价暂时处在更高的 $12（第 2 行：Qd = 160, Qs = 230）。依次核对三件事：① Qs > Qd 是过剩（Surplus）还是短缺（Shortage），差值是多少？② 买家只愿买 160 蒲式耳，卖家摆出 230 蒲式耳，实际能成交多少？③ 无人管制时卖不掉存货的农户会把价格往哪调？",
      "options": [
        "A shortage of 70 bushels; 160 bushels exchanged; price will rise toward $14",
        "A surplus of 70 bushels; 160 bushels exchanged; price will fall toward $10",
        "A surplus of 70 bushels; 230 bushels exchanged; price will fall toward $10",
        "A surplus of 30 bushels; 200 bushels exchanged; price will fall toward $10",
        "A shortage of 70 bushels; 230 bushels exchanged; price will fall toward $10"
      ],
      "correct": 1,
      "explanation": "由表可知均衡价格为 $10（此时 Qd = Qs = 200）。当现行价格暂时为 $12（高于 $10）时，供给量 Qs = 230 大于需求量 Qd = 160：① 市场出现超额供给即过剩（Surplus）= 230 − 160 = 70 蒲式耳；② 根据自愿交易的短边原则（Short-side rule），实际买卖成交量等于 min(160, 230) = 160 蒲式耳（剩余 70 蒲式耳滞销）；③ 在不受管制的竞争市场中，滞销卖方会竞相降价促销，推动价格向下回落至均衡价 $10，故 B 正确。C 误以为供给量 230 全部能够成交；A、E 搞反了过剩与短缺。"
    },
    {
      "term": "Single-shift equilibrium and surplus change",
      "translation": "单一供给右移对均衡及消费者剩余的影响",
      "skill": "3.A",
      "rule": "A rightward shift of the market supply curve (holding demand constant) lowers equilibrium price, raises equilibrium quantity, and expands total consumer surplus（需求不变而供给曲线右移时，均衡价格下降、均衡数量增加，消费者剩余随之扩大）。",
      "stem": "Suppose new automated assembly technology significantly reduces the marginal cost of manufacturing residential solar panels, while consumer demand determinants remain unchanged. How will equilibrium price, equilibrium quantity, and consumer surplus in the residential solar panel market change?",
      "clue": "residential solar panels",
      "coach": "审题抓手：自动化技术降低了 residential solar panels 的边际制造成本（且需求曲线不动）→ 供给曲线整条向右下方移动（S ↑）。沿着固定不动、向右下方倾斜的需求曲线 D 滑向新交点：看看新均衡价格 P、新均衡数量 Q 怎么变，以及需求线下方、价格线上方的消费者剩余大三角形面积是变大还是变小！",
      "options": [
        "Equilibrium price increases, equilibrium quantity decreases, and consumer surplus decreases.",
        "Equilibrium price decreases, equilibrium quantity increases, and consumer surplus decreases.",
        "Equilibrium price increases, equilibrium quantity increases, and consumer surplus increases.",
        "Equilibrium price decreases, equilibrium quantity increases, and consumer surplus increases.",
        "Equilibrium price decreases, equilibrium quantity is indeterminate, and consumer surplus is unchanged."
      ],
      "correct": 3,
      "explanation": "自动化装配技术降低边际生产成本，使家用太阳能板市场供给曲线向右移动（Supply increases），而需求曲线保持不变。新的市场均衡点沿着向下倾斜的需求曲线向右下方移动，导致均衡价格下降（Pe ↓）、均衡交易数量增加（Qe ↑）。由于现有买家支付的价格更低且更多新买家进入市场成交，需求曲线下方、均衡价格线上方的消费者剩余三角形面积显著扩大（Consumer surplus increases），故 D 正确。A 对应供给左移；B 对消费者剩余变化方向判断错误；C 对应需求右移。"
    },
    {
      "term": "Simultaneous double-shift indeterminacy",
      "translation": "供求双线同时移动的不确定性推导",
      "skill": "3.B",
      "rule": "When market demand increases (shifts right: P↑, Q↑) and market supply simultaneously decreases (shifts left: P↑, Q↓) by unknown magnitudes, equilibrium price definitely increases while equilibrium quantity is indeterminate（当需求右移且供给同时左移而幅度未知时，均衡价格必然上升，均衡数量方向不确定）。",
      "stem": "In the competitive market for fresh avocados, two events occur simultaneously: a widely publicized nutrition study highlights the cardiovascular benefits of eating avocados, and a severe drought raises irrigation water costs for avocado orchards. With no information on the relative sizes of these two shocks, what can be concluded about the new equilibrium price and equilibrium quantity of avocados?",
      "clue": "irrigation water costs",
      "coach": "审题抓手：拿出“双线同移箭头叠加法”分两行写：① 营养研究利好消费者偏好 → 需求右移 D↑ ⇒ (P↑, Q↑)；② 干旱推高果园 irrigation water costs（投入成本上升）→ 供给左移 S↓ ⇒ (P↑, Q↓)。把两行的 P 和 Q 竖着相加：哪个变量两个箭头同向（必然确定），哪个变量一上一下冲突（必须选 Indeterminate）？",
      "options": [
        "Equilibrium price will increase, and equilibrium quantity will definitely increase.",
        "Equilibrium price will be indeterminate, and equilibrium quantity will definitely decrease.",
        "Equilibrium price will definitely increase, and equilibrium quantity will be indeterminate.",
        "Equilibrium price will definitely increase, and equilibrium quantity will remain unchanged.",
        "Equilibrium price will be indeterminate, and equilibrium quantity will definitely increase."
      ],
      "correct": 2,
      "explanation": "将两个同时发生的市场冲击分别拆解并叠加：① 营养研究提升消费者对牛油果的偏好 → 需求增加（D 右移），单独作用使 Pe ↑、Qe ↑；② 严重干旱推高灌溉用水要素成本 → 供给减少（S 左移），单独作用使 Pe ↑、Qe ↓。两相叠加：两股力量均推动均衡价格上涨，故均衡价格必然上升（Equilibrium price definitely increases）；而需求增加推高数量、供给减少压低数量，在未知两条曲线相对移动幅度的前提下，均衡数量的净变化方向无法确定（Equilibrium quantity is indeterminate），故 C 正确。D 把“不确定（可能增、可能减、也可能碰巧不变）”误当成了“必然不变（Remain unchanged）”；B、E 对应的是同向双移（D↓+S↓ 或 D↑+S↑）。"
    }
  ],
  "micro:2.8": [
    {
      "term": "Binding price ceiling shortage and DWL",
      "translation": "有效价格上限短缺量与无谓损失计算",
      "skill": "2.C",
      "figure": "price-ceiling-calc",
      "rule": "At a binding price ceiling Pc < Pe, shortage equals Qd(Pc) − Qs(Pc), quantity traded drops to Qs, and deadweight loss equals 0.5 × [P_D(Qs) − Pc] × (Qe − Qs)（有效价格上限下，短缺 = Qd − Qs，成交量跌至 Qs，无谓损失等于 Qs 与 Qe 之间供求围成的三角形面积）。",
      "stem": "The graph depicts a competitive market with an initial equilibrium at Pe = $8 and Qe = 40 units. If the government enforces a binding price ceiling at Pc = $5, what are the resulting market shortage and deadweight loss?",
      "clue": "binding price ceiling at Pc = $5",
      "coach": "审题抓手：沿着图中 binding price ceiling at Pc = $5 这条水平线向右读：交供给曲线于 Qs = 20，交需求曲线于 Qd = 60 → 先相减得出短缺量（Shortage）！再算无谓损失（DWL）三角形：在成交量 Q = 20 处往上看需求线高度是 $11、供给线高度是 $5（三角形底长 = $11 − $5 = $6），从 Q = 20 到原均衡 Qe = 40 的水平高为 40 − 20 = 20，别忘乘以 0.5！",
      "options": [
        "Shortage of 20 units; deadweight loss of $30",
        "Surplus of 40 units; deadweight loss of $60",
        "Shortage of 40 units; deadweight loss of $120",
        "Shortage of 40 units; deadweight loss of $60",
        "Shortage of 20 units; deadweight loss of $60"
      ],
      "correct": 3,
      "explanation": "在有效价格上限 Pc = $5（低于 Pe = $8）处：① 读取供给量 Qs = 20 单位、需求量 Qd = 60 单位，由于 Qd > Qs，市场产生短缺（Shortage）= 60 − 20 = 40 单位（实际仅成交 20 单位）；② 在 Q = 20 处，需求曲线上的边际支付意愿为 $11，供给曲线上的边际成本为 $5，交易量相比原均衡 Qe = 40 减少了 40 − 20 = 20 单位，因此无谓损失三角形面积 DWL = 0.5 × ($11 − $5) × (40 − 20) = 0.5 × $6 × 20 = $60，故 D 正确。A、E 用 Qe − Qs = 20 误算了短缺；B 混淆了短缺与过剩；C（$6 × 20 = $120）忘记乘以三角形系数 1/2。"
    },
    {
      "term": "Excise tax revenue and deadweight loss",
      "translation": "从量税政府税收与无谓损失图形计算",
      "skill": "2.C",
      "figure": "excise-tax-calc",
      "rule": "For a per-unit excise tax, per-unit tax t = Pb − Ps, total government tax revenue equals t × Qt, and deadweight loss equals 0.5 × t × (Qe − Qt)（从量税单位税额 t = Pb − Ps，政府总税收 = t × 税后销量 Qt，无谓损失 = 0.5 × t × 销量缩减量）。",
      "stem": "In the market shown in the graph, the government imposes a per-unit excise tax on sellers, shifting the supply curve from S to S_tax. After the tax is imposed, what are the total government tax revenue and the deadweight loss?",
      "clue": "shifting the supply curve from S to S_tax",
      "coach": "审题抓手：图上已经标明 shifting the supply curve from S to S_tax 后的新均衡数量 Qt = 30（原均衡 Pe = $10, Qe = 50）。顺着 Q = 30 这条竖线读出买方支付价 Pb = $13、原供给线上卖方实得价 Ps = $8：① 先算单位税额 t = Pb − Ps；② 算税收矩形面积 `t × Qt`（注意乘税后 30 而不是税前 50！）；③ 算右侧无谓损失三角形 `0.5 × t × (50 − 30)`！",
      "options": [
        "Tax revenue = $150; deadweight loss = $50",
        "Tax revenue = $150; deadweight loss = $100",
        "Tax revenue = $90; deadweight loss = $50",
        "Tax revenue = $250; deadweight loss = $50",
        "Tax revenue = $390; deadweight loss = $25"
      ],
      "correct": 0,
      "explanation": "由图读取关键数值：税前均衡为 Pe = $10、Qe = 50；征税后交易量降至 Qt = 30，买方支付价格 Pb = $13，卖方在原供给曲线 S 上对应的实得净价格 Ps = $8。① 每单位从量税额 t = Pb − Ps = $13 − $8 = $5/单位；② 政府总税收（Tax revenue）= t × Qt = $5 × 30 = $150（其中买方分担 ($13 − $10)×30 = $90，卖方分担 ($10 − $8)×30 = $60）；③ 无谓损失（Deadweight loss）= 0.5 × $5 × (50 − 30) = 0.5 × $5 × 20 = $50，故 A 正确。B 算 DWL 漏乘了 0.5；C（$90）只算了买方承担的那部分税收；D（$5 × 50 = $250）错乘了税前均衡量 Qe；E（$13 × 30 = $390）算成了买方总支出。"
    },
    {
      "term": "Tax incidence and relative elasticity",
      "translation": "相对价格弹性决定税负归宿分摊",
      "skill": "3.B",
      "rule": "In a competitive market, the burden (incidence) of an excise tax falls more heavily on whichever side of the market—buyers or sellers—is relatively more price inelastic（从量税的实际经济负担更多地落在需求与供给中相对更缺乏价格弹性的那一方身上）。",
      "stem": "Assume market demand for a prescription allergy medication is relatively price inelastic, while market supply is relatively price elastic. If the government levies a $4 per-unit excise tax legally collected from pharmaceutical sellers, how will the market price paid by consumers change?",
      "clue": "prescription allergy medication",
      "coach": "审题抓手：别被“legally collected from sellers（在法律上向药企征收）”迷惑——税单寄给谁不影响实际税负归宿！看清两边弹性对比：prescription allergy medication 的【需求缺乏弹性（买方难逃），而供给富有弹性（卖方易转产）】。根据“谁更缺乏弹性谁扛大头”，这 $4 的单位税里，买方承受的涨价幅度（Pb − Pe）是大于 $2、等于 $2、小于 $2 还是 $0？",
      "options": [
        "The price paid by consumers will remain unchanged because the tax is legally levied on sellers.",
        "The price paid by consumers will increase by less than $2 per unit, placing most of the burden on sellers.",
        "The price paid by consumers will increase by exactly $2 per unit, splitting the burden equally.",
        "The price paid by consumers will increase by exactly $4 per unit, with zero change in quantity sold.",
        "The price paid by consumers will increase by more than $2 per unit (but less than $4), placing most of the tax burden on buyers."
      ],
      "correct": 4,
      "explanation": "税收归宿（Tax incidence）完全取决于需求与供给的相对价格弹性，与法律上向买方还是卖方征税无关。题干中需求缺乏价格弹性（Relatively price inelastic，但并非完全无弹性）而供给富有价格弹性（Relatively price elastic），即 |Ed| < Es。根据“更缺乏弹性的一方承担更大比例税负”法则，这 $4 的单位税中超过一半（大于 $2 但小于 $4）会通过涨价转嫁给消费者（Pb − Pe > $2），卖方仅承担不到一半（小于 $2），故 E 正确。A 混淆了法定纳税义务人与经济税负归宿；B 对应需求比供给更富有弹性的情形；C 对应供求弹性相等的情形；D（涨足 $4 且销量零减少）只有在需求【完全无弹性（Perfectly inelastic, |Ed| = 0）】或供给完全有弹性时才会发生。"
    }
  ],
  "micro:2.9": [
    {
      "term": "Import tariff revenue and deadweight loss",
      "translation": "进口关税收入与双三角形无谓损失计算",
      "skill": "2.C",
      "figure": "world-tariff-calc",
      "rule": "With an import tariff T = Pt − Pw, government tariff revenue equals T × (Qd_post − Qs_post), and total deadweight loss equals 0.5 × T × (Qs_post − Qs_pre) + 0.5 × T × (Qd_pre − Qd_post)（进口关税收入等于单位关税乘以税后进口量，总无谓损失等于左右两个无谓损失小三角形面积之和）。",
      "stem": "The graph shows a small country's domestic supply and demand for steel. Initially, the country trades freely at the world price Pw = $6. If the government imposes a $2 per-unit tariff on imported steel, raising the domestic price to Pt = $8, what are the government's tariff revenue and the total deadweight loss caused by the tariff?",
      "clue": "raising the domestic price to Pt = $8",
      "coach": "审题抓手：按顺序从图中读出四点横坐标：① 自由贸易 Pw = $6 时，Qs1 = 20、Qd1 = 80；② 加征 $2 关税 raising the domestic price to Pt = $8 后，国内产量升至 Qs2 = 30，国内需求量降至 Qd2 = 70。注意两个核心防坑点：第一，关税只对【税后进口量 70 − 30 = 40】收；第二，无谓损失 DWL 必须把左翼（20→30）和右翼（70→80）【两个小三角形加起来】！",
      "options": [
        "Tariff revenue = $120; deadweight loss = $20",
        "Tariff revenue = $80; deadweight loss = $20",
        "Tariff revenue = $80; deadweight loss = $10",
        "Tariff revenue = $80; deadweight loss = $40",
        "Tariff revenue = $140; deadweight loss = $20"
      ],
      "correct": 1,
      "explanation": "由图读取坐标：自由贸易世界价格 Pw = $6 时，国内供给 Qs1 = 20、国内需求 Qd1 = 80（自由贸易进口 = 60）；征收单位关税 T = $8 − $6 = $2 后，国内价格升至 Pt = $8，国内供给增至 Qs2 = 30、国内需求降至 Qd2 = 70，税后实际进口量缩减为 70 − 30 = 40 单位。① 政府关税收入（Tariff revenue）= $2 × 40 = $80；② 总无谓损失（Total DWL）包含左右两个小三角形：左侧国内高成本扩产损失 = 0.5 × $2 × (30 − 20) = $10，右侧国内消费缩减损失 = 0.5 × $2 × (80 − 70) = $10，合计总 DWL = $10 + $10 = $20，故 B 正确。A（$2 × 60 = $120）错乘了税前原进口量；C（$10）漏算了其中一个 DWL 三角形；D（$40）计算三角形面积忘了乘 0.5；E（$2 × 70 = $140）把本国生产的 30 单位也错算进了进口关税。"
    },
    {
      "term": "Opening an economy to export trade",
      "translation": "高于封闭均衡价的世界价格与出口福利",
      "skill": "3.A",
      "rule": "When a country opens to free trade and the world price exceeds its closed-economy equilibrium price (Pw > Pe), the country becomes an exporter, domestic producer surplus increases by more than domestic consumer surplus decreases, and total domestic surplus rises（当世界价格高于国内封闭均衡价时，开放自由贸易使该国成为净出口国，生产者剩余的增幅大于消费者剩余的降幅，本国总经济剩余净增加）。",
      "stem": "In a closed economy, the domestic equilibrium price of soybeans is $9 per bushel. If the country opens its borders to free international trade and the prevailing world price of soybeans is $13 per bushel, how will domestic trade flows and domestic economic surpluses change?",
      "clue": "prevailing world price of soybeans",
      "coach": "审题抓手：比较两个价格：国内封闭均衡价 Pe = $9，而开放贸易后的 prevailing world price of soybeans 高达 Pw = $13（Pw > Pe）！在更高的 $13 世界价下，本国供给量 Qs 会大于本国需求量 Qd（该国是出口还是进口？），国内涨价让国内消费者剩余 CS 和生产者剩余 PS 谁损谁益，加总后的本国总经济剩余（Total surplus）是变大还是变小？",
      "options": [
        "The country will import soybeans; consumer surplus will increase, producer surplus will decrease, and total domestic surplus will increase.",
        "The country will export soybeans; consumer surplus will decrease, producer surplus will increase, and total domestic surplus will decrease.",
        "The country will export soybeans; consumer surplus will decrease, producer surplus will increase, and total domestic surplus will increase.",
        "The country will export soybeans; both consumer surplus and producer surplus will increase, raising total domestic surplus.",
        "The country will import soybeans; producer surplus will increase, consumer surplus will decrease, and total domestic surplus will remain unchanged."
      ],
      "correct": 2,
      "explanation": "因为世界价格 Pw（$13）高于国内封闭均衡价格 Pe（$9），开放自由贸易后国内市场价格上升至 $13（本国豆农不会以低于 $13 的价格卖给国内买家）。在 $13 下，国内供给量大于国内需求量（Qs > Qd），超额供给部分向国际市场出口（The country exports soybeans）。国内价格上涨使国内消费者剩余减少（CS ↓），使国内生产者剩余大幅增加（PS ↑↑，既吸收了国内消费者转移的梯形剩余，又额外赚取了出口海外市场的新增三角形剩余），因此本国总经济剩余净增加（Total domestic surplus increases），故 C 正确。A 对应 Pw < Pe 的进口国情形；B 误以为出口会降低本国总剩余；D 错误认为国内涨价时国内消费者剩余也能增加。"
    },
    {
      "term": "Import quota vs. import tariff",
      "translation": "有效进口配额与进口关税的经济效应对比",
      "skill": "1.D",
      "rule": "Both a binding import quota and an equivalent import tariff restrict imports, raise domestic price, increase domestic producer surplus, reduce consumer surplus, and create deadweight loss, whereas a tariff directly generates government tax revenue and an un-auctioned quota does not（有效进口配额与对等关税同样限制进口、推高国内价、增 PS 减 CS 并造成无谓损失，核心区别在于关税直接为本国政府创造财政税收，而无偿发放的配额不产生政府税收）。",
      "stem": "Suppose a country currently imports textiles freely at the world price. Compared with imposing a per-unit import tariff, imposing an un-auctioned binding import quota that restricts textile imports to the exact same post-tariff quantity will:",
      "clue": "un-auctioned binding import quota",
      "coach": "审题抓手：题目将“从量进口关税”与限制到相同进口数量的 un-auctioned binding import quota（未拍卖许可证的有效进口配额）直接对比。想清楚两者的“四同与一异”：它们对国内价格、国内纺织厂产量、消费者剩余和无谓损失的影响是否一致？原本属于政府财政的那块“关税收入矩形”在未拍卖配额下还会进本国政府国库吗？",
      "options": [
        "Lower the domestic price of textiles and eliminate deadweight loss in the domestic market",
        "Increase domestic consumer surplus while leaving domestic producer surplus unchanged",
        "Shift the domestic demand curve for textiles to the left and prevent domestic output from rising",
        "Eliminate deadweight loss on the consumption side while doubling government tax revenue",
        "Raise the domestic price and create deadweight loss just like the tariff, without directly generating tariff revenue for the domestic government"
      ],
      "correct": 4,
      "explanation": "当未拍卖的有效进口配额（Un-auctioned binding import quota）将进口限制在与进口关税完全相同的数量水平时，国内纺织品市场价格会上升到与税后价格相同的高度，同样刺激本国高成本厂商扩产（PS 增加）、压缩本国消费者购买（CS 减少），并产生同样大小的生产与消费无谓损失（Deadweight loss）。两者的关键区别在于：进口关税直接为本国政府带来一笔关税财政收入（Tariff revenue），而无偿分配的进口配额不会为本国政府直接产生税收（该部分差价转化为进口许可证持有者或外国出口商获得的配额租 Quota rent），故 E 正确。A、B 搞反了配额的保护主义抬价效应；C 错误，配额限制外国进口供给而不左移本国需求曲线；D 错误，配额既不消除消费端 DWL 也不产生政府税收。"
    }
  ],
  "micro:3.1": [
    {
      "term": "Diminishing marginal returns",
      "translation": "边际报酬递减起点与平均产量计算",
      "skill": "2.C",
      "rule": "Diminishing marginal returns set in with the first unit of variable input for which marginal product decreases, and AP = TP / L（边际报酬递减始于 MP 首次下降对应的那名工人，平均产量 AP = TP / L）。",
      "stem": "The table shows the short-run production schedule for a bakery with a fixed number of ovens. With which worker do diminishing marginal returns first set in, and what is the average product of 4 workers?",
      "clue": "diminishing marginal returns first set in",
      "table": {
        "columns": [
          "Labor (Workers)",
          "Total Product (Loaves)"
        ],
        "rows": [
          [
            "0",
            "0"
          ],
          [
            "1",
            "12"
          ],
          [
            "2",
            "28"
          ],
          [
            "3",
            "48"
          ],
          [
            "4",
            "64"
          ],
          [
            "5",
            "75"
          ],
          [
            "6",
            "72"
          ]
        ]
      },
      "coach": "审题抓手：紧扣 diminishing marginal returns first set in（边际报酬递减首次出现的工人）和 4 名工人的 AP。先逐行计算每位工人的 MP = ΔTP / ΔL，观察 MP 在第几个工人首次比前一个工人小；再用 L = 4 时的 TP 除以 4 求 AP，切勿把负边际报酬（TP 下降）当成递减起点。",
      "options": [
        "The 3rd worker; 16 loaves",
        "The 4th worker; 15 loaves",
        "The 4th worker; 16 loaves",
        "The 5th worker; 15 loaves",
        "The 6th worker; 12 loaves"
      ],
      "correct": 2,
      "explanation": "逐个工人计算边际产量 MP = ΔTP / ΔL：第 1 人 MP = 12−0 = 12；第 2 人 MP = 28−12 = 16；第 3 人 MP = 48−28 = 20（专业化分工使 MP 升至峰值）；第 4 人 MP = 64−48 = 16（首次从 20 下降到 16），因此边际报酬递减从第 4 个工人（4th worker）正式出现。当雇佣 4 名工人时，平均产量 AP = TP / L = 64 / 4 = 16 loaves，对应第 3 项。第 1 项误选了 MP 达峰值的第 3 人；第 5 项把负边际报酬（第 6 人 MP = −3）误作边际报酬递减起点。"
    },
    {
      "term": "Marginal and average product relationship",
      "translation": "边际产量与平均产量的牵引关系",
      "skill": "1.B",
      "rule": "Whenever MP > 0, TP increases; whenever MP > AP, hiring an extra unit of labor pulls AP upward（只要 MP > 0 总产量必增加；只要 MP > AP 平均产量必被拉高）。",
      "stem": "Suppose a firm employs labor as its only variable input in the short run. Whenever the marginal product of labor is positive and strictly greater than the average product of labor, hiring one additional worker must cause:",
      "clue": "strictly greater than the average product",
      "coach": "审题抓手：题干给出两个条件：① MP > 0；② MP > AP（strictly greater than the average product）。分别判断：新增工人的产出大于 0 对总产量 TP 有何影响？新增工人的产出高于现有平均水平对平均产量 AP 有何影响？注意此时 MP 自身既可能在上升也可能已在下降。",
      "options": [
        "average product of labor to decrease while total product increases",
        "marginal product of labor to increase at a constant rate",
        "total product to increase at a decreasing rate in all cases",
        "both total product and average product of labor to increase",
        "average product of labor to reach its maximum and begin falling"
      ],
      "correct": 3,
      "explanation": "根据边际与总量、平均量的数学关系：① 因为 MP > 0，多雇佣 1 名工人使总产量 TP 必然增加（ΔTP = MP > 0）；② 因为 MP > AP，新增工人的个人产出高于此前所有工人的平均产出，必然拉高整体平均产量（AP ↑）。因此 TP 与 AP 同时上升。其余干扰项中，MP > AP 区间既包含 MP 上升段（TP 递增上升），也包含 MP 峰值之后到交点之前的 MP 下降段（TP 递减上升），故不能断言 MP 一定上升或 TP 一定按递减速度增加。"
    },
    {
      "term": "Short run versus long run",
      "translation": "短期固定要素约束与递减成因",
      "skill": "3.A",
      "rule": "Diminishing marginal returns occur in the short run because increasing quantities of a variable input must work with a fixed quantity of another input（短期边际报酬递减源于越来越多可变要素必须共用固定数量的资本或场地）。",
      "stem": "A specialty coffee roaster operates with two roasting machines under a fixed two-year factory lease. Why does the roaster eventually experience diminishing marginal returns as it hires additional baristas in the short run?",
      "clue": "fixed two-year factory lease",
      "coach": "审题抓手：看到 fixed two-year factory lease 与两台固定烘焙机，锁定这是典型的短期（Short Run）生产场景。AP 考试中假设所有工人技能同质（Homogeneous labor），回想导致短期 MP 下降的物理瓶颈究竟是工人素质变差、全部要素翻倍，还是可变要素与固定资本比例失衡。",
      "options": [
        "New baristas are always less skilled and less motivated than earlier hires.",
        "Additional variable labor must share a fixed quantity of physical capital and workspace.",
        "All inputs are doubled simultaneously, causing bureaucratic management inefficiencies.",
        "Fixed lease payments increase proportionally with each additional pound of coffee roasted.",
        "Total output immediately begins to decline as soon as marginal product starts falling."
      ],
      "correct": 1,
      "explanation": "边际报酬递减规律的前提是工人在技能上同质，且至少有一种投入要素固定不变。随着咖啡师（可变要素 Labor）不断增加，他们必须共享固定数量的两台烘焙机与有限厂房空间（Fixed physical capital and workspace），设备排期拥挤导致每位新增员工带来的产出增量最终递减。干扰项辨析：新员工技能差不符合同质要素假设；所有要素同比例扩张导致管理低效属于长期的规模不经济（Diseconomies of scale）；固定租金不随产量变动；MP 刚下降时仍为正值，总产量继续上升而非立刻下降。"
    }
  ],
  "micro:3.2": [
    {
      "term": "Marginal cost and average total cost",
      "translation": "短期成本表：边际成本与平均总成本计算",
      "skill": "2.C",
      "rule": "MC = ΔTVC / ΔQ and ATC = (TFC + TVC) / Q（边际成本等于总可变成本增量除以产量增量，平均总成本等于总固定成本加总可变成本再除以产量）。",
      "stem": "The table shows a firm's short-run total variable cost at various output levels. If the firm's total fixed cost is $48, what are the marginal cost of the 4th unit and the average total cost of producing 4 units?",
      "clue": "total fixed cost is $48",
      "table": {
        "columns": [
          "Output (Units)",
          "Total Variable Cost ($)"
        ],
        "rows": [
          [
            "0",
            "0"
          ],
          [
            "1",
            "30"
          ],
          [
            "2",
            "50"
          ],
          [
            "3",
            "75"
          ],
          [
            "4",
            "112"
          ],
          [
            "5",
            "160"
          ]
        ]
      },
      "coach": "审题抓手：抓住 total fixed cost is $48（全表固定常数 TFC = $48）。先用 Q = 3 到 Q = 4 的 TVC 差值求第 4 单位的边际成本 MC；再把 Q = 4 时的 TVC 与 TFC 相加得出 TC(4)，除以 4 得到 ATC(4)，千万别漏加固定成本把 AVC 当成 ATC！",
      "options": [
        "Marginal cost = $28; Average total cost = $28",
        "Marginal cost = $28; Average total cost = $40",
        "Marginal cost = $37; Average total cost = $28",
        "Marginal cost = $37; Average total cost = $40",
        "Marginal cost = $48; Average total cost = $40"
      ],
      "correct": 3,
      "explanation": "第一步算第 4 单位的边际成本：MC(4) = ΔTVC / ΔQ = ($112 − $75) / (4 − 3) = $37（固定成本不变，故 ΔTC 同样为 $160 − $123 = $37）。第二步算 Q = 4 时的平均总成本：TC(4) = TFC + TVC(4) = $48 + $112 = $160，故 ATC(4) = $160 / 4 = $40（或 AFC + AVC = $48/4 + $112/4 = $12 + $28 = $40）。干扰项中 $28 是 Q = 4 时的平均可变成本 AVC，遗漏了平均固定成本 AFC = $12。"
    },
    {
      "term": "Fixed versus variable cost shifts",
      "translation": "固定成本变动对短期成本曲线的影响",
      "skill": "3.A",
      "rule": "A change in fixed cost shifts TFC, AFC, TC, and ATC, while leaving TVC, AVC, and MC completely unchanged（固定成本变化仅移动固定成本与总成本曲线，边际成本和平均可变成本曲线绝不移动）。",
      "stem": "Suppose the city government increases the annual flat-rate business license fee by $5,000 for every local pizzeria, regardless of how many pizzas a shop bakes. In the short run, how will this fee affect an operating pizzeria's cost curves?",
      "clue": "annual flat-rate business license fee",
      "coach": "审题抓手：聚焦 annual flat-rate business license fee ... regardless of how many pizzas a shop bakes（与产量无关的定额年费）。先判断这笔费用属于 Fixed Cost 还是 Variable Cost，再套用 MC = ΔTVC / ΔQ 检验它会不会改变多烤一张披萨的额外成本。",
      "options": [
        "Average fixed cost and average total cost shift upward, while marginal cost and average variable cost remain unchanged.",
        "Marginal cost, average variable cost, and average total cost all shift upward.",
        "Average variable cost shifts upward, while average fixed cost remains unchanged.",
        "Marginal cost shifts upward, while average total cost remains unchanged.",
        "None of the per-unit cost curves shift because license fees are implicit costs."
      ],
      "correct": 0,
      "explanation": "不论烤多少张披萨都缴纳相同的 $5,000 定额执照年费，属于典型的显性固定成本（Explicit Fixed Cost，等同于 Lump-sum tax）。TFC 增加 $5,000 会直接推高平均固定成本（AFC = TFC/Q 上移）以及平均总成本（ATC = AFC + AVC 上移）；但多生产 1 张披萨所需面粉、芝士与小时工成本未变，故 TVC、AVC 与边际成本 MC = ΔTVC/ΔQ 完全保持不变。"
    },
    {
      "term": "Productivity and marginal cost mirror",
      "translation": "边际产量递减与边际成本上升的镜像换算",
      "skill": "1.D",
      "rule": "With a constant wage rate W and labor as the sole variable input, MC = W / MPL, so falling MPL causes rising MC（工资率恒定时 MC = W / MP，故边际产量下降直接导致边际成本上升）。",
      "stem": "A firm hires workers in a competitive labor market at a constant daily wage of $180, and labor is its only variable input. When the 6th worker is hired, marginal product falls from 15 units to 10 units per day. Over this range of output, the firm's short-run marginal cost:",
      "clue": "constant daily wage of $180",
      "coach": "审题抓手：已知唯一可变投入的日薪恒定（constant daily wage of $180），边际产量 MP 从 15 降到 10。运用产本镜像公式 MC = W / MP 分别算出 MP = 15 和 MP = 10 时每生产 1 单位产品耗费的工资成本，即可同时确定方向和精确数值！",
      "options": [
        "decreases from $18 to $12 per unit because fixed costs are spread over more units",
        "remains constant at $180 per unit because the daily wage rate is constant",
        "decreases from $15 to $10 per unit due to specialization of labor",
        "becomes negative because marginal product of labor is declining",
        "increases from $12 to $18 per unit because of diminishing marginal returns"
      ],
      "correct": 4,
      "explanation": "当劳动是唯一可变要素且日工资 W = $180 恒定时，边际成本 MC = ΔTVC / ΔQ = W / MP。此前 MP = 15 时，每单位新增产品的边际成本 MC = $180 / 15 = $12；雇佣第 6 名工人出现边际报酬递减（Diminishing marginal returns），MP 降至 10，每单位新增产品的边际成本上升为 MC = $180 / 10 = $18。这正是短期边际报酬递减导致短期 MC 曲线向右上方倾斜的微观机制。"
    }
  ],
  "micro:3.3": [
    {
      "term": "Economies and diseconomies of scale",
      "translation": "由长期总成本表判定规模报酬区间",
      "skill": "2.C",
      "rule": "Constant returns to scale occur where LRATC (= LRTC / Q) remains constant as output rises, while diseconomies of scale occur where LRATC increases（LRATC 持平区间为规模报酬不变，LRATC 上升区间为规模不经济）。",
      "stem": "The table gives the long-run total cost schedule for an appliance manufacturer when all inputs can be varied. Over which output range does the firm experience constant returns to scale, and over which output range does it experience diseconomies of scale?",
      "clue": "long-run total cost schedule",
      "table": {
        "columns": [
          "Output (Units)",
          "Long-Run Total Cost ($)"
        ],
        "rows": [
          [
            "100",
            "2,400"
          ],
          [
            "200",
            "4,000"
          ],
          [
            "300",
            "5,400"
          ],
          [
            "400",
            "7,200"
          ],
          [
            "500",
            "10,000"
          ]
        ]
      },
      "coach": "审题抓手：看到 long-run total cost schedule，千万不能只看总成本在增加就选规模不经济！必须先在草稿纸上用每一行的 LRTC 除以 Output 算出 LRATC（长期平均总成本），再找出 LRATC 保持不变的区间和 LRATC 上升的区间。",
      "options": [
        "Constant returns: 100 to 300 units; Diseconomies of scale: 300 to 400 units",
        "Constant returns: 300 to 400 units; Diseconomies of scale: 400 to 500 units",
        "Constant returns: 200 to 400 units; Diseconomies of scale: 100 to 200 units",
        "Constant returns: 400 to 500 units; Diseconomies of scale: 100 to 300 units",
        "Constant returns: 300 to 500 units; Diseconomies of scale: none shown"
      ],
      "correct": 1,
      "explanation": "逐行计算长期平均总成本 LRATC = LRTC / Q：Q = 100 时为 $2,400/100 = $24；Q = 200 时为 $4,000/200 = $20；Q = 300 时为 $5,400/300 = $18；Q = 400 时为 $7,200/400 = $18；Q = 500 时为 $10,000/500 = $20。由此可见：100 到 300 单位 LRATC 从 $24 降至 $18，属于规模经济（Economies of scale，最小有效规模 MES = 300）；300 到 400 单位 LRATC 稳定在最低点 $18，属于规模报酬不变（Constant returns to scale）；400 到 500 单位 LRATC 从 $18 上升至 $20，属于规模不经济（Diseconomies of scale）。"
    },
    {
      "term": "Returns to scale",
      "translation": "全要素同比例扩张与规模经济判定",
      "skill": "1.B",
      "rule": "When increasing all inputs by a given percentage increases output by a larger percentage (at constant input prices), LRATC decreases, indicating economies of scale（全部投入按比例增加使产出按更大比例增长时，LRATC 下降，处于规模经济阶段）。",
      "stem": "An electric vehicle battery producer increases all of its inputs—factory floor space, automated assembly robots, raw lithium, and engineering labor—by 50 percent, and its total battery output increases by 80 percent. Assuming input prices remain constant, this firm is operating on the:",
      "clue": "total battery output increases by 80 percent",
      "coach": "审题抓手：注意题干明确说明【所有投入要素】均增加 50%，而产出增加 80%（total battery output increases by 80 percent）。先确认全要素变动属于长期（Long Run），再比较总成本增幅（+50%）与总产出增幅（+80%）对单位平均成本 LRATC = LRTC / Q 的影响。",
      "options": [
        "upward-sloping portion of its short-run marginal cost curve due to diminishing returns",
        "horizontal portion of its long-run average total cost curve with constant returns to scale",
        "downward-sloping portion of its long-run average total cost curve with economies of scale",
        "upward-sloping portion of its long-run average total cost curve with diseconomies of scale",
        "downward-sloping portion of its average fixed cost curve with fixed physical capital"
      ],
      "correct": 2,
      "explanation": "所有生产要素同比例增加 50%（×1.5），在要素价格不变时长期总成本 LRTC 变为原来的 1.5 倍；而总产量变为原来的 1.8 倍（+80%），产出增幅大于投入增幅（Increasing returns to scale）。新的长期平均总成本 LRATC_new = (1.5 × LRTC) / (1.8 × Q) = (5/6) × LRATC_old，单位成本显著下降，说明厂商正处于向下倾斜的 LRATC 规模经济（Economies of scale）区间。"
    },
    {
      "term": "Minimum efficient scale",
      "translation": "短期边际报酬递减与长期规模不经济的本质区分",
      "skill": "1.D",
      "rule": "Short-run diminishing marginal returns stem from adding variable inputs to at least one fixed input, whereas long-run diseconomies of scale stem from management coordination difficulties when all inputs expand（短期递减源于固定要素瓶颈，长期规模不经济源于全要素扩张后的管理协调失灵）。",
      "stem": "Why do economists distinguish short-run diminishing marginal returns from long-run diseconomies of scale when explaining why per-unit production costs rise?",
      "clue": "short-run diminishing marginal returns",
      "coach": "审题抓手：紧扣高频对比考点 short-run diminishing marginal returns 与 long-run diseconomies of scale。从“是否有固定要素”以及“引发低效的微观原因（机器场地拥挤 vs. 大企业层级协调困难）”两个维度逐一排查选项。",
      "options": [
        "Diminishing marginal returns only occur in monopolies, whereas diseconomies of scale only occur in perfect competition.",
        "Diminishing marginal returns cause long-run average total cost to fall, whereas diseconomies of scale cause short-run fixed cost to rise.",
        "Diminishing marginal returns result from rising input prices, whereas diseconomies of scale result from fixed factory size.",
        "Diminishing marginal returns apply only to physical capital, whereas diseconomies of scale apply only to raw materials.",
        "Diminishing marginal returns arise from adding variable inputs to a fixed input, whereas diseconomies of scale arise from coordination problems when all inputs expand."
      ],
      "correct": 4,
      "explanation": "两者虽都会推高单位成本，但所处时间维度与作用机理截然不同：短期边际报酬递减（Diminishing marginal returns）发生在至少一种要素（如厂房机器）固定不变的短期，过多可变要素拥挤在固定设备上导致效率下降；长期规模不经济（Diseconomies of scale）发生在所有要素均可同步扩大的长期，企业规模过于庞大引发层级沟通失真与管理协调困难（Coordination problems），使 LRATC 上升。其余选项均颠倒了市场结构或时间定义。"
    }
  ],
  "micro:3.4": [
    {
      "term": "Economic profit calculation",
      "translation": "会计利润与经济利润综合计算（含放弃利息陷阱）",
      "skill": "2.C",
      "rule": "Accounting profit equals TR minus explicit costs; economic profit subtracts implicit costs including forgone salary, forgone rent, and forgone interest on invested savings（经济利润等于会计利润减去放弃的薪水、租金与自有资金利息）。",
      "stem": "Elena quits her $75,000-per-year software engineering job to open a robotics tutoring studio. She invests $40,000 of her personal savings—which had been earning 5 percent annual interest—as financial capital tied up in the business, and she uses a storefront she already owns that could otherwise be rented out for $24,000 per year. During her first year, the studio collects $210,000 in tuition revenue and pays $95,000 in assistant wages, utilities, and supplies. What are Elena's accounting profit and economic profit for the year?",
      "clue": "earning 5 percent annual interest",
      "coach": "审题抓手：看到 earning 5 percent annual interest，立刻警觉本金陷阱！先用总收入 $210,000 减去实际掏钱支付的显性成本求出会计利润；再逐一汇总三项隐性机会成本（放弃的工程师年薪、自有门店放弃的年租金、以及 $40,000 存款一年损失的 5% 利息而非 $40,000 本金），从会计利润中扣除即得经济利润。",
      "options": [
        "Accounting profit = $115,000; Economic profit = $40,000",
        "Accounting profit = $115,000; Economic profit = $14,000",
        "Accounting profit = $91,000; Economic profit = $16,000",
        "Accounting profit = $115,000; Economic profit = -$26,000",
        "Accounting profit = $210,000; Economic profit = $115,000"
      ],
      "correct": 1,
      "explanation": "分步核算：① 总收益 TR = $210,000；显性成本 Explicit Costs = $95,000（助教工资、水电与耗材），故会计利润 Accounting Profit = $210,000 − $95,000 = $115,000。② 隐性成本 Implicit Costs 共三项：放弃的软件工程师年薪 $75,000 + 自有商铺放弃的年租金 $24,000 + $40,000 自有存款放弃的年利息（$40,000 × 5% = $2,000，注意 $40,000 本金仍作为资产留在企业内，不能算作当年费用），合计 Implicit Costs = $75,000 + $24,000 + $2,000 = $101,000。③ 经济利润 Economic Profit = $115,000 − $101,000 = $14,000。误算出 −$26,000 的选项正是错误减去了 $40,000 本金而非 $2,000 利息。"
    },
    {
      "term": "Normal profit",
      "translation": "零经济利润与正常利润的经济含义",
      "skill": "1.A",
      "rule": "Zero economic profit represents a normal profit, meaning total revenue covers all explicit costs plus all implicit opportunity costs of the entrepreneur（零经济利润即正常利润，表明总收益恰好覆盖全部显性成本与企业家的全部隐性机会成本）。",
      "stem": "When a business owner in a competitive industry earns zero economic profit in the long run, economists conclude that the owner is earning a normal profit because total revenue:",
      "clue": "earns zero economic profit",
      "coach": "审题抓手：聚焦 earns zero economic profit（经济利润等于 0）。写出经济利润公式 TR − (Explicit Costs + Implicit Costs) = 0，移项看看总收益 TR 到底覆盖了哪些成本，以及企业家自己的时间与资本机会成本有没有得到补偿。",
      "options": [
        "exactly covers both all explicit out-of-pocket costs and all implicit opportunity costs",
        "equals zero after subtracting explicit payments for wages, rent, and materials",
        "covers explicit costs only, leaving the entrepreneur uncompensated for time and risk",
        "exceeds total economic cost by an amount equal to total fixed cost",
        "is smaller than accounting cost, forcing the owner to exit the market immediately"
      ],
      "correct": 0,
      "explanation": "经济利润 = TR − (Explicit Costs + Implicit Costs)。当经济利润为 0 时，TR = Explicit Costs + Implicit Costs，即 Accounting Profit = Implicit Costs。这意味着企业的总收入不仅付清了所有对外账单（显性成本），还100%足额补偿了企业主自身的时间、管理才能、风险承担及自有资本所能获得的最高次优回报（隐性机会成本），即赚取了正常利润（Normal profit），企业主没有任何动机退出行业。"
    },
    {
      "term": "Economic loss and resource allocation",
      "translation": "正会计利润但负经济利润时的长期退出决策",
      "skill": "3.A",
      "rule": "A firm with positive accounting profit incurs an economic loss and will exit in the long run if its implicit opportunity costs exceed its accounting profit（当隐性机会成本大于正的会计利润时，经济利润为负，理性厂商会在长期退出市场）。",
      "stem": "A small manufacturing firm reports a positive annual accounting profit of $45,000, yet its owner decides to exit the industry in the long run and reallocate her resources elsewhere. Which of the following must be true to make this decision economically rational?",
      "clue": "positive annual accounting profit of $45,000",
      "coach": "审题抓手：账面赚了正的 $45,000（positive annual accounting profit of $45,000），老板却在长期理性退出！回想决定长期去留的核心指标是 Economic Profit < 0，代入 Economic Profit = Accounting Profit − Implicit Costs < 0，马上就能推出隐性成本与 $45,000 的大小关系。",
      "options": [
        "The firm's explicit costs exceed its total revenue by more than $45,000.",
        "The firm's implicit costs are zero, so accounting profit equals economic profit.",
        "The firm's total fixed costs exceed $45,000 in the long run.",
        "The owner's implicit opportunity costs exceed $45,000 per year, resulting in an economic loss.",
        "Rational entrepreneurs maximize accounting profit rather than economic profit."
      ],
      "correct": 3,
      "explanation": "理性经济主体依据经济利润（Economic Profit）而非会计利润做长期进退决策。已知 Accounting Profit = TR − Explicit Costs = $45,000 > 0（排除显性成本大于总收入的可能）；老板理性选择长期退出，必然是因为 Economic Profit = Accounting Profit − Implicit Costs < 0，即 $45,000 − Implicit Costs < 0，故老板放弃的次优隐性机会成本（Implicit opportunity costs）必定超过每年 $45,000，当前经营存在经济亏损（Economic loss）。此外长期内不存在固定成本。"
    }
  ],
  "micro:3.5": [
    {
      "term": "Marginal decision rule (MR = MC)",
      "translation": "离散收益成本表：锁定最优产量与最大总利润",
      "skill": "2.C",
      "rule": "For discrete output schedules, profit is maximized at the last unit where MR ≥ MC, where Total Profit = TR − TC reaches its peak（离散产量表中，最优产量停在满足 MR ≥ MC 的最后一单位，此时 TR − TC 最大）。",
      "stem": "Based on the short-run revenue and cost schedule in the table, what are the firm's profit-maximizing output level and maximum total economic profit?",
      "clue": "short-run revenue and cost schedule",
      "table": {
        "columns": [
          "Output (Units)",
          "Total Revenue ($)",
          "Total Cost ($)"
        ],
        "rows": [
          [
            "0",
            "0",
            "25"
          ],
          [
            "1",
            "60",
            "55"
          ],
          [
            "2",
            "120",
            "90"
          ],
          [
            "3",
            "180",
            "135"
          ],
          [
            "4",
            "240",
            "190"
          ],
          [
            "5",
            "300",
            "260"
          ]
        ]
      },
      "coach": "审题抓手：面对 short-run revenue and cost schedule，用双重验算法最稳！方法一：逐行计算边际收益 MR = ΔTR 与边际成本 MC = ΔTC，找满足 MR ≥ MC 的最后一单位；方法二：直接逐行相减求 TR − TC，注意别掉进“平均成本最低（单件利润最高）”的 Q = 3 陷阱！",
      "options": [
        "2 units; $30",
        "3 units; $45",
        "4 units; $50",
        "5 units; $40",
        "5 units; $300"
      ],
      "correct": 2,
      "explanation": "用边际法则与总量法则双重验证：① 边际法：每多卖 1 单位 MR 恒为 $60；第 1 至第 4 单位的 MC 依次为 $30、$35、$45、$55，均满足 MR > MC（第 4 单位仍净增利润 $60 − $55 = +$5）；第 5 单位 MC = $260 − $190 = $70 > MR($60)，生产第 5 单位会使利润减少 $10，故最优产量 Q* = 4 units。② 总量法：Q = 3 时总利润 = $180 − $135 = $45；Q = 4 时总利润 = $240 − $190 = $50（最大值）；Q = 5 时降至 $40。注意 Q = 3 虽然单位平均成本最低（ATC = $45，单件赚 $15），但总利润 $45 低于 Q = 4 时的 $50！"
    },
    {
      "term": "Adjusting output when MR differs from MC",
      "translation": "当 MC > MR 时的短期减产调优决策",
      "skill": "3.A",
      "rule": "Whenever MC exceeds MR at the current output level, cutting production eliminates units that add more to cost than to revenue, increasing total profit（只要当前产量下 MC > MR，减产就能砍掉亏本边际单位从而提高总利润）。",
      "stem": "At its current output of 500 units, a profit-maximizing firm observes that its marginal revenue is $24, its marginal cost is $30 and rising, and its average total cost is $22. To increase its total economic profit in the short run, the firm should:",
      "clue": "marginal cost is $30 and rising",
      "coach": "审题抓手：题干同时给出了 MR = $24、marginal cost is $30 and rising 以及干扰信息 ATC = $22。问自己：判断“该增产还是减产”看的是 MR 与 MC 的大小，还是与 ATC 的大小？生产第 500 件本身给公司净赚了还是净赔了？",
      "options": [
        "increase output because price and marginal revenue exceed average total cost",
        "maintain output at 500 units because it is already earning a positive economic profit",
        "shut down immediately because marginal cost exceeds marginal revenue",
        "expand output until average total cost rises to equal marginal cost of $30",
        "decrease output until marginal cost falls to equal marginal revenue"
      ],
      "correct": 4,
      "explanation": "在 Q = 500 处，虽然厂商整体确实处于盈利状态（因为价格 P ≥ MR = $24 > ATC = $22），但并未达到【最大】利润！因为此时 MC ($30) > MR ($24)，意味着最后生产的那几单位产品每件增加 $30 成本却只带来 $24 收入，正在倒扣总利润。厂商应当沿着向上倾斜的 MC 曲线减少产量（Decrease output），使边际成本随减产回落直至 MC = MR，从而实现总利润最大化。"
    },
    {
      "term": "Profit rectangle formula",
      "translation": "结合 AVC 与 AFC 计算总经济利润",
      "skill": "2.C",
      "rule": "Since ATC = AVC + AFC, Total Economic Profit at Q* equals [P − (AVC + AFC)] × Q*（先将 AVC 与 AFC 相加还原 ATC，再用 (P − ATC) × Q* 求总经济利润）。",
      "stem": "A firm maximizes short-run profit at an output of 80 units, where it charges a price of $35 per unit. At 80 units of output, the firm's average variable cost is $21 and its average fixed cost is $6. What is the firm's total economic profit?",
      "clue": "average fixed cost is $6",
      "coach": "审题抓手：题目已知该厂商已在 Q* = 80 实现利润最大化，给出 P = $35、AVC = $21 以及 average fixed cost is $6。先用 AVC + AFC 合成 Q = 80 处的平均总成本 ATC，再算每单位净赚多少，最后乘以 80 单位即可（小心漏减固定成本的经典陷阱选项！）。",
      "options": [
        "$640",
        "$1,120",
        "$480",
        "$2,160",
        "$2,800"
      ],
      "correct": 0,
      "explanation": "第一步计算 Q* = 80 处的平均总成本：ATC = AVC + AFC = $21 + $6 = $27。第二步计算单位经济利润：P − ATC = $35 − $27 = $8/单位。第三步计算总经济利润：Total Profit = $8 × 80 = $640（或者用 TR − TC = $35×80 − $27×80 = $2,800 − $2,160 = $640）。干扰项 $1,120 误用 (P − AVC) × Q = ($35 − $21) × 80，遗漏了 $6 × 80 = $480 的总固定成本。"
    }
  ],
  "micro:3.6": [
    {
      "term": "Short-run shutdown rule",
      "translation": "读图判定短期停产价格与盈利金额",
      "skill": "2.A",
      "rule": "A competitive firm shuts down in the short run when price falls below minimum AVC, and at any price P ≥ min AVC it produces Q* where P = MC, earning (P − ATC at Q*) × Q*（价格低于 min AVC 短期停产；高于时在 P = MC 处生产，用 Q* 对应的 ATC 算总利润）。",
      "stem": "Based on the competitive firm's cost curves shown in the figure, below what market price will the firm shut down in the short run, and what is the firm's total economic profit if the market price is $14?",
      "clue": "cost curves shown in the figure",
      "figure": "cost-shutdown-calc",
      "coach": "审题抓手：仔细观察图中标出的三个关键坐标点（cost curves shown in the figure）：① MC 与 AVC 最低点的交点决定短期停产价格（别错看成 ATC 最低点 $10！）；② 当 P = $14 时，先沿 $14 找 MC 交点对应的产量 Q*，再看该产量 Q* 正上方 ATC 曲线标出的数值来算 (P − ATC) × Q*（别错用 Q = 15 处的 $10！）。",
      "options": [
        "Shut down below $10; economic profit at $14 is $80",
        "Shut down below $6; economic profit at $14 is $60",
        "Shut down below $6; economic profit at $14 is $80",
        "Shut down below $10; economic profit at $14 is $60",
        "Shut down below $6; economic profit at $14 is $45"
      ],
      "correct": 1,
      "explanation": "第一步读短期停产点：图中 MC 在 Q = 10 处穿过 AVC 的最低点 min AVC = $6，因此当市场价格低于 $6 时，总收益不足以覆盖总可变成本，厂商将在短期停产（$10 是盈亏平衡点 min ATC，而非短期停产点）。第二步算 P = $14 时的总经济利润：竞争厂商满足 P = MR = MC = $14，对应图中产量 Q* = 20；在 Q* = 20 正上方读出 ATC = $11，故总经济利润 = ($14 − $11) × 20 = $3 × 20 = $60。误算为 $80 的干扰项犯了把 Q = 15 处的 min ATC ($10) 代入 Q = 20 利润公式的典型读图错误。"
    },
    {
      "term": "Loss minimization in the short run",
      "translation": "夹心价格区间（AVC < P < ATC）的短长期对比决策",
      "skill": "3.A",
      "rule": "When AVC < P < ATC at MR = MC, a firm operates at a loss in the short run (covering all variable costs plus part of fixed costs) but exits the market in the long run（当 AVC < P < ATC 时，短期继续生产以最小化亏损，长期若持续亏损则退出行业）。",
      "stem": "A perfectly competitive firm is producing at the output where marginal revenue equals marginal cost. At this output of 200 units, the market price is $12, average total cost is $16, and average variable cost is $9. Which combination of short-run and long-run actions should this firm take if these conditions persist?",
      "clue": "average variable cost is $9",
      "coach": "审题抓手：把三个价格排成一排：AVC ($9) < P ($12) < ATC ($16)（注意 average variable cost is $9）。先算算如果短期继续产 200 件亏多少、如果立刻关门停产又会亏多少固定成本（TFC = (16 − 9) × 200）；再看长期 P < ATC 时厂商是否还留在行业里。",
      "options": [
        "Shut down immediately in the short run and exit the industry in the long run.",
        "Continue producing 200 units in both the short run and the long run.",
        "Continue producing 200 units in the short run to minimize losses, and exit the industry in the long run.",
        "Raise its price to $16 in the short run to break even and remain in the industry.",
        "Shut down temporarily in the short run, and expand plant capacity in the long run."
      ],
      "correct": 2,
      "explanation": "定量核验：在 Q* = 200 处，AFC = ATC − AVC = $16 − $9 = $7，故总固定成本 TFC = $7 × 200 = $1,400。① 短期决策：因为价格 P ($12) > AVC ($9)，继续生产 200 单位的经济亏损为 ($16 − $12) × 200 = $800；若短期停产（Q = 0），则必须承担全部固定成本亏损 $1,400。生产能把亏损从 $1,400 压缩到 $800，故短期应继续生产 200 单位。② 长期决策：若 P ($12) < ATC ($16) 长期持续，所有成本变为可变成本后，厂商将永久退出该行业（Exit）以将亏损降至 $0。另外完全竞争厂商是价格接受者，无法自行提价至 $16。"
    },
    {
      "term": "Short-run supply curve",
      "translation": "完全竞争厂商的短期供给曲线定义",
      "skill": "1.B",
      "rule": "A perfectly competitive firm's short-run supply curve is the upward-sloping segment of its marginal cost curve at and above minimum average variable cost（完全竞争厂商短期供给曲线是位于最低平均可变成本及以上的边际成本曲线段）。",
      "stem": "Which segment of a perfectly competitive firm's cost curves represents its individual short-run supply curve?",
      "clue": "individual short-run supply curve",
      "coach": "审题抓手：定位关键词 individual short-run supply curve（单个厂商短期供给曲线）。回想供给曲线回答的是“给定任意价格 P，厂商愿意供给多少产量 Q”：在开门营业时厂商按 P = MC 选产量，但价格低到哪条成本线的最低点以下产量就会突变为 0？",
      "options": [
        "The entire upward-sloping portion of the average total cost curve",
        "The marginal cost curve only at prices at or above minimum average total cost",
        "The average variable cost curve to the right of its minimum point",
        "The downward-sloping portion of the average fixed cost curve",
        "The marginal cost curve at and above the minimum point of the average variable cost curve"
      ],
      "correct": 4,
      "explanation": "完全竞争厂商面对水平价格线 P = MR。当 P ≥ min AVC 时，厂商选择满足 P = MC 的产量 Q 进行供给，价格与供给量沿着 MC 曲线一一对应；一旦 P < min AVC，厂商触发短期停产法则（Q = 0），MC 在 min AVC 以下的部分不再产生正供给。因此，厂商个体短期供给曲线严格等于 min AVC 及以上的那一段 MC 曲线（注意在 min AVC 与 min ATC 之间的那段 MC 虽有亏损但仍正常供给，不能漏掉！）。"
    }
  ],
  "micro:3.7": [
    {
      "term": "Long-run entry and exit adjustment",
      "translation": "成本不变完全竞争行业需求增加的短长期价格轨迹",
      "skill": "3.B",
      "rule": "In a constant-cost perfectly competitive industry, an increase in market demand raises price and creates economic profit in the short run, inducing firm entry that shifts market supply right until price returns to its initial long-run level（成本不变行业需求增加使短期价格上升，引发长期新企业进入，将价格压回初始长期均衡水平）。",
      "stem": "Assume the fresh blueberry industry is a perfectly competitive, constant-cost industry initially in long-run equilibrium at a price of $4 per pint. A medical study announces major health benefits from eating blueberries, permanently increasing market demand. How will the market price compare to $4 in the short run and once long-run equilibrium is restored?",
      "clue": "constant-cost industry initially in long-run equilibrium",
      "coach": "审题抓手：圈出黄金组合词 constant-cost industry initially in long-run equilibrium at $4。先想短期：需求右移而新农场还来不及进入，短期价格高于还是低于 $4？再想长期：超额利润吸引新农场进入使市场供给右移，而“成本不变行业”意味着每个农场的最低 ATC 依然锁在 $4，长期新均衡价格会停在哪里？",
      "options": [
        "Short run: Equal to $4; Long run: Greater than $4",
        "Short run: Greater than $4; Long run: Greater than $4",
        "Short run: Less than $4; Long run: Equal to $4",
        "Short run: Greater than $4; Long run: Equal to $4",
        "Short run: Greater than $4; Long run: Less than $4"
      ],
      "correct": 3,
      "explanation": "分两阶段追踪：① 短期调整：健康研究刺激市场需求曲线向右移动，短期内厂商数量固定，市场均衡价格立即上涨至高于 $4（Greater than $4），现有蓝莓农场因 P > ATC 获得短期正经济利润。② 长期调整：由于完全竞争无进入壁垒，正经济利润吸引新农场进入行业，推动市场供给曲线向右移动、价格回落；又因为该行业是成本不变行业（Constant-cost industry），要素价格不随行业扩张而上涨，各农场的最低平均总成本（min ATC）仍维持在 $4，新厂商会持续进入直到市场价格重新跌回等于 $4（Equal to $4）、经济利润归零为止。（若为成本递增行业，长期价格才会高于 $4）。"
    },
    {
      "term": "Productive and allocative efficiency",
      "translation": "完全竞争长期均衡的双效率等式条件",
      "skill": "1.C",
      "rule": "In long-run perfectly competitive equilibrium, every operating firm satisfies P = MR = MC = minimum ATC, achieving both allocative and productive efficiency（完全竞争长期均衡同时满足 P = MR = MC = min ATC）。",
      "stem": "Which set of equality conditions simultaneously holds for every representative firm when a perfectly competitive market with no externalities is in long-run equilibrium?",
      "clue": "no externalities is in long-run equilibrium",
      "coach": "审题抓手：紧盯完全竞争长期均衡（no externalities is in long-run equilibrium）。逐一核对三个性质对应的等式：① 价格接受者（P 与 MR 关系）；② 利润最大化与配置效率（P 与 MC 关系）；③ 自由进出零经济利润与生产效率（P 与 ATC 哪个位置相等）。",
      "options": [
        "Price equals marginal revenue, marginal cost, and minimum average total cost.",
        "Price exceeds marginal cost while equaling minimum average variable cost.",
        "Price equals average total cost on the downward-sloping portion of average total cost.",
        "Marginal revenue is less than price, and price equals marginal cost.",
        "Price equals minimum average fixed cost, and economic profit is positive."
      ],
      "correct": 0,
      "explanation": "完全竞争厂商在长期均衡中三线共点：① 作为价格接受者，水平需求线满足 P = MR = AR；② 利润最大化条件 MR = MC 结合 P = MR 导出配置效率条件 P = MC；③ 自由进出消除一切经济盈亏，使水平价格线精准相切于 U 型 ATC 曲线的最低点，满足生产效率与零经济利润条件 P = minimum ATC。因此 P = MR = MC = min ATC 同时成立。注意“在 ATC 下降段相切（P = ATC 但高于 min ATC）”是垄断竞争（Monopolistic competition）的特征而非完全竞争。"
    },
    {
      "term": "Long-run equilibrium firm calculation",
      "translation": "完全竞争长期均衡隐含条件计算（求 MC 与 AVC）",
      "skill": "2.C",
      "rule": "In long-run competitive equilibrium, P = TR / Q equals both MC and minimum ATC, and AVC = ATC − (TFC / Q)（长期均衡下先由 TR/Q 求出 P = MC = ATC，再减去 AFC = TFC/Q 即得 AVC）。",
      "stem": "A representative firm in a perfectly competitive market is operating in long-run equilibrium, earning $8,000 in total revenue by selling 400 units of output. If the firm's total fixed cost is $1,200, what are its marginal cost and average variable cost at this output?",
      "clue": "earning $8,000 in total revenue",
      "coach": "审题抓手：表面只给了 earning $8,000 in total revenue、Q = 400 和 TFC = $1,200，其实“perfectly competitive ... in long-run equilibrium”藏着破题钥匙！先用 TR ÷ Q 算出价格 P，再利用长期均衡 P = MC = ATC 一步锁定 MC 和 ATC，最后减掉 AFC（$1,200 ÷ 400）就能算出 AVC！",
      "options": [
        "Marginal cost = $17; Average variable cost = $17",
        "Marginal cost = $20; Average variable cost = $20",
        "Marginal cost = $20; Average variable cost = $17",
        "Marginal cost = $17; Average variable cost = $20",
        "Marginal cost = $20; Average variable cost = $3"
      ],
      "correct": 2,
      "explanation": "第一步由总收入和产量求市场价格：P = TR / Q = $8,000 / 400 = $20。第二步利用完全竞争长期均衡恒等式 P = MR = MC = min ATC，立即推知在该产量下：边际成本 MC = $20，平均总成本 ATC = $20（总成本 TC = TR = $8,000）。第三步求平均可变成本：平均固定成本 AFC = TFC / Q = $1,200 / 400 = $3，因此平均可变成本 AVC = ATC − AFC = $20 − $3 = $17（或 TVC = $8,000 − $1,200 = $6,800，AVC = $6,800 / 400 = $17）。"
    }
  ],
  "micro:4.1": [
    {
      "term": "Marginal revenue below price (MR < P)",
      "translation": "单一定价厂商需求表：边际收益计算与价格效应解析",
      "skill": "2.C",
      "rule": "For a non-price-discriminating firm facing downward-sloping demand, MR = ΔTR / ΔQ is less than price because selling an extra unit requires cutting price on all prior units（单一定价下多卖 1 件须对前序所有产品降价，故 MR = ΔTR/ΔQ 严格小于 P）。",
      "stem": "The table shows the demand schedule facing a single-price firm with market power that cannot price discriminate. What is the marginal revenue of selling the 4th unit, and why is it less than $38?",
      "clue": "marginal revenue of selling the 4th unit",
      "table": {
        "columns": [
          "Quantity Demanded (Units)",
          "Price ($)"
        ],
        "rows": [
          [
            "1",
            "50"
          ],
          [
            "2",
            "46"
          ],
          [
            "3",
            "42"
          ],
          [
            "4",
            "38"
          ],
          [
            "5",
            "34"
          ]
        ]
      },
      "coach": "审题抓手：要求计算 marginal revenue of selling the 4th unit 并解释为何低于 $38。先算出 Q = 3 时的总收益 TR(3) 和 Q = 4 时的总收益 TR(4)，两者相减即得第 4 件的真实 MR；再算算从 $42 降价到 $38 时，前 3 件一共损失了多少降价差额。",
      "options": [
        "$38, because every unit is sold at the constant market price of $38",
        "$26, because the firm must cut the price by $4 on the first 3 units to sell the 4th unit",
        "$34, because marginal revenue equals the price of the next unit on the demand schedule",
        "$26, because marginal cost increases by $12 when the 4th unit is produced",
        "$152, because marginal revenue equals total revenue divided by output"
      ],
      "correct": 1,
      "explanation": "计算总收益：卖 3 单位时 TR(3) = 3 × $42 = $126；卖 4 单位时 TR(4) = 4 × $38 = $152。因此第 4 单位的边际收益 MR(4) = $152 − $126 = $26。拆解原因：虽然卖出第 4 单位本身进账 +$38（产量效应），但因为不能实行价格歧视，原本能按 $42 售出的前 3 单位也必须同步降价 $4 至 $38，前 3 单位共损失 3 × $4 = $12（价格效应），净增量仅为 $38 − $12 = $26 < $38（与边际成本无关）。"
    },
    {
      "term": "Elastic range of demand and MR",
      "translation": "负边际收益（MR < 0）对应的需求弹性与调价策略",
      "skill": "1.B",
      "rule": "Along a downward-sloping demand curve, MR < 0 implies demand is price inelastic, so raising price and reducing output increases total revenue while lowering total cost（MR < 0 表明需求缺乏价格弹性，此时提价减产可同时增加总收益并减少总成本）。",
      "stem": "A single-price firm with a downward-sloping linear demand curve discovers that at its current output level, marginal revenue is -$5. Which statement must be true, and how should the firm adjust its price and output to increase total profit?",
      "clue": "marginal revenue is -$5",
      "coach": "审题抓手：抓住关键信号 marginal revenue is -$5（MR 为负数！）。回想 MR 与总收益 TR 及弹性三段论：MR < 0 对应需求曲线的富有弹性段还是缺乏弹性段？在缺乏弹性段把价格往上提（销量随之减少），总收入 TR 会升还是降？少生产产品后总成本 TC 又会升还是降？",
      "options": [
        "Demand is price elastic; the firm should lower price and increase output.",
        "Demand is unit elastic; the firm is currently maximizing total revenue and profit.",
        "Demand is price inelastic; the firm should lower price and increase output.",
        "Demand is price elastic; the firm should raise price and decrease output.",
        "Demand is price inelastic; the firm should raise price and decrease output."
      ],
      "correct": 4,
      "explanation": "在线性向下倾斜的需求曲线上，MR < 0（此处为 −$5）只出现在右下半段的需求缺乏价格弹性区间（Price-inelastic portion, |Ed| < 1），且此时显然满足 MR (−$5) < MC（≥ 0），说明严重生产过量！当厂商提高价格并减少产量（Raise price and decrease output）时：① 在缺乏弹性区间提价会使总收益 TR 增加（砍掉一单位反而使 TR 回升 $5）；② 减产同时使总生产成本 TC 下降（或至少不增）。收入增加且成本下降，总经济利润必然显著上升，这也是单一定价垄断厂商绝不会停留在缺乏弹性区间生产的原因。"
    },
    {
      "term": "Barriers to entry and market power",
      "translation": "维持不完全竞争市场势力的进入壁垒识别",
      "skill": "1.A",
      "rule": "Barriers to entry—including patents, legal licenses, control of scarce inputs, and large-scale economies—protect imperfectly competitive firms from entry and sustain market power（专利保护、特许经营、核心资源控制与显著规模经济构成进入壁垒，支撑厂商维持定价权）。",
      "stem": "Which of the following conditions is a barrier to entry that enables imperfectly competitive firms to sustain market power and charge a price above marginal cost?",
      "clue": "sustain market power",
      "coach": "审题抓手：聚焦 barrier to entry ... sustain market power（维持市场势力的进入壁垒）。快速排查五个选项：哪一项是阻止新对手模仿进入的护城河，而其余四项全都是完全竞争市场（零市场势力）的标准特征？",
      "options": [
        "Exclusive government patents and substantial economies of scale over market demand",
        "Standardized products sold by thousands of small, independent producers",
        "Complete consumer knowledge of identical prices across all competing sellers",
        "Free and costless entry and exit of rival firms in the long run",
        "Perfectly elastic firm-level demand curves at the prevailing market price"
      ],
      "correct": 0,
      "explanation": "政府授予的排他性专利权（Exclusive patents，法律壁垒）以及覆盖市场需求区间的显著规模经济（Substantial economies of scale，成本壁垒）能够有效阻止潜在竞争者进入行业，使在位厂商得以长期维持市场势力并把价格定在边际成本之上（P > MC）。其余四个选项（成千上万小厂商销售标准化产品、信息完全对称、自由零成本进出、厂商面临完全弹性水平需求线）均为完全竞争市场的典型特征。"
    }
  ],
  "micro:4.2": [
    {
      "term": "Single-price monopoly profit and deadweight loss",
      "translation": "读图计算单一定价垄断的经济利润与死重损失",
      "skill": "2.C",
      "rule": "At Qm (where MR = MC), Economic Profit = (Pm − ATC) × Qm, and with horizontal MC, Deadweight Loss = 0.5 × (Pm − MC) × (Qc − Qm)（经济利润用 Pm 减 ATC 乘 Qm，死重损失为 Qm 到 Qc 之间 D 与 MC 围成的三角形面积）。",
      "stem": "Based on the unregulated single-price monopoly shown in the figure, what are the monopolist's total economic profit and the deadweight loss created in this market?",
      "clue": "unregulated single-price monopoly shown",
      "figure": "monopoly-profit-calc",
      "coach": "审题抓手：观察图中 unregulated single-price monopoly shown 的关键读数（Qm = 10, Pm = $18, Q=10 处 ATC = $12, 水平 MC = $8, D=MC 处 Qc = 20）。严格区分两块面积：① 算经济利润长方形时，用售价 $18 减去哪条平均成本线？② 算 DWL 三角形时，高度差看 D 与 MC 还是 D 与 ATC？千万别忘了三角形要乘 1/2！",
      "options": [
        "Economic profit = $100; Deadweight loss = $50",
        "Economic profit = $60; Deadweight loss = $100",
        "Economic profit = $60; Deadweight loss = $30",
        "Economic profit = $60; Deadweight loss = $50",
        "Economic profit = $180; Deadweight loss = $0"
      ],
      "correct": 3,
      "explanation": "分两步精确计算：① 经济利润（Economic Profit）：MR 与水平 MC = $8 交于利润最大化产量 Qm = 10，向上对应需求曲线 D 得到垄断价格 Pm = $18；在 Qm = 10 处读出平均总成本 ATC = $12，因此总经济利润 = ($18 − $12) × 10 = $6 × 10 = $60（误算为 $100 的选项错减了 MC = $8 而非 ATC = $12）。② 死重损失（Deadweight Loss）：社会最优产量位于 D = MC 的交点 Qc = 20（Pc = $8），在 Qm = 10 到 Qc = 20 之间由需求曲线 D 与 MC 围成的直角三角形面积 DWL = 0.5 × ($18 − $8) × (20 − 10) = 0.5 × 10 × 10 = $50（$100 忘记乘 0.5；$30 错用 ATC 代替 MC 计算高度）。"
    },
    {
      "term": "Natural monopoly regulation",
      "translation": "自然垄断的社会最优价格管制与定额补贴配套",
      "skill": "3.A",
      "rule": "For a natural monopoly with downward-sloping ATC, MC lies below ATC, so socially optimal regulation (P = MC) causes an economic loss that requires a lump-sum subsidy to sustain long-run operation（自然垄断 MC < ATC，按 P = MC 实施配置有效管制会导致亏损，须辅以定额补贴维持长期运营）。",
      "stem": "A municipal water utility operates as a natural monopoly whose average total cost curve slopes continuously downward across the entire range of market demand. If regulators impose a price ceiling to achieve allocative efficiency without forcing the utility out of business in the long run, they must set price equal to:",
      "clue": "slopes continuously downward across",
      "coach": "审题抓手：看到 ATC slopes continuously downward across the entire range of market demand，立刻画出自然垄断特征：MC 全程位于 ATC 下方！再核对监管目标“achieve allocative efficiency（实现配置效率）”对应的定价公式是 P = MC 还是 P = ATC？当价格定在 ATC 下方的 MC 上时，水厂赚钱还是亏钱？需要政府给税还是给补贴？",
      "options": [
        "average total cost and levy a per-unit excise tax on water consumption",
        "marginal cost and provide a lump-sum subsidy to cover the resulting economic loss",
        "marginal cost and tax away the utility's positive economic profit",
        "average total cost, which eliminates all deadweight loss and earns positive profit",
        "marginal revenue where total revenue is maximized without any subsidy"
      ],
      "correct": 1,
      "explanation": "配置效率（Allocative efficiency）唯一对应的价格条件是社会最优定价 P = MC（即需求曲线 D 与 MC 的交点，消除全部死重损失）。然而在自然垄断中，由于 ATC 在整个市场需求范围内持续下降，边际成本曲线 MC 必然严格位于 ATC 下方（MC < ATC）。因此强制执行 P = MC 会使水厂面临 P < ATC 的经济亏损，若无扶持将在长期退出市场；监管机构必须配套提供一笔不扭曲边际产量决策的定额补贴（Lump-sum subsidy）来弥补该亏损。若设 P = ATC（公平回报定价），虽无需补贴但无法彻底消除死重损失。"
    },
    {
      "term": "Lump-sum versus per-unit cost changes in monopoly",
      "translation": "对垄断厂商征收定额税（Lump-Sum Tax）的短期效应",
      "skill": "3.B",
      "rule": "A lump-sum tax increases fixed cost (shifting ATC upward) without shifting MC or MR, leaving a surviving profit-maximizing monopolist's output Qm and price Pm unchanged while reducing economic profit（定额税仅上移固定成本与 ATC，不移动 MC，故未退出的垄断者产量和价格均不变，仅经济利润减少）。",
      "stem": "Suppose an unregulated profit-maximizing monopolist is currently earning positive economic profit. If the government imposes a $10,000 lump-sum license tax on the monopolist (assuming the firm remains profitable), how will the monopolist's output, price, and economic profit change in the short run?",
      "clue": "$10,000 lump-sum license tax",
      "coach": "审题抓手：看清税种是 $10,000 lump-sum license tax（一次性定额税，与产量无关）而非 per-unit tax！问自己：定额税算固定成本还是可变成本？它会移动 MC 曲线或 MR 曲线吗？既然 Qm 由 MR = MC 决定、Pm 由 D(Qm) 决定，价格和产量会变吗？",
      "options": [
        "Output decreases, price increases, and economic profit decreases.",
        "Output decreases, price increases, and economic profit remains unchanged.",
        "Output increases, price decreases, and economic profit decreases.",
        "Output remains unchanged, price increases, and economic profit remains unchanged.",
        "Output remains unchanged, price remains unchanged, and economic profit decreases."
      ],
      "correct": 4,
      "explanation": "$10,000 定额执照税（Lump-sum tax）属于固定成本，与生产多少件产品完全无关。它只会使总固定成本 TFC 增加 $10,000 并使平均总成本曲线 ATC 向上移动，而边际成本曲线 MC 与边际收益曲线 MR 均完全不变！由于垄断者已经处在使可变毛利最大化的 MR = MC 交点 Qm 处，任何提价减产反而会让税前利润更少，因此最优产量 Qm 与需求曲线上的对应价格 Pm 均保持不变（Remain unchanged），$10,000 税负全部体现为总经济利润的减少（Economic profit decreases）。只有征收从量税（Per-unit tax）上移 MC 时，才会出现减产涨价。"
    }
  ],
  "micro:4.3": [
    {
      "term": "Perfect price discrimination outcomes",
      "translation": "单一定价垄断转为完全价格歧视后的产量、CS 与 DWL 变化",
      "skill": "1.C",
      "rule": "Switching from single-price monopoly to perfect price discrimination merges MR with D, increasing output to the socially optimal D = MC level while reducing both consumer surplus and deadweight loss to zero（转为完全价格歧视后 MR=D，产量增至 D=MC 处，消费者剩余与死重损失双双降为零）。",
      "stem": "Suppose a single-price monopolist with a downward-sloping demand curve and constant marginal cost becomes able to practice perfect (first-degree) price discrimination. Compared with the single-price monopoly outcome, how will total output, consumer surplus, and deadweight loss change?",
      "clue": "perfect (first-degree) price discrimination",
      "coach": "审题抓手：聚焦从单一定价垄断切换为 perfect (first-degree) price discrimination。依次推理三个指标：① 因为不必再给前序顾客降价，MR 变成和 D 重合，厂商会增产还是减产？② 每个顾客都被按最高支付意愿收费，还剩多少 CS？③ 产量一直扩到 D = MC 时，还剩多少 DWL？",
      "options": [
        "Output decreases; Consumer surplus increases; Deadweight loss increases",
        "Output increases; Consumer surplus increases; Deadweight loss decreases to zero",
        "Output increases; Consumer surplus decreases to zero; Deadweight loss decreases to zero",
        "Output remains unchanged; Consumer surplus decreases to zero; Deadweight loss remains positive",
        "Output increases; Consumer surplus remains unchanged; Deadweight loss increases"
      ],
      "correct": 2,
      "explanation": "在完全（一级）价格歧视下，垄断厂商对每一单位产品分别收取买家的最高支付意愿，无须降低前序产品售价，因此边际收益曲线上移与需求曲线完全重合（MR = D）。① 产量：厂商从原单一定价交点（MR_single = MC）扩大生产至 D = MC 的社会最优产量水平（Output increases）；② 消费者剩余：由于每位买家支付的价格恰好等于其最高支付意愿，消费者剩余被完全攫取为零（Consumer surplus decreases to zero）；③ 死重损失：由于所有支付意愿高于或等于边际成本的交易全部达成，市场实现配置效率，死重损失彻底消失为零（Deadweight loss decreases to zero）。"
    },
    {
      "term": "Third-degree price discrimination and elasticity",
      "translation": "分组价格歧视中的需求价格弹性与高价对象判定",
      "skill": "3.A",
      "rule": "A price-discriminating firm maximizes profit by charging a higher price to the customer group with relatively less price-elastic (more inelastic) demand and a lower price to the group with more price-elastic demand（分组价格歧视向需求更缺乏弹性的群体收高价，向更富有弹性的群体收低价）。",
      "stem": "An airline sells identical economy-class seats on the same flight to last-minute business travelers and advance-booking vacation travelers, and ticket rules prevent passengers from reselling tickets to other travelers. To maximize profit through price discrimination, the airline will charge a higher fare to:",
      "clue": "reselling tickets to other travelers",
      "coach": "审题抓手：机票实名制阻止了套利转售（prevent passengers from reselling tickets to other travelers），满足价格歧视三大前提。对比商务客与度假游客：谁的行程刚性更强、对票价变动更不敏感（Relatively less price elastic / inelastic）？谁对高票价不敏感，航空公司就会对谁收高价！",
      "options": [
        "business travelers because their demand for flights is relatively less price elastic",
        "business travelers because their demand for flights is perfectly price elastic",
        "vacation travelers because their demand for flights is relatively more price elastic",
        "vacation travelers because the marginal cost of flying a tourist is higher",
        "both groups equally because marginal cost per passenger is identical"
      ],
      "correct": 0,
      "explanation": "同一航班相同经济舱座位的边际服务成本相同，但两类乘客的需求价格弹性显著不同：临时出差的商务旅客（Business travelers）时间固定、替代出行方式少，需求相对缺乏价格弹性（Relatively less price elastic / more inelastic），提价不会导致客流大幅流失，因此航空公司对其收取高票价；而提前规划的度假旅客时间与目的地灵活，需求富有价格弹性，航空公司提供折扣低价以吸引增量客源。若商务客需求“完全富有弹性”，稍微提价销量就会归零，与事实相反。"
    },
    {
      "term": "Calculating profit under perfect price discrimination",
      "translation": "线性需求下由单一定价转为完全价格歧视的利润增幅计算",
      "skill": "2.C",
      "rule": "With linear demand P = a − bQ and constant MC = ATC = c, single-price profit is (Pm − c) × Qm, whereas perfect price discrimination expands output to Qc = 2Qm and captures the full triangle 0.5 × (a − c) × Qc（线性需求与水平成本下，完全价格歧视吞并原 CS 与原 DWL，使经济利润恰好翻倍至整个总剩余三角形）。",
      "stem": "Assuming continuous output along a linear market demand curve where buyers' maximum willingness to pay is $30 at zero output and falls by $2 per unit (P = 30 - 2Q), while marginal cost and average total cost are constant at $10 per unit, switching from a single profit-maximizing price to perfect price discrimination will increase the monopolist's economic profit from:",
      "clue": "Assuming continuous output along",
      "coach": "审题抓手：题目给出清晰线性条件（Assuming continuous output along P = 30 − 2Q，水平 MC = ATC = $10）。分两步算：① 单一定价时，斜率翻倍得 MR = 30 − 4Q，令 MR = 10 算出 Qm 和 Pm，求长方形利润；② 完全价格歧视时，MR = D = 30 − 2Q，令 D = 10 算出新产量 Qc，直接求纵截距 $30 到成本线 $10、宽 Qc 的整个大直角三角形面积（别漏掉扩产救回来的那块原 DWL 面积！）。",
      "options": [
        "$25 to $50",
        "$50 to $75",
        "$75 to $100",
        "$50 to $100",
        "$100 to $200"
      ],
      "correct": 3,
      "explanation": "第一步算单一定价垄断利润：由线性需求 P = 30 − 2Q 知两倍斜率的边际收益为 MR = 30 − 4Q；令 MR = MC ⇒ 30 − 4Q = 10 ⇒ Qm = 5，代入需求方程得 Pm = 30 − 2(5) = $20；因 ATC = $10，单一定价经济利润 = ($20 − $10) × 5 = $50（此时 CS = 0.5×(30−20)×5 = $25，DWL = 0.5×(20−10)×(10−5) = $25）。第二步算完全价格歧视利润：此时 MR = D = 30 − 2Q，令 D = MC ⇒ 30 − 2Q = 10 ⇒ Q_ppd = 10；总收益等于需求线下方从 Q=0 到 Q=10 的梯形面积 0.5×($30+$10)×10 = $200，减去总成本 $10×10 = $100，得经济利润 = $100（即大三角形总剩余 0.5×($30−$10)×10 = $100 = 原利润 $50 + 原 CS $25 + 原 DWL $25）。误选“$50 to $75”的同学只加了原 CS ($25) 而漏掉了扩产捕获的原 DWL ($25)！"
    }
  ],
  "micro:4.4": [
    {
      "term": "Long-run tangency equilibrium",
      "translation": "垄断竞争长期均衡的等式与不等式组合判定",
      "skill": "1.C",
      "rule": "A monopolistically competitive firm in long-run equilibrium maximizes profit (MR = MC), earns zero economic profit (P = ATC), and charges a markup over marginal cost (P > MC)（垄断竞争长期均衡同时满足 MR = MC、P = ATC 与 P > MC）。",
      "stem": "Which combination of price, marginal cost, marginal revenue, and average total cost accurately characterizes a monopolistically competitive firm in long-run equilibrium?",
      "clue": "monopolistically competitive firm in long-run equilibrium",
      "coach": "审题抓手：紧扣 monopolistically competitive firm in long-run equilibrium 的三重身份：① 理性厂商（MR 与 MC 关系）；② 自由进出无壁垒（长期 P 与 ATC 关系）；③ 差异化产品斜需求线（P 与 MR、从而 P 与 MC 的大小关系）。用这三把筛子过滤五个选项！",
      "options": [
        "MR = MC, P = ATC, and P = MC",
        "MR = MC, P > ATC, and P > MC",
        "MR = MC, P = ATC, and P > MC",
        "MR > MC, P = ATC, and P > MC",
        "MR = P, P = minimum ATC, and P > MC"
      ],
      "correct": 2,
      "explanation": "逐项验证垄断竞争长期均衡三大条件：① 利润最大化要求在 MR = MC 的产量处生产；② 低进入壁垒使新厂商自由进出，在长期将需求曲线推移至与 ATC 相切，满足 P = ATC（零经济利润 / 正常利润）；③ 产品差异化使需求曲线向下倾斜，恒有 P > MR，结合 MR = MC 必得 P > MC（未达配置效率）。第 1 项 P = MC 属于完全竞争；第 2 项 P > ATC 属于短期盈利或有高壁垒的完全垄断。"
    },
    {
      "term": "Entry and demand curve shift",
      "translation": "垄断竞争短期盈利引发的长期进入与需求线左移调整",
      "skill": "3.B",
      "rule": "Short-run economic profits in monopolistic competition attract new entrants selling close substitutes, shifting each incumbent firm's demand curve to the left and making it more elastic until economic profit reaches zero（短期正利润吸引新对手携替代品进入，分流客源使老厂商需求线左移且变得更富弹性，直至经济利润归零）。",
      "stem": "Suppose boutique fitness studios in a city operate in a monopolistically competitive market and are currently earning positive economic profits in the short run. How will the long-run adjustment affect a typical incumbent studio's demand curve and economic profit?",
      "clue": "incumbent studio's demand curve",
      "coach": "审题抓手：现有精品健身房短期赚取正经济利润，问长期调整对老店个体需求曲线（incumbent studio's demand curve）和经济利润的影响。想一想：低壁垒吸引更多新健身房开业后，分到每家老店的顾客是变多了还是变少了（D 往哪移）？顾客身边的相近替代选择变多了，老店需求弹性是变大还是变小？",
      "options": [
        "Its demand curve shifts to the right and becomes less elastic until economic profit is maximized.",
        "Its demand curve shifts to the left and becomes more elastic until economic profit equals zero.",
        "Its demand curve becomes perfectly horizontal at minimum average total cost.",
        "Market supply shifts to the right while the studio's individual demand curve does not move.",
        "Its average total cost curve shifts upward due to entry until price equals marginal cost."
      ],
      "correct": 1,
      "explanation": "由于垄断竞争市场进入壁垒很低，短期正经济利润会吸引新的精品健身房进入该城市。新竞争者提供更多相近的差异化替代课程，一方面分流了每家在位老店的客源（使老店的个体需求曲线 D 与边际收益曲线 MR 向左移动），另一方面因为消费者可选替代品增多而使老店的需求曲线变得更富有价格弹性（More price elastic）。这一进入过程持续进行，直到老店的需求曲线恰好与 ATC 曲线相切（P = ATC），经济利润降为零（正常利润）为止。"
    },
    {
      "term": "Excess capacity",
      "translation": "垄断竞争长期均衡过剩产能（Excess Capacity）定量计算",
      "skill": "1.D",
      "rule": "Excess capacity equals the difference in output between the minimum-ATC quantity and the firm's profit-maximizing long-run quantity (Q_minATC − Q_mc)（过剩产能等于最低平均总成本对应的有效规模产量减去厂商实际长期均衡产量）。",
      "stem": "In long-run equilibrium, a monopolistically competitive firm produces 120 units at an average total cost of $18, whereas its minimum possible average total cost of $15 occurs at an output of 160 units. In this equilibrium, the firm's excess capacity is equal to:",
      "clue": "minimum possible average total cost of $15",
      "coach": "审题抓手：题干同时给出了两组产量与成本：（120 units, $18）和（160 units, minimum possible average total cost of $15）。千万擦亮眼睛：经济学中 Excess Capacity（过剩产能）的计量单位到底是“美元成本差 ($)”还是“未充分利用的产量件数差 (units)”？",
      "options": [
        "$3 per unit",
        "$120 in total cost",
        "120 units of output",
        "160 units of output",
        "40 units of output"
      ],
      "correct": 4,
      "explanation": "过剩产能（Excess capacity）衡量的是厂商实际生产规模相较于最低单位成本有效规模（Minimum efficient scale）的闲置产出能力，严格按【横轴产量差】定义：Excess Capacity = Q_(min ATC) − Q_(long-run equilibrium) = 160 units − 120 units = 40 units of output。干扰项“$3 per unit”（$18 − $15）是未达生产效率带来的单位成本高出额，而非过剩产能的定义。"
    }
  ],
  "micro:4.5": [
    {
      "term": "Nash equilibrium and Prisoner's Dilemma",
      "translation": "2×2 定价支付矩阵：求解囚徒困境下的纳什均衡",
      "skill": "2.C",
      "rule": "A strategy profile is a Nash equilibrium when each firm's strategy is a best response to the rival's chosen strategy, so neither firm can increase its payoff by unilaterally deviating（双方策略互为最优反应、任一方单方面改选均无法提高自身收益的组合即为纳什均衡）。",
      "stem": "Firm A and Firm B are competing duopolists choosing simultaneously between setting a High price or a Low price without enforceable collusion. In the payoff matrix (where the first number in each cell is Firm A's daily profit in thousands of dollars and the second number is Firm B's daily profit in thousands of dollars), what is the Nash equilibrium of this game?",
      "clue": "without enforceable collusion",
      "table": {
        "columns": [
          "Firm A \\ Firm B",
          "High",
          "Low"
        ],
        "rows": [
          [
            "High",
            "(7, 7)",
            "(2, 10)"
          ],
          [
            "Low",
            "(10, 2)",
            "(4, 4)"
          ]
        ]
      },
      "coach": "审题抓手：两家双寡头在无强制勾结协议下同时定价（without enforceable collusion），括号内第 1 个数是左侧行玩家 Firm A 的利润，第 2 个数是上方列玩家 Firm B 的利润。立刻用“双下划线法”：先分别固定 B=High 列和 B=Low 列，上下对比第 1 个数找出 A 的最优反应；再分别固定 A=High 行和 A=Low 行，左右对比第 2 个数找出 B 的最优反应，看哪个格子同时被选中！",
      "options": [
        "High, High",
        "High, Low",
        "Low, High",
        "Low, Low",
        "There is no Nash equilibrium in pure strategies"
      ],
      "correct": 3,
      "explanation": "使用最优反应双下划线法逐一检验：① 分析行玩家 Firm A（比每列第 1 个数）：若 Firm B 选 High，Firm A 选 Low 得 10 > 选 High 得 7（划 10）；若 Firm B 选 Low，Firm A 选 Low 得 4 > 选 High 得 2（划 4），故 Low 是 Firm A 的占优策略。② 分析列玩家 Firm B（比每行第 2 个数）：若 Firm A 选 High，Firm B 选 Low 得 10 > 选 High 得 7（划 10）；若 Firm A 选 Low，Firm B 选 Low 得 4 > 选 High 得 2（划 4），故 Low 也是 Firm B 的占优策略。③ 唯有右下角（Low, Low）格内的（4, 4）两个收益同时为各自最优反应，任一方单方面改选 High 都会使自身利润从 4 跌至 2，因此纳什均衡为 Low, Low。左上角（High, High）虽使行业总利润最大（14），但双方均有单方降价赚 10 的违约冲动，不是纳什均衡。"
    },
    {
      "term": "Asymmetric dominant strategy and incentive",
      "translation": "非对称支付矩阵：仅一方有占优策略时的纳什均衡判定",
      "skill": "2.C",
      "rule": "Even when only one firm possesses a dominant strategy and the rival does not, a unique Nash equilibrium occurs when the rival plays its best response to that dominant strategy（即使仅一方有占优策略而另一方无占优策略，另一方针对该占优策略选出最优反应仍构成唯一纳什均衡）。",
      "stem": "AlphaTech and BetaTech are rival telecom firms simultaneously deciding whether to Upgrade their network or Maintain their existing network. In the payoff matrix (AlphaTech's profit listed first, BetaTech's profit listed second, in millions of dollars), which statement accurately describes dominant strategies and the Nash equilibrium?",
      "clue": "rival telecom firms simultaneously deciding",
      "table": {
        "columns": [
          "AlphaTech \\ BetaTech",
          "Upgrade",
          "Maintain"
        ],
        "rows": [
          [
            "Upgrade",
            "($50, $40)",
            "($65, $30)"
          ],
          [
            "Maintain",
            "($40, $55)",
            "($50, $60)"
          ]
        ]
      },
      "coach": "审题抓手：两家电信巨头同时博弈（rival telecom firms simultaneously deciding），AlphaTech 在左看第 1 个数，BetaTech 在上看第 2 个数。按规矩画四条下划线：仔细看 BetaTech 在上行（Alpha 选 Upgrade）和下行（Alpha 选 Maintain）时的最优选择是不是同一个动作？千万别误以为一方没有占优策略就没有纳什均衡！",
      "options": [
        "AlphaTech has a dominant strategy to Upgrade, BetaTech has no dominant strategy, and the Nash equilibrium is (Upgrade, Upgrade).",
        "Both firms have a dominant strategy to Upgrade, and the Nash equilibrium is (Upgrade, Upgrade).",
        "AlphaTech has a dominant strategy to Upgrade, BetaTech has a dominant strategy to Maintain, and the Nash equilibrium is (Upgrade, Maintain).",
        "Neither firm has a dominant strategy, so no Nash equilibrium exists in this game.",
        "BetaTech has a dominant strategy to Maintain, and the Nash equilibrium is (Maintain, Maintain)."
      ],
      "correct": 0,
      "explanation": "严格执行下划线核验：① AlphaTech（行玩家，竖比第 1 个数）：若 BetaTech 选 Upgrade，Alpha 选 Upgrade 得 $50 > Maintain 得 $40（划 $50）；若 BetaTech 选 Maintain，Alpha 选 Upgrade 得 $65 > Maintain 得 $50（划 $65）。两次最优都在 Upgrade 行，故 AlphaTech 拥有占优策略 Upgrade。② BetaTech（列玩家，横比第 2 个数）：若 Alpha 选 Upgrade，Beta 选 Upgrade 得 $40 > Maintain 得 $30（划 $40）；若 Alpha 选 Maintain，Beta 选 Maintain 得 $60 > Upgrade 得 $55（划 $60）。由于 Beta 的最优反应随对手选择而变（一次 Upgrade、一次 Maintain），故 BetaTech 没有占优策略！③ 汇总下划线：左上角（Upgrade, Upgrade）格内的（$50, $40）两个数字同时被划线，互为最优反应，故唯一纳什均衡为 (Upgrade, Upgrade)。"
    },
    {
      "term": "Cartel collusion and incentive to cheat",
      "translation": "寡头卡特尔勾结协议的不稳定性与单方违约后果",
      "skill": "3.C",
      "rule": "In a collusive cartel acting like a monopoly, each individual member has a unilateral incentive to cheat by secretly expanding output and undercutting price, raising the cheater's short-run profit while reducing total industry profit（卡特尔中单个成员暗中降价扩产违约可增加自身短期利润，但会拉低整个行业的总利润，导致勾结极易瓦解）。",
      "stem": "Suppose three firms in an oligopoly form an informal cartel agreement to restrict industry output and charge the monopoly price. Why do such cartel agreements frequently break down in the absence of binding legal enforcement?",
      "clue": "informal cartel agreement to restrict",
      "coach": "审题抓手：聚焦三家寡头达成限产提价的非正式卡特尔协议（informal cartel agreement to restrict industry output）。代入囚徒困境逻辑思考：当另外两家乖乖限产维持高价时，某一家偷偷多产一点、暗中打折抢单，对【它自己】的短期利润有什么好处？对【整个行业三家加起来】的总利润又有什么影响？",
      "options": [
        "Each firm faces a perfectly elastic demand curve and earns higher profit by raising its price above the cartel price.",
        "Each individual firm can increase its own short-run profit by secretly expanding output and undercutting the cartel price, reducing total industry profit.",
        "Free entry of thousands of identical small firms immediately eliminates positive economic profits in the short run.",
        "Cheating on a cartel agreement increases both the cheating firm's profit and the combined total profit of all rival firms.",
        "Oligopolistic firms act independently without considering how rivals react to price or output changes."
      ],
      "correct": 1,
      "explanation": "卡特尔协议通过人为限产将价格推高至垄断高价（P 远高于各厂商的边际成本 MC），此时整个行业的总利润已达联合垄断峰值。然而在缺乏法律强制执行机制时，每家个体成员都面临强烈的单方违约激励：只要趁其余成员限产守约时秘密小幅降价并扩大产量（Undercutting the cartel price and expanding output），就能从对手那里抢来高利润订单，显著提升违约者自身的短期利润；但由于总供给增加、市场价格被拉低偏离垄断最优解，守约对手利润大幅受损，整个行业的总利润随之下降。当各方纷纷跟进违约时，卡特尔便迅速瓦解。"
    }
  ],
  "micro:5.1": [
    {
      "term": "Derived demand",
      "translation": "派生需求概念辨析",
      "skill": "1.B",
      "rule": "Derived demand means firms demand an input because consumers demand the final good or service produced with that input（派生需求指厂商对要素的需求源于消费者对该要素所产最终产品的需求）。",
      "stem": "Which of the following scenarios best illustrates the economic concept of derived demand in a factor market?",
      "clue": "derived demand",
      "coach": "审题抓手：紧扣 derived demand（派生需求）的因果方向——必须是【终端消费品需求变动】传导引起【上游生产要素（如工人、原材料）需求同向变动】，注意排除单纯因工资变化引起的沿需求曲线移动或消费品之间的替代关系。",
      "options": [
        "A decrease in the hourly wage of warehouse workers increases the quantity of warehouse workers hired.",
        "An increase in household income increases consumer demand for luxury restaurant meals.",
        "A surge in consumer demand for electric vehicles increases battery manufacturers' demand for chemical engineers.",
        "A rise in the price of movie theater tickets increases consumer demand for home streaming subscriptions.",
        "An increase in workers' preference for leisure reduces the supply of part-time retail clerks."
      ],
      "correct": 2,
      "explanation": "消费者对电动汽车（最终产品）的需求激增，促使电池制造商扩大对化学工程师（生产要素）的需求，完整体现了要素需求派生自产品市场需求的因果链（Product Demand ↑ → Factor Demand ↑），故 C 正确。A 是要素自身工资下降引起的沿劳动需求曲线向下移动（Quantity of labor demanded 增加而非 Demand 移动）；B 与 D 均只涉及最终消费品市场的需求变动，未涉及生产要素市场；E 描述的是劳动供给（Labor Supply）因闲暇偏好变化而左移。"
    },
    {
      "term": "Optimal hiring from production table",
      "translation": "利用总产量表计算最优雇佣人数",
      "skill": "2.C",
      "rule": "In competitive product and labor markets, a firm hires every worker for whom MRP = MP × P ≥ Wage（完全竞争产品与要素市场中，厂商雇佣所有满足 MRP = MP × P ≥ W 的工人）。",
      "stem": "An artisan bakery sells loaves of bread in a perfectly competitive product market at $8 per loaf and hires bakers in a perfectly competitive labor market at a wage of $80 per day. Based on the short-run production table, how many workers should the bakery hire to maximize profit?",
      "clue": "$80 per day",
      "table": {
        "columns": [
          "Workers (L)",
          "Total Product (Loaves per Day)"
        ],
        "rows": [
          [
            "0",
            "0"
          ],
          [
            "1",
            "15"
          ],
          [
            "2",
            "33"
          ],
          [
            "3",
            "47"
          ],
          [
            "4",
            "58"
          ],
          [
            "5",
            "66"
          ]
        ]
      },
      "coach": "审题抓手：先由相邻两行 Total Product 相减求出每名工人的边际产量 MP，再乘以竞争性面包单价 $8 得出每名工人的 MRP，最后与日薪 $80 per day（即 MFC = $80）逐一比对，只要 MRP ≥ $80 就应当雇佣。",
      "options": [
        "1 worker",
        "2 workers",
        "3 workers",
        "4 workers",
        "5 workers"
      ],
      "correct": 3,
      "explanation": "逐人计算边际产量 MP 与边际收益产品 MRP（= MP × $8）：第 1 人 MP = 15，MRP = $120 ≥ $80；第 2 人 MP = 33 − 15 = 18，MRP = $144 ≥ $80；第 3 人 MP = 47 − 33 = 14，MRP = $112 ≥ $80；第 4 人 MP = 58 − 47 = 11，MRP = $88 ≥ $80（净增利润 $8）；第 5 人 MP = 66 − 58 = 8，MRP = $64 < $80（若雇佣将倒亏 $16）。因此利润最大化雇佣人数为 4 人，故 D 正确。选 B（2 人）是误把 MP 达到峰值的点当成停止雇佣点；选 E（5 人）则会因第 5 人的 MRP 低于工资而减少总利润。"
    },
    {
      "term": "MRP across output market structures",
      "translation": "竞争与垄断产品市场下的 MRP 对比",
      "skill": "1.D",
      "rule": "Because MRP = MP × MR, an imperfectly competitive seller facing MR < P has an MRP curve that lies below MP × P and falls faster than a competitive seller's（由于垄断厂商 MR < P 且随扩产递减，其 MRP = MP × MR 低于 VMP 且下降更快）。",
      "stem": "Firm Alpha sells its output in a perfectly competitive market, whereas Firm Beta is a single-price monopolist in its output market. If both firms have identical marginal product of labor schedules, why does Firm Beta's marginal revenue product of labor curve fall faster than Firm Alpha's?",
      "clue": "single-price monopolist",
      "coach": "审题抓手：对比两家厂商的 MRP = MPL × MR 公式。已知两家厂商的 MPL 完全相同，差异一定出在产品市场的 MR 上：思考 single-price monopolist（单一价格垄断者）为了多卖出额外工人产出的产品，产品价格 P 与边际收益 MR 会如何变化？",
      "options": [
        "Firm Beta experiences diminishing marginal product of labor earlier than Firm Alpha.",
        "Firm Beta must lower its output price to sell additional units, causing marginal revenue to fall as employment rises.",
        "Firm Beta faces an upward-sloping labor supply curve, whereas Firm Alpha faces a horizontal labor supply curve.",
        "Firm Alpha's marginal revenue exceeds its output price at every quantity produced.",
        "Firm Beta's marginal factor cost decreases as it employs additional workers."
      ],
      "correct": 1,
      "explanation": "MRP 的通用定义为 MPL × MR。Firm Alpha 处于完全竞争产品市场，产品价格 P 恒定且 MR = P，其 MRP 下降仅源于边际产量 MPL 递减；而 Firm Beta 是产品市场的单一价格垄断者（Single-price monopolist），为了售出增雇工人带来的额外产量，必须降低全部产品的售价，导致 MR < P 且 MR 随产量增加而下降。MPL 递减与 MR 递减双重叠加，使 Firm Beta 的 MRP 曲线下降更快，故 B 正确。A 错在题干已给定两者 MPL 曲线完全一致；C、E 混淆了产品市场垄断（Monopoly）与要素市场独买（Monopsony）。"
    }
  ],
  "micro:5.2": [
    {
      "term": "Complementary inputs and labor demand",
      "translation": "互补生产要素价格对劳动需求的影响",
      "skill": "3.A",
      "rule": "A decrease in the price of a complementary input increases its use and raises workers' marginal productivity, shifting labor demand to the right（互补要素降价会增加其使用并提升工人边际生产率，使劳动需求曲线右移）。",
      "stem": "Assume that carpenters and framing lumber are complementary inputs in residential home construction. Which of the following events will shift the market demand curve for carpenters to the right?",
      "clue": "complementary inputs",
      "coach": "审题抓手：注意题干明确设定木匠与建筑木材是 complementary inputs（互补投入），且目标是让木匠的【需求曲线向右移动（DL →）】。逐项区分：哪一项能提高木匠的 MRP（产品涨价、生产率提高或互补要素降价），同时警惕工资变动（点移）与劳动供给移动的干扰项。",
      "options": [
        "A decrease in the hourly wage rate paid to carpenters",
        "A decrease in the market price of newly constructed residential homes",
        "An increase in state licensing fees required to work as a carpenter",
        "An increase in carpenters' preference for leisure time",
        "A significant decrease in the price of framing lumber"
      ],
      "correct": 4,
      "explanation": "木材与木匠是互补生产要素（Complementary inputs）：木材价格大幅下降会降低建房材料成本，促使建筑商购买更多木材并承接更多建房项目，从而提升木匠的边际收益产品（MRP），使木匠的市场需求曲线向右移动，故 E 正确。A 中木匠工资下降只会引起沿木匠需求曲线向右下方移动（Quantity of labor demanded 增加），不会移动曲线；B 中新房价格下降会降低 MRP，使木匠需求曲线向左移动；C 和 D 改变的是木匠的劳动供给曲线（SL 左移），而非劳动需求曲线。"
    },
    {
      "term": "Alternative wages and labor supply",
      "translation": "替代行业涨薪对本行业劳动供给的冲击",
      "skill": "3.B",
      "rule": "Higher wages in an alternative occupation draw workers away, shifting labor supply in the original market to the left, raising equilibrium wage and reducing employment（替代职业涨薪会吸引工人转行，使原行业劳动供给左移，均衡工资上升、就业减少）。",
      "stem": "Software developers can switch easily between building mobile games and building enterprise cloud-security platforms. If a surge in corporate cyberattacks sharply increases wages in the cloud-security industry, what will happen in the labor market for mobile-game developers?",
      "clue": "mobile-game developers",
      "coach": "审题抓手：锁定分析对象是 mobile-game developers（手游开发者劳动市场）。云安全行业薪资暴涨提高了留在手游行业工作的机会成本，程序员会从手游跳槽去云安全——思考这会移动手游市场的供给曲线还是需求曲线？方向如何？",
      "options": [
        "Labor supply shifts left, equilibrium wage increases, and equilibrium employment decreases.",
        "Labor supply shifts right, equilibrium wage decreases, and equilibrium employment increases.",
        "Labor demand shifts left, equilibrium wage decreases, and equilibrium employment decreases.",
        "Labor demand shifts right, equilibrium wage increases, and equilibrium employment increases.",
        "There is a movement upward along the labor supply curve, increasing employment without shifting either curve."
      ],
      "correct": 0,
      "explanation": "对手游开发者而言，云安全行业是易于转换的替代职业（Alternative occupation）。云安全行业工资大幅上涨提高了从事手游开发的机会成本，吸引部分程序员转行离开手游行业，导致手游开发者的市场劳动供给曲线向左移动（SL shifts left）。在手游开发者需求曲线不变的情况下，供给减少将推高手游开发者的均衡工资（We ↑），同时减少均衡雇佣人数（Le ↓），故 A 正确。C、D 误将工人跳槽归因于雇主需求变动；E 混淆了外部替代职业涨薪（线移）与本行业自身工资变动（点移）。"
    },
    {
      "term": "Simultaneous factor demand and supply shifts",
      "translation": "劳动需求与劳动供给同时右移的均衡推演",
      "skill": "3.C",
      "rule": "When both labor demand and labor supply shift to the right, equilibrium employment definitely increases while the change in equilibrium wage is indeterminate（当劳动需求与劳动供给同时右移时，均衡就业量必增，均衡工资变化方向不确定）。",
      "stem": "Suppose new artificial-intelligence diagnostic tools raise the marginal productivity of dental hygienists at the same time that states relax licensing barriers, allowing more trained hygienists to enter the workforce. What is the resulting effect on equilibrium employment and equilibrium wages for dental hygienists?",
      "clue": "relax licensing barriers",
      "coach": "审题抓手：这是一个典型的双因素同时冲击题！拆解两件事：① AI 辅助诊断工具提升了洁牙师的边际生产率（动哪条线？）；② 各州 relax licensing barriers（放宽执业准入壁垒，又动哪条线？）。把两股力量对 W 和 L 的影响叠加即可得出定论。",
      "options": [
        "Equilibrium employment increases, and equilibrium wage definitely increases.",
        "Equilibrium employment decreases, and equilibrium wage is indeterminate.",
        "Equilibrium employment increases, and equilibrium wage is indeterminate.",
        "Equilibrium employment is indeterminate, and equilibrium wage definitely increases.",
        "Equilibrium employment is indeterminate, and equilibrium wage definitely decreases."
      ],
      "correct": 2,
      "explanation": "分步拆解两项冲击：① AI 诊断工具提高了洁牙师的边际产量（MPL ↑ → MRP ↑），使劳动需求曲线向右移动（DL ↑ ⇒ We ↑, Le ↑）；② 放宽执业许可壁垒使更多合格人员进入市场，使劳动供给曲线向右移动（SL ↑ ⇒ We ↓, Le ↑）。将两者叠加：均衡就业人数（Le）受到两股同向扩张力量作用而【必然增加】；均衡工资（We）一升一降，因题干未给出两条曲线移动幅度的相对大小，工资最终变化【不确定（Indeterminate）】，故 C 正确。"
    }
  ],
  "micro:5.3": [
    {
      "term": "Marginal hiring adjustment by wage taker",
      "translation": "工资接受型厂商的边际雇佣调整",
      "skill": "2.A",
      "rule": "A firm in perfectly competitive product and labor markets takes both P and W as given; if MRP < W at current employment, it must employ fewer workers（双完全竞争厂商只能接受既定 P 和 W；当最后一名工人 MRP < W 时必须裁减雇佣人数）。",
      "stem": "An orchard sells apples in a perfectly competitive product market for $4 per pound and hires pickers in a perfectly competitive labor market at an hourly wage of $24. If the last picker hired adds 5 pounds of apples per hour to total output, what action should the orchard take to maximize profit?",
      "clue": "5 pounds of apples per hour",
      "coach": "审题抓手：先算出最后一名采摘工每小时创造的 MRP（5 pounds of apples per hour × $4），再与每小时工资成本 $24 对比。特别注意题干强调产品市场和劳动市场【都是完全竞争】，思考果园有没有权力自行降薪或涨价？",
      "options": [
        "Employ more pickers until marginal product rises to 6 pounds per hour",
        "Employ fewer pickers until the marginal revenue product equals $24 per hour",
        "Lower the hourly wage paid to pickers from $24 to $20",
        "Raise the selling price of apples from $4.00 to $4.80 per pound",
        "Make no change because marginal product is still positive"
      ],
      "correct": 1,
      "explanation": "最后一名工人的边际收益产品 MRP = MPL × P = 5 × $4 = $20/小时，小于边际要素成本 MFC = W = $24/小时，说明雇佣该工人使每小时利润净减少 $4。由于果园在产品市场是价格接受者（不能提价至 $4.80，排除 D），在劳动市场是工资接受者（若降薪至 $20 将招不到任何工人，排除 C），唯一可行的利润最大化调整是减少雇佣工人数（Employ fewer pickers）：随着人数减少，边际收益递减规律逆向作用使留任边际工人的 MPL 回升至 6 磅/小时，直至 MRP = 6 × $4 = $24 = W，故 B 正确。"
    },
    {
      "term": "Least-cost input combination rule",
      "translation": "多要素成本最小化组合法则计算",
      "skill": "2.C",
      "rule": "To minimize the cost of producing a given output, compare MPL / PL with MPK / PK and use more of the input yielding higher marginal product per dollar（生产既定产量求成本最小化时，比较 MPL/PL 与 MPK/PK，多用每美元边际产量更高的要素、少用另一要素）。",
      "stem": "A warehouse currently employs labor at a wage of $15 per hour and rents sorting robots at $50 per hour to process a fixed daily target of packages. At the current input mix, the marginal product of labor is 60 packages per hour and the marginal product of a robot is 150 packages per hour. How should the firm adjust its inputs to minimize total cost for this target output?",
      "clue": "minimize total cost",
      "coach": "审题抓手：看到给定目标产量下 minimize total cost（成本最小化），立即列式计算两类投入的“每美元边际产量（MP / P_input）”：工人每花 $1 能分拣多少包裹？机器人每花 $1 能分拣多少包裹？谁的性价比更高？",
      "options": [
        "Make no changes because a robot's marginal product exceeds a worker's marginal product",
        "Employ fewer workers and rent more robots",
        "Employ fewer workers and rent fewer robots",
        "Employ more workers and rent more robots",
        "Employ more workers and rent fewer robots"
      ],
      "correct": 4,
      "explanation": "计算两种要素每花费 1 美元带来的边际产量：劳动的性价比 MPL / PL = 60 ÷ $15 = 4 个包裹/美元；分拣机器人的性价比 MPK / PK = 150 ÷ $50 = 3 个包裹/美元。由于 MPL / PL (4) > MPK / PK (3)，花在劳动力上的最后一美元产出效率更高。为在保持总包裹处理量不变的前提下降低总成本，仓库应当【增加雇佣工人、减少租用机器人】（随着 L ↑ 使 MPL ↓、K ↓ 使 MPK ↑，直至两者每美元边际产量相等），故 E 正确。A 掉入了只看绝对 MP (150 > 60) 而忽略要素单价的典型陷阱。"
    },
    {
      "term": "Monopolist hiring in a competitive labor market",
      "translation": "产品垄断厂商在完全竞争劳动市场的雇佣计算",
      "skill": "2.C",
      "rule": "When a firm has monopoly power in its output market, MRP must be computed as ΔTR / ΔL (not MP × P), and the wage-taking firm hires while MRP ≥ W（产品垄断厂商的 MRP 必须按总收益增量 ΔTR / ΔL 计算而非 MP × P，并在完全竞争要素市场雇佣至 MRP ≥ W）。",
      "stem": "A firm with monopoly power in its output market hires workers in a perfectly competitive labor market where the daily wage is $50 per worker. Based on the production and product-price schedule shown, what is the marginal revenue product of the third worker, and how many workers should the profit-maximizing firm employ?",
      "clue": "marginal revenue product of the third worker",
      "table": {
        "columns": [
          "Workers (L)",
          "Total Output (Units)",
          "Product Price ($ per Unit)"
        ],
        "rows": [
          [
            "0",
            "0",
            "$30"
          ],
          [
            "1",
            "10",
            "$26"
          ],
          [
            "2",
            "18",
            "$22"
          ],
          [
            "3",
            "24",
            "$19"
          ],
          [
            "4",
            "28",
            "$17"
          ]
        ]
      },
      "coach": "审题抓手：警惕大陷阱！该厂商在产品市场具有 monopoly power（产品单价随总销量增加而下降），因此绝不能用 MP × P 算 marginal revenue product of the third worker！请先在每行算出总收益 TR = Total Output × Product Price，再用相邻两行 TR 相减求每名工人的真实 MRP，最后与日薪 $50 比较。",
      "options": [
        "$60; 3 workers",
        "$60; 4 workers",
        "$114; 3 workers",
        "$114; 4 workers",
        "$456; 3 workers"
      ],
      "correct": 0,
      "explanation": "因产品价格随产量增加而递减，必须先计算各雇佣水平下的总收益 TR = Q × P：L = 0 时 TR = $0；L = 1 时 TR = 10 × $26 = $260（MRP₁ = $260）；L = 2 时 TR = 18 × $22 = $396（MRP₂ = $396 − $260 = $136）；L = 3 时 TR = 24 × $19 = $456（第 3 名工人的 MRP₃ = $456 − $396 = $60）；L = 4 时 TR = 28 × $17 = $476（MRP₄ = $476 − $456 = $20）。该厂商在完全竞争劳动市场按固定工资 MFC = W = $50 招人：前 3 名工人的 MRP（$260、$136、$60）均 ≥ $50，而第 4 名工人 MRP ($20) < $50，故应雇佣 3 名工人，A 正确。C、D 中的 $114 是误用竞争公式 MP₃ × P₃ = 6 × $19 算出的 VMP（未扣除前 18 件产品从 $22 降价到 $19 损失的 $54），若继续按错误公式算第 4 人（4 × $17 = $68 > $50）更会误选 4 人（D）。"
    }
  ],
  "micro:5.4": [
    {
      "term": "Monopsony equilibrium wage and employment",
      "translation": "独买市场最优雇佣人数与工资率读图",
      "skill": "2.A",
      "rule": "A profit-maximizing monopsonist hires Lm where MRP = MFC and pays the wage Wm located on the labor supply curve SL at Lm（利润最大化独买厂商在 MRP = MFC 处决定雇佣人数 Lm，并按 Lm 处劳动供给曲线 SL 的高度支付工资 Wm）。",
      "stem": "The diagram shows the labor market conditions facing a profit-maximizing monopsonist that cannot wage-discriminate. How many workers will the monopsonist hire, and what hourly wage rate will it pay?",
      "clue": "cannot wage-discriminate",
      "figure": "monopsony-wage-calc",
      "coach": "审题抓手：观察独买市场图中的三条线（MRP、MFC、SL）。先找利润最大化雇佣条件 MRP = MFC 的交点确定雇佣工人数 L；确定人数后千万别急着往左看纵轴——想一想吸引这批工人来上班只需要去哪条曲线上读最低必要工资？",
      "options": [
        "20 workers at an hourly wage of $24",
        "20 workers at an hourly wage of $14",
        "20 workers at an hourly wage of $18",
        "30 workers at an hourly wage of $18",
        "30 workers at an hourly wage of $24"
      ],
      "correct": 1,
      "explanation": "第一步定人数：独买厂商在边际收益产品等于边际要素成本（MRP = MFC）处实现利润最大化，图中 MRP 与 MFC 交于 L = 20（此时纵坐标 MFC = $24），故雇佣 20 名工人。第二步定工资：为吸引 20 名工人提供劳动，厂商只需支付劳动供给曲线 SL 在 L = 20 处对应的工资率，从交点垂直向下落到 SL 曲线可读出工资 W = $14/小时，故 B 正确。A（$24）是直接读取了 MRP = MFC 交点纵坐标的最高频失误；D（30 人，$18）是 SL 与 MRP 交点对应的完全竞争劳动市场基准结果。"
    },
    {
      "term": "Calculating monopsony marginal factor cost",
      "translation": "由劳动供给表计算独买厂商的边际要素成本",
      "skill": "2.C",
      "rule": "Total labor cost is L × W, so the Marginal Factor Cost of the nth worker is TC_L(n) − TC_L(n − 1) = W_n + (n − 1) × ΔW（总工资成本为 L × W，第 n 名工人的边际要素成本等于雇佣 n 人与 n−1 人的总工资支出之差）。",
      "stem": "A single coal-mining company is the sole employer of miners in an isolated mountain town and faces the daily labor supply schedule shown in the table. If the company must pay all employed miners the same daily wage, what is the marginal factor cost of hiring the fourth miner?",
      "clue": "fourth miner",
      "table": {
        "columns": [
          "Miners Supplied (L)",
          "Required Daily Wage ($)"
        ],
        "rows": [
          [
            "1",
            "$100"
          ],
          [
            "2",
            "$110"
          ],
          [
            "3",
            "$120"
          ],
          [
            "4",
            "$130"
          ],
          [
            "5",
            "$140"
          ]
        ]
      },
      "coach": "审题抓手：要求计算雇佣 fourth miner（第 4 名矿工）的边际要素成本 MFC。注意公司必须给所有在职矿工发相同的日薪：先算出雇佣 3 名矿工时的每日总工资账单（3 × $120），再算出雇佣 4 名矿工时的每日总工资账单（4 × $130），两者之差即为第 4 人的 MFC！",
      "options": [
        "$10",
        "$130",
        "$140",
        "$160",
        "$520"
      ],
      "correct": 3,
      "explanation": "雇佣 3 名矿工时，每人日薪 $120，总要素成本 TC_L(3) = 3 × $120 = $360；为招募第 4 名矿工，公司必须将日薪提高到 $130 并向全部 4 名矿工统一支付 $130，总要素成本变为 TC_L(4) = 4 × $130 = $520。因此，雇佣第 4 名矿工的边际要素成本 MFC(4) = $520 − $360 = $160（也可以拆解为：付给第 4 名新矿工的 $130 + 给前 3 名老矿工每人加薪 $10 的连带支出 $30 = $160），故 D 正确。B（$130）误把第 4 人的工资当成了 MFC；E（$520）是 4 人的总工资成本而非边际成本。"
    },
    {
      "term": "Binding minimum wage in monopsony",
      "translation": "独买市场设立有效最低工资的就业效应",
      "skill": "3.A",
      "rule": "Setting a minimum wage at the competitive equilibrium wage Wc flattens the monopsonist's MFC curve at Wc up to Lc, increasing employment from Lm to Lc（在独买市场将最低工资设为竞争均衡工资 Wc，会使 L ≤ Lc 区间的 MFC 变为高度 Wc 的水平线，促使就业量从 Lm 增加到 Lc）。",
      "stem": "An unregulated monopsonist currently hires 20 workers at an hourly wage of $14, while its marginal factor cost at 20 workers is $24 and its marginal revenue product curve intersects the market labor supply curve at 30 workers and a wage of $18. If the government imposes a binding minimum wage of $18 per hour, how will employment at this firm change?",
      "clue": "binding minimum wage of $18",
      "coach": "审题抓手：小心不要套用完全竞争市场的结论！本题是独买雇主（原先招 20 人、付 $14），政府设定了 binding minimum wage of $18（恰好等于 MRP 与 SL 相交的竞争工资 $18，此时有 30 名工人愿意工作）。想一想：在招满 30 人之前，每多招 1 人还用不用给老员工额外加薪？新的 MFC 等于多少？",
      "options": [
        "Employment will decrease below 20 workers because higher wages reduce the quantity of labor demanded.",
        "Employment will remain unchanged at 20 workers, while the firm's profit decreases.",
        "Employment will increase from 20 workers to 30 workers.",
        "Employment will increase above 30 workers because more workers enter the labor force.",
        "Employment will fall to zero because the minimum wage exceeds the original $14 wage."
      ],
      "correct": 2,
      "explanation": "当政府对独买市场设定 $18/小时的有效最低工资时，在劳动供给曲线 SL 达到 $18 对应的 30 名工人之前（0 < L ≤ 30），厂商每雇佣一名工人都只需统一支付法定最低工资 $18，不再存在“多招一人就得给老员工普涨工资”的额外边际惩罚。因此，0 到 30 人区间内厂商的新边际要素成本曲线变为水平线 MFC = $18；由于 MRP 与 SL 恰好交于 (L = 30, W = $18)，意味着在 L = 30 处 MRP = $18 = 新 MFC（超过 30 人后须按原 SL 提薪，MFC 跃升至 $18 以上而大于 MRP）。故独买厂商的利润最大化雇佣人数从 20 人【增加到 30 人】，实现了完全竞争就业水平，C 正确。"
    }
  ],
  "micro:6.1": [
    {
      "term": "Conditions for socially efficient market equilibrium",
      "translation": "自由市场自动实现社会最优的前提条件",
      "skill": "1.A",
      "rule": "An unregulated market achieves social efficiency (MSB = MSC) only under perfect competition with rival/excludable goods, symmetric information, and zero externalities（不受干预的市场仅在完全竞争、私人物品、信息对称且所有外部成本与外部收益均为零时才能自动达成 MSB = MSC）。",
      "stem": "Under which of the following conditions will an unregulated private market equilibrium automatically achieve the socially optimal allocation of resources?",
      "clue": "socially optimal allocation",
      "coach": "审题抓手：回想 MPB = MPC 何时才能与社会最优条件 MSB = MSC 完全重合？既不能有拉低产量的垄断势力（MR < P），也不能有任何未内部化的外部成本（MEC）或外部收益（MEB），还要排除公共物品搭便车与信息不对称。",
      "options": [
        "The market is perfectly competitive, information is symmetric, and all costs and benefits are fully internalized by buyers and sellers.",
        "A single-price monopolist equates marginal revenue with marginal private cost and earns positive economic profit.",
        "Firms in a competitive industry impose uncompensated pollution costs on downstream residents.",
        "The good is nonexcludable and nonrival, allowing consumers to enjoy it without paying.",
        "The government imposes a binding price ceiling below the competitive market-clearing price."
      ],
      "correct": 0,
      "explanation": "社会最优配置（Socially optimal allocation）要求在均衡产量处满足 MSB = MSC。当市场为完全竞争（P = MC）、信息对称且所有社会成本与社会收益均由买卖双方完全内部化（即 MEC = 0 且 MEB = 0，使 MSB = MPB、MSC = MPC）时，私人均衡 MPB = MPC 自动等价于 MSB = MSC，社会总剩余最大化，故 A 正确。B 因垄断市场势力导致 P > MC（产出不足）；C 存在生产负外部性导致 MSC > MPC（产出过剩）；D 为纯公共物品，搭便车问题导致私人供给严重不足；E 对有效竞争市场加强制价格上限会造成短缺与无谓损失。"
    },
    {
      "term": "Marginal cost-benefit analysis of pollution abatement",
      "translation": "污染治理的社会最优边际判据",
      "skill": "1.C",
      "rule": "Economic efficiency requires reducing pollution up to the point where the marginal social benefit of cleaner water/air equals the marginal social cost of abatement（经济效率要求将污染减排推进至多减排一单位的边际社会收益等于边际减排社会成本之处）。",
      "stem": "A riverside paper mill emits chemical runoff that imposes cleanup costs on downstream towns. From the standpoint of economic efficiency, environmental policymakers should require the mill to reduce emissions up to the point where",
      "clue": "reduce emissions",
      "coach": "审题抓手：站在经济效率（Economic efficiency）与边际分析（Marginal analysis）的视角评估 reduce emissions（污染减排）：千万警惕带有 total（总量相等）、zero（零排放）或 maximized（边际量最大化）字眼的经典干扰项！",
      "options": [
        "chemical runoff into the river is completely eliminated to zero",
        "the total social benefit of cleaner water equals the total social cost of abatement",
        "the marginal social benefit of cleaner water is maximized",
        "the marginal social benefit of an additional unit of emissions reduction equals its marginal social cost",
        "the paper mill's accounting profit is reduced to zero"
      ],
      "correct": 3,
      "explanation": "经济学家运用边际成本—收益分析评估治污政策：只要多削减 1 单位排放物为下游居民带来的边际社会收益（MSB of abatement）大于削减该单位排放物所需的边际社会成本（MSC of abatement），减排就能增加社会净福利；一旦减排过度使 MSC > MSB，继续追求“零排放”反而会浪费社会资源。因此社会最优减排量应停在边际减排社会收益等于边际减排社会成本处，故 D 正确。A 追求零污染忽略了极高昂的边际治污成本；B 混淆了总量相等（Total benefit = Total cost 意味着净收益归零！）与边际量相等（Marginal benefit = Marginal cost 最大化净收益）。"
    },
    {
      "term": "Private equilibrium vs. socially optimal output schedule",
      "translation": "由边际收益与成本表求解私人产量与社会最优产量",
      "skill": "2.C",
      "rule": "Unregulated market output equates MPB = MPC, whereas socially optimal output equates MSB (= MPB + MEB) = MSC (= MPC + MEC)（自由市场产量由 MPB = MPC 决定，社会最优产量由 MSB = MPB + MEB 等于 MSC = MPC + MEC 决定）。",
      "stem": "The table shows the marginal private benefit, marginal external benefit, and marginal private cost schedules for annual flu vaccinations in a community where production generates zero external costs. What are the unregulated private market equilibrium quantity and the socially optimal quantity?",
      "clue": "zero external costs",
      "table": {
        "columns": [
          "Quantity (Hundreds)",
          "Marginal Private Benefit ($)",
          "Marginal External Benefit ($)",
          "Marginal Private Cost ($)"
        ],
        "rows": [
          [
            "1",
            "$26",
            "$8",
            "$10"
          ],
          [
            "2",
            "$22",
            "$8",
            "$14"
          ],
          [
            "3",
            "$18",
            "$8",
            "$18"
          ],
          [
            "4",
            "$14",
            "$8",
            "$22"
          ],
          [
            "5",
            "$10",
            "$8",
            "$26"
          ]
        ]
      },
      "coach": "审题抓手：题干说明 zero external costs（MEC = $0），因此最后一列 MPC 同时也是边际社会成本 MSC。分两步核对表格：① 私人市场只看消费者自己的 MPB 与厂商的 MPC 何时相等；② 社会最优需要把每行的 MPB + MEB 相加得到 MSB，再看哪一行 MSB = MSC！",
      "options": [
        "2 hundred; 3 hundred",
        "3 hundred; 2 hundred",
        "3 hundred; 3 hundred",
        "4 hundred; 3 hundred",
        "3 hundred; 4 hundred"
      ],
      "correct": 4,
      "explanation": "① 求不受干预的私人市场均衡产量 Qm：私人消费者与诊所只考虑各自的边际私人收益与边际私人成本（MPB = MPC），查表可见在 Q = 3（百支）处，MPB = $18 = MPC，故私人均衡产量为 3 hundred。② 求社会最优产量 Qopt：因无外部成本（MEC = 0），MSC = MPC；而每支疫苗有 $8 的边际外部收益，逐行计算 MSB = MPB + MEB：Q = 1 时 $34 > $10；Q = 2 时 $30 > $14；Q = 3 时 $26 > $18；Q = 4 时 MSB = $14 + $8 = $22，恰好等于该行 MSC = $22；Q = 5 时 MSB ($18) < MSC ($26)。故社会最优产量为 4 hundred，E 正确。"
    }
  ],
  "micro:6.2": [
    {
      "term": "Pigouvian tax and deadweight loss calculation",
      "translation": "负外部性无谓损失与最优庇古税读图计算",
      "skill": "2.C",
      "rule": "With a negative production externality, DWL = 0.5 × MEC × (Qm − Qopt), and the corrective per-unit Pigouvian tax equals the vertical gap MEC = MSC − MPC at Qopt（生产负外部性的无谓损失为 0.5 × MEC × (Qm − Qopt)，最优庇古从量税等于 Qopt 处 MSC 与 MPC 的垂直间距 MEC）。",
      "stem": "The graph illustrates a competitive industry whose production process generates a negative externality. What is the deadweight loss at the unregulated market equilibrium quantity of 50 units, and what per-unit Pigouvian tax would achieve the socially optimal output of 35 units?",
      "clue": "per-unit Pigouvian tax",
      "figure": "externality-msc-calc",
      "coach": "审题抓手：仔细读图中的两个关键数值：① MSC 与 MPC 两条成本线之间的垂直距离（MEC = $6）；② 私人均衡（Qm = 50, Pm = $14）与社会最优（Qopt = 35, Popt = $18）的产量差。算 per-unit Pigouvian tax 时切记：要把整条 MPC 向上推高多少美元才能与 MSC 重合？千万别误用 Popt − Pm！",
      "options": [
        "$30; $4 per unit",
        "$45; $4 per unit",
        "$45; $6 per unit",
        "$90; $6 per unit",
        "$90; $4 per unit"
      ],
      "correct": 2,
      "explanation": "① 计算无谓损失（DWL）：不受干预的私人市场在 MPB = MPC 处生产 Qm = 50，超过社会最优产量 Qopt = 35 共 15 个单位；图中 MSC 与 MPC 的垂直间距（边际外部成本 MEC）为 $6/单位，故无谓损失三角形面积 DWL = 0.5 × $6 × (50 − 35) = $45。② 计算最优庇古从量税：为使厂商的边际私人成本曲线上移并与边际社会成本曲线重合（MPC + Tax = MSC），从量税额必须等于 Qopt 处的边际外部成本 MEC = $6/单位，故 C 正确。B 中的 $4/单位是误拿 Popt − Pm ($18 − $14 = $4，仅代表转嫁给买方的税负部分) 当成了总从量税额；D 算三角形面积时漏乘了 1/2。"
    },
    {
      "term": "Positive consumption externality and corrective subsidy",
      "translation": "消费正外部性的均衡不等式与补贴政策",
      "skill": "1.D",
      "rule": "When consumption generates a positive externality (MSB > MPB) with no production externality (MSC = MPC), at the unregulated equilibrium Qm we have MSB > MSC, requiring a per-unit subsidy（消费正外部性在自由市场均衡 Qm 处满足 MPB = MPC = MSC 且 MSB > MPB，故必有 MSB > MSC，需发放从量补贴）。",
      "stem": "Assume that the consumption of immunizations generates substantial spillover benefits to non-consumers while production involves no external costs. At the unregulated competitive market equilibrium quantity, which relationship holds true and what policy restores allocative efficiency?",
      "clue": "spillover benefits",
      "coach": "审题抓手：疫苗消费带来 spillover benefits（消费正外部性 ⇒ MSB > MPB），而生产无外部成本（MSC = MPC）。在自由市场均衡 Qm 处，私人买卖双方已经令 MPB = MPC——代入前面两个关系式，推导出 Qm 处 MSB 与 MSC 谁大谁小，以及应该征税还是补贴？",
      "options": [
        "Marginal social benefit is less than marginal social cost; impose a per-unit excise tax on consumers.",
        "Marginal social benefit exceeds marginal social cost; provide a per-unit subsidy to consumers or producers.",
        "Marginal private cost exceeds marginal social cost; provide a lump-sum subsidy to producers.",
        "Marginal social benefit equals marginal social cost; no government intervention is needed.",
        "Marginal private benefit exceeds marginal social benefit; impose a binding price floor."
      ],
      "correct": 1,
      "explanation": "免疫接种产生消费正外部性，意味着在任一产量下边际社会收益均高于边际私人收益（MSB = MPB + MEB > MPB）；同时生产无外部成本，故 MSC = MPC。在不受干预的竞争市场均衡产量 Qm 处，私人行为令 MPB = MPC = MSC，结合 MSB > MPB 可推知在 Qm 处必然有【边际社会收益大于边际社会成本（MSB > MSC）】，表明市场均衡接种量低于社会最优水平（Qm < Qopt）。政府向消费者发放消费补贴/代金券（上移 MPB 至 MSB）或向生产者发放从量补贴（下移 MPC），均可将均衡数量提升至 Qopt，恢复配置效率，故 B 正确。"
    },
    {
      "term": "Coase theorem bargaining conditions",
      "translation": "科斯定理私人协商解决外部性的前提",
      "skill": "1.B",
      "rule": "According to the Coase theorem, private parties can bargain to an efficient outcome without government intervention if property rights are clearly defined and transaction costs are negligible（科斯定理表明，只要产权界定清晰且交易成本极低，私人双方无需政府干预即可通过自愿协商达成社会最优结果）。",
      "stem": "A commercial bakery's early-morning delivery trucks disturb guests sleeping at an adjacent boutique inn. According to the Coase theorem, under what conditions can the bakery and the inn reach the socially efficient level of early-morning deliveries without government taxes or mandates?",
      "clue": "Coase theorem",
      "coach": "审题抓手：直击 Coase theorem（科斯定理）的两大核心理论前提！特别注意甄别一个常见陷阱：科斯定理要求产权【必须归受害者所有】，还是【只要明确界定归任意一方所有】即可达成有效率的结果？",
      "options": [
        "Property rights over quiet morning hours are clearly assigned to either party and bargaining transaction costs are negligible.",
        "Legal rights are assigned exclusively to the injured boutique inn and government mediators set a binding price floor.",
        "Both businesses operate as single-price monopolies with identical marginal cost curves.",
        "Transaction costs exceed the external noise damages imposed on the inn's guests.",
        "Early-morning quiet is classified as a rival and excludable private good sold in a competitive market."
      ],
      "correct": 0,
      "explanation": "科斯定理（Coase theorem）指出，外部性之所以导致市场失灵，根源在于产权模糊或协商成本过高；当涉及方人数很少（仅面包房与隔壁旅馆两家）、法律将清晨安静权或通行权明确界定给【其中任意一方】（Clearly assigned to either party）且谈判交易成本极低（Negligible transaction costs）时，双方可通过自愿补偿交易自行达成社会最优的凌晨配送安排，无需政府征税或行政管制，故 A 正确。B 错在科斯定理的效率结论并不要求初始产权只能判给受害方（产权归属只影响收入分配，不影响最终效率）；D 中高昂交易成本恰恰会使科斯谈判彻底失败。"
    }
  ],
  "micro:6.3": [
    {
      "term": "Pure public goods and the free-rider problem",
      "translation": "纯公共物品与搭便车问题成因",
      "skill": "1.B",
      "rule": "Pure public goods are nonexcludable and nonrival; nonexcludability creates the free-rider problem, causing competitive markets to underproduce them（纯公共物品具有非排他性与非竞争性；非排他性诱发搭便车行为，使私人竞争市场供给严重不足）。",
      "stem": "Why does an unregulated competitive market fail to supply the socially optimal number of citywide tsunami-warning sirens?",
      "clue": "tsunami-warning sirens",
      "coach": "审题抓手：分析 tsunami-warning sirens（全城海啸警报器）的物理属性：警报拉响时，私企能不能捂住未交费市民的耳朵（排他性）？多一个人听到警报会不会减弱别人听到的音量（竞争性）？由此引发了什么消费者投机心理？",
      "options": [
        "Tsunami-warning sirens are rival in consumption, leading residents to overconsume warning signals.",
        "Installing sirens generates negative production externalities that exceed their marginal social benefit.",
        "Private firms face diseconomies of scale that make siren manufacturing technologically impossible.",
        "Sirens are nonexcludable and nonrival, giving residents an incentive to free ride rather than pay voluntarily.",
        "The marginal social benefit of warning sirens is zero whenever no tsunami occurs."
      ],
      "correct": 3,
      "explanation": "全城海啸警报器是典型的纯公共物品（Pure public good）：一旦警报鸣响，既无法阻止未付费居民听到警报避险（非排他性 Nonexcludable），一人听到警报也不会减少其他人同时获取警报信息（非竞争性 Nonrival）。正因为非排他性，每个居民都有动机充当搭便车者（Free rider），指望他人出资而自己免费受益，导致私人企业在市场上收不到足够费用而供给不足甚至零供给，必须由政府用税收提供，故 D 正确。A 混淆了纯公共物品与公共资源（Common resources）。"
    },
    {
      "term": "Common resources and Tragedy of the Commons",
      "translation": "公共资源属性与公地悲剧后果",
      "skill": "1.C",
      "rule": "Common resources are rival in consumption and nonexcludable, leading rational self-interested users to overconsume them beyond the socially optimal level（公共资源具有消费竞争性与非排他性，导致理性个体过度捕捞/开采，超出社会最优水平）。",
      "stem": "Bluefin tuna swimming in unowned international ocean waters are best classified as which category of economic good, and what market outcome typically results without government quotas or property rights?",
      "clue": "unowned international ocean waters",
      "coach": "审题抓手：聚焦 unowned international ocean waters（无产权归属的公海）里的野生蓝鳍金枪鱼：任何渔船都能开进去捕捞（排他吗？），但甲船捞走一条鱼，乙船能捞到的鱼就少一条（竞争吗？）。这种组合属于哪类物品？会导致少产还是滥捕？",
      "options": [
        "Pure public good; severe underharvesting due to the free-rider problem",
        "Private good; allocatively efficient harvesting where marginal social benefit equals marginal social cost",
        "Artificially scarce club good; monopolistic underharvesting and high consumer prices",
        "Common resource; severe underharvesting because fishing fleets wait for others to invest",
        "Common resource; overharvesting and stock depletion beyond the socially optimal quantity"
      ],
      "correct": 4,
      "explanation": "无主公海中的野生蓝鳍金枪鱼具有【非排他性】（Nonexcludable，公海开放准入，难以阻止各国渔船捕捞）和【消费竞争性】（Rival in consumption，一艘船捕获的金枪鱼直接减少其他渔船可捕获的数量），属于典型的公共资源（Common resource）。在缺乏产权界定或捕捞配额规制时，每艘渔船独享捕鱼收益却将鱼群枯竭的外部成本转嫁给所有渔民（MSC > MPC），引发“公地悲剧（Tragedy of the Commons）”，导致过度捕捞（Overharvesting，Qm > Qopt）与渔业资源枯竭，故 E 正确。"
    },
    {
      "term": "Vertical summation of public good demand",
      "translation": "公共物品边际社会收益纵向加总计算",
      "skill": "2.C",
      "rule": "Because a pure public good is nonrival, Marginal Social Benefit equals the vertical sum of all individuals' marginal benefits at each unit (MSB = ΣMBi), and optimal output satisfies MSB ≥ MC（纯公共物品具有非竞争性，每单位的边际社会收益等于全体受益者边际收益的纵向金额之和 MSB = ΣMBi，社会最优数量满足 MSB ≥ MC）。",
      "stem": "Alice and Ben are the only two homeowners on a dark residential lane, and their individual marginal benefit schedules for installing nonrival, nonexcludable streetlights are shown in the table. If the marginal cost of installing each streetlight is a constant $300, how many streetlights would be purchased individually without coordination, and what is the socially optimal number of streetlights?",
      "clue": "constant $300",
      "table": {
        "columns": [
          "Streetlight (Unit)",
          "Alice's Marginal Benefit ($)",
          "Ben's Marginal Benefit ($)"
        ],
        "rows": [
          [
            "1st",
            "$240",
            "$180"
          ],
          [
            "2nd",
            "$200",
            "$140"
          ],
          [
            "3rd",
            "$160",
            "$100"
          ],
          [
            "4th",
            "$110",
            "$60"
          ]
        ]
      },
      "coach": "审题抓手：每盏路灯安装成本为 constant $300。分两问计算：① 若两人各自独立买单、不协调分摊，看看 Alice 或 Ben 有没有谁单独对第 1 盏灯的估值就达到 $300？② 路灯具有非竞争性（一盏灯同时照亮两家），求社会最优数量时应将同一行两人的边际收益相加得到 MSB，再与 $300 比较！",
      "options": [
        "0 streetlights privately; 1 streetlight socially optimal",
        "0 streetlights privately; 2 streetlights socially optimal",
        "1 streetlight privately; 2 streetlights socially optimal",
        "0 streetlights privately; 3 streetlights socially optimal",
        "2 streetlights privately; 2 streetlights socially optimal"
      ],
      "correct": 1,
      "explanation": "① 求无协调私人购买量：第 1 盏路灯的边际成本 MC = $300，而 Alice 的最高个人边际收益仅为 $240（< $300），Ben 的最高个人边际收益仅为 $180（< $300），两人单独购买第 1 盏灯都会净亏损，且存在搭便车动机，因此私人市场独立购买数量为 0 盏。② 求社会最优数量：路灯是非竞争性纯公共物品，同一盏灯由两户同时享用，故边际社会收益等于两人边际收益的纵向加总（MSB = MB_Alice + MB_Ben）：第 1 盏 MSB = $240 + $180 = $420 ≥ $300；第 2 盏 MSB = $200 + $140 = $340 ≥ $300；第 3 盏 MSB = $160 + $100 = $260 < $300；第 4 盏 MSB = $110 + $60 = $170 < $300。因此社会最优安装数量为 2 盏，故 B 正确。"
    }
  ],
  "micro:6.4": [
    {
      "term": "Lump-sum tax on a single-price monopolist",
      "translation": "一次性总付税对垄断厂商短期产量、价格与利润的影响",
      "skill": "3.A",
      "rule": "A lump-sum tax increases fixed cost (shifting AFC and ATC upward) without affecting Marginal Cost or Marginal Revenue, leaving short-run Q* and P* unchanged while reducing economic profit（一次性总付税只增加固定成本使 ATC 上移，不改变 MC 与 MR，因此短期均衡产量与价格均不变，仅经济利润等额减少）。",
      "stem": "A profit-maximizing single-price monopolist is currently earning $50,000 in short-run economic profit when the city imposes an annual $10,000 lump-sum business license tax. How will the monopolist's profit-maximizing output, price, and economic profit change in the short run?",
      "clue": "lump-sum business license tax",
      "coach": "审题抓手：圈出题眼 lump-sum business license tax（一次性定额营业执照税）！想一想：定额税跟生产多少件产品有关吗？它会移动边际成本曲线 MC 吗？既然原利润高达 $50,000，交完 $10,000 税后厂商还会照常营业，那么 MR = MC 的交点位置变不变？",
      "options": [
        "Output decreases, price increases, and economic profit decreases by less than $10,000.",
        "Output decreases, price increases, and economic profit remains unchanged at $50,000.",
        "Output remains unchanged, price remains unchanged, and economic profit decreases to $40,000.",
        "Output increases to spread fixed costs, price decreases, and economic profit decreases to $40,000.",
        "Output remains unchanged, price increases to pass on the tax, and economic profit remains $50,000."
      ],
      "correct": 2,
      "explanation": "每年 $10,000 的一次性总付执照税（Lump-sum tax）属于不随产量变化的固定成本（Fixed cost），它只会使平均固定成本（AFC）与平均总成本（ATC）向上移动，而对边际成本（MC）和边际收益（MR）毫无影响。由于交税后厂商仍赚取 $40,000 正经济利润而不会停产，其短期利润最大化条件 MR = MC 对应的最优产量 Q* 保持不变，由需求曲线决定的最优售价 P* 也保持不变（无法通过提价转嫁给消费者），全部 $10,000 税款直接从经济利润中扣除，使经济利润降至 $40,000，故 C 正确。A 混淆了从量税（Per-unit tax）与一次性总付税。"
    },
    {
      "term": "Marginal-cost pricing of a natural monopoly",
      "translation": "自然垄断的边际成本定价规制与总付补贴配套",
      "skill": "3.B",
      "rule": "In a natural monopoly with continually declining ATC, MC lies below ATC; regulating price at P = MC achieves allocative efficiency but causes economic losses requiring a lump-sum subsidy（自然垄断在 ATC 持续下降区间必有 MC < ATC；按 P = MC 规制可达成配置效率但会使企业亏损，长期须配套一次性总付补贴）。",
      "stem": "Public utility regulators impose a binding price ceiling on a natural monopoly water provider, requiring it to set price equal to marginal cost (P = MC) in a range where average total cost is continually declining. What is the effect of this regulation on allocative efficiency and the utility's long-run survival?",
      "clue": "continually declining",
      "coach": "审题抓手：抓住自然垄断的核心几何特征——平均总成本 ATC continually declining（持续下降，处于规模经济区间）。回忆成本曲线铁律：当 ATC 下降时，MC 在 ATC 的上方还是下方？由此判断强制令 P = MC 时，价格 P 跟 ATC 谁大谁小？企业赚还是亏？",
      "options": [
        "The market achieves allocative efficiency, but the utility incurs an economic loss and requires a lump-sum subsidy to remain operating in the long run.",
        "The market achieves allocative efficiency, and the utility earns zero economic profit without needing any government subsidy.",
        "Deadweight loss increases compared with an unregulated monopoly, and the utility earns positive economic profit.",
        "The utility achieves productive efficiency at minimum average total cost and breaks even in the long run.",
        "A market shortage of water arises because marginal cost exceeds average total cost in a natural monopoly."
      ],
      "correct": 0,
      "explanation": "① 配置效率效应：将价格上限设定在需求曲线与边际成本曲线交点（P = MC），令消费者对最后一单位水的边际评价恰好等于其生产的边际成本（MSB = MSC），完全消除了垄断无谓损失，实现了配置效率（Allocative efficiency）。② 长期存续效应：由于自然垄断在相关产量区间内平均总成本（ATC）持续下降（Continually declining），根据边际拉动平均法则，边际成本曲线必然位于平均总成本曲线下方（MC < ATC）。因此 P = MC < ATC，水务公司每卖一单位水都处于经济亏损状态；若无政府发放一次性总付补贴（Lump-sum subsidy）弥补亏损，企业在长期将退出市场，故 A 正确。B 描述的是公平回报定价（P = ATC）下的零经济利润特征（但 P = ATC 并未实现完全的配置效率）。"
    },
    {
      "term": "Binding price ceiling: monopoly vs. perfect competition",
      "translation": "有效价格上限在垄断与完全竞争市场中的相反产出效应",
      "skill": "1.D",
      "rule": "Setting a binding price ceiling where D intersects MC in a single-price monopoly increases quantity sold and eliminates deadweight loss, whereas setting a binding price ceiling below Pe in a perfectly competitive market decreases quantity sold and creates a shortage and deadweight loss（在单一定价垄断中将价格上限设于 D = MC 处能扩大成交量并消除无谓损失，而在完全竞争市场中设有效价格上限则会减少成交量并产生短缺与无谓损失）。",
      "stem": "How does imposing a binding price ceiling set at the price where the market demand curve intersects the marginal cost curve affect equilibrium quantity sold and allocative efficiency in an unregulated single-price monopoly compared with imposing a binding price ceiling below equilibrium price in a perfectly competitive market?",
      "clue": "where the market demand curve intersects the marginal cost curve",
      "coach": "审题抓手：这是 CED 核心跨市场结构对比题（POL-4.A.3）！分别想两张图：① 单一定价垄断原本限产在 Qm < Qc（Pm > MC），把价格上限压到 where the market demand curve intersects the marginal cost curve（P = MC）时，产量是变多还是变少？② 完全竞争原本已经在 Pe = MC，再往下压价格上限时，卖家供给量怎么变？",
      "options": [
        "Quantity sold decreases and deadweight loss increases in both the monopoly and the perfectly competitive market.",
        "Quantity sold increases and deadweight loss is eliminated in both the monopoly and the perfectly competitive market.",
        "In the monopoly, quantity sold decreases and a shortage arises; in the perfectly competitive market, quantity sold increases toward the socially optimal output.",
        "In the monopoly, quantity sold remains unchanged while profit falls; in the perfectly competitive market, quantity sold remains unchanged while consumer surplus rises.",
        "In the monopoly, quantity sold increases to the allocatively efficient level and deadweight loss is eliminated; in the perfectly competitive market, quantity sold decreases, creating a shortage and deadweight loss."
      ],
      "correct": 4,
      "explanation": "有效价格上限的经济后果取决于市场原本是否存在市场势力扭曲：① 在未受规制的单一定价垄断中，厂商原本限产在 MR = MC 对应的 Qm（< 社会最优 Qc）并收取 Pm > MC；当政府把价格上限精准设定在需求曲线与边际成本曲线交点（Pc = MC）时，垄断厂商在 0 到 Qc 区间内面对水平边际收益 MR = Pc，从而将产量扩大至配置有效水平 Qc，彻底消除垄断无谓损失且无短缺。② 在无外部性的完全竞争市场中，市场原本已处于配置有效的 Pe = MC（Qe）；施加低于 Pe 的有效价格上限会迫使厂商沿供给曲线减产（Qs < Qe < Qd），导致实际成交量下降，产生市场短缺和无谓损失，故 E 正确。"
    }
  ],
  "micro:6.5": [
    {
      "term": "Interpreting Lorenz curves across countries",
      "translation": "跨国洛伦兹曲线收入份额解读与基尼系数高低对比",
      "skill": "2.A",
      "rule": "On a Lorenz curve passing through (H%, I%), the lowest-earning H% of households receive I% of total income while the highest-earning (100 − H)% receive (100 − I)%; a curve bowed further from the 45-degree line indicates greater inequality and a higher Gini coefficient, without revealing real GDP per capita（洛伦兹曲线过 (H%, I%) 表示底层 H% 家庭获 I% 收入、顶层 (100−H)% 家庭获 (100−I)% 收入；离 45° 线越远的曲线不平等程度与基尼系数越高，但不反映人均 GDP 高低）。",
      "stem": "The Lorenz curve diagram displays the pre-tax income distributions for Country A and Country B. Based on the diagram, which of the following statements must be true?",
      "clue": "Country A and Country B",
      "figure": "lorenz-gini-calc",
      "coach": "审题抓手：按 CED 读图两步走：① 在横轴 60% 家庭处向上读 Country A（35%）与 Country B（15%）的累计收入占比——注意横轴是从低收入往高收入累计，换算“最高收入 40% 家庭”要用 100% 做减法！② 观察 Country A 和 Country B 哪条曲线向右下角弯曲得离 45° 线更远，从而判断谁的基尼系数更高，同时排除偷换“人均 GDP 绝对水平”的陷阱选项！",
      "options": [
        "In Country B, the highest-earning 60 percent of households receive 15 percent of total income, and Country B has a lower Gini coefficient than Country A.",
        "Country A has a higher real GDP per capita and fewer households living below the poverty line than Country B.",
        "In Country A, the lowest-earning 60 percent of households receive 65 percent of total income, and Country A has greater income inequality than Country B.",
        "In Country B, the highest-earning 40 percent of households receive 85 percent of total income, and Country B has a higher Gini coefficient than Country A.",
        "Country A has achieved perfect income equality with a Gini coefficient of zero because its Lorenz curve lies closer to the 45-degree line than Country B's."
      ],
      "correct": 3,
      "explanation": "第一步读取坐标并换算顶层收入份额：图中横轴 60%（按收入从低到高累计的底层 60% 家庭）在 Country B 洛伦兹曲线上对应的纵坐标为 15%，意味着 Country B 收入最低的 60% 家庭仅获得全国总收入的 15%，因此收入最高的 40%（= 100% − 60%）家庭获得了剩余 85%（= 100% − 15%）的总收入。第二步比较不平等程度与基尼系数：Country B 的洛伦兹曲线位于外侧，比 Country A（过 60%, 35%）弯曲得离 45° 绝对平均线更远，说明 Country B 的收入分配更不平等，其基尼系数高于 Country A，故 D 正确。A 把底层 60% 误读成顶层 60% 且颠倒了基尼系数大小；B 混淆了相对分配比例与人均实际 GDP 绝对水平；C 误把顶层 40% 的 65% 份额安在底层 60% 头上；E 错误，只有洛伦兹曲线与 45° 对角线完全重合时基尼系数才为 0。"
    },
    {
      "term": "Classifying progressive and regressive taxes",
      "translation": "由收入与纳税额表判定累进税与累退税",
      "skill": "2.C",
      "rule": "A tax is progressive if the average tax rate (Tax Paid / Income) rises as income rises, and regressive if the average tax rate falls as income rises—even when dollar tax paid increases（平均税率随收入升高而递增为累进税，平均税率随收入升高而递减为累退税——即便高收入者缴纳的绝对美元金额更多）。",
      "stem": "The table reports annual household income and the total dollar amount of tax paid by three households under Tax X and Tax Y. How are Tax X and Tax Y classified by economists?",
      "clue": "Tax X and Tax Y classified",
      "table": {
        "columns": [
          "Household Annual Income",
          "Tax X Paid ($)",
          "Tax Y Paid ($)"
        ],
        "rows": [
          [
            "$25,000",
            "$2,000",
            "$1,500"
          ],
          [
            "$50,000",
            "$6,000",
            "$2,000"
          ],
          [
            "$100,000",
            "$18,000",
            "$2,500"
          ]
        ]
      },
      "coach": "审题抓手：判断 Tax X and Tax Y classified（税制分类）时，千万不要被 Tax Y 的美元金额从 $1,500 涨到 $2,500 迷惑！请用【纳税额 ÷ 家庭年收入】逐行算出每个家庭在 Tax X 和 Tax Y 下的平均税率百分比，看百分比随收入增加是升还是降！",
      "options": [
        "Tax X is progressive, and Tax Y is progressive.",
        "Tax X is progressive, and Tax Y is regressive.",
        "Tax X is proportional, and Tax Y is regressive.",
        "Tax X is regressive, and Tax Y is progressive.",
        "Tax X is progressive, and Tax Y is proportional."
      ],
      "correct": 1,
      "explanation": "逐档计算平均税率（Average Tax Rate = 税额 ÷ 年收入）：① 对于 Tax X：$2,000 ÷ $25,000 = 8%；$6,000 ÷ $50,000 = 12%；$18,000 ÷ $100,000 = 18%。随着家庭收入升高，平均税率从 8% 递增至 18%，故 Tax X 为累进税（Progressive tax）。② 对于 Tax Y：$1,500 ÷ $25,000 = 6%；$2,000 ÷ $50,000 = 4%；$2,500 ÷ $100,000 = 2.5%。尽管高收入家庭缴纳的绝对美元数更多（$2,500 > $1,500），但税款占收入的百分比随收入升高从 6% 递减至 2.5%，故 Tax Y 为累退税（Regressive tax），B 正确。A 掉入了只看纳税绝对金额递增就误判为累进税的高频陷阱。"
    },
    {
      "term": "Wealth vs. income and redistribution policies",
      "translation": "财富与收入概念辨析及再分配政策效应",
      "skill": "3.A",
      "rule": "Wealth is a stock of net assets at a point in time whereas income is a flow of earnings per period; progressive income taxes combined with means-tested transfers shift the Lorenz curve inward toward the 45-degree line（财富是时点净资产存量，收入是时期收益流量；累进所得税配合低收入转移支付会使洛伦兹曲线向 45° 均等线内移）。",
      "stem": "Which of the following correctly distinguishes household wealth from household income and identifies a fiscal policy that shifts a nation's post-tax, post-transfer Lorenz curve inward toward the 45-degree line of equality?",
      "clue": "45-degree line of equality",
      "coach": "审题抓手：本题包含两个并列考点：① 区分 Wealth（财富）与 Income（收入）哪个是时点存量（Stock，资产减负债）、哪个是年度流量（Flow，当期挣得的工资利息等）；② 找出能缩小贫富差距、把洛伦兹曲线推向 45-degree line of equality 的再分配财政政策！",
      "options": [
        "Wealth is an accumulated stock of assets minus liabilities whereas income is an annual flow of earnings; expanding means-tested transfer payments funded by a progressive income tax.",
        "Wealth is an annual flow of wages and dividends whereas income is an accumulated stock of real estate; replacing progressive income taxes with a uniform sales tax on groceries.",
        "Wealth is an accumulated stock of assets minus liabilities whereas income is an annual flow of earnings; imposing a national excise tax on food and household utilities.",
        "Wealth and income are both annual flow variables; eliminating public subsidies for K–12 education and job training.",
        "Wealth is an annual flow of government transfers whereas income is a stock of financial bonds; lowering marginal tax rates exclusively on top-quintile earners."
      ],
      "correct": 0,
      "explanation": "① 概念区分：家庭财富（Wealth）是在某一特定时点累积持有的净资产【存量（Stock = 房产、股票、存款等总资产 − 房贷等总负债）】，而家庭收入（Income）是在一定时期（通常为一年）内赚取的工资、租金、利息、利润及转移支付【流量（Flow）】。② 政策效应：采用累进个人所得税（高收入阶层平均税率更高）筹资并扩大面向低收入群体的收入调查型转移支付（Means-tested transfer payments），能够提高底层家庭收入占比、降低顶层家庭税后收入占比，使税后与转移支付后的洛伦兹曲线向内移动、更靠近 45° 绝对平均线（降低基尼系数），故 A 正确。B、C 中的食品日用品销售税/消费税属于累退税，会使洛伦兹曲线向外远离 45° 线。"
    }
  ],
  "macro:1.1": [
    {
      "term": "Scarcity",
      "translation": "宏观稀缺性的本质",
      "skill": "1.A",
      "rule": "Scarcity is permanent in every economy because unlimited human wants exceed the output producible with finite productive resources（人类无限欲望超过有限生产要素所能产出的上限，使任何国家都永久面临稀缺性）。",
      "stem": "Why do economists conclude that every national economy—including countries with very high real GDP per capita—permanently confronts the problem of scarcity?",
      "clue": "every national economy",
      "coach": "审题抓手：抓住关键词 every national economy（任何国民经济体）与 scarcity（稀缺性）。回忆稀缺性的根本定义：它是由短期价格波动还是由“无限欲望 vs. 有限生产要素”这一根本矛盾决定的？排除把稀缺等同于贫困或经济衰退的干扰项。",
      "options": [
        "Central banks restrict the supply of currency to prevent hyperinflation.",
        "Cyclical unemployment periodically reduces actual output below full employment.",
        "Societal wants for goods and services are unlimited while productive resources are finite.",
        "International trade deficits drain domestic financial capital out of wealthy nations.",
        "Market prices are frequently held below equilibrium by government price ceilings."
      ],
      "correct": 2,
      "explanation": "稀缺性（Scarcity）源于人类社会对商品与服务的无限需求（Unlimited wants）与有限的四大生产要素（Finite land, labor, physical capital, and entrepreneurship）之间的永恒矛盾，无论国家多么富裕都无法消除，故 C 正确。A 混淆了货币供给与真实资源稀缺；B 描述的是经济周期衰退而非稀缺性根源；D 涉及国际收支；E 描述的是价格上限导致的市场短缺（Shortage），而非根本稀缺性。"
    },
    {
      "term": "Physical capital",
      "translation": "生产要素中的实物资本识别",
      "skill": "1.B",
      "rule": "Physical capital consists exclusively of human-made equipment, structures, and infrastructure used directly in production, excluding financial securities（实物资本专指直接用于生产的人造设备、建筑与基础设施，不含金融证券与货币）。",
      "stem": "As part of a national semiconductor initiative, domestic chipmakers expand capacity. Which of the following is classified as physical capital among the nation's factors of production?",
      "clue": "classified as physical capital",
      "coach": "审题抓手：聚焦 classified as physical capital（归类为实物资本）。运用“排金留实”法则：先剔除国债、股票等金融融资工具（Financial capital），再区分自然矿产（Land）、工程师工时（Labor）与车间里直接制造芯片的人造机器设备。",
      "options": [
        "Ten-year government bonds issued to subsidize research grants",
        "High-purity quartz sand deposits located beneath domestic riverbeds",
        "The specialized engineering hours contributed by circuit designers",
        "Shares of common stock sold by semiconductor firms to institutional investors",
        "Automated extreme-ultraviolet lithography machines installed in fabrication plants"
      ],
      "correct": 4,
      "explanation": "安装在晶圆厂内的自动化极紫外光刻机（Automated extreme-ultraviolet lithography machines）是直接用于生产芯片的人造机器设备，属于生产要素中的实物资本（Physical Capital），故 E 正确。A（政府债券）和 D（普通股股票）属于金融资产/金融资本（Financial assets），不能直接产出产品；B（地下石英砂矿藏）属于自然资源/土地（Land）；C（电路设计工程师的工时）属于劳动力（Labor）。"
    },
    {
      "term": "Macroeconomic trade-off",
      "translation": "公共资源配置的机会成本",
      "skill": "1.C",
      "rule": "The opportunity cost of allocating scarce public resources to one project equals the value of the single highest-valued alternative project forgone（配置稀缺公共资源的机会成本等于所放弃的单一最高价值备选项目的价值）。",
      "stem": "A national ministry has a fixed annual endowment of structural steel and civil engineers for allocating scarce national resources across one major public project. It ranks three mutually exclusive options: a coastal flood-barrier system valued at $18 billion, a freight rail corridor valued at $14 billion, and an airport terminal expansion valued at $9 billion. If the ministry builds the coastal flood-barrier system, what is the opportunity cost of that decision?",
      "clue": "allocating scarce national resources",
      "coach": "审题抓手：锁定三个互斥公共建设方案的社会估值排序（$18B > $14B > $9B）。既然钢铁与工程师只够建一个项目，选中排名第一的防洪堤（$18B）后，如果不建它，政府最可能建哪【唯一一个】次优项目？切忌把落选项目全部相加！",
      "options": [
        "$4 billion, the net surplus of the flood-barrier system over the rail corridor",
        "The freight rail corridor valued at $14 billion",
        "Both the freight rail corridor and the airport terminal expansion, valued at $23 billion",
        "The airport terminal expansion valued at $9 billion",
        "$18 billion, the social benefit generated by the coastal flood-barrier system"
      ],
      "correct": 1,
      "explanation": "机会成本（Opportunity Cost）是做出选择时所放弃的【单一最优替代方案（Single next-best alternative）】的价值。三个方案互斥且价值排序为：防洪系统（$18B）> 货运铁路走廊（$14B）> 机场航站楼扩建（$9B）。选择建造防洪系统时，被放弃的次优方案仅是价值 $14 billion 的货运铁路走廊，故 B 正确。C 错误地将两个被放弃方案累加（$14B + $9B = $23B）；A 是两方案净差额；D 是第三顺位方案；E 是所选方案自身的收益而非放弃的代价。"
    }
  ],
  "macro:1.2": [
    {
      "term": "Opportunity cost on PPC",
      "translation": "PPC图上的机会成本计算",
      "skill": "2.C",
      "figure": "ppc-bowed-points",
      "rule": "Moving along a PPC, the total opportunity cost of increasing one good equals the exact quantity of the other good forgone（沿PPC移动时，增加一种产品产量的总机会成本等于所减少的另一种产品的数量）。",
      "stem": "Refer to the production possibilities curve diagram provided. Suppose this national economy is initially operating at full employment and reallocates resources from Point B to Point C. What is the total opportunity cost of increasing consumer goods output from 10 units to 20 units?",
      "clue": "Point B to Point C",
      "coach": "审题抓手：在图中精确定位 Point B(10, 24) 与 Point C(20, 14)，注意题干问的是 total opportunity cost（总机会成本，而非单件成本）。横轴消费品从 10 增加到 20 的同时，纵轴资本品从 24 减少到了多少？两者之差就是被放弃的资本品总量。",
      "options": [
        "6 units of capital goods",
        "14 units of capital goods",
        "20 units of consumer goods",
        "10 units of capital goods",
        "24 units of capital goods"
      ],
      "correct": 3,
      "explanation": "读取图中坐标：Point B 为（消费品 10，资本品 24），Point C 为（消费品 20，资本品 14）。当经济体沿 PPC 从 B 点移动到 C 点，将消费品产量从 10 单位提高到 20 单位时，资本品产量必须从 24 单位削减至 14 单位，总共放弃了 24 − 14 = 10 单位资本品（10 units of capital goods），故 D 正确。A（30 − 24 = 6）是从 A 到 B 的机会成本；B（14）和 E（24）分别是 C 点和 B 点的剩余资本品产量而非变化量；C 错误地用所获得的消费品衡量机会成本。"
    },
    {
      "term": "Capital formation and future PPC",
      "translation": "资本积累与未来PPC外移幅度",
      "skill": "3.A",
      "rule": "Producing a higher share of capital goods today accelerates physical capital accumulation and shifts the nation's future PPC outward further（当期生产更高比例的资本品会加速实物资本积累，使未来PPC外移幅度更大）。",
      "stem": "Two economies, Nordland and Sudland, initially share identical production possibilities curves and operate at full employment. If Nordland allocates resources to produce a higher proportion of capital goods than Sudland while Sudland produces mostly consumer goods, which outcome is most likely over the next decade, ceteris paribus?",
      "clue": "higher proportion of capital goods",
      "coach": "审题抓手：抓住 higher proportion of capital goods（更高比例的资本品生产）。思考 Capital Goods（机器、厂房、电网）与 Consumer Goods（食品、服装）在跨期增长中的本质差异：哪一种产品留存下来能成为未来的生产要素（Factors of production）并扩张潜在产能？",
      "options": [
        "Nordland's production possibilities curve will shift outward further than Sudland's.",
        "Sudland will achieve higher long-run labor productivity growth than Nordland.",
        "Nordland will move to an inefficient point inside its current production possibilities curve.",
        "Sudland's production possibilities curve will become linear while Nordland's becomes bowed inward.",
        "Both nations' production possibilities curves will shift inward at the same rate due to scarcity."
      ],
      "correct": 0,
      "explanation": "实物资本品（Capital Goods，如机器设备、工厂与基础设施）本身是未来的生产要素。Nordland 当期在充分就业边界上选择生产更高比例的资本品（更高的投资率），其国内实物资本存量（Physical capital stock）增长更快，因此未来十年其潜在生产能力扩张更大，PPC 向外移动的幅度将显著超过偏重当期消费的 Sudland，故 A 正确。两国当期均在 PPC 上充分就业生产，因此 C 错误；其他选项均违背经济增长原理。"
    },
    {
      "term": "Unemployment versus PPC shift",
      "translation": "经济衰退与PPC内部点辨析",
      "skill": "3.B",
      "rule": "A rise in cyclical unemployment with intact resources moves actual production from a point on the PPC to an interior point without shifting the curve（要素存量未受损而周期性失业上升，仅使生产点移至PPC内部，曲线本身不移动）。",
      "stem": "During a sharp macroeconomic downturn, a nation's unemployment rate jumps from 4.5% to 9.5%, even though its stock of factories, technology, and total labor force remain completely unchanged. How is this downturn represented in the production possibilities curve model?",
      "clue": "stock of factories, technology, and total labor force",
      "coach": "审题抓手：紧盯关键限定条件 stock of factories, technology, and total labor force remain completely unchanged（工厂、技术与总劳动力完全未变）。既然最大潜在生产能力没变，PPC 边界本身会不会移动？失业率飙升意味着实际生产点去了哪里？",
      "options": [
        "An inward shift of the entire production possibilities curve toward the origin",
        "A movement along the production possibilities curve toward consumer goods",
        "A movement from a point on or near the curve to a point deeper inside its interior",
        "An outward shift of the production possibilities curve driven by spare labor capacity",
        "A transformation of the curve from bowed-out to linear"
      ],
      "correct": 2,
      "explanation": "PPC 边界的位置取决于一国拥有的生产要素总量、质量与技术水平。题干明确指出工厂存量、技术与总劳动力完全未变，因此 PPC 曲线本身绝不移动（排除 A、D）。失业率从 4.5% 飙升至 9.5% 意味着大量劳动力与产能处于闲置状态（Underutilized resources），在图形上表现为实际产出组合点从靠近或位于 PPC 边界的位置向曲线内部深处移动（Interior point），故 C 正确。"
    }
  ],
  "macro:1.3": [
    {
      "term": "Comparative advantage (Output table)",
      "translation": "产出表下的绝对优势与比较优势判定",
      "skill": "2.C",
      "table": {
        "columns": [
          "Country",
          "Solar Panels (units)",
          "Grain (tons)"
        ],
        "rows": [
          [
            "Solaria",
            "60",
            "120"
          ],
          [
            "Agraria",
            "20",
            "80"
          ]
        ]
      },
      "rule": "In an output table with equal resources, absolute advantage goes to the larger maximum output while comparative advantage goes to the lower opportunity cost (Other Over)（等量资源产出表中，绝对优势归最大产量更高者，比较优势归用 Other Over 算出的机会成本更低者）。",
      "stem": "The table shows the maximum annual output of solar panels or grain that Solaria and Agraria can each produce using equal amounts of national resources with constant opportunity costs. Which of the following statements is correct?",
      "clue": "equal amounts of national resources",
      "coach": "审题抓手：看到 maximum annual output... using equal amounts of national resources，确认这是标准的【Output 产出表】。先比同行/同列产量大小定绝对优势；再用 OOO（Other Over：另一产品产量 ÷ 本产品产量）算出两国生产 1 块太阳能板和 1 吨粮食的机会成本，选机会成本更小者定比较优势。",
      "options": [
        "Solaria has a comparative advantage in both solar panels and grain.",
        "Solaria has an absolute advantage in both goods and a comparative advantage in solar panels.",
        "Agraria has an absolute advantage in grain and a comparative advantage in solar panels.",
        "Solaria should export grain and import solar panels from Agraria.",
        "Neither country can gain from trade because Solaria is more productive in both industries."
      ],
      "correct": 1,
      "explanation": "第一步判绝对优势（Output 表比大）：等量资源下，Solaria 两种产品的最大产量均高于 Agraria（太阳能板 60 > 20，粮食 120 > 80），故 Solaria 在两种商品上都拥有绝对优势（Absolute advantage）。第二步用 OOO（Other Over）算机会成本：在 Solaria，1 块太阳能板的机会成本 = 120 ÷ 60 = 2 吨粮食（1 吨粮食 = 0.5 块太阳能板）；在 Agraria，1 块太阳能板的机会成本 = 80 ÷ 20 = 4 吨粮食（1 吨粮食 = 0.25 块太阳能板）。因为 2 吨 < 4 吨，Solaria 在太阳能板上拥有比较优势（应出口太阳能板），而 Agraria 在粮食上拥有比较优势（0.25 < 0.5，应出口粮食），双方均可从贸易中获益，故 B 正确。"
    },
    {
      "term": "Terms of trade (Input problem)",
      "translation": "投入法与互利贸易条件计算",
      "skill": "2.C",
      "rule": "In an input problem, OC of 1 X equals (hours for 1 X / hours for 1 Y), and mutually beneficial terms of trade must fall strictly between the two nations' opportunity costs（投入法中1单位X的机会成本等于造1X工时除以造1Y工时；互利贸易价格必须严格介于两国机会成本之间）。",
      "stem": "In Vintagia, it takes 4 labor-hours to produce 1 barrel of wine or 8 labor-hours to produce 1 bolt of cloth. In Textilia, it takes 6 labor-hours to produce 1 barrel of wine or 6 labor-hours to produce 1 bolt of cloth. Which international exchange price for 1 bolt of cloth would be mutually beneficial for both countries?",
      "clue": "international exchange price for 1 bolt of cloth",
      "coach": "审题抓手：警惕陷阱！题干给的是 labor-hours to produce 1 unit（生产1单位所需工时），这是【Input 投入法问题】！务必用 IOU（Other Under）：思考在 Vintagia 花 8 小时造 1 匹布（1 bolt of cloth），这 8 小时原本能酿几桶酒？同理算出 Textilia 造 1 匹布的机会成本，再找严格落在两者开区间内的价格。",
      "options": [
        "0.75 barrel of wine",
        "1.0 barrel of wine",
        "2.0 barrels of wine",
        "2.5 barrels of wine",
        "1.5 barrels of wine"
      ],
      "correct": 4,
      "explanation": "这是投入法问题（Input problem），运用 IOU（Input = Other Under）：在 Vintagia，生产 1 匹布需 8 工时，而酿 1 桶酒需 4 工时，故 1 匹布的机会成本 = 8 ÷ 4 = 2 桶酒；在 Textilia，生产 1 匹布需 6 工时，酿 1 桶酒也需 6 工时，故 1 匹布的机会成本 = 6 ÷ 6 = 1 桶酒。Textilia 生产布的机会成本更低（1 桶酒 < 2 桶酒），将专业化生产并出口布；互利贸易条件必须严格介于两国机会成本之间：1 桶酒 < 1 匹布的贸易价格 < 2 桶酒。选项中唯有 1.5 barrels of wine 落在该开区间内，使出口国 Textilia 每匹布多赚 0.5 桶酒、进口国 Vintagia 每匹布省下 0.5 桶酒，故 E 正确。A（0.75）是误把产出法公式套入投入法（4÷8=0.5）导致的典型错解；B 和 C 处于区间边界，其中一方净收益为零。"
    },
    {
      "term": "Consumption beyond the PPC",
      "translation": "贸易对生产边界与消费边界的影响",
      "skill": "1.D",
      "rule": "Specialization and free trade do not shift a country's domestic PPC, but they expand consumption possibilities beyond the domestic PPC（按比较优势分工与贸易不会移动国内生产可能性曲线，但能使各国消费可能性突破国内PPC之外）。",
      "stem": "When two open economies specialize according to comparative advantage and exchange goods at mutually beneficial terms of trade, how are each nation's domestic production possibilities and consumption possibilities affected?",
      "clue": "specialize according to comparative advantage",
      "coach": "审题抓手：严格区分题干并列考察的两个概念——domestic production possibilities（本国自身生产能力边界）与 consumption possibilities（贸易交换后的可消费组合边界）。自由贸易有没有立刻凭空变出更多国内土地和工人？交换回更便宜的进口品后，国民能消费到国内 PPC 外面的点吗？",
      "options": [
        "Both domestic production possibilities and consumption possibilities shift beyond the original PPC immediately.",
        "Domestic production moves outside the PPC, while consumption remains inside the PPC.",
        "Only the country with an absolute advantage can consume beyond its domestic PPC.",
        "Domestic production remains constrained by each nation's PPC, while both nations can consume beyond their domestic PPCs.",
        "Total combined output stays constant, redistributing consumption from the high-cost producer to the low-cost producer."
      ],
      "correct": 3,
      "explanation": "一国国内的生产可能性曲线（Domestic PPC）由本国现有的要素存量与技术水平决定，开展国际贸易本身不会使国内生产突破本国 PPC（各国生产点仍位于本国 PPC 上）。但通过按比较优势专业化分工提高全球总产出，并按优于国内机会成本的互利贸易条件进行交换，【两国】的消费可能性边界（Consumption possibilities / Trading possibilities curve）都能扩展到各自国内 PPC 的外侧，消费到闭关自守时无法达到的商品组合，故 D 正确。"
    }
  ],
  "macro:1.4": [
    {
      "term": "Change in quantity demanded",
      "translation": "自身价格变动与沿需求曲线点移动",
      "skill": "1.C",
      "rule": "Only a change in a good's own current market price causes a movement along its existing demand curve (a change in quantity demanded)（只有商品当期自身市场价格的变化才会引起沿既定需求曲线的点移动，即需求量变动）。",
      "stem": "Which of the following events will cause an upward-leftward movement along the market demand curve for lithium-ion battery packs rather than a shift of the demand curve?",
      "clue": "movement along the market demand curve",
      "coach": "审题抓手：锁定题干核心短语 movement along the market demand curve（沿需求曲线的点移动，而非曲线平移），目标商品是 lithium-ion battery packs（锂电池组）。回忆铁律：纵轴变量（锂电池组自身当期价格）的变化是由供给端变动引发的，还是由买家收入、偏好、互补品变化引发的？",
      "options": [
        "A cobalt-mining supply disruption that raises the market price of lithium-ion battery packs",
        "A government repeal of consumer tax credits for purchasing electric vehicles",
        "A technological breakthrough that lowers the price of hydrogen fuel-cell systems, a substitute",
        "A widespread expectation among automakers that battery pack prices will fall next quarter",
        "A recession that reduces household disposable income across automobile-buying nations"
      ],
      "correct": 0,
      "explanation": "沿锂电池组需求曲线向左上方移动（Upward-leftward movement along the demand curve，即需求量减少 Qd ↓）只能由锂电池组【自身当期市场价格上升】引起。钴矿供给中断推高了锂电池组的生产成本（供给曲线左移），从而抬高了锂电池组的市场价格，促使买家沿既定需求曲线减少需求量，故 A 正确。B（电动车互补品需求下降）、C（替代品氢燃料电池降价）、D（预期下季度降价而推迟当期购买）和 E（收入下降）均属于非自身价格的需求决定因素，会使整条锂电池组需求曲线向左平移（Shift of demand），而非沿线点移。"
    },
    {
      "term": "Substitutes and complements",
      "translation": "替代品与互补品价格对需求曲线的移动",
      "skill": "3.A",
      "rule": "A rise in the price of a substitute shifts demand right, whereas a rise in the price of a complement shifts demand left（替代品涨价使目标商品需求曲线右移，互补品涨价则使目标商品需求曲线左移）。",
      "stem": "In the electric-power sector, coal and natural gas are substitute fuels, while natural gas and gas-fired turbines are complements. Which of the following changes will shift the market demand curve for natural gas to the right?",
      "clue": "market demand curve for natural gas",
      "coach": "审题抓手：目标图形是 market demand curve for natural gas（天然气需求曲线向右移 = 天然气在任意既定气价下被购买得更多）。逐项核对：① 天然气自身降价是点移还是线移？② 替代品煤炭（Coal）涨价还是降价会让电厂转向买更多天然气？③ 互补品燃气轮机（Gas-fired turbines）涨价会怎样？",
      "options": [
        "A decrease in the current market price of natural gas",
        "A decrease in the market price of coal used by electric utilities",
        "An increase in the price of gas-fired turbines installed by power plants",
        "A substantial increase in the market price of coal used by power plants",
        "A breakthrough in hydraulic fracturing that lowers natural gas extraction costs"
      ],
      "correct": 3,
      "explanation": "煤炭（Coal）与天然气（Natural gas）是发电替代燃料（Substitutes）。当电厂使用的煤炭价格大幅上涨时，煤炭的需求量减少，电厂转而在任意既定天然气价格下采购更多天然气作为替代燃料，导致天然气市场需求曲线向右平移（Increase in demand），故 D 正确。A 和 E（开采成本下降使天然气供给右移、气价下降）引起的是天然气需求量沿需求曲线增加（点移动），而非需求曲线移动；B（替代品煤炭降价）和 C（互补品燃气轮机涨价）均会使天然气需求曲线向左平移。"
    },
    {
      "term": "Inferior good",
      "translation": "收入扩张与劣等品需求左移",
      "skill": "3.A",
      "rule": "If rising consumer income causes the demand curve for a good to shift to the left, that good is classified as an inferior good（若消费者收入上升导致某商品的需求曲线向左移动，则该商品属于劣等品）。",
      "stem": "During a sustained macroeconomic expansion, median household disposable income increases by 12 percent, and economists observe that the market demand curve for packaged instant noodles shifts to the left at every price level. Based on this observation, packaged instant noodles are best classified as which of the following?",
      "clue": "median household disposable income",
      "coach": "审题抓手：提取因果方向——median household disposable income increases（家庭可支配收入上升 ↑）→ demand curve shifts to the left（需求曲线向左移 ↓）。收入与需求呈【反向变动】的商品在经济学中称为什么？注意排除正常品（Normal good）和违背需求定理的说法。",
      "options": [
        "A normal good",
        "A complementary good",
        "An inferior good",
        "A capital good",
        "A good that violates the law of demand"
      ],
      "correct": 2,
      "explanation": "当居民可支配收入（Disposable income）上升时，若消费者转向新鲜餐饮等更高品质消费，导致某商品在每一价格水平下的需求减少（需求曲线向左平移），即收入与需求呈反向变动关系，该商品被定义为劣等品（Inferior good），故 C 正确。正常品（Normal good，A）在收入上升时需求曲线向右移动；需求定理（E）描述的是“其他条件不变时自身价格与需求量的反向关系”，收入改变导致曲线平移完全符合需求分析框架，并未违背需求定理。"
    }
  ],
  "macro:1.5": [
    {
      "term": "Change in supply",
      "translation": "投入品成本上升导致供给曲线左移",
      "skill": "3.A",
      "rule": "An increase in input prices raises per-unit production costs and shifts the market supply curve to the left（投入品要素价格上升会抬高单位生产成本，使市场供给曲线向左平移）。",
      "stem": "In the market for commercial aircraft, which of the following events will shift the market supply curve of commercial aircraft to the left?",
      "clue": "supply curve of commercial aircraft",
      "coach": "审题抓手：聚焦目标动作 shift the market supply curve of commercial aircraft to the left（商用飞机供给曲线向左平移 = 供给减少）。逐项筛查：① 排除飞机自身售价下跌（那是点移动 ΔQs）；② 排除航空公司客流变化（那是买方需求曲线 ΔD）；③ 找出直接抬高飞机制造成本的生产端冲击。",
      "options": [
        "A decline in the market price of commercial aircraft",
        "A negotiated increase in aerospace machinists' wages and titanium alloy prices",
        "The introduction of robotic wing-assembly systems that speed up manufacturing",
        "A decrease in global passenger air travel that reduces airlines' orders for new jets",
        "A government per-aircraft production subsidy granted to domestic aviation manufacturers"
      ],
      "correct": 1,
      "explanation": "航空机械师工资与钛合金原材料属于制造商用飞机的关键投入品（Inputs）。投入品价格上涨直接推高了每架飞机的边际生产成本，使制造商在任意既定飞机售价下愿意提供的数量减少，市场供给曲线向左平移（Decrease in supply），故 B 正确。A（飞机自身价格下跌）仅引起沿原供给曲线向左下方的点移动（供给量减少 Qs ↓）；C（机器人技术进步）和 E（政府生产补贴）都会降低成本并使供给曲线向右平移；D（航司订单减少）移动的是商用飞机的需求曲线而非供给曲线。"
    },
    {
      "term": "Producer price expectations",
      "translation": "生产者未来价格预期对当期供给的影响",
      "skill": "3.A",
      "rule": "When producers of a storable good expect its price to rise significantly in the near future, they withhold inventory today, shifting current market supply to the left（可储存商品的生产者预期近期价格大涨时会当期惜售囤货，导致当前市场供给曲线左移）。",
      "stem": "Grain producers have ample low-cost silo storage and suddenly revise their expectations after weather reports indicate that global wheat prices will be 35 percent higher next month. Ceteris paribus, how does this expectation affect the current market supply of wheat today?",
      "clue": "current market supply of wheat",
      "coach": "审题抓手：站在【卖家/农场主（Grain producers）】视角审视 current market supply of wheat today（今天当期的小麦供给）！如果你手里有现成的小麦且能低成本存进粮仓，明知下个月能多卖 35% 的高价，你今天还会按原价大量抛售吗？",
      "options": [
        "The current supply curve does not shift; only quantity supplied increases along the curve today.",
        "The current supply curve shifts to the right as farmers rush to sell existing grain immediately.",
        "The current supply curve shifts to the right because higher future prices lower today's input costs.",
        "Neither supply nor quantity supplied changes today until next month's harvest arrives.",
        "The current supply curve shifts to the left because farmers withhold grain in storage to sell next month."
      ],
      "correct": 4,
      "explanation": "对于可储存商品，生产者对未来价格的预期（Producer expectations of future prices）是当期供给曲线的重要非价格决定因素。当小麦生产商预期下个月麦价将大涨 35% 时，今天出售小麦的机会成本（放弃下月高价出售的收益）大幅上升，农场主会将已收获的小麦存入筒仓惜售待涨，导致今天在任意现行价格下投放市场的供给减少，当期小麦供给曲线向左平移（Current supply shifts left），故 E 正确。"
    },
    {
      "term": "Quantity supplied vs. supply",
      "translation": "需求拉动涨价引发沿供给曲线点移动",
      "skill": "1.C",
      "rule": "A rightward shift in market demand raises equilibrium price and causes an upward movement along an unchanged market supply curve (an increase in quantity supplied)（市场需求右移推高价格时，在既定供给曲线上引起向右上方的点移动，即供给量增加）。",
      "stem": "Which of the following developments in the refined copper market will cause an upward-rightward movement along an unchanged market supply curve for refined copper?",
      "clue": "unchanged market supply curve",
      "coach": "审题抓手：紧扣 unchanged market supply curve（供给曲线本身不移动，仅沿供给曲线向右上方点移 = Qs ↑）。要想让铜供给曲线本身纹丝不动、而铜价上升带动冶炼厂沿线增产，冲击必须来自哪一侧（买方需求侧还是卖方成本侧）？",
      "options": [
        "A surge in global demand for electric-vehicle wiring that drives up the market price of copper",
        "A new smelting technology that reduces electricity consumption per ton of refined copper",
        "A reduction in environmental compliance taxes levied on copper refineries",
        "The entry of twelve newly opened copper mines into international production",
        "A sharp rise in diesel fuel costs for heavy mining trucks"
      ],
      "correct": 0,
      "explanation": "要使精炼铜在【供给曲线本身不变（Unchanged market supply curve）】的前提下沿供给曲线向右上方移动（供给量增加 Qs ↑），触发原因只能是由买方需求增加所推高的铜市场价格上升。全球电动车线束需求激增使铜的需求曲线向右移动，推高铜的市场价格，激励铜企沿原有供给曲线扩大供给量，故 A 正确。B（冶炼技术进步）、C（减免生产税）、D（新矿山进入市场）均会使铜的供给曲线向右平移；E（柴油投入成本上升）会使铜的供给曲线向左平移。"
    }
  ],
  "macro:1.6": [
    {
      "term": "Shortage and price adjustment",
      "translation": "供求表中的短缺计算与价格自发调整",
      "skill": "2.C",
      "table": {
        "columns": [
          "Price per Barrel",
          "Quantity Demanded (millions)",
          "Quantity Supplied (millions)"
        ],
        "rows": [
          [
            "$90",
            "45",
            "85"
          ],
          [
            "$80",
            "55",
            "75"
          ],
          [
            "$70",
            "65",
            "65"
          ],
          [
            "$60",
            "75",
            "55"
          ],
          [
            "$50",
            "85",
            "45"
          ]
        ]
      },
      "rule": "When current price is below equilibrium price, a shortage equal to (Qd − Qs) arises, and buyer competition bids the market price up along fixed curves toward equilibrium（当现行价格低于均衡价格时产生等于 Qd − Qs 的短缺，买方竞价会推动价格沿既定曲线升向均衡价）。",
      "stem": "The table shows daily global market demand and supply schedules for crude oil. If there are no price controls and the market price is temporarily $60 per barrel, which of the following accurately describes the market condition and subsequent adjustment?",
      "clue": "temporarily $60 per barrel",
      "coach": "审题抓手：先在表中找到 Qd = Qs 的均衡行（$70 时均为 65 million），再定位题干给定的 temporarily $60 per barrel 这一行：读取 Qd（75）与 Qs（55）。Qd 大于 Qs 叫短缺还是过剩？差额是多少？无价格管制时，价格会往哪个方向走，曲线会不会移动？",
      "options": [
        "A surplus of 20 million barrels exists, and producers will cut the price toward $50.",
        "A shortage of 10 million barrels exists, and the supply curve will shift to the right.",
        "A shortage of 20 million barrels exists, and competition among buyers will drive the price up toward $70.",
        "A surplus of 75 million barrels exists, and the demand curve will shift to the left.",
        "A shortage of 20 million barrels exists, and the demand curve will shift to the left to restore equilibrium."
      ],
      "correct": 2,
      "explanation": "由表可知，当价格为 $70 时 Qd = Qs = 65 million，即市场出清均衡价格为 $70。当现行价格暂时处于 $60（低于均衡价 $70）时，需求量 Qd = 75 million，供给量 Qs = 55 million，由于 Qd > Qs，市场存在 75 − 55 = 20 million barrels 的短缺（Shortage）。在无价格管制的竞争市场中，买方竞相加价会将价格推高至 $70；随着价格上升，供给量沿原供给曲线增加、需求量沿原需求曲线减少，此过程中供求曲线本身不发生移动（排除 B、E），故 C 正确。"
    },
    {
      "term": "Simultaneous shifts",
      "translation": "供求双线同时移动的叠加判定",
      "skill": "3.B",
      "rule": "When demand increases (P↑, Q↑) and supply increases simultaneously (P↓, Q↑) by unspecified magnitudes, equilibrium quantity definitely increases while equilibrium price is indeterminate（当需求与供给在幅度未知时同时增加，均衡数量必定增加，而均衡价格变化不确定）。",
      "stem": "In the global market for high-bandwidth memory chips, automated wafer-stacking technology lowers per-chip manufacturing costs at the same time that rapid expansion of artificial-intelligence data centers sharply increases buyer demand for memory chips. What is the definite effect on the equilibrium price and equilibrium quantity of memory chips?",
      "clue": "artificial-intelligence data centers",
      "coach": "审题抓手：这是标准的【双线同时移动题】！千万别只画一张等距图去猜价格不变，用“分步向量叠加法”：① 封装技术降低制造成本 → S 往哪移？单独对 P 和 Q 是什么箭头？② artificial-intelligence data centers 扩建带动买方需求 → D 往哪移？单独对 P 和 Q 是什么箭头？把两组箭头相加！",
      "options": [
        "Equilibrium price increases, and equilibrium quantity increases.",
        "Equilibrium price decreases, and equilibrium quantity is indeterminate.",
        "Equilibrium price remains unchanged, and equilibrium quantity increases.",
        "Equilibrium price increases, and equilibrium quantity is indeterminate.",
        "Equilibrium price is indeterminate, and equilibrium quantity increases."
      ],
      "correct": 4,
      "explanation": "运用双重移动叠加法则逐步拆解：① 自动化堆叠技术降低单颗芯片制造成本 → 供给增加（S 向右移）→ 单独推动均衡价格下降（P ↓）、均衡数量增加（Q ↑）；② AI 数据中心快速扩张拉动买家需求 → 需求增加（D 向右移）→ 单独推动均衡价格上升（P ↑）、均衡数量增加（Q ↑）。将两股力量叠加：均衡数量受到两次同向拉动必然增加（Q ↑ + Q ↑ = Q 确定增加）；均衡价格受到一降一升的反向拉动，在未知两条曲线移动相对幅度的情况下无法确定涨跌或不变（P ↓ + P ↑ = Indeterminate），故 E 正确。注意 C（Remains unchanged）是仅在两线移动幅度恰好相等时才成立的特例，绝非必然发生的结果。"
    },
    {
      "term": "Single shift vs. price adjustment",
      "translation": "供给冲击后的过渡失衡与沿需求曲线收敛",
      "skill": "3.A",
      "rule": "A leftward shift of supply creates a temporary shortage at the initial equilibrium price, causing price to rise and quantity demanded to decrease along the stationary demand curve（供给左移会在原均衡价下造成暂时短缺，进而推高价格并使需求量沿静止的需求曲线减少）。",
      "stem": "Suppose the domestic soybean market is initially in equilibrium when a severe drought destroys 30 percent of the soybean crop. Which statement accurately describes how the market transitions from the initial equilibrium price to the new equilibrium?",
      "clue": "initial equilibrium price",
      "coach": "审题抓手：追踪从旧均衡到新均衡的动态微观机理！干旱毁坏 30% 作物使大豆供给曲线 S 向左移。紧盯转折点：在价格还没来得及涨上去的 initial equilibrium price（原均衡价格）那一瞬间，出现了短缺还是过剩？随后涨价引起的是“需求曲线左移”还是“需求量沿原需求曲线减少”？",
      "options": [
        "At the initial equilibrium price a temporary surplus arises, driving price down until supply shifts back to the right.",
        "At the initial equilibrium price a temporary shortage arises, driving price up and decreasing quantity demanded along the existing demand curve.",
        "At the initial equilibrium price a temporary shortage arises, causing the demand curve for soybeans to shift to the left until price returns to its original level.",
        "Both the supply curve and the demand curve shift to the left simultaneously, leaving the equilibrium price unchanged.",
        "At the initial equilibrium price a temporary surplus arises, increasing quantity supplied along the new supply curve."
      ],
      "correct": 1,
      "explanation": "严重干旱使大豆供给曲线向左平移（S₁ → S₂）。在原有的初始均衡价格（Initial equilibrium price Pe₁）下，新的供给量已大幅小于原有的需求量（Qs₂ < Qd₁），立即产生【暂时短缺（Temporary shortage）】。买方竞价推动大豆市场价格上升；在涨价过程中，大豆需求曲线本身保持静止不动（排除 C、D），而是消费者的【需求量（Quantity demanded）】沿原有需求曲线向左上方减少，同时生产者沿新供给曲线 S₂ 略微增加供给量，直至在更高的新均衡价格 Pe₂ 与更低的新均衡数量 Qe₂ 处重新出清，故 B 正确。"
    }
  ],
  "macro:2.1": [
    {
      "term": "Expenditure approach calculation",
      "translation": "国民账户表与支出法GDP精确计算",
      "skill": "2.C",
      "table": {
        "columns": [
          "National Account Category",
          "Amount ($ billions)"
        ],
        "rows": [
          [
            "Personal consumption expenditures",
            "$520"
          ],
          [
            "Business purchases of new machinery",
            "$110"
          ],
          [
            "New residential housing construction",
            "$40"
          ],
          [
            "Additions to business inventories",
            "$15"
          ],
          [
            "Government purchases of goods and services",
            "$180"
          ],
          [
            "Government transfer payments (Social Security)",
            "$95"
          ],
          [
            "Exports of goods and services",
            "$65"
          ],
          [
            "Imports of goods and services",
            "$80"
          ],
          [
            "Household purchases of corporate stocks",
            "$130"
          ]
        ]
      },
      "rule": "Under the expenditure approach, GDP = C + I + G + (X − M), where I includes new machinery, new residential construction, and inventory additions, while transfer payments and stock purchases are excluded（支出法下 GDP = C + I + G + X − M；I 包含新设备、新建住宅与新增存货，转移支付与股票交易不计入）。",
      "stem": "The table provides selected national accounts data for an economy in a given year. What is the value of this nation's nominal gross domestic product using the expenditure approach?",
      "clue": "gross domestic product using the expenditure approach",
      "coach": "审题抓手：严格按 GDP = C + I + G + (X − M) 逐项甄别表格数据！三大防坑检查：① 投资 I 除了新机器（$110），还要不要加上新建住宅（$40）和新增存货（$15）？② 社保转移支付（$95）和购买企业股票（$130）能不能算进 GDP？③ 进口（$80）前面是加号还是减号？",
      "options": [
        "$795 billion",
        "$835 billion",
        "$850 billion",
        "$945 billion",
        "$1,010 billion"
      ],
      "correct": 2,
      "explanation": "按支出法公式 GDP = C + I + G + (X − M) 逐项计算：① 消费 C = $520 billion；② 总私人国内投资 I = 企业新机器购置（$110B）+ 新建住宅建设（$40B）+ 新增企业存货（$15B）= $165 billion；③ 政府购买 G = $180 billion（政府社保转移支付 $95B 无对应当期产出，必须剔除）；④ 净出口 NX = X − M = $65B − $80B = −$15 billion；⑤ 家庭购买公司股票（$130B）属于金融资产交易，必须剔除。因此，GDP = 520 + 165 + 180 + (65 − 80) = 865 − 15 = $850 billion，故 C 正确。A 漏算了新建住宅与新增存货（850 − 55 = 795）；B 漏算了新增存货（850 − 15 = 835）；D 误加了转移支付（850 + 95 = 945）；E 把进口当加号处理（850 + 160 = 1,010）。"
    },
    {
      "term": "Circular flow roles",
      "translation": "循环流量模型中的双市场角色与恒等式",
      "skill": "1.A",
      "rule": "In the circular flow model, households supply resources in factor markets and demand goods in product markets, ensuring aggregate spending equals aggregate factor income（循环流量模型中，家庭在要素市场供给资源、在产品市场需求商品，保证总支出恒等于总要素收入）。",
      "stem": "According to the macroeconomic circular flow model, how do households and business firms interact across product and factor markets, and what fundamental national accounting relationship follows?",
      "clue": "interact across product and factor markets",
      "coach": "审题抓手：锁定两个市场的主客体方向——Product markets（买卖最终商品服务的市场）与 Factor markets（买卖土地、劳动力、资本、企业家才能的市场）。谁拥有生产要素并卖给企业换工资租金利润？这决定了总支出与总要素收入之间是什么数量关系？",
      "options": [
        "Households supply resources in factor markets and buy final output in product markets, so aggregate spending equals aggregate factor income.",
        "Firms supply resources in factor markets and demand final goods in product markets, so taxes always equal government purchases.",
        "Households demand resources in factor markets and supply final goods in product markets, so private saving always equals imports.",
        "Firms are on the demand side of both product markets and factor markets, so exports always equal imports.",
        "Households supply financial stocks in product markets, ensuring transfer payments equal national income."
      ],
      "correct": 0,
      "explanation": "在宏观经济循环流量模型（Circular flow model）中，家庭（Households）拥有四大生产要素，在要素市场（Factor markets）上是供给方，向企业提供要素并获得工资、租金、利息和利润；同时家庭在产品市场（Product markets）上是需求方，向企业购买最终商品与服务。由于每一个市场和部门的货币流入等于货币流出，经济体对最终产出的总支出（Aggregate spending）必然恒等于要素市场上创造的总收入（Aggregate factor income），故 A 正确。注：即使存在政府与外贸，T=G 或 X=M 也绝非恒成立，仅总漏出（S+T+M）等于总注入（I+G+X）时总支出等于总收入。"
    },
    {
      "term": "Inventory timing and geographic border rule",
      "translation": "GDP核算的国境原则与当期生产原则",
      "skill": "1.B",
      "rule": "GDP counts final output produced within a nation's geographic borders during the current period, including unsold additions to domestic business inventories（GDP仅计入当期在一国地理国境之内生产的最终产出，包括当期本国境内生产但尚未售出的新增存货）。",
      "stem": "Which of the following transactions represents a positive net addition to the United States' current-year gross domestic product?",
      "clue": "United States' current-year gross domestic product",
      "coach": "审题抓手：用 GDP 的四大过滤筛逐项检验：① 是否在【美国国境之内（Within US borders）】生产（不管老板是哪国人）？② 是否在【今年当期（Current year）】生产（去年造今年卖的算去年存货）？③ 是否属于真实产出（排除纯股票债券与无服务佣金的转移支付）？④ 进口品在 C−M 中净效应是多少？",
      "options": [
        "A Chicago household purchases a newly manufactured sedan imported from Germany.",
        "A Detroit dealership sells a pickup truck in February that was manufactured in Michigan in November of the previous year.",
        "The federal government deposits $2,400 of unemployment insurance benefits into a job seeker's bank account.",
        "A Japanese-owned robotics company manufactures industrial welding arms at its Ohio factory and holds them in unsold year-end inventory.",
        "A retiree purchases $50,000 of newly issued corporate bonds directly from an issuer with zero brokerage fees."
      ],
      "correct": 3,
      "explanation": "GDP 遵循地理国境原则（Domestic / within borders）与当期生产原则（Produced in the current period）。日资机器人在美国俄亥俄州（Ohio）工厂当期制造的焊接机械臂是在美国境内生产的最终资本品；即使年底尚未售出，也会作为企业存货净增加（Additions to business inventories）计入当期美国投资（I），从而增加美国当期 GDP，故 D 正确。A 中德国进口轿车使消费 C 增加的同时进口 M 等额增加（C − M = 0），对美国 GDP 净贡献为零；B 中卡车已于上一年生产时计入上年存货投资，今年售出时消费 C 增加与存货投资 I 减少完全抵消，对今年 GDP 无净增；C 为政府转移支付；E 为无佣金纯金融债券交易，均不计入 GDP。"
    }
  ],
  "macro:2.2": [
    {
      "term": "Household to market shift",
      "translation": "非市场家务劳动转向市场交易对GDP增速的扭曲",
      "skill": "1.D",
      "rule": "Shifting unpaid household production into paid market services increases measured GDP without an equivalent increase in total societal output or well-being（将无偿家庭生产转化为付费市场服务会推高官方GDP，从而高估真实社会总产出或福利的增幅）。",
      "stem": "Suppose hundreds of thousands of parents who previously cared for their own preschool children at home without pay decide to enroll their children in licensed commercial daycare centers while taking unpaid leisure time. How does this shift affect measured GDP relative to actual societal output of childcare?",
      "clue": "licensed commercial daycare centers",
      "coach": "审题抓手：对比转换前后——转换前：父母在家自己带娃（非市场家庭劳动，GDP 记多少？）；转换后：送进付费的 licensed commercial daycare centers（市场服务交易，GDP 记多少？），且父母腾出的时间用于无偿闲暇。官方统计出的 GDP 涨了，可全社会实际受到照看的幼儿数量真的翻倍了吗？",
      "options": [
        "Measured GDP decreases because unpaid leisure time is subtracted from national income accounts.",
        "Measured GDP increases, overstating the true gain in total childcare services produced.",
        "Measured GDP remains unchanged because childcare is classified as an intermediate service.",
        "Measured GDP decreases because household transfers to daycare centers count as leakages.",
        "Measured GDP increases by the exact amount of net new childcare services created in society."
      ],
      "correct": 1,
      "explanation": "父母在家无偿照看幼儿属于非市场家庭生产（Nonmarket household production），虽创造了真实价值但未被计入 GDP；改送持牌商业托儿所（Licensed commercial daycare centers）后，托儿费成为产品市场上的合法服务消费（C ↑），直接推高官方测算的 GDP（Measured GDP increases）。由于原先未计价的家庭育儿服务只是转移到了市场渠道（且家长腾出时间并未创造新的市场产出），官方 GDP 的上升夸大（Overstates）了全社会真实育儿服务总产出的实际增长，故 B 正确。"
    },
    {
      "term": "Environmental cleanup paradox",
      "translation": "环境污染负外部性与治污支出的GDP悖论",
      "skill": "1.D",
      "rule": "GDP does not deduct environmental degradation, while market spending on pollution cleanup adds to GDP, causing GDP to overstate societal well-being（GDP不扣减环境恶化损失，而治污支出反而计入GDP，导致GDP高估社会真实福利）。",
      "stem": "An offshore chemical tanker spill severely pollutes a nation's coastal fisheries, and the government spends $4 billion hiring environmental contractors to clean up the shoreline while uncompensated ecological damage lowers local quality of life. How do national income accounts reflect these events?",
      "clue": "chemical tanker spill",
      "coach": "审题抓手：把 chemical tanker spill 事件拆成两笔账分别核查：① 海岸生态与生活质量受损（非市场负外部性），国民账户会从 GDP 里扣钱吗？② 政府花 $4 billion 雇承包商清理海岸（Government purchases G），国民账户会把这 $4 billion 加进 GDP 吗？合起来看 GDP 是高估还是低估了居民福祉？",
      "options": [
        "Both the ecological damage and the $4 billion cleanup cost are subtracted from GDP.",
        "The $4 billion cleanup expenditure is excluded as a transfer payment, leaving GDP unchanged.",
        "Ecological damage is subtracted from GDP while the $4 billion cleanup adds to GDP, canceling out.",
        "Measured GDP falls by $4 billion because defensive environmental spending counts as depreciation.",
        "The $4 billion cleanup expenditure increases measured GDP while unpriced ecological damage is not deducted, overstating societal well-being."
      ],
      "correct": 4,
      "explanation": "政府斥资 $4 billion 雇佣环保承包商清理海岸属于对当期最终服务的政府购买（Government purchases G ↑），会直接使官方 GDP 增加 $4 billion；与此同时，化学泄漏造成的生态破坏与居民生活质量下降属于未定价的负外部性（Unpriced negative externality），国民收入账户并不会将其从 GDP 中扣除。结果在环境与真实福祉受损的情况下官方 GDP 反而上升，高估了社会福利（Overstating societal well-being），故 E 正确。"
    },
    {
      "term": "Real GDP per capita and income distribution",
      "translation": "人均实际GDP对闲暇、环境与收入分配的盲区",
      "skill": "1.B",
      "rule": "Equal real GDP per capita across nations can mask wide disparities in leisure time, environmental quality, and the distribution of income（相同的人均实际GDP背后可能隐藏着闲暇时间、环境质量与收入分配公平程度上的巨大差异）。",
      "stem": "Country Alpha and Country Beta both report a real GDP per capita of $32,000. However, workers in Alpha average 36 hours per week in cities with clean air and low income inequality, whereas workers in Beta average 56 hours per week amid heavy industrial smog and extreme concentration of income among the top 1 percent. This comparison best illustrates which limitation of real GDP per capita?",
      "clue": "real GDP per capita of $32,000",
      "coach": "审题抓手：两国拥有完全相同的 real GDP per capita of $32,000（人均实际产出相等），但题干对比了三个具体差异：每周工时 36 vs. 56 小时（闲暇 Leisure）、清洁空气 vs. 严重雾霾（环境质量）、低不平等 vs. 收入高度集中于顶层 1%（收入分配）。注意排除把“未计入中间品/转移支付”当成缺陷的常见陷阱项！",
      "options": [
        "Real GDP per capita fails to adjust nominal output for inflation or population size.",
        "Real GDP per capita double-counts intermediate industrial inputs and government transfer payments.",
        "Real GDP per capita measures average market output per person but omits leisure, environmental quality, and income distribution.",
        "Real GDP per capita includes underground black-market transactions in Beta but excludes them in Alpha.",
        "Real GDP per capita counts imported consumer goods as additions to domestic output."
      ],
      "correct": 2,
      "explanation": "人均实际 GDP（Real GDP per capita）已剔除了通胀与人口规模差异（排除 A），但它仅仅是人均市场产出的算术平均值，无法反映居民为获得该产出所牺牲的闲暇时间（Leisure：36工时 vs. 56工时）、生产伴随的环境污染代价（Environmental quality）以及国民收入在社会成员间的分配公平程度（Distribution of income），故 C 正确。B、D、E 均违背了官方 GDP 的真实统计规则（GDP本就剔除中间品、转移支付、地下黑市与进口净值）。"
    }
  ],
  "macro:2.3": [
    {
      "term": "Unemployment rate and LFPR calculation",
      "translation": "劳动力市场统计表计算失业率与参与率",
      "skill": "2.C",
      "table": {
        "columns": [
          "Population Category",
          "Number of People (millions)"
        ],
        "rows": [
          [
            "Total working-age civilian population",
            "200"
          ],
          [
            "Employed full-time",
            "115"
          ],
          [
            "Employed part-time (seeking full-time work)",
            "18"
          ],
          [
            "Jobless and actively seeking work",
            "7"
          ],
          [
            "Discouraged workers (stopped job search)",
            "5"
          ],
          [
            "Retirees and full-time students not seeking work",
            "55"
          ]
        ]
      },
      "rule": "Labor Force = Full-Time Employed + Part-Time Employed + Actively Seeking Unemployed (excluding discouraged workers); UR = (U / LF) × 100% and LFPR = (LF / Working-Age Population) × 100%（劳动力包含全职与兼职就业者及积极求职失业者，不含放弃求职者；UR = U/LF，LFPR = LF/适龄人口）。",
      "stem": "Based on the labor-market survey data in the table for an economy, what are the official unemployment rate and the labor force participation rate?",
      "clue": "official unemployment rate and the labor force participation rate",
      "coach": "审题抓手：先算准 Labor Force（LF）！逐行核查两个高频陷阱：① 正在找全职工作的兼职者（18 million）官方算 Employed 还是 Unemployed？② 已经停止求职的 Discouraged workers（5 million）能不能算进 U 或 LF？算出 E、U 和 LF 后，注意 UR 的分母是 LF，而 LFPR 的分母才是 200 million！",
      "options": [
        "Unemployment rate = 3.5%; Labor force participation rate = 70.0%",
        "Unemployment rate = 5.0%; Labor force participation rate = 70.0%",
        "Unemployment rate = 8.3%; Labor force participation rate = 72.5%",
        "Unemployment rate = 17.9%; Labor force participation rate = 70.0%",
        "Unemployment rate = 5.7%; Labor force participation rate = 61.0%"
      ],
      "correct": 1,
      "explanation": "按官方统计标准逐步计算：① 总就业人数 E = 全职就业（115M）+ 兼职就业（18M，即便希望找全职在官方统计中仍计为就业）= 133 million；② 失业人数 U = 无业且积极求职者 = 7 million（放弃求职的 5M 丧失信心工人与 55M 退休及学生均不属于劳动力）；③ 劳动力总人数 LF = E + U = 133 + 7 = 140 million；④ 官方失业率 UR = (U / LF) × 100% = (7 / 140) × 100% = 5.0%；⑤ 劳动力参与率 LFPR = (LF / 适龄人口) × 100% = (140 / 200) × 100% = 70.0%，故 B 正确。A 误用适龄总人口 200M 作失业率分母（7/200=3.5%）；C 误把丧失信心工人计入 U 与 LF（12/145≈8.3%）；D 误把非自愿兼职者计为失业（25/140≈17.9%）；E 漏计了兼职就业者。"
    },
    {
      "term": "Discouraged worker effect",
      "translation": "丧失信心工人增加对失业率与参与率的冲击",
      "skill": "3.A",
      "rule": "When unemployed workers give up searching and become discouraged workers, both U and LF fall by the same number, causing both the official unemployment rate and the LFPR to decrease（当失业者放弃求职变为丧失信心工人时，U与LF等额减少，导致官方失业率与劳动力参与率同时下降）。",
      "stem": "During a prolonged economic slump, 400,000 unemployed individuals become discouraged and stop looking for work entirely, while total employment and the working-age population remain unchanged. What is the immediate effect on the official unemployment rate and the labor force participation rate?",
      "clue": "stop looking for work entirely",
      "coach": "审题抓手：抓住动作 stop looking for work entirely（彻底停止找工作 → 从 Unemployed 变成 Discouraged workers 退出劳动力市场）。设个简单数字验证一下：假设原本 U = 10, LF = 100（UR = 10/100 = 10%），现在 2 名失业者停止求职，新 U = 8，新 LF = 98，算一算 8/98 是大于还是小于 10%？新 LF/Pop 又是升还是降？",
      "options": [
        "The official unemployment rate increases, and the labor force participation rate decreases.",
        "Both the official unemployment rate and the labor force participation rate remain unchanged.",
        "The official unemployment rate decreases, and the labor force participation rate remains unchanged.",
        "Both the official unemployment rate and the labor force participation rate decrease.",
        "Both the official unemployment rate and the labor force participation rate increase."
      ],
      "correct": 3,
      "explanation": "一旦这 400,000 名失业者放弃求职（Stop looking for work entirely），他们在官方统计中就不再属于失业者（U 减少 400,000），而是作为丧失信心的工人（Discouraged workers）彻底退出劳动力大军（LF 也减少 400,000）。由于原本 U < LF（分数小于 1），分子与分母同时减去同一个正数会使比值变小［例如从 10/100 (10%) 变为 8/98 (8.16%)］，因此官方失业率（UR = U / LF）【下降】；同时因为劳动力总人数 LF 减少而适龄人口不变，劳动力参与率（LFPR = LF / Pop）也【下降】，故 D 正确。这正是官方失业率在衰退期容易低估真实失业困境的经典机制。"
    },
    {
      "term": "Full employment and NRU",
      "translation": "充分就业与自然失业率判定",
      "skill": "1.B",
      "rule": "NRU equals frictional plus structural unemployment; when the actual unemployment rate equals NRU, cyclical unemployment is zero and the economy operates at full-employment output（自然失业率等于摩擦性与结构性失业率之和；实际失业率等于自然失业率时周期性失业为零，经济处于充分就业产出水平）。",
      "stem": "Macroeconomic data for a nation indicate that its frictional unemployment rate is 2.0 percent, its structural unemployment rate is 2.5 percent, and its actual unemployment rate of 4.5 percent has held steady over the year. Which of the following conclusions must be true?",
      "clue": "actual unemployment rate of 4.5 percent",
      "coach": "审题抓手：把题干三个百分比对齐：Frictional（2.0%）+ Structural（2.5%）等于多少？再对比 actual unemployment rate of 4.5 percent！回忆公式 Actual UR = NRU + Cyclical UR，此时周期性失业是多少？对应的宏观产出状态叫什么？",
      "options": [
        "The economy is in a recessionary gap with a cyclical unemployment rate of 4.5 percent.",
        "The economy cannot achieve full employment until the actual unemployment rate falls to 0 percent.",
        "The economy is operating in an inflationary output gap above potential real GDP.",
        "Discouraged workers account for 2.5 percent of the nation's active labor force.",
        "Cyclical unemployment is zero, and the economy is operating at its full-employment level of output."
      ],
      "correct": 4,
      "explanation": "一国的自然失业率（Natural Rate of Unemployment, NRU）等于摩擦性失业率加结构性失业率：NRU = 2.0% + 2.5% = 4.5%。由于该国实际失业率（Actual unemployment rate）恰好也是 4.5%，根据 Actual UR = NRU + Cyclical UR 可知，周期性失业率（Cyclical unemployment）为 4.5% − 4.5% = 0%。周期性失业为零正是宏观经济学中充分就业产出（Full-employment output / Potential GDP）的定义，故 E 正确。注意充分就业绝不要求失业率降至 0%（排除 B）。"
    }
  ],
  "macro:2.4": [
    {
      "term": "CPI and inflation rate calculation",
      "translation": "市场篮子表计算CPI与非基年通胀率",
      "skill": "2.C",
      "table": {
        "columns": [
          "Item (Fixed Basket Quantity)",
          "Year 1 Price (Base Year)",
          "Year 2 Price",
          "Year 3 Price"
        ],
        "rows": [
          [
            "Bread (10 loaves)",
            "$3",
            "$4",
            "$5"
          ],
          [
            "Coffee (5 pounds)",
            "$10",
            "$12",
            "$14"
          ]
        ]
      },
      "rule": "CPI_t = (Basket Cost in Year t / Basket Cost in Base Year) × 100, and the inflation rate between Year 2 and Year 3 equals [(CPI₃ − CPI₂) / CPI₂] × 100%（CPI等于当期篮子成本除以基期篮子成本乘100；第2至第3年通胀率等于[(CPI₃ − CPI₂) / CPI₂] × 100%）。",
      "stem": "A typical urban household's fixed market basket consists of 10 loaves of bread and 5 pounds of coffee, with prices over three years shown in the table. Using Year 1 as the base year, what is the annual inflation rate between Year 2 and Year 3?",
      "clue": "inflation rate between Year 2 and Year 3",
      "coach": "审题抓手：看清题干问的是 inflation rate between Year 2 and Year 3（第2年到第3年的通胀率，注意起始年 Year 2 不是基年！）。先算出 Year 1、Year 2、Year 3 购买“10条面包 + 5磅咖啡”的总成本及对应 CPI，再用 [(CPI₃ − CPI₂) ÷ CPI₂] × 100% 求解，严防直接把 CPI₃ − CPI₂ 当答案！",
      "options": [
        "16.7%",
        "25.0%",
        "50.0%",
        "20.0%",
        "150.0%"
      ],
      "correct": 3,
      "explanation": "第一步计算各年固定市场篮子总成本：① 基年 Year 1 成本 = 10 × $3 + 5 × $10 = $30 + $50 = $80（CPI₁ = 100）；② Year 2 成本 = 10 × $4 + 5 × $12 = $40 + $60 = $100，故 CPI₂ = ($100 / $80) × 100 = 125；③ Year 3 成本 = 10 × $5 + 5 × $14 = $50 + $70 = $120，故 CPI₃ = ($120 / $80) × 100 = 150。第二步计算 Year 2 到 Year 3 的通货膨胀率：[(CPI₃ − CPI₂) / CPI₂] × 100% = [(150 − 125) / 125] × 100% = (25 / 125) × 100% = 20.0%，故 D 正确。B（25.0%）是直接用 150 − 125 忘记除以起始年 CPI₂=125 的最高频错解；A（16.7%）误除以 CPI₃=150；C（50.0%）是 Year 1 到 Year 3 的两年累计通胀率；E（150.0%）混淆了 CPI₃ 指数与通胀率。"
    },
    {
      "term": "Disinflation vs. deflation",
      "translation": "反通货膨胀（通胀放缓）与通货紧缩辨析",
      "skill": "1.B",
      "rule": "Disinflation occurs when the inflation rate remains positive but declines over time, meaning the overall price level continues to rise at a slower pace（反通货膨胀指通胀率仍为正值但逐年回落，此时总体物价水平仍在继续上涨，只是涨幅放缓）。",
      "stem": "An economy's Consumer Price Index is 200 in Year 1, 220 in Year 2, 231 in Year 3, and 235.62 in Year 4. Which statement accurately describes this economy between Year 2 and Year 4?",
      "clue": "220 in Year 2",
      "coach": "审题抓手：先看 CPI 数值本身是升还是降（200 → 220 in Year 2 → 231 → 235.62，物价水平每年都在往上涨！），再口算每年的通胀率百分比：Year 1→2 是 +10%，Year 2→3 是 (231−220)/220 = +5%，Year 3→4 是 +2%。正的通胀率一路从 10% 降到 5% 再降到 2%，对应哪个专业术语？",
      "options": [
        "The economy experienced disinflation, with the overall price level still rising at a decreasing rate.",
        "The economy experienced deflation, with the overall price level falling each year after Year 2.",
        "The purchasing power of a unit of currency increased between Year 2 and Year 4.",
        "The economy experienced hyperinflation because the CPI exceeded 200 in every year.",
        "Real wages automatically increased for all workers with fixed nominal salaries."
      ],
      "correct": 0,
      "explanation": "核算各年通胀率：Year 1 至 Year 2 为 (220 − 200) / 200 = +10%；Year 2 至 Year 3 为 (231 − 220) / 220 = +5%；Year 3 至 Year 4 为 (235.62 − 231) / 231 = +2%。在第 2 年至第 4 年间，通货膨胀率始终为正值但逐年回落（+10% → +5% → +2%），即总体物价水平仍在持续上升（CPI 从 220 升至 235.62），只是上涨速度放缓，这正是反通货膨胀/通胀放缓（Disinflation）的标准定义，故 A 正确。由于物价水平仍在上涨（而非负通胀的 Deflation），单位货币购买力与固定名义工资的实际购买力均继续下降（排除 B、C、E）。"
    },
    {
      "term": "CPI substitution bias",
      "translation": "固定篮子替代偏差导致CPI高估生活成本",
      "skill": "1.D",
      "rule": "Because the CPI holds basket quantities fixed at base-year levels, it ignores consumer substitution toward relatively cheaper goods and overstates true cost-of-living increases（由于CPI将篮子数量固定在基期水平，忽略了消费者向相对便宜替代品的转向，从而高估真实生活成本涨幅）。",
      "stem": "After a severe frost doubles the retail price of oranges while apple prices remain constant, consumers sharply cut orange purchases and buy more apples instead. Because the Consumer Price Index continues weighting oranges by the base-year quantity of oranges, how is the CPI's estimate of cost-of-living inflation affected?",
      "clue": "base-year quantity of oranges",
      "coach": "审题抓手：聚焦题干冲突——现实中消费者已经改买便宜苹果避开了高价橙子，但 CPI 算法依然按 base-year quantity of oranges（基年原本的大量橙子）来计价。算出来的 CPI 涨幅会比老百姓实际感受到的生活成本涨幅偏高（Overstate）还是偏低（Understate）？这叫什么偏差？",
      "options": [
        "It understates true cost-of-living inflation due to quality improvement bias.",
        "It accurately measures true cost-of-living inflation because food prices are excluded from core CPI.",
        "It overstates true cost-of-living inflation due to substitution bias.",
        "It understates true cost-of-living inflation due to substitution bias.",
        "It overstates true cost-of-living inflation because apples are classified as an intermediate good."
      ],
      "correct": 2,
      "explanation": "当橙子相对大幅涨价而替代品苹果价格不变时，理性消费者会减少购买橙子、改买苹果，从而缓冲实际生活开支的上升；然而 CPI 采用固定基期市场篮子（Fixed base-year market basket），假定消费者仍按基年数量购买昂贵的橙子，忽略了这种消费替代行为。这种替代偏差（Substitution bias）导致 CPI 高估（Overstates）了消费者维持同等生活水平所面临的真实生活成本涨幅，故 C 正确。"
    }
  ],
  "macro:2.5": [
    {
      "term": "Unanticipated inflation redistribution",
      "translation": "未预期高通胀下的实际利率与借贷损益",
      "skill": "3.A",
      "rule": "Realized real interest rate ≈ i − π_actual; when actual inflation exceeds expected inflation, the realized real interest rate falls below the expected real rate, benefiting fixed-rate borrowers at the expense of lenders（事后实际利率≈名义利率−实际通胀率；当实际通胀高于预期通胀时，事后实际利率低于预期，固定利率借款人获益、贷款人受损）。",
      "stem": "A commercial bank issues a 10-year fixed-rate mortgage at a nominal interest rate of 6 percent when both the bank and the homeowner expect annual inflation to be 2 percent. If actual inflation unexpectedly averages 8 percent per year over the 10-year period, what is the realized real interest rate and how is wealth redistributed?",
      "clue": "nominal interest rate of 6 percent",
      "coach": "审题抓手：套用费雪方程式 r = i − π 算两笔账！已知固定 nominal interest rate of 6 percent（i = 6%）：① 签约时预期 π_e = 2%，原本预期的实际利率 r_e 是多少？② 实际发生 π_actual = 8%，事后真实实现的实际利率 r_actual = 6% − 8% 是多少（注意正负号）？实际利率变负对欠房贷的房主（Borrower）和放贷银行（Lender）谁有利？",
      "options": [
        "The realized real interest rate is +4 percent, redistributing wealth from the homeowner to the bank.",
        "The realized real interest rate is +14 percent, redistributing wealth from the homeowner to the bank.",
        "The realized real interest rate is +2 percent, leaving both the bank and the homeowner unaffected.",
        "The realized real interest rate is -2 percent, redistributing wealth from the homeowner to the bank.",
        "The realized real interest rate is -2 percent, redistributing wealth from the bank to the homeowner."
      ],
      "correct": 4,
      "explanation": "根据费雪方程式（Fisher equation）：签约时借贷双方预期的实际利率 r_expected = i − π_expected = 6% − 2% = +4%。当实际通胀率意外飙升至 8% 时，事后实现的实际利率（Realized real interest rate）r_actual = i − π_actual = 6% − 8% = −2%。由于房主（Homeowner / Fixed-rate borrower）按固定名义利率用购买力大幅缩水的货币偿还贷款（甚至实际利率为负），而银行（Lender）收回本息的真实购买力远低于预期，真实财富从放贷银行向借款房主转移，故 E 正确。"
    },
    {
      "term": "Real wage growth calculation",
      "translation": "名义薪资涨幅与CPI通胀率下的实际工资计算",
      "skill": "2.C",
      "rule": "The percentage change in real income equals the percentage change in nominal income minus the percentage change in the price index (%ΔReal ≈ %ΔNominal − π)（实际收入变动百分比约等于名义收入变动百分比减去价格指数通胀率）。",
      "stem": "An aerospace engineer's employment contract raises her annual nominal salary from $80,000 in Year 1 to $84,800 in Year 2. Over the same period, the Consumer Price Index rises from 200 to 218. Which of the following accurately describes the change in her real salary?",
      "clue": "$80,000 in Year 1 to $84,800 in Year 2",
      "coach": "审题抓手：千万别用 218 − 200 = 18% 当通胀率！分两步分别算百分比增长率：① 名义年薪从 $80,000 in Year 1 to $84,800 in Year 2 涨了百分之几（4,800 ÷ 80,000）？② CPI 从 200 涨到 218 的通胀率是百分之几（18 ÷ 200）？最后用“名义涨幅 − 通胀率”看正负与数值！",
      "options": [
        "Her real salary increased by approximately 6 percent because her nominal salary rose by $4,800.",
        "Her real salary decreased by approximately 3 percent because the 9 percent inflation rate exceeded her 6 percent nominal raise.",
        "Her real salary decreased by approximately 12 percent because the CPI rose by 18 points while her salary rose by 6 percent.",
        "Her real salary increased by approximately 3 percent because her nominal raise outpaced inflation.",
        "Her real salary remained unchanged because both her nominal salary and the CPI increased."
      ],
      "correct": 1,
      "explanation": "第一步计算名义年薪增长率：%ΔNominal Salary = [($84,800 − $80,000) / $80,000] × 100% = ($4,800 / $80,000) × 100% = +6.0%。第二步计算同期通货膨胀率：π = [(218 − 200) / 200] × 100% = (18 / 200) × 100% = +9.0%。第三步计算实际年薪变动率：%ΔReal Salary ≈ %ΔNominal − π = +6.0% − 9.0% = −3.0%。由于 9% 的物价涨幅超过了 6% 的名义加薪幅度，她的实际购买力下降了约 3%，故 B 正确。C 错误地把 CPI 点数差（218 − 200 = 18）直接当成了 18% 通胀率。"
    },
    {
      "term": "Unexpected deflation",
      "translation": "未预期通货紧缩的受益群体判定",
      "skill": "3.A",
      "rule": "Unexpected deflation (negative actual inflation below expectations) increases the purchasing power of fixed nominal payments and raises realized real interest rates, benefiting solvent fixed-rate lenders（未预期通货紧缩会提高固定名义还款额的实际购买力并推高实际利率，使未遭遇违约的固定利率贷款人受益）。",
      "stem": "Suppose loan contracts across an economy were signed under the expectation of a +2 percent annual inflation rate, but the actual inflation rate turns out to be -3 percent. Assuming borrowers remain solvent and do not default, which of the following groups benefits directly from this unexpected deflation?",
      "clue": "actual inflation rate turns out to be -3 percent",
      "coach": "审题抓手：注意题干情景是意外通货紧缩——预期 +2%，结果 actual inflation rate turns out to be -3 percent（物价水平下跌了 3%，每一块钱变得更值钱了！）。在借款人不违约的前提下，按合同收到固定金额还款的债权人（Lenders）和欠着固定金额债务的债务人（Borrowers/Debtors），谁收回或支付的真实购买力变多了？",
      "options": [
        "Lenders who receive fixed nominal loan repayments from borrowers",
        "Homeowners paying off fixed-nominal-rate 30-year mortgages",
        "National governments carrying large stocks of fixed-rate nominal public debt",
        "Agricultural borrowers repaying fixed-rate equipment loans while crop prices fall",
        "Corporations that financed factory construction by issuing fixed-coupon long-term bonds"
      ],
      "correct": 0,
      "explanation": "当预期通胀为 +2% 而实际通胀率为 −3%（意外通货紧缩 Unexpected deflation）时，物价总体下跌使得每单位货币的真实购买力大幅上升，事后实现的实际利率比签约预期高出 5 个百分点［r_actual − r_e = (i − (−3%)) − (i − 2%) = +5%］。在借款人不违约的前提下，收取固定名义还款额的贷款人/债权人（Lenders）拿回了购买力远超预期的货币，从而直接受益，故 A 正确。B（固定利率房贷借款人）、C（背负固定利率国债的政府）、D（农产品跌价却要还固定贷款的农户）和 E（发行固定票息长期债券融资的企业）全部属于固定利率债务人（Borrowers/Debtors），在意外通缩中真实偿债负担加重而受损。"
    }
  ],
  "macro:2.6": [
    {
      "term": "Real GDP and GDP deflator calculation",
      "translation": "两年期价格产量表计算实际GDP与GDP平减指数",
      "skill": "2.C",
      "table": {
        "columns": [
          "Product",
          "Year 1 Price",
          "Year 1 Quantity",
          "Year 2 Price",
          "Year 2 Quantity"
        ],
        "rows": [
          [
            "Wind Turbines",
            "$10",
            "15",
            "$13",
            "30"
          ],
          [
            "Software Licenses",
            "$5",
            "30",
            "$6",
            "40"
          ]
        ]
      },
      "rule": "Real GDP in Year 2 equals Σ(P₁ × Q₂) using base-year prices and Year 2 quantities, and the Year 2 GDP deflator equals (Nominal GDP₂ / Real GDP₂) × 100（第2年实际GDP等于基年价格乘第2年产量之和 Σ(P₁×Q₂)，第2年GDP平减指数等于名义GDP₂除以实际GDP₂乘100）。",
      "stem": "An economy produces only two final goods—wind turbines and software licenses—with prices and quantities over two years shown in the table. Assuming Year 1 is the base year, what are Real GDP and the GDP deflator in Year 2?",
      "clue": "Year 1 is the base year",
      "coach": "审题抓手：看到 Year 1 is the base year，立刻写下防混口诀：Real GDP₂ 锁基年【价格】（P₁ × Q₂），绝不是 P₂ × Q₁！先算：① Nominal GDP₂ = P₂ × Q₂ 求和；② Real GDP₂ = P₁ × Q₂ 求和；③ GDP Deflator₂ = (Nominal GDP₂ ÷ Real GDP₂) × 100。",
      "options": [
        "Real GDP = $300; GDP deflator = 210",
        "Real GDP = $375; GDP deflator = 168",
        "Real GDP = $500; GDP deflator = 126",
        "Real GDP = $500; GDP deflator = 79.4",
        "Real GDP = $630; GDP deflator = 100"
      ],
      "correct": 2,
      "explanation": "分三步精确计算：① Year 2 名义 GDP（P₂ × Q₂）= ($13 × 30) + ($6 × 40) = $390 + $240 = $630；② Year 2 实际 GDP（用基年 Year 1 价格乘 Year 2 产量 P₁ × Q₂）= ($10 × 30) + ($5 × 40) = $300 + $200 = $500；③ Year 2 GDP 平减指数 = (Nominal GDP₂ / Real GDP₂) × 100 = ($630 / $500) × 100 = 126，故 C 正确。B（$375）是把价格和数量配反算成 P₂ × Q₁（13×15 + 6×30 = 375，即 CPI 篮子分子）的最高频错解；D 把平减指数分子分母颠倒（500/630×100≈79.4）；A 误用基年 GDP（$300）；E 误把名义 GDP 当成实际 GDP。"
    },
    {
      "term": "Deflating nominal GDP",
      "translation": "利用GDP平减指数折算实际GDP与真实增长率",
      "skill": "2.C",
      "rule": "Real GDP = (Nominal GDP / GDP Deflator) × 100, and real output growth equals [(Real GDP_new − Real GDP_old) / Real GDP_old] × 100%（实际GDP等于名义GDP除以GDP平减指数再乘100；真实产出增长率等于新旧实际GDP的百分比变化）。",
      "stem": "In 2020, the base year, a nation's nominal GDP was $1,200 billion. By 2025, nominal GDP reached $1,800 billion while the GDP deflator was 125. What was the nation's real GDP in 2025 (in constant 2020 dollars), and by what percentage did real output grow between 2020 and 2025?",
      "clue": "GDP deflator was 125",
      "coach": "审题抓手：已知 2020 是基年（故 2020 年 Real GDP = Nominal GDP = $1,200B），2025 年名义 GDP 为 $1,800B 且 GDP deflator was 125。代入公式 Real GDP = (Nominal GDP ÷ Deflator) × 100 算出 2025 年实际 GDP，再与 2020 年的 $1,200B 算精确百分比增幅！",
      "options": [
        "$1,800 billion, representing a 50 percent increase in real output",
        "$2,250 billion, representing an 87.5 percent increase in real output",
        "$1,500 billion, representing a 25 percent increase in real output",
        "$1,440 billion, representing a 20 percent increase in real output",
        "$960 billion, representing a 20 percent decrease in real output"
      ],
      "correct": 3,
      "explanation": "第一步：2020 年为基年（GDP deflator = 100），因此 2020 年实际 GDP = 名义 GDP = $1,200 billion。第二步：将 2025 年名义 GDP 剔除价格膨胀折算为 2020 年不变美元的实际 GDP：Real GDP₂₀₂₅ = ($1,800 billion / 125) × 100 = $1,440 billion。第三步：计算 2020 年至 2025 年真实产出的累计增长百分比：[($1,440B − $1,200B) / $1,200B] × 100% = ($240B / $1,200B) × 100% = 20%，故 D 正确。A 未剔除通胀直接算名义增幅（50%）；B 误将名义 GDP 乘以 1.25（$2,250B）；C 是直接用名义总增幅 50% 粗略减去价格总涨幅 25% 导致的跨多年复合大数近似误差。"
    },
    {
      "term": "CPI versus GDP deflator coverage",
      "translation": "CPI与GDP平减指数收录范围差异对比",
      "skill": "1.D",
      "rule": "Imported consumer goods are included in the CPI market basket but excluded from domestic GDP and the GDP deflator, whereas domestically produced capital and military goods enter the GDP deflator but not the CPI（进口消费品计入CPI市场篮子但不计入本国GDP及GDP平减指数；本国生产的资本品与军工采购品计入GDP平减指数但不计入CPI）。",
      "stem": "Which of the following price increases will directly raise a nation's Consumer Price Index (CPI) without directly changing its GDP deflator?",
      "clue": "without directly changing its GDP deflator",
      "coach": "审题抓手：寻找“在 CPI 里面、但【不在】本国 GDP Deflator 里面”的商品（without directly changing its GDP deflator）！回忆两者的核心边界：CPI 看“本国家庭买了什么消费品”，GDP Deflator 看“本国国境之内生产了什么最终品”。如果本国家庭买的消费品是在外国制造进口进来的呢？",
      "options": [
        "An increase in the price of domestically manufactured fighter jets purchased by the defense ministry",
        "An increase in the retail price of imported coffee beans and foreign-made smartphones bought by domestic households",
        "An increase in the price of domestically built industrial robotics purchased by domestic auto plants",
        "An increase in the price of domestically produced agricultural machinery exported to foreign farms",
        "An increase in the share prices of domestic technology stocks traded on the national stock exchange"
      ],
      "correct": 1,
      "explanation": "CPI 衡量本国典型城市家庭购买的一篮子消费品与服务的价格，其中【包含进口消费品】（如家庭日常购买的进口咖啡豆与外国制造的智能手机），因此其涨价会直接推高本国 CPI；但 GDP 及 GDP 平减指数（GDP deflator）仅衡量【本国境内生产】的最终商品与服务（进口品在 C − M 中被彻底抵消），故进口消费品涨价不会直接改变本国 GDP 平减指数，B 正确。A（国产军机，属 G）、C（国产工业机器人，属 I）和 D（国产出口农机，属 X）均在国内生产但非本国家庭消费品，其涨价会推高 GDP 平减指数而不会直接推高 CPI；E（股票价格）既不计入 CPI 也不计入 GDP 平减指数。"
    }
  ],
  "macro:2.7": [
    {
      "term": "Turning points and phases",
      "translation": "GDP时间序列表识别波谷、产出缺口与失业率",
      "skill": "2.A",
      "table": {
        "columns": [
          "Year",
          "Actual Real GDP ($ billions)",
          "Potential Real GDP ($ billions)"
        ],
        "rows": [
          [
            "Year 1",
            "$1,040",
            "$1,000"
          ],
          [
            "Year 2",
            "$1,020",
            "$1,020"
          ],
          [
            "Year 3",
            "$990",
            "$1,040"
          ],
          [
            "Year 4",
            "$1,030",
            "$1,060"
          ],
          [
            "Year 5",
            "$1,080",
            "$1,080"
          ]
        ]
      },
      "rule": "A trough is the lowest turning point where contraction transitions into expansion; whenever actual real GDP is below potential real GDP, a negative output gap exists and the actual unemployment rate exceeds the NRU（波谷是实际GDP由降转升的最低转折点；只要实际GDP低于潜在GDP，即存在负产出缺口且实际失业率高于自然失业率）。",
      "stem": "The table tracks actual real GDP and potential real GDP over five years for an economy whose natural rate of unemployment is 4.5 percent. Based on the data, which of the following statements is correct?",
      "clue": "natural rate of unemployment is 4.5 percent",
      "coach": "审题抓手：已知 natural rate of unemployment is 4.5 percent（NRU = 4.5%），分两列审视表格：① 看中间列 Actual Real GDP 的涨跌轨迹（1,040 → 1,020 → 990 → 1,030 → 1,080），哪一年是触底转升的 Trough？② 逐年对比 Actual 与 Potential：Year 2 和 Year 5 相等（u = 4.5%）；Year 3（990 vs. 1,040）和 Year 4（1,030 vs. 1,060）都是 Actual < Potential，缺口是多少、失业率大于还是小于 4.5%？",
      "options": [
        "Year 3 marks a business-cycle trough with a $50 billion negative output gap and an actual unemployment rate above 4.5 percent.",
        "Year 1 has a $40 billion positive output gap and an actual unemployment rate greater than 4.5 percent.",
        "Year 2 and Year 5 have an actual unemployment rate equal to 0 percent because actual output equals potential output.",
        "Year 4 experiences a positive output gap with an actual unemployment rate below 4.5 percent because real GDP rose from Year 3.",
        "Potential real GDP declined during the contraction between Year 1 and Year 3."
      ],
      "correct": 0,
      "explanation": "逐项核验表格数据：实际 GDP 从 Year 1（$1,040B）一路下降至 Year 3（$990B），随后在 Year 4（$1,030B）和 Year 5（$1,080B）回升，因此 Year 3 是由收缩转为扩张的最低转折点——波谷（Trough）。在 Year 3，产出缺口 = 实际 GDP − 潜在 GDP = $990B − $1,040B = −$50 billion（即 $50 billion 的负产出缺口/衰退缺口）；由于实际产出低于潜在产出，存在正的周期性失业，实际失业率必定高于 4.5% 的自然失业率，故 A 正确。B 错误在于 Year 1 正产出缺口下实际失业率应【低于】4.5%；C 错误在于 Y = Yf 时实际失业率等于 4.5%（NRU）而非 0%；D 掉入经典复苏早期陷阱——Year 4 虽处于扩张期，但 $1,030B < $1,060B 仍为 -$30B 负缺口，失业率仍高于 4.5%；E 错误在于潜在 GDP 每年稳定增长（1,000 → 1,080）。"
    },
    {
      "term": "Positive output gap and NRU",
      "translation": "波峰与正产出缺口下的失业率特征",
      "skill": "1.C",
      "rule": "When actual real GDP exceeds potential real GDP (a positive or inflationary output gap), labor markets overheat and the actual unemployment rate falls below the natural rate of unemployment（当实际GDP超过潜在GDP即处于正产出/通胀缺口时，劳动力市场过热，实际失业率低于自然失业率）。",
      "stem": "When an economy operates near a business-cycle peak where actual real GDP exceeds potential real GDP, how does the economy's actual unemployment rate compare with its natural rate of unemployment?",
      "clue": "actual real GDP exceeds potential real GDP",
      "coach": "审题抓手：锁定核心条件 actual real GDP exceeds potential real GDP（Y > Yf，处于趋势线上方的波峰过热区）。回忆产出与失业的反向镜像铁律：企业加班加点超负荷赶工抢招工人时，实际失业率会比正常充分就业时的自然失业率（NRU）更高、相等，还是更低（但大于零）？",
      "options": [
        "The actual unemployment rate exceeds the natural rate of unemployment due to positive cyclical unemployment.",
        "The actual unemployment rate equals the natural rate of unemployment because the economy is at peak efficiency.",
        "The actual unemployment rate falls to exactly zero because all frictional and structural unemployment disappears.",
        "The natural rate of unemployment rises to match the higher actual unemployment rate.",
        "The actual unemployment rate is below the natural rate of unemployment, creating an inflationary output gap."
      ],
      "correct": 4,
      "explanation": "潜在实际 GDP（Potential real GDP）对应的是实际失业率等于自然失业率（NRU）的充分就业产出基准。当经济运行在波峰附近、实际 GDP 超过潜在 GDP（Y > Yf）时，经济处于正产出缺口/通胀缺口（Positive / Inflationary output gap）：企业超负荷运转并激烈争抢劳动力，使得求职匹配周期短暂压缩（负周期性失业），从而导致实际失业率【低于】自然失业率（0 < Actual UR < NRU），并伴随工资与物价上涨压力，故 E 正确。"
    },
    {
      "term": "Potential output trend line",
      "translation": "实际GDP曲线与潜在产出趋势线交点的经济含义",
      "skill": "1.A",
      "rule": "Whenever the actual real GDP curve intersects the potential output trend line on a business-cycle graph, the output gap is zero, cyclical unemployment is zero, and the actual unemployment rate equals the NRU（经济周期图上实际GDP曲线与潜在产出趋势线相交处，产出缺口为零，周期性失业为零，实际失业率等于自然失业率）。",
      "stem": "On a standard business-cycle graph with real GDP on the vertical axis and time on the horizontal axis, which condition holds at every point where the actual real GDP curve intersects the upward-sloping potential output trend line?",
      "clue": "intersects the upward-sloping potential output trend line",
      "coach": "审题抓手：在脑海中画出经济周期图——横轴 Time，纵轴 Real GDP，波浪线（Actual Real GDP）穿过斜向上直线（intersects the upward-sloping potential output trend line）。在交点处，Actual Real GDP 恰好等于 Potential Real GDP！这意味着哪一类失业恰好归零？实际失业率等于什么？",
      "options": [
        "The economy is at either a business-cycle peak or a business-cycle trough.",
        "Frictional, structural, and cyclical unemployment are all simultaneously equal to zero.",
        "Cyclical unemployment equals zero, and the actual unemployment rate equals the natural rate of unemployment.",
        "The inflation rate must be negative because the output gap has closed.",
        "Nominal GDP must equal real GDP because the price level returns to the base-year level."
      ],
      "correct": 2,
      "explanation": "在经济周期图上，向右上方倾斜的潜在产出趋势线（Potential output trend line）代表充分就业产出（Full-employment output）。每当波动的实际 GDP 曲线与潜在产出趋势线相交时，实际 GDP 恰好等于潜在 GDP（产出缺口为零），此时与经济周期波动相关的周期性失业（Cyclical unemployment）恰好等于零，但正常的摩擦性与结构性失业依然存在，故实际失业率严格等于自然失业率（Actual UR = NRU），C 正确。波峰和波谷分别位于趋势线上方最高处与下方最低处而非交点处（排除 A）；总失业率不为零（排除 B）。"
    }
  ],
  "macro:3.1": [
    {
      "term": "Downward slope of AD",
      "translation": "总需求曲线向下倾斜的机制",
      "skill": "1.B",
      "rule": "The downward slope of AD reflects the real wealth effect, interest rate effect, and exchange rate effect—not microeconomic substitution across domestic goods（AD 向右下倾斜源于实际财富、利率与汇率三大效应，而非微观国内商品替代）。",
      "stem": "Which of the following best explains the downward slope of the aggregate demand curve when the overall price level increases?",
      "clue": "downward slope of the aggregate demand curve",
      "coach": "审题抓手：聚焦题干 downward slope of the aggregate demand curve。回想总体价格水平（PL）上升时的三条宏观传导链（财富缩水、货币需求上升推高利率、净出口减少），警惕微观“国内替代品价格不变”陷阱。",
      "options": [
        "Consumers substitute cheaper domestically produced goods for more expensive domestic goods.",
        "Households demand more money for transactions, driving up interest rates and reducing investment spending.",
        "Nominal wages remain permanently fixed while corporate profits fall across all industries.",
        "The real purchasing power of fixed-value money assets increases, encouraging higher saving.",
        "Domestic goods become relatively cheaper to foreigners, causing net exports to expand."
      ],
      "correct": 1,
      "explanation": "这是典型的利率效应（Interest Rate Effect）：总体价格水平（PL）上升使企业和家庭日常交易需要持有更多货币，货币需求（MD）增加从而推高名义利率（i ↑），融资成本上升抑制了企业投资支出（I ↓）和利率敏感型消费，使总需求量减少，故第 2 项正确。第 1 项是微观单品需求的替代效应，不能解释宏观总体物价变动；第 3 项描述的是短期总供给（SRAS）粘性工资逻辑且方向错误；第 4、5 项把价格上升对实际财富和净出口的影响说反了（PL ↑ 会令实际购买力下降、本国出口变贵从而净出口减少）。"
    },
    {
      "term": "Determinants of aggregate demand",
      "translation": "总需求曲线的平移因素",
      "skill": "3.A",
      "rule": "Any autonomous increase in C, I, G, or Xn at a given price level shifts the AD curve to the right, including purchases of newly built residential housing in investment (I)（给定物价下 C、I、G、Xn 的自发增加使 AD 右移，新建住宅计入投资 I）。",
      "stem": "Which of the following events will cause a rightward shift of a nation's aggregate demand curve in the short run?",
      "clue": "rightward shift of a nation's aggregate demand curve",
      "coach": "审题抓手：要使 AD 整条向右平移（rightward shift），必须在给定价格水平下令 C、I、G 或 Xn 增加。逐项核查哪个选项真正计入当期 GDP 支出且方向为正，排除总体物价自身变动与纯金融证券交易。",
      "options": [
        "A decrease in the economy's overall aggregate price level",
        "An increase in household purchases of existing corporate stocks and bonds",
        "An appreciation of the nation's currency on the foreign exchange market",
        "A surge in household purchases of newly constructed residential homes",
        "An increase in personal income tax rates passed by the legislature"
      ],
      "correct": 3,
      "explanation": "新建住宅（Newly constructed residential homes）在国民收入核算中计入总私人国内投资（Investment, I）。新建住宅购买激增直接拉升 I，在既定价格水平下使 AD 曲线向右平移，故第 4 项正确。第 1 项总体价格水平下降只会导致沿原 AD 曲线向右下方点动，不会平移曲线；第 2 项买卖股票债券属于金融资产交易，不计入 GDP 中的 I；第 3 项本币升值会抑制出口、刺激进口（Xn ↓），使 AD 左移；第 5 项提高个人所得税会减少可支配收入与消费（C ↓），使 AD 左移。"
    },
    {
      "term": "Foreign income and net exports",
      "translation": "外国收入冲击对总需求的影响",
      "skill": "2.A",
      "rule": "A recession in trading-partner countries reduces foreign demand for domestic exports (X ↓ → Xn ↓), shifting the domestic AD curve to the left（贸易伙伴陷入衰退会削减对本国出口品的需求，导致 Xn 下降、AD 左移）。",
      "stem": "Suppose several of Country A's major trading partners enter a severe recession while Country A's domestic price level is initially unchanged. What is the immediate impact on Country A's aggregate demand?",
      "clue": "major trading partners enter a severe recession",
      "coach": "审题抓手：抓住外生冲击 major trading partners enter a severe recession。思考外国居民和企业收入下降会如何影响他们购买 Country A 出口商品的能力，进而通过净出口（Xn）把 AD 推向哪一侧。",
      "options": [
        "There is a movement up along Country A's aggregate demand curve.",
        "There is no change in Country A's aggregate demand because domestic income did not change.",
        "Aggregate demand shifts to the right because Country A's imports decrease.",
        "Short-run aggregate supply shifts to the left while aggregate demand stays fixed.",
        "Aggregate demand shifts to the left because demand for Country A's exports decreases."
      ],
      "correct": 4,
      "explanation": "主要贸易伙伴陷入严重衰退会导致外国国民收入下降，外国买家对 Country A 出口商品的需求随之萎缩（Exports X ↓），使 Country A 的净出口（Xn = X − M）在既定价格水平下减少，从而令 Country A 的总需求（AD）曲线向左平移，故第 5 项正确。第 1 项混淆了外生冲击平移与物价引起的沿线移动；第 2 项忽略了开放经济中净出口 Xn 是 AD 的组成部分；第 3 项方向反了（外国衰退直接打击的是本国出口 X 而非本国进口 M）；第 4 项混淆了 AD 与 SRAS。"
    }
  ],
  "macro:3.2": [
    {
      "term": "Spending multiplier from consumption schedule",
      "translation": "由消费表计算边际消费倾向与支出乘数",
      "skill": "2.C",
      "rule": "Calculate MPC = ΔC / ΔYD from changes between two rows, then multiply autonomous ΔI by 1 / (1 − MPC)（用两行差值 ΔC/ΔYD 求出 MPC，再将自发投资增量乘以 1/(1−MPC)）。",
      "stem": "Based on the household disposable income and consumption schedule shown in the table, if autonomous business investment increases by $12 billion in an economy with no crowding out, what is the maximum possible increase in real GDP?",
      "clue": "autonomous business investment increases by $12 billion",
      "table": {
        "columns": [
          "Real Disposable Income",
          "Consumption Spending"
        ],
        "rows": [
          [
            "$40,000",
            "$37,000"
          ],
          [
            "$50,000",
            "$45,000"
          ],
          [
            "$60,000",
            "$53,000"
          ]
        ]
      },
      "coach": "审题抓手：先看表格任取两行算出 ΔYD 与 ΔC 之比（注意千万别用单行 $45,000 ÷ $50,000！）。拿到 MPC 后算出支出乘数 1 / (1 − MPC)，再乘以 autonomous business investment increases by $12 billion。",
      "options": [
        "$9.6 billion",
        "$15 billion",
        "$60 billion",
        "$48 billion",
        "$120 billion"
      ],
      "correct": 2,
      "explanation": "第一步求 MPC：当实际可支配收入从 $40,000 增至 $50,000（ΔYD = $10,000）时，消费从 $37,000 增至 $45,000（ΔC = $8,000），故 MPC = $8,000 / $10,000 = 0.8，MPS = 1 − 0.8 = 0.2。第二步求支出乘数：Spending Multiplier = 1 / 0.2 = 5。第三步求最大产出增量：自发投资 ΔI = +$12 billion 直接适用支出乘数，最大 ΔReal GDP = 5 × $12 billion = $60 billion，故第 3 项正确。第 4 项（$48 billion）误用了税收/转移支付乘数 4；第 5 项（$120 billion）错把第二行单行比值 $45,000/$50,000 = 0.9 当成了 MPC（算出乘数 10）。"
    },
    {
      "term": "Tax and transfer multipliers",
      "translation": "税收乘数与转移支付乘数综合计算",
      "skill": "3.C",
      "rule": "Both tax cuts and transfer increases work indirectly through disposable income with multiplier magnitude MPC / MPS（减税和增加转移支付都通过可支配收入间接起作用，乘数绝对值均为 MPC/MPS）。",
      "stem": "In a closed economy with lump-sum taxes, the marginal propensity to save is 0.25. If the government cuts personal income taxes by $20 billion and simultaneously increases transfer payments by $10 billion, what is the maximum increase in aggregate demand?",
      "clue": "marginal propensity to save is 0.25",
      "coach": "审题抓手：由 marginal propensity to save is 0.25 先求出 MPC。注意减税（Tax cut）和增加转移支付（Transfer payments）都不是政府直接购买商品 G，两者都适用幅度为 MPC / MPS 的间接乘数，分别算出两项对 AD 的扩张量再相加。",
      "options": [
        "$90 billion",
        "$120 billion",
        "$30 billion",
        "$100 billion",
        "$40 billion"
      ],
      "correct": 0,
      "explanation": "已知 MPS = 0.25，故 MPC = 1 − 0.25 = 0.75。税收乘数 k_T = −MPC / MPS = −0.75 / 0.25 = −3；转移支付乘数 k_TR = +MPC / MPS = +3。减税 $20 billion（ΔT = −$20B）使 AD 最多增加 (−3) × (−$20B) = +$60 billion；增加转移支付 $10 billion（ΔTR = +$10B）使 AD 最多增加 (+3) × (+$10B) = +$30 billion。两者合计使 AD 最大增加 $60B + $30B = $90 billion，故第 1 项正确。第 2 项（$120 billion）把两项都误套了支出乘数 4；第 4 项（$100 billion）把转移支付误当成政府购买 G 套了乘数 4（$60B + $40B）。"
    },
    {
      "term": "Balanced-budget multiplier",
      "translation": "平衡预算乘数效应",
      "skill": "1.C",
      "rule": "An equal increase in government purchases (ΔG) and lump-sum taxes (ΔT) increases aggregate demand by 1 × ΔG because the spending multiplier exceeds the tax multiplier's magnitude by 1（等额增加政府购买与定额税使总需求净增加 1 × ΔG）。",
      "stem": "Assume an economy has a marginal propensity to consume of 0.8 and no crowding out. If the government increases infrastructure purchases by $50 billion and finances it completely with a $50 billion increase in lump-sum taxes, what is the maximum net change in aggregate demand?",
      "clue": "finances it completely with a $50 billion increase in lump-sum taxes",
      "coach": "审题抓手：看到 ΔG = +$50B 且 finances it completely with a $50 billion increase in lump-sum taxes（ΔT = +$50B），千万别以为一增一减刚好抵消为 0！分别用支出乘数和税收乘数算出一正一负两个效应再求和。",
      "options": [
        "$0, because the tax increase completely offsets the spending increase",
        "A decrease of $50 billion",
        "An increase of $250 billion",
        "An increase of $200 billion",
        "An increase of $50 billion"
      ],
      "correct": 4,
      "explanation": "已知 MPC = 0.8（MPS = 0.2），支出乘数 k_E = 1 / 0.2 = 5，税收乘数 k_T = −0.8 / 0.2 = −4。政府基建购买增加 $50 billion 使 AD 增加 5 × $50B = +$250 billion；定额税增加 $50 billion 使 AD 减少 (−4) × $50B = −$200 billion（因为被征税的家庭原本就会把这 $50B 中的 $10B 用于储蓄，首轮消费只缩减了 $40B）。两者相加净变动为 +$250B − $200B = +$50 billion（即平衡预算乘数 = 1），故第 5 项正确。"
    }
  ],
  "macro:3.3": [
    {
      "term": "Sticky nominal wages",
      "translation": "短期总供给曲线向上倾斜的原因",
      "skill": "1.B",
      "rule": "SRAS slopes upward because sticky nominal wages and input prices lag behind output price changes in the short run（SRAS 向右上倾斜是因为短期内名义工资与要素价格具有粘性，滞后于产品价格变动）。",
      "stem": "Why is the short-run aggregate supply curve upward sloping rather than vertical?",
      "clue": "upward sloping rather than vertical",
      "coach": "审题抓手：聚焦题干 upward sloping rather than vertical。对比短期（SR）与长期（LR）唯一的根本假设差异：短期内企业的哪一项核心成本受合同限制不能立刻随物价成比例调整？",
      "options": [
        "Nominal wages adjust instantaneously and proportionally to any change in the aggregate price level.",
        "The central bank automatically expands the money supply whenever the aggregate price level rises.",
        "Consumers purchase more domestic output as the real purchasing power of their wealth declines.",
        "Nominal wages and some input prices are sticky in the short run, so a higher price level raises per-unit profit margins and induces firms to expand output.",
        "Potential full-employment output increases whenever the inflation rate accelerates."
      ],
      "correct": 3,
      "explanation": "短期内由于劳资合同与供货协议的存在，名义工资（Nominal wages）和部分要素投入价格具有粘性（Sticky）。当总体价格水平上升时，最终产品售价提高而单位要素成本尚未同比例上升，单位利润空间扩大，激励企业增产，使 SRAS 向右上方倾斜，故第 4 项正确。第 1 项是长期总供给曲线（LRAS）垂直的前提假设；第 2、3、5 项均违背基本宏观机制（财富购买力下降会减少消费，且通胀本身不会提高潜在产能）。"
    },
    {
      "term": "Shifters of SRAS",
      "translation": "短期总供给曲线右移的驱动因素",
      "skill": "3.A",
      "rule": "Higher labor productivity or lower input costs reduce per-unit production costs and shift SRAS to the right（劳动生产率提升或要素成本下降会降低单位生产成本，使 SRAS 向右平移）。",
      "stem": "Which of the following developments will cause a nation's short-run aggregate supply curve to shift to the right?",
      "clue": "short-run aggregate supply curve to shift to the right",
      "coach": "审题抓手：要让 short-run aggregate supply curve to shift to the right，必须在既定价格水平下降低全社会企业的单位生产成本（Per-unit cost of production）。排除物价自身变动、需求端变动以及推高成本的冲击。",
      "options": [
        "An increase in the aggregate price level caused by higher government defense spending",
        "A widespread adoption of automation software that increases worker productivity while nominal wages remain unchanged",
        "A sharp increase in global crude oil and natural gas prices",
        "New collective-bargaining agreements that raise nominal wages across manufacturing industries",
        "An increase in per-unit excise taxes levied on domestic producers"
      ],
      "correct": 1,
      "explanation": "在名义工资不变的情况下，自动化软件普及大幅提高了劳动生产率（Productivity ↑），意味着每单位产出的要素耗费即单位生产成本下降，企业在任意给定价格水平下都愿意提供更多产出，SRAS 曲线向右平移，故第 2 项正确。第 1 项政府支出推高物价只会引起沿固定 SRAS 曲线向右上方移动；第 3 项能源涨价、第 4 项名义工资上涨和第 5 项对生产商加征从量税都会推高单位生产成本，使 SRAS 向左平移。"
    },
    {
      "term": "Inflationary expectations and SRAS",
      "translation": "通胀预期上升对短期总供给的影响",
      "skill": "2.A",
      "rule": "Higher expected inflation leads workers to negotiate higher nominal wages, raising production costs and shifting SRAS to the left without changing LRAS（通胀预期上升促使工人要求更高名义工资，推高生产成本使 SRAS 左移，而 LRAS 不变）。",
      "stem": "If workers and labor unions revise their inflationary expectations upward and successfully negotiate higher nominal wage contracts across the economy, what is the immediate effect on the aggregate supply curves?",
      "clue": "revise their inflationary expectations upward",
      "coach": "审题抓手：抓住 revise their inflationary expectations upward 并达成更高名义工资合同。先判断名义工资上升对企业短期单位成本的影响（决定 SRAS 方向），再思考实体资源数量或技术有没有改变（决定 LRAS 是否移动）。",
      "options": [
        "The short-run aggregate supply curve shifts to the left, while the long-run aggregate supply curve remains unchanged.",
        "Both the short-run and long-run aggregate supply curves shift to the left.",
        "The short-run aggregate supply curve shifts to the right because workers have more income to spend.",
        "There is a movement up along the existing short-run aggregate supply curve with no shift.",
        "The long-run aggregate supply curve shifts to the right while the short-run aggregate supply curve stays fixed."
      ],
      "correct": 0,
      "explanation": "预期通胀率上升促使工人成功谈下更高的名义工资（Nominal wages ↑），直接增加了各行业在既定物价水平下的单位生产成本，导致短期总供给曲线（SRAS）向左平移；与此同时，经济体的劳动力规模、实物资本存量与生产技术并未发生实质改变，因此潜在产出与长期总供给曲线（LRAS）保持不变，故第 1 项正确。"
    }
  ],
  "macro:3.4": [
    {
      "term": "Vertical LRAS and flexible wages",
      "translation": "长期总供给曲线垂直的原因",
      "skill": "1.A",
      "rule": "LRAS is vertical because in the long run all nominal wages and input prices adjust proportionally with the aggregate price level（长期内所有名义工资和投入品价格与总体物价同比例完全调整，使 LRAS 呈垂线）。",
      "stem": "Which statement explains why the long-run aggregate supply curve is vertical at the full-employment level of real output?",
      "clue": "vertical at the full-employment level of real output",
      "coach": "审题抓手：聚焦题干 vertical at the full-employment level of real output。垂直意味着纵轴总体物价（PL）无论怎样变化，横轴长期总产出都不变。思考在长期内，名义工资与物价同步同比例变化会对企业实际利润产生什么结果。",
      "options": [
        "Nominal wages are permanently fixed by multi-year labor contracts in the long run.",
        "Government fiscal policy automatically offsets every change in private consumption.",
        "In the long run, nominal wages and input prices adjust proportionally to changes in the aggregate price level, leaving real profit incentives and potential output unchanged.",
        "The marginal propensity to consume equals zero once an economy reaches full employment.",
        "Technology and physical capital stock cannot change over multi-decade periods."
      ],
      "correct": 2,
      "explanation": "在长期内，所有工资和要素价格都完全具有弹性（Fully flexible）。当总体价格水平变化时，名义工资及其他要素价格会按相同比例同步调整，企业的实际单位成本与实际利润激励保持不变，因此长期总产出完全由实体资源与技术决定，对价格水平完全无弹性（呈垂直线），故第 3 项正确。第 1 项描述的是短期粘性工资而非长期；第 2、4、5 项均不符合经济学事实。"
    },
    {
      "term": "Determinants of LRAS shifts",
      "translation": "同时推动短期与长期总供给右移的因素",
      "skill": "3.A",
      "rule": "Increases in physical capital stock, human capital, labor force, or technology expand maximum sustainable capacity, shifting both SRAS and LRAS right（实物资本、人力资本、劳动力或技术增加会扩大最大可持续产能，使 SRAS 与 LRAS 同时右移）。",
      "stem": "Which of the following changes will shift both the short-run aggregate supply curve and the long-run aggregate supply curve to the right?",
      "clue": "both the short-run aggregate supply curve and the long-run aggregate supply curve",
      "coach": "审题抓手：注意题干要求同时右移 both the short-run aggregate supply curve and the long-run aggregate supply curve。用“PPC 外移检验法”筛查：哪个选项真正扩充了一国的长期生产要素存量或技术水平？",
      "options": [
        "An increase in the aggregate price level that raises business revenues",
        "A temporary one-month drop in consumer inflation expectations",
        "An open-market purchase of government securities by the central bank that increases the money supply",
        "An across-the-board increase in corporate income tax rates",
        "Substantial net investment in new semiconductor factories and technical training that expands physical and human capital"
      ],
      "correct": 4,
      "explanation": "新建半导体晶圆厂与技术培训大规模扩充了一国的实物资本存量（Physical capital）和人力资本（Human capital），直接提高了经济体的劳动生产率与最大可持续产能（Potential output Yf ↑），因此既降低单位生产成本使 SRAS 右移，又推动垂直的 LRAS 向右平移（对应 PPC 外移），故第 5 项正确。第 1 项仅引起沿 SRAS 点动；第 2 项短期通胀预期下降仅使 SRAS 右移而不改变长期实体产能 LRAS；第 3 项货币扩张短期移动 AD（除非随后引发长期资本积累，直接效应在 AD）；第 4 项提高公司税会抑制投资与供给。"
    },
    {
      "term": "LRAS and the natural rate of unemployment",
      "translation": "长期总供给曲线与自然失业率的关系",
      "skill": "1.D",
      "rule": "Producing on the vertical LRAS curve (Y = Yf) implies zero cyclical unemployment, so the actual unemployment rate equals the natural rate of unemployment（产出位于 LRAS 上即 Y = Yf 时，周期性失业为零，实际失业率等于自然失业率）。",
      "stem": "When an economy produces a level of real GDP located directly on its vertical long-run aggregate supply curve, which of the following must be true?",
      "clue": "directly on its vertical long-run aggregate supply curve",
      "coach": "审题抓手：紧扣题干位置 directly on its vertical long-run aggregate supply curve（即 Y = Yf）。回想三大失业类型（摩擦性、结构性、周期性）中哪一种在充分就业产出时消失，哪两种仍然存在。",
      "options": [
        "The actual unemployment rate is zero percent because every willing worker holds a job.",
        "Cyclical unemployment is zero and the actual unemployment rate equals the natural rate of unemployment.",
        "Frictional and structural unemployment are both zero while cyclical unemployment is positive.",
        "The aggregate price level must be falling at a constant annual rate.",
        "The economy is operating strictly inside its production possibilities curve."
      ],
      "correct": 1,
      "explanation": "垂直的 LRAS 横坐标对应充分就业潜在产出（Yf）。当实际产出位于 LRAS 上时，经济不存在衰退或过热缺口，因此周期性失业（Cyclical unemployment）等于 0；但健康的劳动力流动（摩擦性失业）与技能匹配调整（结构性失业）依然存在，所以实际失业率恰好等于自然失业率（NRU = Frictional + Structural），且对应生产可能性曲线（PPC）边界上的点，故第 2 项正确。"
    }
  ],
  "macro:3.5": [
    {
      "term": "Recessionary output gap",
      "translation": "读图计算衰退缺口规模",
      "skill": "2.C",
      "rule": "A recessionary gap occurs when short-run equilibrium output (AD ∩ SRAS) is below full-employment output (LRAS), with size equal to Yf − Y1（当 AD 与 SRAS 交点位于 LRAS 左侧时产生衰退缺口，缺口规模为 Yf − Y1）。",
      "stem": "Based on the aggregate demand and aggregate supply diagram shown, the economy is currently in short-run equilibrium. What is the size of the recessionary gap?",
      "clue": "size of the recessionary gap",
      "figure": "output-gap",
      "coach": "审题抓手：求 size of the recessionary gap。先在图上找到 AD 与 SRAS 交点对应的横轴实际 GDP（Y1），再看右侧垂直 LRAS 对应的潜在产出（Yf），两者的水平差值即为衰退缺口规模。",
      "options": [
        "10 billion",
        "20 billion",
        "80 billion",
        "100 billion",
        "180 billion"
      ],
      "correct": 1,
      "explanation": "从图中读取关键坐标：AD 与 SRAS 相交于短期均衡实际产出 Y1 = 80 billion（对应价格水平 PL = 100），而代表充分就业潜在产出的垂直 LRAS 位于 Yf = 100 billion。由于 Y1 < Yf，经济处于衰退缺口，缺口大小 = Yf − Y1 = 100 billion − 80 billion = 20 billion，故第 2 项（20 billion）正确。80 billion 是当期实际产出，100 billion 是潜在产出（或价格水平指数），180 billion 是误将两者相加。"
    },
    {
      "term": "Inflationary gap and unemployment",
      "translation": "由失业率与自然失业率判断通胀缺口",
      "skill": "2.A",
      "rule": "When the actual unemployment rate is below the natural rate (u < NRU), actual output exceeds potential output (Y1 > Yf), placing AD ∩ SRAS to the right of LRAS（实际失业率低于自然失业率时，实际产出高于潜在产出，AD 与 SRAS 交点位于 LRAS 右侧）。",
      "stem": "Suppose an economy's natural rate of unemployment is 4.5 percent, while its actual unemployment rate is currently 3.1 percent. Which of the following accurately describes the economy's short-run equilibrium in the AD–AS model?",
      "clue": "actual unemployment rate is currently 3.1 percent",
      "coach": "审题抓手：对比两个失业率：NRU = 4.5%，而 actual unemployment rate is currently 3.1 percent（即 u < NRU）。回想失业率比正常自然水平还低说明劳动力市场过冷还是过热，当前产出 Y1 在垂直 LRAS 的左边还是右边？",
      "options": [
        "The economy is in long-run full-employment equilibrium on the LRAS curve.",
        "The intersection of AD and SRAS lies to the left of the vertical LRAS curve, creating a recessionary gap.",
        "Cyclical unemployment is positive and equal to 1.4 percent of the labor force.",
        "The intersection of AD and SRAS lies to the right of the vertical LRAS curve, creating an inflationary gap.",
        "The vertical LRAS curve has permanently shifted to the left of potential output."
      ],
      "correct": 3,
      "explanation": "实际失业率（3.1%）低于自然失业率（4.5%），即 u < NRU，说明经济处于超负荷雇佣与生产的过热状态，当期实际产出超过充分就业潜在产出（Y1 > Yf）。在 AD–AS 图中，这表现为 AD 与 SRAS 的短期均衡交点位于垂直 LRAS 曲线的右侧，形成正产出缺口即通胀缺口（Inflationary gap），故第 4 项正确。"
    },
    {
      "term": "Disequilibrium aggregate price level",
      "translation": "短期价格水平非均衡的库存调节机制",
      "skill": "1.C",
      "rule": "At an aggregate price level above short-run equilibrium, aggregate quantity supplied exceeds aggregate quantity demanded, causing unplanned inventory buildup and falling prices（当总体物价高于短期均衡值时，总供给量大于总需求量，非计划存货积压推动物价回落）。",
      "stem": "In the AD–AS model, if the current aggregate price level is temporarily above the short-run equilibrium price level, how do market forces restore short-run equilibrium?",
      "clue": "temporarily above the short-run equilibrium price level",
      "coach": "审题抓手：价格水平 temporarily above the short-run equilibrium price level（在交点上方画一条水平线）。比较同一高物价下 SRAS 上的供给量与 AD 上的需求量谁大，思考卖不掉的商品会变成什么，迫使物价如何移动。",
      "options": [
        "Aggregate quantity supplied exceeds aggregate quantity demanded, causing unplanned inventory accumulation and downward pressure on the price level.",
        "Aggregate quantity demanded exceeds aggregate quantity supplied, driving the price level even higher.",
        "The aggregate demand curve shifts to the right until the surplus of output is eliminated.",
        "The vertical long-run aggregate supply curve shifts to the left to restore equilibrium.",
        "Unplanned inventory depletion induces firms to raise prices and expand production."
      ],
      "correct": 0,
      "explanation": "当总体价格水平暂时高于 AD 与 SRAS 的交点均衡价格时，企业愿意提供的总产出量（QS）大于全社会愿意购买的总需求量（QD），出现总体超额供给。滞销商品导致企业出现非计划存货积压（Unplanned inventory accumulation），迫使企业削减售价并缩减排产，使经济沿着 AD 和 SRAS 曲线向下回落至短期均衡价格水平，故第 1 项正确（注意这是沿线调整，不会导致 AD 或 LRAS 平移）。"
    }
  ],
  "macro:3.6": [
    {
      "term": "Stagflation and cost-push inflation",
      "translation": "负向供给冲击与滞胀的短期效应",
      "skill": "3.B",
      "rule": "An adverse input-price shock shifts SRAS left, raising the price level while reducing real GDP and increasing unemployment (stagflation)（不利要素价格冲击使 SRAS 左移，推高物价的同时减少实际产出并推高失业率，即滞胀）。",
      "stem": "An economy initially in long-run equilibrium experiences a sudden spike in imported energy and raw material costs. Which combination of short-run changes in the price level, real GDP, and the unemployment rate will result?",
      "clue": "sudden spike in imported energy and raw material costs",
      "coach": "审题抓手：聚焦冲击源 sudden spike in imported energy and raw material costs。能源和原材料是全社会企业的核心生产投入，先判断它把 SRAS 往哪边推，再读出新交点的 PL、Y，最后根据 Y 反推失业率 u。",
      "options": [
        "The price level increases, real GDP increases, and the unemployment rate decreases.",
        "The price level decreases, real GDP decreases, and the unemployment rate increases.",
        "The price level increases, real GDP decreases, and the unemployment rate increases.",
        "The price level decreases, real GDP increases, and the unemployment rate decreases.",
        "The price level increases, real GDP remains unchanged, and the unemployment rate decreases."
      ],
      "correct": 2,
      "explanation": "进口能源与原材料成本飙升属于典型的负向供给冲击（Adverse supply shock），推高各行业单位生产成本，使短期总供给曲线（SRAS）向左上方平移。沿着向右下倾斜的 AD 曲线，新的短期均衡点物价水平上升（PL ↑，成本推动型通胀），实际 GDP 下降（Y ↓）；产出萎缩导致企业裁员，失业率随之上升（u ↑），经济陷入滞胀（Stagflation），故第 3 项正确。第 1 项是 AD 右移的结果；第 2 项是 AD 左移的结果；第 4 项是 SRAS 右移的结果。"
    },
    {
      "term": "Demand-pull vs. cost-push inflation",
      "translation": "由宏观数据反推需求拉动型通胀",
      "skill": "2.A",
      "rule": "Rising price levels accompanied by falling unemployment (meaning rising real output) indicate a rightward shift of AD (demand-pull inflation)（物价上涨同时失业率下降即产出增加，表明发生了 AD 右移引起的需求拉动型通胀）。",
      "stem": "Over the past year, Country X's aggregate price level rose by 6 percent while its unemployment rate fell from 5.2 percent to 3.4 percent. Which shift in the AD–AS model best accounts for both observations?",
      "clue": "unemployment rate fell from 5.2 percent to 3.4 percent",
      "coach": "审题抓手：同时抓住两个观测事实：物价上涨 6%（PL ↑）且 unemployment rate fell from 5.2 percent to 3.4 percent（u ↓ 意味着产出 Y ↑）。物价 PL 与实际产出 Y 同向上升，只能是哪条曲线向哪边平移？",
      "options": [
        "A leftward shift of the short-run aggregate supply curve causing cost-push inflation",
        "A leftward shift of the aggregate demand curve causing deflationary pressure",
        "A rightward shift of the short-run aggregate supply curve lowering production costs",
        "A leftward shift of the long-run aggregate supply curve reducing potential output",
        "A rightward shift of the aggregate demand curve causing demand-pull inflation"
      ],
      "correct": 4,
      "explanation": "失业率从 5.2% 降至 3.4% 意味着就业和实际总产出（Real GDP）显著增加；与此同时总体价格水平上升了 6%。物价（PL ↑）与实际产出（Y ↑）同向双升是正向需求冲击的唯一标志——即总需求曲线（AD）向右平移引发了需求拉动型通胀（Demand-pull inflation），故第 5 项正确。第 1 项 SRAS 左移虽会推高物价，但会导致失业率上升而非下降；第 3 项 SRAS 右移虽会降低失业率，但会使物价水平下降。"
    },
    {
      "term": "Simultaneous shifts of AD and SRAS",
      "translation": "总需求与短期总供给同时右移的综合效应",
      "skill": "3.C",
      "rule": "When both AD and SRAS shift to the right, real GDP definitely increases while the effect on the aggregate price level is indeterminate（当 AD 与 SRAS 同时右移时，实际 GDP 必定增加，而总体价格水平的变化方向不确定）。",
      "stem": "Suppose an economy experiences a technological breakthrough that lowers per-unit production costs at the same time that consumer confidence surges. In the short run, what will definitely happen to equilibrium real GDP and the aggregate price level?",
      "clue": "technological breakthrough that lowers per-unit production costs",
      "coach": "审题抓手：拆解两个独立冲击：① technological breakthrough that lowers per-unit production costs（移动哪条线？对 Y 和 PL 影响如何？）；② consumer confidence surges（移动哪条线？对 Y 和 PL 影响如何？）。将两组的 Y 和 PL 符号对应相加！",
      "options": [
        "Both real GDP and the aggregate price level will definitely increase.",
        "Real GDP will definitely increase, while the change in the aggregate price level will be indeterminate.",
        "The aggregate price level will definitely decrease, while the change in real GDP will be indeterminate.",
        "Real GDP will definitely decrease, while the aggregate price level will definitely increase.",
        "Both real GDP and the aggregate price level will be indeterminate."
      ],
      "correct": 1,
      "explanation": "分别追踪两条曲线：① 技术突破降低单位生产成本使 SRAS 向右平移（推动 Real GDP ↑，PL ↓）；② 消费者信心飙升刺激消费使 AD 向右平移（推动 Real GDP ↑，PL ↑）。将两者叠加：两个冲击都推动均衡实际 GDP 上升（↑ + ↑ = 确定增加），但对总体价格水平一降一升反向拉扯（↓ + ↑），在不知道两条曲线各自平移幅度大小的前提下，价格水平变化方向不确定（Indeterminate），故第 2 项正确。"
    }
  ],
  "macro:3.7": [
    {
      "term": "Self-adjustment from a recessionary gap",
      "translation": "衰退缺口下的长期自我调节路径",
      "skill": "3.B",
      "rule": "In a recessionary gap with no policy intervention, high unemployment eventually drives down nominal wages, shifting SRAS to the right to restore Yf at a lower price level（无政策干预的衰退缺口中，高失业最终压低名义工资，使 SRAS 右移并在更低物价下恢复 Yf）。",
      "stem": "An economy is currently operating in a recessionary gap with actual unemployment above the natural rate. If policymakers take no fiscal or monetary action, how will the economy return to full employment in the long run?",
      "clue": "policymakers take no fiscal or monetary action",
      "coach": "审题抓手：看到关键前提 policymakers take no fiscal or monetary action，立刻启动“长期自我调节”逻辑：排除移动 AD 或 LRAS 的选项，思考高失业（u > NRU）在长期会让劳资重签合同的名义工资往哪变、SRAS 往哪移。",
      "options": [
        "Falling prices will shift the aggregate demand curve to the right until full employment is restored.",
        "Nominal wages will rise, shifting the short-run aggregate supply curve to the left and raising the price level.",
        "The vertical long-run aggregate supply curve will shift to the left to match current actual output.",
        "Interest rates will rise automatically, shifting aggregate demand to the right.",
        "Nominal wages and input prices will eventually fall, shifting the short-run aggregate supply curve to the right until output returns to potential GDP at a lower price level."
      ],
      "correct": 4,
      "explanation": "在衰退缺口中，实际失业率高于自然失业率（u > NRU），劳动力市场供过于求。在政府和央行均不采取干预措施的情况下，随着原有劳资合同到期，名义工资和要素价格最终会下降（Nominal wages fall），企业单位生产成本随之降低，推动短期总供给曲线（SRAS）向右平移，沿着既定 AD 曲线直至在更低的价格水平下重新回到潜在产出 Yf，故第 5 项正确。第 1 项错把物价下跌引起的沿 AD 点动说成了 AD 平移；第 2 项是通胀缺口的调整方向；第 3 项周期性波动不会移动 LRAS。"
    },
    {
      "term": "Long-run effect of an AD increase",
      "translation": "总需求增加在长期自我调节后的最终结果",
      "skill": "1.D",
      "rule": "Starting from full employment, a permanent rightward shift of AD raises output and prices in the short run, but in the long run rising nominal wages shift SRAS left, leaving output back at Yf and the price level even higher（从充分就业出发，AD 永久右移在长期引发工资上涨与 SRAS 左移，最终产出回到 Yf 而物价永久更高）。",
      "stem": "Starting from long-run full-employment equilibrium, an economy experiences a permanent increase in autonomous consumption. After long-run self-adjustment is complete with no government intervention, how do the final real GDP and price level compare with their initial levels?",
      "clue": "After long-run self-adjustment is complete",
      "coach": "审题抓手：按两步走画草图：初态在（Yf, PL0）→ 第一步消费永久增加使 AD 右移（短期 Y 升、PL 升）→ 第二步 After long-run self-adjustment is complete，无政府干预下 SRAS 向哪移穿过新 AD 与 LRAS 的交点？对比终点与起点（Yf, PL0）！",
      "options": [
        "Real GDP returns to its initial full-employment level, while the aggregate price level is permanently higher.",
        "Both real GDP and the aggregate price level are permanently higher than their initial levels.",
        "Both real GDP and the aggregate price level return to their exact initial levels.",
        "Real GDP is permanently higher, while the aggregate price level returns to its initial level.",
        "Real GDP falls below its initial full-employment level, while the aggregate price level is permanently higher."
      ],
      "correct": 0,
      "explanation": "第一步（短期）：自发消费永久增加使 AD 向右平移，短期内形成通胀缺口（Y1 > Yf，PL1 > PL0，且 u < NRU）。第二步（长期自我调节）：由于劳动力短缺且物价上涨，工人在长期要求更高的名义工资，推高生产成本并使 SRAS 向左平移，直到与新的 AD 曲线交于垂直的 LRAS 上。最终实际 GDP 回到初始充分就业水平（Yf），但总体价格水平在 PL1 的基础上进一步升至 PL2（远高于初始水平 PL0），体现了总需求冲击的长期产出中性，故第 1 项正确。"
    },
    {
      "term": "Self-adjustment after an adverse supply shock",
      "translation": "负向供给冲击后的长期自我调节",
      "skill": "3.A",
      "rule": "After a temporary leftward SRAS shock creates stagflation (Y1 < Yf, u > NRU) with AD unchanged, high unemployment eventually pushes nominal wages down, shifting SRAS back right to Yf（临时负向供给冲击造成滞胀后，若无政策干预，高失业最终压低名义工资使 SRAS 右移复位）。",
      "stem": "Suppose a temporary spike in input costs shifts the short-run aggregate supply curve to the left, creating stagflation. In the absence of stabilization policy, what happens in the long run as labor contracts expire?",
      "clue": "temporary spike in input costs",
      "coach": "审题抓手：先看 temporary spike in input costs 把经济推到了哪里：SRAS 左移后交原 AD 于 LRAS 左侧（Y1 < Yf，因此失业率 u > NRU！）。既然没有稳增长政策（AD 不动），高失业会让到期重签的名义工资怎么变？",
      "options": [
        "Aggregate demand automatically shifts to the right to ratify the higher price level.",
        "Rising inflation permanently shifts the vertical long-run aggregate supply curve to the left.",
        "Nominal wages rise further, shifting short-run aggregate supply even farther to the left.",
        "High unemployment puts downward pressure on nominal wages, shifting the short-run aggregate supply curve back to the right and restoring both potential output and the original price level.",
        "The economy remains permanently trapped below full-employment output even after all wages become flexible."
      ],
      "correct": 3,
      "explanation": "负向供给冲击使 SRAS 左移后，经济处于衰退性产出缺口（Y1 < Yf）与高失业状态（u > NRU）。在没有政府稳定政策干预（即 AD 保持在原位置不动）的情况下，高失业率削弱了劳方议价能力；随着劳资合同到期，名义工资向下调整（Nominal wages fall），生产成本回落，推动 SRAS 曲线重新向右移回原位，在原有的 AD 与 LRAS 交点处恢复潜在产出 Yf 与初始物价水平，故第 4 项正确。"
    }
  ],
  "macro:3.8": [
    {
      "term": "Calculating fiscal stimulus to close a gap",
      "translation": "利用乘数计算消除产出缺口所需的财政政策规模",
      "skill": "3.C",
      "rule": "To close a recessionary gap of (Yf − Y1) with constant prices and no crowding out, increase G by Gap / [1/(1−MPC)] or cut T by Gap / [MPC/(1−MPC)]（在物价不变且无挤出效应下消除衰退缺口，需增加政府购买“缺口÷支出乘数”或减税“缺口÷税收乘数绝对值”）。",
      "stem": "Based on the macroeconomic data in the table and assuming a constant price level with no crowding out, which discretionary fiscal policy action would exactly close the economy's output gap?",
      "clue": "exactly close the economy's output gap",
      "table": {
        "columns": [
          "Macroeconomic Indicator",
          "Value"
        ],
        "rows": [
          [
            "Current Short-Run Equilibrium Real GDP",
            "$920 billion"
          ],
          [
            "Full-Employment Potential Real GDP",
            "$1,000 billion"
          ],
          [
            "Marginal Propensity to Consume (MPC)",
            "0.75"
          ]
        ]
      },
      "coach": "审题抓手：要求 exactly close the economy's output gap。先由表格算出当前处于什么缺口、需要让 Real GDP 增加多少（Yf − Y1）；再由 MPC = 0.75 分别算出支出乘数和税收乘数，逐一核对增支（ΔG）与减税（ΔT）的精确数额！",
      "options": [
        "Increase government purchases of goods and services by $80 billion",
        "Decrease lump-sum personal income taxes by $20 billion",
        "Increase government purchases of goods and services by $20 billion",
        "Decrease government transfer payments by $26.67 billion",
        "Increase lump-sum personal income taxes by $26.67 billion"
      ],
      "correct": 2,
      "explanation": "第一步算缺口：当前实际 GDP（$920 billion）低于潜在 GDP（$1,000 billion），存在 $80 billion 的衰退缺口（Target ΔY = +$80 billion）。第二步算乘数：MPC = 0.75，MPS = 0.25，故支出乘数 k_E = 1 / 0.25 = 4，税收乘数 k_T = −0.75 / 0.25 = −3。第三步反推政策规模：若采用增加政府购买，所需 ΔG = +$80 billion ÷ 4 = +$20 billion（即增加政府购买 $20 billion）；若采用减税，所需 ΔT = +$80 billion ÷ (−3) = −$26.67 billion（即减税 $26.67 billion）。核对选项可知第 3 项完全正确。第 2 项减税 $20B 只能拉动 $60B；第 4、5 项方向为紧缩，会进一步恶化衰退。"
    },
    {
      "term": "Contractionary fiscal policy",
      "translation": "应对通胀缺口的紧缩性财政政策工具辨析",
      "skill": "3.A",
      "rule": "To combat demand-pull inflation (inflationary gap), contractionary fiscal policy reduces government spending, reduces transfer payments, or raises taxes（治理需求拉动型通胀需采用紧缩性财政政策：削减政府购买或转移支付、提高税率）。",
      "stem": "An economy is experiencing rapid demand-pull inflation with actual unemployment well below the natural rate. Which policy action represents an appropriate discretionary fiscal policy response?",
      "clue": "appropriate discretionary fiscal policy response",
      "coach": "审题抓手：双重筛选条件：① 经济处于过热通胀缺口（需要紧缩 AD）；② 必须是 appropriate discretionary fiscal policy response（必须是政府的财政政策，立刻排除属于中央银行的货币政策干扰项！）。",
      "options": [
        "The central bank sells government securities on the open market.",
        "The legislature raises personal income tax rates and reduces federal highway expenditures.",
        "The central bank increases the required reserve ratio and the discount rate.",
        "The government cuts corporate and personal income taxes while expanding unemployment benefits.",
        "The central bank raises the interest rate paid on commercial bank reserve balances."
      ],
      "correct": 1,
      "explanation": "面对需求拉动型通胀与过热缺口（u < NRU），需要使 AD 向左平移的紧缩政策。在五个选项中，第 1、3、5 项虽然都能紧缩总需求，但它们都是由中央银行执行的【货币政策】（Monetary policy），不符合题干对财政政策（Fiscal policy）的要求；第 4 项虽然是财政政策，但属于扩张性财政政策，会加剧通胀；只有第 2 项（议会提高个人所得税率并削减联邦公路开支，即 T ↑ 且 G ↓）属于对症的紧缩性相机抉择财政政策。"
    },
    {
      "term": "Fiscal policy lags",
      "translation": "相机抉择财政政策的立法决策时滞",
      "skill": "1.B",
      "rule": "Discretionary fiscal policy faces a long administrative/legislative lag because tax and spending bills must be debated, passed by the legislature, and signed into law（相机抉择的财政政策面临漫长的立法决策时滞，因为税改与支出法案须经议会辩论表决并签署成法）。",
      "stem": "Why does discretionary fiscal policy typically suffer from a much longer decision-making delay than monetary policy when responding to a recession?",
      "clue": "much longer decision-making delay than monetary policy",
      "coach": "审题抓手：比较财政政策与货币政策在“拍板做决定阶段（Administrative / Decision lag）”的制度差异：央行公开市场委员会开一次会就能调利率，而政府要改税法或批几千亿基建预算必须走什么法律程序？",
      "options": [
        "The central bank collects macroeconomic data years before the treasury department can access GDP statistics.",
        "The government spending multiplier is always smaller than one during severe recessions.",
        "Automatic stabilizers prevent legislatures from passing new spending bills until full employment returns.",
        "Changes in tax laws and government spending appropriations require prolonged legislative debate, committee votes, and executive approval.",
        "Fiscal policy can affect only long-run aggregate supply and never shifts aggregate demand in the short run."
      ],
      "correct": 3,
      "explanation": "财政政策与货币政策面对相同的经济数据识别时滞（Recognition lag），但相机抉择的财政政策具有极其漫长的行政/立法决策时滞（Administrative / Legislative lag）：任何税率调整或新增政府采购拨款都必须起草法案、经过国会委员会审议、两院辩论投票以及行政首脑签署，往往耗时数月乃至更久；相比之下中央银行货币政策委员会可迅速开会做出利率决策，故第 4 项正确。"
    }
  ],
  "macro:3.9": [
    {
      "term": "Automatic stabilizers during a recession",
      "translation": "衰退期自动稳定器的无需立法缓冲机制",
      "skill": "1.B",
      "rule": "During a recession, existing progressive income taxes automatically collect less revenue and unemployment insurance automatically pays out more transfers, cushioning disposable income without new laws（衰退期现行累进税自动少收税、失业保险自动多发转移支付，无需新立法即可托底可支配收入）。",
      "stem": "How do built-in automatic stabilizers moderate a recession without requiring Congress or the president to pass new legislation?",
      "clue": "without requiring Congress or the president to pass new legislation",
      "coach": "审题抓手：紧扣 without requiring Congress or the president to pass new legislation。思考经济滑入衰退（收入降、失业增）时，现行累进税制收上来的税款（T）和失业救济支出（TR）各自会自动往哪个方向变化？",
      "options": [
        "The central bank automatically buys corporate stocks whenever the unemployment rate exceeds 6 percent.",
        "Nominal wages automatically rise during recessions to boost workers' purchasing power.",
        "Rising unemployment automatically triggers higher tax rates to keep the federal budget balanced.",
        "Falling incomes automatically reduce progressive income tax collections while rising joblessness automatically increases unemployment benefit payments, cushioning disposable income.",
        "Government purchases of military equipment automatically double whenever real GDP declines."
      ],
      "correct": 3,
      "explanation": "在现行法律下，当经济陷入衰退时，居民收入下降使家庭自动落入更低的累进所得税档位（税收收入 T 自动减少），同时新增失业工人依法自动申领失业救济与福利补贴（政府转移支付 TR 自动增加）。这一减一增无需任何新立法，便自动支撑了居民可支配收入（YD = Y − T + TR），减缓了消费与总需求（AD）的下滑幅度，故第 4 项正确。"
    },
    {
      "term": "Annually balanced-budget rule",
      "translation": "强制年度平衡预算规则对自动稳定器的破坏",
      "skill": "3.B",
      "rule": "Requiring an annually balanced budget eliminates automatic stabilizers by forcing contractionary tax hikes or spending cuts during recessions when tax revenues fall（强制年度预算平衡会迫使政府在衰退期税收减少时加税或砍支出，从而消除自动稳定器并加剧衰退）。",
      "stem": "If a constitutional amendment required the federal government to maintain a strictly balanced budget every year, how would that rule affect business cycle fluctuations during an economic downturn?",
      "clue": "maintain a strictly balanced budget every year",
      "coach": "审题抓手：推导因果链：经济下滑 → 税收自动缩水、救济支出增加 → 原本会出现预算赤字。现在法律强迫 maintain a strictly balanced budget every year（不允许有赤字），政府被迫在衰退中干什么？这会让 AD 更糟还是更好？",
      "options": [
        "It would eliminate automatic stabilizers and deepen the recession by forcing the government to raise taxes or cut spending when tax revenues fall.",
        "It would strengthen automatic stabilizers and restore full employment faster without inflation.",
        "It would make the government spending multiplier equal to zero throughout the business cycle.",
        "It would shift short-run aggregate supply to the right and eliminate cyclical unemployment.",
        "It would have no impact on aggregate demand because tax changes and spending changes always cancel out completely."
      ],
      "correct": 0,
      "explanation": "经济衰退时，收入下降与失业增加会自动导致税收减少、转移支付上升，产生周期性预算赤字（这正是自动稳定器托底经济的体现）。若法律强制要求每年严格平衡预算，政府就必须在衰退期被迫加税（T ↑）或大幅削减政府购买与转移支付（G ↓, TR ↓）以消灭赤字。这种顺周期紧缩操作不仅彻底摧毁了自动稳定器，还会使 AD 进一步左移，显著加深经济衰退，故第 1 项正确（注意第 5 项错在平衡预算乘数为 1 而非 0：等额砍 G 和砍 T 仍会令 AD 萎缩！）。"
    },
    {
      "term": "Discretionary vs. automatic fiscal policy",
      "translation": "自动稳定器与相机抉择政策的实例区分",
      "skill": "1.D",
      "rule": "Automatic stabilizers operate through pre-existing tax brackets and benefit eligibility rules, whereas new bills altering tax rates or appropriations are discretionary policy（自动稳定器依托既有税档和申领规则自动运行，而通过新法案改税率或批拨款属于相机抉择政策）。",
      "stem": "Which of the following is an example of an automatic stabilizer rather than a discretionary fiscal policy action?",
      "clue": "automatic stabilizer rather than a discretionary fiscal policy",
      "coach": "审题抓手：运用“国会休假测试”筛选 automatic stabilizer rather than a discretionary fiscal policy：划掉所有刚投票通过的新法案（New act / Newly passed bill）以及中央银行操作，找出依靠既有税法自动发生的一项。",
      "options": [
        "Congress passes an emergency infrastructure bill funding $150 billion in new bridge construction.",
        "The legislature votes to cut corporate income tax rates from 25 percent to 18 percent during a slowdown.",
        "The central bank lowers its administered interest rates to stimulate business borrowing.",
        "The president signs a newly enacted law sending one-time $1,200 stimulus checks to all households.",
        "Existing progressive income tax brackets collect higher tax revenues as household incomes rise during an economic expansion."
      ],
      "correct": 4,
      "explanation": "在经济扩张期，随着居民名义与实际收入上升，现行累进所得税档位（Existing progressive income tax brackets）无需任何新立法就会自动征收更高比例的税款，抑制可支配收入与总需求过热，这是典型的自动稳定器，故第 5 项正确。第 1、2、4 项均需要国会专门表决通过新法案或总统签署新刺激令，属于相机抉择财政政策（Discretionary fiscal policy）；第 3 项属于中央银行货币政策。"
    }
  ],
  "macro:4.1": [
    {
      "term": "Attributes of currency, bonds, and stocks",
      "translation": "货币、债券与股票的流动性、收益与风险对比",
      "skill": "1.D",
      "rule": "Currency offers maximum liquidity with zero interest; bonds are debt IOUs paying fixed interest; stocks represent equity ownership carrying higher risk and expected return（现金流动性最高但零利息；债券是固定利息债务凭证；股票是公司所有权份额，风险与预期回报更高）。",
      "stem": "Which statement accurately compares the attributes of currency, corporate bonds, and corporate stocks as financial assets?",
      "clue": "attributes of currency, corporate bonds, and corporate stocks",
      "coach": "审题抓手：逐一核对 attributes of currency, corporate bonds, and corporate stocks 的三大维度：谁流动性最高？谁是债权借据（Loan/Debt）？谁是公司所有权（Ownership/Equity）且风险更高？",
      "options": [
        "Corporate stocks are debt obligations of a firm, whereas corporate bonds grant voting ownership shares.",
        "Currency is the most liquid asset with zero nominal interest return, bonds represent debt claims with fixed interest payments, and stocks represent corporate ownership shares with higher risk.",
        "Corporate bonds are more liquid than currency and are counted directly as physical capital in GDP.",
        "Currency carries the highest default risk, whereas corporate stocks guarantee a fixed principal repayment at maturity.",
        "Purchases of newly issued stocks and bonds are classified as government transfer payments in national income accounting."
      ],
      "correct": 1,
      "explanation": "现金（Currency）可直接用于一切交易，流动性最高，但名义利息回报为零；公司债券（Bonds）是企业向投资者借债的凭证（Debt claims），承诺按期支付固定利息并到期还本；公司股票（Stocks）代表企业所有权份额（Equity ownership），股东收益取决于公司盈利，受偿顺位排在债权人之后，因此风险与长期预期回报更高，故第 2 项正确。第 1 项把股债定义颠倒；第 3 项债券流动性低于现金且金融资产不计入实物资本或 GDP。"
    },
    {
      "term": "Bond prices and market interest rates",
      "translation": "已发行债券价格与市场利率的反向计算",
      "skill": "2.C",
      "rule": "When prevailing market interest rates rise, the price of a previously issued bond falls until its yield matches the new market rate: P = Maturity Value / (1 + i)（市场利率上升时，已发行旧债价格必下跌直至其收益率追平新市场利率）。",
      "stem": "A previously issued one-year zero-coupon bond promises a single payment of $1,100 at maturity one year from today and currently trades at $1,050. If market interest rates on newly issued one-year bonds rise to 10 percent, how will the market price of this existing bond adjust?",
      "clue": "newly issued one-year bonds rise to 10 percent",
      "coach": "审题抓手：这只旧债一年后固定兑付 $1,100。现在市场新债利率 newly issued one-year bonds rise to 10 percent，买家只有在旧债回报率也达到 10% 时才愿接盘。列式 ($1,100 − P) / P = 0.10 求出新价格 P 并与原价 $1,050 对比！",
      "options": [
        "It will increase from $1,050 to $1,155.",
        "It will increase from $1,050 to $1,210.",
        "It will decrease from $1,050 to $1,000.",
        "It will remain unchanged at $1,050 because its maturity value is fixed.",
        "It will decrease from $1,050 to $990."
      ],
      "correct": 2,
      "explanation": "原价 $1,050 时该零息债收益率为 ($1,100 − $1,050) / $1,050 ≈ 4.76%。当市场上同等新债利率上升到 10% 时，投资者纷纷抛售低收益旧债，迫使旧债二级市场价格下跌，直至其到期收益率也等于 10%：由 ($1,100 − P) / P = 0.10 可得 $1,100 = 1.10 × P，解得 P = $1,000。因此旧债价格从 $1,050 下跌至 $1,000，完美印证利率升、债券价格跌的反向规律，故第 3 项正确（第 5 项 $990 是误用 $1,100 × 0.90 算出的常见错解，注意 $990 到 $1,100 的收益率其实是 $110/$990 = 11.11% 而非 10%）。"
    },
    {
      "term": "Opportunity cost of holding money",
      "translation": "名义利率变动对持币机会成本的影响",
      "skill": "1.B",
      "rule": "The nominal interest rate is the opportunity cost of holding cash; a rise in the nominal interest rate increases this opportunity cost and reduces the quantity of money demanded（名义利率是持币的机会成本；名义利率上升会提高持币机会成本并减少货币需求量）。",
      "stem": "When the nominal interest rate in an economy increases from 3 percent to 6 percent, how do the opportunity cost of holding cash and the quantity of money demanded change?",
      "clue": "nominal interest rate in an economy increases from 3 percent to 6 percent",
      "coach": "审题抓手：把钱以不生息现金形式握在手里，放弃的是买生息债券能赚到的名义利息。当 nominal interest rate in an economy increases from 3 percent to 6 percent 时，放弃的收益变大了还是变小了？人们愿意持有的现金量会怎么变？",
      "options": [
        "The opportunity cost of holding cash increases, and the quantity of money demanded decreases.",
        "The opportunity cost of holding cash decreases, and the quantity of money demanded increases.",
        "The opportunity cost of holding cash remains zero, and the money demand curve shifts to the right.",
        "The opportunity cost of holding cash increases, and the money demand curve shifts to the right.",
        "The opportunity cost of holding cash decreases, and the quantity of money supplied increases."
      ],
      "correct": 0,
      "explanation": "持有现金不产生利息收益，因此持币的机会成本就是本可通过持有债券等生息资产赚取的名义利率（Nominal interest rate）。当名义利率从 3% 升至 6% 时，持有现金放弃的利息收入翻倍（机会成本上升），促使家庭和企业压缩手头现金余额、转而增持生息资产，表现为沿着货币需求曲线向左上方移动，即货币需求量减少（Quantity of money demanded decreases，注意不是 MD 整条平移），故第 1 项正确。"
    }
  ],
  "macro:4.2": [
    {
      "term": "Ex-post real interest rate and unanticipated inflation",
      "translation": "事后实际利率计算与未预期通胀的损益分配",
      "skill": "2.C",
      "rule": "Ex-post real interest rate equals nominal rate minus actual inflation (r_actual = i − π_actual); when actual inflation exceeds expected inflation on a fixed-rate loan, r_actual falls below r_expected, benefiting the borrower（事后实际利率等于名义利率减实际通胀率；实际通胀高于预期时实际利率下降，固定利率借款人受益）。",
      "stem": "A commercial bank and a small business sign a one-year fixed-rate loan contract under the conditions shown in the table. What is the actual real interest rate earned by the bank at the end of the year, and who benefits from the inflation surprise?",
      "clue": "who benefits from the inflation surprise",
      "table": {
        "columns": [
          "Loan Contract Parameter",
          "Annual Rate"
        ],
        "rows": [
          [
            "Stated Fixed Nominal Interest Rate",
            "7%"
          ],
          [
            "Expected Inflation Rate at Signing",
            "3%"
          ],
          [
            "Actual Inflation Rate Over the Year",
            "5%"
          ]
        ]
      },
      "coach": "审题抓手：先算年末真实到手的实际利率：用固定名义利率（7%）减去【实际发生的通胀率（5%）】（别减预期通胀 3%！）。再对比年初原本预期的实际利率（7% − 3% = 4%）看谁占了便宜来回答 who benefits from the inflation surprise。",
      "options": [
        "The actual real interest rate is 4 percent, and neither party gains or loses.",
        "The actual real interest rate is 12 percent, and the commercial bank benefits.",
        "The actual real interest rate is 2 percent, and the commercial bank benefits at the borrower's expense.",
        "The actual real interest rate is 2 percent, and the small-business borrower benefits at the bank's expense.",
        "The actual real interest rate is −2 percent, and the small-business borrower benefits."
      ],
      "correct": 3,
      "explanation": "签约时双方预期的事前实际利率为 r_expected = 7% − 3% = 4%。但一年结束后实际通胀率高达 5%（高于预期通胀 3%），因此银行事后真正实现的实际利率为 r_actual = i − π_actual = 7% − 5% = 2%。由于实际支付的真实购买力利率（2%）低于签约预期水平（4%），借款的小企业用购买力缩水的货币偿还了固定利息，因而借款企业受益、放贷银行受损，故第 4 项正确。"
    },
    {
      "term": "Fisher effect on nominal interest rates",
      "translation": "通胀预期上升对新贷款名义利率的推升效应",
      "skill": "3.B",
      "rule": "Lenders set the nominal interest rate equal to their required expected real return plus the expected inflation rate: i = r_expected + π_expected（放贷人按目标预期实际回报率加上预期通胀率来设定新贷款名义利率）。",
      "stem": "Suppose lenders require an expected real return of 4 percent on loans. If expected annual inflation rises from 2 percent to 5 percent, what nominal interest rate will lenders charge on new fixed-rate loans?",
      "clue": "expected annual inflation rises from 2 percent to 5 percent",
      "coach": "审题抓手：放贷人要保住 4% 的预期实际回报率（r_e = 4%），当 expected annual inflation rises from 2 percent to 5 percent 时，新签合同的名义利率 i 需要加上新的预期通胀率。",
      "options": [
        "1 percent",
        "9 percent",
        "6 percent",
        "7 percent",
        "11 percent"
      ],
      "correct": 1,
      "explanation": "根据事前费雪方程式（i ≈ r_expected + π_expected），放贷人要求的目标实际回报率为 4%：原先预期通胀为 2% 时名义利率为 4% + 2% = 6%；当预期年通胀率上升至 5% 时，为保护真实购买力收益不被通胀侵蚀，放贷人会在新固定利率贷款上收取 i = 4% + 5% = 9% 的名义利率，故第 2 项（9 percent）正确。"
    },
    {
      "term": "Deflation and real interest rates",
      "translation": "通货紧缩下实际利率高于名义利率的条件",
      "skill": "1.C",
      "rule": "Because r = i − π, the real interest rate exceeds the nominal interest rate whenever the actual inflation rate is negative (deflation)（由 r = i − π 可知，当发生通货紧缩即通胀率为负值时，实际利率大于名义利率）。",
      "stem": "Under which of the following conditions will the actual real interest rate on a fixed-rate loan exceed the stated nominal interest rate?",
      "clue": "exceed the stated nominal interest rate",
      "coach": "审题抓手：写出公式 r = i − π。题目问什么情况下 r > i（exceed the stated nominal interest rate）？数学上 `i − π > i` 意味着 `π` 必须满足什么正负条件？对应的宏观术语叫什么？",
      "options": [
        "The actual inflation rate is positive and rising rapidly.",
        "The actual inflation rate equals the expected inflation rate of 3 percent.",
        "The nominal interest rate equals the actual inflation rate.",
        "The central bank increases the money supply faster than real GDP grows.",
        "The economy experiences deflation, meaning the actual inflation rate is negative."
      ],
      "correct": 4,
      "explanation": "根据费雪方程式 r_actual = i − π_actual，要使实际利率（r_actual）大于账面名义利率（i），减去的实际通胀率（π_actual）必须小于零（π_actual < 0），即总体价格水平持续下跌——经济经历通货紧缩（Deflation）。例如名义利率为 3%、通缩率为 −2% 时，实际利率高达 3% − (−2%) = 5% > 3%，故第 5 项正确。"
    }
  ],
  "macro:4.3": [
    {
      "term": "Calculating M1 and M2 monetary aggregates",
      "translation": "按最新大纲计算 M1 与 M2 货币供应量",
      "skill": "2.C",
      "rule": "M1 = Currency in circulation + Checkable deposits + Savings deposits (excluding bank reserves and credit cards); M2 = M1 + Small time deposits (CDs) + Retail money market mutual funds（M1 = 流通现金 + 支票存款 + 储蓄存款，不含准备金与信用卡；M2 = M1 + 小额定期存单 + 零售货币基金）。",
      "stem": "Using the financial sector data for Country M shown in the table, what are the values of the M1 and M2 monetary aggregates?",
      "clue": "values of the M1 and M2 monetary aggregates",
      "table": {
        "columns": [
          "Financial Category",
          "Amount"
        ],
        "rows": [
          [
            "Currency in Circulation (held by the public)",
            "$400 billion"
          ],
          [
            "Total Commercial Bank Reserves",
            "$250 billion"
          ],
          [
            "Checkable (Demand) Deposits",
            "$700 billion"
          ],
          [
            "Savings Account Deposits",
            "$900 billion"
          ],
          [
            "Small-Denomination Time Deposits (CDs)",
            "$350 billion"
          ],
          [
            "Retail Money Market Mutual Funds",
            "$150 billion"
          ],
          [
            "Unused Credit Card Limits",
            "$600 billion"
          ]
        ]
      },
      "coach": "审题抓手：求 values of the M1 and M2 monetary aggregates。先排除干扰项：商业银行准备金（只属于 M0）和信用卡额度（属于借贷负债，非货币）！再按最新 AP 考纲把三项高流动性货币加总得 M1，最后加上两项近似货币得 M2。",
      "options": [
        "M1 = $1,100 billion; M2 = $2,500 billion",
        "M1 = $2,250 billion; M2 = $2,750 billion",
        "M1 = $2,000 billion; M2 = $2,500 billion",
        "M1 = $650 billion; M2 = $2,000 billion",
        "M1 = $2,600 billion; M2 = $3,100 billion"
      ],
      "correct": 2,
      "explanation": "严格依据最新 AP 宏观考纲计算：① 先排除干扰项：商业银行总准备金（$250 billion）只计入基础货币 M0（M0 = $400B + $250B = $650B），不计入 M1 或 M2；未使用的信用卡额度（$600 billion）是潜在短期贷款，不属于任何货币统计口径。② 计算 M1：M1 = 公众手中流通现金（$400B）+ 活期支票存款（$700B）+ 储蓄账户存款（$900B）= $2,000 billion。③ 计算 M2：M2 = M1（$2,000B）+ 小额定期存单 CDs（$350B）+ 零售货币市场共同基金（$150B）= $2,500 billion，故第 3 项正确。第 1 项漏加了已并入 M1 的储蓄存款；第 2 项误加了银行准备金；第 5 项误加了信用卡额度。"
    },
    {
      "term": "Account transfers and M1/M2",
      "translation": "储蓄取现与活期转账对 M1 和 M2 的即时影响",
      "skill": "3.A",
      "rule": "Because currency in circulation, checkable deposits, and savings deposits are all components of M1 (and therefore M2), shifting funds among them leaves both M1 and M2 unchanged（由于流通现金、支票存款与储蓄存款均属于 M1 进而也属于 M2，三者间资金互转令 M1 和 M2 均保持不变）。",
      "stem": "Elena withdraws $2,500 in cash from her personal savings account and transfers another $4,000 from her savings account into her checking account. What is the immediate effect of these transactions on M1 and M2?",
      "clue": "withdraws $2,500 in cash from her personal savings account",
      "coach": "审题抓手：追踪每一笔钱的起点和终点：Elena withdraws $2,500 in cash from her personal savings account（储蓄 → 现金），又把 $4,000 从储蓄转到支票账户（储蓄 → 支票）。在最新 AP 考纲中，现金、支票存款和储蓄存款分别属于哪个货币口径？",
      "options": [
        "M1 increases by $6,500, while M2 remains unchanged.",
        "M1 increases by $2,500, while M2 decreases by $2,500.",
        "M1 decreases by $4,000, while M2 increases by $4,000.",
        "Both M1 and M2 increase by $6,500.",
        "Neither M1 nor M2 changes."
      ],
      "correct": 4,
      "explanation": "根据最新 AP 宏观考纲，M1 包括公众手中流通的现金（Currency in circulation）、活期支票存款（Checking/Demand deposits）以及储蓄账户存款（Savings deposits），且 M1 整体包含在 M2 之中。因此：① 从储蓄账户提取 $2,500 现金只是令 M1 内部的储蓄存款减少 $2,500、流通现金增加 $2,500；② 将 $4,000 从储蓄账户转入支票账户也只是 M1 内部两个子项的一增一减。两笔操作均未改变 M1 的总额，自然也未改变 M2 的总额，故第 5 项（M1 与 M2 均不变）正确。"
    },
    {
      "term": "Functions of money",
      "translation": "货币三大基本职能的情境辨析",
      "skill": "1.A",
      "rule": "Money functions as a unit of account when it serves as a common yardstick to post prices and compare the relative economic value of goods and services（当货币充当标示价格与衡量不同商品相对价值的共同标尺时，履行的是计价单位职能）。",
      "stem": "A local electronics store posts price tags of $800 on a laptop and $400 on a tablet so shoppers can easily see that the laptop costs twice as much as the tablet. Which primary function of money does this illustrate?",
      "clue": "posts price tags of $800 on a laptop and $400 on a tablet",
      "coach": "审题抓手：观察题干中的核心动作 posts price tags of $800 on a laptop and $400 on a tablet（注意顾客此刻只是看价签比较两件商品谁贵几倍，还没掏钱付款，也没存钱养老！）。这对应货币的哪项度量职能？",
      "options": [
        "Unit of account",
        "Medium of exchange",
        "Store of value",
        "Commodity backing",
        "Fractional reserve creation"
      ],
      "correct": 0,
      "explanation": "商家在笔记本电脑和平板电脑上贴出 $800 和 $400 的价签，使消费者能够用统一的货币标尺直观度量并比较不同商品的相对价值（笔记本价值是平板的 2 倍），这正是货币作为计价单位（Unit of account，又称价值尺度）的核心职能，故第 1 项正确。若顾客实际付款买走电脑则体现交易媒介（Medium of exchange）；若把工资存入账户留待明年消费则体现价值储藏（Store of value）。"
    }
  ],
  "macro:4.4": [
    {
      "term": "Bank T-account and maximum new loans",
      "translation": "T型账户下单家银行放贷上限与全系统货币扩张计算",
      "skill": "2.C",
      "rule": "Required reserves = rr × Demand Deposits; Excess reserves = Total Reserves − Required Reserves. A single bank can lend at most its ER, while the entire banking system can expand the money supply by at most ER × (1 / rr)（单家银行最高新放贷额等于自身超额准备金 ER，全银行系统最大货币扩张额等于 ER × 1/rr）。",
      "stem": "The simplified T-account for Horizon Commercial Bank is shown in the table. If the required reserve ratio is 10 percent and the bank does not sell any securities, what is the maximum amount of new loans Horizon Commercial Bank can make on its own, and what is the maximum expansion of the money supply across the entire banking system from its current excess reserves?",
      "clue": "Horizon Commercial Bank can make on its own",
      "table": {
        "columns": [
          "Assets",
          "Amount (Assets)",
          "Liabilities & Equity",
          "Amount (Liabilities & Equity)"
        ],
        "rows": [
          [
            "Total Reserves",
            "$50,000",
            "Demand Deposits",
            "$300,000"
          ],
          [
            "Loans",
            "$210,000",
            "Owner's Equity (Bank Capital)",
            "$40,000"
          ],
          [
            "Government Securities (Bonds)",
            "$80,000",
            "—",
            "—"
          ]
        ]
      },
      "coach": "审题抓手：先看右侧活期存款 $300,000 和 10% 法定准备金率算出法定准备金（RR），再从左侧总准备金 $50,000 中减掉 RR 拿到超额准备金（ER）。紧盯两个问法：Horizon Commercial Bank can make on its own（单家银行！）vs. entire banking system（全系统乘乘数！）。",
      "options": [
        "Single bank new loans: $50,000; Banking system expansion: $500,000",
        "Single bank new loans: $20,000; Banking system expansion: $200,000",
        "Single bank new loans: $30,000; Banking system expansion: $300,000",
        "Single bank new loans: $20,000; Banking system expansion: $180,000",
        "Single bank new loans: $45,000; Banking system expansion: $450,000"
      ],
      "correct": 1,
      "explanation": "第一步计算法定准备金（Required Reserves）：RR = 10% × $300,000 = $30,000。第二步计算超额准备金（Excess Reserves）：ER = 总准备金 $50,000 − 法定准备金 $30,000 = $20,000。第三步回答两问：① 在不出售证券的前提下，Horizon 单家银行自己最多只能贷出其现有的超额准备金 $20,000；② 货币乘数 = 1 / 0.10 = 10，若该笔 $20,000 超额准备金被全额贷出并在全银行体系内循环存贷（无漏损），整个银行系统最多可新创造贷款与货币供应量 = $20,000 × 10 = $200,000，故第 2 项正确。第 1 项误将全部准备金当成超额准备金；第 3 项误把法定准备金 $30,000 当成超额准备金。"
    },
    {
      "term": "Cash deposit and money supply expansion",
      "translation": "居民现金存入支票账户的即时效应与最大货币扩张",
      "skill": "3.C",
      "rule": "Depositing $X of currency into a checking account causes an immediate ΔM1 of $0; the maximum eventual increase in M1 equals the new excess reserves [(1 − rr) × $X] multiplied by (1 / rr)（将现金存入支票账户即时 ΔM1 为 0；最终 M1 最大增量为新增超额准备金乘以 1/rr）。",
      "stem": "Suppose the required reserve ratio is 20 percent, banks hold zero excess reserves, and there are no cash leakages. If a customer takes $10,000 in cash kept under a mattress and deposits it into a checking account, what are the immediate change and the maximum eventual increase in the M1 money supply?",
      "clue": "takes $10,000 in cash kept under a mattress",
      "coach": "审题抓手：经典防坑题！这位储户 takes $10,000 in cash kept under a mattress 存入支票账户：① 存入前这 $10,000 现钞本就属于流通中现金（M1），换成 $10,000 支票存款的那一秒，M1 变了吗？② 银行留足 20% 法定准备金后能贷出多少超额准备金？乘以乘数 1/0.20 得多少新增贷款（即真正新增的 M1）？",
      "options": [
        "Immediate change: $10,000; Maximum eventual increase: $50,000",
        "Immediate change: $0; Maximum eventual increase: $50,000",
        "Immediate change: $8,000; Maximum eventual increase: $40,000",
        "Immediate change: $0; Maximum eventual increase: $40,000",
        "Immediate change: $2,000; Maximum eventual increase: $10,000"
      ],
      "correct": 3,
      "explanation": "① 即时变化（Immediate change）：床底下的 $10,000 现金原本就属于公众手中流通的货币（M1），存入银行变为 $10,000 活期存款只是改变了 M1 的内部构成（流通现金 −$10,000，活期存款 +$10,000），因此存入瞬间 M1 变动为 $0。② 最终最大增量（Maximum eventual increase）：银行必须留存 20% × $10,000 = $2,000 法定准备金，新增超额准备金 ER = $8,000；货币乘数 = 1 / 0.20 = 5。全系统通过放贷最多新创造的货币供应量 = ER × 乘数 = $8,000 × 5 = $40,000（也可验证：全系统活期存款增加 $50,000，减去最初退出的流通现金 $10,000，净增 M1 = $40,000），故第 4 项正确。第 2 项（$50,000）混淆了“活期存款最大增量”与“货币供应量净增量”。"
    },
    {
      "term": "Real-world money multiplier leakages",
      "translation": "现实货币扩张小于简单货币乘数预测值的原因",
      "skill": "1.C",
      "rule": "The actual money multiplier is smaller than 1 / rr whenever commercial banks hold excess reserves or the public holds part of loaned funds as currency in circulation（当商业银行自愿保留超额准备金或公众将部分贷款以现金形式持有时，实际货币扩张小于 1/rr 预测的最大值）。",
      "stem": "Why is the actual expansion of the money supply in an economy typically smaller than the maximum expansion predicted by the simple money multiplier (1 / rr)?",
      "clue": "smaller than the maximum expansion predicted by the simple money multiplier",
      "coach": "审题抓手：回想简单货币乘数 `1 / rr` 成立的两大苛刻前提假设（银行一分超额准备金都不留、公众一分现金都不揣兜里）。现实中哪两处发生“漏损”会导致最终创造的货币 smaller than the maximum expansion predicted by the simple money multiplier？",
      "options": [
        "Commercial banks voluntarily hold precautionary excess reserves and households keep a portion of borrowed funds as currency in circulation.",
        "The marginal propensity to consume is always less than one in a closed economy.",
        "Central banks prohibit commercial banks from lending more than their required reserves.",
        "Demand deposits are counted as assets rather than liabilities on commercial bank balance sheets.",
        "Bond prices and nominal interest rates move in opposite directions in financial markets."
      ],
      "correct": 0,
      "explanation": "简单货币乘数（1 / rr）代表理论最大货币扩张倍数，它假设每一家银行都把 100% 的超额准备金全部放贷出去，且借款人把每一分钱都重新存回银行体系。现实中，银行出于流动性安全或缺乏优质借款人会自愿持有部分预防性超额准备金（Excess reserves），同时家庭和企业会将一部分资金以现金形式留在手中流通（Currency drain / Cash leakage），这两项漏损都会削弱后续轮次的派生放贷基数，使实际货币扩张小于理论上限，故第 1 项正确。"
    }
  ],
  "macro:4.5": [
    {
      "term": "Price level and money demand",
      "translation": "总体物价上升对货币市场与债券市场的联动效应",
      "skill": "3.B",
      "rule": "An increase in the aggregate price level raises transactions demand for money, shifting MD right, increasing the equilibrium nominal interest rate, and lowering existing bond prices（总体物价上升会增加交易性货币需求使 MD 右移，推高均衡名义利率并压低已发行债券价格）。",
      "stem": "Assuming the central bank holds the money supply constant, how will an increase in the aggregate price level affect the money market and the bond market in the short run?",
      "clue": "increase in the aggregate price level affect the money market",
      "coach": "审题抓手：追踪因果链：央行锁定垂直 MS 不变，当总体物价上升（PL ↑）时，人们买同样商品需要更多还是更少交易货币（increase in the aggregate price level affect the money market）？MD 往哪移 → 名义利率 i 怎么变 → 旧债券价格怎么变？",
      "options": [
        "The money supply curve shifts to the left, the nominal interest rate increases, and bond prices increase.",
        "There is a movement up along a fixed money demand curve, leaving the nominal interest rate and bond prices unchanged.",
        "The money demand curve shifts to the right, the equilibrium nominal interest rate increases, and the prices of previously issued bonds decrease.",
        "The money demand curve shifts to the left, the equilibrium nominal interest rate decreases, and bond prices increase.",
        "Both the money demand curve and the money supply curve shift to the right, leaving the nominal interest rate unchanged."
      ],
      "correct": 2,
      "explanation": "当总体价格水平（PL）上升时，家庭和企业完成日常商品服务交易需要持有更多货币余额（交易性货币需求增加），使货币需求曲线（MD）向右平移。由于央行保持垂直的货币供给曲线（MS）不变，均衡名义利率上升（i ↑）；而市场名义利率与已发行固定收益债券价格呈反向变动关系，因此存量债券价格随之下降，故第 3 项正确。"
    },
    {
      "term": "Disequilibrium in the money market",
      "translation": "货币市场利率低于均衡值时的债券抛售调整机制",
      "skill": "1.B",
      "rule": "When the nominal interest rate is below equilibrium, quantity of money demanded exceeds quantity supplied (a money shortage); people sell bonds for cash, lowering bond prices and driving nominal interest rates up to equilibrium（当名义利率低于均衡值时出现货币短缺，公众抛售债券换取现金，压低债券价格并推高名义利率回归均衡）。",
      "stem": "In the money market, suppose the current nominal interest rate is below the equilibrium nominal interest rate. Which adjustment process restores equilibrium?",
      "clue": "below the equilibrium nominal interest rate",
      "coach": "审题抓手：在货币市场图交点下方画一条水平线（below the equilibrium nominal interest rate）：此时 MD > MS（钱不够用，出现货币短缺）。公众手里缺现金时会去买债券还是卖掉手里的债券换现金？卖债对债券价格和利率有何影响？",
      "options": [
        "A surplus of money causes the money demand curve to shift to the left until equilibrium is restored.",
        "A shortage of money causes the central bank's vertical money supply curve to shift automatically to the right.",
        "A surplus of money induces the public to buy bonds, driving bond prices up and pushing the nominal interest rate down.",
        "A shortage of money causes the aggregate price level to rise immediately until money demand falls.",
        "A shortage of money induces the public to sell interest-bearing bonds, driving bond prices down and pushing the nominal interest rate up toward equilibrium."
      ],
      "correct": 4,
      "explanation": "当现行名义利率低于均衡利率（i < i*）时，持币机会成本偏低，公众希望持有的货币需求量大于央行提供的货币供给量（MD > MS），形成货币短缺（Shortage of money）。为筹集所需现金，家庭与企业将抛售手头持有的生息债券；债券抛售打压了债券市场价格（Bond prices ↓），对应的债券收益率与市场名义利率随之上升（i ↑），沿着 MD 曲线向左上方收敛直至恢复 MD = MS 的均衡（整个过程不发生 MD 或 MS 平移），故第 5 项正确。"
    },
    {
      "term": "Payment technology and money demand",
      "translation": "移动支付技术普及对均衡名义利率与货币量的影响",
      "skill": "2.A",
      "rule": "Financial innovations that reduce the need to hold cash shift MD to the left; against a fixed vertical MS curve, the equilibrium nominal interest rate falls while the equilibrium quantity of money stays constant（减少日常持币需求的支付创新使 MD 左移；在垂直固定 MS 下，均衡名义利率下降而均衡货币数量不变）。",
      "stem": "Suppose the widespread adoption of instant mobile payment apps reduces households' need to carry cash and checking balances at every nominal interest rate, while the central bank keeps the vertical money supply fixed. What happens to the equilibrium nominal interest rate and equilibrium quantity of money?",
      "clue": "widespread adoption of instant mobile payment apps",
      "coach": "审题抓手：即时移动支付软件普及（widespread adoption of instant mobile payment apps）降低了在任意利率下的日常持币需求 → MD 向左平移。千万看准另一条线：央行保持【垂直（Vertical）的 MS 固定不动】！交点下移时横坐标变了吗？",
      "options": [
        "Both the equilibrium nominal interest rate and the equilibrium quantity of money decrease.",
        "The equilibrium nominal interest rate decreases, and the equilibrium quantity of money remains unchanged.",
        "The equilibrium nominal interest rate increases, and the equilibrium quantity of money decreases.",
        "The equilibrium nominal interest rate remains unchanged, and the equilibrium quantity of money decreases.",
        "Both the equilibrium nominal interest rate and the equilibrium quantity of money increase."
      ],
      "correct": 1,
      "explanation": "移动支付技术普及降低了变现与交易摩擦，使家庭在每一个给定名义利率下所需持有的货币余额减少，货币需求曲线（MD）向左平移。由于货币供给曲线（MS）是一条由央行固定在特定货币存量上的垂直线，MD 左移与垂直 MS 的新交点正下移：均衡名义利率下降（i ↓），而横轴均衡货币数量保持完全不变（Quantity of money remains unchanged），故第 2 项正确（第 1 项是忘记 MS 垂直性的最高频错选）。"
    }
  ],
  "macro:4.6": [
    {
      "term": "Ample reserves market and administered rates",
      "translation": "读准备金市场图分析充足准备金下的货币政策操作",
      "skill": "2.B",
      "rule": "When vertical reserve supply intersects the flat lower bound of reserve demand set by Interest on Reserves (ample reserves), small open-market operations shift SR along the flat floor without changing the policy rate; lowering the policy rate requires decreasing administered rates (IOR)（当垂直准备金供给交于由 IOR 设定的水平下底线时，小幅公开市场操作无法改变政策利率，降息必须下调管理利率 IOR）。",
      "stem": "The diagram shows the reserve market for an economy operating with $3,200 billion in bank reserves, a discount rate of 5.5 percent, and interest on reserves of 4.0 percent. If the economy enters a recession, why would a $50 billion open-market purchase of bonds fail to lower the policy rate, and what action should the central bank take instead?",
      "clue": "$50 billion open-market purchase of bonds",
      "figure": "reserve-market-ample-fig",
      "coach": "审题抓手：先看图上垂直线 SR（$3,200 billion）交在阶梯形需求曲线的哪一段？正交在右下角 IOR = 4.0% 的水平平底线上（充足准备金区）！想一想把垂直 SR 往右微移一点（$50 billion open-market purchase of bonds）交点高度会变吗？怎样才能让 4.0% 这条水平底线往下沉？",
      "options": [
        "The reserve supply curve intersects the upper 5.5 percent ceiling, so the central bank should lower the required reserve ratio.",
        "Open-market purchases shift the reserve demand curve upward, so the central bank should sell $50 billion of bonds instead.",
        "The policy rate is fixed by Congress at 4.0 percent, so only discretionary fiscal tax cuts can lower market interest rates.",
        "Reserve supply already intersects the flat 4.0 percent interest-on-reserves floor in the ample-reserves region, so the central bank should lower administered rates such as interest on reserves.",
        "Open-market purchases reduce total bank reserves below $3,200 billion, so the central bank should raise the discount rate above 5.5 percent."
      ],
      "correct": 3,
      "explanation": "从准备金市场图中可见，上平顶贴现率（DR）为 5.5%，下平底准备金利率（IOR）为 4.0%，而位于 $3,200 billion 的垂直准备金供给线（SR）恰好交在 IOR = 4.0% 的水平下底线上，表明该银行体系处于【充足准备金（Ample reserves）】状态。此时若央行公开市场买入 $50 billion 债券，只是将垂直的 SR 向右微移至 $3,250 billion，交点仍停留在 4.0% 的水平底线上，政策利率不会下降。要应对衰退、引导政策利率下行，央行必须下调管理利率（Administered interest rates，尤其是下调准备金利率 IOR），使水平下底线整体下移，故第 4 项正确。"
    },
    {
      "term": "Limited reserves vs. ample reserves comparison",
      "translation": "有限准备金与充足准备金框架下紧缩抗通胀工具对比",
      "skill": "1.D",
      "rule": "To conduct contractionary monetary policy, a central bank sells government bonds (or raises rr / DR) under limited reserves, whereas it raises administered interest rates (IOR and DR) under ample reserves（实施紧缩性货币政策抗通胀时，有限准备金体系靠公开市场卖出政府债券等缩减供给，充足准备金体系靠上调准备金利率等管理利率）。",
      "stem": "Which statement accurately contrasts how a central bank conducts contractionary monetary policy to fight inflation in a limited-reserves banking system versus an ample-reserves banking system?",
      "clue": "limited-reserves banking system versus an ample-reserves banking system",
      "coach": "审题抓手：双重核对 limited-reserves banking system versus an ample-reserves banking system 且目标都是【紧缩抗通胀（推高政策利率）】：① 有限准备金下该买债还是卖债？② 充足准备金下该调升还是调降管理利率（IOR）？",
      "options": [
        "In a limited-reserves system, the central bank buys government bonds on the open market; in an ample-reserves system, the central bank lowers interest on reserves.",
        "In a limited-reserves system, the central bank sells government bonds on the open market to reduce reserves and raise the policy rate; in an ample-reserves system, the central bank raises administered rates such as interest on reserves.",
        "In a limited-reserves system, the central bank raises administered rates without changing reserves; in an ample-reserves system, the central bank increases the required reserve ratio.",
        "In both regimes, raising personal income taxes is the central bank's primary contractionary monetary tool.",
        "In a limited-reserves system, open-market sales have no effect on interest rates; in an ample-reserves system, small open-market sales sharply raise the policy rate."
      ],
      "correct": 1,
      "explanation": "为抗击通货膨胀需推高政策利率与市场借贷成本（紧缩性货币政策）：① 在有限准备金（Limited-reserves）体系下，准备金供给交在准备金需求曲线向右下倾斜段，央行通过在公开市场【卖出】政府债券回笼准备金并收缩货币供给，从而推高均衡利率；② 在充足准备金（Ample-reserves）体系下，小幅公开市场操作无法移动处于水平底线上的政策利率，央行直接【上调】准备金利率（IOR）和贴现率等管理利率（Administered rates）将需求底线整体抬高，从而推升政策利率，故第 2 项正确。"
    },
    {
      "term": "Open-market purchase under limited reserves",
      "translation": "有限准备金下公开市场买债的货币扩张与总需求传导",
      "skill": "3.B",
      "rule": "In a limited-reserves system with zero excess reserves and no cash leakages, an open-market bond purchase of $OMO expands the money supply by up to $OMO × (1 / rr), lowering nominal interest rates, boosting investment, and shifting AD right（有限准备金无漏损下，央行买债 $OMO 最多使货币供给增加 $OMO × 1/rr，压低名义利率、刺激投资并推动 AD 右移）。",
      "stem": "Assume a banking system operates with limited reserves and no excess reserves. If the central bank conducts an open-market purchase of $200 million in government bonds when the required reserve ratio is 10 percent, what are the maximum effect on the money supply and the resulting short-run impact on aggregate demand?",
      "clue": "open-market purchase of $200 million in government bonds",
      "coach": "审题抓手：前提是【有限准备金且零超额准备金】！央行 open-market purchase of $200 million in government bonds 且法定准备金率 rr = 10%：① 先用 `$OMO × (1 / rr)` 算出最大货币供应量变化（注意央行买债全部注入新基础货币，乘整整 10 倍！）；② MS 增加使利率怎么变、投资与 AD 怎么变？",
      "options": [
        "The money supply decreases by up to $2,000 million, raising nominal interest rates and shifting aggregate demand to the left.",
        "The money supply increases by up to $200 million, raising nominal interest rates and shifting aggregate demand to the right.",
        "The money supply increases by up to $1,800 million, lowering nominal interest rates and shifting short-run aggregate supply to the left.",
        "The money supply remains unchanged, leaving nominal interest rates and aggregate demand unaffected.",
        "The money supply increases by up to $2,000 million, lowering nominal interest rates, increasing investment spending, and shifting aggregate demand to the right."
      ],
      "correct": 4,
      "explanation": "在有限准备金体系且无超额准备金留存的条件下，法定准备金率 rr = 10% 对应货币乘数 = 1 / 0.10 = 10。中央银行在公开市场买入 $200 million 政府债券会向银行体系注入 $200 million 全新基础准备金，通过多倍存贷扩张最多可使货币供应量增加 $200 million × 10 = $2,000 million（注意不同于居民存旧现金的 $1,800 million！）。货币供给（MS）大幅右移压低了均衡名义利率（及短期实际利率），融资成本下降刺激企业增加实物资本投资（I ↑）和居民大宗信贷消费（C ↑），从而使总需求曲线（AD）向右平移，故第 5 项正确。"
    }
  ],
  "macro:4.7": [
    {
      "term": "National savings and open-economy investment",
      "translation": "开放经济下的国民储蓄与国内总投资核算",
      "skill": "2.C",
      "rule": "National Savings = Private Saving (Y − T − C) + Public Saving (T − G) = Y − C − G; in an open economy, Total Domestic Investment = National Savings + Net Capital Inflow（国民储蓄等于私人储蓄加公共储蓄即 Y−C−G；开放经济国内总投资等于国民储蓄加净资本流入）。",
      "stem": "Using the national income accounts data for an open economy shown in the table, what are the values of national savings and total domestic investment spending?",
      "clue": "values of national savings and total domestic investment spending",
      "table": {
        "columns": [
          "National Income Account Category",
          "Amount"
        ],
        "rows": [
          [
            "Real GDP (Y)",
            "$5,000 billion"
          ],
          [
            "Consumption Spending (C)",
            "$3,200 billion"
          ],
          [
            "Government Purchases (G)",
            "$1,100 billion"
          ],
          [
            "Net Taxes (T = Taxes minus Transfers)",
            "$950 billion"
          ],
          [
            "Net Foreign Capital Inflow",
            "$250 billion"
          ]
        ]
      },
      "coach": "审题抓手：求 values of national savings and total domestic investment spending。分两步算：① 先算私人储蓄（Y − T − C）与公共储蓄（T − G，注意赤字是负数！），相加得国民储蓄（也可用 Y − C − G 秒验算）；② 开放经济中外国净流入的 $250B 资本也会供给本国投资，加上去即得总投资 I！",
      "options": [
        "National savings = $700 billion; Domestic investment = $950 billion",
        "National savings = $850 billion; Domestic investment = $1,100 billion",
        "National savings = $700 billion; Domestic investment = $450 billion",
        "National savings = $1,000 billion; Domestic investment = $1,250 billion",
        "National savings = $850 billion; Domestic investment = $850 billion"
      ],
      "correct": 0,
      "explanation": "第一步计算国民储蓄（National Savings）：私人储蓄 = Y − T − C = $5,000B − $950B − $3,200B = $850 billion；公共储蓄 = T − G = $950B − $1,100B = −$150 billion（政府存在 $150 billion 预算赤字）。两者相加得国民储蓄 S = $850B + (−$150B) = $700 billion（直接用 Y − C − G = $5,000B − $3,200B − $1,100B 同样验证等于 $700 billion）。第二步计算开放经济国内总投资（I）：I = 国民储蓄 + 净外国资本流入 = $700B + $250B = $950 billion，故第 1 项正确。第 2 项漏掉了政府预算赤字 −$150B（只算了私人储蓄 $850B）；第 3 项把净资本流入减反了。"
    },
    {
      "term": "Government deficit borrowing in loanable funds",
      "translation": "政府预算赤字融资对实际利率与私人投资的影响",
      "skill": "3.B",
      "rule": "Financing a larger government budget deficit increases government borrowing in the loanable funds market (shifting DLF right), driving up the equilibrium real interest rate and reducing private investment in physical capital（为政府预算赤字融资会增加可贷资金市场上的借贷需求使 DLF 右移，推高均衡实际利率并挤出私人实物资本投资）。",
      "stem": "Suppose the government cuts personal income taxes without reducing government spending, moving the federal budget from balance into a large deficit. How does financing this deficit affect the loanable funds market and private investment in physical capital?",
      "clue": "moving the federal budget from balance into a large deficit",
      "coach": "审题抓手：减税不减支导致 moving the federal budget from balance into a large deficit。政府缺钱发债弥补赤字在可贷资金市场上扮演借款人（改变 DLF），这会把均衡实际利率（r）推高还是压低？更高的实际借贷成本会对私营企业借钱买机器建厂房（Private investment）产生什么影响？",
      "options": [
        "Government borrowing shifts the supply of loanable funds to the right, lowering the real interest rate and increasing private business investment.",
        "Government borrowing shifts the demand for loanable funds to the left, lowering the real interest rate and reducing private business investment.",
        "Government borrowing shifts the demand for loanable funds to the right, raising the equilibrium real interest rate and reducing private business investment.",
        "The vertical supply of loanable funds remains fixed, leaving both the real interest rate and private investment unchanged.",
        "Government borrowing reduces the nominal interest rate while increasing net exports and private capital formation."
      ],
      "correct": 2,
      "explanation": "政府减税而未削减支出使预算由平衡转为巨额赤字（T < G），财政部必须通过发行国债在可贷资金市场上大量借入资金，导致可贷资金需求曲线（DLF）向右平移（等价视角下公共储蓄减少使国民储蓄下降）。这会推高均衡实际利率（Real interest rate r ↑）；面对更高的实际融资成本，私营企业会削减对新厂房与机器设备的投资支出（Private business investment ↓，即财政赤字的挤出效应），故第 3 项正确。"
    },
    {
      "term": "Shifters of loanable funds supply",
      "translation": "外资流入与储蓄税收激励对可贷资金供给的影响",
      "skill": "3.A",
      "rule": "Increases in foreign financial capital inflows or tax incentives that encourage household saving increase the supply of loanable funds (shifting SLF right) and lower the equilibrium real interest rate（外国金融资本流入增加或鼓励家庭储蓄的减税政策会使可贷资金供给曲线 SLF 右移，并降低均衡实际利率）。",
      "stem": "Which of the following events will shift the supply curve of loanable funds to the right and lower the equilibrium real interest rate?",
      "clue": "shift the supply curve of loanable funds to the right",
      "coach": "审题抓手：要求同时满足 shift the supply curve of loanable funds to the right（增加储蓄池供给 SLF）且压低均衡实际利率（r ↓）。逐项排查谁是往池子里注水的【国内外储蓄者】，注意把企业借款投资激励（动 DLF）和外资撤离（左移 SLF）剔除！",
      "options": [
        "The enactment of a new business investment tax credit that raises the profitability of purchasing machinery",
        "A large outflow of financial capital as foreign investors pull funds out of domestic financial markets",
        "An increase in government deficit spending financed by issuing new treasury bonds",
        "An increase in foreign financial capital inflows combined with a reduction in taxes on household savings interest",
        "A surge in consumer optimism that induces households to spend a larger share of disposable income and save less"
      ],
      "correct": 3,
      "explanation": "外国金融资本流入增加（Net capital inflows ↑）直接为本国金融市场注入了来自国外的储蓄资金；同时降低家庭储蓄利息所得税提高了储户的税后储蓄回报，激励本国家庭在任意给定实际利率下增加私人储蓄。两者均使可贷资金供给曲线（SLF）向右平移，从而压低均衡实际利率（r ↓），故第 4 项正确。第 1 项企业投资税收抵免会使企业借款需求 DLF 右移并推高 r；第 2 项资本外流和第 5 项居民少存多花都会使 SLF 左移并推高 r；第 3 项政府赤字借款会推高 r。"
    }
  ],
  "macro:5.1": [
    {
      "term": "Coordinated expansionary policy mix",
      "translation": "同向扩张政策组合的确定与不确定效应",
      "skill": "3.A",
      "rule": "Combining expansionary fiscal policy and expansionary monetary policy definitely increases AD, real GDP, and the price level (lowering unemployment), while leaving the interest rate indeterminate（双扩张政策必然推高总需求与产出并降低失业率，但利率变动方向不确定）。",
      "stem": "An economy is experiencing a recessionary gap. Suppose policymakers simultaneously enact the fiscal and monetary actions summarized in the table. Which of the following will be the short-run effect on the equilibrium interest rate and the unemployment rate?",
      "clue": "simultaneously enact the fiscal and monetary actions",
      "table": {
        "columns": [
          "Policy Authority",
          "Policy Action Enacted"
        ],
        "rows": [
          [
            "National Legislature (Fiscal Policy)",
            "Increase deficit-financed infrastructure spending by $80 billion"
          ],
          [
            "Central Bank (Monetary Policy)",
            "Purchase $50 billion of government bonds on the open market"
          ]
        ]
      },
      "coach": "审题抓手：先将表格中两项操作翻译为扩紧方向——政府增加赤字基建支出属于扩张性财政政策（AD ↑，且借贷需求与货币需求上升推高利率），央行公开市场买入国债属于扩张性货币政策（MS ↑ → 利率压低，AD ↑）。再把两组方向叠加到“利率”与“失业率”上。",
      "options": [
        "Interest Rate: Increase | Unemployment Rate: Decrease",
        "Interest Rate: Decrease | Unemployment Rate: Decrease",
        "Interest Rate: Increase | Unemployment Rate: Indeterminate",
        "Interest Rate: Indeterminate | Unemployment Rate: Decrease",
        "Interest Rate: Indeterminate | Unemployment Rate: Increase"
      ],
      "correct": 3,
      "explanation": "表格中政府增加 $80B 赤字基建支出是扩张性财政政策（AD 右移，同时政府发债融资使可贷资金需求 D_LF 右移、收入上升使货币需求 MD 右移，对利率产生上行压力）；央行公开市场买入 $50B 国债是扩张性货币政策（货币供给 MS 右移，对利率产生下行压力，同时促进 AD 右移）。两项政策共同使 AD 确定右移，短期实际产出 Y 上升、周期性失业减少，因此失业率确定下降（Decrease）；但两者对利率的作用一升一降且相对幅度未知，故利率变动不确定（Indeterminate），D 正确。A、B 忽略了其中一方对利率的反向作用；C、E 对失业率方向判断错误。"
    },
    {
      "term": "Pro-investment full-employment policy mix",
      "translation": "充分就业下稳物价促投资的政策搭配",
      "skill": "1.C",
      "rule": "At full employment, pairing contractionary fiscal policy with expansionary monetary policy lowers real interest rates to boost private investment while keeping aggregate demand and the price level stable（充分就业下“紧财政+宽货币”既能压低实际利率刺激私人投资，又能对冲总需求变动以稳定物价）。",
      "stem": "Assume an economy is currently operating at full employment. If policymakers want to encourage greater private investment in plant and equipment while maintaining the current price level, which combination of fiscal and monetary policy actions would best achieve both goals?",
      "clue": "encourage greater private investment in plant and equipment while maintaining the current price level",
      "coach": "审题抓手：紧扣双重目标——① 刺激企业厂房设备投资（I ↑）要求实际利率 r 确定下降；② 维持当前物价水平不变（在 Y = Yf 处不产生通胀或衰退）要求两项政策对 AD 的推拉相互抵消（一扩一紧）。逐项检验哪组搭配能让两股力量同时压低 r 且对冲 AD。",
      "options": [
        "Increase government expenditures and purchase government securities on the open market",
        "Increase personal income taxes and lower the central bank's administered interest rates",
        "Decrease corporate tax rates and raise the discount rate",
        "Decrease government transfer payments and sell government securities on the open market",
        "Keep taxes unchanged and purchase government securities on the open market"
      ],
      "correct": 1,
      "explanation": "要刺激私人厂房设备投资（I ↑），必须降低实际利率 r；要在充分就业下维持物价水平稳定，两项政策对 AD 的影响必须一正一负相互抵消。提高个人所得税属于紧缩性财政政策（AD 左移，且政府赤字减少/预算盈余增加使利率下降 r ↓）；央行下调管理利率（如充足准备金框架下的 IOR 与贴现率）属于扩张性货币政策（利率下降 r ↓，刺激投资使 AD 右移）。两者叠加使利率确定下降、私人投资 I 显著增加，同时 AD 一左一右对冲从而稳住物价水平，故 B 正确。A（双扩张）和 E（单扩货）会引发需求拉动型通胀；C（扩财+紧货）会推高利率并挤出投资；D（双紧缩）会导致经济陷入衰退。"
    },
    {
      "term": "Opposing policy mix and definite interest rate rise",
      "translation": "“宽财政+紧货币”对利率与投资的确定性挤压",
      "skill": "3.B",
      "rule": "Expansionary fiscal policy combined with contractionary monetary policy unambiguously increases interest rates and decreases interest-sensitive private investment, while the net change in real GDP is indeterminate（扩张性财政叠加紧缩性货币必然推高利率并减少私人投资，而实际 GDP 变动不确定）。",
      "stem": "Suppose the national government enacts a deficit-financed reduction in income taxes while the central bank simultaneously sells government bonds on the open market. Which of the following will necessarily occur in the short run?",
      "clue": "necessarily occur in the short run",
      "coach": "审题抓手：关键词 necessarily（必然发生）。把两项操作拆成双箭头：赤字减税 = 扩张性财政（AD ↑, 政府借贷使利率 r ↑）；央行公开市场卖债 = 紧缩性货币（MS ↓ 使利率 i、r ↑，进而 AD ↓）。寻找两个箭头方向完全一致的宏观变量。",
      "options": [
        "Real gross domestic product will increase.",
        "The aggregate price level will decrease.",
        "The federal budget deficit will decrease.",
        "Cyclical unemployment will decrease.",
        "Interest rates will rise, reducing interest-sensitive private investment."
      ],
      "correct": 4,
      "explanation": "赤字融资的减税属于扩张性财政政策：政府借贷增加使可贷资金需求 D_LF 右移，推高利率，同时刺激消费使 AD 右移。央行公开市场抛售国债属于紧缩性货币政策：货币供给 MS 左移，同样推高名义与实际利率，并抑制支出使 AD 左移。由于两项政策都推高利率，短期均衡利率必然上升（Interest rates will rise），进而必然导致对利率敏感的私人部门投资下降（Private investment falls），故 E 正确。由于 AD 同时受到向右和向左的拉力且未说明相对大小，实际 GDP（A）、物价水平（B）和周期性失业（D）均不确定；减税会扩大而非缩小预算赤字（C 错误）。"
    }
  ],
  "macro:5.2": [
    {
      "term": "Reading gaps and shocks on the Phillips curve",
      "translation": "读图辨析菲利普斯曲线上的点移与滞胀冲击",
      "skill": "2.C",
      "figure": "phillips-curve-points",
      "rule": "A negative supply shock shifts SRAS leftward and shifts the SRPC upward/rightward, moving the economy to a point with both higher unemployment and higher inflation（负向供给冲击使 SRAS 左移、SRPC 向右上方移动，造成失业率与通胀率双升）。",
      "stem": "In the provided Phillips curve diagram, the economy is initially in long-run macroeconomic equilibrium at Point B (unemployment = 5%, inflation = 3%). Which of the following events would move the economy from Point B to Point D (unemployment = 8%, inflation = 6%) in the short run?",
      "clue": "move the economy from Point B to Point D",
      "coach": "审题抓手：先对比图中 B 点 (u = 5%, π = 3%) 与 D 点 (u = 8%, π = 6%) 的位置——D 点不在原来的 SRPC 上，而是位于原 SRPC 的右上方（失业率从 5% 升至 8%，通胀率同时从 3% 升至 6%）。回想哪类宏观冲击会让整条 SRPC 向右上方移动（产生滞胀）。",
      "options": [
        "An expansionary open-market purchase of bonds by the central bank",
        "A sharp decrease in household wealth and consumer confidence",
        "A severe nationwide spike in crude oil and energy input prices",
        "A breakthrough in manufacturing technology that boosts labor productivity",
        "A government job-matching portal that permanently reduces frictional unemployment"
      ],
      "correct": 2,
      "explanation": "图中长期均衡点 B 的坐标为 (u = 5%, π = 3%)，而 D 点坐标为 (u = 8%, π = 6%)，位于原 SRPC 的右上方，代表失业率与通胀率同时上升（滞胀，Stagflation），这需要整条 SRPC 向右上方移动（对应 AD-AS 模型中 SRAS 左移）。全国性原油与能源投入价格暴涨属于负向供给冲击（Negative supply shock），会推高企业生产成本使 SRAS 左移、SRPC 向右上方移过 D 点，故 C 正确。A（扩货，AD ↑）会使经济沿原 SRPC 左上移至 A 点 (3%, 6%)；B（消费信心下降，AD ↓）会使经济沿原 SRPC 右下移至 C 点 (8%, 1%)；D（生产率提升，SRAS ↑）会使 SRPC 向左下方移动；E（摩擦性失业下降，NRU ↓）会使垂直的 LRPC 向左移动。"
    },
    {
      "term": "Long-run self-adjustment of SRPC",
      "translation": "衰退缺口下菲利普斯曲线的长期自动修正",
      "skill": "3.B",
      "rule": "In a recessionary gap (actual u > NRU), falling inflationary expectations and nominal wages shift SRAS rightward and shift SRPC leftward/downward in the long run until unemployment returns to NRU（衰退缺口下，长期内预期通胀与名义工资下降会使 SRAS 右移、SRPC 向左下方移动，直至失业率回归 NRU）。",
      "stem": "Suppose an economy has a natural rate of unemployment of 5 percent and is currently operating on its short-run Phillips curve at an actual unemployment rate of 8 percent and an inflation rate of 1 percent. In the absence of any fiscal or monetary policy action, how will the economy adjust in the long run?",
      "clue": "absence of any fiscal or monetary policy action",
      "coach": "审题抓手：当前实际失业率 8% > 自然失业率 5%，说明经济处于衰退缺口（位于 LRPC 右侧），且无政府/央行政策干预（启动长期自动修正 Self-adjustment）。思考高失业与低通胀如何改变工人的名义工资要求与通胀预期，进而如何移动 SRPC（注意 LRPC 是否会动）。",
      "options": [
        "Lower inflationary expectations and falling nominal wages will shift the short-run Phillips curve to the left until unemployment returns to 5 percent.",
        "Higher inflationary expectations and rising nominal wages will shift the short-run Phillips curve to the right until unemployment reaches 8 percent permanently.",
        "The long-run Phillips curve will shift to the right until the natural rate of unemployment equals 8 percent.",
        "Aggregate demand will automatically shift to the right, moving the economy up along the existing short-run Phillips curve.",
        "The short-run Phillips curve will remain unchanged because nominal wages are permanently rigid in the long run."
      ],
      "correct": 0,
      "explanation": "实际失业率（8%）高于自然失业率（5%），表明经济存在 3% 的周期性失业（衰退缺口），实际通胀低于原先锚定的预期通胀。在无政策干预的长期中，高失业压力与较低的实际通胀会使工人和企业下调通胀预期（π_e ↓）并接受更低的名义工资（W ↓），降低企业生产成本使 SRAS 向右移动；映射到菲利普斯曲线上，整条 SRPC 向左（下方）移动，直到在垂直的 LRPC（u = 5%）上达到新的长期均衡（通胀率更低），故 A 正确。B 混淆了通胀缺口与衰退缺口的调整方向；C 错误，周期性衰退不会移动 LRPC；D 错误，长期自动修正靠的是工资与供给侧调整（SRAS 右移/SRPC 左移）而非 AD 右移；E 错误，名义工资仅短期粘滞、长期完全弹性。"
    },
    {
      "term": "Shifters of the long-run Phillips curve",
      "translation": "长期菲利普斯曲线（LRPC）的唯一移动条件",
      "skill": "1.D",
      "rule": "The vertical LRPC shifts only when structural or frictional unemployment changes the natural rate of unemployment (NRU); aggregate demand and inflation-expectation shocks never shift LRPC（垂直的 LRPC 仅在摩擦性或结构性失业改变导致 NRU 变化时才移动）。",
      "stem": "Which of the following developments would shift a country's vertical long-run Phillips curve to the left?",
      "clue": "vertical long-run Phillips curve to the left",
      "coach": "审题抓手：锁定目标——使垂直的 LRPC 向左移动（即自然失业率 NRU 下降）。回忆 NRU = 摩擦性失业率 + 结构性失业率，逐项排查哪个选项能减少摩擦性或结构性失业，并果断排除只影响周期性失业（AD）或只移动 SRPC 的干扰项。",
      "options": [
        "An unexpected decrease in the central bank's policy interest rate",
        "A deficit-financed cut in personal income tax rates",
        "An upward revision in workers' expected rate of inflation",
        "A temporary drop in imported raw material prices",
        "Nationwide retraining programs that permanently reduce skill mismatches in the labor market"
      ],
      "correct": 4,
      "explanation": "长期菲利普斯曲线（LRPC）垂直立于自然失业率（NRU = 摩擦性失业 + 结构性失业）处，只有使 NRU 降低的长期劳动力市场结构性变化才能令 LRPC 向左移动。全国性职业再培训项目永久减少了劳动力市场上的技能错配，从而降低结构性失业率（Structural unemployment ↓）并压低 NRU，使 LRPC 向左移动，故 E 正确。A（央行降息）和 B（减税）属于总需求刺激，仅引起沿 SRPC 向左上方点移；C（预期通胀上升）使 SRPC 右移；D（原材料临时降价）使 SRPC 短期左移，四者均不改变 NRU，不会移动 LRPC。"
    }
  ],
  "macro:5.3": [
    {
      "term": "Quantity theory of money calculation",
      "translation": "交换方程与货币数量论定量计算",
      "skill": "2.C",
      "rule": "With constant velocity and real output fixed at full employment in the long run, M × V = P × Y implies a 25% increase in M raises both Nominal GDP and the Price Level by 25%（当流通速度恒定且长期产出固定在充分就业水平时，货币供给增加 25% 会使名义 GDP 与物价水平同比例上升 25%）。",
      "stem": "The table shows initial macroeconomic data for an economy operating at full-employment output. Assume the velocity of money remains constant and wages and prices are fully flexible in the long run. According to the quantity theory of money, if the central bank increases the money supply from $400 billion to $500 billion, what will be the new long-run values of nominal GDP and the price level?",
      "clue": "increases the money supply from $400 billion to $500 billion",
      "table": {
        "columns": [
          "Macroeconomic Indicator",
          "Initial Long-Run Value"
        ],
        "rows": [
          [
            "Money Supply (M)",
            "$400 billion"
          ],
          [
            "Income Velocity of Money (V)",
            "5"
          ],
          [
            "Full-Employment Real GDP (Y)",
            "$1,000 billion"
          ],
          [
            "Price Level Index (P)",
            "2.0"
          ]
        ]
      },
      "coach": "审题抓手：紧扣交换方程 M × V = P × Y（其中 P × Y 即为名义 GDP）。已知长期内 V 保持 5 不变，且价格与工资完全弹性使实际产出 Y 维持在充分就业水平 $1,000 billion 不变。将新货币供给 M = $500 billion 代入公式即可依次求出新名义 GDP 与新物价水平 P。",
      "options": [
        "Nominal GDP: $2,000 billion | Price Level: 2.0",
        "Nominal GDP: $2,500 billion | Price Level: 2.0",
        "Nominal GDP: $2,500 billion | Price Level: 2.5",
        "Nominal GDP: $2,100 billion | Price Level: 2.1",
        "Nominal GDP: $5,000 billion | Price Level: 5.0"
      ],
      "correct": 2,
      "explanation": "根据交换方程 M × V = P × Y（名义 GDP = P × Y）：初始状态下 M × V = $400B × 5 = $2,000B = 2.0 × $1,000B。当央行将货币供给从 $400B 增加到 $500B（增幅 25%）时，由于流通速度 V 恒定为 5，新的名义 GDP = M_new × V = $500B × 5 = $2,500 billion；又因为长期工资与价格完全弹性，实际产出 Y 保持在充分就业产出 $1,000 billion 不变（货币中性），因此新物价水平 P = Nominal GDP / Y = $2,500B / $1,000B = 2.5（同样上升 25%），故 C 正确。B 误以为实际产出上升而物价不变；A 忽略了 M 的增长；D 误把 ΔM = $100B 直接加到名义 GDP 上而未乘以流通速度 V。"
    },
    {
      "term": "Long-run money neutrality",
      "translation": "长期货币中性下的名义变量与实际变量辨析",
      "skill": "1.B",
      "rule": "Long-run money neutrality implies that a permanent expansion of the money supply increases nominal variables (price level, nominal wages, nominal GDP) while leaving real variables (real GDP, real wages, real interest rate) unchanged（长期货币中性意味着货币扩张只会推高物价与名义工资等名义变量，而实际 GDP 与实际工资等真实变量不变）。",
      "stem": "Assume an economy is initially in long-run macroeconomic equilibrium. According to the principle of money neutrality, an increase in the money supply by the central bank will have which of the following effects in the long run after all wages and prices adjust?",
      "clue": "principle of money neutrality",
      "coach": "审题抓手：看到 money neutrality（货币中性）和 in the long run（长期完全调整后），立刻启用“古典二分法”——把每个选项拆成名义变量（Nominal）和实际变量（Real）：长期内 M ↑ 只推高名义量，所有实际量（包括实际产出、实际工资 W/P、实际利率 r、自然失业率）一律保持不变。",
      "options": [
        "Both real gross domestic product and the price level will increase.",
        "Nominal gross domestic product and nominal wages will increase, while real gross domestic product remains unchanged.",
        "The price level will increase, and the real wage rate will permanently decrease.",
        "Real interest rates will decrease, permanently lowering the natural rate of unemployment.",
        "Neither nominal gross domestic product nor real gross domestic product will change."
      ],
      "correct": 1,
      "explanation": "根据长期货币中性（Money neutrality）原理，货币供给增加在长期内（所有工资与物价充分调整后）不会改变由技术、资本和劳动力决定的实际产出（Real GDP 维持在充分就业水平 Yf 不变），但会同比例推高物价水平（PL ↑）、名义 GDP（PL × Yf ↑）以及名义工资（W ↑），故 B 正确。A、E 错误判断了实际 GDP 或名义 GDP；C 错误，长期内名义工资 W 与物价 P 同比例上涨，实际工资（W/P）恢复原值不变；D 错误，长期实际利率 r 由可贷资金市场的真实储蓄与投资决定，自然失业率 NRU 也不受货币供给影响。"
    },
    {
      "term": "Monetary growth rule and inflation rate",
      "translation": "增长率形式的货币数量论与长期通胀测算",
      "skill": "3.C",
      "rule": "Using %ΔM + %ΔV ≈ π + %ΔY, when velocity is constant (%ΔV = 0), the long-run inflation rate equals the money supply growth rate minus the growth rate of potential real output（流通速度不变时，长期通胀率等于货币供给增速减去潜在实际产出增速）。",
      "stem": "In Country K, the income velocity of money is constant, and potential real gross domestic product grows steadily at 3 percent per year. If Country K's central bank expands the money supply at an annual rate of 9 percent, the quantity theory of money predicts a long-run annual inflation rate of",
      "clue": "expands the money supply at an annual rate of 9 percent",
      "coach": "审题抓手：题干给出的是各项指标的年增长率，直接调用交换方程的增长率公式：%ΔM + %ΔV = π + %ΔY。注意 V 恒定意味着 %ΔV = 0，切勿漏减潜在实际 GDP 的年增长率 %ΔY = 3%！",
      "options": [
        "3 percent",
        "4.5 percent",
        "9 percent",
        "6 percent",
        "12 percent"
      ],
      "correct": 3,
      "explanation": "由交换方程 M × V = P × Y 取增长率形式可得：%ΔM + %ΔV = π + %ΔY（其中 π = %ΔP 为年通货膨胀率）。已知货币流通速度恒定（%ΔV = 0%），货币供给年增长率 %ΔM = 9%，长期潜在实际 GDP 年增长率 %ΔY = 3%，代入得 9% + 0% = π + 3%，解得长期年通胀率 π = 9% − 3% = 6%，故 D 正确。若选 C（9%）是忽略了 3% 的实际产出增长吸收了一部分新增货币需求；若选 E（12%）则是把 %ΔY 误作加法处理。"
    }
  ],
  "macro:5.4": [
    {
      "term": "Cumulative national debt calculation",
      "translation": "多年期财政收支表与累计国家债务计算",
      "skill": "2.C",
      "rule": "Annual government outlays equal government purchases plus transfer payments (G + TR); total national debt equals initial debt plus annual deficits minus annual surpluses（政府年度总支出等于政府购买加转移支付；期末国债等于期初国债加历年赤字减历年盈余）。",
      "stem": "At the beginning of Year 1, Country M had a total national debt of $1,000 billion. Based on the fiscal data in the table (in billions of dollars) and assuming no other government revenues or expenditures, what is Country M's total national debt at the end of Year 3?",
      "clue": "total national debt at the end of Year 3",
      "table": {
        "columns": [
          "Year",
          "Tax Revenues (T)",
          "Government Purchases (G)",
          "Transfer Payments (TR)"
        ],
        "rows": [
          [
            "Year 1",
            "$500",
            "$450",
            "$130"
          ],
          [
            "Year 2",
            "$540",
            "$460",
            "$120"
          ],
          [
            "Year 3",
            "$610",
            "$470",
            "$110"
          ]
        ]
      },
      "coach": "审题抓手：小心 AP 经典陷阱——计算政府预算时，转移支付（TR）属于财政支出，必须与政府购买（G）相加！先逐年算出 T − (G + TR) 得出每年的赤字或盈余，再在期初 $1,000 billion 国债基础上“赤字加、盈余减”。",
      "options": [
        "$730 billion",
        "$1,090 billion",
        "$90 billion",
        "$1,010 billion",
        "$1,150 billion"
      ],
      "correct": 1,
      "explanation": "计算政府年度预算差额必须同时计入政府购买（G）与转移支付（TR），即 Budget Balance = T − (G + TR)：① 第 1 年：500 − (450 + 130) = −$80B（赤字 $80B，国债增至 $1,080B）；② 第 2 年：540 − (460 + 120) = −$40B（赤字 $40B，国债增至 $1,120B）；③ 第 3 年：610 − (470 + 110) = +$30B（盈余 $30B，用于偿债使国债减少 $30B）。因此第 3 年末国家债务总额 = $1,000B + $80B + $40B − $30B = $1,090 billion，故 B 正确。A（$730B）误套用 GDP 规则漏算了全部转移支付 TR；C（$90B）只算了三年净新增债务而漏加期初 $1,000B 存量；D（$1,010B）误以为第 2 年赤字缩小会让国债减少 $40B；E（$1,150B）把第 3 年盈余也当成赤字相加。"
    },
    {
      "term": "Shrinking budget deficit versus national debt stock",
      "translation": "赤字缩减（流量变化）与国债总额（存量变化）辨析",
      "skill": "1.B",
      "rule": "Because a budget deficit means annual spending still exceeds tax revenues, reducing the size of an annual budget deficit still increases the total national debt, just at a slower pace（只要预算仍处赤字状态，支出就依然大于税收，削减赤字规模仍会使国债总额继续增加，只是增速放缓）。",
      "stem": "Suppose a nation reduces its annual federal budget deficit from $420 billion in Year 1 to $160 billion in Year 2. Assuming no debt forgiveness, which of the following statements about the nation's total national debt during Year 2 must be true?",
      "clue": "reduces its annual federal budget deficit from $420 billion in Year 1 to $160 billion in Year 2",
      "coach": "审题抓手：严格区分流量（Annual deficit）与存量（Total national debt）。第 2 年的预算结果是“赤字 $160 billion”（而不是盈余 $160 billion，也不是赤字减少了就退钱）。想一想：当年政府支出比税收多出 $160 billion 时，累计欠债总额怎么变？",
      "options": [
        "The total national debt increased by $160 billion during Year 2.",
        "The total national debt decreased by $260 billion during Year 2.",
        "The total national debt decreased by $160 billion during Year 2.",
        "The total national debt increased by $580 billion during Year 2.",
        "The total national debt remained unchanged because fiscal discipline improved."
      ],
      "correct": 0,
      "explanation": "国家债务是历年赤字累积的存量（Stock），而年度预算赤字是当年的新增借款流量（Flow）。第 2 年虽然预算赤字从 $420B 缩小至 $160B，但政府总支出仍然超出税收收入 $160 billion，财政部仍需新借入 $160 billion 弥补当年缺口，因此第 2 年内国债总额依然增加了 $160 billion（只是增长速度比第 1 年放缓），故 A 正确。B（减少 $260B）把两年的赤字差额误当成偿还本金；C 混淆了赤字与盈余；D（$580B）算的是第 1 年与第 2 年两年的累计增量而非第 2 年当年的变化。"
    },
    {
      "term": "Fiscal burden and automatic stabilizers",
      "translation": "衰退期自动稳定器对预算差额与国债的传导",
      "skill": "3.A",
      "rule": "During a recession, automatic stabilizers reduce tax revenues and increase transfer payments automatically, moving the government budget toward deficit and increasing the national debt（经济衰退时，自动稳定器使税收自动下降、转移支付自动上升，推动预算向赤字转化并增加国债）。",
      "stem": "Assume an economy initially has a balanced government budget and then enters a severe recession. If policymakers enact no new discretionary fiscal legislation, how will automatic stabilizers affect tax revenues, government transfer payments, and the national debt?",
      "clue": "enact no new discretionary fiscal legislation",
      "coach": "审题抓手：初始预算平衡（T = G + TR），随后发生经济衰退且无新增相机抉择立法（完全依靠 Automatic stabilizers 自动运行）。顺着“国民收入下降、失业上升 → 所得税怎么变？失业救济转移支付怎么变？预算平衡往哪偏？国债怎么变？”逐步推导。",
      "options": [
        "Tax revenues increase, transfer payments decrease, and the national debt decreases.",
        "Tax revenues decrease, transfer payments decrease, and the national debt remains unchanged.",
        "Tax revenues remain constant, transfer payments increase, and the national debt decreases.",
        "Tax revenues increase, transfer payments increase, and the national debt remains unchanged.",
        "Tax revenues decrease, transfer payments increase, and the national debt increases."
      ],
      "correct": 4,
      "explanation": "经济陷入严重衰退时，家庭收入与企业利润下滑、失业人数攀升。在现行税法与福利制度（自动稳定器）下，所得税与销售税收入自动减少（Tax revenues decrease），而失业救济金与低保补贴等政府转移支付自动增加（Transfer payments increase）。由于初始为平衡预算（T = G + TR），如今 T ↓ 且 TR ↑ 必然导致 T < G + TR，产生周期性预算赤字（Cyclical budget deficit），政府需借债融资，从而使国家债务总额上升（National debt increases），故 E 正确。"
    }
  ],
  "macro:5.5": [
    {
      "term": "Loanable funds mechanism of crowding out",
      "translation": "可贷资金市场中政府借贷对私人投资的挤出机制",
      "skill": "3.A",
      "rule": "An increase in government spending financed by borrowing shifts the demand for loanable funds to the right, increasing the equilibrium real interest rate and decreasing gross private domestic investment（借债融资的政府支出增加使可贷资金需求右移，推高实际利率并减少私人国内总投资）。",
      "stem": "Suppose a national government increases spending on defense and public operations, financed entirely by borrowing in the bond market, while the central bank takes no monetary policy action. In the short run, how will the equilibrium real interest rate and gross private domestic investment most likely change?",
      "clue": "financed entirely by borrowing in the bond market",
      "coach": "审题抓手：抓住关键词 financed entirely by borrowing（完全发债借贷融资）且央行不干预。在可贷资金市场（Loanable Funds Market）中画出政府借贷增加引起的曲线移动，先确定均衡实际利率 r 的方向，再推导企业投资 I 的反应。",
      "options": [
        "Real Interest Rate: No change | Gross Private Domestic Investment: Decrease",
        "Real Interest Rate: Decrease | Gross Private Domestic Investment: Increase",
        "Real Interest Rate: Increase | Gross Private Domestic Investment: Decrease",
        "Real Interest Rate: Increase | Gross Private Domestic Investment: Increase",
        "Real Interest Rate: Decrease | Gross Private Domestic Investment: Decrease"
      ],
      "correct": 2,
      "explanation": "政府完全通过债券市场借贷来为新增支出融资，会扩大预算赤字并直接增加对可贷资金的需求（D_LF 向右移动；或等价表述为公共储蓄减少导致 S_LF 向左移动）。在央行不采取货币宽松对冲的情况下，可贷资金市场的均衡实际利率上升（Real interest rate increases）。更高的实际借贷成本使一部分原本可行的企业新建厂房与设备购置项目变得无利可图，从而挤出并减少私人国内总投资（Gross private domestic investment decreases），故 C 正确。"
    },
    {
      "term": "Long-run growth consequence of crowding out",
      "translation": "挤出效应对资本积累与长期经济增长的拖累",
      "skill": "3.B",
      "rule": "By raising real interest rates and reducing private investment in plant and equipment, persistent budget deficits slow physical capital accumulation and reduce the long-run rate of economic growth（持续预算赤字通过推高实际利率挤出企业厂房设备投资，放缓实物资本积累速度并降低长期潜在经济增长率）。",
      "stem": "When a government runs large, persistent budget deficits near full employment, crowding out occurs in the loanable funds market. What is the primary adverse long-run consequence of this crowding-out effect?",
      "clue": "primary adverse long-run consequence of this crowding-out effect",
      "coach": "审题抓手：注意时间维度是 long-run consequence（长期后果）。短期内挤出效应是“r ↑ → I ↓ → 削弱 AD 增幅”；顺着“企业厂房机器投资 I 持续减少”往下想一步：未来的实物资本存量（Physical capital stock）和潜在产出（LRAS）会受到什么影响？",
      "options": [
        "The velocity of money permanently collapses to zero.",
        "The natural rate of unemployment permanently falls to zero.",
        "The short-run Phillips curve permanently becomes vertical.",
        "A slower rate of physical capital accumulation reduces the growth rate of potential real GDP.",
        "Deflation accelerates because aggregate demand permanently shifts to the left."
      ],
      "correct": 3,
      "explanation": "持续巨额财政赤字通过借贷推高实际利率 r，挤出了私人企业在新建厂房、机器设备与技术改造上的固定资产投资（I ↓）。由于当期投资决定了未来新增的实物资本存量（ΔK），私人投资减少会导致长期实物资本积累速度放缓（Slower physical capital accumulation），劳动生产率提升变慢，进而拖累长期总供给曲线（LRAS）向右移动和生产可能性曲线（PPC）向外扩张的速度，降低潜在实际 GDP 的长期增长率，故 D 正确。A、B、C、E 均违背宏观经济学基本原理。"
    },
    {
      "term": "Interest sensitivity and partial crowding out",
      "translation": "投资利率敏感度对挤出效应强弱的影响",
      "skill": "1.D",
      "rule": "Crowding out is weakest when private investment demand is relatively insensitive (inelastic) to changes in the real interest rate, allowing fiscal stimulus to shift AD with minimal offset（当私人投资需求对实际利率变动越不敏感时，实际利率上升挤出的私人投资越少，挤出效应越弱）。",
      "stem": "Under which of the following conditions will a deficit-financed expansionary fiscal policy result in the LEAST crowding out of private investment spending in the short run?",
      "clue": "LEAST crowding out of private investment spending",
      "coach": "审题抓手：聚焦因果链条中“r ↑ → I ↓”这一环。政府借钱推高了实际利率 r，要让最终减少的私人投资 ΔI 尽可能小（LEAST crowding out），私人企业的投资需求对利率 r 的反应应该非常敏感（Elastic）还是很不敏感（Insensitive / Inelastic）？",
      "options": [
        "Private investment demand is relatively insensitive to changes in the real interest rate.",
        "Private investment demand is highly responsive to small changes in the real interest rate.",
        "The central bank simultaneously sells government bonds to raise interest rates further.",
        "The economy is already operating above full-employment output with tight credit markets.",
        "Households reduce their private saving rate sharply as government borrowing rises."
      ],
      "correct": 0,
      "explanation": "挤出效应的大小取决于两个环节：① 政府借贷使实际利率 r 上升多少；② 实际利率 r 上升后，私人投资 I 缩减多少。当私人投资需求对实际利率变动相对不敏感（Relatively insensitive / interest-inelastic）时，即使政府赤字借贷推高了实际利率 r，私人企业削减的投资支出（ΔI）也非常小，因此挤出效应最弱、扩张性财政政策对总需求 AD 的净刺激效果最强，故 A 正确。B（投资对利率高度敏感）、C（央行同步卖债进一步推高利率）、D（充分就业以上信贷紧俏）和 E（私人储蓄锐减进一步推高利率）都会显著放大而非减轻挤出效应。"
    }
  ],
  "macro:5.6": [
    {
      "term": "Real GDP per capita growth calculation",
      "translation": "人均实际 GDP 增长率精确计算",
      "skill": "2.C",
      "rule": "Real GDP per capita equals Real GDP divided by Population, and the economic growth rate equals [(New Real GDP per capita − Old Real GDP per capita) / Old Real GDP per capita] × 100%（人均实际 GDP 等于实际 GDP 除以人口，经济增长率等于新旧人均实际 GDP 的百分比变化率）。",
      "stem": "The table provides macroeconomic data for Country Z in Year 1 and Year 2. Based on the data, what was the growth rate of real GDP per capita in Country Z from Year 1 to Year 2?",
      "clue": "growth rate of real GDP per capita in Country Z",
      "table": {
        "columns": [
          "Year",
          "Real GDP",
          "Total Population"
        ],
        "rows": [
          [
            "Year 1",
            "$800 billion",
            "40 million"
          ],
          [
            "Year 2",
            "$924 billion",
            "42 million"
          ]
        ]
      },
      "coach": "审题抓手：看清题目问的是 real GDP per capita（人均实际 GDP）的增长率，而不是实际 GDP 总量的增长率！先用 Real GDP ÷ Population 分别算出第 1 年和第 2 年的人均实际 GDP（注意 billion ÷ million = thousand，$1,000），再用百分比变化公式求增速。",
      "options": [
        "5.0 percent",
        "10.0 percent",
        "15.5 percent",
        "12.4 percent",
        "20.5 percent"
      ],
      "correct": 1,
      "explanation": "第一步，分别计算两年的人均实际 GDP（Real GDP per capita = Real GDP / Population）：① 第 1 年：$800 billion / 40 million = $20,000；② 第 2 年：$924 billion / 42 million = $22,000（因为 42 × 22 = 924）。第二步，计算人均实际 GDP 增长率：[($22,000 − $20,000) / $20,000] × 100% = ($2,000 / $20,000) × 100% = 10.0%，故 B 正确。A（5.0%）误算成了人口增长率 [(42−40)/40]；C（15.5%）只算了总实际 GDP 增长率 [(924−800)/800] 而未剔除人口增长；E（20.5%）误将实际 GDP 增速与人口增速相加。"
    },
    {
      "term": "Capital goods allocation and PPC outward shift",
      "translation": "资本品配置、净投资与 PPC/LRAS 长期扩张",
      "skill": "3.B",
      "rule": "An economy operating on its PPC that allocates a larger share of resources to physical capital goods (with gross investment exceeding depreciation) experiences faster outward shifts of its PPC and rightward shifts of its LRAS（在 PPC 上将更高比例资源配置于生产实物资本品且总投资大于折旧的经济体，其未来 PPC 外移与 LRAS 右移更快）。",
      "stem": "Countries Alpha and Beta currently share identical production possibilities curves for consumer goods and capital goods, and both operate at full employment. If Country Alpha chooses a production point with significantly more capital goods and fewer consumer goods than Country Beta (with gross investment exceeding depreciation in both nations), which of the following will occur in the long run?",
      "clue": "significantly more capital goods and fewer consumer goods",
      "coach": "审题抓手：两国当前都在相同的 PPC 曲线上（均充分就业），区别在于当期产品结构——Alpha 生产了更多机器厂房等资本品（Capital goods），Beta 生产了更多消费品。思考更多的新增实物资本存量对未来 PPC 和垂直 LRAS 移动速度的影响。",
      "options": [
        "Country Beta's long-run aggregate supply curve will shift to the right faster than Country Alpha's.",
        "Country Alpha will immediately fall inside its current production possibilities curve due to cyclical unemployment.",
        "Both countries' production possibilities curves will remain permanently fixed because they are already at full employment.",
        "Country Alpha's long-run Phillips curve will shift sharply to the right.",
        "Country Alpha's production possibilities curve will shift outward and its long-run aggregate supply curve will shift rightward faster than Country Beta's."
      ],
      "correct": 4,
      "explanation": "资本品（Capital goods，如机器、设备、厂房）直接用于未来的生产过程。在两国总投资均超过资本折旧的前提下，Alpha 国在当前充分就业的 PPC 上配置了更高比例的资源用于生产资本品，意味着其净投资（Net investment = ΔK）更大、人均实物资本存量增长更快，劳动生产率提升更显著。因此长期来看，Alpha 国的生产可能性曲线（PPC）向外移动和长期总供给曲线（LRAS）向右移动的幅度都会快于偏重当期消费品的 Beta 国，故 E 正确。A 颠倒了两国增速；B 错误，两国均在 PPC 上充分就业；C 混淆了当前静态有效率与动态经济增长；D 无因果关联。"
    },
    {
      "term": "Aggregate production function and diminishing returns",
      "translation": "总量生产函数的沿线移动（资本深化）与整线上移（技术/人力资本）",
      "skill": "1.D",
      "rule": "On the per-worker aggregate production function, an increase in physical capital per worker causes an upward movement along the curve with diminishing returns, whereas technological progress or higher human capital shifts the entire curve upward（在人均总量生产函数上，人均实物资本增加表现为沿曲线移动且边际报酬递减，而技术进步或人力资本提升使整条曲线上移）。",
      "stem": "Consider an aggregate production function with real GDP per worker on the vertical axis and physical capital per worker on the horizontal axis. How does the effect of a widespread technological innovation differ from the effect of an increase in physical capital per worker alone?",
      "clue": "real GDP per worker on the vertical axis and physical capital per worker on the horizontal axis",
      "coach": "审题抓手：看清坐标轴——纵轴是人均实际产出（Y/L），横轴本身就是人均实物资本（K/L）！根据经济学画图基本铁律：横轴变量自身（K/L）增加引起【沿曲线移动（Movement along）】，而横轴以外的生产率因素（技术 A 或人力资本 H/L）提升引起【整条曲线移动（Shift）】。",
      "options": [
        "Technological innovation causes a downward shift of the curve, whereas physical capital per worker shifts the curve upward.",
        "Technological innovation causes a movement along the curve, whereas physical capital per worker shifts the entire curve upward.",
        "Technological innovation shifts the entire production function upward, whereas an increase in physical capital per worker causes an upward movement along the existing curve subject to diminishing returns.",
        "Both changes cause identical movements along the existing curve without shifting it.",
        "Neither change affects real GDP per worker in the long run because of money neutrality."
      ],
      "correct": 2,
      "explanation": "在该总量生产函数图中，横轴变量本身就是人均实物资本（Physical capital per worker, K/L），纵轴是人均实际产出（Y/L）。因此，单纯增加人均实物资本只是改变横轴自变量，表现为沿着现有生产函数曲线向右上方移动（Movement along the curve），且由于曲线凹向横轴，边际报酬递减（Diminishing returns）；而广泛的技术创新（Technological innovation）使得在任意给定的人均实物资本水平下都能产出更多产品，因此会将整条总量生产函数曲线向上平移（Upward shift of the entire curve），故 C 正确。"
    }
  ],
  "macro:5.7": [
    {
      "term": "Investment tax credit and capital formation",
      "translation": "投资税收抵免促进资本形成与潜在产出增长",
      "skill": "3.A",
      "rule": "An investment tax credit increases firms' demand for loanable funds and equilibrium private investment in plant and equipment, accelerating physical capital accumulation and shifting LRAS to the right（投资税收抵免提高企业投资积极性与均衡设备投资量，加速实物资本积累并推动 LRAS 右移）。",
      "stem": "Suppose the government enacts a permanent investment tax credit for domestic businesses that purchase new manufacturing machinery and robotics. Which of the following chains of events best describes how this policy promotes long-run economic growth?",
      "clue": "permanent investment tax credit for domestic businesses",
      "coach": "审题抓手：聚焦 investment tax credit（企业购置机器设备的投资税收抵免）。顺着企业投资决策推导：购置新设备可抵税 → 企业投资意愿和可贷资金需求怎么变？均衡投资支出 I 和实物资本存量 K 怎么变？最终长期总供给曲线 LRAS 往哪移？",
      "options": [
        "Household consumption of nondurable goods increases, shifting aggregate demand right while leaving long-run aggregate supply unchanged.",
        "Firms reduce borrowing in the loanable funds market, decreasing the capital stock and shifting the production possibilities curve inward.",
        "The central bank automatically doubles the money supply, lowering the natural rate of unemployment permanently.",
        "Business investment in physical capital increases, expanding capital per worker and labor productivity and shifting the long-run aggregate supply curve to the right.",
        "Government transfer payments increase, raising cyclical employment without affecting labor productivity."
      ],
      "correct": 3,
      "explanation": "企业投资税收抵免（Investment tax credit）直接降低了企业购置新制造设备与工业机器人的税后净成本，提高了投资项目的税后回报率，使企业在可贷资金市场上的投资借贷需求增加（D_LF 右移），均衡私人实物资本投资支出（I）上升。随着新机器设备不断投产，人均实物资本存量（K/L）与劳动生产率（Labor productivity）持续提高，从而在长期推动长期总供给曲线（LRAS）向右移动、生产可能性曲线（PPC）向外扩张，故 D 正确。A、E 混淆了资本投资激励与消费/转移支付；B 方向完全颠倒；C 与央行货币供给无关且违背货币中性。"
    },
    {
      "term": "Comparing growth-promoting vs demand-only policies",
      "translation": "甄别促长期增长政策与短期纯需求政策",
      "skill": "1.C",
      "rule": "Public spending on education, job training, infrastructure, and R&D directly increases human capital, public physical capital, and technology, contributing most strongly to long-run economic growth（对教育培训、公共基础设施和研发的投入直接扩充人力资本、公共实物资本与技术，最有效地促进长期经济增长）。",
      "stem": "Increased government funding or tax incentives directed toward which of the following will contribute MOST directly to long-run growth in real gross domestic product per capita?",
      "clue": "contribute MOST directly to long-run growth in real gross domestic product per capita",
      "coach": "审题抓手：启用“K-H-A（实物资本-人力资本-技术）”过滤器！逐项检查哪一项支出能沉淀为长期生产能力并提升人均劳动生产率（Y/L），注意排除转移支付、国债利息、进口资本品关税和非耐用消费补贴。",
      "options": [
        "Public infrastructure, workforce vocational training, and corporate research and development",
        "Unconditional pension transfer payments and interest payments on the national debt",
        "Protective tariffs on imported industrial machinery and semiconductors",
        "Household consumption of imported luxury goods and entertainment services",
        "Higher marginal tax rates on interest income earned from household savings accounts"
      ],
      "correct": 0,
      "explanation": "人均实际 GDP 的长期持续增长取决于劳动生产率的提高，而劳动生产率由实物资本、人力资本和技术进步共同驱动。公共基础设施（Public infrastructure）扩充公共实物资本，劳动力职业培训（Vocational training）提升人力资本，企业研发支持（R&D）加速技术创新，三者均直接推动总量生产函数上移与 LRAS 右移，故 A 正确。B 中的养老金转移支付和国债利息不创造新增生产能力；C 对进口工业机械与芯片加征关税会抬高国内企业资本投资成本，反而抑制增长；D 属于当期消费与进口，不增加本国生产要素；E 对储蓄利息加税会减少储蓄供给（S_LF 左移）、推高实际利率并抑制资本投资。"
    },
    {
      "term": "Saving incentives in loanable funds and long-run growth",
      "translation": "储蓄税收优惠在可贷资金市场与长期增长中的传导",
      "skill": "3.B",
      "rule": "Reducing taxes on savings interest increases household saving, shifting S_LF right, lowering the real interest rate, increasing private investment in physical capital, and expanding potential real GDP（降低储蓄利息税可激励家庭储蓄使 S_LF 右移、实际利率下降，进而刺激私人实物资本投资并扩大潜在实际 GDP）。",
      "stem": "Assume a government eliminates income taxes on the interest households earn from savings accounts. How will this policy affect the loanable funds market in the short run and potential real gross domestic product in the long run?",
      "clue": "eliminates income taxes on the interest households earn from savings accounts",
      "coach": "审题抓手：家庭储蓄利息免税提高了储蓄的税后回报率。按标准四步链推导：① 可贷资金供给 S_LF 往哪移？② 均衡实际利率 r 怎么变？③ 私人企业资本投资 I 怎么变？④ 长期潜在实际 GDP（LRAS）怎么变？",
      "options": [
        "The supply of loanable funds decreases, the real interest rate rises, and potential real GDP decreases.",
        "The demand for loanable funds decreases, the real interest rate falls, and potential real GDP decreases.",
        "The supply of loanable funds increases, the real interest rate falls, and potential real GDP increases.",
        "The supply of loanable funds increases, the real interest rate rises, and potential real GDP remains unchanged.",
        "Neither the loanable funds market nor potential real GDP is affected because tax policy only shifts aggregate demand."
      ],
      "correct": 2,
      "explanation": "取消家庭储蓄账户利息所得税提高了储蓄的实际税后收益率，激励家庭增加储蓄，从而使可贷资金市场上的资金供给增加（Supply of loanable funds, S_LF 向右移动），导致短期均衡实际利率下降（Real interest rate falls）。更低的实际借贷利率刺激私营企业增加对新厂房与机器设备的投资（I ↑），加速实物资本形成（Capital formation），在长期推动长期总供给曲线（LRAS）向右移动，使潜在实际 GDP 增加（Potential real GDP increases），故 C 正确。"
    }
  ],
  "macro:6.1": [
    {
      "term": "Current vs. financial account classification",
      "translation": "经常账户与金融账户归类",
      "skill": "1.B",
      "rule": "Cross-border asset purchases enter the financial account, while dividends, interest, and goods trade enter the current account（跨国资产买卖入金融账户，股息利息与商品贸易入经常账户）。",
      "stem": "A Japanese pension fund purchases $50 million of newly issued United States Treasury bonds. How is this initial transaction recorded in the United States balance of payments?",
      "clue": "newly issued United States Treasury bonds",
      "coach": "审题抓手：抓住交易标的 newly issued United States Treasury bonds（新发行的美国国债）。先判断买债券属于商品服务贸易还是金融资产所有权交易，再判断资金是流入美国（Credit/+）还是流出美国（Debit/−）。",
      "options": [
        "A $50 million credit (inflow) in the United States capital and financial account",
        "A $50 million debit (outflow) in the United States capital and financial account",
        "A $50 million credit (export) in the United States current account",
        "A $50 million debit (import) in the United States current account",
        "No entry in either account until the bonds mature"
      ],
      "correct": 0,
      "explanation": "日本养老基金购买美国国债属于外国人购买美国金融资产（Financial asset），资金流入美国，因此在美国的资本与金融账户（Capital and Financial Account, CFA）中记为 $50 million 贷方流入（Credit / Inflow），故 A 正确。B 弄反了资金流向（从日本角度才是流出）；C、D 误将债券本金买卖归入经常账户（注意：只有未来美国向日本支付的国债利息才记入经常账户 CA）。"
    },
    {
      "term": "Calculating CA and CFA balances",
      "translation": "国际收支账户余额计算",
      "skill": "2.C",
      "rule": "CA = (Exports − Imports) + Net Foreign Income + Net Transfers, and CFA = −CA（按分项算出 CA 后，由 CA + CFA = 0 求 CFA）。",
      "stem": "The table below shows international transaction data (in billions of dollars) for Country X in a given year with no central bank reserve intervention. What are Country X's current account balance and capital and financial account balance?",
      "clue": "current account balance and capital and financial account balance",
      "table": {
        "columns": [
          "Transaction Category",
          "Amount ($ Billions)"
        ],
        "rows": [
          [
            "Exports of goods and services",
            "180"
          ],
          [
            "Imports of goods and services",
            "230"
          ],
          [
            "Net factor income from abroad",
            "+20"
          ],
          [
            "Net unilateral transfers",
            "-10"
          ]
        ]
      },
      "coach": "审题抓手：先用 CA = (Exports − Imports) + Net Factor Income + Net Transfers 算出经常账户余额（注意正负号！），再利用无官方储备干预下的恒等式 CA + CFA = 0 确定金融账户（CFA）的符号与金额。",
      "options": [
        "Current account: -$50 billion; Capital and financial account: +$50 billion",
        "Current account: -$40 billion; Capital and financial account: +$40 billion",
        "Current account: -$40 billion; Capital and financial account: -$40 billion",
        "Current account: -$60 billion; Capital and financial account: +$60 billion",
        "Current account: +$40 billion; Capital and financial account: -$40 billion"
      ],
      "correct": 1,
      "explanation": "第一步计算经常账户余额：贸易差额 NX = 180 − 230 = −$50B；加上净海外要素收入 +$20B 和净单方面转移支付 −$10B，得 CA = −50 + 20 − 10 = −$40 billion（逆差 400 亿美元）。第二步由国际收支恒等式 CA + CFA = 0 可知，资本与金融账户余额 CFA = −(−40) = +$40 billion（顺差 400 亿美元），故 B 正确。A 仅计算了贸易差额而漏掉了净要素收入与净转移；C 违反了 CA + CFA = 0 的符号互补关系。"
    },
    {
      "term": "Investment income vs. principal flow",
      "translation": "跨国股息与转移支付辨析",
      "skill": "2.A",
      "rule": "Dividends earned from foreign equities and worker remittances are both recorded in the current account（跨国股息分红与劳工侨汇均记入经常账户）。",
      "stem": "Suppose Canadian residents receive $4 billion in annual dividend payments from shares they already own in European corporations. How does this dividend receipt affect Canada's balance of payments?",
      "clue": "annual dividend payments",
      "coach": "审题抓手：注意题干说的是 already own（早已持有股票）之后每年收到的 annual dividend payments（年度股息分红），而不是新买股票本金！想一想资本要素的使用报酬在 BOP 中归入哪个账户。",
      "options": [
        "It decreases Canada's current account balance by $4 billion",
        "It increases Canada's capital and financial account balance by $4 billion",
        "It decreases Canada's capital and financial account balance by $4 billion",
        "It increases Canada's current account balance by $4 billion",
        "It leaves both accounts unchanged because the shares were bought in a prior year"
      ],
      "correct": 3,
      "explanation": "跨国持有的股票所派发的股息（Dividends）以及债券利息属于海外要素收入（Factor income / Investment income），在国际收支中计入经常账户（Current Account, CA）而非金融账户；由于资金从欧洲流入加拿大居民手中，加拿大的经常账户余额增加 $4 billion，故 D 正确。B、C 混淆了购买股票本金（入 CFA）与收取股息回报（入 CA）。"
    }
  ],
  "macro:6.2": [
    {
      "term": "Appreciation and reciprocal rate",
      "translation": "升贬值判定与倒数汇率",
      "skill": "2.C",
      "rule": "When 1 unit of Currency A buys fewer units of Currency B, A depreciates and B appreciates; the reverse quote is 1/e（1 单位 A 能换的 B 减少时 A 贬值、B 升值，反向报价取倒数）。",
      "stem": "Suppose the exchange rate between the Singapore dollar (SGD) and the Japanese yen (JPY) changes from 1 SGD = 100 JPY to 1 SGD = 80 JPY. Which of the following correctly describes the currency movement and the new SGD price of 1 JPY?",
      "clue": "changes from 1 SGD = 100 JPY to 1 SGD = 80 JPY",
      "coach": "审题抓手：先看等号左边固定的 1 SGD：原来能换 100 日元，现在只能换 80 日元，说明新加坡元（SGD）的购买力上升了还是下降了？再用 1 ÷ 80 计算 1 日元等于多少新加坡元。",
      "options": [
        "The JPY appreciated against the SGD, and 1 JPY now equals 0.0125 SGD",
        "The JPY depreciated against the SGD, and 1 JPY now equals 0.0125 SGD",
        "The SGD appreciated against the JPY, and 1 JPY now equals 0.0100 SGD",
        "The SGD depreciated against the JPY, and 1 JPY now equals 0.80 SGD",
        "Both currencies depreciated, and 1 JPY now equals 1.25 SGD"
      ],
      "correct": 0,
      "explanation": "1 新加坡元从能换 100 日元减少到只能换 80 日元，说明新加坡元贬值（SGD depreciated），而日元相对新加坡元升值（JPY appreciated）；求 1 日元的新加坡元价格取倒数：1 JPY = 1 ÷ 80 SGD = 0.0125 SGD（原来为 1 ÷ 100 = 0.0100 SGD，日元单价确实上升了），故 A 正确。B、C 把升贬值方向判反；D 算错了倒数小数位。"
    },
    {
      "term": "Cross-border product price calculation",
      "translation": "汇率变动对跨国商品价格的影响",
      "skill": "3.C",
      "rule": "Multiply the foreign-currency price by domestic currency per foreign unit to find the domestic cost（用外币标价乘以每单位外币折合的本币数即可得本币成本）。",
      "stem": "A German machine tool has a constant domestic price of 40,000 euros. If the exchange rate changes from $1.10 per euro to $1.25 per euro, how does the dollar price of the German machine tool for a United States buyer change?",
      "clue": "from $1.10 per euro to $1.25 per euro",
      "coach": "审题抓手：利用单位消元法（€ × $/€ = $），分别计算汇率变动前（$1.10/€）和变动后（$1.25/€）买下这台 €40,000 德国机床所需的美元金额，再求差值。",
      "options": [
        "It decreases by $6,000, from $50,000 to $44,000",
        "It decreases by $4,840, from $36,364 to $32,000",
        "It increases by $6,000, from $44,000 to $50,000",
        "It increases by $15,000, from $40,000 to $55,000",
        "It remains $40,000 because the euro price in Germany did not change"
      ],
      "correct": 2,
      "explanation": "汇率从 $1.10/€ 变为 $1.25/€ 代表欧元升值、美元贬值。变动前美国买家需支付：40,000 € × ($1.10 / €) = $44,000；变动后需支付：40,000 € × ($1.25 / €) = $50,000。因此对美国买家的美元价格上涨了 $50,000 − $44,000 = $6,000，故 C 正确。A 把涨跌方向弄反；B 错误地用了除法而非乘法。"
    },
    {
      "term": "Tourists and bilateral purchasing power",
      "translation": "汇率与跨国购买力效应",
      "skill": "2.A",
      "rule": "Domestic currency appreciation makes foreign travel and imports cheaper while making domestic tourism costlier for foreigners（本币升值利好本国人出境游与进口，抑制外国人入境游与本国出口）。",
      "stem": "If the Mexican peso depreciates significantly against the Canadian dollar while hotel and meal prices in local currencies stay constant, who directly benefits from the exchange-rate change?",
      "clue": "Mexican peso depreciates significantly against the Canadian dollar",
      "coach": "审题抓手：墨西哥比索对加元贬值，等价于加元对比索升值（1 加元能换更多比索）。站在加拿大赴墨游客、墨西哥赴加游客以及两国出口商的角度，看谁手里的货币变得更“经花”或产品在海外变得更便宜。",
      "options": [
        "Mexican students paying tuition denominated in Canadian dollars",
        "Canadian firms trying to export lumber to Mexican buyers",
        "Mexican consumers importing Canadian maple syrup",
        "Canadian tourists vacationing at resorts in Mexico",
        "Canadian holders of peso-denominated bank deposits"
      ],
      "correct": 3,
      "explanation": "比索对加元贬值意味着加元对比索升值：加拿大游客用相同的加元能兑换比以前更多的墨西哥比索，在当地比索标价不变的情况下，赴墨西哥度假的实际加元支出大幅下降，故 D 正确。A、C 中墨西哥居民兑换加元变得更昂贵；B 中加拿大出口木材折算成比索变贵，不利于向墨西哥出口；E 中比索存款折算回加元的价值缩水。"
    }
  ],
  "macro:6.3": [
    {
      "term": "Reading a FOREX demand shift",
      "translation": "外汇市场需求移动判读",
      "skill": "3.A",
      "rule": "A rightward shift of euro demand raises the dollar price per euro, appreciating the euro and depreciating the dollar（欧元需求右移推高 $/€，欧元升值且美元贬值）。",
      "stem": "Refer to the foreign exchange market graph for the euro below. Which of the following events could have caused the shift from D1 to D2, and how did the value of the United States dollar change?",
      "clue": "shift from D1 to D2",
      "figure": "forex-euro-shift",
      "coach": "审题抓手：观察图形：横轴是欧元（Quantity of Euros），纵轴是 $/€，D₁ 右移到 D₂ 使均衡汇率从 $1.10/€ 升至 $1.25/€。先想『谁会增加对欧元的需求 D€』，再注意题干最后一问问的是【美元（U.S. dollar）】升值还是贬值！",
      "options": [
        "European tourists increased travel to the United States; the dollar appreciated",
        "United States consumers increased purchases of European luxury cars; the dollar depreciated",
        "United States consumers increased purchases of European luxury cars; the dollar appreciated",
        "The European Central Bank lowered Eurozone interest rates below U.S. rates; the dollar depreciated",
        "European investors increased purchases of U.S. Treasury bonds; the dollar depreciated"
      ],
      "correct": 1,
      "explanation": "在欧元外汇市场上，对欧元的需求（D€）来自需要欧元购买欧洲商品或资产的外国人。美国消费者扩大购买欧洲汽车时，必须在外汇市场需求更多欧元，推动 D₁ 右移至 D₂；均衡汇率从 $1.10/€ 涨至 $1.25/€，代表买 1 欧元需要花更多美元——即欧元升值（Euro appreciated），而美元贬值（U.S. dollar depreciated），故 B 正确。C 把美元升贬方向答反；A、E 均会增加欧元供给 S€（或美元需求 D$），使欧元贬值、美元升值。"
    },
    {
      "term": "Correct FOREX axis and curve setup",
      "translation": "外汇市场坐标轴与斜率规范",
      "skill": "1.A",
      "rule": "A FOREX graph for Currency X has Foreign Currency per X on the vertical axis, downward D, and upward S（X 币外汇图纵轴为外币/X，需求向右下倾斜，供给向右上倾斜）。",
      "stem": "When drawing a correctly labeled graph of the foreign exchange market for the British pound (£) relative to the United States dollar ($), how should the vertical axis and the supply curve of pounds be represented?",
      "clue": "vertical axis and the supply curve of pounds",
      "coach": "审题抓手：严格对照 AP 宏观 FRQ 作图评分标准：既然画的是英镑（British pound）市场（横轴为 Quantity of Pounds），纵轴分母该放谁？另外，外汇市场的供给曲线是倾斜的还是垂直的？",
      "options": [
        "Vertical axis: Pounds per dollar (£/$); Supply curve: vertical",
        "Vertical axis: Nominal interest rate; Supply curve: vertical",
        "Vertical axis: Dollars per pound ($/£); Supply curve: vertical",
        "Vertical axis: Dollars per pound ($/£); Supply curve: upward sloping",
        "Vertical axis: Pounds per dollar (£/$); Supply curve: upward sloping"
      ],
      "correct": 3,
      "explanation": "画英镑（£）外汇市场时，横轴为英镑数量（Quantity of Pounds），纵轴必须标出每 1 英镑对应的外币价格，即 Dollars per pound ($/£)；同时外汇市场上的英镑供给来自英国居民换汇购买外国商品和资产，随英镑汇率升高而增加，因此供给曲线向右上方倾斜（Upward sloping），故 D 正确。A、C 误套用了国内货币市场的垂直供给线；E 把纵轴汇率写成了美元的价格（£/$）。"
    },
    {
      "term": "Paired mirror-image shifts across two currency graphs",
      "translation": "双边外汇市场镜像移动",
      "skill": "3.B",
      "rule": "Domestic residents buying foreign goods shifts domestic currency supply right and foreign currency demand right（本国人买外国货使本币供给 S 右移、外币需求 D 右移）。",
      "stem": "Suppose Brazilian firms sharply increase imports of telecommunications equipment from South Korea. How is this transaction represented in the foreign exchange market for the Brazilian real and the market for the South Korean won?",
      "clue": "market for the Brazilian real and the market for the South Korean won",
      "coach": "审题抓手：套用『谁掏什么钱换什么钱』口诀：巴西企业掏出巴西雷亚尔（Real）去购买韩元（Won）以支付韩国设备货款——这在雷亚尔市场上是供给还是需求？在韩元市场上又是供给还是需求？",
      "options": [
        "Demand for the real shifts left, and supply of the won shifts right",
        "Supply of the real shifts left, and demand for the won shifts left",
        "Demand for the real shifts right, and supply of the won shifts right",
        "Supply of the real shifts right, and supply of the won shifts right",
        "Supply of the real shifts right, and demand for the won shifts right"
      ],
      "correct": 4,
      "explanation": "巴西进口商为了支付韩国设备，必须在外汇市场上卖出（提供）巴西雷亚尔并买入（需求）韩元。因此在巴西雷亚尔市场上表现为雷亚尔供给增加（Supply of the real shifts right，导致雷亚尔贬值）；在韩元市场上表现为外国人对韩元的需求增加（Demand for the won shifts right，导致韩元升值），故 E 正确。"
    }
  ],
  "macro:6.4": [
    {
      "term": "Relative inflation and exchange rates",
      "translation": "相对通货膨胀对外汇市场的影响",
      "skill": "3.A",
      "rule": "Higher domestic inflation relative to trading partners reduces export demand and raises import spending, depreciating the domestic currency（本国通胀高于贸易伙伴会削弱出口并刺激进口，使本币贬值）。",
      "stem": "Assume Mexico and the United States are major trading partners with flexible exchange rates. If Mexico experiences an annual inflation rate of 9% while the United States inflation rate remains at 2%, what will happen in the foreign exchange market for the Mexican peso?",
      "clue": "Mexico experiences an annual inflation rate of 9%",
      "coach": "审题抓手：墨西哥通胀率（9%）远高于美国（2%），意味着墨西哥商品相对美国商品变得更贵。分别站着美国消费者（决定比索需求 D）和墨西哥消费者（决定比索供给 S）的立场上，判断比索的供求与汇率方向。",
      "options": [
        "Demand for the peso will increase, and the peso will appreciate",
        "Supply of the peso will decrease, and the peso will appreciate",
        "Demand for the peso will decrease, supply of the peso will increase, and the peso will depreciate",
        "Both demand for and supply of the peso will increase, leaving the exchange rate unchanged",
        "The peso will appreciate because Mexican nominal GDP rises faster"
      ],
      "correct": 2,
      "explanation": "墨西哥物价涨幅远快于美国，使墨西哥商品对美国买家而言相对昂贵，美国人减少购买墨西哥出口品，对比索的需求减少（Demand for the peso decreases / D 左移）；同时美国商品对墨西哥居民相对便宜，墨西哥人扩大从美国进口并拿出更多比索换美元，使比索供给增加（Supply of the peso increases / S 右移）。两条曲线共同压低比索汇率，导致墨西哥比索对美元贬值（Peso depreciates），故 C 正确。"
    },
    {
      "term": "Import tariffs and currency appreciation",
      "translation": "进口关税对本币汇率的影响",
      "skill": "2.A",
      "rule": "Imposing import tariffs reduces domestic purchases of foreign goods, decreasing domestic currency supply and appreciating the domestic currency（加征进口关税减少本国居民换汇进口，本币供给左移并升值）。",
      "stem": "Suppose the government of Country A imposes a substantial new tariff on imported electronics from Country B, assuming no retaliation. Ceteris paribus, how will this tariff affect the supply of Country A's currency and its international value?",
      "clue": "substantial new tariff on imported electronics",
      "coach": "审题抓手：A 国对 B 国电子产品加征高额进口关税后，A 国居民买 B 国货变贵了，进口量会上升还是下降？A 国居民拿到外汇市场抛售以换取 B 国货币的【A 国货币供给】会怎么移动？",
      "options": [
        "Supply of Country A's currency decreases, and Country A's currency appreciates",
        "Supply of Country A's currency increases, and Country A's currency depreciates",
        "Supply of Country A's currency decreases, and Country A's currency depreciates",
        "Supply of Country A's currency increases, and Country A's currency appreciates",
        "Supply of Country A's currency is unaffected because tariffs only affect domestic tax revenue"
      ],
      "correct": 0,
      "explanation": "A 国对进口电子产品加征关税提高了进口品在国内的含税价格，A 国消费者减少购买 B 国产品，因此不再需要拿那么多 A 国货币去外汇市场兑换 B 国货币，导致外汇市场上 A 国货币的供给减少（Supply of Country A's currency shifts left / decreases），在需求不变的情况下推高 A 国货币的均衡汇率，使 A 国货币升值（Appreciates），故 A 正确。"
    },
    {
      "term": "Trading partner recession through income channel",
      "translation": "贸易伙伴衰退的跨国汇率传导",
      "skill": "3.B",
      "rule": "A recession in a trading partner lowers its income and imports, reducing demand for the home country's currency and depreciating it（贸易伙伴衰退减少其对本国出口品的购买，使本币需求左移并贬值）。",
      "stem": "Canada exports a large share of its manufactured goods to the United States. Solely through the international trade (income) channel, how would a severe recession in the United States affect the Canadian dollar in the foreign exchange market?",
      "clue": "Solely through the international trade (income) channel",
      "coach": "审题抓手：紧扣限定语 Solely through the international trade (income) channel（仅通过国际贸易收入渠道）：美国陷入衰退意味着美国居民与企业收入下降，他们对加拿大出口商品的购买会增加还是减少？这会移动加元的哪条曲线？",
      "options": [
        "Demand for the Canadian dollar would increase, causing it to appreciate",
        "Demand for the Canadian dollar would decrease, causing it to depreciate",
        "Supply of the Canadian dollar would decrease, causing it to appreciate",
        "Demand for the Canadian dollar would decrease, causing it to appreciate",
        "Neither curve would shift unless the Bank of Canada changed interest rates"
      ],
      "correct": 1,
      "explanation": "美国陷入经济衰退使美国国民收入下降，美国消费者和企业减少从加拿大进口制造业产品，从而在外汇市场上减少对加元的需求（Demand for the Canadian dollar shifts left / decreases），导致加元均衡汇率下降、加元对美元贬值（Canadian dollar depreciates），故 B 正确。"
    }
  ],
  "macro:6.5": [
    {
      "term": "Macroeconomic impact of currency appreciation",
      "translation": "本币升值对净出口与总需求的传导",
      "skill": "3.B",
      "rule": "Domestic currency appreciation reduces exports, increases imports, lowers net exports, and shifts AD left（本币升值令出口减、进口增、净出口降、总需求左移）。",
      "stem": "Assume Japan's economy is initially in long-run full-employment equilibrium with a zero current account balance. If the Japanese yen appreciates sharply against the currencies of its trading partners, what will happen in Japan in the short run?",
      "clue": "Japanese yen appreciates sharply",
      "coach": "审题抓手：日元大幅升值（Yen appreciates）意味着外国人买日本货变贵、日本人买外国货变便宜。顺着『X 与 M → NX（及经常账户 CA）→ AD → 实际 GDP 与失业率』一步步核对五个选项。",
      "options": [
        "Net exports will increase, aggregate demand will shift right, and unemployment will fall",
        "Net exports will decrease, aggregate demand will shift left, and cyclical unemployment will rise",
        "Net exports will decrease, short-run aggregate supply will shift left, and the price level will rise",
        "Japan's current account will move into surplus, and real GDP will increase",
        "Aggregate demand will remain unchanged because lower exports are offset by higher imports"
      ],
      "correct": 1,
      "explanation": "日元大幅升值使日本商品对外国买家更昂贵（出口 X 减少）、外国商品对日本居民更便宜（进口 M 增加），导致日本净出口减少（NX = X − M 下降，经常账户由平衡转为逆差）。由于 NX 是总需求的一部分，AD 曲线向左移动，短期内使日本实际 GDP 低于潜在产出，物价水平下降，周期性失业率上升（Cyclical unemployment rises），故 B 正确。E 的常见错误在于忘记 NX = X − M 中进口前是减号，X↓ 与 M↑ 会双重压低 NX 而非抵消。"
    },
    {
      "term": "Depreciation and Phillips curve movement",
      "translation": "本币贬值与短期菲利普斯曲线联动",
      "skill": "3.B",
      "rule": "Currency depreciation raises NX and shifts AD right, causing an upward-leftward movement along the SRPC（本币贬值提升净出口使 AD 右移，在 SRPC 上向左上方沿线点动）。",
      "stem": "If the British pound depreciates in the foreign exchange market, how will the resulting change in the United Kingdom's net exports affect its short-run aggregate demand and its position on the short-run Phillips curve (holding inflationary expectations constant)?",
      "clue": "position on the short-run Phillips curve",
      "coach": "审题抓手：分两步走：① 英镑贬值使英国净出口（NX）上升还是下降？从而令英国总需求（AD）向哪移？② 在通胀预期不变时，AD 的移动在短期菲利普斯曲线（SRPC）上是『整条线移动』还是『沿线点动（通胀与失业怎样变）』？",
      "options": [
        "Aggregate demand increases, causing a movement up and to the left along the short-run Phillips curve",
        "Aggregate demand increases, shifting the entire short-run Phillips curve rightward",
        "Aggregate demand decreases, causing a movement down and to the right along the short-run Phillips curve",
        "Aggregate demand decreases, shifting the long-run Phillips curve leftward",
        "Aggregate demand is unaffected, and the economy stays at the same point on the short-run Phillips curve"
      ],
      "correct": 0,
      "explanation": "英镑贬值使英国商品在国际市场上相对便宜、进口品对英国居民变贵，净出口增加（NX ↑），推动总需求向右移动（Aggregate demand increases）。在 AD-AS 图上短期均衡物价水平上升（通胀率 π ↑）、实际产出增加、失业率下降（u ↓）；对应到短期菲利普斯曲线（SRPC）上，AD 变动表现为沿着现有 SRPC 向左上方移动（更高通胀、更低失业），故 A 正确。"
    },
    {
      "term": "Currency value and current account balance",
      "translation": "汇率贬值消除贸易逆差机制",
      "skill": "2.A",
      "rule": "Depreciation makes domestic goods cheaper abroad and foreign goods costlier at home, increasing net exports and moving the current account toward surplus（本币贬值刺激出口抑制进口，改善经常账户余额）。",
      "stem": "Country Z operates under a floating exchange rate and currently has a trade deficit. Why does a depreciation of Country Z's currency tend to reduce its trade deficit in the short run?",
      "clue": "depreciation of Country Z's currency",
      "coach": "审题抓手：贸易逆差（Trade deficit）指 X < M。分析 Z 国货币贬值（Depreciation）如何分别改变外国买家眼里 Z 国出口品的相对价格，以及 Z 国买家眼里外国进口品的相对价格。",
      "options": [
        "It raises the foreign-currency price of Country Z's exports and lowers the domestic price of imports",
        "It directly increases government tax revenues and eliminates the fiscal budget deficit",
        "It lowers the foreign-currency price of Country Z's exports and raises the domestic-currency price of imports",
        "It forces foreign central banks to forgive Country Z's external public debt",
        "It shifts Country Z's long-run aggregate supply curve to the left"
      ],
      "correct": 2,
      "explanation": "Z 国货币贬值意味着外国人只需花更少的外币就能买到 Z 国产品（Z 国出口品外币折算价下降 → 出口量 X 增加），同时 Z 国居民需要花更多的本币才能买到外国产品（进口品本币折算价上升 → 进口量 M 减少）。X 增加且 M 减少使净出口（NX = X − M）上升，从而缩小贸易逆差，故 C 正确。"
    }
  ],
  "macro:6.6": [
    {
      "term": "Contractionary monetary policy in an open economy",
      "translation": "紧缩性货币政策的开放经济全链条",
      "skill": "3.B",
      "rule": "Raising domestic interest rates attracts financial capital inflows, appreciates the domestic currency, and reduces exports（央行加息推高利率→吸引资本流入→本币升值→出口减少）。",
      "stem": "Assume the Federal Reserve pursues a contractionary monetary policy by raising its administered interest rates while foreign central banks keep their policies unchanged. In the short run, how will this policy affect financial capital flows to the United States, the international value of the U.S. dollar, and U.S. net exports?",
      "clue": "contractionary monetary policy by raising its administered interest rates",
      "coach": "审题抓手：按五步总链条逐环推导：美联储提高管理利率（IOR）→ 美国短期名义与实际利率上升 → 外国投资者是把资金移入美国（Inflow）还是撤出美国（Outflow）？→ 美元因此升值还是贬值？→ 美元变动后美国净出口（Net exports）增加还是减少？",
      "options": [
        "Capital flow: Inflow; Dollar value: Appreciates; U.S. net exports: Increase",
        "Capital flow: Outflow; Dollar value: Depreciates; U.S. net exports: Increase",
        "Capital flow: Inflow; Dollar value: Appreciates; U.S. net exports: Decrease",
        "Capital flow: Inflow; Dollar value: Depreciates; U.S. net exports: Decrease",
        "Capital flow: Outflow; Dollar value: Appreciates; U.S. net exports: Decrease"
      ],
      "correct": 2,
      "explanation": "美联储提高管理利率（紧缩性货币政策）推高了美国国内的名义利率及短期实际利率。相对更高的美国债券收益率吸引全球资金购买美元金融资产，产生净金融资本流入（Capital inflow）；外国投资者求购美元使美元在外汇市场上升值（Dollar appreciates）；美元升值令美国出口品对外国人变贵、进口品对美国人变便宜，导致美国净出口下降（U.S. net exports decrease），故 C 正确。A 在最后一步误以为升值会增加净出口。"
    },
    {
      "term": "Fiscal deficit, capital inflows, and BOP accounts",
      "translation": "财政赤字、国际挤出与收支账户联动",
      "skill": "3.B",
      "rule": "Deficit-financed fiscal expansion raises real interest rates, shifting the CFA toward surplus and the CA toward deficit via appreciation（赤字财政推高实际利率，带来资本流入与 CFA 顺差、本币升值与 CA 逆差）。",
      "stem": "Country X initially has balanced current and financial accounts under a flexible exchange rate. If Country X's government enacts a large deficit-financed increase in spending without any monetary accommodation, how will Country X's real interest rate, capital and financial account (CFA), and current account (CA) change?",
      "clue": "large deficit-financed increase in spending",
      "coach": "审题抓手：政府靠发债借钱扩大赤字支出（Deficit-financed spending）首先在可贷资金市场上把实际利率 r 推高还是压低？确定 r 之后，看外资买债让 CFA 走向顺差（Surplus）还是逆差（Deficit），最后用本币升值或 CA + CFA = 0 锁定 CA 的方向！",
      "options": [
        "Real interest rate: Rises; CFA: Moves toward surplus; CA: Moves toward deficit",
        "Real interest rate: Rises; CFA: Moves toward deficit; CA: Moves toward surplus",
        "Real interest rate: Falls; CFA: Moves toward deficit; CA: Moves toward surplus",
        "Real interest rate: Rises; CFA: Moves toward surplus; CA: Moves toward surplus",
        "Real interest rate: Falls; CFA: Moves toward surplus; CA: Moves toward deficit"
      ],
      "correct": 0,
      "explanation": "政府通过借债为大规模赤字支出融资，增加了对可贷资金的需求（D_LF 右移），推高本国均衡实际利率（Real interest rate rises）。更高的实际利率吸引外国金融资本流入购买 X 国债券，使资本与金融账户走向顺差（CFA moves toward surplus）；外资求购 X 国货币使其升值，进而抑制出口、扩大进口，导致净出口减少，经常账户走向逆差（CA moves toward deficit，与 CFA 顺差保持 CA + CFA = 0），故 A 正确。"
    },
    {
      "term": "Real interest rate differential between two countries",
      "translation": "双边实际利差与跨国资本流向",
      "skill": "2.B",
      "rule": "Financial capital flows from the lower-real-rate country to the higher-real-rate country, depreciating the former and appreciating the latter（金融资本从低实际利率国流向高实际利率国，低息国货币贬值、高息国货币升值）。",
      "stem": "Assume there are no capital controls between Canada and the Eurozone. If the real interest rate in the Eurozone rises to 5% while the real interest rate in Canada remains at 2%, what happens to financial capital flows and the exchange value of the Canadian dollar against the euro?",
      "clue": "real interest rate in the Eurozone rises to 5%",
      "coach": "审题抓手：欧元区实际利率（5%）高于加拿大（2%），但题干最后问的是【加拿大及加元（Canadian dollar）】的表现！想清楚资金是从加拿大流向欧元区还是反过来，加元在外汇市场上的供给 S 会怎么变。",
      "options": [
        "Financial capital flows from the Eurozone to Canada, and the Canadian dollar appreciates",
        "Financial capital flows from Canada to the Eurozone, and the Canadian dollar appreciates",
        "Financial capital flows from the Eurozone to Canada, and the Canadian dollar depreciates",
        "Financial capital flows from Canada to the Eurozone, and the Canadian dollar depreciates",
        "No capital flows occur unless inflation rates in both regions also change"
      ],
      "correct": 3,
      "explanation": "由于欧元区提供的实际利率（5%）高于加拿大（2%），寻求更高实际回报的加拿大及全球投资者会将资金从加拿大转向购买欧元区金融资产（Financial capital flows from Canada to the Eurozone，即加拿大发生净资本流出）。加拿大投资者在外汇市场上抛售加元以兑换欧元，使加元供给增加（同时外国人对加元需求减少），导致加元对欧元贬值（Canadian dollar depreciates，欧元相对升值），故 D 正确。"
    }
  ]
};
