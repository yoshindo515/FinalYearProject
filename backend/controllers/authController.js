const authService = require('../services/authService');
const { flash } = require('../middleware/locals');

exports.home = (req, res) => res.redirect(req.session.user ? '/dashboard' : '/login');

// FR-01 Register
exports.showRegister = (req, res) => res.render('register', { errors: [], f: {} });
exports.register = (req, res) => {
  const r = authService.register(req.body);
  if (r.errors) return res.status(400).render('register', { errors: r.errors, f: req.body });
  flash(req, 'ok', 'Account created. Please log in.');
  res.redirect('/login');
};

// FR-02 Log in
exports.showLogin = (req, res) => res.render('login', { error: null, typed: '' });
exports.login = (req, res) => {
  const identifier = (req.body.email || '').trim();
  const u = authService.login(identifier, req.body.password);
  if (!u) return res.status(401).render('login', { error: 'Username, email, mobile number or password is incorrect, or the account is not active.', typed: identifier });
  req.session.user = { id: u.id, name: u.username || u.name, username: u.username || u.name, role: u.role };
  req.session.rememberLogin = identifier; // browser keeps it as a suggestion for next login
  res.redirect('/dashboard');
};

exports.logout = (req, res) => req.session.destroy(() => res.redirect('/login'));