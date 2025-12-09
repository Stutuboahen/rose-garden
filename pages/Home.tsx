import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Key, Bed, ArrowRight, Heart, Users, ThumbsUp } from 'lucide-react';
import Button from '../components/Button';
import PropertyCard from '../components/PropertyCard';
import { MOCK_PROPERTIES, SOCIAL_STATS } from '../constants';

const Home: React.FC = () => {
  const featuredProperties = MOCK_PROPERTIES.filter(p => p.isFeatured).slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1920&auto=format&fit=crop" 
            alt="Luxury Real Estate" 
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-white max-w-4xl mr-auto ml-0">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-tight animate-fade-in-up">
            Turning Dreams <br/> into <span className="text-rose-500">Reality</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl font-light">
            Ghana's trusted realtor for luxury properties, premium rentals, and exclusive Airbnb accommodations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/luxury-listings">
              <Button variant="primary" className="text-lg px-8 py-4">
                View Featured Listings
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-black">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">Our Premium Services</h2>
            <div className="w-24 h-1 bg-rose-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow group text-center border border-gray-100">
              <div className="w-16 h-16 bg-rose-100 text-rose-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-rose-primary group-hover:text-white transition-colors">
                <Crown size={32} />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4 text-gray-800">Luxury Properties</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Discover exceptional estates and architectural masterpieces that define prestigious living in Ghana.
              </p>
              <Link to="/luxury-listings" className="text-rose-primary font-semibold flex items-center justify-center hover:text-rose-hover">
                Explore Luxury <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>

            {/* Service 2 */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow group text-center border border-gray-100">
              <div className="w-16 h-16 bg-green-100 text-forest-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-forest-primary group-hover:text-white transition-colors">
                <Key size={32} />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4 text-gray-800">Premium Rentals</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Find your perfect long-term home with our curated selection of quality rental properties.
              </p>
              <Link to="/rentals" className="text-forest-primary font-semibold flex items-center justify-center hover:text-forest-hover">
                Browse Rentals <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>

            {/* Service 3 */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow group text-center border border-gray-100">
              <div className="w-16 h-16 bg-yellow-100 text-gold-accent rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-accent group-hover:text-white transition-colors">
                <Bed size={32} />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4 text-gray-800">Exclusive Airbnb</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Experience luxury short-stay accommodations perfect for vacation and business travelers.
              </p>
              <Link to="/airbnb" className="text-gold-accent font-semibold flex items-center justify-center hover:text-gold-bright">
                Book Your Stay <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-rose-900 py-16 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-heading font-bold mb-2">Our Community & Reach</h2>
          <p className="text-rose-200 mb-12">Join thousands who trust Rose Garden Real Estate</p>
          
          <div className="flex flex-wrap justify-center gap-12 md:gap-24">
            {SOCIAL_STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-gold-accent">{stat.value}</div>
                <div className="text-sm uppercase tracking-widest text-rose-200 opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-3">Featured Properties</h2>
              <p className="text-gray-600">Handpicked selections just for you</p>
            </div>
            <Link to="/luxury-listings" className="hidden md:block">
              <Button variant="secondary" className="flex items-center">
                View All Listings <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/luxury-listings">
              <Button variant="secondary" fullWidth>
                View All Listings
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
          <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">Ready to find your dream property?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Whether you are buying, selling, or looking for a short-term stay, our expert team is here to guide you every step of the way.
          </p>
          <Link to="/contact">
            <Button variant="primary" className="text-lg px-10 py-4 shadow-lg shadow-rose-200">
              Get in Touch
            </Button>
          </Link>
        </div>
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-rose-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 translate-x-1/2 translate-y-1/2"></div>
      </section>
    </div>
  );
};

export default Home;