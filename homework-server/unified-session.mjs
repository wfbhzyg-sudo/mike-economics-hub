import {HttpError} from './validation.mjs';
// The identity and membership reads remain authoritative on every request.
// Once the session is valid, independent database reads need not wait in line.
export async function loadUnifiedIdentity(externalAuth, req, db, now, verifiedSession) {
  // The portal renderer may already have checked this exact request. Never
  // carry a result into another request or reuse it for a membership check.
  const signed = verifiedSession === undefined ? await externalAuth.session(req) : verifiedSession;
  if (!signed) return null;
  if (signed.role === 'student' && (signed.must_change_password === true || signed.mustChangePassword === true)) {
    throw new HttpError(428, '首次登录请先修改密码。');
  }
  const key = 'bookself:' + signed.id;
  const [registeredClasses, existing] = await Promise.all([
    externalAuth.classrooms(signed), db.get(key),
  ]);
  let stored = existing;
  if (!stored) stored = await db.tx(async client => {
    let user = await db.get(key, client);
    if (!user) {
      user = {id: key, bookselfId: signed.id, username: signed.username,
        name: signed.name, role: signed.role, classIds: [], createdAt: now()};
      await db.put('user', user, client);
    }
    return user;
  });
  return {signed, registeredClasses, stored};
}
