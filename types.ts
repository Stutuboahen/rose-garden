export interface Property {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  beds: number;
  baths: number;
  sqft?: number;
  type: 'Luxury' | 'Rental' | 'Airbnb';
  imageUrl: string;
  rating?: number;
  amenities?: string[];
  capacity?: number;
  isFeatured?: boolean;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface Statistic {
  label: string;
  value: string;
}