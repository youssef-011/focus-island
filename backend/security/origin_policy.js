const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);

function parseOrigin(value) {
  if (typeof value !== 'string' || !value || value === 'null') return null;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
        url.pathname !== '/' || url.search || url.hash) return null;
    return url;
  } catch {
    return null;
  }
}

function createOriginPolicy(env = process.env) {
  const production = env.NODE_ENV === 'production';
  const allowed = new Set();
  for (const value of (env.CORS_ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean)) {
    const url = parseOrigin(value);
    if (!url || (production && url.protocol !== 'https:')) {
      throw new Error('CORS_ALLOWED_ORIGINS must contain exact HTTP(S) origins (HTTPS in production)');
    }
    allowed.add(url.origin);
  }

  function allowsBrowserOrigin(origin) {
    const url = parseOrigin(origin);
    // Browser Origin headers are serialized origins, not arbitrary URLs.
    if (!url || origin !== url.origin) return false;
    return allowed.has(url.origin) || (!production && LOOPBACK.has(url.hostname));
  }

  return { allowsBrowserOrigin };
}

function isDevOtpEnabled(env = process.env) {
  return env.NODE_ENV !== 'production' && env.ENABLE_DEV_OTP === 'true';
}

function isPaymentEnabled(env = process.env) {
  return env.ENABLE_PAYMENTS === 'true';
}

module.exports = { createOriginPolicy, isDevOtpEnabled, isPaymentEnabled };
