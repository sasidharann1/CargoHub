import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { ClipboardList, Truck, Users, Clock, ChevronRight, Calendar, MapPin } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ bookings: 0, active: 0, vehicles: 0, drivers: 0 });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsRes, vehiclesRes, driversRes] = await Promise.all([
          api.get('/bookings'),
          api.get('/vehicles'),
          api.get('/drivers'),
        ]);
        const bookings = bookingsRes.data;
        setStats({
          bookings: bookings.length,
          active: bookings.filter((b) => !['Completed', 'Rejected'].includes(b.status)).length,
          vehicles: vehiclesRes.data.length,
          drivers: driversRes.data.length,
        });
        setRecentBookings(bookings.slice(0, 8));
      } catch {
        // offline fallback
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Fleet overview and operations management</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-50 p-3 rounded-xl"><ClipboardList className="h-6 w-6 text-blue-600" /></div>
              <div>
                <p className="text-sm text-slate-500">Total Bookings</p>
                <p className="text-3xl font-extrabold text-slate-900">{stats.bookings}</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center space-x-4">
              <div className="bg-orange-50 p-3 rounded-xl"><Clock className="h-6 w-6 text-orange-600" /></div>
              <div>
                <p className="text-sm text-slate-500">Active Bookings</p>
                <p className="text-3xl font-extrabold text-slate-900">{stats.active}</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center space-x-4">
              <div className="bg-green-50 p-3 rounded-xl"><Truck className="h-6 w-6 text-green-600" /></div>
              <div>
                <p className="text-sm text-slate-500">Vehicles</p>
                <p className="text-3xl font-extrabold text-slate-900">{stats.vehicles}</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center space-x-4">
              <div className="bg-violet-50 p-3 rounded-xl"><Users className="h-6 w-6 text-violet-600" /></div>
              <div>
                <p className="text-sm text-slate-500">Drivers</p>
                <p className="text-3xl font-extrabold text-slate-900">{stats.drivers}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <Link to="/admin/vehicles" className="flex items-center justify-between bg-white border border-slate-100 rounded-xl p-5 hover:shadow-md transition group">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-50 p-2.5 rounded-lg"><Truck className="h-5 w-5 text-blue-600" /></div>
              <span className="font-semibold text-slate-800">Manage Vehicles</span>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-blue-500 transition" />
          </Link>
          <Link to="/admin/drivers" className="flex items-center justify-between bg-white border border-slate-100 rounded-xl p-5 hover:shadow-md transition group">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-50 p-2.5 rounded-lg"><Users className="h-5 w-5 text-orange-600" /></div>
              <span className="font-semibold text-slate-800">Manage Drivers</span>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-orange-500 transition" />
          </Link>
          <Link to="/admin/bookings" className="flex items-center justify-between bg-white border border-slate-100 rounded-xl p-5 hover:shadow-md transition group">
            <div className="flex items-center space-x-3">
              <div className="bg-green-50 p-2.5 rounded-lg"><ClipboardList className="h-5 w-5 text-green-600" /></div>
              <span className="font-semibold text-slate-800">Manage Bookings</span>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-green-500 transition" />
          </Link>
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-900">Recent Bookings</h2>
            <Link to="/admin/bookings" className="text-sm text-blue-600 font-semibold hover:text-blue-700 transition">View All →</Link>
          </div>
          {loading ? (
            <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div></div>
          ) : recentBookings.length === 0 ? (
            <div className="p-12 text-center text-slate-400">No bookings recorded yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left">
                    <th className="px-6 py-3 font-semibold text-slate-600">Customer</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">Vehicle Type</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">Route</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">Date</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((b) => (
                    <tr key={b._id} className="border-t border-slate-50 hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-medium text-slate-900">{b.customerName}</td>
                      <td className="px-6 py-4 text-slate-600">{b.vehicleType}</td>
                      <td className="px-6 py-4 text-slate-600 text-xs">{b.pickupLocation} → {b.destination}</td>
                      <td className="px-6 py-4 text-slate-600">{new Date(b.bookingDate).toLocaleDateString()}</td>
                      <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor(b.status)}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
