const Outfit = require('../models/Outfit');

// GET /api/outfits
const getOutfits = async (req, res) => {
  try {
    const outfits = await Outfit.find({ userId: req.userId })
      .populate('items')
      .sort({ createdAt: -1 });
    res.json(outfits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/outfits/:id
const getOutfitById = async (req, res) => {
  try {
    const outfit = await Outfit.findOne({ _id: req.params.id, userId: req.userId })
      .populate('items');
    if (!outfit) return res.status(404).json({ message: 'Outfit not found' });
    res.json(outfit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/outfits
const createOutfit = async (req, res) => {
  try {
    const { name, items, notes, occasion } = req.body;

    if (!name || !items || items.length === 0)
      return res.status(400).json({ message: 'Name and at least one item are required' });

    const outfit = await Outfit.create({
      userId: req.userId,
      name,
      items,
      notes: notes || '',
      occasion: occasion || 'casual',
    });

    const populated = await outfit.populate('items');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/outfits/:id
const updateOutfit = async (req, res) => {
  try {
    const { name, items, notes, occasion } = req.body;

    const updated = await Outfit.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { name, items, notes, occasion },
      { new: true }
    ).populate('items');

    if (!updated) return res.status(404).json({ message: 'Outfit not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/outfits/:id
const deleteOutfit = async (req, res) => {
  try {
    const outfit = await Outfit.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!outfit) return res.status(404).json({ message: 'Outfit not found' });
    res.json({ message: 'Outfit deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getOutfits, getOutfitById, createOutfit, updateOutfit, deleteOutfit };
