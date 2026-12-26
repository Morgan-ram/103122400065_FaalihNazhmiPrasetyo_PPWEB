import { useState } from "react";
import BarisTim from "./BarisTim";
import RingkasanPemimpin from "./RingkasanPemimpin";

function PapanSkor() {
    const [tim, setTim] = useState([
        { id: 1, nama: "Tim Alpha", skor: 0 },
        { id: 2, nama: "Tim Beta", skor: 0 },
        { id: 3, nama: "Tim Gamma", skor: 0 },
        { id: 4, nama: "Tim Delta", skor: 0 }
    ]);

    function tambahSkor(id) {
        setTim((dataLama) =>
            dataLama.map((item) =>
                item.id === id
                    ? { ...item, skor: item.skor + 10 }
                    : item
            )
        );
    }

    function kurangiSkor(id) {
        setTim((dataLama) =>
            dataLama.map((item) =>
                item.id === id
                    ? { ...item, skor: Math.max(0, item.skor - 5) }
                    : item
            )
        );
    }

    const timTerurut = [...tim].sort(
        (a, b) => b.skor - a.skor
    );

    const skorTertinggi = Math.max(
        ...tim.map((item) => item.skor)
    );

    const pemimpin = tim.filter(
        (item) => item.skor === skorTertinggi
    );

    function resetSemua() {
        setTim((dataLama) =>
            dataLama.map((item) => ({
                ...item,
                skor: 0
            }))
        );
    }

    return (
        <div className="container">
            <h1>Papan Skor Kuis Kelas</h1>

            <RingkasanPemimpin
                pemimpin={pemimpin}
                skorTertinggi={skorTertinggi}
            />

            <h2>Papan Peringkat</h2>

            <table>
                <thead>
                    <tr>
                        <th>Peringkat</th>
                        <th>Nama Tim</th>
                        <th>Skor</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {timTerurut.map((item, index) => (
                        <BarisTim
                            key={item.id}
                            tim={item}
                            peringkat={index + 1}
                            tambahSkor={tambahSkor}
                            kurangiSkor={kurangiSkor}
                        />
                    ))}
                </tbody>
            </table>

            <button className="reset" onClick={resetSemua}>
                Reset Semua
            </button>
        </div>
    );
}

export default PapanSkor;