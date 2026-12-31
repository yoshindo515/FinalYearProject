const { db, save, id } = require('./db');

module.exports = {
  findById: slotId => db.slots.find(s => s.id === slotId),
  byListing: listingId => db.slots.filter(s => s.listingId === listingId),
  all: () => db.slots,
  // ignoreId lets a slot be edited without clashing with itself
  overlaps: (listingId, date, start, end, ignoreId) =>
    db.slots.some(s => s.id !== ignoreId && s.listingId === listingId && s.date === date && start < s.end && s.start < end),
  update(slot, data) {
    Object.assign(slot, data);
    save();
    return slot;
  },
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