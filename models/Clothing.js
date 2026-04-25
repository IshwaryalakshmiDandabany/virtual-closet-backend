const mongoose = require('mongoose');

const clothingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Item name is required'],
    trim: true,
  },
  category: {
    type: String,
    enum: ['top', 'bottom', 'shoes', 'accessory'],
    required: [true, 'Category is required'],
  },
  imageUrl: {
    type: String,
    required: [true, 'Image URL is required'],
  },
  cloudinaryId: {
    type: String, // store for deletion later
  },
  color: {
    type: String,
    trim: true,
    default: '',
  },
  brand: {
    type: String,
    trim: true,
    default: '',
  },
  tags: {
    type: [String],
    default: [],
  },
  notes: {
    type: String,
    default: '',
  },
}, { timestamps: true });

module.exports = mongoose.model('Clothing', clothingSchema);
