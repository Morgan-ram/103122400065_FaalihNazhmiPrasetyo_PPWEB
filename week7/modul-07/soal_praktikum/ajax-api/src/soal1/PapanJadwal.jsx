
import { useEffect, useState } from "react";
import "./PapanJadwal.css";

const API_URL = "http://localhost:3001";

function PapanJadwal() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState("");
  const [departures, setDepartures] = useState([]);

  const [loadingRoutes, setLoadingRoutes] = useState(true);
  const [loadingDepartures, setLoadingDepartures] = useState(false);

  const [errorRoutes, setErrorRoutes] = useState("");
  const [errorDepartures, setErrorDepartures] = useState("");

  const [routeRetry, setRouteRetry] = useState(0);
  const [departureRetry, setDepartureRetry] = useState(0);

  // Mengambil daftar jalur
  useEffect(() => {
    async function fetchRoutes() {
      try {
        setLoadingRoutes(true);
        setErrorRoutes("");

        const response = await fetch(`${API_URL}/routes`);

        if (!response.ok) {
          throw new Error("Gagal mengambil daftar jalur.");
        }

        const data = await response.json();

        setRoutes(data);

        if (data.length > 0) {
          setSelectedRoute(data[0].id);
        }
      } catch (error) {
        setErrorRoutes(error.message);
      } finally {
        setLoadingRoutes(false);
      }
    }

    fetchRoutes();
  }, [routeRetry]);

  // Mengambil jadwal berdasarkan jalur yang dipilih
  useEffect(() => {
    if (!selectedRoute) return;

    const controller = new AbortController();

    async function fetchDepartures() {
      try {
        setLoadingDepartures(true);
        setErrorDepartures("");
        setDepartures([]);

        const response = await fetch(
          `${API_URL}/departures?routeId=${selectedRoute}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil jadwal keberangkatan.");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setDepartures(data);
        }
      } catch (error) {
        if (error.name !== "AbortError" && !controller.signal.aborted) {
          setErrorDepartures(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingDepartures(false);
        }
      }
    }

    fetchDepartures();

    return () => {
      controller.abort();
    };
  }, [selectedRoute, departureRetry]);

  if (loadingRoutes) {
    return <p className="status">Memuat daftar jalur...</p>;
  }

  if (errorRoutes) {
    return (
      <main className="jadwal-container">
        <h1>Jadwal Bus Kampus</h1>
        <p className="error">{errorRoutes}</p>
        <button onClick={() => setRouteRetry((value) => value + 1)}>
          Coba Lagi
        </button>
      </main>
    );
  }

  return (
    <main className="jadwal-container">
      <h1>Jadwal Bus Kampus</h1>
      <p>Pilih jalur untuk melihat jadwal keberangkatan.</p>

      <label htmlFor="route">Pilih Jalur:</label>

      <select
        id="route"
        value={selectedRoute}
        onChange={(event) => setSelectedRoute(event.target.value)}
      >
        {routes.map((route) => (
          <option key={route.id} value={route.id}>
            {route.name}
          </option>
        ))}
      </select>

      <section className="jadwal-section">
        <h2>Jadwal Keberangkatan</h2>

        {loadingDepartures && (
          <p className="status">Memuat jadwal...</p>
        )}

        {errorDepartures && (
          <div>
            <p className="error">{errorDepartures}</p>
            <button
              onClick={() => setDepartureRetry((value) => value + 1)}
            >
              Coba Lagi
            </button>
          </div>
        )}

        {!loadingDepartures &&
          !errorDepartures &&
          departures.length === 0 && (
            <p className="empty">
              Tidak ada jadwal keberangkatan untuk jalur ini.
            </p>
          )}

        {!loadingDepartures &&
          !errorDepartures &&
          departures.length > 0 && (
            <table>
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Tujuan</th>
                </tr>
              </thead>

              <tbody>
                {departures.map((item) => (
                  <tr key={item.id}>
                    <td>{item.time}</td>
                    <td>{item.destination}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
      </section>
    </main>
  );
}

export default PapanJadwal;
