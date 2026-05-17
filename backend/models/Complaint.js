const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  category:    { type: String, enum: ['Infrastructure', 'Electricity', 'Sanitation', 'Internet', 'Safety', 'Other'], required: true },
  status:      { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending' },
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  adminNote:   { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Complaint', ComplaintSchema);