// Data access layer: tiny JSON-file store so the prototype runs without MySQL.
// The SDD replaces this layer with MySQL (parameterised SQL); services and controllers stay unchanged.
const fs = require('fs');
const path = require('path');
const config = require('../config');

const FILE = config.dbFile;
const db = { seq: 0, users: [], listings: [], slots: [], bookings: [] };
if (fs.existsSync(FILE)) Object.assign(db, JSON.parse(fs.readFileSync(FILE, 'utf8')));
if (!db.bookings) db.bookings = [];

const save = () => { fs.mkdirSync(path.dirname(FILE), { recursive: true }); fs.writeFileSync(FILE, JSON.stringify(db, null, 2)); };
const id = () => ++db.seq;

module.exports = { db, save, id };
