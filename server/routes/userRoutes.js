const router = require('express').Router();
const c = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
router.get('/profile', protect, c.profile);
router.put('/profile', protect, c.updateProfile);
module.exports = router;