const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  product_no: {
    type: String,
    required: true,
    unique: true,
    maxlength: 10
  },
  product_name: {
    type: String,
    required: true,
    maxlength: 100
  },
  type: {
    type: String,
    enum: ['Fixed', 'Custom'],
    required: true
  },
  price: {
    type: Number,
    required: function() { return this.type === 'Fixed'; },
    min: 0
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
