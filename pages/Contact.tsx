import React from 'react';
import { Phone, Instagram, MapPin, Clock, Calendar, Mail, MessageCircle } from 'lucide-react';
import Button from '../components/Button';
import { COMPANY_PHONE, COMPANY_INSTAGRAM } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col w-full bg-gray-50">
      {/* Hero */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h1 className="text-4xl font-heading font-bold mb-4 text-gray-900">Let's Start Your Real Estate Journey</h1>
          <p className="text-xl text-gray-600">
            Whether you're buying, selling, or renting, our team is ready to assist you. Get in touch today.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
            
            {/* Contact Form */}
            <div className="w-full lg:w-3/5 bg-white p-8 md:p-10 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Send us a message</h2>
              <form data-landingsite-contact-form>
                <div className="mb-6">
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Full Name <span className="text-rose-primary">*</span></label>
                  <input type="text" id="name" required className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-rose-primary focus:ring-1 focus:ring-rose-primary transition-colors" placeholder="John Doe" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email Address <span className="text-rose-primary">*</span></label>
                    <input type="email" id="email" required className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-rose-primary focus:ring-1 focus:ring-rose-primary transition-colors" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                    <input type="tel" id="phone" className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-rose-primary focus:ring-1 focus:ring-rose-primary transition-colors" placeholder="+233..." />
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="interest" className="block text-gray-700 font-semibold mb-2">I'm interested in...</label>
                  <div className="relative">
                    <select id="interest" className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-rose-primary focus:ring-1 focus:ring-rose-primary transition-colors appearance-none bg-white">
                      <option>Luxury Purchase</option>
                      <option>Long-term Rental</option>
                      <option>Airbnb Booking</option>
                      <option>General Inquiry</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Message <span className="text-rose-primary">*</span></label>
                  <textarea id="message" required rows={5} className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-rose-primary focus:ring-1 focus:ring-rose-primary transition-colors" placeholder="How can we help you?"></textarea>
                </div>

                <Button type="submit" fullWidth className="py-4 text-lg">Send Message</Button>
              </form>
            </div>

            {/* Info Sidebar */}
            <div className="w-full lg:w-2/5 space-y-8">
              
              {/* Contact Info Card */}
              <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-rose-primary">
                <h3 className="text-xl font-bold mb-6 text-gray-800">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center mr-4 shrink-0 text-rose-primary">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">Call Us</p>
                      <p className="text-rose-primary font-medium text-lg">{COMPANY_PHONE}</p>
                      <p className="text-xs text-gray-500">Available Mon-Sat, 9AM-6PM</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center mr-4 shrink-0 text-rose-primary">
                      <Instagram size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">Follow Us</p>
                      <p className="text-rose-primary font-medium">{COMPANY_INSTAGRAM}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-800 flex items-center mb-4">
                    <Clock size={18} className="mr-2 text-gray-400" /> Office Hours
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 6:00 PM</span></li>
                    <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 4:00 PM</span></li>
                    <li className="flex justify-between text-rose-500"><span>Sunday</span> <span>Closed</span></li>
                  </ul>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center relative overflow-hidden group">
                 <img src="https://picsum.photos/600/400?random=map" alt="Map Location" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500" />
                 <div className="relative z-10 bg-white/90 p-4 rounded shadow-lg text-center">
                   <MapPin className="mx-auto text-rose-primary mb-2" />
                   <span className="font-bold text-gray-800">Visit Our Office</span>
                   <p className="text-xs text-gray-600">Accra, Ghana</p>
                 </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 gap-4">
                 <button className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow border border-gray-100 transition-all text-gray-700 font-semibold group">
                    <Calendar className="mr-3 text-rose-primary group-hover:scale-110 transition-transform" /> Schedule a Viewing
                 </button>
                 <button className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow border border-gray-100 transition-all text-gray-700 font-semibold group">
                    <Mail className="mr-3 text-rose-primary group-hover:scale-110 transition-transform" /> Get Property Updates
                 </button>
                 <button className="flex items-center justify-center p-4 bg-green-50 rounded-lg shadow-sm hover:shadow border border-green-100 transition-all text-forest-primary font-semibold group">
                    <MessageCircle className="mr-3 text-forest-primary group-hover:scale-110 transition-transform" /> Chat on WhatsApp
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;