import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors());
app.use(express.json());

const shifts = [
  { id: 1, activity: "Registrasi peserta", area: "Gerbang Utama", time: "08:00–10:00", slots: 4 },
  { id: 2, activity: "Penataan panggung", area: "Panggung Utama", time: "08:00–10:00", slots: 0 },
  { id: 3, activity: "Meja informasi", area: "Gerbang Utama", time: "10:00–12:00", slots: 3 },
  { id: 4, activity: "Pendamping pengisi acara", area: "Panggung Utama", time: "12:00–14:00", slots: 2 },
  { id: 5, activity: "Pengelolaan sampah", area: "Area Kuliner", time: "14:00–16:00", slots: 5 },
  { id: 6, activity: "Distribusi konsumsi", area: "Area Kuliner", time: "10:00–12:00", slots: 2 },
  { id: 7, activity: "Pemandu pengunjung", area: "Taman Festival", time: "12:00–14:00", slots: 3 },
  { id: 8, activity: "Dokumentasi acara", area: "Panggung Utama", time: "16:00–18:00", slots: 1 }
];

app.get("/shifts", (req, res) => {
  if (req.query.fail === "1") {
    return res.status(503).json({ message: "Layanan jadwal sedang tidak tersedia. Silakan coba lagi." });
  }
  res.json(shifts);
});

app.listen(PORT, () => console.log(`Soal 1 API berjalan di http://localhost:${PORT}`));
