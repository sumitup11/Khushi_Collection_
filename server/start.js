'use strict';
const { Firestore } = require('@google-cloud/firestore');
const { createApp } = require('./app');

async function start(config, projectId, credentials) {
  const db = new Firestore({ projectId, ...(credentials ? { credentials } : {}) });
  const { app, maintenance } = await createApp(db, config);
  const run = () =>
    maintenance().catch(() => console.warn('Order maintenance will retry in one minute.'));
  run();
  const timer = setInterval(run, 60000);
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, process.env.HOST || '127.0.0.1', () =>
    console.log('Khushi Collection listening on ' + port),
  );
  const stop = () => {
    clearInterval(timer);
    server.close(() => db.terminate().finally(() => process.exit(0)));
  };
  process.once('SIGTERM', stop);
  process.once('SIGINT', stop);
}
if (require.main === module) {
  const e = process.env;
  if (
    e.FIRESTORE_EMULATOR_HOST ||
    !e.FIREBASE_PROJECT_ID ||
    !e.STORE_ADMIN_KEY ||
    e.STORE_ADMIN_KEY.length < 24
  )
    throw Error(
      'Set FIREBASE_PROJECT_ID and a strong STORE_ADMIN_KEY. Use npm run demo for local testing.',
    );
  const frontend = e.STOREFRONT_URL || 'https://sumitup11.github.io/Khushi_Collection_/';
  start(
    {
      adminKey: e.STORE_ADMIN_KEY,
      proxy: e.TRUST_PROXY === '1',
      origins: [new URL(frontend).origin],
      razor: {
        key: e.RAZORPAY_KEY_ID,
        secret: e.RAZORPAY_KEY_SECRET,
        webhook: e.RAZORPAY_WEBHOOK_SECRET,
      },
      email: {
        token: e.RESEND_API_KEY,
        from: e.MAIL_FROM,
        to: e.STORE_EMAIL,
        adminUrl: new URL('admin.html', frontend).href,
      },
    },
    e.FIREBASE_PROJECT_ID,
    e.FIREBASE_SERVICE_ACCOUNT ? JSON.parse(e.FIREBASE_SERVICE_ACCOUNT) : undefined,
  ).catch(() => {
    console.error('Could not connect to Firestore. Check the project, database and server credentials.');
    process.exit(1);
  });
}
module.exports = { start };
