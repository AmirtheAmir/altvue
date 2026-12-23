import type { RefObject } from "react";
import { createRoot, type Root } from "react-dom/client";
import maplibregl, { type Map as MaplibreMap } from "maplibre-gl";
import AirportCodeMarker from "../../atoms/AirportCodeMarker";
import type {
  AirportSelection,
  City,
  SelectedMarkerTypes,
} from "@/types";

export interface MarkerEntry {
  renderMarker: () => void;
  cleanup: () => void;
}

export type MarkerEntries = Map<string, MarkerEntry>;

export type AirportMarkerSelectHandler = (airport: AirportSelection) => void;

// Delays React root unmounting until React finishes the current render cycle.
const scheduleRootUnmount = (root: Root) => {
  setTimeout(() => root.unmount(), 0);
};

// Creates a lookup of selected airport codes and whether each is from or to.
export const getSelectedMarkerTypes = (
  fromAirport: AirportSelection | null | undefined,
  toAirport: AirportSelection | null | undefined,
): SelectedMarkerTypes => {
  const selectedMarkerTypes: SelectedMarkerTypes = {};

  if (fromAirport?.code) {
    selectedMarkerTypes[fromAirport.code] = "from";
  }

  if (toAirport?.code) {
    selectedMarkerTypes[toAirport.code] = "to";
  }

  return selectedMarkerTypes;
};

// Creates React-rendered MapLibre markers and stores render/cleanup handlers.
export const createAirportMarkers = (
  cities: City[],
  map: MaplibreMap,
  isFlightActiveRef: RefObject<boolean>,
  markerEntries: MarkerEntries,
  onAirportMarkerSelectRef: RefObject<AirportMarkerSelectHandler | undefined>,
  selectedMarkerTypesRef: RefObject<SelectedMarkerTypes>,
) => {
  cities.forEach((cityItem) => {
    cityItem.airports.forEach((airport) => {
      const airportItem: AirportSelection = {
        city: cityItem.city,
        country: cityItem.country,
        code: airport.code,
        coordinates: airport.coordinates,
      };
      const markerElement = document.createElement("div");
      const root = createRoot(markerElement);
      let isHovered = false;

      // Re-renders the marker when hover or selection state changes.
      const renderMarker = () => {
        const selectionType =
          selectedMarkerTypesRef.current[airport.code] ?? null;
        markerElement.style.zIndex = selectionType ? "20" : "0";

        root.render(
          <AirportCodeMarker
            code={airport.code}
            isFlightActive={isFlightActiveRef.current}
            isHovered={isHovered}
            selectionType={selectionType}
          />,
        );
      };

      // Marks this airport as hovered and refreshes the marker UI.
      const handleMouseEnter = () => {
        isHovered = true;
        renderMarker();
      };

      // Clears hover state and refreshes the marker UI.
      const handleMouseLeave = () => {
        isHovered = false;
        renderMarker();
      };

      const handleClick = () => {
        onAirportMarkerSelectRef.current?.(airportItem);
      };

      renderMarker();

      markerElement.addEventListener("click", handleClick);
      markerElement.addEventListener("mouseenter", handleMouseEnter);
      markerElement.addEventListener("mouseleave", handleMouseLeave);

      const marker = new maplibregl.Marker({
        element: markerElement,
        anchor: "center",
      })
        .setLngLat(airport.coordinates)
        .addTo(map);

      markerEntries.set(airport.code, {
        renderMarker,
        cleanup: () => {
          markerElement.removeEventListener("click", handleClick);
          markerElement.removeEventListener("mouseenter", handleMouseEnter);
          markerElement.removeEventListener("mouseleave", handleMouseLeave);
          marker.remove();
          scheduleRootUnmount(root);
        },
      });
    });
  });
};
