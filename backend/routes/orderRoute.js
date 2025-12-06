const express = require('express')
const router = express.Router()

const orderController = require('../controllers/orderController')

router.get('/get-all-orders/', orderController.getAllOrders);
router.get('/get-order/:id', orderController.getOrder);
router.delete('/delete-order/:id', orderController.deleteOrder);
router.delete('/delete-all-orders/', orderController.deleteAllOrders);
router.patch('/update-order/:id', orderController.updateOrder);

router.patch('/complete-order/:id', orderController.completeOrder);
router.patch('/cancel-order/:id', orderController.cancelOrder);

router.post('/create-fixed-order/', orderController.createFixedOrder);
router.post('/create-custom-order/', orderController.createCustomOrder);

module.exports = router