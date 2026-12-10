"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { JourneyEntry } from "@/types";
import {
  GraduationCap,
  Cpu,
  Code2,
  Award,
  Shield,
  Briefcase,
  Rocket,
  Sparkles,
  BookOpen,
  Milestone,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface JourneyProps {
  journeyEntries: JourneyEntry[];
}

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "graduation-cap":
      return GraduationCap;
    case "cpu":
      return Cpu;
    case "code":
      return Code2;
    case "award":
      return Award;
    case "shield":
      return Shield;
    case "briefcase":
      return Briefcase;
    case "rocket":
      return Rocket;
    case "sparkles":
      return Sparkles;
    case "book-open":
      return BookOpen;
    case "milestone":
      return Milestone;
    default:
      return Cpu;
  }
};

export function Journey({ journeyEntries }: JourneyProps) {
  return (
    <section id="journey" className="section-padding bg-background relative border-t border-border overflow-hidden">
      <div className="container-portfolio space-y-16">
        <SectionHeader
          badge="Milestones"
          title="Journey"
          subtitle="Key milestones across B.Tech AI & ML education, Generative AI projects, DSA problem solving, and NCC."
          delay={0}
        />

        <div className="max-w-3xl mx-auto relative before:absolute before:left-4 sm:before:left-1/2 before:top-0 before:bottom-0 before:w-[1px] before:bg-border">
          {journeyEntries.map((entry, idx) => {
            const Icon = getIcon(entry.icon);
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.08 + idx * 0.06, type: "spring", stiffness: 400, damping: 26 }}
                className={`relative flex items-center mb-12 group ${isEven ? "sm:flex-row-reverse" : ""}`}
              >
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                  <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-brand/30 opacity-70 pointer-events-none group-hover:scale-150 transition-transform" />
                  <div className="w-8 h-8 rounded-full bg-brand text-brand-foreground flex items-center justify-center shadow-lg group-hover:scale-125 group-hover:ring-4 group-hover:ring-brand/40 transition-all duration-500">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className={`w-full pl-10 sm:pl-0 sm:w-1/2 ${isEven ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="card-glow-border border-border bg-card/90 p-6 space-y-3 hover:border-brand/50 hover:shadow-brand/10 hover:-translate-y-1.5 transition-all duration-500 rounded-2xl"
                  >
                    <div className={`flex flex-col gap-1 ${isEven ? "sm:items-end" : ""}`}>
                      <Badge variant="secondary" className="w-fit text-[10px] font-mono px-2 py-0.5">
                        {entry.period}
                      </Badge>
                      <motion.h3
                        whileHover={{ x: 4 }}
                        className="font-bold text-base text-foreground transition-colors"
                      >
                        {entry.title}
                      </motion.h3>
                      <p className="text-xs font-semibold text-brand">{entry.organization}</p>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {entry.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
