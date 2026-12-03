"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, BookOpen, Clock } from "lucide-react";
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
import { engineeringNotes, type EngineeringNote } from "@/data/portfolio";

export function NotesSection() {
  const [selectedNote, setSelectedNote] =
    React.useState<EngineeringNote | null>(null);

  return (
    <section
      id="notes"
      className="scroll-mt-20 border-b border-border/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Technical Writing
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Engineering Notes
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            Short write-ups covering cloud cost optimization, analytics
            architecture, and resilient commerce pipelines.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {engineeringNotes.map((note, index) => (
            <motion.div
              key={note.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card
                role="button"
                tabIndex={0}
                onClick={() => setSelectedNote(note)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedNote(note);
                  }
                }}
                aria-label={`Read engineering note: ${note.title}`}
                className="group flex h-full cursor-pointer flex-col justify-between border-border/80 bg-card/90 transition-all duration-200 hover:border-foreground/30 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <CardHeader className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="emerald">{note.keyMetric}</Badge>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {note.readTime}
                    </span>
                  </div>

                  <CardTitle className="flex items-start justify-between gap-3 text-lg leading-snug">
                    <span>{note.title}</span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </CardTitle>

                  <CardDescription>{note.subtitle}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {note.tags.map((tag) => (
                      <Badge key={tag} variant="subtle">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80 group-hover:text-foreground">
                    <BookOpen className="h-3.5 w-3.5" />
                    Quick read
                  </span>
                  <Link
                    href={`/notes/${note.slug}`}
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Open article
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Note Reader Modal */}
      <Dialog
        open={Boolean(selectedNote)}
        onOpenChange={(open) => {
          if (!open) setSelectedNote(null);
        }}
      >
        <DialogContent className="flex max-h-[88vh] max-w-4xl flex-col gap-0 overflow-hidden p-0">
          {selectedNote && (
            <>
              <div className="shrink-0 border-b border-border px-6 pt-6 pb-4">
                <DialogHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="emerald">{selectedNote.keyMetric}</Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {selectedNote.category} · {selectedNote.readTime}
                    </span>
                  </div>
                  <DialogTitle className="text-xl sm:text-2xl">
                    {selectedNote.title}
                  </DialogTitle>
                  <DialogDescription>{selectedNote.summary}</DialogDescription>
                </DialogHeader>
              </div>

              <div className="min-w-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">
                {selectedNote.sections.map((section) => (
                  <div key={section.heading} className="space-y-2.5">
                    <h4 className="text-base font-semibold text-foreground">
                      {section.heading}
                    </h4>
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-relaxed text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2 pt-1">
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
                      <div className="overflow-hidden rounded-lg border border-border bg-muted/50">
                        <div className="border-b border-border px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
                          {section.codeSnippet.caption}
                        </div>
                        <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-foreground">
                          <code>{section.codeSnippet.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-card px-6 py-4">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/projects/${selectedNote.relatedProjectSlug}`}>
                    Related Case Study
                  </Link>
                </Button>
                <Button asChild size="sm">
                  <Link href={`/notes/${selectedNote.slug}`}>
                    Open Full Page
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
