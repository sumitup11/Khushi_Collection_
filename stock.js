// Public document contains counts only. The order reference stays private.
const stockDoc = db.doc("inventory100/available");
const stockLink = db.doc("inventory100/reservation");
const stockSizes = p => ["Kurti","Lehenga"].includes(p.cat) ? ["S","M","L","XL","XXL"] : ["One size"];
let counts = null;
let stockReady = false;
function remaining(key) {
  return counts === null ? Infinity : counts[key] ?? 0;
}
function canFill(items) {
  return Object.entries(items).every(([key, qty]) => remaining(key) >= qty);
}

async function placeWithStock(ref, order) {
  // Older rules deny the inventory read. New rules still reject unreserved orders.
  let supported = true;
  try { await stockDoc.get({source:"server"}); }
  catch (err) {
    if (err.code !== "permission-denied") throw err;
    supported = false;
  }
  const track = supported && await requestsEnabled();
  return db.runTransaction(async tx => {
    const inventory = supported && await tx.get(stockDoc);
    if (inventory && inventory.exists) {
      const next = {...inventory.data().counts};
      if (Object.keys(order.items).length > 12)
        throw Error("Use up to 12 different product and size combinations per order.");
      for (const [key, qty] of Object.entries(order.items)) {
        if (!Number.isInteger(next[key]) || next[key] < qty)
          throw Error("Stock changed. Please review your bag.");
        next[key] -= qty;
      }
      tx.set(stockDoc,{counts:next});
      tx.set(stockLink,{order:ref.id});
    }
    tx.set(ref,track ? {...order,stockTracked:Boolean(inventory && inventory.exists)} : order);
  });
}

function updateCard(select) {
  const id = select.id.slice(1);
  for (const option of select.options) {
    const empty = remaining(id + ":" + option.value) === 0;
    option.textContent = option.value + (empty ? " · Out of stock" : "");
  }
  const key = id + ":" + select.value;
  const left = remaining(key);
  const full = (bag[key] || 0) >= left;
  const button = select.nextElementSibling;
  button.disabled = full;
  button.textContent = !left ? "Out of stock" : full ? "All in bag" : "🛍 Add to Bag";
  select.parentNode.querySelector(".availability").textContent =
    left === Infinity ? "" : left ? left + " in stock" : "Out of stock";
}
function syncCards() {
  document.querySelectorAll("#grid select").forEach(updateCard);
}

function setupAdmin() {
  const product = $("stockProduct"), size = $("stockSize"), qty = $("stockQty");
  const message = text => $("stockMessage").textContent = text;
  const key = () => product.value + ":" + size.value;
  let baseline;
  for (const p of products) product.add(new Option(p.code+" · "+p.name,p.id));
  function displayQty() {
    baseline = counts?.[key()] ?? 0;
    qty.value = baseline;
    message("");
  }
  product.onchange = () => {
    size.replaceChildren();
    for (const value of stockSizes(productById(product.value))) size.add(new Option(value,value));
    displayQty();
  };
  size.onchange = displayQty;
  product.onchange();
  $("stockStart").onsubmit = async e => {
    e.preventDefault();
    const initial = $("initialQty").valueAsNumber;
    if (!confirm("Set every size of all 100 products to "+initial+" units?")) return;
    const all = {};
    for (const p of products) for (const s of stockSizes(p)) all[p.id+":"+s] = initial;
    try {
      await db.runTransaction(async tx => {
        if ((await tx.get(stockDoc)).exists) throw Error("Already enabled");
        tx.set(stockDoc,{counts:all});
      });
      message("Stock tracking enabled.");
    } catch { message("Could not start tracking. Refresh and check Firebase rules."); }
  };
  $("stockEdit").onsubmit = async e => {
    e.preventDefault();
    const item = key(), old = baseline, value = qty.valueAsNumber;
    try {
      await db.runTransaction(async tx => {
        const current = (await tx.get(stockDoc)).data().counts;
        if ((current[item] ?? 0) !== old) throw Error("Changed");
        tx.set(stockDoc,{counts:{...current,[item]:value}});
      });
      if (key() === item) { baseline = value; qty.value = value; message("Saved · "+value+" in stock"); }
    } catch { displayQty(); message("Could not save. Check the latest stock and retry."); }
  };
  return () => {
    $("stockStart").hidden = !stockReady || counts !== null;
    $("stockEdit").hidden = !stockReady || counts === null;
    if (!stockReady) return message("Publish the Step 7 Firestore rules to manage stock.");
    if (counts && baseline !== counts[key()]) displayQty();
    $("currentQty").textContent = counts ? "Current quantity · "+baseline : "";
  };
}
const refreshInventory = adminPage ? setupAdmin() : () => {
  syncCards();
  if ($("cart").open) showBag();
};
stockDoc.onSnapshot({includeMetadataChanges:true}, snap => {
  if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
  counts = snap.exists ? snap.data().counts : null;
  stockReady = true;
  refreshInventory();
}, () => {
  stockReady = false;
  refreshInventory();
});
