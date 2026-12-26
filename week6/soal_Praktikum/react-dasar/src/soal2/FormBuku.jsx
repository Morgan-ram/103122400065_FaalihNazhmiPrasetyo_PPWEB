import { useState } from "react";

function FormBuku({ tambahBuku }) {
    const [judul, setJudul] = useState("");
    const [jumlahHalaman, setJumlahHalaman] = useState("");
    const [pesan, setPesan] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        // Validasi judul
        if (judul.trim() === "") {
            setPesan("Judul buku tidak boleh kosong!");
            return;
        }

        const totalHalaman = Number(jumlahHalaman);

        // Validasi jumlah halaman
        if (
            jumlahHalaman.trim() === "" ||
            !Number.isInteger(totalHalaman) ||
            totalHalaman <= 0
        ) {
            setPesan("Jumlah halaman harus bilangan bulat positif!");
            return;
        }

        // Mengirim data buku ke komponen utama
        tambahBuku(judul.trim(), totalHalaman);

        // Mengosongkan input
        setJudul("");
        setJumlahHalaman("");
        setPesan("");
    }

    return (
        <div className="form-buku">
            <h2>Tambah Buku</h2>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Judul Buku</label>

                    <input
                        type="text"
                        value={judul}
                        onChange={(event) =>
                            setJudul(event.target.value)
                        }
                        placeholder="Masukkan judul buku"
                    />
                </div>

                <div className="form-group">
                    <label>Jumlah Halaman</label>

                    <input
                        type="number"
                        value={jumlahHalaman}
                        onChange={(event) =>
                            setJumlahHalaman(event.target.value)
                        }
                        placeholder="Masukkan jumlah halaman"
                    />
                </div>

                {pesan && (
                    <p className="pesan-error">{pesan}</p>
                )}

                <button type="submit">
                    Tambah Buku
                </button>
            </form>
        </div>
    );
}

export default FormBuku;