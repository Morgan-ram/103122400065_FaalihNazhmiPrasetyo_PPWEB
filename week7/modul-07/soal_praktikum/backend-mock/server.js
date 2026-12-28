
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const routes = [
  { id: "A", name: "Jalur A - Kampus ke Terminal" },
  { id: "B", name: "Jalur B - Kampus ke Stasiun" },
  { id: "C", name: "Jalur C - Kampus ke Perpustakaan" },
];

const departures = {
  A: [
    { id: 1, time: "07:00", destination: "Terminal Purwokerto" },
    { id: 2, time: "09:00", destination: "Terminal Purwokerto" },
    { id: 3, time: "13:00", destination: "Terminal Purwokerto" },
  ],
  B: [
    { id: 4, time: "08:00", destination: "Stasiun Purwokerto" },
    { id: 5, time: "10:30", destination: "Stasiun Purwokerto" },
  ],
  C: [],
};

// Variabel untuk pengujian
let failNextDeparture = false;
let delayNextDeparture = false;

// Mengambil daftar jalur
app.get("/routes", (req, res) => {
  res.json(routes);
});

// Mengaktifkan simulasi HTTP 500
app.post("/test/fail-next", (req, res) => {
  failNextDeparture = true;
  res.json({ message: "Simulasi HTTP 500 diaktifkan" });
});

// Mengaktifkan simulasi respons tertunda
app.post("/test/delay-next", (req, res) => {
  delayNextDeparture = true;
  res.json({ message: "Simulasi penundaan diaktifkan" });
});

// Mengambil jadwal keberangkatan
app.get("/departures", (req, res) => {
  const { routeId } = req.query;

  if (!Object.prototype.hasOwnProperty.call(departures, routeId)) {
    return res.status(404).json({
      message: "Jalur tidak ditemukan",
    });
  }

  // Simulasi respons HTTP 500
  if (failNextDeparture) {
    failNextDeparture = false;

    return res.status(500).json({
      message: "Terjadi kesalahan pada server",
    });
  }

  // Simulasi respons tertunda selama 5 detik
  if (delayNextDeparture) {
    delayNextDeparture = false;

    return setTimeout(() => {
      res.json(departures[routeId]);
    }, 5000);
  }

  res.json(departures[routeId]);
});

app.listen(PORT, () => {
  console.log(`Mock server berjalan di http://localhost:${PORT}`);
});
