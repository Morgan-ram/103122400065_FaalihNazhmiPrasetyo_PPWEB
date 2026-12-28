# Skenario Pengujian Soal 1

Jalankan backend dengan `npm run start:dev`. Base URL: `http://localhost:3000`.

## 1. Membuat tiket

`POST /tickets`

```json
{
  "owner": "Faalih",
  "bike": "Sepeda gunung",
  "complaint": "Rantai sering lepas"
}
```

Hasil yang diharapkan: `201 Created`, berisi id unik, data tiket, status `menunggu`, dan `createdAt`. Simpan nilai `id` dari respons untuk langkah berikutnya.

## 2. Membaca daftar tiket

`GET /tickets`

Hasil yang diharapkan: `200 OK`; tiket diurutkan dari `createdAt` paling lama.

## 3. Transisi pertama yang sah

`PATCH /tickets/{id}`

```json
{"status": "dikerjakan"}
```

Hasil yang diharapkan: `200 OK`, status berubah menjadi `dikerjakan`.

## 4. Transisi kedua yang sah

`PATCH /tickets/{id}`

```json
{"status": "selesai"}
```

Hasil yang diharapkan: `200 OK`, status berubah menjadi `selesai`.

## 5. Transisi yang ditolak

Buat tiket baru, lalu coba langsung mengubah status dari `menunggu` menjadi `selesai`.

`PATCH /tickets/{id}`

```json
{"status": "selesai"}
```

Hasil yang diharapkan: `409 Conflict`.

## 6. Validasi input

Kirim `POST /tickets` dengan `owner` kosong, `bike` kosong, atau `complaint` kosong.

Hasil yang diharapkan: `400 Bad Request`.

## 7. Menghapus tiket

`DELETE /tickets/{id}`

Hasil yang diharapkan: `204 No Content`, tanpa body.

## 8. Membaca id yang sudah dihapus

`GET /tickets/{id-yang-dihapus}`

Hasil yang diharapkan: `404 Not Found`.
