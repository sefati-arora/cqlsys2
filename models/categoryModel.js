module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "categories",
    {
      ...require("./core")(Sequelize, DataTypes),
      image: {
        type: DataTypes.STRING(225),
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(80),
        allowNull: false,
      },
    },
    {
      // timestamp:true,
      tableName: "categories",
    }
  );
};
