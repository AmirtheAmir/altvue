import { supabase } from "./supabaseClient";
import type { Airport, AirportSelection, City, LngLat } from "@/types";

const normalizeAirport = (airport: Airport): Airport => {
  return {
    code: airport.code,
    coordinates: airport.coordinates,
  };
};

const normalizeCity = (city: City): City => {
  return {
    ...city,
    airports: Array.isArray(city.airports)
      ? city.airports.map(normalizeAirport)
      : [],
  };
};

export const fetchCities = async (): Promise<City[]> => {
  const { data, error } = await supabase
    .from("cities")
    .select("id, city, country, continent, airports")
    .order("city", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as City[]).map(normalizeCity);
};

const getAverageCoordinate = (
  airports: Airport[],
  coordinateIndex: 0 | 1,
): number => {
  const total = airports.reduce((sum, airport) => {
    return sum + airport.coordinates[coordinateIndex];
  }, 0);

  return total / airports.length;
};

export const getCityCenterByName = (
  cities: City[] | null | undefined,
  cityName: string | null | undefined,
): LngLat | null => {
  if (!cityName) {
    return null;
  }

  const cityItem = cities?.find((item) => item.city === cityName);

  if (!cityItem?.airports?.length) {
    return null;
  }

  return [
    getAverageCoordinate(cityItem.airports, 0),
    getAverageCoordinate(cityItem.airports, 1),
  ];
};

export const getCityCenterByAirport = (
  cities: City[] | null | undefined,
  airport: AirportSelection | null | undefined,
): LngLat | null => {
  return (
    getCityCenterByName(cities, airport?.city) ?? airport?.coordinates ?? null
  );
};
