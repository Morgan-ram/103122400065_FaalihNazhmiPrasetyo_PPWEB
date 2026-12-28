
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

// Dua data tamu awal
let visits = [
  {
    id: 1,
    name: "Andi Pratama",
    email: "andi@gmail.com",
  },
  {
    id: 2,
    name: "Siti Amelia",
    email: "siti@gmail.com",
  },
];

let failNextVisit = false;
let nextVisitId = 3;

// GET daftar tamu
app.get("/visits", (req, res) => {
  res.json(visits);
});

// Simulasi HTTP 500
app.post("/test/fail-next-visit", (req, res) => {
  failNextVisit = true;

  res.json({
    message: "Simulasi kegagalan pengiriman diaktifkan",
  });
});

// POST tamu baru

app.post("/visits", (req, res) => {
  if (failNextVisit) {
    failNextVisit = false;

    return setTimeout(() => {
      res.status(500).json({
        message: "Gagal menyimpan data tamu",
      });
    }, 1500);
  }

  const { name, email } = req.body;

  setTimeout(() => {
    const newVisit = {
      id: nextVisitId++,
      name,
      email,
    };

    visits.push(newVisit);

    res.status(201).json(newVisit);
  }, 1500);
});

app.listen(PORT, () => {
  console.log(`Backend Soal 2 berjalan di http://localhost:${PORT}`);
});
