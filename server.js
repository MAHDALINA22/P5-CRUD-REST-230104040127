const express = require('express');
const app = express();
const port = 3000;

// Middleware agar bisa baca JSON
app.use(express.json());

// Data dummy (sementara simpan di memori)
let products = [
  { id: 1, name: "Laptop", price: 10000000, stok: 5 },
  { id: 2, name: "Mouse", price: 200000, stok: 10 }
];

// --- CREATE ---
app.post('/products', (req, res) => {
  const { name, price, stok } = req.body;
  if (!name || !price) {
    return res.status(400).json({
      status: "error",
      message: "Name dan price wajib diisi"
    });
  }
  const newProduct = {
    id: products.length + 1,
    name,
    price,
    stok: stok || 0
  };
  products.push(newProduct);
  res.status(201).json({
    status: "success",
    message: "Produk berhasil ditambahkan",
    data: newProduct
  });
});

// --- READ ALL ---
app.get('/products', (req, res) => {
  res.json({
    status: "success",
    message: "Daftar produk berhasil diambil",
    data: products
  });
});

// --- READ DETAIL ---
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan"
    });
  }
  res.json({
    status: "success",
    data: product
  });
});

// --- UPDATE ---
app.put('/products/:id', (req, res) => {
  const { name, price, stok } = req.body;
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan"
    });
  }
  product.name = name || product.name;
  product.price = price || product.price;
  product.stok = stok || product.stok;
  res.json({
    status: "success",
    message: "Produk berhasil diperbarui",
    data: product
  });
});

// --- DELETE ---
app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan"
    });
  }
  const deleted = products.splice(index, 1);
  res.json({
    status: "success",
    message: "Produk berhasil dihapus",
    data: deleted
  });
});

// --- JALANKAN SERVER ---
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
