import api from './api';

export const getAllReservations = async (date) => {
  const url = date ? `/reservations/admin?date=${date}` : '/reservations/admin';
  const res = await api.get(url);
  return res.data;
};

export const updateReservation = async (id, updates) => {
  const res = await api.put(`/reservations/admin/${id}`, updates);
  return res.data;
};

export const cancelReservationAdmin = async (id) => {
  const res = await api.delete(`/reservations/admin/${id}`);
  return res.data;
};

export const getTables = async () => {
  const res = await api.get('/tables');
  return res.data;
};

export const createTable = async (tableNumber, capacity) => {
  const res = await api.post('/tables', { tableNumber, capacity });
  return res.data;
};

export const deleteTable = async (id) => {
  const res = await api.delete(`/tables/${id}`);
  return res.data;
};