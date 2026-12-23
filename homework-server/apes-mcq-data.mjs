// Compiled Exam-Style 4-Option MCQs for environmental-science (ap-apes).
export const apesLessonExamples = {
  "environmental-science:1.1": [
    {
      "term": "Commensalism",
      "translation": "偏利共生",
      "skill": "1.A",
      "rule": "一方获益（+）、另一方无明显利弊（0）的长期共生关系 = Commensalism。",
      "stem": "In North American grasslands, cattle egrets frequently follow herds of grazing American bison. As the bison walk through tall grass, they flush insects out of the vegetation, which the egrets immediately catch and eat. The bison are neither helped nor harmed by the presence of the egrets. Which of the following best describes this species interaction?",
      "clue": "The bison are neither helped nor harmed by the presence of the egrets.",
      "coach": "判断共生类型三步法：① 是否为不同物种间的长期紧密关联？② 分别标注白鹭（egrets）和野牛（bison）的收益符号（+/0/-）；③ 对照 (+/+) mutualism、(+/0) commensalism、(+/-) parasitism 进行锁定。",
      "options": [
        "Mutualism, because both the bison and the egrets increase their caloric intake.",
        "Commensalism, because the egrets gain food while the bison experience no significant benefit or harm.",
        "Parasitism, because the egrets depend on the bison without providing a return benefit.",
        "Resource partitioning, because the bison consume grass while the egrets consume insects."
      ],
      "correct": 1,
      "explanation": "【答案：B】题干明确指出野牛惊起草中昆虫使白鹭获得食物（+），而野牛本身“既未获益也未受损（0）”，完全符合偏利共生（commensalism, +/0）的 CED 定义。\n• 排错 A：互利共生要求双方获益，但野牛并未因白鹭增加热量摄入。\n• 排错 C：寄生（+/-）要求寄生者对寄主造成伤害，而野牛未受损害。\n• 排错 D：资源分配指原本争夺同一有限资源的竞争者通过分化方式减少竞争，但野牛（食草）与白鹭（食虫）原本就不是竞争同一资源的物种。"
    },
    {
      "term": "Temporal Resource Partitioning",
      "translation": "时间维度资源分配",
      "skill": "1.B",
      "rule": "同一栖息地、同一有限猎物，但错开活动时段（昼/夜） = 时间资源分配，降低种间竞争。",
      "stem": "Red-tailed hawks and great horned owls inhabit the same temperate woodland edge and prey heavily on the same population of meadow voles. However, red-tailed hawks hunt almost exclusively during daylight hours, whereas great horned owls hunt at night. Which of the following best explains the ecological significance of this behavioral difference?",
      "clue": "red-tailed hawks hunt almost exclusively during daylight hours, whereas great horned owls hunt at night",
      "coach": "两类猛禽共享同一有限猎物（meadow voles），但利用时间错开（daylight vs. night）。思考这一机制如何影响二者之间的种间竞争（interspecific competition）与共存能力。",
      "options": [
        "It represents mutualism that doubles the reproductive rate of the meadow vole population.",
        "It demonstrates competitive exclusion in which hawks force owls out of the woodland ecosystem.",
        "It is an example of temporal resource partitioning that reduces direct interspecific competition for a shared prey resource.",
        "It eliminates predation pressure on meadow voles so that both raptor species avoid starvation."
      ],
      "correct": 2,
      "explanation": "【答案：C】红尾鵟（昼行）与大雕鸮（夜行）在同一栖息地捕食同一种有限猎物（草地田鼠），通过错开捕食时间减少直接冲突与生态位重叠，这是典型的时间维度资源分配（temporal resource partitioning），能够降低种间竞争（interspecific competition）的负面影响并促进共存。\n• 排错 A：二者之间并非互利共生，且捕食不会使猎物繁殖率翻倍。\n• 排错 B：竞争排斥意味着一方被彻底淘汰，但题干中两物种在同一林缘稳定共存。\n• 排错 D：田鼠白天和夜晚均面临捕食，捕食压力并未消除。"
    },
    {
      "term": "Spatial Resource Partitioning Data Analysis",
      "translation": "空间资源分配实验数据分析",
      "skill": "5.C",
      "rule": "对比“独居（alone）”与“共存（together）”的生态位宽度变化：混居时分区收窄 = 空间资源分配缓解竞争。",
      "stem": "Ecologists studied two insect-eating warbler species (Species X and Species Y) in boreal spruce forests. The table below shows the percentage of time each species spent foraging in three canopy height zones when living in separate forests (alone) versus in the same forest (together). Which of the following conclusions is best supported by the data?",
      "clue": "when living in separate forests (alone) versus in the same forest (together)",
      "table": {
        "columns": [
          "Forest Condition",
          "Species",
          "Upper Canopy (%)",
          "Middle Canopy (%)",
          "Lower Canopy (%)"
        ],
        "rows": [
          [
            "Separate forest (Alone)",
            "Species X",
            "45%",
            "40%",
            "15%"
          ],
          [
            "Separate forest (Alone)",
            "Species Y",
            "40%",
            "45%",
            "15%"
          ],
          [
            "Same forest (Together)",
            "Species X",
            "85%",
            "10%",
            "5%"
          ],
          [
            "Same forest (Together)",
            "Species Y",
            "5%",
            "20%",
            "75%"
          ]
        ]
      },
      "coach": "对比表格前两行（单独生活时，X 与 Y 均主要活动于上中层树冠）与后两行（同域共存时，X 集中到上层 85%，Y 转向底层 75%），判断这体现的是哪种生态相互作用与适应机制。",
      "options": [
        "When coexisting, the two species exhibit spatial resource partitioning that minimizes interspecific competition in the middle and upper canopy.",
        "Species X is a parasite of Species Y because Species X occupies the highest portion of the spruce canopy.",
        "Species Y underwent competitive exclusion and was completely eliminated from the forest where Species X was present.",
        "Interspecific competition did not occur because both species utilized identical proportions of the canopy when living together."
      ],
      "correct": 0,
      "explanation": "【答案：A】数据显示，单独分布时物种 X（45%上/40%中）与物种 Y（40%上/45%中）的基础生态位高度重叠；但当两物种共处同一森林时，物种 X 将 85% 的觅食时间集中于上层树冠，而物种 Y 将 75% 的时间转移至下层树冠。这是典型的空间资源分配（spatial resource partitioning），有效降低了种间竞争。\n• 排错 B：两者均为食虫鸟类，不存在寄生关系。\n• 排错 C：物种 Y 并未被淘汰，而是在下层树冠成功存活共存。\n• 排错 D：混居时两物种的树冠利用比例差异巨大（85% vs. 5%），恰恰证明种间竞争驱动了生态位分化。"
    }
  ],
  "environmental-science:1.2": [
    {
      "term": "Tropical Rainforest Soil Fertility",
      "translation": "热带雨林土壤肥力特征",
      "skill": "1.B",
      "rule": "热带雨林养分储存在生物体而非土壤中：高温加速分解 + 植物瞬时吸收 + 强降雨淋溶 = 贫瘠土壤。",
      "stem": "When farmers clear-cut and burn sections of tropical rainforest to establish row-crop agriculture, crop yields typically decline sharply after only two to three years unless heavy synthetic fertilizers are applied. Which of the following best explains why tropical rainforest soils lose fertility so rapidly compared to temperate grassland soils?",
      "clue": "why tropical rainforest soils lose fertility so rapidly compared to temperate grassland soils",
      "coach": "对比热带雨林（高温高湿、强降雨）与温带草原（冬冷夏热、适度降水）的养分储存库位置：热带雨林的矿质养分主要存在哪里？移除森林后会发生什么？",
      "options": [
        "Most nutrients in tropical rainforests are stored in living vegetation rather than soil, and heavy rainfall rapidly leaches exposed soil minerals.",
        "Low year-round temperatures in tropical rainforests prevent decomposers from breaking down fallen leaf litter into usable humus.",
        "Permafrost beneath tropical rainforest soils blocks crop roots from reaching deep mineral horizons.",
        "Tropical rainforest plants cannot form symbiotic relationships with soil fungi, preventing any nutrient cycling."
      ],
      "correct": 0,
      "explanation": "【答案：A】热带雨林中高温多雨使有机碎屑极快分解并立即被植被吸收，绝大多数养分储存在活体生物量（biomass）中；一旦砍伐森林，裸露表土中的少量矿质养分会被暴雨迅速淋溶（leaching），导致农田在 2–3 年内迅速贫瘠，与拥有深厚腐殖质表土的温带草原截然不同。\n• 排错 B：热带雨林全年高温，分解速率极快而非缓慢。\n• 排错 C：永久冻土（permafrost）属于寒带苔原（tundra），不存在于热带雨林。\n• 排错 D：热带雨林植物高度依赖菌根真菌（mycorrhizae）高效吸收养分。"
    },
    {
      "term": "Climatogram & Biome Identification",
      "translation": "气候数据识别生物群系",
      "skill": "5.A",
      "rule": "夏干热、冬温湿（降水与高温反相）+ 耐旱耐火灌木 = Shrubland（地中海型灌木丛）。",
      "stem": "The table below summarizes climate characteristics for four terrestrial study sites. Based on the data, which site most closely represents a shrubland (chaparral) biome?",
      "clue": "which site most closely represents a shrubland (chaparral) biome",
      "table": {
        "columns": [
          "Site",
          "Mean Annual Temp (°C)",
          "Annual Precipitation (cm)",
          "Seasonal Pattern"
        ],
        "rows": [
          [
            "Site 1",
            "-8 °C",
            "18 cm",
            "Long freezing winters; permafrost present"
          ],
          [
            "Site 2",
            "27 °C",
            "280 cm",
            "Warm and rainy year-round; no dry season"
          ],
          [
            "Site 3",
            "17 °C",
            "48 cm",
            "Hot, dry summers; mild, wet winters; frequent summer fires"
          ],
          [
            "Site 4",
            "25 °C",
            "110 cm",
            "Warm year-round; distinct wet summer and dry winter"
          ]
        ]
      },
      "coach": "逐一识别 4 个站点的群系身份：关注季节性降水与温度的搭配——哪个站点具有“夏季炎热干燥、冬季温和多雨”的地中海式气候特征？",
      "options": [
        "Site 1",
        "Site 2",
        "Site 3",
        "Site 4"
      ],
      "correct": 2,
      "explanation": "【答案：C】Site 3 年均温 17 °C、年降水量 48 cm，具有典型的“夏季干热、冬季温和湿润、夏季野火频发”特征，对应灌木丛（shrubland / chaparral）群系。\n• 排错 A（Site 1）：年均温 -8 °C、降水 18 cm 且具永久冻土，为苔原（tundra）。\n• 排错 B（Site 2）：全年高温多雨（27 °C, 280 cm）无旱季，为热带雨林（tropical rainforest）。\n• 排错 D（Site 4）：全年高温（25 °C）且干湿季分明，为热带稀树草原（savanna）。"
    },
    {
      "term": "Dynamic Biome Shifts under Climate Change",
      "translation": "气候变化与群系动态迁移",
      "skill": "1.C",
      "rule": "全球变暖 → 冻土融化 + 生长季延长 → 泰加林向更高纬度（北迁）和更高海拔（上移）取代苔原。",
      "stem": "Satellite observations over the past four decades indicate that boreal spruce forests in Alaska and northern Canada are gradually expanding northward into regions historically classified as Arctic tundra. Which of the following best explains this shift in biome boundaries?",
      "clue": "boreal spruce forests in Alaska and northern Canada are gradually expanding northward into regions historically classified as Arctic tundra",
      "coach": "结合 ERT-1.B.4（群系分布是动态的）与苔原的限制因子（极低温度 + permafrost），判断气候变暖如何解除乔木生长限制。",
      "options": [
        "Decreasing global atmospheric CO₂ levels have slowed the growth of Arctic mosses and lichens.",
        "Tectonic plate movement has shifted Alaska southward into the temperate seasonal forest zone over the past 40 years.",
        "Increased Arctic snowfall has created thicker permafrost layers that trap more water for spruce roots.",
        "Global climate warming has lengthened the Arctic growing season and thawed permafrost, enabling deep-rooted boreal conifers to colonize higher latitudes."
      ],
      "correct": 3,
      "explanation": "【答案：D】生物群系的全球分布是动态的（ERT-1.B.4）。全球气候变暖使高纬度地区升温显著、无霜生长季延长且永久冻土（permafrost）逐渐融化，解除了对深根针叶树生长的物理与温度限制，导致泰加林（boreal forest）向极地方向扩展侵入苔原。\n• 排错 A：全球大气 CO₂ 浓度在上升而非下降。\n• 排错 B：板块运动尺度为数百万年，不可能在 40 年内改变气候带。\n• 排错 C：气候变暖使永久冻土变薄融化，而非增厚，且厚冻土会阻碍而非促进云杉扎根。"
    }
  ],
  "environmental-science:1.3": [
    {
      "term": "Global Role of Marine Algae",
      "translation": "海洋藻类的全球碳氧功能",
      "skill": "1.A",
      "rule": "海洋藻类（marine algae）因海洋覆盖面积极广，供应大量地球 O₂ 并吸收大量大气 CO₂。",
      "stem": "Although the open ocean has much lower net primary productivity per square meter than a tropical rainforest, marine ecosystems play an indispensable role in regulating Earth's atmospheric composition. Which of the following best describes the primary contribution of marine algae to the global atmosphere?",
      "clue": "primary contribution of marine algae to the global atmosphere",
      "coach": "回忆 CED ERT-1.C.2 对海洋藻类（algae in marine biomes）的两项核心气体交换功能，注意光合作用吸收什么、释放什么。",
      "options": [
        "Marine algae supply a large portion of Earth's atmospheric oxygen and remove significant amounts of carbon dioxide from the atmosphere via photosynthesis.",
        "Marine algae convert atmospheric nitrogen gas into dissolved phosphate minerals that fertilize deep-sea trenches.",
        "Marine algae release large quantities of methane into the stratosphere, blocking harmful ultraviolet radiation.",
        "Marine algae reduce ocean salinity by absorbing sodium chloride ions and releasing freshwater vapor."
      ],
      "correct": 0,
      "explanation": "【答案：A】依据 APES CED（ERT-1.C.2），海洋生物群系中的藻类（主要为浮游植物）通过光合作用生产了地球极高比例的氧气（O₂），同时从大气中吸收大量二氧化碳（CO₂），是全球大气组成与气候调节的核心力量。\n• 排错 B：元素不能相互转化，氮气无法转化为磷酸盐。\n• 排错 C：吸收紫外线的是平流层臭氧（O₃），而非藻类释放的甲烷。\n• 排错 D：藻类不会降低海水盐度或释放淡水蒸汽。"
    },
    {
      "term": "Abiotic Factors & Turbidity in Marine Biomes",
      "translation": "海洋非生物因子与浑浊度影响",
      "skill": "5.B",
      "rule": "泥沙径流 → 浑浊度（turbidity）飙升 → 透光率骤降 → 海草/虫黄藻光合受阻、珊瑚礁退化。",
      "stem": "Coastal deforestation upstream of a tropical coral reef caused heavy soil erosion during seasonal storms. Researchers monitored water quality over the reef before and after the clearing, recording the measurements below. Which abiotic change in the table most directly explains the rapid decline in photosynthetic zooxanthellae and reef-building corals?",
      "clue": "most directly explains the rapid decline in photosynthetic zooxanthellae and reef-building corals",
      "table": {
        "columns": [
          "Water Quality Parameter",
          "Before Deforestation",
          "After Deforestation"
        ],
        "rows": [
          [
            "Salinity (ppt)",
            "35.0",
            "34.7"
          ],
          [
            "Water Depth (m)",
            "8.0",
            "7.9"
          ],
          [
            "Turbidity (NTU)",
            "1.5",
            "28.4"
          ],
          [
            "Water Temperature (°C)",
            "26.5",
            "26.8"
          ]
        ]
      },
      "coach": "对比表中四项指标在毁林前后的变化幅度：哪一项数值暴涨了近 19 倍？再联系该指标如何影响光合共生藻类所需的阳光。",
      "options": [
        "The slight drop in water depth from 8.0 m to 7.9 m exposed the coral reef to freezing air.",
        "The sharp increase in turbidity from 1.5 NTU to 28.4 NTU blocked sunlight penetration needed for photosynthesis and smothered coral polyps.",
        "The decrease in salinity from 35.0 ppt to 34.7 ppt converted the coral reef into a freshwater lake biome.",
        "The temperature increase of 0.3 °C caused complete evaporation of dissolved oxygen from the entire ocean."
      ],
      "correct": 1,
      "explanation": "【答案：B】毁林导致水土流失，使珊瑚礁水体浑浊度（turbidity）从 1.5 NTU 飙升至 28.4 NTU（约 19 倍）。悬浮泥沙大幅遮挡透入水中的阳光，抑制虫黄藻（zooxanthellae）光合作用，同时沉积掩埋珊瑚虫，造成珊瑚礁迅速退化。\n• 排错 A：8.0 m 降至 7.9 m 仍处于较深水下，不会暴露于空气。\n• 排错 C：34.7 ppt 仍属于典型海水盐度（淡水 <0.5 ppt）。\n• 排错 D：0.3 °C 的微小温升不可能导致整个海洋溶解氧完全耗尽。"
    },
    {
      "term": "Estuaries & Coastal Productivity",
      "translation": "河口生态系统高生产力机制",
      "skill": "1.B",
      "rule": "河口 = 淡水河流输送陆源养分 + 浅水透光 + 潮汐混合 + 盐沼庇护 = 极高初级生产力与鱼类育幼场。",
      "stem": "Estuaries are among the most biologically productive biomes on Earth and serve as critical nursery habitats for commercially valuable marine fish and shellfish, despite undergoing daily fluctuations in salinity. Which of the following best explains why estuaries sustain such high primary productivity?",
      "clue": "best explains why estuaries sustain such high primary productivity",
      "coach": "初级生产力（photosynthesis）最需要什么？阳光 + 养分！思考河流汇入浅海河口时同时满足了哪些条件。",
      "options": [
        "Extreme depth prevents sunlight from heating the water, keeping photosynthesis constant year-round.",
        "Daily tidal shifts eliminate all herbivores so that aquatic plants never experience grazing.",
        "Complete absence of sediment keeps estuary water clearer than the open ocean.",
        "Rivers continuously deliver nutrient-rich terrestrial runoff and sediments into shallow, sunlit waters where tidal mixing circulates nutrients."
      ],
      "correct": 3,
      "explanation": "【答案：D】河口（estuary）位于河流与海洋交汇处：河流持续带来富含氮、磷等矿质养分的陆源径流，加之水体较浅、阳光可直达水底，且潮汐往复搅拌养分，造就极高的初级生产力，并为幼鱼与贝类提供食物与庇护所。\n• 排错 A：河口普遍较浅而非极深，且光合作用需要阳光进入。\n• 排错 B：河口拥有丰富的广盐性植食动物与滤食贝类，并非没有植食者。\n• 排错 C：河口往往泥沙有机碎屑丰富，水体反而比热带开阔洋面更浑浊。"
    }
  ],
  "environmental-science:1.4": [
    {
      "term": "Carbon Cycle Reservoirs & Residence Time",
      "translation": "碳库停留时间与主要地质碳汇",
      "skill": "2.B",
      "rule": "地球最大、停留时间最长的碳库 = 沉积岩（如石灰岩 CaCO₃）与深海沉积物。",
      "stem": "In models of the global carbon cycle, reservoirs vary widely in both total carbon storage capacity and residence time. Which pair accurately matches Earth's largest long-term carbon reservoir with the primary process that moves carbon from the atmosphere into terrestrial living organisms?",
      "clue": "Earth's largest long-term carbon reservoir with the primary process that moves carbon from the atmosphere into terrestrial living organisms",
      "coach": "分两半定位：① 哪个地质碳库储碳量最大、停留时间达数百万年？② 哪个生理过程将大气 CO₂ 转化为陆地生物有机物？",
      "options": [
        "Atmosphere; cellular respiration",
        "Sedimentary carbonate rocks; photosynthesis",
        "Terrestrial plants; ammonification",
        "Surface ocean water; fossil fuel combustion"
      ],
      "correct": 1,
      "explanation": "【答案：B】碳酸盐沉积岩（如石灰岩 CaCO₃）与深海沉积物是地球储存碳量最大、停留时间最长的地质碳库（ERT-1.D.2）；而将大气 CO₂ 固定并转入陆地生物体内的主要生物过程是光合作用（photosynthesis, ERT-1.D.3）。\n• 排错 A：大气碳库规模远小于沉积岩，且细胞呼吸向大气释放 CO₂ 而非吸收。\n• 排错 C：陆地植物是短期碳库，且氨化作用（ammonification）属于氮循环。\n• 排错 D：表层海水是短期碳库，燃烧化石燃料向大气释放 CO₂。"
    },
    {
      "term": "Global Carbon Flux Budget Calculation",
      "translation": "全球碳通量收支计算",
      "skill": "6.C",
      "rule": "大气碳年净增量 = Σ进入大气的碳源通量 − Σ离开大气的碳汇通量（切记保留正负号与单位）。",
      "stem": "The table below provides simplified annual carbon fluxes (in gigatons of carbon per year, Gt C/yr) between the atmosphere and other Earth reservoirs. Based on the data, what is the net annual change in atmospheric carbon?",
      "clue": "what is the net annual change in atmospheric carbon",
      "table": {
        "columns": [
          "Carbon Flux Process",
          "Direction Relative to Atmosphere",
          "Annual Flux (Gt C/yr)"
        ],
        "rows": [
          [
            "Fossil fuel combustion",
            "Into atmosphere (source)",
            "9.5"
          ],
          [
            "Deforestation & land-use change",
            "Into atmosphere (source)",
            "1.5"
          ],
          [
            "Terrestrial photosynthesis",
            "Out of atmosphere (sink)",
            "123.0"
          ],
          [
            "Terrestrial respiration & decay",
            "Into atmosphere (source)",
            "120.0"
          ],
          [
            "Ocean surface uptake",
            "Out of atmosphere (sink)",
            "92.0"
          ],
          [
            "Ocean surface outgassing",
            "Into atmosphere (source)",
            "89.0"
          ]
        ]
      },
      "coach": "先把所有标明“Into atmosphere (source)”的数值相加，再把所有标明“Out of atmosphere (sink)”的数值相加，最后计算 Sources − Sinks。",
      "options": [
        "-5.0 Gt C/yr (net decrease in atmospheric carbon)",
        "+11.0 Gt C/yr (net increase in atmospheric carbon)",
        "+5.0 Gt C/yr (net increase in atmospheric carbon)",
        "+3.0 Gt C/yr (net increase in atmospheric carbon)"
      ],
      "correct": 2,
      "explanation": "【答案：C】按源汇收支公式逐步计算：\n• 进入大气总碳源（Sources）= 9.5（化石燃料）+ 1.5（毁林）+ 120.0（陆地呼吸与分解）+ 89.0（海洋放气）= 220.0 Gt C/yr。\n• 离开大气总碳汇（Sinks）= 123.0（陆地光合）+ 92.0（海洋吸收）= 215.0 Gt C/yr。\n• 大气碳年净变化 = 220.0 − 215.0 = +5.0 Gt C/yr（大气净增加 5.0 Gt C/yr）。\n• 排错 A：符号反了，碳源大于碳汇应为净增加而非净减少。\n• 排错 B：11.0 Gt C/yr 仅加总了人为排放（9.5 + 1.5），忘记扣除陆地净碳汇（3.0）与海洋净碳汇（3.0）。\n• 排错 D：3.0 Gt C/yr 仅等于单一陆地净碳汇或海洋净碳汇的数值。"
    },
    {
      "term": "Dual Impact of Deforestation on the Carbon Cycle",
      "translation": "毁林对碳循环的双重影响",
      "skill": "2.C",
      "rule": "刀耕火种毁林 = 直接燃烧释放 CO₂（新增源）+ 减少森林光合固碳面积（削弱汇）。",
      "stem": "Large tracts of tropical rainforest are cleared each year through slash-and-burn agriculture to create cattle pasture. Which of the following best describes the dual impact of this practice on the global carbon cycle?",
      "clue": "best describes the dual impact of this practice on the global carbon cycle",
      "coach": "拆解“slash-and-burn（砍伐并焚烧）”的两个后果：① 焚烧树木当下释放什么气体？② 森林消失后，未来的光合固碳能力如何变化？",
      "options": [
        "It permanently stops cellular respiration in soil microbes while accelerating limestone formation.",
        "It increases atmospheric O₂ concentration while converting surface oceans into long-term fossil fuel sinks.",
        "It increases the rate of photosynthesis by removing shade trees while preventing carbon from entering the atmosphere.",
        "It simultaneously releases stored biomass carbon into the atmosphere as CO₂ via combustion and reduces the terrestrial photosynthetic carbon sink."
      ],
      "correct": 3,
      "explanation": "【答案：D】刀耕火种毁林对碳循环造成双重扰动：一方面，燃烧砍倒的树木及残留植被分解将原本储存在森林生物量中的碳直接以 CO₂ 形式排入大气（碳源增加）；另一方面，高生产力的森林被低生物量的牧场替代，大幅削弱陆地通过光合作用吸收大气 CO₂ 的长期能力（碳汇减弱）。\n• 排错 A：毁林不会停止土壤微生物呼吸，也不会加速石灰岩成岩。\n• 排错 B：毁林减少产氧量，且与海洋形成化石燃料无关。\n• 排错 C：热带雨林单位面积光合速率远高于牧场，且焚烧直接向大气排放大量 CO₂。"
    }
  ],
  "environmental-science:1.5": [
    {
      "term": "Nitrogen Fixation & Bioavailability",
      "translation": "固氮作用与生物可利用性",
      "skill": "2.B",
      "rule": "大气 N₂ 无法被植物直接吸收；必须经固氮细菌（如根瘤菌）转化为 NH₃/NH₄⁺。",
      "stem": "Although nitrogen gas (N₂) makes up approximately 78% of Earth's atmosphere, nitrogen availability frequently limits primary productivity in terrestrial ecosystems. Which process and group of organisms are primarily responsible for converting atmospheric N₂ into ammonia (NH₃) and ammonium (NH₄⁺) that plants can utilize?",
      "clue": "converting atmospheric N₂ into ammonia (NH₃) and ammonium (NH₄⁺) that plants can utilize",
      "coach": "锁定起点化学形态（N₂）与终点形态（NH₃/NH₄⁺），确认该步骤在氮循环中的正式英文名称及关键土壤微生物类型。",
      "options": [
        "Nitrogen fixation carried out by specialized soil bacteria such as Rhizobium living in legume root nodules",
        "Denitrification carried out by anaerobic bacteria in waterlogged marsh sediments",
        "Ammonification carried out by fungal decomposers breaking down atmospheric ozone",
        "Assimilation carried out directly by plant leaf stomata during photosynthesis"
      ],
      "correct": 0,
      "explanation": "【答案：A】依据 CED（ERT-1.E.2–1.E.3），植物无法直接利用大气中具强三键的 N₂；土壤中的固氮细菌（如与豆科植物根瘤共生的 Rhizobium）通过固氮作用（nitrogen fixation）将 N₂ 转化为 NH₃，并在土壤水中迅速转为可被生物吸收的 NH₄⁺。\n• 排错 B：反硝化作用方向正好相反，是将 NO₃⁻ 还原为 N₂ 返回大气。\n• 排错 C：氨化作用分解的是死亡有机质而非臭氧。\n• 排错 D：植物气孔不能直接同化大气 N₂。"
    },
    {
      "term": "Experimental Inhibition of Nitrifying Bacteria",
      "translation": "硝化细菌受抑制的土壤实验分析",
      "skill": "5.D",
      "rule": "硝化作用路径为 NH₄⁺ → NO₂⁻ → NO₃⁻；若硝化菌被抑制，上游 NH₄⁺ 积聚而下游 NO₃⁻ 锐减。",
      "stem": "Agricultural researchers applied a selective chemical inhibitor that blocks nitrifying bacteria to half of an experimental field (Treatment Plot) while leaving the other half untreated (Control Plot). Both plots received the same initial dose of ammonium-based fertilizer. After three weeks, soil ion concentrations were measured and are shown below. Which statement best explains the soil data in the Treatment Plot?",
      "clue": "selective chemical inhibitor that blocks nitrifying bacteria",
      "table": {
        "columns": [
          "Plot",
          "Soil NH₄⁺ (mg/kg)",
          "Soil NO₃⁻ (mg/kg)",
          "NO₃⁻ Leached in Runoff (mg/L)"
        ],
        "rows": [
          [
            "Control Plot (No inhibitor)",
            "8.5",
            "42.0",
            "18.6"
          ],
          [
            "Treatment Plot (Nitrification inhibitor)",
            "39.0",
            "6.5",
            "2.4"
          ]
        ]
      },
      "coach": "追踪化学路径：肥料提供的是 NH₄⁺。当硝化菌（nitrifying bacteria）被阻断后，哪种离子无法被转化而在土壤中堆积？哪种离子产量锐减并顺带减少了淋溶？",
      "options": [
        "Blocking nitrifying bacteria prevented soil decomposers from converting atmospheric N₂ into nitrate ions.",
        "Blocking nitrifying bacteria slowed the oxidation of NH₄⁺ to NO₃⁻, causing ammonium to remain in the soil and greatly reducing nitrate leaching.",
        "Blocking nitrifying bacteria accelerated anaerobic denitrification, converting all soil ammonium directly into limestone.",
        "Blocking nitrifying bacteria prevented plant roots from absorbing water during transpiration."
      ],
      "correct": 1,
      "explanation": "【答案：B】硝化细菌负责将 NH₄⁺ 氧化为 NO₂⁻ 和 NO₃⁻。在实验处理区施用硝化抑制剂后，这一转化受阻，导致土壤中 NH₄⁺ 保持较高浓度（39.0 mg/kg），而 NO₃⁻ 浓度显著降低（从 42.0 降至 6.5 mg/kg）；由于正电 NH₄⁺ 更易被负电土壤胶体吸附而负电 NO₃⁻ 极易淋溶，径流中的硝酸盐流失随之从 18.6 骤降至 2.4 mg/L。\n• 排错 A：将 N₂ 转化为氨的是固氮菌，且产物不是直接生成硝酸盐。\n• 排错 C：氮离子不可能转化为碳酸钙石灰岩。\n• 排错 D：硝化抑制剂针对特定土壤细菌，并不阻断植物蒸腾吸水。"
    },
    {
      "term": "Excess Synthetic Fertilizer & Eutrophication",
      "translation": "合成氮肥淋溶与富营养化",
      "skill": "1.C",
      "rule": "农业过量氮肥 → 负电 NO₃⁻ 淋溶入海 → 解除海洋氮限制 → 藻华暴发与缺氧死区。",
      "stem": "Heavy spring rainfall across intensively fertilized farmland in the Mississippi River basin carries large quantities of dissolved nitrates (NO₃⁻) into the Gulf of Mexico. Which ecological consequence most directly results from this anthropogenic disruption of the nitrogen cycle?",
      "clue": "carries large quantities of dissolved nitrates (NO₃⁻) into the Gulf of Mexico",
      "coach": "回想 ERT-1.E.3（氮常是海洋生态系统的限制性养分）：当巨量 NO₃⁻ 涌入河口与近海，首先爆发的是哪类生物？它们死亡分解后对水中溶解氧产生何种后果？",
      "options": [
        "Rapid depletion of atmospheric N₂ above the Gulf of Mexico, halting terrestrial nitrogen fixation.",
        "Immediate precipitation of nitrates into permanent phosphate-bearing igneous rocks.",
        "Algal blooms triggered by alleviated nitrogen limitation, followed by microbial decomposition that depletes dissolved oxygen and creates hypoxic dead zones.",
        "Increased growth of deep-sea coral reefs caused by elevated water turbidity and zero oxygen."
      ],
      "correct": 2,
      "explanation": "【答案：C】海洋与近岸水域通常以氮为限制性养分（ERT-1.E.3）。大量农业 NO₃⁻ 经密西西比河汇入墨西哥湾后，解除浮游藻类的氮限制，诱发大规模藻华（algal blooms）；藻类死亡沉底后被好氧细菌大量分解，剧烈消耗水体溶解氧（DO），形成大片缺氧“死区”（hypoxic dead zones）。\n• 排错 A：农田径流不会耗尽占大气 78% 的 N₂。\n• 排错 B：硝酸盐不能转化为含磷火成岩。\n• 排错 D：高浑浊度与缺氧会杀死珊瑚礁而非促进其生长。"
    }
  ],
  "environmental-science:1.6": [
    {
      "term": "Cultural Eutrophication Mechanism",
      "translation": "磷肥径流与人为富营养化机制",
      "skill": "2.C",
      "rule": "磷酸盐不是直接毒药：过量 PO₄³⁻ → 藻华 → 藻类死亡 → 好氧分解菌耗尽溶解氧（DO）→ 鱼类缺氧死亡。",
      "stem": "After a large phosphate mine and nearby fertilized crop fields expanded along the watershed of a freshwater lake, residents observed thick green mats of algae in mid-summer followed by widespread fish kills in late summer. Which sequence of events best explains how phosphorus runoff caused the fish kills?",
      "clue": "best explains how phosphorus runoff caused the fish kills",
      "coach": "按生态因果顺序排查：磷是藻类急缺的限制性养分，藻类疯长并死亡后，谁消耗了水中的氧气？切记排除“磷直接毒死鱼”的误区。",
      "options": [
        "Excess phosphate alleviated nutrient limitation and triggered algal blooms; when the algae died, aerobic decomposers consumed dissolved oxygen during cellular respiration, causing hypoxia.",
        "Dissolved phosphate ions reacted chemically with water to convert all dissolved O₂ directly into atmospheric phosphorus gas.",
        "Phosphate fertilizer directly poisoned aquatic producers, eliminating photosynthesis and starving herbivorous fish.",
        "Phosphate ions raised lake salinity to marine levels, causing freshwater fish to dehydrate."
      ],
      "correct": 0,
      "explanation": "【答案：A】淡水湖泊常受磷限制（ERT-1.F.3）。磷矿与农田径流输入过量磷酸盐后，解除藻类营养限制引发大规模藻华；藻类死亡后，水体中好氧细菌大量繁殖并通过细胞呼吸分解藻体，剧烈耗尽溶解氧（DO），形成低氧/缺氧环境（hypoxia）导致鱼类窒息死亡。\n• 排错 B：磷循环不存在显著气态磷，且磷酸根不会与 O₂ 反应生成磷气。\n• 排错 C：磷酸盐促进而非毒杀藻类。\n• 排错 D：微量磷酸盐径流不会将淡水湖变成高盐海水。"
    },
    {
      "term": "Why Phosphorus Is a Limiting Nutrient",
      "translation": "磷成为限制性养分的原因",
      "skill": "1.B",
      "rule": "岩石风化极慢 + 缺乏大气补给 + 海洋沉积回归陆地需数百万年地质隆升 = 磷在生态系统中高度稀缺。",
      "stem": "Compared to carbon and nitrogen, phosphorus is frequently scarce in freshwater and terrestrial ecosystems, limiting the growth rate of producers. Which of the following best accounts for the natural scarcity of bioavailable phosphorus?",
      "clue": "best accounts for the natural scarcity of bioavailable phosphorus",
      "coach": "紧扣 CED ERT-1.F.2 与 ERT-1.F.3：自然界中生物可利用的磷酸盐（PO₄³⁻）究竟从哪里来？这个补给过程快还是慢？",
      "options": [
        "Phosphorus rapidly evaporates from soils into the stratosphere where ultraviolet radiation destroys it.",
        "Phosphorus enters ecosystems primarily through the very slow weathering of phosphate-bearing rocks and lacks a significant atmospheric phase to replenish soils rapidly.",
        "Anaerobic denitrifying bacteria rapidly convert all soil phosphate into inert phosphorus gas that plants cannot absorb.",
        "Living organisms cannot recycle phosphorus through decomposition, so every atom used by a plant is permanently destroyed."
      ],
      "correct": 1,
      "explanation": "【答案：B】依据 CED（ERT-1.F.2–1.F.3），磷的主要自然来源是含磷岩石缓慢的风化作用，且磷循环没有显著气态大气相可快速沉降或固着补给；流失至海洋的磷沉入海底后需数百万年地质隆升方能重回陆地，因此磷在自然生态系统中常呈稀缺并限制初级生产力。\n• 排错 A 与 C：磷循环无显著气态阶段，既不蒸发至平流层也不被反硝化菌变为气体。\n• 排错 D：物质守恒，分解者可在土壤小循环中循环再利用有机磷，原子不会被消灭。"
    },
    {
      "term": "Freshwater Nutrient Bioassay Data Analysis",
      "translation": "淡水限制性养分生物测定实验分析",
      "skill": "5.D",
      "rule": "对比单加 N、单加 P 与同时加 N+P 的藻类叶绿素响应：单独添加即引发爆发增长的元素 = 首要限制性养分。",
      "stem": "Limnologists conducted a 14-day mesocosm experiment using water from a temperate freshwater lake to test which nutrient limits phytoplankton growth. Four identical tanks received the nutrient additions shown below, and final chlorophyll-a concentrations (a proxy for algal biomass) were measured. Which conclusion is best supported by the experimental data?",
      "clue": "test which nutrient limits phytoplankton growth",
      "table": {
        "columns": [
          "Treatment Tank",
          "Nutrient Added",
          "Initial Chlorophyll-a (µg/L)",
          "Final Chlorophyll-a (µg/L)"
        ],
        "rows": [
          [
            "Tank 1 (Control)",
            "None",
            "3.8",
            "4.0"
          ],
          [
            "Tank 2",
            "Nitrogen (+NO₃⁻) only",
            "3.8",
            "4.3"
          ],
          [
            "Tank 3",
            "Phosphorus (+PO₄³⁻) only",
            "3.8",
            "29.6"
          ],
          [
            "Tank 4",
            "Both N and P (+NO₃⁻ and +PO₄³⁻)",
            "3.8",
            "31.2"
          ]
        ]
      },
      "coach": "重点比较 Tank 2（只加氮）与 Tank 3（只加磷）相对于对照组（Tank 1）的变化幅度：哪一种养分单独加入就让叶绿素暴涨 7 倍以上？",
      "options": [
        "Nitrogen is the sole limiting nutrient in this lake because Tank 2 showed the largest increase in chlorophyll-a.",
        "Neither nitrogen nor phosphorus affects phytoplankton growth because Tank 1 remained near 4.0 µg/L.",
        "Adding phosphorus inhibited phytoplankton photosynthesis by blocking light penetration in Tank 3.",
        "Phosphorus lacks a gas phase and binds tightly in rock/soil, so phosphate runoff rapidly lifts freshwater limiting P and triggers algal blooms."
      ],
      "correct": 3,
      "explanation": "【答案：D】对照组（Tank 1）叶绿素-a 终值为 4.0 µg/L；单独添加氮（Tank 2）仅为 4.3 µg/L，几乎无增长；而单独添加磷（Tank 3）飙升至 29.6 µg/L（超 7 倍），接近同时加氮磷（Tank 4, 31.2 µg/L）。这有力证明磷（phosphorus）是该淡水湖泊的首要限制性养分（ERT-1.F.3）。\n• 排错 A：Tank 2 仅微增 0.3 µg/L，远小于 Tank 3 的激增。\n• 排错 B：Tank 1 是未添加养分的对照组，用于建立基线，恰恰衬托出加磷的显著效应。\n• 排错 C：Tank 3 叶绿素大幅上升，说明光合藻类剧增而非受抑制。"
    }
  ],
  "environmental-science:1.7": [
    {
      "term": "Urbanization & Watershed Runoff Calculation",
      "translation": "城市化流域径流百分比计算",
      "skill": "6.C",
      "rule": "不透水路面（impervious surfaces）阻断下渗并急剧放大地表径流；% 增幅 = (新值 − 旧值) / 旧值 × 100%。",
      "stem": "A forested watershed receiving 1,000 mm of annual precipitation was converted into a dense suburban development with 75% impervious surfaces (asphalt roads, rooftops, and parking lots). The annual watershed water budget before and after development is summarized in the table below. What was the percent increase in annual surface runoff following suburban development?",
      "clue": "percent increase in annual surface runoff following suburban development",
      "table": {
        "columns": [
          "Hydrologic Component (mm/yr)",
          "Forested Watershed",
          "Suburban Watershed (75% Impervious)"
        ],
        "rows": [
          [
            "Annual Precipitation",
            "1,000",
            "1,000"
          ],
          [
            "Evapotranspiration",
            "400",
            "300"
          ],
          [
            "Infiltration & Groundwater Recharge",
            "500",
            "150"
          ],
          [
            "Surface Runoff",
            "100",
            "550"
          ]
        ]
      },
      "coach": "从表中提取“Surface Runoff”的初始值（Forested）和开发后终值（Suburban），严格代入百分比变化公式：(Final − Initial) / Initial × 100%。",
      "options": [
        "45%",
        "450%",
        "82%",
        "550%"
      ],
      "correct": 1,
      "explanation": "【答案：B】严格套用百分比变化公式计算地表径流增幅：\n• 初始值（Forested Surface Runoff）= 100 mm/yr；终值（Suburban Surface Runoff）= 550 mm/yr。\n• 绝对增量 = 550 − 100 = 450 mm/yr。\n• 百分比增长 = (450 / 100) × 100% = 450%。\n同时可见不透水表面使下渗补给从 500 mm 骤降至 150 mm（减少 70%），大幅加剧洪峰径流。\n• 排错 A：45% 少乘了 10（把 450/1000 误当作相对基数 100 的增幅）。\n• 排错 C：82% 是误用终值 550 作分母（450/550 ≈ 81.8%）。\n• 排错 D：550% 是新值占旧值的倍数比例，忘记减去初始基数 100。"
    },
    {
      "term": "Deforestation & Regional Hydrologic Cycle",
      "translation": "大规模毁林对区域水循环的影响",
      "skill": "2.C",
      "rule": "砍伐森林 → 叶片蒸腾（transpiration）锐减、树冠截留与土壤下渗减少 → 局地水汽减少且地表径流与侵蚀激增。",
      "stem": "Large-scale clear-cutting of a tropical rainforest removes dense multi-layered tree canopies and leaves bare, compacted soil exposed to heavy storms. Which pair of changes to the local hydrologic cycle will most likely occur immediately following deforestation?",
      "clue": "changes to the local hydrologic cycle will most likely occur immediately following deforestation",
      "coach": "分别追踪两个水文通量：① 植物叶片消失后，蒸腾作用（transpiration）如何变化？② 裸露压实土壤遇暴雨后，下渗与地表径流（surface runoff）如何变化？",
      "options": [
        "Transpiration increases and surface runoff decreases.",
        "Infiltration increases and groundwater recharge doubles.",
        "Transpiration decreases and surface runoff increases.",
        "Atmospheric condensation increases and soil erosion stops."
      ],
      "correct": 2,
      "explanation": "【答案：C】森林叶片是区域蒸腾作用（transpiration）的主体，大规模砍伐导致蒸腾显著下降，减少向大气输送的局地水汽；同时树冠缓冲与根系孔隙消失、裸土压实导致下渗（infiltration）骤减，大量暴雨迅速转为地表径流（surface runoff）并加剧水土流失。\n• 排错 A：方向与生态规律完全相反。\n• 排错 B：裸露压实土壤渗透性极差，下渗与地下水补给会急剧下降而非翻倍。\n• 排错 D：缺少植被根系固土，土壤侵蚀会剧烈加重而非停止。"
    },
    {
      "term": "Ranking Earth's Water Reservoirs",
      "translation": "地球主要储水库规模排序",
      "skill": "1.A",
      "rule": "地球水库由大到小铁律：海洋（~97%）> 冰盖与冰川（~2%）> 地下水（~0.8%）> 地表湖河与大气水汽。",
      "stem": "According to global water distribution estimates, which of the following correctly ranks Earth's major water reservoirs from largest volume to smallest volume?",
      "clue": "correctly ranks Earth's major water reservoirs from largest volume to smallest volume",
      "coach": "依照 CED ERT-1.G.2 核对顺序：海洋是绝对主库；在其余淡水储库中，冰盖/冰川、地下水与地表湖泊河流谁更大？",
      "options": [
        "Oceans > Lakes and rivers > Groundwater > Ice caps and glaciers",
        "Ice caps and glaciers > Oceans > Groundwater > Lakes and rivers",
        "Oceans > Groundwater > Lakes and rivers > Ice caps and glaciers",
        "Oceans > Ice caps and glaciers > Groundwater > Lakes and rivers"
      ],
      "correct": 3,
      "explanation": "【答案：D】依据 CED（ERT-1.G.2）及全球水资源分布数据：海洋约占地球总水量的 97%；剩余约 2.5%–3% 的淡水中，极地冰盖与冰川约占淡水的 69%（总水量 ~2%），地下水约占淡水的 30%（总水量 ~0.8%），而湖泊、河流等淡水地表水不到淡水的 1%。因此正确排序为：Oceans > Ice caps and glaciers > Groundwater > Lakes and rivers。\n• 排错 A：湖河体积远小于地下水与冰川。\n• 排错 B：海洋储水量远超冰盖和冰川。\n• 排错 C：冰盖与冰川储存的淡水超过地下水，且湖河远小于冰川。"
    }
  ],
  "environmental-science:1.8": [
    {
      "term": "Aquatic Light Penetration & Pigment Adaptation",
      "translation": "水体光谱穿透与深水藻类适应",
      "skill": "1.B",
      "rule": "水中红光在表层 1 m 内即大部分被吸收，蓝光穿透最深（清澈水域可超 100 m），深水藻类靠辅助色素捕获蓝绿光。",
      "stem": "In clear tropical ocean water, green algae dominate shallow waters near the surface, whereas red algae thrive at depths of 40 to 80 meters using specialized accessory pigments such as phycoerythrin. Which physical property of light in water best explains this vertical adaptation?",
      "clue": "red algae thrive at depths of 40 to 80 meters using specialized accessory pigments",
      "coach": "回忆 CED ENG-1.A.5 关于红光与蓝光在水中穿透深度的准确规律：40–80 m 深处还剩下什么波长的可见光？哪种光早在 1 m 内就被吸收了？",
      "options": [
        "Warm year-round sunlight and heavy rainfall minimize abiotic stress in tropical forests, whereas estuaries receive constant river/tidal nutrient inputs.",
        "Blue light is completely absorbed within the top 1 m of ocean water, leaving only red light to penetrate below 100 m.",
        "Sunlight cannot penetrate below 5 m in any marine biome, so red algae rely exclusively on thermal vents for chemosynthesis.",
        "Water amplifies red wavelengths as depth increases, forcing shallow green algae to migrate below 80 m to avoid sunburn."
      ],
      "correct": 0,
      "explanation": "【答案：A】依据 CED（ENG-1.A.5），水中绝大多数红光在表层 1 m 以内即被吸收，而蓝光在最清澈的海水中能穿透至 100 m 以下。因此栖息于 40–80 m 深处的红藻演化出藻红蛋白（phycoerythrin）等辅助色素来高效吸收可到达该深度的蓝绿光波长以维持光合作用。\n• 排错 B：把红光与蓝光的穿透深度完全颠倒。\n• 排错 C：清澈海水中蓝光可穿透至 100 m 以上，红藻仍属光合生物而非热液化能合成菌。\n• 排错 D：水体衰减而非放大红光。"
    },
    {
      "term": "Light-Dark Bottle Method for GPP",
      "translation": "明暗瓶溶解氧法求 GPP",
      "skill": "6.C",
      "rule": "明瓶测净产氧 NPP = Light − Initial；暗瓶测呼吸耗氧 R = Initial − Dark；总产氧 GPP = NPP + R = Light − Dark。",
      "stem": "Students conducted a 24-hour light-and-dark bottle experiment using pond water containing phytoplankton to determine aquatic primary productivity. Based on the dissolved oxygen (DO) measurements recorded in the table below, what is the gross primary productivity (GPP) of this pond water?",
      "clue": "what is the gross primary productivity (GPP) of this pond water",
      "table": {
        "columns": [
          "Bottle Treatment",
          "Incubation Condition (24 h)",
          "Dissolved Oxygen (mg O₂/L)"
        ],
        "rows": [
          [
            "Initial Bottle",
            "Measured immediately at t = 0 h",
            "7.4"
          ],
          [
            "Light Bottle",
            "Exposed to sunlight (photosynthesis + respiration)",
            "10.6"
          ],
          [
            "Dark Bottle",
            "Wrapped in foil (respiration only)",
            "5.8"
          ]
        ]
      },
      "coach": "分两步验算：① 明瓶净增氧量（Light − Initial）= NPP；② 暗瓶耗氧量（Initial − Dark）= R；③ 总光合产氧量 GPP = NPP + R（也等于 Light − Dark）。",
      "options": [
        "1.6 mg O₂/L/day",
        "3.2 mg O₂/L/day",
        "4.8 mg O₂/L/day",
        "16.4 mg O₂/L/day"
      ],
      "correct": 2,
      "explanation": "【答案：C】依据明暗瓶溶解氧计算步骤：\n• 净初级生产力 NPP = DO(light) − DO(initial) = 10.6 − 7.4 = 3.2 mg O₂/L/day。\n• 细胞呼吸速率 R = DO(initial) − DO(dark) = 7.4 − 5.8 = 1.6 mg O₂/L/day。\n• 总初级生产力 GPP = NPP + R = 3.2 + 1.6 = 4.8 mg O₂/L/day（等价于 Light − Dark = 10.6 − 5.8 = 4.8 mg O₂/L/day）。\n• 排错 A：1.6 mg O₂/L/day 仅是呼吸耗氧速率 R。\n• 排错 B：3.2 mg O₂/L/day 是净初级生产力 NPP，漏加了明瓶中同步发生的呼吸耗氧。\n• 排错 D：16.4 mg O₂/L/day 误将明瓶与暗瓶数值相加（10.6 + 5.8）。"
    },
    {
      "term": "Per-Area NPP vs. Total Global NPP",
      "translation": "群系单位面积 NPP 与全球总贡献对比",
      "skill": "5.C",
      "rule": "总生产力 = 单位面积平均 NPP × 群系总面积；开阔大洋虽单产极低，但面积占地球 65%，全球总产居首。",
      "stem": "The table below compares mean net primary productivity (NPP) per unit area and percentage of Earth's total surface area for four major biomes. Which statement best explains why the open ocean contributes a larger share of total global primary productivity than estuaries and coral reefs combined?",
      "clue": "why the open ocean contributes a larger share of total global primary productivity than estuaries and coral reefs combined",
      "table": {
        "columns": [
          "Biome",
          "Mean NPP (kcal/m²/yr)",
          "% of Earth's Surface Area",
          "% of Total Global NPP"
        ],
        "rows": [
          [
            "Estuaries & Coral Reefs",
            "9,000",
            "0.4%",
            "2.9%"
          ],
          [
            "Tropical Rainforest",
            "8,800",
            "3.3%",
            "22.0%"
          ],
          [
            "Open Ocean",
            "500",
            "65.0%",
            "24.4%"
          ],
          [
            "Desert & Semi-Desert",
            "350",
            "3.5%",
            "0.9%"
          ]
        ]
      },
      "coach": "观察表格第 2 列（Mean NPP）与第 3 列（% Surface Area）如何相乘决定第 4 列（% Global NPP）：开阔大洋依靠哪个维度逆袭夺冠？",
      "options": [
        "Open ocean surface waters contain the highest concentrations of dissolved nitrogen and phosphorus of any aquatic biome.",
        "Open ocean phytoplankton perform photosynthesis without losing any energy to cellular respiration.",
        "Estuaries and coral reefs lack sunlit photic zones because of extreme water depth.",
        "Although nutrient scarcity keeps open-ocean NPP low per square meter, its vast surface area (65% of Earth) produces the largest cumulative global productivity."
      ],
      "correct": 3,
      "explanation": "【答案：D】数据显示，开阔大洋单位面积平均 NPP 仅为 500 kcal/m²/yr（远低于河口珊瑚礁的 9,000 与热带雨林的 8,800），但其覆盖地球总面积高达 65.0%，巨大的总面积乘以低单产后，仍贡献了全球总 NPP 的 24.4%，超过面积仅占 0.4% 的河口与珊瑚礁。\n• 排错 A：开阔大洋表层水体养分匮乏，这正是其单位面积 NPP 很低的原因。\n• 排错 B：浮游植物同样进行细胞呼吸消耗能量。\n• 排错 C：河口与珊瑚礁水体极浅、透光充足，单产高达 9,000 kcal/m²/yr。"
    }
  ],
  "environmental-science:1.9": [
    {
      "term": "Conservation of Matter During Decomposition",
      "translation": "分解过程中的物质守恒",
      "skill": "1.B",
      "rule": "物质守恒：枯木分解不会消灭原子，分解者将其转化为 CO₂、H₂O 与无机养分返还环境并重新进入生产者。",
      "stem": "When a massive oak tree dies and falls to the floor of a temperate seasonal forest, fungi and soil bacteria gradually decompose its trunk over several decades until no wood remains visible. Which statement accurately describes what happens to the carbon and nitrogen atoms originally contained in the oak tree?",
      "clue": "what happens to the carbon and nitrogen atoms originally contained in the oak tree",
      "coach": "依据 ENG-1.B.2（生物地球化学循环体现物质守恒定律）：树干“消失不见”不代表原子被毁灭，它们转化为哪些气体或土壤离子去往了哪里？",
      "options": [
        "The atoms are conserved and converted by decomposers into inorganic forms—such as atmospheric CO₂ and soil ammonium/nitrate—that can be reused by new producers.",
        "The atoms are permanently destroyed and converted into pure thermal energy that radiates out of the atmosphere.",
        "The carbon atoms are transformed into phosphorus atoms to replenish weathered bedrock.",
        "The atoms remain permanently locked outside biogeochemical cycles once the tree stops performing photosynthesis."
      ],
      "correct": 0,
      "explanation": "【答案：A】依据物质守恒定律（ENG-1.B.2），生态系统中的原子既不产生也不消失。真菌与土壤细菌通过呼吸与分解作用将橡木中的有机碳和有机氮转化为大气 CO₂ 与土壤 NH₄⁺/NO₃⁻ 等无机养分，重新进入碳、氮循环供新生生产者同化利用。\n• 排错 B：常规生物化学过程遵守质量守恒，原子不会被彻底消灭转化为纯热能。\n• 排错 C：化学与生物反应不改变原子核种类，碳原子不能变为磷原子。\n• 排错 D：分解作用恰恰把养分重新释放回生物地球化学循环中。"
    },
    {
      "term": "Assigning Trophic Levels in an Aquatic Community",
      "translation": "水生群落营养级判定",
      "skill": "1.A",
      "rule": "生产者 = 第 1 营养级（TL1）；初级消费者 = TL2；次级消费者 = TL3；三级消费者 = TL4。",
      "stem": "In a coastal marine community, sunlit phytoplankton are consumed by microscopic herbivorous zooplankton, which are eaten by small schooling anchovies, which in turn are preyed upon by ospreys. Which organism occupies the third trophic level in this ecosystem?",
      "clue": "occupies the third trophic level in this ecosystem",
      "coach": "从生产者起严格数编号：TL1 = 生产者，TL2 = 初级消费者，TL3 = 次级消费者！切记不要把“第三营养级”错当成“三级消费者”。",
      "options": [
        "Herbivorous zooplankton",
        "Small schooling anchovies",
        "Ospreys",
        "Sunlit phytoplankton"
      ],
      "correct": 1,
      "explanation": "【答案：B】逐级标定营养级编号：\n• 第 1 营养级（生产者 / Producers）：浮游植物（phytoplankton）。\n• 第 2 营养级（初级消费者 / Primary consumers）：植食性浮游动物（zooplankton）。\n• 第 3 营养级（次级消费者 / Secondary consumers）：小鳀鱼（small schooling anchovies）。\n• 第 4 营养级（三级消费者 / Tertiary consumers）：鱼鹰（ospreys）。\n因此占据第三营养级的是小鳀鱼。\n• 排错 A：浮游动物属于第 2 营养级。\n• 排错 C：鱼鹰是三级消费者，但属于第 4 营养级（高频陷阱！）。\n• 排错 D：浮游植物属于第 1 营养级。"
    },
    {
      "term": "Sealed Terrarium & Laws of Thermodynamics",
      "translation": "密闭生态瓶与热力学定律",
      "skill": "1.C",
      "rule": "物质封闭可循环，能量开放必耗散：光照维持连续高品位能量输入，暗处因热力学第二定律耗尽可用能而崩溃。",
      "stem": "A completely sealed, airtight glass terrarium containing moist soil, mosses, decomposers, water, and air survives for over ten years on a sunny windowsill without any matter being added or removed. However, if an identical sealed terrarium is placed inside a completely dark closet, all plants die within weeks. Which pair of principles best explains both observations?",
      "clue": "survives for over ten years on a sunny windowsill without any matter being added or removed",
      "coach": "拆解两个现象：① 为何不加水和养分也能活十年？（物质特性）；② 为何放进黑柜子几周就死？（能量特性与热力学第二定律）。",
      "options": [
        "Both energy and matter cycle indefinitely inside the terrarium, but darkness freezes all water molecules.",
        "Matter flows one way through the glass walls, while energy is conserved without heat loss inside living plants.",
        "Decomposers break down dead organic matter from all trophic levels, recycling inorganic N and P back into soil and water for producers.",
        "Decomposers create new solar energy in sunlight, but stop producing matter in darkness."
      ],
      "correct": 2,
      "explanation": "【答案：C】密闭生态瓶完美浓缩了地球生物圈的运行原理：水、碳、氧、氮等物质被封闭在瓶内，通过光合作用、呼吸作用与微生物分解实现闭环循环（物质守恒，ENG-1.B.2）；然而可用能量在每次生物转化中均依据热力学第二定律以不可复用的热能形式散失至瓶外，因此必须持续接收穿透玻璃的太阳光能（ENG-1.B.1），一旦移入暗处切断能量输入，系统迅速崩溃。\n• 排错 A：能量不能循环，且暗处不会使水结冰。\n• 排错 B：玻璃密闭隔绝了物质进出，且生物代谢必有热耗散。\n• 排错 D：分解者不能创造太阳能，也不可能无中生有创造物质。"
    }
  ],
  "environmental-science:1.10": [
    {
      "term": "Second Law of Thermodynamics in Trophic Transfers",
      "translation": "热力学第二定律与营养级能量衰减",
      "skill": "1.B",
      "rule": "热力学第二定律决定能量转化必以细胞呼吸热能大量耗散（~90%），导致食物链很少超过 4–5 个营养级。",
      "stem": "In most terrestrial ecosystems, food chains rarely extend beyond four or five trophic levels, and top predators have far smaller total population biomass than primary producers. Which principle best explains why so little energy reaches the highest trophic levels?",
      "clue": "best explains why so little energy reaches the highest trophic levels",
      "coach": "回忆 ENG-1.C.2：哪一条物理学基本定律解释了能量在每次生物转化中都会大量降级为不可再利用的热能？",
      "options": [
        "According to the Second Law of Thermodynamics, each energy conversion during cellular respiration dissipates most usable chemical energy as low-quality heat, leaving insufficient energy to support additional trophic levels.",
        "According to the Law of Conservation of Matter, carbon and nitrogen atoms are permanently destroyed after passing through three consumers.",
        "According to the First Law of Thermodynamics, apex predators create new energy faster than producers can absorb sunlight.",
        "Top predators cannot perform cellular respiration and therefore cannot utilize organic molecules from secondary consumers."
      ],
      "correct": 0,
      "explanation": "【答案：A】依据 CED（ENG-1.C.2）与热力学第二定律，能量每向上传递一个营养级，绝大部分（约 90%）通过生物体细胞呼吸和代谢转化耗散为低品位热能（及未摄食/未消化部分），仅有约 10% 储存为新生物量。经过 3–4 次递减后，剩余可用能量已不足以维持更高营养级的稳定种群。\n• 排错 B：原子严格守恒，不会在营养级传递中被消灭。\n• 排错 C：热力学第一定律指出能量不能被凭空创造。\n• 排错 D：所有动物包括顶级捕食者均通过细胞呼吸分解有机物获取 ATP。"
    },
    {
      "term": "Energy Pyramid & 10% Rule Calculation",
      "translation": "能量金字塔与十分之一法则计算",
      "skill": "6.C",
      "rule": "沿能量金字塔每上升 1 个营养级乘以 0.10：25,000 → 2,500 → 250 → 25 kcal/m²/yr。",
      "stem": "Refer to the ecological energy pyramid below for a temperate grassland ecosystem. Producers store 25,000 kcal/m²/yr of net primary productivity, primary consumers receive 2,500 kcal/m²/yr, and secondary consumers receive 250 kcal/m²/yr. Assuming the 10% rule holds consistently at every trophic transfer, how much energy is available to the tertiary consumers represented by the question mark?",
      "clue": "Assuming the 10% rule holds consistently at every trophic transfer, how much energy is available to the tertiary consumers",
      "figure": "apes-fig-energy-pyramid",
      "coach": "观察能量金字塔从底层到顶层的递减规律：次级消费者（Secondary Consumers）已知为 250 kcal/m²/yr，向上再跨 1 级到达三级消费者（Tertiary Consumers）应乘以多少？切记确认跨级次数与单位。",
      "options": [
        "2.5 kcal/m²/yr",
        "25 kcal/m²/yr",
        "225 kcal/m²/yr",
        "2,250 kcal/m²/yr"
      ],
      "correct": 1,
      "explanation": "【答案：B】依据能量金字塔数据与十分之一法则（Eₙ = E₁ × 0.10ⁿ⁻¹）逐步核算：\n• 生产者（TL1）= 25,000 kcal/m²/yr\n• 初级消费者（TL2）= 25,000 × 0.10 = 2,500 kcal/m²/yr\n• 次级消费者（TL3）= 2,500 × 0.10 = 250 kcal/m²/yr\n• 三级消费者（TL4）= 250 × 0.10 = 25 kcal/m²/yr（等价于 25,000 × 0.10³ = 25 kcal/m²/yr）。\n• 排错 A：2.5 kcal/m²/yr 错误多除以了一次 10（对应第 5 营养级而非第 4 营养级）。\n• 排错 C：225 kcal/m²/yr 是次级消费者向三级消费者传递过程中“损失掉的 90% 能量”（250 × 0.90），而非三级消费者获得的能量。\n• 排错 D：2,250 kcal/m²/yr 是初级到次级消费者间损失的 90% 能量（2,500 × 0.90）。"
    },
    {
      "term": "Calculating Actual Trophic Efficiency from Field Data",
      "translation": "依据野外实测数据计算实际传递效率",
      "skill": "6.C",
      "rule": "有实测数据时切勿盲选 10%：实际传递效率 η = (高一营养级能量 / 低一营养级能量) × 100%。",
      "stem": "Ecologists measured actual annual energy production across four trophic levels in a clear freshwater spring ecosystem, obtaining the data below. Based on these measurements, what is the actual ecological efficiency of energy transfer from producers to primary consumers in this ecosystem?",
      "clue": "actual ecological efficiency of energy transfer from producers to primary consumers",
      "table": {
        "columns": [
          "Trophic Level",
          "Measured Energy Production (kcal/m²/yr)"
        ],
        "rows": [
          [
            "Producers (Aquatic plants & algae)",
            "20,000"
          ],
          [
            "Primary Consumers (Herbivorous insects & snails)",
            "3,200"
          ],
          [
            "Secondary Consumers (Small predatory fish)",
            "384"
          ],
          [
            "Tertiary Consumers (Large bass & turtles)",
            "24"
          ]
        ]
      },
      "coach": "不要直接套 10% 经验值！从表格中提取 Primary Consumers（3,200）和 Producers（20,000）的实测数值，用 (高一级 / 低一级) × 100% 精确计算。",
      "options": [
        "6.25%",
        "10.0%",
        "12.0%",
        "16.0%"
      ],
      "correct": 3,
      "explanation": "【答案：D】根据实际生态传递效率公式代入表中数据：\n• η（Producers → Primary Consumers）= (3,200 kcal/m²/yr ÷ 20,000 kcal/m²/yr) × 100% = 0.16 × 100% = 16.0%。\n在真实生态系统中，传递效率通常分布在 5%–20% 之间，10% 法则只是均值近似。\n• 排错 A：6.25% 是次级消费者到三级消费者的传递效率（24 / 384 = 0.0625）。\n• 排错 B：10.0% 是未看实测数据而盲目套用近似法则的陷阱选项。\n• 排错 C：12.0% 是初级消费者到次级消费者的传递效率（384 / 3,200 = 0.12）。"
    }
  ],
  "environmental-science:1.11": [
    {
      "term": "Food Web Arrow Direction & Multi-Level Omnivores",
      "translation": "食物网箭头方向与杂食动物跨营养级判定",
      "skill": "2.A",
      "rule": "箭头由被食者指向摄食者；同时取食生产者（浆果）与初级消费者（兔/鼠）的杂食动物兼具初级和次级消费者身份。",
      "stem": "The table below lists the primary diets of five organisms living in a temperate meadow food web. Based on these feeding relationships, which organism occupies BOTH the primary consumer and secondary consumer trophic levels, and how should arrows be drawn in a diagram of this food web?",
      "clue": "which organism occupies BOTH the primary consumer and secondary consumer trophic levels, and how should arrows be drawn",
      "table": {
        "columns": [
          "Organism",
          "Primary Energy / Food Source"
        ],
        "rows": [
          [
            "Grass & Wild Berries",
            "Sunlight (photosynthesis)"
          ],
          [
            "Eastern Cottontail Rabbit",
            "Grass & Wild Berries"
          ],
          [
            "Field Mouse",
            "Grass"
          ],
          [
            "Red Fox",
            "Wild Berries, Eastern Cottontail Rabbit, Field Mouse"
          ],
          [
            "Great Horned Owl",
            "Eastern Cottontail Rabbit, Field Mouse"
          ]
        ]
      },
      "coach": "逐行追踪每类动物的食物来源属于哪个营养级：哪一种动物既直接吃生产者（初级消费者），又吃植食动物（次级消费者）？同时牢记食物网箭头指向能量流向！",
      "options": [
        "Red Fox; arrows should point from Wild Berries, Eastern Cottontail Rabbit, and Field Mouse toward the Red Fox to show energy and matter flow.",
        "Red Fox; arrows should point from the Red Fox toward Wild Berries, Eastern Cottontail Rabbit, and Field Mouse to show predation.",
        "Great Horned Owl; arrows should point from the Great Horned Owl toward the Eastern Cottontail Rabbit and Field Mouse.",
        "Eastern Cottontail Rabbit; arrows should point from the Eastern Cottontail Rabbit toward Grass & Wild Berries."
      ],
      "correct": 0,
      "explanation": "【答案：A】根据表格分析取食路径：\n• 路径 1：Wild Berries（生产者）→ Red Fox（初级消费者，TL2）。\n• 路径 2：Grass（生产者）→ Rabbit / Field Mouse（初级消费者）→ Red Fox（次级消费者，TL3）。\n因此赤狐（Red Fox）作为杂食动物同时占据初级消费者与次级消费者两个层级；且依据 ENG-1.D.1，食物网箭头必须从被食者指向摄食者（Berries / Rabbit / Mouse → Red Fox），表示能量与物质的传递方向。\n• 排错 B：箭头方向画反了。\n• 排错 C：大雕鸮仅捕食植食动物（兔、鼠），仅为次级消费者，且箭头方向错误。\n• 排错 D：棉尾兔只吃植物（仅为初级消费者），且箭头方向画反。"
    },
    {
      "term": "Role of Detritivores and Decomposers",
      "translation": "食碎屑动物与分解者在食物网中的功能",
      "skill": "1.A",
      "rule": "分解者（细菌、真菌）将死亡有机体矿化为土壤无机养分（NH₄⁺、NO₃⁻、PO₄³⁻）；分解受阻将导致落叶堆积与生产者养分枯竭。",
      "stem": "An accidental chemical spill severely reduced populations of soil decomposers (bacteria and fungi) across a forested valley without immediately harming living trees or herbivores. Which long-term consequence is most likely to occur in this forest food web?",
      "clue": "severely reduced populations of soil decomposers (bacteria and fungi) across a forested valley",
      "coach": "依据 CED ENG-1.D.1 思考分解者（decomposers）的核心生态服务：缺少细菌与真菌分解枯枝落叶和动物遗体，土壤中的可吸收矿质养分会如何变化？",
      "options": [
        "Primary productivity will double because decomposers will no longer compete with trees for sunlight.",
        "Dead organic matter will accumulate on the forest floor and fewer inorganic nutrients will return to the soil, eventually reducing primary productivity.",
        "Herbivores will switch directly to photosynthesis to replace missing soil microbes.",
        "Energy transfer efficiency between herbivores and carnivores will increase from 10% to 90%."
      ],
      "correct": 1,
      "explanation": "【答案：B】依据 CED（ENG-1.D.1），食碎屑动物与分解者在食物链和食物网中承担着将死亡有机物分解并将矿质养分（如 NH₄⁺、NO₃⁻、PO₄³⁻）归还土壤的关键功能。一旦土壤细菌和真菌大幅减少，枯枝落叶与尸体将在地表大量堆积，养分循环受阻，导致土壤可用矿质养分匮乏，长期必然降低植物初级生产力并波及整个食物网。\n• 排错 A：土壤分解者不与树木竞争阳光，缺少分解者反而会削弱而非提高生产力。\n• 排错 C：异养食草动物无法进行光合作用。\n• 排错 D：分解者数量变化不能改变受热力学第二定律制约的营养级 10% 能量传递效率。"
    },
    {
      "term": "Top-Down Trophic Cascade",
      "translation": "移除关键捕食者的营养级联效应",
      "skill": "2.B",
      "rule": "自上而下交替级联：移除海獭（顶级捕食者 ↓）→ 海胆失去天敌暴增（初级消费者 ↑）→ 巨藻林被啃噬殆尽（生产者 ↓）。",
      "stem": "In North Pacific coastal waters, sea otters prey heavily on herbivorous sea urchins, which graze on giant kelp forests that provide food and shelter for many reef fish species. When heavy hunting nearly eliminated sea otters along parts of the coast, which cascading sequence of changes occurred in the marine food web?",
      "clue": "When heavy hunting nearly eliminated sea otters along parts of the coast",
      "coach": "画出三层链条：Kelp（生产者）→ Sea Urchins（初级消费者）→ Sea Otters（关键捕食者）。将顶层 Sea Otters 标记为 ↓，按交替正负号规则推演下面两层！",
      "options": [
        "Sea urchin populations collapsed due to starvation, allowing giant kelp forests to overgrow the entire ocean surface.",
        "Giant kelp populations increased immediately while reef fish biodiversity doubled without otter predation.",
        "Sea urchin populations surged due to reduced predation, leading to intense overgrazing that devastated giant kelp forests and reduced habitat for reef fish.",
        "Primary productivity remained unchanged because removing a top predator affects only organisms at the same trophic level."
      ],
      "correct": 2,
      "explanation": "【答案：C】这是生态学最经典的自上而下营养级联（top-down trophic cascade，ENG-1.D.2）：海獭（关键捕食者）几乎被捕尽（↓）→ 解除对海胆的捕食控制，海胆种群暴增（↑）→ 海胆过度啃食巨藻林导致巨藻生产者大面积崩溃（↓）→ 依赖巨藻庇护与觅食的岩礁鱼类失去栖息地并随之减少。\n• 排错 A：移除天敌不会使海胆饿死，反而导致海胆激增。\n• 排错 B：巨藻因海胆激增而遭到破坏而非增长。\n• 排错 D：移除顶级关键捕食者会逐级波及整个食物网直至最底层的生产者。"
    }
  ],
  "environmental-science:2.1": [
    {
      "term": "Species Richness vs. Species Evenness",
      "translation": "物种丰富度与均匀度对比",
      "skill": "5.C",
      "rule": "丰富度看“种数 S”，均匀度看“比例是否均衡”；S 相同时均匀度高者整体多样性与恢复力更强。",
      "stem": "Ecologists surveyed tree populations in two temperate forest plots of equal area, recording the number of individuals of each tree species in the table below. Based on the data, which plot has higher overall biodiversity and is more likely to recover from a species-specific fungal blight?",
      "clue": "more likely to recover from a species-specific fungal blight",
      "table": {
        "columns": [
          "Tree Species",
          "Plot A (Individuals)",
          "Plot B (Individuals)"
        ],
        "rows": [
          [
            "Red Maple",
            "52",
            "176"
          ],
          [
            "White Oak",
            "48",
            "8"
          ],
          [
            "American Beech",
            "50",
            "8"
          ],
          [
            "Sugar Maple",
            "50",
            "8"
          ],
          [
            "Total Trees",
            "200",
            "200"
          ]
        ]
      },
      "coach": "先对比两个样方的物种丰富度（S 各为多少？），再观察每种树木在 200 棵总株数中的占比（species evenness）。想想如果真菌只专一侵染 Red Maple，哪个样方会瞬间塌方？",
      "options": [
        "Plot B, because its dominant Red Maple population provides greater genetic diversity across the forest.",
        "Plot A, because both plots have the same species richness (4), but Plot A has much higher species evenness, increasing overall diversity and resilience.",
        "Plot B, because having 176 individuals of one species guarantees higher species richness than Plot A.",
        "Both plots have identical biodiversity and recovery potential because both contain exactly 4 tree species and 200 total trees."
      ],
      "correct": 1,
      "explanation": "【答案 B】两个样方均含 4 个树种（species richness S = 4）且总株数均为 200 棵。但 Plot A 各树种占比极为均衡（26%、24%、25%、25%），物种均匀度（species evenness）极高；Plot B 则由 Red Maple 单一物种占 88%（176/200），其余三种各仅占 4%。因此 Plot A 整体物种多样性更高，即使某种树遭专一真菌侵染，其余树种也能维持森林结构与恢复力（ERT-2.A.3、2.A.5）。排错：A 错把单物种高数量等同于高遗传多样性且忽略单作脆弱性；C 错把个体数当物种丰富度（两者 S 均为 4）；D 忽略了物种均匀度这一核心维度。"
    },
    {
      "term": "Population Bottleneck & Genetic Diversity",
      "translation": "种群瓶颈效应与遗传多样性丧失",
      "skill": "1.B",
      "rule": "种群瓶颈虽可恢复“数量”，却难以恢复已流失的“等位基因多样性”。",
      "stem": "During the nineteenth century, intensive commercial hunting reduced the northern elephant seal population to roughly 20 individuals. Although strict legal protections have allowed the population to rebound to over 200,000 individuals today, conservation biologists remain concerned that a novel marine virus could still devastate the species. Which ecological principle best explains this ongoing vulnerability?",
      "clue": "reduced the northern elephant seal population to roughly 20 individuals",
      "coach": "关注关键线索“从数万锐减到约 20 只，后来又恢复到 20 万只”。回顾 ERT-2.A.2：这种极端缩减事件叫什么？它对基因库造成的长期后遗症是什么？",
      "options": [
        "The rapid rebound to 200,000 seals exhausted ocean fish stocks, lowering species richness across the marine food web.",
        "Legal protection converted northern elephant seals from generalist marine predators into strict habitat specialists.",
        "Large populations accumulate harmful mutations faster than small populations, making recovered species less resistant to viruses.",
        "The historical population bottleneck severely reduced genetic diversity, leaving few distinct alleles to confer resistance to new environmental stressors."
      ],
      "correct": 3,
      "explanation": "【答案 D】19 世纪捕猎将北象海豹压缩至约 20 只，构成典型的种群瓶颈效应（population bottleneck）。大量等位基因随被捕杀个体永久丧失，即便如今数量回升至 20 万只，所有后代仍源于极少数祖先，遗传多样性极低。根据 ERT-2.A.2，低遗传多样性使种群缺乏能够抵御新型病毒或环境胁迫的变异基因型。排错：A 偏离题干“为何易受新型病毒重创”的遗传机制；B 法律保护不会把物种从广适种变为专性种；C 与演化遗传学相反，大种群通常维持更高遗传变异与适应潜力。"
    },
    {
      "term": "Habitat Loss & Specialist vs. Generalist Sequence",
      "translation": "生境丧失对专性、大领地与广适性物种的冲击顺序",
      "skill": "1.C",
      "rule": "生境破碎或缩小时，专性物种与大领地物种首当其冲，广适性物种最后受波及。",
      "stem": "Expansion of highway corridors and suburban housing developments progressively fragments a large continuous temperate forest into small, isolated woodland patches. According to biodiversity principles, which pattern of wildlife decline is most likely to occur as habitat loss intensifies?",
      "clue": "fragments a large continuous temperate forest into small, isolated woodland patches",
      "coach": "紧扣 ERT-2.A.4 的先后顺序：生境碎片化同时带来“微生境减少”与“连续领地缩小”。哪两类物种最先撑不住？哪类物种最能暂时扛住？",
      "options": [
        "Specialist species with narrow niche requirements and species needing large territories decline first, followed later by generalist species.",
        "Generalist species decline first because they compete across too many habitats, while specialists thrive inside small isolated patches.",
        "Species with large territorial requirements increase in density because isolation protects them from interspecific competition.",
        "All native species decline at identical rates because habitat fragmentation reduces every species’ carrying capacity equally."
      ],
      "correct": 0,
      "explanation": "【答案 A】依据 APES CED（ERT-2.A.4），生境丧失与破碎化首先导致生态位狭窄、依赖特定食物或微环境的专性物种（specialist species）减少，同时严重压缩需要大片连续猎场或活动范围的大领地物种（large territorial requirements，如大型食肉兽）的种群数量；随着生境继续恶化，适应力较强的广适性物种（generalist species）才随之衰退。排错：B 将专性与广适性顺序完全颠倒；C 隔离与小斑块无法满足大领地物种的能量与繁殖需求，反而加速其衰退；D 不同生态位物种对生境缩减的敏感度差异极大，绝非同等速率下降。"
    }
  ],
  "environmental-science:2.2": [
    {
      "term": "Classifying Regulating Services",
      "translation": "识别调节服务（湿地与红树林）",
      "skill": "1.B",
      "rule": "凡是缓冲灾害、净化水气、固定碳源以维持环境稳定的功能，均属调节服务（Regulating）。",
      "stem": "Coastal mangrove forests trap suspended sediment from river runoff, dissipate wave energy during tropical cyclones, and sequester large quantities of carbon in waterlogged soils. Which category of ecosystem services do these three functions primarily represent?",
      "clue": "trap suspended sediment from river runoff, dissipate wave energy during tropical cyclones, and sequester large quantities of carbon",
      "coach": "这三项功能都不是人类直接砍伐或捕捞带走的实物，也不是旅游观光体验，而是红树林帮人类“挡风浪、滤泥沙、锁碳稳气候”。对应四大类中的哪一类？",
      "options": [
        "Provisioning services, because mangroves supply direct marketable commodities to coastal cities.",
        "Cultural services, because storm protection improves coastal aesthetics for tourists.",
        "Regulating services, because these natural processes moderate climate, water quality, and storm-surge hazards.",
        "Supporting services, because trapping sediment and blocking waves are forms of primary production."
      ],
      "correct": 2,
      "explanation": "【答案 C】截留悬浮泥沙（净化水质/控侵蚀）、削减台风风暴潮波能（防洪缓冲）与封存碳（气候调节）均属于稳定环境条件的自然过程，是典型的调节服务（regulating services，ERT-2.B.1）。排错：A 供给服务指木材、鱼虾等直接收获的实物产品；B 文化服务指游憩、美学、精神与科教价值；D 支持服务指光合作用、成土与养分循环等底层基础过程，截沙挡浪并非初级生产。"
    },
    {
      "term": "Anthropogenic Disruption & Dual Consequences",
      "translation": "人为破坏服务引发的生态与经济后果",
      "skill": "1.C",
      "rule": "破坏森林/湿地过滤功能→水体退化（生态后果）+ 净水工程费/旅游损失（经济后果）。",
      "stem": "Clear-cutting a steeply sloped forested watershed upstream of a municipal drinking-water reservoir causes severe soil erosion, heavy sediment loading, and turbid water. As a result, the city must spend $45 million to build a new water filtration plant while local kayaking and hiking tourism drops sharply. Which statement best describes the ecosystem services disrupted in this scenario?",
      "clue": "must spend $45 million to build a new water filtration plant while local kayaking and hiking tourism drops sharply",
      "coach": "紧扣题干里两条具体损失：一是需要新建 4,500 万美元净水厂（替代了森林原本的什么服务？），二是皮划艇和徒步旅游骤降（属于哪一类服务？）。",
      "options": [
        "Both regulating services (water purification and erosion control) and cultural services (recreation and tourism) were disrupted, generating ecological degradation and direct economic costs.",
        "Only provisioning services were disrupted, because clear-cutting eliminated the municipal drinking water supply entirely.",
        "Only supporting services were disrupted, because soil erosion prevents photosynthesis without affecting local economies.",
        "Cultural services improved while regulating services declined, offsetting the city’s $45 million filtration expense."
      ],
      "correct": 0,
      "explanation": "【答案 A】森林根系固土与地表过滤属于调节服务（regulating services），遭皆伐破坏后导致水库淤积浑浊（生态后果）并迫使城市斥资 4,500 万美元新建净水厂（替代成本经济后果）；同时皮划艇与徒步旅游锐减代表文化服务（cultural services）受损及旅游收入下滑，完整契合 ERT-2.C.1。排错：B 漏掉调节与文化服务，且供水并非彻底消失而是水质恶化；C 忽略调节/文化服务且错称不影响经济；D 与题干“tourism drops sharply”直接矛盾。"
    },
    {
      "term": "Calculating Lost Regulating Service Value",
      "translation": "调节服务经济损失定量计算",
      "skill": "6.C",
      "rule": "先按服务类别筛选表格行，再用“面积 × 单价和”进行量纲分析计算。",
      "stem": "A coastal county proposes draining 400 hectares of intact salt marsh to build a commercial marina. Environmental economists estimated the annual value per hectare of four ecosystem services provided by the marsh, as shown in the table below. What is the total annual economic value of ONLY the regulating services that would be lost if all 400 hectares are drained?",
      "clue": "ONLY the regulating services that would be lost if all 400 hectares are drained",
      "table": {
        "columns": [
          "Salt Marsh Ecosystem Service",
          "Annual Value ($ / ha·yr)"
        ],
        "rows": [
          [
            "Harvestable shellfish and baitfish stock",
            "$1,500"
          ],
          [
            "Storm-surge flood attenuation",
            "$4,200"
          ],
          [
            "Nitrogen and sediment water filtration",
            "$2,300"
          ],
          [
            "Birdwatching and kayaking ecotourism",
            "$1,000"
          ]
        ]
      },
      "coach": "切勿直接把四行全加！先把表格四项分别归入 Provisioning / Regulating / Cultural，只挑出属于 Regulating Services 的两项求和，再乘以 400 公顷。",
      "options": [
        "$920,000 per year",
        "$1,680,000 per year",
        "$3,600,000 per year",
        "$2,600,000 per year"
      ],
      "correct": 3,
      "explanation": "【答案 D】逐项归类：① 可捕捞贝类与饵鱼（$1,500/ha·yr）＝供给服务（Provisioning）；② 风暴潮防洪缓冲（$4,200/ha·yr）＝调节服务（Regulating）；③ 脱氮除沙水质过滤（$2,300/ha·yr）＝调节服务（Regulating）；④ 观鸟与皮划艇生态旅游（$1,000/ha·yr）＝文化服务（Cultural）。因此仅调节服务单位年价值 = $4,200 + $2,300 = $6,500/(ha·yr)。400 公顷总年损失 = 400 ha × $6,500/(ha·yr) = $2,600,000/yr（260 万美元/年）。排错：A 仅算了水质过滤（2,300 × 400）；B 仅算了防洪缓冲（4,200 × 400）；C 把四大项全部相加（9,000 × 400 = $3,600,000），掉入了忽略“ONLY the regulating services”的陷阱。"
    }
  ],
  "environmental-science:2.3": [
    {
      "term": "MacArthur–Wilson Equilibrium Graph Interpretation",
      "translation": "麦卡瑟–威尔逊模型平衡点判读",
      "skill": "2.B",
      "rule": "降线控距离（近上远下），升线控面积（小上大下）；大近交点 Z 的 S* 最高，小远交点 W 最低。",
      "stem": "The equilibrium model of island biogeography shown in the figure plots immigration rates and extinction rates as functions of species richness, yielding four equilibrium points labeled W, X, Y, and Z. Which labeled point represents a large island located close to the mainland, and why does it support the greatest equilibrium species richness?",
      "clue": "represents a large island located close to the mainland",
      "figure": "apes-fig-island-biogeo",
      "coach": "看图找两条特定曲线的交点：“近大陆（Near）”对应上面那条更高的迁入曲线，“大面积（Large）”对应下面那条更低的灭绝曲线。两条线交在最右侧的哪个字母？",
      "options": [
        "Point W, because isolation from the mainland prevents invasive predators from arriving while small size reduces competition.",
        "Point X, because high immigration near the mainland completely eliminates extinction on small islands.",
        "Point Y, because large area maximizes immigration rates even when an island lies far from the mainland.",
        "Point Z, because proximity to the mainland produces a high immigration rate and large island area produces a low extinction rate."
      ],
      "correct": 3,
      "explanation": "【答案 D】图中四个交点依次为：W＝小而远（Small & Far，迁入低、灭绝高，S* 最低）；X＝小而近（Small & Near，迁入高、灭绝高）；Y＝大而远（Large & Far，迁入低、灭绝低）；Z＝大而近（Large & Near，高迁入曲线与低灭绝曲线的交点，横坐标物种丰富度 S* 最高）。因此点 Z 对应大且近大陆的岛屿。排错：A 的 W 是小而远、物种最贫乏的岛；B 的 X 属于小岛，灭绝率很高而非消除灭绝；C 的 Y 虽为大岛但距大陆远，迁入率低而非最大化迁入率。"
    },
    {
      "term": "Evolution of Island Specialists & Invasive Generalists",
      "translation": "岛屿专性演化与广适入侵种威胁",
      "skill": "1.B",
      "rule": "岛屿食物与领地有限→逼出专性种；广适入侵种食谱宽繁殖快→碾压本土专性种。",
      "stem": "On an isolated Pacific archipelago, several native songbird species evolved highly specialized beaks adapted to feed exclusively on the nectar of single endemic flowering plants. Decades after cargo ships accidentally introduced an omnivorous generalist bird species from the mainland, multiple native songbird populations collapsed toward extinction. Which statement best explains this evolutionary and ecological pattern?",
      "clue": "evolved highly specialized beaks adapted to feed exclusively on the nectar of single endemic flowering plants",
      "coach": "紧扣 ERT-2.E.1 的两半句：为什么岛屿物种倾向演化成专性物种（specialists）？而当外来广适物种（generalists）闯入时又发生了什么？",
      "options": [
        "Abundant, unlimited resources on isolated islands prevent generalists from surviving, forcing invasive species to become specialists.",
        "Limited island resources such as food and territory favor the evolution of specialist species, which are easily outcompeted when generalist invasive species are introduced.",
        "Island isolation increases genetic diversity so rapidly that native birds lose the ability to compete with mainland species.",
        "Generalist invasive birds always cause primary succession on islands, removing the volcanic soil needed by endemic flowering plants."
      ],
      "correct": 1,
      "explanation": "【答案 B】依据 APES CED（ERT-2.E.1），大多数岛屿食物与领地资源有限，强烈竞争促使本土生物演化为占据精细生态位的专性物种（specialists）。一旦人类引入生态位宽、食性杂、繁殖快的广适性入侵物种（invasive generalists），入侵种能迅速抢占食物与空间，导致无法切换食物来源的本土专性种衰退甚至灭绝。排错：A 与事实相反，岛屿资源有限而非无限，且入侵种恰是广适种；C 隔离通常因奠基者效应降低而非急剧提高遗传多样性；D 入侵鸟类不会抹除土壤引发初生演替。"
    },
    {
      "term": "Analyzing Archipelago Species Richness Data",
      "translation": "群岛面积、距离与物种丰富度数据分析",
      "skill": "5.C",
      "rule": "控制变量两两比对表格：固定距离比面积（看灭绝效应），固定面积比距离（看迁入效应）。",
      "stem": "Biologists surveyed resident terrestrial bird species across four volcanic islands in the same climate zone, recording island area, distance from the nearest continental mainland, and observed bird species richness in the table below. Which conclusion is best supported by these data?",
      "clue": "recording island area, distance from the nearest continental mainland, and observed bird species richness",
      "table": {
        "columns": [
          "Island",
          "Area (km²)",
          "Distance to Mainland (km)",
          "Bird Species Richness (S)"
        ],
        "rows": [
          [
            "Alpha",
            "12",
            "180",
            "18"
          ],
          [
            "Beta",
            "15",
            "25",
            "42"
          ],
          [
            "Gamma",
            "240",
            "190",
            "55"
          ],
          [
            "Delta",
            "260",
            "20",
            "118"
          ]
        ]
      },
      "coach": "用控制变量法读表：先比 Alpha 与 Beta（面积几乎相同，距离差 7 倍），再比 Alpha 与 Gamma（距离几乎相同，面积差 20 倍），最后看极值 Alpha vs. Delta。",
      "options": [
        "Both greater island area and shorter distance to the mainland are associated with higher equilibrium bird species richness.",
        "Distance to the mainland has no measurable effect on bird species richness once island area exceeds 10 km².",
        "Smaller islands consistently support more bird species per island because they experience less competition.",
        "Island Gamma has fewer species than Island Delta solely because volcanic islands cannot support more than 60 bird species."
      ],
      "correct": 0,
      "explanation": "【答案 A】控制变量分析：① 面积相近时（Alpha 12 km² vs. Beta 15 km²），距大陆更近的 Beta（25 km）物种数从 18 增至 42；② 距离相近时（Alpha 180 km vs. Gamma 190 km），面积更大的 Gamma（240 km²）物种数从 18 增至 55；③ 又大又近的 Delta（260 km², 20 km）物种数最高达 118 种。数据完美印证了岛屿面积越大、距大陆越近，平衡物种丰富度越高（ERT-2.D.1、2.D.2）。排错：B 与 Beta(42) vs. Alpha(18) 及 Delta(118) vs. Gamma(55) 直接矛盾；C 小岛物种数明显更少；D Delta 同为火山岛却有 118 种鸟，显然不存在 60 种上限。"
    }
  ],
  "environmental-science:2.4": [
    {
      "term": "Interpreting Zone of Physiological Stress Data",
      "translation": "解读温度梯度与生理胁迫区数据",
      "skill": "5.B",
      "rule": "从最适区移入胁迫区→个体仍存活，但种群数量锐减、产卵繁殖成功率明显下滑。",
      "stem": "Fisheries biologists monitored adult rainbow trout abundance and spawning success across river sections differing in summer water temperature, recording the results below. If heated discharge from a nearby power plant raises a river reach from 14 °C to 20 °C during summer, which ecological response is most likely for the rainbow trout population in that reach?",
      "clue": "raises a river reach from 14 °C to 20 °C during summer",
      "table": {
        "columns": [
          "Summer Water Temp (°C)",
          "Adult Trout (per 100 m)",
          "Spawning Success"
        ],
        "rows": [
          [
            "4",
            "0",
            "None"
          ],
          [
            "8",
            "12",
            "Low"
          ],
          [
            "12",
            "48",
            "High"
          ],
          [
            "16",
            "52",
            "High"
          ],
          [
            "20",
            "15",
            "Low"
          ],
          [
            "24",
            "0",
            "None"
          ]
        ]
      },
      "coach": "先在表里把 12–16 °C（48–52 条，High）、8 °C 与 20 °C（12–15 条，Low）、4 °C 与 24 °C（0 条，None）分别对应到生态耐受三区，再看 14 °C → 20 °C 落入了哪个区。",
      "options": [
        "The trout population will remain at peak abundance because 20 °C lies within its optimal temperature range.",
        "All adult rainbow trout will suffer immediate 100% mortality because 20 °C lies in the zone of intolerance.",
        "The trout will enter the zone of physiological stress, surviving at reduced abundance with impaired growth and lower spawning success.",
        "The trout will rapidly increase spawning success to compensate for lower dissolved oxygen at 20 °C."
      ],
      "correct": 2,
      "explanation": "【答案 C】由数据表可知，虹鳟最适温度区为 12–16 °C（每百米 48–52 条、产卵成功率 High）；20 °C 时每百米仅剩 15 条且产卵成功率降至 Low，属于典型的生理胁迫区（zone of physiological stress）；24 °C 才归零进入不可耐受区（zone of intolerance）。因此水温由 14 °C 升至 20 °C 时，虹鳟并未全数立即死亡，而是陷入生理胁迫、数量缩减且繁殖受损。排错：A 把胁迫区当成了最适区；B 把胁迫区错判为 100% 致死的不可耐受区；D 生理胁迫降低而非提高繁殖成功率。"
    },
    {
      "term": "Individual vs. Species Ecological Tolerance",
      "translation": "个体与物种层次生态耐受范围差异",
      "skill": "1.B",
      "rule": "物种聚合了跨区域亚群的遗传变异，故物种耐受范围往往宽于单个个体。",
      "stem": "Chinook salmon inhabit coastal rivers stretching from central California to northern Alaska. Biologists observe that the Chinook salmon species as a whole tolerates a wider span of stream temperatures than any single individual salmon hatched in a cold Alaskan tributary. Which explanation best accounts for this difference?",
      "clue": "tolerates a wider span of stream temperatures than any single individual salmon",
      "coach": "紧扣 ERT-2.F.2 与 Unit 2.1 的遗传多样性联系：从加州到阿拉斯加的不同种群携带什么差异，使“整个物种”比“单条鱼”耐受范围更广？",
      "options": [
        "Ecological tolerance applies only to entire species and cannot be measured in individual organisms.",
        "Genetic variation among geographically distinct populations gives the species a broader combined tolerance range than any single individual’s genotype allows.",
        "Individual salmon in Alaska intentionally mutate their genes during migration to match California water temperatures.",
        "Warm California rivers contain higher dissolved oxygen than cold Alaskan streams, artificially widening species tolerance."
      ],
      "correct": 1,
      "explanation": "【答案 B】生态耐受范围同时适用于个体与物种（ERT-2.F.2）。单个个体仅携带一套基因型，其生理耐受宽度有限；而跨越加州至阿拉斯加的整个大麻哈鱼物种包含经过长期局地适应的多个亚群，种群间丰富的遗传变异共同构成了更宽广的物种级温度耐受范围。排错：A 违背 ERT-2.F.2（个体同样具有生态耐受范围）；C 违背进化原理，个体不能按需主动定向突变基因；D 违背物理常识，冷水比温水溶解更多 O₂。"
    },
    {
      "term": "Experimental Design for Salinity Tolerance",
      "translation": "实验设计：测定盐度生态耐受曲线",
      "skill": "4.B",
      "rule": "测定单一非生物因子的耐受范围时，该因子为自变量（IV），其余非生物因子必须保持恒定作为控制变量。",
      "stem": "To determine the salinity tolerance range of smooth cordgrass (Spartina alterniflora), a student grows identical cloned seedlings in five greenhouse tanks filled with water at 0, 10, 20, 35, and 50 parts per thousand (ppt) salinity for six weeks, measuring average dry biomass gained per plant while keeping temperature, sunlight duration, nutrient levels, and water flow rate identical across all tanks. Which statement correctly identifies the experimental variables and design purpose?",
      "clue": "keeping temperature, sunlight duration, nutrient levels, and water flow rate identical across all tanks",
      "coach": "按 APES FRQ 1 标准拆解实验要素：人为改变的梯度是自变量（IV），六周后测得的生长结果是因变量（DV），为什么必须固定温度、光照和流速？",
      "options": [
        "Dry biomass is the independent variable, salinity is the dependent variable, and fixed sunlight serves as the hypothesis.",
        "Temperature is the independent variable, salinity is a confounding variable, and dry biomass is the control group.",
        "Water flow rate is the dependent variable because smooth cordgrass alters estuarine salinity as it grows.",
        "Salinity is the independent variable, average dry biomass gained is the dependent variable, and holding other abiotic factors constant ensures growth differences are attributable to salinity alone."
      ],
      "correct": 3,
      "explanation": "【答案 D】本实验旨在测定盐度的生态耐受范围：人为设定的 5 个盐度梯度（0–50 ppt）是自变量（independent variable），测量的单株干生物量增量是因变量（dependent variable），而将温度、光照、养分和流速等其他非生物因子（ERT-2.F.1）保持恒定（controlled variables），是为了排除混杂变量干扰，确保生长差异确由盐度变化所致。排错：A 把自变量与因变量颠倒，且光照不是假设；B 温度是控制变量而非自变量；C 流速是固定控制条件，并非因变量。"
    }
  ],
  "environmental-science:2.5": [
    {
      "term": "Classifying Periodic, Episodic, and Random Disruptions",
      "translation": "辨析周期性、偶发性与随机性自然干扰",
      "skill": "1.A",
      "rule": "固定节律＝周期性（Periodic）；不规则复现＝偶发性（Episodic）；突发无律＝随机性（Random）。",
      "stem": "Earth system processes disrupt ecosystems across vastly different timescales. Which sequence correctly matches a periodic disruption, an episodic disruption, and a random disruption, in that order?",
      "clue": "periodic disruption, an episodic disruption, and a random disruption, in that order",
      "coach": "严格按题干顺序依次检验每个选项里的三个例子：第一个必须有固定可预测的规律周期，第二个反复发生但间隔不固定，第三个完全突发不可预测。",
      "options": [
        "A major volcanic eruption; daily coastal tides; an asteroid impact",
        "El Niño–driven drought; seasonal monsoon flooding; a submarine earthquake",
        "Seasonal monsoon flooding; El Niño–driven regional drought; a major volcanic eruption",
        "An asteroid impact; Milankovitch orbital cycles; seasonal river snowmelt"
      ],
      "correct": 2,
      "explanation": "【答案 C】季节性季风洪水（seasonal monsoon flooding）每年按固定季节节律发生，属周期性干扰（periodic）；厄尔尼诺引发的区域干旱（El Niño–driven drought）隔数年在 2–7 年不等间隔反复发生，属偶发性干扰（episodic）；大型火山喷发（major volcanic eruption）发生时间不可预测，属随机性干扰（random），与 ERT-2.G.2 完全吻合。排错：A 把火山喷发错排在周期性首位；B 把偶发的厄尔尼诺和周期的季风顺序颠倒；D 把随机的小行星撞击错当周期性，把周期性的米兰科维奇循环错当偶发性。"
    },
    {
      "term": "Glacial Ice Volume & Global Sea Level Trend",
      "translation": "古气候数据：冰川体积与海平面反向趋势",
      "skill": "5.A",
      "rule": "陆地冰川锁住淡水→冰川体积达峰时海平面探底，二者呈显著负相关。",
      "stem": "Paleoclimatologists reconstructed global mean temperature anomaly, continental glacial ice volume, and global sea level relative to present over the past 120,000 years, as shown in the table below. Which pattern is best supported by these data?",
      "clue": "continental glacial ice volume, and global sea level relative to present",
      "table": {
        "columns": [
          "Years Before Present",
          "Temp Anomaly (°C)",
          "Continental Ice Volume (10⁶ km³)",
          "Sea Level Relative to Present (m)"
        ],
        "rows": [
          [
            "120,000",
            "+1.0",
            "24",
            "+6"
          ],
          [
            "80,000",
            "−2.5",
            "46",
            "−45"
          ],
          [
            "20,000",
            "−6.0",
            "78",
            "−120"
          ],
          [
            "10,000",
            "−1.0",
            "36",
            "−35"
          ],
          [
            "0 (Pre-industrial)",
            "0.0",
            "27",
            "0"
          ]
        ]
      },
      "coach": "横向对比表中的 20,000 年前（冰期极盛）与 120,000 年前（末次间冰期）：温度、大陆冰川体积和海平面各自处于最高还是最低？谁和谁同向、谁和谁反向？",
      "options": [
        "Global sea level rose steadily throughout the entire 120,000-year record regardless of ice volume.",
        "Continental glacial ice volume and global sea level show an inverse relationship, with sea level reaching its minimum (−120 m) when glacial ice volume peaked at 20,000 years ago.",
        "Global sea level reached its highest level (+6 m) at 20,000 years ago because colder temperatures expanded glacial ice into ocean basins.",
        "Earth’s climate remained completely constant prior to human industrialization, with sea level changing only in the last 10,000 years."
      ],
      "correct": 1,
      "explanation": "【答案 B】表格清晰显示大陆冰川体积与全球海平面呈反向关系（ERT-2.G.4）：距今 20,000 年末次盛冰期降温至 −6.0 °C，大陆冰川体积升至峰值 78 × 10⁶ km³，大量水体滞留陆地使海平面降至最低点 −120 m；而距今 120,000 年较温暖时冰川体积最小（24 × 10⁶ km³），海平面高达 +6 m。排错：A 忽视 120,000 至 20,000 年间海平面大幅下降的趋势；C 把 120,000 年前和 20,000 年前数据张冠李戴；D 与表格呈现的自然气候与海平面剧烈波动直接矛盾（ERT-2.G.3）。"
    },
    {
      "term": "Calculating Post-Glacial Sea-Level Rise Rate",
      "translation": "冰川消融期海平面上升速率计算",
      "skill": "6.C",
      "rule": "上升量 = 终值 − 初值（注意负号），再乘 1,000 mm/m 后除以时间差。",
      "stem": "During post-glacial warming between 20,000 years ago and 10,000 years ago, melting continental ice sheets caused global sea level to rise from −120 meters to −35 meters relative to present day. What was the average rate of global sea-level rise during this 10,000-year period, expressed in millimeters per year (mm/yr)?",
      "clue": "rise from −120 meters to −35 meters relative to present day",
      "coach": "分三步验算：① 计算海平面上升了多少米（−35 − (−120)）；② 把米换算成毫米（1 m = 1,000 mm）；③ 除以总年数 10,000 yr。检查小数点！",
      "options": [
        "0.0085 mm/yr",
        "0.85 mm/yr",
        "15.5 mm/yr",
        "8.5 mm/yr"
      ],
      "correct": 3,
      "explanation": "【答案 D】海平面总上升量 ΔSL = (−35 m) − (−120 m) = +85 m。换算为毫米：85 m × 1,000 mm/m = 85,000 mm。时间跨度 Δt = 20,000 − 10,000 = 10,000 yr。平均上升速率 = 85,000 mm / 10,000 yr = 8.5 mm/yr。排错：A（0.0085）漏了将米换算为毫米（实际单位是 m/yr）；B（0.85）单位换算少乘了一个 10；C（15.5）误把 −120 与 −35 的绝对值相加（120 + 35 = 155 m）而非求差。"
    }
  ],
  "environmental-science:2.6": [
    {
      "term": "Natural Selection in Pesticide Resistance Data",
      "translation": "数据分析：跨世代农药抗性演化机制",
      "skill": "5.B",
      "rule": "抗药等位基因预先存在，喷药筛除敏感个体→抗药个体多繁殖→跨世代占比飙升。",
      "stem": "Agricultural researchers tracked the percentage of cotton bollworm moths carrying a heritable pyrethroid-resistance allele over four generations following the start of annual insecticide spraying, as shown in the table below. Which mechanism best explains the relationship between generation number and resistance frequency?",
      "clue": "carrying a heritable pyrethroid-resistance allele over four generations",
      "table": {
        "columns": [
          "Generation",
          "Resistant Moths (%)",
          "Susceptible Moths (%)"
        ],
        "rows": [
          [
            "0 (Pre-spray)",
            "4%",
            "96%"
          ],
          [
            "1",
            "14%",
            "86%"
          ],
          [
            "2",
            "35%",
            "65%"
          ],
          [
            "3",
            "62%",
            "38%"
          ],
          [
            "4",
            "84%",
            "16%"
          ]
        ]
      },
      "coach": "注意第 0 代（喷药前）就已经有 4% 的蛾子带有可遗传抗药等位基因！排除一切把抗药性说成“喷药后个体主动变异”或“习得行为遗传”的拉马克干扰项。",
      "options": [
        "Individual moths intentionally mutated their DNA upon contacting the spray so they could survive to adulthood.",
        "Moths that already carried the heritable resistance allele had higher survival and reproductive success under spraying, increasing the allele’s frequency across generations.",
        "Spraying caused susceptible adult moths to learn chemical avoidance and transmit that learned behavior genetically to their offspring.",
        "Annual spraying directly created identical resistance mutations in 80% of adult moths within a single generation."
      ],
      "correct": 1,
      "explanation": "【答案 B】喷药前（Generation 0）种群中已有 4% 个体天然携带可遗传抗药等位基因。喷洒杀虫剂构成强烈选择压力，敏感个体大量死亡，而原有抗药个体存活并繁殖出更多携带该等位基因的后代（差异繁殖成功率），导致抗药个体比例在 4 代内由 4% 攀升至 84%（ERT-2.H.1）。排错：A 生物不能按意愿主动定向突变；C 后天习得行为不会直接写入 DNA 遗传给后代；D 数据是跨 4 代渐进攀升（4%→14%→35%→62%→84%），且杀虫剂不会定向制造抗药突变。"
    },
    {
      "term": "Alter Behaviors, Move, or Perish Under Rapid Change",
      "translation": "快速环境变暖下受困物种的生存结局",
      "skill": "1.B",
      "rule": "环境变化快于基因适应，且无退路可迁徙、行为调整不足时，个体只能走向死亡或局地灭绝。",
      "stem": "American pikas are small, cold-adapted mammals restricted to cool alpine rockfields near the summits of isolated mountain ranges. As regional summer temperatures rise rapidly over several decades, pikas living at the highest peak have no cooler higher-elevation habitat to move into, and daytime heat increasingly exceeds their physiological threshold. According to ecological principles, what is the most likely outcome for this summit population?",
      "clue": "have no cooler higher-elevation habitat to move into",
      "coach": "套用 ERT-2.H.2 的三选一框架（alter behaviors, move, or perish）：这座山顶鼠兔种群已经退无可退（无法向上 move），升温又远快于小型孤立哺乳动物的演化速度，结局是什么？",
      "options": [
        "Individuals that cannot sufficiently alter their behavior to avoid heat stress will perish, risking local extirpation of the summit population.",
        "Every adult pika on the summit will genetically rewrite its fur-thickness genes within a single warm summer.",
        "Higher temperatures will immediately increase genetic diversity by forcing rapid evolution of heat-tolerant alleles.",
        "The isolated summit population will expand rapidly because warmer temperatures eliminate all mountain predators."
      ],
      "correct": 0,
      "explanation": "【答案 A】依据 ERT-2.H.2，环境变化（无论突发还是渐进）威胁生存时，个体必须改变行为（如躲入岩缝或改夜间活动）、迁徙（move）或死亡（perish）。由于高海拔山顶鼠兔已无更高更冷的生境可供迁徙，且孤立小种群难以在短短数十年内完成遗传适应，无法靠行为避暑的个体终将死亡，导致山顶种群局地灭绝。排错：B 单个成年个体不能在一个夏天内改写自身基因；C 热胁迫缩小种群反而降低遗传多样性，不会“迫使”定向产生耐热等位基因；D 违背鼠兔窄冷耐受与高热死亡的生态事实。"
    },
    {
      "term": "Quantifying Directional Selection Shift",
      "translation": "定量计算定向自然选择引发的性状占比变化",
      "skill": "6.C",
      "rule": "分别以灾前总样本与灾后存活总样本作分母计算占比，再求百分点差值。",
      "stem": "Before a severe drought eliminated soft-seeded plants on a Galápagos island, a survey of 600 medium ground finches found that 150 birds possessed large, deep beaks capable of cracking tough seeds. After the drought, only 200 finches survived, of which 120 had large, deep beaks. How did the proportion of large-beaked finches change after the drought, and what process does this shift represent?",
      "clue": "only 200 finches survived, of which 120 had large, deep beaks",
      "coach": "仔细核对两次调查的分母：干旱前是 150 / 600；干旱后存活总数只剩 200 只，所以大喙占比是 120 / 200！算出两个百分比并相减求增加的百分点（percentage points）。",
      "options": [
        "It rose from 25% to 35% (a 10-percentage-point increase) because small-beaked birds grew larger beaks during the drought.",
        "It rose from 20% to 60% (a 40-percentage-point increase) due to random genetic drift alone.",
        "It rose from 25% to 60% (a 35-percentage-point increase) due to natural selection favoring individuals with heritable large-beak traits suited to hard seeds.",
        "It fell from 25% to 20% (a 5-percentage-point decrease) because 120 out of the original 600 birds represents only 20%."
      ],
      "correct": 2,
      "explanation": "【答案 C】干旱前大喙雀比例 = 150 / 600 × 100% = 25%。干旱后总存活数为 200 只，其中大喙雀 120 只，故灾后比例 = 120 / 200 × 100% = 60%。占比上升了 60% − 25% = 35 个百分点（percentage points）。这是因为硬壳种子成为主要食物后，携带大而厚喙这一可遗传性状的个体存活率远高于小喙个体，构成经典定向自然选择（ERT-2.H.1）。排错：A 算错灾后比例且犯了个体喙变大的拉马克错误；B 算错初始比例（150/600 = 25% 而非 20%）且这不是随机漂变而是定向选择；D 误将灾前总数 600 作为灾后分母，忽略了存活种群基数已降至 200。"
    }
  ],
  "environmental-science:2.7": [
    {
      "term": "Primary vs. Secondary Succession Recovery Rate",
      "translation": "初生演替与次生演替速率差异机制",
      "skill": "1.B",
      "rule": "林火后土壤与种子库犹存→次生演替跳过漫长造土期；熔岩裸岩无土→初生演替极慢。",
      "stem": "Compare ecological recovery in two disturbed landscapes: Site 1 is a newly cooled basaltic lava field on a volcanic island, and Site 2 is a temperate pine forest burned by a severe crown wildfire. Why does Site 2 reach a mature forest community far more rapidly than Site 1?",
      "clue": "newly cooled basaltic lava field on a volcanic island, and Site 2 is a temperate pine forest burned by a severe crown wildfire",
      "coach": "先把 Site 1（冷却熔岩）与 Site 2（林火迹地）分别贴上初生/次生演替标签，再抓出二者最本质的起跑线差距——“有没有现成土壤”。",
      "options": [
        "Site 2 undergoes secondary succession because soil, organic matter, and dormant seed banks remain intact, bypassing the centuries-long stage of bedrock weathering by lichens and mosses required at Site 1.",
        "Site 2 undergoes primary succession because wildfire vaporizes all mineral bedrock and leaves behind fertile volcanic ash.",
        "Site 1 recovers slower solely because mature hardwood trees cannot grow on islands regardless of soil depth.",
        "Site 2 reaches climax faster because wildfires completely eliminate all pioneer weeds and allow shade-tolerant oaks to sprout immediately."
      ],
      "correct": 0,
      "explanation": "【答案 A】冷却熔岩场毫无土壤，必须经历初生演替（primary succession），依靠地衣和苔藓花费数百年至数千年风化岩石造土；而林火烧毁地上植被后，表土、土壤微生物与休眠种子库依然存在，触发次生演替（secondary succession），一年生草本先锋立即定殖，数十年至百余年即可恢复成熟森林（ERT-2.I.1）。排错：B 把林火错归为初生演替且林火不会气化基岩；C 海岛发育土壤后完全可长出成熟乔木；D 次生演替仍需经历杂草→灌木→喜光树→耐荫顶极林的顺序，不会直接跳过先锋阶段长出耐荫橡树。"
    },
    {
      "term": "Succession Trends in Biomass, Richness, and NPP",
      "translation": "数据分析：演替进程中的生物量、丰富度与 NPP",
      "skill": "5.C",
      "rule": "演替后期总生物量继续攀升，但 NPP 因庞大木质呼吸（R）增加而从中期峰值回落。",
      "stem": "Ecologists monitored an abandoned agricultural field in the eastern United States undergoing secondary succession for 150 years, recording species richness, total standing biomass, and net primary productivity (NPP) in the table below. Which conclusion best explains the contrasting trends in total biomass and NPP between Year 50 and Year 150?",
      "clue": "contrasting trends in total biomass and NPP between Year 50 and Year 150",
      "table": {
        "columns": [
          "Years Since Abandonment",
          "Dominant Vegetation",
          "Species Richness (S)",
          "Total Biomass (t/ha)",
          "NPP (t/ha·yr)"
        ],
        "rows": [
          [
            "2",
            "Annual weeds & grasses",
            "12",
            "8",
            "3.5"
          ],
          [
            "15",
            "Shrubs & young pines",
            "28",
            "45",
            "9.2"
          ],
          [
            "50",
            "Dense pine–hardwood mix",
            "44",
            "160",
            "11.8"
          ],
          [
            "150",
            "Mature oak–hickory forest",
            "49",
            "310",
            "8.4"
          ]
        ]
      },
      "coach": "盯紧表里 Year 50 到 Year 150：Total Biomass 从 160 涨到 310 t/ha（几乎翻倍），但 NPP 却从 11.8 降到了 8.4 t/ha·yr！回忆公式 NPP = GPP − R，老龄大树多出来的木头都在消耗什么？",
      "options": [
        "The field shifted from secondary succession to primary succession at Year 50, destroying the topsoil.",
        "Species richness collapsed between Year 50 and Year 150, preventing photosynthesis from occurring.",
        "NPP dropped because mature oak–hickory forests cease all gross primary productivity once their canopy closes.",
        "Woody biomass kept accumulating, while NPP fell because maintaining large standing biomass raised community respiration (R) relative to GPP."
      ],
      "correct": 3,
      "explanation": "【答案 D】表格完整呈现 ERT-2.J.2 规律：从第 2 年到第 150 年，群落物种丰富度（12→49）与总生物量（8→310 t/ha）持续攀升；而净初级生产力 NPP = GPP − R 在快速生长的第 50 年中期演替林达峰（11.8 t/ha·yr），至第 150 年成熟顶极林时回落至 8.4 t/ha·yr，原因在于庞大木质树干与根系使群落总细胞呼吸（R）大幅上升，抵消了更多光合产出。排错：A 农田弃耕全程均为次生演替，土壤在不断发育而非毁坏；B 物种丰富度从 44 升至 49，并未崩溃；C 顶极林光合作用（GPP）依然旺盛，并非停止。"
    },
    {
      "term": "Distinguishing Keystone vs. Indicator Species",
      "translation": "精准区分关键种与指示种",
      "skill": "1.A",
      "rule": "维系群落结构、移除即引发食物网塌缩＝关键种；敏感反映水质或空气状况＝指示种。",
      "stem": "During an ecological assessment of a Pacific coastal watershed, biologists document two notable organisms: (1) sea otters in nearshore kelp beds, whose removal allows sea urchin populations to explode and overgraze kelp forests into barren reefs; and (2) pollution-sensitive mayfly larvae in an inflowing freshwater creek, whose sudden disappearance alerts scientists to elevated nitrate runoff and low dissolved O₂. How are these two organisms correctly classified?",
      "clue": "allows sea urchin populations to explode and overgraze kelp forests into barren reefs",
      "coach": "分别拷问两个物种的角色：海獭是被移除后会引发整个海藻林崩溃的“结构支柱”；蜉蝣幼虫是凭消失向科学家报警水质变差的“环境哨兵”。分别叫什么种？",
      "options": [
        "Sea otters are an indicator species, and mayfly larvae are a keystone species.",
        "Both sea otters and mayfly larvae are pioneer species that initiate primary succession.",
        "Sea otters are a keystone species, and mayfly larvae are an indicator species.",
        "Sea otters are a generalist invasive species, and mayfly larvae are a climax species."
      ],
      "correct": 2,
      "explanation": "【答案 C】海獭通过捕食海胆压制过度啃食、维系整片海藻林生态系统与高生物多样性，对其群落结构具有不成比例的重大作用，是经典关键种（keystone species，ERT-2.I.2）；蜉蝣幼虫对低溶解 O₂ 与富营养化极其敏感，其存在或消失直接反映水体环境质量，是典型指示种（indicator species，ERT-2.I.3）。排错：A 把关键种与指示种完全颠倒；B 两者均非在无土裸岩上启动初生演替的先锋种；D 海獭是太平洋本土关键种而非入侵种，蜉蝣幼虫也并非演替顶极种。"
    }
  ],
  "environmental-science:3.1": [
    {
      "term": "Generalist vs. Specialist Advantage Under Disturbance",
      "translation": "环境干扰下的广适与狭适物种优势对比",
      "skill": "1.B",
      "rule": "生境剧变看食性与栖息地宽度——能换食谱与栖息地的广适种占优。",
      "stem": "Following a severe wildfire and subsequent suburban development along the edge of a temperate forest, researchers observe that raccoon populations increase while populations of a salamander species restricted to cool, moist old-growth leaf litter decline sharply. Which of the following best explains this difference in population outcomes?",
      "clue": "salamander species restricted to cool, moist old-growth leaf litter decline sharply",
      "coach": "先抓取两物种的生态位差异：浣熊（raccoon）食性杂且适应城郊边缘，而该蝾螈严格依赖凉爽湿润的老龄林凋落物层。紧扣 ERT-3.A.1 判断谁在变动生境中具优势。",
      "options": [
        "The salamander is a generalist species that requires high competition to maintain genetic diversity.",
        "The raccoon is a generalist species able to utilize diverse food sources and altered habitats, whereas the salamander is a specialist species vulnerable to habitat change.",
        "The raccoon is a specialist species whose narrow niche matches suburban lawns, whereas the salamander is an r-selected generalist.",
        "Wildfires permanently eliminate all primary productivity, preventing any specialist species from ever recolonizing any forest."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。根据 APES CED ERT-3.A.1，广适物种（generalist species）食性多样、栖息地耐受范围宽，因此在野火和城郊扩张等变化生境（changing habitats）中占据优势；该蝾螈严格局限于凉爽湿润的老龄林凋落物，是典型的狭适物种（specialist species），对微气候和生境变化高度敏感。排错：A 把蝾螈错判为广适种且逻辑错误；C 将浣熊和蝾螈的生态位类型完全颠倒；D 说法过于绝对（野火后次生演替可逐步恢复初级生产力）。"
    },
    {
      "term": "Identifying Extinction Vulnerability from Niche Data",
      "translation": "基于生态位数据表判别濒危风险最高的狭适物种",
      "skill": "5.C",
      "rule": "逐项比对数据表：食源最少 + 温域最窄 + 生境最单一 = 最极端狭适种。",
      "stem": "Biologists collected ecological niche data for four mammal species living in a mountain region projected to experience a 3°C warming trend and a fungal blight that threatens pine forests. Based on the data table, which species is most likely to experience the steepest population decline?",
      "clue": "projected to experience a 3°C warming trend and a fungal blight that threatens pine forests",
      "table": {
        "columns": [
          "Species",
          "Primary Food Sources (Count)",
          "Thermal Tolerance Range (°C)",
          "Suitable Habitat Types"
        ],
        "rows": [
          [
            "Species W",
            "14 (omnivorous)",
            "-10 to 36",
            "Forest, grassland, wetland, suburban"
          ],
          [
            "Species X",
            "8 (seeds, insects, berries)",
            "0 to 30",
            "Deciduous forest, pine forest, meadow"
          ],
          [
            "Species Y",
            "1 (pine cone seeds only)",
            "4 to 14",
            "High-elevation pine forest only"
          ],
          [
            "Species Z",
            "6 (grasses, shrubs, bark)",
            "-5 to 32",
            "Alpine meadow, pine forest, shrubland"
          ]
        ]
      },
      "coach": "对比表格中四个物种的三项指标（食物种类数、温度耐受带宽、栖息地类型），同时对照题干中的双重环境压力（升温 3°C + 松林真菌枯萎病）。",
      "options": [
        "Species W, because its wide thermal tolerance prevents it from adapting to mountain soils.",
        "Species X, because it consumes both seeds and insects across multiple habitats.",
        "Species Y, because its single food source, narrow thermal tolerance range, and sole reliance on pine forests make it an extreme specialist.",
        "Species Z, because consuming bark increases its exposure to fungal spores in grasslands."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。从数据表可见，Species Y 仅有 1 种食物来源（松果种子）、温度耐受区间最窄（仅 10°C 宽度，4–14°C）且仅栖息于高海拔松林，是典型的极端狭适物种（specialist）。当气候升温 3°C 且真菌枯萎病摧毁松林时，Species Y 既丧失唯一食物源又面临高温胁迫，种群降幅最大。排错：A（Species W）食性最杂、耐受范围最宽（46°C），是最典型广适种，最具韧性；B（Species X）与 D（Species Z）均有多种食源与备选生境，可转向阔叶林或草甸避险。"
    },
    {
      "term": "Targeted Conservation Solutions for Specialist Species",
      "translation": "狭适物种的针对性保护对策",
      "skill": "7.B",
      "rule": "狭适种保护不能靠泛化绿地，必须精准保全专属寄主生境与连通廊道。",
      "stem": "The Karner blue butterfly is a specialist species whose larvae feed exclusively on wild blue lupine plants growing in oak savanna ecosystems. As fire suppression and urban sprawl fragment oak savannas, the butterfly has become federally endangered. Which conservation strategy would most effectively support the recovery of this specialist population?",
      "clue": "whose larvae feed exclusively on wild blue lupine plants growing in oak savanna ecosystems",
      "coach": "紧扣狭适种对“唯一寄主植物 + 特定生态群落”的依赖，评估四个方案中哪一项直接恢复了野生羽扇豆（wild blue lupine）和橡树稀树草原生境。",
      "options": [
        "Planting nonnative ornamental turfgrass in suburban parks to increase overall green space.",
        "Eliminating all prescribed burns permanently so dense closed-canopy forests replace open savannas.",
        "Introducing a generalist predatory wasp to reduce competition among butterfly larvae.",
        "Restoring and connecting oak savanna patches using controlled burns to promote wild blue lupine growth under Endangered Species Act recovery plans."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。Karner blue butterfly 幼虫唯一食源是生长在开阔橡树稀树草原中的野生羽扇豆，而该植物需要周期性低强度林火（prescribed burns）抑制闭冠林木遮阴。依据《濒危物种法》（ESA）恢复并连通橡树草原斑块、实施计划烧除促进野生羽扇豆更新，才能从根本上挽救该狭适物种。排错：A 外来观赏草坪无法提供羽扇豆食源；B 长期禁火会导致林冠郁闭，反而扼杀喜光的野生羽扇豆；C 引入广适捕食性胡蜂会直接捕食蝴蝶幼虫，加剧灭绝风险。"
    }
  ],
  "environmental-science:3.2": [
    {
      "term": "Life-History Data Comparison (r vs. K)",
      "translation": "基于生活史数据表识别 K 选择物种",
      "skill": "5.A",
      "rule": "找最典型 K 选择 = 最晚成熟 + 最少后代 + 最长抚育 + 最长寿命。",
      "stem": "The table below summarizes life-history characteristics of four vertebrate species studied in a national park. Based on the data, which species exhibits the strongest K-selected reproductive strategy?",
      "clue": "which species exhibits the strongest K-selected reproductive strategy",
      "table": {
        "columns": [
          "Species",
          "Age at First Reproduction",
          "Average Offspring per Event",
          "Duration of Parental Care",
          "Average Lifespan"
        ],
        "rows": [
          [
            "Species 1",
            "0.2 years",
            "12",
            "2 weeks",
            "1.5 years"
          ],
          [
            "Species 2",
            "1 year",
            "400",
            "0 days",
            "4 years"
          ],
          [
            "Species 3",
            "11 years",
            "1",
            "4 years",
            "55 years"
          ],
          [
            "Species 4",
            "2 years",
            "5",
            "3 months",
            "8 years"
          ]
        ]
      },
      "coach": "对照 ERT-3.B.1 的 K 选择核心指标（晚熟、单次产仔极少、长期亲代抚育、长寿命），逐行筛查哪一行四项全中。",
      "options": [
        "Species 1, because it matures quickly and cares for its young for two weeks.",
        "Species 2, because producing 400 offspring guarantees survival near carrying capacity.",
        "Species 3, because it matures late, produces a single offspring per event, provides extended parental care, and has a long lifespan.",
        "Species 4, because it reproduces at two years of age and has moderate litter sizes."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。Species 3 直到 11 岁才首次繁殖、每次仅产 1 仔、提供长达 4 年的亲代抚育且平均寿命达 55 年，完全契合 CED ERT-3.B.1 对强 K 选择物种（如大象、大型灵长类）的界定。排错：A（Species 1）早熟短命，偏 r 选择；B（Species 2）单次产 400 个后代且零亲代抚育，是典型的 r 选择策略；D（Species 4）居中，不如 Species 3 典型。"
    },
    {
      "term": "Biotic Potential Definition",
      "translation": "生物潜能（Biotic Potential）概念辨析",
      "skill": "1.B",
      "rule": "Biotic potential = 理想无限制条件下的最大繁殖速率。",
      "stem": "A population of houseflies enters a newly constructed agricultural compost facility with abundant organic food, optimal warm temperatures, and no natural predators. Under these ideal conditions, the maximum rate at which the housefly population can reproduce is best described as its",
      "clue": "maximum rate at which the housefly population can reproduce",
      "coach": "抓住关键定语“ideal conditions（理想条件）”与“maximum rate ... reproduce（最大繁殖速率）”，直接匹配 ERT-3.B.3 的官方术语。",
      "options": [
        "biotic potential.",
        "carrying capacity.",
        "replacement-level fertility.",
        "environmental resistance."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 CED ERT-3.B.3，生物潜能（biotic potential）指种群在食物充足、无天敌、无空间限制等理想条件下所能达到的最大繁殖增长速率，r 选择物种（如家蝇）的生物潜能通常极高。排错：B（carrying capacity）是环境能长期维持的最大种群数量上限 K，而非最大繁殖速率；C（replacement-level fertility）是人类人口学中的更替生育水平；D（environmental resistance）是抑制种群达到生物潜能的所有限制因素总和。"
    },
    {
      "term": "Invasive Species Impact on K-Selected Natives",
      "translation": "r 选择入侵种对本土 K 选择物种的冲击机制",
      "skill": "1.C",
      "rule": "入侵种多 r 选择（爆发生长）；受害最深的是本土 K 选择（慢成熟少后代难恢复）。",
      "stem": "Zebra mussels—small freshwater bivalves that mature within one year and release up to one million eggs annually—were accidentally introduced into the Great Lakes via ballast water. Native freshwater pearly mussels, which require 6–10 years to mature and produce relatively few surviving young, subsequently declined by over 80%. Which statement best explains this ecological outcome?",
      "clue": "Zebra mussels—small freshwater bivalves that mature within one year and release up to one million eggs annually",
      "coach": "紧扣 CED ERT-3.B.5：辨别斑马贻贝（zebra mussels）与本土珍珠贻贝的生活史策略差异，以及为何 K 选择本土种最易遭受入侵物种毁灭性打击。",
      "options": [
        "Native pearly mussels are r-selected species that rely on frequent disturbances caused by ballast water.",
        "Most invasive species are K-selected organisms that outlive native r-selected species in polluted lakes.",
        "Zebra mussels exhibit low biotic potential, allowing them to coexist peacefully with native filter feeders.",
        "Invasive species are typically r-selected with high biotic potential, whereas slow maturation and low fecundity hinder native K-selected recovery."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。依据 CED ERT-3.B.5，绝大多数入侵物种（如斑马贻贝）属于 r 选择物种，具有极高生物潜能、早熟和多产卵优势，能迅速挤占滤食空间与浮游食物；而本土珍珠贻贝成熟慢（6–10 年）、有效繁殖率低，更偏 K 选择，一旦受到入侵物种竞争和附着窒息，极难迅速恢复种群。排错：A 把本土慢熟物种错说成 r 选择；B 颠倒了入侵种与本土种的 r/K 属性；C 错判斑马贻贝的生物潜能（百万卵量代表极高生物潜能）。"
    }
  ],
  "environmental-science:3.3": [
    {
      "term": "Interpreting Type I, II, and III Survivorship Curves",
      "translation": "读图解析 I/II/III 型存活曲线与生活史策略",
      "skill": "2.B",
      "rule": "图上 I 凸（K 选择晚死）、II 直线（对数轴恒定死亡率）、III 凹（r 选择早死）。",
      "stem": "Based on the survivorship curves shown in the graph above, which of the following statements accurately compares the populations represented by Curve I, Curve II, and Curve III?",
      "clue": "accurately compares the populations represented by Curve I, Curve II, and Curve III",
      "figure": "apes-fig-survivorship",
      "coach": "观察对数纵轴上的三条曲线形态：Curve I 顶部平缓末期陡降，Curve II 为对角直线，Curve III 初期骤降后期平缓。逐项对照 r/K 策略与死亡率特征。",
      "options": [
        "Curve I represents r-selected species that produce thousands of offspring with minimal parental care.",
        "Curve II indicates that the exact same number of individuals die during every age interval from birth to maximum lifespan.",
        "Curve III represents r-selected species experiencing high early-life mortality, whereas Curve I represents K-selected species with high juvenile survival due to extensive parental care.",
        "Curve III species always have shorter maximum lifespans than Curve I species because the x-axis measures absolute age in years."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。从存活曲线图可见，Curve III（凹形）在相对寿命早期急剧下降，表明幼年期死亡率极高，典型对应亲代投入极少的 r 选择物种；Curve I（凸形）在青壮年期存活率高，至老年期才陡降，典型对应亲代抚育投入高的 K 选择物种（CED ERT-3.C.2）。排错：A 把 Curve I 错当成 r 选择；B 掉入经典对数轴陷阱——对数纵轴上的直线代表恒定死亡率（比例），而非恒定死亡人数；D 错把横轴当绝对年数（实际上许多 Type III 乔木如红杉的绝对寿命远超人类）。"
    },
    {
      "term": "Applied Marine Type III Survivorship",
      "translation": "海洋无脊椎动物 III 型存活曲线应用",
      "skill": "1.C",
      "rule": "海量浮游幼体 + 极高早期捕食死亡 + 成体硬壳高存活 = Type III / r 选择。",
      "stem": "A single female Eastern oyster in Chesapeake Bay releases millions of microscopic larvae into the water column each summer. Over 99.9% of these larvae are consumed by filter feeders or fail to attach to suitable reef substrate, yet the few oysters that settle and develop thick calcified shells often survive for many years. Which combination of survivorship curve and reproductive strategy best describes the Eastern oyster?",
      "clue": "Over 99.9% of these larvae are consumed by filter feeders or fail to attach",
      "coach": "提取两个核心线索：① 释放数百万幼体且 99.9% 在早期死亡；② 少数长出厚壳的成体可多年存活。据此匹配对应的曲线类型与 r/K 策略。",
      "options": [
        "Type I survivorship curve and K-selected strategy",
        "Type II survivorship curve and K-selected strategy",
        "Type II survivorship curve and r-selected strategy",
        "Type III survivorship curve and r-selected strategy"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。美洲牡蛎一次释放数百万枚幼体、零亲代抚育且超过 99.9% 在幼体期夭折，仅极少数固着发育成厚壳成体后死亡率显著降低，这是经典的 Type III（凹形早死型）存活曲线与 r 选择繁殖策略组合（CED ERT-3.C.2）。排错：A（Type I + K）对应幼体存活率极高、高抚育的哺乳动物；B 与 C 中的 Type II 要求全生命周期死亡率恒定，与 99.9% 集中于幼体阶段死亡的事实不符。"
    },
    {
      "term": "Experimental Design for Measuring Survivorship",
      "translation": "构建存活曲线的同龄群（Cohort）研究方法",
      "skill": "4.B",
      "rule": "绘制标准存活曲线必须追踪同一时期出生的 Cohort（同龄群）直至全部死亡。",
      "stem": "A wildlife ecologist wants to construct an accurate survivorship curve for an isolated island population of bighorn sheep. Which research method best aligns with the ecological definition of a survivorship curve?",
      "clue": "construct an accurate survivorship curve for an isolated island population of bighorn sheep",
      "coach": "回扣 CED ERT-3.C.1 对存活曲线的精确定义：必须测量哪一特定群体的什么指标，才能准确绘出从出生到最大寿命的曲线？",
      "options": [
        "Counting the total number of sheep of all ages once every decade during winter storms.",
        "Tagging a cohort of lambs born in the same spring and recording the proportion still alive each year until the last individual dies.",
        "Measuring only the average birth weight of lambs and multiplying it by the island's carrying capacity.",
        "Comparing the total number of male and female sheep present on the island during a single breeding season."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。根据 CED ERT-3.C.1，存活曲线展示的是一个同龄群（cohort，即同一时期出生的同龄个体组）从出生到最后一名成员达到最大寿命期间的相对存活率。标记同年春季出生的一批羔羊并逐年追踪存活比例，是最标准的队列生命表（cohort life table）研究方法。排错：A 仅每十年普查总数量，无法追踪特定年龄组死亡率；C 测的是初生体重与 K 值，与年龄存活率无关；D 测的是单季性别比而非终身存活过程。"
    }
  ],
  "environmental-science:3.4": [
    {
      "term": "Overshoot and Catastrophic Dieback Mechanism",
      "translation": "岛屿种群过冲与灾难性崩溃机制解析",
      "skill": "5.E",
      "rule": "无天敌快增越过 K → 耗尽冬季食物 → 饥荒引发灾难性崩溃。",
      "stem": "In 1944, 29 reindeer were introduced to a predator-free Arctic island rich in slow-growing winter lichens. Researchers recorded the reindeer population over the next 22 years in the table below. Which ecological sequence best explains the drastic population change between 1963 and 1966?",
      "clue": "drastic population change between 1963 and 1966",
      "table": {
        "columns": [
          "Year",
          "Estimated Reindeer Population"
        ],
        "rows": [
          [
            "1944",
            "29"
          ],
          [
            "1957",
            "1,350"
          ],
          [
            "1963",
            "6,000"
          ],
          [
            "1966",
            "42"
          ]
        ]
      },
      "coach": "这是 APES 最经典的圣马修岛驯鹿（St. Matthew Island reindeer）原型数据：从 29 只暴涨至 6,000 只，短短 3 年跌至 42 只。按 ERT-3.D.1 与 ERT-3.E.1 梳理完整因果链。",
      "options": [
        "The reindeer voluntarily stopped reproducing once they reached carrying capacity to conserve lichen.",
        "The population overshot the island's carrying capacity, depleted the slow-growing lichen resource base, and suffered a catastrophic dieback from starvation.",
        "Native wolf populations migrated across the ocean in 1964 and consumed 99% of the reindeer herd.",
        "Reindeer switched from a K-selected strategy to an r-selected strategy after 1957, shortening their natural lifespan to three years."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。由于岛上缺乏天敌且存在繁殖滞后效应，驯鹿数量在 1963 年飙升至 6,000 只，严重过冲（overshoot）了岛屿的环境承载力 K，彻底啃光了生长缓慢的冬季地衣资源，进而因严重饥荒在 1963–1966 年间发生灾难性崩溃（dieback，骤降至 42 只），完全对应 CED ERT-3.D.1 和 ERT-3.E.1。排错：A 野生种群不会为保护资源而主动停育；C 与题干“predator-free（无捕食者）”及历史事实不符；D 物种演化生活史不会在几年内突变。"
    },
    {
      "term": "Calculating Percent Population Dieback",
      "translation": "过冲崩溃跌幅百分比计算",
      "skill": "6.C",
      "rule": "% 降幅 = (峰值 − 崩后值) / 峰值 × 100%，分母永远是初始峰值。",
      "stem": "An isolated forest reserve has an estimated carrying capacity of 800 white-tailed deer. After local predators were extirpated, the deer population overshot carrying capacity to a peak of 2,500 individuals before severe overbrowsing and winter starvation caused a dieback to 500 individuals. What was the percent decrease in the deer population from its peak to its post-dieback size?",
      "clue": "overshot carrying capacity to a peak of 2,500 individuals before severe overbrowsing and winter starvation caused a dieback to 500 individuals",
      "coach": "小心干扰数字“800（carrying capacity）”！题目问的是从“peak（2,500）”到“post-dieback（500）”的百分比降幅，列出准确公式并验算。",
      "options": [
        "80% decrease",
        "62.5% decrease",
        "37.5% decrease",
        "400% decrease"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。按百分比变化公式计算：% Change = [(Final − Initial) / Initial] × 100% = [(500 − 2,500) / 2,500] × 100% = (−2,000 / 2,500) × 100% = −80%，即种群从峰值下降了 80%。排错：B（62.5%）错用 500/800 计算；C（37.5%）错用 (800−500)/800（把环境承载力 K 当成了初始峰值）；D（400%）错把崩后值 500 当作分母计算了 (2,500−500)/500。"
    },
    {
      "term": "Unintended Consequences of Predator Removal",
      "translation": "移除天敌引发过冲崩溃的管理失误分析",
      "skill": "7.C",
      "rule": "清除顶级捕食者 → 草食动物过冲 K → 过度啃食树苗 + 土壤退化 + 最终饥荒崩溃。",
      "stem": "In the early twentieth century, wildlife managers systematically eradicated wolves and mountain lions from the Kaibab Plateau in Arizona to increase mule deer numbers for hunters. Which unintended ecological consequence most directly resulted from this management policy?",
      "clue": "systematically eradicated wolves and mountain lions from the Kaibab Plateau in Arizona",
      "coach": "结合凯巴布高原（Kaibab Plateau）鹿群经典案例，分析消除顶层捕食控制后，草食动物种群与承载力 K 之间会触发什么连锁反应。",
      "options": [
        "Mule deer immediately shifted to a Type III survivorship curve and migrated out of Arizona.",
        "Primary productivity of plateau shrubs tripled because deer grazing eliminated plant competitors.",
        "Mule deer rapidly overshot carrying capacity, overgrazed forest understory vegetation, and experienced a massive starvation dieback.",
        "The plateau's carrying capacity rose indefinitely because fewer predators consumed plant biomass."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。凯巴布高原清除狼和美洲狮等顶级捕食者后，骡鹿失去自上而下的种群制约，数量急剧膨胀并大幅突破承载力 K，严重过度啃食林下灌木与幼树，最终导致栖息地严重退化与数万头骡鹿大规模饿死（dieback），这是野生动物管理干预产生负面意外后果（unintended consequence）的典范案例。排错：A 鹿仍属 K 选择大型哺乳动物，不会突变存活曲线；B 过度啃食会毁坏而非增产灌木生产力；D 捕食者（狼/狮）本就不直接消耗植物生物量，且承载力不可能无限上升。"
    }
  ],
  "environmental-science:3.5": [
    {
      "term": "Logistic Population Growth Setup and Calculation",
      "translation": "逻辑斯谛种群增长速率列式与计算",
      "skill": "6.B",
      "rule": "套用 dN/dt = r × N × (1 − N/K)，先算剩余承载比例 (1 − N/K)。",
      "stem": "A population of 400 marsh rabbits lives in a coastal wetland with a carrying capacity (K) of 1,000 rabbits and a maximum intrinsic growth rate of 0.25 per year. Which mathematical setup correctly determines the current annual logistic population growth rate (dN/dt) of this rabbit population?",
      "clue": "carrying capacity (K) of 1,000 rabbits and a maximum intrinsic growth rate of 0.25 per year",
      "coach": "回忆逻辑斯谛微分方程 dN/dt = r × N × (1 − N/K)。逐一代入 r = 0.25、N = 400、K = 1,000，同时核对算式结构与最终数值单位。",
      "options": [
        "0.25 × 1,000 × (1 − 400/1,000) = 150 rabbits/year",
        "0.25 × 400 × (400/1,000) = 40 rabbits/year",
        "0.25 × 400 × (1 − 400/1,000) = 60 rabbits/year",
        "0.25 × (1,000 − 400) = 150 rabbits/year"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。将已知参数 N = 400 只、K = 1,000 只、最大内禀增长率 r = 0.25/yr 代入逻辑斯谛增长公式：dN/dt = r × N × (1 − N/K) = 0.25 × 400 × (1 − 400/1,000) = 100 × 0.60 = 60 rabbits/year。排错：A 错将承载力 K = 1,000 代替当前种群数 N 放在括号外；B 漏掉了“1 −”，算成了环境阻力抑制项而非可用承载余量；D 丢掉了 N/K 的归一化比例项，违背逻辑斯谛方程定义。"
    },
    {
      "term": "Shrinking Resource Base and Unequal Distribution",
      "translation": "资源库萎缩引发的分配不均与人口/种群响应",
      "skill": "1.B",
      "rule": "资源萎缩 → 分配不均加剧 → 繁殖力下降 + 死亡率上升 → 回落至 K 或以下。",
      "stem": "A prolonged five-year drought shrinks the riparian grass and water resources available to a population of elk in a western valley. Dominant adult elk aggressively defend the remaining green meadows, excluding younger and weaker individuals. According to population ecology principles, what is the most direct demographic outcome for this elk population?",
      "clue": "Dominant adult elk aggressively defend the remaining green meadows, excluding younger and weaker individuals",
      "coach": "直接对照 CED ERT-3.F.4：当种群的资源库萎缩且出现资源分配不均（unequal distribution）时，出生（fecundity）和死亡（mortality）两项指标如何变动？",
      "options": [
        "The elk population's biotic potential will increase permanently to compensate for the drought.",
        "Fecundity will rise among excluded elk so they can outnumber dominant adults next spring.",
        "The valley's carrying capacity will remain unchanged because total resource bases are infinite over multi-year scales.",
        "Unequal resource distribution will lead to increased mortality and decreased fecundity, causing population growth to decline to or below carrying capacity."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。依据 CED ERT-3.F.2 与 ERT-3.F.4，资源总量在任何时间尺度上都是有限的；当干旱导致资源库萎缩时，资源分配不均加剧（优势个体垄断草场、弱势个体受排挤），最终引发死亡率上升（increased mortality）、繁殖力下降（decreased fecundity）或二者并发，促使种群增长放缓并回落至承载力 K 或以下。排错：A 干旱不会提高物种固有生物潜能；B 营养不良的被排挤个体繁殖力会下降而非上升；C 违背资源有限原则，干旱直接降低了短期承载力。"
    },
    {
      "term": "Distinguishing Density-Dependent vs. Density-Independent Factors",
      "translation": "基于数据表辨析密度制约与非密度制约因子",
      "skill": "5.B",
      "rule": "死亡率随密度陡增 = 密度制约；各密度下死亡百分比基本不变 = 非密度制约。",
      "stem": "Ecologists monitored four separate study plots of wild field mice at different population densities during a year that included both a bacterial outbreak and a late-spring flash flood. Based on the data table below, which conclusion correctly classifies the two mortality factors?",
      "clue": "included both a bacterial outbreak and a late-spring flash flood",
      "table": {
        "columns": [
          "Study Plot",
          "Mouse Density (mice/hectare)",
          "Mortality from Bacterial Outbreak (%)",
          "Mortality from Flash Flood (%)"
        ],
        "rows": [
          [
            "Plot 1",
            "20",
            "4%",
            "31%"
          ],
          [
            "Plot 2",
            "60",
            "14%",
            "33%"
          ],
          [
            "Plot 3",
            "120",
            "32%",
            "30%"
          ],
          [
            "Plot 4",
            "200",
            "58%",
            "32%"
          ]
        ]
      },
      "coach": "纵向扫描表格两列死亡率随密度从 20 升至 200 mice/hectare 的变化趋势：哪一列随密度单调暴涨？哪一列几乎横盘在 30%–33%？",
      "options": [
        "Both the bacterial outbreak and the flash flood are density-dependent factors because more total mice died in Plot 4.",
        "Disease spread and food competition intensify at high herd density (density-dependent), whereas a sudden spring blizzard kills regardless of density.",
        "The flash flood is density-dependent because it killed a higher percentage of mice than the bacterial outbreak in Plot 1.",
        "Both factors are density-independent because disease transmission and weather are abiotic environmental variables."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。随着鼠群密度从 20 增至 200 只/公顷，细菌传染病致死率由 4% 骤升至 58%（接触传染概率随密度剧增），属于典型的密度制约因子（density-dependent factor）；而山洪致死率在四个不同密度样方中始终徘徊于 30%–33%（与密度无关），属于典型的非密度制约因子（density-independent factor）。排错：A 混淆了“死亡总数”与“死亡比例”，判断密度制约须看死亡率而非绝对数量；C 仅截取 Plot 1 单行数值对比，忽视了跨密度变化趋势；D 错把生物致病菌归为非生物因子且错判了其密度依赖性。"
    }
  ],
  "environmental-science:3.6": [
    {
      "term": "Comparing Contrasting Age Structure Diagrams",
      "translation": "对比宽底型与老龄收窄型年龄结构图",
      "skill": "5.C",
      "rule": "宽底 0–14（Country X）= 速增 + 强惯性；窄底宽腰 40–65（Country Y）= 老龄化 + 人口萎缩风险。",
      "stem": "Based on the side-by-side age structure diagrams for Country X and Country Y shown above, which of the following conclusions is best supported by the data?",
      "clue": "side-by-side age structure diagrams for Country X and Country Y",
      "figure": "apes-fig-age-pyramid",
      "coach": "对比图中两国的 0–14 岁底座宽度与 40–65 岁中老年群体宽度：Country X 呈现显著宽底正金字塔，Country Y 呈现窄底宽中上层形态。据此判断两国未来增长趋势与社会结构压力。",
      "options": [
        "Country X is experiencing rapid population growth with a large youth cohort entering reproductive age, whereas Country Y has an aging population likely to face zero or negative growth.",
        "Country Y is experiencing rapid exponential population growth because its 40–65 age cohort is wider than its 0–14 cohort.",
        "Country X has already completed the demographic transition and faces an immediate shortage of entry-level workers.",
        "Both Country X and Country Y have identical population growth rates because males and females are balanced in both diagrams."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。由并列人口金字塔图可知，Country X 拥有极宽的 0–14 岁育龄前底座，根据 CED EIN-1.A.2，这是人口快速增长国家的典型特征，且预示强劲增长惯性；Country Y 的 0–14 岁底座明显窄于 40–65 岁群体，说明出生率长期低于更替水平，呈现人口老龄化及零增长或负增长趋势。排错：B 把 40–65 岁偏宽误判为快速增长（40–65 岁多处于育龄末期或育龄后期）；C 把 Country X 错判为完成人口转变的缺工老龄国；D 性别平衡不代表增长率相同，增长率取决于各年龄组相对比例。"
    },
    {
      "term": "Population Momentum After Fertility Decline",
      "translation": "总和生育率骤降后的人口惯性效应",
      "skill": "1.C",
      "rule": "宽底国 TFR 立刻降至 2.1 ≠ 立刻停止增长，0–14 岁大队列进入育龄期会推动人口继续涨数十年。",
      "stem": "A developing nation currently has an expansive, wide-based age structure diagram in which 41% of its population is under age 15. Suppose that beginning this year, aggressive voluntary family-planning initiatives immediately reduce the nation's total fertility rate (TFR) from 4.5 to the replacement level of 2.1. Assuming zero net migration, what will happen to the country's total population over the next 25 years?",
      "clue": "41% of its population is under age 15",
      "coach": "紧扣“41% 人口在 15 岁以下”这一关键年龄结构特征：当这批庞大的少年群体在未来 25 年集中步入生育期，即便每对夫妇只生 2.1 个孩子，总出生数和总死亡数谁大？",
      "options": [
        "Total population will decline immediately because fewer babies are born per woman than in the past.",
        "Total population will remain completely constant from this year onward because TFR equals 2.1.",
        "Total population will continue to increase substantially due to population momentum as the large 0–14 cohort enters childbearing age.",
        "Total population will drop by 41% within 25 years as the youth cohort replaces the elderly cohort."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。这正是人口惯性（population momentum）的核心机制：因为该国高达 41% 的人口处于 0–14 岁育龄前阶段，未来 25 年间将有极其庞大的年轻女性涌入 15–44 岁生育期；即使平均每名女性仅生育 2.1 个孩子，全国年度总出生人数仍远高于规模很小的老年组死亡人数，因此总人口还会继续显著增加数十年。排错：A 和 B 均忽视了宽底年龄结构带来的人口惯性延迟；D 毫无逻辑依据，0–14 岁成长不会令总人口减少 41%。"
    },
    {
      "term": "Quantitative Dependency Ratio and Cohort Analysis",
      "translation": "年龄结构数据表与抚养比精准计算",
      "skill": "6.C",
      "rule": "总抚养比 = (P₀₋₁₄ + P₆₅₊) / P₁₅₋₆₄ × 100；育龄前人数 = 总人口 × 0–14 岁占比。",
      "stem": "A demographic agency compiled age-cohort percentages for Country M, which has a total population of 40 million people. Based on the data table below, what are Country M's total dependency ratio (dependents per 100 working-age adults) and the exact number of people in its pre-reproductive (0–14) cohort?",
      "clue": "total population of 40 million people",
      "table": {
        "columns": [
          "Age Cohort (Years)",
          "Percent of Total Population"
        ],
        "rows": [
          [
            "0–14 (Pre-reproductive / Youth)",
            "40%"
          ],
          [
            "15–64 (Working-age)",
            "50%"
          ],
          [
            "65+ (Elderly)",
            "10%"
          ]
        ]
      },
      "coach": "分两步计算：① 总抚养比 = [(0–14 岁占比 + 65+ 岁占比) / 15–64 岁占比] × 100；② 0–14 岁人数 = 40 million × 40%。务必逐项核对数值。",
      "options": [
        "Dependency ratio of 50; 10 million pre-reproductive individuals",
        "Dependency ratio of 80; 20 million pre-reproductive individuals",
        "Dependency ratio of 100; 20 million pre-reproductive individuals",
        "Dependency ratio of 100; 16 million pre-reproductive individuals"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。分步核验：① 总抚养比 = [(40% + 10%) / 50%] × 100 = (50 / 50) × 100 = 100（即每 100 名劳动适龄人口需抚养 100 名少儿与老人）；② 育龄前（0–14 岁）人数 = 40 million × 0.40 = 16 million individuals。排错：A 错把分子总和 50% 当成了抚养比且人数算错；B 漏掉了 65+ 老年群体（仅算 40/50 × 100 = 80）且把 50% 当成育龄前人数；C 抚养比正确，但把 0–14 岁占比错按 50% 算成了 20 million。"
    }
  ],
  "environmental-science:3.7": [
    {
      "term": "Correlating Female Education and Contraception with TFR",
      "translation": "基于多国数据表分析女性教育及计划生育与 TFR 的关系",
      "skill": "5.A",
      "rule": "女性入学率 ↑ + 避孕使用率 ↑ + 初育年龄 ↑ → TFR 显著 ↓。",
      "stem": "The table below displays demographic indicators for four countries in 2024. Which trend is most directly supported by the data?",
      "clue": "Which trend is most directly supported by the data",
      "table": {
        "columns": [
          "Country",
          "Female Secondary School Enrollment (%)",
          "Modern Contraceptive Use (%)",
          "Infant Mortality Rate (per 1,000)",
          "Total Fertility Rate (TFR)"
        ],
        "rows": [
          [
            "Country A",
            "28%",
            "14%",
            "68",
            "5.4"
          ],
          [
            "Country B",
            "54%",
            "36%",
            "41",
            "3.6"
          ],
          [
            "Country C",
            "82%",
            "62%",
            "16",
            "2.1"
          ],
          [
            "Country D",
            "96%",
            "78%",
            "4",
            "1.5"
          ]
        ]
      },
      "coach": "自上而下逐列对比 Country A 到 Country D：左侧两项（女性中学入学率、现代避孕使用率）单调上升时，右侧两项（IMR、TFR）呈现怎样的变化方向？",
      "options": [
        "As female secondary school enrollment increases, total fertility rate increases proportionally.",
        "Countries with higher female secondary school enrollment and greater access to modern contraception exhibit lower total fertility rates and lower infant mortality rates.",
        "Country A is currently below replacement-level fertility and will experience imminent population decline.",
        "Modern contraceptive use has no measurable relationship with total fertility rate once infant mortality falls below 50 per 1,000."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。表格数据显示，从 Country A 到 Country D，女性中学入学率由 28% 升至 96%、现代避孕使用率由 14% 升至 78%，与此同时 TFR 由 5.4 持续降至 1.5，IMR 由 68 降至 4，清晰验证了 CED EIN-1.B.1 与 EIN-1.B.3 中女性教育、计划生育可及性与更低 TFR/IMR 的强负相关趋势。排错：A 把负相关说成正相关；C Country A 的 TFR 高达 5.4，远高于更替水平；D 与 Country B→C→D 的数据走势完全相反（IMR 低于 50 后，避孕率继续上升，TFR 继续从 3.6 降至 1.5）。"
    },
    {
      "term": "Why Replacement-Level Fertility Exceeds 2.0",
      "translation": "更替水平生育率高于 2.0 及发展中国家更高的原因",
      "skill": "1.B",
      "rule": "更替两位父母需 2.0，额外 +0.1（发达）或更高（发展中）用于补偿育龄前夭折。",
      "stem": "Demographers define replacement-level fertility as approximately 2.1 children per woman in most developed nations, whereas in some least-developed nations replacement-level fertility exceeds 2.6. Which factor best explains why replacement-level fertility is greater than 2.0 and varies among countries?",
      "clue": "approximately 2.1 children per woman in most developed nations, whereas in some least-developed nations replacement-level fertility exceeds 2.6",
      "coach": "先想清楚“2.0”对应父母二人，再思考为何必须多出 0.1 甚至 0.6 以上才能保证下一代进入育龄期时人数与父母辈相等。",
      "options": [
        "Government immigration quotas legally require every family to bear at least three children.",
        "Women in least-developed nations live longer past age 80 than women in developed nations.",
        "Replacement-level fertility is calculated by adding the crude death rate to the crude birth rate.",
        "Higher infant and child mortality requires extra births above 2.0 to offset children who die before reproductive age."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。每位女性生育 2.0 个孩子仅在 100% 的子女都能存活至育龄期（且性别比完全 1:1）时才刚好更替父母二人。现实中总有部分婴幼儿在达到生育年龄前因病或意外夭折，因此发达国家需约 2.1；而在医疗与营养条件较差、婴儿和儿童死亡率较高的欠发达国家，需要 2.6 甚至更高的 TFR 才能实现代际更替。排错：A 移民配额与更替水平定义无关；B 欠发达国家女性平均预期寿命通常较低而非更高；C 混淆了 TFR 与 RNI 计算方式。"
    },
    {
      "term": "Justifying Sustainable Policies to Lower High TFR",
      "translation": "论证降低高总和生育率的可持续公共政策",
      "skill": "7.F",
      "rule": "最优降育策略 = 扩展女性教育 + 普及自愿计划生育 + 改善孕产妇医疗（推迟初育 + 降 IMR）。",
      "stem": "A rapidly growing nation with a TFR of 4.8 and an infant mortality rate of 55 per 1,000 live births seeks a voluntary, evidence-based policy package to slow population growth toward replacement level over the next two decades. Which policy strategy is best justified by demographic science?",
      "clue": "voluntary, evidence-based policy package to slow population growth toward replacement level",
      "coach": "紧扣 CED EIN-1.B.1 与 EIN-1.B.3 的四大核心抓手，找出既自愿可持续、又能同步推迟初育年龄并降低 IMR 的综合政策。",
      "options": [
        "Expanding secondary education scholarships for girls, improving access to voluntary family planning, and investing in maternal healthcare and nutrition.",
        "Reducing funding for prenatal clinics so higher infant mortality naturally lowers overall population size.",
        "Offering large cash bonuses to families with more than five children to accelerate industrialization.",
        "Restricting women from entering the formal workforce so mothers can focus exclusively on agricultural labor."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。依据 CED EIN-1.B.1 与 EIN-1.B.3，为女孩提供中等教育奖学金可直接推迟初育年龄并提升经济自主权，普及自愿计划生育赋予家庭掌控生育间隔的能力，而投资孕产妇医疗与营养能有效降低 IMR（从而减少“保险性多生”），三者联动是最具实证依据、兼顾人权与可持续发展的降育方案。排错：B 削减产前诊所既违背伦理，高 IMR 反而会刺激高生育率；C 属于鼓励生育的 pro-natalist 政策，会推高而非降低 TFR；D 限制女性就业会剥夺教育与经济独立性，反而维持高 TFR。"
    }
  ],
  "environmental-science:3.8": [
    {
      "term": "RNI and Rule of 70 Calculation",
      "translation": "自然增长率（RNI）与 70 法则联立计算",
      "skill": "6.C",
      "rule": "先算 RNI = (CBR − CDR)/10 得百分率，再算 Doubling Time = 70 / RNI(%)。",
      "stem": "A developing country has a crude birth rate (CBR) of 32 births per 1,000 people, a crude death rate (CDR) of 12 deaths per 1,000 people, and zero net migration. What are the country's rate of natural increase (RNI) and estimated doubling time?",
      "clue": "crude birth rate (CBR) of 32 births per 1,000 people, a crude death rate (CDR) of 12 deaths per 1,000 people",
      "coach": "两步走：① 将 CBR 与 CDR 之差除以 10 转化为百分数 RNI；② 用 70 直接除以该百分数数值本身（切勿转化成小数 0.02！）。",
      "options": [
        "RNI = 20%; doubling time = 3.5 years",
        "RNI = 2.0%; doubling time = 35 years",
        "RNI = 2.0%; doubling time = 3,500 years",
        "RNI = 1.0%; doubling time = 70 years"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。分步验证：① RNI = (CBR − CDR) / 10 = (32 − 12) / 10 = 20 / 10 = 2.0%；② 运用 70 法则（直接代入百分数 2.0）：Doubling Time = 70 / 2.0 = 35 years。排错：A 忘了把千分率差值除以 10，算出了离谱的 20% 与 3.5 年；C 在 70 法则中误将 2.0% 化为小数 0.02 导致得出 3,500 年的经典错解；D RNI 计算错误（误把 2.0% 减半为 1.0%）。"
    },
    {
      "term": "Malthusian Theory and Agricultural Innovation",
      "translation": "马尔萨斯人口论与农业技术提升承载力",
      "skill": "1.B",
      "rule": "马尔萨斯：人口指数增长 vs. 粮食线性增长；农业革新（化肥/绿色革命）推迟而非消除地球有限性。",
      "stem": "In 1798, economist Thomas Malthus argued that global human population growth would inevitably outstrip the food supply and cause widespread famine. Which statement accurately describes Malthus's core claim and explains why global food production kept pace with population growth through the twentieth century?",
      "clue": "Malthus argued that global human population growth would inevitably outstrip the food supply",
      "coach": "回忆马尔萨斯关于人口与粮食两条增长曲线的数学形态差异（exponential vs. linear），以及 20 世纪哪类技术暂时抬升了地球粮食承载力。",
      "options": [
        "Malthus predicted exponential population growth versus linear food growth; innovations such as synthetic fertilizers, mechanized farming, and high-yield Green Revolution crops raised Earth's food-producing capacity.",
        "Malthus predicted linear population growth versus exponential food growth; global deforestation permanently eliminated soil erosion after 1950.",
        "Malthus argued that Earth's carrying capacity is infinite; industrial urbanization halted global population growth before 1900.",
        "Malthus predicted that declining birth rates would cause immediate human extinction unless synthetic pesticides were banned."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。马尔萨斯人口论的核心论断是人类人口呈指数（几何级数）增长，而粮食供给仅呈线性（算术级数）增长，终将撞上资源承载极限（CED EIN-1.C.2）。20 世纪以来，合成氮肥（哈伯法）、农业机械化、灌溉扩展与绿色革命高产作物品种大幅提高了单位面积产量，暂时抬升了人类承载力，推迟了马尔萨斯式全球大饥荒。排错：B 颠倒了指数与线性关系，且砍伐森林加剧而非消除了水土流失；C 与马尔萨斯主张完全相反（马尔萨斯强调有限承载力）；D 与马尔萨斯理论风马牛不相及。"
    },
    {
      "term": "Density-Independent vs. Density-Dependent Human Hazards",
      "translation": "人类社会中非密度制约与密度制约因子的复合作用",
      "skill": "7.A",
      "rule": "飓风/风暴 = 非密度制约；灾后高密度区水源污染引发霍乱传播 = 密度制约。",
      "stem": "After a Category 4 hurricane floods a densely populated coastal megacity, sewage contaminates drinking-water supplies and a cholera epidemic spreads rapidly through crowded emergency shelters. How should an environmental scientist classify the hurricane and the subsequent cholera outbreak, respectively?",
      "clue": "Category 4 hurricane floods a densely populated coastal megacity, sewage contaminates drinking-water supplies and a cholera epidemic spreads rapidly",
      "coach": "严格对照 CED EIN-1.C.3：风暴/灾害属于哪一类因子？清洁饮水短缺与拥挤避难所中的传染病传播又属于哪一类因子？",
      "options": [
        "Both the hurricane and the cholera outbreak are density-dependent factors.",
        "The hurricane is a density-dependent factor, whereas the cholera outbreak is a density-independent factor.",
        "The hurricane is a density-independent factor, whereas the cholera outbreak driven by crowded shelters and limited clean water is a density-dependent factor.",
        "Both the hurricane and the cholera outbreak are density-independent factors because hurricanes trigger the flooding."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 CED EIN-1.C.3，强飓风（major storm）的发生与影响强度不取决于当地人口密度，属于典型的非密度制约因子（density-independent factor）；而灾后在拥挤避难所中因清洁饮水短缺和密集接触迅速蔓延的霍乱疫情，其传播速率与致死率随人群密度上升而急剧放大，属于典型的密度制约因子（density-dependent factor）。排错：A 和 B 错把自然气象灾害归为密度制约；D 忽视了传染病与清洁水源争夺对人口密度的高度敏感性。"
    }
  ],
  "environmental-science:3.9": [
    {
      "term": "Interpreting the Four-Stage DTM Graph",
      "translation": "读图解析人口转变模型（DTM）增速峰值阶段与成因",
      "skill": "2.B",
      "rule": "DTM 增速最快 = Stage 2（CBR 与 CDR 垂直间距最宽，因为医疗卫生先压低 CDR 而 CBR 滞后高位）。",
      "stem": "Based on the four-stage demographic transition model (DTM) graph shown above, during which stage does a country experience its highest rate of natural population increase, and what primary factor triggers this phase?",
      "clue": "during which stage does a country experience its highest rate of natural population increase",
      "figure": "apes-fig-dtm",
      "coach": "观察 DTM 图中 CBR 曲线与 CDR 曲线之间的垂直间距：哪一个阶段两线相距最远？再检查是哪一条曲线率先下跌拉开了这一缺口。",
      "options": [
        "Stage 1, because high crude birth rates exceed zero death rates in pre-industrial economies.",
        "Stage 2, because rising industrialization causes the crude birth rate to double above historical levels.",
        "Stage 2, because improved sanitation, healthcare, and nutrition rapidly lower the crude death rate while the crude birth rate remains high.",
        "Stage 3, because total population reaches its highest level at the end of Stage 3."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。观察四阶段 DTM 图可见，在 Stage 2（过渡期），公共卫生改善、清洁饮水、疫苗医疗与营养提升促使粗死亡率（CDR）率先陡降，而文化滞后、农业劳力需求与有限的计划生育使粗出生率（CBR）仍停留高位，二者垂直差值（即 RNI）达到全过程最大，触发最高自然人口增速。排错：A Stage 1 的 CDR 同样极高而非为零，净增长接近零；B 掉入经典误区——Stage 2 并非 CBR 翻倍暴涨，而是 CDR 急剧下跌；D 混淆了“总人口高”与“自然增长率最高”，Stage 3 缺口收窄、增长率低于 Stage 2。"
    },
    {
      "term": "Stage 3 Total Population Trend Misconception",
      "translation": "DTM 第 3 阶段总人口走势辨析（破除常见陷阱）",
      "skill": "1.C",
      "rule": "Stage 3 虽然 CBR 下降，但只要 CBR > CDR，总人口就继续增加（仅增速放缓）。",
      "stem": "As a developing nation industrializes and enters Stage 3 of the demographic transition model, its crude birth rate declines steeply from 34 to 18 per 1,000 while its crude death rate remains steady around 7 per 1,000. Assuming zero net migration, how does the nation's total population behave during Stage 3?",
      "clue": "crude birth rate declines steeply from 34 to 18 per 1,000 while its crude death rate remains steady around 7 per 1,000",
      "coach": "对比阶段 3 始末的 CBR 与 CDR 数值：RNI 从 (34−7)/10 = 2.7% 变为 (18−7)/10 = 1.1%，RNI 始终是正数还是负数？据此判断总人口升降！",
      "options": [
        "Total population continues to grow throughout Stage 3, although at a progressively slower rate, because the crude birth rate remains higher than the crude death rate.",
        "Total population immediately shrinks by nearly half because the crude birth rate falls sharply.",
        "Total population stops growing completely the moment the crude birth rate begins to decline.",
        "Total population grows at an accelerating exponential rate because the gap between CBR and CDR widens."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。在 Stage 3 中，RNI 虽从 (34 − 7)/10 = 2.7% 放缓至 (18 − 7)/10 = 1.1%，但在整个阶段内始终满足 CBR > CDR（RNI > 0），因此国家总人口依然持续增长，只是增长速率逐步放慢。排错：B 和 C 均陷入“出生率降 = 总人口降”的 APES 头号误区；D 说反了方向，Stage 3 中 CBR 与 CDR 的缺口正在收窄而非扩大，因此增长率在减速而非加速。"
    },
    {
      "term": "Socioeconomic Drivers of the Stage 2 to Stage 3 Transition",
      "translation": "从第 2 阶段迈向第 3 阶段生育率下降的经济社会机制",
      "skill": "1.B",
      "rule": "工业化城市化 + 童工需求下降 + 女性教育就业 + 计划生育 + 低 IMR = Stage 3 CBR 骤降。",
      "stem": "According to the demographic transition model, which combination of socioeconomic shifts best explains why crude birth rates decline dramatically as a country transitions from an agricultural Stage 2 economy to an industrialized, urban Stage 3 economy?",
      "clue": "why crude birth rates decline dramatically as a country transitions from an agricultural Stage 2 economy to an industrialized, urban Stage 3 economy",
      "coach": "紧扣 CED EIN-1.D.1 与 EIN-1.D.2：工业化与城市化如何改变了孩子在家庭中的经济角色（童工 vs. 教育成本），以及女性教育、计划生育与低 IMR 如何合力压低出生率？",
      "options": [
        "Industrial pollution makes the majority of urban adults biologically infertile within one generation.",
        "Urbanization reduces reliance on children as agricultural labor, lower infant mortality reduces the need for extra births, and expanded female education and family planning lower desired family size.",
        "Developing countries lose access to modern vaccines during Stage 3, causing infant mortality and birth rates to fall simultaneously.",
        "Stage 3 governments universally ban marriage before age 35 to eliminate all population growth."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。随着经济由农业向工业和服务业转型，城市化与农业机械化大幅减少了对儿童劳动力的依赖（CED EIN-1.D.2），抚养与教育子女的经济成本上升；与此同时，婴儿死亡率持续下降使家庭无需“多生防夭折”，女性接受教育、进入职场及获得现代避孕与计划生育服务，共同驱动 Stage 3 粗出生率大幅下滑。排错：A 工业化期出生率下降主要是社会经济与教育选择，而非污染导致大多数成年人绝育；C Stage 3 医疗疫苗覆盖率更高而非丧失；D 违背史实，各国并未普遍立法禁止 35 岁前结婚。"
    }
  ],
  "environmental-science:4.1": [
    {
      "term": "Oceanic–Oceanic Convergent Boundary",
      "translation": "洋–洋汇聚边界与火山岛弧环境效应",
      "skill": "2.C",
      "rule": "洋壳俯冲洋壳 → 海沟 + 火山岛弧 + 强震/海啸 + 火山 SO₂ 短期降温。",
      "stem": "Along the western margin of the Pacific Plate, dense oceanic crust subducts beneath an adjacent oceanic plate along a deep ocean trench, creating a curved chain of active volcanic islands such as Japan and the Aleutian Islands. Which of the following correctly identifies this plate boundary type and a broader environmental consequence of a major eruption there?",
      "clue": "dense oceanic crust subducts beneath an adjacent oceanic plate along a deep ocean trench",
      "coach": "先根据“洋壳俯冲到另一洋壳下方+深海沟+弧形火山岛链”锁定边界类型，再思考大型火山喷发向平流层排放的 SO₂ 气溶胶如何影响短期气候（提示：高反射率气溶胶是升温还是降温？）。",
      "options": [
        "Divergent boundary; rapid formation of a continental rift valley that eliminates coastal marine habitats",
        "Convergent boundary; injection of SO₂ and ash into the stratosphere that reflects sunlight and causes temporary global cooling",
        "Transform boundary; release of stored elastic energy that forms new basaltic seafloor and acidifies estuaries",
        "Intraplate hot spot; permanent destruction of the stratospheric ozone layer by basaltic lava flows"
      ],
      "correct": 1,
      "explanation": "【答案 B】洋壳沿深海沟俯冲到另一块洋壳下方形成火山岛弧（island arc），属于典型的汇聚边界（convergent boundary）。大型爆发性火山喷发将大量火山灰与 SO₂ 送入平流层，SO₂ 氧化为硫酸盐气溶胶，增强大气反照率并反射入射太阳辐射，导致数月至数年的短期全球降温（如 1991 年皮纳图博火山喷发）。排错：A 错，离散边界不会发生俯冲；C 错，转换边界既不产生火山弧也不生成新洋壳；D 错，热点位于板块内部且无深海沟俯冲。"
    },
    {
      "term": "Transform Boundary & Locked Fault",
      "translation": "转换边界与闭锁断层地震机制",
      "skill": "1.A",
      "rule": "转换断层水平错动 → 闭锁蓄能瞬间释放引强震，绝无俯冲海沟或火山弧。",
      "stem": "Residents living near the San Andreas Fault in California experience frequent seismic activity, yet the fault zone itself lacks active volcanic arcs and deep ocean trenches. Which statement best explains the geological process occurring along this boundary?",
      "clue": "lacks active volcanic arcs and deep ocean trenches",
      "coach": "回顾圣安德烈亚斯断层的板块边界类型（ERT-4.A.3 与 ERT-4.A.5）：为什么这里地震频发却没有火山弧与海沟？锁定“水平错动”和“应力克服闭锁断层”。",
      "options": [
        "Two oceanic plates are pulling apart, allowing mantle magma to cool quietly underwater without explosive eruptions.",
        "A stationary mantle plume is melting the center of the North American Plate, generating earthquakes without surface volcanism.",
        "Two continental plates are colliding head-on, forcing subducted granite deep into the core where magma cannot escape.",
        "Two tectonic plates are sliding horizontally past one another along a transform boundary, causing earthquakes when accumulated stress overcomes a locked fault."
      ],
      "correct": 3,
      "explanation": "【答案 D】圣安德烈亚斯断层位于太平洋板块与北美板块交界的转换边界（transform boundary），两板块沿断层水平错动。当构造应力累积并超过闭锁断层的静摩擦力时，储存的弹性势能突然释放引发地震（ERT-4.A.5）；由于不存在板块俯冲或张裂减压熔融，因而没有火山弧或深海沟。排错：A 描述的是大洋中脊离散边界；B 描述的是板块内部热点（且热点会产生火山而非无火山）；C 错，陆–陆碰撞不会使花岗岩俯冲至地核，且加州断层是水平转换而非正面碰撞。"
    },
    {
      "term": "Seafloor Spreading Rate Calculation",
      "translation": "海底扩张距离与量纲换算计算",
      "skill": "6.C",
      "rule": "d = v × t，务必把 cm 除以 10⁵（先 ÷100 得 m，再 ÷1,000 得 km）换算为 km。",
      "stem": "Along a segment of the Mid-Atlantic Ridge divergent boundary, North America and Europe are separating at a full spreading rate of 2.5 cm/yr as new oceanic crust forms. Assuming this rate remains constant, how many kilometers farther apart will two reference points on opposite sides of the ridge be after 4.0 × 10⁶ years?",
      "clue": "full spreading rate of 2.5 cm/yr",
      "coach": "使用距离公式 d = v × t：先乘出总厘米数，再按 100 cm = 1 m 和 1,000 m = 1 km（即 10⁵ cm = 1 km）逐步消去单位，谨防小数点错位。",
      "options": [
        "100 km",
        "10 km",
        "1,000 km",
        "10,000 km"
      ],
      "correct": 0,
      "explanation": "【答案 A】按量纲分析逐步计算：\n1. 总扩张厘米数：2.5 cm/yr × (4.0 × 10⁶ yr) = 10 × 10⁶ cm = 1.0 × 10⁷ cm。\n2. 换算为米：(1.0 × 10⁷ cm) ÷ (100 cm/m) = 1.0 × 10⁵ m。\n3. 换算为千米：(1.0 × 10⁵ m) ÷ (1,000 m/km) = 100 km。\n排错：B（10 km）多除了 10；C（1,000 km）少除了 10；D（10,000 km）漏掉了 cm → m 的 ÷100 换算，直接把 cm 除以 1,000 当成了 km。"
    }
  ],
  "environmental-science:4.2": [
    {
      "term": "Soil Erosion Experimental Design",
      "translation": "水土流失与水质过滤实验设计（Skill 4.B）",
      "skill": "4.B",
      "rule": "找研究测量指标（DV）：能直接量化侵蚀量或水体过滤效果的结果数据，而非预先设定的处理条件。",
      "stem": "Environmental scientists established four identical 10 m × 2 m hillside runoff plots on the same silt loam soil with a 12% slope to evaluate how land cover affects soil erosion and water filtration during simulated 5 cm rainfall events. Based on the experimental data below, which of the following correctly identifies the dependent variables measured in this investigation?",
      "clue": "correctly identifies the dependent variables measured in this investigation",
      "table": {
        "columns": [
          "Plot Treatment",
          "Vegetation Cover (%)",
          "Runoff Sediment Loss (g/m²)",
          "Runoff Turbidity (NTU)"
        ],
        "rows": [
          [
            "Plot 1: Bare tilled soil (Control)",
            "0%",
            "420",
            "310"
          ],
          [
            "Plot 2: Contour plowed crops",
            "45%",
            "165",
            "128"
          ],
          [
            "Plot 3: No-till with cover crop",
            "85%",
            "38",
            "34"
          ],
          [
            "Plot 4: Native perennial grass",
            "98%",
            "12",
            "11"
          ]
        ]
      },
      "coach": "区分三类实验变量：研究者主动改变的是自变量（IV），保持一致的是控制变量（constants），作为结果观测记录的是因变量（DV）。逐列核对表格内容。",
      "options": [
        "The 12% hillside slope and the 10 m × 2 m plot area",
        "The type of land cover treatment and the simulated 5 cm rainfall depth",
        "The runoff sediment loss (g/m²) and the runoff turbidity (NTU)",
        "The silt loam soil type and the bare tilled control plot"
      ],
      "correct": 2,
      "explanation": "【答案 C】本实验探究不同地表覆盖处理对土壤侵蚀与水体过滤的影响：自变量（IV）是地表覆盖处理方式（vegetation cover / land cover treatment），控制变量（constants）是相同的粉砂壤土、12% 坡度、10 m × 2 m 样方面积与 5 cm 模拟降雨量；研究者在降雨后测得的结果数据——径流泥沙流失量（g/m²）与径流浊度（NTU）——即为因变量（dependent variables）。排错：A 和 D 均为控制变量或对照组；B 中地表处理是自变量，5 cm 降雨量是控制变量。"
    },
    {
      "term": "Soil Horizons & Water Quality Linkage",
      "translation": "森林砍伐对土层剖面与下游水质的影响",
      "skill": "1.C",
      "rule": "毁林深耕先失 O/A 层 → 失去根系固土与腐殖质过滤 → 下游泥沙浊度与营养盐飙升。",
      "stem": "When a mature temperate deciduous forest on a sloped hillside is clear-cut and repeatedly plowed for row-crop agriculture, which pair of soil profile and downstream water-quality changes is most likely to occur?",
      "clue": "clear-cut and repeatedly plowed for row-crop agriculture",
      "coach": "先锁定森林土壤最顶部两层（O 层凋落物和 A 层富腐殖质表土）在砍伐和翻耕后会发生什么变化，再推演土壤过滤能力丧失对溪流的影响。",
      "options": [
        "Rapid loss of the O and A horizons through water erosion, leading to elevated stream turbidity and increased nutrient runoff",
        "Thickening of the O and E horizons, leading to increased groundwater recharge and lower dissolved sediment loads",
        "Elimination of the R bedrock horizon, leading to reduced chemical weathering and clearer stream water",
        "Immediate conversion of the B horizon into rich humus, leading to stronger physical filtration of agricultural pesticides"
      ],
      "correct": 0,
      "explanation": "【答案 A】砍伐坡地森林并反复犁耕会破坏地表枯落物与根系固土网络，导致雨水径流迅速冲走最表层的 O 层（有机层）和 A 层（肥沃表土）；土壤失去截留过滤能力后，大量泥沙和附着营养盐（氮、磷）被冲入下游溪流，引起水体浊度（turbidity）飙升和营养盐径流增加（ERT-4.B.3）。排错：B 错，耕作侵蚀会削薄而非增厚 O 层，且裸土减少下渗、增加泥沙；C 错，R 层是深层未风化基岩，地表耕作不可能消除基岩；D 错，B 层以淋溶淀积的黏粒和铁氧化物为主，极少有机质，不会瞬间变成腐殖质。"
    },
    {
      "term": "Soil Conservation Percent Reduction",
      "translation": "水土保持措施侵蚀削减百分比计算",
      "skill": "6.B",
      "rule": "削减百分比 = (初始流失量 − 实施后流失量) ÷ 初始流失量 × 100%。",
      "stem": "A watershed conservation project converted a conventionally tilled cornfield into a no-till system bordered by a 15-meter riparian vegetative buffer strip. Monitoring showed that average annual topsoil erosion fell from 24.0 tons/hectare/year before conversion to 6.0 tons/hectare/year after conversion. What was the percent decrease in annual soil erosion?",
      "clue": "fell from 24.0 tons/hectare/year before conversion to 6.0 tons/hectare/year",
      "coach": "先算出减少的绝对量（初始值减最终值），再务必除以“转换前的初始值 24.0”，最后乘以 100%。",
      "options": [
        "18%",
        "75%",
        "25%",
        "300%"
      ],
      "correct": 1,
      "explanation": "【答案 B】套用百分比变化公式：\n1. 侵蚀减少量 = 24.0 − 6.0 = 18.0 tons/ha/yr。\n2. 减少百分比 = (18.0 ÷ 24.0) × 100% = 0.75 × 100% = 75%。\n排错：A（18%）直接把差值 18.0 当成了百分比而忘记除以初始值；C（25%）算的是剩余侵蚀占比（6.0 ÷ 24.0 = 25%）而非减少百分比；D（300%）误将分母写成了最终值 6.0（18.0 ÷ 6.0 × 100%）。"
    }
  ],
  "environmental-science:4.3": [
    {
      "term": "Soil Texture Triangle Classification",
      "translation": "土壤质地三角判读与农业适用性对比",
      "skill": "2.B",
      "rule": "40% 砂 + 40% 粉 + 20% 黏 = Loam（壤土），兼顾透气排水与保水保肥，最宜农作物生长。",
      "stem": "The soil texture triangle above plots three agricultural soil samples: Soil A (80% sand, 10% silt, 10% clay), Soil B (40% sand, 40% silt, 20% clay), and Soil C (15% sand, 20% silt, 65% clay). Which sample is classified as loam and why is it best suited for supporting a wide variety of crops?",
      "clue": "Soil B (40% sand, 40% silt, 20% clay)",
      "figure": "apes-fig-soil-triangle",
      "coach": "先在图中对比 Soil A、B、C 的三组分位置：谁位于中央 Loam 区域？再分别评估高砂（排水过快易淋失）和高黏（排水过慢易涝缺氧）的局限性。",
      "options": [
        "Soil A, because its high sand content maximizes water holding capacity and prevents nitrate leaching during heavy rainfall",
        "Soil B, because its balanced proportions of sand, silt, and clay provide adequate drainage and aeration alongside strong water and nutrient retention",
        "Soil C, because its 65% clay content produces the largest macropores and fastest permeability for deep root oxygen supply",
        "Soil A, because having only 10% clay maximizes cation exchange capacity while keeping topsoil saturated year-round"
      ],
      "correct": 1,
      "explanation": "【答案 B】图中 Soil B（40% 砂、40% 粉、20% 黏）正好落在质地三角中央的 Loam（壤土）区域。壤土融合了砂粒的良好通气与排水能力、以及黏粒与粉粒的保水力和高阳离子交换量（保肥），因此能支撑绝大多数农作物高产（ERT-4.C.4）。排错：A 和 D 错，Soil A 含 80% 砂粒，保水力和养分滞留力最差、最易发生硝酸盐淋失（leaching）；C 错，Soil C 含 65% 黏粒属于 Clay，孔隙最微细、透水性最慢，暴雨后极易积水导致根系缺氧。"
    },
    {
      "term": "Controlled Variables in Soil Permeability Lab",
      "translation": "土壤透水实验中的控制变量设计（Skill 4.C）",
      "skill": "4.C",
      "rule": "控制变量确保因变量差异唯一归因于自变量（土壤质地），消除土柱厚度或水量混杂干扰。",
      "stem": "Students test the permeability and water holding capacity of three dry soil samples (sandy loam, silt loam, and clay) by pouring water through soil-filled funnels into graduated cylinders. To ensure a valid comparison, the students pack exactly 100 mL of dry soil into identical funnels and pour exactly 100 mL of water into each funnel at the same rate. Which statement best describes the purpose of keeping soil volume and initial water volume constant across all three trials?",
      "clue": "keeping soil volume and initial water volume constant across all three trials",
      "coach": "思考科学实验设计原则（Skill 4.C）：如果土柱厚度或倒入水量不同，水压（水头）和渗流路径长度就会改变。恒定这些量是为了排除什么？",
      "options": [
        "It increases the clay percentage of the sandy loam so all three samples have equal water holding capacity.",
        "It transforms soil permeability from a physical property into a chemical measure of soil pH and nitrogen.",
        "It eliminates the need to measure drainage time because equal volumes always drain at identical speeds.",
        "It prevents confounding effects of column depth and water pressure so differences in drainage rate and retained water are attributable solely to soil texture."
      ],
      "correct": 3,
      "explanation": "【答案 D】在土壤渗透实验中，土壤质地（particle size composition）是唯一的自变量。保持各组干土体积（决定土柱高度/渗流路径）与初始注水量（决定静水压力）完全恒定，可排除混杂变量（confounding variables）的干扰，确保测得的渗透速率与保水量差异唯一源于土壤质地本身。排错：A 错，恒定体积不会改变样品粒径比例；B 错，透水性始终是物理性质，与 pH/氮化学检测无关；C 错，相同体积下砂土和黏土排水速度差异悬殊，仍必须测定时间。"
    },
    {
      "term": "Percolation Rate & Water Retention Math",
      "translation": "土壤渗透速率比值与保水量定量计算",
      "skill": "6.C",
      "rule": "渗透速率 = 渗出体积 ÷ 渗出时间；先分别求两样土的 mL/s 速率，再求倍数比。",
      "stem": "In a laboratory test, 100 mL of water was poured through equal 200 mL columns of two dry soil samples. The drainage results are recorded in the table below. How many times faster is the percolation rate of Soil Y than that of Soil X, and which soil likely has the higher clay content?",
      "clue": "How many times faster is the percolation rate of Soil Y than that of Soil X",
      "table": {
        "columns": [
          "Soil Sample",
          "Water Poured (mL)",
          "Water Drained (mL)",
          "Drainage Time (s)",
          "Water Retained (mL)"
        ],
        "rows": [
          [
            "Soil X",
            "100",
            "35",
            "70",
            "65"
          ],
          [
            "Soil Y",
            "100",
            "85",
            "17",
            "15"
          ]
        ]
      },
      "coach": "分两步计算：第一步用“渗出水量 ÷ 排水时间”分别算出 Soil X 和 Soil Y 的渗透速率（mL/s），求二者比值；第二步结合保水量（65 mL vs 15 mL）判断谁的黏粒含量更高。",
      "options": [
        "2.4 times faster; Soil Y has the higher clay content",
        "4.1 times faster; Soil X has the higher clay content",
        "10 times faster; Soil X has the higher clay content",
        "10 times faster; Soil Y has the higher clay content"
      ],
      "correct": 2,
      "explanation": "【答案 C】逐步计算：\n1. Soil X 渗透速率 = 35 mL ÷ 70 s = 0.50 mL/s。\n2. Soil Y 渗透速率 = 85 mL ÷ 17 s = 5.0 mL/s。\n3. 速率比值 = 5.0 ÷ 0.50 = 10 倍（Soil Y 比 Soil X 快 10 倍）。\n4. 质地判断：Soil X 渗水极慢且保水高达 65 mL（远高于 Soil Y 的 15 mL），说明 Soil X 黏粒含量更高，而 Soil Y 砂粒含量更高。\n排错：A（2.4 倍）仅用渗出体积相除（85 ÷ 35）而忽略时间；B（4.1 倍）仅用时间相除（70 ÷ 17）而忽略水量；D 把高黏粒与高砂粒对应关系弄反。"
    }
  ],
  "environmental-science:4.4": [
    {
      "term": "Stratospheric Temperature Gradient",
      "translation": "大气海拔–温度剖面判读与平流层增温机制",
      "skill": "2.A",
      "rule": "12–50 km 区间温度随高度由冷转暖 = 平流层，成因是 O₃ 吸收 UV-B/C 辐射放热。",
      "stem": "A weather balloon equipped with sensors collected the atmospheric temperature profile shown in the table below. Which atmospheric layer spans the 15 km to 45 km altitude interval, and what process best explains the temperature trend observed in that interval?",
      "clue": "spans the 15 km to 45 km altitude interval",
      "table": {
        "columns": [
          "Altitude (km)",
          "Air Temperature (°C)",
          "Atmospheric Pressure (kPa)"
        ],
        "rows": [
          [
            "0",
            "+15",
            "101.3"
          ],
          [
            "12",
            "−56",
            "19.4"
          ],
          [
            "15",
            "−56",
            "12.1"
          ],
          [
            "45",
            "−2",
            "0.15"
          ],
          [
            "85",
            "−90",
            "0.0004"
          ]
        ]
      },
      "coach": "观察表格中 15 km 到 45 km 的温度变化趋势（从 −56 °C 上升至 −2 °C），先锁定对应的分层名称，再回忆该层独有的辐射吸收气体。",
      "options": [
        "Stratosphere; stratospheric ozone (O₃) absorbs incoming ultraviolet (UV) radiation and converts it into heat",
        "Troposphere; infrared radiation emitted by Earth's surface warms the upper air more strongly than surface air",
        "Mesosphere; friction from burning meteors heats the air layer continuously across the globe",
        "Thermosphere; greenhouse gases such as CO₂ and H₂O vapor trap outgoing terrestrial heat"
      ],
      "correct": 0,
      "explanation": "【答案 A】表格显示 0–12 km 温度随高度下降（对流层），15–45 km 温度随高度从 −56 °C 上升至 −2 °C，随后至 85 km 再次骤降至 −90 °C（中间层）。因此 15–45 km 属于平流层（stratosphere），其升温原因是平流层臭氧（O₃）强烈吸收来自太阳的 UV-B 与 UV-C 辐射并将其转化为热能。排错：B 错，对流层在 0–12 km 且地表加热导致自下而上降温；C 错，中间层在 ~50–85 km 且随高度降温；D 错，热层在 >85 km，且其升温源于 X 射线/极紫外线吸收而非温室气体。"
    },
    {
      "term": "Atmospheric Gas Abundance & Greenhouse Role",
      "translation": "大气主要气体占比与温室气体对比",
      "skill": "1.A",
      "rule": "干洁大气 78% N₂ + 21% O₂ + 0.93% Ar + 0.04% CO₂；非极性双原子 N₂/O₂ 不吸红外，微量 CO₂ 主导温室效应。",
      "stem": "Which of the following correctly compares the relative abundance and climate role of major gases in Earth's dry lower atmosphere?",
      "clue": "relative abundance and climate role of major gases in Earth's dry lower atmosphere",
      "coach": "先核对前两大气体（N₂ 与 O₂）的准确百分比，再比较它们与微量气体 CO₂ 在吸收地球长波红外辐射上的本质差异。",
      "options": [
        "Oxygen (~78%) and nitrogen (~21%) make up 99% of dry air and act as the primary greenhouse gases trapping terrestrial infrared radiation.",
        "Carbon dioxide (~21%) and argon (~78%) dominate the troposphere and absorb nearly all incoming UV-C solar radiation.",
        "Nitrogen (~78%) and oxygen (~21%) make up ~99% of dry air, whereas trace carbon dioxide (~0.04%) strongly absorbs and re-emits outgoing infrared radiation.",
        "Water vapor (~78%) and methane (~21%) form the majority of dry air across all five atmospheric layers from the troposphere to the exosphere."
      ],
      "correct": 2,
      "explanation": "【答案 C】干洁大气由约 78% 的氮气（N₂）和 21% 的氧气（O₂）构成（合计 ~99%，另含 ~0.93% 氩气），但对称双原子分子 N₂ 与 O₂ 几乎不吸收地球辐射的长波红外线；相反，占比仅约 0.04% 的微量二氧化碳（CO₂）能强烈吸收并向各方向再辐射红外热能，在调节全球气候中发挥关键作用（ERT-4.D.1）。排错：A 把 N₂ 与 O₂ 百分比颠倒且误称二者为温室气体；B 百分比完全错误且吸收 UV-C 的主要是 O₂/O₃ 而非 CO₂/Ar；D 错，水汽（0–4%）与甲烷（~0.0002%）占比远非 78%/21%，且干洁空气不含水汽。"
    },
    {
      "term": "Tropospheric Lapse Rate Calculation",
      "translation": "对流层气温直减率定量计算",
      "skill": "6.C",
      "rule": "T(h) = T₀ − (6.5 °C/km × h)，注意最终减出负值代表零下温度。",
      "stem": "On a clear day, the air temperature at sea level (0 km) is 26.0 °C. Assuming the troposphere cools at the average environmental lapse rate of 6.5 °C/km, what is the predicted air temperature at an altitude of 6.0 km?",
      "clue": "average environmental lapse rate of 6.5 °C/km",
      "coach": "使用对流层温度公式 T(h) = T₀ − Γ × h，先算出 6.0 km 高度总共降温多少度，再从海平面 26.0 °C 中减去该降温值。",
      "options": [
        "+13.0 °C",
        "+65.0 °C",
        "−39.0 °C",
        "−13.0 °C"
      ],
      "correct": 3,
      "explanation": "【答案 D】逐步计算：\n1. 降温幅度 = 6.5 °C/km × 6.0 km = 39.0 °C。\n2. 6.0 km 处气温 = 26.0 °C − 39.0 °C = −13.0 °C。\n排错：A（+13.0 °C）算错正负号（误把 39 − 26 当正数）；B（+65.0 °C）把降温误算成了升温（26 + 39）；C（−39.0 °C）仅算出了降温幅度而忘记加上起始海平面温度 26.0 °C。"
    }
  ],
  "environmental-science:4.5": [
    {
      "term": "Hadley Cell & Subtropical Deserts",
      "translation": "哈德莱环流与 30° 副热带沙漠成因",
      "skill": "2.B",
      "rule": "0° 上升凝结失水 → 30° 干空气下沉绝热压缩增温 → 低相对湿度形成世界主要沙漠带。",
      "stem": "Many of Earth's largest deserts—including the Sahara, Arabian, Sonora, and Australian Outback deserts—are concentrated near 30° N and 30° S latitude. Which atmospheric mechanism best explains this global pattern?",
      "clue": "concentrated near 30° N and 30° S latitude",
      "coach": "先定位 30° N/S 在哈德莱环流（Hadley cell）中处于上升支还是下沉支，再分析空气在气压升高时的温度和湿度变化。",
      "options": [
        "Warm, moist air rises rapidly at 30° latitude, creating persistent low pressure that draws moisture away from surrounding continents.",
        "Cool, dry air from the upper branch of the Hadley cell descends near 30° latitude, warming via adiabatic compression and suppressing cloud formation and precipitation.",
        "The Coriolis effect completely stops surface winds at 30° latitude, preventing ocean evaporation from ever reaching landmasses.",
        "Solar insolation at 30° latitude is twice as intense as at the equator, boiling away soil moisture faster than rain can fall."
      ],
      "correct": 1,
      "explanation": "【答案 B】赤道强烈加热使暖湿空气上升并在 0° 附近绝热冷却降下大量热带雨；失去水分的冷干空气在高空流向南北约 30° 处下沉（Hadley cell descending limb），随气压升高发生绝热压缩增温，相对湿度大幅下降，从而抑制成云与降水，造就全球 30° N/S 副热带沙漠带。排错：A 错，30° 是高压下沉区而非低压上升区（0° 和 60° 才是上升区）；C 错，30° 副热带无风带并非“科氏力阻止海洋蒸发”；D 错，全年平均太阳辐射在赤道最强，30° 低于赤道。"
    },
    {
      "term": "Coriolis Effect & Prevailing Westerlies",
      "translation": "科氏力与北美盛行西风污染物输送",
      "skill": "1.C",
      "rule": "30° N → 60° N 向北空气受北半球科氏力右偏 → 自西向东的盛行西风带，将中西部污染物吹向东北。",
      "stem": "Sulfur dioxide (SO₂) and nitrogen oxides (NOₓ) emitted from coal-fired power plants in the midwestern United States (~38°–42° N) frequently cause acid deposition hundreds of kilometers away in the northeastern United States and southeastern Canada. Which combination of atmospheric factors best explains this west-to-east transport?",
      "clue": "west-to-east transport",
      "coach": "先查美国中西部纬度（38°–42° N）属于哪一个三圈环流带（Hadley / Ferrel / Polar），再判断近地面空气向北移动时受北半球科氏力向哪一侧偏转。",
      "options": [
        "Surface air moving poleward from 30° N to 60° N in the Ferrel cell is deflected to the right by the Coriolis effect, creating the Prevailing Westerlies that blow from west to east.",
        "Surface air moving toward the equator from 60° N to 30° N in the Hadley cell is deflected to the left by the Coriolis effect, forming the Northeast Trade Winds.",
        "Cold air sinking at the North Pole flows straight eastward along the 40° N parallel due to Earth's 23.5° axial tilt.",
        "Warm air rising at the equator moves directly eastward into the northeastern United States without being affected by Earth's rotation."
      ],
      "correct": 0,
      "explanation": "【答案 A】38°–42° N 位于 30° N–60° N 的费雷尔环流（Ferrel cell）范围内：近地面空气从 30° N 副热带高压向 60° N 副极地低压（向北）流动，因地球自转产生的科氏力在北半球向右偏转，形成自西向东吹拂的盛行西风带（Prevailing Westerlies），从而将中西部排放的 SO₂ 与 NOₓ 输送至美东与加拿大东南部引发酸沉降。排错：B 错，30°–60° 属费雷尔环流而非哈德莱环流，且北半球右偏而非左偏；C 错，极地气流在 60°–90° N 且风向由自转而非倾角决定；D 错，赤道上升气流不会无视自转直吹美东。"
    },
    {
      "term": "Southern Hemisphere Trade Winds",
      "translation": "南半球信风偏转与大气环流联动",
      "skill": "2.C",
      "rule": "南半球气流由 30° S 向赤道（向北）流，受科氏力向左（西）偏转 → 东南信风（自东向西推太平洋表层水）。",
      "stem": "In the Southern Hemisphere, surface air flows northward from the subtropical high-pressure belt at 30° S toward the low-pressure equatorial zone at 0°. How does the Coriolis effect deflect this airflow, and what global wind belt results?",
      "clue": "flows northward from the subtropical high-pressure belt at 30° S toward the low-pressure equatorial zone",
      "coach": "想象你站在 30° S 面朝正北（赤道方向）前进：在南半球科氏力向哪一侧偏转？朝那个方向拐弯后，风是从哪个方位吹来的？",
      "options": [
        "Deflected to the right (eastward), producing the Southwest Prevailing Westerlies",
        "Deflected to the right (westward), producing the Northeast Trade Winds",
        "Deflected to the left (eastward), producing the Polar Easterlies",
        "Deflected to the left (westward), producing the Southeast Trade Winds"
      ],
      "correct": 3,
      "explanation": "【答案 D】南半球一切水平运动气流受科氏力影响向前进方向的左侧偏转。空气从 30° S 向北吹向赤道（0°）时，面朝北方的左侧即为西方，因此气流由东南方向吹向西北方向，形成东南信风（Southeast Trade Winds）——它与北半球东北信风一起推动赤道太平洋暖水自东向西汇聚。排错：A、B 均误将南半球写成右偏；C 错，向北移动左偏是向西而非向东，且极地东风位于 60°–90° 纬度。"
    }
  ],
  "environmental-science:4.6": [
    {
      "term": "Watershed Characteristics Comparison",
      "translation": "流域地形、土壤与植被特征对洪峰与泥沙的影响",
      "skill": "1.C",
      "rule": "陡坡 + 黏土/不透水硬化面 + 低植被覆盖 = 下渗最低、峰流量最高、悬浮泥沙最重。",
      "stem": "Four neighboring watersheds of equal area (15 km²) experienced the same 6 cm rainstorm over 3 hours. Based on the watershed characteristics summarized in the table below, which watershed will most likely exhibit the highest peak stream discharge and the highest suspended sediment load?",
      "clue": "highest peak stream discharge and the highest suspended sediment load",
      "table": {
        "columns": [
          "Watershed",
          "Average Slope (%)",
          "Dominant Soil Texture",
          "Land Cover"
        ],
        "rows": [
          [
            "Watershed 1",
            "3%",
            "Sandy loam",
            "85% mature deciduous forest"
          ],
          [
            "Watershed 2",
            "5%",
            "Loam",
            "70% perennial grassland, 30% wetland"
          ],
          [
            "Watershed 3",
            "18%",
            "Clay",
            "60% recently clear-cut bare soil, 35% urban pavement"
          ],
          [
            "Watershed 4",
            "14%",
            "Sand",
            "90% undisturbed coniferous forest"
          ]
        ]
      },
      "coach": "逐项比对四个流域的三个关键水文变量：坡度越陡流速越快，黏土与不透水路面下渗最差，裸土缺乏根系最易产生悬浮泥沙。",
      "options": [
        "Watershed 1, because its sandy loam drains quickly through groundwater into the stream channel",
        "Watershed 2, because wetlands store large volumes of surface water that release sediment during storms",
        "Watershed 3, because its steep slope, low-permeability clay, urban pavement, and bare clear-cut soil minimize infiltration and maximize rapid erosive runoff",
        "Watershed 4, because coniferous needles block rainfall infiltration and sandy soils erode faster than bare clay"
      ],
      "correct": 2,
      "explanation": "【答案 C】Watershed 3 同时叠加了四个促进猛烈地表径流与侵蚀的因素：最陡坡度（18% 加速水流）、低透水性黏土（clay）与 35% 城市硬化路面（极度抑制下渗），以及 60% 刚砍伐的裸土（失去根系固土与冠层截留），因此暴雨期峰流量最大且悬浮泥沙负荷最高（ERT-4.F.1）。排错：A 错，砂壤土+成熟森林+缓坡（3%）下渗最好、产流最缓；B 错，湿地与多年生草地像海绵一样滞洪沉沙、降低泥沙负荷；D 错，90% 完整针叶林和砂土具有很高截留与下渗能力，不易出现最高峰流。"
    },
    {
      "term": "Watershed Storm Runoff Volume Calculation",
      "translation": "城市流域暴雨地表径流体积计算（FRQ 3 型）",
      "skill": "6.C",
      "rule": "先统一单位（1 km² = 10⁶ m²，1 cm = 0.01 m），再算 V_runoff = A × d × 径流比例。",
      "stem": "A 2.0 km² suburban watershed receives 5.0 cm of rainfall during an intense thunderstorm. Because roads, rooftops, and parking lots cover much of the basin, 50% of the total precipitation becomes direct surface runoff into a local creek. What volume of storm runoff, in cubic meters (m³), enters the creek?",
      "clue": "A 2.0 km² suburban watershed receives 5.0 cm of rainfall",
      "coach": "务必分三步换算单位：① 把 2.0 km² 换成 m²（记住 1 km² = 1,000 × 1,000 m²）；② 把 5.0 cm 换成 m；③ 相乘得总降水量后再乘以 50%（0.50）。",
      "options": [
        "500 m³",
        "50,000 m³",
        "100,000 m³",
        "5,000,000 m³"
      ],
      "correct": 1,
      "explanation": "【答案 B】按量纲分析严格计算：\n1. 面积换算：2.0 km² × (1,000,000 m² / 1 km²) = 2.0 × 10⁶ m²。\n2. 降雨深度换算：5.0 cm × (1 m / 100 cm) = 0.05 m。\n3. 总降水体积 = (2.0 × 10⁶ m²) × 0.05 m = 100,000 m³。\n4. 直接地表径流体积（50%）= 100,000 m³ × 0.50 = 50,000 m³（5.0 × 10⁴ m³）。\n排错：A（500 m³）误把 1 km² 当成 10,000 m²（漏乘 100）；C（100,000 m³）算的是总降水体积，忘记乘以 50% 径流系数；D（5,000,000 m³）忘记将 5.0 cm 除以 100 换算为米。"
    },
    {
      "term": "Chesapeake Bay Watershed Mitigation",
      "translation": "切萨皮克湾流域治理方案与生态机制评估",
      "skill": "7.C",
      "rule": "恢复河岸植被缓冲带与湿地可在源头—通道拦截泥沙、吸收氮磷并反硝化，从根本上缓解河口缺氧死区。",
      "stem": "To reduce recurring summer hypoxic dead zones in the Chesapeake Bay estuary, watershed managers propose restoring vegetated riparian buffers and freshwater wetlands along agricultural tributaries rather than relying solely on dredging accumulated sediment from the bay floor. Which statement best explains why this watershed-level approach is more effective?",
      "clue": "restoring vegetated riparian buffers and freshwater wetlands along agricultural tributaries",
      "coach": "比较“事后清淤（dredging）”与“流域缓冲带/湿地修复”的根本区别：引起缺氧死区（hypoxia）的核心驱动物是什么（NO₃⁻ 与 PO₄³⁻）？植物根系与湿地微生物如何拦截它们？",
      "options": [
        "Riparian roots stabilize streambanks against erosion while wetland plants and denitrifying bacteria remove excess NO₃⁻ and PO₄³⁻ from runoff before nutrients trigger algal blooms and oxygen depletion in the bay.",
        "Riparian trees warm tributary water through shading and release dissolved phosphorus that neutralizes excess nitrogen in estuarine dead zones.",
        "Freshwater wetlands convert permeable sandy soils into impervious clay barriers, accelerating agricultural stormwater delivery directly out to the open Atlantic Ocean.",
        "Vegetated buffers eliminate atmospheric N₂ from entering the watershed while dredging permanently stops farmers from applying synthetic fertilizers."
      ],
      "correct": 0,
      "explanation": "【答案 A】切萨皮克湾夏季缺氧死区的根源是上游农田和城市汇入过量氮（NO₃⁻）与磷（PO₄³⁻）引发藻华及后续好氧分解耗氧。恢复河岸植被缓冲带和湿地治本兼治标：根系固土减少河岸侵蚀与浊度，植被吸收并利用湿地反硝化细菌（denitrifying bacteria）将 NO₃⁻ 转化为无害 N₂ 释放回大气，从而在营养盐进入河口前予以截留；单纯清淤仅移除底部淤泥，反而搅动底泥释放营养盐且无法阻止上游持续排污。排错：B 错，树荫使溪水降温（提升溶解氧）而非升温，且磷不会“中和”氮；C 错，湿地通过滞留减速与下渗发挥作用，绝非加速直排；D 错，空气中 78% 的 N₂ 并非水体富营养化原因，且清淤不能制止农田施肥。"
    }
  ],
  "environmental-science:4.7": [
    {
      "term": "Cause of Earth's Seasons",
      "translation": "四季成因与“近日点误区”辨析",
      "skill": "2.A",
      "rule": "23.5° 地轴倾角决定阳光入射角（单位面积能量）与白昼时长，彻底否定日地距离成因。",
      "stem": "Earth reaches perihelion—its closest orbital distance to the Sun—in early January, yet the Northern Hemisphere experiences its coldest winter conditions around that time. Which explanation best accounts for this phenomenon?",
      "clue": "Earth reaches perihelion—its closest orbital distance to the Sun—in early January",
      "coach": "先排除一切与日地距离、太阳自身发光变化或风带无关的干扰项，聚焦 23.5° 地轴倾角在 12–1 月如何同时改变北半球的阳光角度和日照时长。",
      "options": [
        "The Sun's nuclear fusion output drops by 30% every January, reducing global insolation equally in both hemispheres.",
        "Earth moves more slowly along its orbit in January, allowing cold polar air to cover the Northern Hemisphere.",
        "Ocean currents reverse direction in January, carrying Antarctic icebergs northward across the equator.",
        "Earth's 23.5° axial tilt angles the Northern Hemisphere away from the Sun, causing solar rays to strike at a more oblique angle over a larger area and reducing hours of daylight."
      ],
      "correct": 3,
      "explanation": "【答案 D】地球四季与日地距离微小变化几乎无关，而是由 23.5° 地轴倾角（axial tilt）引起（ENG-2.A.5）。12 月至 1 月间，北半球向背离太阳的方向倾斜，太阳光线以更低、更倾斜的角度射向北半球（单位能量分散在更大面积上且穿行更厚大气层），同时白昼时长显著缩短，共同导致北半球严冬；而同一时刻南半球朝向太阳，正值盛夏。排错：A 错，太阳输出功率并无 30% 的季节波动且南北半球季节相反；B 错，近日点公转反而更快且与季节冷暖无关；C 错，大洋环流不会跨赤道逆转搬运南极冰山。"
    },
    {
      "term": "June Solstice Insolation Across Latitudes",
      "translation": "6 月夏至全球不同纬度日照与直射点对比",
      "skill": "1.B",
      "rule": "6 月 21 日太阳直射 23.5° N（北回归线），北半球纬度越高白昼越长，南半球正值冬至白昼最短。",
      "stem": "The table lists the approximate latitude of four major cities. On the June solstice (June 21), which city receives direct overhead (90°) solar rays at solar noon, and which city experiences its shortest day of the year?",
      "clue": "On the June solstice (June 21)",
      "table": {
        "columns": [
          "City",
          "Approximate Latitude",
          "Hemisphere"
        ],
        "rows": [
          [
            "Quito, Ecuador",
            "0°",
            "Equator"
          ],
          [
            "Havana, Cuba",
            "23.1° N (~23.5° N)",
            "Northern"
          ],
          [
            "Minneapolis, USA",
            "45.0° N",
            "Northern"
          ],
          [
            "Sydney, Australia",
            "33.9° S",
            "Southern"
          ]
        ]
      },
      "coach": "记住 6 月 21 日北极朝向太阳：太阳直射哪条回归线？而哪一座位于南半球的城市此时正迎来一年中白昼最短的冬至？",
      "options": [
        "Direct 90° rays: Quito (0°); Shortest day: Minneapolis (45.0° N)",
        "Direct 90° rays: Havana (~23.5° N); Shortest day: Sydney (33.9° S)",
        "Direct 90° rays: Minneapolis (45.0° N); Shortest day: Quito (0°)",
        "Direct 90° rays: Sydney (33.9° S); Shortest day: Havana (~23.5° N)"
      ],
      "correct": 1,
      "explanation": "【答案 B】6 月 21 日为北半球夏至（June solstice），北极朝向太阳倾斜 23.5°，因此正午太阳光线垂直（90°）直射北回归线 23.5° N（最接近古巴哈瓦那 Havana）；同时南半球背离太阳倾斜，处于南纬 33.9° S 的悉尼（Sydney）迎来其冬至日，为全年白昼最短、太阳高度角最低的一天。排错：A 错，赤道仅在春分与秋分获 90° 直射，且 45° N 此时正值最长夏昼；C 错，太阳直射点永远不会越过 23.5° N 到达 45° N；D 把南北半球 6 月与 12 月完全颠倒。"
    },
    {
      "term": "Solar Angle & Albedo Calculation",
      "translation": "斜射面积扩散与冰雪反照率吸收功率计算",
      "skill": "6.C",
      "rule": "先算斜射单位面积入射强度（I = P ÷ A），再乘以吸收分数 (1 − α) 得净吸收功率。",
      "stem": "A beam of incoming solar radiation delivering 1,000 W strikes a flat 1.0 m² area near the equator at a 90° angle (1,000 W/m²). At a high-latitude site where the solar elevation angle is 30° (sin 30° = 0.50), the same 1,000 W beam is spread over 2.0 m² of fresh snow with an albedo of 0.80 (80% reflected). How much solar power per square meter (W/m²) is absorbed by the snow-covered surface?",
      "clue": "spread over 2.0 m² of fresh snow with an albedo of 0.80",
      "coach": "分两步计算：第一步把 1,000 W 除以斜射覆盖的 2.0 m²，求雪面单位面积收到的入射功率；第二步注意反照率 0.80 是“反射”比例，求“吸收”应乘以多少？",
      "options": [
        "200 W/m²",
        "400 W/m²",
        "100 W/m²",
        "500 W/m²"
      ],
      "correct": 2,
      "explanation": "【答案 C】分步计算：\n1. 30° 斜射入射强度 = 1,000 W ÷ 2.0 m² = 500 W/m²（等价于 1,000 × sin 30° = 500 W/m²）。\n2. 雪面吸收比例 = 1 − 反照率 = 1 − 0.80 = 0.20（20%）。\n3. 单位面积净吸收功率 = 500 W/m² × 0.20 = 100 W/m²。\n排错：A（200 W/m²）忽略了 30° 斜射扩为 2.0 m²，直接用 1,000 × 0.20；B（400 W/m²）算的是被反射的功率（500 × 0.80）而非吸收功率；D（500 W/m²）仅算了斜射入射强度而遗漏了雪面 80% 的高反照率反射。"
    }
  ],
  "environmental-science:4.8": [
    {
      "term": "Rain Shadow Cross-Section Analysis",
      "translation": "海岸山脉迎风坡与背风坡雨影效应机制",
      "skill": "2.B",
      "rule": "迎风坡 Site A：湿空气抬升膨胀冷却凝结降雨；背风坡 Site B：干空气下沉压缩增温成雨影。",
      "stem": "The cross-section above shows prevailing winds blowing from west to east off an ocean across a coastal mountain range, with Site A on the windward slope and Site B on the leeward slope. Which sequence of atmospheric processes best explains why Site A supports a temperate forest while Site B is an arid rain shadow desert?",
      "clue": "Site A on the windward slope and Site B on the leeward slope",
      "figure": "apes-fig-rain-shadow",
      "coach": "沿着图示 W → E 风向箭头分两段追踪：先看 Site A（海洋湿空气上升遇冷发生什么），再看越过山脊到达 Site B 时失去水分的空气下沉后温度和湿度如何变化。",
      "options": [
        "Moist ocean air rises along Site A, expands and cools adiabatically to condense and precipitate, and the resulting dry air descends along Site B, compressing and warming adiabatically.",
        "Dry air sinks along Site A to trigger condensation, while warm humid ocean air rises over Site B and evaporates all surface soil moisture.",
        "Cold mountain rock at Site A freezes incoming solar radiation, while volcanic heat released at Site B prevents clouds from forming.",
        "Ocean air warms as it rises up Site A due to lower pressure, holding more water vapor until it cools and rains heavily across Site B."
      ],
      "correct": 0,
      "explanation": "【答案 A】如图所示，来自海洋的湿润盛行风自西向东吹向山脉，在迎风坡 Site A 被迫地形抬升，随气压降低发生绝热膨胀冷却，水汽达到露点后凝结成云并降下丰沛降水，滋养温带森林；失去水分的干空气越过山脊沿背风坡 Site B 下沉，随气压升高发生绝热压缩增温，相对湿度极低，形成干旱的雨影沙漠（ENG-2.B.2）。排错：B 把迎风上升与背风下沉完全颠倒；C 错，雨影与“冻结辐射”或“火山热”无关；D 错，空气上升气压降低是膨胀降温而非升温，且高温空气水汽饱和容量增大而非凝结。"
    },
    {
      "term": "Ocean Currents & Maritime Moderation",
      "translation": "同纬度海洋性气候、暖流与大陆雨影对比",
      "skill": "1.C",
      "rule": "同纬度比温差与冬温：沿海+暖流（高比热容+热带传热）= 冬暖夏凉；内陆+背风坡 = 严寒干燥温差大。",
      "stem": "London, United Kingdom (51.5° N) and Calgary, Canada (51.0° N) lie at nearly identical latitudes, yet London averages +5 °C in January with abundant winter rain, whereas Calgary averages −7 °C in January with dry winter air and much larger seasonal temperature swings. Which geographic factors best explain this climate difference?",
      "clue": "lie at nearly identical latitudes",
      "coach": "既然两城纬度几乎相同（入射太阳辐射相近），请从海陆位置（水的高比热容）、大西洋暖流以及落基山脉位置三个地理因子切入分析。",
      "options": [
        "London sits directly on the equator during winter due to axial precession, while Calgary experiences 24-hour polar darkness.",
        "Calgary receives half as much summer daylight as London because of Earth's 23.5° axial tilt.",
        "London's temperatures are moderated by the high specific heat capacity of the Atlantic Ocean and heat carried by the warm Gulf Stream/North Atlantic Drift, whereas Calgary lies inland in the rain shadow of the Rocky Mountains.",
        "Calgary lies next to a warm Pacific ocean current that suppresses winter precipitation, whereas London sits in the rain shadow of the Alps."
      ],
      "correct": 2,
      "explanation": "【答案 C】两座城市处于几乎相同的 51° N 纬度，年均太阳辐射几何条件近乎一致。伦敦气候温和湿润是因为紧邻大西洋（水的高比热容有效缓和冬夏温差）且受墨西哥湾暖流/北大西洋暖流向高纬输送暖水加热盛行西风；相反，卡尔加里深居北美内陆，失去海洋调温缓冲，同时位于落基山脉东侧背风坡雨影区，因此冬季严寒干燥且年温差巨大（ENG-2.B.1）。排错：A、B 错，同纬度两城昼长与太阳高度角相同，伦敦不可能在赤道、51° N 也不在极圈内；D 错，卡尔加里不靠太平洋，伦敦也远离阿尔卑斯山。"
    },
    {
      "term": "Adiabatic Temperature Calculation",
      "translation": "越山干湿绝热温度分段计算（焚风效应）",
      "skill": "6.C",
      "rule": "迎风先干（−10 °C/km）后湿（−5 °C/km）到山顶，背风干空气下沉全程 +10 °C/km。",
      "stem": "A parcel of moist ocean air at sea level (0 km) on the windward coast begins at 20 °C. As prevailing winds force it up a 3.0 km coastal mountain, it cools at the dry adiabatic rate (10 °C/km) for the first 1.0 km until reaching its dew point, then cools at the moist adiabatic rate (5 °C/km) for the remaining 2.0 km to the summit while losing its moisture as rain. As the now-dry air descends 3.0 km down the leeward slope, it warms at the dry adiabatic rate (10 °C/km). What is the air temperature at sea level (0 km) in the leeward rain shadow?",
      "clue": "warms at the dry adiabatic rate (10 °C/km)",
      "coach": "按三个高程路段分段列式：① 迎风 0→1 km 降多少度？② 迎风 1→3 km（共爬升 2 km）再降多少度得山顶温度？③ 背风 3→0 km（下降 3 km）干绝热升多少度？",
      "options": [
        "10 °C",
        "15 °C",
        "20 °C",
        "30 °C"
      ],
      "correct": 3,
      "explanation": "【答案 D】分段精确计算：\n1. 迎风坡 0 → 1.0 km（未饱和，干绝热 −10 °C/km）：20 °C − (10 °C/km × 1.0 km) = 10 °C。\n2. 迎风坡 1.0 → 3.0 km（凝结降雨，湿绝热 −5 °C/km，爬升 2.0 km）：10 °C − (5 °C/km × 2.0 km) = 0 °C（山顶气温）。\n3. 背风坡 3.0 → 0 km（干空气下沉 3.0 km，干绝热 +10 °C/km）：0 °C + (10 °C/km × 3.0 km) = 30 °C。\n由此可见，由于迎风坡水汽凝结释放了潜热，背风坡山脚温度（30 °C）比迎风坡起点（20 °C）高出整整 10 °C！排错：A（10 °C）误用湿绝热或算错山顶温度；B（15 °C）误把背风坡下沉按 5 °C/km 计算；C（20 °C）是典型直觉陷阱，以为回到同海拔温度必然复原而忽略了潜热释放。"
    }
  ],
  "environmental-science:4.9": [
    {
      "term": "El Niño Upwelling & Global Impacts",
      "translation": "厄尔尼诺对秘鲁渔业与西太平洋干旱的生态机制",
      "skill": "7.A",
      "rule": "El Niño 信风减弱 → 暖水东移、东太平洋温跃层加深阻断营养盐上涌 → 秘鲁渔业衰退且澳/印尼干旱。",
      "stem": "During a strong El Niño event, commercial anchovy fisheries off the coast of Peru collapse while Indonesia and eastern Australia frequently experience severe drought and widespread wildfires. Which mechanism best explains both of these environmental problems?",
      "clue": "anchovy fisheries off the coast of Peru collapse while Indonesia and eastern Australia frequently experience severe drought",
      "coach": "沿着“信风强弱 → 暖水堆积位置 → 东太平洋温跃层与上涌流 → 降雨云带位置”的四步因果链，逐一排查四个选项的方向是否正确。",
      "options": [
        "Intensified westward trade winds push warm water toward Australia, increasing upwelling off Peru and starving anchovies of warm surface currents.",
        "Weakened trade winds allow warm surface water to accumulate in the eastern Pacific, deepening the thermocline to suppress nutrient-rich upwelling off Peru while shifting convective rainfall eastward away from Australia and Indonesia.",
        "Stronger easterly winds reverse Earth's Coriolis effect, diverting Antarctic glaciers into the western Pacific and freezing coastal waters off Indonesia.",
        "Melting Arctic sea ice lowers global sea level, halting ocean circulation across the Atlantic while warming deep ocean trenches off Australia."
      ],
      "correct": 1,
      "explanation": "【答案 B】强厄尔尼诺（El Niño）期间，赤道太平洋信风减弱（甚至反转），表层暖水向东回流堆积于南美西岸（东太平洋），导致秘鲁沿岸温跃层加深、阻断富含营养盐的冷水上涌（upwelling），浮游植物生产力骤降进而引发鳀鱼渔业崩盘；与此同时，暖水池与低气压对流雨带整体东移离开西太平洋，导致澳大利亚和印尼出现高压下沉、严重干旱与野火（ENG-2.C.1, ENG-2.C.2）。排错：A 描述的是拉尼娜（且上涌增强会促进而非削弱鳀鱼渔业）；C 错，风力不可能逆转地球自转产生的科氏力；D 错，融冰会使海平面上升而非下降，且与 ENSO 机制无关。"
    },
    {
      "term": "Identifying La Niña from Buoy Data",
      "translation": "依据太平洋浮标监测数据识别拉尼娜相位",
      "skill": "5.A",
      "rule": "拉尼娜 = 最强西向信风 + 东太平洋显著负海温距平 + 最浅温跃层 + 最高渔获量 + 澳印尼多雨/美南干旱。",
      "stem": "Oceanographers collected annual equatorial Pacific buoy data and Peruvian anchovy harvest records over four years, summarized in the table below. Which year most clearly represents a strong La Niña event, and what weather pattern is most likely in Indonesia and the southern United States during that year?",
      "clue": "most clearly represents a strong La Niña event",
      "table": {
        "columns": [
          "Year",
          "Westward Trade Wind Speed (m/s)",
          "Eastern Pacific SST Anomaly (°C)",
          "Eastern Pacific Thermocline Depth (m)",
          "Peruvian Anchovy Catch (Million Metric Tons)"
        ],
        "rows": [
          [
            "Year 1",
            "7.2",
            "+0.1",
            "45",
            "8.0"
          ],
          [
            "Year 2",
            "2.4",
            "+2.1",
            "115",
            "2.8"
          ],
          [
            "Year 3",
            "11.6",
            "−1.6",
            "22",
            "10.4"
          ],
          [
            "Year 4",
            "6.9",
            "−0.2",
            "48",
            "7.8"
          ]
        ]
      },
      "coach": "对比四年数据：哪一年向西信风最快、东太平洋海温显著偏冷（负距平 ≤ −0.5 °C）、温跃层最浅且鳀鱼产量最高？确定年份后再对应拉尼娜的跨区降水特征。",
      "options": [
        "Year 2; severe flooding in Peru and heavy snowfall across eastern Australia",
        "Year 1; collapsed coastal upwelling in Peru and severe drought in Indonesia",
        "Year 3; heavier-than-normal rainfall in Indonesia and drier-than-normal conditions across the southern United States",
        "Year 3; severe drought in Indonesia and heavy flooding along the desert coast of Peru"
      ],
      "correct": 2,
      "explanation": "【答案 C】对比监测数据：Year 3 呈现出最强的西向信风（11.6 m/s）、显著偏冷的东太平洋海表温度距平（−1.6 °C）、最浅的温跃层（22 m，强烈上涌）以及最高的秘鲁鳀鱼渔获量（10.4 百万吨），典型对应强拉尼娜（La Niña）事件（Year 1 和 Year 4 为常态，Year 2 为强厄尔尼诺）。拉尼娜期间暖水在西太平洋进一步堆积，给印尼和澳大利亚带来高于常年的强降雨与洪涝，而美国南部（及秘鲁沿岸）趋于偏干。排错：A 错，Year 2 是厄尔尼诺且澳洲偏干；B 错，Year 1 距平仅 +0.1 °C 为常态年；D 把拉尼娜在印尼与秘鲁的干湿效应完全颠倒。"
    },
    {
      "term": "ENSO Fishery Percent Decrease",
      "translation": "厄尔尼诺渔业减产百分比计算（FRQ 3 型）",
      "skill": "6.B",
      "rule": "减产百分比 = (常态渔获 − 厄尔尼诺渔获) ÷ 常态渔获 × 100%，分母永远是初始常态值。",
      "stem": "In a neutral Pacific year, Peruvian fishing fleets harvested 8.0 million metric tons of anchovies. During the following strong El Niño year, suppressed coastal upwelling caused the harvest to drop to 2.8 million metric tons. What was the percent decrease in the Peruvian anchovy harvest from the neutral year to the El Niño year?",
      "clue": "harvest to drop to 2.8 million metric tons",
      "coach": "使用百分比变化公式：先计算减产绝对量（8.0 减 2.8），再除以常态初始值 8.0 并乘以 100%，注意不要把“剩余比例”当成“减少比例”。",
      "options": [
        "65%",
        "35%",
        "52%",
        "186%"
      ],
      "correct": 0,
      "explanation": "【答案 A】按百分比变化公式逐步计算：\n1. 渔获减少量 = 8.0 − 2.8 = 5.2 million metric tons。\n2. 减少百分比 = (5.2 ÷ 8.0) × 100% = 0.65 × 100% = 65%。\n排错：B（35%）算的是厄尔尼诺年剩余的产量占比（2.8 ÷ 8.0 = 35%）而非减少百分比；C（52%）直接将差值 5.2 放大十倍却忘记除以 8.0；D（186%）错将分母用成了最终值 2.8（5.2 ÷ 2.8 × 100% ≈ 186%）。"
    }
  ],
  "environmental-science:5.1": [
    {
      "term": "Tragedy of the Commons Mechanism",
      "translation": "公地悲剧的核心激励机制",
      "skill": "1.B",
      "rule": "收益 100% 归个人、退化成本由全体分摊 → 无人自愿减产 → 共享资源枯竭。",
      "stem": "In an unregulated international fishery beyond any nation's exclusive economic zone, commercial vessels continue expanding their fleets and increasing annual harvests even as scientists warn that the bluefin tuna population is nearing collapse. Which of the following best explains why individual fishing operators continue to overharvest this shared resource?",
      "clue": "continue to overharvest this shared resource",
      "coach": "紧扣 EIN-2.A.1 思考每个理性船主的算盘：多捕一吨鱼的利润归谁？鱼群萎缩的损失又由谁承担？若只有自己主动停捕，会发生什么？",
      "options": [
        "Each operator captures the full short-term profit from catching additional fish, while the long-term ecological cost of stock depletion is distributed across all fishers.",
        "International maritime laws legally require commercial fleets to harvest a minimum quota every year or forfeit their vessels.",
        "Bluefin tuna are a nonrenewable mineral resource whose natural reproductive rate is zero regardless of fishing effort.",
        "Commercial fishers lack any technological means to monitor fish populations or communicate stock declines to other fleets."
      ],
      "correct": 0,
      "explanation": "【答案 A】公海金枪鱼属于典型的开放获取共享资源（commons）。在缺乏总量配额与执法约束时，单个捕捞船主多捕鱼可独享全部短期经济利润，而鱼群枯竭的长期代价由所有捕捞者共同分摊；若某船主单方面限捕，留下的鱼只会被竞争对手捕走，导致个体自利行为最终摧毁公共渔场（EIN-2.A.1）。排错：B 错，公海无强制最低捕捞额法律；C 错，鱼类属于可再生生物资源，只是过度捕捞超过其再生速率；D 错，题干明确指出科学家已发出濒临崩溃的警告，问题根源是激励机制而非不知情。"
    },
    {
      "term": "Policy Remedies for Shared Resources",
      "translation": "共享资源治理方案评价",
      "skill": "7.B",
      "rule": "有效破解方案必须限制总开采量或将外部成本内部化（配额/税费/许可/产权），补贴开采反而雪上加霜。",
      "stem": "A semiarid grazing commons shared by 40 independent livestock herders has suffered severe vegetation loss and soil erosion due to unregulated overgrazing. Which policy intervention would most directly resolve this tragedy of the commons while maintaining long-term pasture productivity?",
      "clue": "most directly resolve this tragedy of the commons",
      "coach": "逐一检验四个选项对“总放牧牲畜头数”的影响：哪一项能直接将放牧总量约束在草场环境容纳量之内，并把过度放牧的成本与使用者挂钩？",
      "options": [
        "Providing government subsidies to help herders purchase additional cattle and expand herd sizes",
        "Eliminating all local grazing fees so herders can afford supplemental hay during droughts",
        "Establishing a science-based grazing permit system that caps total livestock below carrying capacity and enforces penalties for exceeding allocations",
        "Opening the pasture to neighboring regions so more herders can share the economic benefits of the land"
      ],
      "correct": 2,
      "explanation": "【答案 C】建立基于草场承载力（carrying capacity）的放牧许可证与配额上限制度，并对超额放牧施加罚则，可直接约束总放牧量不超过植被再生速率，把外部生态成本内部化，是治理公地悲剧的经典有效手段。排错：A 错，补贴购牛会直接推高牲畜存栏量，加速草场退化；B 错，取消放牧费降低了放牧成本，只会鼓励进一步超载放牧；D 错，向邻区开放会增大使用者数量 N，进一步放大收益独享、成本公摊的悲剧效应。"
    },
    {
      "term": "Shared Aquifer Depletion Calculation",
      "translation": "共享含水层净亏空与耗竭年限计算",
      "skill": "6.C",
      "rule": "总抽水量 = 农场数 × 单户抽水量；净亏空 = 总抽水量 − 自然补给量；枯竭年限 = 可用储量 ÷ 净亏空。",
      "stem": "An unconfined groundwater aquifer shared by 25 unregulated farms contains 6.0 × 10⁷ m³ of usable water and receives natural recharge of 2.0 × 10⁶ m³ per year. If each farm withdraws 2.0 × 10⁵ m³ of water per year for irrigation, how many years will it take to deplete the usable water in the aquifer?",
      "clue": "receives natural recharge of 2.0 × 10⁶ m³ per year",
      "table": {
        "columns": [
          "Aquifer Parameter",
          "Value",
          "Units"
        ],
        "rows": [
          [
            "Usable groundwater storage",
            "6.0 × 10⁷",
            "m³"
          ],
          [
            "Number of unregulated farms",
            "25",
            "farms"
          ],
          [
            "Annual withdrawal per farm",
            "2.0 × 10⁵",
            "m³ / farm·yr"
          ],
          [
            "Annual natural recharge",
            "2.0 × 10⁶",
            "m³ / yr"
          ]
        ]
      },
      "coach": "按三步计算：① 先算 25 个农场每年合计抽水多少 m³；② 减去每年 2.0 × 10⁶ m³ 的自然补给量，得到每年净减少量；③ 用可用总储量 6.0 × 10⁷ m³ 除以每年净减少量。",
      "options": [
        "12 years",
        "15 years",
        "20 years",
        "30 years"
      ],
      "correct": 2,
      "explanation": "【答案 C】分步计算如下：① 25 个农场年总抽水量 = 25 × 2.0 × 10⁵ m³/yr = 5.0 × 10⁶ m³/yr；② 年净亏损量 = 总抽水量 − 自然补给量 = 5.0 × 10⁶ − 2.0 × 10⁶ = 3.0 × 10⁶ m³/yr；③ 可用储量耗竭时间 = (6.0 × 10⁷ m³) ÷ (3.0 × 10⁶ m³/yr) = 20 年。排错：A（12 年）漏减了自然补给量（6.0 × 10⁷ ÷ 5.0 × 10⁶ = 12）；B（15 年）算错了净亏损量；D（30 年）误用自然补给量而非净亏损量作分母（6.0 × 10⁷ ÷ 2.0 × 10⁶ = 30）。"
    }
  ],
  "environmental-science:5.2": [
    {
      "term": "Clearcutting Aquatic Impacts",
      "translation": "皆伐对溪流水温、浊度与溶解氧的连锁影响",
      "skill": "1.A",
      "rule": "去遮阴 → 水温↑ → DO↓；断根固土 → 泥沙冲刷 → 浊度↑、洪涝↑。",
      "stem": "A timber company clearcuts a steep, forested watershed bordering a cold-water trout stream, leaving bare soil along the stream banks. Which combination of abiotic changes is most likely to occur in the stream during the first summer after harvesting?",
      "clue": "leaving bare soil along the stream banks",
      "coach": "逐项检验皆伐后溪流的四个关键非生物指标：太阳直射增加 → 水温怎么变？水温变化如何影响溶解氧（DO）？失去根系后泥沙浑浊度怎么变？",
      "options": [
        "Lower water temperature, higher dissolved oxygen, and lower sediment turbidity",
        "Higher water temperature, lower dissolved oxygen, and higher sediment turbidity",
        "Higher water temperature, higher dissolved oxygen, and lower peak flood runoff",
        "Lower water temperature, lower nutrient runoff, and higher groundwater infiltration"
      ],
      "correct": 1,
      "explanation": "【答案 B】河岸林冠被皆伐后，阳光直接照射地表与溪流，使水温显著上升；氧气在温暖水体中的溶解度下降，导致溶解氧（DO）降低；同时失去根系固土与植被缓冲，雨水冲刷裸土带入大量泥沙，推高水体浑浊度（turbidity）（EIN-2.B.1）。排错：A 和 D 均错把水温变化方向说反；C 错，水温升高会使溶解氧降低而非升高，且皆伐会增大而非降低洪峰径流。"
    },
    {
      "term": "Clearcut Watershed Data Analysis",
      "translation": "森林与皆伐流域水文养分对比分析",
      "skill": "5.E",
      "rule": "皆伐使蒸腾和植物吸收骤降，导致径流量、泥沙量和硝酸盐淋失量全面暴涨。",
      "stem": "Ecologists monitored two adjacent forested watersheds of identical size in New Hampshire for five years. Watershed A remained an intact hardwood forest, while Watershed B was completely clearcut in Year 1. Based on the mean annual data in the table, which statement best explains the dramatic increase in nitrate (NO₃⁻) export from Watershed B?",
      "clue": "dramatic increase in nitrate (NO₃⁻) export from Watershed B",
      "table": {
        "columns": [
          "Measured Parameter",
          "Watershed A (Intact Forest)",
          "Watershed B (Clearcut)"
        ],
        "rows": [
          [
            "Annual Stream Runoff (mm)",
            "750",
            "1,050"
          ],
          [
            "Suspended Sediment Export (kg/ha·yr)",
            "25",
            "380"
          ],
          [
            "Nitrate (NO₃⁻) Export (kg/ha·yr)",
            "2.0",
            "52.0"
          ],
          [
            "Mean Summer Stream Temp (°C)",
            "14.5",
            "20.2"
          ]
        ]
      },
      "coach": "结合经典 Hubbard Brook 流域实验数据思考：活树根系平时在氮循环中扮演什么角色？树木全部砍伐且地表径流大增后，土壤中未被吸收的易溶硝酸盐（NO₃⁻）去向何处？",
      "options": [
        "Clearcutting killed all soil nitrifying bacteria, forcing atmospheric N₂ gas to dissolve directly into stream water as nitrate.",
        "Intact forests release more nitrogen into groundwater than clearcut areas because deep tree roots pump fertilizer down into streams.",
        "Warmer stream temperatures caused dissolved oxygen to react directly with bedrock to form nitrate precipitates.",
        "Removing living trees eliminated plant nutrient uptake and increased surface runoff, allowing water-soluble NO₃⁻ ions to leach rapidly from soil into the stream."
      ],
      "correct": 3,
      "explanation": "【答案 D】健康森林中树木根系不断同化吸收土壤中的硝酸盐（NO₃⁻），同时蒸腾作用减少了地表与壤中径流。皆伐清除了活体植物吸收通道，而温暖裸露土壤中分解与硝化作用仍在进行，叠加年径流从 750 mm 增至 1,050 mm，导致带负电、难以被土壤胶体吸附的 NO₃⁻ 剧烈淋失入河（从 2.0 飙升至 52.0 kg/ha·yr），易引发下游富营养化。排错：A 错，N₂ 不会直接溶解变为 NO₃⁻；B 错，表格数据清楚显示完整林（Watershed A）硝酸盐输出极低；C 错，溶解氧不与基岩反应生成硝酸盐。"
    },
    {
      "term": "Deforestation Carbon Release Calculation",
      "translation": "森林皆伐焚烧释放 CO₂ 量计算",
      "skill": "6.C",
      "rule": "总释放碳量 = 面积 × 单位面积碳储量 × 释放比例；再乘以 44/12 得 CO₂ 质量。",
      "stem": "A 500-hectare tract of temperate forest stores an average of 120 metric tons of carbon per hectare in aboveground biomass. If the tract is clearcut and 60% of the stored carbon is oxidized to CO₂ through burning and slash decomposition within five years, how many metric tons of CO₂ are released into the atmosphere? (Use molecular mass ratio 44/12 for CO₂/C.)",
      "clue": "60% of the stored carbon is oxidized to CO₂",
      "coach": "按三步列式并保留单位：① 总储碳量 = 500 ha × 120 metric tons C/ha；② 乘以 0.60 得氧化的碳质量；③ 乘以 44/12 换算为 CO₂ 质量（metric tons CO₂）。",
      "options": [
        "36,000 metric tons of CO₂",
        "60,000 metric tons of CO₂",
        "132,000 metric tons of CO₂",
        "220,000 metric tons of CO₂"
      ],
      "correct": 2,
      "explanation": "【答案 C】分步计算：① 地上总碳储量 = 500 ha × 120 t C/ha = 60,000 metric tons C；② 5 年内氧化释放的碳量 = 60,000 × 0.60 = 36,000 metric tons C；③ 换算为 CO₂ 质量 = 36,000 × (44 / 12) = 36,000 × 11 / 3 = 12,000 × 11 = 132,000 metric tons CO₂（EIN-2.B.2）。排错：A（36,000）仅算出了碳质量而未换算成 CO₂；B（60,000）是林地总储碳量；D（220,000）忘记乘以 60% 的氧化比例（60,000 × 44/12 = 220,000）。"
    }
  ],
  "environmental-science:5.3": [
    {
      "term": "Author Perspective & Assumptions on Green Revolution",
      "translation": "绿色革命论述中的作者立场与隐含假设",
      "skill": "3.B",
      "rule": "Skill 3.B 紧扣文本原话：从作者极力主张的单一目标反推其忽略的约束条件或前提假设。",
      "stem": "An editorial argues: 'Expanding mechanized monoculture of high-yield hybrid grains across all developing nations is the only realistic path to global food security, because doubling per-hectare output guarantees abundant, affordable calories for growing populations.' Which of the following best describes an underlying assumption in the author's perspective?",
      "clue": "only realistic path to global food security",
      "coach": "定位作者断言的核心逻辑：作者认为只要全面推广机械化高产单一栽培就能保证粮食长期充裕廉价，这背后默许了关于化石燃料、水资源、小农经济或生态代价的什么假设？",
      "options": [
        "The author assumes that fossil fuels, irrigation water, and synthetic fertilizers required by industrial high-yield farming will remain affordable and ecologically sustainable.",
        "The author assumes that organic polyculture produces higher short-term grain yields per hectare than mechanized hybrid monoculture.",
        "The author assumes that global human population will decline rapidly over the next two decades, eliminating the need for higher yields.",
        "The author assumes that small subsistence farmers prefer using draft animals over tractors even when mechanized equipment is free."
      ],
      "correct": 0,
      "explanation": "【答案 A】作者断言全面推广高产杂交单一种植与机械化是保障粮食安全的唯一现实路径，其隐含前提假设是支撑绿色革命模式的高投入资源（化石燃料、灌溉淡水与合成化肥）将持续廉价可得，且由此引发的土壤退化、水体富营养化与温室气体排放不会反噬长期粮食生产（Skill 3.B，EIN-2.C.1–2）。排错：B 与作者力挺机械化单一栽培的立场正好相反；C 与文中 'growing populations' 矛盾；D 在文中毫无依据。"
    },
    {
      "term": "Mechanization Trade-Offs",
      "translation": "农业机械化的经济效益与环境代价",
      "skill": "1.B",
      "rule": "机械化 = 规模效率与利润↑ + 化石燃料依赖、CO₂ 排放与土壤压实↑。",
      "stem": "During the Green Revolution, many medium-sized grain farms transitioned from manual labor and draft animals to large diesel-powered tractors and combine harvesters operating over uniform monoculture fields. Which statement accurately describes a paired benefit and drawback of this agricultural mechanization?",
      "clue": "paired benefit and drawback of this agricultural mechanization",
      "coach": "紧扣 EIN-2.C.2：先确认机械化带来的正面农业经济效应，再锁定最直接的能源/环境负面代价，警惕将“减少化石燃料”或“提高生物多样性”误当优点。",
      "options": [
        "It reduced the need for irrigation water while eliminating soil compaction across plowed fields.",
        "It increased harvesting efficiency and farm profits while increasing reliance on fossil fuels and greenhouse gas emissions.",
        "It increased crop genetic diversity across large fields while lowering upfront capital costs for small subsistence farmers.",
        "It eliminated synthetic fertilizer runoff while requiring substantially more manual labor per hectare."
      ],
      "correct": 1,
      "explanation": "【答案 B】农业机械化通过大型农机具实现连片高速耕作与收割，显著提高农业生产效率并扩大农场利润（EIN-2.C.2）；但重型柴油机械消耗大量化石燃料、排放 CO₂ 与 NOₓ，且反复碾压易导致土壤压实（soil compaction）。排错：A 错，机械化既不减少灌溉需水，反而加剧土壤压实；C 错，机械化通常配套单一栽培导致遗传多样性下降，且购置农机资本门槛高，不利于小农；D 错，机械化大幅减少单位面积人工投入，且不消除化肥径流。"
    },
    {
      "term": "Green Revolution Yield & Energy Subsidy Calculation",
      "translation": "绿色革命粮食单产增长率与化石能源投入计算",
      "skill": "6.B",
      "rule": "增长率 = (新值 − 旧值) / 旧值 × 100%；审清题目问的是单产增幅还是能量补贴比。",
      "stem": "After adopting Green Revolution dwarf wheat varieties, irrigation, and synthetic fertilizers, a farming region's average wheat yield increased from 1.6 metric tons per hectare in 1960 to 4.4 metric tons per hectare in 1985. What was the percent increase in average wheat yield over this 25-year period?",
      "clue": "increased from 1.6 metric tons per hectare in 1960 to 4.4 metric tons per hectare",
      "coach": "套用百分比变化公式：[(4.4 − 1.6) / 1.6] × 100%。注意分母一定是 1960 年的初始单产 1.6，切勿误用 4.4 作分母。",
      "options": [
        "63.6%",
        "135%",
        "175%",
        "275%"
      ],
      "correct": 2,
      "explanation": "【答案 C】套用百分比变化公式：% Increase = [(4.4 − 1.6) / 1.6] × 100% = (2.8 / 1.6) × 100% = 1.75 × 100% = 175%。排错：A（63.6%）误将新值 4.4 当作分母（2.8 / 4.4 ≈ 63.6%）；B（135%）为算术错误；D（275%）算出了新单产占旧单产的倍数百分比（4.4 / 1.6 = 275%），忘记减去基数 100%。"
    }
  ],
  "environmental-science:5.4": [
    {
      "term": "Conventional Tilling Effects",
      "translation": "常规翻耕对土壤侵蚀与碳循环的影响",
      "skill": "1.A",
      "rule": "翻耕破团粒去残茬 → 风蚀水蚀↑ + 暴露土壤有机质加速氧化释放 CO₂。",
      "stem": "Before planting corn each spring, a farm uses deep conventional tilling to overturn the upper 25 cm of soil and bury all previous crop residue. Compared with leaving crop residue undisturbed on the surface, which of the following is the most direct environmental consequence of repeated deep tilling?",
      "clue": "deep conventional tilling to overturn the upper 25 cm of soil",
      "coach": "回忆翻耕（EIN-2.D.1）如何同时改变土壤物理结构与土壤碳库：失去残茬覆盖且团粒破碎后会加剧什么？深层有机质接触充足氧气后微生物呼吸又会释放什么气体？",
      "options": [
        "Increased wind and water erosion of topsoil and accelerated release of CO₂ from exposed soil organic matter",
        "Complete elimination of nitrate leaching into groundwater because overturned soil traps all negatively charged ions",
        "Permanent increase in soil humus depth and mycorrhizal fungal biodiversity",
        "Decreased atmospheric carbon dioxide as plowed soil immediately converts atmospheric N₂ into carbonate rock"
      ],
      "correct": 0,
      "explanation": "【答案 A】常规深翻打碎土壤团粒与根系网络并清除地表残茬保护层，使裸露表土极易遭受风蚀与水蚀；同时翻土增加土壤通气量，加速好氧微生物分解土壤有机质，将储存的土壤碳以 CO₂ 形式释放回大气（EIN-2.D.1）。排错：B 错，翻耕裸地反而加大地表径流与养分流失；C 错，频繁翻耕消耗腐殖质并破坏菌根真菌网络；D 错，翻耕净释放而非吸收 CO₂，且土壤不把 N₂ 转为碳酸盐岩。"
    },
    {
      "term": "Slash-and-Burn Fertility Decline",
      "translation": "热带刀耕火种短暂肥力与迅速退化机制",
      "skill": "2.C",
      "rule": "热带养分在林不在土；草木灰仅暂肥 2–3 年，暴雨淋失后土地贫瘠迫使继续毁林。",
      "stem": "Farmers clear a section of tropical rainforest using slash-and-burn agriculture. Crop yields are relatively high during the first two growing seasons, but by the fourth season yields plummet and the plot is abandoned. Which statement best explains why fertility declines so rapidly on slash-and-burn plots in the tropics?",
      "clue": "yields plummet and the plot is abandoned",
      "coach": "结合热带雨林生态系统养分分布特征：原本森林里的养分主要存在树木里还是土壤里？烧出的草木灰在热带高频强降雨下会发生什么过程？",
      "options": [
        "Burning vegetation permanently freezes soil microbial activity so organic matter can never decompose again.",
        "Slash-and-burn fields suffer severe winter frost heave that pushes fertile topsoil beneath the bedrock.",
        "Tropical soils contain excess limestone that neutralizes ash nutrients into insoluble quartz sand within three years.",
        "Most rainforest nutrients were stored in living biomass; ash briefly enriches the topsoil, but intense tropical rainfall quickly leaches those soluble nutrients away once tree cover is removed."
      ],
      "correct": 3,
      "explanation": "【答案 D】热带雨林高温高湿导致养分快速循环并主要储存在活体植物生物量中，底层土壤本身风化强烈且养分贫瘠。刀耕火种释放的草木灰提供短暂矿质养分脉冲，但失去林冠截留与根系固持后，暴雨极易将可溶性养分淋失并引发水土流失，短短数年土壤便告枯竭（EIN-2.D.1），同时焚林释放大量 CO₂ 与颗粒物。排错：A 错，热带高温下微生物活动旺盛；B 错，热带无冬季冻胀；C 错，热带强风化土通常偏酸性而非富含石灰岩，且不会生成石英砂。"
    },
    {
      "term": "Agricultural Fertilizer Runoff Calculation",
      "translation": "化肥氮径流流失量与富营养化定量计算",
      "skill": "6.C",
      "rule": "总流失量 = 单位面积施肥量 × 农田总面积 × 径流流失比例；1 metric ton = 1,000 kg。",
      "stem": "A watershed contains 400 hectares of conventionally tilled cropland receiving synthetic nitrogen fertilizer at a rate of 180 kg N per hectare per year. Field measurements in the table show how much applied nitrogen leaves the soil via surface runoff and leaching. How many metric tons of nitrogen enter local waterways from this cropland each year?",
      "clue": "180 kg N per hectare per year",
      "table": {
        "columns": [
          "Fate of Applied Nitrogen Fertilizer",
          "Percentage of Applied N"
        ],
        "rows": [
          [
            "Uptake by harvested crop",
            "55%"
          ],
          [
            "Surface runoff into streams",
            "15%"
          ],
          [
            "Subsurface leaching into waterways",
            "10%"
          ],
          [
            "Volatilization / denitrification to atmosphere (NH₃, N₂O, N₂)",
            "20%"
          ]
        ]
      },
      "coach": "从表格中找出“surface runoff”和“subsurface leaching to waterways”两项进入水体的流失比例并相加，乘以（400 ha × 180 kg/ha），最后除以 1,000 换算为 metric tons。",
      "options": [
        "10.8 metric tons",
        "18.0 metric tons",
        "32.4 metric tons",
        "72.0 metric tons"
      ],
      "correct": 1,
      "explanation": "【答案 B】分步计算：① 年总施氮量 = 400 ha × 180 kg N/ha = 72,000 kg N = 72.0 metric tons N；② 进入水体的总流失比例 = 地表径流 15% + 地下淋溶入水体 10% = 25%（0.25）；③ 年入水氮负荷 = 72.0 metric tons × 0.25 = 18.0 metric tons N。这些过量氮素进入河流湖泊后会刺激藻华并引发高 BOD 缺氧死区。排错：A（10.8 t）只算了 15% 地表径流而漏掉了 10% 地下淋溶；C（32.4 t）把大气挥发 20% 也错算入水体（45%）；D（72.0 t）是全部施氮量。"
    }
  ],
  "environmental-science:5.5": [
    {
      "term": "Irrigation Methods Comparison",
      "translation": "四种灌溉方式效率与权衡对比",
      "skill": "7.C",
      "rule": "滴灌最节水（仅损 ~5%）防盐碱但初始投资高；沟灌便宜但损 ~1/3；漫灌易涝渍；喷灌耗能高。",
      "stem": "A vegetable grower in an arid region overlying the depleting Ogallala Aquifer wants to switch from an older gravity-fed system to the method that minimizes evaporative water loss and soil salinization. Based on the CED irrigation comparison table below, which method should the farmer adopt, and what is its primary economic drawback?",
      "clue": "minimizes evaporative water loss and soil salinization",
      "table": {
        "columns": [
          "Irrigation Method",
          "Approx. Water Lost",
          "Energy Requirement",
          "Upfront Cost"
        ],
        "rows": [
          [
            "Furrow",
            "~33% (about 1/3)",
            "Very low (gravity)",
            "Low"
          ],
          [
            "Flood",
            "~20%–30% (high waterlogging risk)",
            "Low (gravity)",
            "Low"
          ],
          [
            "Spray",
            "≤25% (1/4 or less; more efficient than flood/furrow)",
            "High (pressurized pumps)",
            "Moderate–High"
          ],
          [
            "Drip (micro-irrigation)",
            "~5%",
            "Low–Moderate",
            "High"
          ]
        ]
      },
      "coach": "对照表格中的 Water Lost (%)、Energy Input 和 Upfront Cost：哪一种灌溉方式蒸发损失最低（仅 ~5%）从而最能节水并减缓盐碱化？同时注意它的主要经济短板是什么。",
      "options": [
        "Flood irrigation; it requires massive diesel pumping energy to pressurize overhead nozzles.",
        "Furrow irrigation; it raises the water table so rapidly that roots cannot absorb nitrogen gas.",
        "Spray irrigation; it delivers water exclusively below ground, making it impossible to water row crops.",
        "Drip irrigation; it requires a high upfront installation cost for tubing and emitters."
      ],
      "correct": 3,
      "explanation": "【答案 D】滴灌（drip irrigation）通过贴近根系的微孔管缓慢供水，水分损失仅约 5%（效率约 95%），极大减少了地表蒸发与盐分浓缩，最适合干旱且含水层枯竭地区；其主要经济缺点是管网与滴头前期安装维护成本高（EIN-2.F.5）。排错：A 错，漫灌靠重力无需高压喷头且易引发水涝；B 错，沟灌失水高达约 1/3 并非最节水，且根部呼吸需吸收的是 O₂ 而非 N₂ 气体；C 错，喷灌通过地表上方高压喷头喷洒（虽效率高于漫灌和沟灌，仍损失 ≤25% 于蒸发飘移），并非纯地下供水。"
    },
    {
      "term": "Waterlogging vs. Soil Salinization",
      "translation": "土壤涝渍与盐碱化双重机制辨析",
      "skill": "1.B",
      "rule": "涝渍 = 水满孔隙排空气 → 根缺 O₂；盐碱化 = 蒸发去水留溶解盐 → 高盐毒害作物。",
      "stem": "Over several decades of heavy flood irrigation in a warm, semiarid valley with poor drainage, crop yields decline sharply. Soil tests reveal both a shallow water table saturating the root zone after each irrigation and a white crusty mineral layer forming on the soil surface during dry spells. Which statement accurately explains the two mechanisms harming the crops?",
      "clue": "shallow water table saturating the root zone",
      "coach": "把题干两个现象拆开对应：① 浅层地下水位饱和根区对应什么现象、剥夺了根系什么关键气体？② 干旱期地表析出白色矿质结壳对应什么现象、由什么物理过程引起？",
      "options": [
        "Waterlogging deprives plant roots of oxygen needed for respiration, while salinization occurs as evaporation leaves dissolved irrigation salts behind in toxic concentrations.",
        "Waterlogging strips all dissolved minerals from the soil, while salinization occurs because rainwater contains higher salt concentrations than ocean water.",
        "Waterlogging freezes the root zone during summer nights, while salinization results from excess nitrogen-fixing bacteria coating the soil surface.",
        "Waterlogging increases root oxygen uptake too rapidly, while salinization converts clay particles into impermeable basalt."
      ],
      "correct": 0,
      "explanation": "【答案 A】排水不畅且过度漫灌导致地下水位抬升并填满土壤孔隙，发生涝渍（waterlogging），阻断根系吸收 O₂ 进行细胞呼吸（EIN-2.F.1）；干旱炎热期水分不断从地表蒸发，而灌溉水中溶解的矿质盐分残留在表土并逐年富集形成白色盐壳，即土壤盐碱化（salinization），产生渗透胁迫毒害作物（EIN-2.F.6）。排错：B 错，雨水几乎不含盐；C 错，盐碱化与固氮菌或冻害无关；D 错，涝渍降低而非增加根系吸氧。"
    },
    {
      "term": "Irrigation Water Savings Calculation",
      "translation": "喷灌改滴灌节水量定量计算",
      "skill": "6.C",
      "rule": "实际需取水量 = 作物净需水量 ÷ 效率 η（或按 1 − 损失率）；节水量 = 旧取水量 − 新取水量。",
      "stem": "A 100-hectare orchard requires 570,000 m³ of water to actually reach crop roots during the growing season. Currently, the orchard uses spray irrigation with 75% efficiency (25% water lost). If the grower upgrades to drip irrigation with 95% efficiency (5% water lost), how many cubic meters of groundwater will be saved each growing season?",
      "clue": "570,000 m³ of water to actually reach crop roots",
      "coach": "分三步严密计算：① 喷灌需抽水量 = 570,000 ÷ 0.75；② 滴灌需抽水量 = 570,000 ÷ 0.95；③ 两者相减即得每年节约的地下水体积（m³）。",
      "options": [
        "114,000 m³",
        "160,000 m³",
        "190,000 m³",
        "600,000 m³"
      ],
      "correct": 1,
      "explanation": "【答案 B】分步验证：① 喷灌（75% 效率）所需总抽水量 = 570,000 m³ ÷ 0.75 = 760,000 m³；② 滴灌（95% 效率）所需总抽水量 = 570,000 m³ ÷ 0.95 = 600,000 m³；③ 每年节约的地下水量 = 760,000 − 600,000 = 160,000 m³。排错：A（114,000）错误地直接用 570,000 × (0.95 − 0.75) = 114,000，忽略了两种效率下抽水基数不同；C（190,000）是喷灌本身的损失量（760,000 − 570,000）；D（600,000）是升级滴灌后的总抽水量而非节水量。"
    }
  ],
  "environmental-science:5.6": [
    {
      "term": "Pesticide Resistance & Artificial Selection",
      "translation": "杀虫剂抗药性的人工选择机制",
      "skill": "1.B",
      "rule": "抗药基因原本就存在于极少数个体中 → 喷药淘汰敏感型 → 抗药型存活繁殖占主导。",
      "stem": "A cotton grower sprays the same synthetic pyrethroid insecticide three times every season to control bollworms. During Year 1, the spray kills 98% of the bollworm population, but by Year 6 the same dose kills less than 20%. Which statement best explains this dramatic decline in pesticide effectiveness?",
      "clue": "by Year 6 the same dose kills less than 20%",
      "coach": "牢记达尔文自然/人工选择核心逻辑：抗药性是在喷药“之前”作为随机遗传变异存在，还是喷药“之后”害虫为了活命主动突变出来的？据此排除拉马克式干扰项。",
      "options": [
        "Individual bollworms exposed to nonlethal spray learned to avoid treated leaves and taught their offspring to feed elsewhere.",
        "The insecticide directly caused beneficial mutations in bollworm DNA specifically designed to break down pyrethroids.",
        "Bollworms that already possessed genetic traits conferring resistance survived spraying and reproduced, increasing the frequency of resistance alleles in subsequent generations.",
        "Soil bacteria absorbed all of the insecticide before it could contact the bollworms, leaving the crop completely untreated."
      ],
      "correct": 2,
      "explanation": "【答案 C】害虫种群内天然存在随机遗传变异，极少数个体原本就携带可耐受拟除虫菊酯杀虫剂的基因。连续反复喷药作为强烈选择压力（artificial selection）杀死绝大多数敏感个体，使抗药个体得以存活并大量繁殖，数代后抗药等位基因在种群中占据主导，形成农药抗药性（EIN-2.G.1）。排错：A 错，后天习得行为不会改写遗传抗药性；B 错，农药不会定向诱导“有益突变”；D 错，题干描述的是同一剂量对棉铃虫致死率逐年下降，属于典型抗药性演化。"
    },
    {
      "term": "GM Crops & Resistance Management Solution",
      "translation": "转基因抗虫作物的遗传多样性与抗性治理方案",
      "skill": "7.E",
      "rule": "Bt 转基因作物虽减杀虫剂却降遗传多样性并诱发抗 Bt 害虫 → 需配合非 Bt 庇护所与多品种轮作。",
      "stem": "Farmers across a major corn-producing region replace dozens of locally adapted heirloom corn varieties with a single genetically engineered Bt corn hybrid that produces an insecticidal protein. While synthetic insecticide sprays decline initially, entomologists warn of rising vulnerability to both novel fungal blights and Bt-resistant corn borers. Which management strategy best addresses both concerns?",
      "clue": "both novel fungal blights and Bt-resistant corn borers",
      "coach": "同时对应题干两个风险：① 对新型真菌病害脆弱源于“单一基因品系缺乏遗传多样性”（EIN-2.G.2）；② 抗 Bt 玉米螟源于“持续单一选择压力”。哪一项方案能一举两得？",
      "options": [
        "Doubling the Bt toxin gene copy number in the single hybrid while eliminating all surrounding wildflowers",
        "Planting multiple genetically diverse corn varieties alongside designated non-Bt refuge strips and rotating crops annually",
        "Spraying a broad-spectrum organophosphate insecticide weekly on top of the single Bt corn monoculture",
        "Removing all natural predators of corn borers so that only the Bt toxin controls insect numbers"
      ],
      "correct": 1,
      "explanation": "【答案 B】种植多种遗传背景丰富的玉米品种并进行年度轮作，可直接恢复作物遗传多样性并打断真菌病害的寄主连续性；同时在 Bt 田周边保留非 Bt 庇护所带（refuge strips），让敏感型害虫存活并与罕见抗 Bt 个体交配，有效稀释抗性基因，延缓 Bt 抗性演化（Skill 7.E，EIN-2.G.2）。排错：A 错，继续押注单一品系反而加剧遗传多样性丧失与强选择压力；C 错，叠加广谱杀虫剂会毒杀天敌与传粉者且不恢复遗传多样性；D 错，清除天敌会恶化虫灾。"
    },
    {
      "term": "Experimental Pest Resistance Data",
      "translation": "不同施药方案下害虫存活率实验数据分析",
      "skill": "5.E",
      "rule": "连续单一施药存活率一路飙升（抗药性跑步机）；轮换作用机制 + 庇护所可长期维持低存活率。",
      "stem": "Researchers tracked the percentage of target aphid pests surviving a standard dose of Insecticide X across five generations under two treatments: Plot 1 received continuous applications of Insecticide X alone, whereas Plot 2 alternated Insecticide X with a different mode-of-action pesticide and maintained a 20% untreated refuge. Based on the data, what was the absolute percentage-point increase in survival in Plot 1 from Generation 1 to Generation 5, and what ecological process does the divergence illustrate?",
      "clue": "absolute percentage-point increase in survival in Plot 1",
      "table": {
        "columns": [
          "Generation",
          "Plot 1 Survival (%) — Continuous X",
          "Plot 2 Survival (%) — Rotation + Refuge"
        ],
        "rows": [
          [
            "Gen 1",
            "4%",
            "4%"
          ],
          [
            "Gen 2",
            "11%",
            "5%"
          ],
          [
            "Gen 3",
            "28%",
            "6%"
          ],
          [
            "Gen 4",
            "59%",
            "7%"
          ],
          [
            "Gen 5",
            "82%",
            "8%"
          ]
        ]
      },
      "coach": "先从表格读取 Plot 1 第 1 代与第 5 代的存活率并做减法（注意是 percentage-point 百分点差值而非百分比变化率），再结合 Plot 1 与 Plot 2 的分化趋势说明演化机制。",
      "options": [
        "78 percentage points; continuous single-chemical exposure imposes strong artificial selection for pesticide resistance, whereas rotation and refuges slow resistance evolution.",
        "20.5 percentage points; aphids in Plot 1 migrated out of Plot 2 to escape untreated predators.",
        "78 percentage points; Plot 2 aphids became sterile because rotating pesticides eliminated all insect mutations.",
        "4 percentage points; continuous spraying permanently eradicated resistant alleles in Plot 1."
      ],
      "correct": 0,
      "explanation": "【答案 A】Plot 1 存活率从第 1 代的 4% 跃升至第 5 代的 82%，绝对增幅为 82 − 4 = 78 个百分点（percentage points）；相比之下，采用轮换不同作用机制药剂与 20% 非施药庇护所的 Plot 2 在第 5 代存活率仅微升至 8%。两组分化清楚证明：连续单一用药产生强烈人工选择压力，迅速推高抗药基因频率（EIN-2.G.1），而轮换与庇护所能有效延缓抗性演化。排错：B 错，20.5 是倍数（82 / 4）而非百分点差；C 错，轮换不会消除随机突变或致不育；D 错，Plot 1 恰恰是保留而非消除了抗药等位基因。"
    }
  ],
  "environmental-science:5.7": [
    {
      "term": "Protein Source Environmental Footprint Data",
      "translation": "不同蛋白来源土地、淡水与温室气体足迹分析",
      "skill": "5.E",
      "rule": "牛肉因低能量转化率与反刍肠道发酵产 CH₄，每 100 g 蛋白耗地耗水排碳居首位；豆类最低。",
      "stem": "The table compares the average land use, freshwater use, and greenhouse gas emissions required to produce 100 grams of edible protein from four food sources. Which statement best explains why beef has dramatically higher land and greenhouse gas footprints than poultry and lentils?",
      "clue": "dramatically higher land and greenhouse gas footprints than poultry and lentils",
      "table": {
        "columns": [
          "Food Source (per 100 g protein)",
          "Land Use (m²)",
          "Freshwater Use (L)",
          "GHG Emissions (kg CO₂e)"
        ],
        "rows": [
          [
            "Beef (cattle)",
            "164",
            "1,450",
            "50.0"
          ],
          [
            "Pork",
            "11",
            "1,100",
            "7.6"
          ],
          [
            "Poultry (chicken)",
            "7",
            "660",
            "5.7"
          ],
          [
            "Lentils (plant legume)",
            "4",
            "430",
            "0.8"
          ]
        ]
      },
      "coach": "结合表格数据与两个核心生态生理机制：① 为什么动物比植物（扁豆 lentils）需要多得多的土地？② 为什么同样是肉类，牛肉的温室气体排放是禽肉的 8 倍多？",
      "options": [
        "Cattle convert 90% of plant calories into muscle tissue, whereas lentils lose most solar energy during photosynthesis.",
        "Cattle require large amounts of forage/feed due to trophic energy loss and emit substantial methane (CH₄) through ruminant enteric fermentation.",
        "Poultry farms cannot use grain-based feeds, whereas lentil production consumes massive quantities of synthetic nitrogen fertilizer.",
        "Beef production requires zero freshwater because cattle absorb all moisture directly from the atmosphere."
      ],
      "correct": 1,
      "explanation": "【答案 B】牛属于恒温大型反刍动物，遵循低营养级能量传递效率（饲料转化率低，绝大部分能量散失于呼吸热与排泄），因此生产同等蛋白所需的牧场与饲料耕地极广（164 m² vs 扁豆 4 m²）；同时反刍动物胃部厌氧肠道发酵（enteric fermentation）释放大量强温室气体甲烷（CH₄），推高总排放至 50.0 kg CO₂e（EIN-2.I.1）。排错：A 错，能量传递效率约 10% 而非 90%；C 错，禽类养殖普遍喂食谷物，而扁豆属豆科植物可生物固氮无需大量合成氮肥；D 错，表格明示牛肉耗水高达 1,450 L。"
    },
    {
      "term": "CAFOs vs. Free-Range Grazing Trade-Offs",
      "translation": "集约化养殖场（CAFOs）与自由放牧的权衡辨析",
      "skill": "7.C",
      "rule": "CAFO 便宜省地但伴生粪污污染与抗生素耐药；自由放牧免常规抗生素且粪便还田，但占地广、肉价高、易超载荒漠化。",
      "stem": "A regional meat supplier proposes shifting all of its beef production from concentrated animal feeding operations (CAFOs) to continuous free-range grass-fed grazing without reducing total beef output. Which of the following accurately identifies one advantage and one unintended drawback of this shift?",
      "clue": "one advantage and one unintended drawback of this shift",
      "coach": "逐一核对 EIN-2.I.2 至 EIN-2.I.5：放弃 CAFO 改纯自由放牧会解决哪些 CAFO 痛点（抗生素？集中粪污塘？），同时在产量不减前提下又会带来什么新问题（土地面积？肉价？过度放牧？）。",
      "options": [
        "Advantage: dramatically lowers retail beef prices; Drawback: increases routine antibiotic usage in livestock diets.",
        "Advantage: requires less than one-tenth the land of CAFOs; Drawback: prevents animal waste from fertilizing pasture soils.",
        "Advantage: eliminates all methane emissions from cattle; Drawback: forces cattle to eat exclusively corn and soy grain.",
        "Advantage: reduces concentrated manure lagoon spills and routine antibiotic use; Drawback: requires much larger land areas and increases risks of overgrazing and soil erosion."
      ],
      "correct": 3,
      "explanation": "【答案 D】从 CAFOs 转向草饲自由放牧的优势在于：不再产生高度集中的液态粪污塘溢流污染（分散粪便反成天然肥料），且大幅减少常规抗生素添加从而缓解抗生素耐药性风险（EIN-2.I.2–3）；然而在维持同等牛肉总产量的前提下，自由放牧需要庞大得多的草地面积，推高生产与零售成本，若草场管理不善极易引发过度放牧、土壤侵蚀乃至半干旱区荒漠化（EIN-2.I.4–5）。排错：A 把价格与抗生素变化完全说反；B 错，自由放牧占地远大于 CAFO 且粪便可肥田；C 错，草饲反刍牛仍经肠道发酵产 CH₄，且自由放牧吃草而非谷物。"
    },
    {
      "term": "Dietary Protein Shift Water Savings Calculation",
      "translation": "减少牛肉消费改食植物蛋白的年节水量计算",
      "skill": "6.C",
      "rule": "单位差值 × 单次替换量 × 频次/人数；仔细核对单位是 kg 还是 100 g。",
      "stem": "Producing 1 kg of beef requires approximately 15,400 liters of water, whereas producing 1 kg of tofu (soybean protein) requires approximately 2,400 liters of water. If a university dining hall replaces 150 kg of beef with 150 kg of tofu every week for a 30-week academic year, how many liters of water are conserved?",
      "clue": "replaces 150 kg of beef with 150 kg of tofu every week for a 30-week academic year",
      "coach": "按三步计算：① 每替换 1 kg 节约多少升水（15,400 − 2,400）；② 乘以每周替换 150 kg 得每周节水量；③ 再乘以 30 周得整个学年总节水量（可用科学计数法核对数量级）。",
      "options": [
        "1.95 × 10⁶ L",
        "1.08 × 10⁷ L",
        "5.85 × 10⁷ L",
        "6.93 × 10⁷ L"
      ],
      "correct": 2,
      "explanation": "【答案 C】分步验证：① 每替换 1 kg 节水量 = 15,400 L − 2,400 L = 13,000 L/kg；② 30 周总替换重量 = 150 kg/wk × 30 wk = 4,500 kg；③ 学年总节水量 = 4,500 kg × 13,000 L/kg = 58,500,000 L = 5.85 × 10⁷ L（EIN-2.I.6）。排错：A（1.95 × 10⁶ L）只算了 1 周节水量（150 × 13,000）而漏乘 30 周；B（1.08 × 10⁷ L）算成了豆腐本身的耗水量（4,500 × 2,400）；D（6.93 × 10⁷ L）算成了牛肉原本耗水量而未减去豆腐耗水量（4,500 × 15,400）。"
    }
  ],
  "environmental-science:5.8": [
    {
      "term": "Overfishing, Bottom Trawling & Bycatch",
      "translation": "过度捕捞、底拖网破坏与兼捕生态效应",
      "skill": "1.B",
      "rule": "底拖网毁底栖生境并产生高兼捕；过度捕捞顶级鱼类降低生物多样性并重创沿海渔民生计。",
      "stem": "Industrial fleets begin using heavy bottom-trawling nets to harvest cod and shrimp along a continental shelf. Within a decade, cod populations reach commercial extinction, coral and sponge reefs are flattened, and sea turtle mortalities surge. Which statement best describes the broader ecological and socioeconomic impacts of this overfishing?",
      "clue": "cod populations reach commercial extinction, coral and sponge reefs are flattened",
      "coach": "综合 EIN-2.J.1 核查两个层面：① 海洋生态系统层面（生物多样性、底栖生境、非目标兼捕与食物网结构）；② 人类社区层面（依赖渔业谋生与获取食物的沿海人群）。",
      "options": [
        "Local fishing economies grow sustainably because commercial extinction guarantees higher fish catches in future decades.",
        "Oceanic primary productivity permanently doubles because bottom trawling fertilizes deep coral reefs with plastic debris.",
        "Sea turtle populations rapidly expand because removing cod eliminates the primary predator of adult sea turtles.",
        "Aquatic biodiversity declines due to benthic habitat destruction, bycatch, and food-web disruption, while coastal communities lose a vital source of food and commercial income."
      ],
      "correct": 3,
      "explanation": "【答案 D】重型底拖网摧毁底栖珊瑚与海绵栖息地并产生大量海龟等非目标兼捕（bycatch），加之目标鳕鱼陷入商业性灭绝打破海洋食物网平衡，导致水生生物多样性显著下降；同时依赖该渔场获取蛋白食物和商业生计的沿海社区遭受严重经济打击（EIN-2.J.1）。排错：A 错，商业性灭绝意味着鱼群稀少到无利可图，渔业经济崩溃而非可持续增长；B 错，底拖网掀起的泥沙反而阻挡阳光抑制生产力且塑料并非肥料；C 错，题干明确指出海龟死亡率飙升。"
    },
    {
      "term": "Sustainable Fishery Management Responses",
      "translation": "可持续渔业管理与防过度捕捞措施",
      "skill": "7.B",
      "rule": "有效治理 = 禁渔海洋保护区（MPA）+ 科学配额（ITQ）+ 增大网眼放幼鱼 + TEDs 减兼捕。",
      "stem": "A coastal nation's regulatory agency wants to rebuild an overfished snapper fishery and reduce unintended juvenile fish and sea turtle mortality without permanently banning all commercial fishing. Which combination of management strategies best achieves these goals?",
      "clue": "rebuild an overfished snapper fishery and reduce unintended juvenile fish and sea turtle mortality",
      "coach": "逐一对应题干三大目标：① 重建过度捕捞种群（配额/禁渔保护区）；② 减少幼鱼误捕（网眼该放大还是缩小？）；③ 减少海龟兼捕（什么专门渔具装置？）。",
      "options": [
        "Subsidize diesel fuel for trawlers, require smaller net mesh sizes, and remove seasonal catch caps.",
        "Establish no-take Marine Protected Areas in spawning grounds, enforce science-based ITQ catch limits, mandate larger mesh sizes, and require Turtle Excluder Devices (TEDs).",
        "Replace all local fishing boats with larger international factory vessels operating continuously during spawning season.",
        "Drain coastal estuaries to concentrate snapper into shallow channels for easier net harvesting."
      ],
      "correct": 1,
      "explanation": "【答案 B】在产卵育幼区设立禁渔海洋保护区（MPAs）可保护亲鱼并产生溢出补给；科学设定 ITQ 总量配额把捕捞量压低至再生速率以下；规定更大的最小网眼尺寸让未成熟幼鱼逃生繁殖；加装海龟逃生装置（TEDs）大幅降低海龟兼捕死亡（Skill 7.B）。排错：A 错，柴油补贴、缩小网眼和取消限额都会全面加速渔业崩溃；C 错，繁殖期加大工业化捕捞会彻底毁灭补充群；D 错，排干河口摧毁关键育幼栖息地。"
    },
    {
      "term": "Fishery CPUE & Stock Collapse Data",
      "translation": "单位努力量渔获量（CPUE）计算与衰退判断",
      "skill": "6.B",
      "rule": "CPUE = 总渔获量 ÷ 捕捞努力量（船·天）；即使总渔获曾短期上升，CPUE 暴跌已证明严重过度捕捞。",
      "stem": "The table summarizes commercial harvest records for a regional groundfish fishery between 1980 and 2000. Based on the data, what was the percent decline in Catch Per Unit Effort (CPUE, measured in metric tons per boat-day) from 1980 to 2000?",
      "clue": "percent decline in Catch Per Unit Effort (CPUE, measured in metric tons per boat-day) from 1980 to 2000",
      "table": {
        "columns": [
          "Year",
          "Total Catch (metric tons)",
          "Fishing Effort (boat-days)"
        ],
        "rows": [
          [
            "1980",
            "40,000",
            "10,000"
          ],
          [
            "1990",
            "45,000",
            "30,000"
          ],
          [
            "2000",
            "15,000",
            "25,000"
          ]
        ]
      },
      "coach": "分三步严密计算：① 算 1980 年 CPUE = 40,000 ÷ 10,000；② 算 2000 年 CPUE = 15,000 ÷ 25,000；③ 套用百分比下降公式 [(CPUE₁₉₈₀ − CPUE₂₀₀₀) / CPUE₁₉₈₀] × 100%。",
      "options": [
        "62.5%",
        "75.0%",
        "85.0%",
        "90.0%"
      ],
      "correct": 2,
      "explanation": "【答案 C】分步计算：① 1980 年 CPUE = 40,000 t ÷ 10,000 boat-days = 4.0 t/boat-day；② 2000 年 CPUE = 15,000 t ÷ 25,000 boat-days = 0.6 t/boat-day；③ CPUE 下降百分比 = [(4.0 − 0.6) / 4.0] × 100% = (3.4 / 4.0) × 100% = 85.0%。注意 1990 年总渔获虽升至 45,000 t，但 CPUE 已从 4.0 暴跌至 1.5 t/boat-day，正是过度捕捞的典型先兆。排错：A（62.5%）只算了总渔获下降率 [(40,000 − 15,000)/40,000] 而忽略了捕捞努力量暴增；B（75.0%）和 D（90.0%）为计算错误。"
    }
  ],
  "environmental-science:5.9": [
    {
      "term": "Surface vs. Subsurface Coal Mining Impacts",
      "translation": "露天剥离采矿与地下采矿的生态及经济对比",
      "skill": "1.A",
      "rule": "露天条带采矿去植被与覆盖层→严重侵蚀与生境破坏；煤田浅层耗尽转深井→极昂贵，且煤矿释粉尘与 CH₄。",
      "stem": "As shallow coal seams in a mountain region are exhausted, mining companies either expand strip mining across forested ridges or shift to deep subsurface shaft mining. Which statement accurately describes the environmental and economic trade-offs of these extraction methods?",
      "clue": "either expand strip mining across forested ridges or shift to deep subsurface shaft mining",
      "coach": "对照 EIN-2.K.2、EIN-2.L.1 和 EIN-2.L.2 核查：条带采矿（strip mining）去掉什么层、引发什么水土后果？地下采矿（subsurface mining）为何较少用于富矿初期、它面临什么经济与安全代价？",
      "options": [
        "Strip mining removes overburden and vegetation, increasing soil erosion and habitat destruction, whereas subsurface mining disturbs less surface land but is much more expensive and hazardous.",
        "Strip mining preserves native forest canopy intact while subsurface mining eliminates all risks of groundwater contamination and methane release.",
        "Subsurface mining is far less expensive than surface mining because removing thick layers of overburden requires zero heavy machinery.",
        "Both strip mining and subsurface mining permanently increase local stream pH by absorbing sulfuric acid from exposed pyrite."
      ],
      "correct": 0,
      "explanation": "【答案 A】条带采矿属于露天开采，必须移除覆盖层（overburden）与地表植被以暴露煤层，导致严重栖息地破坏与土壤侵蚀（EIN-2.K.2）；地下井工采矿地表扰动相对较小，但随着浅层易采煤储量枯竭而转向深井时，建井、通风与排水成本极其昂贵且存在坍塌与瓦斯爆炸风险（EIN-2.L.2）。排错：B 错，条带采矿完全铲除林冠，而地下采矿同样污染地下水并释放 CH₄；C 错，井工采矿比露天开采贵得多；D 错，暴露黄铁矿会生成硫酸使溪流 pH 降低（酸化）而非升高。"
    },
    {
      "term": "Mine Reclamation & Source Reduction Solution",
      "translation": "酸性矿山废水治理与矿区复垦方案",
      "skill": "7.E",
      "rule": "闭矿修复 = 回填地形 + 恢复表土 + 种植乡土植物 + 石灰石（CaCO₃）中和 AMD；源头减量 = 提高金属回收率。",
      "stem": "An abandoned open-pit metal mine leaves exposed waste rock containing iron pyrite (FeS₂) and bare, eroded slopes. Nearby streams now have a pH of 3.4 and elevated dissolved heavy metals, wiping out aquatic macroinvertebrates. Which comprehensive remediation strategy best addresses both the stream acidity and slope erosion?",
      "clue": "pH of 3.4 and elevated dissolved heavy metals",
      "coach": "围绕 Skill 7.E 同时对症下药：① 如何把 pH 3.4 的强酸性硫酸废水（AMD）中和并沉淀重金属？② 如何稳定裸露矿渣坡面防止持续侵蚀与新黄铁矿暴露？",
      "options": [
        "Apply concentrated synthetic nitrogen fertilizer to the bare rock to stimulate rapid algal blooms inside the acidic stream.",
        "Recontour the waste slopes, cover them with saved topsoil, plant native vegetation, and route runoff through crushed limestone (CaCO₃) channels and constructed wetlands.",
        "Pump additional oxygen gas directly into the pyrite waste piles to accelerate sulfuric acid formation and flush all metals downstream.",
        "Leave the tailings exposed to rain and wind so natural weathering can dissolve the entire mountainside into the river."
      ],
      "correct": 1,
      "explanation": "【答案 B】按照 SMCRA 矿区复垦标准，整平回填废石边坡、覆盖表土并种植本地耐贫瘠植被可有效隔绝氧气/雨水接触黄铁矿并大幅减少坡面侵蚀；同时将酸性矿山废水（AMD）引入碎石灰石（CaCO₃）中和沟渠与人工湿地，利用碳酸钙中和硫酸提升 pH，促使溶解的重金属以氢氧化物/硫化物形式沉淀去除（Skill 7.E）。排错：A 错，施氮肥会引发富营养化且无法中和酸度；C 错，通入氧气会加剧 FeS₂ 氧化产更多硫酸；D 错，放任不管只会长期恶化水土毒害。"
    },
    {
      "term": "Ore Grade Depletion & Tailings Calculation",
      "translation": "矿石品位下降导致开采量与尾矿激增计算",
      "skill": "6.C",
      "rule": "原矿质量 = 目标金属质量 ÷ 品位小数；尾矿废料量 = 原矿质量 − 金属质量。",
      "stem": "As high-grade copper deposits are exhausted, a mining operation transitions from an ore averaging 2.0% copper by mass to a lower-grade ore averaging 0.4% copper by mass. To extract 20 metric tons of pure copper from the 0.4% ore, how many metric tons of total ore must be mined, and how many metric tons of waste tailings remain?",
      "clue": "extract 20 metric tons of pure copper from the 0.4% ore",
      "coach": "注意先把 0.4% 写成小数 0.004！第一步算原矿总质量 = 20 ÷ 0.004；第二步算尾矿质量 = 原矿总质量 − 20 metric tons 纯铜。",
      "options": [
        "500 metric tons of ore; 480 metric tons of tailings",
        "1,000 metric tons of ore; 980 metric tons of tailings",
        "5,000 metric tons of ore; 4,980 metric tons of tailings",
        "8,000 metric tons of ore; 7,980 metric tons of tailings"
      ],
      "correct": 2,
      "explanation": "【答案 C】分步计算：① 0.4% = 0.004；提取 20 吨纯铜所需开采的低品位原矿总量 = 20 t ÷ 0.004 = 5,000 metric tons of ore（相比原来 2.0% 品位只需 20 ÷ 0.02 = 1,000 吨原矿，足足暴增 5 倍！）；② 提取纯铜后剩余的尾矿废料量 = 5,000 t − 20 t = 4,980 metric tons of tailings（EIN-2.K.1, EIN-2.L.1）。排错：A 把 0.4% 错当 4%（0.04）；B 算的是旧 2.0% 高品位矿石的开采量；D 运算错误。"
    }
  ],
  "environmental-science:5.10": [
    {
      "term": "Coastal Urbanization & Saltwater Intrusion",
      "translation": "沿海城市化与含水层海水倒灌机制",
      "skill": "1.B",
      "rule": "沿海超采地下水降低淡水压力 + 硬化阻断雨水补给 → 高密度咸水向陆地侵入淡水井。",
      "stem": "A rapidly growing coastal city replaces coastal forests with paved roads and residential subdivisions while doubling groundwater pumping from its municipal wells to meet rising water demand. Ten years later, residents notice rising salinity in tap water drawn from wells 2 km inland. Which process best explains this water quality problem?",
      "clue": "rising salinity in tap water drawn from wells 2 km inland",
      "coach": "定位 EIN-2.M.1 的水文关键词：沿海城市既大量抽水又硬化地面减少补给，使地下淡水水头压力骤降，会引发什么咸淡水界面移动？",
      "options": [
        "Thermal stratification of deep ocean trenches pushing warm rainwater underground",
        "Acid rain dissolving sodium chloride from urban asphalt parking lots",
        "Increased transpiration by suburban lawns pulling ocean mist into storm sewers",
        "Saltwater intrusion into the coastal freshwater aquifer caused by excessive groundwater withdrawal and reduced freshwater recharge"
      ],
      "correct": 3,
      "explanation": "【答案 D】沿海城市快速扩张既因过度抽取地下水降低含水层淡水压力（形成降落漏斗），又因道路与建筑等不透水地表减少雨水下渗补给，打破地下淡水与海水之间的压力平衡，导致海水向内陆渗透进入淡水含水层，即海水倒灌（saltwater intrusion）（EIN-2.M.1）。排错：A 错，深海沟热分层与内陆浅层水井无关；B 错，酸雨不从沥青溶出氯化钠；C 错，草坪蒸腾不会把海雾吸入雨水管道污染深井。"
    },
    {
      "term": "Urban Sprawl Consequences & Policy Trade-Offs",
      "translation": "城市蔓延的环境后果与交通规划权衡",
      "skill": "7.C",
      "rule": "向郊区扩建高速与低密度社区虽短期降房价/疏拥堵，但会诱发汽车依赖、增加 CO₂ 与硬化径流、加剧生境破碎化。",
      "stem": "To reduce downtown housing prices and road congestion, a metropolitan government proposes building a new six-lane highway into surrounding agricultural valleys to spur low-density suburban housing development. Which of the following best describes the unintended environmental consequences of this urban sprawl strategy?",
      "clue": "unintended environmental consequences of this urban sprawl strategy",
      "coach": "紧扣 Skill 7.C 与 EIN-2.M.2–4 评估低密度郊区蔓延（urban sprawl）：新建宽阔高速与分散独栋住宅会对人均通勤尾气、农田/生境连通性和不透水地表产生什么连锁后果？",
      "options": [
        "Increased reliance on private automobiles, higher per-capita fossil fuel CO₂ emissions, loss of farmland, and expanded impervious surface runoff",
        "Complete elimination of landfill methane emissions because suburban residents generate zero municipal solid waste",
        "Higher urban biodiversity and decreased total paved area compared with compact high-rise transit corridors",
        "Rapid replenishment of regional aquifers because wide suburban highways act as permeable recharge basins"
      ],
      "correct": 0,
      "explanation": "【答案 A】新建高速并推动低密度郊区蔓延（urban sprawl）会侵占周边肥沃农田与自然栖息地造成生境破碎化，同时拉长通勤距离、强化私家车依赖，导致人均化石燃料消耗与 CO₂/NOₓ 排放攀升，且大面积道路与屋顶扩大不透水地表加剧暴雨径流与洪涝（EIN-2.M.2–4，Skill 7.C）。排错：B 错，郊区居民同样产生大量垃圾；C 错，蔓延比紧凑公交导向开发占用更多硬化土地、破坏更多生境；D 错，常规高速公路是不透水沥青，阻断而非补给含水层。"
    },
    {
      "term": "Impervious Surface Stormwater Runoff Calculation",
      "translation": "森林改建硬化城区新增暴雨径流量计算",
      "skill": "6.C",
      "rule": "ΔV = (C_urban − C_forest) × P(m) × A(m²)；记住 1 mm = 0.001 m 且 1 m³ = 1,000 L。",
      "stem": "A 40,000 m² forested parcel is cleared and paved to construct a suburban shopping mall and asphalt parking lot. During a 50 mm rainstorm, the runoff coefficient increases from 10% (0.10) in the original forest to 85% (0.85) in the paved mall development, as shown in the table. How many additional cubic meters (m³) of stormwater runoff are generated by this 50 mm storm after urbanization?",
      "clue": "additional cubic meters (m³) of stormwater runoff are generated by this 50 mm storm",
      "table": {
        "columns": [
          "Land Cover State",
          "Parcel Area (m²)",
          "Storm Depth (mm)",
          "Runoff Coefficient (C)"
        ],
        "rows": [
          [
            "Original Forest",
            "40,000",
            "50",
            "0.10 (10%)"
          ],
          [
            "Paved Shopping Mall",
            "40,000",
            "50",
            "0.85 (85%)"
          ]
        ]
      },
      "coach": "按三步严谨换算：① 将降雨深度 50 mm 换算为米（0.05 m）；② 算总降水量 = 40,000 m² × 0.05 m = 2,000 m³；③ 乘以径流系数增量 (0.85 − 0.10 = 0.75) 即得新增径流体积（m³）。",
      "options": [
        "200 m³",
        "1,500 m³",
        "1,700 m³",
        "2,000 m³"
      ],
      "correct": 1,
      "explanation": "【答案 B】分步验证：① 50 mm = 0.05 m；该地块承接的总降水体积 = 40,000 m² × 0.05 m = 2,000 m³；② 森林状态下径流 = 2,000 × 0.10 = 200 m³；③ 硬化商城状态下径流 = 2,000 × 0.85 = 1,700 m³；④ 城市化带来的新增暴雨径流量 = 1,700 − 200 = 1,500 m³（相当于 1.5 × 10⁶ 升）（EIN-2.M.3）。排错：A（200 m³）是原森林径流；C（1,700 m³）是硬化后总径流，忘记减去原有的 200 m³；D（2,000 m³）是 100% 全部降水量。"
    }
  ],
  "environmental-science:5.11": [
    {
      "term": "National vs. Per-Capita Ecological Footprint Data",
      "translation": "多国生态足迹、生物承载力与人口数据综合分析",
      "skill": "5.E",
      "rule": "总足迹 = 人口 × 人均足迹；国内生态赤字 = 人均生物承载力 − 人均足迹（负值为赤字）。",
      "stem": "The table displays population, per-capita ecological footprint, and per-capita biocapacity for four hypothetical countries. Based on the data, which statement is best supported?",
      "clue": "which statement is best supported",
      "table": {
        "columns": [
          "Country",
          "Population (millions)",
          "Per-Capita Footprint (gha)",
          "Per-Capita Biocapacity (gha)"
        ],
        "rows": [
          [
            "Country W",
            "100",
            "8.0",
            "3.5"
          ],
          [
            "Country X",
            "40",
            "7.0",
            "12.0"
          ],
          [
            "Country Y",
            "500",
            "2.0",
            "1.0"
          ],
          [
            "Country Z",
            "80",
            "1.2",
            "1.8"
          ]
        ]
      },
      "coach": "逐项核验四个选项的数据计算：① 哪一国拥有最大的“国内人均生态赤字”（BC − EF 最负）？② 哪一国拥有最大的“全国总生态足迹”（Population × Per-Capita EF）？③ 哪一国存在生态盈余（BC > EF）？",
      "options": [
        "Country X has the largest national ecological deficit because its per-capita footprint is 7.0 gha.",
        "Country Y has the largest total national ecological footprint (1,000 million gha), while Country W has the largest per-capita ecological deficit (-4.5 gha/person).",
        "Country Z is experiencing severe ecological overshoot because its biocapacity exceeds its footprint.",
        "Country W consumes fewer total resources than Country X because Country W has lower biocapacity."
      ],
      "correct": 1,
      "explanation": "【答案 B】逐项核算：① 全国总生态足迹 = 人口 × 人均足迹：W = 100M × 8.0 = 800M gha；X = 40M × 7.0 = 280M gha；Y = 500M × 2.0 = 1,000M gha（最大）；Z = 80M × 1.2 = 96M gha。② 人均生态结余（BC − EF）：W = 3.5 − 8.0 = −4.5 gha/人（最大人均生态赤字）；X = 12.0 − 7.0 = +5.0（生态盈余）；Y = 1.0 − 2.0 = −1.0；Z = 1.8 − 1.2 = +0.6（生态盈余）。排错：A 错，Country X 承载力（12.0）远大于足迹（7.0），是生态盈余而非赤字；C 错，承载力大于足迹意味着生态盈余而非超载；D 错，W 总足迹 800M 远大于 X 的 280M。"
    },
    {
      "term": "Variables Measured in an Ecological Footprint",
      "translation": "生态足迹涵盖的核心变量与碳足迹构成",
      "skill": "1.B",
      "rule": "生态足迹同时度量“资源供给用地”与“废物（尤其是化石燃料 CO₂）吸纳用地”，并非仅算垃圾或单算人口。",
      "stem": "An AP Environmental Science student wants to compare the ecological footprints of two households with identical family sizes: Household 1 eats a beef-heavy diet and commutes daily by gasoline SUV, whereas Household 2 eats a mostly plant-based diet and uses electric public rail powered by solar energy. Which set of variables directly accounts for the much larger ecological footprint of Household 1?",
      "clue": "directly accounts for the much larger ecological footprint of Household 1",
      "coach": "回归 EIN-2.N.1 的核心两翼：家庭 1 的牛肉饮食对应哪类“资源供给用地”？燃油 SUV 通勤又大幅推高了哪类“废物吸纳用地”？",
      "options": [
        "Only the volume of plastic packaging discarded into municipal recycling bins each week",
        "Only the square footage of each household's residential backyard lawn",
        "The number of endangered species native to the neighborhood where each household resides",
        "The larger cropland/pasture area required for livestock feed and forest area needed to absorb gasoline CO₂ emissions"
      ],
      "correct": 3,
      "explanation": "【答案 D】生态足迹以全球公顷量化维持生活方式所需的全部生物生产土地与水域面积，包含两大支柱：资源供给需求（牛肉饮食受低营养级效率制约，需要远大于植物饮食的牧场与饲料耕地）和废物吸纳需求（汽油 SUV 燃烧化石燃料排放大量 CO₂，需要大片森林面积予以固碳吸纳）（EIN-2.N.1）。排错：A 和 B 均过于片面，遗漏了食物生产和化石能源碳足迹两大核心组分；C 错，周边濒危物种数量并非生态足迹的计量变量。"
    },
    {
      "term": "Global Biocapacity & Earths Needed Calculation",
      "translation": "生态超载“所需地球数”与减足迹百分比计算",
      "skill": "6.C",
      "rule": "所需地球数 = 人均生态足迹 ÷ 全球人均生物承载力；达标需削减比例 = (EF − BC) / EF × 100%。",
      "stem": "Earth's global average biocapacity is approximately 1.6 global hectares (gha) per person. If the average resident of a developed nation has an ecological footprint of 8.0 gha per person, how many Earths would be required if the entire world population adopted that lifestyle, and by what percentage would that resident need to reduce their footprint to live within Earth's per-capita biocapacity?",
      "clue": "average biocapacity is approximately 1.6 global hectares (gha) per person",
      "coach": "分两步验算：① 所需地球数 = 8.0 gha ÷ 1.6 gha；② 降至 1.6 gha 需削减的百分比 = [(8.0 − 1.6) / 8.0] × 100%，注意分母是当前足迹 8.0 gha！",
      "options": [
        "4.0 Earths; 60% reduction",
        "5.0 Earths; 20% reduction",
        "5.0 Earths; 80% reduction",
        "6.4 Earths; 80% reduction"
      ],
      "correct": 2,
      "explanation": "【答案 C】分步验证：① 所需地球数 = 8.0 gha/人 ÷ 1.6 gha/人 = 5.0 个地球；② 达到全球人均承载力（1.6 gha）所需削减的百分比 = [(8.0 − 1.6) / 8.0] × 100% = (6.4 / 8.0) × 100% = 80%。排错：A 错把 8.0 ÷ 1.6 算成 4.0；B 把剩余保留比例（1.6 / 8.0 = 20%）错当成了削减比例；D 错把差值 6.4 gha 当成了地球数量。"
    }
  ],
  "environmental-science:5.12": [
    {
      "term": "Five Global Environmental Indicators Analysis",
      "translation": "五大全球环境可持续性指标综合研判",
      "skill": "5.E",
      "rule": "可持续发展须通盘考察五大 CED 指标；单一指标（如粮食总量）上升无法掩盖 CO₂、物种灭绝与资源耗竭恶化。",
      "stem": "The table summarizes multi-decade global trends across the five environmental indicators used to assess human sustainability. Based on these indicators, which conclusion is best supported?",
      "clue": "five environmental indicators used to assess human sustainability",
      "table": {
        "columns": [
          "Environmental Indicator",
          "Recent 50-Year Global Trend"
        ],
        "rows": [
          [
            "Biological diversity",
            "Sharp decline; extinction rate ~100–1,000× background"
          ],
          [
            "Global food production",
            "Total grain output rose; per-capita gains slowing with soil degradation"
          ],
          [
            "Average global surface temp & CO₂",
            "Atmospheric CO₂ rose from ~325 ppm to >420 ppm; rapid warming"
          ],
          [
            "Human population",
            "Doubled from ~4 billion to >8 billion; still growing"
          ],
          [
            "Resource depletion",
            "Accelerating drawdown of aquifers, fossil fuels, and high-grade ores"
          ]
        ]
      },
      "coach": "逐行对照 STB-1.A.1 的五项指标趋势：为什么尽管粮食总产出提高了，但整体地球系统仍被判定为处于不可持续状态？",
      "options": [
        "Global civilization has already achieved full sustainability because total grain production has increased over the past 50 years.",
        "Rising CO₂ concentrations have permanently reversed biodiversity loss by doubling tropical forest habitats.",
        "Human population growth has completely halted resource depletion by shifting all nations away from groundwater and mineral use.",
        "Despite gains in total food output, simultaneous declines in biodiversity and rapid increases in CO₂, warming, population, and resource depletion indicate unsustainable human use of Earth's systems."
      ],
      "correct": 3,
      "explanation": "【答案 D】根据 APES 考纲五大环境可持续性指标（STB-1.A.1），尽管绿色革命推高了全球粮食总产量，但与此同时生物多样性剧降、大气 CO₂ 与地表均温快速攀升、总人口持续增长以及含水层/矿产/化石燃料加速耗竭，综合表明当前人类正透支自然资本、偏离可持续发展轨道（Skill 5.E）。排错：A 错，单一粮食总量增长不能掩盖其余四项核心指标恶化；B 错，表格明示生物多样性急剧下降；C 错，表格明示资源耗竭在加速。"
    },
    {
      "term": "Maximum Sustainable Yield (MSY) Ecological Mechanism",
      "translation": "最大可持续产量发生在 N = K/2 的生态机制",
      "skill": "2.B",
      "rule": "S 曲线在 N = K/2 处既保足繁殖亲本又缓解种内竞争，净增长速率 dN/dt 达峰值，故 MSY 位于 K/2。",
      "stem": "Wildlife biologists managing a renewable elk population that follows logistic growth recommend maintaining the herd near half of its carrying capacity (N = K/2) to achieve the Maximum Sustainable Yield (MSY). Which statement best explains why maintaining the population near K/2 yields a higher sustainable annual harvest than maintaining it near full carrying capacity (K)?",
      "clue": "maintaining the population near K/2 yields a higher sustainable annual harvest",
      "coach": "对比逻辑斯蒂增长曲线上 N = K 和 N = K/2 两点的斜率（dN/dt）：当种群挤满到 K 时，种内竞争让净增长率接近多少？而在 K/2 时又有什么优势？",
      "options": [
        "At N = K/2, density-dependent competition is relaxed while a large breeding population remains, maximizing the population's net annual growth rate (dN/dt).",
        "At N = K, elk cease reproducing entirely because carrying capacity eliminates all genetic diversity in the herd.",
        "At N = K/2, carrying capacity automatically doubles every year regardless of forage availability.",
        "At N = K/2, predators cannot locate elk, reducing the natural mortality rate to exactly zero."
      ],
      "correct": 0,
      "explanation": "【答案 A】逻辑斯蒂增长方程 dN/dt = rN(1 − N/K) 表明，当种群达到环境容纳量 K 时，食物与空间竞争使净增长率趋近于零；而在 N = K/2（S 曲线拐点）处，既有充足的繁殖亲本数量 N，又极大缓解了密度制约因素（1 − N/K = 0.5），从而使净年增殖量 dN/dt 达到最大值 rK/4，即最大可持续产量 MSY（STB-1.A.2）。排错：B 错，在 K 处并非停止繁殖而是出生率等于死亡率，且与遗传多样性消失无关；C 错，K 由环境资源决定不会自动翻倍；D 错，自然死亡率不会降为零。"
    },
    {
      "term": "Quantitative MSY & Overharvesting Calculation",
      "translation": "最大可持续产量（MSY）与超采后果定量计算",
      "skill": "6.C",
      "rule": "最优种群规模 N_MSY = K / 2；最大可持续年产量 MSY = rK / 4；若年捕捞量 H > MSY 则种群必然衰退。",
      "stem": "A coastal sardine stock follows a logistic growth model with a carrying capacity (K) of 80,000 metric tons and an intrinsic per-capita growth rate (r) of 0.40 yr⁻¹. What is the theoretical Maximum Sustainable Yield (MSY) for this fishery, and what will happen to the stock if fleets consistently harvest 10,000 metric tons per year?",
      "clue": "carrying capacity (K) of 80,000 metric tons and an intrinsic per-capita growth rate (r) of 0.40 yr⁻¹",
      "coach": "代入公式 MSY = rK / 4（或先求 N = K/2 = 40,000，再算 dN/dt = 0.40 × 40,000 × (1 − 0.5)），算出年最大可持续产量后，与 10,000 metric tons/yr 比较大小。",
      "options": [
        "MSY = 4,000 metric tons/yr; the stock will expand rapidly toward K.",
        "MSY = 16,000 metric tons/yr; the stock will remain stable because 10,000 < 16,000.",
        "MSY = 32,000 metric tons/yr; harvesting 10,000 metric tons/yr guarantees maximum yield.",
        "MSY = 8,000 metric tons/yr; harvesting 10,000 metric tons/yr exceeds MSY and will progressively deplete the sardine stock."
      ],
      "correct": 3,
      "explanation": "【答案 D】分步验证：① 最优种群存量 N_MSY = K / 2 = 80,000 / 2 = 40,000 metric tons；② 理论最大可持续年产量 MSY = rK / 4 = (0.40 × 80,000) / 4 = 32,000 / 4 = 8,000 metric tons/yr（亦可用 dN/dt = 0.40 × 40,000 × 0.5 = 8,000 验证）；③ 由于船队每年持续捕捞 10,000 metric tons > 8,000 metric tons，捕捞速率超过种群最大再生速率，鱼群存量将逐年萎缩甚至崩溃（STB-1.A.2）。排错：A 错除以 8；B 错除以 2（rK/2）；C 错未除以 4（直接算成 rK）。"
    }
  ],
  "environmental-science:5.13": [
    {
      "term": "Experimental Design for Permeable Pavement",
      "translation": "透水路面减径流对照实验设计与变量识别",
      "skill": "4.B",
      "rule": "Skill 4.B 紧扣实验要素：IV = 地表类型，DV = 实测径流/下渗量，Control = 传统沥青，Constants = 面积/坡度/模拟降雨量。",
      "stem": "Environmental engineers test whether permeable interlocking pavers reduce stormwater runoff compared with conventional asphalt. They construct six identical 10 m² test plots with a 3° slope over the same sandy loam subsoil: three plots are paved with conventional asphalt and three with permeable pavers. Each plot receives exactly 400 liters of simulated rain over 30 minutes, and surface runoff exiting the lower edge is collected in graduated barrels. Which option correctly identifies the control group, dependent variable, and a critical constant in this investigation?",
      "clue": "correctly identifies the control group, dependent variable, and a critical constant",
      "coach": "按 FRQ 1 实验拆解四步法定位：① 哪一组是用于对比基准的常规现状（Control）？② 研究者最终用量筒收集测量的结果指标是什么（DV）？③ 哪些因素在两组间被刻意保持完全一致（Constants）？",
      "options": [
        "Control: permeable paver plots; Dependent variable: pavement material; Constant: volume of runoff collected",
        "Control: 3° slope angle; Dependent variable: 400 liters of simulated rain; Constant: sandy loam subsoil",
        "Control: conventional asphalt plots; Dependent variable: volume of surface runoff collected (liters); Constant: plot area (10 m²), 3° slope, and 400 L simulated rain",
        "Control: graduated barrels; Dependent variable: 30-minute storm duration; Constant: surface permeability"
      ],
      "correct": 2,
      "explanation": "【答案 C】本对照实验中：① 自变量（IV）是人为改变的路面材质（透水砖 vs 传统沥青）；② 对照组（Control）是代表传统城市现状的 3 块常规沥青样地；③ 因变量（DV）是末端收集测得的地表径流体积（升）；④ 控制变量（Constants）包括 10 m² 相同面积、3° 坡度、相同砂壤土底层及 30 分钟 400 L 模拟降雨（Skill 4.B，STB-1.B.1）。排错：A 把自变量、对照组和因变量全颠倒；B 和 D 均把控制变量或实验器具误作对照组与因变量。"
    },
    {
      "term": "Urban Planning Strategies to Reduce Runoff",
      "translation": "公共交通与“向上建城”缓解城市径流的机制",
      "skill": "7.B",
      "rule": "公交系统 + 垂直高密度建设（building up, not out）→ 压缩道路/停车场/屋顶总硬化面积 → 保留更多透水绿地。",
      "stem": "A rapidly growing city must house 50,000 new residents while minimizing future stormwater flooding and groundwater depletion. City planners propose constructing compact, multi-story apartment buildings near expanded light-rail transit stations ('building up, not out') rather than permitting low-density single-family suburbs. How does this urban planning approach directly help mitigate urban runoff?",
      "clue": "compact, multi-story apartment buildings near expanded light-rail transit stations",
      "coach": "回忆 STB-1.B.1 中规划层面的水文因果桥：高密度垂直居住与轻轨公交如何改变整个城市所需的公路、停车场和屋顶总占地面积？",
      "options": [
        "Multi-story buildings prevent rain clouds from forming over urban watersheds.",
        "Light-rail tracks chemically dissolve rainwater into hydrogen and oxygen gas before it hits the soil.",
        "Suburban lawns are completely impervious to water, whereas steel train stations absorb 100% of rainfall.",
        "Compact vertical mixed-use growth paired with mass transit shrinks per-capita impervious roads, parking lots, and rooftops."
      ],
      "correct": 3,
      "explanation": "【答案 D】“向上建城而非向外蔓延（building up, not out）”叠加发展公共交通（light rail/buses），能大幅压缩人均所需的宽阔道路、地面停车场与分散低层屋顶面积，从而减少全市总不透水地表占比，保留更多自然透水土壤、林地与湿地供雨水下渗补给地下水并削减洪涝（STB-1.B.1）。排错：A 和 B 违背基本物理化学规律；C 错，草地是透水的而钢铁车站是不透水的。"
    },
    {
      "term": "Permeable Pavement Stormwater Reduction Calculation",
      "translation": "停车场透水化改造削减暴雨径流计算",
      "skill": "6.C",
      "rule": "阻截入渗量 = (C_old − C_new) × P(m) × A(m²)；1 m³ = 1,000 L。",
      "stem": "A municipal school district retrofits a 10,000 m² conventional asphalt parking lot (runoff coefficient = 0.90) with permeable concrete pavement (runoff coefficient = 0.25). During a 40 mm rainstorm, how many cubic meters (m³) of stormwater are prevented from running off into municipal storm drains by this retrofit?",
      "clue": "how many cubic meters (m³) of stormwater are prevented from running off",
      "coach": "按三步计算：① 将 40 mm 降雨换算为 0.04 m；② 算停车场承接的总降雨体积 = 10,000 m² × 0.04 m；③ 乘以径流系数降幅 (0.90 − 0.25 = 0.65) 即得被透水路面成功阻截入渗的体积（m³）。",
      "options": [
        "260 m³",
        "100 m³",
        "360 m³",
        "400 m³"
      ],
      "correct": 0,
      "explanation": "【答案 A】分步验证：① 40 mm = 0.04 m；停车场总承雨体积 = 10,000 m² × 0.04 m = 400 m³；② 改造前沥青径流 = 400 × 0.90 = 360 m³；③ 改造后透水路面径流 = 400 × 0.25 = 100 m³；④ 成功阻截并渗入地下的径流量 = 360 − 100 = 260 m³（也即 400 × 0.65 = 260 m³，相当于 260,000 升）。排错：B（100 m³）是改造后剩余径流；C（360 m³）是改造前总径流；D（400 m³）是全部降雨总量。"
    }
  ],
  "environmental-science:5.14": [
    {
      "term": "Core Principles of Integrated Pest Management",
      "translation": "综合虫害治理（IPM）的策略组合与目标辨析",
      "skill": "1.B",
      "rule": "IPM = 轮作/间作 + 物理诱捕 + 生物天敌 + 仅在超阈值时限量精准用药，旨在压低虫害而非彻底灭绝。",
      "stem": "An orchard transitioning from calendar-based broad-spectrum spraying to Integrated Pest Management (IPM) asks an extension agent how IPM works in practice. Which description most accurately characterizes IPM?",
      "clue": "most accurately characterizes IPM",
      "coach": "对照 STB-1.C.1 排查极端绝对化表述（如 'completely bans all chemicals' 或 '100% eradication'），锁定强调“多方法组合、压制至阈值以下、最小化环境干扰”的选项。",
      "options": [
        "Spraying the highest legal dose of broad-spectrum insecticide every two weeks regardless of whether pests are observed",
        "Releasing non-native generalist predators without monitoring while eliminating all crop rotation and intercropping",
        "Permanently prohibiting any chemical pesticide use even when a pest outbreak destroys 100% of the harvest",
        "Combining crop rotation, intercropping, physical traps, and natural predators to keep pests below damaging levels, while reserving limited targeted chemical applications as a last resort"
      ],
      "correct": 3,
      "explanation": "【答案 D】综合虫害治理（IPM）的核心是协同运用耕作预防（轮作、间作）、物理诱捕、生物防治（自然天敌），仅在监测确认虫口突破经济危害阈值时作为最后防线精准施用限量化学农药，在控制虫害的同时最大限度降低对生态与人体健康的冲击（STB-1.C.1）。排错：A 是常规日历式广谱喷药；B 忽视监测与轮作且滥放广食外来种违背 IPM 原则；C 错，IPM 允许最后关头使用有限、选择性化学药剂。"
    },
    {
      "term": "Field Trial Evidence Supporting IPM",
      "translation": "田间对照试验数据支持 IPM 及评估其局限性",
      "skill": "7.D",
      "rule": "数据论证 IPM：农药大降（如 −75%）、天敌回升、产量稳定；但人工监测成本显著高于常规喷药。",
      "stem": "Agronomists conducted a 4-year study on 200 hectares of apple orchards comparing Conventional Chemical Spraying against an IPM program (pheromone disruption, intercropped flowering strips for predatory mites, and threshold-triggered targeted sprays). Based on the data in the table, which claim is best supported as both an evidence-based advantage and a practical drawback of adopting IPM?",
      "clue": "both an evidence-based advantage and a practical drawback of adopting IPM",
      "table": {
        "columns": [
          "Measured Metric (4-Year Mean)",
          "Conventional Spraying",
          "IPM Program"
        ],
        "rows": [
          [
            "Synthetic Pesticide Applied (kg/ha·yr)",
            "12.0",
            "3.0"
          ],
          [
            "Runoff Pesticide Concentration (μg/L)",
            "18.4",
            "2.1"
          ],
          [
            "Beneficial Predator & Pollinator Density (per m²)",
            "4.2",
            "19.5"
          ],
          [
            "Marketable Apple Yield (metric tons/ha)",
            "31.5",
            "30.8"
          ],
          [
            "Monitoring & Labor Training Cost ($/ha·yr)",
            "$140",
            "$410"
          ]
        ]
      },
      "coach": "逐行计算并比对表格两列数据：① 化学农药减少幅度（12.0 → 3.0 kg/ha 是降了 75%）、传粉者/天敌与径流浓度变化；② 哪一项经济/管理成本指标反而上升了（STB-1.D.2）？",
      "options": [
        "IPM cut synthetic pesticide use by 75% and lowered runoff contamination nearly ninefold while maintaining comparable yields, but it nearly tripled annual monitoring and labor training costs.",
        "IPM eliminated all monitoring costs and doubled marketable apple yields by completely removing beneficial predators.",
        "Conventional spraying protected pollinators better than IPM while reducing pesticide concentrations in stream runoff by 75%.",
        "IPM failed to reduce pesticide runoff and caused apple yields to drop by more than 50%."
      ],
      "correct": 0,
      "explanation": "【答案 A】表格数据精准佐证了 IPM 的优势与短板：① 合成农药用量从 12.0 降至 3.0 kg/ha·yr，降幅为 (12.0 − 3.0)/12.0 = 75%；径流农药浓度从 18.4 降至 2.1 μg/L（降幅近 9 倍），天敌与传粉者密度增长超 4 倍，而商品苹果产量（30.8 vs 31.5 t/ha）基本持平（STB-1.D.1）；② 监测与人工培训成本从 $140 飙升至 $410/ha·yr（接近 3 倍），体现了 IPM 管理复杂、前期成本较高的现实局限（STB-1.D.2，Skill 7.D）。排错：B、C、D 均与表格数据直接矛盾。"
    },
    {
      "term": "Unintended Risk of Poorly Vetted Biocontrol",
      "translation": "生物防治引入外来广食天敌的非预期生态风险",
      "skill": "7.C",
      "rule": "生物防治须严选本土天敌或高宿主专一性物种，严防外来广食种演变为入侵物种。",
      "stem": "To reduce chemical pesticide use against an agricultural beetle, island farmers propose importing a large, fast-breeding predatory frog species from another continent that eats a wide variety of insects and small vertebrates and has toxic skin glands. Which unintended ecological consequence poses the greatest risk if this biocontrol agent is released?",
      "clue": "eats a wide variety of insects and small vertebrates and has toxic skin glands",
      "coach": "联想到经典的澳大利亚甘蔗蟾蜍（cane toad）教训：一个来自异洲、繁殖快、广食性且身带毒腺的物种被放到孤立岛屿上，最可能引发什么生态失控？",
      "options": [
        "The frog will immediately go extinct because generalist predators cannot survive on diverse food webs.",
        "The introduced frog could become an invasive species that preys on native fauna and poisons native island predators lacking evolved resistance to its toxin.",
        "The frog will convert agricultural nitrogen fertilizer directly into stratospheric ozone.",
        "The frog will cause the agricultural beetles to evolve photosynthesis, eliminating all herbivory."
      ],
      "correct": 1,
      "explanation": "【答案 B】将繁殖迅速、食性宽泛（generalist）且具毒腺的外来物种引入缺乏共同演化天敌的岛屿，极易使其失控沦为入侵物种（invasive species）——不仅大量捕食本土昆虫与小型脊椎动物，还会毒杀捕食它的本土鸟类与爬行动物（正如澳大利亚海蟾蜍教训）（Skill 7.C）。安全的 IPM 生物防治必须严格筛查宿主专一性（host-specific）或优先保育本土天敌。排错：A 错，广食性 r-策略物种在无天敌的新环境中往往爆发扩张而非迅速灭绝；C 和 D 违背生物学常识。"
    }
  ],
  "environmental-science:5.15": [
    {
      "term": "Matching Soil Conservation Methods to Site Conditions",
      "translation": "不同地形与气候条件下水土保持农法精准匹配",
      "skill": "7.E",
      "rule": "陡坡水蚀选梯田（terracing），平坦强风区风蚀选防风林（windbreaks）+ 免耕（no-till）。",
      "stem": "A farming cooperative manages two contrasting sites: Site 1 consists of flat, dry grain fields on the Great Plains experiencing severe spring wind erosion, whereas Site 2 consists of steep mountainous hillsides receiving heavy monsoon rains that carve deep gullies into exposed soil. Which pair of soil conservation practices best addresses the primary erosion threat at each site?",
      "clue": "flat, dry grain fields on the Great Plains experiencing severe spring wind erosion",
      "coach": "逐一匹配两个场地的核心侵蚀力：① Site 1（平坦干旱强风区→风蚀）最需要什么阻风护表措施？② Site 2（陡峭山地强暴雨→水蚀切沟）最需要什么截坡蓄水工程？",
      "options": [
        "Site 1: planting tree windbreaks and adopting no-till agriculture; Site 2: constructing hillside terraces",
        "Site 1: constructing steep hillside terraces; Site 2: deep conventional plowing straight up and down the slope",
        "Site 1: continuous flood irrigation; Site 2: clearcutting upland trees to speed surface drainage",
        "Site 1: applying crushed limestone; Site 2: planting a single annual row crop with bare soil between rows"
      ],
      "correct": 0,
      "explanation": "【答案 A】Site 1 为平坦干旱强风平原，种植垂直于主风向的防风林带（windbreaks）可显著降低近地表风速，配合免耕农业（no-till）保留地表残茬锚固表土，最能遏制风蚀；Site 2 为陡峭多雨山地，修筑台阶状梯田（terracing）可将陡坡化为平阶、减缓雨水流速并拦蓄泥沙，最能防治暴雨切沟侵蚀（STB-1.E.1，Skill 7.E）。排错：B 错，平地无需梯田，而顺坡深翻会剧烈加速水蚀；C 错，漫灌在干旱平地会引发盐碱化，砍树更恶化山地侵蚀；D 错，石灰石只调酸不防风蚀，裸行一年生作物加剧陡坡侵蚀。"
    },
    {
      "term": "Improving Soil Fertility: Legumes, Green Manure & Limestone",
      "translation": "豆科轮作、绿肥与石灰石改良土壤肥力机制",
      "skill": "1.B",
      "rule": "豆科轮作靠根瘤菌固氮补氮，绿肥增有机腐殖质，石灰石（CaCO₃）中和酸性土壤提升 pH。",
      "stem": "Soil testing on a farm after ten consecutive years of monoculture corn shows depleted nitrate levels, low organic humus content, and an acidic soil pH of 4.9 that limits nutrient availability. Which combination of sustainable soil fertility strategies directly addresses all three deficiencies?",
      "clue": "depleted nitrate levels, low organic humus content, and an acidic soil pH of 4.9",
      "coach": "按 STB-1.E.2 一一对应三大土壤短板：① 缺硝酸盐（氮）靠什么作物共生固氮？② 缺有机腐殖质靠翻压什么植物材料？③ pH 4.9 过酸靠撒施什么碳酸盐矿物中和？",
      "options": [
        "Deep annual plowing, synthetic herbicide spraying, and continuous cattle feedlot grazing",
        "Slash-and-burn clearing, furrow irrigation with saline groundwater, and monoculture wheat",
        "Applying concentrated sulfuric acid, installing impermeable plastic sheeting, and removing crop residues",
        "Rotating corn with nitrogen-fixing legume crops, incorporating green manure cover crops, and applying crushed limestone (CaCO₃)"
      ],
      "correct": 3,
      "explanation": "【答案 D】三大措施精准对症：① 与大豆/苜蓿等豆科植物轮作（crop rotation），利用根瘤菌（Rhizobium）将大气 N₂ 转化为植物可用的氨/硝酸盐，自然恢复土壤氮力；② 翻压覆盖作物作为绿肥（green manure），补充有机腐殖质并改善土壤结构与保肥能力；③ 施用碎石灰石（CaCO₃）中和过量 H⁺ 离子，将酸性 pH 4.9 调升至适宜作物吸收养分的中性偏微酸区间（STB-1.E.2）。排错：A 和 B 均加剧土壤退化与侵蚀；C 错，加硫酸会使土壤更酸。"
    },
    {
      "term": "Soil Conservation Topsoil Savings Calculation",
      "translation": "常规翻耕改免耕十年表土保存量与降幅计算",
      "skill": "6.C",
      "rule": "十年保土总量 = (常规年侵蚀率 − 免耕年侵蚀率) × 面积 × 年数；降幅 = 差值 ÷ 常规侵蚀率 × 100%。",
      "stem": "Agricultural researchers measured annual topsoil erosion on three 50-hectare corn plots managed under different tillage systems, as shown in the table. If a farmer converts a 50-hectare farm from Conventional Tillage to No-Till Agriculture, how many metric tons of topsoil are prevented from eroding over a 10-year period, and what is the percent reduction in erosion rate?",
      "clue": "converts a 50-hectare farm from Conventional Tillage to No-Till Agriculture",
      "table": {
        "columns": [
          "Tillage & Conservation System",
          "Mean Annual Soil Loss (metric tons/ha·yr)",
          "Soil Organic Matter After 10 Yr (%)"
        ],
        "rows": [
          [
            "Conventional Deep Tillage",
            "18.0",
            "1.9%"
          ],
          [
            "Contour Strip Cropping",
            "6.3",
            "2.8%"
          ],
          [
            "No-Till Agriculture + Cover Crops",
            "2.7",
            "3.8%"
          ]
        ]
      },
      "coach": "先算每公顷每年少流失多少吨表土（18.0 − 2.7），再乘以 50 ha 和 10 年得十年保土总量；同时计算降幅百分比 [(18.0 − 2.7) / 18.0] × 100%。",
      "options": [
        "1,350 metric tons saved; 15% reduction",
        "5,850 metric tons saved; 65% reduction",
        "7,650 metric tons saved; 85% reduction",
        "9,000 metric tons saved; 85% reduction"
      ],
      "correct": 2,
      "explanation": "【答案 C】分步验证：① 单位面积年减蚀量 = 18.0 − 2.7 = 15.3 metric tons/ha·yr；② 50 公顷农场 10 年共保住表土 = 15.3 t/ha·yr × 50 ha × 10 yr = 7,650 metric tons；③ 侵蚀速率下降百分比 = (15.3 / 18.0) × 100% = 85.0%（同时土壤有机质从 1.9% 翻倍至 3.8%）（STB-1.E.1）。排错：A（1,350 t；15%）算的是免耕仍残留的侵蚀量（2.7 × 50 × 10 = 1,350）；B（5,850 t；65%）对应的是改用等高条带间作（18.0 − 6.3 = 11.7）；D（9,000 t）是常规翻耕 10 年总流失量，忘记减去免耕剩余的 1,350 t。"
    }
  ],
  "environmental-science:5.16": [
    {
      "term": "Benefits and Drawbacks of Open-Pen Aquaculture",
      "translation": "近海开放网箱水产养殖的利弊综合评估",
      "skill": "7.C",
      "rule": "三利：高效、省水面、省燃油；三弊：废水污染富营养化、高密疫病传给野生鱼、逃逸鱼与野生鱼竞争/杂交。",
      "stem": "Commercial aquaculture of Atlantic salmon in coastal open-net pens has grown rapidly over the past three decades. Which statement accurately summarizes both a major advantage that drove this expansion and a significant ecological drawback of open-net-pen farming?",
      "clue": "both a major advantage that drove this expansion and a significant ecological drawback",
      "coach": "对照 STB-1.F.1（三大优势）与 STB-1.F.2（三大劣势）逐项排查：确保选项前半句是真实优点（高效率/小水域/低油耗），后半句是开放网箱的真实生态弊端。",
      "options": [
        "Advantage: completely eliminates wastewater nutrients; Drawback: requires ten times more fuel per kilogram of fish than open-ocean trawling.",
        "Advantage: increases genetic diversity of wild salmon when farmed fish escape; Drawback: requires vast ocean areas comparable to cattle ranches.",
        "High protein efficiency on small water area with low fuel use, but dense open-net pens risk sea-lice/disease spread, escapes, and waste pollution.",
        "Advantage: requires zero fish feed because salmon are photosynthetic; Drawback: eliminates all marine bacteria from coastal sediments."
      ],
      "correct": 2,
      "explanation": "【答案 C】水产养殖快速扩张源于其高蛋白生产效率、仅需较小水域面积且相比远洋捕捞耗油极少（STB-1.F.1）；但近海开放网箱的高密度养殖容易诱发海虱与传染病扩散至野生鱼类、排泄物与残饵污染周边水体，且破网逃逸的养殖鱼会与野生种群竞争资源或杂交破坏野生基因库（STB-1.F.2，Skill 7.C）。排错：A 把优缺点完全颠倒；B 错，逃逸养殖鱼杂交会削弱而非优化野生适应性，且水产占地很小；D 错，三文鱼是肉食性消费者而非光合生产者。"
    },
    {
      "term": "Sustainable Aquaculture Engineering Solutions",
      "translation": "陆基循环水（RAS）与多营养级混养（IMTA）改进方案",
      "skill": "7.E",
      "rule": "防逃逸防排污防传病 → 陆基封闭循环水（RAS）；净水减鱼粉 → 多营养级混养（IMTA：鱼+滤食贝类+海藻）及植食鱼。",
      "stem": "A coastal region faces algal blooms, sea lice outbreaks in wild juvenile salmon, and genetic dilution caused by open-net-pen salmon farms. Which redesigned aquaculture system would most effectively mitigate all three ecological problems?",
      "clue": "mitigate all three ecological problems",
      "coach": "针对题干三个痛点——① 废水藻华、② 海虱传染野生幼鱼、③ 逃逸鱼基因稀释——思考哪种陆基封闭过滤系统能将养殖水体与自然海洋物理隔离并净化循环？",
      "options": [
        "Moving the open net pens closer to wild salmon river mouths and doubling the stocking density of fish",
        "Shifting to land-based closed-loop Recirculating Aquaculture Systems (RAS) with biological waste filtration, or pairing herbivorous fish with filter-feeding shellfish and seaweed in IMTA",
        "Clearing coastal mangrove forests to build unlined tidal ponds that discharge untreated water directly at low tide",
        "Increasing daily doses of broad-spectrum antibiotics in open net pens while removing fine mesh screens"
      ],
      "correct": 1,
      "explanation": "【答案 B】陆基封闭循环水系统（RAS）利用陆地水槽与机械/生物过滤净化循环用水，从物理上彻底阻断养殖鱼逃逸、海虱疫病向野生鱼传播及未处理含氮磷废水排海；配合多营养级综合养殖（IMTA，利用滤食性贝类与大型海藻吸收多余养分）或转向植食性鱼种，可全面化解上述三大难题（Skill 7.E）。排错：A 错，贴近河口且加倍密度会极大加剧海虱传病与污染；C 错，毁红树林直排污水造成双重生态破坏；D 错，滥用抗生素加速耐药菌，撤网更助长逃逸。"
    },
    {
      "term": "Aquaculture Feed Conversion Ratio (FCR) Calculation",
      "translation": "水产养殖 vs 牛肉饲料转化率（FCR）定量比较",
      "skill": "6.C",
      "rule": "总饲料需求 = 目标产出重量 × FCR；饲料节约率 = (高 FCR − 低 FCR) / 高 FCR × 100%。",
      "stem": "The table shows typical Feed Conversion Ratios (FCR, in kg of dry feed per kg of live weight gained) for four farmed animal protein sources. How many fewer kilograms of dry feed are required to produce 500 kg of farmed tilapia (FCR = 1.5) compared with 500 kg of feedlot beef cattle (FCR = 8.0), and what percent reduction in feed mass does this represent?",
      "clue": "produce 500 kg of farmed tilapia (FCR = 1.5) compared with 500 kg of feedlot beef cattle (FCR = 8.0)",
      "table": {
        "columns": [
          "Farmed Species",
          "Thermoregulation",
          "Feed Conversion Ratio (kg feed / kg gain)"
        ],
        "rows": [
          [
            "Farmed Salmon",
            "Ectothermic",
            "1.2"
          ],
          [
            "Farmed Tilapia (herbivorous)",
            "Ectothermic",
            "1.5"
          ],
          [
            "Broiler Chicken",
            "Endothermic",
            "2.0"
          ],
          [
            "Feedlot Beef Cattle",
            "Endothermic",
            "8.0"
          ]
        ]
      },
      "coach": "分三步计算：① 500 kg 牛肉耗料 = 500 × 8.0；② 500 kg 罗非鱼耗料 = 500 × 1.5；③ 相减得少用饲料千克数，再除以牛肉耗料量乘 100% 得饲料节约百分比。",
      "options": [
        "3,250 kg less feed; 81.25% reduction",
        "750 kg less feed; 18.75% reduction",
        "3,250 kg less feed; 18.75% reduction",
        "4,000 kg less feed; 85.0% reduction"
      ],
      "correct": 0,
      "explanation": "【答案 A】分步验证：① 生产 500 kg 育肥肉牛需饲料 = 500 kg × 8.0 = 4,000 kg；② 生产 500 kg 植食性罗非鱼需饲料 = 500 kg × 1.5 = 750 kg；③ 节约的饲料质量 = 4,000 − 750 = 3,250 kg；④ 饲料节约百分比 = (3,250 / 4,000) × 100% = 81.25%（亦可直接由 (8.0 − 1.5)/8.0 = 6.5/8.0 = 81.25% 验证）。罗非鱼不仅因变温浮力优势拥有超低 FCR，且为植食/杂食性，不依赖野生海鱼鱼粉，生态效益显著（STB-1.F.1）。排错：B（750 kg；18.75%）是罗非鱼自身耗料及占比；C 把节约率错写成了保留率 18.75%；D（4,000 kg）是牛肉全部耗料，未减去 750 kg。"
    }
  ],
  "environmental-science:5.17": [
    {
      "term": "Justifying Prescribed Burns",
      "translation": "论证计划火烧（Prescribed Burn）的生态与防火优势",
      "skill": "7.F",
      "rule": "受控低强度地表计划火烧清除林下枯柴与梯级燃料，防止毁灭性自然树冠火、加速养分循环并助耐火种更新。",
      "stem": "After 70 years of strict fire suppression in a western ponderosa pine forest, dense dead brush and fallen needles have accumulated beneath the canopy. Forest managers propose conducting a controlled prescribed burn in late autumn when humidity is moderate and winds are calm. Which justification best explains the primary ecological advantage of this prescribed burn?",
      "clue": "primary ecological advantage of this prescribed burn",
      "coach": "紧扣 Skill 7.F 与 STB-1.G.3：为什么要在温湿度可控的晚秋主动放一把低强度地表火？它清除的“枯枝落叶堆积层”对未来夏季雷击引发的自然山火有什么决定性影响？",
      "options": [
        "It kills all mature ponderosa pine trees so the land can be converted into a paved suburban development.",
        "It permanently eliminates atmospheric CO₂ from the watershed by turning oxygen gas into solid charcoal.",
        "It safely reduces accumulated dead undergrowth and surface fuel loads, lowering the risk of catastrophic crown wildfires while recycling mineral nutrients into the soil.",
        "It sterilizes all forest soil microbes and permanently prevents any native understory plants from regrowing."
      ],
      "correct": 2,
      "explanation": "【答案 C】长期全面灭火导致林下枯枝落叶与灌木（梯级燃料）过度堆积。在风小湿度适宜的受控条件下实施低强度地表计划火烧（prescribed burn），既不伤害厚皮成年大树，又能安全清除地表燃料堆积，显著降低旱季爆发毁灭性自然树冠火（crown wildfire）的概率，同时通过草木灰将矿质养分返还表土并促进耐火物种萌发（STB-1.G.3，Skill 7.F）。排错：A 错，计划火烧旨在保护而非杀死成年林木；B 错，燃烧会短期释放 CO₂ 而非永久消除大气 CO₂；D 错，低强度地表火不会绝育土壤，反而促进本地植物更新。"
    },
    {
      "term": "Protecting Forests from Pathogens & Insects",
      "translation": "森林虫害与病原体防控策略（IPM 与病木移除）",
      "skill": "7.B",
      "rule": "防控森林病虫害（如树皮甲虫、真菌枯萎病）靠林业 IPM + 及时移除染病/受侵染树木（STB-1.G.2）。",
      "stem": "An outbreak of invasive emerald ash borers and fungal root rot begins killing trees across a state-managed hardwood forest. Foresters want to halt the spread of the insect and pathogen while preserving healthy diverse tree stands and stream water quality. Which management response aligns best with sustainable forestry principles?",
      "clue": "halt the spread of the insect and pathogen while preserving healthy diverse tree stands",
      "coach": "对照 STB-1.G.2 锁定可持续林业的病虫害防控双招：既不能皆伐整片健康林（会破坏溪流与生物多样性），也不能空中大面积喷洒广谱剧毒农药，应采取哪两项精准结合？",
      "options": [
        "Clearcut the entire watershed, including all healthy non-host oaks and maples, and leave bare soil exposed.",
        "Apply Integrated Pest Management (such as host-specific parasitoid wasps and pheromone traps) combined with selective removal of infested and diseased trees.",
        "Take no action while planting a single uniform clone of ash trees throughout the remaining forest.",
        "Aerially spray a persistent broad-spectrum organochlorine insecticide across the entire forest and adjacent rivers every month."
      ],
      "correct": 1,
      "explanation": "【答案 B】可持续林业防治森林虫害与病原体的核心方法是综合虫害治理（IPM，如引入高宿主专一性寄生蜂天敌与信息素诱捕）叠加针对性地移除染病/受虫害树木（sanitation removal），从而迅速遏制蔓延并保全周边健康多龄林与溪流水质（STB-1.G.2，Skill 7.B）。排错：A 错，皆伐整片流域会引发水土流失、溪流升温与生境毁灭；C 错，单一克隆寄主林只会为虫疫提供完美温床；D 错，持久广谱有机氯杀虫剂会生物放大毒害水生生态与野生动物。"
    },
    {
      "term": "Sustainable Forestry Fuel Reduction & Trade-Off Data",
      "translation": "三种森林经营方式下燃料负荷削减率与生态指标分析",
      "skill": "6.B",
      "rule": "燃料削减百分比 = [(干预前 − 干预后) / 干预前] × 100%；对比择伐+计划火烧 vs 皆伐 vs 全面灭火的综合生态表现。",
      "stem": "Forest ecologists compared three 1,000-hectare pine forest management units after 15 years: Unit 1 (strict fire suppression, no cutting), Unit 2 (clearcutting followed by single-species plantation), and Unit 3 (selective cutting plus periodic prescribed burns). Based on the table, by what percentage was the surface dead fuel load lower in Unit 3 than in Unit 1, and what ecological advantage did Unit 3 demonstrate over Unit 2?",
      "clue": "by what percentage was the surface dead fuel load lower in Unit 3 than in Unit 1",
      "table": {
        "columns": [
          "Forest Metric (Year 15)",
          "Unit 1: Fire Suppression Only",
          "Unit 2: Clearcut + Plantation",
          "Unit 3: Selective Cut + Prescribed Burn"
        ],
        "rows": [
          [
            "Surface Dead Fuel Load (metric tons/ha)",
            "48.0",
            "16.0",
            "12.0"
          ],
          [
            "Probability of Catastrophic Crown Fire",
            "Very High",
            "Moderate",
            "Low"
          ],
          [
            "Native Bird Species Richness",
            "29",
            "14",
            "34"
          ],
          [
            "Stream Sediment Turbidity (NTU)",
            "5.2",
            "38.5",
            "6.8"
          ]
        ]
      },
      "coach": "从表格第一行读出 Unit 1（48.0 t/ha）与 Unit 3（12.0 t/ha）的地表可燃物负荷，套用 [(48.0 − 12.0) / 48.0] × 100% 算出降低百分比；再对比 Unit 3 与 Unit 2 的溪流浊度及鸟类物种丰富度。",
      "options": [
        "25% lower fuel load; Unit 3 eliminated all stream turbidity while producing zero timber.",
        "36% lower fuel load; Unit 3 had lower bird richness than Unit 2.",
        "67% lower fuel load; Unit 3 increased catastrophic crown fire probability.",
        "75% lower fuel load; Unit 3 maintained far higher native bird biodiversity and much lower stream sediment turbidity than the clearcut plantation."
      ],
      "correct": 3,
      "explanation": "【答案 D】分步核验：① 相比仅全面灭火的 Unit 1（48.0 metric tons/ha），采用择伐与定期计划火烧的 Unit 3 将地表死燃料负荷压低至 12.0 metric tons/ha，降幅 = [(48.0 − 12.0) / 48.0] × 100% = (36.0 / 48.0) × 100% = 75%；② 相比皆伐人工单一林（Unit 2），Unit 3 保留了异龄林冠与根系，不仅将本土鸟类物种丰富度维持在 34 种（vs 14 种），且溪流泥沙浊度极低（6.8 NTU vs 38.5 NTU），同时把灾难性树冠火风险降至最低（STB-1.G.1, STB-1.G.3）。排错：A 把留存比例（12/48 = 25%）错当降幅且错称零木材产出（择伐持续产材）；B 把差值 36.0 t/ha 错当 36% 且颠倒鸟类丰富度；C 算成了 Unit 2 相对 Unit 1 的降幅（(48−16)/48 = 66.7%）且颠倒冠火风险。"
    }
  ],
  "environmental-science:6.1": [
    {
      "term": "Classifying Nuclear Energy as Nonrenewable",
      "translation": "核能归类为不可再生能源的核心依据",
      "skill": "1.C",
      "rule": "是否可再生看资源补给速率，不看发电是否排碳。",
      "stem": "A municipal utility is evaluating new power plants to meet a regional renewable energy mandate. One proposal recommends constructing a nuclear fission reactor fueled by uranium-235 because the reactor emits no carbon dioxide during electricity generation. Which of the following best explains why this proposal fails to qualify as a renewable energy source?",
      "clue": "emits no carbon dioxide during electricity generation",
      "coach": "抓住审题陷阱：题干故意强调核反应堆发电零 CO₂ 排放。回归 ENG-3.A.1 对不可再生能源的定义——决定能源是否可再生的核心判据是什么？",
      "options": [
        "Nuclear reactors release large amounts of sulfur dioxide and particulate matter during fission.",
        "Nuclear fission violates the second law of thermodynamics by creating more energy than it consumes.",
        "Uranium-235 exists in a fixed geologic supply and cannot be naturally replenished on a human timescale.",
        "Nuclear power plants rely on steam turbines, which are only used in nonrenewable fossil fuel facilities."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 APES CED（ENG-3.A.1 与 ENG-3.G.4），不可再生能源是指储量固定且消耗后难以在人类时间尺度内自然补充的能源；铀-235（U-235）属于有限矿产，因此核能即使运行不排放 CO₂，仍属不可再生能源。排错：A 错误，核裂变不产生 SO₂ 或颗粒物；B 违背能量守恒与热力学第二定律；D 错误，地热和光热发电等可再生能源同样使用蒸汽轮机。"
    },
    {
      "term": "Potentially Renewable Biomass Depletion",
      "translation": "潜在可再生生物质超采退化机制",
      "skill": "1.C",
      "rule": "生物质可再生前提：采伐速率 ≤ 自然再生速率。",
      "stem": "A rural region relies on surrounding woodland for firewood to cook and heat homes. Over two decades, rapid population growth increases annual firewood harvesting to 18,000 metric tons per year, while the woodland's natural annual timber regrowth is only 11,000 metric tons per year. Which statement accurately describes the status of this energy resource?",
      "clue": "annual firewood harvesting to 18,000 metric tons per year, while the woodland's natural annual timber regrowth is only 11,000 metric tons per year",
      "coach": "比较两个关键速率：年采伐量 18,000 吨 vs. 自然年再生量 11,000 吨。依据 ENG-3.A.2，当消耗速率持续超过自然补给速率时会发生什么？",
      "options": [
        "Wood is a potentially renewable resource that is currently being depleted nonsustainably because harvest exceeds regrowth.",
        "Wood is a perpetual energy source that will regenerate instantly regardless of human harvesting intensity.",
        "Wood is a strictly nonrenewable fossil fuel because combustion converts organic carbon into CO₂.",
        "Wood remains completely sustainable as long as trees are replanted once every 500 years."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。薪柴（木材）属于潜在可再生能源（potentially renewable resource），仅当采伐速率不超过自然再生速率时才能持续利用。题中采伐量（18,000 吨/年）超出再生量（11,000 吨/年）7,000 吨/年，导致森林净存量逐年缩减并引发毁林。排错：B 误将生物质等同于太阳能类永续能源；C 误把现代生物质当成化石燃料；D 每 500 年才补种远低于消耗速率，无法实现可持续。"
    },
    {
      "term": "Comparing Resource Replenishment Profiles",
      "translation": "基于数据表区分可再生与不可再生能源",
      "skill": "5.C",
      "rule": "优先看 Replenishment Time 与 Geologic Stock，再核对是否属于可再生组。",
      "stem": "Students compiled key characteristics of four energy resources in the table below. Based on the data, which pair consists exclusively of renewable energy sources as defined in AP Environmental Science?",
      "clue": "which pair consists exclusively of renewable energy sources",
      "table": {
        "columns": [
          "Resource",
          "Natural Replenishment Timescale",
          "Operational CO₂ Emissions",
          "Primary Energy Form"
        ],
        "rows": [
          [
            "Resource W",
            "Millions of years (finite ore/deposit)",
            "None during fission",
            "Nuclear binding energy"
          ],
          [
            "Resource X",
            "Continuous (daily solar input)",
            "None during generation",
            "Electromagnetic radiation"
          ],
          [
            "Resource Y",
            "Millions of years (ancient marine organic matter)",
            "Moderate upon combustion",
            "Chemical potential energy"
          ],
          [
            "Resource Z",
            "Continuous (hydrologic cycle)",
            "None during generation",
            "Gravitational potential energy"
          ]
        ]
      },
      "coach": "逐行读取 Natural Replenishment Timescale 一列：区分哪些需数百万年（有限储量），哪些可连续自然补给。特别警惕 Resource W 的零碳干扰项。",
      "options": [
        "Resource W and Resource X",
        "Resource X and Resource Z",
        "Resource W and Resource Y",
        "Resource Y and Resource Z"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。表格中 Resource X（太阳能，每日持续输入）与 Resource Z（水能，水循环持续补给）均能按消耗速率持续自然补充，属于可再生能源。Resource W（铀-235 核能，虽运行零 CO₂ 但矿石储量有限、需地质尺度形成）和 Resource Y（天然气/石油，古代海洋有机物经数百万年演化形成）均属不可再生能源。排错：A、C 均错把核能 W 归入可再生或把不可再生对误选；D 包含化石燃料 Y。"
    }
  ],
  "environmental-science:6.2": [
    {
      "term": "Power Plant Output & Dimensional Analysis",
      "translation": "电站容量因子发电量与居民供电户数换算",
      "skill": "6.C",
      "rule": "MW × 1,000 → kW；实际电量 = 额定功率 × 容量因子 × 小时数。",
      "stem": "A 500 MW power plant operates at an 80% capacity factor over a 24-hour period. If an average household in a developed country consumes 30 kWh of electricity per day, how many households can this power plant supply during that 24-hour period?",
      "clue": "500 MW power plant operates at an 80% capacity factor over a 24-hour period",
      "coach": "分三步列因次分析式：① 把 500 MW 换算成 kW（×1,000）；② 乘以容量因子 0.80 和时间 24 h 得到总 kWh；③ 除以每户每日耗电量 30 kWh。",
      "options": [
        "32,000 households",
        "320,000 households",
        "400,000 households",
        "3,200,000 households"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。完整计算步骤：① 功率换算：500 MW × 1,000 kW/MW = 500,000 kW；② 24 小时实际发电量：500,000 kW × 0.80 × 24 h = 9,600,000 kWh（9.6 × 10⁶ kWh）；③ 可供电户数：9,600,000 kWh ÷ 30 kWh/household = 320,000 households。排错：A 少乘了一个 10（数量级错位）；C 遗漏了 80% 容量因子（500,000 × 24 ÷ 30 = 400,000）；D 多乘了一个 10。"
    },
    {
      "term": "Energy Transition Across Development Levels",
      "translation": "不同经济发展阶段国家的能源消费特征对比",
      "skill": "5.C",
      "rule": "发展水平越高 → 人均能耗越高；工业化加速 → 商业化石燃料占比大增。",
      "stem": "The table below shows primary energy profiles for three countries at different stages of economic development. Which conclusion is best supported by the data and global energy consumption trends?",
      "clue": "primary energy profiles for three countries at different stages of economic development",
      "table": {
        "columns": [
          "Country",
          "Per Capita Energy Use (GJ/yr)",
          "Subsistence Biomass (%)",
          "Fossil Fuels (%)",
          "Nuclear & Modern Renewables (%)"
        ],
        "rows": [
          [
            "Country A",
            "18",
            "68%",
            "27%",
            "5%"
          ],
          [
            "Country B",
            "95",
            "11%",
            "78%",
            "11%"
          ],
          [
            "Country C",
            "285",
            "2%",
            "76%",
            "22%"
          ]
        ]
      },
      "coach": "先对比三国的人均能耗（18 vs. 95 vs. 285 GJ/yr）与生计生物质占比（68% → 11% → 2%），结合 ENG-3.B.1 至 B.4 判断工业化如何改变能源依赖。",
      "options": [
        "Country A is the most industrialized nation because it relies most heavily on renewable biomass.",
        "Developing nations consume more energy per capita than developed nations due to inefficient appliances.",
        "As Country A industrializes toward Country B's profile, its reliance on fossil fuels will decrease to near zero.",
        "Country C exhibits the highest per capita energy demand typical of developed nations, while industrialization from Country A to Country B sharply increases fossil fuel reliance."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。Country C 人均能耗高达 285 GJ/yr 且生计生物质仅占 2%，符合发达国家高人均商业能耗特征（ENG-3.B.1）；从低收入的 Country A（生计生物质 68%、化石燃料 27%）向快速工业化的 Country B 过渡时，人均能耗飙升至 95 GJ/yr 且化石燃料占比激增至 78%，印证了发展中国家工业化会大幅增加对化石燃料的依赖（ENG-3.B.3–B.4）。排错：A 把生计薪柴误认为高工业化；B 颠倒了发达与发展中国家的人均能耗高低；C 与表中化石燃料占比由 27% 升至 78% 完全相反。"
    },
    {
      "term": "Policy, Price, and Availability Effects on Energy Mix",
      "translation": "可得性、价格与政府法规对能源选择的影响",
      "skill": "1.C",
      "rule": "政策工具（碳税、配额、补贴）通过改变相对价格重塑电网能源结构。",
      "stem": "A coal-rich country historically generated 75% of its electricity from domestic coal. After the national government enacted a carbon tax on fossil fuel emissions and introduced tax credits for utility-scale wind and solar installations, coal's share fell to 38% within ten years. Which APES principle does this shift best illustrate?",
      "clue": "enacted a carbon tax on fossil fuel emissions and introduced tax credits for utility-scale wind and solar",
      "coach": "注意该国煤炭资源依然丰富（availability 未变），但能源结构在十年内剧变。回想 ENG-3.B.5 列出的三大决定因素。",
      "options": [
        "Governmental regulations and economic price signals can alter energy source adoption even when fossil fuels remain locally abundant.",
        "Coal deposits inevitably become chemically noncombustible after ten years of intensive extraction.",
        "Developing countries are legally barred from using domestic coal once renewable resources are discovered.",
        "Energy availability is the sole factor determining which fuel sources a nation chooses to consume."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 ENG-3.B.5，能源可得性（availability）、价格（price）与政府法规（governmental regulations）共同决定能源消费结构。碳税提高了煤炭发电的边际成本，税收抵免降低了风电和光伏的投资价格，从而在煤炭储量依旧丰富的情况下显著改变电力结构。排错：B 违背化学常识；C 虚构国际法律禁令；D 断言可得性是唯一因素，与题干及 CED 矛盾。"
    }
  ],
  "environmental-science:6.3": [
    {
      "term": "Coal Rank Progression and Geologic Formation",
      "translation": "煤阶含碳量与埋深温压演化规律",
      "skill": "1.A",
      "rule": "埋藏越深、温压越高 → 含水量越低、含碳量与热值越高（P → L → B → A）。",
      "stem": "Geologists analyzed four solid organic fuel samples collected at increasing burial depths in a sedimentary basin, as shown in the table below. Which sample most likely represents anthracite coal?",
      "clue": "increasing burial depths in a sedimentary basin",
      "table": {
        "columns": [
          "Sample",
          "Carbon Content (%)",
          "Moisture Content (%)",
          "Energy Content (MJ/kg)"
        ],
        "rows": [
          [
            "Sample 1",
            "92%",
            "3%",
            "33"
          ],
          [
            "Sample 2",
            "72%",
            "10%",
            "27"
          ],
          [
            "Sample 3",
            "35%",
            "40%",
            "14"
          ],
          [
            "Sample 4",
            "20%",
            "75%",
            "8"
          ]
        ]
      },
      "coach": "回忆煤阶演化序列（Peat → Lignite → Bituminous → Anthracite）：随着热、压力和埋藏深度增加，含碳量与热值如何变化？含水量又如何变化？",
      "options": [
        "Sample 1, because prolonged heat, pressure, and deep burial maximize carbon concentration and energy density while driving off moisture.",
        "Sample 2, because anthracite always contains the highest sulfur and moderate carbon content.",
        "Sample 3, because shallow burial preserves the highest moisture needed for efficient combustion.",
        "Sample 4, because partially decomposed bog vegetation has the highest energy density of all coal ranks."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。依据 ENG-3.C.3，温度、压力和埋藏深度共同决定煤阶与品质：无烟煤（anthracite）经历最深埋藏和最高温压，含碳量最高（约 86%–97%，对应 Sample 1 的 92%）、含水量最低（3%）、热值最高（33 MJ/kg）。表中 Sample 2 对应烟煤（bituminous），Sample 3 对应褐煤（lignite），Sample 4 对应泥炭（peat）。排错：B 描述的是高硫烟煤特征而非无烟煤；C 高水分会大幅降低燃烧热值；D 泥炭是部分分解的有机物，热值最低。"
    },
    {
      "term": "Tar Sands vs. Natural Gas Environmental Profiles",
      "translation": "油砂提取成分与天然气清洁燃料特性对比",
      "skill": "1.C",
      "rule": "油砂 = 黏土+砂+水+沥青（高耗能高耗水）；天然气 = CH₄（最清洁化石燃料）。",
      "stem": "Energy planners are comparing two fossil fuel supply expansions: (1) extracting crude oil from Alberta tar sands and (2) increasing electricity generation from natural gas. Which statement accurately distinguishes these two fuel types?",
      "clue": "extracting crude oil from Alberta tar sands",
      "coach": "分别回想 ENG-3.C.4（天然气）与 ENG-3.C.5（油砂）的准确组成与环境代价，排除将二者性质混淆的选项。",
      "options": [
        "Tar sands consist primarily of pressurized gaseous methane, making them the cleanest-burning fossil fuel available.",
        "Natural gas is refined directly from liquid bitumen mixed with clay and sand via strip mining.",
        "Tar sands are a mixture of clay, sand, water, and viscous bitumen requiring energy- and water-intensive processing, whereas natural gas is mostly methane and burns cleaner than coal or oil.",
        "Neither tar sands nor natural gas releases carbon dioxide during combustion because both are classified as specialized refined fuels."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 ENG-3.C.5，油砂（tar sands）由黏土、砂、水与黏稠沥青（bitumen）混合而成，提取合成原油需要露天剥采或蒸汽注入，耗水耗能极高；根据 ENG-3.C.4，天然气主要成分为甲烷（CH₄），单位能量释放的 CO₂、SO₂ 与颗粒物均显著低于煤和石油，是最清洁的化石燃料。排错：A 和 B 把天然气与油砂的成分和开采方式完全颠倒；D 错误，任何含碳化石燃料燃烧都会排放 CO₂。"
    },
    {
      "term": "Cogeneration (CHP) Thermal Efficiency Calculation",
      "translation": "热电联产（CHP）综合效率定量计算",
      "skill": "6.C",
      "rule": "联产总效率 = (发电输出 + 回收有效热能) ÷ 燃料总输入 × 100%。",
      "stem": "A university natural gas power plant consumes 1,000 MJ of fuel energy to generate 350 MJ of electricity, with the remaining 650 MJ originally lost as waste heat. After the university installs a cogeneration (CHP) system that captures 450 MJ of that waste heat to warm campus buildings, what is the plant's new overall energy efficiency?",
      "clue": "captures 450 MJ of that waste heat to warm campus buildings",
      "coach": "确认热电联产后“有用能量输出”包含哪两部分：原有的 350 MJ 电能加上新回收的 450 MJ 供暖热能，再除以燃料总输入 1,000 MJ。",
      "options": [
        "35%",
        "45%",
        "65%",
        "80%"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。热电联产（ENG-3.C.7）同时输出有用电能与有用热能：总有效输出 = 350 MJ（电）+ 450 MJ（回收供暖热）= 800 MJ；综合热效率 = (800 MJ ÷ 1,000 MJ) × 100% = 80%（较原先 35% 提升了 45 个百分点，仅剩 200 MJ 作为最终废热散失）。排错：A 是改造前纯发电效率（350/1,000）；B 仅算了回收热能占比（450/1,000）；C 是改造前废热损失占比（650/1,000）。"
    }
  ],
  "environmental-science:6.4": [
    {
      "term": "Geologic History Behind Uneven Fossil Fuel Distribution",
      "translation": "古地质环境决定煤与油气的空间分布差异",
      "skill": "2.B",
      "rule": "陆生沼泽植被 → 煤；浅海浮游生物+不透水盖层 → 石油与天然气。",
      "stem": "Global energy maps show that the Middle East holds nearly half of the world's proven conventional crude oil reserves, whereas the United States, Russia, Australia, China, and India hold the largest proven coal reserves. Which statement best explains this non-uniform global distribution?",
      "clue": "holds nearly half of the world's proven conventional crude oil reserves, whereas the United States, Russia, Australia, China, and India hold the largest proven coal reserves",
      "coach": "紧扣 ENG-3.D.1 的核心词 geologic history：对比常规原油与煤炭在数亿年前各自需要怎样的古地理沉积环境与有机母质。",
      "options": [
        "Modern equatorial sunlight intensity converts desert sand directly into liquid crude oil while colder latitudes freeze carbon into coal.",
        "Crude oil formed primarily from ancient marine plankton buried in shallow anoxic seas under impermeable cap rock, whereas coal formed from ancient terrestrial swamp vegetation buried in continental basins.",
        "Fossil fuel reserves reflect current national consumption policies rather than past geological processes.",
        "Plate tectonics evenly redistributes equal proportions of coal, crude oil, and uranium beneath every continent every million years."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。根据 ENG-3.D.1，自然能源的全球分布极不均匀并取决于区域地质演化史：常规石油与天然气主要源于古浅海缺氧盆地中埋藏的海洋浮游生物并被不透水盖层圈闭（如波斯湾古海洋盆地），而煤炭则源于古陆地湿热沼泽中大量陆生植物遗体演化的泥炭层（如北美、欧亚与澳洲大陆沉积盆地）。排错：A 违背化石燃料的有机沉积成因；C 把消费政策错当成地质成矿原因；D 与全球矿产高度集中分布的事实相反。"
    },
    {
      "term": "Reserves-to-Production (R/P) Lifetime Calculation",
      "translation": "基于储量表计算煤与天然气静态可采年限",
      "skill": "6.C",
      "rule": "先将 million 统一换算为 billion（÷1,000），再用 Proven Reserves ÷ Annual Consumption。",
      "stem": "The table below summarizes proven energy reserves and current annual consumption rates for a large industrialized nation. Assuming no new discoveries and constant annual consumption, approximately how many years will the nation's proven coal reserves last?",
      "clue": "approximately how many years will the nation's proven coal reserves last",
      "table": {
        "columns": [
          "Resource",
          "Proven Reserves",
          "Annual Consumption Rate"
        ],
        "rows": [
          [
            "Coal",
            "240 billion metric tons",
            "600 million metric tons/yr"
          ],
          [
            "Crude Oil",
            "45 billion barrels",
            "3.0 billion barrels/yr"
          ],
          [
            "Natural Gas",
            "14 trillion m³",
            "0.7 trillion m³/yr"
          ]
        ]
      },
      "coach": "警惕单位陷阱！煤炭探明储量单位是 billion metric tons，而年消耗量单位是 million metric tons/yr。先换算为同一单位再相除。",
      "options": [
        "0.4 years",
        "40 years",
        "400 years",
        "4,000 years"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。先统一单位：600 million metric tons/yr = 0.60 billion metric tons/yr（或 240 billion = 240,000 million）。再套用储采比公式：R/P = 240 billion metric tons ÷ 0.60 billion metric tons/yr = 400 years（同理可验算石油为 45 ÷ 3.0 = 15 年，天然气为 14 ÷ 0.7 = 20 年）。排错：A 未换算单位直接算 240 ÷ 600 = 0.4；B 与 D 均为 10 倍数量级计算失误。"
    },
    {
      "term": "Technology and Price Effects on Proven Reserves",
      "translation": "开采技术与市场价格如何动态扩展探明储量",
      "skill": "1.C",
      "rule": "探明储量 = 当前价格与技术下“经济可采”的部分，而非地球全部地质存量。",
      "stem": "Between 2005 and 2020, proven natural gas reserves in the United States rose substantially despite record levels of domestic natural gas extraction and consumption. Which of the following best explains this apparent paradox?",
      "clue": "proven natural gas reserves in the United States rose substantially despite record levels of domestic natural gas extraction",
      "coach": "思考“探明储量（proven reserves）”的定义：除了地质勘探本身，哪两个现实经济/工程变量能让原本不算储量的页岩气被计入探明储量？",
      "options": [
        "Advances in horizontal drilling and hydraulic fracturing made previously uneconomical shale gas deposits profitable to extract, reclassifying them as proven reserves.",
        "Natural gas regenerated underground faster than humans extracted it due to accelerated microbial activity in deep bedrock.",
        "Burning natural gas releases carbon dioxide that immediately converts back into underground methane deposits.",
        "International treaties transferred proven natural gas reservoirs physically across ocean basins into North America."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。探明储量特指在当前技术条件与市场价格下可经济开采的资源量。水平钻井与水力压裂技术的商业化突破使深层致密页岩气变得具备开采经济性，从而被新计入探明储量，这并不意味着地球天然气总量增加了。排错：B、C 误将不可再生化石燃料当成可快速再生的循环资源；D 违背物理常识，地质储层不可能被条约跨洋搬运。"
    }
  ],
  "environmental-science:6.5": [
    {
      "term": "Thermal Power Plant Energy Conversion Sequence",
      "translation": "化石燃料电站发电能量转换顺序",
      "skill": "1.B",
      "rule": "化学能 → 燃烧热能 → 蒸汽动能 → 涡轮机械能 → 发电机电能。",
      "stem": "Which sequence accurately traces the primary energy transformations and mechanical steps used to generate electricity in a conventional coal-fired power plant?",
      "clue": "primary energy transformations and mechanical steps used to generate electricity in a conventional coal-fired power plant",
      "coach": "逐环节追踪 ENG-3.E.2：煤燃烧后第一步加热什么介质？该介质先驱动哪个部件，最后由哪个部件把机械转动变成电流？",
      "options": [
        "Coal reacts directly with silicon semiconductors to release electrons without producing heat.",
        "Combustion of coal converts steam directly into chemical energy that is stored inside a generator.",
        "Spinning turbines compress coal dust until nuclear fission heats water into steam.",
        "Combustion of coal releases heat that boils water into steam, which spins a turbine connected to a generator that produces electricity."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。根据 ENG-3.E.1 与 ENG-3.E.2，化石燃料电站通过燃烧煤与氧气放热（化学能→热能），将水加热汽化为高压蒸汽，蒸汽推动涡轮叶片旋转（机械能），进而带动发电机电磁感应产生电能。排错：A 描述的是光伏电池原理；B 把能量流向与发电机制写反；C 错误混入了核裂变过程。"
    },
    {
      "term": "Environmental Impacts of Hydraulic Fracturing",
      "translation": "水力压裂（Fracking）的环境风险识别",
      "skill": "7.A",
      "rule": "压裂必背双高频害：地下水化学/甲烷污染 + VOCs 挥发（加返排废水诱发地震）。",
      "stem": "A state environmental agency is reviewing permits to expand hydraulic fracturing (fracking) in a rural watershed overlying deep natural gas shale formations. Which pair of environmental problems is most directly associated with hydraulic fracturing operations?",
      "clue": "most directly associated with hydraulic fracturing operations",
      "coach": "回忆 ENG-3.F.1 原文指定的两大核心问题，同时排掉属于煤炭开采、核能或水坝的无关危害。",
      "options": [
        "Depletion of stratospheric ozone by CFCs and radioactive waste accumulation in spent fuel pools",
        "Groundwater contamination from chemical fracking fluids or methane and atmospheric release of volatile organic compounds (VOCs)",
        "Permanent blocking of anadromous salmon migration and upstream siltation behind concrete reservoirs",
        "Acid mine drainage from mountaintop coal removal and mercury bioaccumulation from coal ash ponds"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。APES CED（ENG-3.F.1）明确指出，水力压裂可导致地下水污染（通过破损井壁套管或返排液泄漏引入化学添加剂与甲烷）以及挥发性有机物（VOCs）释放至大气中，此外还伴随大量淡水消耗与废水深井注入诱发地震。排错：A 涉及制冷剂 CFCs 与核废料；C 是水力大坝影响；D 是煤炭山顶开采与燃煤灰渣影响。"
    },
    {
      "term": "Coal Power Plant Thermal Efficiency Calculation",
      "translation": "燃煤电站热效率反推燃料输入与废热损失",
      "skill": "6.C",
      "rule": "燃料总输入 = 有效电能输出 ÷ 热效率；散失废热 = 燃料输入 − 电能输出。",
      "stem": "A coal-fired power plant operates at an overall thermal efficiency of 35%. To deliver 700 MWh of electrical energy to the grid, how much chemical energy from coal must be burned, and how much energy is lost as waste heat?",
      "clue": "overall thermal efficiency of 35%. To deliver 700 MWh of electrical energy",
      "coach": "记住热效率只有 35% 意味着烧掉的煤能远大于输出的 700 MWh 电能！用 700 ÷ 0.35 求出所需煤能，再减去 700 得到废热。",
      "options": [
        "245 MWh of coal energy burned; 455 MWh lost as waste heat",
        "1,050 MWh of coal energy burned; 350 MWh lost as waste heat",
        "2,000 MWh of coal energy burned; 1,300 MWh lost as waste heat",
        "2,450 MWh of coal energy burned; 1,750 MWh lost as waste heat"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据热效率公式 η = 电能输出 / 燃料输入，所需煤的化学能输入 = 700 MWh ÷ 0.35 = 2,000 MWh；依据能量守恒，以废热形式散失的能量 = 2,000 MWh − 700 MWh = 1,300 MWh（占总输入的 65%）。排错：A 错用乘法 700 × 0.35 = 245 MWh，违背热力学定律（输出大于输入）；B 错算为 700 × 1.5；D 数值计算错误（700 ÷ 2,450 ≈ 28.6%）。"
    }
  ],
  "environmental-science:6.6": [
    {
      "term": "Radioactive Half-Life Decay Curve Analysis (Cs-137)",
      "translation": "铯-137 放射性衰变曲线判读与半衰期计算",
      "skill": "6.C",
      "rule": "先从 160 g → 80 g 读出半衰期 30 yr，再算 120 yr = 4 个半衰期 → 160 × (1/2)⁴ = 10 g。",
      "stem": "Cesium-137 (Cs-137) is a hazardous radioactive fission product found in spent nuclear fuel and nuclear fallout. Based on the radioactive decay curve shown above, what is the half-life of Cs-137, and approximately how many grams of the initial 160 g sample will remain after 120 years?",
      "clue": "how many grams of the initial 160 g sample will remain after 120 years",
      "figure": "apes-fig-half-life",
      "coach": "观察曲线上 t = 0 yr 时的初始质量（160 g），找到质量降至一半（80 g）所对应的横轴年份即为半衰期 t₁/₂；接着计算 120 年相当于几个半衰期，将 160 g 连续除以 2。",
      "options": [
        "Half-life = 15 years; 20 g remaining",
        "Half-life = 30 years; 10 g remaining",
        "Half-life = 30 years; 0 g remaining",
        "Half-life = 60 years; 40 g remaining"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。从 Cs-137 衰变曲线读出：0 年为 160 g，30 年降至 80 g（恰好减半），60 年为 40 g，90 年为 20 g，因此半衰期 t₁/₂ = 30 years。经过 t = 120 years 共经历 n = 120 ÷ 30 = 4 个半衰期，剩余质量 N(120) = 160 g × (1/2)⁴ = 160 ÷ 16 = 10 g。排错：A 错读半衰期为 15 年；C 误用线性减法认为 120 年衰减至 0 g；D 把两个半衰期（降至四分之一 40 g 的 60 年）错当成一个半衰期。"
    },
    {
      "term": "Reactor Regulation & Nuclear Environmental Trade-Offs",
      "translation": "核反应堆控制棒机制与热污染/高放固废权衡",
      "skill": "2.B",
      "rule": "控制棒吸收中子控链式反应；核电无燃烧废气，但有热污染与高放固废。",
      "stem": "In a pressurized-water nuclear reactor, boron or cadmium control rods are inserted into the reactor core to slow or halt electricity production. Which statement accurately describes both the function of control rods and a major environmental drawback of routine nuclear power operation?",
      "clue": "boron or cadmium control rods are inserted into the reactor core",
      "coach": "拆成两半验证：① 控制棒如何让裂变链式反应慢下来（吸收什么粒子）？② 正常运行状态下，ENG-3.G.4 指出核电站会造成哪两类实际环境问题？",
      "options": [
        "Control rods absorb excess neutrons to slow U-235 fission, and routine nuclear operation releases thermal pollution into waterways and generates hazardous radioactive solid waste.",
        "Control rods inject additional oxygen to accelerate uranium combustion, and routine nuclear operation is the leading cause of acid rain from SO₂ emissions.",
        "Control rods convert radioactive steam back into renewable uranium ore, eliminating all hazardous solid waste from nuclear plants.",
        "Control rods cool discharged river water to freezing temperatures, causing extreme increases in atmospheric CO₂."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。硼或镉制成的控制棒通过吸收裂变释放的多余中子（neutrons）来调控或终止 U-235 链式裂变反应；依据 ENG-3.G.4，核电运行阶段不产生大气污染物，但排出高温冷却水造成水体热污染（降低溶解氧）并持续产生难以处置的高放射性固体废物。排错：B 核裂变不是化学氧化燃烧且不产生 SO₂ 酸雨；C 铀矿不可再生且高放废料无法被控制棒消除；D 描述的冷却效果与 CO₂ 排放均完全违背事实。"
    },
    {
      "term": "Comparing Historic Nuclear Power Accidents",
      "translation": "三大历史核事故诱因与环境影响辨析",
      "skill": "7.A",
      "rule": "三里岛=部分熔毁外泄小；切尔诺贝利=违规测试无安全壳爆炸；福岛=地震海啸断电失冷。",
      "stem": "Three Mile Island (1979), Chernobyl (1986), and Fukushima Daiichi (2011) are landmark nuclear disasters studied in AP Environmental Science. Which comparison accurately matches one of these disasters to its primary trigger and environmental consequence?",
      "clue": "matches one of these disasters to its primary trigger and environmental consequence",
      "coach": "逐一核对三起事故的地点、触发原因（人为/设计 vs. 地震海啸）以及辐射扩散范围（受限安全壳 vs. 跨国大气沉降 vs. 海洋与陆地外泄）。",
      "options": [
        "Three Mile Island was triggered by a magnitude 9.0 tsunami that destroyed coastal backup generators and contaminated Pacific fisheries.",
        "Chernobyl experienced only minor internal equipment damage with zero off-site radiation release because of its reinforced concrete containment dome.",
        "Fukushima Daiichi suffered reactor meltdowns and radiation releases into air and ocean water after an earthquake and tsunami disabled backup cooling power.",
        "All three nuclear disasters were caused exclusively by coal dust explosions inside adjacent steam turbines."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。2011 年日本福岛第一核电站因 9.0 级大地震及随之而来的特大海啸淹没备用柴油发电机，导致反应堆丧失冷却能力，引发堆芯熔毁及放射性物质向大气和太平洋释放（ENG-3.H.1）。排错：A 把福岛的诱因张冠李戴到了内陆宾夕法尼亚州的三里岛；B 恰恰说反了——切尔诺贝利没有钢筋混凝土安全壳、爆炸释放了历史上最严重的大气放射性沉降，而安全壳阻挡辐射的是三里岛；D 核电站不燃烧煤粉。"
    }
  ],
  "environmental-science:6.7": [
    {
      "term": "Solid Biomass Combustion Pollutants and Deforestation",
      "translation": "发展中国家固体生物质燃烧的健康与生态代价",
      "skill": "7.A",
      "rule": "薪柴/粪便低成本但释放 CO、PM、NOₓ、VOCs，超采引毁林。",
      "stem": "In many low-income rural communities, households burn wood and animal dung indoors for cooking and heating because these fuels are inexpensive and locally available. Which pair of consequences most accurately describes the environmental and human health drawbacks of this practice?",
      "clue": "burn wood and animal dung indoors for cooking and heating",
      "coach": "回忆 ENG-3.I.1 列举的固体生物质燃烧具体排放物及生态后果，排除属于核电或燃煤电站特有的污染物。",
      "options": [
        "Elimination of all carbon dioxide emissions and rapid expansion of old-growth forest canopy",
        "Accumulation of high-level radioactive waste and thermal pollution of deep ocean currents",
        "Release of chlorofluorocarbons (CFCs) that deplete stratospheric ozone and acid mine drainage",
        "Indoor exposure to carbon monoxide, particulates, NOₓ, and VOCs causing respiratory illness, alongside deforestation from overharvesting trees"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。依据 APES CED（ENG-3.I.1），燃烧薪柴与干粪等固体生物质虽然经济成本低，但会释放 CO₂、一氧化碳（CO）、氮氧化物（NOₓ）、颗粒物（particulates）与挥发性有机物（VOCs），在通风不良室内引发严重呼吸系统疾病；同时过度砍伐林木作为燃料会导致毁林与栖息地丧失。排错：A 生物质燃烧会排 CO₂ 且破坏而非扩张森林；B 为核电危害；C 为制冷剂与采矿危害。"
    },
    {
      "term": "Evaluating Corn Ethanol vs. Sugarcane Ethanol Trade-Offs",
      "translation": "玉米乙醇的现代碳循环特征与低 EROEI 局限",
      "skill": "7.B",
      "rule": "乙醇燃烧不直接引入古代化石碳，但玉米乙醇因高化石投入致 EROEI 极低。",
      "stem": "Policymakers are comparing corn ethanol and sugarcane ethanol as renewable substitutes for petroleum gasoline using the lifecycle data below. Which statement best evaluates the use of corn ethanol based on the table and APES principles?",
      "clue": "best evaluates the use of corn ethanol based on the table",
      "table": {
        "columns": [
          "Fuel",
          "Typical EROEI",
          "Synthetic Nitrogen Fertilizer Input",
          "Combustion Carbon Origin"
        ],
        "rows": [
          [
            "Gasoline (Conventional Oil)",
            "15.0",
            "None",
            "Ancient fossil carbon"
          ],
          [
            "Corn Ethanol (US)",
            "1.2",
            "High",
            "Modern biogenic carbon"
          ],
          [
            "Sugarcane Ethanol (Brazil)",
            "8.0",
            "Low to moderate",
            "Modern biogenic carbon"
          ]
        ]
      },
      "coach": "同时审视表中两列关键数据：Combustion Carbon Origin（现代碳 vs. 古代碳）与 Typical EROEI（1.2 vs. 8.0 vs. 15.0），精准对应 ENG-3.I.2。",
      "options": [
        "Although burning corn ethanol recycles modern carbon rather than adding ancient fossil carbon directly, its very low EROEI and high fertilizer input limit its net energy and environmental benefits.",
        "Corn ethanol provides a higher net energy return per unit invested than both sugarcane ethanol and conventional gasoline.",
        "Burning corn ethanol releases zero carbon dioxide molecules from vehicle tailpipes because ethanol contains no carbon atoms.",
        "Replacing all gasoline with corn ethanol completely eliminates agricultural runoff and water pollution."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。依据 ENG-3.I.2 与表格数据，乙醇（C₂H₅OH）燃烧时释放的是作物近期通过光合作用吸收的现代碳，不直接引入地下古代化石碳；然而玉米乙醇的 EROEI 仅 1.2（极低），且需高强度氮肥投入，净能量收益甚微并加剧水体富营养化风险（相比之下甘蔗乙醇 EROEI 达 8.0 更具优势）。排错：B 与表中 EROEI 大小完全相反；C 乙醇含碳，燃烧必然释放 CO₂；D 扩大玉米种植会增加而非消除化肥农业径流。"
    },
    {
      "term": "Calculating Biofuel EROEI and Net Energy Yield",
      "translation": "玉米乙醇能源投资回报率（EROEI）与净能量计算",
      "skill": "6.C",
      "rule": "EROEI = 产出能量 ÷ 投入能量；净能量 = 产出能量 − 投入能量。",
      "stem": "Producing 1,000 liters of corn ethanol yields 21,000 MJ of usable fuel energy, but growing, fertilizing, harvesting, transporting, and distilling the corn requires 17,500 MJ of fossil fuel energy inputs. What are the EROEI and the net energy gain of this ethanol production batch?",
      "clue": "yields 21,000 MJ of usable fuel energy, but growing, fertilizing, harvesting, transporting, and distilling the corn requires 17,500 MJ",
      "coach": "套用公式：EROEI = 产出能量 ÷ 投入能量（无单位比值），Net Energy = 产出能量 − 投入能量（单位 MJ）。小心不要把分子分母写反。",
      "options": [
        "EROEI = 0.83; net energy gain = 3,500 MJ",
        "EROEI = 1.20; net energy gain = 3,500 MJ",
        "EROEI = 1.20; net energy gain = 38,500 MJ",
        "EROEI = 6.00; net energy gain = 17,500 MJ"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。完整计算：① EROEI = 21,000 MJ ÷ 17,500 MJ = 1.20（无量纲）；② 净能量收益 Net Energy = 21,000 MJ − 17,500 MJ = 3,500 MJ。极低的 EROEI 说明每消耗 1 单位化石能源仅净赚 0.20 单位生物燃料能量。排错：A 把 EROEI 算成倒数 17,500 ÷ 21,000 ≈ 0.83；C 把净能量错算成产出与投入之和（21,000 + 17,500 = 38,500 MJ）；D 算术错误。"
    }
  ],
  "environmental-science:6.8": [
    {
      "term": "Distinguishing Passive, Active, and Photovoltaic Solar",
      "translation": "被动太阳能、主动太阳能与光伏发电精准辨析",
      "skill": "1.C",
      "rule": "无泵直吸热 = Passive；泵抽液体储热 = Active；硅板光电直转 = PV。",
      "stem": "An architect designs a home in Colorado with large south-facing triple-pane windows, overhanging eaves that block high summer sun, and a dark stone floor that absorbs low winter sunlight during the day and radiates warmth at night without using any pumps, fans, or electrical controls. Which solar technology is this design using?",
      "clue": "without using any pumps, fans, or electrical controls",
      "coach": "抓住核心判据“without using any pumps, fans, or electrical controls”且产物为室内热能而非电流，对照 ENG-3.J.1 至 J.3 锁定类别。",
      "options": [
        "Photovoltaic (PV) solar generation",
        "Concentrated solar power (CSP) thermal storage",
        "Passive solar heating design",
        "Active solar hydronic collection"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。依据 ENG-3.J.3，被动太阳能系统（passive solar energy system）完全不依赖水泵、风扇等机械或电力设备，仅凭建筑朝向（北半球南窗）、挑檐遮阳与高热容石材地面直接吸收并缓释太阳热能。排错：A 光伏直接把光转化为电能；B 与 D 均依赖机械泵、追踪镜或电力控制系统循环加热储热介质，属于主动太阳能系统（active solar）。"
    },
    {
      "term": "Analyzing Diurnal Solar Intermittency and Desert Trade-Offs",
      "translation": "太阳能发电日内间歇性数据解读与荒漠生态权衡",
      "skill": "5.C",
      "rule": "光伏正午达峰、傍晚骤降而负荷晚高峰抬升 → 需储能/调峰；大型电站破坏荒漠栖息地。",
      "stem": "The table below shows average hourly solar PV electricity generation and regional electricity demand for a southwestern US utility district during summer. Which conclusion and environmental trade-off are best supported by the data and APES principles?",
      "clue": "average hourly solar PV electricity generation and regional electricity demand",
      "table": {
        "columns": [
          "Time of Day",
          "Solar PV Output (MW)",
          "Regional Demand (MW)",
          "Net Gap (Demand − Solar, MW)"
        ],
        "rows": [
          [
            "06:00",
            "40",
            "520",
            "480"
          ],
          [
            "12:00",
            "680",
            "760",
            "80"
          ],
          [
            "18:00",
            "110",
            "940",
            "830"
          ],
          [
            "21:00",
            "0",
            "780",
            "780"
          ]
        ]
      },
      "coach": "对比 12:00（太阳最强、缺口最小 80 MW）与 18:00–21:00（日落出力跌至 0、缺口激增至 830 MW）的变化，同时回想 ENG-3.K.1 指出的大型电站生态问题。",
      "options": [
        "Solar PV alone can meet 100% of evening peak demand without storage because panels keep generating at maximum capacity after sunset.",
        "Building more desert solar farms eliminates intermittency completely while restoring undisturbed habitat for desert tortoises.",
        "Peak regional demand occurs at 12:00, making backup generation unnecessary during evening hours.",
        "Solar generation drops sharply during peak evening demand (18:00–21:00), requiring grid-scale battery storage or backup power, and expanding utility-scale solar farms can disrupt fragile desert ecosystems."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。数据清楚揭示“鸭子曲线”间歇性特征：12:00 光伏出力达 680 MW，但 18:00 需求升至峰值 940 MW 时光伏骤降至 110 MW（21:00 归零），净缺口高达 780–830 MW，因此必须配置储能或可调度备用电源（ENG-3.J.1）；同时，在西南部扩张大型地面光伏电站会破坏脆弱的荒漠土壤与栖息地（ENG-3.K.1）。排错：A 日落后光伏出力为 0；B 荒漠建电站破坏而非恢复栖息地，也不能靠建更多电站消除黑夜；C 与表中 18:00 达需求峰值 940 MW 矛盾。"
    },
    {
      "term": "Residential Solar PV Output & Simple Payback Period",
      "translation": "户用光伏年发电量与投资回收期计算",
      "skill": "6.C",
      "rule": "年发电量 = 功率 × 峰日照时数 × 天数；回收期 = 净成本 ÷ (年发电量 × 电价)。",
      "stem": "A homeowner installs a 5 kW rooftop photovoltaic solar array at a net cost of $9,600 after tax incentives. If the system receives an average of 4 peak sun-hours per day for 300 equivalent sunny days per year, and grid electricity costs $0.20 per kWh, what is the simple payback period for this solar array?",
      "clue": "net cost of $9,600 after tax incentives",
      "coach": "分三步精确计算：① 年发电量 = 5 kW × 4 h/day × 300 days；② 年节省电费 = 年发电量 × $0.20/kWh；③ 投资回收期 = $9,600 ÷ 年节省电费。",
      "options": [
        "8.0 years",
        "4.0 years",
        "12.0 years",
        "16.0 years"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。完整计算步骤：① 年发电量 = 5 kW × 4 h/day × 300 days/yr = 6,000 kWh/yr；② 每年节省电费 = 6,000 kWh/yr × $0.20/kWh = $1,200/yr；③ 静态投资回收期 = $9,600 ÷ $1,200/yr = 8.0 years（此后十余年面板使用寿命内基本属于净收益）。排错：B、C、D 分别为漏算或错算天数/单价导致的错误年限（如用 $0.40/kWh 误得 4 年，或错算年发电量）。"
    }
  ],
  "environmental-science:6.9": [
    {
      "term": "Justifying Run-of-the-River vs. Large Impoundment Dams",
      "translation": "论证径流式水电相较大型蓄水大坝的生态优势",
      "skill": "7.F",
      "rule": "径流式免建大水库 → 避免淹没陆地生境、保留天然泥沙输送与鱼类通道，但出力随季节流量波动。",
      "stem": "A mountain watershed home to endangered migratory salmon needs additional renewable electricity. Environmental planners recommend installing small run-of-the-river hydroelectric turbines instead of constructing a large water impoundment dam. Which justification best supports this proposed solution?",
      "clue": "installing small run-of-the-river hydroelectric turbines instead of constructing a large water impoundment dam",
      "coach": "紧扣 Skill 7.F（论证方案优势）：对比径流式水电与大型蓄水坝在陆地淹没、鱼类洄游与泥沙输送上的核心差异。",
      "options": [
        "Run-of-the-river systems generate electricity without flooding large upstream habitats, trapping river sediment behind a massive wall, or completely blocking salmon migration.",
        "Run-of-the-river systems store massive volumes of water in deep reservoirs to guarantee constant maximum power output during severe droughts.",
        "Run-of-the-river systems burn natural gas alongside flowing water to eliminate seasonal fluctuations in river discharge.",
        "Run-of-the-river systems raise water temperatures downstream to kill invasive fish species while increasing dissolved oxygen."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 ENG-3.L.1 与 ENG-3.M.1，径流式水电将小型水轮机直接置于河流或分流渠中，无需修筑拦河大坝和巨型水库，因而能够避免淹没上游陆地生境、减少泥沙截留淤积并保持濒危鲑鱼的洄游产卵通道。排错：B 描述的是蓄水大坝功能，径流式恰恰缺乏大水库蓄水，旱季出力会下降；C 径流式不燃烧任何化石燃料；D 升温会降低（而非提高）水体溶解氧。"
    },
    {
      "term": "Downstream Ecological Impacts of Hydroelectric Dams",
      "translation": "大型蓄水大坝截沙效应对下游泛滥平原与三角洲的影响",
      "skill": "7.A",
      "rule": "坝前截沙淤积 → 上游库容缩水 + 下游缺泥沙缺养分 → 三角洲侵蚀退缩与农田增施化肥。",
      "stem": "Decades after a large hydroelectric dam is built along a major river, farmers on the downstream floodplain report declining soil fertility, and geologists observe accelerating erosion along the coastal river delta. Which dam-induced process best explains both observations?",
      "clue": "declining soil fertility, and geologists observe accelerating erosion along the coastal river delta",
      "coach": "思考河流原本免费搬运到下游平原和入海口的是什么关键物质？建坝使水库流速变慢后，这些物质留在了哪里？",
      "options": [
        "Combustion of hydroelectric fuel released sulfur dioxide that acidified downstream delta soils.",
        "Turbines chemically converted dissolved nitrates into heavy metals that eroded coastal beaches.",
        "Reservoirs flood upstream habitats, trap nutrient-rich silt, warm stagnant water (lowering DO), and block migratory fish like salmon.",
        "Increased tidal currents upstream pushed marine saltwater across the top of the hydroelectric dam."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。大坝蓄水后库区水流骤缓，河流原本携带的肥沃泥沙与养分大量沉降在坝前水库内（siltation），导致下游泛滥平原失去周期性天然淤泥肥力补给，而入海三角洲失去泥沙补充后在海浪冲刷下加速侵蚀退缩（ENG-3.M.1）。排错：A 水电不燃烧燃料、不排 SO₂；B 水轮机仅进行物理机械做功，不发生化学转化；D 内陆河水坝不受海潮倒灌翻坝影响。"
    },
    {
      "term": "Tidal Energy Mechanism and Site Constraints",
      "translation": "潮汐能发电原理、可预测性优势与选址限制",
      "skill": "1.C",
      "rule": "潮汐能由日月引力驱动涨落潮推动水下涡轮，高度可预测、零排放，但受限大潮差海岸且扰动河口生境。",
      "stem": "Coastal engineers are evaluating a tidal turbine array in a narrow bay that experiences a 10-meter difference between high and low tides twice daily. Which statement accurately describes an advantage and a limitation of tidal energy?",
      "clue": "10-meter difference between high and low tides twice daily",
      "coach": "回想 ENG-3.L.2 与潮汐能特征：与其他可再生能源相比，天文潮汐在时间规律上有什么独特优势？但在地理选址和海洋生态上有何局限？",
      "options": [
        "Tidal energy requires burning marine biomass to boil seawater into steam, making it a major source of coastal CO₂ emissions.",
        "Tidal energy generates clean electricity on a highly predictable schedule driven by lunar and solar gravity, but is restricted to coastal sites with large tidal ranges and can disrupt estuarine habitats.",
        "Tidal energy can be installed economically along any inland river or mountain lake regardless of distance from the ocean.",
        "Tidal energy permanently stops Earth's ocean currents and eliminates all salinity gradients in open ocean basins."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。根据 ENG-3.L.2，潮汐能利用月球和太阳引力引发的规律涨落潮水流直接推动水下涡轮发电，运行零空气污染且出力高度可预测；但其选址严格受限于潮差足够大的沿海海湾或河口，设备抗海水腐蚀成本高，且可能扰动河口湿地、底栖生物及鱼类迁徙。排错：A 潮汐能直接用流动海水动能推动涡轮，不燃烧生物质；C 仅限沿海地区，内陆湖河无可用大潮差；D 夸大其词，局部潮汐电站不可能令全球洋流停转。"
    }
  ],
  "environmental-science:6.10": [
    {
      "term": "Geothermal Generation Mechanism & Geographic Limits",
      "translation": "地热发电机制、基荷优势与板块地理限制",
      "skill": "1.B",
      "rule": "地热发电 = 地球内部热烧水产汽推涡轮；优势 = 24/7 基荷；局限 = 依赖板块边界、钻探昂贵。",
      "stem": "Iceland generates roughly 25% of its electricity and heats nearly 90% of its homes using geothermal energy, whereas flat interior continental regions such as Kansas generate virtually none from geothermal power plants. Which statement best explains both how geothermal plants work and why their distribution is so geographically uneven?",
      "clue": "Iceland generates roughly 25% of its electricity and heats nearly 90% of its homes using geothermal energy, whereas flat interior continental regions",
      "coach": "对照 ENG-3.N.1（地热如何发电）与 ENG-3.O.1（为何许多地区难以获取且成本过高），结合冰岛所处的板块地质背景判断。",
      "options": [
        "Geothermal plants burn subterranean coal seams to heat water, and interior continents lack underground aquifers.",
        "Geothermal plants use silicon panels buried underground to capture sunlight, which penetrates deeper in high-latitude volcanic soils.",
        "Geothermal plants use heat from Earth's interior to produce steam that turns turbines and generators, which is economically accessible mainly near tectonic plate boundaries or hotspots rather than thick, stable continental interiors.",
        "Geothermal plants rely on ocean tides pushing water through coastal bedrock, preventing any landlocked region from accessing Earth's internal heat."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。依据 ENG-3.N.1 与 ENG-3.O.1，地热电站利用地球内部热能将地下水加热为高压蒸汽，驱动涡轮与发电机提供稳定的可再生电力；冰岛位于大西洋中脊离散板块边界与热点之上，浅层岩浆热源易获取，而在堪萨斯等厚重稳定大陆内部，要钻探至足够高温的深层岩体成本极其高昂（prohibitively expensive）。排错：A 地热不烧煤；B 地下没有阳光，硅板是地面光伏原理；D 混淆了地热能与潮汐能。"
    },
    {
      "term": "Geothermal Pollutant Hazard (H₂S) and Mitigation",
      "translation": "地热发电硫化氢（H₂S）气体释放与闭式回注减缓",
      "skill": "7.A",
      "rule": "地热特征气体污染 = 硫化氢（H₂S）；工程对策 = 闭式双循环 + 冷却水回注。",
      "stem": "Residents living downwind of an older open-loop geothermal power plant near a volcanic valley report a persistent rotten-egg odor and eye irritation. Which gas is most likely responsible for this environmental impact, and what engineering practice best mitigates both gas release and reservoir depletion?",
      "clue": "report a persistent rotten-egg odor and eye irritation",
      "coach": "看到地热电站 + 臭鸡蛋气味（rotten-egg odor），立刻锁定 ENG-3.O.1 点名的化学气体，并思考如何把冷却后的地热流体封回地下。",
      "options": [
        "Chlorofluorocarbons (CFCs); mitigated by venting steam directly through taller smokestacks",
        "Hydrogen sulfide (H₂S); mitigated by using closed-loop binary systems that reinject cooled geothermal fluid back underground",
        "Carbon monoxide (CO); mitigated by burning natural gas inside the injection well",
        "Radon-222 from uranium fission rods; mitigated by storing spent steam in dry concrete casks"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。APES CED（ENG-3.O.1）明确指出，开发地热能可能释放具有臭鸡蛋味的有毒气体硫化氢（H₂S，在大气中还可氧化生成酸雨前体 SO₂）。采用闭式双循环（closed-loop binary）换热系统并将冷却后的地热水回注地下，既能阻断 H₂S 排入大气，又能维持地下热储压力防止局部干涸。排错：A CFCs 是人工合成制冷剂；C CO 来自不完全燃烧，且向井下烧气无意义；D 混淆了核电乏燃料处置。"
    },
    {
      "term": "Deep Geothermal Plants vs. Ground-Source Heat Pumps",
      "translation": "深层地热电站与浅层地源热泵应用条件对比",
      "skill": "1.C",
      "rule": "深层地热发电 = 需高温蒸汽（板块边界）；浅层地源热泵 = 利用 12°C 恒温土层（随处可用，仅供暖制冷）。",
      "stem": "A school district in Ohio—located over 2,000 km from any active tectonic plate boundary—wants to cut winter heating and summer cooling bills using geothermal technology. Based on the comparison table below, which option is feasible and accurate?",
      "clue": "located over 2,000 km from any active tectonic plate boundary",
      "table": {
        "columns": [
          "Technology",
          "Typical Depth",
          "Operating Temperature",
          "Primary Output",
          "Geographic Requirement"
        ],
        "rows": [
          [
            "Dry-Steam / Flash Geothermal Plant",
            "1,500–3,000 m",
            "180–300°C",
            "Grid electricity",
            "Tectonic boundaries / hotspots"
          ],
          [
            "Ground-Source Heat Pump (GSHP)",
            "3–100 m",
            "10–15°C (constant)",
            "Space heating & cooling",
            "Nearly any location"
          ]
        ]
      },
      "coach": "核对俄亥俄州的地质条件（远离板块边界）以及学区的需求（冬暖夏凉而非建大型发电厂），结合表格最后一列选出可行方案。",
      "options": [
        "A dry-steam geothermal power plant is the cheapest option because Ohio sits directly above a divergent oceanic ridge.",
        "Neither technology can operate in Ohio because soil temperature drops below −40°C everywhere outside volcanic zones.",
        "A ground-source heat pump will boil shallow groundwater into 250°C steam to power the school's electrical grid.",
        "Depleting local groundwater steam if withdrawal exceeds recharge, high upfront drilling cost, and potential release of underground H₂S gas."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。地源热泵（GSHP）只需在地下数米至百米铺设换热管，利用浅层土壤常年恒定在 10–15°C 的特性实现冬季从土壤吸热供暖、夏季向土壤排热制冷，无需火山岩浆热源，因此在远离板块边界的俄亥俄州完全可行。排错：A 俄亥俄州位于稳定大陆内部而非洋中脊；B 浅层地下土壤受地表严寒影响极小，维持约 10–15°C 恒温；C 地源热泵不把水烧沸发电，仅搬运低品位热能。"
    }
  ],
  "environmental-science:6.11": [
    {
      "term": "Hydrogen Fuel Cell Electrochemical Reaction & Emissions",
      "translation": "氢燃料电池发电原理与终端零污染产物",
      "skill": "1.C",
      "rule": "氢燃料电池输入 H₂ 与空气中 O₂，电化学直转电能，唯一排放物为水（H₂O）。",
      "stem": "A city transit authority replaces aging diesel buses with hydrogen fuel cell buses to improve downtown air quality. Which statement accurately describes the inputs, energy conversion process, and direct tailpipe emission of a hydrogen fuel cell?",
      "clue": "direct tailpipe emission of a hydrogen fuel cell",
      "coach": "对照 ENG-3.P.1 原文：燃料电池把哪两种气体结合？是否需要燃烧？最终排气管排出的唯一物质是什么？",
      "options": [
        "It electrochemically combines hydrogen gas (H₂) and oxygen (O₂) from the air to generate electricity directly, releasing water (H₂O) as its only tailpipe emission.",
        "It burns liquid hydrogen with carbon dioxide inside an internal combustion engine, releasing methane and sulfur dioxide.",
        "It splits water molecules inside the bus tailpipe using nuclear fission to produce oxygen and carbon monoxide.",
        "It pumps underground hydrogen ore directly from coal mines and emits only nitrogen oxides during operation."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 ENG-3.P.1，氢燃料电池将储存的氢气（H₂）与空气中的氧气（O₂）通过电化学反应结合，直接输出电能驱动电机，唯一排放物为纯净水（H₂O），因此能显著改善市中心地面 NOₓ、PM₂.₅ 与 CO 等尾气空气污染。排错：B 燃料电池并非内燃燃烧且不排放 CH₄ 或 SO₂；C 巴士内不可能进行核裂变；D 自然界无可供开采的地下氢矿且燃料电池不产生 NOₓ。"
    },
    {
      "term": "Upstream Hydrogen Production & Lifecycle CO₂ Trade-Off",
      "translation": "制氢能耗瓶颈与灰氢/绿氢碳足迹辨析",
      "skill": "7.A",
      "rule": "终端只排 H₂O ≠ 全程零碳；若制氢依赖天然气重整或煤电电解，上游仍排大量 CO₂。",
      "stem": "An environmental audit finds that a new fleet of hydrogen fuel cell delivery trucks still generates substantial net carbon dioxide emissions over its full lifecycle, even though the trucks emit only water vapor while driving. Which factor best accounts for this finding?",
      "clue": "still generates substantial net carbon dioxide emissions over its full lifecycle, even though the trucks emit only water vapor",
      "coach": "回忆 ENG-3.Q.1：氢气在自然界中无法直接挖出，需要消耗能量制造。目前商业氢气最便宜、最常见的制取来源是什么？",
      "options": [
        "Water vapor emitted by fuel cells rapidly reacts with atmospheric nitrogen to form solid carbon dioxide.",
        "Platinum catalysts inside the fuel cell continuously burn carbon atoms stored in the truck's battery.",
        "Driving fuel cell trucks accelerates soil photosynthesis along highways, releasing fossil CO₂.",
        "Water vapor is the only tailpipe emission, but H₂ requires energy to produce (often from CH₄) and lacks widespread distribution infrastructure."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。依据 ENG-3.Q.1，氢燃料电池仅在“氢气由可再生能源电解水制取（绿氢）”时才不产生 CO₂；因为自然界不存在现成的游离氢气，商业上大规模制氢仍高度依赖天然气蒸汽重整（CH₄ + 2 H₂O → CO₂ + 4 H₂）或化石能源电网电解，导致上游排放大量 CO₂。排错：A、B、C 均违背质量守恒与基本化学原理（水中不含碳，不可能与氮反应生成 CO₂）。"
    },
    {
      "term": "Multi-Step Electrolyzer & Fuel Cell Efficiency Calculation",
      "translation": "电解制氢与燃料电池串联往返能效计算",
      "skill": "6.C",
      "rule": "串联能量转换总效率 = 各环节效率相乘（η总 = η₁ × η₂）。",
      "stem": "A renewable energy facility uses 100 kWh of electricity from wind turbines to split water in an electrolyzer operating at 70% efficiency. The resulting hydrogen gas is then used in a vehicle's fuel cell operating at 50% efficiency to generate electricity for the motor. How much usable electrical energy reaches the motor, and what is the overall round-trip efficiency?",
      "clue": "100 kWh of electricity from wind turbines to split water in an electrolyzer operating at 70% efficiency",
      "coach": "第一步先算 100 kWh 经过 70% 效率电解后转化为多少 kWh 的氢气化学能；第二步再把该结果乘以燃料电池 50% 的效率。切忌求平均数！",
      "options": [
        "20 kWh usable energy; 20% overall efficiency",
        "35 kWh usable energy; 35% overall efficiency",
        "60 kWh usable energy; 60% overall efficiency",
        "120 kWh usable energy; 120% overall efficiency"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。按热力学串联效率逐步计算：① 电解制氢阶段：100 kWh × 0.70 = 70 kWh 储存在 H₂ 化学键中（损失 30 kWh 废热）；② 燃料电池发电阶段：70 kWh × 0.50 = 35 kWh 电能输送至电机（再损失 35 kWh 废热）；③ 全链路往返效率 = 0.70 × 0.50 = 0.35 = 35%（相比之下，直接为纯电动车锂电池充电的往返效率可达 ~80%）。排错：A 错把两效率相减（70% − 50% = 20%）；C 错取算术平均值（(70% + 50%)/2 = 60%）；D 错相加且违背热力学定律（效率不可能 > 100%）。"
    }
  ],
  "environmental-science:6.12": [
    {
      "term": "Mitigating Bird and Bat Mortality at Wind Farms",
      "translation": "风电场减少鸟类与蝙蝠撞击死亡的科学缓解策略",
      "skill": "7.B",
      "rule": "减缓风电伤鸟/蝙蝠核心对策：避让迁徙廊道、低风迁徙夜停机（curtailment）、涂黑单叶片增可见度。",
      "stem": "Environmental impact studies for a proposed 40-turbine onshore wind farm identify a high risk of collisions for migrating songbirds and foraging bats. Which mitigation strategy would be most effective at reducing wildlife mortality while retaining clean wind power generation?",
      "clue": "high risk of collisions for migrating songbirds and foraging bats",
      "coach": "紧扣 Skill 7.B 与 ENG-3.S.1：筛选既基于生态科学证据、又能真正降低鸟类与蝙蝠碰撞概率的具体工程与运维方案。",
      "options": [
        "Replace all wind turbines with a coal-fired power plant because coal mining and combustion cause zero wildlife harm.",
        "Install bright floodlights on every turbine blade at night to attract insects and guide migrating birds toward the spinning rotors.",
        "Double the rotational speed of the turbine blades during low-wind summer evenings so bats cannot enter the swept area.",
        "Relocate turbines away from primary migratory flyways, paint one blade black to improve visibility, and halt blade rotation during low-wind nights of peak migration."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。针对风力涡轮机造成鸟类与蝙蝠死亡的环境问题（ENG-3.S.1），经野外实证最有效的减缓措施包括：避开主要迁徙廊道（migratory flyways）与湿地选址、将单支叶片涂黑以增强猛禽和鸟类的视觉辨识度（研究显示可降死亡率约 70%），以及在蝙蝠高活跃度的低风速夜晚实行停机管控（curtailment，几乎不损失发电量却可大幅减少蝙蝠伤亡）。排错：A 燃煤发电导致严重气候变暖、酸雨与栖息地破坏，生态危害远大于风电；B 夜间强光反而吸引昆虫与夜迁鸟类撞向叶片；C 低风速加速旋转（且不可行）会加剧撞击与气压创伤。"
    },
    {
      "term": "Wind Farm Siting Analysis & Cubic Wind Speed Law",
      "translation": "基于多因子数据表与风速三次方定律优化风场选址",
      "skill": "1.C",
      "rule": "风功率 P ∝ v³（风速越高出力立方增长）；综合权衡风速、生态敏感区、输电距离与农牧复合利用。",
      "stem": "Energy planners are selecting one of four candidate locations for a new utility-scale wind farm using the survey data below. Given that available wind power scales with the cube of wind speed (P ∝ v³), which site offers the best balance of high power output and minimal ecological disruption?",
      "clue": "available wind power scales with the cube of wind speed (P ∝ v³)",
      "table": {
        "columns": [
          "Site",
          "Mean Wind Speed (m/s)",
          "Migratory Flyway Overlap",
          "Land Use Compatibility",
          "Distance to Grid (km)"
        ],
        "rows": [
          [
            "Site A (Open Cropland Ridge)",
            "9.0",
            "Low",
            "Compatible with farming/grazing",
            "8"
          ],
          [
            "Site B (Coastal Wetland Estuary)",
            "9.2",
            "Critical (major bird flyway)",
            "Protected wetland",
            "15"
          ],
          [
            "Site C (Sheltered Forest Valley)",
            "4.5",
            "Moderate",
            "Requires forest clear-cutting",
            "5"
          ],
          [
            "Site D (Deep Offshore Trench)",
            "10.0",
            "Low",
            "Open ocean (extreme mooring cost)",
            "140"
          ]
        ]
      },
      "coach": "逐项权衡：先用 v³ 淘汰风速仅一半（4.5 m/s，功率仅为 9.0 m/s 的 1/8！）的场地，再排掉生态红线（关键候鸟迁徙湿地）与超远输电/极高造价场地。",
      "options": [
        "Site A, because its high wind speed yields eight times the power density of Site C while avoiding critical migratory wetlands, supporting dual agricultural land use, and minimizing transmission distance.",
        "Site B, because building concrete pads inside a critical coastal bird estuary maximizes wildlife conservation.",
        "Site C, because a 4.5 m/s wind speed generates half as much wind power as a 9.0 m/s wind speed and clearing forests increases carbon storage.",
        "Site D, because a 140 km underwater transmission line eliminates all energy losses and construction expenses."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。按风功率立方定律 P ∝ v³，Site A（9.0 m/s）的风能功率密度是 Site C（4.5 m/s）的 (9.0/4.5)³ = 2³ = 8 倍；同时 Site A 避开了关键候鸟迁徙通道、支持“风机+农牧”土地复合利用（dual land use）且距离电网仅 8 km，经济与生态综合最优。排错：B 位于关键候鸟湿地，将引发严重鸟类撞击与湿地破坏；C 错把功率当成线性关系（实际是 1/8 而非 1/2）且砍伐森林减少碳汇；D 140 km 深海海缆建设成本极高且输电损耗显著。"
    },
    {
      "term": "Annual Wind Farm Generation & Households Powered",
      "translation": "风电场全年发电量与居民供电户数定量计算",
      "skill": "6.C",
      "rule": "年发电量 = 台数 × 单台 kW × 容量因子 × 8,760 h；户数 = 年发电量 ÷ 户均年耗电量。",
      "stem": "A wind farm consists of 20 wind turbines, each with a rated capacity of 2.5 MW. If the wind farm operates at an average annual capacity factor of 40% over one year (8,760 hours), how many average households consuming 10,000 kWh per year can this wind farm supply?",
      "clue": "20 wind turbines, each with a rated capacity of 2.5 MW. If the wind farm operates at an average annual capacity factor of 40%",
      "coach": "分四步列因次式：① 总装机功率 = 20 × 2.5 MW，再 ×1,000 转为 kW；② 乘以容量因子 0.40 得到平均实际功率；③ 乘以 8,760 h/yr 得年发电量（kWh）；④ 除以 10,000 kWh/household。",
      "options": [
        "1,752 households",
        "7,008 households",
        "17,520 households",
        "43,800 households"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。完整因次计算：① 总装机容量 = 20 × 2.5 MW = 50 MW = 50,000 kW；② 平均实际输出功率 = 50,000 kW × 0.40 = 20,000 kW；③ 年总发电量 = 20,000 kW × 8,760 h/yr = 175,200,000 kWh（1.752 × 10⁸ kWh）；④ 可供电户数 = 175,200,000 kWh ÷ 10,000 kWh/household = 17,520 households。排错：A 数量级少乘了 10；B 错算为 10 台或乘错系数；D 遗漏了 40% 容量因子（50,000 × 8,760 ÷ 10,000 = 43,800）。"
    }
  ],
  "environmental-science:6.13": [
    {
      "term": "Vehicle Fuel Economy Upgrade & CO₂ Reduction Math",
      "translation": "车辆燃油经济性升级（MPG）节油量与 CO₂ 减排计算",
      "skill": "6.C",
      "rule": "先算新旧年耗油量（Miles ÷ MPG），相减得节油加仑数，再乘单加仑 CO₂ 排放量。",
      "stem": "A commuter drives 15,000 miles per year. She replaces a gasoline SUV averaging 20 miles per gallon (mpg) with a hybrid vehicle averaging 50 mpg. If burning 1 gallon of gasoline emits 9.0 kg of CO₂, how many gallons of gasoline and kilograms of CO₂ does she save each year, and what is her percent reduction in annual fuel consumption?",
      "clue": "replaces a gasoline SUV averaging 20 miles per gallon (mpg) with a hybrid vehicle averaging 50 mpg",
      "coach": "按三步演算：① 旧车年耗油 = 15,000 ÷ 20，新车年耗油 = 15,000 ÷ 50；② 相减得年省油量，再乘 9.0 kg CO₂/gal；③ 燃料降幅百分比 = 省油量 ÷ 旧车年耗油 × 100%。",
      "options": [
        "300 gallons saved; 2,700 kg CO₂ saved; 40% reduction",
        "450 gallons saved; 4,050 kg CO₂ saved; 150% reduction",
        "450 gallons saved; 4,050 kg CO₂ saved; 60% reduction",
        "500 gallons saved; 4,500 kg CO₂ saved; 60% reduction"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。完整计算步骤：① 旧车年耗油 = 15,000 miles ÷ 20 mpg = 750 gal/yr；② 新车年耗油 = 15,000 miles ÷ 50 mpg = 300 gal/yr；③ 年省油量 = 750 − 300 = 450 gal/yr；④ 年减排 CO₂ = 450 gal × 9.0 kg CO₂/gal = 4,050 kg CO₂/yr；⑤ 年油耗降幅百分比 = (450 ÷ 750) × 100% = 60%。排错：A 把新车消耗的 300 gal 误当成节省量；B 错把 MPG 涨幅 (50−20)/20 = 150% 当成油耗降幅（油耗不可能减少超过 100%！）；D 错用 15,000 ÷ (50 − 20) = 500 gal。"
    },
    {
      "term": "Household LED Lighting Upgrade Savings & Payback",
      "translation": "家庭白炽灯换装 LED 的节电量、省电费与回收期计算",
      "skill": "6.C",
      "rule": "总功率差（W）÷ 1,000 → kW；× 年用时 = 年省 kWh；回收期 = 购买总价 ÷ 年省电费。",
      "stem": "A household replaces 10 incandescent light bulbs with 10 LED bulbs using the specifications in the table below. Each bulb operates for 2,000 hours per year, and electricity costs $0.15 per kWh. How much electricity and money does the household save per year, and what is the simple payback period for purchasing the 10 LED bulbs?",
      "clue": "replaces 10 incandescent light bulbs with 10 LED bulbs",
      "table": {
        "columns": [
          "Bulb Type",
          "Power per Bulb (W)",
          "Quantity Replaced",
          "Upfront Cost per Bulb ($)"
        ],
        "rows": [
          [
            "Incandescent (Old)",
            "60 W",
            "10",
            "Already installed"
          ],
          [
            "LED (New)",
            "10 W",
            "10",
            "$3.00"
          ]
        ]
      },
      "coach": "千万别忘瓦特换千瓦（÷1,000）！① 10 盏灯共省多少 W → 换算为 kW；② 乘 2,000 h 得年省 kWh；③ 乘 $0.15/kWh 得年省美元；④ 总购置费 $30 ÷ 年省美元得回收期。",
      "options": [
        "100 kWh/yr; $15/yr saved; payback = 2.0 years",
        "1,000 kWh/yr; $150/yr saved; payback = 0.2 years",
        "1,200 kWh/yr; $180/yr saved; payback = 0.17 years",
        "1,000,000 kWh/yr; $150,000/yr saved; payback = 0.0002 years"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。完整计算步骤：① 10 盏灯总功率节省 = 10 × (60 W − 10 W) = 500 W = 0.50 kW；② 年节电量 = 0.50 kW × 2,000 h/yr = 1,000 kWh/yr；③ 年省电费 = 1,000 kWh/yr × $0.15/kWh = $150/yr；④ 10 盏 LED 总购置费 = 10 × $3.00 = $30.00，投资回收期 = $30.00 ÷ $150/yr = 0.20 years（仅约 2.4 个月！）。排错：A 漏乘 10 盏灯泡（仅算了 1 盏）；C 仅用旧灯泡 60 W 而未减去新 LED 消耗的 10 W；D 忘记把 W 除以 1,000 转为 kW。"
    },
    {
      "term": "Conservation Landscaping & Green Building Energy Savings",
      "translation": "保护性园林绿化与宏观节能策略机制判断",
      "skill": "7.B",
      "rule": "北半球南/西侧种落叶乔木：夏季叶茂遮阳降空调耗电，冬季落叶透光助被动采暖。",
      "stem": "A city sustainability program offers rebates to Northern Hemisphere homeowners for conservation landscaping and to developers for green building design. Which action most effectively reduces residential heating and cooling energy use across both summer and winter seasons?",
      "clue": "reduces residential heating and cooling energy use across both summer and winter seasons",
      "coach": "抓住跨两季（both summer and winter）的关键约束！思考哪种树种与方位能在夏天挡烈日降温、冬天又不妨碍阳光进屋取暖。",
      "options": [
        "Planting dense evergreen trees directly against south-facing windows to block all sunlight during winter months.",
        "Replacing all native vegetation around the home with dark asphalt pavement to increase urban heat absorption in July.",
        "Installing single-pane uninsulated glass walls on every side of the home to maximize air exchange with outdoor extremes.",
        "Planting deciduous shade trees on the south and west sides of the house so summer leaves reduce air-conditioning demand while bare winter branches allow passive solar warming."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。根据 ENG-3.T.1，保护性节能园林（conservation landscaping）在北半球房屋南侧与西侧种植落叶乔木（deciduous trees）：夏季枝叶繁茂遮挡高角度阳光并借蒸腾降温，大幅压低空调制冷耗电；冬季落叶后低角度阳光穿过树枝照进南窗，实现免费被动太阳能供暖。排错：A 常绿树在冬季仍遮挡宝贵的南向阳光，反而增加供暖能耗（常绿树适合种在北侧挡冬季寒风）；B 深色沥青加剧夏季热岛效应，增加空调负荷；C 单层无保温玻璃大幅加剧冬冷夏热的热传导流失。"
    }
  ],
  "environmental-science:7.1": [
    {
      "term": "Coal Combustion Emissions & Primary vs. Secondary Pollutants",
      "translation": "燃煤排放清单与一次/二次污染物甄别",
      "skill": "1.A",
      "rule": "煤燃烧直接放出 CO₂、SO₂、汞等重金属与 PM，而 HNO₃、H₂SO₄ 与 O₃ 均为二次生成。",
      "stem": "A utility company operates an older coal-fired power plant without modern pollution controls. Which of the following correctly pairs primary air pollutants emitted directly from the plant's smokestack with a secondary pollutant formed subsequently in the atmosphere?",
      "clue": "correctly pairs primary air pollutants emitted directly from the plant's smokestack with a secondary pollutant formed subsequently",
      "coach": "按“烟囱直接排放（Primary）→ 大气化学转化（Secondary）”两步核对：先确认哪些污染物直接源于燃煤，再检查配对的二次污染物是否由一次前体在空气中反应生成。",
      "options": [
        "Primary: tropospheric ozone (O₃) and nitric acid (HNO₃); Secondary: sulfur dioxide (SO₂)",
        "Primary: sulfur dioxide (SO₂), particulate matter, and mercury; Secondary: sulfuric acid (H₂SO₄)",
        "Primary: sulfuric acid (H₂SO₄) and lead; Secondary: carbon dioxide (CO₂)",
        "Primary: peroxyacyl nitrates (PANs) and CO₂; Secondary: carbon monoxide (CO)"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。依据 APES CED STB-2.A.1 与 STB-2.A.5，燃煤电厂直接排放的一次污染物包括 CO₂、SO₂、颗粒物（PM）、NOₓ 以及汞（Hg）等有毒重金属；SO₂ 进入大气后与氧气和水汽反应生成硫酸（H₂SO₄），属于典型二次污染物。排错：A 把二次污染物 O₃ 与 HNO₃ 错归为一次污染物，又把一次污染物 SO₂ 错归为二次；C 颠倒了 H₂SO₄（二次）与 CO₂（一次）；D 把二次污染物 PANs 错归为一次，且 CO 是不完全燃烧直接产生的一次污染物。"
    },
    {
      "term": "Clean Air Act Lead Phase-Out Percent Reduction",
      "translation": "清洁空气法淘汰含铅汽油的减排百分比计算",
      "skill": "6.B",
      "rule": "算降幅用（初值 − 终值）÷ 初值 × 100%，牢记 CAA 控铅是 EPA 最显著的治污成就。",
      "stem": "Following the implementation of the Clean Air Act and EPA regulations phasing out leaded gasoline, the average ambient atmospheric lead (Pb) concentration in a U.S. metropolitan area fell from 1.25 μg/m³ in 1980 to 0.05 μg/m³ in 2020. What was the percent decrease in atmospheric lead concentration over this 40-year period?",
      "clue": "fell from 1.25 μg/m³ in 1980 to 0.05 μg/m³ in 2020",
      "coach": "提取初值 1.25 μg/m³ 与终值 0.05 μg/m³，套用百分比变化公式并注意分母必须是 1980 年的初始浓度。",
      "options": [
        "80%",
        "92%",
        "96%",
        "99.6%"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。依据百分比降幅公式：% Decrease = [(1.25 − 0.05) / 1.25] × 100% = (1.20 / 1.25) × 100% = 0.96 × 100% = 96%。这一剧烈下降正对应 APES CED STB-2.A.4 中《清洁空气法》授权 EPA 监管燃料含铅量所取得的标志性成效。排错：A（80%）与 B（92%）属于减法或除法算错；D（99.6%）误将 0.05 当成 0.005 计算。"
    },
    {
      "term": "Experimental Modification in Diesel Air-Quality Monitoring",
      "translation": "柴油污染监测实验方案改动的因果推断（Skill 4.E）",
      "skill": "4.E",
      "rule": "将采样器由下风向移至上风向，盛行风会把柴油尾气吹离传感器，使 SO₂ 与 NOₓ 测值骤降。",
      "stem": "Environmental science students investigate air pollution from heavy-duty diesel freight trucks by placing sulfur dioxide (SO₂) and nitrogen oxide (NOₓ) monitors 25 meters downwind of a busy highway during steady afternoon winds. Which modification to the experimental procedure would most likely result in substantially lower measured SO₂ and NOₓ concentrations despite identical highway traffic volume?",
      "clue": "substantially lower measured SO₂ and NOₓ concentrations despite identical highway traffic volume",
      "coach": "牢记题干限定“车流量保持不变（identical highway traffic volume）”，思考哪项实验操作改动会阻断柴油尾气随气流到达监测器或直接削减柴油含硫与燃烧排放。",
      "options": [
        "Relocating the air monitors from 25 meters downwind to 25 meters upwind of the highway",
        "Moving the air monitors closer to the highway shoulder from 25 meters downwind to 5 meters downwind",
        "Replacing the air monitors during rush hour when truck idling and exhaust density peak",
        "Increasing the sampling duration from 2 hours to 8 hours during the same steady downwind conditions"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。重型柴油卡车排放大量 SO₂ 与 NOₓ（CED STB-2.A.2、STB-2.A.3），在稳定风向下，污染物随气流向下风向扩散。将监测器从高速公路下风向 25 米移至上风向 25 米，盛行风会把尾气吹离监测器，使其主要采集未受该高速直接污染的背景空气，从而在同等车流量下显著降低测得的 SO₂ 与 NOₓ 浓度（Skill 4.E）。排错：B 移至下风向 5 米处距离尾气源更近、稀释更少，测得浓度会大幅升高；C 在高峰怠速时段采样同样会使浓度升高；D 延长同等稳态条件下的采样时长仅增加采样总量，不会显著降低平均浓度。"
    }
  ],
  "environmental-science:7.2": [
    {
      "term": "Diurnal Pattern of NO and Tropospheric Ozone",
      "translation": "光化学烟雾中 NO 与 O₃ 的 24 小时日变化读图",
      "skill": "5.B",
      "rule": "7 AM 峰值是早高峰一次排放的 NO，2 PM 峰值是午后强紫外线驱动的二次产物 O₃。",
      "stem": "The graph above shows typical 24-hour urban concentrations of nitric oxide (NO) and tropospheric ozone (O₃) on a warm, sunny summer day. Which of the following best explains why NO peaks around 7:00 AM while O₃ peaks around 2:00 PM?",
      "clue": "why NO peaks around 7:00 AM while O₃ peaks around 2:00 PM",
      "figure": "apes-fig-smog-diurnal",
      "coach": "结合曲线横轴时间与反应机制思考：清晨 7:00 对应哪种人类排放活动？为何 O₃ 滞后约 7 小时直到下午 2:00 才达峰？",
      "options": [
        "Motor vehicles directly emit O₃ only during afternoon temperatures, whereas power plants emit NO only before sunrise.",
        "Stratospheric ozone sinks rapidly to ground level at 2:00 PM due to afternoon thermal convection.",
        "NO breaks down into harmless N₂ gas by noon, allowing trees to release O₃ directly during afternoon photosynthesis.",
        "Morning commuter traffic releases primary NO early in the day, which then undergoes photochemical reactions with VOCs, oxygen, and peak afternoon UV sunlight to form secondary O₃."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。读图可见 NO 在早上 7:00 左右达到峰值，这是因为早高峰机动车通勤直接排放大量一次污染物 NO（与 VOCs）；随后 NO 转化为 NO₂，并在午后最强紫外线（UV）与高温条件下与氧气发生光化学反应，持续累积生成二次污染物对流层臭氧 O₃，因此 O₃ 在下午 2:00 左右达峰（CED STB-2.B.1、STB-2.B.3）。排错：A 错把 O₃ 当作机动车直接排放的一次污染物；B 混淆了对流层光化学生成与平流层臭氧下沉；C 错误地认为植物光合作用释放 O₃（光合作用释放的是 O₂，不是 O₃）。"
    },
    {
      "term": "Natural vs. Anthropogenic VOCs and Health Impacts",
      "translation": "天然与人为 VOCs 来源及光化学烟雾健康危害",
      "skill": "1.B",
      "rule": "树木会自然释放 VOCs，叠加城市机动车 NOₓ 与夏季高温阳光后放大臭氧与呼吸道危害。",
      "stem": "A rapidly growing city surrounded by dense oak and pine forests experiences severe summer smog alerts marked by elevated tropospheric ozone (O₃), high rates of asthma-related emergency room visits, and widespread eye irritation. Which statement best explains the role of the surrounding forests in this air-quality issue?",
      "clue": "surrounded by dense oak and pine forests experiences severe summer smog alerts",
      "coach": "回忆 CED STB-2.B.4 关于天然 VOCs 的考点：树木虽不排放 NOₓ，但会释放什么气体？该气体与城市机动车尾气相遇后如何影响光化学烟雾？",
      "options": [
        "Trees naturally emit volatile organic compounds (VOCs) that react with urban motor-vehicle NOₓ in sunlight and heat, intensifying secondary O₃ and PAN formation.",
        "Forest soils emit large quantities of sulfur dioxide (SO₂) that convert directly into tropospheric ozone during summer afternoons.",
        "Oak and pine trees release carbon monoxide (CO) through transpiration, which directly binds to ozone to cause eye irritation.",
        "Forests completely absorb all urban NOₓ emissions, so the smog alerts must result solely from stratospheric ozone leaking downward."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。依据 APES CED STB-2.B.4，树木（尤其是橡树、松树等释放异戊二烯与萜烯的树种）是挥发性有机物（VOCs）的重要自然来源。当这些生物源 VOCs 与城市大量机动车排放的 NOₓ 在夏季高温和强日照下混合时，会加速对流层臭氧（O₃）与 PANs 生成，引发哮喘发作与眼部刺激（STB-2.B.7）。排错：B 森林土壤并非 SO₂ 主要来源，且 SO₂ 并非光化学臭氧的直接前体；C 树木蒸腾作用释放水汽而非 CO；D 树木无法完全吸收城市 NOₓ，且平流层臭氧不会在夏季午后大规模漏入地面形成城市烟雾。"
    },
    {
      "term": "Targeted Strategies to Reduce Urban Photochemical Smog",
      "translation": "削减城市光化学烟雾的源头治理策略",
      "skill": "7.B",
      "rule": "治理光化学烟雾的治本之策是削减人为 NOₓ 与 VOCs 排放（而非砍树或加重煤电）。",
      "stem": "City planners in a warm, sunny metropolitan basin want to lower summer peak concentrations of tropospheric ozone (O₃) and photochemical smog. Which policy package would most effectively address the root chemical precursors of photochemical smog?",
      "clue": "most effectively address the root chemical precursors of photochemical smog",
      "coach": "先列出可控的两大光化学烟雾前体（NOₓ 与 VOCs），逐一检验四个方案能否实质性减少机动车或燃料环节的这两种前体排放。",
      "options": [
        "Clear-cutting all urban street trees and parks so that no biogenic VOCs can ever enter the city airshed",
        "Requiring all homeowners to switch from electric heating to residential coal furnaces during summer months",
        "Expanding electrified public transit, enforcing catalytic converter inspections, and requiring vapor recovery nozzles at gas stations",
        "Installing tall smokestacks on local diesel generators while encouraging solo automobile commuting during midday hours"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。光化学烟雾的人为可控前体是 NOₓ 与 VOCs（CED STB-2.B.6）。发展电动公共交通减少燃油车行驶里程、严格检测三元催化器直接大幅削减 NOₓ 与未燃烃类排放，而在加油站加装油气回收枪（vapor recovery nozzles）则直接捕获挥发的汽油 VOCs，从根源上降低午后臭氧峰值。排错：A 砍光城市树木会加剧城市热岛效应（高温反而加速光化学反应）且破坏碳汇与颗粒物滞留能力；B 夏季推广燃煤不仅毫无供暖需求，还会剧增 SO₂、NOₓ 与 PM；D 高烟囱仅异地扩散而不削减前体，且鼓励午间单人驾车会进一步推高 NOₓ 与 VOCs。"
    }
  ],
  "environmental-science:7.3": [
    {
      "term": "Atmospheric Cross-Section Model of Valley Thermal Inversion",
      "translation": "山谷逆温大气剖面模型与污染滞留机制",
      "skill": "2.C",
      "rule": "地表冷重空气压在暖轻盖层之下无法上升 + 群山挡风 = 近地烟雾颗粒物飙升。",
      "stem": "An atmospheric cross-section model of a coastal city ringed by mountains depicts a cool marine air layer at ground level (14°C) overlain by a warm air layer at 500 meters altitude (22°C), with cool air again above 1,200 meters (10°C). How does the condition represented in this visual model relate to the city's broader air-quality problems?",
      "clue": "cool marine air layer at ground level (14°C) overlain by a warm air layer at 500 meters altitude (22°C)",
      "coach": "对比 0 m（14°C）与 500 m（22°C）的气温梯度，先判断空气垂直对流是被加速还是被阻断，再结合四周群山地形分析烟雾和颗粒物的扩散去向。",
      "options": [
        "The warmer air at 500 meters sinks rapidly to ground level, blowing vehicle exhaust out over the open ocean.",
        "The warm air layer at 500 meters acts as a lid above the cooler, denser surface air, preventing vertical convection and trapping smog and particulates near the ground.",
        "The cool marine air at ground level chemically synthesizes sulfur dioxide and lead directly from ocean water vapor.",
        "Because air temperature is highest at 500 meters, ultraviolet sunlight cannot reach the city surface, completely halting photochemical smog formation."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。模型显示地表 14°C 的冷而密空气位于 500 米高空 22°C 的暖轻空气下方，属于典型的逆温层（thermal inversion，CED STB-2.C.1）。高空暖气层如同锅盖一样抑制地表冷空气向上对流，叠加环绕山脉阻挡水平扩散，将光化学烟雾和颗粒物困锁在近地面（STB-2.C.2），显著恶化城市空气质量与居民呼吸健康。排错：A 暖空气密度小于冷空气，不会下沉把尾气吹向海洋；C 冷空气与水汽不会化学合成 SO₂ 或铅；D 透明暖气层不会阻挡紫外线，晴朗逆温下光化学烟雾反而因前体滞留而更加猛烈。"
    },
    {
      "term": "Identifying a Thermal Inversion from Radiosonde Temperature Data",
      "translation": "由高空探空气温数据表判定逆温日与颗粒物峰值",
      "skill": "5.C",
      "rule": "逐日核对海拔升高时的温度走势：只有温度反常上升的那一天存在逆温并引发 PM₂.₅ 飙升。",
      "stem": "Meteorologists launched weather balloons at 7:00 AM on four consecutive winter mornings in a mountain valley city to record air temperature at four altitudes. Assuming daily emissions from vehicles and home heating remained constant across all four days, on which morning did a thermal inversion most likely trap the highest ground-level PM₂.₅ concentration?",
      "clue": "on which morning did a thermal inversion most likely trap the highest ground-level PM₂.₅ concentration",
      "table": {
        "columns": [
          "Altitude (m)",
          "Day 1 Temp (°C)",
          "Day 2 Temp (°C)",
          "Day 3 Temp (°C)",
          "Day 4 Temp (°C)"
        ],
        "rows": [
          [
            "0 (Valley Floor)",
            "8",
            "5",
            "10",
            "-2"
          ],
          [
            "300",
            "6",
            "3",
            "8",
            "2"
          ],
          [
            "600",
            "4",
            "1",
            "6",
            "7"
          ],
          [
            "1,000",
            "1",
            "-2",
            "3",
            "4"
          ]
        ]
      },
      "coach": "检查表格中每一天从 0 m 到 600 m 气温是“随高度递减（正常）”还是“随高度递增（逆温）”，从而找出最抑制垂直混合的日期。",
      "options": [
        "Day 1, because temperatures stayed above freezing at all four altitudes.",
        "Day 2, because the coldest air occurred at 1,000 meters altitude.",
        "Day 3, because the valley floor had the highest starting temperature of 10°C.",
        "Day 4, because temperature rose from −2 °C at the floor to 7 °C at 600 m, trapping cold surface air."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。读表对比四天气温垂直剖面：Day 1（8→6→4→1°C）、Day 2（5→3→1→-2°C）和 Day 3（10→8→6→3°C）均表现为气温随海拔升高而正常递减（ΔT/Δz < 0），利于垂直对流稀释污染物；唯有 Day 4 从谷底 0 m 的 -2°C 逆增至 300 m 的 2°C、600 m 的 7°C（ΔT/Δz > 0），形成强烈的暖空气逆温盖，牢牢困住冷重地表空气与采暖/交通排放的 PM₂.₅（CED STB-2.C.1–2.C.2）。排错：A、B、C 均对应正常气温递减剖面，垂直对流顺畅，不会发生逆温锁污。"
    },
    {
      "term": "Short-Term Air Quality Mitigation During Persistent Valley Inversions",
      "translation": "山谷持续逆温期间的城市应急减排管理",
      "skill": "7.B",
      "rule": "无法人工驱散气象逆温盖，最有效应急手段是立刻削减近地面颗粒物与尾气排放源。",
      "stem": "During January, a high-pressure system stalls over Salt Lake Valley for six days, establishing a persistent thermal inversion that pushes PM₂.₅ levels into the unhealthy range. Which municipal action would be most effective at immediately lowering residents' exposure to ground-level particulate pollution during the inversion event?",
      "clue": "immediately lowering residents' exposure to ground-level particulate pollution during the inversion event",
      "coach": "思考一个关键约束：市政部门无法在短期内改变高压逆温气象系统，因此应评估哪项措施能立竿见影地削减逆温盖下方的近地颗粒物排放量。",
      "options": [
        "Enacting temporary mandatory bans on residential wood-burning fireplaces and offering fare-free public transit to cut vehicle idling and exhaust",
        "Increasing municipal highway speed limits so cars exit the valley faster while burning additional gasoline",
        "Requiring factories to switch from natural gas to high-sulfur coal until the high-pressure system passes",
        "Closing all indoor air-filtration systems and opening building windows to equalize indoor and outdoor air pressure"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。持续逆温锁住山谷底部空气时，颗粒物浓度取决于逆温盖下方的本地排放速率。实施临时禁止居民壁炉燃木（削减直接烟尘与 PM₂.₅）并提供免费公共交通减少私家车怠速与尾气排放，能够最直接、迅速地降低近地面 PM₂.₅ 累积与居民健康暴露（CED STB-2.C.2、STB-2.G.1）。排错：B 提高车速与燃油消耗反而增加尾气与颗粒物排放；C 改烧高硫煤会剧增 SO₂ 与飞灰颗粒，制造类似 1952 伦敦烟雾的灾难；D 开窗会把室外重污染空气直接引入室内，大幅增加暴露风险。"
    }
  ],
  "environmental-science:7.4": [
    {
      "term": "Natural Sources of Atmospheric CO₂ and Particulate Matter",
      "translation": "大气 CO₂ 与颗粒物的自然排放源识别",
      "skill": "1.A",
      "rule": "火山喷发与自然野火可同时释放 CO₂ 与颗粒物；呼吸与分解是核心自然 CO₂ 源。",
      "stem": "Although human fossil fuel combustion drives modern climate change and urban haze, both atmospheric carbon dioxide (CO₂) and airborne particulate matter also originate from natural Earth processes. Which of the following correctly identifies natural sources of atmospheric CO₂ and natural sources of particulate matter?",
      "clue": "correctly identifies natural sources of atmospheric CO₂ and natural sources of particulate matter",
      "coach": "逐项排除含有人为活动（如煤电、柴油车、加油站、化工溶剂）的选项，并核对自然 CO₂ 源与自然颗粒物源是否各自匹配 CED STB-2.D.1 与 STB-2.D.2。",
      "options": [
        "Natural CO₂: coal combustion and cement manufacturing; Natural particulates: sea spray and windblown soil",
        "Natural CO₂: cellular respiration and photosynthesis; Natural particulates: catalytic converter exhaust and pollen",
        "Natural CO₂: volcanic eruptions and decomposition; Natural particulates: diesel exhaust and industrial fly ash",
        "Natural CO₂: cellular respiration, decomposition, and volcanic eruptions; Natural particulates: volcanic ash, wildfire smoke, windblown dust, and pollen"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。依据 APES CED STB-2.D.1，大气 CO₂ 的主要自然来源包括细胞呼吸、有机质分解和火山喷发；依据 STB-2.D.2，自然颗粒物来源涵盖火山灰、自然野火烟尘、风蚀扬尘、植物花粉、霉菌孢子与海浪飞沫等。排错：A 中的燃煤与水泥制造均为人为 CO₂ 源；B 中光合作用是 CO₂ 的吸收汇而非排放源，且三元催化器尾气属于人为源；C 中的柴油尾气与工业飞灰均为人为颗粒物源。"
    },
    {
      "term": "Calculating Additional Daily PM₂.₅ Exposure During a Wildfire",
      "translation": "自然野火期间日增细颗粒物（PM₂.₅）吸入量计算",
      "skill": "6.C",
      "rule": "先算浓度净增量（野火浓度 − 背景浓度），再乘以日呼吸空气体积，单位消去得 μg。",
      "stem": "During a lightning-ignited wildfire in a western forest, ambient outdoor PM₂.₅ concentration in a nearby town rises from a normal background level of 8 μg/m³ to 128 μg/m³. If an adult breathes 15 m³ of air per day, how much additional mass of PM₂.₅ (in micrograms, μg) does the adult inhale in one day compared to normal background conditions?",
      "clue": "how much additional mass of PM₂.₅ (in micrograms, μg) does the adult inhale in one day compared to normal background conditions",
      "coach": "审题紧盯关键词 additional（额外增加的吸入量）：务必先用野火浓度减去 8 μg/m³ 背景值，再乘以每日呼吸体积 15 m³。",
      "options": [
        "120 μg",
        "1,800 μg",
        "1,920 μg",
        "2,040 μg"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。先计算野火造成的 PM₂.₅ 浓度增量：ΔC = 128 μg/m³ − 8 μg/m³ = 120 μg/m³；再乘以成人每日吸入空气体积 15 m³：Additional PM₂.₅ = 120 μg/m³ × 15 m³ = 1,800 μg（也可分别算总吸入量 128 × 15 = 1,920 μg 与背景吸入量 8 × 15 = 120 μg，作差 1,920 − 120 = 1,800 μg）。排错：A（120 μg）仅是正常背景下的日吸入量（或漏乘 15 m³）；C（1,920 μg）是野火当天的总吸入量，未扣除背景值；D（2,040 μg）误将两浓度相加（128 + 8 = 136）再乘 15。"
    },
    {
      "term": "Gravimetric Size-Selective Sampling Method for Natural Particulates",
      "translation": "自然颗粒物分级重量法采样实验设计解析（Skill 4.C）",
      "skill": "4.C",
      "rule": "重量法测 PM 浓度必须控制“分级切割头 + 恒湿干燥预称重滤膜 + 精确记录抽气体积”。",
      "stem": "To quantify natural windblown PM₂.₅ versus PM₁₀ concentrations downwind of a dry desert lakebed, researchers run two side-by-side air samplers for 24 hours: one fitted with a 2.5 μm cyclone inlet and the other with a 10 μm inlet. Each sampler pulls a metered volume of air through a pre-weighed glass-fiber filter that is equilibrated at constant humidity before being weighed again after sampling. Which statement best describes the purpose of equilibrating and weighing the filters both before and after sampling?",
      "clue": "purpose of equilibrating and weighing the filters both before and after sampling",
      "coach": "围绕重量法（gravimetric method）的两个关键步骤思考：① 采样前后复称作差用来算什么？② 为什么称重前要恒湿平衡（equilibrated at constant humidity）？",
      "options": [
        "To convert solid desert dust particles chemically into atmospheric CO₂ gas for infrared analysis",
        "To separate volcanic sulfur dioxide gas from biogenic pollen based on their boiling points",
        "Respiration and wildfires cycle fast biospheric carbon without net long-term gain, whereas fossil fuels add ancient buried carbon to the atmosphere.",
        "To ensure that particles larger than 10 μm pass selectively through the 2.5 μm cyclone inlet"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。重量法测定颗粒物质量浓度（μg/m³）需将采样后滤膜质量减去空白预称重滤膜质量，再除以计量泵抽取的空气总体积；在恒定湿度下平衡滤膜可消除水汽吸湿带来的质量偏差，确保测得的是捕获颗粒物的真实干重（Skill 4.C）。排错：A 称重不会将粉尘转化为 CO₂；B 滤膜称重测的是固体/气溶胶颗粒质量，不能按沸点分离 SO₂ 气体；D 2.5 μm 旋风切割头的作用恰恰是拦截并剔除大于 2.5 μm 的粗颗粒，只允许 ≤ 2.5 μm 的细颗粒到达滤膜。"
    }
  ],
  "environmental-science:7.5": [
    {
      "term": "Origin, Pathway, Health Effect, and Mitigation of Radon-222",
      "translation": "氡-222 的地质起源、入室路径、致癌效应与治理方案",
      "skill": "1.B",
      "rule": "岩石铀衰变 → 经地下室/地基裂缝入室 → 美国第二大肺癌诱因 → 封缝 + 地下抽气通风。",
      "stem": "A home inspector detects elevated levels of a colorless, odorless radioactive gas (9.5 pCi/L, well above the EPA action level of 4.0 pCi/L) in the finished basement of a house built over granite bedrock. Which of the following accurately describes the source, primary health risk, and recommended mitigation for this indoor air pollutant?",
      "clue": "elevated levels of a colorless, odorless radioactive gas (9.5 pCi/L, well above the EPA action level of 4.0 pCi/L)",
      "coach": "提取三个关键词：无色无味放射性气体、地下室、花岗岩基岩。依次核对来源（铀衰变）、健康风险（第二大肺癌诱因）与标准工程治理措施。",
      "options": [
        "Radon-222 produced by the natural radioactive decay of uranium in rocks and soil; increases lung cancer risk; mitigated by sealing foundation cracks and installing basement ventilation",
        "Carbon monoxide produced by incomplete furnace combustion; causes asphyxiation; mitigated by removing pressed-wood cabinetry",
        "Asbestos released from decaying granite bedrock; causes neurological damage in children; mitigated by sanding basement walls",
        "Formaldehyde formed by radioactive decay of insulation; causes acute asthma; mitigated by tightening basement windows to block outdoor air"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。依据 APES CED STB-2.E.7 与 STB-2.F.1，氡-222（²²²Rn）是由岩石（如花岗岩）和土壤中的铀经自然放射性衰变产生的无色无味气体，通过地下室与地基裂缝渗入室内，是美国仅次于吸烟的第二大肺癌诱因；超出 4.0 pCi/L 行动限值后，标准治理方法是封堵地基裂缝并加装地下室/地基下减压通风系统。排错：B 一氧化碳不是放射性气体，且拆压木家具与 CO 无关；C 石棉是人造建材矿纤维而非放射性气体，干磨反而扩散粉尘；D 甲醛是人造板材 VOC 而非衰变产物，紧闭窗户只会令室内氡浓度更高。"
    },
    {
      "term": "Diagnosing Indoor Air Quality Patterns Across Four Buildings",
      "translation": "基于四栋建筑室内监测数据表诊断污染源（Skill 5.C）",
      "skill": "5.C",
      "rule": "逐行对照高值指标：高 CO + 高 PM₂.₅ = 室内明火燃烧；高甲醛 = 新装压木/地毯气密楼；高氡 = 地下室裂缝。",
      "stem": "Environmental health technicians measured four indoor air pollutants in four different buildings and compiled the average concentrations below. Based on the patterns in the data table, which conclusion is best supported?",
      "clue": "Based on the patterns in the data table, which conclusion is best supported",
      "table": {
        "columns": [
          "Building",
          "CO (ppm)",
          "PM₂.₅ (μg/m³)",
          "Formaldehyde (ppb)",
          "Radon-222 (pCi/L)"
        ],
        "rows": [
          [
            "Building A",
            "1.2",
            "10",
            "18",
            "11.4"
          ],
          [
            "Building B",
            "28.5",
            "240",
            "22",
            "0.8"
          ],
          [
            "Building C",
            "1.0",
            "12",
            "195",
            "0.9"
          ],
          [
            "Building D",
            "0.9",
            "9",
            "15",
            "0.7"
          ]
        ]
      },
      "coach": "观察每一栋建筑唯一飙升的异常数值：Building A 氡气高达 11.4 pCi/L，Building B 的 CO 与 PM₂.₅ 双高，Building C 甲醛高达 195 ppb，Building D 各项正常。据此检验四个结论。",
      "options": [
        "Building A is experiencing acute carbon monoxide asphyxiation caused by unvented wood cooking stoves.",
        "Building B's occupants face the greatest risk from formaldehyde off-gassing out of newly installed carpets and particleboard.",
        "Building C is likely a tightly sealed, newly renovated structure with pressed-wood furniture and carpeting emitting high levels of formaldehyde, contributing to Sick Building Syndrome.",
        "Building D requires immediate sub-slab radon mitigation because its radon concentration exceeds the 4.0 pCi/L EPA threshold."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。分析表格数据趋势（Skill 5.C）：Building C 的 CO（1.0 ppm）、PM₂.₅（12 μg/m³）与氡气（0.9 pCi/L）均处于低水平，唯有甲醛高达 195 ppb（远超其他建筑十倍左右），典型指向新装修且通风不足的气密建筑中，人造压木家具、护墙板与地毯释放的甲醛/VOCs（CED STB-2.E.5），易引发病态建筑综合征（SBS）。排错：A Building A 真正超标的是氡气（11.4 pCi/L），CO 极低；B Building B 异常的是 CO（28.5 ppm）与 PM₂.₅（240 μg/m³），典型源于室内无烟囱生物质或燃气不完全燃烧，而非甲醛；D Building D 氡气仅 0.7 pCi/L，远低于 4.0 pCi/L 限值。"
    },
    {
      "term": "Combustion Asphyxiants and Biomass Remediation in Developing Regions",
      "translation": "发展中国家室内生物质燃烧污染与减排对策",
      "skill": "7.B",
      "rule": "室内开放火塘烧木柴/粪饼释放窒息性 CO 与巨量 PM₂.₅，最实用对策是推广带烟囱的改良高效炉灶。",
      "stem": "In many rural households in developing nations, families cook and heat indoors using open fires fueled by wood, charcoal, or dried animal dung with minimal ventilation. Residents suffer high rates of chronic respiratory disease and carbon monoxide (CO) poisoning. Which intervention would most practically and sustainably reduce indoor exposure to both CO and particulate smoke?",
      "clue": "most practically and sustainably reduce indoor exposure to both CO and particulate smoke",
      "coach": "紧扣发展中国家农村的经济可行性与实际生活需求，筛选既能提高燃烧效率减少 CO/烟尘、又能将残留烟气排出室外的技术方案。",
      "options": [
        "Sealing all doors and windows tightly during cooking to prevent outdoor dust from entering the house",
        "Replacing wood with raw bituminous coal burned on the same unvented indoor hearth",
        "Installing lead-based wall coatings to absorb carbon monoxide before it enters the bloodstream",
        "Distributing fuel-efficient improved cookstoves fitted with chimneys or solar cookers to vent combustion gases outdoors and reduce incomplete combustion"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。室内明火燃烧生物质会因供氧不足和排烟不畅释放大量窒息性 CO（CED STB-2.E.1）与细颗粒烟雾（STB-2.E.6）。推广高效改良炉灶（提高燃烧充分度以减少 CO 与烟尘）并加装烟囱将废气排至室外，或在光照充足区结合太阳能灶，是最具现实可行性与可持续性的减排干预。排错：A 紧闭门窗会把 CO 与浓烟彻底封死在室内，大幅提高致命窒息风险；B 室内无烟道改烧烟煤会额外引入大量 SO₂、重金属与剧毒颗粒物；C 含铅涂料不仅无法吸收 CO，还会新增严重的儿童铅神经中毒风险。"
    }
  ],
  "environmental-science:7.6": [
    {
      "term": "Chemical Inputs and Outputs of a Catalytic Converter",
      "translation": "三元催化转化器的精准进气污染物与转化产物",
      "skill": "1.B",
      "rule": "三元催化器吞进 CO、NOₓ、烃类（HCs），吐出 CO₂、N₂、O₂、H₂O——它绝不消除 CO₂！",
      "stem": "Modern gasoline-powered automobiles are required under the Clean Air Act to be equipped with three-way catalytic converters in their exhaust systems. Which statement accurately describes the chemical function of a catalytic converter?",
      "clue": "accurately describes the chemical function of a catalytic converter",
      "coach": "对照 CED STB-2.G.3 的反应物与生成物清单逐项核对，尤其警惕把 CO₂ 或 SO₂ 当作“被清除对象”的经典干扰项。",
      "options": [
        "It captures sulfur dioxide (SO₂) and particulate fly ash using electrically charged metal plates before exhaust exits the tailpipe.",
        "It uses metal catalysts to convert harmful CO, NOₓ, and unburned hydrocarbons into less harmful CO₂, N₂, O₂, and H₂O.",
        "It eliminates carbon dioxide (CO₂) from vehicle exhaust by converting it chemically into carbon monoxide (CO) and methane (CH₄).",
        "It traps evaporating gasoline VOCs inside the fuel tank during refueling so they cannot escape at the gas pump."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。依据 APES CED STB-2.G.3，汽车三元催化器利用铂/钯/铑等贵金属催化剂，将内燃机尾气中的有害污染物 CO、NOₓ 和未燃烃类（hydrocarbons/VOCs）还原或氧化为危害更低的 CO₂、N₂、O₂ 和 H₂O。排错：A 描述的是燃煤电厂静电除尘器（针对颗粒物）与脱硫塔（针对 SO₂）的功能；C 彻底颠倒了氧化方向，催化器将 CO 氧化为 CO₂，不能消除 CO₂；D 描述的是加油站油气回收枪（vapor recovery nozzle，STB-2.G.2）的功能。"
    },
    {
      "term": "Using Technology Data to Select Coal Plant Pollution Controls",
      "translation": "依据治污设备效率表为燃煤电厂选配减排方案（Skill 7.D）",
      "skill": "7.D",
      "rule": "同时削减 SO₂ 与 PM 必须选对靶装置——单靠静电除尘去不了 SO₂，需串联湿式脱硫塔。",
      "stem": "Regulators order an older coal-burning power plant to cut both its sulfur dioxide (SO₂) emissions and its particulate matter (PM) emissions by at least 90% each. Based on the engineering performance data in the table below, which control strategy is best supported by the evidence?",
      "clue": "cut both its sulfur dioxide (SO₂) emissions and its particulate matter (PM) emissions by at least 90% each",
      "table": {
        "columns": [
          "Control Device",
          "PM Removal Efficiency",
          "SO₂ Removal Efficiency",
          "VOC Removal Efficiency",
          "Primary Byproduct / Note"
        ],
        "rows": [
          [
            "Electrostatic Precipitator (ESP)",
            "99%",
            "0%",
            "0%",
            "Collected dry fly ash (solid waste)"
          ],
          [
            "Wet Limestone Scrubber",
            "70%",
            "94%",
            "5%",
            "Calcium sulfite/gypsum sludge; high water use"
          ],
          [
            "Vapor Recovery Nozzle",
            "0%",
            "0%",
            "95%",
            "Used on gasoline pumps only"
          ],
          [
            "Baghouse Filter",
            "99%",
            "0%",
            "0%",
            "Collected dry particulate dust"
          ]
        ]
      },
      "coach": "逐行核对表格中每一项设备对 PM 和 SO₂ 的去除率：是否有任何单一设备同时 ≥ 90%？若没有，哪种两设备串联组合能使两项指标同时达标？",
      "options": [
        "Installing both an electrostatic precipitator (99% PM removal) and a wet limestone scrubber (94% SO₂ removal) in series to achieve ≥ 90% reduction of both pollutants",
        "Installing an electrostatic precipitator alone because its 99% PM efficiency also neutralizes acidic SO₂ gases",
        "Installing a wet limestone scrubber alone because it removes 94% of SO₂ and 94% of PM without creating any solid waste",
        "Installing a baghouse filter and vapor recovery nozzles on the coal smokestack to remove both PM and SO₂"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。由数据表可知（Skill 7.D），没有任何单一设备能同时实现 PM ≥ 90% 与 SO₂ ≥ 90%：静电除尘器（ESP）去除 99% 的 PM 但对 SO₂ 去除率为 0%；湿式石灰石脱硫塔去除 94% 的 SO₂ 但仅去除 70% 的 PM（未达 90% 要求）。因此必须将 ESP 与湿式脱硫塔串联安装，方能同时满足两项 ≥ 90% 的监管标准（CED STB-2.G.4、STB-2.G.5）。排错：B 表格明确显示 ESP 的 SO₂ 去除率为 0%；C 湿式脱硫塔 PM 去除率仅 70% 且会产生石膏/亚硫酸钙污泥；D 油气回收枪仅用于加油站截留汽油 VOCs，对烟囱 SO₂ 去除率为 0%。"
    },
    {
      "term": "Calculating Remaining Annual SO₂ and PM Emissions After Controls",
      "translation": "脱硫塔与静电除尘安装后残留总排放量计算",
      "skill": "6.C",
      "rule": "先用（1 − 去除率）分别求残留 SO₂ 与残留 PM，再相加得总残留排放量。",
      "stem": "Before installing air pollution controls, a coal-fired power plant emits 400 metric tons of SO₂ and 250 metric tons of particulate matter (PM) per year. After retrofitting the plant with a wet scrubber that removes 92% of SO₂ and an electrostatic precipitator that removes 98% of PM, what is the total combined mass (in metric tons) of SO₂ and PM still emitted per year?",
      "clue": "total combined mass (in metric tons) of SO₂ and PM still emitted per year",
      "coach": "务必区分“去除量（removed）”与“仍排出的量（still emitted）”：分别用 100% 减去各自去除率求剩余比例，再对应乘以 400 和 250 并求和。",
      "options": [
        "28 metric tons",
        "32 metric tons",
        "37 metric tons",
        "613 metric tons"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。分别计算安装控制设备后仍排入大气的残留量：剩余 SO₂ = 400 × (1 − 0.92) = 400 × 0.08 = 32 metric tons；剩余 PM = 250 × (1 − 0.98) = 250 × 0.02 = 5 metric tons；两者合计仍排放 32 + 5 = 37 metric tons/yr。排错：A（28 metric tons）把两项去除率张冠李戴（400 × 0.02 + 250 × 0.08 = 8 + 20 = 28）；B（32 metric tons）仅算了剩余 SO₂ 而漏加剩余 PM；D（613 metric tons）错算成了被设备去除的总质量（368 + 245 = 613），而非仍排放的总量。"
    }
  ],
  "environmental-science:7.7": [
    {
      "term": "Logarithmic pH Calculation and Acid Rain Precursors",
      "translation": "酸雨 pH 对数酸性倍数计算与主要前体识别",
      "skill": "6.B",
      "rule": "ΔpH 每降 1 单位，[H⁺] 增至 10 倍；正常雨水 pH 5.6 降至 3.6 为 10² = 100 倍，前体为 SO₂ 与 NOₓ。",
      "stem": "Normal unpolluted rain has a pH of approximately 5.6 due to dissolved atmospheric CO₂. Following several days of steady winds blowing from a region with coal-burning power plants and dense highway traffic, rainfall measured downwind has a pH of 3.6. Compared to normal rain, how many times higher is the hydrogen ion (H⁺) concentration of this acid rain, and which primary air pollutants are primarily responsible?",
      "clue": "how many times higher is the hydrogen ion (H⁺) concentration of this acid rain, and which primary air pollutants are primarily responsible",
      "coach": "分两步核对：① 计算 5.6 与 3.6 相差几个 pH 单位并代入 10^(ΔpH)；② 锁定燃煤电厂与机动车释放的哪两种一次气体是酸雨主前体。",
      "options": [
        "2 times higher; caused primarily by CO₂ and CH₄",
        "100 times higher; caused primarily by SO₂ and NOₓ",
        "20 times higher; caused primarily by SO₂ and NOₓ",
        "1,000 times higher; caused primarily by O₃ and CFCs"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。pH 为以 10 为底的负对数标度，ΔpH = 5.6 − 3.6 = 2.0，因此氢离子浓度 [H⁺] 升高了 10² = 100 倍；同时依据 APES CED STB-2.H.1–2.H.2，导致酸沉降的主要人为一次污染物是来自燃煤电厂的 SO₂ 以及来自机动车和燃煤电厂的 NOₓ（分别转化为 H₂SO₄ 与 HNO₃）。排错：A 既将对数误当作线性 2 倍，又错把温室气体 CO₂/CH₄ 当成酸雨主前体；C 误按 2 × 10 = 20 线性计算；D 错算成 10³ = 1,000 倍且 O₃/CFCs 不是酸雨前体。"
    },
    {
      "term": "Limestone vs. Granite Bedrock Buffering and Al³⁺ Leaching",
      "translation": "石灰岩与花岗岩基岩缓冲差异及铝离子毒害机制",
      "skill": "1.C",
      "rule": "同场酸雨下两湖 pH 悬殊 → 石灰岩（CaCO₃）高缓冲稳 pH，花岗岩低缓冲致 Al³⁺ 淋溶毒鱼。",
      "stem": "Two remote mountain lakes located the same distance downwind of a coal-burning industrial region receive identical rainfall with an average pH of 4.3. Lake A maintains a stable pH of 6.9 and supports a thriving brook trout population, whereas Lake B drops to pH 4.7 with high levels of dissolved aluminum ions (Al³⁺) and severe fish mortality. Which of the following best explains this difference between the two lakes?",
      "clue": "receive identical rainfall with an average pH of 4.3. Lake A maintains a stable pH of 6.9",
      "coach": "两湖位置相同、接收完全一致的 pH 4.3 酸雨，因此排除降水差异，转而从区域地质基岩成分（limestone vs. granite）的酸碱中和缓冲能力切入。",
      "options": [
        "Lake B receives significantly more sulfuric acid from motor vehicles than Lake A because fish respiration generates H₂SO₄.",
        "Lake A's brook trout actively convert nitric acid into dissolved oxygen through their gills, preventing acidification.",
        "Lake B sits over limestone bedrock that dissolves into strong nitric acid, whereas Lake A sits over neutral granite.",
        "Lake A sits over limestone (CaCO₃) bedrock that neutralizes incoming H⁺ ions, whereas Lake B sits over granite bedrock with low buffering capacity, allowing acidification and toxic Al³⁺ leaching."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。依据 APES CED STB-2.I.3，区域土壤与基岩成分决定生态受酸雨影响的程度：Lake A 下伏富含碳酸钙（CaCO₃）的石灰岩基岩，具有极高缓冲能力，可中和酸雨中的 H⁺ 使湖水维持在近中性 pH 6.9；Lake B 下伏花岗岩基岩缺乏碳酸盐缓冲，湖水与集水区土壤迅速酸化并淋溶出有毒 Al³⁺ 离子堵塞鱼鳃，导致溪鳟大量死亡（STB-2.I.2）。排错：A 两湖接收相同酸雨且鱼类呼吸释放 CO₂ 而非 H₂SO₄；B 鱼鳃不能把硝酸转化为氧气；C 将石灰岩与花岗岩的缓冲属性完全颠倒。"
    },
    {
      "term": "Identifying the Dependent Variable in a Simulated Acid Rain Study",
      "translation": "模拟酸雨土壤淋溶实验因变量识别（Skill 4.B）",
      "skill": "4.B",
      "rule": "操控的酸度或基岩类型是自变量（IV），pH 5.6 是对照组，测量的渗滤液指标与幼苗生长是因变量（DV）。",
      "stem": "A watershed ecologist sets up 24 identical soil columns planted with red spruce seedlings to investigate how acid rain affects soil chemistry and tree growth. Twelve columns are watered weekly with a pH 5.6 control solution, and twelve columns are watered with a pH 4.1 sulfuric-nitric acid solution; all columns receive equal light, temperature, and water volume. After 12 weeks, the researcher measures leachate dissolved Al³⁺ concentration and final seedling dry biomass. Which of the following correctly identifies the dependent variables in this investigation?",
      "clue": "correctly identifies the dependent variables in this investigation",
      "coach": "严格区分实验三要素：研究者主动改变的条件是自变量（IV），保持一致的条件是控制变量（constants），实验结束时作为结果被测量的指标才是因变量（DV）。",
      "options": [
        "The dissolved Al³⁺ concentration in the soil leachate and the final dry biomass of the red spruce seedlings",
        "The pH levels (5.6 versus 4.1) of the simulated rainwater applied weekly to the soil columns",
        "The equal light intensity, ambient temperature, and weekly water volume supplied to all 24 columns",
        "The twelve soil columns watered exclusively with the pH 5.6 normal-rain solution"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。在科学实验设计中（Skill 4.B），因变量（dependent variables）是随自变量处理改变而产生响应、由研究者测量的结果数据——即本题中 12 周后测得的土壤渗滤液溶解态 Al³⁺ 浓度与红云杉幼苗最终干重生物量。排错：B 模拟雨水的 pH 处理（5.6 vs. 4.1）是研究者主动设定的自变量（independent variable）；C 一致的光照、温度与浇水量是控制变量（controlled variables / constants）；D 仅浇灌 pH 5.6 正常雨水的 12 组是对照组（control group）。"
    }
  ],
  "environmental-science:7.8": [
    {
      "term": "Logarithmic Decibel Calculation for Urban Construction Noise",
      "translation": "城市施工噪声分贝对数声强倍数计算",
      "skill": "6.B",
      "rule": "代入 10^((β₂ − β₁)/10)：90 dB 比 60 dB 高 30 dB，声强增大 10³ = 1,000 倍。",
      "stem": "Heavy jackhammers and diesel trucks at a highway construction site raise ambient sound levels in an adjacent residential neighborhood from a typical daytime baseline of 60 dB to 90 dB—exceeding the 85 dB threshold associated with chronic human hearing loss. How many times greater is the sound intensity at 90 dB compared to 60 dB?",
      "clue": "How many times greater is the sound intensity at 90 dB compared to 60 dB",
      "coach": "牢记分贝（dB）是每增加 10 dB 声强乘以 10 的对数标度：先算 90 − 60 = 30 dB，再确定包含几个 10 dB 阶跃。",
      "options": [
        "1.5 times greater",
        "30 times greater",
        "1,000 times greater",
        "300 times greater"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。依据分贝对数声强公式：I₂/I₁ = 10^((β₂ − β₁)/10) = 10^((90 − 60)/10) = 10^(30/10) = 10³ = 1,000 倍。90 dB 已超过 85 dB 长期听力损伤阈值，建筑施工与交通噪声会引发人类生理应激与永久性听力受损（CED STB-2.J.1–2.J.2）。排错：A（1.5 倍）直接作比 90/60；B（30 倍）直接作差 90 − 60；D（300 倍）误将 30 × 10 线性放大，均违背分贝的对数本质。"
    },
    {
      "term": "Ecological Effects of Marine Shipping and Seismic Noise on Whales",
      "translation": "海洋航运与地震气枪噪声对鲸类的生态影响",
      "skill": "1.C",
      "rule": "海洋人为噪声经海水远传，遮蔽鲸类低频通讯与回声定位、损伤听觉并迫使其改变迁徙路线。",
      "stem": "Expanded commercial container shipping and offshore seismic airgun surveys for oil exploration have sharply increased underwater low-frequency noise along a coastal whale migration corridor. Which of the following best describes the likely ecological impact of this noise pollution on the whale population?",
      "clue": "sharply increased underwater low-frequency noise along a coastal whale migration corridor",
      "coach": "直接对应 CED STB-2.J.3 列出的野生动物四大受影响机制（应激、声音遮蔽、听损、迁徙改道），排除混入化学酸雨或水体富营养化的无关选项。",
      "options": [
        "Underwater sound waves chemically acidify seawater, dissolving the calcium carbonate bones of adult whales.",
        "Low-frequency shipping noise increases dissolved oxygen levels, encouraging whales to congregate directly beside cargo propellers.",
        "Seismic airguns emit high concentrations of tropospheric ozone that directly block whale photosynthesis.",
        "Chronic ship and sonar noise masks whale low-frequency communication, disrupts navigation and mating, and triggers physiological stress responses."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。依据 APES CED STB-2.J.3，人为海洋噪声（商船与地震气枪）对鲸类等野生动物的核心生态危害包括：遮蔽其用于求偶/群体通讯与捕猎回声定位的声学信号（masking）、引发慢性生理应激、造成内耳听觉损伤，并迫使鲸群偏离原有迁徙路线、远离关键觅食或育幼栖息地。排错：A 声波是物理机械波，不会使海水化学酸化（海洋酸化由溶解 CO₂ 引起）；B 噪声不会提高溶解氧也不会吸引鲸群靠近螺旋桨；C 气枪产生的是高压声波而非对流层臭氧，且鲸类不进行光合作用。"
    },
    {
      "term": "Evaluating Author Reasoning and Evidence on Highway Noise Mitigation",
      "translation": "分析作者关于公路噪声影响鸣禽繁殖的论据与推理（Skill 3.C）",
      "skill": "3.C",
      "rule": "拆解“证据 → 因果桥梁 → 论点”：作者用近/远公路对照的皮质酮应激、声音遮蔽与育雏数据支撑降噪政策主张。",
      "stem": "Read the excerpt from an environmental policy brief below:\n\"Expanding multi-lane highways through forested parks threatens migratory songbirds even when roadside trees remain standing. In a three-year field study comparing songbird nests 50 meters from an interstate with nests in acoustically quiet forest interiors 600 meters away, researchers found that highway traffic noise masked low-frequency mating calls, elevated nestling corticosterone (stress hormone) levels by 40%, and reduced fledging success by 35%. Constructing acoustic sound barriers and paving with noise-reducing porous asphalt should therefore be mandatory along park corridors.\"\nWhich statement best describes the author's reasoning in using evidence to support the claim?",
      "clue": "best describes the author's reasoning in using evidence to support the claim",
      "coach": "按 Skill 3.C 拆解文本逻辑：作者先提出什么主张？随后引用了哪三组具体野外对照数据来证明“即便树木未砍伐，仅靠噪声也会损害鸣禽”，进而推导出工程降噪建议？",
      "options": [
        "The author relies solely on personal anecdotes from park visitors without presenting quantitative biological measurements.",
        "The author uses controlled field-comparison evidence of acoustic masking, elevated stress hormones, and lower fledging success near highways to demonstrate ecological harm and justify engineered noise-mitigation policies.",
        "The author argues that highway noise is harmless to wildlife and uses the 35% drop in fledging success as evidence that forest trees should be cleared.",
        "The author proves that vehicle CO₂ emissions, rather than sound waves, caused the 40% increase in bird stress hormones."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。分析作者的论证逻辑（Skill 3.C）：作者先立论“即使保留林木，多车道高速仍威胁林区候鸟”，紧接着引用为期三年的近距（50 m）与安静林内（600 m）对照野外研究证据——交通噪声导致求偶鸣唱被遮蔽、雏鸟应激激素皮质酮上升 40%、离巢存活率下降 35%——借此完整论证噪声污染的生态危害（CED STB-2.J.3），并顺理成章推导出强制修建隔声屏障与铺设降噪多孔沥青的政策主张。排错：A 文本提供了明确的三组定量野外实测数据，并非个人轶事；C 与作者保护鸣禽、建隔声屏障的立场完全相反；D 文本通篇论证的是声波噪声遮蔽与应激，并未归因于 CO₂ 排放。"
    }
  ],
  "environmental-science:8.1": [
    {
      "term": "Identifying Point vs. Nonpoint Sources",
      "translation": "区分点源污染与面源污染实例",
      "skill": "1.A",
      "rule": "单一排污管/烟囱 = 点源；农田喷洒、城市径流、分散尾气 = 面源。",
      "stem": "Which of the following is the best example of a point source of water pollution according to the Clean Water Act framework?",
      "clue": "best example of a point source of water pollution",
      "coach": "逐项套用“单一可识别排放口（single, identifiable source）”判据，排除跨越大片农田、城市道路或整片流域的弥散来源。",
      "options": [
        "An effluent discharge pipe releasing heated, dye-laden wastewater directly from a textile factory into a river",
        "Stormwater runoff carrying motor oil and road salt from residential driveways and parking lots across a metropolitan area",
        "Nitrate fertilizers and herbicides leaching from dozens of irrigated cornfields into a regional watershed after heavy rain",
        "Atmospheric deposition of mercury released by numerous coal-fired plants and wildfires across an entire continent"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 APES CED STB-3.A.1，点源污染（point source）指单一、可明确识别的排放源，如纺织厂直接通向河流的污水排放管（effluent discharge pipe）。排错：B（大都市多处车道与停车场的暴雨径流）、C（数十块农田淋溶的化肥与除草剂）及 D（跨大陆多源大气沉降）均属于空间弥散、难以锁定单一排放口的面源污染（nonpoint sources, STB-3.A.2）。"
    },
    {
      "term": "Why Nonpoint Pollution Is Harder to Mitigate",
      "translation": "面源污染监管难点与流域缓冲带治理",
      "skill": "7.A",
      "rule": "面源无单一管口可加滤网，必须采用流域尺度截留与源头减量措施。",
      "stem": "After municipal sewage plants upgraded their discharge pipes under the Clean Water Act, a coastal estuary still experienced elevated nitrate and sediment loads following spring rainstorms. Which statement best explains why nonpoint source pollution remains difficult to control and identifies an effective mitigation strategy?",
      "clue": "elevated nitrate and sediment loads following spring rainstorms",
      "coach": "先锁定雨后飙升的硝酸盐与泥沙属于面源径流（nonpoint source），再评估哪个选项准确解释了监管难点并给出针对流域径流的实效方案。",
      "options": [
        "Nonpoint pollutants come from a single underground pipe, so installing one end-of-pipe catalytic converter eliminates all runoff.",
        "Nonpoint pollutants are non-toxic nutrients that only enter groundwater, so dredging the estuary removes the source permanently.",
        "Nonpoint pollutants originate from diffused agricultural and urban surfaces across the watershed, so planting vegetated riparian buffer strips helps trap sediment and absorb excess nutrients before water enters streams.",
        "Nonpoint pollutants are completely unaffected by precipitation patterns, so building taller factory smokestacks prevents surface water contamination."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。面源污染来自整个流域内分散的农田与城市地表（diffused surfaces），无法靠单一排污许可证封堵；在河岸种植原生植被缓冲带（riparian buffer strips）可有效减缓地表径流流速、截留泥沙并由植物根系吸收多余硝酸盐（NO₃⁻）与磷酸盐（PO₄³⁻）。排错：A 把面源误当作单一地下管道且催化转化器用于尾气；B 忽视了地表径流且疏浚只治标不治本；D 错称面源不受降雨影响且加高烟囱只会扩大空气污染扩散范围。"
    },
    {
      "term": "Distinguishing Point vs. Nonpoint Signatures in River Data",
      "translation": "依据河流沿程水质监测表辨识点源与面源信号",
      "skill": "5.A",
      "rule": "两站点间干季骤增 = 点源排污口；长河段雨后渐增 = 农业面源径流。",
      "stem": "Environmental scientists sampled water at five sequential stations moving downstream along a river during both dry weather and immediately after a heavy rainstorm. Based on the data table, which interpretation is best supported?",
      "clue": "five sequential stations moving downstream along a river during both dry weather and immediately after a heavy rainstorm",
      "table": {
        "columns": [
          "Station (km downstream)",
          "Dry-Weather Nitrate (mg/L)",
          "Post-Storm Nitrate (mg/L)",
          "Dry-Weather Chromium (μg/L)"
        ],
        "rows": [
          [
            "Station 1 (0 km, Forested)",
            "0.6",
            "0.8",
            "1.0"
          ],
          [
            "Station 2 (5 km, Industrial Park)",
            "0.7",
            "0.9",
            "84.0"
          ],
          [
            "Station 3 (10 km, Cropland)",
            "2.4",
            "7.8",
            "62.0"
          ],
          [
            "Station 4 (15 km, Cropland)",
            "4.1",
            "13.5",
            "48.0"
          ],
          [
            "Station 5 (20 km, Cropland)",
            "5.8",
            "19.2",
            "39.0"
          ]
        ]
      },
      "coach": "分别观察两种污染物的空间变化：铬（Chromium）在 Station 1→2 之间干季瞬间暴涨 84 倍随后稀释；硝酸盐（Nitrate）在 10–20 km 农田区随距离累加且暴雨后猛增。据此对应点源与面源。",
      "options": [
        "Both chromium and nitrate enter the river exclusively from natural forest weathering at Station 1.",
        "Chromium exhibits a localized point-source discharge between Stations 1 and 2, whereas nitrate exhibits diffused nonpoint-source runoff accumulating across the agricultural stretch from Stations 3 to 5.",
        "Nitrate enters from a single industrial pipe at Station 2, whereas chromium is washed off cropland solely during storms.",
        "Chromium concentrations increase continuously from Station 2 to Station 5, proving that agricultural fields are the primary source of heavy metals."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。数据清晰呈现两种典型空间指纹：铬（Chromium）在干季即可于 Station 1（1.0 μg/L）到 Station 2（84.0 μg/L）之间突增 84 倍，并在下游随水量增加而逐步稀释（62.0→48.0→39.0），这是工业区单一排污口（point source）的典型特征；硝酸盐（Nitrate）在 10–20 km 农田区沿程逐步累加，且暴雨后飙升至干季的 3 倍以上（最高达 19.2 mg/L），典型反映降雨驱动的农业面源径流（nonpoint source）。排错：A 与 Station 1 的极低本底值矛盾；C 把两种污染物的空间特征完全颠倒；D 与表格中铬浓度在 Station 2 之后持续下降的事实相反。"
    }
  ],
  "environmental-science:8.2": [
    {
      "term": "Coral Reef Stressors and Range of Tolerance",
      "translation": "珊瑚礁热白化与泥沙径流的耐受范围机制",
      "skill": "1.B",
      "rule": "升温逼出虫黄藻（白化）+ 泥沙遮光掩埋 = 造礁珊瑚突破耐受阈值。",
      "stem": "Following prolonged coastal construction and an unusually warm summer, surveys of a nearshore coral reef reveal widespread coral bleaching and high mortality among reef-building corals. Which mechanism best explains how these two human-driven factors damaged the coral ecosystem?",
      "clue": "prolonged coastal construction and an unusually warm summer",
      "coach": "把题干两个诱因分别拆解：① 异常炎热夏季（海洋升温）如何作用于珊瑚共生体；② 沿海施工（泥沙径流）如何改变透光率与底质。",
      "options": [
        "Elevated water temperatures increased dissolved oxygen beyond coral tolerance limits, while construction sediment neutralized ocean salinity.",
        "Warm water stimulated excessive zooxanthellae reproduction inside coral tissue, while sediment supplied limiting phosphates that accelerated reef calcification.",
        "Construction sediment directly converted elemental carbon into hydrocarbons, while warm water prevented coral larvae from encountering predators.",
        "Ocean warming pushed corals outside their thermal range of tolerance, causing expulsion of symbiotic algae, while sediment runoff reduced light infiltration and smothered coral polyps."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。根据 APES CED STB-3.B.1、STB-3.B.2 与 STB-3.B.9，海水升温使珊瑚突破热耐受最适范围，导致珊瑚虫排出共生光合藻类（虫黄藻）发生白化；同时沿海施工引发的泥沙径流增加水体浊度、削弱透光率（抑制共生藻光合作用）并沉降掩埋珊瑚群体。排错：A 错把升温写成溶解氧升高（实为降低）；B 颠倒了升温对虫黄藻及泥沙对珊瑚钙化的影响；C 捏造了泥沙转化为烃类的错误机制。"
    },
    {
      "term": "Quantitative Oil Spill Cleanup Mass Balance",
      "translation": "海上溢油回收与残留体积计算（量纲与百分比）",
      "skill": "6.B",
      "rule": "残留体积 = 总泄漏体积 × (1 − 撇油% − 焚烧% − 蒸发%)。",
      "stem": "An offshore oil tanker ruptures and spills 4.2 × 10⁶ L of crude oil into coastal marine waters. Emergency responders recover 18% of the spilled oil using mechanical skimmers and remove an additional 12% through controlled surface burning, while 25% naturally evaporates into the atmosphere. How many liters of crude oil remain in the water column, sink to the ocean floor, or wash onto nearby beaches?",
      "clue": "recover 18% of the spilled oil using mechanical skimmers and remove an additional 12% through controlled surface burning, while 25% naturally evaporates",
      "coach": "先累加三种已从水体移除的油量百分比（18% + 12% + 25%），用 100% 减去总移除比例得到剩余百分比，再乘以总泄漏量 4.2 × 10⁶ L。",
      "options": [
        "1.26 × 10⁶ L",
        "1.89 × 10⁶ L",
        "2.31 × 10⁶ L",
        "2.94 × 10⁶ L"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。计算步骤如下：① 从海面/水体移除的总比例 = 18%（撇油回收）+ 12%（控制焚烧）+ 25%（自然蒸发）= 55%；② 残留在水体、沉降海底或冲上海滩的比例 = 100% − 55% = 45% = 0.45；③ 残留原油体积 = 4.2 × 10⁶ L × 0.45 = 1.89 × 10⁶ L。排错：A（1.26 × 10⁶ L）只算了 30%（机械回收+焚烧总量）；C（2.31 × 10⁶ L）误算成已移除的 55%；D（2.94 × 10⁶ L）漏减了自然蒸发的 25%（误用 70%）。"
    },
    {
      "term": "Bacterial Methylation of Mercury and Aquatic Litter",
      "translation": "水体汞的微生物甲基化与海洋塑料危害",
      "skill": "1.C",
      "rule": "燃煤/采矿单质汞 + 水生细菌 → 甲基汞；塑料垃圾 → 缠绕、窒息与肠道梗阻。",
      "stem": "Downstream from a coal-fired power plant and an urban harbor, biologists detect elevated concentrations of a neurotoxic organic form of mercury in predatory fish, as well as seabirds dying with stomachs packed with plastic fragments. Which statement accurately describes the mechanisms behind both observations?",
      "clue": "neurotoxic organic form of mercury in predatory fish, as well as seabirds dying with stomachs packed with plastic fragments",
      "coach": "锁定两个 CED 核心知识点：无机汞在水中靠什么生物转化为甲基汞（STB-3.B.10）？塑料垃圾为什么会致死海鸟（STB-3.B.8）？",
      "options": [
        "Sunlight photolyzes plastic debris into inorganic mercury, which then dissolves directly into seabird feathers.",
        "Predatory fish synthesize elemental mercury internally to digest plastics, causing intestinal blockage only in marine mammals.",
        "Aquatic bacteria convert elemental mercury deposited from coal combustion into highly toxic methylmercury, while ingested plastic litter causes intestinal blockage, choking hazards, and toxin transfer.",
        "Elemental mercury evaporates completely before entering sediments, so fish toxicity and seabird starvation are caused exclusively by thermal pollution."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 APES CED STB-3.B.10，燃煤电厂排放并沉降入水体的单质汞由水生细菌（bacteria）转化为剧毒有机形态——甲基汞（methylmercury），随后在捕食性鱼类中富集；同时根据 STB-3.B.8，水体塑料垃圾被海鸟误食后会造成肠道梗阻（intestinal blockage）、窒息风险并把吸附的有毒物质带入食物链。排错：A 错称塑料光解生成汞；B 逻辑荒谬且无视塑料对海鸟的直接致死效应；D 错误否认汞在水体的沉积与细菌甲基化过程。"
    }
  ],
  "environmental-science:8.3": [
    {
      "term": "Definition and Mechanism of Endocrine Disruptors",
      "translation": "内分泌干扰物的定义与激素干扰机制",
      "skill": "1.A",
      "rule": "内分泌干扰物 = 模拟或阻断动物天然激素信号的化学物质。",
      "stem": "Which of the following best describes how endocrine disruptors affect animals in aquatic and terrestrial ecosystems?",
      "clue": "best describes how endocrine disruptors affect animals",
      "coach": "紧扣 CED STB-3.C.1 的核心定义：内分泌干扰物直接作用于动物的哪套生理调节系统？排除仅针对溶解氧、酸碱度或物理梗阻的干扰项。",
      "options": [
        "They are chemicals that interfere with an animal's hormone system by mimicking or blocking natural hormones, leading to developmental and reproductive abnormalities.",
        "They are aerobic microbes that rapidly deplete dissolved oxygen in streams during algal bloom decomposition.",
        "They are inert plastic particles that affect wildlife exclusively by physically blocking digestive tracts without chemical interactions.",
        "They are greenhouse gases that damage animal immune systems solely by increasing atmospheric ultraviolet radiation."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 APES CED STB-3.C.1 与 STB-3.D.1，内分泌干扰物（endocrine disruptors）是能够干扰动物内分泌系统的化学物质，通过模拟天然激素或阻断激素受体引发出生缺陷、发育障碍和性别失衡。排错：B 描述的是富营养化中的好氧分解细菌；C 仅描述惰性塑料的物理肠道梗阻，忽略了双酚 A 等增塑剂的化学激素效应；D 把内分泌干扰与温室气体和紫外线臭氧损耗混为一谈。"
    },
    {
      "term": "Ecological Effects Downstream of Wastewater & Herbicide Runoff",
      "translation": "污水与农用除草剂引发鱼类性别失衡与发育畸形",
      "skill": "1.C",
      "rule": "雌激素污水/阿特拉津 → 雄性雌化（性别失衡）+ 出生缺陷 + 发育障碍。",
      "stem": "Biologists monitoring a river immediately downstream from a municipal wastewater outfall and intensively farmed cornfields discover that 65% of genetically male smallmouth bass have developed immature eggs inside their testes, and juvenile survival has declined sharply. Which class of pollutants most likely caused these effects?",
      "clue": "65% of genetically male smallmouth bass have developed immature eggs inside their testes",
      "coach": "抓准最鲜明的生物学指征：“遗传雄性鱼睾丸中长出未成熟卵细胞（intersex/feminization）”，这是哪一类污染物的典型生态后果？",
      "options": [
        "Thermal effluent from a cooling tower that lowered dissolved oxygen saturation",
        "Suspended clay sediments from upstream road grading that increased water turbidity",
        "Excess nitrogen oxides from vehicle exhaust that acidified river water to pH 5.5",
        "Endocrine disruptors such as synthetic estrogens from wastewater and herbicides like atrazine from agricultural runoff"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。雄性鱼类睾丸内发育出卵母细胞（间性化/雄性雌化）属于典型的性别失衡与发育障碍（CED STB-3.D.1），最常由市政污水中未完全去除的人工雌激素以及玉米田径流中的阿特拉津（atrazine）等内分泌干扰物引起。排错：A（热污染降溶氧）、B（泥沙增浊度）和 C（酸雨降 pH）虽会造成鱼类窒息或鳃部渗透胁迫，但都不会特异性诱导雄性鱼类长出卵细胞。"
    },
    {
      "term": "Evaluating Experimental Controls in Endocrine Disruptor Studies",
      "translation": "评估内分泌干扰毒理实验的对照组与变量设计",
      "skill": "4.B",
      "rule": "受控实验必须设 0 浓度对照组，且其余非处理条件完全一致。",
      "stem": "A researcher investigates whether the herbicide atrazine causes reproductive abnormalities in male leopard frogs. Four aquariums containing 30 tadpoles each are exposed to 0.1 ppb, 1.0 ppb, 10.0 ppb, and 25.0 ppb of atrazine in dechlorinated water at 22°C, and the percentage of males developing ovarian tissue is recorded after metamorphosis. What critical flaw must be corrected to make this experiment scientifically valid?",
      "clue": "Four aquariums containing 30 tadpoles each are exposed to 0.1 ppb, 1.0 ppb, 10.0 ppb, and 25.0 ppb of atrazine",
      "coach": "检查实验四要素：IV（浓度梯度）、DV（雄蛙卵巢组织比例）、常量（30 只蝌蚪、22°C、去氯水）——还缺哪一个不可或缺的基准组？",
      "options": [
        "The researcher must raise the temperature of the 25.0 ppb tank to 30°C to accelerate metamorphosis.",
        "The researcher must add a control aquarium containing 30 tadpoles in identical 22°C dechlorinated water with 0 ppb atrazine to establish a baseline rate of abnormalities.",
        "The researcher must test four different frog species in the four aquariums so the results generalize across all amphibians.",
        "The researcher must measure water turbidity instead of gonadal tissue development because turbidity is the dependent variable."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。该实验虽设置了四个浓度梯度，却缺少 0 ppb 阿特拉津的对照组（control group）。没有在完全相同的 22°C 去氯水与饲养条件下的 0 ppb 基准组，研究者无法证明雄蛙卵巢组织畸形是由阿特拉津而非实验室水质或遗传背景自然引起的。排错：A 和 C 引入了混杂变量（温度或物种不同），违反单一变量原则；D 错误替换了与研究假设直接对应的因变量。"
    }
  ],
  "environmental-science:8.4": [
    {
      "term": "Core Ecological Services of Wetlands and Mangroves",
      "translation": "湿地与红树林的核心生态服务识别",
      "skill": "1.A",
      "rule": "湿地四大 CED 核心服务：净水、过滤、防洪蓄水、栖息地/育幼场。",
      "stem": "A coastal municipality plans to drain and fill a 400-hectare mangrove wetland to expand a resort and marina complex. Which combination of ecological services would the municipality most directly lose as a result of this development?",
      "clue": "drain and fill a 400-hectare mangrove wetland to expand a resort and marina complex",
      "coach": "回忆 CED STB-3.E.2 列出的湿地与红树林核心生态服务，排除与湿地功能相反或毫无关联的选项。",
      "options": [
        "Stratospheric ozone production, geothermal heat extraction, and fossil fuel formation",
        "Accelerated coastal erosion, increased agricultural runoff, and higher storm-surge velocity",
        "Water filtration and purification, coastal flood and storm-surge protection, and nursery habitat for juvenile marine species",
        "Elimination of groundwater recharge, suppression of primary productivity, and rapid desertification"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 APES CED STB-3.E.2，湿地和红树林提供水质净化与过滤（截留泥沙与多余营养盐）、防洪与削减风暴潮保护（支柱根缓冲波能与蓄水）以及野生动物与幼鱼虾的关键栖息地。排错：A 列举了平流层臭氧与地热等无关过程；B 和 D 描述的是破坏湿地后的负面后果，而非湿地原本提供的生态服务。"
    },
    {
      "term": "Nature-Based Solutions for Coastal Wetland Restoration",
      "translation": "以红树林修复替代硬质工程的海岸环境解决方案",
      "skill": "7.B",
      "rule": "恢复原生红树林/生态岸线 = 同步解决风暴潮防灾 + 水质过滤 + 渔业恢复。",
      "stem": "After converting extensive mangrove forests into commercial shrimp ponds, a tropical coastal region suffered severe hurricane storm-surge damage and declining wild fish catches. Which environmental solution best addresses both flooding vulnerability and fishery decline sustainably?",
      "clue": "suffered severe hurricane storm-surge damage and declining wild fish catches",
      "coach": "紧扣题干双重目标（防风暴潮 + 恢复野生渔业），比较四个方案中哪一个能同时重建防浪物理结构与幼鱼育幼生态功能。",
      "options": [
        "Rehabilitating abandoned shrimp ponds by restoring tidal hydrology and replanting native mangrove forests along the shoreline",
        "Constructing a taller vertical concrete seawall along the entire coastline while draining the remaining inland marshes",
        "Dredging all nearshore sediments and applying chemical herbicides to clear coastal vegetation",
        "Building an upstream hydroelectric dam to stop all freshwater and sediment from reaching the estuary"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。恢复潮汐水文连通性并沿海岸补种原生红树林（living shoreline / mangrove restoration），既能用致密支柱根消减飓风风暴潮和海浪冲击，又能重建幼鱼、幼虾赖以生存的育幼栖息地并过滤陆源污染，从根本上同时缓解洪灾与渔业衰退。排错：B（垂直混凝土海堤并排干内陆沼泽）彻底摧毁潮间带栖息地且丧失蓄洪过滤能力；C 加剧水体浊度并消灭生态屏障；D 筑坝截断淡水与泥沙补给，会进一步杀死河口红树林（STB-3.E.3）。"
    },
    {
      "term": "Evaluating Wetland Loss Impacts from Coastal Data",
      "translation": "依据红树林带宽度数据评估风暴损失与水质净化效应",
      "skill": "5.E",
      "rule": "红树林带越宽 → 波高削减越强 + 硝酸盐截留越高 + 风暴经济损失越低。",
      "stem": "Researchers compared four adjacent coastal districts struck by the same Category 3 tropical cyclone to assess the influence of intact mangrove buffers on storm damage and runoff filtration. Based on the data table, which conclusion is best supported?",
      "clue": "assess the influence of intact mangrove buffers on storm damage and runoff filtration",
      "table": {
        "columns": [
          "Coastal District",
          "Mangrove Buffer Width (m)",
          "Wave Height Reduction (%)",
          "Nitrate Removed from Runoff (%)",
          "Property Damage ($ millions/km)"
        ],
        "rows": [
          [
            "District A (Cleared for resorts)",
            "0",
            "4%",
            "5%",
            "$14.8"
          ],
          [
            "District B (Fragmented)",
            "50",
            "28%",
            "31%",
            "$8.9"
          ],
          [
            "District C (Partially intact)",
            "150",
            "61%",
            "64%",
            "$3.6"
          ],
          [
            "District D (Protected reserve)",
            "300",
            "85%",
            "86%",
            "$0.9"
          ]
        ]
      },
      "coach": "纵向对比四列随红树林带宽度从 0 m 增至 300 m 的变化趋势，特别注意 District A（商业开发清林）与 District D（保护区）的悬殊反差。",
      "options": [
        "Clearing mangroves for resort development eliminates nitrogen runoff because paved surfaces absorb more nitrate than wetland soils.",
        "Mangrove buffers narrower than 50 m provide maximum wave height reduction, making wider reserves unnecessary.",
        "Coastal property damage increases as mangrove width expands because trees trap floodwater inside residential buildings.",
        "Commercial clearance of mangroves severely diminishes both flood-protection and water-filtration services, dramatically increasing storm property losses and nutrient loading to coastal waters."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。表格数据表明，与拥有 300 m 红树林缓冲带的 District D（削浪 85%、除氮 86%、损失仅 $0.9M/km）相比，被商业度假区清林的 District A（0 m 宽）削浪骤降至 4%、除氮骤降至 5%，而风暴财产损失激增至 $14.8M/km（超过 16 倍），充分印证商业开发摧毁湿地生态服务并放大洪涝与富营养化风险。排错：A 与数据（5% vs. 86%）完全相反；B 忽视了 300 m 宽的削浪效率（85%）远高于 50 m（28%）；C 与财产损失随林带加宽而锐减的趋势矛盾。"
    }
  ],
  "environmental-science:8.5": [
    {
      "term": "Interpreting the Stream Oxygen Sag Curve",
      "translation": "读图解析河流氧垂曲线（DO 与 BOD 分区变化）",
      "skill": "2.C",
      "rule": "排污口下游：BOD 骤升 → 好氧菌分解耗氧 → Site C 跌入低氧谷底（~1.5 mg/L）。",
      "stem": "The graph shows dissolved oxygen (DO) and biochemical oxygen demand (BOD) measurements at four sites (A, B, C, and D) moving downstream from a broken municipal sewage pipe discharging untreated organic waste into a stream. Which ecological process best accounts for the sharp drop in dissolved oxygen between Site A and Site C?",
      "clue": "sharp drop in dissolved oxygen between Site A and Site C",
      "figure": "apes-fig-oxygen-sag",
      "coach": "先读图定位各站点：Site A 上游清洁区（DO ~9 mg/L、BOD 极低）→ Site B 分解区（BOD 飙升、DO 骤降）→ Site C 腐化低氧区（DO 谷底 ~1.5 mg/L）→ Site D 恢复区（DO 回升）。思考是什么生物过程制造了这个“氧垂深谷”。",
      "options": [
        "Photosynthesis by submerged aquatic plants at Site B directly consumes dissolved oxygen and converts it into nitrate.",
        "Aerobic decomposer bacteria rapidly multiply as they break down organic sewage and dead algal matter, elevating BOD and depleting dissolved oxygen to hypoxic levels at Site C.",
        "Fish migrating downstream from Site A to Site C double their gill uptake rates, causing BOD to fall to zero at Site B.",
        "Cold groundwater entering at Site C reduces the physical solubility of oxygen gas in water, preventing aerobic respiration."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。由氧垂曲线图可见，排污口注入未经处理的有机污水后，Site B 的 BOD 急剧攀升，好氧分解细菌大量繁殖并在分解有机物和死藻过程中消耗水体溶解氧，导致 DO 从 Site A（约 9 mg/L）一路下坠至 Site C 的低氧谷底（约 1.5 mg/L，属于 hypoxic septic zone），直到下游有机物耗尽并在 Site D 复氧回升（CED STB-3.F.2–3）。排错：A 颠倒了光合作用（产氧而非耗氧）；C 错称 BOD 在 Site B 归零（实为飙升至峰值）；D 颠倒了温度与溶解氧规律（冷水比温水更能溶解氧气）。"
    },
    {
      "term": "Comparing Oligotrophic and Eutrophic Waterways",
      "translation": "贫营养水体与富营养水体的核心特征对比",
      "skill": "1.B",
      "rule": "贫营养 = 低营养盐 + 少藻 + 高 DO；富营养 = 高营养盐 + 藻华 + 低 DO。",
      "stem": "How does a naturally oligotrophic mountain lake differ from a culturally eutrophic lake surrounded by heavily fertilized farmland?",
      "clue": "naturally oligotrophic mountain lake differ from a culturally eutrophic lake",
      "coach": "紧扣 CED STB-3.F.4，从营养盐（NO₃⁻/PO₄³⁻）、藻类数量、水体透明度及溶解氧四个维度逐项比对。",
      "options": [
        "The oligotrophic lake has higher nitrate concentrations, denser algal blooms, and frequent hypoxic dead zones.",
        "The oligotrophic lake has high BOD and warm murky water that prevents any aerobic fish from surviving.",
        "The oligotrophic lake has very low nutrient concentrations, stable low algal populations, clearer water, and higher dissolved oxygen levels.",
        "Both lakes have identical dissolved oxygen levels because algal blooms always replenish 100% of the oxygen consumed by decomposers."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 APES CED STB-3.F.4，与富营养水体相比，贫营养水体（oligotrophic waterway）营养盐含量极低、藻类种群稳定且稀少、水体清澈、BOD 低且溶解氧（DO）高。排错：A 和 B 把富营养水体的特征错安在了贫营养湖上；D 忽视了死藻沉底分解消耗的溶解氧远超表层产氧补充并造成底层低氧死区的事实。"
    },
    {
      "term": "Calculating Percent Dissolved Oxygen Depletion",
      "translation": "富营养化河口溶解氧降幅百分比计算与低氧判定",
      "skill": "6.B",
      "rule": "% 降幅 = (初始 DO − 末态 DO) / 初始 DO × 100%；DO < 2 mg/L = hypoxic。",
      "stem": "After spring fertilizer runoff triggers a massive algal bloom and die-off in a coastal estuary, mean bottom-water dissolved oxygen falls from 8.5 mg/L in April to 1.7 mg/L in July. What is the percent decrease in dissolved oxygen, and how are the July bottom waters classified?",
      "clue": "dissolved oxygen falls from 8.5 mg/L in April to 1.7 mg/L in July",
      "coach": "代入百分比变化公式：分子为 (8.5 − 1.7)，分母为初始值 8.5，乘以 100%；再将 1.7 mg/L 与低氧临界值（2.0 mg/L）比较。",
      "options": [
        "80% decrease; hypoxic waterway",
        "80% decrease; oligotrophic waterway",
        "20% decrease; hypoxic waterway",
        "400% decrease; anoxic waterway"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。精确计算如下：① DO 减少量 = 8.5 mg/L − 1.7 mg/L = 6.8 mg/L；② 下降百分比 = (6.8 / 8.5) × 100% = 0.80 × 100% = 80%；③ 由于 7 月底层 DO 为 1.7 mg/L（低于 2.0 mg/L 但未降至 0 mg/L），该水体属于低氧水体（hypoxic waterway, STB-3.F.3）。排错：B 把低氧富营养水体错标为贫营养；C 把剩余比例（1.7/8.5 = 20%）误当作降幅；D 把分母错设成了末态值 1.7（6.8/1.7 = 400%）且把 1.7 mg/L 误判为完全无氧（anoxic = 0 mg/L）。"
    }
  ],
  "environmental-science:8.6": [
    {
      "term": "Double-Jeopardy Mechanism of Thermal Pollution",
      "translation": "热污染导致水生生物窒息的双重物理与生理机制",
      "skill": "1.C",
      "rule": "升温 → 水体溶解氧下降（物理）+ 鱼类代谢耗氧上升（生理）→ 窒息/热休克。",
      "stem": "A nuclear power plant uses a once-through cooling system that withdraws cool water from a river and discharges heated water 12°C warmer back into the same river without adding any chemical contaminants or sewage. Which mechanism best explains why large numbers of native trout die downstream of the discharge pipe?",
      "clue": "discharges heated water 12°C warmer back into the same river without adding any chemical contaminants or sewage",
      "coach": "注意题干排除了化学毒物和污水，纯属升温影响。从气体在温水中的溶解度（STB-3.G.2）和变温鱼类代谢耗氧两方面切入。",
      "options": [
        "Heated water dissolves excess oxygen gas, causing oxygen toxicity in fish gills.",
        "Warmer temperatures halt cellular respiration in fish while forcing algae to stop all photosynthesis.",
        "Thermal discharge converts dissolved nitrogen gas into toxic methylmercury inside the cooling pipes.",
        "Warm water holds less dissolved oxygen than cold water while simultaneously increasing the metabolic rate and oxygen demand of ectothermic fish."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。根据 APES CED STB-3.G.1–2，水温升高使气体溶解度降低（温水比冷水溶解更少的 O₂），同时加速变温鱼类（ectotherms）的新陈代谢和细胞呼吸耗氧速率；在“溶氧供给减少 + 生理耗氧增加”的双重挤压下，需氧高的冷水鳟鱼发生热休克与窒息死亡。排错：A 彻底颠倒了温度与溶解氧的反比关系；B 错称升温会停止鱼类呼吸；C 把汞的细菌甲基化错误归因于热排水。"
    },
    {
      "term": "Applying Tolerance Data to Thermal Plume Monitoring",
      "translation": "结合实测水温与溶氧表判断受热污染冲击最重的鱼类",
      "skill": "5.C",
      "rule": "逐项比对下游实测（30°C, 7.5 mg/L）与各鱼种的温度上限及溶氧下限。",
      "stem": "Biologists measured river conditions upstream and 500 m downstream of a coal-fired power plant's cooling outfall, where temperature rose from 14°C to 30°C and dissolved oxygen dropped from 10.3 mg/L to 7.5 mg/L. Based on the physiological tolerance table below, which fish species is most severely threatened downstream of the outfall?",
      "clue": "temperature rose from 14°C to 30°C and dissolved oxygen dropped from 10.3 mg/L to 7.5 mg/L",
      "table": {
        "columns": [
          "Fish Species",
          "Maximum Tolerable Temp (°C)",
          "Minimum Required DO (mg/L)"
        ],
        "rows": [
          [
            "Brook Trout",
            "20",
            "8.0"
          ],
          [
            "Smallmouth Bass",
            "32",
            "5.5"
          ],
          [
            "Channel Catfish",
            "35",
            "4.0"
          ],
          [
            "Common Carp",
            "36",
            "2.5"
          ]
        ]
      },
      "coach": "用下游实测值（30°C、7.5 mg/L）逐行对照四种鱼的耐受限值：找出既超过温度上限又跌破最低溶氧需求的鱼种。",
      "options": [
        "Brook trout, because downstream water exceeds its 20°C thermal limit and falls below its 8.0 mg/L dissolved oxygen minimum",
        "Smallmouth bass, because 7.5 mg/L dissolved oxygen is far below its minimum requirement of 5.5 mg/L",
        "Channel catfish, because warm water completely prevents bottom-dwelling fish from digesting food",
        "Common carp, because its broad tolerance range makes it unable to survive temperatures above 25°C"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。下游水温（30°C）比溪红点鲑（Brook Trout）最高耐受温度（20°C）高出 10°C，且下游溶解氧（7.5 mg/L）低于其最低溶氧需求（8.0 mg/L），两项关键生态因子均跌出其耐受范围（range of tolerance），因此受热污染威胁最重。排错：B、C、D 中的三种温水鱼类在 30°C 与 7.5 mg/L DO 下均处于可耐受区间内（如小口黑鲈上限 32°C、最低需氧 5.5 mg/L，均未超标）。"
    },
    {
      "term": "Engineering and Ecological Mitigation of Thermal Pollution",
      "translation": "水体热污染的冷却塔与河岸遮荫缓解方案",
      "skill": "7.B",
      "rule": "工业降热选冷却塔/冷却池（先散热再循环/排放）；河岸降热选植被遮荫。",
      "stem": "A utility company must reduce thermal pollution from an existing natural gas power plant that currently discharges heated condenser water directly into a cold-water salmon stream. Which mitigation strategy would be most effective at protecting the downstream salmon habitat?",
      "clue": "reduce thermal pollution from an existing natural gas power plant that currently discharges heated condenser water",
      "coach": "辨别哪些措施真正降低排入河道的废水温度，排除仅针对空气污染、泥沙或反而加剧升温的选项。",
      "options": [
        "Installing electrostatic precipitators in the smokestack to capture particulate matter before combustion",
        "Clearing all trees along the riverbanks downstream so winds can mix the warm discharge water faster",
        "Retrofitting the plant with closed-loop cooling towers or cooling ponds to dissipate waste heat via evaporation before water is recirculated or discharged",
        "Adding chlorine disinfectant to the heated effluent pipe to kill aerobic bacteria and lower BOD"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。将直流冷却改造为闭环冷却塔（cooling towers）或人工冷却池（cooling ponds），可先通过蒸发散热把废热释放到大气中，再将接近环境水温的水循环使用或排放，从而有效避免河流升温与溶氧锐减，保护下游冷水鲑鱼栖息地。排错：A（静电除尘器）仅去除烟道气颗粒物，无法降低冷却水温；B 砍伐河岸遮荫林会让阳光直射河面，反而加剧热污染；D 加氯消毒针对病原菌，不仅不能降温，还会毒害下游鱼类。"
    }
  ],
  "environmental-science:8.7": [
    {
      "term": "Chemical Properties Driving POP Persistence and Toxicity",
      "translation": "POPs 难降解与在动物体内蓄积的分子性质",
      "skill": "1.B",
      "rule": "POPs = 人工碳基分子（难分解）+ 脂溶性（囤积于动物脂肪组织）。",
      "stem": "Which pair of chemical characteristics best explains why persistent organic pollutants (POPs) such as DDT and PCBs remain hazardous in ecosystems for decades and accumulate inside animal bodies?",
      "clue": "remain hazardous in ecosystems for decades and accumulate inside animal bodies",
      "coach": "对应题干两个结果分别找化学因：① 为什么数十年不消失（STB-3.H.1）？② 为什么能囤积在动物体内而非随尿液排走（STB-3.H.2）？",
      "options": [
        "They are naturally occurring inorganic salts that dissolve rapidly in rainwater and evaporate within hours.",
        "They are synthetic, carbon-based molecules resistant to environmental breakdown and are fat-soluble, enabling storage in organisms' fatty tissues.",
        "They are water-soluble vitamins that bacteria rapidly mineralize into harmless nitrogen gas inside animal kidneys.",
        "They are heavy radioactive metals that decay instantaneously upon exposure to sunlight and oxygen."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。根据 APES CED STB-3.H.1–2，POPs（如 DDT 和 PCBs）之所以在环境中持久存在并产生毒害，是因为它们属于人工合成的碳基分子（synthetic, carbon-based molecules），极难被自然分解，且具有脂溶性（fat-soluble），因而能够在动物脂肪组织中长期蓄积。排错：A 错称其为天然无机盐且数小时蒸发；C 错称其水溶性且易被细菌分解；D 把碳基有机污染物误当作瞬间衰变的放射性重金属。"
    },
    {
      "term": "Long-Range Atmospheric and Oceanic Transport of POPs",
      "translation": "POPs 跨纬度远距离迁移与北极极地再沉降机制",
      "skill": "1.C",
      "rule": "中低纬挥发/入水 → 风与洋流长途输送 → 极地低温凝结再沉降。",
      "stem": "Although PCBs and DDT were never manufactured or sprayed in the remote Arctic tundra, tissue biopsies of Arctic polar bears and seals consistently reveal high concentrations of both compounds. Which process best explains this observation?",
      "clue": "never manufactured or sprayed in the remote Arctic tundra, tissue biopsies of Arctic polar bears and seals consistently reveal high concentrations",
      "coach": "扣住“当地从未生产使用，极地顶级捕食者却检出高浓度”的悖论，回忆 CED STB-3.H.3 关于 POPs 空间迁移的机制。",
      "options": [
        "Arctic permafrost naturally synthesizes DDT and PCBs from decomposing tundra mosses during winter.",
        "Polar bears migrate annually to tropical agricultural fields to feed on insecticide-treated crops.",
        "Stratospheric ozone depletion chemically transforms atmospheric CO₂ directly into liquid PCBs over the North Pole.",
        "POPs resist degradation and travel long distances via atmospheric wind currents and ocean waters before being redeposited in cold polar regions."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。根据 APES CED STB-3.H.3，POPs 因难以降解且具半挥发性，可通过风力（大气环流）与水流（洋流）进行跨越数千公里的长距离输送，并在气温寒冷的极地地区凝结再沉降（冷捕集/蚱蜢效应），随后进入富含脂肪的北极海洋食物网。排错：A 违背了 POPs 为人工合成化合物的事实；B 违背北极熊食肉且栖息海冰的生态习性；C 捏造了 CO₂ 转变为 PCBs 的错误化学过程。"
    },
    {
      "term": "Evaluating Legacy POP Contamination After Regulatory Bans",
      "translation": "评估《斯德哥尔摩公约》与禁用后 POPs 底泥遗留污染",
      "skill": "7.E",
      "rule": "禁用阻止了新增排放，但高持久性使历史底泥残留仍需数十年清除或自然衰减。",
      "stem": "The United States banned the manufacture of PCBs in 1979, and the international Stockholm Convention later restricted POPs globally. Nevertheless, fish consumption advisories for PCBs remain in effect along several U.S. industrial rivers more than 40 years later. Which statement best evaluates this policy outcome?",
      "clue": "fish consumption advisories for PCBs remain in effect along several U.S. industrial rivers more than 40 years later",
      "coach": "区分“法规是否有效阻止新增排放”与“为何已禁 40 年河鱼仍含 PCBs”两个层面，紧扣 POPs 的化学持久性与底泥滞留特征。",
      "options": [
        "POPs are nonpolar and fat-soluble (lipophilic), resisting breakdown in water and accumulating inside fatty tissues rather than being excreted in urine.",
        "The bans failed completely because PCBs spontaneously regenerate from clean river water whenever dissolved oxygen exceeds 8 mg/L.",
        "The advisories remain solely because PCBs have an environmental half-life of less than 48 hours and wash away immediately after storms.",
        "Banning PCBs directly increased fish PCB levels by eliminating all decomposer bacteria from industrial riverbeds."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。禁用政策和《斯德哥尔摩公约》成功阻断了新增 PCBs 生产，但由于历史上排入工业河床底泥的 PCBs 具有极强抗降解持久性（数十年半衰期），底泥扰动与底栖摄食仍会持续将遗留 PCBs 输入鱼类食物网，因此需辅以污染底泥疏浚（dredging，如哈德逊河 CERCLA 超级基金治理）或长期食用警示。排错：B 捏造 PCBs 自发生成；C 把几十年半衰期错写成不足 48 小时；D 颠倒因果，禁产不会消灭分解菌也不会推高鱼体 PCBs。"
    }
  ],
  "environmental-science:8.8": [
    {
      "term": "Distinguishing Bioaccumulation from Biomagnification",
      "translation": "精准辨析生物富集与生物放大的定义差异",
      "skill": "1.A",
      "rule": "富集 = 单一个体生命周期内吸收囤积；放大 = 食物链高营养级单位组织浓度逐级倍增。",
      "stem": "Which statement accurately distinguishes between bioaccumulation and biomagnification in an aquatic ecosystem contaminated with PCBs?",
      "clue": "accurately distinguishes between bioaccumulation and biomagnification",
      "coach": "逐项比对两个核心尺度：① 个体内部随时间累积（Bioaccumulation）；② 跨越不同营养级的食物链倍增（Biomagnification）。",
      "options": [
        "Bioaccumulation occurs only in primary producers, whereas biomagnification occurs only in aerobic decomposer bacteria.",
        "Bioaccumulation refers to increasing toxin concentration across trophic levels, whereas biomagnification refers to toxin breakdown inside a single cell.",
        "Bioaccumulation is the buildup of fat-soluble toxins within a single organism over time, whereas biomagnification is the increase in toxin concentration per unit of body tissue at successively higher trophic levels.",
        "Bioaccumulation and biomagnification apply exclusively to water-soluble nitrates that are rapidly excreted in fish urine."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 APES CED STB-3.I.1–2，生物富集（bioaccumulation）是指活体单个生物细胞对持久或脂溶性物质的选择性吸收和浓缩；生物放大（biomagnification）则是指该物质单位生物组织中的浓度在食物链或食物网中沿越来越高的营养级逐级升高的现象。排错：A 错误限定了发生类群；B 把两者的概念完全颠倒且曲解了生物放大；D 混淆了水溶性硝酸盐（易排泄、引发富营养化而非生物放大）与脂溶性持久毒物。"
    },
    {
      "term": "Quantitative Biomagnification and Human Health Risk",
      "translation": "四级海洋食物链甲基汞生物放大计算与人体受损系统",
      "skill": "6.B",
      "rule": "4 个营养级 = 3 次传递：C₄ = 0.025 × 10³ = 25 ppm；甲基汞重创人类神经系统。",
      "stem": "In a coastal marine food chain contaminated with methylmercury, tissue concentration magnifies by a factor of 10 at each successive trophic transfer. Based on the food chain table below, what is the expected methylmercury concentration in predatory tuna, and which human body system is directly harmed by consuming high-mercury fish?",
      "clue": "tissue concentration magnifies by a factor of 10 at each successive trophic transfer",
      "table": {
        "columns": [
          "Trophic Level",
          "Organism",
          "Methylmercury Concentration (ppm)"
        ],
        "rows": [
          [
            "Level 1 (Producer)",
            "Phytoplankton",
            "0.025"
          ],
          [
            "Level 2 (Primary Consumer)",
            "Zooplankton",
            "0.25"
          ],
          [
            "Level 3 (Secondary Consumer)",
            "Anchovies",
            "2.5"
          ],
          [
            "Level 4 (Tertiary Consumer)",
            "Predatory Tuna",
            "?"
          ]
        ]
      },
      "coach": "观察表格逐级变化（0.025 → 0.25 → 2.5 → ?），再乘一次 10 即得第 4 营养级金枪鱼浓度；随后回忆 CED STB-3.J.2 指出生物放大损害人类的哪三大系统。",
      "options": [
        "25 ppm; the nervous system (along with reproductive and circulatory systems)",
        "250 ppm; the skeletal system exclusively",
        "0.0025 ppm; the digestive system through calcium deficiency",
        "10 ppm; the integumentary system solely through sunburn sensitivity"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。计算过程如下：从第 1 营养级浮游植物（0.025 ppm）经 3 次营养级传递到第 4 营养级金枪鱼，每级放大 10 倍，故 C₄ = 0.025 × 10³ = 0.025 × 1,000 = 25 ppm（也可直接由第 3 营养级凤尾鱼 2.5 ppm × 10 = 25 ppm 验证）。根据 APES CED STB-3.J.2，人类摄入生物放大的甲基汞、DDT 和 PCBs 会对神经系统（nervous）、生殖系统（reproductive）和循环系统（circulatory）造成严重伤害。排错：B 多乘了一个 10（误用 10⁴）且人体受损系统错误；C 方向算反（稀释而非放大）；D 加法而非乘法计算且系统错误。"
    },
    {
      "term": "Formulating a Testable Hypothesis on DDT Biomagnification",
      "translation": "拟定 DDT 生物放大导致猛禽蛋壳变薄的可检验科学假设",
      "skill": "4.A",
      "rule": "好假设 = 可测量自变量（猎物/组织 DDT 浓度）+ 可测量因变量（蛋壳厚度）+ 明确因果方向。",
      "stem": "Ornithologists are designing a field investigation to evaluate the ecological impact of legacy DDT contamination in coastal wetlands on breeding ospreys, which are top-carnivore fish-eating raptors. Which of the following is the best testable scientific hypothesis for this investigation?",
      "clue": "best testable scientific hypothesis for this investigation",
      "coach": "对照 APES Skill 4.A（可检验假设标准）：排除不可测量的价值判断、与 DDT 生态机制相悖的表述以及缺少变量关系的笼统陈述。",
      "options": [
        "DDT is an unethical pesticide that should never have been invented for agricultural pest control.",
        "Osprey populations nesting in wetlands with higher fish DDT concentrations will produce eggs with significantly thinner eggshells than ospreys nesting in uncontaminated reference wetlands.",
        "If wetland water contains DDT, then phytoplankton will develop thinner eggshells than predatory ospreys because producers occupy the lowest trophic level.",
        "All coastal birds everywhere will become extinct next year because pollution is harmful to the environment."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。该假设紧扣 CED STB-3.J.1（持久毒物在顶级肉食动物中生物放大导致蛋壳变薄），明确界定了可测量的对比分组（高鱼体 DDT 湿地 vs. 未污染对照湿地）、可定量测定的因变量（平均蛋壳厚度）以及清晰可证伪的预测方向，符合 APES Skill 4.A 要求。排错：A 是主观伦理观点，无法通过科学实验检验；C 违背生物学常识（浮游植物没有蛋壳，且顶级捕食者浓度高于生产者）；D 过于绝对笼统且使用了 APES 阅卷大忌词“harmful to the environment”。"
    }
  ],
  "environmental-science:8.9": [
    {
      "term": "Structural Components of a Sanitary Municipal Landfill",
      "translation": "识别卫生填埋场防止地下水渗滤污染的核心结构",
      "skill": "2.A",
      "rule": "防渗底衬（粘土/HDPE）+ 渗滤液收集管 = 阻断毒液渗入地下水。",
      "stem": "In a modern sanitary municipal landfill built under RCRA standards, which combination of structural components directly prevents toxic liquid percolating through solid waste from contaminating an underlying groundwater aquifer?",
      "clue": "directly prevents toxic liquid percolating through solid waste from contaminating an underlying groundwater aquifer",
      "coach": "精准区分填埋场五大构件的分工：哪两个部件位于垃圾堆体底部，专门截获并导走有毒渗滤液（leachate）？",
      "options": [
        "Vertical methane gas vents and a surface flare stack",
        "An open burning pit and an unlined gravel drainage trench",
        "Surface mowing equipment and a perimeter chain-link fence",
        "A compacted clay and plastic (HDPE) bottom liner paired with a leachate collection pipe system"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。根据 APES CED STB-3.K.4，市政卫生填埋场通过底部压实粘土与塑料（HDPE）防渗衬层阻挡渗滤液向下穿透，并配合渗滤液收集管网（leachate collection system）将积聚的毒液抽出送往污水处理厂，直接保护下方地下水含水层。排错：A（甲烷抽气管与火炬）用于控制气体爆炸与温室气体 CH₄；B（露天焚烧与无衬砾石沟）会直接加速毒液渗入地下水；C 与地下水防渗毫无关系。"
    },
    {
      "term": "Evaluating Trade-Offs of Solid Waste Disposal Methods",
      "translation": "基于数据表论证焚烧与填埋处置方案的利弊权衡",
      "skill": "7.D",
      "rule": "焚烧大幅减容（~80%）省地+发电，但代价是高建造成本、大气毒物排放与有毒飞灰。",
      "stem": "A densely populated island city with severe land shortages is evaluating two primary options for managing 500,000 metric tons of municipal solid waste annually. Based on the engineering comparison table below, which claim is best supported by the data?",
      "clue": "densely populated island city with severe land shortages is evaluating two primary options",
      "table": {
        "columns": [
          "Disposal Method",
          "Waste Volume Reduction (%)",
          "Land Area Required (ha/yr)",
          "Primary Air Emissions",
          "Residual Waste Output"
        ],
        "rows": [
          [
            "Sanitary Landfill",
            "0% (compacted only)",
            "12.0",
            "CH₄, CO₂, VOCs",
            "100% buried; leachate requires treatment"
          ],
          [
            "Waste-to-Energy Incinerator",
            "85%",
            "1.2",
            "CO₂, NOₓ, particulates, dioxins, Hg",
            "15% volume as toxic fly & bottom ash"
          ]
        ]
      },
      "coach": "兼顾岛城“土地极度紧缺”的约束与表格中焚烧的减容率（85%）、占地（1.2 ha/yr）及其真实环境代价（有毒飞灰与大气排放）。",
      "options": [
        "Incineration completely eliminates all solid waste outputs and air pollution, making landfills entirely unnecessary.",
        "Sanitary landfills reduce solid waste volume by 85% while generating zero methane or leachate.",
        "Incineration is advantageous for saving scarce island land by reducing waste volume by 85%, but requires strict air scrubbers and hazardous ash disposal to manage dioxins, heavy metals, and toxic ash.",
        "Dumping municipal waste and used rubber tires directly into coastal waters avoids all ecological harm while saving 100% of land area."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。表格数据直接支持这一综合权衡判断：焚烧将垃圾体积缩减 85%，年占地从 12.0 ha 降至 1.2 ha，极其契合土地稀缺岛城的需求；但同时产生含二噁英、汞与颗粒物的烟气以及占原体积 15% 的有毒飞灰与底灰（CED STB-3.L.2），因此必须配套烟气洗涤/过滤装置与安全灰渣填埋。排错：A 忽视了 15% 有毒灰渣与空气排放；B 与表格中填埋 0% 减容且产生 CH₄/渗滤液的数据完全相反；D 违背 STB-3.L.3–4（海洋倾废导致塑料垃圾带与海洋生物缠绕吞食，废轮胎滋生蚊媒）。"
    },
    {
      "term": "E-Waste Groundwater Hazards and Hazardous Waste Legislation",
      "translation": "电子垃圾重金属渗滤风险与 RCRA/CERCLA 法规匹配",
      "skill": "1.C",
      "rule": "电子垃圾含 Pb/Hg → 渗滤污染地下水；现行危废全程监管与填埋标准 = RCRA。",
      "stem": "Millions of obsolete cell phones, televisions, and laptop computers are discarded annually. Why does disposing of e-waste in unlined municipal dumps pose a severe water-quality threat, and which U.S. federal law establishes 'cradle-to-grave' regulation for hazardous waste and standards for municipal landfills?",
      "clue": "disposing of e-waste in unlined municipal dumps pose a severe water-quality threat, and which U.S. federal law",
      "coach": "分两半定位：① 电子垃圾含哪些会渗入地下水的有害物质（STB-3.K.3 / 3.M.4）？② 哪部美国必考环保法规定危废“从摇篮到坟墓”追踪及现代填埋场标准？",
      "options": [
        "E-waste releases nitrate fertilizers that cause algal blooms; regulated by the Montreal Protocol.",
        "E-waste contains hazardous heavy metals such as lead and mercury that can leach into groundwater; regulated by the Resource Conservation and Recovery Act (RCRA).",
        "E-waste rapidly composts into acidic ozone gas; regulated by the Convention on International Trade in Endangered Species (CITES).",
        "E-waste blocks atmospheric methane absorption; regulated exclusively by the Delaney Clause."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。根据 APES CED STB-3.K.3 与 STB-3.M.4，电子垃圾（e-waste）含有铅（Pb）、汞（Hg）和镉（Cd）等有毒重金属，若在无防渗层的垃圾场随意弃置，会随雨水渗滤进入地下水源；美国《资源保护与回收法》（RCRA）正是负责危废“从摇篮到坟墓（cradle-to-grave）”全生命周期监管与现代市政卫生填埋场标准的核心法规。排错：A 混淆了电子垃圾成分与保护臭氧层的《蒙特利尔议定书》；C 错误引用《濒危野生动植物种国际贸易公约》（CITES）；D 错误引用限制食品致癌添加剂的《德莱尼条款》。"
    }
  ],
  "environmental-science:8.10": [
    {
      "term": "Benefits and Drawbacks of Recycling and Composting",
      "translation": "回收利用与有机堆肥的生态效益与缺点辨析",
      "skill": "7.C",
      "rule": "回收降矿产需求但耗能费钱；堆肥产有机肥但有异味与鼠患；Reduce 居 3R 首位。",
      "stem": "A municipal sustainability board compares curbside recycling and community composting programs as part of a zero-waste initiative. Which statement accurately describes a major benefit and a major drawback of one of these waste reduction methods?",
      "clue": "accurately describes a major benefit and a major drawback of one of these waste reduction methods",
      "coach": "逐项核对 CED STB-3.M.2（回收利弊）与 STB-3.M.3（堆肥利弊），剔除把优点与缺点写反或违背事实的选项。",
      "options": [
        "Composting converts organic food scraps, paper, and yard waste into nutrient-rich fertilizer while diverting waste from landfills, but poorly managed sites can generate odor and attract rodents.",
        "Recycling requires zero energy or financial investment, but it increases global mining demand for virgin metal ores.",
        "Composting breaks down discarded plastic bottles and heavy metals from electronics into clean drinking water, but produces large amounts of stratospheric ozone.",
        "Recycling is always more environmentally effective than reducing consumption because reprocessing scrap uses negative energy."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 APES CED STB-3.M.3，堆肥将食物残渣、纸张和园林废弃物分解为可作肥料的腐殖质并大幅减少填埋量，但其常见缺点是产生异味（odor）和招引鼠类（rodents）。排错：B 彻底颠倒了回收的利弊（实际上回收降低原生矿产需求，却耗能且成本高，STB-3.M.2）；C 错称堆肥能降解塑料和电子垃圾重金属；D 违背 3R 优先级（源头减量 Reduce 优于回收，且回收不可能使用负能量）。"
    },
    {
      "term": "Calculating Municipal Waste Diversion and Tipping Fee Savings",
      "translation": "城市垃圾回收堆肥分流总量与填埋费节省计算",
      "skill": "6.B",
      "rule": "分流总量 = 总 MSW × (回收% + 堆肥%)；节省经费 = 分流总量 × 单吨填埋费。",
      "stem": "A city generates 250,000 metric tons of municipal solid waste (MSW) each year and currently pays a landfill tipping fee of $60 per metric ton. If the city expands programs that divert 24% of total MSW to recycling and an additional 16% of total MSW to municipal composting, how many metric tons of waste are diverted from the landfill annually, and how much does the city save in landfill tipping fees?",
      "clue": "divert 24% of total MSW to recycling and an additional 16% of total MSW to municipal composting",
      "coach": "两步走：① 将 24% 与 16% 相加得到总分流百分比（40%），乘以 250,000 metric tons；② 将分流吨数乘以 $60/metric ton 算出年省费用。",
      "options": [
        "40,000 metric tons diverted; $2,400,000 saved",
        "60,000 metric tons diverted; $3,600,000 saved",
        "150,000 metric tons diverted; $9,000,000 saved",
        "100,000 metric tons diverted; $6,000,000 saved"
      ],
      "correct": 3,
      "explanation": "正确答案选 D。精确计算过程如下：① 总分流比例 = 24%（回收）+ 16%（堆肥）= 40% = 0.40；② 年分流垃圾量 = 250,000 metric tons × 0.40 = 100,000 metric tons；③ 节省的填埋倾倒费 = 100,000 metric tons × ($60 / metric ton) = $6,000,000。排错：A 仅算了堆肥的 16%（40,000 吨）；B 仅算了回收的 24%（60,000 吨）；C 算成了剩余仍需送往填埋场的 60%（150,000 吨）。"
    },
    {
      "term": "Landfill Gas-to-Energy and E-Waste Mitigation Strategies",
      "translation": "填埋甲烷发电、封场公园修复与电子垃圾回收缓解策略",
      "skill": "7.B",
      "rule": "填埋 CH₄ 燃烧驱动涡轮发电（减甲烷+产能），电子垃圾复用/回收阻止 Pb/Hg 渗入地下水。",
      "stem": "A county is closing an aging municipal landfill and simultaneously upgrading its solid waste plan to address hazardous e-waste. Which pair of mitigation strategies aligns best with sustainable landfill management and e-waste reduction?",
      "clue": "closing an aging municipal landfill and simultaneously upgrading its solid waste plan to address hazardous e-waste",
      "coach": "分别匹配两个目标：① 封场填埋场如何利用甲烷并修复土地（STB-3.M.5–6）；② 电子垃圾如何避免铅和汞污染地下水（STB-3.M.4）。",
      "options": [
        "Puncturing the landfill bottom liner to accelerate water drainage while crushing old computers directly into unlined trenches",
        "Venting landfill methane directly into the atmosphere to cool the troposphere while burning cell phones in open residential backyards",
        "Capturing landfill methane gas to combust in turbines for electricity and capping the site for park restoration, while expanding e-waste reuse and certified recycling to prevent lead and mercury leaching",
        "Halting all composting programs so more food waste enters the landfill and banning the reuse of refurbished laptops"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 APES CED STB-3.M.4–6，收集填埋场厌氧分解产生的甲烷燃烧驱动涡轮机发电，可将强温室气体 CH₄ 转化为 CO₂ 并产出电能，封场覆土则可将旧填埋场修复为公园绿地；同时推进电子垃圾（e-waste）重用与规范回收，能防止铅（Pb）和汞（Hg）渗入地下水。排错：A 刺穿底衬与填埋电脑将直接造成地下水重金属严重污染；B 直排 CH₄ 剧烈加剧温室效应且露天焚烧电子垃圾释放剧毒二噁英与重金属；D 做法与减废目标背道而驰。"
    }
  ],
  "environmental-science:8.11": [
    {
      "term": "Matching Sewage Treatment Stages to Processes",
      "translation": "匹配市政污水处理一级、二级、三级与消毒工艺",
      "skill": "2.A",
      "rule": "一级物理筛沉 → 二级生物曝气细菌降 BOD → 三级化学/生态除残余氮磷 → 氯/臭氧/UV 消毒。",
      "stem": "In a schematic diagram of a municipal sewage treatment plant, Tank 1 uses metal bar screens and gravity settling, Tank 2 bubbles compressed air through wastewater containing aerobic bacteria, Tank 3 passes effluent through a constructed wetland to strip nitrates and phosphates, and Tank 4 exposes effluent to ultraviolet (UV) lamps. Which sequence correctly identifies these four stages?",
      "clue": "Tank 1 uses metal bar screens and gravity settling, Tank 2 bubbles compressed air through wastewater containing aerobic bacteria",
      "coach": "按 CED STB-3.N.1–4 逐池配对：格栅沉淀 = ？曝气细菌 = ？湿地除氮磷 = ？紫外灯 = ？",
      "options": [
        "Tank 1: Secondary; Tank 2: Primary; Tank 3: Disinfection; Tank 4: Tertiary",
        "Tank 1: Primary treatment; Tank 2: Secondary treatment; Tank 3: Tertiary treatment; Tank 4: Disinfection",
        "Tank 1: Tertiary treatment; Tank 2: Disinfection; Tank 3: Primary treatment; Tank 4: Secondary treatment",
        "Tank 1: Disinfection; Tank 2: Tertiary treatment; Tank 3: Secondary treatment; Tank 4: Primary treatment"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。对照 APES CED STB-3.N.1–4：① Tank 1 使用格栅与重力沉淀去除大块杂物与固废，为一级物理处理（Primary treatment）；② Tank 2 曝气供氧促进好氧细菌分解有机物，为二级生物处理（Secondary treatment）；③ Tank 3 利用人工湿地生态去除残留硝酸盐和磷酸盐，为三级深度处理（Tertiary treatment）；④ Tank 4 经紫外线照射杀灭病原细菌，为出水消毒（Disinfection）。其余 A、C、D 均将四个工艺阶段的顺序错乱。"
    },
    {
      "term": "Role of Aeration in Secondary Sewage Treatment",
      "translation": "二级污水处理中曝气供氧的生态与工程作用",
      "skill": "1.C",
      "rule": "曝气供氧 → 加速好氧细菌分解有机废物 → 大幅削减出水 BOD，保护下游河流溶氧。",
      "stem": "During secondary treatment at a municipal wastewater facility, operators continuously pump air into large aeration tanks filled with sewage and activated sludge. Why is aeration critical to protecting the downstream river ecosystem?",
      "clue": "continuously pump air into large aeration tanks filled with sewage and activated sludge",
      "coach": "思考曝气池中“氧气”供给的是哪类微生物？如果在厂内不先消化掉有机物，排进河里会发生什么（联动 Topic 8.5 氧垂曲线）？",
      "options": [
        "Aeration supplies oxygen that accelerates aerobic bacterial decomposition of organic matter into CO₂ and settling sludge inside the plant, sharply lowering effluent BOD before river discharge.",
        "Aeration kills 100% of pathogenic bacteria instantly by oxidizing them into ozone, eliminating the need for disinfection.",
        "Aeration physically filters out plastic bottles and large gravel pieces that passed through primary screens.",
        "Aeration lowers water temperature by 20°C so dissolved heavy metals freeze and float to the surface."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 APES CED STB-3.N.2，二级处理中对反应池进行曝气（aeration）是为了向好氧细菌提供充足氧气，显著加快其将有机废物分解为 CO₂ 与可沉淀无机污泥的速率，从而在污水入河前大幅削减生化需氧量（BOD），防止受纳河流出现低氧死区。排错：B 误把曝气当成臭氧杀菌消毒（曝气是培养好氧菌而非杀菌）；C 描述的是一级物理格栅；D 捏造了曝气结冰除重金属的错误机制。"
    },
    {
      "term": "Diagnosing Eutrophication Downstream of a Secondary Plant",
      "translation": "二级污水出水仍引发富营养化时的三级处理升级评估",
      "skill": "7.F",
      "rule": "二级除 BOD 却留氮磷 → 引发海湾藻华 → 必须加装三级脱氮除磷，而非盲目加氯。",
      "stem": "A coastal town operates a sewage plant with primary screening, secondary aeration, and final chlorine disinfection. Although effluent BOD and fecal coliform counts meet legal limits, nearby bay waters still suffer recurring summer algal blooms and hypoxia. Which upgrade would most effectively solve this specific problem?",
      "clue": "effluent BOD and fecal coliform counts meet legal limits, nearby bay waters still suffer recurring summer algal blooms and hypoxia",
      "coach": "注意两点线索：BOD 和大肠菌群都已达标（说明一级、二级和消毒运转正常），唯独海湾仍在暴发藻华——水中还剩什么导致藻华？哪一级工艺专治它？",
      "options": [
        "Doubling the dose of chlorine gas during final disinfection to dissolve excess algae in the bay",
        "Removing the aeration blowers from secondary treatment so anaerobic microbes convert sewage into methane",
        "Adding finer metal grates to primary treatment to trap dissolved nitrate ions physically",
        "Secondary aerobic treatment removes BOD organic waste but leaves dissolved nitrates and phosphates that drive downstream eutrophication."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。虽然二级处理大幅降低了有机 BOD、氯消毒控制了病原菌，但常规一、二级工艺难以有效去除溶解在水中的无机营养盐（NO₃⁻ 与 PO₄³⁻），排入海湾后仍会诱发藻华与低氧；加装三级处理（tertiary treatment, STB-3.N.3），利用生物脱氮除磷、化学沉淀或人工湿地去除残余营养盐，才能从根本上遏制下游富营养化。排错：A 加倍投氯不能去除氮磷且会毒杀海湾水生生物；B 停掉曝气会导致 BOD 飙升雪上加霜；C 物理金属格栅只能拦大块固体，绝不可能截留分子态溶解硝酸根离子。"
    }
  ],
  "environmental-science:8.12": [
    {
      "term": "Comparing Acute Toxicity from LD₅₀ Data",
      "translation": "基于 LD₅₀ 数据表判别最毒农药并计算相对毒性倍数",
      "skill": "5.C",
      "rule": "最小 LD₅₀ = 毒性最强；毒性倍数 = LD₅₀(低毒) ÷ LD₅₀(高毒)。",
      "stem": "An agricultural agency evaluates the oral rat LD₅₀ values of four candidate insecticides before approving one for commercial use. Based on the data table, which chemical is the most acutely toxic, and how many times more toxic is it than Chemical Z?",
      "clue": "which chemical is the most acutely toxic, and how many times more toxic is it than Chemical Z",
      "table": {
        "columns": [
          "Candidate Insecticide",
          "Oral Rat LD₅₀ (mg/kg)"
        ],
        "rows": [
          [
            "Chemical W",
            "180"
          ],
          [
            "Chemical X",
            "12"
          ],
          [
            "Chemical Y",
            "950"
          ],
          [
            "Chemical Z",
            "60"
          ]
        ]
      },
      "coach": "先利用“LD₅₀ 越小毒性越强”锁定最毒物质，再用 Chemical Z 的 LD₅₀（60 mg/kg）除以该物质的 LD₅₀ 计算相对倍数。",
      "options": [
        "Chemical Y is the most toxic; it is 15.8 times more toxic than Chemical Z.",
        "Chemical Y is the most toxic; it is 79.2 times more toxic than Chemical Z.",
        "Chemical X is the most toxic; it is 5 times more acutely toxic than Chemical Z.",
        "Chemical X is the most toxic; it is 48 times more acutely toxic than Chemical Z."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。根据 APES CED EIN-3.A.1 与毒理学反比法则，LD₅₀ 越小表示杀灭 50% 种群所需剂量越少、急性毒性越强。表格中 Chemical X 的 LD₅₀ 最低（12 mg/kg），因此急性毒性最强；与 Chemical Z（60 mg/kg）相比，相对毒性倍数 = 60 / 12 = 5 倍。排错：A 和 B 掉入把最大数值（950 mg/kg，实际毒性最低）误当成最毒物质的经典陷阱；D 把除法算成了减法（60 − 12 = 48）。"
    },
    {
      "term": "Scaling LD₅₀ by Body Mass and Unit Conversion",
      "translation": "结合生物体重与毫克-克换算求解半数致死总质量",
      "skill": "6.B",
      "rule": "总质量 (g) = LD₅₀ (mg/kg) × 体重 (kg) × (1 g / 1,000 mg)。",
      "stem": "A commercial rodenticide has an oral LD₅₀ of 25 mg/kg in mammals. Assuming equivalent sensitivity, what total mass of this rodenticide, in grams, would correspond to the LD₅₀ for a 60 kg mammal?",
      "clue": "oral LD₅₀ of 25 mg/kg in mammals. Assuming equivalent sensitivity, what total mass of this rodenticide, in grams, would correspond to the LD₅₀ for a 60 kg mammal",
      "coach": "先将 25 mg/kg 乘以体重 60 kg 算出总毫克数（mg），再牢记题干要求的最终单位是 grams（克），除以 1,000 完成单位转换。",
      "options": [
        "0.15 g",
        "1.5 g",
        "15 g",
        "1,500 g"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。分步量纲计算如下：① 总毫克剂量 = (25 mg / kg) × 60 kg = 1,500 mg；② 转换为克 = 1,500 mg × (1 g / 1,000 mg) = 1.5 g。排错：A 多除以了一个 10；C 少除以了一个 10；D 忘记将 mg 换算为 g（1,500 是毫克数而非克数）。"
    },
    {
      "term": "Selecting the Correct Dimensional Analysis Setup for LD₅₀",
      "translation": "甄别 LD₅₀ 体重与克单位换算的正确量纲算式（Skill 6.A）",
      "skill": "6.A",
      "rule": "逐项消去 kg 与 mg，确保最终分子精准留下 g，且换算比 1 g = 1,000 mg 不倒置。",
      "stem": "A toxicologist wants to calculate the total mass, in grams, of an herbicide with an LD₅₀ of 50 mg/kg required to equal the LD₅₀ dose for a 70 kg adult human (assuming identical sensitivity). Which mathematical setup correctly yields the answer in grams?",
      "clue": "Which mathematical setup correctly yields the answer in grams",
      "coach": "逐个检验四个算式的单位约分：目标是约掉 kg 和 mg，仅留下 g；同时确认 1 g 等于 1,000 mg 而不是反过来。",
      "options": [
        "(50 mg / 1 kg) × 70 kg × (1 g / 1,000 mg)",
        "(50 mg / 1 kg) × 70 kg × (1,000 g / 1 mg)",
        "(50 mg / 1 kg) ÷ 70 kg × (1 g / 1,000 mg)",
        "(1 kg / 50 mg) × 70 kg × (1 g / 1,000 mg)"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。检验单位约分：(50 mg / 1 kg) × 70 kg × (1 g / 1,000 mg) 中，kg 与 kg 约去，mg 与 mg 约去，最终精确留下单位 g，计算结果为 3,500 / 1,000 = 3.5 g。排错：B 把转换因子倒置成 1,000 g / 1 mg（放大了 100 万倍）；C 用体重去除了 LD₅₀，无法消去 kg；D 把 LD₅₀ 倒置为 1 kg / 50 mg，导致单位变成 kg²·g / mg²，量纲完全错误。"
    }
  ],
  "environmental-science:8.13": [
    {
      "term": "Evaluating Threshold and LD₅₀ from a Dose-Response Curve",
      "translation": "读图提取剂量-反应曲线的阈值、LD₅₀ 与监管启示",
      "skill": "5.E",
      "rule": "曲线起翘点 = Threshold（10 mg/kg）；纵轴 50% 对应横轴 = LD₅₀（40 mg/kg）；安全限值须远低于阈值。",
      "stem": "The dose-response curve shows percentage mortality in a laboratory rat population exposed to varying oral doses of an industrial solvent. Based on the graph, which interpretation of the threshold dose, LD₅₀, and regulatory implications is most accurate?",
      "clue": "interpretation of the threshold dose, LD₅₀, and regulatory implications is most accurate",
      "figure": "apes-fig-dose-response",
      "coach": "按三步读图：① 曲线从哪个剂量开始离开 0% 死亡率（Threshold）？② 纵轴 50% 死亡率水平向右对应横轴多少 mg/kg（LD₅₀）？③ 人类安全标准应该设在 LD₅₀ 还是远低于阈值？",
      "options": [
        "The threshold dose is 40 mg/kg, the LD₅₀ is 80 mg/kg, and regulatory standards should set daily human exposure right at 40 mg/kg.",
        "The threshold dose is 75 mg/kg, the LD₅₀ is 10 mg/kg, and 50% of the population dies whenever dose stays below 10 mg/kg.",
        "The curve indicates a non-threshold linear carcinogen with an LD₅₀ of 100 mg/kg and zero mortality at 40 mg/kg.",
        "The threshold dose is 10 mg/kg (below which no mortality is observed), the LD₅₀ is 40 mg/kg, and human exposure limits should be set well below 10 mg/kg using a conservative safety factor."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。读 S 型剂量-反应曲线可得：① 在 0–10 mg/kg 区间死亡率为 0%，于 10 mg/kg 处曲线起翘，故阈值剂量（Threshold）= 10 mg/kg；② 从纵轴 50% mortality 水平向右交曲线再向下读横轴，得 LD₅₀ = 40 mg/kg；③ 在 70–80 mg/kg 左右达到 100% 死亡。为防范种间差异与敏感人群（儿童/孕妇）风险，人类安全暴露限值须在阈值（10 mg/kg）基础上再除以安全系数（设在远低于 10 mg/kg）。排错：A 把 LD₅₀ 错当阈值、把全致死点错当 LD₅₀，且错把安全限值设在半数致死点；B 彻底颠倒了阈值与 LD₅₀；C 错将该带阈值的 S 型曲线判为过原点无阈值直线。"
    },
    {
      "term": "Comparing Two Toxins on Dose-Response Axes",
      "translation": "同轴双剂量-反应曲线的毒性强度与斜率安全边际比较",
      "skill": "5.B",
      "rule": "曲线偏左（LD₅₀ 更小）= 急性毒性更强；斜率越陡 = 剂量微增即迅速冲向 100% 死亡。",
      "stem": "When plotted on the same dose-response axes, Substance P has a threshold of 5 mg/kg, an LD₅₀ of 15 mg/kg, and reaches 100% mortality at 25 mg/kg; Substance Q has a threshold of 30 mg/kg, an LD₅₀ of 90 mg/kg, and reaches 100% mortality at 180 mg/kg. Which statement accurately compares the two substances?",
      "clue": "Substance P has a threshold of 5 mg/kg, an LD₅₀ of 15 mg/kg, and reaches 100% mortality at 25 mg/kg",
      "coach": "对比两者的相对位置（15 mg/kg vs. 90 mg/kg）与跨度宽度（25 − 5 = 20 mg/kg 陡坡 vs. 180 − 30 = 150 mg/kg 缓坡），算出相对毒性倍数 90 ÷ 15。",
      "options": [
        "Substance Q is 6 times more acutely toxic than Substance P because its LD₅₀ is 6 times larger.",
        "Both substances have identical acute toxicity because both eventually reach 100% mortality.",
        "Substance P is 6 times more acutely toxic than Substance Q and exhibits a steeper slope, meaning small dose increases above its threshold rapidly drive mortality to 100%.",
        "Substance P is less hazardous than Substance Q because its curve lies farther to the right on the dose axis."
      ],
      "correct": 2,
      "explanation": "正确答案选 C。物质 P 的 LD₅₀ 为 15 mg/kg，位于物质 Q（90 mg/kg）的左侧，因而 P 的急性毒性是 Q 的 90 / 15 = 6 倍；此外，P 从 0% 死亡（5 mg/kg）飙升至 100% 死亡（25 mg/kg）仅跨度 20 mg/kg，斜率远陡于 Q（跨度 150 mg/kg），说明 P 的安全容错区间极窄，小幅加量即可造成灾难性死亡。排错：A 把大 LD₅₀ 误判为高毒性；B 忽视了达到同等死亡率所需剂量的 6 倍差距；D 颠倒了曲线左右位置（小剂量位于左侧而非右侧）。"
    },
    {
      "term": "Non-Threshold Models, Delaney Clause, and Synergistic Effects",
      "translation": "无阈值致癌模型、《德莱尼条款》与多污染物协同效应",
      "skill": "1.C",
      "rule": "致癌物常按无阈值线性评估（《德莱尼条款》零容忍）；协同效应 = 联合风险远大于单独风险之和。",
      "stem": "Epidemiological data show that workers exposed to asbestos alone have an elevated risk of lung cancer, smokers without asbestos exposure also have an elevated risk, and workers who both smoke and inhale asbestos experience a lung cancer rate far greater than the sum of the two individual risks. Furthermore, U.S. food safety regulators apply a zero-tolerance non-threshold standard to carcinogenic food additives. Which concepts correctly describe these two situations?",
      "clue": "experience a lung cancer rate far greater than the sum of the two individual risks",
      "coach": "分两段锁定专有名词：① 联合风险“远大于两者单独风险之和”是什么毒理交互效应？② 哪部美国必考条款对食品致癌添加剂实行零容忍？",
      "options": [
        "Antagonistic interaction and the Clean Water Act",
        "Synergistic interaction and the Delaney Clause",
        "Additive threshold response and the Kyoto Protocol",
        "Thermal shock response and the Endangered Species Act"
      ],
      "correct": 1,
      "explanation": "正确答案选 B。石棉与吸烟联合造成的肺癌风险远大于两者单独风险之和，称为协同效应（synergistic interaction）；美国《食品、药品和化妆品法》中的《德莱尼条款》（Delaney Clause）是 APES 必考十大法案之一，规定禁止任何在动物或人类中被证实致癌的食品添加剂，体现了致癌物无安全阈值的零容忍原则。排错：A 把协同错写成拮抗（风险小于之和）且错配《清洁水法》；C 把协同错写成简单相加且错配《京都议定书》；D 两项概念均与题干无关。"
    }
  ],
  "environmental-science:8.14": [
    {
      "term": "Matching Environmental Pollutants to Human Health Issues",
      "translation": "精准配对污水、石棉、对流层臭氧与对应人类疾病",
      "skill": "1.A",
      "rule": "未处理污水 → 痢疾；石棉 → 间皮瘤；对流层 O₃ → 呼吸系统疾病与肺功能下降。",
      "stem": "Which row accurately pairs three major environmental pollutants with the human health conditions specifically linked to them in environmental science?",
      "clue": "accurately pairs three major environmental pollutants with the human health conditions",
      "coach": "逐项核对 CED EIN-3.C.2（痢疾）、EIN-3.C.3（间皮瘤）与 EIN-3.C.4（对流层臭氧肺功能损伤），排除任何一项错配的选项。",
      "options": [
        "Untreated sewage in rivers → dysentery; asbestos fibers → mesothelioma; elevated tropospheric ozone (O₃) → respiratory problems and reduced lung function",
        "Untreated sewage in rivers → mesothelioma; asbestos fibers → dysentery; elevated tropospheric ozone (O₃) → skin cancer from UVB radiation",
        "Elevated tropospheric ozone (O₃) → dysentery; untreated sewage in rivers → asthma; asbestos fibers → cholera",
        "Asbestos fibers → malaria; untreated sewage in rivers → eggshell thinning; elevated tropospheric ozone (O₃) → mesothelioma"
      ],
      "correct": 0,
      "explanation": "正确答案选 A。严格对应 APES CED EIN-3.C.2–4：① 河流中未经处理的污水传播病原体引起痢疾（dysentery）；② 吸入石棉纤维主要引发间皮瘤（mesothelioma）；③ 高浓度对流层臭氧（tropospheric O₃）引发呼吸道炎症、哮喘并损害整体肺功能。排错：B 把污水和石棉对应疾病对调且混淆了平流层臭氧损耗（UVB 皮肤癌）与对流层臭氧；C 与 D 的三项配对均严重张冠李戴。"
    },
    {
      "term": "Epidemiological Challenges in Proving Pollutant Causation",
      "translation": "人类多污染物复合暴露造成因果归因困难的研究方法分析",
      "skill": "4.C",
      "rule": "人类同时暴露于多种化学物、空气水体污染与生活混杂变量，且不可做人体投毒对照实验。",
      "stem": "Public health researchers investigating elevated asthma and cancer rates near an industrial corridor struggle to prove conclusively that a single factory's chemical emissions are the sole cause of residents' illnesses. Which research limitation best explains why establishing definitive cause-and-effect between one pollutant and human health issues is so difficult?",
      "clue": "why establishing definitive cause-and-effect between one pollutant and human health issues is so difficult",
      "coach": "紧扣 CED EIN-3.C.1 与 APES Skill 4.C（研究方法局限性）：现实世界中的居民每天只接触这一家工厂的单一化学物质吗？",
      "options": [
        "Human populations have identical genetic makeup, making statistical comparisons between neighborhoods impossible.",
        "Environmental pollutants break down instantaneously upon entering the human bloodstream, leaving zero biological effects.",
        "Researchers can easily isolate one pollutant by randomly exposing half of a town's children to toxic doses in a double-blind clinical trial.",
        "Humans are simultaneously exposed to a wide variety of chemicals, air and water pollutants, and lifestyle confounders over long periods, making it difficult to isolate the effect of a single substance."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。根据 APES CED EIN-3.C.1，由于人类在日常生活中同时暴露于多种不同的化学物质和污染物（以及吸烟、饮食、职业等混杂因素且许多疾病潜伏期长达数十年），科研人员极难在观察性流行病学中确立单一污染物与人类疾病之间的绝对因果关系。排错：A 违背人类遗传多样性常识；B 违背毒物蓄积与生理损伤事实；C 严重违背科研伦理——绝不允许故意让儿童暴露于毒物进行对照临床试验。"
    },
    {
      "term": "Public Health Interventions and U.S. Environmental Laws",
      "translation": "匹配防治痢疾、对流层臭氧伤肺与石棉间皮瘤的政策与工程方案",
      "skill": "7.B",
      "rule": "防痢疾 = 污水处理/消毒（CWA/SDWA）；控地面 O₃ = 削减 NOₓ 与 VOCs（CAA）；防石棉 = 安全封装/专业清除。",
      "stem": "A rapidly growing city faces high rates of waterborne dysentery in informal riverside settlements and frequent summer asthma hospitalizations during smog advisories. Which combined strategy most directly addresses the root environmental causes of both health problems?",
      "clue": "waterborne dysentery in informal riverside settlements and frequent summer asthma hospitalizations during smog advisories",
      "coach": "分别对症下药：① 水传痢疾的根源是原污水入河与缺安全饮水；② 夏季烟雾哮喘的根源是 NOₓ + VOCs 光化学生成的对流层臭氧（O₃）。",
      "options": [
        "Spraying broad-spectrum organochlorine insecticides along riverbanks and raising coal-plant smokestacks to disperse smog",
        "Tearing out intact asbestos pipe insulation without containment and draining nearby wetlands",
        "Expanding municipal sewage collection, treatment, and drinking-water disinfection to eliminate untreated sewage, while cutting vehicle NOₓ and VOC emissions to lower tropospheric ozone",
        "Replacing all urban cooling towers with once-through river cooling and banning home composting bins"
      ],
      "correct": 2,
      "explanation": "正确答案选 C。建设市政污水收集处理与出水/饮水消毒体系（遵循 CWA 与 SDWA 原则）直接阻断未处理污水进入河流及饮用水源，从而根除痢疾；同时削减机动车与工业 NOₓ 和 VOCs 排放（遵循 CAA 原则）可减少光化学烟雾中对流层臭氧（O₃）生成，直接减轻夏季哮喘和肺功能损伤。排错：A 喷杀虫剂无助于杀灭污水痢疾病原体且加高烟囱无法削减臭氧前体物；B 违规拆石棉会额外制造间皮瘤危害；D 会加剧热污染与填埋甲烷，与两项健康问题均无益。"
    }
  ],
  "environmental-science:8.15": [
    {
      "term": "Climate-Driven Poleward Expansion of Vector-Borne Diseases",
      "translation": "气候变暖驱动赤道气候扩张与蚊媒传染病向温带蔓延",
      "skill": "2.B",
      "rule": "全球变暖 → 赤道暖湿气候带向南北拓展 → 蚊媒与疟疾/寨卡/西尼罗河侵入亚热带和温带。",
      "stem": "Climate models project that as global average temperatures rise over the next 50 years, equatorial-type warm, humid climate zones will expand farther north and south into regions that are currently subtropical or temperate. Which public health consequence is best predicted by this geographic shift?",
      "clue": "equatorial-type warm, humid climate zones will expand farther north and south into regions that are currently subtropical or temperate",
      "coach": "紧扣 CED EIN-3.D.3，思考温度与湿度带向两极移动会如何改变蚊虫等病媒生物（vectors）的存活纬度与新发传染病分布。",
      "options": [
        "Vector-borne diseases will disappear globally because mosquitoes cannot reproduce at temperatures above 20°C.",
        "Pathogens and insect vectors—such as mosquitoes carrying malaria, Zika, and West Nile virus—will expand into higher-latitude subtropical and temperate areas where these diseases were previously rare or absent.",
        "Waterborne cholera will instantly mutate into an airborne cancer caused by stratospheric ozone depletion.",
        "Temperate countries will become completely immune to all infectious diseases because pathogens cannot exist in visibly sanitary environments."
      ],
      "correct": 1,
      "explanation": "正确答案选 B。根据 APES CED EIN-3.D.3，随着赤道型气候带向南北扩张进入目前的亚热带与温带气候区，温暖无霜期延长使蚊虫等传播媒介（vectors）以及疟疾、寨卡病毒、西尼罗河病毒等传染病得以扩展并定殖到以往从未流行过的高纬度区域。排错：A 颠倒了蚊虫的喜暖生态习性（蚊虫在 20–30°C 繁殖最旺盛）；C 捏造霍乱突变为臭氧致癌；D 违背 EIN-3.D.2（即使外观洁净的环境中病原体同样可以存在与传播）。"
    },
    {
      "term": "Classifying CED Infectious Diseases by Pathogen and Transmission",
      "translation": "依据数据表辨识八大 CED 必考传染病的病原体与传播途径",
      "skill": "5.A",
      "rule": "疟疾=寄生虫+蚊；霍乱=细菌+污水；寨卡=病毒+蚊/性接触；肺结核=细菌+飞沫；MERS=病毒+动物传人。",
      "stem": "An epidemiologist compiles a reference table of four major infectious diseases tracked by global health agencies. Which row in the table contains an INCORRECT pairing of pathogen type and primary transmission route?",
      "clue": "Which row in the table contains an INCORRECT pairing of pathogen type and primary transmission route",
      "table": {
        "columns": [
          "Disease",
          "Pathogen Type",
          "Primary Transmission Route"
        ],
        "rows": [
          [
            "Row 1: Tuberculosis (TB)",
            "Bacterium",
            "Inhaling bacteria from respiratory droplets/bodily fluids of an infected person"
          ],
          [
            "Row 2: Malaria",
            "Parasite (protist)",
            "Bites from infected mosquitoes (most prevalent in sub-Saharan Africa)"
          ],
          [
            "Row 3: Zika",
            "Virus",
            "Bites from infected mosquitoes and through sexual contact"
          ],
          [
            "Row 4: Cholera",
            "Virus",
            "Bites from infected fleas carried by urban rodents"
          ]
        ]
      },
      "coach": "逐行核查 CED EIN-3.D.5–12 的精确定义，找出哪一行把霍乱（Cholera）与鼠疫（Plague）的病原体和传播方式完全张冠李戴了！",
      "options": [
        "Row 1 (Tuberculosis), because tuberculosis is a mosquito-borne virus rather than an airborne bacterium.",
        "Row 2 (Malaria), because malaria is a bacterial infection transmitted solely by drinking untreated river water.",
        "Row 3 (Zika), because Zika cannot be transmitted by mosquitoes or sexual contact.",
        "Row 4 (Cholera), because cholera is a bacterial disease contracted from sewage-contaminated water, whereas flea bites transmit the bacterial disease plague."
      ],
      "correct": 3,
      "explanation": "正确答案选 D。Row 4 存在双重错误：根据 APES CED EIN-3.D.12，霍乱（Cholera）是由受污染水源（infected water）传播的细菌性疾病（Vibrio cholerae），并非病毒也不是跳蚤传播；经受感染跳蚤叮咬或接触染疫啮齿动物体液传播的是鼠疫（Plague，同样为细菌性，EIN-3.D.5）。排错：A 项 Row 1（肺结核为飞沫传播细菌，EIN-3.D.6）、B 项 Row 2（疟疾为蚊媒寄生虫，EIN-3.D.7）与 C 项 Row 3（寨卡为蚊媒兼性传播病毒，EIN-3.D.11）均完全符合 CED 事实。"
    },
    {
      "term": "Poverty, Sanitation Infrastructure, and Pathogen Persistence",
      "translation": "贫困社区排污饮水短板与病原体跨环境存续规律",
      "skill": "1.C",
      "rule": "贫困区缺卫生排污与净水 → 霍乱等水媒传染病温床；同时病原体也能在看似洁净的环境中演化存续。",
      "stem": "Following severe monsoon flooding in a low-income coastal city with inadequate sewage infrastructure and unchlorinated communal wells, health clinics report a sudden surge in severe watery diarrhea caused by Vibrio cholerae. Which statement best explains both the primary driver of this outbreak and a broader ecological principle of human pathogens?",
      "clue": "inadequate sewage infrastructure and unchlorinated communal wells, health clinics report a sudden surge in severe watery diarrhea caused by Vibrio cholerae",
      "coach": "结合 CED EIN-3.D.4（贫困社区排污与饮水污染）与 EIN-3.D.1–2（病原体适应能力与外观洁净环境中的存续）综合评估四个选项。",
      "options": [
        "Rising global temperatures expand warm, humid habitats poleward and upslope, allowing mosquito vectors to establish in formerly cooler regions.",
        "Cholera outbreaks occur exclusively in wealthy temperate cities because Vibrio cholerae can only survive inside heavily chlorinated water pipes.",
        "Pathogens never evolve to infect new hosts, so installing a single mosquito net eliminates all waterborne bacterial infections.",
        "Because cholera is transmitted from camels to humans like MERS, boiling contaminated drinking water has no effect on infection rates."
      ],
      "correct": 0,
      "explanation": "正确答案选 A。根据 APES CED EIN-3.D.4，贫困低收入地区因缺乏卫生废物/污水处理与清洁饮水供应，洪水极易将粪污冲入未消毒水井而暴发霍乱（Vibrio cholerae）；同时根据 EIN-3.D.1–2，病原体会不断演化适应以利用新传播机会，且特定病原体无论表观卫生状况如何均可存在于多种环境中。排错：B 与霍乱在贫困缺水区高发且氯消毒可杀菌的事实完全相反；C 否定病原体演化且把防蚊帐错用于水媒细菌病；D 把水媒细菌病霍乱错当成骆驼传人的病毒病 MERS，且煮沸饮水恰恰能有效杀灭霍乱弧菌。"
    }
  ],
  "environmental-science:9.1": [
    {
      "term": "Catalytic Chlorine Radical Cycle",
      "translation": "氯自由基催化臭氧损耗",
      "skill": "1.A",
      "rule": "UV 光解 CFC 释放 Cl•，Cl• 破坏 O₃ 后可再生循环，单原子即可摧毁数万个 O₃ 分子。",
      "stem": "Although chlorofluorocarbons (CFCs) were emitted in far smaller total quantities than carbon dioxide, they caused severe depletion of the stratospheric ozone layer. Which of the following best explains why a relatively small amount of CFCs can destroy a disproportionately large number of stratospheric ozone (O₃) molecules?",
      "clue": "a relatively small amount of CFCs can destroy a disproportionately large number of stratospheric ozone (O₃) molecules",
      "coach": "聚焦“少量 CFC 却破坏巨量 O₃”的化学本质：回忆 Cl• 在臭氧分解反应中是“反应物被一次性耗尽”，还是“再生型催化剂（catalyst）”？同时排除对流层光化学烟雾和红外温室效应的混淆选项。",
      "options": [
        "CFC molecules dissolve rapidly in tropospheric rainwater and react with nitrogen oxides to block ozone formation near Earth's surface.",
        "UV radiation breaks down CFCs in the stratosphere to release chlorine atoms that act as catalysts, regenerating after destroying O₃ so each atom can break apart thousands of ozone molecules.",
        "CFC molecules absorb outgoing infrared radiation in the stratosphere, heating the ozone layer until O₃ spontaneously decomposes into carbon monoxide.",
        "Each CFC molecule permanently binds to a single ozone molecule and sinks immediately to the troposphere, preventing natural O₂ photolysis."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。在平流层中，高能紫外辐射打断 CFC 分子的 C–Cl 键释放氯自由基（Cl•）。Cl• 与 O₃ 反应生成 ClO + O₂，随后 ClO 与游离氧原子反应生成 O₂ 并重新释放 Cl•（催化剂再生），使单个氯原子可循环破坏高达数万至十万个 O₃ 分子。排错：A 错，CFCs 在对流层极难溶于水且不与 NOₓ 阻断平流层臭氧生成；C 错，红外吸收引发升温并不是臭氧催化破坏机理，且 O₃ 不含碳不可能分解出 CO；D 错，若“一对一永久结合”则无法解释少量 CFC 破坏巨量 O₃。"
    },
    {
      "term": "Antarctic Spring Ozone Depletion",
      "translation": "南极春季冰晶融化与臭氧空洞",
      "skill": "5.A",
      "rule": "南极春季（9–10 月）极地平流层冰晶融化 + 阳光回归，激活人为氯储库造成臭氧柱谷值。",
      "stem": "Atmospheric monitoring above Antarctica records mean total column ozone concentrations across four months in the table below. Which combination of anthropogenic and natural factors best explains the sharp drop in stratospheric ozone observed during October?",
      "clue": "sharp drop in stratospheric ozone observed during October",
      "table": {
        "columns": [
          "Month (Antarctica)",
          "Season",
          "Mean Column Ozone (Dobson Units)"
        ],
        "rows": [
          [
            "January",
            "Austral Summer",
            "295 DU"
          ],
          [
            "April",
            "Austral Autumn",
            "280 DU"
          ],
          [
            "July",
            "Austral Winter (Polar Night)",
            "265 DU"
          ],
          [
            "October",
            "Austral Spring",
            "135 DU"
          ]
        ]
      },
      "coach": "先读表定位谷值月份：10 月为南极春季（Austral Spring），臭氧柱骤降至 135 DU（< 220 DU）。紧扣 CED STB-4.A.2：南极臭氧空洞由人为 CFC 氯源与自然因素（南极春季大气冰晶融化 + 阳光回归）共同触发。",
      "options": [
        "Increased volcanic SO₂ eruptions in October reacting directly with tropospheric water vapor to form acid rain.",
        "Peak summer tourism and fossil fuel combustion in Antarctica emitting carbon dioxide that cools the troposphere.",
        "Winter polar stratospheric ice clouds accumulate chlorine compounds and release Cl radicals rapidly when spring sunlight returns.",
        "Stronger solar wind during Antarctic autumn directly stripping oxygen molecules out of the upper atmosphere."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。数据表显示南极 10 月（南半球春季）总柱臭氧浓度从冬季的 265 DU 骤降至 135 DU。紧扣 APES CED (STB-4.A.2)，南极冬季极低温形成的极地平流层冰晶云（PSCs）将人为 CFC 来源的惰性氯化合物转化为易光解形式；当南极春季阳光回归且大气冰晶融化时，大量活性氯自由基瞬间释放并快速催化分解 O₃。排错：A 错，SO₂ 形成酸雨属于对流层沉降；B 错，南极几乎无大规模人类燃煤排放且 CO₂ 不是臭氧空洞直接原因；D 错，10 月为南极春季而非秋季，且非太阳风剥离氧气。"
    },
    {
      "term": "Health and Ecological Effects of UV-B Exposure",
      "translation": "臭氧损耗导致的 UV-B 健康与生态危害",
      "skill": "1.C",
      "rule": "平流层 O₃ 减少 → 地表 UV-B 增加 → 皮肤癌、白内障与浮游植物 DNA 损伤（非直接导致全球变暖）。",
      "stem": "A coastal region in the Southern Hemisphere experiences a 15% reduction in overhead stratospheric ozone concentrations over several decades. Which of the following is the most direct human health and ecological consequence of this ozone depletion?",
      "clue": "most direct human health and ecological consequence of this ozone depletion",
      "coach": "牢记 APES 高频陷阱：平流层臭氧变薄的直接物理结果是“到达地表的 UV 辐射增多”。逐项甄别哪些症状由 UV-B 损伤 DNA/蛋白质引发，直接淘汰混入温室变暖、酸雨或富营养化的干扰项。",
      "options": [
        "Increased incidence of skin cancer and cataracts in humans, along with DNA damage and reduced primary productivity in surface marine phytoplankton.",
        "Higher rates of asthma and bronchitis caused by increased concentrations of stratospheric ozone descending into coastal cities.",
        "Accelerated ocean acidification caused by UV radiation converting dissolved nitrogen gas into carbonic acid.",
        "Rapid melting of deep permafrost caused directly by extra UV-B radiation trapping outgoing infrared heat near the ground."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。依据 APES CED (STB-4.A.3)，平流层臭氧减少会使更多高能 UV-B 辐射穿透至地表，直接损伤细胞 DNA 和眼部晶状体蛋白，导致人类皮肤癌与白内障（cataracts）发病率上升，同时抑制海洋透光层浮游植物的光合作用与初级生产力。排错：B 错，哮喘和支气管炎主要与近地面（对流层）臭氧及颗粒物相关，而非平流层臭氧损耗下沉；C 错，海洋酸化源于大气 CO₂ 溶于水生成碳酸（H₂CO₃），与氮气和 UV 无关；D 错，把臭氧损耗与温室气体截留红外热量的全球变暖混为一谈。"
    }
  ],
  "environmental-science:9.2": [
    {
      "term": "Montreal Protocol & Chlorine-Free Substitutes",
      "translation": "蒙特利尔议定书与无氯替代原理",
      "skill": "7.B",
      "rule": "《蒙特利尔议定书》淘汰 CFCs；HFCs 不含氯/溴，故 ODP = 0。",
      "stem": "Following the 1987 ratification of the Montreal Protocol, manufacturers rapidly replaced CFC-12 in automotive air conditioners with HFC-134a. Which chemical characteristic of HFC-134a makes it effective at preventing further stratospheric ozone depletion?",
      "clue": "chemical characteristic of HFC-134a makes it effective at preventing further stratospheric ozone depletion",
      "coach": "紧扣化学本质与臭氧催化机制：CFCs 破坏臭氧的“元凶元素”是什么？对比 CFC（Chlorofluorocarbon）与 HFC（Hydrofluorocarbon）的组成差异即可秒选。",
      "options": [
        "HFC-134a reacts with UV-B radiation in the stratosphere to synthesize additional ozone molecules.",
        "HFC-134a has a global warming potential of zero, which cools the polar stratospheric clouds.",
        "HFC-134a binds permanently to existing chlorine radicals in the stratosphere and removes them as snow.",
        "HFC-134a contains no chlorine or bromine atoms, so it cannot release ozone-destroying halogen catalysts in the stratosphere."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。HFC-134a（氢氟烃）仅由氢、氟、碳组成，不含氯（Cl）或溴（Br），因此在平流层不会释放能催化分解 O₃ 的卤素自由基，臭氧损耗潜势（ODP）为 0。排错：A 错，HFCs 不会主动合成臭氧；B 错，HFC-134a 的 GWP 极高（约 1,300–1,430）而非 0；C 错，HFCs 无法捕获并清除平流层既有氯自由基。"
    },
    {
      "term": "Environmental Trade-Off of HFC Substitutes",
      "translation": "HFC 替代品的气候权衡（高 GWP）",
      "skill": "7.C",
      "rule": "HFCs 虽令 ODP 归零，却因极高 GWP 加剧气候变暖，须进一步转向低 GWP 的 HFOs。",
      "stem": "The table below compares key environmental properties of four refrigerants used sequentially since the 1970s. Based on the data, which statement accurately describes the primary unintended environmental consequence of transitioning from CFC-12 to HFC-134a, and identifies the strongest next-generation alternative?",
      "clue": "primary unintended environmental consequence of transitioning from CFC-12 to HFC-134a",
      "table": {
        "columns": [
          "Compound",
          "Contains Chlorine?",
          "Ozone Depletion Potential (ODP)",
          "100-Year GWP (CO₂ = 1)",
          "Atmospheric Lifetime"
        ],
        "rows": [
          [
            "CFC-12",
            "Yes",
            "1.00",
            "10,900",
            "100 years"
          ],
          [
            "HCFC-22",
            "Yes",
            "0.055",
            "1,810",
            "12 years"
          ],
          [
            "HFC-134a",
            "No",
            "0.00",
            "1,300",
            "14 years"
          ],
          [
            "HFO-1234yf",
            "No",
            "0.00",
            "< 1",
            "11 days"
          ]
        ]
      },
      "coach": "对比表中 HFC-134a 与 HFO-1234yf 的两列核心数值（ODP 与 100-Year GWP）：HFC-134a 的 ODP 已降至 0，但哪个指标仍然高达 1,300？据此判断其负面权衡以及最优下一代替代品。",
      "options": [
        "HFC-134a increases stratospheric ozone depletion compared to HCFC-22; reverting to HCFC-22 eliminates both problems.",
        "Although HFC-134a eliminates ozone depletion (ODP = 0), it remains a potent greenhouse gas (GWP = 1,300) that contributes to global climate change; transitioning to HFO-1234yf maintains zero ODP while virtually eliminating warming impact.",
        "HFC-134a persists in the atmosphere longer than CFC-12, causing severe tropospheric acid deposition; transitioning back to CFC-12 lowers residence time.",
        "HFC-134a has a shorter lifetime than HFO-1234yf, meaning it depletes tropospheric oxygen more rapidly than all other alternatives."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。表格数据清晰呈现 APES CED (STB-4.B.1) 的核心权衡：HFC-134a 不含氯（ODP = 0），彻底消除了臭氧破坏风险，但其 100 年 GWP 仍高达 1,300，是强效温室气体；相比之下，新一代 HFO-1234yf 既保持 ODP = 0，又将大气寿命缩短至仅 11 天、GWP 降至 < 1，兼顾护臭氧与减变暖双重目标。排错：A 错，HCFC-22 仍含氯（ODP = 0.055）且 GWP 更高（1,810）；C 错，HFC-134a 寿命（14 年）远短于 CFC-12（100 年）且不引起酸沉降；D 错，14 年远长于 11 天且不消耗对流层氧气。"
    },
    {
      "term": "Ozone Recovery Lag Time & Refrigerant Recovery",
      "translation": "臭氧层恢复滞后效应与存量回收",
      "skill": "5.B",
      "rule": "CFCs 大气滞留寿命长达 50–100 年，加之旧设备泄漏，使臭氧恢复呈数十年滞后。",
      "stem": "Despite a nearly 99% global phase-out in the production of ozone-depleting substances since the Montreal Protocol took effect in 1989, atmospheric scientists project that the Antarctic ozone layer will not fully recover to pre-1980 levels until roughly the 2060s. Which explanation best accounts for this multi-decade recovery lag?",
      "clue": "will not fully recover to pre-1980 levels until roughly the 2060s",
      "coach": "思考为什么“几乎停止新增生产”后，平流层臭氧仍需 60–70 年才恢复？回忆 CFCs 的物理化学稳定性（大气寿命）以及老旧制冷设备的存量泄漏问题。",
      "options": [
        "Natural oxygen photolysis in the stratosphere permanently ceased once CFC concentrations crossed a threshold in 1985.",
        "Developing countries were legally prohibited from adopting HFCs until 2050, forcing continued CFC manufacturing.",
        "CFCs have atmospheric residence times of 50 to over 100 years, and legacy CFCs continue leaking slowly from older appliances and insulating foams unless properly recovered and destroyed.",
        "Rising tropospheric ozone from urban smog rapidly migrates upward and reacts with stratospheric O₃ to delay recovery."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。CFCs 化学性质高度惰性，大气滞留时间长达 50–100 年以上，且已投入使用的旧冰箱、空调和建筑泡沫材料中的存量 CFCs 仍会缓慢泄漏，因此平流层氯浓度需数十年才能自然衰减，导致臭氧完全恢复延至约 2060 年代。排错：A 错，自然 O₂ 光解生成臭氧从未永久停止；B 错，《蒙特利尔议定书》通过多边基金援助发展中国家逐步淘汰 CFCs，并非禁止使用替代品；D 错，对流层臭氧寿命短且不会破坏平流层臭氧。"
    }
  ],
  "environmental-science:9.3": [
    {
      "term": "Radiative Mechanism of the Greenhouse Effect",
      "translation": "自然温室效应的红外辐射机制",
      "skill": "1.B",
      "rule": "太阳短波加热地表 → 地表发射长波红外（IR）→ 温室气体吸收并重辐射维持宜居温度。",
      "stem": "Without the natural greenhouse effect, Earth's average surface temperature would be approximately −18 °C instead of a habitable 15 °C. Which statement accurately describes the physical mechanism responsible for the greenhouse effect?",
      "clue": "physical mechanism responsible for the greenhouse effect",
      "coach": "抓紧两个关键词：太阳入射能量属于“短波（shortwave）”，地表向外辐射属于“长波红外（longwave infrared）”。排除“阻挡 UV”“N₂/O₂ 吸热”以及“臭氧层反弹热量”等经典误区。",
      "options": [
        "Shortwave solar radiation passes through the atmosphere and warms Earth's surface, which emits longwave infrared radiation that greenhouse gases absorb and re-emit back toward the surface.",
        "Atmospheric nitrogen (N₂) and oxygen (O₂) reflect incoming ultraviolet radiation downward, trapping solar energy beneath the stratosphere.",
        "Stratospheric ozone traps incoming shortwave visible light inside the troposphere so it cannot reflect off clouds back into space.",
        "Greenhouse gases chemically react with atmospheric water vapor in exothermic reactions that generate the majority of Earth's surface heat."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。自然温室效应的物理过程是：太阳发射的短波辐射（可见光为主）穿过大气层加热地表，温暖的地表向外发射长波红外辐射（IR），大气中的温室气体（CO₂、CH₄、H₂O、N₂O、CFCs）吸收该红外辐射并向各方向（包括向地表）重辐射，使地球维持约 15 °C 的宜居均温（CED STB-4.C.3）。排错：B 错，N₂ 与 O₂ 不是温室气体，且并非反射 UV；C 错，温室效应发生在对流层且截留的是地表发出的长波红外，而非平流层臭氧截留可见光；D 错，温室效应是物理辐射吸收而非放热化学反应。"
    },
    {
      "term": "Water Vapor Short Residence Time",
      "translation": "水蒸气短大气滞留时间",
      "skill": "1.A",
      "rule": "水蒸气虽是丰度最高的温室气体，但大气滞留时间极短（数天即凝结降水），故不主导长期气候变化。",
      "stem": "Water vapor (H₂O) absorbs more total outgoing infrared radiation than carbon dioxide (CO₂), yet climate scientists do not treat direct human emissions of water vapor from cooling towers as a primary driver of long-term global climate change. Which property of water vapor best explains this distinction?",
      "clue": "do not treat direct human emissions of water vapor from cooling towers as a primary driver of long-term global climate change",
      "coach": "回忆 APES CED (STB-4.C.2) 对水蒸气的原话解释：为什么人类直接排放的水蒸气不会像 CO₂ 那样在大气中几十年、上百年持续累积？聚焦“residence time（大气滞留时间）”。",
      "options": [
        "Water vapor is unable to absorb infrared wavelengths emitted by Earth's surface.",
        "Water vapor has a negative global warming potential because it converts CO₂ into solid calcium carbonate in the air.",
        "Water vapor exists exclusively in the stratosphere, where it cannot influence tropospheric temperatures.",
        "Water vapor has a very short atmospheric residence time, rapidly condensing and returning to Earth's surface as precipitation rather than accumulating over decades."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。依据 APES CED (STB-4.C.2)，水蒸气虽然是重要的温室气体，但由于其在大气中的滞留时间极短（平均仅约 9–10 天便会通过凝结降水回到地表），人为直接排放的水蒸气无法像 CO₂（数百年）或 N₂O（百余年）那样长期累积，因此不直接驱动长期全球气候变化。排错：A 错，水蒸气能强烈吸收红外辐射；B 错，水蒸气并无负 GWP，也不在空气中把 CO₂ 变为碳酸钙；C 错，大气水蒸气绝大部分集中在对流层而非平流层。"
    },
    {
      "term": "GWP Equivalence & Anthropogenic GHG Accounting",
      "translation": "全球增温潜势（GWP）与 CO₂ 当量计算",
      "skill": "6.C",
      "rule": "总 CO₂e = Σ(各气体排放质量 × 对应 GWP)；高 GWP 气体即使排放量很小也贡献巨大增温效应。",
      "stem": "A regional agricultural and industrial corridor reports its annual emissions of four long-lived greenhouse gases in the table below. Using the 100-year Global Warming Potential (GWP) values provided, what is the combined annual warming impact of these four gases expressed in metric tons of CO₂ equivalent (CO₂e)?",
      "clue": "combined annual warming impact of these four gases expressed in metric tons of CO₂ equivalent (CO₂e)",
      "table": {
        "columns": [
          "Greenhouse Gas",
          "Primary Local Source",
          "Annual Emissions (metric tons)",
          "100-Year GWP (CO₂ = 1)"
        ],
        "rows": [
          [
            "CO₂",
            "Fossil fuel power plant",
            "2,000",
            "1"
          ],
          [
            "CH₄",
            "Cattle feedlots & anaerobic landfill",
            "150",
            "28"
          ],
          [
            "N₂O",
            "Synthetic nitrogen-fertilized cropland",
            "20",
            "265"
          ],
          [
            "CFC-12",
            "Leaking legacy refrigeration units",
            "0.5",
            "10,900"
          ]
        ]
      },
      "coach": "按表格逐行计算每种气体的 CO₂e = 排放质量 × 100-Year GWP，再将四项结果相加。特别留心最后一行 CFC-12 的质量是 0.5 吨，切忌漏算或忘乘 0.5！",
      "options": [
        "2,171 metric tons CO₂e",
        "16,950 metric tons CO₂e",
        "11,500 metric tons CO₂e",
        "22,400 metric tons CO₂e"
      ],
      "correct": 1,
      "explanation": "正确答案为 B（16,950 metric tons CO₂e）。逐步计算：① CO₂：2,000 × 1 = 2,000 t CO₂e；② CH₄：150 × 28 = 4,200 t CO₂e；③ N₂O：20 × 265 = 5,300 t CO₂e；④ CFC-12：0.5 × 10,900 = 5,450 t CO₂e。合计 = 2,000 + 4,200 + 5,300 + 5,450 = 16,950 metric tons CO₂e。这直观印证了 CED (STB-4.D.1) 的排序（CFCs > N₂O > CH₄ > CO₂）：仅 0.5 吨 CFC-12 造成的增温当量就超过 2,000 吨 CO₂！排错：A（2,171）错在直接将原始质量相加未乘 GWP；C（11,500）错在漏加了 0.5 吨 CFC-12 的 5,450 t CO₂e；D（22,400）错在将 CFC-12 按 1 吨而非 0.5 吨计入（多加了 5,450）。"
    }
  ],
  "environmental-science:9.4": [
    {
      "term": "Mauna Loa Keeling Curve Interpretation",
      "translation": "莫纳罗亚基林曲线双向解读",
      "skill": "2.C",
      "rule": "长期攀升 = 化石燃料燃烧与毁林；年度波谷 = 北半球夏季陆地植物净光合吸收 CO₂。",
      "stem": "The graph shows the Mauna Loa Observatory Keeling Curve, recording atmospheric carbon dioxide (CO₂) concentrations rising from approximately 315 ppm in 1960 to 420 ppm in 2024 with a regular annual sawtooth oscillation. Which explanation best accounts for BOTH the long-term upward trend and the recurring annual dips observed each Northern Hemisphere summer?",
      "clue": "regular annual sawtooth oscillation",
      "figure": "apes-fig-keeling-co2",
      "coach": "双问双答法：先看图像整体趋势（1960 年 315 ppm → 2024 年 420 ppm）源于哪类人类碳库释放；再看每年夏季小波谷源于哪个半球、哪种生理过程吸收了大气 CO₂？",
      "options": [
        "Long-term volcanic outgassing causes the upward trend, while winter ocean freezing causes the annual dips.",
        "Seasonal ozone depletion in Antarctica causes the upward trend, while reduced winter automobile travel causes the annual dips.",
        "Combustion of fossil fuels and deforestation drive the long-term upward trend, while net CO₂ uptake by terrestrial photosynthesis during Northern Hemisphere spring and summer causes the annual dips.",
        "Increased atmospheric water vapor causes the upward trend, while summer thermal expansion of seawater absorbs CO₂ to create the annual dips."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。基林曲线清晰呈现两大信号：① 1960 年至 2024 年由 315 ppm 持续升至 420 ppm 的长期趋势，源于人类大规模燃烧化石燃料（释放地下地质碳库）及毁林；② 每年重复出现的锯齿状波谷发生在北半球夏末，因为北半球拥有全球大部分陆地与温带/寒带森林，春夏季旺盛的光合作用净吸收大气 CO₂，而秋冬季落叶与呼吸分解占优使 CO₂ 回升。排错：A 错，火山排放远小于人为化石燃料排放且海冰结冰不主导年度 CO₂ 锯齿；B 错，臭氧损耗与 CO₂ 攀升无关；D 错，较暖的海水反而降低 CO₂ 溶解度，不可能吸收更多 CO₂ 形成夏季波谷。"
    },
    {
      "term": "Percent Increase in Atmospheric CO₂",
      "translation": "大气 CO₂ 浓度增长百分比计算",
      "skill": "6.C",
      "rule": "% Increase = (420 − 315) / 315 × 100% = 33.3%，分母必须取初始值 315 ppm。",
      "stem": "At the Mauna Loa Observatory, mean annual atmospheric CO₂ rose from 315 ppm in 1960 to 420 ppm in 2024. What was the percent increase in atmospheric CO₂ concentration over this 64-year period?",
      "clue": "rose from 315 ppm in 1960 to 420 ppm in 2024",
      "coach": "套用百分比变化公式 % Increase = (Final − Initial) / Initial × 100%。先算差值 420 − 315，再除以起始年份（1960 年）的浓度 315 ppm，注意约分技巧！",
      "options": [
        "33.3%",
        "25.0%",
        "75.0%",
        "105.0%"
      ],
      "correct": 0,
      "explanation": "正确答案为 A（33.3%）。列式计算：% Increase = (420 ppm − 315 ppm) / 315 ppm × 100% = 105 / 315 × 100% = (1 / 3) × 100% ≈ 33.3%。排错：B（25.0%）是经典分母错位陷阱，误用终值 420 作分母（105 / 420 = 25%）；C（75.0%）错在直接计算初值与终值之比（315 / 420 = 75%）；D（105.0%）错把绝对浓度差 105 ppm 直接当作百分数。"
    },
    {
      "term": "Human Health & Coastal Threats of Excess GHGs",
      "translation": "过量温室气体的海平面与病媒扩散威胁",
      "skill": "1.C",
      "rule": "陆地冰盖融化 + 海水热膨胀 → 海平面上升与人口迁移；变暖 → 热带病媒向极地扩散。",
      "stem": "Under a high-emissions scenario where atmospheric greenhouse gas concentrations continue rising throughout the 21st century, which paired set of environmental and human health impacts is most directly predicted by climate models?",
      "clue": "paired set of environmental and human health impacts is most directly predicted",
      "coach": "紧扣 APES CED (STB-4.E.1) 两大核心威胁：① 核对海平面上升的物理驱动（必须是“陆地冰融化 + 热膨胀”，排除“漂浮海冰直接抬升海平面”）；② 核对热带病媒（蚊虫等）的迁移方向（向高纬度极地扩张而非退缩）。",
      "options": [
        "Falling sea levels caused by increased evaporation from warmer oceans, paired with reduced geographic ranges for mosquitoes.",
        "Rising sea levels driven exclusively by the melting of floating Arctic sea ice, paired with higher rates of skin cancer from excess CO₂.",
        "Expansion of tropical glaciers toward the equator, paired with declining rates of vector-borne diseases in temperate latitudes.",
        "Rising sea levels caused by thermal expansion of seawater and melting land-based ice sheets, paired with poleward spread of tropical disease vectors and displacement of low-lying coastal populations."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。紧扣 APES CED (STB-4.E.1)，大气温室气体过量增加导致：① 海水热膨胀（thermal expansion）与陆地冰川/冰盖融化共同推高全球海平面，迫使低洼沿海与岛屿居民迁移；② 气温升高、无霜期延长，使携带疟疾、登革热等病原体的热带病媒（disease vectors）从热带向更高纬度（极地方向）扩散。排错：A 错，全球变暖使海平面上升而非下降，且蚊虫分布区扩大而非缩小；B 错，漂浮海冰融化不直接抬高海面，且皮肤癌源于 UV-B（臭氧损耗）而非 CO₂；C 错，冰川在退缩而非向赤道扩张，温带虫媒病风险上升而非下降。"
    }
  ],
  "environmental-science:9.5": [
    {
      "term": "Ice-Albedo Positive Feedback & Polar Amplification",
      "translation": "冰面反照率正反馈与极地升温加速",
      "skill": "5.D",
      "rule": "高反照率冰雪消融→暴露低反照率深色海洋/陆地→吸热激增→构成放大升温的正反馈回路。",
      "stem": "Climate scientists hypothesized that Arctic regions warm significantly faster than lower latitudes because melting snow and sea ice trigger a self-amplifying energy feedback. Field radiometer measurements from an Arctic coastal station are summarized below. Which interpretation best evaluates the hypothesis using these data?",
      "clue": "melting snow and sea ice trigger a self-amplifying energy feedback",
      "table": {
        "columns": [
          "Surface Type",
          "Mean Albedo (Fraction Reflected)",
          "Fraction of Incoming Solar Radiation Absorbed",
          "Observed 40-Year Area Trend"
        ],
        "rows": [
          [
            "Fresh snow-covered sea ice",
            "0.85",
            "0.15",
            "Decreasing rapidly"
          ],
          [
            "Open dark Arctic Ocean water",
            "0.07",
            "0.93",
            "Increasing rapidly"
          ],
          [
            "Thawed dark tundra soil",
            "0.14",
            "0.86",
            "Increasing steadily"
          ]
        ]
      },
      "coach": "对比表中三种下垫面的反照率（Albedo）和吸热比例（Fraction Absorbed）：随着冰雪面积缩减、深色海面与解冻苔原面积扩大，地表吸收的太阳辐射如何变化？这属于正反馈还是负反馈？",
      "options": [
        "The data refute the hypothesis because dark ocean water reflects 93% of solar energy, cooling the Arctic as ice melts.",
        "Melting bright sea ice exposes dark ocean water with much lower albedo, absorbing more solar energy and accelerating further warming and ice loss.",
        "The data support a negative feedback loop because thawing tundra releases water vapor that permanently stabilizes Arctic temperatures.",
        "The data refute the hypothesis because sea ice and dark ocean water absorb identical proportions of incoming solar radiation."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。表格实测数据有力支持该假设：积雪海冰反照率高达 0.85（仅吸收 15% 太阳辐射），而其融化后暴露的深色开阔海水反照率骤降至 0.07（吸收高达 93% 太阳辐射），解冻苔原土壤反照率仅 0.14（吸收 86%）。因此融冰导致地表吸热剧增、气温进一步攀升并加速融冰，形成典型的冰面反照率正反馈回路（CED STB-4.F.7–8）。排错：A 错，93% 是吸收比例而非反射比例；C 错，放大原有升温方向的是正反馈而非负反馈，且解冻冻土还释放 CH₄ 进一步放大变暖；D 错，0.15 与 0.93 差异悬殊。"
    },
    {
      "term": "Marine Ecosystem Impacts of Sea-Level Rise",
      "translation": "海平面上升对海洋透光层与大陆架的双重效应",
      "skill": "1.C",
      "rule": "海平面上升既淹没大陆架新增浅海生境（+），又把原深处造礁生物推离透光层（−）。",
      "stem": "As global climate change drives sustained sea-level rise along a tropical coastline, marine biologists monitor both shallow continental shelf margins and deeper offshore seagrass and reef communities. Which outcome best reflects the contrasting ecological effects of rising sea levels on these marine ecosystems?",
      "clue": "contrasting ecological effects of rising sea levels on these marine ecosystems",
      "coach": "紧扣 APES CED (STB-4.F.3)：思考水深增加如何同时给两类不同位置的海洋生物带来一正一负的影响——靠近陆地的低洼海岸被淹后会变成什么？原本处于光照极限深度的珊瑚/海草又会面临什么？",
      "options": [
        "All marine habitats shrink uniformly because saltwater cannot support benthic organisms on flooded continental land.",
        "Deeper coral communities thrive due to increased sunlight penetration, while newly flooded coastal shelves become anoxic dead zones.",
        "Rising sea levels eliminate ocean stratification everywhere, allowing photosynthetic algae to grow on the abyssal ocean floor.",
        "Flooding of low-lying continental shelves can create new shallow marine habitats for some species, while deeper photosynthetic reef and seagrass communities may drop below the photic zone and decline."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。依据 APES CED (STB-4.F.3)，海平面上升对海洋生态兼具正反两面影响：一方面，海水淹没低洼大陆架边缘可为部分浅海生物开辟新的栖息地；另一方面，水位抬升会增加上方水柱厚度，使原本生存在光照边缘深度的深水珊瑚、海草或底栖藻类落出透光层（photic zone），因缺乏光合作用所需阳光而退化。排错：A 错，并非所有海洋生境均一致萎缩；B 错，水深增加会削弱而非增强到达深层珊瑚的光照；C 错，阳光无法穿透数千米海水到达深海平原（abyssal zone）。"
    },
    {
      "term": "Thermohaline Circulation & Freshwater Influx",
      "translation": "格陵兰融冰淡水对温盐环流的扰动",
      "skill": "1.C",
      "rule": "融冰淡水入海 → 表层盐度↓与密度↓ → 北大西洋深层水下沉减缓 → 温盐环流削弱。",
      "stem": "Accelerated melting of the Greenland Ice Sheet discharges vast volumes of cold freshwater into the North Atlantic Ocean. How is this freshwater influx most likely to disrupt global thermohaline circulation?",
      "clue": "vast volumes of cold freshwater into the North Atlantic Ocean",
      "coach": "回忆大洋温盐环流（thermohaline circulation）驱动的物理本质：表层海水为何能在北大西洋下沉？加入大量淡水（salt = 0）会怎样改变海水盐度（salinity）与密度（density）？",
      "options": [
        "Freshwater reduces the salinity and density of North Atlantic surface water, slowing the sinking of deep water and weakening warm heat transport northward.",
        "Freshwater increases the salinity and density of surface seawater, accelerating deep-water formation and warming Northern Europe.",
        "Freshwater immediately freezes the entire North Atlantic Ocean, halting the Coriolis effect and reversing the trade winds.",
        "Freshwater increases dissolved calcium carbonate concentrations, strengthening the Gulf Stream by raising seawater viscosity."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。温盐环流（thermohaline circulation）依靠北大西洋表层寒冷且高盐（高密度）的海水下沉来驱动全球深层环流并牵引低纬暖流北上。格陵兰冰盖加速融化注入大量低密度淡水后，会稀释表层海水盐度（salinity ↓）并降低其密度（density ↓），阻碍表层海水下沉，从而减缓环流并削弱向北大西洋及欧洲地区的热量输送（CED STB-4.F.5）。排错：B 错，淡水降低而非升高盐度与密度；C 错，科里奥利力源于地球自转而非冰盖融水；D 错，淡水稀释离子且不靠黏度增强墨西哥湾暖流。"
    }
  ],
  "environmental-science:9.6": [
    {
      "term": "Biological Mechanism of Coral Bleaching",
      "translation": "珊瑚白化的生物学机制",
      "skill": "7.A",
      "rule": "海洋变暖热胁迫 → 珊瑚虫排出互利共生的虫黄藻 → 失色露骨骼、失去光合糖类来源。",
      "stem": "During an intense marine heat wave across the Great Barrier Reef, sea surface temperatures remained 2.5 °C above seasonal averages for six consecutive weeks, causing vast tracts of coral reefs to turn bright white. Which statement accurately describes the biological cause of this coral bleaching event?",
      "clue": "sea surface temperatures remained 2.5 °C above seasonal averages for six consecutive weeks, causing vast tracts of coral reefs to turn bright white",
      "coach": "区分白化机制与酸化/污染机制：珊瑚为何呈现鲜艳颜色？高温胁迫下珊瑚虫与体内的哪种共生生物发生分离，进而露出白色骨骼？",
      "options": [
        "Warm water accelerates the precipitation of white salt crusts over living coral polyps, blocking oxygen diffusion.",
        "Elevated ocean temperatures dissolve the calcium carbonate skeleton directly into carbonic acid within days.",
        "Thermal stress causes corals to expel symbiotic zooxanthellae algae, losing their main energy source and pigment while remaining alive initially.",
        "High water temperatures kill predatory parrotfish, allowing white calcareous algae to overgrow healthy reef polyps."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。依据 APES CED (STB-4.G.3)，海洋变暖带来的热胁迫打破了珊瑚虫与共生虫黄藻（zooxanthellae）的互利共生关系，珊瑚虫将体内的光合藻类排出，从而显露出白色碳酸钙骨骼（白化），并丧失主要的光合有机养分来源；若高温不退，珊瑚将饥饿死亡。排错：A 错，白化不是海盐结晶覆盖；B 错，碳酸钙骨骼溶解受损属于海洋酸化（CO₂ 降 pH）而非单纯高温几天内直接溶解；D 错，鹦嘴鱼减少通常导致大型肉质藻类而非白色珊瑚白化。"
    },
    {
      "term": "Metabolic & Dissolved Oxygen Stress in Warming Oceans",
      "translation": "海洋变暖下的溶解氧下降与代谢胁迫",
      "skill": "5.A",
      "rule": "水温↑ → 溶解氧（DO）↓ + 变温动物代谢耗氧↑ → 冷水物种向高纬/深水迁移或衰退。",
      "stem": "Biologists surveyed a temperate coastal fishery over 30 years as mean summer bottom-water temperatures rose by 2.2 °C, recording the measurements in the table below. Which physiological mechanism best explains the sharp decline in local Atlantic cod abundance?",
      "clue": "sharp decline in local Atlantic cod abundance",
      "table": {
        "columns": [
          "Decade",
          "Mean Summer Bottom Temp (°C)",
          "Mean Dissolved Oxygen (mg/L)",
          "Atlantic Cod Catch Index"
        ],
        "rows": [
          [
            "1990s",
            "11.8 °C",
            "8.9 mg/L",
            "100 (Baseline)"
          ],
          [
            "2000s",
            "12.9 °C",
            "8.1 mg/L",
            "68"
          ],
          [
            "2010s",
            "14.0 °C",
            "7.3 mg/L",
            "34"
          ]
        ]
      },
      "coach": "观察表格三列同步变化：水温从 11.8 °C 升至 14.0 °C 时，溶解氧（DO）从 8.9 降至 7.3 mg/L，鳕鱼渔获指数暴跌至 34。结合变温动物（鱼类）代谢率随温度上升的规律锁定答案。",
      "options": [
        "Warmer seawater holds less dissolved oxygen while simultaneously elevating the metabolic oxygen demand of ectothermic fish, causing physiological stress and poleward habitat loss.",
        "Warmer water increases dissolved oxygen solubility to toxic levels, poisoning cold-water fish gills.",
        "Higher temperatures freeze marine plankton blooms, eliminating all primary production in temperate coastal waters.",
        "Warmer bottom water lowers fish metabolic rates to zero, preventing Atlantic cod from digesting prey."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。表格数据显示，随着底层海水升温 2.2 °C，溶解氧由 8.9 mg/L 降至 7.3 mg/L；由于暖水溶解氧能力下降，同时升温提高了大西洋鳕鱼等变温动物的基础代谢率与耗氧需求，鱼类面临氧供需失衡与生理胁迫，导致繁殖率下降或向更寒冷的高纬度海域迁移（CED STB-4.G.2）。排错：B 错，水温升高使 DO 降低而非升高；C 错，升温不会“冻死”浮游生物；D 错，变温动物代谢率随适度升温而升高，而非降至零。"
    },
    {
      "term": "Controlled Experimental Design for Coral Bleaching",
      "translation": "珊瑚白化控温实验设计与变量控制",
      "skill": "4.C",
      "rule": "检验海洋变暖对珊瑚白化的影响时，IV = 温度、DV = 白化率/虫黄藻密度，必须恒定 pH 与光照以排除酸化混淆。",
      "stem": "A marine ecology team wants to test the hypothesis that elevated sea surface temperature alone—independent of ocean acidification—triggers coral bleaching in Acropora coral fragments. They place genetically identical coral fragments into four tanks held at 26 °C (ambient control), 28 °C, 30 °C, and 32 °C for 21 days and measure zooxanthellae cell density. Which experimental control is most critical to ensure valid conclusions?",
      "clue": "elevated sea surface temperature alone—independent of ocean acidification—triggers coral bleaching",
      "coach": "FRQ 1 经典变量控制思维：既然研究目标是检验“单独温度升高（排除海洋酸化干扰）”是否引发白化，哪几个非温度环境变量（尤其是决定酸化的指标！）必须在四个水缸中保持完全一致？",
      "options": [
        "Gradually lowering the pH of the 30 °C and 32 °C tanks so that warmer tanks simulate higher atmospheric CO₂ simultaneously.",
        "Maintaining identical seawater pH, salinity, light intensity, and nutrient levels across all four temperature tanks throughout the 21-day experiment.",
        "Using four different coral species—one species per temperature tank—to increase the ecological generality of the data.",
        "Omitting the 26 °C control tank because ambient reef temperatures are already documented in scientific literature."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。在对照实验中，除自变量（水温：26、28、30、32 °C）外，所有可能影响珊瑚白化或钙化的混杂变量——尤其是海水 pH（排除海洋酸化干扰）、盐度、光照强度和营养盐浓度——必须在所有处理组与对照组中保持严格一致，才能将观测到的虫黄藻密度下降归因于升温本身。排错：A 错，同时改变温度和 pH 会引入混杂变量，无法分离变暖与酸化的独立效应；C 错，更换物种引入额外生物变量；D 错，缺少同期 26 °C 活体对照组无法排除水族箱搬运或人工光照造成的基线胁迫。"
    }
  ],
  "environmental-science:9.7": [
    {
      "term": "Carbonate Chemistry & Calcification Impairment",
      "translation": "海洋酸化化学链与碳酸钙建壳受阻",
      "skill": "1.C",
      "rule": "CO₂ 溶水生成 H₂CO₃ → 释放 H⁺ 消耗游离 CO₃²⁻ → 珊瑚与贝类缺少 CO₃²⁻ 合成 CaCO₃ 骨骼。",
      "stem": "Pacific Northwest oyster hatcheries have documented severe die-offs of larval oysters whenever deep, CO₂-rich seawater upwells into coastal estuaries. Which chemical sequence best explains why elevated dissolved CO₂ directly impairs shell formation in larval oysters and reef-building corals?",
      "clue": "why elevated dissolved CO₂ directly impairs shell formation in larval oysters and reef-building corals",
      "coach": "按三步化学方程顺藤摸瓜：CO₂ + H₂O → H₂CO₃ → 释放哪种离子？该离子随后与哪种关键“建壳离子”结合，导致牡蛎和珊瑚无法合成 CaCO₃？",
      "options": [
        "Dissolved CO₂ precipitates directly with calcium ions to coat oyster gills with solid limestone.",
        "Dissolved CO₂ reacts with water to form sulfuric acid, which raises seawater pH above 9.5 and dissolves oyster shells.",
        "Dissolved CO₂ removes dissolved oxygen from seawater, forcing corals to expel zooxanthellae to build thicker shells.",
        "Dissolved CO₂ forms carbonic acid (H₂CO₃), releasing H⁺ ions that lower pH and bind free carbonate ions (CO₃²⁻) into bicarbonate (HCO₃⁻), depleting the CO₃²⁻ needed to build CaCO₃ shells."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。依据 APES CED (STB-4.H.1 & 4.H.4)，溶解在海水中的 CO₂ 与水反应生成碳酸（H₂CO₃），解离出氢离子（H⁺）使海水 pH 下降；多余的 H⁺ 与海水中的游离碳酸根（CO₃²⁻）结合生成碳酸氢根（HCO₃⁻），显著降低 CO₃²⁻ 浓度，使牡蛎幼体和造礁珊瑚难以沉淀并维持碳酸钙（CaCO₃）贝壳与骨骼。排错：A 错，CO₂ 不会直接与 Ca²⁺ 沉淀糊住鳃；B 错，CO₂ 生成碳酸而非硫酸，且酸性增强是 pH 降低而非升至 9.5；C 错，CO₂ 溶解不直接夺走 O₂，且排出虫黄藻是升温白化而非增厚外壳。"
    },
    {
      "term": "Logarithmic pH 10× Scale Calculation",
      "translation": "pH 10 倍对数标尺与 [H⁺] 倍数计算",
      "skill": "6.C",
      "rule": "[H⁺]₂ / [H⁺]₁ = 10^(pH₁ − pH₂)；pH 每降低 1.0 个单位，氢离子浓度增至 10 倍。",
      "stem": "Marine ecologists studying natural volcanic CO₂ vent ecosystems as analogs for extreme future acidification measured a mean seawater pH of 8.1 at an unaffected control reef and a mean pH of 7.1 immediately adjacent to the CO₂ vents. How does the hydrogen ion concentration [H⁺] at the vent site compare to that at the control reef?",
      "clue": "mean seawater pH of 8.1 at an unaffected control reef and a mean pH of 7.1 immediately adjacent to the CO₂ vents",
      "coach": "先判方向：pH 从 8.1 降到 7.1，说明喷口处更酸还是更碱（[H⁺] 更高还是更低）？再用对数公式 10^(8.1 − 7.1) 计算准确倍数，避开“10%”和线性比值陷阱！",
      "options": [
        "The [H⁺] concentration at the vent site is 10% higher than at the control reef.",
        "The [H⁺] concentration at the vent site is 10 times lower than at the control reef.",
        "The [H⁺] concentration at the vent site is 10 times higher than at the control reef.",
        "The [H⁺] concentration at the vent site is approximately 1.14 times higher than at the control reef."
      ],
      "correct": 2,
      "explanation": "正确答案为 C（10 times higher）。由对数定义 pH = −log₁₀[H⁺] 可得：[H⁺]（喷口）/ [H⁺]（对照）= 10^(8.1 − 7.1) = 10¹ = 10。pH 数值越低，酸性越强、氢离子浓度越高，因此喷口处（pH 7.1）的 [H⁺] 是对照珊瑚礁（pH 8.1）的整整 10 倍。排错：A（10% higher）错把对数 10 倍误解为 10%；B（10 times lower）把 pH 与 [H⁺] 的反比方向搞反；D（1.14 times）错用线性比值 8.1 / 7.1 ≈ 1.14 计算。"
    },
    {
      "term": "Anthropogenic Drivers & Mitigation of Ocean Acidification",
      "translation": "海洋酸化人为源头与治本减缓策略",
      "skill": "7.B",
      "rule": "海洋酸化人为源头 = 化石燃料、机动车尾气、毁林（CO₂ 排放）；治本方案必须直击 CO₂ 减排。",
      "stem": "A coastal nation seeks to address the root global cause of ocean acidification threatening its coral reef tourism and shellfish aquaculture industries. Which policy strategy most directly targets the primary anthropogenic activities driving ocean acidification?",
      "clue": "most directly targets the primary anthropogenic activities driving ocean acidification",
      "coach": "先回顾 CED (STB-4.H.3) 列出的三大海洋酸化人为驱动（化石燃料燃烧、机动车排放、毁林），再逐项识别哪个政策直接削减大气 CO₂，排除仅针对 SO₂ 酸雨、CFCs 臭氧或营养盐富营养化的干扰项。",
      "options": [
        "Transitioning electricity generation from fossil fuels to renewables, expanding electric public transit to cut vehicle emissions, and halting deforestation.",
        "Installing electrostatic precipitators and limestone scrubbers on coal power plants solely to remove particulate matter and sulfur dioxide (SO₂).",
        "Phasing out HFC refrigerants in commercial freezers without changing fossil fuel consumption.",
        "Banning phosphate detergents in inland watersheds to reduce coastal algal blooms."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。依据 APES CED (STB-4.H.3)，引发海洋酸化的核心人为活动是增加大气 CO₂ 浓度的三大行为：化石燃料燃烧、机动车尾气排放与毁林。因此以可再生能源替代化石燃料、推广电动公交削减尾气并保护森林碳汇，能从源头减少大气 CO₂ 及其向海洋的溶解。排错：B 错，静电除尘器与石灰石脱硫塔治理的是颗粒物与 SO₂（酸雨），并不捕集 CO₂；C 错，淘汰 HFCs 可缓解变暖（高 GWP），但 HFCs 不溶于海水生成碳酸，不能直接解决 CO₂ 驱动的海洋酸化；D 错，禁磷洗涤剂治理的是水体富营养化（eutrophication），而非全球海洋酸化。"
    }
  ],
  "environmental-science:9.8": [
    {
      "term": "Generalist & r-Selected Invasive Life History",
      "translation": "入侵物种的广适性与 r-选择特征",
      "skill": "1.B",
      "rule": "广适性生态位 + r-选择高繁殖力 + 缺乏原产地天敌 = 入侵物种排挤本土种的核心公式。",
      "stem": "Zebra mussels (Dreissena polymorpha), native to Eastern Europe, were accidentally introduced into the North American Great Lakes in the 1980s and quickly displaced many native freshwater mussel species. Which combination of ecological traits best explains why zebra mussels became so aggressively invasive?",
      "clue": "best explains why zebra mussels became so aggressively invasive",
      "coach": "套用 CED (EIN-4.A.2) 入侵物种标准画像：对比 r-selected vs. K-selected、generalist vs. specialist，以及在新栖息地是否存在原生天敌制衡。",
      "options": [
        "They are K-selected specialists with slow reproductive rates that rely on a single native host fish to complete their life cycle.",
        "They are r-selected generalists capable of producing hundreds of thousands of offspring per year, tolerating varied water conditions, and escaping their native predators.",
        "They form mutualistic relationships with native mussels that enhance dissolved oxygen levels across deep lake bottoms.",
        "They require narrow temperature ranges and high parental care, allowing them to outcompete generalist native species."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。依据 APES CED (EIN-4.A.2)，斑马贻贝等成功入侵物种通常属于 r-选择、广适性物种：单只雌性斑马贻贝每年可产数十万甚至上百万枚卵，适应多种淡水硬度和附着基质，且在北美五大湖缺乏原产地的协同演化天敌，从而迅速滤食浮游植物并附着覆盖排挤本土 K-选择淡水贝类。排错：A 和 D 描述的是 K-选择专一型物种特征（更易濒危而非强势入侵）；C 错，斑马贻贝与本土贝类为激烈竞争关系而非互利共生。"
    },
    {
      "term": "Preventative Control of Aquatic Invasives",
      "translation": "压舱水管控与源头预防策略",
      "skill": "7.E",
      "rule": "对于跨水域水生入侵物种，强制压舱水远洋置换/紫外消毒与船只清洗检疫是最具成本效益的源头预防方案。",
      "stem": "A state environmental agency wants to prevent invasive aquatic species, such as zebra mussels and spiny water fleas, from spreading via commercial shipping and recreational boating into currently uninvaded inland lakes. Which management strategy represents the most effective and environmentally sound preventative solution?",
      "clue": "prevent invasive aquatic species, such as zebra mussels and spiny water fleas, from spreading via commercial shipping and recreational boating",
      "coach": "紧扣题干关键情境“currently uninvaded inland lakes（尚未被入侵的内陆湖泊）”与传播途径“shipping & recreational boating”，选出直接切断输入途径且无次生生态污染的源头预防措施。",
      "options": [
        "Requiring open-ocean ballast water exchange or UV filtration for commercial ships alongside mandatory boat inspection and high-pressure washing stations at public lake launches.",
        "Applying broad-spectrum copper-based molluscicides monthly across all uninvaded lakes to keep water toxic to larvae.",
        "Introducing non-native predatory fish from Asia into every inland lake before zebra mussels arrive.",
        "Draining all inland lakes every autumn to desiccate potential invasive larvae."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。由于目标湖泊尚未遭受入侵，源头预防（prevention）是成本最低且生态副作用最小的治理策略：商船通过远洋高盐压舱水置换（杀死淡水幼体）或船载紫外线/过滤处理阻断跨洋输入，娱乐游艇在入湖坡道强制执行检疫与高压热水清洗（Clean, Drain, Dry），可高效拦截附着贝类与水蚤幼体（CED EIN-4.A.3）。排错：B 错，向未受污染湖泊定期倾倒广谱铜剂杀螺药会毒杀本土贝类、浮游生物与鱼类；C 错，提前引入外来掠食鱼本身就会造成严重生态入侵；D 错，排干全部湖泊会摧毁整个本土水生生态系统且现实不可行。"
    },
    {
      "term": "Unintended Consequences of Biological Control",
      "translation": "生物防治的二次入侵风险评估",
      "skill": "7.C",
      "rule": "生物防治虽无需反复施药，但若天敌缺乏宿主专一性，极可能转向攻击本土物种成为新入侵种。",
      "stem": "Resource managers evaluating four control methods for an invasive weed spreading across a native wetland compiled the comparison table below. Based on ecological principles and historical precedent (such as cane toads in Australia), what is the primary unintended environmental risk associated with Method 4?",
      "clue": "primary unintended environmental risk associated with Method 4",
      "table": {
        "columns": [
          "Method",
          "Intervention Type",
          "Initial Cost",
          "Mechanism"
        ],
        "rows": [
          [
            "Method 1",
            "Prevention (Gear Inspection)",
            "Low",
            "Blocks seed entry on boots and boats"
          ],
          [
            "Method 2",
            "Mechanical Removal",
            "High (Labor)",
            "Hand-pulling roots from wetland soil"
          ],
          [
            "Method 3",
            "Chemical Control",
            "Moderate",
            "Spraying broad-spectrum aquatic herbicide"
          ],
          [
            "Method 4",
            "Biological Control",
            "Moderate",
            "Releasing a generalist herbivorous beetle from another continent"
          ]
        ]
      },
      "coach": "仔细读 Method 4 的关键词“a generalist herbivorous beetle from another continent（来自另一大洲的广食性植食甲虫）”。广食性生物防治剂进入本土湿地后最危险的次生后果是什么？",
      "options": [
        "The introduced beetle will immediately bioaccumulate heavy metals and cause eutrophication in downstream estuaries.",
        "The introduced beetle will prevent all future mechanical pulling by increasing soil salinity.",
        "Because the beetle is a generalist lacking local predators, it can only survive for a single breeding season before going extinct.",
        "Because the introduced beetle is a generalist, it may feed on native wetland plants, escape predation, and become a secondary invasive species itself."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。表格中 Method 4 引入的是来自异域的“广食性（generalist）”植食甲虫。若生物防治物种不具备严格的宿主专一性，它极可能在原生天敌缺位的新湿地中转向啃食多种本土湿地植物并迅速繁衍，演变成新的二次入侵物种（类似 1935 年澳大利亚引入蔗蟾蜍防治甲虫却重创本土野生动物的经典教训，APES Skill 7.C）。排错：A 错，甲虫不会凭空制造重金属或引发富营养化；B 错，甲虫与土壤盐碱化无关；C 错，广食且无天敌的特征反而有助于其长期定殖扩散，而非仅活一季就灭绝。"
    }
  ],
  "environmental-science:9.9": [
    {
      "term": "Predicting Extinction Vulnerability from Species Traits",
      "translation": "依据物种特征表研判灭绝风险",
      "skill": "5.A",
      "rule": "狭食性 + K-选择低繁殖 + 局限特有生境 + 弱迁移能力 = 面对环境变化时灭绝风险最高。",
      "stem": "A rapid regional drought and warming trend alters forest cover across a mountain archipelago. Ecologists compiled life-history data for four native vertebrates in the table below. Which species faces the HIGHEST risk of extinction from this environmental change?",
      "clue": "Which species faces the HIGHEST risk of extinction from this environmental change",
      "table": {
        "columns": [
          "Species",
          "Diet Breadth",
          "Habitat Requirement",
          "Offspring per Year",
          "Dispersal Ability"
        ],
        "rows": [
          [
            "Species W",
            "Broad (insects, seeds, fruit)",
            "Multiple forest & grassland types",
            "12–18",
            "High (migratory)"
          ],
          [
            "Species X",
            "Moderate (small rodents & birds)",
            "Lowland and mid-elevation woods",
            "4–6",
            "Moderate"
          ],
          [
            "Species Y",
            "Narrow (single cloud-forest nectar plant)",
            "Endemic to one high-elevation peak (>2,200 m)",
            "1 every 2 years",
            "Very low (non-migratory)"
          ],
          [
            "Species Z",
            "Broad (omnivorous scavenger)",
            "Coastal, urban, and forest edges",
            "8–10",
            "High"
          ]
        ]
      },
      "coach": "逐列扫描四类物种的生态特征：哪个物种同时叠加了“单一食性（specialist）”“局限孤立高海拔栖息地（无法继续向更高处退缩）”“极低繁殖率（K-选择）”和“极弱迁移能力”？",
      "options": [
        "Species W, because producing many offspring intensifies intraspecific competition during drought.",
        "Species X, because moderate dispersal exposes individuals to unfamiliar predators.",
        "Species Y, because its narrow diet, isolated mountaintop range, slow reproduction, and poor dispersal prevent adaptation or relocation.",
        "Species Z, because omnivorous scavengers depend strictly on stable cloud-forest nectar plants."
      ],
      "correct": 2,
      "explanation": "正确答案为 C（Species Y）。依据 APES CED (EIN-4.B.1 & 4.B.2)，Species Y 集齐了所有高灭绝风险特征：食性高度专一（仅依赖单一云雾林蜜源植物）、局限分布于单一孤立山顶（随着气候变暖无更高海拔可迁）、K-选择极低繁殖力（每两年仅产 1 仔，难以快速演化适应）以及极低迁移扩散能力。排错：A 错，Species W 广食、广布、高繁殖且强迁徙，风险最低；B 错，Species X 在各项指标上均显著强于 Species Y；D 错，Species Z 为广适杂食清道夫，且分布涵盖海岸与林缘，并不依赖单一云雾林蜜源植物。"
    },
    {
      "term": "Selective Pressure & Differential Fitness",
      "translation": "选择压力改变物种性状与适合度",
      "skill": "1.C",
      "rule": "选择压力通过改变不同性状个体的存活与繁殖适合度，驱动种群特征在代际间偏移。",
      "stem": "In Mozambique's Gorongosa National Park, intense illegal ivory poaching during the late 20th century reduced the African elephant population by over 90%. Researchers later found that the proportion of naturally tuskless females increased from 18.5% before poaching to 50.9% among post-war offspring. Which ecological concept best explains this shift?",
      "clue": "proportion of naturally tuskless females increased from 18.5% before poaching to 50.9% among post-war offspring",
      "coach": "关注核心逻辑：偷猎者专杀有象牙的大象，导致“无象牙”这一原本少见的遗传性状获得了更高的生存与繁殖优势。哪一个 CED 专业术语精确定义这种改变生物适合度的外部力量？",
      "options": [
        "Resource partitioning, because tusked and tuskless elephants divided food resources into separate canopy strata.",
        "Primary ecological succession, because elephant removal exposed bare bedrock for lichen colonization.",
        "Competitive exclusion, because tuskless elephants physically drove tusked elephants out of the national park.",
        "Selective pressure, because heavy ivory poaching lowered the survival of tusked elephants and increased the relative reproductive fitness of tuskless females."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。依据 APES CED (EIN-4.B.3)，选择压力（selective pressure）是指环境中任何改变生物行为与适合度（fitness）的因子。高强度象牙偷猎专门猎杀长有象牙的个体，使天生无象牙的雌象存活率和留下后代的相对概率大幅提高，从而推动后代无象牙基因频率由 18.5% 跃升至 50.9%。排错：A 错，资源分配指种间分化利用资源，不涉及偷猎筛选；B 错，初级演替始于裸岩无土环境；C 错，有象牙个体减少是人为偷猎致死，而非被无象牙个体竞争排斥。"
    },
    {
      "term": "Using Data to Support CITES vs. ESA Policy Solutions",
      "translation": "以数据支持保护策略与区分 CITES / ESA",
      "skill": "7.D",
      "rule": "打击跨国象牙/犀角/珍稀动物商业贸易必选 CITES；保护美国境内关键栖息地必选 ESA。",
      "stem": "Wildlife forensic surveys show that over 75% of illegal pangolin scales seized at international airports originate in Central Africa and are trafficked across borders for commercial sale in overseas markets. Which conservation policy is most directly supported by this evidence to curb cross-border trafficking of pangolins?",
      "clue": "trafficked across borders for commercial sale in overseas markets",
      "coach": "先抓取核心证据关键词“across borders for commercial sale in overseas markets（跨国商业走私销售）”。对照 APES 十大必考环保法案，哪一项国际条约专门管制濒危野生动植物及其身体部位的国际商业贸易？",
      "options": [
        "Expanding the U.S. Clean Water Act (CWA) to regulate dissolved oxygen in Central African rivers.",
        "Listing all pangolin species under CITES Appendix I to ban international commercial trade in pangolins and their scales, paired with criminalized anti-poaching enforcement.",
        "Applying the Delaney Clause to prohibit synthetic food additives in imported wildlife products.",
        "Enforcing the Resource Conservation and Recovery Act (RCRA) to track pangolin scales as hazardous industrial waste."
      ],
      "correct": 1,
      "explanation": "正确答案为 B。证据表明穿山甲鳞片危机主要由跨国商业走私驱动，因此将其全部物种列入《濒危野生动植物种国际贸易公约》（CITES）附录 I 以全面禁止国际商业贸易，并结合源头国偷猎入刑与执法（CED EIN-4.B.5），是最直接、有数据支撑的国际治理对策。排错：A 错，CWA 是美国国内水污染控制法，管辖地表水排放而非非洲跨国野生动物走私；C 错，Delaney Clause 约束美国加工食品中的致癌添加剂；D 错，RCRA 规范美国固体与危险废物的“从摇篮到坟墓”全过程管理。"
    }
  ],
  "environmental-science:9.10": [
    {
      "term": "Habitat Fragmentation, Edge Effects & Species Scale",
      "translation": "栖息地破碎化、边缘效应与物种尺度差异",
      "skill": "1.C",
      "rule": "公路/管道切割大森林 → 边缘比例激增、基因流受阻，深林专一/弱迁移物种受害远重于边缘广适种。",
      "stem": "A four-lane highway and parallel natural gas pipeline are constructed straight through a large, continuous temperate deciduous forest, dividing it into several smaller patches. Which ecological outcome best illustrates how habitat fragmentation affects inhabitants of this forest at different scales?",
      "clue": "how habitat fragmentation affects inhabitants of this forest at different scales",
      "coach": "紧扣 APES CED (EIN-4.C.2 & 4.C.3)：森林被道路和管道分割后，边缘区（edges）相对核心深林（interior）如何变化？哪类物种最受伤，哪类物种影响较小甚至受益？",
      "options": [
        "Interior specialists and low-mobility amphibians decline from edge effects, roadkill, and isolation, whereas edge generalists and birds suffer far less.",
        "Every species in the forest experiences an identical 50% population drop because fragmentation alters all trophic levels equally.",
        "Interior forest humidity and shade increase across the entire region, causing edge-adapted weeds and nest parasites to disappear.",
        "Genetic diversity within isolated salamander populations increases rapidly because smaller patches prevent predators from entering."
      ],
      "correct": 0,
      "explanation": "正确答案为 A。依据 APES CED (EIN-4.C.2 & 4.C.3)，公路与管道将连续森林切割成孤立小斑块后，边缘面积相对深林核心面积大幅增加（光照、风速、入侵杂草和巢寄生增多），同时阻断移动缓慢或需要大片深林核心的物种（如林栖两栖类和深林专一鸟类）的迁移与基因流；相反，偏好林缘的广适物种（如白尾鹿）或能轻松飞越道路的广布候鸟受负面影响要小得多，充分体现破碎化影响的物种尺度差异。排错：B 错，不同物种受影响程度并不相同；C 错，破碎化使边缘暴露增多、湿度下降而非全区遮阴增湿；D 错，小孤立种群因近亲繁殖与遗传漂变，遗传多样性会下降而非升高。"
    },
    {
      "term": "Advantages & Unintended Consequences of Habitat Corridors",
      "translation": "生态廊道的优势与潜在副作用权衡",
      "skill": "7.C",
      "rule": "生态廊道优势 = 恢复基因流与降路杀；潜在劣势 = 可能促进疫病/入侵物种扩散且造价高。",
      "stem": "To mitigate the fragmentation of grizzly bear and elk habitats along a major mountain interstate, conservation planners propose constructing vegetated wildlife overpass corridors connecting two separated national forest parcels. Which evaluation accurately identifies BOTH a major ecological advantage and a potential unintended disadvantage of this solution?",
      "clue": "BOTH a major ecological advantage and a potential unintended disadvantage of this solution",
      "coach": "典型 APES Skill 7.C（利弊双判题）：先锁定生态廊道的核心生态收益（恢复基因流/迁徙、减少车祸路杀），再锁定其经典生态副作用（通道也会让什么“不速之客”在斑块间畅通无阻？）。",
      "options": [
        "Advantage: eliminates all edge effects across both national forests; Disadvantage: prevents native animals from migrating seasonally.",
        "Advantage: permanently halts regional climate change through corridor tree planting; Disadvantage: converts native carnivores into herbivores.",
        "Advantage: reconnects isolated populations for gene flow and cuts roadkill; Disadvantage: high build cost and possible spread of disease or invasives.",
        "Advantage: removes the need for any protected areas or anti-poaching laws; Disadvantage: increases atmospheric CFC emissions from concrete bridges."
      ],
      "correct": 2,
      "explanation": "正确答案为 C。植被化野生动物天桥（habitat corridor）的核心生态优势在于重新连通被高速公路割裂的栖息地，促进孤立种群间的个体迁徙与基因交流（缓解近亲繁殖）并大幅降低路杀（CED EIN-4.C.6）；但依据 APES Skill 7.C 权衡分析，其潜在劣势与副作用在于建造成本高昂，且连通通道同样可能加速外来入侵物种、野生动物传染病或捕食者在原本隔离的斑块间扩散。排错：A 错，廊道本身边缘比例高，不可能消除所有边缘效应，且促进而非阻止迁徙；B 错，一条天桥绿带不可能阻止全球气候变化，更不会改变食性；D 错，廊道无法替代保护区与反偷猎法，且混凝土天桥不排放 CFCs。"
    },
    {
      "term": "Domestication Impacts on Genetic Biodiversity",
      "translation": "经济驯化对物种遗传多样性的负面影响",
      "skill": "1.C",
      "rule": "为经济回报定向选育商业蜂群或集约家畜 → 压缩物种内部遗传多样性 → 面对疫病与环境变化更脆弱。",
      "stem": "To maximize agricultural pollination and dairy production, commercial operations increasingly rely on heavily domesticated honeybee lines and a single high-yield breed of Holstein dairy cattle selected over generations for uniform economic traits. Based on the table below, how does this intensive domestication negatively affect biodiversity?",
      "clue": "how does this intensive domestication negatively affect biodiversity",
      "table": {
        "columns": [
          "Managed System",
          "Primary Economic Selection Goal",
          "Observed Biodiversity Trend"
        ],
        "rows": [
          [
            "Commercial honeybee colonies",
            "High honey yield, docile behavior, transportability",
            "Low genetic variation across managed hives; widespread susceptibility to Varroa mites and viruses"
          ],
          [
            "Holstein dairy cattle",
            "Maximum milk output per cow",
            "Over 90% of U.S. dairy herd derived from a narrow pool of elite sires; high vulnerability to shared diseases"
          ]
        ]
      },
      "coach": "细读表中“Observed Biodiversity Trend”一列，紧扣 APES CED (EIN-4.C.5)：为经济产值进行的高度驯化选育削减了哪一层次的生物多样性，进而引发何种生态与防疫隐患？",
      "options": [
        "Domestication increases species richness by transforming commercial livestock into top keystone predators.",
        "Domestication completely eliminates the risk of invasive species because uniform livestock outcompete wild weeds.",
        "Domestication rapidly increases genetic diversity within managed herds by maximizing random mutation rates.",
        "Selective breeding for uniform traits narrows genetic diversity, heightening vulnerability to novel parasites, diseases, and climate shifts."
      ],
      "correct": 3,
      "explanation": "正确答案为 D。依据 APES CED (EIN-4.C.5) 及表格证据，人类为追求高产蜜量、温顺性或高产奶量而对蜜蜂与奶牛进行高度定向驯化与窄谱繁育，大幅降低了物种内部的遗传多样性（genetic diversity）。当种群基因高度趋同时，面对瓦螨（Varroa mites）、病毒等寄生虫/病原体或极端气候波动的缓冲能力剧降，易爆发大面积死亡，同时密集管理的驯化种群还可能与野生近缘种竞争资源或传播病害。排错：A 错，家畜并非关键顶级捕食者，也不提高物种丰富度；B 错，单一高密度放牧反而常促进入侵杂草扩散；C 错，人工定向选育压缩而非增加群体遗传多样性。"
    }
  ]
};
