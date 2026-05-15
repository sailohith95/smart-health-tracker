// FILE: client/src/pages/AddRecord.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { FiSave, FiArrowLeft, FiDroplet, FiZap, FiNavigation, FiClock, FiFileText, FiCalendar } from 'react-icons/fi';

const workoutTypes = ['None', 'Running', 'Walking', 'Cycling', 'Swimming', 'Yoga', 'Gym', 'HIIT', 'Sports', 'Other'];

const AddRecord = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchingRecord, setFetchingRecord] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    calories: '', waterIntake: '', steps: '', workoutType: 'None', workoutMinutes: '', notes: '',
  });

  useEffect(() => {
    if (isEditing) {
      const fetchRecord = async () => {
        setFetchingRecord(true);
        try {
          const response = await api.get('/api/records');
          const record = response.data.find((r) => r._id === id);
          if (record) {
            setFormData({
              date: new Date(record.date).toISOString().split('T')[0],
              calories: record.calories?.toString() || '',
              waterIntake: record.waterIntake?.toString() || '',
              steps: record.steps?.toString() || '',
              workoutType: record.workoutType || 'None',
              workoutMinutes: record.workoutMinutes?.toString() || '',
              notes: record.notes || '',
            });
          } else { setError('Record not found'); }
        } catch (err) { setError('Failed to fetch record'); }
        finally { setFetchingRecord(false); }
      };
      fetchRecord();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
    if (success) setSuccess('');
  };

  const validate = () => {
    if (!formData.date) return 'Date is required';
    if (formData.calories && (isNaN(Number(formData.calories)) || Number(formData.calories) < 0)) return 'Calories must be non-negative';
    if (formData.waterIntake && (isNaN(Number(formData.waterIntake)) || Number(formData.waterIntake) < 0)) return 'Water must be non-negative';
    if (formData.steps && (isNaN(Number(formData.steps)) || Number(formData.steps) < 0)) return 'Steps must be non-negative';
    if (formData.workoutMinutes && (isNaN(Number(formData.workoutMinutes)) || Number(formData.workoutMinutes) < 0)) return 'Workout must be non-negative';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) { setError(validationError); return; }
    setLoading(true); setError(''); setSuccess('');
    const payload = {
      date: formData.date, calories: Number(formData.calories) || 0,
      waterIntake: Number(formData.waterIntake) || 0, steps: Number(formData.steps) || 0,
      workoutType: formData.workoutType, workoutMinutes: Number(formData.workoutMinutes) || 0,
      notes: formData.notes.trim(),
    };
    try {
      if (isEditing) { await api.put(`/api/records/${id}`, payload); setSuccess('Record updated!'); }
      else { await api.post('/api/records', payload); setSuccess('Record added!'); }
      setTimeout(() => navigate('/dashboard'), 1200);
    } catch (err) { setError(err.response?.data?.message || 'Failed to save record'); }
    finally { setLoading(false); }
  };

  const inputClass = 'w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="pt-16 lg:pl-64">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button onClick={() => navigate(-1)} className="p-2 rounded-lg text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors"><FiArrowLeft size={20} /></button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{isEditing ? 'Edit Health Record' : 'Add Health Record'}</h1>
              <p className="text-sm text-gray-500 mt-1">{isEditing ? 'Update your health data' : 'Log your daily health metrics'}</p>
            </div>
          </div>
          {fetchingRecord ? <Loader message="Loading record..." /> : (
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8 animate-fadeIn">
              {error && <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">{error}</div>}
              {success && <div className="mb-6 px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-lg">{success}</div>}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="date" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5"><FiCalendar size={16} className="text-gray-400" />Date</label>
                  <input id="date" name="date" type="date" value={formData.date} onChange={handleChange} className={inputClass} required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="calories" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5"><FiZap size={16} className="text-orange-400" />Calories (kcal)</label>
                    <input id="calories" name="calories" type="number" min="0" value={formData.calories} onChange={handleChange} placeholder="e.g. 2000" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="waterIntake" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5"><FiDroplet size={16} className="text-blue-400" />Water Intake (ml)</label>
                    <input id="waterIntake" name="waterIntake" type="number" min="0" value={formData.waterIntake} onChange={handleChange} placeholder="e.g. 2500" className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="steps" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5"><FiNavigation size={16} className="text-emerald-400" />Steps</label>
                    <input id="steps" name="steps" type="number" min="0" value={formData.steps} onChange={handleChange} placeholder="e.g. 8000" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="workoutMinutes" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5"><FiClock size={16} className="text-purple-400" />Workout (min)</label>
                    <input id="workoutMinutes" name="workoutMinutes" type="number" min="0" value={formData.workoutMinutes} onChange={handleChange} placeholder="e.g. 45" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="workoutType" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">🏋️ Workout Type</label>
                  <select id="workoutType" name="workoutType" value={formData.workoutType} onChange={handleChange} className={`${inputClass} bg-white`}>
                    {workoutTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="notes" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5"><FiFileText size={16} className="text-gray-400" />Notes</label>
                  <textarea id="notes" name="notes" rows={3} value={formData.notes} onChange={handleChange} placeholder="How did you feel today?" className={`${inputClass} resize-none`} />
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <button type="submit" disabled={loading} className="flex-1 sm:flex-none px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 flex items-center justify-center gap-2">
                    <FiSave size={18} />{loading ? 'Saving...' : isEditing ? 'Update Record' : 'Save Record'}
                  </button>
                  <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 text-gray-600 bg-gray-100 font-medium rounded-lg hover:bg-gray-200 transition-colors">Cancel</button>
                </div>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AddRecord;
