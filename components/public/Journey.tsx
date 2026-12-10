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
import { ScrollReveal } from "@/components/ui/ScrollReveal";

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
    <section id="journey" className="section-padding bg-background relative border-t border-border/40 overflow-hidden">
      <div className="container-portfolio space-y-12">
        {/* Header */}
        <ScrollReveal variant="fadeUp" delay={0} className="text-center space-y-3 max-w-2xl mx-auto">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-xs font-mono">
            Milestones
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Learning & <span className="text-gradient">Building Journey</span>
          </h2>
          <p className="text-muted-foreground text-sm">
            Key milestones across B.Tech AI & ML education, Generative AI projects, DSA problem solving, and NCC.
          </p>
        </ScrollReveal>

        {/* Timeline Container */}
        <div className="max-w-3xl mx-auto relative before:absolute before:left-4 sm:before:left-1/2 before:top-2 before:bottom-2 before:w-0.5 before:bg-border/80">
          {journeyEntries.map((entry, idx) => {
            const Icon = getIcon(entry.icon);
            const isEven = idx % 2 === 0;

            return (
              <ScrollReveal
                key={entry.id}
                variant="fadeUp"
                delay={0.08 + idx * 0.06}
              >
                <motion.div
                  whileHover={{ x: isEven ? -4 : 4 }}
                  className={`relative flex items-center mb-8 group ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline node icon with pulsing beacon ring */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                    <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-primary/30 opacity-70 pointer-events-none group-hover:scale-150 transition-transform" />
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md group-hover:scale-125 group-hover:ring-4 group-hover:ring-primary/40 transition-all duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full pl-12 sm:pl-0 sm:w-1/2 ${isEven ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="card-glow-border border-border/70 bg-card/90 p-5 space-y-2 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1.5 transition-all duration-300"
                    >
                      <div className={`flex flex-col gap-1 ${isEven ? "sm:items-end" : ""}`}>
                        <Badge variant="secondary" className="w-fit text-[10px] font-mono px-2 py-0.5">
                          {entry.period}
                        </Badge>
                        <motion.h3
                          whileHover={{ x: 4 }}
                          className="font-bold text-base text-foreground mt-1 transition-colors"
                        >
                          {entry.title}
                        </motion.h3>
                        <p className="text-xs font-semibold text-primary">{entry.organization}</p>
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                        {entry.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
