const router = require('express').Router();
const c = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
router.use(protect);
router.post('/', c.create);
router.get('/my', c.myOrders);
router.get('/:id', c.getOrder);
module.exports = router;