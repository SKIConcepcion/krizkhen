const express = require('express')
const router = express.Router()

const transactionController = require('../controllers/transactionController')

router.get('/get-all-transactions/', transactionController.getAllTransactions);
router.get('/get-transaction/:id', transactionController.getProductTransactions);
router.post('/create-transaction/', transactionController.createTransaction);
router.delete('/delete-all-transactions/', transactionController.deleteAllTransactions);

module.exports = router