const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  address: { type: String, required: true },
  
  // Patient type and ID
  patientType: { 
    type: String, 
    enum: ['student', 'staff', 'outsider'], 
    required: true 
  },
  registrationNumber: { type: String }, // For students
  staffId: { type: String }, // For staff
  nationalId: { type: String }, // For outsiders
  
  // Biodata
  weight: { type: Number },
  height: { type: Number },
  bloodType: { type: String },
  
  // Next of Kin
  nextOfKinName: { type: String, required: true },
  nextOfKinRelationship: { type: String, required: true },
  nextOfKinContact: { type: String, required: true },
  nextOfKinAddress: { type: String },
  
  // Status
  status: { 
    type: String, 
    enum: ['waiting', 'in-consultation', 'discharged', 'admitted'], 
    default: 'waiting' 
  },
  
  registeredAt: { type: Date, default: Date.now },
  registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

// Index for filtering
patientSchema.index({ registeredAt: 1 });
patientSchema.index({ patientType: 1 });
patientSchema.index({ firstName: 1, lastName: 1 });

module.exports = mongoose.model('Patient', patientSchema);

