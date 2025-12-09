"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class StockProduk extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      StockProduk.belongsTo(models.Produk, {
        foreignKey: "produkId",
        as: "produk",
      });
    }
  }
  StockProduk.init(
    {
      produkId: DataTypes.INTEGER,
      jumlah: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "StockProduk",
    }
  );
  return StockProduk;
};
