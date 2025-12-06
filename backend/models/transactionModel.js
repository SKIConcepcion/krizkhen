const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  product_no: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['stock_in', 'stock_out', 'reserved', 'wastage'], 
    required: true 
  },
  quantity: { type: Number, required: true },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
