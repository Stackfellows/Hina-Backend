import express from 'express';
import Feedback from '../Models/Feedback.js';

const router = express.Router();

// @desc    Get all feedbacks
// @route   GET /api/feedbacks
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find({}).sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @desc    Add new feedback
// @route   POST /api/feedbacks
router.post('/', async (req, res) => {
  try {
    const { name, rating, message } = req.body;
    const newFeedback = new Feedback({
      name,
      rating,
      message
    });
    const savedFeedback = await newFeedback.save();
    res.status(201).json(savedFeedback);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @desc    Delete a feedback
// @route   DELETE /api/feedbacks/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedFeedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!deletedFeedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }
    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

export default router;
