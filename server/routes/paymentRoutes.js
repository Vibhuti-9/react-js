const router = require('express').Router();
const c = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');
router.post('/create-payment-intent', protect, c.createIntent);
module.exports = router;