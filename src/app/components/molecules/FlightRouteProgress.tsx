import { Airplane16Icon } from "@/assets/icons";

interface FlightRouteProgressProps {
  fromCode?: string;
  fromLabel?: string;
  toCode?: string;
  toLabel?: string;
  progress: number;
  compact?: boolean;
}

export default function FlightRouteProgress({
  fromCode,
  fromLabel = "From",
  toCode,
  toLabel = "To",
  progress,
  compact = false,
}: FlightRouteProgressProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  const startLabel = fromCode || fromLabel;
  const endLabel = toCode || toLabel;
  const progressPercent = `${clampedProgress * 100}%`;
  const planeGap = compact ? 12 : 12;
  const planePosition = `clamp(${planeGap}px, ${progressPercent}, calc(100% - ${planeGap}px))`;

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 mt-1">
      <span className="font-S-700 uppercase text-crim-500">
        {startLabel}
      </span>
      <div className="relative h-8 min-w-0">
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 border-t-3 border-dark-0"
          style={{ width: `max(0px, calc(${planePosition} - ${planeGap}px))` }}
        />
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 border-t-3 border-dashed border-dark-0"
          style={{ left: `min(100%, calc(${planePosition} + ${planeGap}px))` }}
        />
        <div
          className="absolute top-1/2 flex p-1 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          style={{ left: planePosition }}
        >
          <Airplane16Icon aria-hidden="true" className="block translate-y-px text-dark-0" />
        </div>
      </div>
      <span className="font-S-700 uppercase text-crim-500 text-right">
        {endLabel}
      </span>
    </div>
  );
}
