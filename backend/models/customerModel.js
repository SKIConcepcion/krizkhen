const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  customer_name: {
    type: String,
    required: true,
    maxlength: 100
  },
  contact_no: {
    type: String,
    required: true,
    maxlength: 11
  },
  customer_id: {
    type: Number,
  }
}, { timestamps: true });


module.exports = mongoose.model('Customer', customerSchema);
