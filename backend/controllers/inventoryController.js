const Inventory = require('../models/inventoryModel');
const Transaction = require('../models/transactionModel');
const mongoose = require('mongoose');


const getAllInventory = async (req, res) => {
  try {
    const inventory = await Inventory.find({}).sort({ createdAt: -1 });
    res.status(200).json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const getInventoryItem = async (req, res) => {
  const { product_no } = req.params;

  try {
    const item = await Inventory.findOne({ product_no });
    if (!item) return res.status(404).json({ error: 'Inventory item not found' });
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const createInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.create(req.body);
    res.status(200).json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


const updateInventoryItem = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such inventory item' });
  }

  try {
    const updatedItem = await Inventory.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ error: 'No such inventory item' });
    }
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


const deleteInventoryItem = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such inventory item' });
  }

  try {
    const deletedItem = await Inventory.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({ error: 'No such inventory item' });
    }
    res.status(200).json({ message: 'Inventory item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};






const addStock = async (req, res) => {
  const { product_no, quantity, user } = req.body;
  if (!product_no || !quantity) return res.status(400).json({ error: 'Product number and quantity required' });

  try {
    const item = await Inventory.findOne({ product_no });
    if (!item) return res.status(404).json({ error: 'Inventory item not found' });

    item.total_qty += quantity;
    await item.save();

    const transaction = await Transaction.create({
      product_no,
      type: 'stock_in',
      quantity,
      note: 'Stock added'
    });

    res.status(200).json({ message: 'Stock added and transaction logged', item, transaction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const soldQty = async (req, res) => {
  const { product_no, quantity } = req.body;
  if (!product_no || !quantity) return res.status(400).json({ error: 'Product number and quantity required' });

  try {
    const item = await Inventory.findOne({ product_no });
    if (!item) return res.status(404).json({ error: 'Inventory item not found' });

    item.sold_qty += quantity;
    await item.save();

    res.status(200).json({ message: 'Sold quantity logged', item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const removeStock = async (req, res) => {
  const { product_no, quantity } = req.body;
  if (!product_no || !quantity) return res.status(400).json({ error: 'Product number and quantity required' });

  try {
    const item = await Inventory.findOne({ product_no });
    if (!item) return res.status(404).json({ error: 'Inventory item not found' });

    if (quantity > item.total_qty - item.reserved_qty) {
      return res.status(400).json({ error: 'Cannot remove more than available stock' });
    }

    item.total_qty -= quantity;
    await item.save();

    const transaction = await Transaction.create({
      product_no,
      type: 'stock_out',
      quantity,
      note: 'Stock removed'
    });

    res.status(200).json({ message: 'Stock removed and transaction logged', item, transaction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const removeReserveStock = async (req, res) => {
  const { product_no, quantity } = req.body;
  if (!product_no || !quantity) return res.status(400).json({ error: 'Product number and quantity required' });

  try {
    const item = await Inventory.findOne({ product_no });
    if (!item) return res.status(404).json({ error: 'Inventory item not found' });

    item.reserved_qty -= quantity;
    await item.save();


    res.status(200).json({ message: 'Stock removed and transaction logged', item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



const reserveStock = async (req, res) => {
  const { product_no, quantity } = req.body;
  if (!product_no || !quantity) return res.status(400).json({ error: 'Product number and quantity required' });

  try {
    const item = await Inventory.findOne({ product_no });
    if (!item) return res.status(404).json({ error: 'Inventory item not found' });


    item.reserved_qty += quantity;
    await item.save();

    res.status(200).json({ message: 'Stock reserved', item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



const markExpired = async (req, res) => {
  const { product_no, quantity, user } = req.body;
  if (!product_no || !quantity) return res.status(400).json({ error: 'Product number and quantity required' });

  try {
    const item = await Inventory.findOne({ product_no });
    if (!item) return res.status(404).json({ error: 'Inventory item not found' });

    if (quantity > item.total_qty - item.reserved_qty) {
      return res.status(400).json({ error: 'Cannot mark more than available stock' });
    }

    item.total_qty -= quantity; 
    await item.save();

    const transaction = await Transaction.create({
      product_no,
      type: 'wastage',
      quantity,
      note: 'Marked expired/wasted'
    });

    res.status(200).json({ message: 'Marked expired/wasted and transaction logged', item, transaction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


module.exports = {
  getAllInventory,
  getInventoryItem,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
  addStock,
  removeStock,
  markExpired,
  soldQty,
  reserveStock,
  removeReserveStock
};