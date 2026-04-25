const express = require('express');
const router = express.Router();
const multer = require('multer');
const authMiddleware = require('../middleware/authMiddleware');
const {
  getClothes,
  getClothingById,
  addClothing,
  updateClothing,
  deleteClothing,
} = require('../controllers/clothingController');

// Store file in memory buffer for Cloudinary upload
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

router.get('/', authMiddleware, getClothes);
router.get('/:id', authMiddleware, getClothingById);
router.post('/', authMiddleware, upload.single('image'), addClothing);
router.put('/:id', authMiddleware, updateClothing);
router.delete('/:id', authMiddleware, deleteClothing);

module.exports = router;
