import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Clock, Compass, Star, ChevronRight, Truck, Droplet, Fuel, Package, Hammer } from 'lucide-react';

const Home = () => {
  const serviceCategories = [
    {
      title: 'Bore Lorry Services',
      desc: 'Heavy duty rig borewell drilling and installation transport.',
      icon: Hammer,
      bg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Water Tanker Services',
      desc: 'Potable and construction water tankers from 5,000 to 20,000 Litres.',
      icon: Droplet,
      bg: 'bg-cyan-50',
      iconColor: 'text-cyan-600',
    },
    {
      title: 'Goods Transport',
      desc: 'Deliver containers, boxed freight, and commercial cargo anywhere.',
      icon: Package,
      bg: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      title: 'Construction Logistics',
      desc: 'Transport aggregate material, bricks, cement, and steel bars.',
      icon: Truck,
      bg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
              <span className="text-sm font-semibold text-blue-300">Live Logistics & Fleet Tracking</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none">
              Smart Logistics, <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Simplified
              </span>
            </h1>
            <p className="text-lg text-slate-300 max-w-lg mx-auto lg:mx-0">
              Digitizing traditional transport operations. Book bore lorries, water tankers, goods transport, and heavy machinery instantly with transparent status tracking.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link
                to="/register"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition transform hover:-translate-y-0.5 text-center"
              >
                Book a Vehicle Now
              </Link>
              <Link
                to="/services"
                className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-4 rounded-xl text-lg font-bold transition text-center"
              >
                Explore Services
              </Link>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="w-full h-96 bg-blue-600/10 rounded-3xl border border-blue-500/20 overflow-hidden shadow-2xl relative flex items-center justify-center">
              {/* Graphic background */}
              <div className="absolute inset-0 bg-grid-white/[0.02]"></div>
              <div className="relative z-10 text-center space-y-6 px-8">
                <Truck className="h-28 w-28 text-orange-400 mx-auto drop-shadow-lg" />
                <h3 className="text-2xl font-bold text-white">CargoHub Premium Fleet</h3>
                <p className="text-slate-400 text-sm max-w-sm">
                  Access checked driver logs, heavy load trailers, water tankers, and industrial logistics vehicles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Professional Transport Solutions
          </h2>
          <p className="text-slate-500">
            Choose from our specialized vehicle categories tailored to handle construction, commercial cargo, fluid transportation, or drilling projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceCategories.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`${item.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-6`}>
                  <IconComp className={`h-6 w-6 ${item.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm mb-4 leading-relaxed">{item.desc}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-sm transition"
                >
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Why Traditional Shippers <br />Choose CargoHub
            </h2>
            <p className="text-slate-600">
              Traditional freight operations rely on phone logs and manual driver callbacks. CargoHub digitizes the process for transparency, safety, and reliability.
            </p>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-500 text-white p-3 rounded-lg mt-1 shrink-0">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Verified Fleet & Drivers</h4>
                  <p className="text-slate-500 text-sm">Every vehicle is verified and registration number is logged. All drivers carry legal permits.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-orange-500 text-white p-3 rounded-lg mt-1 shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Real-Time Booking Status</h4>
                  <p className="text-slate-500 text-sm">Track your shipment timeline live (Pending → Driver Assigned → In Transit → Delivered).</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-blue-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl"></div>
            <h3 className="text-2xl font-bold mb-6">Our Operations in Numbers</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <span className="text-4xl font-extrabold text-orange-400">12k+</span>
                <p className="text-slate-300 text-sm font-medium">Successful Trips</p>
              </div>
              <div className="space-y-1">
                <span className="text-4xl font-extrabold text-orange-400">150+</span>
                <p className="text-slate-300 text-sm font-medium">Active Lorries & Tankers</p>
              </div>
              <div className="space-y-1">
                <span className="text-4xl font-extrabold text-orange-400">99.2%</span>
                <p className="text-slate-300 text-sm font-medium">On-Time Deliveries</p>
              </div>
              <div className="space-y-1">
                <span className="text-4xl font-extrabold text-orange-400">100%</span>
                <p className="text-slate-300 text-sm font-medium">Digitized Bookings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900">What Our Partners Say</h2>
          <p className="text-slate-500 mt-2">Hear from builders, builders, and logistics coordinators using CargoHub.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Arjun Mehta',
              role: 'Project Manager, Apex Infra',
              text: 'CargoHub made booking construction materials logistics simple. Before, we spent hours calling agents. Now, it takes 2 minutes.',
            },
            {
              name: 'Sarah Dsouza',
              role: 'Proprietor, AquaPure Industries',
              text: 'We order water tankers daily. CargoHub has solved driver assignment issues. The status timeline keeps our billing transparent.',
            },
            {
              name: 'Rajesh K.',
              role: 'Distributor, RK Enterprises',
              text: 'Reliable service and clean interface. Being able to track driver contact info on route is extremely useful for our loaders.',
            },
          ].map((t, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm space-y-4">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 text-sm italic">"{t.text}"</p>
              <div>
                <h4 className="font-bold text-slate-900">{t.name}</h4>
                <p className="text-xs text-slate-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
