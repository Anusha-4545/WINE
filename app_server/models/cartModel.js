const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema(
	{
		wine: { type: mongoose.Schema.Types.ObjectId, ref: 'Wine', required: true },
		quantity: { type: Number, default: 1, min: 1 }
	},
	{ _id: false }
);

const cartSchema = new mongoose.Schema(
	{
		user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
		items: { type: [cartItemSchema], default: [] }
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Cart', cartSchema);

