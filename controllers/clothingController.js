const Clothing = require('../models/Clothing');
const cloudinary = require('../config/cloudinary');

// GET /api/clothes
const getClothes = async (req, res) => {
  try {
    const filter = { userId: req.userId };
    if (req.query.category) filter.category = req.query.category;

    const clothes = await Clothing.find(filter).sort({ createdAt: -1 });
    res.json(clothes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/clothes/:id
const getClothingById = async (req, res) => {
  try {
    const item = await Clothing.findOne({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/clothes
const addClothing = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Image is required' });

    // Upload to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'virtual-closet' },
        (error, result) => (error ? reject(error) : resolve(result))
      );
      stream.end(req.file.buffer);
    });

    const { name, category, color, brand, notes, tags } = req.body;

    const clothing = await Clothing.create({
      userId: req.userId,
      name,
      category,
      imageUrl: result.secure_url,
      cloudinaryId: result.public_id,
      color: color || '',
      brand: brand || '',
      notes: notes || '',
      tags: tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
    });

    res.status(201).json(clothing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/clothes/:id
const updateClothing = async (req, res) => {
  try {
    const { name, category, color, brand, notes, tags } = req.body;

    const updated = await Clothing.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      {
        name,
        category,
        color,
        brand,
        notes,
        tags: tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
      },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: 'Item not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/clothes/:id
const deleteClothing = async (req, res) => {
  try {
    const item = await Clothing.findOne({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ message: 'Item not found' });

    // Delete image from Cloudinary
    if (item.cloudinaryId) {
      await cloudinary.uploader.destroy(item.cloudinaryId);
    }

    await item.deleteOne();
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getClothes, getClothingById, addClothing, updateClothing, deleteClothing };
