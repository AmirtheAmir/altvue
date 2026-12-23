"use client";

import { useState } from "react";
import PanelHeader from "../atoms/PanelHeader";
import ActiveFlightPanel from "./ActiveFlightPanel";
import FlightChooserPanel from "./FlightChooserPanel";
import InstructionsPanel from "./InstructionsPanel";
import type { AirportSelection, City, FlightPlan } from "@/types";

interface MainPanelProps {
  activeFlight?: FlightPlan | null;
  cities?: City[];
  fromAirport: AirportSelection | null;
  isFlightAudioMuted: boolean;
  isOpen: boolean;
  isPlaneCameraLocked: boolean;
  onCancelFlight: () => void;
  toAirport: AirportSelection | null;
  onFromSelect: (airport: AirportSelection) => void;
  onCenterMap: () => void;
  onOpenChange: (isOpen: boolean) => void;
  onPauseFlight: () => void;
  onResumeFlight: () => void;
  onTakeOff: () => void;
  onToSelect: (airport: AirportSelection) => void;
  onToggleFlightAudioMute: () => void;
  onTogglePlaneCameraLock: () => void;
}

export default function MainPanel({
  activeFlight = null,
  cities = [],
  fromAirport,
  isFlightAudioMuted,
  isOpen,
  isPlaneCameraLocked,
  onCancelFlight,
  toAirport,
  onFromSelect,
  onCenterMap,
  onOpenChange,
  onPauseFlight,
  onResumeFlight,
  onTakeOff,
  onToSelect,
  onToggleFlightAudioMute,
  onTogglePlaneCameraLock,
}: MainPanelProps) {
  const [isCompact, setIsCompact] = useState(false);
  const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);

  const handleCancelFlight = () => {
    onOpenChange(true);
    onCancelFlight();
  };

  const handleOpenChange = (nextIsOpen: boolean) => {
    setIsCompact(false);
    onOpenChange(nextIsOpen);
  };

  return (
    <>
      {isInstructionsOpen ? (
        <InstructionsPanel onBack={() => setIsInstructionsOpen(false)} />
      ) : null}

      <section
        className={`flex max-w-[calc(100vw-2rem)] flex-col gap-4 rounded-3xl bg-dark-316 shadow-[0_0_56px_rgba(0,0,0,0.72)] ring-2 ring-dark-372 backdrop-blur-lg transition-all duration-300 ease-in-out ${
          isCompact ? "py-3 pl-3 pr-4" : "p-3"
        } ${
          isCompact ? "w-auto" : "w-80"
        }`}
      >
        <PanelHeader
          hasActiveFlight={Boolean(activeFlight)}
          isCompact={isCompact}
          isFlightAudioMuted={isFlightAudioMuted}
          isPlaneCameraLocked={isPlaneCameraLocked}
          isOpen={isOpen}
          onCenterMap={onCenterMap}
          onOpenInstructions={() => setIsInstructionsOpen(true)}
          onToggleCompact={() => setIsCompact((current) => !current)}
          onToggleFlightAudioMute={onToggleFlightAudioMute}
          onToggle={() => handleOpenChange(!isOpen)}
          onTogglePlaneCameraLock={onTogglePlaneCameraLock}
        />

        {!isCompact && activeFlight ? (
          <ActiveFlightPanel
            activeFlight={activeFlight}
            isOpen={isOpen}
            onCancel={handleCancelFlight}
            onPause={onPauseFlight}
            onResume={onResumeFlight}
          />
        ) : !isCompact && isOpen ? (
          <FlightChooserPanel
            cities={cities}
            fromAirport={fromAirport}
            onFromSelect={onFromSelect}
            onTakeOff={onTakeOff}
            onToSelect={onToSelect}
            toAirport={toAirport}
          />
        ) : null}
      </section>
    </>
  );
}
