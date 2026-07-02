import api from './api';

export const createReservation = async (date, timeSlot, guests) => {
  const res = await api.post('/reservations', { date, timeSlot, guests });
  return res.data;
};

export const getMyReservations = async () => {
  const res = await api.get('/reservations/my');
  return res.data;
};

export const cancelReservation = async (id) => {
  const res = await api.delete(`/reservations/${id}`);
  return res.data;
};