// FR-04 Update Profile
const users = require('../repositories/userRepository');
const authService = require('../services/authService');
const { flash } = require('../middleware/locals');

exports.show = (req, res) => res.render('profile', { errors: [], p: users.findById(req.session.user.id) });

exports.update = (req, res) => {
  const r = authService.updateProfile(req.session.user.id, req.body);
  if (r.errors) {
    const p = { ...users.findById(req.session.user.id), ...req.body, phone: req.body.mobile };
    return res.status(400).render('profile', { errors: r.errors, p });
  }
  req.session.user.name = r.user.username;
  req.session.user.username = r.user.username;
  flash(req, 'ok', 'Profile updated.');
  res.redirect('/profile');
};