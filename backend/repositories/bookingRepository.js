const { db, save } = require('./db');

module.exports = {
  all: () => db.bookings,
  countFor: (date, slotCode) => db.bookings.filter(b => b.date === date && b.slotCode === slotCode).length,
  create(booking) {
    db.bookings.push(booking);
    save();
    return booking;
  }
};
