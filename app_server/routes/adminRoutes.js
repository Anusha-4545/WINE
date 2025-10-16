const express = require('express');
const { requireAuth, requireRole } = require('../middleware/authMiddleware');
const Wine = require('../models/wineModel');

const router = express.Router();

router.get('/wines', requireAuth, requireRole('admin'), async (req, res, next) => {
	try { res.json(await Wine.find().lean()); } catch (e) { next(e); }
});

module.exports = router;

