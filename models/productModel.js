module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "producttable",
    {
      ...require("./core")(Sequelize, DataTypes),
      uploadImage: {
        type: DataTypes.STRING(225),
        allowNull: true,
      },
      productName: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      category: {
        type: Sequelize.UUID,
        allowNull: false,
        reference: { 
          model: "category",
          Key: "id",
        },
        subCategory: {
          type:Sequelize.UUID,
          allowNull: false,
          reference: {
            model: "subCategory",
            key: "id",
          },
        },
        price: {
          type: DataTypes.DOUBLE,
          allowNull: false,
        },
        qty: {
          type: DataTypes.STRING(40),
          allowNull: false,
        },
        description: {
          type: DataTypes.STRING(80),
          allowNull: false,
        },
      },
    },
    {
      tableName: "producttable",
    }
  );
};
