const router = require('express').Router();

router.use(require('./authRoutes'));
router.use(require('./dashboardRoutes'));
router.use(require('./profileRoutes'));
router.use(require('./bookingRoutes'));
router.use(require('./listingRoutes'));
router.use(require('./searchRoutes'));

module.exports = router;
