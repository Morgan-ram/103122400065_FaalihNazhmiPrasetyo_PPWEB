const API_BASE_URL = 'http://localhost:3001';

const reservationForm = document.querySelector('#reservation-form');
const submitButton = document.querySelector('#submit-button');
const feedback = document.querySelector('#feedback');
const lookupForm = document.querySelector('#lookup-form');
const lookupResult = document.querySelector('#lookup-result');

function toIsoWithOffset(localDateTime) {
  // datetime-local tidak membawa zona waktu. Date mengonversinya ke ISO UTC.
  return new Date(localDateTime).toISOString();
}

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
}

function getApiMessage(data) {
  if (Array.isArray(data.message)) return data.message.join('; ');
  return data.message || 'Permintaan tidak dapat diproses.';
}

reservationForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  feedback.textContent = '';
  submitButton.disabled = true;
  submitButton.textContent = 'Mengirim...';

  const formData = new FormData(reservationForm);
  const startLocal = formData.get('startAt');
  const endLocal = formData.get('endAt');

  try {
    const startAt = toIsoWithOffset(startLocal);
    const endAt = toIsoWithOffset(endLocal);

    if (Date.parse(endAt) <= Date.parse(startAt)) {
      showFeedback('Waktu selesai harus lebih akhir daripada waktu mulai.', 'error');
      return;
    }

    const response = await fetch(`${API_BASE_URL}/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        room: formData.get('room'),
        startAt,
        endAt,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      showFeedback(`${data.statusCode}: ${getApiMessage(data)}`, 'error');
      return;
    }

    showFeedback(`Reservasi berhasil dibuat. ID: ${data.id}`, 'success');
    lookupResult.textContent = JSON.stringify(data, null, 2);
    reservationForm.reset();
  } catch (error) {
    showFeedback(
      'Tidak dapat terhubung ke API. Pastikan backend berjalan pada port 3001 dan origin form diizinkan oleh CORS.',
      'error',
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Kirim reservasi';
  }
});

lookupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const id = new FormData(lookupForm).get('reservationId').trim();

  if (!id) {
    lookupResult.textContent = 'Masukkan ID reservasi.';
    return;
  }

  lookupResult.textContent = 'Memuat data reservasi...';

  try {
    const response = await fetch(`${API_BASE_URL}/reservations/${encodeURIComponent(id)}`);
    const data = await response.json();

    if (!response.ok) {
      lookupResult.textContent = `${data.statusCode}: ${getApiMessage(data)}`;
      return;
    }

    lookupResult.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    lookupResult.textContent = 'Tidak dapat terhubung ke API. Periksa apakah backend sedang berjalan.';
  }
});
