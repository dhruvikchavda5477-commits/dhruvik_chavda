import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-mono text-xs font-medium text-foreground">
            {profile.name} · {profile.brand}
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <span>Press ⌘K / Ctrl+K to jump anywhere</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <Link
            href="/#work"
            className="transition-colors hover:text-foreground"
          >
            Work
          </Link>
          <Link
            href="/#notes"
            className="transition-colors hover:text-foreground"
          >
            Notes
          </Link>
          <a
            href={profile.resumePath}
            download="Dhruvik_Chavda_Resume.pdf"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            Resume
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            LinkedIn
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
