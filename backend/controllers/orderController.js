// backend/controllers/orderController.js
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

exports.checkout = async (req, res, next) => {
  try {
    const { items } = req.body; // [{ product, size, quantity }]
    if (!items || !items.length) return res.status(400).json({ message: 'Cart empty' });

    const productIds = items.map(i => i.product);
    const products = await Product.find({ _id: { $in: productIds } });

    const detailedItems = items.map(i => {
      const p = products.find(pp => pp._id.toString() === i.product);
      return {
        product: p._id,
        name: p.name,
        image: p.image,
        size: i.size,
        quantity: i.quantity,
        price: p.price
      };
    });

    const totalPrice = detailedItems.reduce((s, it) => s + it.price * it.quantity, 0);

    const order = await Order.create({
      user: req.user._id,
      items: detailedItems,
      totalPrice,
      orderDate: new Date()
    });

    // clear user cart
    await User.findByIdAndUpdate(req.user._id, { $set: { cart: [] } });

    // prepare email
    const orderHtml = `
      <h2>Order Confirmation</h2>
      <p>Order ID: ${order._id}</p>
      <p>Order date: ${order.orderDate.toISOString()}</p>
      <h3>Items</h3>
      <ul>
        ${order.items.map(it => `<li>${it.name} — size ${it.size} — qty ${it.quantity} — ₹${it.price}</li>`).join('')}
      </ul>
      <p><strong>Total:</strong> ₹${order.totalPrice}</p>
    `;

    try {
      await sendEmail({ to: req.user.email, subject: 'Order Confirmation', html: orderHtml });
    } catch (emailErr) {
      console.error('Email sending failed', emailErr);
    }

    res.status(201).json({ orderId: order._id, totalPrice: order.totalPrice, orderDate: order.orderDate });
  } catch (err) { next(err); }
};

exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) { next(err); }
};
