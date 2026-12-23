# Khushi Collection · orders and admin

Is project mein poori storefront, 50 product photos, ek banner aur Node order service hain.

## GitHub Pages par order kaise milega

- Customer product aur size select karke **Add to Bag → Order on WhatsApp** dabaye. WhatsApp mein product code, size, quantity, delivery charge aur total apne aap aa jayenge. Customer **Send** dabayega tabhi message 8791864043 par aayega.
- Stock aur delivery WhatsApp par confirm karein. WhatsApp order admin panel mein apne aap save nahi hota.
- GitHub Pages par HTML, CSS, JavaScript aur photos chalti hain. Checkout aur admin panel ke liye Node service aur Firestore chahiye. Jab tak service connect nahi hai, site WhatsApp orders par chalegi.
- `images/` mein 51 alag JPEGs hain. Files ke naam [Pexels](https://www.pexels.com/license/) ke original photo IDs hain. Ye catalogue ki sample photos hain. Actual sale se pehle products, photos, prices aur contact details check karein.

## Private demo mein order kaise dekhein

1. Private demo mein **Try a test order** dabao. Test customer aur sample delivery details taiyaar milengi.
2. **Place test order** dabao. KC order number milega. Kisi ko paisa ya message nahi jaata.
3. **See in admin panel** se order dekho. Doosre tab mein admin pehle se khula ho toh 15 seconds mein list update hoti hai. Browser allow kare toh **Desktop alerts** on kar sakte ho. Tab band ya suspend hone par ye alerts nahi chalenge.
4. **Confirm order** ke baad courier aur tracking number bharo, phir **Mark shipped** aur delivery hone par **Mark delivered** dabao. Customer ko **My orders → Refresh** mein status aur tracking dikhenge.
5. **Stock** mein style search karke har size ki available quantity set karo. COD order cancel karne par stock wapas aata hai. Sales counter mein sirf delivered orders ka total hai.

WhatsApp enquiry alag hai. Sirf WhatsApp kholne se admin mein order nahi banta. Customer ko website par checkout complete karna hoga. Preview ka database temporary hai. Ismein asli address, login ya payment details na daalein.

## Code kaise lein

VS Code ke terminal mein Git ke saath ye commands chalao.

    git clone --branch feature/store-orders --single-branch https://github.com/sumitup11/Khushi_Collection_.git khushi-orders
    cd khushi-orders
    npm ci

Manual copy ke liye private demo mein `/code.html` kholein. Har file ka naam aur folder exactly wahi rakhein. Photos ke liye GitHub se `images/` folder bhi lein. Is folder ke bina original Pexels links se photos load karne ke liye internet chahiye. Server ki secret settings is page par nahi hoti.

| File | Kaam |
|---|---|
| index.html, khushi.css, khushi.js | Original shop, wishlist, bag, theme and gallery |
| catalog.js, images/ | Shared product IDs, prices, size options and local sample photos |
| _config.yml | Keeps the API, tests and demo copy page out of the GitHub Pages build |
| order-ui.js, order-ui.css | Sign-in, checkout, payment and My orders |
| admin.html, admin.js | Staff orders, notifications and stock |
| store-config.js | Public API origin if the shop uses GitHub Pages |
| server/app.js | Accounts, sessions, access controls and routes |
| server/commerce.js | Server prices, order transactions, stock and status changes |
| server/services.js | Optional Resend and Razorpay integrations |
| server/start.js, server/demo.js | Production service and local emulator launcher |
| firestore.rules, firebase.json | Private database and local emulator settings |

## Local demo without a Firebase account

Install Node.js 22 or 24, Java 21 and Firebase CLI. After `npm ci`, run this in the project directory.

    npx firebase-tools emulators:start --only firestore --project demo-khushi

Leave it open. In another terminal in the same directory run the following.

    npm run demo

Open [the store](http://127.0.0.1:3000/), [admin](http://127.0.0.1:3000/admin.html) or [copy code](http://127.0.0.1:3000/code.html). The local emulator listens on 127.0.0.1 port 8787. The demo uses 8 units per size, ignores live payment credentials and allows demo staff access without a password. Never expose demo mode to public traffic.

### Tests

With the emulator running, `npm test` runs the Node integration tests against a separate disposable emulator project. Razorpay and Resend use local test doubles. No emails or charges are made. For the optional browser tests, keep the demo running and use the following.

    python -m pip install playwright
    python -m playwright install chromium
    python tests/pages.py
    python tests/checkout.py 3000

The Pages test simulates the published URL path locally, checks all 51 images and inspects the prefilled WhatsApp link without sending messages. The checkout test creates two sample COD orders, updates stock and checks tracking on mobile and desktop.

## Setting up a real shop later

No live deployment is required to use this branch. GitHub Pages only serves static content. For permanent orders, run the Node service with a dedicated Firestore database. A Firebase project and service host may have usage limits or charges. Review them before activation.

1. Create a Firebase project and a Firestore Native database in production mode. Keep direct web access denied as shown in `firestore.rules`. The Node service uses Google Cloud Firestore server credentials. Sign-in uses the app's own salted scrypt password hashes and expiring sessions, independent of Firebase Authentication.
2. Use a dedicated service identity with Firestore data access for this store. Prefer hosting with an attached service account. On an external host, use its secret manager for service credentials. Keep all secrets out of Git, chat and the browser.
3. Use Node 22+ with build command `npm ci --omit=dev` and start command `npm start`. Set the private environment variables on the host before starting. The API path is `/api`. `/health` returns a basic service status.
4. On the Node site, open `/admin.html` and enter the private admin key. Real stock starts at zero. Set verified sizes and stock in Stock. Review the sample catalogue, pricing, delivery and returns before taking orders. Keep product IDs stable. The current branch preserves the existing checkout WhatsApp number 8791864043 and the footer number 9368187066. Confirm which business contact to use before publishing.
5. If using GitHub Pages, set the public HTTPS backend origin in `store-config.js` and set STOREFRONT_URL on the server to the full storefront URL ending in a slash. On the same host leave ORDER_SERVICE blank. Without an API origin, GitHub Pages continues to offer only the WhatsApp flow. Test on staging before any future merge.

### Server-side environment

| Setting | Value |
|---|---|
| FIREBASE_PROJECT_ID | Your dedicated Firebase project ID |
| GOOGLE_APPLICATION_CREDENTIALS or FIREBASE_SERVICE_ACCOUNT | Path to a private service credential file, or its JSON in the secret manager, if attached credentials are unavailable |
| STORE_ADMIN_KEY | Strong private random secret, at least 24 characters. A password manager can generate it |
| HOST, PORT | Use 0.0.0.0 on the service host and its assigned PORT |
| STOREFRONT_URL | Defaults to https://sumitup11.github.io/Khushi_Collection_/ |
| TRUST_PROXY | Use 1 only behind one trusted reverse proxy |
| STORE_EMAIL, MAIL_FROM, RESEND_API_KEY | Optional merchant alert destination, verified sender and private Resend key |
| RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET | All three needed for UPI/card checkout |

The server rechecks price, size and stock, stores the order atomically, and uses an idempotency key per checkout. COD works without payment credentials. Shipping is ₹49 below ₹999 and free from ₹999. Customers should check My orders after a network error before submitting another order. Only the session owner can view their history. Admin access is separate. Production sign-in has no automatic password reset or email verification. Before a real launch review privacy, backups, account recovery, fraud prevention and rate limiting for your hosting setup.

**Email alerts** use Resend and require all three mail variables. Set STORE_EMAIL only to a verified business inbox. Order ID and summary go to the owner, with customer address details kept in admin. Email failures are retried by the running server. Check failed alerts in the order desk. An accepted send does not guarantee inbox delivery.

**Online payments** require a real Razorpay test-mode check first. Enable automatic capture and configure the signed `payment.captured` webhook at `https://YOUR-SERVICE/api/razorpay/webhook`. The customer callback alone is insufficient. The server verifies payment status, amount, currency and order reference. Unpaid reservations expire after 30 minutes while the service is running. Late captures are marked for review. Paid cancellations and refunds require reconciliation in the gateway dashboard. Background tasks pause if the host sleeps.
