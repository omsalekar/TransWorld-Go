export type DestinationCategory = 'Fort' | 'Temple' | 'Heritage' | 'Spiritual' | 'Nature';

export interface Destination {
  id: number;
  name: string;
  state: string;
  category: DestinationCategory;
  latitude: number;       // used for the weather widget
  longitude: number;
  bestSeason: string;
  image: string;
  description: string;
  highlights: string[];
}