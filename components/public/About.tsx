"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, Mail } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SiteConfig, Education } from "@prisma/client";

interface AboutProps {
  config: SiteConfig | null;
  educationList: Education[];
  initialSolvedCount?: number;
}

export function About({ config, educationList, initialSolvedCount }: AboutProps) {
  const [solvedCount, setSolvedCount] = useState<number>(
    initialSolvedCount ?? config?.leetcodeTotal ?? 0
  );

  useEffect(() => {
    if (initialSolvedCount !== undefined) return;
    async function fetchLatestStats() {
      try {
        const res = await fetch("/api/leetcode/heatmap");
        const json = await res.json();
        if (json.success && json.data?.solvedTotal) {
          setSolvedCount(json.data.solvedTotal);
        }
      } catch {
        // Keep initial config value
      }
    }
    fetchLatestStats();
  }, [initialSolvedCount]);

  const aboutText = config?.aboutText || "";

  return (
    <section id="about" className="section-padding bg-background relative border-t border-border overflow-hidden">
      <div className="container-portfolio space-y-16">
        <SectionHeader
          badge="About"
          title="Engineering AI"
          subtitle="Bridging fundamental Data Structures & Algorithms with modern Generative AI engineering."
          delay={0}
        />

        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Bio Card */}
          <div className="lg:col-span-6 space-y-8">
            <Card className="card-glow-border border-border bg-card/80 p-8 shadow-sm hover:border-brand/50 hover:shadow-brand/10 transition-all duration-500 group">
              {config?.avatarUrl && (
                <div className="flex items-center gap-5 mb-6 pb-5 border-b border-border/60">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl overflow-hidden border-2 border-brand/40 shadow-lg shrink-0 bg-muted group">
                    <img
                      src={config.avatarUrl}
                      alt={config.name || "Kishore R"}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-foreground truncate">
                      {config.name || "Kishore R"}
                    </h3>
                    <p className="text-xs text-brand font-medium tracking-tight truncate">
                      {config.headline || "Aspiring AI/ML & Generative AI Engineer"}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {config.location || "Salem, Tamil Nadu, India"}
                    </p>
                  </div>
                </div>
              )}

              <div className="text-foreground/90 text-sm sm:text-base leading-relaxed whitespace-pre-line mb-6">
                {aboutText}
              </div>

              <div className="grid grid-cols-2 gap-5 text-xs">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-brand shrink-0" />
                  <span>{config?.location ?? "Salem, Tamil Nadu, India"}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="w-4 h-4 text-brand shrink-0" />
                  <a href={`mailto:${config?.contactEmail}`} className="hover:text-foreground truncate transition-colors">
                    {config?.contactEmail ?? "Kishorehp134@gmail.com"}
                  </a>
                </div>
              </div>
            </Card>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="grid grid-cols-2 gap-5"
            >
              <Card className="card-glow-border border-border bg-card/80 p-5 text-center hover:border-brand/50 hover:shadow-brand/10 transition-all duration-500 group">
                <motion.p
                  whileHover={{ scale: 1.05 }}
                  className="text-3xl font-bold text-gradient mb-1"
                >
                  8.33
                </motion.p>
                <p className="text-xs text-muted-foreground">B.Tech CGPA</p>
              </Card>
              <Card className="card-glow-border border-border bg-card/80 p-5 text-center hover:border-brand/50 hover:shadow-brand/10 transition-all duration-500 group">
                <motion.p
                  whileHover={{ scale: 1.05 }}
                  className="text-3xl font-bold text-gradient mb-1"
                >
                  {solvedCount}+
                </motion.p>
                <p className="text-xs text-muted-foreground">LeetCode Solved</p>
              </Card>
            </motion.div>
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5 text-brand" />
              Education Timeline
            </h3>

            <div className="space-y-6 relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-[1px] before:bg-border">
              {educationList.map((edu) => (
                <div key={edu.id} className="relative pl-10 space-y-2">
                  <span className="absolute left-0 top-1 flex h-3 w-3 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand/60 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand ring-2 ring-background group-hover:scale-125 transition-transform duration-300" />
                  </span>
                  <Card className="card-glow-border border-border bg-card/80 p-5 hover:border-brand/50 hover:shadow-brand/10 hover:-translate-y-1 transition-all duration-500">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-semibold text-sm text-foreground">{edu.institution}</h4>
                        <p className="text-xs text-brand font-medium">
                          {edu.degree} {edu.field ? `— ${edu.field}` : ""}
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-[10px] shrink-0 font-mono">
                        {edu.score}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-2 font-mono">
                      {edu.startDate ? new Date(edu.startDate).getFullYear() : ""} –{" "}
                      {edu.endDate ? new Date(edu.endDate).getFullYear() : "Present"}
                    </p>
                    {edu.description && (
                      <p className="text-xs text-muted-foreground mt-3">{edu.description}</p>
                    )}
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
