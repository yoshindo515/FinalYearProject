// Smoke test of the implemented requirements. Run: npm test
process.env.DB_FILE = require('path').join(require('os').tmpdir(), 'footrival-test-' + Date.now() + '.json');
const assert = require('assert'); const app = require('../server');
const srv = app.listen(0); const base = 'http://localhost:' + srv.address().port;
const jar = {}; // cookie jar per user
async function call(who, method, url, body) {
  const r = await fetch(base + url, { method, redirect: 'manual', headers: { 'content-type': 'application/x-www-form-urlencoded', cookie: jar[who] || '' }, body: body ? new URLSearchParams(body).toString() : undefined });
  const c = r.headers.get('set-cookie'); if (c) jar[who] = c.split(';')[0];
  return { status: r.status, loc: r.headers.get('location'), text: await r.text() };
}
const future = new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10);
(async () => {
  let r;
  // FR-AUTH-01
  r = await call('o', 'POST', '/register', { role: 'owner', firstName: 'Ali', surname: 'Test', gender: 'Male', method: 'email', username: 'ali_test', email: 'a@x.com', dob: '1990-01-01', password: 'short' });
  assert.strictEqual(r.status, 400); assert(r.text.includes('at least 8'));
  r = await call('o', 'POST', '/register', { role: 'owner', firstName: 'Ali', surname: 'Test', gender: 'Male', method: 'email', username: 'ali_test', email: 'a@x.com', dob: '1990-01-01', password: 'Test@1234' });
  if (r.status !== 302) console.log(r.text.match(/<li>.*?<\/li>/g)); if (r.status !== 302) console.log(r.text.match(/<li>.*?<\/li>/g)); assert.strictEqual(r.status, 302);
  r = await call('o', 'POST', '/register', { role: 'owner', firstName: 'Ali', surname: 'Test', gender: 'Male', method: 'email', username: 'ali_test', email: 'a@x.com', dob: '1990-01-01', password: 'Test@1234' });
  assert(r.text.includes('already registered'));
  await call('p', 'POST', '/register', { role: 'player', firstName: 'Dini', surname: 'Test', gender: 'Male', method: 'email', username: 'dini_test', email: 'p@x.com', dob: '2000-01-01', password: 'Test@1234' });
  // FR-01 mobile-only registration, duplicate username, FR-02 login by username / mobile
  r = await call('m', 'POST', '/register', { role: 'player', firstName: 'Mob', surname: 'Test', gender: 'Male', method: 'mobile', username: 'mob_test', mobile: '0123456789', dob: '2000-01-01', password: 'Test@1234' });
  assert.strictEqual(r.status, 302);
  r = await call('m', 'POST', '/register', { role: 'player', firstName: 'Dup', surname: 'Test', gender: 'Male', method: 'mobile', username: 'MOB_TEST', mobile: '0198765432', dob: '2000-01-01', password: 'Test@1234' });
  assert(r.text.includes('already taken'));
  r = await call('m', 'POST', '/login', { email: 'mob_test', password: 'Test@1234' }); assert.strictEqual(r.loc, '/dashboard');
  r = await call('m', 'POST', '/login', { email: '0123456789', password: 'Test@1234' }); assert.strictEqual(r.loc, '/dashboard');
  // FR-04 update profile
  r = await call('m', 'POST', '/profile', { name: 'Mob Updated', username: 'mob_test', email: 'mob@x.com', mobile: '0123456789', gender: 'Male', currentPassword: 'wrong', newPassword: 'New@12345' });
  assert.strictEqual(r.status, 400); assert(r.text.includes('Current password is incorrect'));
  r = await call('m', 'POST', '/profile', { name: 'Mob Updated', username: 'mob_test', email: 'mob@x.com', mobile: '0123456789', gender: 'Male', currentPassword: 'Test@1234', newPassword: 'New@12345' });
  assert.strictEqual(r.status, 302);
  r = await call('m', 'POST', '/login', { email: 'mob@x.com', password: 'New@12345' }); assert.strictEqual(r.loc, '/dashboard');
  // FR-AUTH-02 generic message
  const bad1 = await call('o', 'POST', '/login', { email: 'a@x.com', password: 'wrongpass' });
  const bad2 = await call('o', 'POST', '/login', { email: 'nobody@x.com', password: 'wrongpass' });
  assert.strictEqual(bad1.status, 401); assert.strictEqual(bad2.status, 401);
  assert.strictEqual(bad1.text.match(/alert err" role="alert">([^<]+)/)[1], bad2.text.match(/alert err" role="alert">([^<]+)/)[1]);
  // FR-AUTH-03 role dashboard
  r = await call('o', 'POST', '/login', { email: 'a@x.com', password: 'Test@1234' }); assert.strictEqual(r.loc, '/dashboard');
  r = await call('o', 'GET', '/dashboard'); assert(r.text.includes('My service'));
  await call('p', 'POST', '/login', { email: 'p@x.com', password: 'Test@1234' });
  r = await call('p', 'GET', '/dashboard'); assert(r.text.includes('Book Your Match'));
  // FR-SVC-03 price > 0, FR-SVC-01 add listing
  r = await call('o', 'POST', '/listings', { title: 'Padang A', location: 'Kuala Terengganu', price: '0', description: '' }); assert(r.text.includes('greater than zero'));
  r = await call('o', 'POST', '/listings', { title: 'Padang A', location: 'Kuala Terengganu', price: '80', description: '7-a-side' }); if (r.status !== 302) console.log(r.text.match(/<li>.*?<\/li>/g)); assert.strictEqual(r.status, 302);
  // FR-SVC-02 slots and overlap
  const lid = require('../repositories/db').db.listings[0].id;
  r = await call('o', 'POST', '/slots', { listingId: lid, date: future, start: '20:00', end: '21:00', price: '' }); if (r.status !== 302) console.log(r.text.match(/<li>.*?<\/li>/g)); assert.strictEqual(r.status, 302);
  r = await call('o', 'POST', '/slots', { listingId: lid, date: future, start: '20:30', end: '21:30', price: '' }); assert(r.text.includes('overlaps'));
  r = await call('o', 'POST', '/slots', { listingId: lid, date: future, start: '22:00', end: '21:00', price: '' }); assert(r.text.includes('after start'));
  // role guard: player cannot add listings
  r = await call('p', 'POST', '/listings', { title: 'x', location: 'y', price: '5' }); assert.strictEqual(r.status, 403);
  // booking checks: role, past date, server-side price
  const bookings = () => require('../repositories/db').db.bookings || [];
  r = await call('o', 'POST', '/book', { slotCode: '2200', date: future }); assert.strictEqual(r.status, 403);
  await call('p', 'POST', '/book', { slotCode: '2200', date: '2020-01-01' }); assert.strictEqual(bookings().length, 0);
  await call('p', 'POST', '/book', { slotCode: '2200', date: future, totalPrice: '1' }); assert.strictEqual(bookings()[0].totalPrice, 350);
  // FR-SRCH-01
  r = await call('p', 'GET', `/search?type=field&location=terengganu&date=${future}&from=19:00&to=22:00&maxPrice=100`); assert(r.text.includes('Padang A'));
  r = await call('p', 'GET', `/search?type=field&date=${future}&maxPrice=50`); assert(r.text.includes('No result matches'));
  r = await call('p', 'GET', '/search?date=2020-01-01'); assert(r.text.includes('in the past'));
  // logout invalidates session
  await call('o', 'POST', '/logout'); r = await call('o', 'GET', '/dashboard'); assert.strictEqual(r.loc, '/login');
  console.log('All requirement and booking checks passed'); srv.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
