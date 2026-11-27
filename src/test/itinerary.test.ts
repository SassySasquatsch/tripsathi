import { describe, it, expect } from "vitest";
import { generateItinerary, normalizePreferences, seasonStatus } from "@/lib/generateItinerary";
import { destinations } from "@/data/mockData";
import type { TripPreferences } from "@/types/travel";
const base: TripPreferences = {
  region: "Both",
  month: 11,
  days: 5,
  interests: ["Nature"],
  style: "Balanced",
};
describe("Trip rules", () => {
  it("keeps a trip between 2 and 10 days", () => {
    expect(normalizePreferences({ days: 1 }).days).toBe(2);
    expect(normalizePreferences({ days: 20 }).days).toBe(10);
    expect(generateItinerary({ ...base, days: 20 }).days).toHaveLength(10);
  });
  it("generates the requested number of days", () => {
    expect(generateItinerary({ ...base, days: 5 }).days).toHaveLength(5);
  });
  it("keeps Garhwal trips in Garhwal", () => {
    const r = generateItinerary({ ...base, region: "Garhwal" });
    expect(r.days.length).toBe(5);
    expect(r.days.every((d) => d.destination.region === "Garhwal")).toBe(true);
  });
  it("matches selected interests", () => {
    const r = generateItinerary({ ...base, interests: ["Adventure"] });
    expect(r.days.length).toBe(5);
    expect(r.days.every((d) => d.destination.interests.includes("Adventure"))).toBe(true);
  });
  it("excludes closed and risky destinations for the selected month", () => {
    const r = generateItinerary({ ...base, month: 7, interests: [] });
    expect(r.days).toHaveLength(0);
    expect(r.excluded.some((d) => d.id === "rishikesh")).toBe(true);
  });
  it("marks Kedarnath closed in November", () => {
    const d = destinations.find((d) => d.id === "kedarnath");
    expect(d).toBeDefined();
    if (!d) throw new Error("Missing Kedarnath");
    expect(seasonStatus(d, 11)).toBe("closed");
  });
  it("orders accessible stops by estimated drive time", () => {
    const r = generateItinerary({ ...base, region: "Garhwal" });
    expect(r.days[0]?.destination.id).toBe("rishikesh");
    expect(r.days[1]?.destination.id).toBe("mussoorie");
    expect(r.days[1]?.driveHours).toBe(2.5);
  });
  it("keeps relaxed days within four hours of driving", () => {
    const r = generateItinerary({ ...base, style: "Relaxed" });
    expect(r.days.length).toBe(5);
    expect(r.days.every((d) => d.driveHours <= 4)).toBe(true);
    expect(r.days[1]?.isRestDay).toBe(true);
  });
  it("keeps balanced days within six hours of driving", () => {
    const r = generateItinerary(base);
    expect(r.days.length).toBe(5);
    expect(r.days.every((d) => d.driveHours <= 6)).toBe(true);
  });
});
