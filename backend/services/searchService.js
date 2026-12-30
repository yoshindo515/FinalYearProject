// FR-SRCH-01: active listings that have at least one Free slot matching the entered values.
const listings = require('../repositories/listingRepository');
const slots = require('../repositories/slotRepository');
const users = require('../repositories/userRepository');
const { today, isDate } = require('./validators');

function search(q) {
  const e = [];
  if (q.date && !isDate(q.date)) e.push('Date is invalid.');
  if (q.date && q.date < today()) e.push('The date is in the past.');
  if (e.length) return { errors: e, results: [] };

  const loc = (q.location || '').trim().toLowerCase();
  const max = q.maxPrice ? Number(q.maxPrice) : null;
  const results = [];
  for (const l of listings.all()) {
    if (l.status !== 'Active') continue;
    if (q.type && l.type !== q.type) continue;
    if (loc && !l.location.toLowerCase().includes(loc)) continue;
    const found = slots.byListing(l.id)
      .filter(s => s.status === 'Free' && s.date >= today()
        && (!q.date || s.date === q.date) && (!q.from || s.start >= q.from) && (!q.to || s.end <= q.to)
        && (max === null || s.price <= max))
      .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
    if (found.length) results.push({ listing: l, slots: found, provider: users.findById(l.ownerId) });
  }
  return { errors: [], results };
}

module.exports = { search };
