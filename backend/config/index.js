// Application settings. Values come from backend/.env (if present) or the environment.
const fs = require('fs');
const path = require('path');

const envFile = path.join(__dirname, '..', '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const root = path.join(__dirname, '..', '..');

module.exports = {
  port: process.env.PORT || 3001,
  sessionSecret: process.env.SESSION_SECRET || 'footrival-dev-secret',
  sessionName: 'footrival2.sid',
  // JSON-file store used by the prototype; replaced by MySQL later (repositories layer only).
  dbFile: process.env.DB_FILE ? path.resolve(process.env.DB_FILE) : path.join(root, 'storage', 'db.json'),
  viewsDir: path.join(root, 'frontend', 'views'),
  publicDir: path.join(root, 'frontend', 'public')
};
