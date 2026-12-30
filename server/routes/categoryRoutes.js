const router = require('express').Router();
const c = require('../controllers/categoryController');
const { protect } = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');
router.get('/', c.getCategories);
router.post('/', protect, admin, c.createCategory);
router.put('/:id', protect, admin, c.updateCategory);
router.delete('/:id', protect, admin, c.deleteCategory);
module.exports = router;