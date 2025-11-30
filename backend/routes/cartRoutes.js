// backend/routes/cartRoutes.js
const express = require('express');
const { addItem, getCart, saveCart, removeItem } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/add', protect, addItem);
router.get('/', protect, getCart);
router.post('/save', protect, saveCart);
router.post('/remove', protect, removeItem);

module.exports = router;
