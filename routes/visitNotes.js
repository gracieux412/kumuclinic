const express = require('express');
const router = express.Router();
const VisitNote = require('../models/VisitNote');

// Get all visit notes
router.get('/', async (req, res) => {
  try {
    const { patientId } = req.query;
    let query = {};
    
    if (patientId) query.patientId = patientId;
    
    const notes = await VisitNote.find(query)
      .populate('patientId', 'firstName lastName')
      .populate('doctorId', 'firstName lastName')
      .populate('labRequestId')
      .populate('prescriptionIds')
      .sort({ createdAt: -1 });
    
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get visit note by ID
router.get('/:id', async (req, res) => {
  try {
    const note = await VisitNote.findById(req.params.id)
      .populate('patientId')
      .populate('doctorId', 'firstName lastName')
      .populate('labRequestId')
      .populate('prescriptionIds');
    
    if (!note) {
      return res.status(404).json({ error: 'Visit note not found' });
    }
    
    res.json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create visit note
router.post('/', async (req, res) => {
  try {
    const note = new VisitNote(req.body);
    await note.save();
    
    await note.populate('patientId', 'firstName lastName');
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update visit note
router.put('/:id', async (req, res) => {
  try {
    const note = await VisitNote.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!note) {
      return res.status(404).json({ error: 'Visit note not found' });
    }
    
    await note.populate('patientId', 'firstName lastName');
    res.json(note);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

