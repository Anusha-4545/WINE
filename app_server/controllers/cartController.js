const Cart = require('../models/cartModel');
const Wine = require('../models/wineModel');

async function getCart(req, res, next) {
	try {
		const cart = await Cart.findOne({ user: req.user.id }).populate('items.wine').lean();
		return res.json(cart || { user: req.user.id, items: [] });
	} catch (e) { return next(e); }
}

async function addToCart(req, res, next) {
    try {
        const { wineId, quantity = 1 } = req.body;
        const wine = await Wine.findById(wineId);
        if (!wine) return res.status(404).json({ error: 'Wine not found' });

        let cart = await Cart.findOne({ user: req.user.id });
        if (!cart) {
            cart = await Cart.create({ user: req.user.id, items: [{ wine: wineId, quantity }] });
            return res.json(await cart.populate('items.wine'));
        }

        const idx = cart.items.findIndex((i) => i.wine.toString() === wineId);
        if (idx === -1) {
            cart.items.push({ wine: wineId, quantity });
        } else {
            cart.items[idx].quantity += quantity;
        }
        await cart.save();
        return res.json(await cart.populate('items.wine'));
    } catch (e) { return next(e); }
}

async function removeFromCart(req, res, next) {
	try {
		const { wineId } = req.body;
		const cart = await Cart.findOneAndUpdate(
			{ user: req.user.id },
			{ $pull: { items: { wine: wineId } } },
			{ new: true }
		);
		return res.json(await cart.populate('items.wine'));
	} catch (e) { return next(e); }
}

module.exports = { getCart, addToCart, removeFromCart };

