"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  BookOpen,
  Briefcase,
  Code2,
  Copy,
  FileDown,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { engineeringNotes, profile, projects } from "@/data/portfolio";
import { scrollToHash, scrollToTop } from "@/lib/utils";

export const OPEN_COMMAND_MENU_EVENT = "open-command-menu";

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        const target = event.target as HTMLElement | null;
        const isEditable =
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable);

        if (isEditable) {
          return;
        }

        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_COMMAND_MENU_EVENT, onCustomOpen);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_COMMAND_MENU_EVENT, onCustomOpen);
    };
  }, []);

  const runAction = (action: () => void) => {
    setOpen(false);
    action();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email copied to clipboard", {
        description: profile.email,
      });
    } catch {
      toast.error("Could not copy email. Use mailto instead.");
    }
  };

  const navigateToSection = (href: string) => {
    if (pathname === "/") {
      const hash = href.split("#")[1];
      if (!hash) {
        scrollToTop();
        return;
      }
      if (scrollToHash(hash)) {
        return;
      }
    }
    router.push(href);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Jump to section, case study, note, or action..." />
      <CommandList>
        <CommandEmpty>No matching results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem
            onSelect={() => runAction(() => navigateToSection("/"))}
          >
            <Home className="h-4 w-4 text-muted-foreground" />
            <span>Home</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAction(() => navigateToSection("/#work"))}
          >
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
            <span>Featured Work</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAction(() => navigateToSection("/#experience"))}
          >
            <Briefcase className="h-4 w-4 text-muted-foreground" />
            <span>Experience Timeline</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAction(() => navigateToSection("/#skills"))}
          >
            <Code2 className="h-4 w-4 text-muted-foreground" />
            <span>Technical Skills</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAction(() => navigateToSection("/#notes"))}
          >
            <BookOpen className="h-4 w-4 text-muted-foreground" />
            <span>Engineering Notes</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAction(() => navigateToSection("/#community"))}
          >
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
            <span>Leadership &amp; Education</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAction(() => navigateToSection("/#contact"))}
          >
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span>Contact</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Case Studies">
          {projects.map((project) => (
            <CommandItem
              key={project.slug}
              value={`${project.title} ${project.badge} ${project.stack.join(" ")}`}
              onSelect={() =>
                runAction(() => router.push(`/projects/${project.slug}`))
              }
            >
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
              <div className="flex flex-1 items-center justify-between gap-2 overflow-hidden">
                <span className="truncate">{project.shortTitle}</span>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                  {project.company}
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Engineering Notes">
          {engineeringNotes.map((note) => (
            <CommandItem
              key={note.slug}
              value={`${note.title} ${note.tags.join(" ")}`}
              onSelect={() =>
                runAction(() => router.push(`/notes/${note.slug}`))
              }
            >
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <span className="truncate">{note.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runAction(() => void handleCopyEmail())}>
            <Copy className="h-4 w-4 text-muted-foreground" />
            <span>Copy Email ({profile.email})</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() => {
                const link = document.createElement("a");
                link.href = profile.resumePath;
                link.download = profile.resumeFilename;
                document.body.appendChild(link);
                link.click();
                link.remove();
              })
            }
          >
            <FileDown className="h-4 w-4 text-muted-foreground" />
            <span>Download Resume (PDF)</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() =>
                window.open(profile.linkedin, "_blank", "noopener,noreferrer")
              )
            }
          >
            <LinkedInIcon className="h-4 w-4 text-muted-foreground" />
            <span>Open LinkedIn Profile</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              )
            }
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Moon className="h-4 w-4 text-muted-foreground" />
            )}
            <span>
              Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Mode
            </span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
