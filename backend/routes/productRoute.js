const express = require('express')
const router = express.Router()

const productController = require('../controllers/productController')

router.get('/get-all-products/', productController.getAllProducts);
router.get('/get-product/:product_no', productController.getProduct);
router.post('/create-product/', productController.createProduct);
router.delete('/delete-product/:product_no', productController.deleteProduct);
router.patch('/update-product/:product_no', productController.updateProduct);

module.exports = router