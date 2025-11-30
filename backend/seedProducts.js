// backend/seedProducts.js
require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');

const products = [
  { name: 'Classic T-Shirt', description: 'Soft cotton tee', price: 499, image:'https://via.placeholder.com/400', category:'Men', sizes:['S','M','L','XL'] },
  { name: 'Slim Jeans', description: 'Stretch denim', price: 1499, image:'https://via.placeholder.com/400', category:'Men', sizes:['M','L','XL'] },
  { name: 'Hoodie', description: 'Cozy hoodie', price: 999, image:'https://via.placeholder.com/400', category:'Men', sizes:['S','M','L','XL'] },
  { name: 'Formal Shirt', description: 'Cotton formal shirt', price: 799, image:'https://via.placeholder.com/400', category:'Men', sizes:['M','L','XL'] },
  { name: 'Summer Dress', description: 'Light summer dress', price: 1299, image:'https://via.placeholder.com/400', category:'Women', sizes:['S','M','L'] },
  { name: 'Maxi Dress', description: 'Evening maxi', price: 1999, image:'https://via.placeholder.com/400', category:'Women', sizes:['S','M','L'] },
  { name: 'Denim Jacket', description: 'Blue denim jacket', price: 2499, image:'https://via.placeholder.com/400', category:'Women', sizes:['S','M','L','XL'] },
  { name: 'Women Hoodie', description: 'Casual hoodie', price: 1099, image:'https://via.placeholder.com/400', category:'Women', sizes:['S','M','L'] },
  { name: 'Kids T-Shirt', description: 'Colorful tee', price: 299, image:'https://via.placeholder.com/400', category:'Kids', sizes:['S','M'] },
  { name: 'Kids Shorts', description: 'Comfortable shorts', price: 399, image:'https://via.placeholder.com/400', category:'Kids', sizes:['S','M'] },
  { name: 'Track Pants', description: 'Jogger style', price: 899, image:'https://via.placeholder.com/400', category:'Men', sizes:['M','L','XL'] },
  { name: 'Blazer', description: 'Formal blazer', price: 3499, image:'https://via.placeholder.com/400', category:'Men', sizes:['M','L','XL'] },
  { name: 'Skirt', description: 'A-line skirt', price: 799, image:'https://via.placeholder.com/400', category:'Women', sizes:['S','M','L'] },
  { name: 'Pullover', description: 'Warm pullover', price: 1199, image:'https://via.placeholder.com/400', category:'Women', sizes:['S','M','L'] },
  { name: 'Kids Jacket', description: 'Windproof jacket', price: 699, image:'https://via.placeholder.com/400', category:'Kids', sizes:['S','M'] },
  { name: 'Polo Shirt', description: 'Smart casual polo', price: 599, image:'https://via.placeholder.com/400', category:'Men', sizes:['S','M','L'] },
  { name: 'Cargo Pants', description: 'Utility pants', price: 1299, image:'https://via.placeholder.com/400', category:'Men', sizes:['M','L','XL'] },
  { name: 'Cardigan', description: 'Knit cardigan', price: 1399, image:'https://via.placeholder.com/400', category:'Women', sizes:['S','M','L'] },
  { name: 'Romper', description: 'Summer romper', price: 899, image:'https://via.placeholder.com/400', category:'Women', sizes:['S','M'] },
  { name: 'Kids Hoodie', description: 'Cute hoodie', price: 499, image:'https://via.placeholder.com/400', category:'Kids', sizes:['S','M'] }
];

const seed = async () => {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Seeded products');
  process.exit();
};

seed().catch(err => { console.error(err); process.exit(1); });
