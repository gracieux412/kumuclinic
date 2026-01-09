const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  category: { 
    type: String, 
    enum: ['medication', 'lab-equipment', 'supplies'], 
    required: true 
  },
  stock: { type: Number, required: true, default: 0 },
  unit: { type: String, default: 'units' },
  status: { 
    type: String, 
    enum: ['in-stock', 'low-stock', 'out-of-stock'], 
    default: 'in-stock' 
  },
  reorderThreshold: { type: Number, default: 50 },
  supplier: { type: String },
  expirationDate: { type: Date },
  description: { type: String }
}, { timestamps: true });

// Update status based on stock
inventorySchema.pre('save', function(next) {
  if (this.stock === 0) {
    this.status = 'out-of-stock';
  } else if (this.stock < this.reorderThreshold) {
    this.status = 'low-stock';
  } else {
    this.status = 'in-stock';
  }
  next();
});

module.exports = mongoose.model('Inventory', inventorySchema);

