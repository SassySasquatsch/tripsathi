import { createFileRoute } from "@tanstack/react-router";
import { House, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { StayCard } from "@/components/StayCard";
import { EmergencyList } from "@/components/EmergencyList";
import { Button } from "@/components/ui/button";
import { homestays, destinations } from "@/data/mockData";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/stays")({
  validateSearch: (s: Record<string, unknown>): { region?: string } =>
    typeof s["region"] === "string" ? { region: s["region"] } : {},
  head: () =>
    pageHead(
      "Local stays & helpful numbers",
      "Discover sample homestays around Uttarakhand and keep essential emergency contacts close.",
    ),
  component: Stays,
});
function Stays() {
  const { region = "All stays" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const stays = homestays.filter(
    (s) =>
      region === "All stays" ||
      destinations.find((d) => d.id === s.destination_id)?.region === region,
  );
  return (
    <SiteLayout>
      <div className="shell pb-12">
        <div className="page-heading">
          <span className="text-xs text-primary flex gap-2 items-center mb-3">
            <House size={16} />A warmer way to stay
          </span>
          <h1>
            Local stays, lasting memories<span className="text-sunrise">.</span>
          </h1>
          <p className="text-sm text-muted-foreground">
            Village mornings, home-cooked meals, and a welcome that feels personal.
          </p>
        </div>
        <div className="info-line">
          <ShieldCheck size={19} className="shrink-0" />
          These are sample homestays with indicative prices, not verified listings. Phone contacts
          and bookings aren’t available in this preview.
        </div>
        <div className="flex gap-2 mt-6 mb-6">
          {["All stays", "Garhwal", "Kumaon"].map((r) => (
            <Button
              key={r}
              variant="chip"
              size="sm"
              aria-pressed={region === r}
              onClick={() => navigate({ search: { region: r } })}
            >
              {r}
            </Button>
          ))}
        </div>
        {stays.length ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stays.map((s) => (
              <StayCard stay={s} key={s.id} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground py-10">
            No stays match this region. Choose another region.
          </p>
        )}
        <h2 className="section-title mt-12 mb-3">Essential numbers, always close</h2>
        <p className="text-sm text-muted-foreground mb-6">
          For immediate danger, call 112. Mobile coverage can be limited in remote valleys.
        </p>
        <EmergencyList />
      </div>
    </SiteLayout>
  );
}
