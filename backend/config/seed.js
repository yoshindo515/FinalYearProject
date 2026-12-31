// Demo data: npm run seed  (password for all demo accounts: password1)
const bcrypt = require('bcryptjs');
const { db, save, id } = require('../repositories/db');
if (db.users.length) { console.log('Database already has data, nothing seeded.'); process.exit(0); }
const mk = (role, name, username, email, phone) => { const u = { id: id(), role, name, username, email, phone, dob: '1999-05-12', passwordHash: bcrypt.hashSync('password1', 10), status: 'Active' }; db.users.push(u); return u; };
const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const sysOwner = mk('system_owner', 'Platform Owner', 'sysowner', 'system@footrival.test', '0161112223');
const player = mk('player', 'Dini', 'dini', 'player@footrival.test', '0123456789');
const owner = mk('owner', 'Ali Futsal Centre', 'alifutsal', 'owner@footrival.test', '0131112223');
const ref = mk('referee', 'Hafiz Referee', 'hafizref', 'referee@footrival.test', '0142223334');
const cam = mk('cameraman', 'Lens by Aiman', 'aimanlens', 'cameraman@footrival.test', '0153334445');
const L = (u, type, title, location, price, description) => { const l = { id: id(), ownerId: u.id, type, status: 'Active', title, location, price, description }; db.listings.push(l); return l; };
const S = (l, d, start, end, price) => db.slots.push({ id: id(), listingId: l.id, date: day(d), start, end, price: price || l.price, status: 'Free' });
const f1 = L(owner, 'field', 'Padang A (7-a-side)', 'Kuala Terengganu', 80, 'Artificial grass, floodlights, changing room');
const f2 = L(owner, 'field', 'Padang B (5-a-side)', 'Kuala Nerus', 60, 'Indoor futsal court');
const r1 = L(ref, 'referee', 'Licensed referee', 'Kuala Terengganu', 40, 'State-level licence, 8 years of experience');
const c1 = L(cam, 'cameraman', 'Match video and highlights', 'Kuala Terengganu', 120, 'Full match video, edited highlights in 48 hours');
[[2,'20:00','21:00'],[2,'21:00','22:00',90],[3,'19:00','20:00'],[5,'20:00','21:00'],[6,'17:00','18:00',70]].forEach(a => S(f1, ...a));
[[2,'19:00','20:00'],[4,'20:00','21:00'],[7,'21:00','22:00',55]].forEach(a => S(f2, ...a));
[[2,'20:00','21:00'],[3,'19:00','20:00'],[5,'20:00','21:00']].forEach(a => S(r1, ...a));
[[2,'20:00','21:00',150],[5,'20:00','21:00']].forEach(a => S(c1, ...a));
save(); console.log('Seeded 5 demo accounts (usernames dini, alifutsal, hafizref, aimanlens, sysowner; password: password1), 4 listings and 13 slots.');