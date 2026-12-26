function KartuBuku({ buku, tambahKemajuan }) {
    const selesai = buku.halamanDibaca >= buku.jumlahHalaman;

    return (
        <div className="kartu-buku">
            <h3>{buku.judul}</h3>

            <p>
                Halaman dibaca: {buku.halamanDibaca} / {buku.jumlahHalaman}
            </p>

            <div className="progress-container">
                <div
                    className="progress-bar"
                    style={{
                        width: `${(buku.halamanDibaca / buku.jumlahHalaman) * 100}%`
                    }}
                ></div>
            </div>

            <p className="status-buku">
                Status: {selesai ? "Selesai" : "Berlangsung"}
            </p>

            <button
                onClick={() => tambahKemajuan(buku.id)}
                disabled={selesai}
            >
                +10 Halaman
            </button>
        </div>
    );
}

export default KartuBuku;