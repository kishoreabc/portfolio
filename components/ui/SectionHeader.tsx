"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  badge?: string;
  delay?: number;
}

export function SectionHeader({
  title,
  subtitle,
  badge,
  delay = 0,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="text-center space-y-3 max-w-2xl mx-auto"
    >
      {badge && (
        <span className="inline-flex items-center gap-2 justify-center">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-xs font-mono border-brand/30 bg-brand/5 text-brand">
            {badge}
          </Badge>
          <span className="text-xs text-muted-foreground font-mono flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
            Engineering Insights
          </span>
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
        {title} <span className="text-gradient">& Accelerating</span>
      </h2>
      {subtitle && <p className="text-muted-foreground text-sm leading-relaxed max-w-xl mx-auto">{subtitle}</p>}
    </motion.div>
  );
}
