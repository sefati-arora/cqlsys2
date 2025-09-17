module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "sub-categories",
    {
      ...require("./core")(Sequelize, DataTypes),
      categoryid: {
        type: Sequelize.UUID,
        allowNull: false,
        refrence: {
          model: "category",
          key: "id",
        },
      },
      image: {
        type: DataTypes.STRING(225),
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(60),
        allowNull: false,
      },
    },
    {
      //timestamp:true,
      tableName: "sub-categories",
    }
  );
};
