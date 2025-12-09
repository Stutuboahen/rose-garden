import { Property, NavItem, Statistic } from './types';

export const COMPANY_PHONE = "+233202189131";
export const COMPANY_INSTAGRAM = "@rose.garden.real";
export const LOGO_URL = "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/cc5244fc-7142-4ed0-6107-c991eb8b1e00/public";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Luxury Listings", path: "/luxury-listings" },
  { label: "Rentals", path: "/rentals" },
  { label: "Airbnb", path: "/airbnb" },
  { label: "About Us", path: "/about" },
];

export const SOCIAL_STATS: Statistic[] = [
  { label: "Following", value: "1,167" },
  { label: "Followers", value: "913" },
  { label: "Likes", value: "3,798" },
];

// Properties updated to match the specific visual style of the provided images
export const MOCK_PROPERTIES: Property[] = [
  {
    id: "1",
    title: "Executive Grey & White Villa",
    price: 550000,
    currency: "USD",
    location: "East Legon Hills, Accra",
    beds: 5,
    baths: 5.5,
    sqft: 4800,
    type: "Luxury",
    // Matches Image 1: Modern grey/white aesthetic with balcony
    imageUrl: "https://images.unsplash.com/photo-1600596542815-2495db969cf7?q=80&w=800&auto=format&fit=crop",
    isFeatured: true
  },
  {
    id: "2",
    title: "Modern Minimalist Home",
    price: 480000,
    currency: "USD",
    location: "Cantonments, Accra",
    beds: 4,
    baths: 4.5,
    sqft: 3500,
    type: "Luxury",
    // Matches Image 2: Vertical wood accents, clean white lines
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    isFeatured: true
  },
  {
    id: "3",
    title: "Sunset Court Duplex",
    price: 320000,
    currency: "USD",
    location: "Oyarifa Park, Accra",
    beds: 3,
    baths: 3.5,
    sqft: 2900,
    type: "Luxury",
    // Matches Image 3: Twin villa/duplex style with warm accents
    imageUrl: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800&auto=format&fit=crop",
    isFeatured: false
  },
  {
    id: "4",
    title: "The Stone Residence",
    price: 900000,
    currency: "USD",
    location: "Airport Hills, Accra",
    beds: 6,
    baths: 7,
    sqft: 6500,
    type: "Luxury",
    // Matches Image 4: Stone cladding, glass facade
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    isFeatured: true
  },
  {
    id: "5",
    title: "Ruby Gardens Townhomes",
    price: 2500,
    currency: "USD",
    location: "Tse Addo, Accra",
    beds: 3,
    baths: 3,
    type: "Rental",
    // Matches Image 5: Bold red/modern geometric style
    imageUrl: "https://images.unsplash.com/photo-1513584685908-782771237c5a?q=80&w=800&auto=format&fit=crop",
    isFeatured: true
  },
  {
    id: "6",
    title: "Titanium Terrace",
    price: 1200000,
    currency: "USD",
    location: "East Legon, Accra",
    beds: 5,
    baths: 6,
    sqft: 5200,
    type: "Luxury",
    // Matches Image 6: Grey modern 3-story structure
    imageUrl: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop",
    isFeatured: false
  },
  {
    id: "7",
    title: "Golden Palm Estate",
    price: 1800000,
    currency: "USD",
    location: "Trasacco Valley, Accra",
    beds: 7,
    baths: 8,
    sqft: 8000,
    type: "Luxury",
    // Matches Image 7: Yellow mansion with stone work
    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
    isFeatured: true
  },
  {
    id: "8",
    title: "The Gallery Suite",
    price: 150,
    currency: "USD",
    location: "Shiashie, Accra",
    beds: 1,
    baths: 1,
    capacity: 2,
    rating: 5,
    type: "Airbnb",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
    amenities: ["WiFi", "Pool", "Gym", "AC"],
    isFeatured: true
  },
  {
    id: "9",
    title: "Coastal Retreat",
    price: 250,
    currency: "USD",
    location: "Kokrobite",
    beds: 4,
    baths: 4,
    capacity: 8,
    rating: 4.9,
    type: "Airbnb",
    imageUrl: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop",
    amenities: ["Beach Access", "WiFi", "Kitchen"],
    isFeatured: false
  }
];