import { roadExtra, warsawDay } from "./novaduo-roads";
import { cache } from "react";
import { connection } from "next/server";
import { supabase } from "./supabase";
import { getOfferSummary, NOVADUO_UNIT_IDS } from "./novaduo-units";
import { publicStatuses, STATUS_DATE } from "./novaduo-public-status";

export const getOffer = cache(async () => {
  await connection();
  try {
    const [units, changes] = await Promise.all([
      supabase.from("units").select("id, total_price, garden_area, plot_no, price_valid_from")
        .in("id", NOVADUO_UNIT_IDS).abortSignal(AbortSignal.timeout(6000)),
      supabase.from("unit_price_history").select("unit_id, old_status, new_status")
        .in("unit_id", NOVADUO_UNIT_IDS).gte("changed_at", STATUS_DATE + "T00:00:00+01:00")
        .order("changed_at").order("id").abortSignal(AbortSignal.timeout(6000)),
    ]);
    if (units.error || changes.error) throw units.error ?? changes.error;
    const statuses = publicStatuses(changes.data);
    const roadDay = warsawDay();
    return NOVADUO_UNIT_IDS.map(id => {
      const unit = units.data.find(row => row.id === id);
      if (!unit || !(Number(unit.total_price) > 0)) throw new Error("Niepełna oferta");
      return { ...unit, status: statuses[id], roadDay };
    });
  } catch {
    console.error("Nie udało się potwierdzić aktualnej oferty NovaDuo.");
    return [];
  }
});

export async function getOfferMetadata(base, intro) {
  const [metadata, units] = await Promise.all([base, getOffer()]);
  const summary = getOfferSummary(units);
  if (!summary) return {};

  const current = summary.range
    ? `Aktualne ceny ofertowe dostępnych lokali (${summary.available.length} z ${NOVADUO_UNIT_IDS.length}) wynoszą ${summary.range}. ${roadExtra(summary.available[0].id, summary.roadDay)}`
    : "Obecnie brak dostępnych lokali.";
  const description = `${intro} ${current}`;
  return {
    description,
    openGraph: { ...metadata.openGraph, description },
    twitter: { ...metadata.twitter, description },
  };
}
