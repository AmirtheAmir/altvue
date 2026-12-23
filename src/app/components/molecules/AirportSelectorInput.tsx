"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { getFocusDurationByCities } from "../../db/focusDurationDatabase";
import {
  FlightLand14Icon,
  FlightLand16Icon,
  FlightTakeoff14Icon,
  FlightTakeoff16Icon,
} from "@/assets/icons";
import AirportSelectorButton from "../atoms/AirportSelectorButton";
import FromOverlay from "./FromOverlay";
import ToOverlay from "./ToOverlay";
import type { AirportSelection, AirportSelectionType, City } from "@/types";

interface AirportSelectorInputProps {
  cities?: City[];
  disabled?: boolean;
  type?: AirportSelectionType;
  referenceAirport?: AirportSelection | null;
  selectedAirport?: AirportSelection | null;
  excludedCity?: string;
  onSelect: (airport: AirportSelection) => void;
  iconClassName?: string;
  placeholderClassName?: string;
  cityClassName?: string;
  countryClassName?: string;
  onDisabledClick?: () => void;
}

export default function AirportSelectorInput({
  cities = [],
  disabled = false,
  type = "from",
  referenceAirport,
  selectedAirport,
  excludedCity,
  onSelect,
  iconClassName,
  placeholderClassName,
  cityClassName,
  countryClassName,
  onDisabledClick,
}: AirportSelectorInputProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const inputIcon = type === "from" ? FlightTakeoff16Icon : FlightLand16Icon;
  const cardIcon = type === "from" ? FlightTakeoff14Icon : FlightLand14Icon;
  const placeholder = type === "from" ? "From" : "To";

  const airportItems = useMemo(() => {
    return cities
      .filter((cityItem) => cityItem.city !== excludedCity)
      .flatMap((cityItem) =>
        cityItem.airports.map((airport) => {
          const focusDuration = getFocusDurationByCities(
            cities,
            referenceAirport?.city,
            cityItem.city,
          );

          return {
            city: cityItem.city,
            country: cityItem.country,
            code: airport.code,
            coordinates: airport.coordinates,
            focusMinutes: focusDuration?.minutes ?? null,
          };
        }),
      );
  }, [cities, excludedCity, referenceAirport?.city]);

  const handleSelect = (airport: AirportSelection) => {
    if (disabled) {
      return;
    }

    onSelect(airport);
    setIsPickerOpen(false);
  };

  const handlePickerToggle = () => {
    if (disabled) {
      setIsPickerOpen(false);
      onDisabledClick?.();
      return;
    }

    setIsPickerOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!isPickerOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node | null)) {
        setIsPickerOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isPickerOpen]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        aria-disabled={disabled}
        onClick={handlePickerToggle}
        className={`group w-full text-left ${
          disabled ? "opacity-60 hover:cursor-not-allowed" : "hover:cursor-pointer"
        }`}
      >
        <AirportSelectorButton
          icon={inputIcon}
          placeholder={placeholder}
          city={selectedAirport?.city}
          country={selectedAirport?.country}
          isSelected={Boolean(selectedAirport)}
          iconClassName={iconClassName}
          placeholderClassName={placeholderClassName}
          cityClassName={cityClassName}
          countryClassName={countryClassName}
        />
      </button>

      {!disabled && isPickerOpen && type === "from" ? (
        <FromOverlay
          airportItems={airportItems}
          cardIcon={cardIcon}
          onSelect={handleSelect}
          selectedAirport={selectedAirport}
        />
      ) : null}

      {!disabled && isPickerOpen && type === "to" ? (
        <ToOverlay
          airportItems={airportItems}
          cardIcon={cardIcon}
          onSelect={handleSelect}
          selectedAirport={selectedAirport}
        />
      ) : null}
    </div>
  );
}
