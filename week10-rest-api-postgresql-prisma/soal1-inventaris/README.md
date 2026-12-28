# Soal 1 — Inventaris Peralatan Studio

REST API NestJS + PostgreSQL + Prisma sesuai Modul 10.

## 1. Persiapan

Pastikan Node.js, npm, dan PostgreSQL sudah terpasang serta service PostgreSQL aktif. Buat database kosong bernama `inventaris_studio` melalui pgAdmin atau SQL:

```sql
CREATE DATABASE inventaris_studio;
```

Salin `.env.example` menjadi `.env`, lalu sesuaikan username, password, host, port, dan nama database:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/inventaris_studio?schema=public"
PORT=3000
```

## 2. Instalasi dan migrasi

Jalankan dari folder `soal1-inventaris`:

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run start:dev
```

`migrate deploy` menjalankan file migrasi yang sudah disertakan. Untuk pengembangan skema selanjutnya, gunakan `npx prisma migrate dev --name nama_perubahan`.

## 3. Pengujian Postman

Base URL: `http://localhost:3000`

### Tambah barang — POST /equipment

Body → raw → JSON:

```json
{
  "code": "AUD-001",
  "name": "Microphone Condenser",
  "category": "audio"
}
```

Field `stock` sengaja tidak dikirim untuk membuktikan default database bernilai `0`. Tambahkan dua barang lain, misalnya:

```json
{
  "code": "VID-001",
  "name": "Camera Mirrorless",
  "category": "video",
  "stock": 2
}
```

```json
{
  "code": "AUD-002",
  "name": "Audio Mixer",
  "category": "audio",
  "stock": 1
}
```

### Daftar semua — GET /equipment

```http
GET http://localhost:3000/equipment
```

### Filter kategori — GET /equipment?category=audio

```http
GET http://localhost:3000/equipment?category=audio
```

Hasil hanya memuat kategori audio. Nilai kategori selain `audio`, `video`, atau `lighting` mendapat 400.

### Uji kode duplikat

Kirim ulang POST dengan `code` yang sudah dipakai. Hasil yang diharapkan: `409 Conflict`.

### Uji validasi stock

Coba `"stock": -1` atau `"stock": 1.5`. Hasil yang diharapkan: `400 Bad Request`.

## 4. Verifikasi database dan persistensi

Jalankan:

```bash
npx prisma studio
```

Periksa tabel `Equipment`, nilai stock default, serta kategori. Setelah itu hentikan server (`Ctrl+C`), jalankan kembali `npm run start:dev`, lalu GET `/equipment`. Data harus tetap ada karena disimpan di PostgreSQL.

## 5. Bukti yang dikumpulkan

Ambil screenshot:
1. POST berhasil dan respons menunjukkan `stock: 0`.
2. GET seluruh equipment dengan minimal 3 barang.
3. GET dengan filter kategori.
4. POST kode duplikat menghasilkan 409.
5. Stock negatif/pecahan ditolak dengan 400.
6. Isi tabel Equipment di Prisma Studio.
7. GET berhasil setelah server direstart.

## Endpoint

| Method | Path | Hasil |
|---|---|---|
| POST | `/equipment` | Membuat equipment |
| GET | `/equipment` | Daftar equipment |
| GET | `/equipment?category=audio` | Filter kategori di query database |
