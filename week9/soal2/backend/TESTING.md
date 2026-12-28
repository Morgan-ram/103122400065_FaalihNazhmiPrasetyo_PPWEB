# Skenario Pengujian Soal 2

Jalankan backend pada port 3001. Form HTML berjalan dari Live Server pada origin `http://127.0.0.1:5500`.

## 1. Waktu tidak valid

`POST http://localhost:3001/reservations`

```json
{
  "room": "R1",
  "startAt": "bukan-waktu",
  "endAt": "2026-12-29T10:00:00.000Z"
}
```

Hasil yang diharapkan: `400 Bad Request`, dengan struktur JSON `statusCode`, `path`, dan `message`.

## 2. Reservasi pertama

```json
{
  "room": "R1",
  "startAt": "2026-12-29T09:00:00.000Z",
  "endAt": "2026-12-29T10:00:00.000Z"
}
```

Hasil: `201 Created`. Simpan id yang dikembalikan.

## 3. Dua slot bersebelahan

Buat reservasi kedua untuk R1 dari `10:00` sampai `11:00` pada tanggal yang sama.

Hasil: `201 Created`, karena slot baru dimulai tepat ketika slot sebelumnya selesai.

## 4. Konflik pada ruang yang sama

Coba buat reservasi R1 dari `09:30` sampai `10:30`.

Hasil: `409 Conflict`.

## 5. Slot serentak pada ruang berbeda

Buat reservasi R2 dari `09:00` sampai `10:00`.

Hasil: `201 Created`, karena ruangnya berbeda.

## 6. Membaca reservasi

`GET /reservations/{id-yang-valid}`

Hasil: `200 OK`.

## 7. Respons 404

`GET /reservations/id-yang-tidak-terdaftar`

Hasil: `404 Not Found`, dengan struktur JSON `statusCode`, `path`, dan `message`.
