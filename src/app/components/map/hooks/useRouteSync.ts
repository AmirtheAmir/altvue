import { useEffect, type RefObject } from "react";
import type { Map as MaplibreMap } from "maplibre-gl";
import { ROUTE_SOURCE_ID } from "../config/mapConfig";
import { syncRouteLayer } from "../layers/routeLayer";
import { isMapInstance } from "../utils/mapInstance";
import { getSelectedMarkerTypes, type MarkerEntries } from "../utils/markerUtils";
import type { AirportSelection, SelectedMarkerTypes } from "@/types";

export interface RouteSelection {
  fromAirport: AirportSelection | null;
  toAirport: AirportSelection | null;
}

interface UseRouteSyncOptions extends RouteSelection {
  isFlightActive: boolean;
  isFlightActiveRef: RefObject<boolean>;
  mapRef: RefObject<MaplibreMap | null>;
  markerEntriesRef: RefObject<MarkerEntries>;
  routeSelectionRef: RefObject<RouteSelection>;
  selectedMarkerTypesRef: RefObject<SelectedMarkerTypes>;
}

// Keeps selected markers and the route line in sync with from/to airport changes.
export const useRouteSync = ({
  isFlightActive,
  isFlightActiveRef,
  mapRef,
  markerEntriesRef,
  routeSelectionRef,
  selectedMarkerTypesRef,
  fromAirport,
  toAirport,
}: UseRouteSyncOptions) => {
  useEffect(() => {
    const map = mapRef.current;

    routeSelectionRef.current = { fromAirport, toAirport };
    isFlightActiveRef.current = isFlightActive;
    selectedMarkerTypesRef.current = getSelectedMarkerTypes(
      fromAirport,
      toAirport,
    );
    markerEntriesRef.current.forEach(({ renderMarker }) => renderMarker());

    if (!isMapInstance(map)) {
      return;
    }

    if (!map.loaded() && !map.getSource(ROUTE_SOURCE_ID)) {
      map.once("load", () => syncRouteLayer(map, fromAirport, toAirport));
      return;
    }

    syncRouteLayer(map, fromAirport, toAirport);
  }, [
    mapRef,
    markerEntriesRef,
    isFlightActive,
    isFlightActiveRef,
    routeSelectionRef,
    selectedMarkerTypesRef,
    fromAirport,
    toAirport,
  ]);
};
