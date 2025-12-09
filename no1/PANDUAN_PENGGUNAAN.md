# 📖 PANDUAN PENGGUNAAN SISTEM ADMIN TOKO

## 🎯 Deskripsi Aplikasi

Sistem Admin Toko adalah aplikasi web berbasis Node.js untuk mengelola pembelian produk di toko. Aplikasi ini memungkinkan admin untuk:

- Melihat daftar produk dan stok
- Membuat pembelian baru
- Melihat riwayat pembelian
- Membatalkan pembelian dan mengembalikan stok

---

## 📋 Daftar File & Fungsinya

### **File Utama**

| File                    | Lokasi | Fungsi                                           |
| ----------------------- | ------ | ------------------------------------------------ |
| `server.js`             | Root   | Entry point aplikasi, konfigurasi Express server |
| `package.json`          | Root   | Dependencies dan scripts npm                     |
| `README.md`             | Root   | Dokumentasi teknis proyek                        |
| `PANDUAN_PENGGUNAAN.md` | Root   | Panduan lengkap penggunaan aplikasi (file ini)   |
| `CHANGELOG.md`          | Root   | Catatan perubahan UI ke Bootstrap & SweetAlert2  |

### **Folder Config**

| File                 | Fungsi                                                                  |
| -------------------- | ----------------------------------------------------------------------- |
| `config/config.json` | Konfigurasi database PostgreSQL untuk development, test, dan production |

### **Folder Models**

| File                    | Fungsi                                             |
| ----------------------- | -------------------------------------------------- |
| `models/index.js`       | Inisialisasi Sequelize dan load semua models       |
| `models/produk.js`      | Model untuk tabel Produks (data produk)            |
| `models/stockproduk.js` | Model untuk tabel StockProduks (stok produk)       |
| `models/pembelian.js`   | Model untuk tabel Pembelians (transaksi pembelian) |

### **Folder Migrations**

| File                                       | Fungsi                                        |
| ------------------------------------------ | --------------------------------------------- |
| `migrations/XXXXXX-create-produk.js`       | Membuat tabel Produks                         |
| `migrations/XXXXXX-create-stock-produk.js` | Membuat tabel StockProduks dengan foreign key |
| `migrations/XXXXXX-create-pembelian.js`    | Membuat tabel Pembelians dengan foreign key   |

### **Folder Seeders**

| File                              | Fungsi                                             |
| --------------------------------- | -------------------------------------------------- |
| `seeders/XXXXXX-demo-products.js` | Mengisi database dengan 10 produk awal dan stoknya |

### **Folder Routes**

| File              | Fungsi                                                 |
| ----------------- | ------------------------------------------------------ |
| `routes/admin.js` | Semua routing dan controller logic untuk halaman admin |

### **Folder Views (EJS Templates)**

| File                          | Fungsi                                                   |
| ----------------------------- | -------------------------------------------------------- |
| `views/index.ejs`             | Halaman dashboard - menampilkan semua produk dengan stok |
| `views/pembelian-form.ejs`    | Form untuk membuat pembelian baru                        |
| `views/pembelian-history.ejs` | Halaman riwayat pembelian dengan opsi pembatalan         |

---

## 🚀 Cara Install & Menjalankan

### **1. Persiapan Awal**

Pastikan sudah terinstall:

- Node.js (versi 14 atau lebih baru)
- PostgreSQL (database server)
- npm (biasanya sudah include dengan Node.js)

### **2. Install Dependencies**

```bash
npm install
```

Dependencies yang akan terinstall:

- `express` - Web framework
- `ejs` - Template engine
- `sequelize` - ORM untuk database
- `pg` - PostgreSQL driver
- `nodemon` - Auto-reload untuk development (devDependencies)
- `sequelize-cli` - CLI tools untuk Sequelize (devDependencies)

### **3. Setup Database**

#### a. Edit Konfigurasi Database

Buka file `config/config.json` dan sesuaikan dengan kredensial PostgreSQL Anda:

```json
{
  "development": {
    "username": "postgres",
    "password": "postgres",
    "database": "toko_db",
    "host": "127.0.0.1",
    "dialect": "postgres"
  }
}
```

#### b. Buat Database

```bash
npx sequelize-cli db:create
```

Perintah ini akan membuat database `toko_db` di PostgreSQL.

#### c. Jalankan Migrations

```bash
npx sequelize-cli db:migrate
```

Perintah ini akan membuat 3 tabel:

- `Produks` - menyimpan data produk
- `StockProduks` - menyimpan stok untuk setiap produk
- `Pembelians` - menyimpan transaksi pembelian

#### d. Seed Data Awal (10 Produk)

```bash
npx sequelize-cli db:seed:all
```

Perintah ini akan mengisi database dengan 10 produk komputer/aksesoris beserta stoknya.

### **4. Jalankan Aplikasi**

#### Mode Production:

```bash
npm start
```

#### Mode Development (auto-reload):

```bash
npm run dev
```

Server akan berjalan di: **http://localhost:3000**

---

## 💻 Cara Menggunakan Aplikasi

### **1. Halaman Dashboard (/)**

**URL:** `http://localhost:3000`

**Fitur:**

- Melihat semua produk yang tersedia
- Melihat harga masing-masing produk
- Melihat stok real-time dengan indikator warna:
  - 🟢 **Hijau** = Stok banyak (≥20 unit)
  - 🟡 **Kuning** = Stok sedikit (<20 unit)
  - 🔴 **Merah** = Stok habis (0 unit)

### **Reset Database ke Kondisi Awal**

```bash
# Hapus semua data
npx sequelize-cli db:seed:undo:all

# Rollback semua migration
npx sequelize-cli db:migrate:undo:all

# Jalankan ulang migration
npx sequelize-cli db:migrate

# Seed ulang data
npx sequelize-cli db:seed:all
```
