// FILE: client/src/pages/History.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { FiEdit2, FiTrash2, FiClock, FiFilter } from 'react-icons/fi';

const History = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [records, setRecords] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  useEffect(() => {
    filterRecords();
  }, [records, dateFrom, dateTo]);

  const fetchRecords = async () => {
    try {
      const res = await api.get('/api/records');
      setRecords(res.data);
    } catch (err) {
      setError('Failed to load records.');
    } finally {
      setLoading(false);
    }
  };

  const filterRecords = () => {
    let result = [...records];
    if (dateFrom) result = result.filter((r) => new Date(r.date) >= new Date(dateFrom));
    if (dateTo) {
      const to = new Date(dateTo);
      to.setHours(23, 59, 59, 999);
      result = result.filter((r) => new Date(r.date) <= to);
    }
    setFiltered(result);
  };

  const handleDelete = async (recordId) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    setDeleting(recordId);
    try {
      await api.delete(`/api/records/${recordId}`);
      setRecords((prev) => prev.filter((r) => r._id !== recordId));
    } catch (err) {
      setError('Failed to delete record.');
    } finally {
      setDeleting(null);
    }
  };

  const clearFilters = () => { setDateFrom(''); setDateTo(''); };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="pt-16 lg:pl-64">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Health History</h1>
              <p className="text-sm text-gray-500 mt-1">View, filter, edit, and manage all your records</p>
            </div>
            <button onClick={() => navigate('/add-record')} className="mt-4 sm:mt-0 px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
              + Add Record
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex flex-col sm:flex-row items-end gap-4">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-600"><FiFilter size={16} /> Filters:</div>
            <div className="flex-1 flex flex-col sm:flex-row gap-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">From</label>
                <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">To</label>
                <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
              </div>
            </div>
            {(dateFrom || dateTo) && (
              <button onClick={clearFilters} className="text-sm text-primary-600 hover:underline">Clear</button>
            )}
          </div>

          {loading ? (
            <Loader message="Loading records..." />
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-sm">{error}</div>
          ) : filtered.length === 0 ? (
            <EmptyState title="No records found" message="No health records match your criteria. Add a new record to get started!" icon={FiClock} actionLabel="Add Record" onAction={() => navigate('/add-record')} />
          ) : (
            <div className="space-y-4 animate-fadeIn">
              {filtered.map((record) => (
                <div key={record._id} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">
                        {new Date(record.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      <div className="flex flex-wrap gap-3 mt-2">
                        <span className="text-xs bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full font-medium">{record.calories} kcal</span>
                        <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">{record.waterIntake} ml</span>
                        <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-medium">{record.steps} steps</span>
                        <span className="text-xs bg-purple-50 text-purple-700 px-2.5 py-1 rounded-full font-medium">{record.workoutType} · {record.workoutMinutes} min</span>
                      </div>
                      {record.notes && <p className="text-xs text-gray-400 mt-2 italic">{record.notes}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => navigate(`/edit-record/${record._id}`)} className="p-2.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Edit"><FiEdit2 size={16} /></button>
                      <button onClick={() => handleDelete(record._id)} disabled={deleting === record._id} className="p-2.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50" title="Delete"><FiTrash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
              <p className="text-xs text-gray-400 text-center pt-4">Showing {filtered.length} of {records.length} records</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default History;
