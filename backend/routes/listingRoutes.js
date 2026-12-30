const router = require('express').Router();
const { need, providerOnly } = require('../middleware/auth');
const c = require('../controllers/listingController');

router.post('/listings', need, providerOnly, c.saveListing);
router.post('/listings/:id/delete', need, providerOnly, c.removeListing);
router.post('/slots', need, providerOnly, c.addSlot);
router.post('/slots/:id/delete', need, providerOnly, c.removeSlot);

module.exports = router;
