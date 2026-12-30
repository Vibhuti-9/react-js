const router = require('express').Router();
const c = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
router.get('/product/:productId', c.getReviews);
router.post('/product/:productId', protect, c.createReview);
module.exports = router;