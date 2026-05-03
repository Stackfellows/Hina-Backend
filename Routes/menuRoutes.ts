import express from 'express';
import Menu from '../Models/Menu.js';
import { upload } from '../Middelware/cloudinary.js';

const router = express.Router();

// @desc    Get all menu items
// @route   GET /api/menu
router.get('/', async (req, res) => {
  try {
    const menuItems = await Menu.find({});
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @desc    Add new dish
// @route   POST /api/menu
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, price, description, category, day } = req.body;
    const image = req.file ? req.file.path : '';

    if (!image) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const newDish = new Menu({
      name,
      price,
      description,
      category,
      day: day || '',
      image
    });

    const savedDish = await newDish.save();
    res.status(201).json(savedDish);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @desc    Get menu by day
// @route   GET /api/menu/:day
router.get('/:day', async (req, res) => {
  try {
    const day = req.params.day;
    const menuItems = await Menu.find({ 
      $or: [
        { day: day },
        { category: 'Any Day Special' }
      ]
    });
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @desc    Update a dish
// @route   PUT /api/menu/:id
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const { name, price, description, category, day } = req.body;
    const updateData: any = { name, price, description, category, day: day || '' };
    
    if (req.file) {
      updateData.image = req.file.path;
    }

    const updatedDish = await Menu.findByIdAndUpdate(req.params.id, updateData, { new: true });
    
    if (!updatedDish) {
      return res.status(404).json({ message: 'Dish not found' });
    }
    
    res.json(updatedDish);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @desc    Delete a dish
// @route   DELETE /api/menu/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedDish = await Menu.findByIdAndDelete(req.params.id);
    if (!deletedDish) {
      return res.status(404).json({ message: 'Dish not found' });
    }
    res.json({ message: 'Dish deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

export default router;
