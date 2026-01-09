const mongoose = require('mongoose');

const labRequestSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  tests: [{ type: String, required: true }],
  notes: { type: String },
  status: { 
    type: String, 
    enum: ['pending', 'in-progress', 'completed', 'canceled'], 
    default: 'pending' 
  },
  requestedAt: { type: Date, default: Date.now },
  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  results: { type: mongoose.Schema.Types.Mixed },
  completedAt: { type: Date },
  completedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  // Lab equipment used
  equipmentUsed: [{
    equipmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory' },
    equipmentName: { type: String },
    quantity: { type: Number, default: 1 }
  }]
}, { timestamps: true });

module.exports = mongoose.model('LabRequest', labRequestSchema);

