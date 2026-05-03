import express from 'express';
import Expense from '../Models/Expense.js';

const router = express.Router();

// @desc    Get all expenses
// @route   GET /api/expenses
router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.find({}).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @desc    Add new expense
// @route   POST /api/expenses
router.post('/', async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;
    const newExpense = new Expense({
      title,
      amount,
      category,
      date,
      description
    });
    const savedExpense = await newExpense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @desc    Delete an expense
// @route   DELETE /api/expenses/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(req.params.id);
    if (!deletedExpense) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

export default router;
