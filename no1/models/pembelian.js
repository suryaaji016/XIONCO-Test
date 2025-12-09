"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Pembelian extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Pembelian.belongsTo(models.Produk, {
        foreignKey: "produkId",
        as: "produk",
      });
    }
  }
  Pembelian.init(
    {
      produkId: DataTypes.INTEGER,
      jumlah: DataTypes.INTEGER,
      totalHarga: DataTypes.DECIMAL,
      status: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Pembelian",
    }
  );
  return Pembelian;
};
