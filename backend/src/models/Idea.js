const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 90,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40,
    },
    owner: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    stage: {
      type: String,
      enum: ['Sketch', 'Build', 'Review', 'Launch'],
      default: 'Sketch',
    },
    impact: {
      type: Number,
      min: 1,
      max: 10,
      default: 5,
    },
    summary: {
      type: String,
      required: true,
      trim: true,
      maxlength: 260,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Idea', ideaSchema);
