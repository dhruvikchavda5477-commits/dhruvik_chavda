"use client";

import { motion } from "motion/react";
import {
  BarChart3,
  Code2,
  Database,
  Layout,
  Server,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillCategories } from "@/data/portfolio";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  "backend-auth": Server,
  "databases-cloud": Database,
  "analytics-tools": BarChart3,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-border/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Capabilities
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Technical Skills
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            Core languages, frameworks, data platforms, and production tooling
            used across shipped projects.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const spanClass =
              index === skillCategories.length - 1 ? "sm:col-span-2 lg:col-span-2" : "";

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                className={spanClass}
              >
                <Card className="h-full border-border/80 bg-card/90">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <CardTitle className="text-base">
                          {category.title}
                        </CardTitle>
                        <p className="text-xs text-muted-foreground">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="rounded-md px-2.5 py-1 text-xs font-normal"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
