// System Owner dashboard: simple counts and the user list (no password hashes).
const users = require('../repositories/userRepository');
const listings = require('../repositories/listingRepository');
const slots = require('../repositories/slotRepository');
const bookings = require('../repositories/bookingRepository');
const { ROLES } = require('../config/constants');

function summary() {
  const byRole = {};
  Object.keys(ROLES).forEach(r => { byRole[r] = users.all().filter(u => u.role === r).length; });
  return {
    byRole,
    totalUsers: users.all().length,
    totalListings: listings.all().length,
    freeSlots: slots.all().filter(s => s.status === 'Free').length,
    bookedSlots: slots.all().filter(s => s.status === 'Booked').length,
    totalBookings: bookings.all().length,
    users: users.all().map(u => ({ username: u.username || u.name, role: u.role, email: u.email, phone: u.phone, status: u.status }))
  };
}

module.exports = { summary };