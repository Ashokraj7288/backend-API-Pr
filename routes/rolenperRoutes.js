const express = require('express');
const router = express.Router();
const rolenperCont = require('../Controller/rolenperCont');








router.post(`/insertrole`, rolenperCont.saveRoles);

router.post(`/net`, rolenperCont.saveNetworks);

module.exports = router;