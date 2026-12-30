// Session and role checks (FR-AUTH-03, role guard).
const need = (req, res, next) => req.session.user ? next() : res.redirect('/login');

const providerOnly = (req, res, next) =>
  req.session.user && req.session.user.role !== 'player'
    ? next()
    : res.status(403).render('error', { msg: 'Only field owners, referees and cameramen can do this.' });

const playerOnly = (req, res, next) =>
  req.session.user.role === 'player'
    ? next()
    : res.status(403).render('error', { msg: 'Only players can make a booking.' });

module.exports = { need, providerOnly, playerOnly };
