export type Region = "Garhwal" | "Kumaon";
export type Interest = "Pilgrimage" | "Trekking" | "Nature" | "Hill stations" | "Adventure";
export interface Destination {
  id: string;
  name: string;
  region: Region;
  altitude_m: number;
  best_months: number[];
  avoid_months: number[];
  closed_months: number[];
  interests: Interest[];
  description: string;
  tips: { altitude: string; road: string; weather: string };
  drive_times_to_others: Record<string, number>;
  image: string;
  image_alt: string;
  highlight: string;
}
export interface Homestay {
  id: string;
  destination_id: string;
  name: string;
  phone: string;
  price_range: string;
}
export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  description: string;
}
export interface TripPreferences {
  region: Region | "Both";
  month: number;
  days: number;
  interests: Interest[];
  style: "Relaxed" | "Balanced";
}
export interface ItineraryDay {
  day: number;
  destination: Destination;
  driveHours: number;
  note: string;
  stay: Homestay | undefined;
  isRestDay: boolean;
}
export interface ItineraryResult {
  days: ItineraryDay[];
  excluded: Destination[];
}
