const express = require('express');
const { list, getOne, create, seed } = require('../controllers/wineController');
const { requireAuth, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', list);
router.get('/seed', seed); // seed endpoint for convenience
router.get('/:id', getOne);
router.post('/', requireAuth, requireRole('admin'), create);

module.exports = router;

