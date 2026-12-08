export interface ItineraryDay {
  day: number;
  title: string;
  details: string;
}

export interface TravelPackage {
  id: number;
  title: string;
  destination: string;
  countryCode: string;
  price: number;
  durationDays: number;
  rating: number;
  featured: boolean;
  image: string;
  description: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
}