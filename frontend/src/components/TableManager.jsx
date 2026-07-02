import { useState, useEffect } from 'react';
import { getTables, createTable, deleteTable } from '../services/adminService';

function TableManager() {
  const [tables, setTables] = useState([]);
  const [tableNumber, setTableNumber] = useState('');
  const [capacity, setCapacity] = useState('');
  const [error, setError] = useState('');

  const fetchTables = async () => {
    const data = await getTables();
    setTables(data);
  };

  useEffect(() => {
    fetchTables();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createTable(Number(tableNumber), Number(capacity));
      setTableNumber('');
      setCapacity('');
      fetchTables();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create table');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this table?')) return;
    try {
      await deleteTable(id);
      fetchTables();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete table');
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: 20, borderRadius: 8, marginBottom: 24 }}>
      <h3>Manage Tables</h3>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          type="number"
          placeholder="Table #"
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
          required
          style={{ padding: 8, width: 100 }}
        />
        <input
          type="number"
          placeholder="Capacity"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          required
          style={{ padding: 8, width: 100 }}
        />
        <button type="submit">Add Table</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {tables.map((t) => (
          <div
            key={t._id}
            style={{ border: '1px solid #ccc', padding: 10, borderRadius: 6 }}
          >
            Table {t.tableNumber} — seats {t.capacity}{' '}
            <button onClick={() => handleDelete(t._id)} style={{ marginLeft: 6 }}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TableManager;