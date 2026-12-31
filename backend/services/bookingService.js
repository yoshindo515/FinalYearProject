// Player booking: any available date -> time slot -> optional referee and cameraman add-ons.
const listings = require('../repositories/listingRepository');
const slots = require('../repositories/slotRepository');
const bookings = require('../repositories/bookingRepository');
const { DAILY_11_SLOTS } = require('../config/constants');

// Data shown on the player dashboard: the 11-a-side field, daily slot template and add-ons.
function getPlayerBookingData() {
  let mainField = listings.all().find(l => l.type === 'field' && /11/i.test(l.title));
  if (!mainField) {
    const firstField = listings.all().find(l => l.type === 'field');
    mainField = {
      id: firstField ? firstField.id : 1,
      ownerId: firstField ? firstField.ownerId : 1,
      type: 'field',
      title: 'Padang Utama (11-a-side)',
      location: 'Kuala Nerus, Terengganu',
      description: 'Full-size 11-a-side grass & turf pitch, floodlights, changing room'
    };
  }

  // Count booked turfs per "YYYY-MM-DD|slotCode"
  const bookedCounts = {};
  bookings.all().forEach(b => {
    const key = `${b.date}|${b.slotCode}`;
    bookedCounts[key] = (bookedCounts[key] || 0) + 1;
  });

  const getAddons = type => listings.byType(type).map(l => ({
    ...l,
    slots: slots.byListing(l.id).map(s => ({ ...s, date: String(s.date || '').trim().slice(0, 10) }))
  }));

  return { mainField, dailySlots: DAILY_11_SLOTS, bookedCounts, referees: getAddons('referee'), cameramen: getAddons('cameraman') };
}

// Price of an add-on, taken from stored data (never from the browser).
function addon(type, label, date) {
  if (!label) return { label: '', price: 0 };
  const fallback = type === 'referee' ? { title: 'Certified Match Referee', price: 80 } : { title: 'Match Cameraman', price: 150 };
  const title = String(label).replace(/ \(RM [\d.]+\)$/, '');
  const items = listings.byType(type);
  let price, reserve = null;
  if (!items.length) { if (title === fallback.title) price = fallback.price; }
  else {
    const item = items.find(l => l.title === title);
    if (item) {
      const itemSlots = slots.byListing(item.id);
      const exact = itemSlots.find(s => s.date === date);
      if (exact && exact.status !== 'Free') return null; // Booked or Blocked: not available
      const slot = exact || itemSlots[0];
      price = slot ? Number(slot.price) : fallback.price;
      reserve = exact || null;
    }
  }
  return price === undefined ? null : { label: `${title} (RM ${price.toFixed(2)})`, price, reserve };
}

// Returns { error } or { message }.
function createBooking(user, body) {
  const { slotCode, date } = body;
  const slotMeta = DAILY_11_SLOTS.find(s => s.code === slotCode);

  const todayMY = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kuala_Lumpur' });
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date || '') && !isNaN(new Date(date)) && date >= todayMY;
  if (!slotMeta || !validDate) return { error: 'Please select a valid date and time slot.' };

  if (bookings.countFor(date, slotCode) >= slotMeta.totalTurfs) {
    return { error: 'Selected time slot is fully booked (0 turf available).' };
  }

  const referee = addon('referee', body.refereeLabel, date);
  const cameraman = addon('cameraman', body.cameramanLabel, date);
  if (!referee || !cameraman) return { error: 'Selected add-on is not available.' };
  const total = slotMeta.price + referee.price + cameraman.price;

  // A reserved add-on slot becomes Booked, so it leaves the search and cannot be edited or removed.
  [referee, cameraman].forEach(a => { if (a.reserve) slots.update(a.reserve, { status: 'Booked' }); });

  bookings.create({
    id: Date.now(),
    userId: user.id,
    date,
    slotCode,
    timeRange: slotMeta.timeRange,
    refereeLabel: referee.label,
    cameramanLabel: cameraman.label,
    totalPrice: total
  });

  const addons = [referee.label, cameraman.label].filter(Boolean);
  const addonSummary = addons.length ? ` | Add-ons: ${addons.join(', ')}` : ' | No add-ons';
  return { message: `11-a-side Booking confirmed for ${date} (${slotMeta.timeRange})${addonSummary} — Total: RM ${total.toFixed(2)}` };
}

module.exports = { getPlayerBookingData, createBooking };