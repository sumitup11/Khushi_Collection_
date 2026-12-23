'use strict';
const $ = (id) => document.getElementById(id);
const money = (n) => '₹' + n.toLocaleString('en-IN');
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const base = ORDER_SERVICE.replace(/\/$/, '');
const labels = {
  Placed: 'New',
  Confirmed: 'Confirmed',
  Shipped: 'Shipped',
  Delivered: 'Delivered',
  Cancelled: 'Cancelled',
  AwaitingPayment: 'Payment pending',
  PaymentReview: 'Review payment',
};
const states = { Placed: 'Confirmed', Confirmed: 'Shipped', Shipped: 'Delivered' };
const verbs = { Placed: 'Confirm order', Confirmed: 'Mark shipped', Shipped: 'Mark delivered' };
let token = '',
  orders = [],
  items = {},
  demo = false,
  view = 'orders',
  revision = '',
  notify = false,
  isBusy = false,
  timer,
  previous;
const speech = (s) => {
  $('message').textContent = s;
};
function signOut() {
  clearInterval(timer);
  token = '';
  orders = [];
  items = {};
  previous = null;
  revision = '';
  notify = false;
  $('notify').hidden = true;
  $('records').replaceChildren();
  $('desk').hidden = true;
  $('logout').hidden = true;
  $('gate').hidden = false;
  $('adminKey').value = '';
}
async function call(path, body) {
  const r = await fetch(base + '/api/' + path, {
    cache: 'no-store',
    signal: AbortSignal.timeout(20000),
    method: body ? 'POST' : 'GET',
    headers: {
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => null);
  if (r.status === 401) signOut();
  if (!r.ok || !data) throw Error(data?.error || 'Cannot connect to order service.');
  return data;
}
async function busy(task) {
  if (isBusy) return;
  isBusy = true;
  try {
    await task();
  } catch (e) {
    speech(e.message);
  } finally {
    isBusy = false;
  }
}
function statusCard(o) {
  const isNew = o.status === 'Placed';
  const pay = o.payment === 'COD' ? 'Cash on delivery' : o.paymentId ? 'Captured online' : 'Online';
  const alert = {
    sent: 'Email sent',
    off: 'Email off',
    queued: 'Email queued',
    failed: 'Email failed',
    waiting: 'Awaiting payment',
  }[o.alert];
  const line = o.items
    .map(
      (p) => `<div class="order-item">
    <div><b>${esc(p.name)} × ${p.qty}</b><small>${esc(p.code)} · ${esc(p.size)}</small></div>
    <span>${money(p.price * p.qty)}</span></div>`,
    )
    .join('');
  return `<section class="ticket">
    <div class="ticket-top">
      <div><span class="badge ${o.status}">${labels[o.status]}</span> <strong>${o.id}</strong></div>
      <small>${new Date(o.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })} IST</small>
    </div>
    <div class="ticket-details">
      <div class="buyer"><small>DELIVER TO</small><h3>${esc(o.name)}</h3>
        <p>${esc(o.address)}<br>${esc(o.city)}, ${esc(o.state)} · ${esc(o.pin)}</p>
        ${demo ? esc(o.phone) : `<a href="tel:+91${esc(o.phone)}">+91 ${esc(o.phone)}</a>`}
      </div>
      <div>${line}
        <div class="spread"><small>Delivery</small><small>${o.delivery ? money(o.delivery) : 'Free'}</small></div>
        <div class="spread"><span>${pay}</span><strong>${money(o.total)}</strong></div>
        ${o.paymentId ? `<small>Reference · ${esc(o.paymentId)}</small>` : ''}
      </div>
    </div>
    ${o.tracking ? `<p>Tracking · ${esc(o.tracking)}</p>` : ''}
    ${o.status === 'PaymentReview' ? '<p>Payment arrived after cancellation. Reconcile in Razorpay before dispatch.</p>' : ''}
    <div class="ticket-actions">
      <small>${alert}</small>
      ${o.payment === 'COD' && (isNew || o.status === 'Confirmed') ? `<button data-id="${o.id}" data-cancel class="plain">Cancel order</button>` : ''}
      ${
        states[o.status]
          ? `<form data-order="${o.id}" data-status="${states[o.status]}">
        ${o.status === 'Confirmed' ? '<input name="tracking" placeholder="Courier & tracking number" aria-label="Courier and tracking number" required minlength="3" maxlength="150">' : ''}
        <button>${verbs[o.status]}</button>
      </form>`
          : ''
      }
    </div>
  </section>`;
}
function stockCard(p) {
  const item = items[p.id];
  if (!item) return '';
  return `<form class="stock-line" data-product="${p.id}">
    <div><h3>${esc(p.name)}</h3><small>${p.code}</small></div>
    <div class="size-grid">${availableSizes(p)
      .map(
        (s) => `<label>${s}
      <input required type="number" min="0" max="100000" name="${s}" value="${item.sizes[s]}"></label>`,
      )
      .join('')}</div>
    <button>Save stock</button>
  </form>`;
}
function show() {
  const q = $('query').value.toLowerCase().trim();
  const state = $('statusFilter').value;
  const filtered =
    view === 'orders'
      ? orders
          .filter(
            (o) =>
              (!state || o.status === state) &&
              [o.name, o.id, o.phone, ...o.items.map((p) => p.code)].join(' ').toLowerCase().includes(q),
          )
          .map(statusCard)
      : products.filter((p) => (p.name + ' ' + p.code).toLowerCase().includes(q)).map(stockCard);
  $('records').innerHTML =
    filtered.join('') ||
    `<div class="blank">
    <h2>${q || state ? 'No matches' : 'No orders yet'}</h2>
    <p>${q || state ? 'Try a different search or filter.' : 'New orders appear here when customers check out.'}</p>
    ${demo && !orders.length ? '<a class="btn" href="./#demo" target="_blank" rel="noopener">Try a test order ↗</a>' : ''}
  </div>`;
}
async function sync(auto = false) {
  const auth = token;
  const data = await call(
    'admin/orders' + (auto && revision ? '?after=' + encodeURIComponent(revision) : ''),
  );
  if (!token || token !== auth) return;
  $('syncTime').textContent = 'Updated ' + new Date().toLocaleTimeString('en-IN');
  if (data.unchanged) return;
  revision = data.revision;
  const newCount = previous
    ? data.orders.filter((o) => o.status === 'Placed' && !previous.has(o.id)).length
    : 0;
  previous = new Set(data.orders.filter((o) => o.status === 'Placed').map((o) => o.id));
  const changed = JSON.stringify(data.orders) !== JSON.stringify(orders);
  orders = data.orders;
  const count = (s) => orders.filter((o) => o.status === s).length;
  $('placed').textContent = count('Placed');
  $('confirmed').textContent = count('Confirmed');
  $('shipped').textContent = count('Shipped');
  $('sales').textContent = money(
    orders.reduce((sum, o) => sum + (o.status === 'Delivered' ? o.total : 0), 0),
  );
  document.title =
    (count('Placed') ? '(' + count('Placed') + ') ' : '') + 'Order desk · Khushi Collection';
  $('alerts').textContent = data.mail
    ? 'Owner email alerts enabled.'
    : 'Email alerts off · Orders are saved here. This page refreshes every 15 seconds.';
  if (newCount) {
    const msg = newCount + ' new order' + (newCount === 1 ? '' : 's') + ' received.';
    speech(msg);
    if (notify && Notification.permission === 'granted') {
      try {
        const alert = new Notification('Khushi Collection', { body: msg, tag: 'khushi-orders' });
        alert.onclick = () => {
          window.focus();
          alert.close();
        };
      } catch {
        speech(msg + ' Desktop alerts unavailable in this browser.');
      }
    }
  }
  if (view === 'stock' && !auto) {
    const result = await call('admin/stock');
    if (token !== auth) return;
    items = result;
  }
  const editing = [...document.querySelectorAll('[name=tracking]')].some((el) => el.value);
  if (!auto || (view === 'orders' && changed && !editing)) show();
  if (auto && changed && editing) speech('Orders changed. Finish tracking details, then refresh.');
}
async function login(key) {
  token = (await call('auth/admin', { key })).token;
  $('adminKey').value = '';
  await sync();
  $('gate').hidden = true;
  $('desk').hidden = false;
  $('logout').hidden = false;
  $('deskType').textContent = demo ? 'PRIVATE DEMO · SAMPLE ORDERS' : 'KHUSHI COLLECTION · ADMIN';
  speech('');
  $('notify').hidden = typeof Notification === 'undefined' || !window.isSecureContext;
  timer = setInterval(() => {
    if (token && (!document.hidden || notify)) busy(() => sync(true));
  }, 15000);
}
$('access').onsubmit = (e) => {
  e.preventDefault();
  busy(() => login($('adminKey').value));
};
$('notify').onclick = async () => {
  if (notify) notify = false;
  else {
    try {
      notify = (await Notification.requestPermission()) === 'granted';
    } catch {
      notify = false;
    }
    if (!notify) {
      speech('Browser notifications unavailable. Keep this tab open for updates.');
      return;
    }
  }
  $('notify').textContent = notify ? 'Alerts on ✓' : 'Desktop alerts';
  speech(notify ? 'Desktop alerts enabled for this tab. Keep it open.' : 'Desktop alerts off.');
};
$('logout').onclick = () =>
  busy(async () => {
    try {
      await call('auth/logout', {});
    } finally {
      signOut();
      speech('Signed out. Reload to sign in again.');
    }
  });
$('sync').onclick = () =>
  busy(async () => {
    await sync();
    speech('Orders refreshed.');
  });
function switchTo(tab) {
  busy(async () => {
    view = tab;
    $('query').value = '';
    $('statusFilter').value = '';
    $('statusFilter').hidden = tab === 'stock';
    $('query').placeholder =
      tab === 'stock' ? 'Search style name or KC code' : 'Search order number, name or mobile';
    for (const name of ['orders', 'stock'])
      $(name + 'Tab').setAttribute('aria-pressed', String(tab === name));
    $('records').replaceChildren();
    speech('');
    await sync();
  });
}
$('ordersTab').onclick = () => switchTo('orders');
$('stockTab').onclick = () => switchTo('stock');
$('query').oninput = show;
$('statusFilter').onchange = show;
async function change(id, status, tracking) {
  await call('admin/orders/' + id, { status, tracking });
  await sync();
  speech(id + ' · ' + labels[status]);
}
$('records').onclick = (e) => {
  if (e.target.hasAttribute('data-cancel') && confirm('Cancel this COD order and restore stock?'))
    busy(() => change(e.target.dataset.id, 'Cancelled'));
};
$('records').onsubmit = (e) => {
  e.preventDefault();
  const form = e.target;
  const { product, order, status } = form.dataset;
  const values = Object.fromEntries(new FormData(form));
  if (order) return busy(() => change(order, status, values.tracking));
  busy(async () => {
    const sizes = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, Number(v)]));
    items[product] = await call('admin/stock/' + product, { sizes, revision: items[product].revision });
    speech(products[product].code + ' stock saved.');
    form.querySelector('button').textContent = 'Saved ✓';
    form.oninput = () => (form.querySelector('button').textContent = 'Save stock');
  });
};
document.addEventListener('visibilitychange', () => {
  if (token && !document.hidden) busy(() => sync(true));
});
busy(async () => {
  if (WHATSAPP_ONLY) {
    $('gateNote').textContent =
      'Orders are sent to the shop on WhatsApp. Connect the order service to manage orders and stock here.';
    return;
  }
  const settings = await call('shop');
  demo = settings.demo;
  $('access').hidden = false;
  if (demo) {
    $('adminKey').required = false;
    $('adminKey').parentElement.hidden = true;
    $('access').querySelector('button').textContent = 'Open demo dashboard';
    $('gateNote').textContent = 'Private demo only. No real deliveries, emails or payments.';
    await login('');
  } else $('gateNote').textContent = 'Sign in to see orders, delivery details and stock.';
});
