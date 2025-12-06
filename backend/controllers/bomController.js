const BOM = require('../models/bomModel');
const mongoose = require('mongoose');


const getAllBOM = async (req, res) => {
  try {
    const boms = await BOM.find({}).sort({ bom_id: 1 });
    res.status(200).json(boms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const getBOMByProduct = async (req, res) => {
  const { product_no } = req.params;
  try {
    const boms = await BOM.find({ product_no });
    if (!boms || boms.length === 0) {
      return res.status(404).json({ error: 'No BOM entries for this product' });
    }
    res.status(200).json(boms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const createBOM = async (req, res) => {
  try {
    const bom = await BOM.create(req.body);
    res.status(201).json(bom);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


const updateBOM = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such BOM entry' });
  }

  try {
    const updatedBOM = await BOM.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedBOM) {
      return res.status(404).json({ error: 'No such BOM entry' });
    }
    res.status(200).json(updatedBOM);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


const deleteBOM = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such BOM entry' });
  }

  try {
    const deletedBOM = await BOM.findByIdAndDelete(id);
    if (!deletedBOM) {
      return res.status(404).json({ error: 'No such BOM entry' });
    }
    res.status(200).json({ message: 'BOM entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


module.exports = {
  getAllBOM,
  getBOMByProduct,
  createBOM,
  updateBOM,
  deleteBOM
};
