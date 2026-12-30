const bookingService = require('../services/bookingService');
const listingService = require('../services/listingService');

// FR-AUTH-03: dashboard of the role
exports.show = (req, res) => {
  const u = req.session.user;
  if (u.role === 'player') {
    return res.render('player', { q: {}, out: null, ...bookingService.getPlayerBookingData() });
  }
  res.render('provider', { listings: listingService.listingsWithSlots(u.id), errors: [], edit: null });
};
