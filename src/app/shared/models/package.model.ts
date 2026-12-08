export type TripType = 'Heritage' | 'Spiritual' | 'Corporate' | 'Adventure';
export type Meal = 'Breakfast' | 'Lunch' | 'Dinner';

export interface ItineraryDay {
  day: number;
  title: string;
  details: string;
  meals: Meal[];
  stay: string;           // where the group stays that night
}

export interface TravelPackage {
  id: number;
  title: string;
  tripType: TripType;
  destinationIds: number[];
  pickupPoint: string;
  price: number;          // per person, in INR
  durationDays: number;
  groupSizeMin: number;
  groupSizeMax: number;
  rating: number;
  featured: boolean;
  image: string;
  description: string;
  stay: string;           // hotel type, e.g. "3-star hotel, twin sharing"
  transport: string;      // e.g. "AC tempo traveller"
  guideIncluded: boolean;
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
}