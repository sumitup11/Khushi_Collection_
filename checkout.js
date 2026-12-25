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
  $("accountLink").textContent = "Exit guest mode";
  $("accountLink").onclick = () => location.reload();
  document.querySelector(".top").textContent = "Guest preview · Orders stay in this tab only";
};

function paymentOptions(box, order) {
  if (order.paid || order.method !== "upi") return;
  const total = orderBill(order).total;
  if (total === null) return;
  const info = document.createElement("p");
  box.append(info);
  if (!settings.paymentsEnabled || settings.useEmulator || !order.uid) {
    info.textContent = "UPI · No money will be collected.";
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

let savePrices = true;
async function supportsSnapshots() {
  try {
    await db.doc("shop100/snapshotsV3").get({source:"server"});
    return true;
  } catch (error) {
    if (error.code === "permission-denied") return false;
    throw error;
  }
}

$("send").onclick = async () => {
  const user = auth.currentUser;
  $("send").disabled = true;
  $("send").textContent = "Checking…";
  $("fallback").hidden = true;
  try {
    if (user) await checkAccess("ready");
    savePrices = !user || await supportsSnapshots();
    if (auth.currentUser !== user || !$("cart").open || !invoice(bag).total) return;
    $("cart").close();
    checkout.showModal();
    form.hidden = false;
    $("payment").replaceChildren();
    $("feedback").textContent = "";
    $("checkoutTitle").textContent = user ? "Delivery details" : "Use sample details";
    const bill = invoice(bag);
    $("summary").textContent = orderSummary({items:bag}) +
      (savePrices ? "" : "\nOriginal prices cannot be saved yet. Keep a copy of this total.");
    $("place").textContent = (user ? "Place order · " : "Try checkout · ") + money(bill.total);
    form.elements.method.options[1].textContent =
      settings.paymentsEnabled && user && !settings.useEmulator ? "UPI" : "UPI (no transfer)";
    form.elements.recipient.value = user?.displayName || "";
  } catch (error) {
    if (!user || auth.currentUser !== user || !$("cart").open) return;
    const box = $("fallback");
    box.hidden = false;
    box.textContent = error.code === "permission-denied"
      ? "Store orders are paused. Your bag is safe."
      : "Could not connect to checkout. Retry or use this tab only.";
    const local = document.createElement("button");
    local.type = "button";
    local.className = "btn";
    local.textContent = "Try checkout in this tab";
    box.append(local);
    local.onclick = () => {
      if (auth.currentUser !== user || !invoice(bag).total) return;
      $("cart").close();
      checkout.showModal();
      form.hidden = true;
      $("checkoutTitle").textContent = "Checkout in this tab";
      $("feedback").textContent = orderSummary({items:bag}) +
        "\nNo payment or delivery. This stays in My orders until you reload or log out. Your bag will stay unchanged.";
      const saveLocal = document.createElement("button");
      saveLocal.className = "btn";
      saveLocal.type = "button";
      saveLocal.textContent = "Save in My orders · " + money(invoice(bag).total);
      $("payment").replaceChildren(saveLocal);
      saveLocal.onclick = () => {
        if (saveLocal.disabled || auth.currentUser !== user) return;
        saveLocal.disabled = true;
        guestOrders.unshift({...snapshot(bag),paid:false,method:"cod",stage:"Placed",uid:"",
          id:"Local-"+orders.doc().id,created:firebase.firestore.Timestamp.now()});
        checkout.close();
        $("historyBtn").click();
      };
    };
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
    paid:false, stage:"Placed", created:serverTime()};
  if (!invoice(bag).total) return;
  if (!canFill(bag)) {
    $("feedback").textContent = "Stock changed. Please review your bag.";
    return;
  }
  const receipt = savePrices || !user ? snapshot(bag) : {items:{...bag},version:2};
  Object.assign(order,receipt);
  sending = true;
  $("place").disabled = $("backShop").disabled = true;
  $("feedback").textContent = "Saving your order…";
  try {
    if (user) {
      await placeWithStock(ref,order);
    } else {
      guestOrders.unshift({...receipt, paid:false, method:order.method, stage:"Placed", uid:"", id:ref.id, created:firebase.firestore.Timestamp.now()});
    }
    if (auth.currentUser !== user) return;
    bag = {};
    save();
    render();
    form.reset();
    form.hidden = true;
    $("checkoutTitle").textContent = user ? "Order received" : "Saved in this tab";
    $("feedback").textContent = "Order " + ref.id + "\n" + orderSummary(order) +
      (order.method === "cod" ? "\nCash on delivery" : "\nUPI · Unpaid");
    paymentOptions($("payment"), {...order,id:ref.id});
  } catch (error) {
    if (user === auth.currentUser) $("feedback").textContent = !error.code ? error.message :
      !canFill(order.items) ? "Stock changed. Please review your bag." :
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
    text.textContent = (order.uid ? "" : "This tab only · Not sent to store\n") + orderDate(order) + "\n" + order.id + "\n" + orderSummary(order) +
      "\n" + order.method.toUpperCase() + " · " + (order.paid ? "Paid" : "Unpaid");
    const path = document.createElement("ol");
    for (const stage of stages) {
      const step = document.createElement("li");
      step.textContent = stage;
      if (stages.indexOf(stage) <= stages.indexOf(order.stage)) step.className = "done";
      if (stage === order.stage) step.setAttribute("aria-current","step");
      path.append(step);
    }
    card.append(text);
    if (order.stage==="Cancelled") element(card,"strong","Cancelled");
    else card.append(path);
    customerActions(card,order);
    // Only local entries have simulation controls.
    if (!order.uid && order.stage !== "Delivered") {
      const test = document.createElement("button");
      test.textContent = order.paid ? "Next shipping step" : "Simulate payment";
      test.onclick = () => {
        if (!order.paid) order.paid = true;
        else order.stage = stages[stages.indexOf(order.stage) + 1];
        showHistory(list);
      };
      card.append(test);
    }
    if (order.stage!=="Cancelled") paymentOptions(card,order);
    box.append(card);
  }
}

$("historyBtn").onclick = () => {
  const user = auth.currentUser;
  $("history").showModal();
  if (!user) return showHistory(guestOrders);
  if (guestOrders.length) showHistory(guestOrders);
  else $("records").textContent = "Loading orders…";
  let currentList=null;
  requestsAvailable=false;
  myRequests.clear();
  const stopActions=requests.where("uid","==",user.uid).onSnapshot({includeMetadataChanges:true},snap=>{
    if(user!==auth.currentUser || !$("history").open || snap.metadata.fromCache || snap.metadata.hasPendingWrites)return;
    requestsAvailable=true;
    myRequests=new Map(snap.docs.map(doc=>[doc.id,doc.data()]));
    if(currentList)showHistory(currentList);
  },()=>{requestsAvailable=false;});
  const stopOrders = orders.where("uid","==",user.uid).onSnapshot({includeMetadataChanges:true}, snapshot => {
    if (user !== auth.currentUser || snapshot.metadata.hasPendingWrites) return;
    if (snapshot.metadata.fromCache) {
      if (guestOrders.length) return;
      $("records").textContent = "Waiting for a connection…";
      return;
    }
    const list = snapshot.docs.map(doc => ({...doc.data(),id:doc.id}));
    list.sort((a,b) => b.created.toMillis() - a.created.toMillis());
    currentList=[...guestOrders,...list];
    showHistory(currentList);
  }, () => {
    if (user !== auth.currentUser) return;
    if (guestOrders.length) showHistory(guestOrders);
    else $("records").replaceChildren();
    $("records").append("Store history is unavailable.");
  });
  stopHistory=()=>{stopOrders();stopActions();myRequests.clear();currentList=null;};
};
$("history").onclose = () => { if (stopHistory) stopHistory(); };
