// Mengambil elemen HTML
const daftarPengumuman = document.getElementById("daftarPengumuman");
const statusMemuat = document.getElementById("statusMemuat");
const pesanError = document.getElementById("pesanError");
const pesanKosong = document.getElementById("pesanKosong");
const jumlahHasil = document.getElementById("jumlahHasil");
const filterKategori = document.getElementById("filterKategori");
const btnCobaLagi = document.getElementById("btnCobaLagi");

// Menyimpan data pengumuman
let dataPengumuman = [];

// Fungsi mengambil data dari JSON
async function muatPengumuman() {
    // Menampilkan status memuat
    statusMemuat.hidden = false;
    pesanError.hidden = true;
    pesanKosong.hidden = true;
    daftarPengumuman.innerHTML = "";

    try {
        // Mengambil data JSON
        const response = await fetch("pengumuman.json");

        // Memeriksa status HTTP
        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        // Mengubah response menjadi JSON
        const data = await response.json();

        dataPengumuman = data;

        // Menampilkan kategori
        tampilkanKategori();

        // Menampilkan seluruh pengumuman
        tampilkanPengumuman(dataPengumuman);

    } catch (error) {
        console.error("Gagal mengambil data:", error);

        statusMemuat.hidden = true;
        pesanError.hidden = false;
        jumlahHasil.textContent = "Jumlah pengumuman: 0";

    } finally {
        // Menyembunyikan status memuat
        statusMemuat.hidden = true;
    }
}

// Fungsi menampilkan pilihan kategori
function tampilkanKategori() {
    const kategoriUnik = [
        ...new Set(dataPengumuman.map(item => item.kategori))
    ];

    filterKategori.innerHTML =
        '<option value="semua">Semua Kategori</option>';

    kategoriUnik.forEach(kategori => {
        const option = document.createElement("option");

        option.value = kategori;
        option.textContent = kategori;

        filterKategori.appendChild(option);
    });
}

// Fungsi membuat kartu pengumuman
function tampilkanPengumuman(data) {
    daftarPengumuman.innerHTML = "";

    jumlahHasil.textContent =
        `Jumlah pengumuman: ${data.length}`;

    pesanKosong.hidden = data.length !== 0;

    data.forEach(item => {
        const kartu = document.createElement("div");
        kartu.className = "kartu";

        const tombol = document.createElement("button");
        tombol.className = "judul-kartu";
        tombol.type = "button";

        // Menggunakan textContent agar isi JSON tidak dianggap HTML
        tombol.textContent = item.judul;

        const labelKategori = document.createElement("span");
        labelKategori.className = "kategori";
        labelKategori.textContent = item.kategori;

        tombol.appendChild(labelKategori);

        const isi = document.createElement("div");
        isi.className = "isi-kartu";
        isi.textContent = item.isi;

        kartu.appendChild(tombol);
        kartu.appendChild(isi);

        daftarPengumuman.appendChild(kartu);
    });
}

// Filter kategori menggunakan jQuery
$("#filterKategori").on("change", function() {
    const kategoriDipilih = $(this).val();

    let hasilFilter;

    if (kategoriDipilih === "semua") {
        hasilFilter = dataPengumuman;
    } else {
        hasilFilter = dataPengumuman.filter(
            item => item.kategori === kategoriDipilih
        );
    }

    tampilkanPengumuman(hasilFilter);
});

// Event jQuery untuk membuka dan menutup isi kartu
// Menggunakan event delegation agar kartu hasil Fetch juga berfungsi
$("#daftarPengumuman").on("click", ".judul-kartu", function() {
    const panel = $(this).next(".isi-kartu");

    // Menutup kartu lain
    $("#daftarPengumuman .isi-kartu")
        .not(panel)
        .stop(true, true)
        .slideUp();

    // Membuka atau menutup kartu yang dipilih
    panel.stop(true, true).slideToggle();
});

// Tombol coba lagi menggunakan fungsi yang sama
btnCobaLagi.addEventListener("click", muatPengumuman);

// Memuat data pertama kali
muatPengumuman();