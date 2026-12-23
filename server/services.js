'use strict';
const { createHmac, timingSafeEqual, randomUUID } = require('node:crypto');
const { insist } = require('./commerce');

function signed(raw, signature, secret) {
  const expected = createHmac('sha256', secret).update(raw).digest('hex');
  return (
    typeof signature === 'string' &&
    /^[0-9a-f]{64}$/.test(signature) &&
    timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  );
}

function razorpay(config, request = fetch) {
  const { key, secret, webhook } = config;
  if (!key || !secret || !webhook) return null;
  async function call(path, data) {
    const res = await request('https://api.razorpay.com/v1/' + path, {
      method: data ? 'POST' : 'GET',
      signal: AbortSignal.timeout(12000),
      headers: {
        'content-type': 'application/json',
        authorization: 'Basic ' + Buffer.from(key + ':' + secret).toString('base64'),
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    if (!res.ok) throw new Error('Razorpay unavailable');
    return res.json();
  }
  return {
    key,
    async create(order) {
      const result = await call('orders', {
        amount: order.total * 100,
        currency: 'INR',
        receipt: order.id,
      });
      insist(/^order_\w+$/.test(result.id), 'Invalid payment reference.', 502);
      return result.id;
    },
    async verify(order, data) {
      const payment = data.razorpay_payment_id;
      insist(
        order.reference &&
          data.razorpay_order_id === order.reference &&
          /^pay_\w+$/.test(payment) &&
          signed(order.reference + '|' + payment, data.razorpay_signature, secret),
        'Payment signature invalid.',
      );
      return call('payments/' + payment);
    },
    event(raw, signature) {
      insist(signed(raw, signature, webhook), 'Invalid webhook.', 401);
      const body = JSON.parse(raw.toString());
      return body.event === 'payment.captured' ? body.payload.payment.entity : null;
    },
  };
}

// Queue state is written with the order. Resend deduplicates a retried alert by order ID.
function mailer(db, config, request = fetch) {
  if (!config.token || !config.to || !config.from) return null;
  return async function notify(id) {
    const ref = db.collection('kcOrders').doc(id);
    const order = await db.runTransaction(async (tx) => {
      const o = (await tx.get(ref)).data();
      if (!o || o.alert !== 'queued' || (o.retryAt || 0) > Date.now()) return;
      tx.update(ref, { retryAt: Date.now() + 90000, attempts: (o.attempts || 0) + 1 });
      return o;
    });
    if (!order) return;
    async function recordAlert(fields) {
      const batch = db.batch();
      batch.update(ref, fields);
      batch.set(db.doc('kcSettings/orders'), { revision: randomUUID() });
      await batch.commit();
    }
    try {
      const res = await request('https://api.resend.com/emails', {
        method: 'POST',
        signal: AbortSignal.timeout(9000),
        headers: {
          authorization: 'Bearer ' + config.token,
          'content-type': 'application/json',
          'idempotency-key': 'kc-' + order.id,
        },
        body: JSON.stringify({
          from: config.from,
          to: [config.to],
          subject: 'Khushi Collection · ' + order.id,
          text: [
            order.status === 'PaymentReview' ? 'Late payment · check Razorpay' : 'New order received',
            order.id + ' · ' + order.payment + ' · INR ' + order.total,
            ...order.items.map((p) => p.code + ' ' + p.name + ' / ' + p.size + ' × ' + p.qty),
            'Open the secure order desk for delivery details.',
            config.adminUrl,
          ].join('\n'),
        }),
      });
      if (!res.ok) throw Error('Email provider error');
      await recordAlert({ alert: 'sent' });
    } catch {
      const exhausted = (order.attempts || 0) >= 4;
      await recordAlert({ alert: exhausted ? 'failed' : 'queued', retryAt: Date.now() + 120000 });
    }
  };
}
module.exports = { razorpay, mailer };
