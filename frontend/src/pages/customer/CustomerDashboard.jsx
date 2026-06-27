import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';
import { Truck, ClipboardList, Clock, CheckCircle, User as UserIcon, Plus, Bell, LogOut } from 'lucide-react';

const CustomerDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/mybookings');
        setBookings(res.data);
      } catch {
        // API may not be available
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const activeBookings = bookings.filter((b) => !['Completed', 'Rejected'].includes(b.status));
  const completedBookings = bookings.filter((b) => b.status === 'Completed');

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
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Welcome, <span className="text-blue-600">{user?.name || 'Customer'}</span>
            </h1>
            <p className="text-slate-500 text-sm mt-1">Manage your bookings and vehicle requests</p>
          </div>
          <Link
            to="/dashboard/book"
            className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl font-semibold shadow-md transition transform hover:-translate-y-0.5"
          >
            <Plus className="h-5 w-5" />
            <span>Book Vehicle</span>
          </Link>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-50 p-3 rounded-xl"><ClipboardList className="h-6 w-6 text-blue-600" /></div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Bookings</p>
                <p className="text-2xl font-extrabold text-slate-900">{bookings.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center space-x-4">
              <div className="bg-orange-50 p-3 rounded-xl"><Clock className="h-6 w-6 text-orange-600" /></div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Active Bookings</p>
                <p className="text-2xl font-extrabold text-slate-900">{activeBookings.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center space-x-4">
              <div className="bg-green-50 p-3 rounded-xl"><CheckCircle className="h-6 w-6 text-green-600" /></div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Completed</p>
                <p className="text-2xl font-extrabold text-slate-900">{completedBookings.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <Link to="/dashboard/book" className="bg-white border border-slate-100 rounded-xl p-4 text-center hover:shadow-md transition group">
            <Truck className="h-8 w-8 mx-auto text-blue-500 group-hover:text-blue-600" />
            <p className="text-sm font-semibold text-slate-700 mt-2">Book Vehicle</p>
          </Link>
          <Link to="/dashboard/bookings" className="bg-white border border-slate-100 rounded-xl p-4 text-center hover:shadow-md transition group">
            <ClipboardList className="h-8 w-8 mx-auto text-orange-500 group-hover:text-orange-600" />
            <p className="text-sm font-semibold text-slate-700 mt-2">My Bookings</p>
          </Link>
          <Link to="/dashboard/profile" className="bg-white border border-slate-100 rounded-xl p-4 text-center hover:shadow-md transition group">
            <UserIcon className="h-8 w-8 mx-auto text-violet-500 group-hover:text-violet-600" />
            <p className="text-sm font-semibold text-slate-700 mt-2">My Profile</p>
          </Link>
          <div className="bg-white border border-slate-100 rounded-xl p-4 text-center hover:shadow-md transition group cursor-pointer">
            <Bell className="h-8 w-8 mx-auto text-amber-500 group-hover:text-amber-600" />
            <p className="text-sm font-semibold text-slate-700 mt-2">Notifications</p>
          </div>
        </div>

        {/* Recent Active Bookings */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-900">Recent Bookings</h2>
          </div>
          {loading ? (
            <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div></div>
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <Truck className="h-16 w-16 mx-auto mb-4 text-slate-200" />
              <p className="text-lg font-semibold">No bookings yet</p>
              <p className="text-sm mt-1">Book your first vehicle to get started!</p>
              <Link to="/dashboard/book" className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition">
                Book Now
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left">
                    <th className="px-6 py-3 font-semibold text-slate-600">Vehicle Type</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">Pickup</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">Destination</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">Date</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.slice(0, 5).map((b) => (
                    <tr key={b._id} className="border-t border-slate-50 hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-medium text-slate-900">{b.vehicleType}</td>
                      <td className="px-6 py-4 text-slate-600">{b.pickupLocation}</td>
                      <td className="px-6 py-4 text-slate-600">{b.destination}</td>
                      <td className="px-6 py-4 text-slate-600">{new Date(b.bookingDate).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor(b.status)}`}>{b.status}</span>
                      </td>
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

export default CustomerDashboard;
