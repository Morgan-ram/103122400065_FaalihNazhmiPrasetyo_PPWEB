// Menyimpan seluruh transaksi
let transaksi = [];

// Mengambil elemen HTML
const formKasir = document.getElementById("formKasir");
const kodeTiket = document.getElementById("kodeTiket");
const durasi = document.getElementById("durasi");
const jenisRak = document.getElementById("jenisRak");
const daftarTransaksi = document.getElementById("daftarTransaksi");
const totalTagihan = document.getElementById("totalTagihan");
const pesan = document.getElementById("pesan");

// Fungsi menghitung tarif penitipan
function hitungTarif(jam, rak) {
    let biaya = 3000;

    if (jam > 2) {
        biaya += (jam - 2) * 1500;
    }

    if (rak === "besar") {
        biaya += 2000;
    }

    return biaya;
}

// Fungsi memperbarui tampilan tabel dan total
function tampilkanTransaksi() {
    daftarTransaksi.innerHTML = "";

    let total = 0;

    if (transaksi.length === 0) {
        daftarTransaksi.innerHTML = `
            <tr>
                <td colspan="6">Belum ada transaksi.</td>
            </tr>
        `;
    }

    transaksi.forEach((item, index) => {
        total += item.biaya;

        const baris = document.createElement("tr");

        baris.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.kode}</td>
            <td>${item.durasi} jam</td>
            <td>${item.rak === "besar" ? "Besar" : "Biasa"}</td>
            <td>${formatRupiah(item.biaya)}</td>
            <td>
                <button class="hapus" data-index="${index}">
                    Hapus
                </button>
            </td>
        `;

        daftarTransaksi.appendChild(baris);
    });

    totalTagihan.textContent = formatRupiah(total);
}

// Fungsi format rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// Menampilkan pesan
function tampilkanPesan(teks, tipe) {
    pesan.textContent = teks;
    pesan.className = tipe;
}

// Event ketika form dikirim
formKasir.addEventListener("submit", function(event) {
    event.preventDefault();

    const kode = kodeTiket.value.trim();
    const jam = Number(durasi.value);
    const rak = jenisRak.value;

    // Validasi kode tiket kosong
    if (kode === "") {
        tampilkanPesan("Kode tiket tidak boleh kosong!", "error");
        return;
    }

    // Validasi kode tiket ganda
    const tiketGanda = transaksi.some(item => item.kode === kode);

    if (tiketGanda) {
        tampilkanPesan("Kode tiket sudah digunakan!", "error");
        return;
    }

    // Validasi durasi
    if (
        durasi.value.trim() === "" ||
        !Number.isInteger(jam) ||
        jam < 1 ||
        jam > 24
    ) {
        tampilkanPesan("Durasi harus berupa bilangan bulat 1-24 jam!", "error");
        return;
    }

    // Menghitung biaya
    const biaya = hitungTarif(jam, rak);

    // Menambahkan transaksi ke array object
    transaksi.push({
        kode: kode,
        durasi: jam,
        rak: rak,
        biaya: biaya
    });

    // Memperbarui tampilan
    tampilkanTransaksi();

    tampilkanPesan("Transaksi berhasil ditambahkan!", "sukses");

    // Mengosongkan form
    formKasir.reset();
});

// Event tombol hapus menggunakan event delegation
daftarTransaksi.addEventListener("click", function(event) {
    if (event.target.classList.contains("hapus")) {
        const index = Number(event.target.dataset.index);

        transaksi.splice(index, 1);

        tampilkanTransaksi();

        tampilkanPesan("Transaksi berhasil dihapus!", "sukses");
    }
});

// Tampilan awal
tampilkanTransaksi();
