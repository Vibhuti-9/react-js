const router = require('express').Router();
const c = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');
router.use(protect);
router.get('/', c.getCart);
router.put('/', c.updateCart);
module.exports = router;