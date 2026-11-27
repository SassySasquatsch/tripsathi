import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Car,
  House,
  TriangleAlert,
  Download,
  Share2,
  ArrowLeft,
  Leaf,
  Compass,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { generateItinerary, normalizePreferences, seasonStatus } from "@/lib/generateItinerary";
import { months } from "@/data/mockData";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/itinerary")({
  validateSearch: (s: Record<string, unknown>) => ({
    region: typeof s["region"] === "string" ? s["region"] : "Both",
    month: Number(s["month"]) || 11,
    days: Number(s["days"]) || 5,
    interests: typeof s["interests"] === "string" ? s["interests"] : "Nature",
    style: typeof s["style"] === "string" ? s["style"] : "Balanced",
  }),
  head: () =>
    pageHead(
      "Your hill itinerary",
      "A day-by-day Uttarakhand journey with realistic drive times, seasonal guidance and overnight suggestions.",
    ),
  component: Itinerary,
});
function Itinerary() {
  const prefs = normalizePreferences(Route.useSearch());
  const result = generateItinerary(prefs);
  const [notice, setNotice] = useState("");
  return (
    <SiteLayout>
      <div className="shell pb-12 max-w-4xl">
        <div className="page-heading">
          <Link
            to="/plan"
            className="flex items-center gap-2 text-xs text-primary mb-5 print-hidden"
          >
            <ArrowLeft size={14} />
            Back to planning
          </Link>
          <h1>
            Your days in the hills<span className="text-sunrise">.</span>
          </h1>
          <p className="text-sm text-muted-foreground">
            {prefs.days} days · {months[prefs.month - 1]} ·{" "}
            {prefs.region === "Both" ? "Garhwal & Kumaon" : prefs.region} · {prefs.style} pace
          </p>
          <div className="flex flex-wrap gap-2 mt-5 print-hidden">
            <Button
              variant="outline"
              onClick={() =>
                setNotice(
                  "PDF export is coming soon. This is a preview of your trip, not a booking.",
                )
              }
            >
              <Download />
              Save as PDF
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                setNotice(
                  "Sharing is coming soon. You can copy this page’s address from your browser.",
                )
              }
            >
              <Share2 />
              Share
            </Button>
          </div>
          {notice && (
            <p role="status" className="info-line mt-3">
              {notice}
            </p>
          )}
        </div>
        <div className="info-line mb-7">
          <Compass size={19} className="shrink-0" />
          Drive estimates start at your first stop, exclude breaks and traffic, and are not live
          road advice. Arrange arrival and return travel separately.
        </div>
        {result.excluded.length > 0 && (
          <aside className="rounded-md bg-warning p-5 mb-7">
            <h2 className="flex items-center gap-2 font-semibold text-sm text-warning-foreground">
              <TriangleAlert size={17} />
              Not included this month
            </h2>
            <div className="flex flex-wrap gap-2 mt-3">
              {result.excluded.map((d) => (
                <Link
                  key={d.id}
                  to="/destinations/$id"
                  params={{ id: d.id }}
                  className="text-xs text-warning-foreground underline"
                >
                  {d.name} —{" "}
                  {seasonStatus(d, prefs.month) === "closed"
                    ? "seasonally closed"
                    : "seasonal risk"}
                </Link>
              ))}
            </div>
            <p className="mt-3 text-xs text-warning-foreground">
              Closures and road conditions vary. Check official advisories before you go.
            </p>
          </aside>
        )}
        {!result.days.length ? (
          <section className="py-12 text-center">
            <MountainEmpty />
            <h2 className="text-xl font-semibold mt-4">Let’s find a safer season.</h2>
            <p className="text-sm text-muted-foreground mt-3 max-w-md mx-auto">
              No suitable road itinerary matches these interests this month. Try another month or
              interest. Kedarnath requires a dedicated trek plan and official registration.
            </p>
            <Button asChild className="mt-5">
              <Link to="/plan">Adjust my trip</Link>
            </Button>
          </section>
        ) : (
          <div className="timeline">
            {result.days.map((d) => (
              <section key={d.day} className="timeline-day">
                <span className="day-number">{d.day}</span>
                <div className="flex flex-wrap gap-2 items-center justify-between">
                  <h2 className="font-semibold text-xl">{d.destination.name}</h2>
                  <span className="text-xs text-muted-foreground">
                    {d.isRestDay ? "A little breathing room" : "Explore & settle in"}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {d.isRestDay
                    ? "Enjoy a slower day around your base. Keep activities short and optional."
                    : d.destination.description}
                </p>
                <div className="mt-4 grid gap-3 border-b pb-6">
                  <p className="flex gap-2 items-center text-xs">
                    <Car size={15} className="text-primary" />
                    {d.driveHours
                      ? `${d.driveHours} hr estimated drive from ${result.days[d.day - 2]?.destination.name ?? "previous stop"}`
                      : d.day === 1
                        ? "Start here · arrival travel not included"
                        : "No intercity drive today"}
                  </p>
                  <p className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
                    <Leaf size={15} className="text-primary shrink-0" />
                    {d.note}
                  </p>
                  <p className="flex gap-2 text-xs items-center">
                    <House size={15} className="text-primary" />
                    Overnight: {d.stay?.name ?? `Stay in ${d.destination.name}`}
                    <span className="text-muted-foreground">(sample)</span>
                  </p>
                  <Link
                    to="/destinations/$id"
                    params={{ id: d.destination.id }}
                    className="text-xs text-primary underline w-fit"
                  >
                    View destination & hill travel tips
                  </Link>
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
function MountainEmpty() {
  return <Compass size={42} className="mx-auto text-primary" />;
}
