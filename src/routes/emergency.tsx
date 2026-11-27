import { createFileRoute } from "@tanstack/react-router";
import { ShieldPlus, Phone, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { EmergencyList } from "@/components/EmergencyList";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/emergency")({
  head: () =>
    pageHead(
      "Emergency assistance",
      "Tap-to-call police, ambulance, disaster control and tourist assistance for journeys in Uttarakhand.",
    ),
  component: Emergency,
});
function Emergency() {
  return (
    <SiteLayout>
      <div className="shell max-w-4xl pb-12">
        <div className="page-heading">
          <span className="flex gap-2 items-center mb-3 text-xs text-primary">
            <ShieldPlus size={16} />A little peace of mind
          </span>
          <h1>
            Help is a call away<span className="text-sunrise">.</span>
          </h1>
          <p className="text-sm text-muted-foreground">
            Keep these numbers close, wherever the hills take you.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 bg-secondary p-5 rounded-md mb-7">
          <div>
            <h2 className="font-semibold">In immediate danger?</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Call the national emergency number.
            </p>
          </div>
          <Button size="lg" asChild>
            <a href="tel:112">
              <Phone />
              Call 112
            </a>
          </Button>
        </div>
        <EmergencyList />
        <section className="mt-10">
          <h2 className="text-xl font-semibold mb-4 flex gap-2 items-center">
            <MapPin size={20} className="text-primary" />
            Before you head into the hills
          </h2>
          <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li>Share your route and overnight stay with someone you trust.</li>
            <li>Download offline maps. Mobile coverage is patchy in remote valleys.</li>
            <li>Give responders your nearest village, road marker, and location coordinates.</li>
            <li>
              For altitude symptoms, stop ascending and seek medical help. If symptoms worsen,
              descend safely.
            </li>
            <li>Check district road and weather advisories before every mountain drive.</li>
          </ul>
          <p className="text-xs text-muted-foreground border-t pt-5 mt-6">
            Numbers are general public helplines, not a guarantee of connectivity or response. This
            guide does not provide live emergency monitoring.
          </p>
        </section>
      </div>
    </SiteLayout>
  );
}
