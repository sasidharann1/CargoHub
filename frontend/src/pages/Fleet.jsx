import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Truck, CheckCircle, XCircle } from 'lucide-react';

const defaultFleet = [
  { _id: '1', vehicleName: 'Tata 407 Mini Truck', vehicleType: 'Mini Truck', capacity: '2.5 Ton', availability: true, registrationNumber: 'KA-01-AB-1234' },
  { _id: '2', vehicleName: 'Ashok Leyland Water Tanker', vehicleType: 'Water Tanker', capacity: '10,000 Litres', availability: true, registrationNumber: 'KA-02-CD-5678' },
  { _id: '3', vehicleName: 'PRD Bore Lorry Rig', vehicleType: 'Bore Lorry', capacity: '300ft Depth', availability: false, registrationNumber: 'KA-03-EF-9012' },
  { _id: '4', vehicleName: 'BharatBenz 1617 Goods Carrier', vehicleType: 'Goods Transport', capacity: '16 Ton', availability: true, registrationNumber: 'KA-04-GH-3456' },
  { _id: '5', vehicleName: 'Eicher Pro Sand Tipper', vehicleType: 'Construction Material Transport', capacity: '12 Ton', availability: true, registrationNumber: 'KA-05-IJ-7890' },
  { _id: '6', vehicleName: 'JCB Backhoe Loader', vehicleType: 'Heavy Vehicle Rental', capacity: 'N/A', availability: false, registrationNumber: 'KA-06-KL-2345' },
];

const Fleet = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await api.get('/vehicles');
        setVehicles(res.data.length > 0 ? res.data : defaultFleet);
      } catch {
        setVehicles(defaultFleet);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 via-slate-900 to-slate-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Our <span className="text-orange-400">Fleet</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Browse our verified fleet of lorries, tankers, trucks, and heavy equipment. Check availability and book instantly.
          </p>
        </div>
      </section>

      {/* Vehicles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((v) => (
              <div
                key={v._id}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center py-10">
                  <Truck className="h-20 w-20 text-blue-400 opacity-60" />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">{v.vehicleName}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full">
                      {v.vehicleType}
                    </span>
                    <span className={`flex items-center text-xs font-semibold ${v.availability ? 'text-green-600' : 'text-red-500'}`}>
                      {v.availability ? <CheckCircle className="h-4 w-4 mr-1" /> : <XCircle className="h-4 w-4 mr-1" />}
                      {v.availability ? 'Available' : 'Booked'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">Capacity: <span className="font-semibold text-slate-700">{v.capacity}</span></p>
                  <p className="text-xs text-slate-400">Reg: {v.registrationNumber}</p>
                  <Link
                    to={v.availability ? '/register' : '#'}
                    className={`block text-center mt-4 px-4 py-2.5 rounded-lg text-sm font-semibold transition ${
                      v.availability
                        ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/20 hover:shadow-orange-600/30 transform hover:-translate-y-0.5'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {v.availability ? 'Book Now' : 'Currently Unavailable'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Fleet;
