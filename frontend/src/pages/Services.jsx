import React from 'react';
import { Link } from 'react-router-dom';
import { Hammer, Droplet, Package, Truck, Wrench, ChevronRight } from 'lucide-react';

const services = [
  {
    title: 'Bore Lorry Services',
    icon: Hammer,
    color: 'blue',
    desc: 'Professional borewell drilling rig transport and deployment. Our bore lorry fleet handles residential and industrial deep-bore projects with trained operators.',
    features: ['Deep bore drilling rigs', 'Residential well transport', 'Industrial boring projects', 'Trained rig operators included'],
  },
  {
    title: 'Water Tanker Services',
    icon: Droplet,
    color: 'cyan',
    desc: 'Reliable potable and non-potable water delivery via our tanker fleet. Capacities range from 5,000L to 20,000L for construction sites, events, and emergency supply.',
    features: ['5,000L–20,000L capacity', 'Potable & non-potable', 'Construction site delivery', 'Emergency water supply'],
  },
  {
    title: 'Goods Transport',
    icon: Package,
    color: 'orange',
    desc: 'Secure, insured freight transport for commercial goods, household items, and industrial equipment. Full load and part load options available.',
    features: ['Full & part load options', 'Insured cargo transport', 'Household shifting', 'E-commerce bulk freight'],
  },
  {
    title: 'Construction Material Transport',
    icon: Truck,
    color: 'amber',
    desc: 'Dedicated haulers for sand, gravel, cement, bricks, steel rebar, and other building materials. Schedule bulk deliveries for your project timelines.',
    features: ['Sand & gravel haulage', 'Cement & brick delivery', 'Steel rebar transport', 'Scheduled bulk deliveries'],
  },
  {
    title: 'Heavy Vehicle Rental',
    icon: Wrench,
    color: 'violet',
    desc: 'Rent cranes, excavators, JCBs, and specialized heavy vehicles for construction, mining, and infrastructure projects. Operators available on request.',
    features: ['Crane & excavator rental', 'JCB hire with operator', 'Mining equipment logistics', 'Long and short term leases'],
  },
];

const colorMap = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
  cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-200' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
  violet: { bg: 'bg-violet-50', text: 'text-violet-600', border: 'border-violet-200' },
};

const Services = () => {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 via-slate-900 to-slate-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Our <span className="text-orange-400">Services</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Comprehensive logistics solutions for drilling, water supply, freight, construction, and heavy vehicle needs.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {services.map((svc, idx) => {
          const IconComp = svc.icon;
          const colors = colorMap[svc.color];
          const isEven = idx % 2 === 0;

          return (
            <div
              key={svc.title}
              className={`bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Icon Side */}
              <div className={`${colors.bg} flex items-center justify-center p-12 md:w-1/3`}>
                <IconComp className={`h-24 w-24 ${colors.text} opacity-80`} />
              </div>

              {/* Content Side */}
              <div className="p-8 md:w-2/3 space-y-4">
                <h2 className="text-2xl font-extrabold text-slate-900">{svc.title}</h2>
                <p className="text-slate-600 leading-relaxed">{svc.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center text-sm text-slate-600">
                      <ChevronRight className={`h-4 w-4 ${colors.text} mr-2 shrink-0`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className="inline-flex items-center mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition transform hover:-translate-y-0.5 shadow-md"
                >
                  Book This Service
                </Link>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};

export default Services;
