const router = require('express').Router();
const c = require('../controllers/couponController');
const { protect } = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');
router.get('/:code', c.validateCoupon);
router.get('/', protect, admin, c.listCoupons);
router.post('/', protect, admin, c.createCoupon);
module.exports = router;