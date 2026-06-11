const express = require('express');

const router = express.Router();

const productController = require('../Controller/productCont');

router.get('/getAll', productController.getAllProductRound);
router.post('/create', productController.createProductRound);
module.exports = router;







