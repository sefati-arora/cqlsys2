const Models = require("../models/index");
const Joi = require("joi");
const helper = require("../helper/validation");
const commonhelper = require("../helper/commonHelper");
module.exports = {
  signup: async (req, res) => {
    try {
      const schema = Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        email: Joi.string().required(),
        password: Joi.string().required(),
        phonenumber: Joi.string().required(),
        profile: Joi.string().required(),
      });
      const payload = await helper.validationJoi(req.body, schema);
      const {password}=payload;
      const hashpassword= await commonhelper.bcryptData(password,10);

    //   const { firstName, lastName } = payload;
    //   console.log(firstName);
    //   console.log(lastName);
      const user = await Models .userModel.create({
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email,
        password: hashpassword,
        phonenumber: payload.phonenumber,
        profile: payload.profile,
      });
      return res.status(200).json({ message: "data entered" ,user});
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "server error" }, error);
    }
  },
};
