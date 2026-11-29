// Compare integer counts before rounding a percentage for display.
export const accuracyLimits = [20, 40, 60];
export function belowAccuracy(stat, limit) {
  return !limit || Boolean(stat && stat.correct * 100 < Number(limit) * stat.total);
}
export function compareAccuracy(left, right, direction) {
  if (!left || !right) return Number(!left) - Number(!right);
  const difference = left.correct * right.total - right.correct * left.total;
  return (direction === 'desc' ? -difference : difference) || right.total - left.total;
}
export function accuracyOptions() {
  return '<option value="">不限正确率</option>' + accuracyLimits.map(n =>
    '<option value="' + n + '">正确率低于 ' + n + '%</option>').join('');
}
