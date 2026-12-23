"use client";

import type { SvgIcon } from "@/types";

interface AirportCodeChipProps {
  code: string;
  icon?: SvgIcon;
  className?: string;
}

export default function AirportCodeChip({
  code,
  icon: Icon,
  className = "",
}: AirportCodeChipProps) {
  return (
    <div
      className={`inline-flex self-start items-center gap-1 rounded-md ring-2 px-2 py-1 transition-colors duration-300 ${className}`}
    >
      {Icon ? <Icon aria-hidden="true" className="" /> : null}
      <span className="font-S-700">{code}</span>
    </div>
  );
}
