const router = require('express').Router();
const { need, playerOnly } = require('../middleware/auth');
const c = require('../controllers/bookingController');

router.post('/book', need, playerOnly, c.create);

module.exports = router;
