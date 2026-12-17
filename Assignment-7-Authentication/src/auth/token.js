// Educational JWT-like token simulation. This is NOT a real signed JWT.
const encode = (value) => btoa(unescape(encodeURIComponent(JSON.stringify(value))))
  .replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');

export function createDemoToken(username, rememberMe) {
  const now = Date.now();
  const payload = {
    sub: username,
    iat: now,
    exp: now + (rememberMe ? 7 : 1) * 24 * 60 * 60 * 1000,
    demo: true
  };
  return `${encode({ alg: 'none', typ: 'JWT' })}.${encode(payload)}.demo-signature`;
}

export function inspectDemoToken(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3 || parts[2] !== 'demo-signature') return { valid: false, reason: 'Invalid token format' };
    const payload = JSON.parse(decodeURIComponent(escape(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))));
    if (!payload.sub || !payload.exp) return { valid: false, reason: 'Token payload is incomplete' };
    if (Date.now() >= payload.exp) return { valid: false, expired: true, reason: 'Session expired' };
    return { valid: true, payload };
  } catch {
    return { valid: false, reason: 'Token could not be read' };
  }
}
