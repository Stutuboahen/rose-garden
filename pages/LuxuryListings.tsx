import React from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, MapPin, TrendingUp, UserCheck } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import Button from '../components/Button';
import { MOCK_PROPERTIES } from '../constants';

const LuxuryListings: React.FC = () => {
  const luxuryProperties = MOCK_PROPERTIES.filter(p => p.type === 'Luxury');

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1920&auto=format&fit=crop" 
            alt="Luxury Listings" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <span className="inline-block py-1 px-3 border border-gold-accent text-gold-accent rounded uppercase text-xs font-bold tracking-widest mb-4">
            Luxury Collection
          </span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Exceptional Properties for Discerning Clients</h1>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Explore Ghana's most prestigious properties. From oceanfront estates to architectural masterpieces, discover homes that redefine luxury living.
          </p>
          <div className="flex gap-4 justify-center">
             <Button 
               variant="gold" 
               onClick={() => document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth'})}
             >
               View Collection
             </Button>
             <Link to="/contact">
               <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black">
                 Schedule Viewing
               </Button>
             </Link>
          </div>
        </div>
      </section>

      {/* Filters (Visual Only) */}
      <section className="bg-white border-b border-gray-200 sticky top-16 md:top-20 z-40 shadow-sm" id="listings">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center text-gray-800 font-semibold">
              <SlidersHorizontal className="mr-2 text-rose-primary" size={20} />
              Filter Properties
            </div>
            
            <div className="flex flex-wrap gap-3 w-full md:w-auto">
               <select className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-rose-primary text-sm flex-grow md:flex-grow-0">
                 <option>Price Range</option>
                 <option>$100k - $500k</option>
                 <option>$500k - $1M</option>
                 <option>$1M+</option>
               </select>
               <select className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-rose-primary text-sm flex-grow md:flex-grow-0">
                 <option>Property Type</option>
                 <option>Villa</option>
                 <option>Penthouse</option>
                 <option>Estate</option>
               </select>
               <select className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-rose-primary text-sm flex-grow md:flex-grow-0">
                 <option>Location</option>
                 <option>East Legon</option>
                 <option>Cantonments</option>
                 <option>Airport Residential</option>
               </select>
            </div>
          </div>
        </div>
      </section>

      {/* Listing Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {luxuryProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
            {/* Duplicate to fill grid for demo */}
            {luxuryProperties.length > 0 && luxuryProperties.map(property => (
              <PropertyCard key={`dup-${property.id}`} property={{...property, id: `dup-${property.id}`}} />
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Why Choose Luxury?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rose-50 text-rose-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Prime Locations</h3>
              <p className="text-gray-600">Access to the most exclusive and secure neighborhoods in Ghana.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rose-50 text-rose-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Investment Value</h3>
              <p className="text-gray-600">Properties selected for their potential to appreciate significantly over time.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rose-50 text-rose-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <UserCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">White Glove Service</h3>
              <p className="text-gray-600">Personalized assistance throughout the buying process and beyond.</p>
            </div>
          </div>
        </div>
      </section>
      
       {/* CTA Section */}
       <section className="py-16 bg-rose-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-6">Ready to Find Your Dream Home?</h2>
          <Link to="/contact">
            <Button className="bg-white text-rose-primary hover:bg-gray-100">Contact Us Now</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LuxuryListings;