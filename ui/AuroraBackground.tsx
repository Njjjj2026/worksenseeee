"use client";
import { memo } from "react";

function AuroraBackground() {
  return (
    <div
      className="
        fixed inset-0 -z-10
        bg-[radial-gradient(circle_at_20%_20%,#312e81,transparent_40%),
            radial-gradient(circle_at_80%_30%,#0ea5e9,transparent_40%),
            radial-gradient(circle_at_50%_80%,#9333ea,transparent_40%)]
        opacity-40
        pointer-events-none
      "
    />
  );
}

export default memo(AuroraBackground);