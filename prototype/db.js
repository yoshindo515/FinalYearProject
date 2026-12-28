// Tiny JSON-file store so the prototype runs without MySQL. The SDD will replace this with MySQL (Model layer of MVC).
const fs = require('fs'), path = require('path');
const FILE = process.env.DB_FILE || path.join(__dirname, 'data', 'db.json');
let db = { seq: 0, users: [], listings: [], slots: [] };
if (fs.existsSync(FILE)) db = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const save = () => { fs.mkdirSync(path.dirname(FILE), { recursive: true }); fs.writeFileSync(FILE, JSON.stringify(db, null, 2)); };
const id = () => ++db.seq;
module.exports = { db, save, id };
