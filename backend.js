// Keep payments in practice mode until the store owner checks the payee.
const settings = {
  paymentsEnabled: false,
  upi: "",
  useEmulator: false
};

// The admin page has its own login, even in the same browser.
const adminPage = Boolean(document.getElementById("panel"));
const app = firebase.initializeApp(firebaseConfig, adminPage ? "Owner" : "Shop100");
const auth = app.auth();
const db = app.firestore();
if (settings.useEmulator) {
  auth.useEmulator("http://127.0.0.1:9099");
  db.useEmulator("127.0.0.1", 8080);
}
const orders = db.collection("orders100");
const serverTime = firebase.firestore.FieldValue.serverTimestamp;

// Check the server before collecting an address. Old rules must fail closed.
async function checkAccess(role) {
  const doc = db.collection("shop100").doc(role);
  await doc.get({source:"server"});
  try {
    await db.doc("shop100/private").get({source:"server"});
  } catch (error) {
    if (error.code === "permission-denied") return;
    throw error;
  }
  throw new Error("Check the store's privacy rules.");
}

function orderDate(order) {
  return order.created.toDate().toLocaleString("en-IN", {timeZone:"Asia/Kolkata"}) + " IST";
}
