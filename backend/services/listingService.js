// FR-SVC-01..03: provider listings and time slots.
const listings = require('../repositories/listingRepository');
const slots = require('../repositories/slotRepository');
const { PROVIDER_TYPE } = require('../config/constants');
const { isDate, isTime } = require('./validators');

const sortSlots = (a, b) => (a.date + a.start).localeCompare(b.date + b.start);

// Listings of one provider, each with its slots in date order (used by the provider dashboard).
function listingsWithSlots(ownerId) {
  return listings.byOwner(ownerId).map(l => ({ ...l, slots: slots.byListing(l.id).sort(sortSlots) }));
}

// FR-SVC-01 / FR-SVC-03: listing of the logged-in provider; price must be greater than zero.
function saveListing(user, f, listingId) {
  const e = [], price = Number(f.price);
  if (!(f.title || '').trim()) e.push('Listing name is required.');
  if (!(f.location || '').trim()) e.push('Location is required.');
  if (!(price > 0)) e.push('Price must be a number greater than zero.');
  if (e.length) return { errors: e };
  const data = { title: f.title.trim(), location: f.location.trim(), description: (f.description || '').trim(), price };
  if (listingId) {
    const l = listings.findOwned(listingId, user.id);
    if (!l) return { errors: ['Listing not found.'] };
    return { listing: listings.update(l, data) };
  }
  return { listing: listings.create({ ownerId: user.id, type: PROVIDER_TYPE[user.role], status: 'Active', ...data }) };
}

const hasActiveBooking = () => false; // bookings of providers' listings are not in this prototype; kept for UC-02 step 5a.

function removeListing(user, listingId) {
  const l = listings.findOwned(listingId, user.id);
  if (!l) return ['Listing not found.'];
  if (hasActiveBooking(l)) return ['This listing has an active booking and cannot be removed.'];
  listings.remove(l);
  return [];
}

// FR-SVC-02 / FR-SVC-03: slot with date, start, end; no overlap in the same listing; optional own price > 0.
function addSlot(user, f) {
  const l = listings.findOwned(Number(f.listingId), user.id);
  if (!l) return ['Listing not found.'];
  const e = [];
  if (!isDate(f.date)) e.push('Date is invalid.');
  if (!isTime(f.start) || !isTime(f.end)) e.push('Start and end time are required.');
  else if (f.start >= f.end) e.push('End time must be after start time.');
  let price = l.price;
  if (f.price !== '' && f.price !== undefined) {
    price = Number(f.price);
    if (!(price > 0)) e.push('Price must be a number greater than zero.');
  }
  if (!e.length && slots.overlaps(l.id, f.date, f.start, f.end)) e.push('This slot overlaps another slot.');
  if (e.length) return e;
  slots.create({ listingId: l.id, date: f.date, start: f.start, end: f.end, price, status: 'Free' });
  return [];
}

function removeSlot(user, slotId) {
  const s = slots.findById(slotId);
  const l = s && listings.findOwned(s.listingId, user.id);
  if (!l) return ['Slot not found.'];
  slots.remove(s);
  return [];
}

module.exports = { listingsWithSlots, saveListing, removeListing, addSlot, removeSlot };
