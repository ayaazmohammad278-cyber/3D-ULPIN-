import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BedDouble, Box, Building2, Droplets, Globe, LandPlot, Layers, LayoutDashboard, MapPin, Ruler, Search, ShieldCheck, Zap } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Brand } from "@/components/app/shell";
import { ALL_LAYERS, Viewer3D } from "@/components/three/Viewer3D";
import { findProperty, floorsLabel, landArea, useStore } from "@/lib/data/store";
import { fmtSqm, validateUlpin } from "@/lib/data/ulpin";

const HERO_ULPIN = "DL071049882104";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "3D ULPIN — Your Land. Your Property. One Digital Identity." },
      { name: "description", content: "Enter a 14-character ULPIN to explore a land parcel, its building, floors, rooms, parking and utilities in interactive 3D. Prototype with fictional demo data." },
      { property: "og:title", content: "3D ULPIN — Your Land. Your Property. One Digital Identity." },
      { property: "og:description", content: "Explore land parcels and buildings in interactive 3D by ULPIN. Prototype with fictional demo data." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const CAPABILITIES = [
  { icon: LandPlot, title: "3D Land Mapping", text: "Geo-referenced parcel polygons with exact boundary lengths, setback zones, and ward-level GIS context." },
  { icon: Layers, title: "Floor Exploration", text: "Interactive vertical floor-plate stacking with cutaway and exploded-view inspection for every level." },
  { icon: BedDouble, title: "Room-Level Details", text: "Room dimensions, carpet area calculations, and door/window schedules for each unit." },
  { icon: Droplets, title: "Infrastructure Mapping", text: "Color-coded 3D layers for water, electrical, gas, drainage pipelines, and parking slots." },
];
const STEPS = [
  ["Enter 14-Char ULPIN", "Look up any registered demo parcel using its unique land identification code."],
  ["Inspect Parcel & GIS", "Review public land dimensions, boundary coordinates, and zoning status on the parcel map."],
  ["Explore 3D Structure", "Navigate building models, slice individual floors, inspect rooms, and toggle underground utilities."],
  ["Authorize Ownership", "Request owner-approved access for sensitive owner records, room layouts, and utility schematics."],
] as const;
const BENEFITS = [
  { icon: ShieldCheck, title: "Zero-Trust Privacy", text: "Owner details and private layouts stay masked until explicit authorization is granted." },
  { icon: Ruler, title: "Survey-Grade Metrics", text: "Consistent Sq. Mt. and Sq. Ft. measurements across parcel, floor, and room records." },
  { icon: Zap, title: "Utility Clash Prevention", text: "Teams can inspect water, power, gas, and sewage routes before excavation." },
  { icon: Building2, title: "Multi-Story Clarity", text: "Links apartment floors and parking directly to the underlying ULPIN." },
];
const cardCls = "bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg";

function Landing() {
  const navigate = useNavigate();
  const user = useStore((s) => s.user);
  const hero = useStore((s) => findProperty(s, HERO_ULPIN) ?? s.properties[0]);
  const [q, setQ] = useState(HERO_ULPIN);
  const [error, setError] = useState<string | null>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err = validateUlpin(q);
    setError(err);
    if (!err) void navigate({ to: "/search", search: { q } });
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col">
      <header className="bg-navy text-on-navy border-b border-navy-surface sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
          <Link to="/" className="flex items-center gap-gutter-sm shrink-0"><Brand tagline="Land Parcel Identity" /></Link>
          <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-lg">
            <Link to="/" className="font-label text-label-lg text-cyan-accent">Home</Link>
            <Link to="/search" className="font-label text-label-lg text-on-navy-surface hover:text-on-navy transition-colors">Explore Properties</Link>
            <a href="#how-it-works" className="font-label text-label-lg text-on-navy-surface hover:text-on-navy transition-colors">How It Works</a>
            <a href="#benefits" className="font-label text-label-lg text-on-navy-surface hover:text-on-navy transition-colors">About</a>
          </nav>
          <div className="flex items-center gap-gutter-sm">
            <Link to="/dashboard" className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-navy-surface text-on-navy-surface hover:text-on-navy font-label text-label-lg transition-colors">
              <LayoutDashboard className="w-4 h-4" aria-hidden /><span>Dashboard</span>
            </Link>
            <Link to={user ? "/profile" : "/login"} className="inline-flex items-center justify-center px-gutter-lg py-2 bg-royal-blue text-on-royal-blue rounded hover:bg-cyan-accent font-label text-label-lg transition-colors">
              {user ? "My Account" : "Login"}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-navy text-on-navy py-section lg:py-20 border-b border-navy-surface">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg min-w-0">
              <div className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full bg-navy-surface border border-cyan-accent/30 text-cyan-accent">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden />
                <span className="font-label text-label-sm">3D Geospatial Property Prototype • DEMO DATA</span>
              </div>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-navy text-balance">Your Land. Your Property. One Digital Identity.</h1>
              <p className="font-body text-body-lg text-on-navy-surface max-w-prose text-pretty">
                3D ULPIN links a 14-character Unique Land Parcel Identification Number to its parcel boundaries, buildings, individual floors, rooms, parking, and underground utilities — explored as one interactive 3D model. Interior and utility data come from authorized surveys and plans; this prototype uses fictional records.
              </p>
              <form onSubmit={submit} noValidate className="bg-light-surface-container-lowest p-2 rounded-md shadow-lg flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
                <div className="relative flex-1 flex items-center">
                  <Search className="w-5 h-5 text-light-on-surface-variant absolute left-3 pointer-events-none" aria-hidden />
                  <input type="text" value={q} onChange={(e) => { setQ(e.target.value.toUpperCase()); setError(null); }} maxLength={14} aria-label="Enter 14-character ULPIN" aria-invalid={!!error}
                    placeholder="Enter 14-char ULPIN (e.g. DL071049882104)" className="w-full pl-10 pr-3 py-2.5 bg-transparent border-0 font-mono text-mono-md text-light-on-surface placeholder:text-light-on-surface-variant outline-hidden uppercase" />
                </div>
                <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-royal-blue text-on-royal-blue rounded hover:bg-cyan-accent transition-colors shrink-0">
                  <Box className="w-4 h-4" aria-hidden /><span className="font-label text-label-lg">Explore Property</span>
                </button>
              </form>
              {error && <p role="alert" className="font-label text-label-lg text-warning -mt-3">{error}</p>}
              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs text-on-navy-surface">
                <div className="flex items-center gap-gutter-xs"><LandPlot className="w-4 h-4 text-cyan-accent" aria-hidden /><span className="font-label text-label-sm">14-Character Parcel ID</span></div>
                <div className="flex items-center gap-gutter-xs"><Layers className="w-4 h-4 text-cyan-accent" aria-hidden /><span className="font-label text-label-sm">Floor &amp; Room Twin</span></div>
                <div className="flex items-center gap-gutter-xs"><Globe className="w-4 h-4 text-cyan-accent" aria-hidden /><span className="font-label text-label-sm">GIS-Ready &amp; Utility Layers</span></div>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              {hero && (
                <div className="bg-navy-surface border border-cyan-accent/25 rounded-lg p-gutter-md shadow-2xl flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-xs min-w-0">
                      <MapPin className="w-4 h-4 text-cyan-accent shrink-0" aria-hidden />
                      <span className="font-mono text-mono-md text-on-navy truncate">ULPIN: {hero.ulpin}</span>
                    </div>
                    <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-royal-blue text-on-royal-blue whitespace-nowrap">Live 3D • Drag to rotate</span>
                  </div>
                  <div className="relative rounded overflow-hidden border border-navy cad-grid h-72 sm:h-80">
                    <Viewer3D property={hero} layers={{ ...ALL_LAYERS, parking: false }} floorId={hero.buildings[0]?.floors[2]?.id ?? null} />
                  </div>
                  <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-xs">
                    <div className="bg-navy rounded p-gutter-sm border border-navy-surface"><span className="font-label text-label-sm text-on-navy-surface block">Parcel Area</span><span className="font-title text-title-md text-cyan-accent tabular-nums">{fmtSqm(landArea(hero))}</span></div>
                    <div className="bg-navy rounded p-gutter-sm border border-navy-surface"><span className="font-label text-label-sm text-on-navy-surface block">Structure</span><span className="font-title text-title-md text-on-navy tabular-nums">{floorsLabel(hero)}</span></div>
                    <div className="bg-navy rounded p-gutter-sm border border-navy-surface"><span className="font-label text-label-sm text-on-navy-surface block">Utilities</span><span className="font-title text-title-md text-on-navy">{hero.utilities.length} Mapped</span></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-section max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg mb-gutter-sm">Unified Spatial Intelligence for Every Parcel</h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">From parcel boundaries down to individual room measurements and underground utility lines.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {CAPABILITIES.map((c) => (
              <article key={c.title} className={`h-full ${cardCls} shadow-xs flex flex-col gap-gutter-md`}>
                <div className="w-11 h-11 rounded bg-light-surface-container-low text-light-primary flex items-center justify-center"><c.icon className="w-5 h-5" aria-hidden /></div>
                <h3 className="font-headline text-headline-sm">{c.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{c.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-light-surface-container-low py-section border-y border-light-outline-variant scroll-mt-16">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg">
            <div className="max-w-2xl mb-gutter-xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg mb-gutter-sm">How 3D ULPIN Works</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">Four structured stages from parcel lookup to authorized 3D inspection.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {STEPS.map(([title, text], i) => (
                <div key={title} className={`${cardCls} flex flex-col gap-gutter-sm`}>
                  <span className="font-mono text-mono-md text-light-primary">STEP 0{i + 1}</span>
                  <h3 className="font-headline text-headline-sm">{title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="benefits" className="py-section max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg scroll-mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg">Built for Citizens, Planners &amp; Revenue Authorities</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">Reduce boundary disputes, support infrastructure maintenance, and keep a strict line between public spatial data and private ownership records.</p>
              <div className="pt-gutter-sm">
                <Link to="/viewer/$ulpin" params={{ ulpin: "KA010883421905" }} className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 bg-royal-blue text-on-royal-blue rounded hover:bg-cyan-accent font-label text-label-lg transition-colors">
                  <Box className="w-4 h-4" aria-hidden /><span>Launch Interactive 3D Demo</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {BENEFITS.map((b) => (
                <div key={b.title} className={`${cardCls} flex flex-col gap-gutter-xs`}>
                  <div className="flex items-center gap-gutter-xs text-light-primary"><b.icon className="w-5 h-5" aria-hidden /><h3 className="font-title text-title-md text-light-on-surface">{b.title}</h3></div>
                  <p className="font-body text-body-md text-light-on-surface-variant">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy text-on-navy-surface border-t border-navy-surface py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm"><Box className="w-5 h-5 text-cyan-accent" aria-hidden /><span className="font-title text-title-md text-on-navy">3D ULPIN Platform</span></div>
            <p className="font-body text-body-md">Concept prototype for digital land &amp; property mapping • DEMO DATA • Not an official government service</p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-lg font-label text-label-sm">
            <Link to="/search" className="hover:text-on-navy">ULPIN Directory</Link>
            <Link to="/access" className="hover:text-on-navy">Privacy &amp; Authorization</Link>
            <Link to="/admin" className="hover:text-on-navy">Admin Portal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
