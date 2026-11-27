import { Link, useLocation } from "@tanstack/react-router";
import { Mountain, Home, Compass, House, ShieldPlus, Heart, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
const links = [
  { to: "/" as const, label: "Home", icon: Home },
  { to: "/plan" as const, label: "Plan", icon: Compass },
  { to: "/stays" as const, label: "Stays", icon: House },
  { to: "/emergency" as const, label: "Emergency", icon: ShieldPlus },
];
export function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const nav = links.map(({ to, label, icon: Icon }) => (
    <Link
      key={to}
      to={to}
      className="nav-link"
      data-active={pathname === to || (to === "/plan" && pathname === "/itinerary")}
    >
      <Icon size={17} />
      {label}
    </Link>
  ));
  return (
    <>
      <header className="site-header">
        <div className="shell flex h-full items-center justify-between gap-4">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Mountain size={24} strokeWidth={1.6} />
            </span>
            TripSathi<span className="text-sunrise">.</span>
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav flex items-center gap-2">
            {nav}
          </nav>
          <span className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-sunrise" />
            Made for the mountains
          </span>
          <Mountain className="md:hidden text-primary" size={23} strokeWidth={1.3} />
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            A little local wisdom. A better hill journey.{" "}
            <Heart size={12} className="text-sunrise" />
          </span>
          <Link to="/emergency" className="flex items-center gap-1">
            Travel thoughtfully. Stay safe.
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </footer>
      <nav aria-label="Mobile navigation" className="bottom-nav">
        {nav}
      </nav>
    </>
  );
}
