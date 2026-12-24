const checkout = $("checkout");
const form = $("shipping");
let sending = false;
let stopHistory = null;
let guestOrders = [];

function clearPrivateData() {
  if (stopHistory) stopHistory();
  $("records").replaceChildren();
  $("history").close();
  checkout.close();
  form.reset();
  $("feedback").textContent = "";
  $("payment").replaceChildren();
  guestOrders = [];
}
auth.onAuthStateChanged(clearPrivateData);

$("preview").onclick = () => {
  $("account").close();
  $("store").hidden = false;
  document.body.classList.remove("locked");
  $("accountLink").textContent = "Exit demo";
  $("accountLink").onclick = () => location.reload();
  document.querySelector(".top").textContent = "Guest preview · Orders stay in this tab only";
};

function paymentOptions(box, order) {
  if (order.paid || order.method !== "upi") return;
  const total = invoice(order.items).total;
  const info = document.createElement("p");
  box.append(info);
  if (!settings.paymentsEnabled || settings.useEmulator || !order.uid) {
    info.textContent = "UPI demo · No money will be collected.";
    return;
  }
  info.textContent = "Pay once to " + settings.upi + ". If you already paid, wait for the store to confirm.";
  const uri = "upi://pay?pa=" + encodeURIComponent(settings.upi) +
    "&pn=Khushi%20Collection&am=" + total.toFixed(2) + "&cu=INR&tn=" + order.id;
  const link = document.createElement("a");
  link.href = uri;
  link.className = "btn";
  link.textContent = "Pay " + money(total) + " with UPI";
  const qr = qrcode(0,"M");
  qr.addData(uri);
  qr.make();
  const image = new Image();
  image.src = qr.createDataURL(4,4);
  image.alt = "Scan in a UPI app to pay";
  box.append(link,image);
}

$("backShop").onclick = () => checkout.close();
checkout.oncancel = e => { if (sending) e.preventDefault(); };

$("send").onclick = async () => {
  const user = auth.currentUser;
  $("send").disabled = true;
  $("send").textContent = "Checking…";
  $("fallback").hidden = true;
  try {
    if (user) await checkAccess("ready");
    if (auth.currentUser !== user || !$("cart").open || !invoice(bag).total) return;
    $("cart").close();
    checkout.showModal();
    form.hidden = false;
    $("payment").replaceChildren();
    $("feedback").textContent = "";
    $("checkoutTitle").textContent = user ? "Delivery details" : "Demo · Use sample details";
    const bill = invoice(bag);
    $("summary").textContent = orderSummary({items:bag});
    $("place").textContent = (user ? "Place order · " : "Try checkout · ") + money(bill.total);
    form.elements.method.options[1].textContent =
      settings.paymentsEnabled && user && !settings.useEmulator ? "UPI" : "UPI (demo)";
    form.elements.recipient.value = user?.displayName || "";
  } catch {
    $("fallback").hidden = false;
    $("fallback").textContent = "Checkout unavailable. No order sent. For a practice order, log out and choose Explore as guest.";
  } finally {
    $("send").disabled = false;
    $("send").textContent = "Checkout →";
  }
};

form.onsubmit = async event => {
  event.preventDefault();
  if (sending) return;
  const user = auth.currentUser;
  const details = Object.fromEntries(new FormData(form));
  details.recipient = details.recipient.trim();
  details.address = details.address.trim();
  if (!details.recipient || details.address.length < 10) {
    $("feedback").textContent = "Enter your name and full address.";
    return;
  }
  const ref = orders.doc();
  const order = {...details, uid:user?.uid || "", email:user?.email || "",
    items:{...bag}, paid:false, stage:"Placed", version:2, created:serverTime()};
  if (!invoice(order.items).total) return;
  sending = true;
  $("place").disabled = $("backShop").disabled = true;
  $("feedback").textContent = "Saving your order…";
  try {
    if (user) {
      await db.runTransaction(async transaction => { transaction.set(ref,order); });
    } else {
      guestOrders.unshift({items:order.items, paid:false, method:order.method, stage:"Placed", uid:"", id:ref.id, created:firebase.firestore.Timestamp.now()});
    }
    if (auth.currentUser !== user) return;
    bag = {};
    save();
    render();
    form.reset();
    form.hidden = true;
    $("checkoutTitle").textContent = user ? "Order received" : "Demo complete";
    $("feedback").textContent = "Order " + ref.id + "\n" + orderSummary(order) +
      (order.method === "cod" ? "\nCash on delivery" : "\nUPI · Unpaid");
    paymentOptions($("payment"), {...order,id:ref.id});
  } catch (error) {
    if (user === auth.currentUser) $("feedback").textContent =
      "Order unconfirmed. Check My orders before retrying. " + error.code;
  } finally {
    sending = false;
    $("place").disabled = $("backShop").disabled = false;
  }
};

function showHistory(list) {
  const box = $("records");
  box.replaceChildren();
  if (!list.length) box.textContent = "No orders yet.";
  for (const order of list) {
    const card = document.createElement("section");
    const text = document.createElement("p");
    text.textContent = orderDate(order) + "\n" + order.id + "\n" + orderSummary(order) +
      "\n" + order.method.toUpperCase() + " · " + (order.paid ? "Paid" : "Unpaid");
    const path = document.createElement("ol");
    for (const stage of stages) {
      const step = document.createElement("li");
      step.textContent = stage;
      if (stages.indexOf(stage) <= stages.indexOf(order.stage)) step.className = "done";
      if (stage === order.stage) step.setAttribute("aria-current","step");
      path.append(step);
    }
    card.append(text,path);
    // Guest practice is local. Signed-in customers never see these controls.
    if (!order.uid && order.stage !== "Delivered") {
      const test = document.createElement("button");
      test.textContent = order.paid ? "Demo · Next shipping step" : "Demo · Simulate payment";
      test.onclick = () => {
        if (!order.paid) order.paid = true;
        else order.stage = stages[stages.indexOf(order.stage) + 1];
        showHistory(guestOrders);
      };
      card.append(test);
    }
    paymentOptions(card,order);
    box.append(card);
  }
}

$("historyBtn").onclick = () => {
  const user = auth.currentUser;
  $("history").showModal();
  if (!user) return showHistory(guestOrders);
  $("records").textContent = "Loading orders…";
  stopHistory = orders.where("uid","==",user.uid).onSnapshot({includeMetadataChanges:true}, snapshot => {
    if (user !== auth.currentUser || snapshot.metadata.hasPendingWrites) return;
    if (snapshot.metadata.fromCache) {
      $("records").textContent = "Waiting for a connection…";
      return;
    }
    const list = snapshot.docs.map(doc => ({...doc.data(),id:doc.id}));
    list.sort((a,b) => b.created.toMillis() - a.created.toMillis());
    showHistory(list);
  }, () => $("records").textContent = "Cannot read orders. Check your connection and Firestore rules.");
};
$("history").onclose = () => { if (stopHistory) stopHistory(); };
