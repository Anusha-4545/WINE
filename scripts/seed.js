const { connectToDatabase } = require('../app_server/config/db');
const app = require('../app');
const request = require('supertest');

(async function run(){
	try {
		await connectToDatabase();
		await request(app).get('/api/wines/seed');
		console.log('Seed completed');
		process.exit(0);
	} catch (e) {
		console.error(e);
		process.exit(1);
	}
})();

