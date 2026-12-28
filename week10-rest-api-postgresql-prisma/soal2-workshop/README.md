# Soal 2 — Pendaftaran Lokakarya

REST API NestJS + PostgreSQL + Prisma sesuai Modul 10.

## 1. Persiapan database

Pastikan PostgreSQL aktif. Buat database kosong:

```sql
CREATE DATABASE pendaftaran_workshop;
```

Salin `.env.example` menjadi `.env`, kemudian sesuaikan kredensial PostgreSQL:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/pendaftaran_workshop?schema=public"
PORT=3000
```

## 2. Instalasi, migrasi, dan seed

Jalankan dari folder `soal2-workshop`:

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run db:seed
npm run start:dev
```

Seed membuat satu Workshop contoh dengan ID tetap:

`11111111-1111-4111-8111-111111111111`

Seed menggunakan upsert sehingga aman dijalankan kembali.

## 3. Pengujian Postman

Base URL: `http://localhost:3000`

### Daftarkan peserta — POST /workshops/:workshopId/registrations

```http
POST http://localhost:3000/workshops/11111111-1111-4111-8111-111111111111/registrations
```

Body → raw → JSON:

```json
{
  "participantEmail": "peserta1@example.com"
}
```

Respons berhasil berisi `id`, `workshopId`, `participantEmail`, `attendance: "pending"`, dan `createdAt`. Simpan nilai `id` dari respons untuk pengujian PATCH dan DELETE.

### Uji email tidak valid

Kirim `participantEmail` dengan format bukan email. Hasil yang diharapkan: `400 Bad Request`.

### Uji pendaftaran ganda

Kirim ulang email yang sama untuk workshop yang sama. Hasil yang diharapkan: `409 Conflict`. Email yang sama pada workshop berbeda tidak dilarang oleh constraint gabungan.

### Ubah attendance — PATCH /registrations/:id

```http
PATCH http://localhost:3000/registrations/ID_REGISTRATION
```

Body:

```json
{
  "attendance": "hadir"
}
```

Bisa juga gunakan `absen`. Nilai selain `pending`, `hadir`, atau `absen` ditolak dengan 400. Respons PATCH harus tetap memuat participantEmail dan workshopId yang sama.

### Hapus pendaftaran — DELETE /registrations/:id

```http
DELETE http://localhost:3000/registrations/ID_REGISTRATION
```

Hasil yang diharapkan: `204 No Content` (tanpa body).

### Uji 404

- POST dengan workshopId yang tidak ada → `404 Not Found`.
- PATCH dengan registration ID yang tidak ada → `404 Not Found`.
- DELETE dengan registration ID yang tidak ada → `404 Not Found`.

## 4. Periksa data sebelum dan sesudah operasi

Jalankan:

```bash
npx prisma studio
```

Buka tabel `Workshop` dan `Registration`. Screenshot data Registration sebelum PATCH, sesudah PATCH, dan setelah DELETE. Pastikan:
- sebelum PATCH attendance `pending`;
- sesudah PATCH attendance berubah, sedangkan email dan workshopId tetap sama;
- sesudah DELETE baris tersebut tidak ada.

## 5. Bukti yang dikumpulkan

Ambil screenshot:
1. Workshop contoh di Prisma Studio setelah seed.
2. POST pendaftaran berhasil dengan attendance pending.
3. POST email yang sama menghasilkan 409.
4. PATCH berhasil dan hanya attendance berubah.
5. DELETE berhasil dengan status 204.
6. POST workshop tidak ditemukan menghasilkan 404.
7. PATCH dan DELETE ID tidak ditemukan menghasilkan 404.
8. Baris database sebelum dan sesudah PATCH/DELETE.

## Endpoint

| Method | Path | Fungsi |
|---|---|---|
| POST | `/workshops/:workshopId/registrations` | Mendaftarkan peserta |
| PATCH | `/registrations/:id` | Mengubah attendance |
| DELETE | `/registrations/:id` | Menghapus pendaftaran |
