const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  medication: { type: String, required: true },
  dosage: { type: String, required: true },
  frequency: { type: String, required: true },
  duration: { type: String, required: true },
  notes: { type: String },
  doctorName: { type: String, required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { 
    type: String, 
    enum: ['pending', 'filled', 'canceled'], 
    default: 'pending' 
  },
  createdAt: { type: Date, default: Date.now },
  filledAt: { type: Date },
  filledBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  pharmacyNotes: { type: String },
  
  // Medication inventory tracking
  medicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory' },
  quantityDispensed: { type: Number, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Prescription', prescriptionSchema);

