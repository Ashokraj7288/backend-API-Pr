const express = require('express');

const router = express.Router();

const projectController = require('../Controller/projectWorkCont');


router.post('/create', projectController.createProjectWork);

router.get('/all', projectController.getAllProjectWork);

module.exports = router;