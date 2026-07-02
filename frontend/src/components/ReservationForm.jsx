import { useState } from 'react';
import { createReservation } from '../services/reservationService';

function ReservationForm({ onReservationCreated }) {
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const timeSlots = ['12:00', '13:00', '18:00', '19:00', '20:00', '21:00'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const reservation = await createReservation(date, timeSlot, Number(guests));
      setSuccess(
        `Reserved! Table ${reservation.table.tableNumber} (seats ${reservation.table.capacity})`
      );
      setDate('');
      setTimeSlot('');
      setGuests(1);
      onReservationCreated(); // tell the parent to refresh the reservation list
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create reservation');
    } finally {
      setLoading(false);
    }
  };

  // Prevent picking a date in the past
  const today = new Date().toISOString().split('T')[0];

  return (
    <div style={{ border: '1px solid #ddd', padding: 20, borderRadius: 8, marginBottom: 24 }}>
      <h3>Reserve a Table</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Date</label>
          <input
            type="date"
            value={date}
            min={today}
            onChange={(e) => setDate(e.target.value)}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Time Slot</label>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
            style={{ width: '100%', padding: 8 }}
          >
            <option value="">Select a time</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Number of Guests</label>
          <input
            type="number"
            min={1}
            max={20}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        <button type="submit" disabled={loading} style={{ width: '100%', padding: 10 }}>
          {loading ? 'Booking...' : 'Reserve Table'}
        </button>
      </form>
    </div>
  );
}

export default ReservationForm;