import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4001;
app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Beras Ramos 5 kg", category: "Sembako", price: 72000, stock: 8 },
  { id: 2, name: "Minyak Goreng 1 L", category: "Sembako", price: 17500, stock: 12 },
  { id: 3, name: "Gula Pasir 1 kg", category: "Sembako", price: 16500, stock: 10 },
  { id: 4, name: "Mi Instan Goreng", category: "Makanan", price: 3500, stock: 24 },
  { id: 5, name: "Biskuit Cokelat", category: "Makanan", price: 9500, stock: 7 },
  { id: 6, name: "Susu UHT 1 L", category: "Minuman", price: 18500, stock: 6 },
  { id: 7, name: "Teh Melati 25 pcs", category: "Minuman", price: 12000, stock: 9 },
  { id: 8, name: "Sabun Mandi", category: "Kebutuhan", price: 6000, stock: 15 },
  { id: 9, name: "Pasta Gigi", category: "Kebutuhan", price: 13500, stock: 5 }
];

app.get("/products", (req, res) => {
  if (req.query.fail === "1") {
    return res.status(503).json({ message: "Katalog sedang tidak dapat diakses. Silakan coba lagi." });
  }
  res.json(products);
});

app.listen(PORT, () => console.log(`Soal 2 API berjalan di http://localhost:${PORT}`));
