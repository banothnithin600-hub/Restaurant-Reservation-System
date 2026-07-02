import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMyReservations } from '../services/reservationService';
import ReservationForm from '../components/ReservationForm';
import ReservationList from '../components/ReservationList';

function Dashboard() {
  const { user, logout } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const data = await getMyReservations();
      setReservations(data);
    } catch (err) {
      console.error('Failed to load reservations', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Welcome, {user?.name}</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <ReservationForm onReservationCreated={fetchReservations} />

      {loading ? <p>Loading reservations...</p> : (
        <ReservationList reservations={reservations} onCancelled={fetchReservations} />
      )}
    </div>
  );
}

export default Dashboard;