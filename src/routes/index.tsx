import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import hero from "@/assets/hero.jpg";
import work from "@/assets/work.jpg";
import office from "@/assets/office.jpg";
import relocation from "@/assets/mstidy-relocation.jpg";
import estate from "@/assets/mstidy-estate.jpg";

const TITLE = "MsTidy Abuja — Specialized Cleaning & Relocation Concierge";
const DESC =
  "MsTidy prepares, relocates and maintains residential and commercial properties across FCT, Abuja — specialized cleaning and relocation concierge from one accountable partner. Request a tailored quote.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categories = [
  { n: "01", t: "Specialized Cleaning Services", href: "#specialized-cleaning", d: "Our mother service: detailed cleaning that prepares residential and commercial properties for inspection, occupation, business operations or handover.", items: ["Post-construction & post-renovation", "Property transition (move-in / move-out)", "Estate & common-area cleaning"] },
  { n: "02", t: "Relocation Concierge", href: "#relocation-concierge", d: "A coordinated move for households, offices and businesses — planned, packed, transported and set up so you settle in quickly.", items: ["Move planning & coordination", "Packing & transportation", "Unpacking & setup support"] },
];

const steps = [
  ["Request a quote", "Tell us about the property, its size and condition."],
  ["Site assessment", "We review the scope and agree a plan and timeline."],
  ["Meticulous clean", "Our team cleans, details and fumigates as required."],
  ["Move-in ready", "A final walkthrough so the space is ready for occupancy."],
];

const pillars = [
  { n: "01", id: "specialized-cleaning", title: "Specialized Cleaning Services", tag: "Post-construction · Post-renovation · Transition", intro: "Specialized cleaning for residential and commercial properties, addressing construction residue, renovation debris and accumulated dirt to prepare properties for inspection, occupation, business operations, presentation or handover.", image: hero, alt: "Newly finished living room after detailed post-construction cleaning", items: [
    ["Post-Construction Detailing", "Removal of construction dust, cement and plaster residue, paint splashes, adhesive deposits and protective coverings, with detailed cleaning of floors, walls, windows, doors, fixtures and fittings ready for inspection and final handover."],
    ["Post-Renovation Detailing", "Removal of renovation dust, paint marks, adhesive residue, protective coverings and debris from surfaces, fixtures and fittings, restoring renovated spaces for occupation or continued use."],
    ["Property Transition Detailing", "Detailed cleaning before or after occupancy, tenancy changes, sales, leases or facility handovers, preparing interiors for incoming occupants, tenants, owners or business operations."],
  ] },
  { n: "02", id: "relocation-concierge", title: "Relocation Concierge", tag: "Household · Office · Business moves", intro: "Coordinated relocation for residential and commercial clients, handling the move through organised planning, careful packing, transportation and unpacking support.", image: relocation, alt: "Two movers carefully carrying wrapped furniture and boxes into an apartment", items: [
    ["Move Planning & Coordination", "An assessment of moving requirements, followed by scheduling, packing arrangements, logistics and coordination of every stage for an orderly, efficient relocation."],
    ["Packing & Transportation", "Professional packing, wrapping, handling and transport of belongings, furniture, office contents and equipment from departure to destination."],
    ["Unpacking & Setup Support", "Unpacking, placement and organisation of belongings and furniture at the destination, helping you settle into new premises efficiently."],
  ] },
  { n: "03", id: "estate-cleaning", title: "Estate & Common-Area Cleaning", tag: "Residential estates · Commercial complexes", intro: "Structured routine, scheduled and periodic intensive cleaning that helps property and facility managers keep shared environments clean, organised and presentable.", image: estate, alt: "Clean, well-swept internal road of a residential estate with clear gutters", items: [
    ["Estate Road & Street Cleaning", "Routine sweeping of internal roads, streets, pathways and outdoor areas, removing litter, leaves, dirt and visible waste."],
    ["Drainage & Gutter Cleaning", "Clearing silt, leaves and debris from drains and gutters to minimise blockages, stagnant water and flooding risk, especially in the rainy season."],
    ["Communal-Area Cleaning", "Sweeping, mopping, dusting and surface cleaning of entrances, walkways, lobbies, corridors, stairwells and communal halls."],
    ["Refuse Collection-Point Cleaning", "Removal of scattered waste, surface cleaning and deodorisation of bin stations to manage odours and minimise pest activity."],
    ["Periodic Intensive Cleaning", "Scheduled intensive cleaning of floors, glass, fixtures and communal facilities that need attention beyond routine maintenance."],
  ] },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-background text-foreground pb-16 md:pb-0">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-4">Skip to content</a>
      <header className="absolute inset-x-0 top-0 z-10">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 text-primary-foreground md:px-6">
          <a href="#" aria-label="MsTidy home" className="grid min-w-0 max-w-[15rem] text-milk sm:max-w-none">
            <span className="font-display text-3xl font-bold leading-none md:text-4xl">MsTidy</span>
            <span className="mt-1.5 text-[0.65rem] font-bold uppercase leading-snug tracking-[0.12em] md:text-xs">Post-Construction & Property Transition Specialists</span>
          </a>
          <div className="hidden gap-8 text-sm font-medium md:flex">
            <a href="#services" className="hover:text-brass">Services</a>
            <a href="#process" className="hover:text-brass">Process</a>
            <a href="#about" className="hover:text-brass">About</a>
            <a href="#portfolio" className="hover:text-brass">Portfolio</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="tel:+2348141282602" className="hidden items-center gap-2 text-xs lg:flex"><Phone className="size-4" />+234 814 128 2602</a>
            <Button asChild className="hidden bg-accent text-accent-foreground hover:bg-accent/90 md:inline-flex"><a href="#quote">Request a quote</a></Button>
            <Button variant="ghost" size="icon" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">{menuOpen ? <X /> : <Menu />}</Button>
          </div>
        </nav>
        {menuOpen && <nav id="mobile-menu" aria-label="Mobile navigation" className="mx-5 grid gap-4 rounded-sm bg-card p-6 text-foreground md:hidden">{[['services','Services'],['process','Process'],['about','About'],['portfolio','Portfolio'],['quote','Request a quote']].map(([id,label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}<a href="tel:+2348141282602">+234 814 128 2602</a></nav>}
      </header>

      <main id="main">
      <section className="relative flex min-h-[min(760px,88svh)] items-end overflow-hidden pt-36">
        <img src={hero} alt="Spotless newly finished living room" width={1600} height={1104} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-primary/20" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 text-primary-foreground md:px-6 md:pb-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-tagline">Specialized Cleaning · Relocation Concierge · FCT, Abuja</p>
          <h1 className="max-w-4xl text-5xl leading-tight md:text-7xl">Every property transition, <em className="text-brass">handled end to end.</em></h1>
          <p className="mt-6 max-w-2xl text-base opacity-90 md:text-lg">From construction handover to moving day, MsTidy prepares, relocates and maintains residential and commercial properties — one accountable partner from start to finish.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg" className="h-12 bg-accent text-accent-foreground hover:bg-accent/90"><a href="#quote">Request a free quote<ArrowUpRight /></a></Button>
            <Button asChild size="lg" variant="ghost" className="h-12 border border-primary-foreground/40"><a href="#services">Our services</a></Button>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <h2 className="max-w-xl text-4xl md:text-5xl">One partner. Two specialist services.</h2>
          <p className="max-w-sm text-muted-foreground">Homeowners, developers, property managers and businesses rely on MsTidy whenever a property changes hands, finishes construction or moves.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((c) => (
            <a key={c.n} href={c.href} className="group flex min-w-0 flex-col rounded-sm border border-border bg-card p-8 transition-colors hover:border-primary md:p-10">
              <span className="font-display text-brass">{c.n}</span>
              <h3 className="mt-6 break-words text-3xl md:text-4xl">{c.t}</h3>
              <p className="mt-4 text-muted-foreground">{c.d}</p>
              <ul className="mt-6 grid gap-2 text-sm">
                {c.items.map((it) => <li key={it} className="border-l-2 border-brass pl-3">{it}</li>)}
              </ul>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">See what's included<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:grid-cols-2">
          <figure><img src={work} alt="Illustrative image of a cleaner detailing a window" loading="lazy" width={928} height={1152} className="aspect-[4/5] w-full rounded-sm object-cover" /></figure>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass">About MsTidy</p>
            <h2 className="mt-5 text-4xl md:text-5xl">Detail is the whole job.</h2>
            <p className="mt-6 text-lg opacity-85">MsTidy is a premium property cleaning company specializing in post-construction, post-renovation, and property transition cleaning services. We help homeowners and businesses prepare newly built, renovated, and transitioning properties for occupancy through detailed cleaning and fumigation services. Our commitment to professionalism, reliability, quality, and attention to detail ensures clean, hygienic, refreshed, and move-in-ready spaces.</p>
            <ul className="mt-10 grid grid-cols-2 gap-6">
              {["Professionalism", "Reliability", "Quality", "Attention to detail"].map((v) => (
                <li key={v} className="border-l-2 border-brass pl-4 font-display text-xl">{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-6 py-28">
        <h2 className="text-4xl md:text-5xl">How it works</h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span className="font-display text-6xl text-brass">{i + 1}</span>
              <h3 className="mt-4 text-xl">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="portfolio" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass">Our core: Specialized Cleaning</p>
            <h2 className="mt-4 max-w-3xl text-4xl md:text-5xl">Our Services in Action</h2>
            <p className="mt-5 max-w-2xl text-muted-foreground">Built on specialized cleaning, MsTidy delivers three independent service lines for residential and commercial properties — each available on its own.</p>
          </Reveal>
          <div className="mt-14 grid gap-20 md:gap-28">
            {pillars.map((p, i) => (
              <Reveal key={p.n} className="min-w-0">
                <article id={p.id} className="scroll-mt-8 grid items-start gap-10 md:grid-cols-2 md:gap-14">
                  <figure className={`overflow-hidden md:sticky md:top-8 ${i % 2 ? "md:order-2" : ""}`}>
                    <img src={p.image} alt={p.alt} loading="lazy" width={1200} height={800} className="portfolio-img aspect-[3/2] w-full object-cover" />
                  </figure>
                  <div className="min-w-0">
                    <span className="font-display text-5xl text-brass">{p.n}</span>
                    <p className="mt-4 text-xs font-semibold uppercase text-muted-foreground">{p.tag}</p>
                    <h3 className="mt-2 break-words text-3xl md:text-4xl">{p.title}</h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{p.intro}</p>
                    <ul className="portfolio-scope mt-8 grid gap-6">
                      {p.items.map(([t, d]) => (
                        <li key={t} className="border-l-2 border-brass pl-4">
                          <h4 className="font-display text-xl">{t}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant="link" className="portfolio-link mt-6 h-auto p-0"><a href="#quote">Discuss {p.title.toLowerCase()}<ArrowUpRight className="size-4" /></a></Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="quote" className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2">
          <div>
            <h2 className="text-4xl md:text-5xl">Request a free quote.</h2>
            <p className="mt-5 max-w-md text-muted-foreground">Share a few details about your property and we'll get back to you with a tailored plan.</p>
            <address className="mt-10 grid gap-5 text-sm not-italic">
              <a href="tel:+2348141282602" className="flex items-center gap-3"><Phone className="size-5" />+234 814 128 2602</a>
              <a href="https://wa.me/2348141282602" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">WhatsApp MsTidy<ArrowUpRight className="size-4" /></a>
              <a href="mailto:mstidycs@gmail.com" className="flex items-center gap-3"><Mail className="size-5" />mstidycs@gmail.com</a>
              <p className="flex items-start gap-3"><MapPin className="size-5 shrink-0" />Federal Capital Territory (FCT), Abuja, Nigeria</p>
            </address>
            <p className="mt-8 max-w-md text-sm text-muted-foreground">Serving residential and commercial clients across FCT, Abuja.</p>
            <p className="mt-4 text-sm text-muted-foreground">Social media: @MsTidy</p>
          </div>
          <QuoteForm />
        </div>
      </section>
      </main>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-10 text-sm md:flex-row">
          <span className="font-display text-xl">MsTidy<span className="text-brass">.</span></span>
          <span className="opacity-70">© {new Date().getFullYear()} MsTidy. Post-Construction & Property Transition Specialists.</span>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-20 flex h-16 items-center justify-between gap-3 border-t border-border bg-card px-5 md:hidden"><Button asChild variant="ghost"><a href="tel:+2348141282602"><Phone />Call MsTidy</a></Button><Button asChild><a href="#quote">Request a quote<ArrowUpRight /></a></Button></div>
    </div>
  );
}
