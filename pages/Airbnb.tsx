import React from 'react';
import { Wifi, Coffee, Tv, ShieldCheck } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { MOCK_PROPERTIES } from '../constants';

const Airbnb: React.FC = () => {
  const airbnbProperties = MOCK_PROPERTIES.filter(p => p.type === 'Airbnb');

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1920&auto=format&fit=crop" 
            alt="Cozy Airbnb" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Exclusive Short-Stay Experiences</h1>
          <p className="text-lg text-gray-100 mb-8 max-w-2xl mx-auto">
             From weekend getaways to extended business stays, discover fully-furnished accommodations with hotel-quality amenities and local charm.
          </p>
        </div>
      </section>

      {/* Why Book */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
           <div className="flex flex-wrap justify-center gap-8 md:gap-16">
             <div className="flex items-center space-x-3">
               <ShieldCheck className="text-gold-accent" size={24} />
               <span className="font-semibold text-gray-700">Vetted Properties</span>
             </div>
             <div className="flex items-center space-x-3">
               <div className="text-gold-accent font-bold text-xl">⚡</div>
               <span className="font-semibold text-gray-700">Instant Booking</span>
             </div>
             <div className="flex items-center space-x-3">
               <div className="text-gold-accent font-bold text-xl">📍</div>
               <span className="font-semibold text-gray-700">Local Expertise</span>
             </div>
           </div>
        </div>
      </section>

      {/* Listings */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {airbnbProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
             {/* Duplicate to fill grid for demo */}
             {airbnbProperties.length > 0 && airbnbProperties.map(property => (
              <PropertyCard key={`dup-${property.id}`} property={{...property, id: `dup-${property.id}`}} />
            ))}
          </div>
        </div>
      </section>

      {/* Amenities & Rules */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
             <div>
               <h3 className="text-2xl font-bold mb-6">Premium Amenities</h3>
               <div className="grid grid-cols-2 gap-6">
                 <div className="flex items-center text-gray-600">
                    <Wifi className="mr-3 text-rose-primary" /> High-Speed WiFi
                 </div>
                 <div className="flex items-center text-gray-600">
                    <Coffee className="mr-3 text-rose-primary" /> Fully Equipped Kitchen
                 </div>
                 <div className="flex items-center text-gray-600">
                    <Tv className="mr-3 text-rose-primary" /> Smart Entertainment
                 </div>
                 <div className="flex items-center text-gray-600">
                    <ShieldCheck className="mr-3 text-rose-primary" /> 24/7 Security
                 </div>
               </div>
             </div>

             <div className="bg-gray-50 p-8 rounded-lg">
               <h3 className="text-xl font-bold mb-4">Guest Guidelines</h3>
               <ul className="space-y-3 text-sm text-gray-600">
                 <li className="flex justify-between border-b pb-2">
                   <span>Check-In</span>
                   <span className="font-semibold">3:00 PM Onwards</span>
                 </li>
                 <li className="flex justify-between border-b pb-2">
                   <span>Check-Out</span>
                   <span className="font-semibold">11:00 AM</span>
                 </li>
                 <li className="pt-2">
                   <span className="block font-semibold mb-1">Cancellation Policy</span>
                   Full refund 5 days prior to arrival. 50% refund thereafter.
                 </li>
               </ul>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Airbnb;