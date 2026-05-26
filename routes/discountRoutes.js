const express = require('express');

const router = express.Router();

const discountChr = require('../Controller/discountChr')


// router.get('/getAll', additionChrController.getAllAdditionChr);

router.get('/getAll', discountChr.getAllDiscount);
router.post('/create', discountChr.createDiscount);
router.post('/update/:id', discountChr.updateDiscount);
router.delete('/delete/:id', discountChr.deleteDiscount);


module.exports = router;

