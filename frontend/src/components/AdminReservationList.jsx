import { useState } from 'react';
import { cancelReservationAdmin, updateReservation } from '../services/adminService';

function AdminReservationList({ reservations, onChanged }) {
  const [editingId, setEditingId] = useState(null);
  const [editGuests, setEditGuests] = useState('');

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this reservation?')) return;
    try {
      await cancelReservationAdmin(id);
      onChanged();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel reservation');
    }
  };

  const startEdit = (reservation) => {
    setEditingId(reservation._id);
    setEditGuests(reservation.guests);
  };

  const saveEdit = async (id) => {
    try {
      await updateReservation(id, { guests: Number(editGuests) });
      setEditingId(null);
      onChanged();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not update reservation');
    }
  };

  if (reservations.length === 0) {
    return <p>No reservations found.</p>;
  }

  return (
    <div>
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
          <p><strong>Customer:</strong> {r.customer?.name} ({r.customer?.email})</p>
          <p><strong>Date:</strong> {r.date} &nbsp; <strong>Time:</strong> {r.timeSlot}</p>
          <p><strong>Table:</strong> {r.table?.tableNumber} (seats {r.table?.capacity})</p>

          <p>
            <strong>Guests:</strong>{' '}
            {editingId === r._id ? (
              <>
                <input
                  type="number"
                  min={1}
                  value={editGuests}
                  onChange={(e) => setEditGuests(e.target.value)}
                  style={{ width: 60 }}
                />
                <button onClick={() => saveEdit(r._id)} style={{ marginLeft: 8 }}>Save</button>
                <button onClick={() => setEditingId(null)} style={{ marginLeft: 4 }}>Cancel</button>
              </>
            ) : (
              r.guests
            )}
          </p>

          <p><strong>Status:</strong> {r.status}</p>

          {r.status === 'confirmed' && editingId !== r._id && (
            <>
              <button onClick={() => startEdit(r)}>Edit Guests</button>
              <button onClick={() => handleCancel(r._id)} style={{ marginLeft: 8 }}>
                Cancel Reservation
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminReservationList;