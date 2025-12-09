import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Phone, Mail, MapPin } from 'lucide-react';
import { LOGO_URL, COMPANY_PHONE, COMPANY_INSTAGRAM, NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-bg-light pt-16 pb-8 border-t border-rose-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <img src={LOGO_URL} alt="Rose Garden Real Estate" className="h-16 w-auto" />
            <p className="text-gray-600 leading-relaxed">
              Turning dreams into reality. We are Ghana's premier real estate agency specializing in luxury properties, rentals, and exclusive Airbnb stays.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold text-gray-800 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link 
                    to={item.path} 
                    className="text-gray-600 hover:text-rose-primary transition-colors flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-rose-primary rounded-full mr-2"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                  <Link 
                    to="/contact" 
                    className="text-gray-600 hover:text-rose-primary transition-colors flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-rose-primary rounded-full mr-2"></span>
                    Contact
                  </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold text-gray-800 mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-rose-primary mr-3 mt-1" />
                <span className="text-gray-600">{COMPANY_PHONE}</span>
              </li>
              <li className="flex items-start">
                <Instagram className="w-5 h-5 text-rose-primary mr-3 mt-1" />
                <span className="text-gray-600">{COMPANY_INSTAGRAM}</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-rose-primary mr-3 mt-1" />
                <span className="text-gray-600">Accra, Ghana</span>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-rose-primary mr-3 mt-1" />
                <span className="text-gray-600">info@rosegardenrealestate.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-lg font-heading font-bold text-gray-800 mb-6">Stay Connected</h4>
            <p className="text-gray-600 mb-4">Subscribe to get the latest luxury listings and market updates.</p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:border-rose-primary"
              />
              <button className="w-full bg-rose-primary hover:bg-rose-hover text-white px-4 py-3 rounded font-semibold transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-rose-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2025 Rose Garden Real Estate. All rights reserved.</p>
          <p className="mt-2 md:mt-0 font-medium text-rose-primary">"Turning Dreams into Reality"</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;