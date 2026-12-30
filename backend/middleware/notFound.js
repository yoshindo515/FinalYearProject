module.exports = (req, res) => res.status(404).render('error', { msg: 'Page not found.' });
