const Transaction = require('../models/transactionModel');


const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({}).sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const getProductTransactions = async (req, res) => {
  const { product_no } = req.params;
  try {
    const transactions = await Transaction.find({ product_no }).sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const createTransaction = async (req, res) => {
  const { product_no, type, quantity } = req.body;

  if (!product_no || !type || !quantity) {
    return res.status(400).json({ error: 'product_no, type and quantity are required' });
  }

  try {
    const transaction = await Transaction.create({ product_no, type, quantity, user, note });
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteAllTransactions = async (req, res) => {
  try {
    const result = await Transaction.deleteMany({});

    res.status(200).json({
      message: 'All transactions deleted successfully',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


module.exports = {
  getAllTransactions,
  getProductTransactions,
  createTransaction,
  deleteAllTransactions
};
