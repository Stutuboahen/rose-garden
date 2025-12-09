import React from 'react';
import { MapPin, BedDouble, Bath, Maximize, Star, Heart, Users } from 'lucide-react';
import { Property } from '../types';
import Button from './Button';
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="group bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl border border-gray-100 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <button className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-rose-primary hover:text-white transition-colors text-gray-600">
          <Heart size={20} />
        </button>
        <div className="absolute top-4 left-4 bg-rose-primary text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
          {property.type}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-heading font-semibold text-gray-800 line-clamp-1" title={property.title}>
            {property.title}
          </h3>
        </div>
        
        <div className="flex items-center text-gray-500 mb-4 text-sm">
          <MapPin size={16} className="mr-1 text-gold-accent" />
          {property.location}
        </div>

        <div className="mb-4">
          <span className="text-2xl font-bold text-rose-primary">
            {property.currency} {property.price.toLocaleString()}
          </span>
          <span className="text-gray-500 text-sm ml-1">
            {property.type === 'Rental' ? '/ month' : property.type === 'Airbnb' ? '/ night' : ''}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-t border-gray-100 text-gray-600 text-sm mt-auto">
          {property.type === 'Airbnb' ? (
             <>
             <div className="flex flex-col items-center">
               <Users size={18} className="mb-1 text-gray-400" />
               <span>{property.capacity} Guests</span>
             </div>
             <div className="flex flex-col items-center">
               <BedDouble size={18} className="mb-1 text-gray-400" />
               <span>{property.beds} Beds</span>
             </div>
             <div className="flex flex-col items-center">
               <Star size={18} className="mb-1 text-gold-accent fill-current" />
               <span>{property.rating}/5.0</span>
             </div>
           </>
          ) : (
            <>
              <div className="flex flex-col items-center">
                <BedDouble size={18} className="mb-1 text-gray-400" />
                <span>{property.beds} Beds</span>
              </div>
              <div className="flex flex-col items-center">
                <Bath size={18} className="mb-1 text-gray-400" />
                <span>{property.baths} Baths</span>
              </div>
              {property.sqft && (
                <div className="flex flex-col items-center">
                  <Maximize size={18} className="mb-1 text-gray-400" />
                  <span>{property.sqft} sqft</span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="mt-4 pt-2">
          <Link to="/contact">
            <Button variant="outline" fullWidth className="text-sm py-2">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;