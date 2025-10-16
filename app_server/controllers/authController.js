const { body, validationResult } = require('express-validator');
const User = require('../models/userModel');
const { signToken } = require('../config/jwt');

const validateRegister = [
	body('name').isString().isLength({ min: 2 }),
	body('email').isEmail(),
	body('phone').isString().isLength({ min: 10 }),
	body('password').isString().isLength({ min: 6 })
];

async function register(req, res, next) {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const { name, email, phone, password } = req.body;
		const existing = await User.findOne({ email });
		if (existing) return res.status(409).json({ error: 'Email already registered' });
		const user = await User.create({ name, email, phone, password });
		const token = signToken({ id: user._id, role: user.role });
		return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
	} catch (e) {
		return next(e);
	}
}

const validateLogin = [
	body('email').isEmail(),
	body('password').isString().isLength({ min: 6 })
];

async function login(req, res, next) {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const { email, password } = req.body;
		const user = await User.findOne({ email });
		if (!user || !(await user.comparePassword(password))) {
			return res.status(401).json({ error: 'Invalid credentials' });
		}
		const token = signToken({ id: user._id, role: user.role });
		return res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
	} catch (e) {
		return next(e);
	}
}

module.exports = { validateRegister, register, validateLogin, login };

