"use client";

import { useEffect, useState } from "react";
import ActiveFlightControls from "../molecules/ActiveFlightControls";
import ActiveFlightSummary from "../molecules/ActiveFlightSummary";
import {
  getFlightRemainingMs,
  getSteppedFlightProgress,
  SECOND_IN_MS,
} from "../../utils/flightTiming";
import type { FlightPlan } from "@/types";

interface ActiveFlightPanelProps {
  activeFlight: FlightPlan;
  isOpen: boolean;
  onCancel: () => void;
  onPause: () => void;
  onResume: () => void;
}

const useFlightClock = (activeFlight: FlightPlan | null): number => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!activeFlight) {
      return;
    }

    let intervalId: number | null = null;

    const updateClock = () => {
      const nextNow = Date.now();

      setNow(nextNow);

      if (intervalId && getFlightRemainingMs(activeFlight, nextNow) <= 0) {
        window.clearInterval(intervalId);
      }
    };
    const timeoutId = window.setTimeout(updateClock, 0);

    if (activeFlight.isPaused) {
      return () => window.clearTimeout(timeoutId);
    }

    intervalId = window.setInterval(updateClock, SECOND_IN_MS);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId ?? undefined);
    };
  }, [activeFlight]);

  return now;
};

// Replaces the picker UI after takeoff and keeps flight controls close to status.
export default function ActiveFlightPanel({
  activeFlight,
  isOpen,
  onCancel,
  onPause,
  onResume,
}: ActiveFlightPanelProps) {
  const now = useFlightClock(activeFlight);
  const remainingMs = getFlightRemainingMs(activeFlight, now);
  // This plane intentionally moves in 90-second steps, separate from the map plane.
  const routeProgress = getSteppedFlightProgress(activeFlight, now);

  if (!isOpen) {
    return (
      <ActiveFlightSummary
        activeFlight={activeFlight}
        isOpen={isOpen}
        remainingMs={remainingMs}
        routeProgress={routeProgress}
      />
    );
  }

  return (
    <div className="rounded-2xl bg-dark-340 p-2">
      <ActiveFlightSummary
        activeFlight={activeFlight}
        isOpen={isOpen}
        remainingMs={remainingMs}
        routeProgress={routeProgress}
      />
      <ActiveFlightControls
        activeFlight={activeFlight}
        onCancel={onCancel}
        onPause={onPause}
        onResume={onResume}
      />
    </div>
  );
}
