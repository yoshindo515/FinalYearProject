const router = require('express').Router();
const { need } = require('../middleware/auth');
const c = require('../controllers/searchController');

router.get('/search', need, c.show);

module.exports = router;
