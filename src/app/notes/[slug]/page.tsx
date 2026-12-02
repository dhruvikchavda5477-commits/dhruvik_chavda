import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  engineeringNotes,
  getNoteBySlug,
  getProjectBySlug,
} from "@/data/portfolio";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return engineeringNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    return { title: "Note Not Found" };
  }

  return {
    title: note.title,
    description: note.summary,
  };
}

function NoteDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-8" aria-busy="true">
      <div className="space-y-4 border-b border-border/80 pb-8">
        <div className="h-5 w-44 rounded-md bg-muted" />
        <div className="h-9 w-3/4 rounded-md bg-muted" />
        <div className="h-5 w-full rounded-md bg-muted" />
        <div className="h-5 w-5/6 rounded-md bg-muted" />
      </div>
      <div className="space-y-4">
        <div className="h-6 w-1/2 rounded-md bg-muted" />
        <div className="h-4 w-full rounded-md bg-muted" />
        <div className="h-4 w-11/12 rounded-md bg-muted" />
        <div className="h-4 w-4/5 rounded-md bg-muted" />
      </div>
    </div>
  );
}

async function NoteDetailContent({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const relatedProject = getProjectBySlug(note.relatedProjectSlug);
  const otherNote = engineeringNotes.find((item) => item.slug !== note.slug);

  return (
    <>
      <header className="space-y-4 border-b border-border/80 pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="emerald">{note.keyMetric}</Badge>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            {note.category} · {note.readTime} · {note.date}
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {note.title}
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {note.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {note.tags.map((tag) => (
            <Badge key={tag} variant="subtle">
              {tag}
            </Badge>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-9">
        {note.sections.map((section) => (
          <section key={section.heading} className="space-y-3.5">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {section.heading}
            </h2>

            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-foreground/85 sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            {section.bullets && (
              <ul className="space-y-2.5 rounded-xl border border-border/80 bg-card p-5">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.codeSnippet && (
              <div className="overflow-hidden rounded-xl border border-border bg-muted/45">
                <div className="border-b border-border px-4 py-2 font-mono text-xs text-muted-foreground">
                  {section.codeSnippet.caption}
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>

      <footer className="mt-14 flex flex-col gap-4 border-t border-border/80 pt-8 sm:flex-row sm:items-center sm:justify-between">
        {relatedProject && (
          <Button asChild variant="outline" size="sm">
            <Link href={`/projects/${relatedProject.slug}`}>
              <Layers className="h-3.5 w-3.5" />
              View Case Study: {relatedProject.shortTitle}
            </Link>
          </Button>
        )}

        {otherNote && (
          <Button asChild variant="ghost" size="sm">
            <Link href={`/notes/${otherNote.slug}`}>
              Read other note
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </footer>
    </>
  );
}

export default function NoteDetailPage({ params }: NotePageProps) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/#notes">
            <ArrowLeft className="h-4 w-4" />
            Back to Engineering Notes
          </Link>
        </Button>
      </div>

      <Suspense fallback={<NoteDetailSkeleton />}>
        <NoteDetailContent params={params} />
      </Suspense>
    </article>
  );
}
