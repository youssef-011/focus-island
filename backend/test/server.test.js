const { test, after, before } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
process.env.NODE_ENV = 'production';
process.env.CORS_ALLOWED_ORIGINS = 'https://app.example.com';
process.env.ENABLE_DEV_OTP = 'true';
process.env.ENABLE_PAYMENTS = 'false';
const app = require('../server');

let server;
let base;
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  if (server) await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()));
});

test('health permits a native client without Origin', async () => {
  const res = await fetch(base + '/health');
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('access-control-allow-origin'), null);
});

test('allowed browser Origin receives explicit CORS without credentials', async () => {
  const res = await fetch(base + '/health', { headers: { Origin: 'https://app.example.com' } });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('access-control-allow-origin'), 'https://app.example.com');
  assert.equal(res.headers.get('access-control-allow-credentials'), null);
});

test('unapproved and null origins are rejected before handlers', async () => {
  for (const origin of ['https://unknown.example.com', 'null']) {
    const res = await fetch(base + '/health', { headers: { Origin: origin } });
    assert.equal(res.status, 403);
    assert.equal(res.headers.get('access-control-allow-origin'), null);
  }
});

test('preflight is limited to approved browser origins', async () => {
  for (const [origin, status] of [['https://app.example.com', 204], ['https://unknown.example.com', 403]]) {
    const res = await fetch(base + '/payments/create-session', {
      method: 'OPTIONS',
      headers: { Origin: origin, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' },
    });
    assert.equal(res.status, status);
  }
});

test('production OTP is disabled and payment routes default off', async () => {
  for (const path of ['/api/auth/send-otp', '/api/auth/verify-otp', '/payments/create-session']) {
    const res = await fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    assert.equal(res.status, 503);
    const data = await res.json();
    assert.equal(data.success, false);
    assert.equal(Object.hasOwn(data, 'otp_preview'), false);
  }
});
