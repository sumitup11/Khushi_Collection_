'use strict';
const crypto = require('node:crypto');
const scrypt = require('node:util').promisify(crypto.scrypt);
const path = require('node:path');
const express = require('express');
const { commerce, insist, field, sha } = require('./commerce');
const { razorpay, mailer } = require('./services');
const { products } = require('../catalog');
const root = path.join(__dirname, '..');
const random = () => crypto.randomBytes(32).toString('hex');
const passwordHash = (password, salt) =>
  scrypt(password, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
const equal = (a, b) => crypto.timingSafeEqual(Buffer.from(sha(a)), Buffer.from(sha(b)));
function customerOrder(o) {
  const { id, createdAt, items, subtotal, delivery, total, status, payment, tracking } = o;
  return { id, createdAt, items, subtotal, delivery, total, status, payment, tracking };
}
function orderList(snap, admin = false) {
  return snap.docs
    .map((doc) => {
      const o = doc.data();
      if (!admin) return customerOrder(o);
      const { name, phone, address, city, state, pin, alert, paymentId, updatedAt } = o;
      return { ...customerOrder(o), name, phone, address, city, state, pin, alert, paymentId, updatedAt };
    })
    .sort((a, b) => b.createdAt - a.createdAt);
}
async function createApp(db, config) {
  const app = express(),
    demo = !!config.demo;
  if (
    demo &&
    (!process.env.FIRESTORE_EMULATOR_HOST?.startsWith('127.0.0.1:') || !db.projectId.startsWith('demo-'))
  )
    throw Error('A demo must run on the local Firestore emulator.');
  const gateway = demo ? null : razorpay(config.razor || {}, config.request);
  const sendMail = demo ? null : mailer(db, config.email || {}, config.request);
  const shop = commerce(db, { initialStock: demo ? 8 : 0, mail: !!sendMail });
  const users = db.collection('kcCustomers'),
    sessions = db.collection('kcSessions');
  await shop.seed();
  app.disable('x-powered-by');
  if (config.proxy) app.set('trust proxy', 1);
  app.use((req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Referrer-Policy', 'no-referrer');
    next();
  });
  app.get('/health', (_, res) => res.json({ ok: true }));
  const api = express.Router();
  app.use('/api', api);
  api.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    const origin = req.get('Origin');
    if (origin && config.origins.includes(origin)) {
      res.set('Access-Control-Allow-Origin', origin);
      res.vary('Origin');
      res.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
      res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    }
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });
  // Verify the original bytes before decoding the webhook.
  api.post(
    '/razorpay/webhook',
    express.raw({ type: 'application/json', limit: '256kb' }),
    async (req, res) => {
      insist(gateway && Buffer.isBuffer(req.body), 'Payment not configured.', 400);
      const payment = gateway.event(req.body, req.get('X-Razorpay-Signature'));
      if (payment) {
        insist(typeof payment.order_id === 'string', 'Missing order reference.');
        const match = await shop.orders.where('reference', '==', payment.order_id).limit(1).get();
        insist(!match.empty, 'Order missing.', 404);
        const order = await shop.change(match.docs[0].id, 'capture', { payment });
        await alert(order);
      }
      res.json({ ok: true });
    },
  );
  api.use(express.json({ limit: '24kb' }));
  const attempts = new Map();
  api.use((req, res, next) => {
    if (req.method === 'POST') {
      insist(req.is('application/json') && req.body && !Array.isArray(req.body), 'Expected JSON.');
      const now = Date.now();
      const key = req.ip + (req.path.startsWith('/auth/') ? '/login' : '/write');
      const prev = attempts.get(key);
      const entry = prev?.until > now ? prev : { count: 0, until: now + 60000 };
      attempts.set(key, entry);
      insist(
        ++entry.count <= (key.endsWith('/login') ? 15 : 60),
        'Too many attempts. Wait one minute.',
        429,
      );
    }
    next();
  });
  async function issue(res, account) {
    const token = random();
    const expires = Date.now() + (account.admin ? 4 : 168) * 3600000;
    await sessions.doc(sha(token)).create({ ...account, expires: new Date(expires) });
    res.json({ token, expires, email: account.email, admin: !!account.admin });
  }
  const authorize = (admin) => async (req, res, next) => {
    const token = req.get('Authorization')?.match(/^Bearer ([0-9a-f]{64})$/)?.[1];
    insist(token, 'Please sign in again.', 401);
    req.sessionRef = sessions.doc(sha(token));
    const account = (await req.sessionRef.get()).data();
    insist(account && account.expires.toMillis() > Date.now(), 'Please sign in again.', 401);
    insist(admin === !!account.admin, 'Access denied.', 403);
    req.account = account;
    next();
  };
  const customer = authorize(false),
    staff = authorize(true);
  api.get('/shop', async (req, res) =>
    res.json({ demo, online: !!gateway, stock: await shop.publicStock() }),
  );
  api.post('/auth/admin', async (req, res) => {
    insist(
      demo ||
        (config.adminKey?.length >= 24 &&
          typeof req.body.key === 'string' &&
          equal(req.body.key, config.adminKey)),
      'Admin access denied.',
      403,
    );
    await issue(res, { admin: true });
  });
  api.post('/auth/customer', async (req, res) => {
    const { mode, password } = req.body;
    insist(mode === 'register' || mode === 'login', 'Choose sign in or registration.');
    const email = field(req.body.email, 'email', 6, 180).toLowerCase();
    insist(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Enter a valid email.');
    insist(
      typeof password === 'string' && password.length >= 8 && password.length <= 128,
      'Use 8 to 128 password characters.',
    );
    const ref = users.doc(sha(email));
    const user = (await ref.get()).data();
    const salt = user?.salt || random();
    const hash = (await passwordHash(password, salt)).toString('hex');
    if (mode === 'register') {
      insist(!user, 'This email already has an account. Sign in instead.', 409);
      await ref.create({ salt, hash, createdAt: Date.now() });
    } else {
      insist(user && equal(user.hash, hash), 'Incorrect email or password.', 401);
    }
    await issue(res, { uid: ref.id, email, admin: false });
  });
  api.post('/auth/logout', async (req, res) => {
    const token = req.get('Authorization')?.match(/^Bearer ([0-9a-f]{64})$/)?.[1];
    if (token) await sessions.doc(sha(token)).delete();
    res.json({ ok: true });
  });
  async function alert(order) {
    if (sendMail && order.alert === 'queued') {
      try {
        await sendMail(order.id);
      } catch {
        console.warn('Shop alert queued for retry.');
      }
    }
  }
  api.get('/orders', customer, async (req, res) => {
    const history = await shop.orders.where('uid', '==', req.account.uid).get();
    res.json(orderList(history));
  });
  api.post('/orders', customer, async (req, res) => {
    insist(req.body.payment === 'COD' || gateway, 'Online payment is not available.');
    let order = await shop.place(req.account.uid, req.body);
    if (order.status === 'AwaitingPayment') {
      if (!order.reference) {
        // Claim the one gateway request before contacting Razorpay.
        const ref = shop.orders.doc(order.id);
        const claimed = await db.runTransaction(async (t) => {
          const current = (await t.get(ref)).data();
          if (current.starting || current.status !== 'AwaitingPayment') return false;
          t.update(ref, { starting: true });
          return true;
        });
        insist(claimed, 'Already starting this payment. Check My orders.', 409);
        try {
          const reference = await gateway.create(order);
          order = await shop.change(order.id, 'attach', { reference });
        } catch {
          await shop.change(order.id, 'abandon');
          insist(false, 'Online payment unavailable. Reopen checkout or choose cash on delivery.', 502);
        }
      }
      return res.json({
        ...customerOrder(order),
        gateway: { key: gateway.key, reference: order.reference },
      });
    }
    await alert(order);
    res.json(customerOrder(order));
  });
  api.post('/orders/:id/abandon', customer, async (req, res) => {
    res.json(customerOrder(await shop.change(req.params.id, 'abandon', { uid: req.account.uid })));
  });
  api.post('/orders/:id/verify', customer, async (req, res) => {
    insist(gateway && /^KC-[0-9A-F]{16}$/.test(req.params.id), 'Invalid order.');
    const order = (await shop.orders.doc(req.params.id).get()).data();
    insist(order?.uid === req.account.uid && order.payment === 'ONLINE', 'Order not found.', 404);
    const payment = await gateway.verify(order, req.body);
    if (payment.status !== 'captured') return res.json(customerOrder(order));
    const result = await shop.change(order.id, 'capture', { payment });
    await alert(result);
    res.json(customerOrder(result));
  });
  api.get('/admin/orders', staff, async (req, res) => {
    // The normal 15-second refresh reads one marker, not the entire order history.
    const revision = (await shop.version.get()).data()?.revision || 'empty';
    if (req.query.after === revision) return res.json({ unchanged: true });
    const list = orderList(await shop.orders.get(), true);
    res.json({ orders: list, mail: !!sendMail, revision });
  });
  api.post('/admin/orders/:id', staff, async (req, res) => {
    const { status, tracking } = req.body;
    insist(['Confirmed', 'Shipped', 'Delivered', 'Cancelled'].includes(status), 'Invalid order status.');
    const result = await shop.change(req.params.id, status, { tracking });
    res.json(customerOrder(result));
  });
  api.get('/admin/stock', staff, async (req, res) => {
    const snap = await shop.inventory.get();
    res.json(Object.fromEntries(snap.docs.map((doc) => [doc.id, doc.data()])));
  });
  api.post('/admin/stock/:id', staff, async (req, res) => {
    res.json(await shop.stock(req.params.id, req.body.sizes, req.body.revision));
  });
  api.use((req, res) => res.status(404).json({ error: 'Unknown route.' }));
  app.use((err, req, res, next) => {
    const status =
      err.publicStatus ||
      (err.status === 400 ? 400 : err.status === 413 ? 413 : err.code === 6 ? 409 : 500);
    if (status === 500) console.warn('Request failed', req.method, req.path, err.code || err.name);
    res
      .status(status)
      .json({
        error: err.publicStatus
          ? err.message
          : status === 409
            ? 'Request already exists.'
            : 'Unable to process request. Please retry.',
      });
  });
  // Explicit allowlist ensures the server never offers configuration files or credentials.
  for (const file of [
    'index.html',
    'khushi.css',
    'khushi.js',
    'catalog.js',
    'order-ui.css',
    'order-ui.js',
    'store-config.js',
    'admin.html',
    'admin.js',
  ]) {
    app.get('/' + file, (req, res) => res.sendFile(path.join(root, file)));
  }
  for (const id of new Set([28405815, ...products.map((p) => p.pic)])) {
    app.get('/images/' + id + '.jpg', (req, res) =>
      res.sendFile(path.join(root, 'images', id + '.jpg'), { maxAge: '1d' }),
    );
  }
  app.get('/', (req, res) => res.sendFile(path.join(root, 'index.html')));
  // Only the isolated demo offers the copy page. Never walk the working directory.
  if (demo) {
    app.get('/code.html', (req, res) => res.sendFile(path.join(root, 'code.html')));
    app.get('/code-files.json', async (req, res) => {
      const { readFile } = require('node:fs/promises');
      const names = [
        'index.html', 'khushi.css', 'khushi.js', 'catalog.js', 'order-ui.css', 'order-ui.js',
        'admin.html', 'admin.js', 'store-config.js', 'server/start.js', 'server/app.js',
        'server/commerce.js', 'server/services.js', 'server/demo.js', 'package.json', 'package-lock.json',
        'firebase.json', 'firestore.rules', '.gitignore', '.gitattributes', '_config.yml', 'README.md',
        'tests/orders.test.js', 'tests/checkout.py', 'tests/pages.py', 'code.html'
      ];
      const contents = await Promise.all(names.map(async name=>[name,await readFile(path.join(root,name),'utf8')]));
      res.set('Cache-Control','no-store').json(Object.fromEntries(contents));
    });
  }
  if (demo && config.copyDir) {
    for (const name of ['copy.html', 'original.txt', 'sources.json'])
      app.get('/' + name, (req, res) => res.sendFile(path.join(config.copyDir, name)));
  }
  let active = false;
  async function maintenance() {
    if (active) return;
    active = true;
    try {
      for (const [ip, entry] of attempts) if (entry.until <= Date.now()) attempts.delete(ip);
      await shop.expire();
      if (sendMail) {
        const queue = await shop.orders.where('alert', '==', 'queued').limit(25).get();
        for (const entry of queue.docs) await sendMail(entry.id);
      }
      const stale = await sessions.where('expires', '<', new Date()).limit(100).get();
      if (stale.size) {
        const batch = db.batch();
        stale.forEach((doc) => batch.delete(doc.ref));
        await batch.commit();
      }
    } finally {
      active = false;
    }
  }
  return { app, maintenance };
}
module.exports = { createApp };
