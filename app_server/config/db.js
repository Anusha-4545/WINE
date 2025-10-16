const mongoose = require('mongoose');
const { mongodbUri } = require('./env');

mongoose.set('strictQuery', true);

async function connectToDatabase() {
	try {
		await mongoose.connect(mongodbUri, {
			bufferCommands: true,
		});
		return mongoose.connection;
	} catch (error) {
		console.error('MongoDB connection error:', error);
		throw error;
	}
}

module.exports = { connectToDatabase };

