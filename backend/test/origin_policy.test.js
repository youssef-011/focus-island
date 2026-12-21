const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createOriginPolicy, isDevOtpEnabled, isPaymentEnabled } = require('../security/origin_policy');

test('production default rejects all browser origins', () => {
  const policy = createOriginPolicy({ NODE_ENV: 'production' });
  for (const origin of ['https://example.com', 'http://localhost:8080', 'null', undefined])
    assert.equal(policy.allowsBrowserOrigin(origin), false);
});

test('production accepts only configured exact HTTPS origins', () => {
  const policy = createOriginPolicy({ NODE_ENV: 'production',
    CORS_ALLOWED_ORIGINS: 'https://app.example.com, https://example.net:8443/' });
  for (const origin of ['https://app.example.com', 'https://example.net:8443'])
    assert.equal(policy.allowsBrowserOrigin(origin), true);
  for (const origin of ['https://app.example.com.attacker.test', 'https://app.example.com:8443',
    'http://app.example.com', 'https://app.example.com/path', 'https://app.example.com/',
    'https://name@app.example.com', 'null'])
    assert.equal(policy.allowsBrowserOrigin(origin), false);
});

test('development supports Flutter Web on loopback, not arbitrary hosts', () => {
  const policy = createOriginPolicy({ NODE_ENV: 'development' });
  for (const origin of ['http://localhost:5173', 'http://127.0.0.1:8000', 'http://[::1]:8080'])
    assert.equal(policy.allowsBrowserOrigin(origin), true);
  for (const origin of ['http://localhost.example.com', 'http://192.168.1.2', 'file://localhost', 'null'])
    assert.equal(policy.allowsBrowserOrigin(origin), false);
});

test('invalid or wildcard production configuration fails closed', () => {
  for (const value of ['*', 'null', 'http://app.example.com', 'https://app.example.com/path',
    'https://user@app.example.com', 'https://app.example.com?x=1'])
    assert.throws(() => createOriginPolicy({ NODE_ENV: 'production', CORS_ALLOWED_ORIGINS: value }));
});

test('development OTP and live payments are explicit opt-ins', () => {
  assert.equal(isDevOtpEnabled({}), false);
  assert.equal(isDevOtpEnabled({ NODE_ENV: 'development', ENABLE_DEV_OTP: 'true' }), true);
  assert.equal(isDevOtpEnabled({ NODE_ENV: 'production', ENABLE_DEV_OTP: 'true' }), false);
  assert.equal(isPaymentEnabled({}), false);
  assert.equal(isPaymentEnabled({ ENABLE_PAYMENTS: 'true' }), true);
});
