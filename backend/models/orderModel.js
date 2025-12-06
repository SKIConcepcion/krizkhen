const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  order_no: {
    type: String,
    required: true,
    unique: true,
    maxlength: 10
  },
  order_date: {
    type: Date,
    required: true,
    default: Date.now
  },
  pickup_date: {
    type: Date,
    required: true
  },
  customer_id: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['Fixed', 'Custom'],
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Reserved', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  total_amount: {
    type: Number,
    required: true,
    min: 0
  },
  created_by: {
    type: String,
    required: true,
    maxlength: 50
  },
  preferences: {
    type: String,
    required: false,
    maxlength: 50
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);

