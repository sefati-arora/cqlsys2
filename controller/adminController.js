const Models = require('../models/index');
const Joi = require('joi');
const helper = require("../helper/validation");
const commonhelper=require("../helper/commonHelper");
module.exports = {
singup: async (req,res)=>
{
    try{
    //    console.log(req.body)
    //    return;

    const schema=Joi.object({
        firstName:Joi.string().required(),
        lastName:Joi.string().required(),
        email:Joi.string().required(),
        password:Joi.string().required(),
        phonenumber:Joi.string().required(),
        profile:Joi.string().required(),
    });
 
    const payload = await helper.validationJoi(req.body,schema);
    // const {firstname,lastname} = payload;
    // console.log(firstname);
    // console.log(lastname);

    // console.log(payload.firstname);
    // return;
    const {password} = payload;
    const hashpassword= await commonhelper.bcryptData(password,10)
    const user = await Models.userModel.create({firstName:payload.firstName,
        lastName:payload.lastName,email:payload.email,
        password:hashpassword,
        phonenumber:payload.phonenumber,
        profile:payload.profile
        });

    return res.status(200).json({message:"data entered"},user);
   
    }
    catch(error){
       console.log(error);
        return res.status(500).json({message:"server error"},error);
    }
    
},
login: async(res,req)=>
{
    const schema=Joi.object({
        email:Joi.string().email().required(),
        password:Joi.string().password().required()
    });
},
}
