const express = require('express');
const Review = require('../models/reviewModel');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/:wineId', async (req, res, next) => {
	try { res.json(await Review.find({ wine: req.params.wineId }).lean()); } catch (e) { next(e); }
});

router.post('/:wineId', requireAuth, async (req, res, next) => {
	try {
		const review = await Review.create({ wine: req.params.wineId, user: req.user.id, rating: req.body.rating, comment: req.body.comment });
		res.status(201).json(review);
	} catch (e) { next(e); }
});

module.exports = router;

