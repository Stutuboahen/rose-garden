import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, Shield } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import Button from '../components/Button';
import { MOCK_PROPERTIES } from '../constants';

const Rentals: React.FC = () => {
  const rentalProperties = MOCK_PROPERTIES.filter(p => p.type === 'Rental');

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1920&auto=format&fit=crop" 
            alt="Apartment Building" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest-primary/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Premium Long-Term Rentals</h1>
          <p className="text-lg text-gray-100 mb-8 max-w-2xl mx-auto">
             Discover quality homes for rent. Whether you're relocating or seeking a new residence, find your perfect space with flexible terms and professional management.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
             {[
               "Flexible Terms", "Well-Maintained", "Prime Locations", "Responsive Mgmt"
             ].map((benefit, i) => (
               <div key={i} className="p-4 border border-gray-100 rounded-lg shadow-sm">
                 <CheckCircle className="mx-auto text-forest-primary mb-2" size={24} />
                 <span className="font-semibold text-gray-800">{benefit}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Listings */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">Available Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentalProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
             {/* Duplicate to fill grid for demo */}
             {rentalProperties.length > 0 && rentalProperties.map(property => (
              <PropertyCard key={`dup-${property.id}`} property={{...property, id: `dup-${property.id}`}} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">The Rental Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: "Browse & Select", desc: "Choose from our curated list" },
              { step: 2, title: "Schedule Viewing", desc: "See the property in person" },
              { step: 3, title: "Submit Application", desc: "Easy digital process" },
              { step: 4, title: "Move In", desc: "Welcome to your new home" }
            ].map((item) => (
              <div key={item.step} className="relative flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-forest-primary text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 z-10 relative">
                  {item.step}
                </div>
                {item.step < 4 && (
                  <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-gray-200 -z-0"></div>
                )}
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 bg-gray-50 p-8 rounded-lg flex flex-col md:flex-row justify-between items-center">
             <div>
               <h3 className="text-xl font-bold mb-2">Tenant Resources</h3>
               <p className="text-gray-600">Need help? Access applications, FAQs and maintenance requests.</p>
             </div>
             <div className="mt-4 md:mt-0 flex gap-4">
               <Link to="/contact">
                  <Button variant="outline" className="text-forest-primary border-forest-primary hover:bg-forest-primary hover:text-white">
                    Maintenance Request
                  </Button>
               </Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rentals;