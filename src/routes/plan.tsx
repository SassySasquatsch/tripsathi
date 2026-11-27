import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Compass,
  LoaderCircle,
  Minus,
  Plus,
  Leaf,
  Route as RouteIcon,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { interests, months } from "@/data/mockData";
import { pageHead } from "@/lib/metadata";
import type { Interest, TripPreferences } from "@/types/travel";
export const Route = createFileRoute("/plan")({
  head: () =>
    pageHead(
      "Plan your trip",
      "Build a realistic Uttarakhand itinerary around your month, interests and travel pace.",
    ),
  component: Plan,
});
function Plan() {
  const navigate = Route.useNavigate();
  const [prefs, setPrefs] = useState<TripPreferences>({
    region: "Both",
    month: 11,
    days: 5,
    interests: ["Nature"],
    style: "Balanced",
  });
  const [loading, setLoading] = useState(false);
  const toggle = (i: Interest) =>
    setPrefs((p) => ({
      ...p,
      interests: p.interests.includes(i) ? p.interests.filter((v) => v !== i) : [...p.interests, i],
    }));
  return (
    <SiteLayout>
      <div className="shell">
        <div className="form-panel">
          <div className="page-heading">
            <span className="text-xs text-primary flex items-center gap-2 mb-3">
              <Compass size={16} />A journey that feels like you
            </span>
            <h1>
              Let’s plan your hill escape<span className="text-sunrise">.</span>
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A few details. A thoughtful route. Plenty of room to enjoy it.
            </p>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              await new Promise((resolve) => setTimeout(resolve, 650));
              await navigate({
                to: "/itinerary",
                search: {
                  region: prefs.region,
                  month: prefs.month,
                  days: prefs.days,
                  interests: prefs.interests.join(","),
                  style: prefs.style,
                },
              });
              setLoading(false);
            }}
          >
            <fieldset className="field-group">
              <legend className="field-label">Where would you like to wander?</legend>
              <div className="grid grid-cols-3 gap-3">
                {(["Garhwal", "Kumaon", "Both"] as const).map((r) => (
                  <Button
                    type="button"
                    key={r}
                    variant="chip"
                    size="lg"
                    aria-pressed={prefs.region === r}
                    onClick={() => setPrefs({ ...prefs, region: r })}
                  >
                    {r}
                  </Button>
                ))}
              </div>
            </fieldset>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="field-group">
                <label className="field-label" htmlFor="month">
                  Month of travel
                </label>
                <select
                  id="month"
                  value={prefs.month}
                  className="form-field"
                  onChange={(e) => setPrefs({ ...prefs, month: Number(e.target.value) })}
                >
                  {months.map((m, i) => (
                    <option key={m} value={i + 1}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="days">
                  How many days?
                </label>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    disabled={prefs.days <= 2}
                    aria-label="Fewer days"
                    onClick={() => setPrefs({ ...prefs, days: prefs.days - 1 })}
                  >
                    <Minus />
                  </Button>
                  <input
                    id="days"
                    type="number"
                    min="2"
                    max="10"
                    required
                    className="form-field text-center"
                    value={prefs.days}
                    onChange={(e) =>
                      setPrefs({
                        ...prefs,
                        days: Math.max(2, Math.min(10, Number(e.target.value) || 2)),
                      })
                    }
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    disabled={prefs.days >= 10}
                    aria-label="More days"
                    onClick={() => setPrefs({ ...prefs, days: prefs.days + 1 })}
                  >
                    <Plus />
                  </Button>
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  2–10 days, with time to take it all in.
                </p>
              </div>
            </div>
            <fieldset className="field-group">
              <legend className="field-label">What draws you to the hills?</legend>
              <div className="flex flex-wrap gap-2">
                {interests.map((i) => (
                  <Button
                    type="button"
                    key={i}
                    variant="chip"
                    aria-pressed={prefs.interests.includes(i)}
                    onClick={() => toggle(i)}
                  >
                    {i}
                  </Button>
                ))}
              </div>
            </fieldset>
            <fieldset className="field-group">
              <legend className="field-label">Your travel pace</legend>
              <div className="grid grid-cols-2 gap-3">
                {(["Relaxed", "Balanced"] as const).map((s, i) => (
                  <Button
                    type="button"
                    key={s}
                    variant="chip"
                    size="lg"
                    aria-pressed={prefs.style === s}
                    onClick={() => setPrefs({ ...prefs, style: s })}
                  >
                    {i === 0 ? <Leaf /> : <RouteIcon />}
                    {s}
                  </Button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {prefs.style === "Relaxed"
                  ? "Fewer moves, easy days, drives up to 4 hours."
                  : "A little more exploring, with drives up to 6 hours."}
              </p>
            </fieldset>
            <div className="info-line mb-6">
              <Leaf size={19} className="shrink-0 mt-0.5" />
              We’ll keep seasonal closures and long mountain drives out of your route. Actual
              conditions can change.
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle className="loading-icon" />
                  Finding your mountain rhythm…
                </>
              ) : (
                <>
                  Create my itinerary
                  <ArrowRight />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </SiteLayout>
  );
}
