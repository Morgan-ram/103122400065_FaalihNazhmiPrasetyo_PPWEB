import React, { useEffect, useMemo, useState } from "react";
import { Activity, ArrowRight, Check, Clock3, MapPin, Search, Users, X, RotateCw, Radio } from "lucide-react";

const API_URL = "http://localhost:4000/shifts";

function ShiftCard({ shift, selected, onSelect }) {
  const full = shift.slots === 0;
  return (
    <article className={`shift-card ${selected ? "is-selected" : ""} ${full ? "is-full" : ""}`}>
      <div className="card-topline">
        <span className="area-tag"><MapPin size={13} />{shift.area}</span>
        {full ? <span className="status status-full">Penuh</span> : <span className="status">{shift.slots} slot tersisa</span>}
      </div>
      <h3>{shift.activity}</h3>
      <div className="shift-meta"><Clock3 size={15} /><span>{shift.time}</span></div>
      <button
        className={`select-button ${selected ? "selected-button" : ""}`}
        type="button"
        disabled={full}
        onClick={() => onSelect(shift)}
        aria-pressed={selected}
      >
        {selected ? <><Check size={16} /> Dipilih</> : full ? "Slot sudah penuh" : <>Pilih jadwal <ArrowRight size={16} /></>}
      </button>
    </article>
  );
}

export default function App() {
  const [shifts, setShifts] = useState([]);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("Semua area");
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [simulateError, setSimulateError] = useState(false);

  async function loadShifts(forceError = simulateError) {
    setStatus("loading");
    setError("");
    try {
      const response = await fetch(`${API_URL}${forceError ? "?fail=1" : ""}`);
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message || "Jadwal gagal dimuat.");
      }
      const data = await response.json();
      setShifts(data);
      setStatus("success");
    } catch (err) {
      setError(err.message || "Tidak dapat terhubung ke server.");
      setStatus("error");
    }
  }

  useEffect(() => { loadShifts(false); }, []);

  const areas = useMemo(() => ["Semua area", ...new Set(shifts.map(item => item.area))], [shifts]);
  const visibleShifts = shifts.filter(item =>
    item.activity.toLowerCase().includes(search.toLowerCase()) &&
    (area === "Semua area" || item.area === area)
  );

  function handleSelect(shift) {
    setNotice("");
    if (selected.some(item => item.id === shift.id)) {
      setSelected(current => current.filter(item => item.id !== shift.id));
      return;
    }
    if (shift.slots === 0) {
      setNotice("Jadwal ini sudah penuh. Pilih giliran lain.");
      return;
    }
    if (selected.length >= 2) {
      setNotice("Maksimal dua jadwal dapat dipilih.");
      return;
    }
    if (selected.some(item => item.time === shift.time)) {
      setNotice(`Waktu ${shift.time} bertabrakan dengan jadwal yang sudah dipilih.`);
      return;
    }
    setSelected(current => [...current, shift]);
  }

  const selectedIds = new Set(selected.map(item => item.id));

  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Ruang Relawan, beranda">
          <span className="brand-mark"><Activity size={20} /></span>
          <span>ruang<span className="brand-light">relawan</span></span>
        </a>
        <span className="header-note"><span className="live-dot" /> FESTIVAL VOLUNTEER DESK</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">JADI BAGIAN DARI CERITA</p>
          <h1>Waktu kecilmu,<br /><em>arti yang besar.</em></h1>
          <p className="hero-description">Pilih giliran yang cocok, temukan timmu, dan bantu festival berjalan lebih hidup.</p>
          <div className="hero-stats">
            <span><strong>08</strong> giliran tersedia</span>
            <span className="stat-divider" />
            <span><strong>02</strong> pilihan maksimal</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun-disc" />
          <div className="art-ring ring-one" />
          <div className="art-ring ring-two" />
          <div className="art-label">SHOW UP<br />& HELP OUT</div>
          <div className="art-number">08<span>—</span></div>
        </div>
      </section>

      <section className="content-grid">
        <div className="schedule-section">
          <div className="section-heading">
            <div><p className="eyebrow dark-eyebrow">TEMUKAN PERANMU</p><h2>Daftar giliran</h2></div>
            <span className="result-count">{visibleShifts.length} jadwal</span>
          </div>
          <div className="filters">
            <label className="search-box"><Search size={17} /><span className="sr-only">Cari nama kegiatan</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari kegiatan..." />
              {search && <button type="button" className="clear-search" onClick={() => setSearch("")} aria-label="Hapus pencarian"><X size={15} /></button>}
            </label>
            <label className="filter-select"><span className="sr-only">Filter area</span>
              <select value={area} onChange={e => setArea(e.target.value)}>{areas.map(item => <option key={item}>{item}</option>)}</select>
            </label>
          </div>

          <div className="demo-tools">
            <span>Mode demonstrasi API</span>
            <button type="button" className={`demo-toggle ${simulateError ? "active" : ""}`} onClick={() => {
              const next = !simulateError;
              setSimulateError(next);
              loadShifts(next);
            }}>
              <Radio size={14} /> {simulateError ? "Gangguan aktif" : "Simulasikan gangguan"}
            </button>
          </div>

          {notice && <div className="notice" role="alert">{notice}</div>}
          {status === "loading" && <div className="state-panel"><div className="loader" /><strong>Menyiapkan daftar giliran...</strong><span>Mohon tunggu sebentar.</span></div>}
          {status === "error" && <div className="state-panel error-panel"><span className="state-icon">!</span><strong>Jadwal belum bisa dimuat</strong><span>{error}</span><button className="retry-button" onClick={() => { setSimulateError(false); loadShifts(false); }}><RotateCw size={15} /> Coba Lagi</button></div>}
          {status === "success" && (
            <div className="shift-list">
              {visibleShifts.map(shift => <ShiftCard key={shift.id} shift={shift} selected={selectedIds.has(shift.id)} onSelect={handleSelect} />)}
              {visibleShifts.length === 0 && <div className="empty-state">Tidak ada kegiatan yang cocok. Coba kata kunci atau area lain.</div>}
            </div>
          )}
        </div>

        <aside className="summary-panel">
          <div className="summary-heading"><div><p className="eyebrow">RINGKASAN PILIHAN</p><h2>Giliranmu<span>.</span></h2></div><span className="summary-count">{selected.length}/2</span></div>
          <div className="summary-progress"><span style={{ width: `${selected.length * 50}%` }} /></div>
          {selected.length === 0 ? (
            <div className="summary-empty"><div className="empty-symbol"><Users size={23} /></div><strong>Belum ada giliran</strong><p>Pilih jadwal dari daftar. Maksimal dua giliran dengan waktu berbeda.</p></div>
          ) : (
            <div className="chosen-list">
              {selected.map((item, index) => <div className="chosen-item" key={item.id}>
                <div className="chosen-index">0{index + 1}</div>
                <div className="chosen-info"><strong>{item.activity}</strong><span><Clock3 size={13} />{item.time}</span><small>{item.area}</small></div>
                <button type="button" className="remove-choice" onClick={() => handleSelect(item)} aria-label={`Hapus ${item.activity}`}><X size={16} /></button>
              </div>)}
            </div>
          )}
          <div className="summary-footer">
            <div className="summary-footnote"><Check size={14} /> Pilihan bisa diubah kapan saja.</div>
            <div className="summary-total"><span>Total giliran</span><strong>{selected.length} <small>/ 2</small></strong></div>
          </div>
        </aside>
      </section>
      <footer className="site-footer"><span>RUANG RELAWAN <span>©</span> 2026</span><span>DIBUAT UNTUK FESTIVAL YANG LEBIH BAIK.</span></footer>
    </main>
  );
}
