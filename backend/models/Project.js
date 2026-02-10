
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  sector: String,
  investedAmount: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Proposed', 'Active', 'Completed'],
    default: 'Proposed'
  }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
