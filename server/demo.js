'use strict';
// Only a local, disposable Firestore emulator is accepted. Never use a production account.
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');
const net = require('node:net');
const id = 'demo-khushi';
// A private Cloud preview can pass explicit non-secret host and emulator options.
if (process.argv[2] === '--preview') {
  process.env.DEMO_EMULATOR_JAR = process.argv[3];
  process.env.DEMO_COPY_DIR = process.argv[4] || '';
  process.env.DEMO_DB_PORT = '8791';
  process.env.HOST = '0.0.0.0';
  process.env.PORT = '3000';
}
const port = Number(process.env.DEMO_DB_PORT || 8787);
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:' + port;
delete process.env.GOOGLE_APPLICATION_CREDENTIALS;
function running() {
  return new Promise((resolve) => {
    const conn = net.connect(port, '127.0.0.1', () => {
      conn.end();
      resolve(true);
    });
    conn.once('error', () => resolve(false));
  });
}
async function main() {
  const jar = process.env.DEMO_EMULATOR_JAR;
  if (jar) {
    if (await running()) throw Error('Demo port is already in use.');
    const child = spawn(
      'java',
      [
        '-jar',
        jar,
        '--host',
        '127.0.0.1',
        '--port',
        String(port),
        '--project_id',
        id,
        '--rules',
        path.join(__dirname, '../firestore.rules'),
      ],
      { stdio: 'inherit' },
    );
    process.once('exit', () => child.kill());
    once(child, 'exit').then(() => process.exit(1));
    for (let i = 0; i < 100 && !(await running()); i++)
      await new Promise((resolve) => setTimeout(resolve, 300));
  }
  if (!(await running())) throw Error('Start the Firestore emulator first. See README.md.');
  await require('./start').start({ origins: [], demo: true, copyDir: process.env.DEMO_COPY_DIR }, id);
}
main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
