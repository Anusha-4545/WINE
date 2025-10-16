const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');

async function checkout(req, res, next) {
	try {
		const cart = await Cart.findOne({ user: req.user.id }).populate('items.wine');
		if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'Cart is empty' });
		const items = cart.items.map((i) => ({ wine: i.wine._id, quantity: i.quantity, priceAtPurchase: i.wine.price }));
		const total = items.reduce((sum, i) => sum + i.quantity * i.priceAtPurchase, 0);
		const order = await Order.create({ user: req.user.id, items, total, status: 'paid' });
		await Cart.findOneAndUpdate({ user: req.user.id }, { $set: { items: [] } });
		return res.status(201).json(order);
	} catch (e) { return next(e); }
}

async function listOrders(req, res, next) {
	try {
		const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).lean();
		return res.json(orders);
	} catch (e) { return next(e); }
}

module.exports = { checkout, listOrders };

