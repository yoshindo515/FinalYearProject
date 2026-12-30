const { db, save, id } = require('./db');

module.exports = {
  findById: slotId => db.slots.find(s => s.id === slotId),
  byListing: listingId => db.slots.filter(s => s.listingId === listingId),
  overlaps: (listingId, date, start, end) =>
    db.slots.some(s => s.listingId === listingId && s.date === date && start < s.end && s.start < end),
  create(data) {
    const slot = { id: id(), ...data };
    db.slots.push(slot);
    save();
    return slot;
  },
  remove(slot) {
    db.slots = db.slots.filter(s => s !== slot);
    save();
  }
};
