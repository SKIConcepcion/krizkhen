const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  product_no: {
    type: String,
    required: true,
    ref: 'Product', 
    unique: true,
    maxlength: 10
  },
  description: {
    type: String,
    required: true,
    maxlength: 100
  },
  sold_qty: {
    type: Number,
    min: 0,
    default: 0
  },
  total_qty: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  reserved_qty: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  unit: {
    type: String,
    required: true,
    maxlength: 20
  },
  unit_cost: {
    type: Number,
    required: true,
    min: 0
  },
  expiry_date: {
    type: Date,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
