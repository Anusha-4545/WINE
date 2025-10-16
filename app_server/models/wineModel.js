const mongoose = require('mongoose');

const wineSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		brand: { type: String, required: true, trim: true },
		type: { type: String, enum: ['Red', 'White', 'Rose', 'Sparkling', 'Fortified', 'Other'], required: true },
		price: { type: Number, required: true, min: 0 },
		stock: { type: Number, default: 0 },
		image: { type: String, required: true },
		rating: { type: Number, default: 0, min: 0, max: 5 },
		category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
		originCountry: { type: String, default: 'India' },
		description: { type: String, default: '' }
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Wine', wineSchema);

