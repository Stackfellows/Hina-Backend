import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Menu from './Models/Menu.js';
import Order from './Models/Order.js';
import User from './Models/User.js';

dotenv.config();

const menuData = [
  {
    name: 'Chicken Kaleji',
    price: 350,
    description: 'Fresh chicken liver cooked with traditional spices and herbs.',
    category: 'Daily Special',
    day: 'Monday',
    image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Chicken Badami Qorma',
    price: 400,
    description: 'Rich and creamy chicken curry prepared with almonds and aromatic spices.',
    category: 'Daily Special',
    day: 'Tuesday',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Chicken Achar Gosht',
    price: 400,
    description: 'Tangy and spicy chicken cooked with pickle spices for a unique desi kick.',
    category: 'Daily Special',
    day: 'Wednesday',
    image: 'https://images.unsplash.com/photo-1589187151003-0dd4a6ad1aa7?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Chicken Tikka Boti Masala',
    price: 400,
    description: 'Tender chicken pieces marinated in tikka spices and cooked in a thick gravy.',
    category: 'Daily Special',
    day: 'Thursday',
    image: 'https://images.unsplash.com/photo-1599481238640-4c1288750d7a?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Brain Masala (Maghaz)',
    price: 500,
    description: 'A traditional delicacy prepared with fresh brain and special house spices.',
    category: 'Daily Special',
    day: 'Friday',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Chicken Boneless White Karahi',
    price: 400,
    description: 'Succulent boneless chicken cooked in a creamy white gravy with green chilies.',
    category: 'Daily Special',
    day: 'Saturday',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b547b4e5d?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Chicken Boneless Shinwari Karahi',
    price: 400,
    description: 'Authentic Shinwari style boneless chicken cooked with tomatoes and black pepper.',
    category: 'Daily Special',
    day: 'Sunday',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Beef Chapli Kabab',
    price: 150,
    description: 'Spicy minced beef patty, a specialty from Peshawar, fried to perfection.',
    category: 'Any Day Special',
    image: 'https://images.unsplash.com/photo-1533777324545-e0162727fc90?auto=format&fit=crop&q=80&w=800'
  }
];

const orderData = [
  {
    customerName: 'Ali Ahmed',
    phone: '03372510115',
    address: 'DHA Phase 6, Karachi',
    area: 'DHA Phase 6',
    items: [{ name: 'Chicken Kaleji', quantity: 2, price: 350 }],
    totalPrice: 700,
    status: 'Preparing'
  },
  {
    customerName: 'Fatima Malik',
    phone: '03001234567',
    address: 'Clifton Block 4',
    area: 'Clifton',
    items: [{ name: 'Brain Masala (Maghaz)', quantity: 1, price: 500 }],
    totalPrice: 500,
    status: 'Delivered'
  }
];

const userData = [
  { name: 'Ali Ahmed', phone: '03372510115', totalOrders: 5, totalSpent: 3500 },
  { name: 'Fatima Malik', phone: '03001234567', totalOrders: 2, totalSpent: 1200 },
  { name: 'Uzair Aamir', phone: '03178865065', totalOrders: 1, totalSpent: 400 }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || '');
    console.log('Connected to MongoDB for seeding...');

    await Menu.deleteMany({});
    await Order.deleteMany({});
    await User.deleteMany({});
    console.log('Existing data cleared.');

    await Menu.insertMany(menuData);
    await Order.insertMany(orderData);
    await User.insertMany(userData);
    console.log('All data seeded successfully!');

    process.exit();
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`);
    process.exit(1);
  }
};

seedData();
