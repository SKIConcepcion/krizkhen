const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

const bomSchema = new mongoose.Schema({
  bom_id: {
    type: Number,
    unique: true
  },
  product_no: {
    type: String,
    required: true,
    ref: 'Product' 
  },
  material_no: {
    type: String,
    required: true,
    ref: 'Inventory'
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  }
}, { timestamps: true });

bomSchema.plugin(AutoIncrement, { inc_field: 'bom_id' });

module.exports = mongoose.model('BOM', bomSchema);
