const Sequelize= require("sequelize");
const sequelize= require("../connectdb").sequelize;

module.exports={
    userModel: require("./userModel")(Sequelize, sequelize, Sequelize.DataTypes),
    categoryModel:require("./categoryModel")(Sequelize, sequelize, Sequelize.DataTypes),
    subCategoryModel:require("./subCategoryModel")(Sequelize, sequelize, Sequelize.DataTypes),
    productModel:require("./productModel")(Sequelize,sequelize,Sequelize.DataTypes),
    orderModel:require("./orderModel")(Sequelize, sequelize, Sequelize.DataTypes),

}

