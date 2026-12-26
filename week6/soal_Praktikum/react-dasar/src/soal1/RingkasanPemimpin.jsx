function RingkasanPemimpin({ pemimpin, skorTertinggi }) {
    if (skorTertinggi === 0) {
        return <h3>Kuis belum berjalan</h3>;
    }

    return (
        <div>
            <h3>Pemimpin Kuis</h3>

            {pemimpin.map((tim) => (
                <p key={tim.id}>
                    {tim.nama} - {tim.skor} poin
                </p>
            ))}
        </div>
    );
}

export default RingkasanPemimpin;