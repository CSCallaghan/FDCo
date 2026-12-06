import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/site-frame";
import { isServiceSlug, projectShapes, services, type ServiceSlug } from "@/data/studio";

export const Route = createFileRoute("/_app/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: ServiceSlug } => {
    return isServiceSlug(search.service) ? { service: search.service } : {};
  },
  component: ContactPage,
});

type Fields = {
  name: string;
  email: string;
  company: string;
  service: ServiceSlug | "";
  shape: string;
  timing: string;
  message: string;
};

const empty: Fields = {
  name: "",
  email: "",
  company: "",
  service: "",
  shape: projectShapes[4],
  timing: "",
  message: "",
};

function ContactPage() {
  const { service } = Route.useSearch();
  const [fields, setFields] = useState<Fields>({ ...empty, service: service ?? "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!service) return;
    setFields((current) => ({ ...current, service }));
  }, [service]);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Use an email you actually check.";
    }
    if (!fields.service) next.service = "Pick the service that is closest.";
    if (fields.message.trim().length < 12) {
      next.message = "A sentence or two is enough — what should a customer understand?";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const serviceName = services.find((item) => item.slug === fields.service)?.name ?? fields.service;
    const lines = [
      "Project brief — First Design & Co.",
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      fields.company.trim() ? `Company: ${fields.company.trim()}` : null,
      `Service: ${serviceName}`,
      `Shape: ${fields.shape}`,
      fields.timing.trim() ? `Timing: ${fields.timing.trim()}` : null,
      "",
      fields.message.trim(),
    ].filter((line): line is string => line !== null);
    setBrief(lines.join("\n"));
    setCopied(false);
  }

  async function copyBrief() {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
      <div className="lg:col-span-5">
        <Eyebrow>Start a project</Eyebrow>
        <h1 className="mt-3 text-5xl sm:text-6xl">Write the brief.</h1>
        <p className="mt-5 text-lg text-muted">
          This stays on your device. Nothing is sent to a server. When it looks right, copy it and
          send it the way you already reach the studio.
        </p>
        <ol className="mt-8 space-y-4 text-sm">
          <li className="flex gap-3">
            <span className="text-signal tabular-nums">01</span>
            <span>Name the service and the rough shape of the job.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-signal tabular-nums">02</span>
            <span>Say what a new customer should understand immediately.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-signal tabular-nums">03</span>
            <span>Copy the brief. A reply can cover timing and the next step.</span>
          </li>
        </ol>
      </div>

      <div className="lg:col-span-7">
        {brief ? (
          <div className="border border-line bg-cream p-6 sm:p-8" role="status">
            <h2 className="text-3xl">Brief ready.</h2>
            <p className="mt-3 text-sm text-muted">
              Copy this and send it. It is not stored, and it has not been emailed for you.
            </p>
            <textarea
              readOnly
              value={brief}
              rows={12}
              className="mt-6 w-full border border-line bg-paper p-4 text-sm text-ink"
              aria-label="Your project brief"
            />
            <div className="mt-4 flex flex-wrap gap-3">
              <Button type="button" onClick={copyBrief}>
                {copied ? "Copied" : "Copy brief"}
              </Button>
              <Button
                type="button"
                variant="line"
                onClick={() => {
                  setBrief(null);
                  setCopied(false);
                }}
              >
                Edit
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-5 border border-line bg-cream p-6 sm:p-8" noValidate>
            <Field label="Name" error={errors.name} htmlFor="name">
              <input
                id="name"
                name="name"
                autoComplete="name"
                value={fields.name}
                onChange={(event) => update("name", event.target.value)}
                className={inputClass}
                required
              />
            </Field>
            <Field label="Email" error={errors.email} htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={fields.email}
                onChange={(event) => update("email", event.target.value)}
                className={inputClass}
                required
              />
            </Field>
            <Field label="Company" hint="Optional" htmlFor="company">
              <input
                id="company"
                name="company"
                autoComplete="organization"
                value={fields.company}
                onChange={(event) => update("company", event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Service" error={errors.service} htmlFor="service">
              <select
                id="service"
                name="service"
                value={fields.service}
                onChange={(event) =>
                  update("service", isServiceSlug(event.target.value) ? event.target.value : "")
                }
                className={inputClass}
                required
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Project shape" htmlFor="shape">
              <select
                id="shape"
                name="shape"
                value={fields.shape}
                onChange={(event) => update("shape", event.target.value)}
                className={inputClass}
              >
                {projectShapes.map((shape) => (
                  <option key={shape} value={shape}>
                    {shape}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Timing" hint="Optional" htmlFor="timing">
              <input
                id="timing"
                name="timing"
                placeholder="For example, before a June opening"
                value={fields.timing}
                onChange={(event) => update("timing", event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="What should people understand?" error={errors.message} htmlFor="message">
              <textarea
                id="message"
                name="message"
                rows={5}
                value={fields.message}
                onChange={(event) => update("message", event.target.value)}
                className={inputClass}
                required
              />
            </Field>
            <div>
              <Button type="submit">Prepare brief</Button>
            </div>
          </form>
        )}
      </div>
    </article>
  );
}

const inputClass =
  "mt-2 w-full min-h-11 border border-line bg-paper px-3 text-ink outline-none placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="text-sm font-medium">
          {label}
        </label>
        {hint ? <span className="text-xs text-muted">{hint}</span> : null}
      </div>
      {children}
      {error ? (
        <p className="mt-2 text-sm text-signal" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
