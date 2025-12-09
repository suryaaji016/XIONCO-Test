"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    const products = await queryInterface.bulkInsert(
      "Produks",
      [
        {
          nama: "Laptop ASUS ROG",
          harga: 15000000,
          deskripsi: "Laptop gaming performa tinggi",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "Mouse Logitech G502",
          harga: 750000,
          deskripsi: "Mouse gaming dengan sensor presisi",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "Keyboard Mechanical RGB",
          harga: 1200000,
          deskripsi: "Keyboard mekanik dengan lampu RGB",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "Monitor LG 27 inch",
          harga: 3500000,
          deskripsi: "Monitor LED Full HD 27 inch",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "Webcam Logitech C920",
          harga: 1500000,
          deskripsi: "Webcam HD untuk streaming",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "Headset SteelSeries",
          harga: 2000000,
          deskripsi: "Headset gaming dengan mic noise cancelling",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "SSD Samsung 1TB",
          harga: 1800000,
          deskripsi: "SSD NVMe M.2 kecepatan tinggi",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "RAM Corsair 16GB",
          harga: 1000000,
          deskripsi: "RAM DDR4 16GB 3200MHz",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "Mousepad Extended",
          harga: 250000,
          deskripsi: "Mousepad gaming ukuran besar",
          createdAt: now,
          updatedAt: now,
        },
        {
          nama: "USB Hub 7 Port",
          harga: 300000,
          deskripsi: "USB Hub 3.0 dengan 7 port",
          createdAt: now,
          updatedAt: now,
        },
      ],
      { returning: true }
    );

    // Insert stock for each product
    await queryInterface.bulkInsert(
      "StockProduks",
      [
        { produkId: 1, jumlah: 15, createdAt: now, updatedAt: now },
        { produkId: 2, jumlah: 50, createdAt: now, updatedAt: now },
        { produkId: 3, jumlah: 30, createdAt: now, updatedAt: now },
        { produkId: 4, jumlah: 20, createdAt: now, updatedAt: now },
        { produkId: 5, jumlah: 25, createdAt: now, updatedAt: now },
        { produkId: 6, jumlah: 40, createdAt: now, updatedAt: now },
        { produkId: 7, jumlah: 35, createdAt: now, updatedAt: now },
        { produkId: 8, jumlah: 45, createdAt: now, updatedAt: now },
        { produkId: 9, jumlah: 60, createdAt: now, updatedAt: now },
        { produkId: 10, jumlah: 55, createdAt: now, updatedAt: now },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("StockProduks", null, {});
    await queryInterface.bulkDelete("Produks", null, {});
  },
};
