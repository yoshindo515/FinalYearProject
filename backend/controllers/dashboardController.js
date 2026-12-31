const bookingService = require('../services/bookingService');
const listingService = require('../services/listingService');
const adminService = require('../services/adminService');

// FR-03: dashboard of the role
exports.show = (req, res) => {
  const u = req.session.user;
  if (u.role === 'player') {
    return res.render('player', { q: {}, out: null, ...bookingService.getPlayerBookingData() });
  }
  if (u.role === 'system_owner') {
    return res.render('admin', { s: adminService.summary() });
  }
  res.render('provider', { listings: listingService.listingsWithSlots(u.id), errors: [], edit: null });
};