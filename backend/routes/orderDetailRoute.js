const express = require('express')
const router = express.Router()

const orderDetailController = require('../controllers/orderDetailController')

router.get('/get-all-order-details/', orderDetailController.getAllOrderDetails);
router.get('/get-order-detail/:id', orderDetailController.getOrderDetail);
router.get('/get-order-detail-by-order-no/:order_no', orderDetailController.getOrderDetailByOrderNo);
router.post('/create-order-detail/', orderDetailController.createOrderDetail);
router.delete('/delete-order-detail/:id', orderDetailController.deleteOrderDetail);
router.delete('/delete-all-order-details/', orderDetailController.deleteAllOrderDetails);
router.patch('/update-order-detail/:id', orderDetailController.updateOrderDetail);

module.exports = router