import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/site-frame";
import { isServiceSlug, serviceBySlug, services, type ServiceSlug } from "@/data/studio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/services")({
  validateSearch: (search: Record<string, unknown>): { focus?: ServiceSlug } => {
    return isServiceSlug(search.focus) ? { focus: search.focus } : {};
  },
  component: ServicesPage,
});

function ServicesPage() {
  const { focus } = Route.useSearch();
  const [slug, setSlug] = useState<ServiceSlug>(focus ?? "branding");

  useEffect(() => {
    if (focus) setSlug(focus);
  }, [focus]);

  const current = serviceBySlug(slug);

  return (
    <article className="wrap py-14 lg:py-20">
      <Eyebrow>Services</Eyebrow>
      <h1 className="mt-3 max-w-3xl text-5xl sm:text-6xl">Choose the work. See what you get.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        Four practices. Most projects use one or two. Open a service for the deliverables, the
        timing, and who it is for.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5" role="tablist" aria-label="Service list">
          {services.map((service) => {
            const selected = service.slug === current.slug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                id={`service-tab-${service.slug}`}
                aria-selected={selected}
                aria-controls="service-detail"
                onClick={() => setSlug(service.slug)}
                className={cn(
                  "flex w-full min-h-16 items-center justify-between gap-4 border-t border-line text-left",
                  selected ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                <span>
                  <span className="mr-3 text-xs tabular-nums text-signal">{service.index}</span>
                  <span className="font-display text-2xl sm:text-3xl">{service.name}</span>
                </span>
              </button>
            );
          })}
          <div className="border-t border-line" />
        </div>

        <div
          id="service-detail"
          role="tabpanel"
          aria-labelledby={`service-tab-${current.slug}`}
          className="border border-line bg-cream p-6 sm:p-8 lg:col-span-7"
        >
          <p className="text-xs tracking-widest text-signal uppercase">{current.index}</p>
          <h2 className="mt-3 text-4xl">{current.name}</h2>
          <p className="mt-4 text-lg">{current.summary}</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs tracking-widest text-muted uppercase">Good fit</dt>
              <dd className="mt-2 text-sm">{current.audience}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest text-muted uppercase">Timing</dt>
              <dd className="mt-2 text-sm">{current.timeline}</dd>
            </div>
          </dl>
          <h3 className="mt-8 text-xl">What’s included</h3>
          <ul className="mt-4 space-y-3">
            {current.includes.map((item) => (
              <li key={item} className="flex gap-3 text-sm">
                <span className="mt-2 size-1.5 shrink-0 bg-signal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">{current.handoff}</p>
          <div className="mt-8">
            <Button asChild>
              <Link to="/contact" search={{ service: current.slug }}>
                Start with {current.name.toLowerCase()}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
