import { cancelReservation } from '../services/reservationService';

function ReservationList({ reservations, onCancelled }) {
  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this reservation?')) return;

    try {
      await cancelReservation(id);
      onCancelled(); // refresh the list in the parent
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel reservation');
    }
  };

  if (reservations.length === 0) {
    return <p>You have no reservations yet.</p>;
  }

  return (
    <div>
      <h3>My Reservations</h3>
      {reservations.map((r) => (
        <div
          key={r._id}
          style={{
            border: '1px solid #ddd',
            borderRadius: 8,
            padding: 12,
            marginBottom: 8,
            opacity: r.status === 'cancelled' ? 0.5 : 1,
          }}
        >
          <p><strong>Date:</strong> {r.date}</p>
          <p><strong>Time:</strong> {r.timeSlot}</p>
          <p><strong>Guests:</strong> {r.guests}</p>
          <p><strong>Table:</strong> {r.table?.tableNumber} (seats {r.table?.capacity})</p>
          <p><strong>Status:</strong> {r.status}</p>

          {r.status === 'confirmed' && (
            <button onClick={() => handleCancel(r._id)}>Cancel Reservation</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default ReservationList;