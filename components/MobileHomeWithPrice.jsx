"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import MobileHome from "./MobileHome";

export default function MobileHomeWithPrice() {
  const [minPrice, setMinPrice] = useState(null);

  useEffect(() => {
    let active = true;
    let requestId = 0;

    const mobileQuery = window.matchMedia(
      "(max-width: 767px)"
    );

    async function loadPrice() {
      const currentRequest = ++requestId;

      if (!mobileQuery.matches) return;

      setMinPrice(null);

      try {
        const { data, error } = await supabase
          .from("units")
          .select("id, total_price, status");

        if (
          !active ||
          currentRequest !== requestId
        ) {
          return;
        }

        if (error || !Array.isArray(data)) {
          setMinPrice(null);
          return;
        }

        const availablePrices = data
          .filter((unit) => {
            const status = String(unit.status || "")
              .trim()
              .toLowerCase();

            return [
              "dostępny",
              "dostepny",
              "dostępne",
              "wolny",
              "wolne",
              "available",
            ].includes(status);
          })
          .map((unit) => Number(unit.total_price))
          .filter(
            (price) =>
              Number.isFinite(price) && price > 0
          );

        setMinPrice(
          availablePrices.length > 0
            ? Math.min(...availablePrices)
            : null
        );
      } catch (error) {
        if (
          active &&
          currentRequest === requestId
        ) {
          setMinPrice(null);
        }
      }
    }

    loadPrice();

    mobileQuery.addEventListener(
      "change",
      loadPrice
    );

    return () => {
      active = false;
      requestId++;

      mobileQuery.removeEventListener(
        "change",
        loadPrice
      );
    };
  }, []);

  function trackEvent(name, params = {}) {
    if (typeof window === "undefined") return;

    if (
      window.localStorage.getItem(
        "novaduo-analytics-consent"
      ) !== "granted"
    ) {
      return;
    }

    if (typeof window.gtag === "function") {
      window.gtag("event", name, params);
    }
  }

  return (
    <MobileHome
      minPrice={minPrice}
      trackEvent={trackEvent}
    />
  );
}
