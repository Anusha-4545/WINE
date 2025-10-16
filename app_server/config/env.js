const dotenv = require('dotenv');

// Load .env if present; ignore errors in environments without .env
dotenv.config();

const config = {
	environment: process.env.NODE_ENV || 'development',
	port: parseInt(process.env.PORT || '3000', 10),
	mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/wine_app',
	jwtSecret: process.env.JWT_SECRET || 'change_this_dev_secret',
	jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
	clientUrl: process.env.CLIENT_URL || 'http://localhost:3000'
};

module.exports = config;

