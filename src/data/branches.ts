export type BranchCountry = "india" | "saudi-arabia";

export interface BranchLocation {
  id: string;
  city: string;
  country: BranchCountry;
  lat: number;
  lng: number;
}

export interface CountryMapConfig {
  id: BranchCountry;
  label: string;
  center: [number, number];
  zoom: number;
}

export const COUNTRY_CONFIGS: Record<BranchCountry, CountryMapConfig> = {
  india: {
    id: "india",
    label: "India",
    center: [20.5, 78.8],
    zoom: 5,
  },
  "saudi-arabia": {
    id: "saudi-arabia",
    label: "Saudi Arabia",
    center: [24.2, 45.0],
    zoom: 6,
  },
};

export const BRANCH_LOCATIONS: BranchLocation[] = [
  // India
  { id: "in-mumbai", city: "Mumbai", country: "india", lat: 19.076, lng: 72.8777 },
  { id: "in-new-delhi", city: "New Delhi", country: "india", lat: 28.6139, lng: 77.209 },
  { id: "in-lucknow", city: "Lucknow", country: "india", lat: 26.8467, lng: 80.9462 },
  { id: "in-hyderabad", city: "Hyderabad", country: "india", lat: 17.385, lng: 78.4867 },
  { id: "in-chennai", city: "Chennai", country: "india", lat: 13.0827, lng: 80.2707 },
  { id: "in-trichy", city: "Trichy", country: "india", lat: 10.7905, lng: 78.7047 },
  { id: "in-mangalore", city: "Mangalore", country: "india", lat: 12.9141, lng: 74.856 },
  { id: "in-trivandrum", city: "Trivandrum", country: "india", lat: 8.5241, lng: 76.9366 },
  { id: "in-kollam", city: "Kollam", country: "india", lat: 8.8932, lng: 76.6141 },
  { id: "in-cochin", city: "Cochin", country: "india", lat: 9.9312, lng: 76.2673 },
  { id: "in-calicut", city: "Calicut", country: "india", lat: 11.2588, lng: 75.7804 },
  { id: "in-palakkad", city: "Palakkad", country: "india", lat: 10.7867, lng: 76.6548 },
  { id: "in-kottakkal", city: "Kottakkal", country: "india", lat: 11.0005, lng: 76.004 },
  { id: "in-malappuram", city: "Malappuram", country: "india", lat: 11.051, lng: 76.0711 },
  { id: "in-manjeri", city: "Manjeri", country: "india", lat: 11.1202, lng: 76.1197 },
  { id: "in-perinthalmanna", city: "Perinthalmanna", country: "india", lat: 10.976, lng: 76.2256 },
  { id: "in-valanchery", city: "Valanchery", country: "india", lat: 10.8884, lng: 76.0736 },
  { id: "in-kondotty", city: "Kondotty", country: "india", lat: 11.1457, lng: 75.9646 },
  { id: "in-valluvambram", city: "Valluvambram", country: "india", lat: 11.1135, lng: 76.0383 },
  { id: "in-vengara", city: "Vengara", country: "india", lat: 11.0535, lng: 75.9756 },
  { id: "in-taliparamba", city: "Taliparamba", country: "india", lat: 12.0431, lng: 75.3602 },
  { id: "in-melattur", city: "Melattur", country: "india", lat: 11.0642, lng: 76.2775 },
  { id: "in-patna", city: "Patna", country: "india", lat: 25.5941, lng: 85.1376 },

  // Saudi Arabia
  { id: "sa-riyadh", city: "Riyadh", country: "saudi-arabia", lat: 24.7136, lng: 46.6753 },
  { id: "sa-jeddah", city: "Jeddah", country: "saudi-arabia", lat: 21.4858, lng: 39.1925 },
  { id: "sa-dammam", city: "Dammam", country: "saudi-arabia", lat: 26.4207, lng: 50.0888 },
  { id: "sa-hail", city: "Hail", country: "saudi-arabia", lat: 27.5114, lng: 41.7208 },
  { id: "sa-khamis-mushayth", city: "Khamis Mushayth", country: "saudi-arabia", lat: 18.306, lng: 42.7294 },
  { id: "sa-hafr-al-batin", city: "Hafr Al Batin", country: "saudi-arabia", lat: 28.4328, lng: 45.9708 },
  { id: "sa-buraidha", city: "Buraidha", country: "saudi-arabia", lat: 26.326, lng: 43.975 },
  { id: "sa-sakaka", city: "Sakaka", country: "saudi-arabia", lat: 29.9697, lng: 40.2064 },
];
