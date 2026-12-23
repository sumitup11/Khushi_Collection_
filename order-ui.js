'use strict';
(() => {
  const dialog = $('orderDialog'),
    body = $('orderBody'),
    error = $('orderError');
  let settings,
    session,
    busy = false;
  const text = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const key = 'kcOrderAccount';
  const base = ORDER_SERVICE.replace(/\/$/, '');
  try {
    session = JSON.parse(sessionStorage.getItem(key));
  } catch {}
  function account(value) {
    session = value;
    try {
      value ? sessionStorage.setItem(key, JSON.stringify(value)) : sessionStorage.removeItem(key);
    } catch {}
    $('account').textContent = value ? 'Sign out' : 'Sign in';
  }
  account(session?.expires > Date.now() ? session : null);
  async function api(route, input) {
    const r = await fetch(base + '/api' + route, {
      method: input ? 'POST' : 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
      headers: {
        ...(input ? { 'Content-Type': 'application/json' } : {}),
        ...(session ? { Authorization: 'Bearer ' + session.token } : {}),
      },
      body: JSON.stringify(input),
    });
    const data = await r.json().catch(() => null);
    if (r.status === 401 && route !== '/auth/customer') account(null);
    if (!r.ok || !data)
      throw Error(
        data?.error || 'Orders are temporarily unavailable. Please check My orders before retrying.',
      );
    return data;
  }
  async function refresh() {
    const data = await api('/shop');
    settings = data;
    stock = data.stock;
    $('orderLinks').hidden = false;
    $('demoBanner').hidden = !data.demo;
    $('staffLink').hidden = false;
    render();
    if ($('cart').open) showBag();
  }
  function panel(title, html) {
    $('dialogTitle').textContent = title;
    body.innerHTML = html;
    error.textContent = '';
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  async function run(task) {
    if (busy) return;
    busy = true;
    $('dismiss').disabled = true;
    error.textContent = '';
    const frozen = body.querySelectorAll('button:not(:disabled),input,select,textarea');
    frozen.forEach((n) => (n.disabled = true));
    try {
      await task();
    } catch (e) {
      error.textContent =
        e.name === 'TimeoutError' ? 'Connection timed out. Check My orders before retrying.' : e.message;
      error.scrollIntoView({ block: 'nearest' });
    } finally {
      frozen.forEach((n) => (n.disabled = false));
      busy = false;
      $('dismiss').disabled = false;
    }
  }
  $('dismiss').onclick = () => {
    if (!busy) dialog.close();
  };
  dialog.oncancel = (e) => {
    if (busy) e.preventDefault();
  };
  $('account').onclick = async () => {
    if (!session) return login(() => dialog.close());
    try {
      await api('/auth/logout', {});
    } finally {
      account(null);
    }
  };
  function login(next, register = false) {
    panel(
      register ? 'Create account' : 'Sign in',
      `
      <form class="fields" id="login">
        <p>Sign in to place orders and see delivery updates.</p>
        ${settings.demo ? '<p class="callout">Test store only. Use a sample account and password.</p>' : ''}
        <label>Email<input type="email" required name="email" autocomplete="email" maxlength="180"></label>
        <label>Password<input type="password" required name="password" autocomplete="${register ? 'new' : 'current'}-password"
          minlength="8" maxlength="128" placeholder="At least 8 characters"></label>
        <button>${register ? 'Create account' : 'Sign in'}</button>
        <button class="plain" type="button" id="switchLogin">${register ? 'Already registered? Sign in' : 'New here? Create account'}</button>
        ${settings.demo ? '<button class="gold" type="button" id="demoLogin">Use a test customer</button>' : ''}
      </form>`,
    );
    $('switchLogin').onclick = () => login(next, !register);
    function submit(data) {
      run(async () => {
        const result = await api('/auth/customer', data);
        account(result);
        await next();
      });
    }
    $('login').onsubmit = (e) => {
      e.preventDefault();
      submit({
        ...Object.fromEntries(new FormData(e.currentTarget)),
        mode: register ? 'register' : 'login',
      });
    };
    if (settings.demo)
      $('demoLogin').onclick = () =>
        submit({
          mode: 'register',
          email: crypto.randomUUID() + '@example.invalid',
          password: crypto.randomUUID(),
        });
  }

  function getItems() {
    return Object.entries(bag).map(([key, qty]) => {
      const [id, size] = key.split(':');
      return { id: Number(id), size, qty };
    });
  }
  function checkout() {
    const items = getItems();
    if (!items.length) {
      dialog.close();
      showBag();
      return;
    }
    const subtotal = items.reduce((sum, p) => sum + products[p.id].price * p.qty, 0);
    const delivery = subtotal < 999 ? 49 : 0,
      total = subtotal + delivery;
    let requestId = crypto.randomUUID();
    const demo = settings.demo;
    panel(
      'Checkout',
      `
      <div class="callout order-summary">
        ${items.map((p) => `<div class="spread"><span>${products[p.id].name} · ${p.size} × ${p.qty}</span><b>${money(products[p.id].price * p.qty)}</b></div>`).join('')}
        <div class="spread"><span>Delivery in 2–3 days</span><span>${delivery ? money(delivery) : 'Free'}</span></div>
        <div class="spread total"><b>Total</b><b>${money(total)}</b></div>
      </div>
      <form id="details" class="fields">
        ${demo ? '<p class="demo-note">Demo order · No shipping or charges. Use the sample details below.</p>' : ''}
        <label>Full name<input name="name" autocomplete="name" minlength="2" maxlength="90" required></label>
        <label>Mobile number<input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" pattern="[6-9][0-9]{9}" maxlength="10" required placeholder="10-digit Indian mobile"></label>
        <label>Address<textarea name="address" autocomplete="street-address" required minlength="8" maxlength="300" placeholder="House number, street and area"></textarea></label>
        <div class="two"><label>City<input name="city" autocomplete="address-level2" required minlength="2" maxlength="70"></label>
          <label>PIN code<input name="pin" inputmode="numeric" autocomplete="postal-code" pattern="[1-9][0-9]{5}" maxlength="6" required></label></div>
        <label>State<input name="state" autocomplete="address-level1" required minlength="2" maxlength="70"></label>
        <label>Payment<select name="payment">
          <option value="COD">Cash on delivery</option>
          ${settings.online ? '<option value="ONLINE">UPI or card via Razorpay</option>' : ''}
        </select></label>
        <small>Your account, address and phone are stored to fulfil and track this order. To ask about your data, contact the store. Returns can be requested within 1–2 days of delivery.</small>
        <button id="place">${demo ? 'Place test order' : 'Place order'} · ${money(total)}</button>
      </form>`,
    );
    if (demo) {
      const values = {
        name: 'Demo Customer',
        phone: '9000000000',
        address: '12 Sample Street, Demo Area',
        city: 'Jaipur',
        state: 'Rajasthan',
        pin: '302001',
      };
      for (const [k, v] of Object.entries(values)) $('details').elements.namedItem(k).value = v;
    }
    $('details').onsubmit = (e) => {
      e.preventDefault();
      const data = { ...Object.fromEntries(new FormData(e.currentTarget)), items, total, requestId };
      run(async () => {
        if (data.payment === 'ONLINE') await loadGateway();
        const order = await api('/orders', data);
        if (order.gateway) {
          const result = await pay(order, data);
          if (result.status === 'Cancelled') {
            requestId = crypto.randomUUID();
            throw Error('Payment cancelled. Your bag is saved.');
          }
          return receipt(result);
        }
        if (order.status === 'Cancelled') {
          requestId = crypto.randomUUID();
          throw Error('Order cancelled. Try again.');
        }
        receipt(order);
      });
    };
  }
  function loadGateway() {
    if (window.Razorpay) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = 'https://checkout.razorpay.com/v1/checkout.js';
      tag.onload = resolve;
      tag.onerror = () => reject(Error('Online payment unavailable. Select cash on delivery.'));
      document.head.append(tag);
    });
  }
  function pay(order, data) {
    return new Promise((resolve, reject) => {
      let settled = false;
      async function finish(result) {
        if (settled) return;
        settled = true;
        if (!dialog.open) dialog.showModal();
        try {
          const o = await api('/orders/' + order.id + (result ? '/verify' : '/abandon'), result || {});
          resolve(o);
        } catch {
          $('place').hidden = true;
          reject(
            Error(
              'Check ' +
                order.id +
                ' in My orders before trying again. Contact the store if money was debited.',
            ),
          );
        }
      }
      try {
        const gateway = new window.Razorpay({
          key: order.gateway.key,
          order_id: order.gateway.reference,
          amount: order.total * 100,
          currency: 'INR',
          name: 'Khushi Collection',
          description: order.id,
          prefill: { name: data.name, email: session.email, contact: data.phone },
          retry: { enabled: false },
          theme: { color: '#80183f' },
          handler: finish,
          modal: { ondismiss: () => finish(null) },
        });
        gateway.on('payment.failed', () => {
          gateway.close();
          finish(null);
        });
        dialog.close();
        gateway.open();
      } catch {
        finish(null);
      }
    });
  }

  function receipt(order) {
    bag = {};
    save();
    render();
    const pending = ['AwaitingPayment', 'PaymentReview'].includes(order.status);
    panel(
      pending ? 'Check payment' : 'Order placed',
      `
      <div class="receipt"><div class="seal">${pending ? '…' : '✓'}</div>
        <p>${settings.demo ? 'Demo order · No shipment' : 'Khushi Collection'}</p>
        <strong>${order.id}</strong>
        <p>${money(order.total)} · ${order.payment === 'COD' ? 'Cash on delivery' : pending ? 'Payment under review' : 'Paid online'}</p>
        <p>${pending ? 'Check My orders before trying again.' : 'Your order is saved. You can follow it in My orders.'}</p>
        <button id="follow">Track my order</button>
        ${settings.demo ? '<a class="btn gold" target="_blank" rel="noopener" href="admin.html">See in admin panel ↗</a>' : ''}
      </div>`,
    );
    $('follow').onclick = () => run(historyView);
    refresh().catch(() => {});
  }
  async function historyView() {
    panel('My orders', '<p>Loading orders…</p>');
    const list = await api('/orders');
    if (!dialog.open) return;
    panel(
      'My orders',
      `
      <div class="spread"><small>${text(session.email)}</small><button class="plain" id="reload">Refresh</button></div>
      ${
        list
          .map(
            (o) => `<section class="history">
        <div class="spread"><b>${o.id}</b><b>${money(o.total)}</b></div>
        <small>${new Date(o.createdAt).toLocaleString('en-IN')} · ${o.payment === 'COD' ? 'Cash on delivery' : 'Online'}</small>
        ${o.items.map((p) => `<p>${text(p.name)} · ${text(p.size)} × ${p.qty}</p>`).join('')}
        <strong>${{ AwaitingPayment: 'Waiting for payment confirmation', PaymentReview: 'Payment under review · contact the shop' }[o.status] || o.status}</strong>
        ${o.tracking ? `<p>Tracking · ${text(o.tracking)}</p>` : ''}
        <a target="_blank" rel="noopener" href="https://wa.me/918791864043?text=${encodeURIComponent('Hi, please help with my order ' + o.id)}">Ask about this order ↗</a>
      </section>`,
          )
          .join('') || '<p class="callout">No orders yet.</p>'
      }`,
    );
    $('reload').onclick = () => run(historyView);
  }
  $('checkout').onclick = () => {
    $('cart').close();
    session ? checkout() : login(checkout, true);
  };
  $('tryDemo').onclick = () => {
    if (!Object.keys(bag).length) {
      const p = products.find((p) => availableSizes(p).some((sz) => currentStock(p.id, sz) > 0));
      if (!p) {
        showBag();
        return;
      }
      bag[p.id + ':' + availableSizes(p).find((sz) => currentStock(p.id, sz) > 0)] = 1;
      save();
      render();
    }
    $('cart').close();
    if (session) return checkout();
    panel('Starting demo', '<p>Preparing sample customer…</p>');
    run(async () => {
      account(
        await api('/auth/customer', {
          mode: 'register',
          email: crypto.randomUUID() + '@example.invalid',
          password: crypto.randomUUID(),
        }),
      );
      checkout();
    });
  };
  $('myOrders').onclick = () => (session ? run(historyView) : login(historyView));
  function connect() {
    refresh().catch(() => {
      $('bagNote').textContent = 'Checkout offline. WhatsApp enquiries are available.';
    });
  }
  if (!base && (location.protocol === 'file:' || location.hostname.endsWith('.github.io'))) return;
  if (location.hash === '#demo') {
    refresh()
      .then(() => {
        if (settings.demo) $('tryDemo').click();
      })
      .catch(connect);
  } else connect();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !busy && !dialog.open) connect();
  });
})();
