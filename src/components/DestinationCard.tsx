import { Link } from "@tanstack/react-router";
import { MapPin, ArrowUpRight, Leaf, TriangleAlert } from "lucide-react";
import { seasonStatus } from "@/lib/generateItinerary";
import type { Destination } from "@/types/travel";
export function DestinationCard({
  destination: d,
  month,
}: {
  destination: Destination;
  month: number;
}) {
  const status = seasonStatus(d, month);
  return (
    <Link
      to="/destinations/$id"
      params={{ id: d.id }}
      className="destination-card block"
      aria-label={`Explore ${d.name}`}
    >
      <div className="destination-image">
        <img src={d.image} alt={d.image_alt} loading="lazy" />
        <span className="image-tag">{d.region.toUpperCase()}</span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold">{d.name}</h3>
          <ArrowUpRight size={19} className="text-primary" />
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">{d.highlight}</p>
        <div className="mt-5 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin size={12} />
            {d.altitude_m.toLocaleString("en-IN")} m altitude
          </span>
          <span
            className={
              status === "closed" || status === "risky"
                ? "season-tag bg-warning text-warning-foreground"
                : "season-tag"
            }
          >
            {status === "closed" || status === "risky" ? (
              <TriangleAlert size={11} />
            ) : (
              <Leaf size={11} />
            )}{" "}
            {status === "good"
              ? "Great this month"
              : status === "closed"
                ? "Seasonally closed"
                : status === "risky"
                  ? "Season caution"
                  : "Quieter season"}
          </span>
        </div>
      </div>
    </Link>
  );
}
