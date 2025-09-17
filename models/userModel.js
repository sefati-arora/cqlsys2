module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "users",
    {
      ...require("./core")(Sequelize, DataTypes),
      firstName: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      lastName:{
        type:DataTypes.STRING(30),
        allowNull:false,
      },
      email:{
        type:DataTypes.STRING(40),
        allowNull:false,
      },
      password: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      phonenumber:{
        type:DataTypes.STRING(100),
        allowNull:false,
      },
      profile:{
            type:DataTypes.STRING(255),
            defaultValue:null,
      },
      role: {
        type: DataTypes.ENUM("0","1"),
        allowNull: false,
        defaultValue: "1",
        comment: "0 for restraunt 1 for store",
      },
      isProfileCompleted: {
        type: DataTypes.ENUM("0","1"),
        allowNull: true,
        defaultValue: "1",
        comment: "0 for completed 1 for not completed",
      },
    },
    {
      // timestamp:true,
      tableName: "users",
    }
  );
};
