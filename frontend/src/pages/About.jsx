import React from 'react';
import { Target, Eye, Truck, Users, Award, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 via-slate-900 to-slate-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            About <span className="text-orange-400">CargoHub</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            CargoHub is a technology-powered logistics platform bridging the gap between traditional transport operators and modern digital convenience. We make heavy vehicle booking as easy as ordering food online.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
          <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
            <Target className="h-7 w-7 text-blue-600" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Our Mission</h2>
          <p className="text-slate-600 leading-relaxed">
            To digitize and organize traditional transport operations — from bore drilling rigs and water tankers to construction freight — providing seamless online booking, real-time tracking, and transparent driver assignment for businesses and individuals across India.
          </p>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
          <div className="bg-orange-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
            <Eye className="h-7 w-7 text-orange-600" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Our Vision</h2>
          <p className="text-slate-600 leading-relaxed">
            To become the #1 logistics aggregator for non-commercial heavy vehicles, empowering fleet owners, independent drivers, and construction companies with a unified booking and management system.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '12,000+', label: 'Bookings Completed', icon: TrendingUp },
              { value: '150+', label: 'Fleet Vehicles', icon: Truck },
              { value: '80+', label: 'Registered Drivers', icon: Users },
              { value: '99.2%', label: 'Satisfaction Rate', icon: Award },
            ].map((stat) => {
              const IconComp = stat.icon;
              return (
                <div key={stat.label} className="space-y-2">
                  <IconComp className="h-8 w-8 mx-auto text-orange-300" />
                  <span className="text-3xl sm:text-4xl font-extrabold block">{stat.value}</span>
                  <span className="text-blue-200 text-sm font-medium">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fleet Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">Our Fleet</h2>
          <p className="text-slate-500 mt-2">Serving diverse logistics needs across multiple vehicle categories.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'Bore Lorries', count: '25+ Rigs', desc: 'Deep borewell drilling and rig transport vehicles with heavy-duty capacity.' },
            { name: 'Water Tankers', count: '40+ Tankers', desc: 'From 5,000L to 20,000L capacity for potable and construction water delivery.' },
            { name: 'Mini Trucks', count: '30+ Trucks', desc: 'Light and medium-duty transport for urban deliveries and short hauls.' },
            { name: 'Goods Trailers', count: '20+ Trailers', desc: 'Full-size trailers for container, furniture, and industrial equipment transport.' },
            { name: 'Construction Haulers', count: '15+ Haulers', desc: 'Sand, gravel, cement, bricks, and rebar logistics for construction sites.' },
            { name: 'Heavy Equipment', count: '10+ Vehicles', desc: 'Cranes, excavators, and specialized heavy machinery transport.' },
          ].map((item) => (
            <div key={item.name} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-900">{item.name}</h3>
              <span className="text-blue-600 font-semibold text-sm">{item.count}</span>
              <p className="text-slate-500 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
