"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skill } from "@prisma/client";
import { Cpu, Code, Database, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface SkillsProps {
  skills: Skill[];
}

const iconHover = {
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
    <section id="skills" className="section-padding bg-background relative border-t border-border overflow-hidden">
      <div className="container-portfolio space-y-16">
        <SectionHeader
          badge="Technical Stack"
          title="Skills"
          subtitle="Core stack powering my intelligent systems, machine learning models, and RAG pipelines."
          delay={0}
        />

        <div className="grid gap-8 md:grid-cols-2">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            const catSkills = skills.filter((s) => s.category === cat.categoryKey && s.published);

            return (
              <motion.div
                key={cat.categoryKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.1 + idx * 0.08, type: "spring", stiffness: 350, damping: 28 }}
                className="flex flex-col h-full"
              >
                <Card className="card-glow-border border-border bg-card/80 h-full flex flex-col group hover:border-brand/50 hover:shadow-brand/10 hover:-translate-y-2 transition-all duration-500 shadow-xs">
                  <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <motion.div
                      whileHover={iconHover.hover}
                      whileTap={iconHover.tap}
                      className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center text-brand shrink-0 transition-transform duration-500"
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <motion.h3
                      whileHover={{ x: 4 }}
                      className="text-base font-semibold group-hover:text-brand transition-colors"
                    >
                      {cat.title}
                    </motion.h3>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {catSkills.map((skill) => (
                        <motion.span
                          key={skill.id}
                          whileHover={badgeHover.hover}
                          whileTap={badgeHover.tap}
                          className="px-4 py-2 text-xs font-medium bg-secondary text-secondary-foreground border border-border hover:bg-brand hover:text-brand-foreground hover:shadow-brand/20 select-none whitespace-nowrap transition-all duration-300"
                        >
                          {skill.name}
                        </motion.span>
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
