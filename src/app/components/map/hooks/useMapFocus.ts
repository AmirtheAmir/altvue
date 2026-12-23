import { useEffect, type RefObject } from "react";
import type { Map as MaplibreMap } from "maplibre-gl";
import { MAP_FOCUS_DURATION } from "../config/mapConfig";
import type { LngLat } from "@/types";

interface UseMapFocusOptions {
  mapRef: RefObject<MaplibreMap | null>;
  focusedCoordinates: LngLat | null;
}

// Smoothly moves the map to the latest focused airport coordinates.
export const useMapFocus = ({ mapRef, focusedCoordinates }: UseMapFocusOptions) => {
  useEffect(() => {
    const map = mapRef.current;

    if (!map || !focusedCoordinates) {
      return;
    }

    const focusMap = () => {
      map.stop();
      map.easeTo({
        center: focusedCoordinates,
        duration: MAP_FOCUS_DURATION,
        essential: true,
      });
    };

    focusMap();
  }, [mapRef, focusedCoordinates]);
};
