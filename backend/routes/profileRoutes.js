const router = require('express').Router();
const { need } = require('../middleware/auth');
const c = require('../controllers/profileController');

router.get('/profile', need, c.show);
router.post('/profile', need, c.update);

module.exports = router;
