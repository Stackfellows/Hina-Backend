import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './DB/connection';
import menuRoutes from './Routes/menuRoutes';
import adminRoutes from './Routes/adminRoutes';
import orderRoutes from './Routes/orderRoutes';
import userRoutes from './Routes/userRoutes';
import expenseRoutes from './Routes/expenseRoutes';
import feedbackRoutes from './Routes/feedbackRoutes';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Routes
app.use('/api/menu', menuRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/feedbacks', feedbackRoutes);

app.get('/', (req, res) => {
  res.send('API is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
