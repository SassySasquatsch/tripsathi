import { Phone, ShieldCheck, Ambulance, Radio, Headphones } from "lucide-react";
import { emergency_contacts } from "@/data/mockData";
import { Button } from "@/components/ui/button";
const icons = [ShieldCheck, Ambulance, Radio, Headphones];
export function EmergencyList() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {emergency_contacts.map((c, i) => {
        const Icon = icons[i] ?? Phone;
        return (
          <article key={c.id} className="rounded-lg border bg-card p-5">
            <div className="flex items-center gap-3">
              <span className="value-icon">
                <Icon size={20} />
              </span>
              <h3 className="font-semibold">{c.name}</h3>
            </div>
            <p className="mt-3 mb-5 text-sm text-muted-foreground leading-relaxed">
              {c.description}
            </p>
            <Button variant="outline" asChild>
              <a href={`tel:${c.phone}`}>
                <Phone size={15} />
                Call {c.phone}
              </a>
            </Button>
          </article>
        );
      })}
    </div>
  );
}
