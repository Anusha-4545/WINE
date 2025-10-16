const express = require('express');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { connectToDatabase } = require('./app_server/config/db');
const routes = require('./app_server/routes');
const { environment } = require('./app_server/config/env');
const { errorHandler } = require('./app_server/middleware/errorMiddleware');

const app = express();

// Connect DB
connectToDatabase().catch((e) => {
	console.error('Failed initial DB connection:', e);
});

// View engine setup (Pug)
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'pug');

// Middlewares
app.use(morgan(environment === 'production' ? 'combined' : 'dev'));
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api', routes);

// Basic pages
app.get('/', (req, res) => {
	res.render('index', { title: 'Wine Store' });
});
app.get('/wines', (req, res) => {
	res.render('wines', { title: 'Wines' });
});
app.get('/cart', (req, res) => {
	res.render('cart', { title: 'Cart' });
});
app.get('/checkout', (req, res) => {
	res.render('checkout', { title: 'Checkout' });
});
app.get('/login', (req, res) => {
	res.render('login', { title: 'Login' });
});
app.get('/register', (req, res) => {
	res.render('register', { title: 'Register' });
});
app.get('/dashboard', (req, res) => {
	res.render('dashboard', { title: 'Dashboard' });
});
app.get('/admin', (req, res) => {
	res.render('adminDashboard', { title: 'Admin' });
});

// Error handler
app.use(errorHandler);

module.exports = app;

