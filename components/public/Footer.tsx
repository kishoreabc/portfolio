"use client";

import { motion } from "motion/react";
import { SocialLink } from "@prisma/client";

interface FooterProps {
  socialLinks: SocialLink[];
}

export function Footer({ socialLinks }: FooterProps) {
  return (
    <footer className="border-t border-border/60 bg-card/40 py-12 text-xs text-muted-foreground">
      <div className="container-portfolio flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Brand */}
        <motion.div
          whileHover={{ x: -4 }}
          className="space-y-1 transition-transform duration-300"
        >
          <p className="text-xs text-muted-foreground">
            Aspiring AI/ML Engineer • Bannari Amman Institute of Technology
          </p>
        </motion.div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {socialLinks.map((link) => (
            <motion.a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium whitespace-nowrap"
            >
              {link.platform}
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <motion.div
          whileHover={{ x: 4 }}
          className="space-y-1 text-right transition-transform duration-300"
        >
          <p className="text-[10px] text-muted-foreground">
            Built with Next.js 16, React 19, Tailwind CSS, & Prisma.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
