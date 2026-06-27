import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { ArrowLeft, CheckCircle, XCircle, UserPlus, ChevronDown, ChevronUp } from 'lucide-react';

const statusOptions = ['Pending', 'Approved', 'Driver Assigned', 'On Route', 'Pickup Completed', 'In Transit', 'Delivered', 'Completed', 'Rejected'];

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  const fetchData = async () => {
    try {
      const [bookingsRes, driversRes, vehiclesRes] = await Promise.all([
        api.get('/bookings'),
        api.get('/drivers'),
        api.get('/vehicles'),
      ]);
      setBookings(bookingsRes.data);
      setDrivers(driversRes.data);
      setVehicles(vehiclesRes.data);
    } catch { /* offline */ } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const updateBooking = async (id, data) => {
    try {
      await api.put(`/bookings/${id}`, data);
      fetchData();
    } catch { /* err */ }
  };

  const statusColor = (status) => {
    const map = {
      Pending: 'bg-yellow-100 text-yellow-700',
      Approved: 'bg-blue-100 text-blue-700',
      'Driver Assigned': 'bg-indigo-100 text-indigo-700',
      'On Route': 'bg-purple-100 text-purple-700',
      'Pickup Completed': 'bg-cyan-100 text-cyan-700',
      'In Transit': 'bg-orange-100 text-orange-700',
      Delivered: 'bg-green-100 text-green-700',
      Completed: 'bg-green-200 text-green-800',
      Rejected: 'bg-red-100 text-red-700',
    };
    return map[status] || 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Link to="/admin" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 transition">
          <ArrowLeft className="h-4 w-4 mr-2" /> Admin Dashboard
        </Link>

        <h1 className="text-2xl font-extrabold text-slate-900 mb-8">Manage Bookings</h1>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div></div>
        ) : bookings.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center text-slate-400">
            <p className="text-lg font-semibold">No bookings to manage</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b._id} className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                {/* Row Header */}
                <div
                  className="p-5 cursor-pointer hover:bg-slate-50/50 transition flex justify-between items-start gap-4"
                  onClick={() => setExpandedId(expandedId === b._id ? null : b._id)}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-slate-900">{b.customerName}</h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColor(b.status)}`}>{b.status}</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{b.vehicleType} &middot; {b.pickupLocation} → {b.destination} &middot; {new Date(b.bookingDate).toLocaleDateString()}</p>
                  </div>
                  {expandedId === b._id ? <ChevronUp className="h-5 w-5 text-slate-400 shrink-0" /> : <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />}
                </div>

                {/* Expanded Panel */}
                {expandedId === b._id && (
                  <div className="border-t border-slate-100 p-6 bg-slate-50/50 space-y-6">
                    {/* Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-500">Phone:</span>
                        <span className="font-medium text-slate-700">{b.phone}</span>
                        <a
                          href={`https://wa.me/${b.phone}?text=${encodeURIComponent(
                            `Hello ${b.customerName}, regarding your CargoHub booking from ${b.pickupLocation} to ${b.destination} on ${new Date(b.bookingDate).toLocaleDateString()}...`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 hover:text-green-700 transition"
                          title="Message customer on WhatsApp"
                        >
                          <svg className="h-4 w-4 fill-current inline" viewBox="0 0 24 24">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.852.002-2.63-1.023-5.101-2.887-6.968C16.582 1.967 14.11 0.941 11.993 0.941c-5.43 0-9.851 4.417-9.854 9.848-.001 2.022.52 3.991 1.507 5.704L2.614 20.3l3.968-.962c.004-.002.008-.002.012-.002zM17.15 13.9c-.28-.14-1.656-.817-1.913-.91-.256-.094-.443-.14-.63.14-.186.28-.72.91-.88 1.096-.164.186-.327.21-.607.07-.28-.14-1.184-.437-2.257-1.393-.835-.745-1.398-1.666-1.562-1.947-.164-.28-.018-.43.122-.57.126-.127.28-.327.42-.49.14-.164.187-.28.28-.467.094-.187.047-.35-.023-.49-.07-.14-.63-1.517-.863-2.078-.227-.547-.457-.473-.63-.482-.162-.008-.349-.01-.536-.01-.187 0-.49.07-.747.35-.257.28-.98.958-.98 2.336s1.005 2.709 1.145 2.9c.14.187 1.977 3.018 4.79 4.23.67.289 1.192.462 1.6.593.674.214 1.287.184 1.77.112.54-.08 1.656-.677 1.89-1.332.233-.655.233-1.216.163-1.332-.07-.116-.256-.186-.537-.326z"/>
                          </svg>
                        </a>
                      </div>
                      <div><span className="text-slate-500">Time:</span> <span className="font-medium text-slate-700">{b.bookingTime}</span></div>
                      <div><span className="text-slate-500">Load:</span> <span className="font-medium text-slate-700">{b.loadDescription}</span></div>
                      {b.notes && <div className="sm:col-span-2 lg:col-span-3"><span className="text-slate-500">Notes:</span> <span className="font-medium text-slate-700">{b.notes}</span></div>}
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                      {/* Status Update */}
                      <div className="flex-1 min-w-[200px]">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Update Status</label>
                        <select
                          value={b.status}
                          onChange={(e) => updateBooking(b._id, { status: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        >
                          {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>

                      {/* Assign Vehicle */}
                      <div className="flex-1 min-w-[200px]">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Assign Vehicle</label>
                        <select
                          value={b.vehicle?._id || ''}
                          onChange={(e) => updateBooking(b._id, { vehicleId: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        >
                          <option value="">None</option>
                          {vehicles.map((v) => <option key={v._id} value={v._id}>{v.vehicleName} ({v.registrationNumber})</option>)}
                        </select>
                      </div>

                      {/* Assign Driver */}
                      <div className="flex-1 min-w-[200px]">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Assign Driver</label>
                        <select
                          value={b.driver?._id || ''}
                          onChange={(e) => updateBooking(b._id, { driverId: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        >
                          <option value="">None</option>
                          {drivers.map((d) => <option key={d._id} value={d._id}>{d.name} ({d.licenseNumber})</option>)}
                        </select>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex gap-3 flex-wrap">
                      {b.status === 'Pending' && (
                        <>
                          <button
                            onClick={() => updateBooking(b._id, { status: 'Approved' })}
                            className="flex items-center space-x-1.5 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                          >
                            <CheckCircle className="h-4 w-4" /><span>Approve</span>
                          </button>
                          <button
                            onClick={() => updateBooking(b._id, { status: 'Rejected' })}
                            className="flex items-center space-x-1.5 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                          >
                            <XCircle className="h-4 w-4" /><span>Reject</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageBookings;
