# Praktikum Modul 08 — Coding on the Spot 1

Struktur:
- `soal1/frontend`: React + Vite untuk Pemilih Jadwal Relawan Festival
- `soal1/backend`: Express API mock `GET /shifts`
- `soal2/frontend`: React + Vite untuk Simulasi Belanja Koperasi
- `soal2/backend`: Express API mock `GET /products`

## Menjalankan Soal 1
Terminal 1:
```bash
cd soal1/backend
npm install
npm run dev
```
Terminal 2:
```bash
cd soal1/frontend
npm install
npm run dev
```
Buka URL Vite yang muncul (umumnya http://localhost:5173).

## Menjalankan Soal 2
Jalankan di dua terminal terpisah:
```bash
cd soal2/backend
npm install
npm run dev
```
```bash
cd soal2/frontend
npm install
npm run dev
```
Jika port 4000 sedang dipakai Soal 1, backend Soal 2 otomatis mencoba port 4001. Frontend Soal 2 menggunakan `http://localhost:4001`.

## Demonstrasi sesuai instruksi
### Soal 1
- Cari kegiatan dan filter area.
- Pilih maksimal dua jadwal.
- Coba pilih dua jadwal dengan waktu sama (ditolak).
- Coba jadwal penuh (ditolak).
- Ubah pilihan dari panel ringkasan.
- Tombol **Simulasikan gangguan API** menampilkan error; **Coba Lagi** memuat ulang data.
- Uji lebar 360, 768, dan 1280 px melalui DevTools.

### Soal 2
- Filter kategori, lalu tambah barang dari kategori berbeda.
- Naikkan jumlah hingga stok maksimum (tombol tambah menjadi nonaktif).
- Kurangi sampai nol untuk menghapus barang dari keranjang.
- Periksa subtotal per barang dan total belanja.
- Tombol **Simulasikan gangguan API** menampilkan error; **Coba Lagi** memuat ulang data.
- Uji lebar 360, 768, dan 1280 px melalui DevTools.

Data simulasi dibuat khusus untuk praktikum; bukan data transaksi atau jadwal sungguhan.
