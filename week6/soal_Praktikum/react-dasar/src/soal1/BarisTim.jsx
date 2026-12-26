function BarisTim({ tim, tambahSkor, kurangiSkor, peringkat }) {
    return (
        <tr>
            <td>{peringkat}</td>
            <td>{tim.nama}</td>
            <td>{tim.skor}</td>
            <td>
                <button onClick={() => tambahSkor(tim.id)}>
                    +10
                </button>

                <button onClick={() => kurangiSkor(tim.id)}>
                    -5
                </button>
            </td>
        </tr>
    );
}

export default BarisTim;