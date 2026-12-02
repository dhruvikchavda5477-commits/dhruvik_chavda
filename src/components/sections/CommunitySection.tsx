"use client";

import { motion } from "motion/react";
import { Award, GraduationCap, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { profile } from "@/data/portfolio";

export function CommunitySection() {
  return (
    <section
      id="community"
      className="scroll-mt-20 border-b border-border/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Background
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Leadership &amp; Education
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Leadership & Community Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="h-full border-border/80 bg-card/90">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-muted/60">
                    <Users className="h-4 w-4 text-foreground" />
                  </span>
                  <CardTitle className="text-base">
                    Leadership &amp; Community
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile.community.map((item) => (
                  <div
                    key={item.organization}
                    className="rounded-lg border border-border/70 bg-muted/35 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary">{item.shortOrg}</Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        {item.date}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-sm font-semibold text-foreground">
                      {item.role} — {item.organization}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <Card className="h-full border-border/80 bg-card/90">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-muted/60">
                    <GraduationCap className="h-4 w-4 text-foreground" />
                  </span>
                  <CardTitle className="text-base">Education</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-lg border border-border/70 bg-muted/35 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {edu.period}
                      </span>
                      <Badge variant="emerald" className="font-mono text-[11px]">
                        <Award className="h-3 w-3" />
                        {edu.cgpa}
                      </Badge>
                    </div>
                    <h3 className="mt-2.5 text-sm font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
