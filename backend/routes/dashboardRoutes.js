const router = require('express').Router();
const { need } = require('../middleware/auth');
const c = require('../controllers/dashboardController');

router.get('/dashboard', need, c.show);

module.exports = router;
