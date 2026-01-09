const express = require('express');
const router = express.Router();
const LabRequest = require('../models/LabRequest');
const Inventory = require('../models/Inventory');

// Get all lab requests
router.get('/', async (req, res) => {
  try {
    const { patientId, status } = req.query;
    let query = {};
    
    if (patientId) query.patientId = patientId;
    if (status) query.status = status;
    
    const requests = await LabRequest.find(query)
      .populate('patientId', 'firstName lastName')
      .populate('requestedBy', 'firstName lastName')
      .populate('completedBy', 'firstName lastName')
      .sort({ requestedAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get lab request by ID
router.get('/:id', async (req, res) => {
  try {
    const request = await LabRequest.findById(req.params.id)
      .populate('patientId')
      .populate('requestedBy', 'firstName lastName')
      .populate('completedBy', 'firstName lastName');
    
    if (!request) {
      return res.status(404).json({ error: 'Lab request not found' });
    }
    
    res.json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create lab request
router.post('/', async (req, res) => {
  try {
    const request = new LabRequest(req.body);
    await request.save();
    
    await request.populate('patientId', 'firstName lastName');
    res.status(201).json(request);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update lab request (for entering results)
router.put('/:id', async (req, res) => {
  try {
    const { results, equipmentUsed } = req.body;
    const request = await LabRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ error: 'Lab request not found' });
    }
    
    // Update results
    if (results) {
      request.results = results;
      request.status = 'completed';
      request.completedAt = new Date();
    }
    
    // Update equipment used and inventory
    if (equipmentUsed && Array.isArray(equipmentUsed)) {
      request.equipmentUsed = equipmentUsed;
      
      // Deduct from inventory
      for (const item of equipmentUsed) {
        if (item.equipmentId) {
          const equipment = await Inventory.findById(item.equipmentId);
          if (equipment) {
            equipment.stock = Math.max(0, equipment.stock - (item.quantity || 1));
            await equipment.save();
          }
        }
      }
    }
    
    await request.save();
    await request.populate('patientId', 'firstName lastName');
    
    res.json(request);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get pending lab requests
router.get('/pending/all', async (req, res) => {
  try {
    const requests = await LabRequest.find({ status: 'pending' })
      .populate('patientId', 'firstName lastName')
      .sort({ requestedAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

