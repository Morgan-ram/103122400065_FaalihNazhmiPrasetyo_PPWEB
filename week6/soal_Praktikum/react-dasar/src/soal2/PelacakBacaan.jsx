import { useState } from "react";
import FormBuku from "./FormBuku";
import KartuBuku from "./KartuBuku";
import RingkasanBuku from "./RingkasanBuku";

function PelacakBacaan() {
    // Data awal tiga buku
    const [daftarBuku, setDaftarBuku] = useState([
        {
            id: 1,
            judul: "Laskar Pelangi",
            jumlahHalaman: 529,
            halamanDibaca: 0
        },
        {
            id: 2,
            judul: "Bumi Manusia",
            jumlahHalaman: 535,
            halamanDibaca: 0
        },
        {
            id: 3,
            judul: "Filosofi Teras",
            jumlahHalaman: 320,
            halamanDibaca: 0
        }
    ]);

    const [filter, setFilter] = useState("semua");

    // Menambahkan buku baru
    function tambahBuku(judul, jumlahHalaman) {
        const bukuBaru = {
            id: Date.now(),
            judul: judul,
            jumlahHalaman: jumlahHalaman,
            halamanDibaca: 0
        };

        setDaftarBuku((dataLama) => [
            ...dataLama,
            bukuBaru
        ]);
    }

    // Menambahkan kemajuan membaca 10 halaman
    function tambahKemajuan(id) {
        setDaftarBuku((dataLama) =>
            dataLama.map((buku) =>
                buku.id === id
                    ? {
                        ...buku,
                        halamanDibaca: Math.min(
                            buku.halamanDibaca + 10,
                            buku.jumlahHalaman
                        )
                    }
                    : buku
            )
        );
    }

    // Memfilter daftar buku
    const bukuTerfilter = daftarBuku.filter((buku) => {
        if (filter === "berlangsung") {
            return buku.halamanDibaca < buku.jumlahHalaman;
        }

        if (filter === "selesai") {
            return buku.halamanDibaca >= buku.jumlahHalaman;
        }

        return true;
    });

    return (
        <div className="container">
            <h1>Pelacak Bacaan Klub Buku</h1>

            <RingkasanBuku daftarBuku={daftarBuku} />

            <FormBuku tambahBuku={tambahBuku} />

            <div className="filter-buku">
                <h2>Daftar Buku</h2>

                <label>Filter Buku:</label>

                <select
                    value={filter}
                    onChange={(event) => setFilter(event.target.value)}
                >
                    <option value="semua">Semua</option>
                    <option value="berlangsung">Berlangsung</option>
                    <option value="selesai">Selesai</option>
                </select>
            </div>

            <div className="daftar-buku">
                {bukuTerfilter.map((buku) => (
                    <KartuBuku
                        key={buku.id}
                        buku={buku}
                        tambahKemajuan={tambahKemajuan}
                    />
                ))}
            </div>
        </div>
    );
}

export default PelacakBacaan;