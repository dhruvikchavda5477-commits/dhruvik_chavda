"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Layers,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";
import {
  projects,
  type ProjectCaseStudy,
  type ProjectFilter,
} from "@/data/portfolio";

const FILTERS: ProjectFilter[] = ["All", "Engineering", "Shopify", "Product"];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = React.useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectCaseStudy | null>(null);

  const filteredProjects = React.useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-border/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Selected Work
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Production Case Studies
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
              Backend pipelines, Shopify commerce apps, microservices, and
              product ownership—click any card to inspect the architecture.
            </p>
          </div>

          <Tabs
            value={activeFilter}
            onValueChange={(value) => setActiveFilter(value as ProjectFilter)}
          >
            <TabsList aria-label="Filter projects by category">
              {FILTERS.map((filter) => (
                <TabsTrigger key={filter} value={filter}>
                  {filter}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isFeaturedWide =
              activeFilter === "All" && index === 0;

            return (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className={isFeaturedWide ? "md:col-span-2" : ""}
              >
                <Card
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`Open case study for ${project.title}`}
                  className="group flex h-full cursor-pointer flex-col justify-between border-border/80 bg-card/90 transition-all duration-200 hover:border-foreground/30 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <CardHeader className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary">{project.badge}</Badge>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                        <Building2 className="h-3 w-3" />
                        {project.company}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <CardTitle className="flex items-start justify-between gap-3 text-lg sm:text-xl">
                        <span className="group-hover:text-foreground">
                          {project.title}
                        </span>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                      </CardTitle>
                      <CardDescription>{project.summary}</CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 rounded-lg border border-border/70 bg-muted/50 px-3 py-2 text-xs text-foreground/90">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span className="font-medium">
                        {project.impactHighlight}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <Badge key={tech} variant="subtle">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80 group-hover:text-foreground">
                      <Layers className="h-3.5 w-3.5" />
                      Inspect architecture &amp; decisions
                    </span>
                    <Link
                      href={`/projects/${project.slug}`}
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      Full page
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Case Study Quick Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="flex max-h-[88vh] max-w-4xl flex-col gap-0 overflow-hidden p-0">
          {selectedProject && (
            <>
              <div className="shrink-0 border-b border-border px-6 pt-6 pb-4">
                <DialogHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{selectedProject.badge}</Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {selectedProject.company} · {selectedProject.period}
                    </span>
                  </div>
                  <DialogTitle className="text-xl sm:text-2xl">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription>
                    {selectedProject.summary}
                  </DialogDescription>
                </DialogHeader>
              </div>

              <div className="min-w-0 flex-1 space-y-6 overflow-y-auto px-6 py-5">
                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Problem Context
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Architecture Flow
                    </h4>
                    <span className="text-[11px] text-muted-foreground sm:hidden">
                      Scroll diagram horizontally →
                    </span>
                  </div>
                  <ProjectDiagram diagramId={selectedProject.diagramId} />
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Key Engineering Decisions
                  </h4>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedProject.engineeringDecisions.map((decision) => (
                      <div
                        key={decision.title}
                        className="rounded-lg border border-border/80 bg-muted/35 p-3.5"
                      >
                        <p className="text-sm font-medium text-foreground">
                          {decision.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {decision.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Outcomes
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-sm text-foreground/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-card px-6 py-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <Badge key={tech} variant="subtle">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.relatedNoteSlug && (
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/notes/${selectedProject.relatedNoteSlug}`}>
                        Read Deep-Dive Note
                      </Link>
                    </Button>
                  )}
                  <Button asChild size="sm">
                    <Link href={`/projects/${selectedProject.slug}`}>
                      Open Full Case Study
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
