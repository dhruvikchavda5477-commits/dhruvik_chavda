import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";
import { getProjectBySlug, projects } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

function ProjectDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-8" aria-busy="true">
      <div className="space-y-4 border-b border-border/80 pb-8">
        <div className="h-5 w-48 rounded-md bg-muted" />
        <div className="h-9 w-3/4 rounded-md bg-muted" />
        <div className="h-5 w-full rounded-md bg-muted" />
        <div className="h-9 w-64 rounded-lg bg-muted" />
      </div>
      <div className="space-y-4">
        <div className="h-4 w-40 rounded-md bg-muted" />
        <div className="h-4 w-full rounded-md bg-muted" />
        <div className="h-4 w-5/6 rounded-md bg-muted" />
      </div>
      <div className="h-48 w-full rounded-xl bg-muted" />
    </div>
  );
}

async function ProjectDetailContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <header className="space-y-4 border-b border-border/80 pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="secondary">{project.badge}</Badge>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <Building2 className="h-3.5 w-3.5" />
            {project.company} · {project.period}
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {project.summary}
        </p>

        <div className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-muted/50 px-3.5 py-2 text-xs font-medium text-foreground">
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          <span>{project.impactHighlight}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="subtle">
              {tech}
            </Badge>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-10">
        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            01 · Problem &amp; Context
          </h2>
          <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
            {project.problem}
          </p>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              02 · System Architecture
            </h2>
            <span className="text-[11px] text-muted-foreground sm:hidden">
              Scroll diagram horizontally →
            </span>
          </div>
          <ProjectDiagram diagramId={project.diagramId} />
          <p className="font-mono text-xs text-muted-foreground">
            Flow: {project.architectureSummary}
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            03 · Key Engineering Decisions
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.engineeringDecisions.map((decision) => (
              <div
                key={decision.title}
                className="rounded-xl border border-border/80 bg-card p-5"
              >
                <h3 className="text-sm font-semibold text-foreground">
                  {decision.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {decision.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            04 · Outcomes &amp; Impact
          </h2>
          <ul className="space-y-3 rounded-xl border border-border/80 bg-card p-5">
            {project.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        {project.relatedNoteSlug && (
          <section className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  Companion Engineering Write-Up
                </p>
                <p className="text-sm text-foreground/90">
                  Want the architectural breakdown and key takeaways behind this
                  system?
                </p>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link href={`/notes/${project.relatedNoteSlug}`}>
                  Read Engineering Note
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </section>
        )}
      </div>

      <footer className="mt-14 flex flex-col gap-4 border-t border-border/80 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Button asChild variant="outline" size="sm">
          <Link href="/#contact">Discuss a similar project</Link>
        </Button>

        {nextProject && (
          <Button asChild variant="ghost" size="sm">
            <Link href={`/projects/${nextProject.slug}`}>
              Next: {nextProject.shortTitle}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </footer>
    </>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/#work">
            <ArrowLeft className="h-4 w-4" />
            Back to Featured Work
          </Link>
        </Button>
      </div>

      <Suspense fallback={<ProjectDetailSkeleton />}>
        <ProjectDetailContent params={params} />
      </Suspense>
    </article>
  );
}
