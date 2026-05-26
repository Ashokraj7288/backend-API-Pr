const express = require('express');
const router = express.Router();
const upload = require('./Middle/upload.js');
const userController = require('../Controller/userController.js');



router.get('/users', userController.getUsers);
router.get('/:id', userController.getUser);
router.post('/users', upload.single('img'), userController.addUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
