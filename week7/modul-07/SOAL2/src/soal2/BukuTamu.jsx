
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./BukuTamu.css";

const API_URL = "http://localhost:3002";

function BukuTamu() {
  const [visits, setVisits] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const sendingRef = useRef(false);

  // Mengambil daftar tamu dari server
  async function fetchVisits() {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/visits`);
      setVisits(response.data);
    } catch (err) {
      setError("Gagal mengambil daftar tamu. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchVisits();
  }, []);

  // Mengirim data tamu baru
  async function handleSubmit(event) {
    event.preventDefault();

    if (sendingRef.current) return;

    setMessage("");
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Nama tidak boleh kosong.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setError("Format email tidak valid.");
      return;
    }

    sendingRef.current = true;
    setSending(true);

    try {
      const response = await axios.post(`${API_URL}/visits`, {
        name: trimmedName,
        email: trimmedEmail,
      });

      setVisits((previousVisits) => [
        ...previousVisits,
        response.data,
      ]);

      setName("");
      setEmail("");
      setMessage("Tamu berhasil ditambahkan.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Gagal mengirim data. Silakan coba lagi."
      );
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <main className="buku-tamu-container">
      <header className="buku-tamu-header">
        <h1>Buku Tamu Pameran</h1>
        <p>Silakan isi data untuk mencatat kunjungan Anda.</p>
      </header>

      <section className="form-section">
        <h2>Tambah Tamu</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nama Lengkap</label>
            <input
              id="name"
              type="text"
              placeholder="Masukkan nama lengkap"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="text"
              placeholder="contoh@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <button type="submit" disabled={sending}>
            {sending ? "Mengirim..." : "Kirim"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}
      </section>

      <section className="visits-section">
        <h2>Daftar Tamu</h2>

        {loading && <p>Memuat daftar tamu...</p>}

        {!loading && error && visits.length === 0 && (
          <button onClick={fetchVisits}>Coba Lagi</button>
        )}

        {!loading && visits.length > 0 && (
          <div className="visits-list">
            {visits.map((visit) => (
              <article className="visit-card" key={visit.id}>
                <h3>{visit.name}</h3>
                <p>{visit.email}</p>
              </article>
            ))}
          </div>
        )}

        {!loading && visits.length === 0 && !error && (
          <p>Belum ada tamu.</p>
        )}
      </section>
    </main>
  );
}

export default BukuTamu;
