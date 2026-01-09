const express = require('express');
const router = express.Router();
const Prescription = require('../models/Prescription');
const Inventory = require('../models/Inventory');

// Get all prescriptions
router.get('/', async (req, res) => {
  try {
    const { patientId, status } = req.query;
    let query = {};
    
    if (patientId) query.patientId = patientId;
    if (status) query.status = status;
    
    const prescriptions = await Prescription.find(query)
      .populate('patientId', 'firstName lastName')
      .populate('doctorId', 'firstName lastName')
      .populate('filledBy', 'firstName lastName')
      .sort({ createdAt: -1 });
    
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get prescription by ID
router.get('/:id', async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('patientId')
      .populate('doctorId', 'firstName lastName')
      .populate('filledBy', 'firstName lastName');
    
    if (!prescription) {
      return res.status(404).json({ error: 'Prescription not found' });
    }
    
    res.json(prescription);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create prescription
router.post('/', async (req, res) => {
  try {
    const prescription = new Prescription(req.body);
    await prescription.save();
    
    await prescription.populate('patientId', 'firstName lastName');
    res.status(201).json(prescription);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update prescription (for filling)
router.put('/:id', async (req, res) => {
  try {
    const { pharmacyNotes, medicationId, quantityDispensed } = req.body;
    const prescription = await Prescription.findById(req.params.id);
    
    if (!prescription) {
      return res.status(404).json({ error: 'Prescription not found' });
    }
    
    // Update prescription status
    if (pharmacyNotes !== undefined) {
      prescription.pharmacyNotes = pharmacyNotes;
      prescription.status = 'filled';
      prescription.filledAt = new Date();
    }
    
    // Update medication inventory
    if (medicationId && quantityDispensed) {
      prescription.medicationId = medicationId;
      prescription.quantityDispensed = quantityDispensed;
      
      const medication = await Inventory.findById(medicationId);
      if (medication) {
        medication.stock = Math.max(0, medication.stock - quantityDispensed);
        await medication.save();
      }
    }
    
    await prescription.save();
    await prescription.populate('patientId', 'firstName lastName');
    
    res.json(prescription);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get pending prescriptions
router.get('/pending/all', async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ status: 'pending' })
      .populate('patientId', 'firstName lastName')
      .sort({ createdAt: -1 });
    
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

