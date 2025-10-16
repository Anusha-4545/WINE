const express = require('express');
const { getCart, addToCart, removeFromCart } = require('../controllers/cartController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAuth, getCart);
router.post('/add', requireAuth, addToCart);
router.post('/remove', requireAuth, removeFromCart);

module.exports = router;

