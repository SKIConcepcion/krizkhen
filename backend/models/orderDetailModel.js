const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

const orderDetailSchema = new mongoose.Schema({
  order_detail_id: {
    type: Number
  },
  order_no: {
    type: String,
    required: true,
    maxlength: 10
  },
  product_no: {
    type: String,
    required: true,
    maxlength: 10
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  subtotal: {
    type: Number,
    required: true,
    min: 0
  }
}, { timestamps: true });

orderDetailSchema.plugin(AutoIncrement, { inc_field: 'order_detail_id' });

module.exports = mongoose.model('OrderDetail', orderDetailSchema);
