// Keep the saved address separate from profile names and submitted orders.
const prepareDelivery = (() => {
  const shipping = $("shipping");
  const editor = $("addressEditor");
  const profile = $("addressForm");
  const fields = ["recipient", "phone", "address", "pin"];
  const remove = $("deleteAddress");
  let session = 0;

  // Reuse checkout's validation and labels, without copying billing fields.
  for (const name of fields) {
    const label = shipping.elements[name].closest("label").cloneNode(true);
    label.querySelector("input,textarea").name = "saved_" + name;
    $("addressFields").append(label);
  }

  function clear() {
    session++;
    profile.reset();
    shipping.reset();
    $("addressOptions").hidden = remove.hidden = true;
    $("addressStatus").textContent = $("deliveryStatus").textContent = "";
  }
  auth.onAuthStateChanged(() => {
    clear();
    if (editor.open) editor.close();
  });
  editor.addEventListener("close", clear);
  $("checkout").addEventListener("close", clear);

  async function openAddress(user, editing) {
    clear();
    if (!user || auth.currentUser !== user) return;
    const token = session;
    const active = () => session === token && auth.currentUser === user;
    const ref = db.collection("deliveryAddresses").doc(user.uid);
    const target = editing ? profile : shipping;
    const field = name => target.elements[(editing ? "saved_" : "") + name];
    const save = editing ? $("storeAddress") : $("saveDelivery");
    const status = editing ? $("addressStatus") : $("deliveryStatus");
    const say = msg => status.textContent = msg;
    save.disabled = remove.disabled = true;
    $("addressOptions").hidden = editing;
    field("recipient").value = user.displayName || "";
    let dirty = false;
    target.oninput = event => {
      if (event.target.name !== "method") dirty = true;
    };
    say("Checking for a saved address…");
    let exists = false;
    try {
      const result = await ref.get({source:"server"});
      if (!active()) return;
      exists = result.exists;
      if (exists && !dirty) {
        for (const key of fields) field(key).value = result.data()[key];
      }
    } catch {
      if (active()) say(editing ? "Saved address unavailable. Check your connection or Firebase rules." :
        "Saved address unavailable. Enter delivery details to continue.");
      return;
    }
    function ready() {
      save.disabled = remove.disabled = false;
      save.textContent = exists ? "Update saved address" : "Save address";
      remove.hidden = !editing || !exists;
    }
    ready();
    say(exists ? (dirty ? "Your input was kept. Save to replace your previous address." :
      "Address loaded. Changes apply only here unless you update the saved address.") :
      "Optional. Save for faster checkout next time.");

    async function change(deleting) {
      if (!active() || save.disabled) return;
      const data = {};
      if (deleting) {
        if (!confirm("Delete your saved address? Existing orders will stay unchanged.")) return;
      } else {
        for (const key of fields) {
          const input = field(key);
          if (!input.reportValidity()) return;
          data[key] = input.value.trim();
        }
        if (!data.recipient || data.address.length < 10) return say("Enter a name and full address.");
      }
      save.disabled = remove.disabled = true;
      say(deleting ? "Deleting…" : "Saving…");
      try {
        await db.runTransaction(async tx => {
          if (deleting) tx.delete(ref);
          else tx.set(ref, data);
        });
        if (!active()) return;
        exists = !deleting;
        if (deleting) profile.reset();
        say(deleting ? "Saved address deleted." : "Saved for your next checkout.");
      } catch {
        if (active()) say("Could not confirm the change. Reopen to check.");
      } finally {
        if (active()) ready();
      }
    }
    save.onclick = event => { event.preventDefault(); change(false); };
    if (editing) remove.onclick = () => change(true);
  }

  profile.onsubmit = event => event.preventDefault();
  $("manageAddress").onclick = () => {
    if (!auth.currentUser) return;
    editor.showModal();
    openAddress(auth.currentUser, true);
  };
  $("closeAddress").onclick = () => editor.close();
  return user => openAddress(user, false);
})();
