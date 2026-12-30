const { db, save, id } = require('./db');

module.exports = {
  all: () => db.listings,
  findById: listingId => db.listings.find(l => l.id === listingId),
  findOwned: (listingId, ownerId) => db.listings.find(l => l.id === listingId && l.ownerId === ownerId),
  byOwner: ownerId => db.listings.filter(l => l.ownerId === ownerId),
  byType: type => db.listings.filter(l => l.type === type),
  create(data) {
    const listing = { id: id(), ...data };
    db.listings.push(listing);
    save();
    return listing;
  },
  update(listing, data) {
    Object.assign(listing, data);
    save();
    return listing;
  },
  // Removing a listing also removes its time slots.
  remove(listing) {
    db.listings = db.listings.filter(l => l !== listing);
    db.slots = db.slots.filter(s => s.listingId !== listing.id);
    save();
  }
};
