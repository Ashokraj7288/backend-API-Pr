const express = require('express');
const router = express.Router();
const todolistCont = require('../Controller/todolistCont');


router.get('/todolist', todolistCont.getAllTasks);
router.post('/todolist/:id', todolistCont.getTaskById);
router.post('/todolist', todolistCont.addTask);
router.put('/todolist/:id', todolistCont.updatetask)
router.delete('/todolist/:id',todolistCont.deleteTask)

module.exports = router;




