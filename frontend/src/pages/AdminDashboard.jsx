import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAllReservations } from '../services/adminService';
import AdminReservationList from '../components/AdminReservationList';
import TableManager from '../components/TableManager';

function AdminDashboard() {
  const { user, logout } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [dateFilter, setDateFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const data = await getAllReservations(dateFilter);
      setReservations(data);
    } catch (err) {
      console.error('Failed to load reservations', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [dateFilter]); // re-fetch automatically whenever the date filter changes

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Admin Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </div>
      <p>Logged in as: {user?.name} ({user?.email})</p>

      <TableManager />

      <div style={{ border: '1px solid #ddd', padding: 20, borderRadius: 8 }}>
        <h3>All Reservations</h3>

        <div style={{ marginBottom: 16 }}>
          <label>Filter by date: </label>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
          {dateFilter && (
            <button onClick={() => setDateFilter('')} style={{ marginLeft: 8 }}>
              Clear filter
            </button>
          )}
        </div>

        {loading ? (
          <p>Loading reservations...</p>
        ) : (
          <AdminReservationList reservations={reservations} onChanged={fetchReservations} />
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;