export interface Destination {
  code: string;          // cca2, e.g. "MV"
  name: string;
  officialName: string;
  region: string;
  subregion: string;
  capital: string;
  flag: string;          // flag image URL
  population: number;
  latitude: number;
  longitude: number;
}