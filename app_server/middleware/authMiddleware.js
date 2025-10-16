const { verifyToken } = require('../config/jwt');

function requireAuth(req, res, next) {
	try {
		const authHeader = req.headers.authorization || '';
		const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : req.cookies?.token;
		if (!token) {
			return res.status(401).json({ error: 'Authentication required' });
		}
		const payload = verifyToken(token);
		req.user = payload;
		return next();
	} catch (e) {
		return res.status(401).json({ error: 'Invalid or expired token' });
	}
}

function requireRole(...roles) {
	return (req, res, next) => {
		if (!req.user || (roles.length && !roles.includes(req.user.role))) {
			return res.status(403).json({ error: 'Forbidden' });
		}
		return next();
	};
}

module.exports = { requireAuth, requireRole };

