import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  MapPin,
  CalendarDays,
  Route as RouteIcon,
  House,
  Sprout,
  ArrowUpRight,
  Mountain,
} from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { DestinationCard } from "@/components/DestinationCard";
import { Button } from "@/components/ui/button";
import { destinations, heroImage, months } from "@/data/mockData";
import { pageHead } from "@/lib/metadata";
import { seasonStatus } from "@/lib/generateItinerary";
import type { Destination } from "@/types/travel";
export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { region?: string; month?: number } => ({
    ...(typeof s["region"] === "string" ? { region: s["region"] } : {}),
    ...(Number(s["month"]) ? { month: Number(s["month"]) } : {}),
  }),
  head: () =>
    pageHead(
      "Plan the hills, the realistic way",
      "Explore Uttarakhand with season-aware routes, welcoming local stays and practical hill travel advice.",
    ),
  component: Index,
});
function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const month = Math.max(1, Math.min(12, search.month ?? 11));
  const region = search.region ?? "All places";
  const [expanded, setExpanded] = useState(false);
  const ranked = [...destinations]
    .filter((d) => region === "All places" || d.region === region)
    .sort(
      (a, b) =>
        Number(seasonStatus(b, month) === "good") - Number(seasonStatus(a, month) === "good"),
    );
  // Give the first row a varied snapshot of both regions.
  const preferred = ["rishikesh", "nainital", "auli"]
    .map((id) => ranked.find((d) => d.id === id))
    .filter((d): d is Destination => d !== undefined && seasonStatus(d, month) === "good");
  const cards = [...preferred, ...ranked.filter((d) => !preferred.includes(d))].slice(
    0,
    expanded ? 8 : 3,
  );
  return (
    <SiteLayout>
      <section className="hero">
        <img
          src={heroImage}
          alt="Forested Uttarakhand valleys beneath snow-capped Himalayan peaks"
          fetchPriority="high"
        />
        <div className="shell hero-content">
          <span className="hero-eyebrow">
            <Mountain size={14} />
            Your local companion in Uttarakhand
          </span>
          <h1>
            Plan the hills,
            <br />
            the realistic way<span className="text-sunrise">.</span>
          </h1>
          <p className="hero-copy">
            Less guesswork. More mountain moments.
            <br />
            Thoughtful routes, the right season, and a little local wisdom.
          </p>
          <Button variant="hero" size="lg" asChild className="mt-7">
            <Link to="/plan">
              Plan my trip <ArrowRight size={17} />
            </Link>
          </Button>
          <p className="mt-3 text-[11px] opacity-75">Garhwal & Kumaon. At your own pace.</p>
        </div>
        <span className="hero-location">
          <MapPin size={13} />
          Somewhere you’d rather be, Uttarakhand
        </span>
      </section>
      <section className="value-strip">
        <div className="shell grid grid-cols-3 gap-3 md:gap-12">
          {[
            {
              icon: CalendarDays,
              title: "Season-aware",
              copy: "The right places, at the right time.",
            },
            { icon: RouteIcon, title: "Safe routes", copy: "Realistic drives. Room to breathe." },
            { icon: House, title: "Local stays", copy: "Warm welcomes, close to the hills." },
          ].map(({ icon: Icon, title, copy }) => (
            <div key={title} className="value-item">
              <span className="value-icon">
                <Icon size={19} strokeWidth={1.6} />
              </span>
              <div>
                <h2 className="text-[11px] md:text-sm font-semibold">{title}</h2>
                <p className="value-description mt-1 text-xs text-muted-foreground">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="shell section">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 text-[10px] uppercase tracking-[1.6px] text-muted-foreground">
              <span className="size-1.5 bg-sunrise rounded-full" />A good time to go
            </div>
            <h2 className="section-title">Popular this season</h2>
            <p className="text-sm text-muted-foreground mt-2">
              A few places the hills are calling you to.
            </p>
          </div>
          <label className="flex gap-2 items-center border rounded-md bg-card px-3 h-10 text-xs text-muted-foreground">
            <CalendarDays size={14} />
            <select
              aria-label="Season month"
              className="bg-transparent outline-hidden text-foreground"
              value={month}
              onChange={(e) =>
                navigate({ search: (prev) => ({ ...prev, month: Number(e.target.value) }) })
              }
            >
              {months.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-6 mb-5 flex items-center gap-2">
          {["All places", "Garhwal", "Kumaon"].map((r) => (
            <Button
              size="sm"
              variant="chip"
              key={r}
              aria-pressed={region === r}
              onClick={() => navigate({ search: (prev) => ({ ...prev, region: r }) })}
            >
              {r === "All places" && <Mountain size={13} />} {r}
            </Button>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {cards.map((d) => (
            <DestinationCard key={d.id} destination={d} month={month} />
          ))}
        </div>
        <div className="flex justify-center mt-5">
          <Button
            variant="ghost"
            className="text-primary text-xs"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show fewer places" : "Explore more places"}
            <ArrowRight size={14} />
          </Button>
        </div>
      </section>
      <section className="shell pb-10">
        <div className="travel-note">
          <span className="value-icon bg-card">
            <Sprout size={23} strokeWidth={1.6} />
          </span>
          <div>
            <h2 className="font-semibold text-sm">The best trips leave a little breathing room.</h2>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              Mountain miles take longer. We plan for the journey, not just the destination.
            </p>
          </div>
          <Link to="/plan" className="flex items-center gap-2 text-xs font-semibold text-primary">
            Find your pace
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
