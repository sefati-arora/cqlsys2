const express=require('express');
const apiController=require("../controller/apiController");
const router=express.Router()

router.post("/signup",apiController.signup)

module.exports = router;