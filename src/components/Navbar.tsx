"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ThemeToggle";
import { OPEN_COMMAND_MENU_EVENT } from "@/components/CommandMenu";
import { profile } from "@/data/portfolio";
import { scrollToHash, scrollToTop } from "@/lib/utils";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Notes", href: "/#notes" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();

  const openCommandMenu = () => {
    window.dispatchEvent(new Event(OPEN_COMMAND_MENU_EVENT));
  };

  const isModifiedClick = (event: React.MouseEvent<HTMLAnchorElement>) =>
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0;

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(event)) return;
    if (pathname === "/") {
      event.preventDefault();
      scrollToTop();
    }
  };

  const handleSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (isModifiedClick(event) || pathname !== "/") return;
    const hash = href.split("#")[1];
    if (hash && scrollToHash(hash)) {
      event.preventDefault();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/75 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          onClick={handleBrandClick}
          className="group inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-0.5"
        >
          <span
            className="h-2 w-2 rounded-full bg-emerald-500 transition-transform group-hover:scale-110"
            aria-hidden="true"
          />
          <span>{profile.brand}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(event) => handleSectionClick(event, link.href)}
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={openCommandMenu}
            aria-label="Open command menu"
            className="h-9 gap-2 px-2.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="pointer-events-none hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-block">
              ⌘K
            </kbd>
          </Button>

          <ThemeToggle />

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Open mobile navigation menu"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle className="font-mono text-sm">
                    {profile.brand}
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="mt-6 flex flex-col gap-1"
                >
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        onClick={(event) => handleSectionClick(event, link.href)}
                        className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-6 border-t border-border pt-6">
                  <Button asChild className="w-full" size="sm">
                    <a
                      href={profile.resumePath}
                      download={profile.resumeFilename}
                    >
                      <FileDown className="h-4 w-4" />
                      Download Resume
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
