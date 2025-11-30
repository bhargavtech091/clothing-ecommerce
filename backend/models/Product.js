// backend/models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required:true },
  description: String,
  price: { type: Number, required:true },
  image: String,
  category: { type: String, enum: ['Men','Women','Kids'], required:true },
  sizes: [String]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
