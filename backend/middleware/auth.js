// Session and role checks (FR-03 role access, FR-05 to FR-07 provider only).
const { PROVIDER_TYPE } = require('../config/constants');

const need = (req, res, next) => req.session.user ? next() : res.redirect('/login');

// Field Owner, Referee and Cameraman only (not Player, not System Owner).
const providerOnly = (req, res, next) =>
  req.session.user && PROVIDER_TYPE[req.session.user.role]
    ? next()
    : res.status(403).render('error', { msg: 'Only field owners, referees and cameramen can do this.' });

const playerOnly = (req, res, next) =>
  req.session.user.role === 'player'
    ? next()
    : res.status(403).render('error', { msg: 'Only players can make a booking.' });

module.exports = { need, providerOnly, playerOnly };