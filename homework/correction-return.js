export const returnReasons = [
  {code:'analysis', label:'解析不完整', prompt:'请补上从题目条件到答案的关键推理或计算步骤。'},
  {code:'concept', label:'知识点理解错误', prompt:'请重新核对本题涉及的经济学概念，再用它解释你的答案。'},
  {code:'answer', label:'答案不正确', prompt:'请重读题干，核对最终答案，并说明修改依据。'},
  {code:'off_topic', label:'解析与题目不符', prompt:'请对照本题题号和条件，写出能支持本题答案的分析。'},
  {code:'attachment', label:'附件需重传', prompt:'请重新上传本题的清晰完整图片，确保题号、答案和推导都能看清。'},
];

export function returnButtons(className) {
  return returnReasons.map(({code,label}) =>
    `<button type="submit" class="${className}" value="revise" data-return-code="${code}">${label}（退回）</button>`
  ).join('');
}
