const express = require("express");
const router = express.Router();
const { Produk, StockProduk, Pembelian } = require("../models");

router.get("/", async (req, res) => {
  try {
    const products = await Produk.findAll({
      include: [
        {
          model: StockProduk,
          as: "stock",
        },
      ],
      order: [["id", "ASC"]],
    });
    res.render("index", { products });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

router.get("/pembelian/new", async (req, res) => {
  try {
    const products = await Produk.findAll({
      include: [
        {
          model: StockProduk,
          as: "stock",
        },
      ],
      order: [["nama", "ASC"]],
    });
    res.render("pembelian-form", { products });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

router.post("/pembelian", async (req, res) => {
  try {
    const { produkId, jumlah } = req.body;

    const produk = await Produk.findByPk(produkId, {
      include: [
        {
          model: StockProduk,
          as: "stock",
        },
      ],
    });

    if (!produk) {
      return res.status(404).send("Produk tidak ditemukan");
    }

    if (!produk.stock || produk.stock.jumlah < parseInt(jumlah)) {
      return res.status(400).send("Stok tidak mencukupi");
    }

    const totalHarga = parseFloat(produk.harga) * parseInt(jumlah);

    await Pembelian.create({
      produkId: parseInt(produkId),
      jumlah: parseInt(jumlah),
      totalHarga,
      status: "aktif",
    });

    await produk.stock.update({
      jumlah: produk.stock.jumlah - parseInt(jumlah),
    });

    res.redirect("/pembelian/history");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

router.get("/pembelian/history", async (req, res) => {
  try {
    const pembelian = await Pembelian.findAll({
      include: [
        {
          model: Produk,
          as: "produk",
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    res.render("pembelian-history", { pembelian });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

router.post("/pembelian/:id/cancel", async (req, res) => {
  try {
    const pembelian = await Pembelian.findByPk(req.params.id, {
      include: [
        {
          model: Produk,
          as: "produk",
          include: [
            {
              model: StockProduk,
              as: "stock",
            },
          ],
        },
      ],
    });

    if (!pembelian) {
      return res.status(404).send("Pembelian tidak ditemukan");
    }

    if (pembelian.status === "dibatalkan") {
      return res.status(400).send("Pembelian sudah dibatalkan");
    }

    await pembelian.update({ status: "dibatalkan" });

    await pembelian.produk.stock.update({
      jumlah: pembelian.produk.stock.jumlah + pembelian.jumlah,
    });

    res.redirect("/pembelian/history");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
