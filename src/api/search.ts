import type { Place } from "./Place";

interface SearchResponse {
  features: {
    geometry: {
      coordinates: number[];
    };
    properties: {
      place_id: number;
      display_name: string;
    };
  }[];
}

/**
 * Searches for places with given term using Nominatim API.
 * Returns an array of Place objects.
 * @param {string} term - search term.
 * @returns {Promise<Place[]>} - promise that resolves with an array of Place objects.
 */
export const search = async (term: string): Promise<Place[]> => {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${term}&format=geojson&addressdetails=1&layer=address&limit=5`
  );

  const data: SearchResponse = await res.json();

  const places: Place[] = data.features.map(({ properties, geometry }) => ({
    id: properties.place_id,
    name: properties.display_name,
    longitude: geometry.coordinates[0],
    latitude: geometry.coordinates[1],
  }));

  return places;
};
