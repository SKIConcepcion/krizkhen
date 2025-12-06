const express = require('express');
const router = express.Router();
const bomController = require('../controllers/bomController');

router.get('/get-all-bom/', bomController.getAllBOM);
router.get('/get-bom-by-product/:product_no', bomController.getBOMByProduct);
router.post('/create-bom/', bomController.createBOM);
router.patch('/update-bom/:id', bomController.updateBOM);
router.delete('/delete-bom/:id', bomController.deleteBOM);

module.exports = router;
