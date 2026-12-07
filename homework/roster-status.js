export function hasPublishedScore(row) {
  return Boolean(row.examResult ? !row.examResult.conflict : row.grade);
}

export function isUngradedSubmission(row) {
  return row.state === 'submitted' && !hasPublishedScore(row);
}
