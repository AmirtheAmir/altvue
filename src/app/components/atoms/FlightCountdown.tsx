import { SECOND_IN_MS } from "../../utils/flightTiming";

interface FlightCountdownProps {
  remainingMs: number;
  className?: string;
}

const formatCountdown = (remainingMs: number): string => {
  const totalSeconds = Math.ceil(remainingMs / SECOND_IN_MS);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

export default function FlightCountdown({
  remainingMs,
  className = "",
}: FlightCountdownProps) {
  return <div className={className}>{formatCountdown(remainingMs)}</div>;
}
