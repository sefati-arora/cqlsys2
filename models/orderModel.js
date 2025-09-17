module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define("orders", {
    ...require("./core")(Sequelize, DataTypes),
    productid: {
      type:Sequelize.UUID,
      allowNull: false,
      refernce: {
        model: "producttable",
        key: "id",
      },
    },
  });
};
