import type { ReactElement } from "react";
import { SOCIALS } from "@/data/site-data";

const ICONS: Record<string, ReactElement> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46H16.5V4.4c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.81 1.38-3.81 3.91V10.5H8v3h2.41V21h3.09Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.83v1.57h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.66 4.8 6.12V21h-4v-5.13c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M16.5 3c.3 1.6 1.2 2.95 2.6 3.7 0.8.42 1.7.66 2.6.7v3.05c-1.7-.05-3.3-.55-4.7-1.45v6.4a6.1 6.1 0 1 1-6.1-6.1c.32 0 .63.03.94.08v3.15a3 3 0 1 0 2.06 2.85V3h2.6Z" />
    </svg>
  ),
};

type Variant = "footer" | "nav";

export default function SocialIcons({ variant = "footer", className = "" }: { variant?: Variant; className?: string }) {
  const base =
    variant === "footer"
      ? "h-9 w-9 rounded-full glass flex items-center justify-center text-foreground/80 hover:text-primary hover:scale-110 transition-all"
      : "h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className={base}
        >
          {ICONS[s.label]}
        </a>
      ))}
    </div>
  );
}
