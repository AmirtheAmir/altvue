interface FlightTimeBlockProps {
  timestamp: number;
  align?: "left" | "right";
}

const formatSystemTime = (timestamp: number): string => {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
};

const formatSystemDate = (timestamp: number): string => {
  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
    .format(new Date(timestamp))
    .replace(",", "");
};

export default function FlightTimeBlock({
  timestamp,
  align = "left",
}: FlightTimeBlockProps) {
  const isRightAligned = align === "right";

  return (
    <div className={`flex flex-col ${isRightAligned ? "text-right" : ""}`}>
      <span className="font-M-700 text-dark-0">
        {formatSystemTime(timestamp)}
      </span>
      <span className="font-XS-500 text-dark-900">
        {formatSystemDate(timestamp)}
      </span>
    </div>
  );
}
