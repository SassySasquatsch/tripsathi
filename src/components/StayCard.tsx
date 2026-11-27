import { House, MapPin, Phone } from "lucide-react";
import { destinations } from "@/data/mockData";
import type { Homestay } from "@/types/travel";
export function StayCard({ stay }: { stay: Homestay }) {
  const d = destinations.find((d) => d.id === stay.destination_id);
  return (
    <article className="rounded-lg border bg-card p-5">
      <div className="flex gap-3 items-center">
        <span className="value-icon">
          <House size={20} />
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold">{stay.name}</h3>
          <p className="mt-1 flex gap-1 items-center text-xs text-muted-foreground">
            <MapPin size={12} />
            {d?.name}
          </p>
        </div>
      </div>
      <div className="mt-5 border-t pt-4 flex flex-wrap justify-between gap-3">
        <span className="text-sm font-medium text-primary">{stay.price_range}</span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Phone size={12} />
          {stay.phone}
        </span>
      </div>
      <span className="mt-3 block text-[10px] text-muted-foreground">
        Sample stay · indicative pricing, not a verified listing
      </span>
    </article>
  );
}
