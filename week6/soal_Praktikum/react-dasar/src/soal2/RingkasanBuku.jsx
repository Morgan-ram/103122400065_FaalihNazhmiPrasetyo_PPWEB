function RingkasanBuku({ daftarBuku }) {
    const jumlahSelesai = daftarBuku.filter(
        (buku) => buku.halamanDibaca >= buku.jumlahHalaman
    ).length;

    return (
        <div className="ringkasan-buku">
            <h3>Ringkasan Bacaan</h3>

            <p>Total buku: {daftarBuku.length}</p>

            <p>Buku selesai: {jumlahSelesai}</p>
        </div>
    );
}

export default RingkasanBuku;