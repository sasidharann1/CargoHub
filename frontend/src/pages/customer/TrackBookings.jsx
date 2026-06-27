import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { ArrowLeft, Truck, MapPin, Calendar } from 'lucide-react';

const statusSteps = ['Pending', 'Approved', 'Driver Assigned', 'On Route', 'Pickup Completed', 'In Transit', 'Delivered', 'Completed'];

const TrackBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/mybookings');
        setBookings(res.data);
      } catch {
        // offline fallback
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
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

  const getStepIndex = (status) => {
    if (status === 'Rejected') return -1;
    return statusSteps.indexOf(status);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <Link to="/dashboard" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 transition">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
        </Link>

        <h1 className="text-2xl font-extrabold text-slate-900 mb-8">My Bookings</h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center">
            <Truck className="h-16 w-16 mx-auto mb-4 text-slate-200" />
            <p className="text-lg font-semibold text-slate-500">No bookings found</p>
            <Link to="/dashboard/book" className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition hover:bg-blue-700">
              Create Your First Booking
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b._id} className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                <div
                  className="p-6 cursor-pointer hover:bg-slate-50/50 transition"
                  onClick={() => setSelected(selected === b._id ? null : b._id)}
                >
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-900">{b.vehicleType}</h3>
                      <div className="flex items-center text-sm text-slate-500 space-x-4">
                        <span className="flex items-center"><MapPin className="h-3.5 w-3.5 mr-1" />{b.pickupLocation} → {b.destination}</span>
                        <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" />{new Date(b.bookingDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold self-start ${statusColor(b.status)}`}>{b.status}</span>
                  </div>
                </div>

                {/* Expanded timeline view */}
                {selected === b._id && (
                  <div className="border-t border-slate-100 p-6 bg-slate-50/50">
                    <h4 className="text-sm font-bold text-slate-700 mb-4">Booking Timeline</h4>
                    {b.status === 'Rejected' ? (
                      <div className="text-red-600 font-semibold text-sm">This booking was rejected.</div>
                    ) : (
                      <div className="flex items-center overflow-x-auto pb-2">
                        {statusSteps.map((step, i) => {
                          const currentIdx = getStepIndex(b.status);
                          const isCompleted = i <= currentIdx;
                          const isCurrent = i === currentIdx;
                          return (
                            <React.Fragment key={step}>
                              <div className="flex flex-col items-center min-w-[80px]">
                                <div
                                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                                    isCompleted
                                      ? isCurrent
                                        ? 'bg-blue-600 border-blue-600 text-white ring-4 ring-blue-100'
                                        : 'bg-green-500 border-green-500 text-white'
                                      : 'bg-white border-slate-300 text-slate-400'
                                  }`}
                                >
                                  {isCompleted ? '✓' : i + 1}
                                </div>
                                <span className={`text-[10px] mt-1.5 text-center font-medium ${isCompleted ? 'text-slate-700' : 'text-slate-400'}`}>
                                  {step}
                                </span>
                              </div>
                              {i < statusSteps.length - 1 && (
                                <div className={`flex-1 h-0.5 min-w-[20px] ${i < currentIdx ? 'bg-green-500' : 'bg-slate-200'}`}></div>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    )}

                    {/* Additional booking info */}
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div><span className="text-slate-500">Load:</span> <span className="font-medium text-slate-700">{b.loadDescription}</span></div>
                      <div><span className="text-slate-500">Time:</span> <span className="font-medium text-slate-700">{b.bookingTime}</span></div>
                      {b.driver && <div><span className="text-slate-500">Driver:</span> <span className="font-medium text-slate-700">{b.driver.name} ({b.driver.phone})</span></div>}
                      {b.vehicle && <div><span className="text-slate-500">Vehicle:</span> <span className="font-medium text-slate-700">{b.vehicle.vehicleName}</span></div>}
                      {b.notes && <div className="sm:col-span-2"><span className="text-slate-500">Notes:</span> <span className="font-medium text-slate-700">{b.notes}</span></div>}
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

export default TrackBookings;
