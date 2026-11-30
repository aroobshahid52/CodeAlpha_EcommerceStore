const mongoose = require('mongoose');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

async function runVerification() {
  console.log('[Verification] Starting Full Stack Backend & DB Verification...');

  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/codealpha_ecommerce');
  console.log('✓ Connected to MongoDB');

  // 1. Verify Users
  const usersCount = await User.countDocuments();
  const adminUser = await User.findOne({ role: 'admin' });
  const demoUser = await User.findOne({ email: 'john@example.com' }).select('+password');

  if (!adminUser || !demoUser) {
    throw new Error('Admin or Demo user missing from database');
  }
  console.log(`✓ Users verified: ${usersCount} users (Admin: ${adminUser.email}, Customer: ${demoUser.email})`);

  // Verify password matching
  const match = await demoUser.matchPassword('UserPassword123!');
  if (!match) {
    throw new Error('Password hashing verification failed');
  }
  console.log('✓ bcrypt password comparison verified successfully');

  // 2. Verify Products
  const products = await Product.find({});
  console.log(`✓ Products verified: ${products.length} products in MongoDB catalog`);

  const categories = await Product.distinct('category');
  console.log(`✓ Product categories: ${categories.join(', ')}`);

  // 3. Verify Orders
  const orders = await Order.find({});
  console.log(`✓ Orders verified: ${orders.length} orders in MongoDB`);

  // 4. Test Stock Management Simulation
  const testProduct = products[0];
  const initialStock = testProduct.stock;
  testProduct.stock -= 1;
  await testProduct.save();

  const reloaded = await Product.findById(testProduct._id);
  if (reloaded.stock !== initialStock - 1) {
    throw new Error('Stock decrement failed');
  }
  // Restore
  reloaded.stock = initialStock;
  await reloaded.save();
  console.log('✓ Real-time stock decrement and restoration verified');

  console.log('\n=========================================');
  console.log(' ALL FULL STACK VERIFICATION TESTS PASSED');
  console.log('=========================================\n');

  await mongoose.disconnect();
  process.exit(0);
}

runVerification().catch((err) => {
  console.error('[Verification Failed]', err);
  process.exit(1);
});
