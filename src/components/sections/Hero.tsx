"use client";

import { motion } from "motion/react";
import { ArrowDownRight, FileDown, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/portfolio";
import { scrollToHash } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-3xl space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="emerald" className="py-1 px-3 text-xs font-medium">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{profile.availabilityBadge}</span>
            </Badge>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {profile.name}
            </h1>
            <p className="font-mono text-base font-medium text-foreground/85 sm:text-lg">
              {profile.roleHeadline}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.subHeadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg">
              <a
                href="#work"
                onClick={(event) => {
                  if (scrollToHash("work")) event.preventDefault();
                }}
              >
                View Work
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a
                href={profile.resumePath}
                download={profile.resumeFilename}
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>
            </Button>

            <Button asChild variant="ghost" size="lg">
              <a
                href="#contact"
                onClick={(event) => {
                  if (scrollToHash("contact")) event.preventDefault();
                }}
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Quick Proof Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="mt-12 grid grid-cols-1 gap-3 sm:mt-16 sm:grid-cols-3"
        >
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border/80 bg-card/85 p-4 backdrop-blur-xs"
            >
              <div className="font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-foreground/90">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
