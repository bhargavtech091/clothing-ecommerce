// backend/controllers/cartController.js
const User = require('../models/User');

// add or update single item
exports.addItem = async (req, res, next) => {
  try {
    const { productId, size, quantity = 1 } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const idx = user.cart.findIndex(ci => ci.product.toString() === productId && ci.size === size);
    if (idx >= 0) user.cart[idx].quantity = Number(user.cart[idx].quantity) + Number(quantity);
    else user.cart.push({ product: productId, size, quantity: Number(quantity) });

    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) { next(err); }
};

exports.getCart = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('cart.product');
    res.json(user.cart || []);
  } catch (err) { next(err); }
};

exports.saveCart = async (req, res, next) => {
  try {
    const { cart } = req.body; // array of { product, size, quantity }
    const user = await User.findById(req.user._id);
    user.cart = (cart || []).map(i => ({ product: i.product, size: i.size, quantity: i.quantity }));
    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) { next(err); }
};

exports.removeItem = async (req, res, next) => {
  try {
    const { productId, size } = req.body;
    const user = await User.findById(req.user._id);
    user.cart = user.cart.filter(ci => !(ci.product.toString() === productId && ci.size === size));
    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) { next(err); }
};
