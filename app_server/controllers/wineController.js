const Wine = require('../models/wineModel');
const Category = require('../models/categoryModel');

async function list(req, res, next) {
	try {
		const wines = await Wine.find().limit(50).lean();
		return res.json(wines);
	} catch (e) {
		return next(e);
	}
}

async function getOne(req, res, next) {
	try {
		const wine = await Wine.findById(req.params.id).lean();
		if (!wine) return res.status(404).json({ error: 'Not found' });
		return res.json(wine);
	} catch (e) {
		return next(e);
	}
}

async function create(req, res, next) {
	try {
		const wine = await Wine.create(req.body);
		return res.status(201).json(wine);
	} catch (e) {
		return next(e);
	}
}

async function seed(req, res, next) {
	try {
		const catMap = {};
		const categories = ['Red', 'White', 'Rose', 'Sparkling'];
		for (const name of categories) {
			const c = await Category.findOneAndUpdate({ name }, { name }, { new: true, upsert: true });
			catMap[name] = c._id;
		}
		const samples = [
			{ name: 'Sula Rasa', brand: 'Sula', type: 'Red', price: 1200, stock: 50, image: '/images/wines/red/sula_rasa.jpg', rating: 4.2, category: catMap['Red'], description: 'Indian red wine' },
			{ name: 'Grover La Réserve', brand: 'Grover Zampa', type: 'Red', price: 1100, stock: 40, image: '/images/wines/red/grover_la_reserve.jpg', rating: 4.0, category: catMap['Red'] },
			{ name: 'Fratelli Sette', brand: 'Fratelli', type: 'Red', price: 1500, stock: 30, image: '/images/wines/red/fratelli_sette.jpg', rating: 4.3, category: catMap['Red'] },
			{ name: 'Sula Sauvignon Blanc', brand: 'Sula', type: 'White', price: 900, stock: 60, image: '/images/wines/white/sula_sauvignon_blanc.jpg', rating: 4.1, category: catMap['White'] },
			{ name: 'Grover Art Collection Sauvignon', brand: 'Grover Zampa', type: 'White', price: 850, stock: 45, image: '/images/wines/white/grover_sauvignon.jpg', rating: 3.9, category: catMap['White'] },
			{ name: 'Fratelli Chenin Blanc', brand: 'Fratelli', type: 'White', price: 800, stock: 70, image: '/images/wines/white/fratelli_chenin.jpg', rating: 3.8, category: catMap['White'] },
			{ name: 'Sula Brut', brand: 'Sula', type: 'Sparkling', price: 1400, stock: 25, image: '/images/wines/rose/sula_brut.jpg', rating: 4.0, category: catMap['Sparkling'] },
			{ name: 'Chandon Brut', brand: 'Chandon India', type: 'Sparkling', price: 1800, stock: 20, image: '/images/wines/rose/chandon_brut.jpg', rating: 4.4, category: catMap['Sparkling'] },
			{ name: 'Sula Zinfandel Rosé', brand: 'Sula', type: 'Rose', price: 850, stock: 35, image: '/images/wines/rose/sula_zinfandel_rose.jpg', rating: 3.9, category: catMap['Rose'] },
			{ name: 'Rio Strong (Beer)', brand: 'Rio', type: 'Other', price: 150, stock: 200, image: '/images/wines/red/rio_strong.jpg', rating: 3.5 },
		];
		await Wine.deleteMany({});
		const inserted = await Wine.insertMany(samples);
		return res.json({ inserted: inserted.length });
	} catch (e) {
		return next(e);
	}
}

module.exports = { list, getOne, create, seed };

