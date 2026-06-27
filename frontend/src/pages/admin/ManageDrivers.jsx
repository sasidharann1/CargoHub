import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { ArrowLeft, Plus, Pencil, Trash2, X } from 'lucide-react';

const ManageDrivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', licenseNumber: '', assignedVehicle: '', status: 'Available' });
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const [driversRes, vehiclesRes] = await Promise.all([api.get('/drivers'), api.get('/vehicles')]);
      setDrivers(driversRes.data);
      setVehicles(vehiclesRes.data);
    } catch { /* offline */ } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const openAdd = () => { setEditId(null); setForm({ name: '', phone: '', licenseNumber: '', assignedVehicle: '', status: 'Available' }); setShowModal(true); setError(null); };
  const openEdit = (d) => { setEditId(d._id); setForm({ name: d.name, phone: d.phone, licenseNumber: d.licenseNumber, assignedVehicle: d.assignedVehicle?._id || d.assignedVehicle || '', status: d.status }); setShowModal(true); setError(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const payload = { ...form, assignedVehicle: form.assignedVehicle || null };
    try {
      if (editId) { await api.put(`/drivers/${editId}`, payload); }
      else { await api.post('/drivers', payload); }
      setShowModal(false);
      fetchData();
    } catch (err) { setError(err.response?.data?.message || 'Operation failed.'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this driver permanently?')) return;
    try { await api.delete(`/drivers/${id}`); fetchData(); } catch { /* err */ }
  };

  const statusColor = (status) => {
    const map = { Available: 'bg-green-100 text-green-700', 'On Trip': 'bg-orange-100 text-orange-700', Inactive: 'bg-slate-100 text-slate-600' };
    return map[status] || 'bg-slate-100 text-slate-600';
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <Link to="/admin" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 transition"><ArrowLeft className="h-4 w-4 mr-2" /> Admin Dashboard</Link>

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-extrabold text-slate-900">Manage Drivers</h1>
          <button onClick={openAdd} className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-md">
            <Plus className="h-5 w-5" /><span>Add Driver</span>
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div></div>
        ) : drivers.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center text-slate-400">
            <p className="text-lg font-semibold">No drivers registered</p>
            <button onClick={openAdd} className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold">Add Your First Driver</button>
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-slate-50 text-left">
                  <th className="px-6 py-3 font-semibold text-slate-600">Name</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Phone</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">License No.</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Assigned Vehicle</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Status</th>
                  <th className="px-6 py-3 font-semibold text-slate-600">Actions</th>
                </tr></thead>
                <tbody>
                  {drivers.map((d) => (
                    <tr key={d._id} className="border-t border-slate-50 hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-medium text-slate-900">{d.name}</td>
                      <td className="px-6 py-4 text-slate-600">{d.phone}</td>
                      <td className="px-6 py-4 text-slate-600 font-mono text-xs">{d.licenseNumber}</td>
                      <td className="px-6 py-4 text-slate-600">{d.assignedVehicle?.vehicleName || '—'}</td>
                      <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor(d.status)}`}>{d.status}</span></td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <button onClick={() => openEdit(d)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"><Pencil className="h-4 w-4" /></button>
                          <button onClick={() => handleDelete(d._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"><Trash2 className="h-4 w-4" /></button>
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
              <h2 className="text-xl font-bold text-slate-900 mb-6">{editId ? 'Edit Driver' : 'Add New Driver'}</h2>
              {error && <div className="mb-4 bg-red-50 text-red-700 border border-red-200 px-4 py-3 rounded-lg text-sm">{error}</div>}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-sm font-semibold text-slate-700 mb-1">Phone</label>
                    <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" /></div>
                  <div><label className="block text-sm font-semibold text-slate-700 mb-1">License No.</label>
                    <input type="text" required value={form.licenseNumber} onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" /></div>
                </div>
                <div><label className="block text-sm font-semibold text-slate-700 mb-1">Assign Vehicle <span className="text-slate-400 font-normal">(optional)</span></label>
                  <select value={form.assignedVehicle} onChange={(e) => setForm({ ...form, assignedVehicle: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white">
                    <option value="">None</option>
                    {vehicles.map((v) => <option key={v._id} value={v._id}>{v.vehicleName} ({v.registrationNumber})</option>)}
                  </select></div>
                <div><label className="block text-sm font-semibold text-slate-700 mb-1">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white">
                    <option value="Available">Available</option>
                    <option value="On Trip">On Trip</option>
                    <option value="Inactive">Inactive</option>
                  </select></div>
                <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold shadow-md transition">{editId ? 'Update Driver' : 'Add Driver'}</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageDrivers;
