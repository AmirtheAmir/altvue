import type { Map as MaplibreMap } from "maplibre-gl";

export const isMapInstance = (map: unknown): map is MaplibreMap => {
  if (!map || typeof map !== "object") {
    return false;
  }

  const candidate = map as Partial<MaplibreMap>;

  return (
    typeof candidate.getSource === "function" &&
    typeof candidate.getLayer === "function" &&
    typeof candidate.loaded === "function"
  );
};
