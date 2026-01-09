const mongoose = require('mongoose');

const visitNoteSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  assessment: { type: String, required: true },
  nextSteps: { type: String, required: true },
  doctorName: { type: String, required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  labRequestId: { type: mongoose.Schema.Types.ObjectId, ref: 'LabRequest' },
  prescriptionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Prescription' }],
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('VisitNote', visitNoteSchema);

