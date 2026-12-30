const router = require('express').Router();
const c = require('../controllers/wishlistController');
const { protect } = require('../middleware/authMiddleware');
router.use(protect);
router.get('/', c.getWishlist);
router.put('/', c.updateWishlist);
module.exports = router;