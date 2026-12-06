import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Mark } from "@/components/mark";
import { cn } from "@/lib/utils";

const links = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Start a project" },
] as const;

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <Link to="/" className="flex items-center gap-3" aria-label="First Design & Co., home">
            <span className="text-signal">
              <Mark />
            </span>
            <span className="font-display text-xl leading-none">
              First Design <span className="text-muted">& Co.</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 text-sm"
                activeProps={{ className: "text-ink" }}
                inactiveProps={{ className: "text-muted hover:text-ink" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav id="mobile-nav" className="border-t border-line lg:hidden" aria-label="Mobile">
            <ul className="wrap flex flex-col py-2">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="flex min-h-11 items-center text-lg"
                    activeProps={{ className: "text-ink" }}
                    inactiveProps={{ className: "text-muted" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>
      <main id="content" className="flex-1">
        {children}
      </main>
      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-8 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl">First Design & Co.</p>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Graphic design studio in Norristown, Pennsylvania. Branding, websites, and print for
              businesses that want to be recognized.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="text-ink hover:text-signal">
                {link.label}
              </Link>
            ))}
            <p className="pt-4 text-muted">© {new Date().getFullYear()} First Design & Co.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-medium tracking-widest text-signal uppercase", className)}>
      {children}
    </p>
  );
}
