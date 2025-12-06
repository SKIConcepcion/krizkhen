const OrderDetail = require('../models/orderDetailModel')
const mongoose = require('mongoose')


const getAllOrderDetails = async (req, res) => {
    const orderDetails = await OrderDetail.find({}).sort({ createdAt: -1 })
    res.status(200).json(orderDetails)
}


const getOrderDetail = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such order detail' })
    }

    const orderDetail = await OrderDetail.findById(id)

    if (!orderDetail) {
        return res.status(404).json({ error: 'No such order detail' })
    }

    res.status(200).json(orderDetail)
}


const getOrderDetailByOrderNo = async (req, res) => {
  const { order_no } = req.params;
  console.log(order_no)
  try {

    const order_details = await OrderDetail.find({ order_no: order_no });

    if (!order_details || order_details.length === 0) { return res.status(200).json([]); }

    res.status(200).json(order_details);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




const createOrderDetail = async (req, res) => {
    const { order_no, product_no, quantity, subtotal } = req.body

    try {
        const orderDetail = await OrderDetail.create({ order_no, product_no, quantity, subtotal })
        res.status(200).json(orderDetail)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


const deleteOrderDetail = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such order detail' })
    }

    const orderDetail = await OrderDetail.findOneAndDelete({ _id: id })

    if (!orderDetail) {
        return res.status(404).json({ error: 'No such order detail' })
    }

    res.status(200).json(orderDetail)
}


const updateOrderDetail = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such order detail' })
    }

    const orderDetail = await OrderDetail.findOneAndUpdate({ _id: id }, { ...req.body })

    if (!orderDetail) {
        return res.status(404).json({ error: 'No such order detail' })
    }

    res.status(200).json(orderDetail)
}



const deleteAllOrderDetails = async (req, res) => {
  try {
    const result = await OrderDetail.deleteMany({});

    res.status(200).json({
      message: 'All order details deleted successfully',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


module.exports = {
    getAllOrderDetails,
    getOrderDetail,
    createOrderDetail,
    deleteOrderDetail,
    updateOrderDetail,
    getOrderDetailByOrderNo,
    deleteAllOrderDetails
}
