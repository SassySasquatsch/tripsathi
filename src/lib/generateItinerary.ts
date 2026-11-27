import { destinations, homestays, interests } from "@/data/mockData";
import type { Destination, Interest, TripPreferences, ItineraryResult } from "@/types/travel";
export function seasonStatus(
  destination: Destination,
  month: number,
): "closed" | "risky" | "good" | "off-season" {
  if (destination.closed_months.includes(month)) return "closed";
  if (destination.avoid_months.includes(month)) return "risky";
  return destination.best_months.includes(month) ? "good" : "off-season";
}
export function normalizePreferences(raw: Record<string, unknown>): TripPreferences {
  const region = raw["region"] === "Garhwal" || raw["region"] === "Kumaon" ? raw["region"] : "Both";
  const month = Math.max(1, Math.min(12, Math.round(Number(raw["month"]) || 11)));
  const days = Math.max(2, Math.min(10, Math.round(Number(raw["days"]) || 5)));
  const chosen =
    typeof raw["interests"] === "string"
      ? raw["interests"].split(",").filter((v): v is Interest => interests.some((i) => i === v))
      : [];
  return {
    region,
    month,
    days,
    interests: chosen,
    style: raw["style"] === "Relaxed" ? "Relaxed" : "Balanced",
  };
}
export function generateItinerary(preferences: TripPreferences): ItineraryResult {
  const days = Math.max(2, Math.min(10, Math.round(preferences.days)));
  const matching = destinations.filter(
    (d) =>
      (preferences.region === "Both" || d.region === preferences.region) &&
      (!preferences.interests.length || preferences.interests.some((i) => d.interests.includes(i))),
  );
  const excluded = matching.filter((d) =>
    ["closed", "risky"].includes(seasonStatus(d, preferences.month)),
  );
  // Kedarnath needs a dedicated multi-day trek plan, not a one-day road stop.
  const candidates = matching
    .filter((d) => !excluded.includes(d) && d.id !== "kedarnath")
    .sort(
      (a, b) =>
        Number(b.best_months.includes(preferences.month)) -
        Number(a.best_months.includes(preferences.month)),
    );
  const result: ItineraryResult = { days: [], excluded };
  let current = candidates[0];
  if (!current) return result;
  const visited = new Set<string>();
  const limit = preferences.style === "Relaxed" ? 4 : 6;
  for (let day = 1; day <= days; day++) {
    let driveHours = 0;
    let restDay = day > 1;
    if (day > 1 && (preferences.style === "Balanced" || day % 2 === 1)) {
      const next = candidates
        .filter((d) => !visited.has(d.id) && d.id !== current?.id)
        .map((d) => ({ destination: d, hours: current?.drive_times_to_others[d.id] ?? Infinity }))
        .filter((d) => d.hours <= limit)
        .sort((a, b) => a.hours - b.hours)[0];
      if (next) {
        current = next.destination;
        driveHours = next.hours;
        restDay = false;
      }
    }
    visited.add(current.id);
    const note = restDay
      ? "Stay local today. Take an easy village or nature walk and leave time to rest."
      : current.tips.road;
    result.days.push({
      day,
      destination: current,
      driveHours,
      note,
      stay: homestays.find((s) => s.destination_id === current?.id),
      isRestDay: restDay,
    });
  }
  return result;
}
