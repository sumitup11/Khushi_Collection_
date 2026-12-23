'use strict';
// Integration tests use a disposable local Firestore database. Outbound services are doubles.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { once } = require('node:events');
const { Firestore } = require('@google-cloud/firestore');
const { createApp } = require('../server/app');
const { commerce } = require('../server/commerce');
const { products } = require('../catalog');
const { randomUUID } = crypto;
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:' + (process.env.DEMO_DB_PORT || 8787);
delete process.env.GOOGLE_APPLICATION_CREDENTIALS;
const db = new Firestore({ projectId: 'demo-test-' + randomUUID().slice(0, 10) });
const adminKey = randomUUID(),
  pw = randomUUID(),
  messages = [];
const secret = randomUUID(),
  hookSecret = randomUUID();
let server,
  base,
  maintenance,
  owner,
  buyer,
  other,
  failMail = false,
  failPayment = false;
const auth = (token) => (token ? { authorization: 'Bearer ' + token } : {});
const sig = (secret, raw) => crypto.createHmac('sha256', secret).update(raw).digest('hex');
let payCount = 0;
function gatewayPayment(id) {
  return { id: 'pay_' + id, order_id: id, status: 'captured', currency: 'INR', amount: 64800 };
}
async function stub(url, options) {
  if (url === 'https://api.resend.com/emails') {
    if (failMail) return { ok: false };
    messages.push(JSON.parse(options.body));
    return { ok: true };
  }
  if (url === 'https://api.razorpay.com/v1/orders') {
    if (failPayment) return { ok: false };
    assert.equal(JSON.parse(options.body).amount, 64800);
    return { ok: true, json: () => ({ id: 'order_' + ++payCount }) };
  }
  if (url.startsWith('https://api.razorpay.com/v1/payments/')) {
    return { ok: true, json: () => gatewayPayment(url.split('/').pop().slice(4)) };
  }
  throw Error('Unexpected external request');
}
async function api(route, token, body, status = 200) {
  const response = await fetch(base + '/api/' + route, {
    method: body ? 'POST' : 'GET',
    headers: { ...auth(token), 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await response.json();
  assert.equal(response.status, status, route + ' ' + (result.error || ''));
  return result;
}
const register = (name) =>
  api('auth/customer', null, { mode: 'register', email: name + '@example.invalid', password: pw });
const details = (changes = {}) => ({
  requestId: randomUUID(),
  items: [{ id: 10, size: 'XL', qty: 1 }],
  name: 'Test Buyer',
  phone: '9000000000',
  address: 'Example street 123',
  city: 'Test City',
  state: 'Test State',
  pin: '302001',
  payment: 'COD',
  total: 648,
  ...changes,
});
const stock = async () => (await api('shop')).stock[10].XL;
const place = async (input) => api('orders', buyer, input || details());
const adminChange = (id, status, tracking, expected) =>
  api('admin/orders/' + id, owner, { status, tracking }, expected);
async function webhook(payment, signature) {
  const raw = JSON.stringify({ event: 'payment.captured', payload: { payment: { entity: payment } } });
  const res = await fetch(base + '/api/razorpay/webhook', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Razorpay-Signature': signature || sig(hookSecret, raw),
    },
    body: raw,
  });
  return res.status;
}

before(async () => {
  const service = await createApp(db, {
    origins: ['https://sumitup11.github.io'],
    adminKey,
    request: stub,
    email: {
      token: randomUUID(),
      from: 'store@example.invalid',
      to: 'test@example.invalid',
      adminUrl: 'http://localhost/admin.html',
    },
    razor: { key: 'mock', secret, webhook: hookSecret },
  });
  maintenance = service.maintenance;
  server = service.app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = 'http://127.0.0.1:' + server.address().port;
  owner = (await api('auth/admin', null, { key: adminKey })).token;
  buyer = (await register('customer')).token;
  other = (await register('other')).token;
});
after(async () => {
  server?.close();
  await db.terminate();
});

test('50 styles, real-mode stock initially zero, SKU list matches Firestore', async () => {
  assert.equal(products.length, 50);
  assert.equal(new Set(products.map((p) => p.pic)).size, 50);
  assert.equal(Object.keys((await api('shop')).stock).length, 50);
  assert.equal(await stock(), 0);
  assert.equal((await api('shop')).demo, false);
  await api('orders', buyer, details(), 409);
});
test('store serves the banner and all 50 distinct catalogue photos locally', async () => {
  const photos = new Set();
  for (const id of [28405815, ...products.map((p) => p.pic)]) {
    const image = await fetch(base + '/images/' + id + '.jpg');
    assert.equal(image.status, 200);
    assert.equal(image.headers.get('content-type'), 'image/jpeg');
    photos.add(crypto.createHash('sha256').update(Buffer.from(await image.arrayBuffer())).digest('hex'));
  }
  assert.equal(photos.size, 51);
  assert.equal((await fetch(base + '/images/unknown.jpg')).status, 404);
});
test('sign-in, protected staff operations, logout, CORS and static allowlist', async () => {
  await api('auth/admin', null, { key: 'preview' }, 403);
  await api('admin/orders', null, null, 401);
  await api('admin/stock', other, null, 403);
  await api('admin/orders', buyer, null, 403);
  await api(
    'auth/customer',
    null,
    { mode: 'login', email: 'customer@example.invalid', password: 'wrongpassword' },
    401,
  );
  const login = await api('auth/customer', null, {
    mode: 'login',
    email: 'customer@example.invalid',
    password: pw,
  });
  await api('auth/logout', login.token, {});
  await api('orders', login.token, null, 401);
  const good = await fetch(base + '/api/shop', { headers: { Origin: 'https://sumitup11.github.io' } });
  assert.equal(good.headers.get('Access-Control-Allow-Origin'), 'https://sumitup11.github.io');
  for (const path of ['/.env', '/server/start.js', '/package.json', '/copy.html'])
    assert.equal((await fetch(base + path)).status, 404);
});
test('admin stock changes, limits and stale-update protection', async () => {
  const original = (await api('admin/stock', owner))[10];
  const next = { revision: original.revision, sizes: { ...original.sizes, XL: 8 } };
  await api('admin/stock/10', owner, next);
  assert.equal(await stock(), 8);
  await api('admin/stock/10', owner, original, 409);
  await api('admin/stock/10', owner, { ...next, sizes: { ...next.sizes, XL: -1 } }, 400);
});
test('server rechecks size, price, phone, PIN, payment mode, quantities', async () => {
  const item = details().items[0];
  for (const patch of [
    { pin: '123' },
    { phone: '1234567890' },
    { total: 1 },
    { payment: 'fake' },
    { address: '' },
    { items: [{ ...item, qty: -1 }] },
    { items: [{ ...item, size: '2XS' }] },
    { items: [item, item] },
  ])
    await api('orders', buyer, details(patch), patch.total === 1 ? 409 : 400);
  assert.equal(await stock(), 8);
});
test('idempotent COD order, staff email once, history isolation, fulfilment & tracking', async () => {
  const input = details();
  const o = await place(input);
  assert.equal(o.status, 'Placed');
  assert.equal(o.delivery, 49);
  assert.equal((await place(input)).id, o.id);
  assert.equal(messages.length, 1);
  assert.ok(messages[0].text.includes(o.id));
  assert.equal(messages[0].text.includes(input.phone), false);
  assert.equal(await stock(), 7);
  assert.equal((await api('orders', other)).length, 0);
  const saved = (await api('admin/orders', owner)).orders[0];
  assert.equal(saved.phone, input.phone);
  assert.equal(saved.alert, 'sent');
  await adminChange(o.id, 'Delivered', '', 409);
  await adminChange(o.id, 'Confirmed');
  await adminChange(o.id, 'Shipped', '', 400);
  await adminChange(o.id, 'Shipped', 'Courier 328');
  await adminChange(o.id, 'Delivered');
  const received = (await api('orders', buyer))[0];
  assert.equal(received.status, 'Delivered');
  assert.equal(received.tracking, 'Courier 328');
});
test('only one competing order can reserve remaining inventory, cancellation restores exactly once', async () => {
  const input = () => details({ items: [{ id: 10, size: 'XL', qty: 7 }], total: 4193 });
  const responses = await Promise.all(
    [input(), input()].map((v) =>
      fetch(base + '/api/orders', {
        method: 'POST',
        headers: { ...auth(buyer), 'Content-Type': 'application/json' },
        body: JSON.stringify(v),
      }),
    ),
  );
  assert.deepEqual(responses.map((r) => r.status).sort(), [200, 409]);
  assert.equal(await stock(), 0);
  const order = await responses.find((r) => r.ok).json();
  assert.equal(order.delivery, 0);
  await adminChange(order.id, 'Cancelled');
  await adminChange(order.id, 'Cancelled', '', 409);
  assert.equal(await stock(), 7);
});
test('email outage does not lose orders, background worker retries', async () => {
  failMail = true;
  const o = await place();
  const ref = db.collection('kcOrders').doc(o.id);
  assert.equal((await ref.get()).data().alert, 'queued');
  await ref.update({ retryAt: 0 });
  failMail = false;
  await maintenance();
  assert.equal((await ref.get()).data().alert, 'sent');
});
test('online payment cannot be marked paid by user input or tampered webhook', async () => {
  const o = await place(details({ payment: 'ONLINE' }));
  assert.equal(o.status, 'AwaitingPayment');
  const payment = gatewayPayment(o.gateway.reference);
  assert.equal(await webhook(payment, 'wrong'), 401);
  assert.equal(await webhook({ ...payment, amount: 12 }), 400);
  const verify = { razorpay_payment_id: payment.id, razorpay_order_id: payment.order_id };
  await api('orders/' + o.id + '/verify', buyer, verify, 400);
  verify.razorpay_signature = sig(secret, payment.order_id + '|' + payment.id);
  const count = messages.length;
  assert.equal((await api('orders/' + o.id + '/verify', buyer, verify)).status, 'Placed');
  assert.equal(await webhook(payment), 200);
  assert.equal(messages.length, count + 1);
  await adminChange(o.id, 'Cancelled', '', 400);
});
test('expired or dismissed payments release stock and late capture requires review', async () => {
  const n = await stock();
  const o = await place(details({ payment: 'ONLINE' }));
  await api('orders/' + o.id + '/abandon', other, {}, 404);
  await api('orders/' + o.id + '/abandon', buyer, {});
  await api('orders/' + o.id + '/abandon', buyer, {});
  assert.equal(await stock(), n);
  assert.equal(await webhook(gatewayPayment(o.gateway.reference)), 200);
  const repo = commerce(db);
  assert.equal((await repo.orders.doc(o.id).get()).data().status, 'PaymentReview');
  const pending = await place(details({ payment: 'ONLINE' }));
  await repo.orders.doc(pending.id).update({ createdAt: Date.now() - 31 * 60000 });
  await maintenance();
  assert.equal(await stock(), n);
  failPayment = true;
  await api('orders', buyer, details({ payment: 'ONLINE' }), 502);
  assert.equal(await stock(), n);
});
test('admin polling unchanged response contains no addresses and detects a new order', async () => {
  const state = await api('admin/orders', owner);
  assert.ok(state.revision);
  const endpoint = 'admin/orders?after=' + state.revision;
  assert.deepEqual(await api(endpoint, owner), { unchanged: true });
  const order = await place();
  const updated = await api(endpoint, owner);
  assert.notEqual(updated.revision, state.revision);
  assert.equal(updated.orders[0].id, order.id);
});
