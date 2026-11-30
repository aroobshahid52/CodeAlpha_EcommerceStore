const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/codealpha_ecommerce');
    console.log('[Seed] Connected to MongoDB');
  } catch (error) {
    console.error(`[Seed] DB Error: ${error.message}`);
    process.exit(1);
  }
};

const sampleProducts = [
  {
    name: 'Alpha Pro Wireless Noise-Cancelling Headphones',
    description: 'Engineered for exceptional acoustic clarity with active noise cancellation, 40-hour battery life, plush memory foam earcups, and dual beamforming microphones.',
    price: 199.99,
    category: 'Audio',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    brand: 'AlphaAcoustics',
    rating: 4.8,
    numReviews: 42,
    isFeatured: true,
  },
  {
    name: 'Precision Mechanical Gaming Keyboard',
    description: 'Custom hot-swappable linear switches, aircraft-grade aluminum top plate, customizable per-key RGB backlighting, and detachable braided USB-C cable.',
    price: 129.50,
    category: 'Peripherals',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
    brand: 'NexusTactile',
    rating: 4.9,
    numReviews: 76,
    isFeatured: true,
  },
  {
    name: 'Ultra-Fast Ergonomic Wireless Mouse',
    description: 'Precision 26K DPI optical sensor, ultra-low 1ms latency, sculpted ergonomic grip for long work or gaming sessions, and 90-hour rechargeable battery.',
    price: 69.99,
    category: 'Peripherals',
    stock: 32,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
    brand: 'NexusTactile',
    rating: 4.7,
    numReviews: 38,
    isFeatured: true,
  },
  {
    name: 'Titan Smartwatch Series 5 with AMOLED Display',
    description: 'Always-On crisp AMOLED screen, continuous heart rate and SpO2 monitoring, multi-sport GPS tracking, water resistant to 50m, and titanium bezel.',
    price: 249.00,
    category: 'Wearables',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    brand: 'TitanWear',
    rating: 4.6,
    numReviews: 54,
    isFeatured: true,
  },
  {
    name: 'Apex 4K Ultra-HD USB-C Studio Monitor 27"',
    description: 'IPS panel with 99% sRGB color accuracy, HDR400, 90W power delivery over USB-C, ultra-slim bezels, and height-adjustable stand.',
    price: 389.99,
    category: 'Displays',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80',
    brand: 'ApexVision',
    rating: 4.9,
    numReviews: 29,
    isFeatured: true,
  },
  {
    name: 'Studio Master High-Fidelity Bluetooth Speaker',
    description: 'Room-filling 360-degree high-definition sound with rich deep bass, 24-hour playtime, IPX7 waterproof rating, and premium woven fabric finish.',
    price: 89.95,
    category: 'Audio',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80',
    brand: 'AlphaAcoustics',
    rating: 4.5,
    numReviews: 19,
    isFeatured: false,
  },
  {
    name: 'Vortex Rapid 100W GaN Fast Charger',
    description: 'Compact 4-port fast wall charger with GaN technology, capable of charging laptops, tablets, and smartphones simultaneously with smart thermal management.',
    price: 49.99,
    category: 'Accessories',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80',
    brand: 'VortexPower',
    rating: 4.8,
    numReviews: 61,
    isFeatured: false,
  },
  {
    name: 'Pro Stream 4K Auto-Focus Webcam',
    description: 'Crystal-clear 4K video resolution at 30fps or 1080p at 60fps with HDR, AI-driven auto-framing, dual noise-cancelling mics, and privacy shutter.',
    price: 119.00,
    category: 'Accessories',
    stock: 14,
    image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=800&auto=format&fit=crop&q=80',
    brand: 'ApexVision',
    rating: 4.6,
    numReviews: 33,
    isFeatured: false,
  },
  {
    name: 'Minimalist Vegan Leather Laptop Sleeve 15"',
    description: 'Sleek shockproof interior lining, water-repellent eco-friendly vegan leather exterior, magnetic snap closure, and hidden accessory compartment.',
    price: 34.99,
    category: 'Accessories',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
    brand: 'UrbanCraft',
    rating: 4.7,
    numReviews: 24,
    isFeatured: false,
  },
  {
    name: 'Pulse Fitness Tracker with Heart Rate Monitor',
    description: 'Lightweight waterproof band with step counter, sleep tracking, 14-day standby battery, call alerts, and vibrant color display.',
    price: 45.00,
    category: 'Wearables',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&auto=format&fit=crop&q=80',
    brand: 'TitanWear',
    rating: 4.4,
    numReviews: 28,
    isFeatured: false,
  },
];

const seedData = async () => {
  await connectDB();

  try {
    // Clear existing data
    await Order.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});

    console.log('[Seed] Cleared existing products, orders, and users');

    // Create Admin User
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@codealpha.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminPassword123!';
    
    const adminUser = await User.create({
      name: 'Alpha Admin',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
      phone: '+92 300 1234567',
      address: {
        street: '123 Tech Avenue',
        city: 'Islamabad',
        postalCode: '44000',
        country: 'Pakistan',
      },
    });

    // Create Demo Normal User
    const demoUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'UserPassword123!',
      role: 'user',
      phone: '+92 301 9876543',
      address: {
        street: '45 Commerce Boulevard, Suite 300',
        city: 'Lahore',
        postalCode: '54000',
        country: 'Pakistan',
      },
    });

    console.log(`[Seed] Created Admin User: ${adminUser.email}`);
    console.log(`[Seed] Created Demo User: ${demoUser.email}`);

    // Insert sample products
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`[Seed] Inserted ${createdProducts.length} sample products`);

    // Create a sample demo order for the demo user
    const sampleOrder = await Order.create({
      user: demoUser._id,
      orderNumber: 'ORD-DEMO-1001',
      orderItems: [
        {
          product: createdProducts[0]._id,
          name: createdProducts[0].name,
          image: createdProducts[0].image,
          price: createdProducts[0].price,
          qty: 1,
        },
        {
          product: createdProducts[2]._id,
          name: createdProducts[2].name,
          image: createdProducts[2].image,
          price: createdProducts[2].price,
          qty: 1,
        },
      ],
      shippingAddress: {
        fullName: demoUser.name,
        email: demoUser.email,
        phone: demoUser.phone,
        address: demoUser.address.street,
        city: demoUser.address.city,
        postalCode: demoUser.address.postalCode,
        country: demoUser.address.country,
      },
      paymentMethod: 'Cash on Delivery',
      itemsPrice: createdProducts[0].price + createdProducts[2].price,
      shippingPrice: 15.00,
      taxPrice: 0.00,
      totalPrice: createdProducts[0].price + createdProducts[2].price + 15.00,
      orderStatus: 'Processing',
      isPaid: false,
    });

    console.log(`[Seed] Created Sample Order: ${sampleOrder.orderNumber}`);

    console.log('\n=========================================');
    console.log(' SEED COMPLETED SUCCESSFULLY');
    console.log(' Admin credentials:');
    console.log(`   Email:    ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log(' Demo user credentials:');
    console.log('   Email:    john@example.com');
    console.log('   Password: UserPassword123!');
    console.log('=========================================\n');

    process.exit(0);
  } catch (error) {
    console.error(`[Seed] Error during seeding: ${error.message}`);
    process.exit(1);
  }
};

seedData();
