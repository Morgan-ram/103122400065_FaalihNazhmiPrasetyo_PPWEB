# Praktikum Modul 09: NestJS Dasar dan Struktur MVC

Struktur mengikuti instruksi tugas pada PDF:

- `soal1/backend`: API antrean servis sepeda.
- `soal1/frontend`: tidak diperlukan oleh soal 1, disediakan sebagai folder sesuai struktur yang diminta.
- `soal2/backend`: API reservasi ruang diskusi.
- `soal2/frontend`: form HTML sederhana untuk memesan ruang.

## Persyaratan

- Node.js dan npm.
- NestJS menggunakan TypeScript.
- Jalankan setiap backend pada terminal terpisah.
- Data disimpan di memori, sehingga data akan kembali kosong saat server dimulai ulang.

## Menjalankan Soal 1

```bash
cd soal1/backend
npm install
npm run start:dev
```

API berjalan pada `http://localhost:3000`.

Endpoint:
- `GET /tickets`
- `POST /tickets`
- `GET /tickets/:id`
- `PATCH /tickets/:id`
- `DELETE /tickets/:id`

Contoh body POST:

```json
{
  "owner": "Faalih",
  "bike": "Sepeda lipat",
  "complaint": "Rem belakang kurang pakem"
}
```

Body PATCH untuk mengubah status:

```json
{
  "status": "dikerjakan"
}
```

Transisi status yang diterima hanya `menunggu` -> `dikerjakan` -> `selesai`.
Transisi yang melompati tahap menghasilkan HTTP 409.

## Menjalankan Soal 2

Terminal pertama:

```bash
cd soal2/backend
npm install
npm run start:dev
```

API berjalan pada `http://localhost:3001`.

Terminal kedua:

```bash
cd soal2/frontend
```

Buka `index.html` dengan browser. Form mengirim request ke API di port 3001.

Endpoint:
- `POST /reservations`
- `GET /reservations/:id`

Contoh body POST:

```json
{
  "room": "R1",
  "startAt": "2026-12-29T09:00:00.000Z",
  "endAt": "2026-12-29T10:00:00.000Z"
}
```

Waktu harus berupa ISO 8601 dengan zona waktu (`Z` atau offset). Slot yang berakhir tepat ketika slot berikutnya dimulai diperbolehkan. Reservasi pada ruang berbeda dapat berlangsung bersamaan.

## Pengujian

Gunakan Postman, Thunder Client, atau curl. Skenario wajib dan contoh request ada di:
- `soal1/backend/TESTING.md`
- `soal2/backend/TESTING.md`

Catatan: bukti uji berupa screenshot harus diambil dari hasil menjalankan aplikasi pada komputer sendiri. Folder ini tidak menyertakan screenshot palsu.
