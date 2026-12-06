import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/site-frame";
import { processSteps, services, studies, type ServiceSlug } from "@/data/studio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/")({
  component: Home,
});

function Home() {
  return (
    <>
      <section className="wrap grid items-end gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <Eyebrow>Graphic design studio</Eyebrow>
          <h1 className="mt-4 max-w-xl text-5xl sm:text-6xl lg:text-7xl">
            We design the first impression.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Branding, websites, and print for businesses that need to look as clear as they are.
            Based in Norristown. Open for new work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/services">See the services</Link>
            </Button>
            <Button asChild variant="line">
              <Link to="/contact">Start a project</Link>
            </Button>
          </div>
        </div>
        <figure className="lg:col-span-5">
          <img
            src="/images/studio-desk.jpg"
            alt="A studio desk with cream paper, a closed black notebook, a red color chip, and a ruler."
            width={1600}
            height={1067}
            className="frame-wide w-full object-cover"
          />
          <figcaption className="mt-3 flex justify-between text-xs tracking-wide text-muted">
            <span>Studio desk</span>
            <span>Norristown, PA</span>
          </figcaption>
        </figure>
      </section>

      <ServiceIndex />

      <section className="border-t border-line py-16 lg:py-24" aria-labelledby="process-title">
        <div className="wrap">
          <Eyebrow>How a project moves</Eyebrow>
          <h2 id="process-title" className="mt-3 max-w-lg text-4xl sm:text-5xl">
            Four steps. No mystery deck.
          </h2>
          <ol className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.index} className="bg-cream p-6">
                <span className="text-sm text-signal tabular-nums">{step.index}</span>
                <h3 className="mt-8 text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line py-16 lg:py-24" aria-labelledby="work-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Selected studies</Eyebrow>
              <h2 id="work-title" className="mt-3 text-4xl sm:text-5xl">
                Directions, not stock templates.
              </h2>
            </div>
            <Link to="/work" className="text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-signal">
              All studies
            </Link>
          </div>
          <p className="mt-4 max-w-xl text-muted">
            Original studio directions, shown so you can see how a mark, a page, or a package gets
            decided. These are not claimed client jobs.
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {studies.slice(0, 2).map((study) => (
              <Link key={study.slug} to="/work" hash={study.slug} className="group block">
                <img
                  src={study.image}
                  alt={study.alt}
                  width={1600}
                  height={1200}
                  className="frame-study w-full object-cover"
                />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl group-hover:text-signal">{study.title}</h3>
                  <span className="text-xs tracking-widest text-muted uppercase">{study.discipline}</span>
                </div>
                <p className="mt-2 text-sm text-muted">{study.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap grid gap-8 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <Eyebrow>New work</Eyebrow>
            <h2 className="mt-4 max-w-xl text-4xl sm:text-5xl">
              Tell us what the business needs to look like.
            </h2>
            <p className="mt-4 max-w-md text-muted">
              A short brief is enough. Name the service, the deadline you actually have, and what a
              new customer should understand in the first ten seconds.
            </p>
          </div>
          <div className="flex items-end lg:col-span-5 lg:justify-end">
            <Button asChild variant="signal">
              <Link to="/contact">Write a brief</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceIndex() {
  const [active, setActive] = useState<ServiceSlug>(services[0].slug);
  const current = services.find((service) => service.slug === active) ?? services[0];

  return (
    <section className="border-t border-line bg-cream py-16 lg:py-24" aria-labelledby="services-title">
      <div className="wrap">
        <Eyebrow>Services</Eyebrow>
        <h2 id="services-title" className="mt-3 max-w-xl text-4xl sm:text-5xl">
          What the studio actually does.
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6" role="tablist" aria-label="Services">
            {services.map((service) => {
              const selected = service.slug === current.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  id={`tab-${service.slug}`}
                  aria-selected={selected}
                  aria-controls="service-panel"
                  onClick={() => setActive(service.slug)}
                  className={cn(
                    "flex w-full min-h-16 items-baseline justify-between gap-4 border-t border-line py-4 text-left",
                    selected ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  <span className="font-display text-3xl sm:text-4xl">{service.name}</span>
                  <span className="text-xs tabular-nums">{service.index}</span>
                </button>
              );
            })}
          </div>
          <div
            id="service-panel"
            role="tabpanel"
            aria-labelledby={`tab-${current.slug}`}
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="font-display text-3xl">{current.summary}</p>
            <p className="mt-4 text-muted">{current.audience}</p>
            <p className="mt-4 text-sm text-muted">{current.timeline}</p>
            <div className="mt-8">
              <Button asChild variant="ink">
                <Link to="/services" search={{ focus: current.slug }}>
                  What’s included
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
