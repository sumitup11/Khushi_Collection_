'use strict';
const crypto = require('node:crypto');
const { products, availableSizes } = require('../catalog');

const sha = (value) => crypto.createHash('sha256').update(value).digest('hex');
function insist(condition, message, status = 400) {
  if (!condition) throw Object.assign(new Error(message), { publicStatus: status });
}
function field(value, label, min, max) {
  insist(
    typeof value === 'string' && value.trim().length >= min && value.trim().length <= max,
    'Check ' + label + '.',
  );
  return value.trim();
}
function priceOrder(input) {
  const name = field(input.name, 'full name', 2, 90);
  const phone = field(input.phone, 'mobile number', 10, 10);
  const pin = field(input.pin, 'PIN code', 6, 6);
  const address = field(input.address, 'delivery address', 8, 300);
  const city = field(input.city, 'city', 2, 70);
  const state = field(input.state, 'state', 2, 70);
  insist(/^[6-9]\d{9}$/.test(phone), 'Enter a 10-digit Indian mobile number.');
  insist(/^[1-9]\d{5}$/.test(pin), 'Enter a valid 6-digit PIN code.');
  insist(['COD', 'ONLINE'].includes(input.payment), 'Choose a payment method.');
  insist(
    Array.isArray(input.items) && input.items.length > 0 && input.items.length <= 30,
    'Choose 1 to 30 styles.',
  );
  const keys = new Set();
  const items = input.items.map((line) => {
    const p = products[line?.id];
    insist(
      Number.isInteger(line?.id) && p && availableSizes(p).includes(line.size),
      'Check product and size.',
    );
    const key = p.id + ':' + line.size;
    insist(
      Number.isInteger(line.qty) && line.qty > 0 && line.qty <= 20 && !keys.has(key),
      'Check quantity or remove duplicate styles.',
    );
    keys.add(key);
    return { id: p.id, code: p.code, name: p.name, size: line.size, qty: line.qty, price: p.price };
  });
  const subtotal = items.reduce((sum, p) => sum + p.price * p.qty, 0);
  const delivery = subtotal < 999 ? 49 : 0;
  const total = subtotal + delivery;
  insist(input.total === total, 'Price changed. Refresh and check your bag.', 409);
  return {
    name,
    phone,
    address,
    city,
    state,
    pin,
    items,
    subtotal,
    delivery,
    total,
    payment: input.payment,
  };
}

const transitions = {
  Placed: ['Confirmed', 'Cancelled'],
  Confirmed: ['Shipped', 'Cancelled'],
  Shipped: ['Delivered'],
  Delivered: [],
  Cancelled: [],
  AwaitingPayment: [],
  PaymentReview: [],
};
const stockById = (snapshot) => Object.fromEntries(snapshot.docs.map((d) => [d.id, d.data().sizes]));
const alertState = (mail) => (mail ? 'queued' : 'off');

function commerce(db, { initialStock = 0, mail = false } = {}) {
  const inventory = db.collection('kcInventory'),
    orders = db.collection('kcOrders');
  const marker = db.doc('kcSettings/catalogue');
  const version = db.doc('kcSettings/orders');
  const touch = (t) => t.set(version, { revision: crypto.randomUUID() });
  async function seed() {
    await db.runTransaction(async (t) => {
      if ((await t.get(marker)).exists) return;
      for (const p of products) {
        t.create(inventory.doc(String(p.id)), {
          sizes: Object.fromEntries(availableSizes(p).map((k) => [k, initialStock])),
          revision: 0,
        });
      }
      t.create(marker, { createdAt: Date.now() });
    });
  }

  // Read every involved style first, then write stock and order in the same transaction.
  async function adjust(t, items, direction) {
    const refs = [...new Set(items.map((p) => p.id))].map((id) => inventory.doc(String(id)));
    const snapshots = await t.getAll(...refs);
    for (const doc of snapshots) {
      const data = doc.data();
      insist(data, 'Style unavailable.', 409);
      for (const item of items.filter((p) => String(p.id) === doc.id)) {
        const left = data.sizes[item.size] + direction * item.qty;
        insist(
          Number.isSafeInteger(left) && left >= 0,
          item.name + ' · ' + item.size + ' has insufficient stock.',
          409,
        );
        data.sizes[item.size] = left;
      }
      t.update(doc.ref, { sizes: data.sizes, revision: data.revision + 1 });
    }
  }
  async function place(uid, input) {
    const payload = priceOrder(input);
    insist(
      typeof input.requestId === 'string' && /^[a-f0-9-]{32,40}$/i.test(input.requestId),
      'Refresh checkout.',
    );
    const id =
      'KC-' +
      sha(uid + '|' + input.requestId)
        .slice(0, 16)
        .toUpperCase();
    const ref = orders.doc(id);
    const fingerprint = sha(JSON.stringify(payload));
    const pending = payload.payment === 'ONLINE';
    return db.runTransaction(async (t) => {
      const found = (await t.get(ref)).data();
      if (found) {
        insist(
          found.uid === uid && found.fingerprint === fingerprint,
          'This checkout already exists. Check My orders.',
          409,
        );
        return found;
      }
      await adjust(t, payload.items, -1);
      const now = Date.now();
      const order = {
        id,
        uid,
        ...payload,
        status: pending ? 'AwaitingPayment' : 'Placed',
        fingerprint,
        createdAt: now,
        updatedAt: now,
        tracking: '',
        alert: pending ? 'waiting' : alertState(mail),
      };
      t.create(ref, order);
      touch(t);
      return order;
    });
  }

  // A second cancel, expiry job or duplicated webhook cannot release stock twice.
  async function change(id, action, { uid, tracking = '', payment, reference } = {}) {
    insist(/^KC-[0-9A-F]{16}$/.test(id), 'Invalid order number.');
    const ref = orders.doc(id);
    return db.runTransaction(async (t) => {
      const order = (await t.get(ref)).data();
      insist(order && (!uid || uid === order.uid), 'Order not found.', 404);
      const delta = { updatedAt: Date.now() };
      if (action === 'attach') {
        insist(order.status === 'AwaitingPayment' && !order.reference, 'Payment already started.', 409);
        delta.reference = reference;
      } else if (action === 'capture') {
        insist(
          order.payment === 'ONLINE' &&
            payment.order_id === order.reference &&
            payment.currency === 'INR' &&
            payment.amount === order.total * 100 &&
            payment.status === 'captured' &&
            /^pay_\w+$/.test(payment.id),
          'Payment details do not match.',
        );
        if (order.paymentId) {
          insist(payment.id === order.paymentId, 'Unexpected payment ID.', 409);
          return order;
        }
        delta.status = order.status === 'Cancelled' ? 'PaymentReview' : 'Placed';
        delta.paymentId = payment.id;
        delta.alert = alertState(mail);
      } else if (action === 'abandon') {
        if (order.status !== 'AwaitingPayment') return order;
        await adjust(t, order.items, +1);
        delta.status = 'Cancelled';
        delta.alert = 'off';
      } else {
        insist(
          transitions[order.status]?.includes(action),
          'That order update is no longer available.',
          409,
        );
        if (action === 'Cancelled') {
          insist(order.payment === 'COD', 'Reconcile paid orders in Razorpay before cancellation.');
          await adjust(t, order.items, +1);
          if (order.alert === 'queued') delta.alert = 'off';
        }
        if (action === 'Shipped') delta.tracking = field(tracking, 'courier and tracking number', 3, 150);
        delta.status = action;
      }
      t.update(ref, delta);
      touch(t);
      return { ...order, ...delta };
    });
  }
  async function stock(id, sizes, revision) {
    const product = products[id];
    insist(
      product?.code && String(product.id) === id && sizes && typeof sizes === 'object',
      'Check style.',
    );
    const values = {};
    for (const size of availableSizes(product)) {
      const n = sizes[size];
      insist(
        Number.isSafeInteger(n) && n >= 0 && n <= 100000,
        'Stock must be a whole number from 0 to 100000.',
      );
      values[size] = n;
    }
    const ref = inventory.doc(id);
    return db.runTransaction(async (t) => {
      const item = (await t.get(ref)).data();
      insist(item && item.revision === revision, 'Stock changed. Reload stock and try again.', 409);
      const next = { sizes: values, revision: revision + 1 };
      t.update(ref, next);
      return next;
    });
  }
  async function expire() {
    const pending = await orders.where('status', '==', 'AwaitingPayment').get();
    for (const doc of pending.docs) {
      if (doc.data().createdAt <= Date.now() - 30 * 60000) await change(doc.id, 'abandon');
    }
  }
  return {
    seed,
    place,
    change,
    stock,
    expire,
    orders,
    inventory,
    version,
    publicStock: async () => stockById(await inventory.get()),
  };
}

module.exports = { commerce, insist, field, sha };
