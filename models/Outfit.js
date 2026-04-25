const mongoose = require('mongoose');

const outfitSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Outfit name is required'],
    trim: true,
  },
  items: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Clothing',
  }],
  notes: {
    type: String,
    default: '',
  },
  occasion: {
    type: String,
    enum: ['casual', 'formal', 'sport', 'party', 'work', 'other'],
    default: 'casual',
  },
}, { timestamps: true });

module.exports = mongoose.model('Outfit', outfitSchema);
