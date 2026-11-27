import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  MapPin,
  Mountain,
  CalendarDays,
  CloudSun,
  Route as Road,
  TriangleAlert,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { StayCard } from "@/components/StayCard";
import { EmergencyList } from "@/components/EmergencyList";
import { destinations, homestays, months } from "@/data/mockData";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/destinations/$id")({
  head: ({ params }) => {
    const d = destinations.find((d) => d.id === params.id);
    return pageHead(
      d?.name ?? "Destination not found",
      d?.description ?? "Find your next Uttarakhand destination with TripSathi.",
    );
  },
  component: DestinationDetail,
});
function DestinationDetail() {
  const { id } = Route.useParams();
  const d = destinations.find((d) => d.id === id);
  if (!d)
    return (
      <SiteLayout>
        <div className="shell py-20 text-center">
          <h1 className="text-2xl font-bold">This place isn’t in our guide yet.</h1>
          <Link to="/" className="block mt-5 text-primary underline">
            Explore our destinations
          </Link>
        </div>
      </SiteLayout>
    );
  return (
    <SiteLayout>
      <div className="shell pb-12">
        <div className="page-heading">
          <Link to="/" className="flex items-center gap-2 text-xs text-primary mb-5">
            <ArrowLeft size={14} />
            All destinations
          </Link>
          <span className="text-xs text-primary flex items-center gap-1 mb-2">
            <MapPin size={13} />
            {d.region}, Uttarakhand
          </span>
          <h1>
            {d.name}
            <span className="text-sunrise">.</span>
          </h1>
          <p className="text-sm text-muted-foreground">{d.highlight}</p>
        </div>
        <img className="detail-photo" src={d.image} alt={d.image_alt} />
        <p className="text-[10px] text-muted-foreground mt-2">
          AI-generated destination illustration; not a verified location photograph.
        </p>
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 mt-8">
          <div>
            <p className="text-base leading-relaxed">{d.description}</p>
            <div className="flex flex-wrap gap-6 mt-6 text-sm">
              <span className="flex gap-2 items-center">
                <Mountain size={18} className="text-primary" />
                {d.altitude_m.toLocaleString("en-IN")} m altitude
              </span>
              <span className="flex gap-2 items-start">
                <CalendarDays size={18} className="text-primary shrink-0" />
                <span>
                  Best months: {d.best_months.map((m) => months[m - 1]?.slice(0, 3)).join(", ")}
                </span>
              </span>
            </div>
            <h2 className="section-title mt-9 mb-5">Hill travel tips</h2>
            <div className="space-y-5">
              {[
                { key: "altitude" as const, label: "Altitude", icon: Mountain },
                { key: "road" as const, label: "Roads", icon: Road },
                { key: "weather" as const, label: "Weather", icon: CloudSun },
              ].map(({ key, label, icon: Icon }) => (
                <div key={key} className="flex gap-3">
                  <Icon size={20} className="text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-semibold">{label}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                      {d.tips[key]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside>
            <div className="rounded-md bg-warning p-5">
              <h2 className="flex gap-2 items-center text-sm font-semibold text-warning-foreground">
                <TriangleAlert size={17} />
                Seasonal heads-up
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-warning-foreground">
                {d.closed_months.length
                  ? `Typically closed: ${d.closed_months.map((m) => months[m - 1]?.slice(0, 3)).join(", ")}. `
                  : ""}
                {d.avoid_months.length
                  ? `Extra caution: ${d.avoid_months.map((m) => months[m - 1]?.slice(0, 3)).join(", ")}.`
                  : ""}{" "}
                Always check current weather and road access.
              </p>
            </div>
            <h2 className="font-semibold text-lg mt-7 mb-4">Nearby local stays</h2>
            {homestays
              .filter((s) => s.destination_id === id)
              .map((s) => (
                <StayCard key={s.id} stay={s} />
              ))}
          </aside>
        </div>
        <h2 className="section-title mt-12 mb-5">Help, when you need it</h2>
        <EmergencyList />
      </div>
    </SiteLayout>
  );
}
