const http = require('http');
const app = require('./app');
const { port } = require('./app_server/config/env');

const server = http.createServer(app);

server.listen(port, () => {
	console.log(`Server running on http://localhost:${port}`);
});

module.exports = server;

