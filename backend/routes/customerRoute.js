const express = require('express')
const router = express.Router()

const customerController = require('../controllers/customerController')

router.get('/get-all-customers/', customerController.getAllCustomers);
router.get('/get-customer/:customer_id', customerController.getCustomer);
router.post('/create-customer/', customerController.createCustomer);
router.delete('/delete-all-customers/', customerController.deleteAllCustomers);


module.exports = router