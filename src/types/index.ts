import type { ComponentType, SVGProps } from "react";

// A [longitude, latitude] pair, the order MapLibre and GeoJSON expect.
export type LngLat = [number, number];

// An SVG imported through SVGR (see svgr.d.ts).
export type SvgIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface Airport {
  code: string;
  coordinates: LngLat;
}

export interface City {
  id: number | string;
  city: string;
  country: string;
  continent?: string | null;
  airports: Airport[];
}

// An airport flattened together with its city, as chosen in the UI or on the map.
export interface AirportSelection {
  city: string;
  country: string;
  code: string;
  coordinates: LngLat;
  focusMinutes?: number | null;
}

export type AirportSelectionType = "from" | "to";

export type SelectedMarkerTypes = Record<string, AirportSelectionType>;

export interface FocusDuration {
  minutes: number;
  distanceKm: number;
  label: string;
}

export interface FlightPlan {
  id: number;
  arrivalAt: number;
  departureAt: number;
  durationMs: number;
  durationMinutes: number;
  elapsedBeforePauseMs: number;
  fromAirport: AirportSelection;
  toAirport: AirportSelection;
  isPaused: boolean;
  pausedAt?: number | null;
  resumedAt: number | null;
}

// The fields of a flight that timing calculations read.
export type FlightTimingState = Pick<
  FlightPlan,
  "durationMs" | "elapsedBeforePauseMs" | "isPaused" | "resumedAt"
>;

export interface AudioTrackRow {
  file_path: string | null;
  type: string | null;
  [column: string]: unknown;
}

export interface AudioTrack extends AudioTrackRow {
  file_path: string;
  filePath: string;
  url: string;
}
