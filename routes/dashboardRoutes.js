const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Clothing = require('../models/Clothing');
const Outfit = require('../models/Outfit');

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [totalClothes, totalOutfits, categoryCounts, recentClothes, recentOutfits] =
      await Promise.all([
        Clothing.countDocuments({ userId: req.userId }),
        Outfit.countDocuments({ userId: req.userId }),
        Clothing.aggregate([
          { $match: { userId: req.userId } },
          { $group: { _id: '$category', count: { $sum: 1 } } },
        ]),
        Clothing.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(4),
        Outfit.find({ userId: req.userId })
          .populate('items')
          .sort({ createdAt: -1 })
          .limit(3),
      ]);

    res.json({
      totalClothes,
      totalOutfits,
      categoryCounts,
      recentClothes,
      recentOutfits,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
