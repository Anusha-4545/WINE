const express = require('express');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', requireAuth, (req, res) => {
	res.json({ id: req.user.id, role: req.user.role });
});

module.exports = router;

