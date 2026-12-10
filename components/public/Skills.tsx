"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skill } from "@prisma/client";
import { Cpu, Code, Database, Wrench } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface SkillsProps {
  skills: Skill[];
}

const iconVariants = {
  hover: { scale: 1.1, rotate: 6 },
  tap: { scale: 0.9 },
};

const badgeHover = {
  hover: { scale: 1.1, y: -2 },
  tap: { scale: 0.95 },
};

export function Skills({ skills }: SkillsProps) {
  const categories = [
    { title: "AI / ML & Generative AI", icon: Cpu, categoryKey: "AI/ML" },
    { title: "Programming Languages", icon: Code, categoryKey: "Programming" },
    { title: "Databases & Vector Stores", icon: Database, categoryKey: "Databases" },
    { title: "AI Tools & Frameworks", icon: Wrench, categoryKey: "Tools" },
  ];

  return (
    <section id="skills" className="section-padding bg-background relative overflow-hidden">
      <div className="container-portfolio space-y-12">
        {/* Header */}
        <ScrollReveal variant="fadeUp" delay={0} className="text-center space-y-3 max-w-2xl mx-auto">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-xs font-mono">
            Technical Stack
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-muted-foreground text-sm">
            Core stack powering my intelligent systems, machine learning models, and RAG pipelines.
          </p>
        </ScrollReveal>

        {/* Category Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            const catSkills = skills.filter((s) => s.category === cat.categoryKey && s.published);

            return (
              <ScrollReveal
                key={cat.categoryKey}
                variant="fadeUp"
                delay={0.1 + idx * 0.08}
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className="flex flex-col h-full"
                >
                  <Card className="card-glow-border border-border/70 bg-card/90 h-full flex flex-col group hover:border-primary/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 shadow-xs">
                    <CardHeader className="flex flex-row items-center gap-3 pb-3">
                      <motion.div
                        whileHover={iconVariants.hover}
                        whileTap={iconVariants.tap}
                        className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-transform duration-300"
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <div>
                        <motion.h3
                          whileHover={{ x: 4 }}
                          className="text-base font-semibold group-hover:text-primary transition-colors"
                        >
                          {cat.title}
                        </motion.h3>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {catSkills.map((skill) => (
                          <motion.span
                            key={skill.id}
                            whileHover={badgeHover.hover}
                            whileTap={badgeHover.tap}
                            className="px-3 py-1.5 text-xs font-medium bg-accent/60 hover:bg-primary hover:text-primary-foreground shadow-2xs select-none whitespace-nowrap"
                          >
                            {skill.name}
                          </motion.span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
