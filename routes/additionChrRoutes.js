const express = require('express');

const router = express.Router();


const additionChrController = require('../Controller/additionChrCont');

router.get('/getAll', additionChrController.getAllAdditionChr);
router.post('/create', additionChrController.createAdditionChr);    
router.post('/update/:id', additionChrController.updateAdditionChr);
router.delete('/delete/:id', additionChrController.deleteAdditionChr);

module.exports = router;