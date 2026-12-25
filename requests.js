// Separate records keep customer order documents read-only.
const requests = db.collection("requests100");
const canCancel = o => ["Placed","Packed"].includes(o.stage);
async function requestsEnabled() {
  try {
    await db.doc("shop100/requestsV1").get({source:"server"});
    return true;
  } catch (e) {
    if (e.code === "permission-denied") return false;
    throw e;
  }
}
function element(parent, tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}

let myRequests = new Map(), requestsAvailable = false;
function customerActions(card, order) {
  if (!order.uid) return;
  const cancellation = myRequests.get("cancel_"+order.id);
  const returned = myRequests.get("return_"+order.id);
  for (const entry of [cancellation, returned]) {
    if (entry) element(card,"p",entry.kind+" · "+entry.status);
  }
  if (order.stage==="Cancelled") {
    if (order.paid) element(card,"p","Contact the store to arrange your refund.");
    return;
  }
  if (returned?.status==="Approved")
    element(card,"p","Contact the store for next steps. No automatic payment has been issued.");
  if (!requestsAvailable) {
    element(card,"p","For cancellations or returns, contact the store with your order ID.");
    return;
  }
  const cancel = canCancel(order);
  if (cancel && cancellation) return;
  if (!cancel) {
    if (order.stage!=="Delivered" || returned) return;
    if (!order.deliveredAt) {
      element(card,"p","Delivery date unavailable. Contact the store for returns.");
      return;
    }
    if (Date.now() > order.deliveredAt.toMillis()+72*3600000) {
      element(card,"p","The 3-day return window has closed.");
      return;
    }
  }
  const box = element(card,"div","");
  const note = element(box,"p","");
  note.setAttribute("role","status");
  for (const kind of cancel ? ["Cancellation"] : ["Refund","Exchange"]) {
    const btn = element(box,"button","Request "+kind.toLowerCase());
    btn.onclick = async () => {
      const user = auth.currentUser;
      if (!user || user.uid!==order.uid || !confirm("Request "+kind.toLowerCase()+" for the entire order "+order.id+"?")) return;
      box.querySelectorAll("button").forEach(b=>b.disabled=true);
      note.textContent="Sending request…";
      try {
        const ref=requests.doc((cancel?"cancel_":"return_")+order.id);
        await db.runTransaction(async tx=>{
          tx.set(ref,{orderId:order.id,uid:user.uid,kind,status:"Pending",created:serverTime()});
        });
        note.textContent=kind+" · Pending";
      } catch {
        note.textContent="Could not confirm request. Reopen My orders to check the latest status.";
        box.querySelectorAll("button").forEach(b=>b.disabled=false);
      }
    };
  }
}

// Re-read the decision and the order on every retry, including competing admin tabs.
async function decideRequest(ref, decision) {
  return db.runTransaction(async tx=>{
    const request = (await tx.get(ref)).data();
    if (!request || request.status!=="Pending") throw Error("Already reviewed");
    const orderRef = orders.doc(request.orderId);
    const order = (await tx.get(orderRef)).data();
    if (!order || order.uid!==request.uid) throw Error("Order mismatch");
    if (decision==="Approved" && request.kind==="Cancellation") {
      if (!canCancel(order)) throw Error("Already shipped");
      if (order.stockTracked===true) {
        const inventory = await tx.get(stockDoc);
        const updated = {...inventory.data().counts};
        for (const [key,qty] of Object.entries(order.items)) {
          if (!Number.isSafeInteger(updated[key])) throw Error("Review inventory");
          updated[key]+=qty;
        }
        tx.set(stockDoc,{counts:updated});
      }
      tx.update(orderRef,{stage:"Cancelled"});
    }
    tx.update(ref,{status:decision,reviewedAt:serverTime()});
  });
}

function watchRequests(user, onPending) {
  const box = $("requestList");
  return requests.where("status","==","Pending").onSnapshot({includeMetadataChanges:true},snap=>{
    if (auth.currentUser!==user || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
    onPending(new Set(snap.docs.map(doc=>doc.data()).filter(r=>r.kind==="Cancellation").map(r=>r.orderId)));
    box.replaceChildren();
    if (snap.empty) box.textContent="No pending requests.";
    for (const doc of snap.docs) {
      const r=doc.data();
      const card=element(box,"div","");
      card.className="ticket";
      element(card,"h3",r.kind+" · "+r.orderId);
      const info=element(card,"p","Loading order…");
      orders.doc(r.orderId).get({source:"server"}).then(result=>{
        if (!card.isConnected || auth.currentUser!==user) return;
        const order=result.data();
        if (!order) throw Error("Missing order");
        info.textContent=order.recipient+" · "+order.stage+" · "+(order.paid?"Paid":"Unpaid")+"\n"+orderSummary(order);
        if (r.kind==="Cancellation" && order.stockTracked===undefined)
          element(card,"p","Older order. Check stock manually after approval.");
        if (r.kind!=="Cancellation" || order.paid)
          element(card,"p","Arrange any refund or exchange separately. Approval does not move money.");
        for (const decision of ["Approved","Rejected"]) {
          const label=decision==="Approved"?"Approve":"Reject";
          const button=element(card,"button",label);
          button.onclick=async()=>{
            if(!confirm(label+" "+r.kind.toLowerCase()+" for "+r.orderId+"?"))return;
            card.querySelectorAll("button").forEach(b=>b.disabled=true);
            try { await decideRequest(doc.ref,decision); }
            catch { element(card,"p","Could not confirm decision. Refresh to check status."); }
          };
        }
      }).catch(()=>info.textContent="Could not load this order. Refresh and retry.");
    }
  },()=>{if(auth.currentUser===user)box.textContent="Requests unavailable. Check Step 8 Firestore rules.";});
}
