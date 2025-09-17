const express = require('express');
const adminController = require('../controller/adminController');
const router = express.Router();

router.post("/signUp",adminController.singup);

module.exports = router;