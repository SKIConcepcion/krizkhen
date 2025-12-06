const Product = require('../models/productModel');
const mongoose = require('mongoose');


const getAllProducts = async (req, res) => {
  try {
    const { sortBy = 'createdAt', order = 'desc' } = req.query;
    const sortOrder = order === 'asc' ? 1 : -1;

    const products = await Product.find({}).sort({ [sortBy]: sortOrder });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const getProduct = async (req, res) => {
  const { product_no } = req.params;

  if (!product_no) {
    return res.status(400).json({ error: 'Product number is required' });
  }

  try {
    const product = await Product.findOne({ product_no });
    if (!product) {
      return res.status(404).json({ error: 'No such product' });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const createProduct = async (req, res) => {
  try {
    const { product_no, product_name, type, price, status } = req.body;

    if (!product_no || !product_name || !type) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const product = await Product.create({ product_no, product_name, type, price, status });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};



const deleteProduct = async (req, res) => {
  const { product_no } = req.params;

  if (!product_no) {
    return res.status(400).json({ error: 'Product number is required' });
  }

  try {
    const deletedProduct = await Product.findOneAndDelete({ product_no });

    if (!deletedProduct) {
      return res.status(404).json({ error: 'No such product' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



const updateProduct = async (req, res) => {
  const { product_no } = req.params;

  if (!product_no) {
    return res.status(400).json({ error: 'Product number is required' });
  }

  try {
    const updatedProduct = await Product.findOneAndUpdate(
      { product_no },
      { ...req.body },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: 'No such product' });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


module.exports = {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
