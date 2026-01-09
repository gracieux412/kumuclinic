const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');

// Get all patients with filtering
router.get('/', async (req, res) => {
  try {
    const { 
      patientType, 
      date, 
      name, 
      address, 
      status,
      startDate,
      endDate 
    } = req.query;
    
    let query = {};
    
    // Filter by patient type
    if (patientType) {
      query.patientType = patientType;
    }
    
    // Filter by status
    if (status) {
      query.status = status;
    }
    
    // Filter by date (daily arrivals)
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.registeredAt = { $gte: startOfDay, $lte: endOfDay };
    }
    
    // Filter by date range
    if (startDate && endDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      query.registeredAt = { $gte: start, $lte: end };
    }
    
    // Filter by name
    if (name) {
      query.$or = [
        { firstName: { $regex: name, $options: 'i' } },
        { lastName: { $regex: name, $options: 'i' } }
      ];
    }
    
    // Filter by address
    if (address) {
      query.address = { $regex: address, $options: 'i' };
    }
    
    const patients = await Patient.find(query)
      .sort({ registeredAt: -1 })
      .populate('registeredBy', 'firstName lastName');
    
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get patient by ID
router.get('/:id', async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)
      .populate('registeredBy', 'firstName lastName');
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new patient
router.post('/', async (req, res) => {
  try {
    const patientData = req.body;
    
    // Validate patient type and ID
    if (patientData.patientType === 'student' && !patientData.registrationNumber) {
      return res.status(400).json({ error: 'Registration number required for students' });
    }
    if (patientData.patientType === 'staff' && !patientData.staffId) {
      return res.status(400).json({ error: 'Staff ID required for staff' });
    }
    if (patientData.patientType === 'outsider' && !patientData.nationalId) {
      return res.status(400).json({ error: 'National ID required for outsiders' });
    }
    
    const patient = new Patient(patientData);
    await patient.save();
    
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update patient
router.put('/:id', async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json(patient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete patient
router.delete('/:id', async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get daily arrivals
router.get('/stats/daily-arrivals', async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date) : new Date();
    
    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);
    
    const patients = await Patient.find({
      registeredAt: { $gte: startOfDay, $lte: endOfDay }
    }).sort({ registeredAt: -1 });
    
    res.json({
      date: targetDate.toISOString().split('T')[0],
      count: patients.length,
      patients
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

