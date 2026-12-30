// Values every EJS view can use (logged-in user, flash message, formatting helpers).
const { ROLES } = require('../config/constants');

const D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const Mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function locals(req, res, next) {
  res.locals.user = req.session.user || null;
  res.locals.ROLES = ROLES;
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  res.locals.rememberLogin = req.session.rememberLogin || null;
  delete req.session.rememberLogin;
  res.locals.fmtDate = d => { const x = new Date(String(d).slice(0, 10) + 'T00:00:00'); return D[x.getDay()] + ', ' + x.getDate() + ' ' + Mo[x.getMonth()]; };
  res.locals.rm = n => 'RM ' + Number(n).toFixed(2);
  res.locals.TYPES = { field: ['Field', '🏟️'], referee: ['Referee', '🧑‍⚖️'], cameraman: ['Cameraman', '🎥'] };
  res.locals.ROLE_ICON = { player: '⚽', owner: '🏟️', referee: '🧑‍⚖️', cameraman: '🎥' };
  res.locals.page = '';
  next();
}

const flash = (req, type, msg) => { req.session.flash = { type, msg }; };

module.exports = { locals, flash };
