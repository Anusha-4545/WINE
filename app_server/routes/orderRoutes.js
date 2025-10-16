const express = require('express');
const { checkout, listOrders } = require('../controllers/orderController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/checkout', requireAuth, checkout);
router.get('/', requireAuth, listOrders);

module.exports = router;

