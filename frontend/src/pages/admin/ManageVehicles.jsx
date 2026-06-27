import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { ArrowLeft, Plus, Pencil, Trash2, X } from 'lucide-react';

const vehicleTypes = ['Bore Lorry', 'Water Tanker', 'Goods Transport', 'Construction Material Transport', 'Heavy Vehicle Rental', 'Mini Truck', 'Other'];

const ManageVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ vehicleName: '', vehicleType: 'Mini Truck', registrationNumber: '', capacity: '', availability: true, image: '' });
  const [error, setError] = useState(null);

  const fetchVehicles = async () => {
    try {
      const res = await api.get('/vehicles');
      setVehicles(res.data);
    } catch { /* offline */ } finally { setLoading(false); }
  };

  useEffect(() => { fetchVehicles(); }, []);

  const openAdd = () => { setEditId(null); setForm({ vehicleName: '', vehicleType: 'Mini Truck', registrationNumber: '', capacity: '', availability: true, image: '' }); setShowModal(true); setError(null); };
  const openEdit = (v) => { setEditId(v._id); setForm({ vehicleName: v.vehicleName, vehicleType: v.vehicleType, registrationNumber: v.registrationNumber, capacity: v.capacity, availability: v.availability, image: v.image || '' }); setShowModal(true); setError(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (editId) {
        await api.put(`/vehicles/${editId}`, form);
      } else {
        await api.post('/vehicles', form);
      }
      setShowModal(false);
      fetchVehicles();
    } catch (err) { setError(err.response?.data?.message || 'Operation failed.'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this vehicle permanently?')) return;
    try { await api.delete(`/vehicles/${id}`); fetchVehicles(); } catch { /* err */ }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <Link to="/admin" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 transition"><ArrowLeft className="h-4 w-4 mr-2" /> Admin Dashboard</Link>

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-extrabold text-slate-900">Manage Vehicles</h1>
          <button onClick={openAdd} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-md">
            <Plus className="h-5 w-5" /><span>Add Vehicle</span>
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div></div>
        ) : vehicles.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center text-slate-400">
            <p className="text-lg font-semibold">No vehicles registered</p>
            <button onClick={openAdd} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold">Add Your First Vehicle</button>
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-slate-50 text-left">
                  <th className="px-6 py-3 font-semibold text-slate-600">Vehicle Name</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Type</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Reg. No.</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Capacity</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Status</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Actions</th>
                </tr></thead>
                <tbody>
                  {vehicles.map((v) => (
                    <tr key={v._id} className="border-t border-slate-50 hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-medium text-slate-900">{v.vehicleName}</td>
                      <td className="px-6 py-4 text-slate-600">{v.vehicleType}</td>
                      <td className="px-6 py-4 text-slate-600 font-mono text-xs">{v.registrationNumber}</td>
                      <td className="px-6 py-4 text-slate-600">{v.capacity}</td>
                      <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${v.availability ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{v.availability ? 'Available' : 'Booked'}</span></td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <button onClick={() => openEdit(v)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"><Pencil className="h-4 w-4" /></button>
                          <button onClick={() => handleDelete(v._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative">
              <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X className="h-5 w-5" /></button>
              <h2 className="text-xl font-bold text-slate-900 mb-6">{editId ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
              {error && <div className="mb-4 bg-red-50 text-red-700 border border-red-200 px-4 py-3 rounded-lg text-sm">{error}</div>}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="block text-sm font-semibold text-slate-700 mb-1">Vehicle Name</label>
                  <input type="text" required value={form.vehicleName} onChange={(e) => setForm({ ...form, vehicleName: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" /></div>
                <div><label className="block text-sm font-semibold text-slate-700 mb-1">Vehicle Type</label>
                  <select value={form.vehicleType} onChange={(e) => setForm({ ...form, vehicleType: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white">
                    {vehicleTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-sm font-semibold text-slate-700 mb-1">Reg. Number</label>
                    <input type="text" required value={form.registrationNumber} onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" /></div>
                  <div><label className="block text-sm font-semibold text-slate-700 mb-1">Capacity</label>
                    <input type="text" required value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="e.g., 10 Ton" /></div>
                </div>
                <div className="flex items-center space-x-3">
                  <input type="checkbox" id="avail" checked={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.checked })} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                  <label htmlFor="avail" className="text-sm font-medium text-slate-700">Available for booking</label>
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md transition">{editId ? 'Update Vehicle' : 'Add Vehicle'}</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageVehicles;
