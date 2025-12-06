const Order = require('../models/orderModel');
const OrderDetail = require('../models/orderDetailModel');
const BOM = require('../models/bomModel');
const Inventory = require('../models/inventoryModel');
const mongoose = require('mongoose');


const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const getOrder = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ error: 'Invalid order ID' });

  const order = await Order.findById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.status(200).json(order);
};


const deleteOrder = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ error: 'Invalid order ID' });

  const order = await Order.findByIdAndDelete(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.status(200).json(order);
};


const updateOrder = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ error: 'Invalid order ID' });

  const order = await Order.findByIdAndUpdate(id, req.body, { new: true });
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.status(200).json(order);
};


const createFixedOrder = async (req, res) => {
  try {
    const { order_no, status, customer_id,  pickup_date, created_by, total_amount } = req.body;

    const newOrder = await Order.create({
      order_no,
      order_date: new Date(),
      pickup_date,
      customer_id,
      type: "Fixed",
      status: status,
      total_amount: total_amount, 
      created_by,
    });

    res.status(201).json({ message: "Fixed order created successfully", newOrder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



const createCustomOrder = async (req, res) => {
  try {
    const { order_no, status, customer_id,  pickup_date, created_by, total_amount, preferences } = req.body;

    const newOrder = await Order.create({
      order_no,
      order_date: new Date(),
      pickup_date,
      customer_id,
      type: "Custom",
      status: status,
      total_amount: total_amount, 
      created_by,
      preferences
    });

    res.status(201).json({ message: "Custom order created successfully", newOrder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



const deleteAllOrders = async (req, res) => {
  try {
    const result = await Order.deleteMany({});

    res.status(200).json({
      message: 'All orders and order details deleted successfully',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};












const completeOrder = async (req, res) => {
  const { id } = req.params;

  try {
    const order = await Order.findByIdAndUpdate(id, { status: 'Completed' }, { new: true });

    console.log(order);

    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.status(200).json({ message: 'Order marked as completed', order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const cancelOrder = async (req, res) => {
  const { id } = req.params;

  try {
    const order = await Order.findByIdAndUpdate(id, { status: 'Cancelled' }, { new: true });

    console.log(order);


    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.status(200).json({ message: 'Order cancelled', order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};













module.exports = {
  getAllOrders,
  getOrder,
  deleteOrder,
  updateOrder,
  createFixedOrder,
  createCustomOrder,
  deleteAllOrders,
  completeOrder,
  cancelOrder
};
