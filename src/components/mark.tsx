import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden="true">
      <rect x="2" y="2" width="16" height="16" fill="currentColor" />
      <circle cx="22" cy="22" r="8" fill="currentColor" />
    </svg>
  );
}
