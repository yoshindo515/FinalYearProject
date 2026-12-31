// FR-05 to FR-07
const listingService = require('../services/listingService');
const { flash } = require('../middleware/locals');

const back = (req, res, errors) =>
  res.status(400).render('provider', { listings: listingService.listingsWithSlots(req.session.user.id), errors, edit: null });

exports.saveListing = (req, res) => {
  const r = listingService.saveListing(req.session.user, req.body, req.body.id ? Number(req.body.id) : null);
  if (r.errors) return back(req, res, r.errors);
  flash(req, 'ok', 'Listing saved.');
  res.redirect('/dashboard');
};

exports.removeListing = (req, res) => {
  const e = listingService.removeListing(req.session.user, Number(req.params.id));
  if (e.length) return back(req, res, e);
  flash(req, 'ok', 'Listing removed.');
  res.redirect('/dashboard');
};

exports.addSlot = (req, res) => {
  const e = listingService.addSlot(req.session.user, req.body);
  if (e.length) return back(req, res, e);
  flash(req, 'ok', 'Time slot saved.');
  res.redirect('/dashboard');
};

exports.updateSlot = (req, res) => {
  const e = listingService.updateSlot(req.session.user, Number(req.params.id), req.body);
  if (e.length) return back(req, res, e);
  flash(req, 'ok', 'Time slot updated.');
  res.redirect('/dashboard');
};

exports.removeSlot = (req, res) => {
  const e = listingService.removeSlot(req.session.user, Number(req.params.id));
  if (e.length) return back(req, res, e);
  flash(req, 'ok', 'Time slot removed.');
  res.redirect('/dashboard');
};