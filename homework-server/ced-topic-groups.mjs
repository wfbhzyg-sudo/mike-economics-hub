// Local display groups, not College Board topic numbers or question classifications.
// Each entry records a Chinese study label, CED reference and 1-based PDF page.
// English uses essential knowledge from the unit guides. The bank's six slots per
// unit have no official numeric equivalents. Its imported 1.1 is a mixed set.
// https://apcentral.collegeboard.org/media/pdf/ap-english-language-and-composition-course-and-exam-description.pdf
const english = {
  '1.1': ['修辞分析与论证综合练习', '1.A / 3.A / 4.A', 38],
  '1.2': ['写作缘起与写作目的', 'RHS-1.B–C', 37],
  '1.3': ['受众特征与写作语境', 'RHS-1.D–E', 38],
  '1.4': ['识别立场与可争辩的主张', 'CLE-1.A / CLE-1.D', 38],
  '1.5': ['用事实、事例与类比支持主张', 'CLE-1.B–C', 38],
  '1.6': ['在论证中嵌入引文与转述', 'CLE-1.E', 38],

  '2.1': ['受众的信念、价值观与需求', 'RHS-1.F', 43],
  '2.2': ['面向受众选择说服策略', 'RHS-1.G–H', 43],
  '2.3': ['按论证目的选择证据', 'CLE-1.F–G', 43],
  '2.4': ['判断证据是否充分', 'CLE-1.H', 43],
  '2.5': ['识别全文的中心论点', 'CLE-1.I', 44],
  '2.6': ['明示与隐含的中心论点', 'CLE-1.J', 44],

  '3.1': ['解释证据如何支持主张', 'CLE-1.K–L', 49],
  '3.2': ['综合多方观点与标注来源', 'CLE-1.M–N', 49],
  '3.3': ['从主张到结论的推理路径', 'REO-1.A–B', 50],
  '3.4': ['段落顺序与推理漏洞', 'REO-1.E–F', 50],
  '3.5': ['用叙事展开论证', 'REO-1.I', 50],
  '3.6': ['用因果关系展开论证', 'REO-1.J', 50],

  '4.1': ['引言如何引出议题', 'RHS-1.I', 55],
  '4.2': ['结尾如何回应写作目的', 'RHS-1.J', 55],
  '4.3': ['用中心论点预示论证思路', 'CLE-1.O', 56],
  '4.4': ['论证展开方式的选择', 'REO-1.G', 56],
  '4.5': ['按相同维度比较与对照', 'REO-1.K', 56],
  '4.6': ['用定义与描述阐明概念', 'REO-1.L', 56],

  '5.1': ['主体段中的主张、证据与评析', 'REO-1.M', 61],
  '5.2': ['句间与段间的逻辑衔接', 'REO-1.N', 62],
  '5.3': ['重复、指代与平行结构', 'REO-1.O', 62],
  '5.4': ['用过渡语引入和串联证据', 'REO-1.P–Q', 62],
  '5.5': ['词语的字面义与联想义', 'STL-1.A', 62],
  '5.6': ['修饰语与精准措辞如何传达立场', 'STL-1.B–C', 62],

  '6.1': ['筛选并整合多来源证据', 'CLE-1.P', 67],
  '6.2': ['判断来源的可信度', 'CLE-1.Q', 67],
  '6.3': ['区分立场与观察视角', 'CLE-1.R', 67],
  '6.4': ['识别材料的偏见与局限', 'CLE-1.S–T', 67],
  '6.5': ['根据新证据修正中心论点', 'CLE-1.U', 68],
  '6.6': ['作者语气及其转变', 'STL-1.D–F', 68],

  '7.1': ['复杂论证的开篇与收束', 'RHS-1.I–J', 73],
  '7.2': ['识别过度简化的论断', 'CLE-1.V–W', 74],
  '7.3': ['用修饰语限定主张的范围', 'CLE-1.X', 74],
  '7.4': ['用句序与语序突出重点', 'STL-1.G–H / STL-1.L', 74],
  '7.5': ['并列与主从结构的论证作用', 'STL-1.I–K', 74],
  '7.6': ['语法、标点与排版的修辞作用', 'STL-1.M–P', 74],

  '8.1': ['明喻、暗喻与类比的受众效果', 'RHS-1.K', 79],
  '8.2': ['句法与措辞对可信度的影响', 'RHS-1.L–M', 79],
  '8.3': ['根据受众与语境调整表达', 'RHS-1.N', 79],
  '8.4': ['用语言风格表达复杂观点与反讽', 'STL-1.Q–R', 80],
  '8.5': ['用修饰成分限定和补充意思', 'STL-1.S', 80],
  '8.6': ['插入语的表达效果', 'STL-1.T', 80],

  '9.1': ['将自己的论点置于已有争论中', 'CLE-1.Y', 85],
  '9.2': ['辨别材料之间的支持、补充与冲突', 'CLE-1.Z', 85],
  '9.3': ['让步与部分接受对方主张', 'CLE-1.AA–AB', 85],
  '9.4': ['以不同视角回应反方论证', 'CLE-1.AC', 85],
  '9.5': ['用证据和推理驳倒反方观点', 'CLE-1.AD', 86],
  '9.6': ['引入反方观点的时机与过渡', 'CLE-1.AE–AF', 86],
};

// The bank retains its five-unit sequence. Only the nine extra slots are
// grouped here by subject matter from the Fall 2024 framework (units 8–13).
// https://apcentral.collegeboard.org/media/pdf/ap-physics-c-electricity-and-magnetism-course-and-exam-description.pdf
const electromagnetism = {
  '1.6': ['电通量与面积矢量', '8.5.A', 41],
  '1.7': ['静电场中的能量守恒', '9.3.A', 53],
  '2.4': ['导体接触时的电荷重新分布', '10.2.A', 62],
  '2.5': ['平行板电容器的储能', '10.3.A.4–5', 64],
  '3.5': ['基尔霍夫回路定律', '11.6.A', 82],
  '3.6': ['基尔霍夫节点定律', '11.7.A', 83],
  '4.5': ['磁场的性质与磁场线', '12.1.A', 93],
  '5.4': ['磁通量与线圈取向', '13.1.A', 108],
  '5.5': ['LC 电路中的电磁振荡', '13.6.A', 116],
};

export function localCedGroup(unitId, topicId) {
  const match = /^(english-lang|physics-c-em)-unit-([1-9])$/.exec(unitId);
  if (!match || !/^\d\.\d$/.test(topicId) || topicId[0] !== match[2]) return null;
  const entry = (match[1] === 'english-lang' ? english : electromagnetism)[topicId];
  if (!entry) return null;
  const [name, reference, page] = entry;
  return {name, reference, page};
}
