const bookingService = require('../services/bookingService');
const { flash } = require('../middleware/locals');

exports.create = (req, res) => {
  const r = bookingService.createBooking(req.session.user, req.body);
  flash(req, r.error ? 'err' : 'ok', r.error || r.message);
  res.redirect('/dashboard');
};
