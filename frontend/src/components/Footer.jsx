import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Branding */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <Truck className="h-8 w-8 text-blue-500" />
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Cargo<span className="text-orange-500">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400">
              Smart Logistics, Simplified. Your trusted platform for booking bore lorries, water tankers, mini trucks, and transport vehicles online.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400 transition">Services</Link>
              </li>
              <li>
                <Link to="/fleet" className="hover:text-blue-400 transition">Fleet Directory</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Transport Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Bore Lorry Drilling</li>
              <li>Water Tanker Delivery</li>
              <li>Goods & Freight Transport</li>
              <li>Construction Material Logistics</li>
              <li>Heavy Industrial Rentals</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <span>100 Logistics Blvd, Suite 400, Transport Metro</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                <span>+1 (800) 555-CARGO</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                <span>support@cargohub.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-slate-800 my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} CargoHub Inc. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
