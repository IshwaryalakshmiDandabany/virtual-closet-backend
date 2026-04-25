const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getOutfits,
  getOutfitById,
  createOutfit,
  updateOutfit,
  deleteOutfit,
} = require('../controllers/outfitController');

router.get('/', authMiddleware, getOutfits);
router.get('/:id', authMiddleware, getOutfitById);
router.post('/', authMiddleware, createOutfit);
router.put('/:id', authMiddleware, updateOutfit);
router.delete('/:id', authMiddleware, deleteOutfit);

module.exports = router;
