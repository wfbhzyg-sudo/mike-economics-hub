// Only the authenticated issuer's policy can opt in. Missing or malformed
// timestamps on old records must never grant indefinite access.
export function reportLinkLifetime(permanent) {
  return permanent === true
    ? {permanent:true, expires:null}
    : {expires:Date.now() + 14 * 86400000};
}

export function reportLinkActive(record) {
  return record?.permanent === true
    ? record.expires === null
    : Number.isFinite(record?.expires) && record.expires > Date.now();
}
