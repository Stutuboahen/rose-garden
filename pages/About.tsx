import React from 'react';
import { Target, Award, Zap, HeartHandshake } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative h-[40vh] bg-gray-900 flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop" 
            alt="Office Team" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Ghana's Trusted Real Estate Partner</h1>
          <p className="text-lg text-gray-200">
            Since our founding, Rose Garden Real Estate has been dedicated to turning dreams into reality for homeowners, investors, and renters across Ghana.
          </p>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-rose-50 p-10 rounded-2xl border border-rose-100">
              <h3 className="text-2xl font-bold text-rose-primary mb-4">Our Mission</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To provide exceptional real estate services with integrity, professionalism, and a client-first approach. We strive to simplify the complex process of buying, selling, and renting properties.
              </p>
            </div>
            <div className="bg-forest-50 p-10 rounded-2xl border border-forest-primary/20">
              <h3 className="text-2xl font-bold text-forest-primary mb-4">Our Vision</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To be Ghana's premier real estate firm, recognized for excellence, trust, and our ability to consistently connect clients with their ideal properties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-gray-800">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target size={28} />
              </div>
              <h4 className="text-xl font-bold mb-2">Integrity</h4>
              <p className="text-gray-600 text-sm">Transparent dealings in every transaction.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={28} />
              </div>
              <h4 className="text-xl font-bold mb-2">Excellence</h4>
              <p className="text-gray-600 text-sm">Quality service that exceeds expectations.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap size={28} />
              </div>
              <h4 className="text-xl font-bold mb-2">Innovation</h4>
              <p className="text-gray-600 text-sm">Modern solutions for a modern market.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-rose-100 text-rose-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <HeartHandshake size={28} />
              </div>
              <h4 className="text-xl font-bold mb-2">Trust</h4>
              <p className="text-gray-600 text-sm">Building lasting client relationships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Community */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
               <h2 className="text-3xl font-heading font-bold mb-6">Why Choose Rose Garden?</h2>
               <ul className="space-y-4">
                 {[
                   "Extensive local market knowledge",
                   "Professional photography & marketing",
                   "Expert negotiation skills",
                   "End-to-end transaction support",
                   "Legal compliance assistance"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center text-gray-700">
                     <div className="w-2 h-2 bg-rose-primary rounded-full mr-3"></div>
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
            <div className="w-full md:w-1/2 bg-gray-100 p-8 rounded-xl">
               <h3 className="text-2xl font-bold mb-4">Community Impact</h3>
               <p className="text-gray-600 mb-4">
                 We believe in giving back to the communities we serve. Rose Garden Real Estate actively participates in local development initiatives and supports housing charities in Accra.
               </p>
               <div className="h-48 bg-gray-300 rounded overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=600&auto=format&fit=crop" alt="Community" className="w-full h-full object-cover" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;