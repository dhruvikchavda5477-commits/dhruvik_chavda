"use client";

import { motion } from "motion/react";
import { Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-border/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Career Timeline
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Experience
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            Shipping production Shopify apps, BigQuery analytics infrastructure,
            multi-tenant SaaS products, and accounting microservices.
          </p>
        </div>

        <div className="relative mt-10 space-y-8 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-border">
          {experiences.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="relative pl-9"
            >
              <span
                className={`absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border ${
                  item.current
                    ? "border-emerald-500/50 bg-emerald-500/15"
                    : "border-border bg-background"
                }`}
                aria-hidden="true"
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.current ? "bg-emerald-500" : "bg-muted-foreground/70"
                  }`}
                />
              </span>

              <div className="rounded-xl border border-border/80 bg-card/85 p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.company}
                      </h3>
                      {item.current && (
                        <Badge variant="emerald" className="text-[11px]">
                          Current
                        </Badge>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-foreground/85">
                      {item.role}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1 text-xs text-muted-foreground sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/45"
                        aria-hidden="true"
                      />
                      <span className="text-foreground/85">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="subtle">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
