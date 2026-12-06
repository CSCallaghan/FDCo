import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Eyebrow } from "@/components/site-frame";
import { disciplines, serviceBySlug, studies, type StudyDiscipline } from "@/data/studio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/work")({
  component: WorkPage,
});

function WorkPage() {
  const [filter, setFilter] = useState<"All" | StudyDiscipline>("All");
  const visible = useMemo(
    () => (filter === "All" ? studies : studies.filter((study) => study.discipline === filter)),
    [filter],
  );

  return (
    <article className="wrap py-14 lg:py-20">
      <Eyebrow>Work</Eyebrow>
      <h1 className="mt-3 max-w-3xl text-5xl sm:text-6xl">Studies in identity, sites, and print.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        These are original directions from the studio, made to show range and judgment. They are not
        presented as client work.
      </p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter studies">
        {disciplines.map((item) => {
          const selected = item === filter;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(item)}
              className={cn(
                "min-h-11 px-4 text-sm",
                selected ? "bg-ink text-paper" : "text-muted ring-1 ring-line hover:text-ink",
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-14">
        {visible.map((study) => {
          const service = serviceBySlug(study.service);
          return (
            <article key={study.slug} id={study.slug} className="grid items-center gap-8 lg:grid-cols-12">
              <img
                src={study.image}
                alt={study.alt}
                width={1600}
                height={1200}
                className="frame-study w-full object-cover lg:col-span-7"
              />
              <div className="lg:col-span-5">
                <p className="text-xs tracking-widest text-signal uppercase">{study.discipline}</p>
                <h2 className="mt-3 text-4xl">{study.title}</h2>
                <p className="mt-4 text-muted">{study.summary}</p>
                <p className="mt-4 text-sm">{study.approach}</p>
                <Link
                  to="/services"
                  search={{ focus: service.slug }}
                  className="mt-6 inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 hover:decoration-signal"
                >
                  Related service: {service.name}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </article>
  );
}
