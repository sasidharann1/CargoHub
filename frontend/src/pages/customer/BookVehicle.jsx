import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';
import { Send, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const vehicleTypes = ['Bore Lorry', 'Water Tanker', 'Goods Transport', 'Construction Material Transport', 'Heavy Vehicle Rental', 'Mini Truck'];

const BookVehicle = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    customerName: user?.name || '',
    phone: user?.phone || '',
    pickupLocation: '',
    destination: '',
    vehicleType: 'Mini Truck',
    bookingDate: '',
    bookingTime: '',
    loadDescription: '',
    notes: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await api.post('/bookings', form);
      const bookingData = response.data;
      
      const message = `Hello CargoHub! I have placed a new booking:\n\n` +
        `• Customer: ${bookingData.customerName}\n` +
        `• Phone: ${bookingData.phone}\n` +
        `• Vehicle: ${bookingData.vehicleType}\n` +
        `• Route: ${bookingData.pickupLocation} ➔ ${bookingData.destination}\n` +
        `• Date: ${bookingData.bookingDate}\n` +
        `• Time: ${bookingData.bookingTime}\n` +
        `• Status: Pending Approval`;
      
      const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
      
      setSuccess({ url: whatsappUrl, booking: bookingData });
      
      // Auto-open WhatsApp link in a new tab
      window.open(whatsappUrl, '_blank');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 py-12 px-4">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-xl max-w-lg w-full">
          <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <Send className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Booking Submitted!</h2>
          <p className="text-slate-500 mb-6">Your booking is pending approval. A WhatsApp notification link has been prepared.</p>
          
          <div className="bg-slate-50 rounded-2xl p-5 text-left mb-6 border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-3 border-b pb-2">Booking Details</h3>
            <div className="space-y-2 text-sm text-slate-600">
              <p><span className="font-semibold text-slate-700">Vehicle:</span> {success.booking.vehicleType}</p>
              <p><span className="font-semibold text-slate-700">Route:</span> {success.booking.pickupLocation} ➔ {success.booking.destination}</p>
              <p><span className="font-semibold text-slate-700">Schedule:</span> {new Date(success.booking.bookingDate).toLocaleDateString()} at {success.booking.bookingTime}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={success.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-green-500/20 transition transform hover:-translate-y-0.5"
            >
              Send WhatsApp Confirmation
            </a>
            <button
              onClick={() => navigate('/dashboard/bookings')}
              className="inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-6 py-3 rounded-xl transition"
            >
              Go to My Bookings
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/dashboard" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 transition">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
        </Link>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Book a Vehicle</h1>
          <p className="text-slate-500 text-sm mb-8">Fill in the details below to request a transport vehicle.</p>

          {error && (
            <div className="mb-6 bg-red-50 text-red-700 border border-red-200 px-4 py-3 rounded-lg text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Customer Name</label>
                <input type="text" name="customerName" required value={form.customerName} onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
                <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Pickup Location</label>
                <input type="text" name="pickupLocation" required value={form.pickupLocation} onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder="e.g., Warehouse, MG Road" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Destination</label>
                <input type="text" name="destination" required value={form.destination} onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder="e.g., Construction Site, JP Nagar" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Vehicle Type</label>
              <select name="vehicleType" value={form.vehicleType} onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white">
                {vehicleTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Date</label>
                <input type="date" name="bookingDate" required value={form.bookingDate} onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Time</label>
                <input type="time" name="bookingTime" required value={form.bookingTime} onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Load Description</label>
              <textarea name="loadDescription" rows="3" required value={form.loadDescription} onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                placeholder="Describe the cargo/load in detail..." />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Additional Notes <span className="text-slate-400 font-normal">(optional)</span></label>
              <textarea name="notes" rows="2" value={form.notes} onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                placeholder="Any special requirements..." />
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-600/20 transition transform hover:-translate-y-0.5 disabled:opacity-50">
              {loading ? 'Submitting Booking...' : 'Submit Booking Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookVehicle;
