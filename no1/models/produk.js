"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Produk extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Produk.hasOne(models.StockProduk, {
        foreignKey: "produkId",
        as: "stock",
      });
      Produk.hasMany(models.Pembelian, {
        foreignKey: "produkId",
        as: "pembelian",
      });
    }
  }
  Produk.init(
    {
      nama: DataTypes.STRING,
      harga: DataTypes.DECIMAL,
      deskripsi: DataTypes.TEXT,
    },
    {
      sequelize,
      modelName: "Produk",
    }
  );
  return Produk;
};
