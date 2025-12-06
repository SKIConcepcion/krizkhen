const express = require('express')
const router = express.Router()

const inventoryController = require('../controllers/inventoryController')

router.get('/get-all-inventory/', inventoryController.getAllInventory);
router.get('/get-inventory/:product_no', inventoryController.getInventoryItem);
router.post('/create-inventory/', inventoryController.createInventoryItem);
router.delete('/delete-inventory/', inventoryController.deleteInventoryItem);
router.patch('/update-inventory/', inventoryController.updateInventoryItem);

router.post('/add-stock/', inventoryController.addStock);
router.post('/remove-stock/', inventoryController.removeStock);
router.post('/remove-reserve-stock/', inventoryController.removeReserveStock);
router.post('/reserve-stock/', inventoryController.reserveStock);
router.post('/mark-expired/', inventoryController.markExpired);
router.post('/sold-qty/', inventoryController.soldQty);

module.exports = router