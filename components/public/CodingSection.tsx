"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Code2, ExternalLink, Flame, Trophy } from "lucide-react";
import { SiteConfig, SocialLink } from "@prisma/client";
import { GitHubHeatmapData, LeetCodeHeatmapData, LeetCodeDay } from "@/types";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface CodingSectionProps {
  config: SiteConfig | null;
  githubHeatmap: GitHubHeatmapData | null;
  socialLinks?: SocialLink[];
  initialLeetCodeHeatmap?: LeetCodeHeatmapData | null;
}

const cardHover = {
  hover: { y: -4 },
  tap: { scale: 0.98 },
};

export function CodingSection({
  config,
  githubHeatmap,
  socialLinks = [],
  initialLeetCodeHeatmap,
}: CodingSectionProps) {
  const [lcHeatmap, setLcHeatmap] = useState<LeetCodeHeatmapData | null>(
    initialLeetCodeHeatmap ?? null
  );
  const [lcLoading, setLcLoading] = useState(initialLeetCodeHeatmap === undefined);

  const totalLeetCode = lcHeatmap?.solvedTotal ?? config?.leetcodeTotal ?? 0;

  const githubLink = socialLinks.find(
    (l) => l.platform.toLowerCase() === "github" || (l.iconSlug ?? "").toLowerCase() === "github"
  )?.url;
  const githubUsername = githubLink ? githubLink.replace(/\/$/, "").split("/").pop() : null;

  const leetcodeLink = socialLinks.find(
    (l) =>
      l.platform.toLowerCase() === "leetcode" ||
      (l.iconSlug ?? "").toLowerCase() === "leetcode" ||
      (l.iconSlug ?? "").toLowerCase() === "code"
  )?.url;
  const leetcodeUsername = leetcodeLink ? leetcodeLink.replace(/\/$/, "").split("/").pop() : null;

  useEffect(() => {
    if (initialLeetCodeHeatmap !== undefined) return;
    async function fetchLeetCodeData() {
      try {
        const res = await fetch("/api/leetcode/heatmap");
        const json = await res.json();
        if (json.success && json.data) {
          setLcHeatmap(json.data);
        }
      } catch {
        // Fallback gracefully to manual stats
      } finally {
        setLcLoading(false);
      }
    }
    fetchLeetCodeData();
  }, [initialLeetCodeHeatmap]);

  return (
    <section id="coding" className="section-padding bg-card/20 relative border-t border-border/40 overflow-hidden">
      <div className="container-portfolio space-y-12">
        {/* Header */}
        <ScrollReveal variant="fadeUp" delay={0} className="text-center space-y-3 max-w-2xl mx-auto">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-xs font-mono">
            Problem Solving & Open Source
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            LeetCode & <span className="text-gradient">Activity Heatmaps</span>
          </h2>
          <p className="text-muted-foreground text-sm">
            Algorithmic problem solving and consistent open-source contribution activity.
          </p>
        </ScrollReveal>

        {/* LeetCode Main Metrics Card */}
        <ScrollReveal variant="fadeUp" delay={0.06} className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
          <motion.div
            whileHover={cardHover.hover}
            whileTap={cardHover.tap}
            className="flex"
          >
            <Card className="card-glow-border border-border/70 bg-card/90 p-6 text-center space-y-2 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 group rounded-2xl w-full">
              <div className="mx-auto w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <Trophy className="w-5 h-5" />
              </div>
              <motion.p
                whileHover={{ scale: 1.05 }}
                className="text-3xl font-extrabold text-gradient transition-transform"
              >
                {totalLeetCode}+
              </motion.p>
              <p className="text-xs text-muted-foreground font-medium">LeetCode Problems Solved</p>
            </Card>
          </motion.div>

          <motion.div
            whileHover={cardHover.hover}
            whileTap={cardHover.tap}
            className="flex"
          >
            <Card className="card-glow-border border-border/70 bg-card/90 p-6 text-center space-y-2 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group rounded-2xl w-full">
              <div className="mx-auto w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <Code2 className="w-5 h-5" />
              </div>
              <motion.p
                whileHover={{ scale: 1.05 }}
                className="text-3xl font-extrabold text-foreground transition-colors"
              >
                {githubHeatmap?.totalContributions ?? 0}
              </motion.p>
              <p className="text-xs text-muted-foreground font-medium">GitHub Contributions (Year)</p>
            </Card>
          </motion.div>

          <motion.div
            whileHover={cardHover.hover}
            whileTap={cardHover.tap}
            className="flex"
          >
            <Card className="card-glow-border border-border/70 bg-card/90 p-6 text-center space-y-2 hover:-translate-y-1.5 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 group rounded-2xl w-full">
              <div className="mx-auto w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <Flame className="w-5 h-5" />
              </div>
              <motion.p
                whileHover={{ scale: 1.05 }}
                className="text-3xl font-extrabold text-emerald-500 transition-transform"
              >
                DSA
              </motion.p>
              <p className="text-xs text-muted-foreground font-medium">Core Focus Area</p>
            </Card>
          </motion.div>
        </ScrollReveal>

        {/* Heatmaps Container — Linear full-width order */}
        <div className="space-y-8 max-w-5xl mx-auto w-full min-w-0">
          {/* GitHub Heatmap Card */}
          <ScrollReveal variant="fadeUp" delay={0.12}>
            <motion.div
              whileHover={cardHover.hover}
              whileTap={cardHover.tap}
              className="flex"
            >
              <Card className="card-glow-border border-border/70 bg-card/90 p-4 sm:p-6 space-y-4 min-w-0 max-w-full overflow-hidden rounded-2xl hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 fill-current text-foreground" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <h3 className="font-bold text-sm">GitHub Contributions</h3>
                  </div>
                  {githubLink && (
                    <a
                      href={githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-primary hover:underline flex items-center gap-1 font-mono hover:scale-105 transition-transform duration-200"
                    >
                      @{githubUsername || "GitHub"} <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                {githubHeatmap ? (
                  <div className="space-y-3 pt-1">
                    <div className="overflow-x-auto pb-2">
                      <div className="inline-block min-w-full">
                        <div className="relative h-4 mb-1.5 text-[10px] text-muted-foreground font-mono select-none">
                          {(() => {
                            let lastMonth = "";
                            return githubHeatmap.weeks.map((week, idx) => {
                              const firstDay = week.contributionDays[0];
                              if (!firstDay) return null;
                              const m = new Date(firstDay.date).toLocaleString("en-US", {
                                month: "short",
                                timeZone: "UTC",
                              });
                              if (m !== lastMonth) {
                                lastMonth = m;
                                return (
                                  <span
                                    key={idx}
                                    className="absolute"
                                    style={{ left: `calc(1.75rem + ${idx * 14}px)` }}
                                  >
                                    {m}
                                  </span>
                                );
                              }
                              return null;
                            });
                          })()}
                        </div>

                        <div className="flex items-start">
                          <div className="flex flex-col justify-between text-[9px] text-muted-foreground font-mono pr-2 py-0.5 select-none w-7 shrink-0 h-[95px]">
                            <span className="opacity-0">Sun</span>
                            <span>Mon</span>
                            <span className="opacity-0">Tue</span>
                            <span>Wed</span>
                            <span className="opacity-0">Thu</span>
                            <span>Fri</span>
                            <span className="opacity-0">Sat</span>
                          </div>

                          <div className="flex gap-[3px]">
                            {githubHeatmap.weeks.map((week, wIdx) => (
                              <div key={wIdx} className="flex flex-col gap-[3px] shrink-0">
                                {week.contributionDays.map((day, dIdx) => {
                                  let level = 0;
                                  if (day.contributionCount > 0) level = 1;
                                  if (day.contributionCount > 3) level = 2;
                                  if (day.contributionCount > 6) level = 3;
                                  if (day.contributionCount > 10) level = 4;

                                  return (
                                    <div
                                      key={`${wIdx}-${dIdx}`}
                                      className={`w-[11px] h-[11px] rounded-[2px] heatmap-level-${level} transition-transform hover:scale-125`}
                                      title={`${day.date}: ${day.contributionCount} contributions`}
                                    />
                                  );
                                })}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between text-[11px] text-muted-foreground font-mono pt-1">
                      <span>{githubHeatmap.totalContributions} contributions in the past year</span>
                      <div className="flex items-center gap-1">
                        <span>Less</span>
                        <span className="w-[10px] h-[10px] rounded-[2px] heatmap-level-0" />
                        <span className="w-[10px] h-[10px] rounded-[2px] heatmap-level-1" />
                        <span className="w-[10px] h-[10px] rounded-[2px] heatmap-level-2" />
                        <span className="w-[10px] h-[10px] rounded-[2px] heatmap-level-3" />
                        <span className="w-[10px] h-[10px] rounded-[2px] heatmap-level-4" />
                        <span>More</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-xs text-muted-foreground">
                    GitHub activity synced live via GraphQL API.
                  </div>
                )}
              </Card>
            </motion.div>
          </ScrollReveal>

          {/* LeetCode Heatmap Card */}
          <ScrollReveal variant="fadeUp" delay={0.18}>
            <motion.div
              whileHover={cardHover.hover}
              whileTap={cardHover.tap}
              className="flex"
            >
              <Card className="card-glow-border border-border/70 bg-card/90 p-4 sm:p-6 space-y-4 min-w-0 max-w-full overflow-hidden rounded-2xl hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-amber-500" />
                    <h3 className="font-bold text-sm">LeetCode Submissions</h3>
                  </div>
                  {leetcodeLink && (
                    <a
                      href={leetcodeLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-primary hover:underline flex items-center gap-1 font-mono hover:scale-105 transition-transform duration-200"
                    >
                      @{leetcodeUsername || "LeetCode"} <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                {lcLoading ? (
                  <div className="text-center py-8 text-xs text-muted-foreground animate-pulse">
                    Loading LeetCode submission activity...
                  </div>
                ) : lcHeatmap && lcHeatmap.days.length > 0 ? (
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted-foreground pb-1">
                      <span className="font-semibold text-foreground">
                        {lcHeatmap.totalSubmissions} submissions in the past one year
                      </span>
                      <div className="flex items-center gap-4">
                        <span>Total active days: <strong className="text-foreground">{lcHeatmap.activeDays}</strong></span>
                        {typeof lcHeatmap.streak === "number" && lcHeatmap.streak > 0 && (
                          <span>Max streak: <strong className="text-emerald-500">{lcHeatmap.streak}</strong></span>
                        )}
                      </div>
                    </div>

                    <div className="overflow-x-auto pb-2">
                      <div className="inline-block min-w-full">
                        <div className="relative h-4 mb-1.5 text-[10px] text-muted-foreground font-mono select-none">
                          {(() => {
                            const lcWeeks: LeetCodeDay[][] = [];
                            for (let i = 0; i < lcHeatmap.days.length; i += 7) {
                              lcWeeks.push(lcHeatmap.days.slice(i, i + 7));
                            }
                            let lastMonth = "";
                            return lcWeeks.map((week, idx) => {
                              const firstDay = week[0];
                              if (!firstDay) return null;
                              const m = new Date(firstDay.date).toLocaleString("en-US", {
                                month: "short",
                                timeZone: "UTC",
                              });
                              if (m !== lastMonth) {
                                lastMonth = m;
                                return (
                                  <span
                                    key={idx}
                                    className="absolute"
                                    style={{ left: `calc(1.75rem + ${idx * 14}px)` }}
                                  >
                                    {m}
                                  </span>
                                );
                              }
                              return null;
                            });
                          })()}
                        </div>

                        <div className="flex items-start">
                          <div className="flex flex-col justify-between text-[9px] text-muted-foreground font-mono pr-2 py-0.5 select-none w-7 shrink-0 h-[95px]">
                            <span className="opacity-0">Sun</span>
                            <span>Mon</span>
                            <span className="opacity-0">Tue</span>
                            <span>Wed</span>
                            <span className="opacity-0">Thu</span>
                            <span>Fri</span>
                            <span className="opacity-0">Sat</span>
                          </div>

                          <div className="flex gap-[3px]">
                            {(() => {
                              const lcWeeks: LeetCodeDay[][] = [];
                              for (let i = 0; i < lcHeatmap.days.length; i += 7) {
                                lcWeeks.push(lcHeatmap.days.slice(i, i + 7));
                              }
                              return lcWeeks.map((week, wIdx) => (
                                <div key={wIdx} className="flex flex-col gap-[3px] shrink-0">
                                  {week.map((day, dIdx) => {
                                    let level = 0;
                                    if (day.count > 0) level = 1;
                                    if (day.count > 2) level = 2;
                                    if (day.count > 4) level = 3;
                                    if (day.count > 7) level = 4;

                                    return (
                                      <div
                                        key={`${wIdx}-${dIdx}`}
                                        className={`w-[11px] h-[11px] rounded-[2px] lc-heatmap-level-${level} transition-transform hover:scale-125`}
                                        title={`${day.date}: ${day.count} submissions`}
                                      />
                                    );
                                  })}
                                </div>
                              ));
                            })()}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between text-[11px] text-muted-foreground font-mono pt-1">
                      <span>@{process.env.NEXT_PUBLIC_LEETCODE_USERNAME ?? "KISHORE-R"} on LeetCode</span>
                      <div className="flex items-center gap-1">
                        <span>Less</span>
                        <span className="w-[10px] h-[10px] rounded-[2px] lc-heatmap-level-0" />
                        <span className="w-[10px] h-[10px] rounded-[2px] lc-heatmap-level-1" />
                        <span className="w-[10px] h-[10px] rounded-[2px] lc-heatmap-level-2" />
                        <span className="w-[10px] h-[10px] rounded-[2px] lc-heatmap-level-3" />
                        <span className="w-[10px] h-[10px] rounded-[2px] lc-heatmap-level-4" />
                        <span>More</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 py-4 text-center">
                    <p className="text-xs text-muted-foreground">
                      {totalLeetCode > 0
                        ? `${totalLeetCode}+ problem solutions verified on LeetCode profile.`
                        : "Problem solutions tracked on LeetCode."}
                    </p>
                    {leetcodeLink && (
                      <Button size="sm" variant="outline" className="rounded-full text-xs hover:scale-105 transition-transform duration-200" render={<a href={leetcodeLink} target="_blank" rel="noreferrer" />}>
                        View LeetCode Profile
                      </Button>
                    )}
                  </div>
                )}
              </Card>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
