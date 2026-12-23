import { useEffect, type RefObject } from "react";
import type { Map as MaplibreMap } from "maplibre-gl";
import { FLIGHT_ENDPOINT_SOURCE_ID } from "../config/mapConfig";
import { syncFlightEndpointLayer } from "../layers/flightEndpointLayer";
import { isMapInstance } from "../utils/mapInstance";
import type { FlightPlan } from "@/types";

interface UseFlightEndpointCirclesOptions {
  flightPlan: FlightPlan | null;
  mapRef: RefObject<MaplibreMap | null>;
}

// Draws active flight start/end markers as MapLibre circle layers, not DOM
// markers, so they stay stable while the camera follows the plane.
export const useFlightEndpointCircles = ({
  flightPlan,
  mapRef,
}: UseFlightEndpointCirclesOptions) => {
  useEffect(() => {
    const map = mapRef.current;

    if (!isMapInstance(map)) {
      return;
    }

    if (!map.loaded() && !map.getSource(FLIGHT_ENDPOINT_SOURCE_ID)) {
      map.once("load", () => syncFlightEndpointLayer(map, flightPlan));
      return;
    }

    syncFlightEndpointLayer(map, flightPlan);
  }, [flightPlan, mapRef]);
};
