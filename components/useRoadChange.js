"use client";

import { useEffect } from "react";
import { ROAD_CHANGE } from "@/lib/novaduo-roads";

// Odśwież również kartę otwartą przed zmianą, w tym po jej wybudzeniu.
export default function useRoadChange(onChange) {
  useEffect(() => {
    const boundary = Date.parse(ROAD_CHANGE);
    if (Date.now() >= boundary) return;

    let timer;
    function cleanup() {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    }
    function check() {
      const remaining = boundary - Date.now();
      cleanup();
      if (remaining <= 0) {
        onChange();
        return;
      }
      timer = setTimeout(check, Math.min(remaining, 2147483647));
      document.addEventListener("visibilitychange", check);
    }
    check();
    return cleanup;
  }, [onChange]);
}
