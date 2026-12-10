"use client";

import { motion } from "motion/react";
import { SocialLink } from "@prisma/client";
import { Mail, ExternalLink } from "lucide-react";

interface FooterProps {
  socialLinks: SocialLink[];
}

const renderSocialIcon = (platform: string, iconSlug: string) => {
  const p = platform.toLowerCase();
  const s = (iconSlug ?? "").toLowerCase();

  if (p === "github" || s === "github") {
    return (
      <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    );
  }

  if (p === "linkedin" || s === "linkedin") {
    return (
      <svg className="w-3 h-3 fill-current text-[#0A66C2]" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }

  if (p === "leetcode" || s === "leetcode" || s === "code") {
    return (
      <svg className="w-3 h-3 text-amber-500 shrink-0" viewBox="0 0 24 24">
        <path d="M12 2L1 21h22L12 2zm1 12h5.6l-3.4 3.8-3.4-3.8H13zm-5.4-5h6.4l-1.6 1.8-1.6-1.8zm11-3.8l-3.4 3.8h-5.6l3.4-3.8z" />
      </svg>
    );
  }

  if (p === "email" || p === "mail" || s === "mail" || s === "email") {
    return <Mail className="w-3 h-3 text-emerald-500 shrink-0" />;
  }

  return <ExternalLink className="w-3 h-3 text-muted-foreground shrink-0" />;
};

export function Footer({ socialLinks }: FooterProps) {
  return (
    <footer className="border-t border-border bg-card/40 py-16 text-xs text-muted-foreground">
      <div className="container-portfolio flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        <motion.div
          whileHover={{ x: -4 }}
          className="space-y-2 transition-transform duration-500"
        >
          <p className="text-xs font-medium text-foreground">
            Kishore R
          </p>
          <p className="text-[10px] text-muted-foreground font-mono tracking-wider">
            AI / ML & Generative AI Engineer
          </p>
        </motion.div>

        {/* Social pill badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {socialLinks.map((link) => {
            const Icon = renderSocialIcon(link.platform, link.iconSlug ?? "");
            const isEmail =
              link.platform.toLowerCase() === "email" ||
              link.platform.toLowerCase() === "mail" ||
              (link.iconSlug ?? "").toLowerCase() === "mail" ||
              (link.iconSlug ?? "").toLowerCase() === "email" ||
              link.url.startsWith("mailto:");
            const borderColor =
              link.platform.toLowerCase() === "github" || (link.iconSlug ?? "").toLowerCase() === "github"
                ? "border-brand/60 hover:border-brand/60 hover:shadow-brand/20"
                : link.platform.toLowerCase() === "linkedin" || (link.iconSlug ?? "").toLowerCase() === "linkedin"
                  ? "border-blue-500/60 hover:border-blue-500/60 hover:shadow-blue-500/20"
                  : link.platform.toLowerCase() === "leetcode" ||
                    (link.iconSlug ?? "").toLowerCase() === "leetcode" ||
                    (link.iconSlug ?? "").toLowerCase() === "code"
                    ? "border-amber-500/60 hover:border-amber-500/60 hover:shadow-amber-500/20"
                    : isEmail
                      ? "border-emerald-500/60 hover:border-emerald-500/60 hover:shadow-emerald-500/20"
                      : "border-border/80 hover:border-border/60";

            return (
              <motion.a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className={`px-4 py-2 rounded-full bg-card/90 dark:bg-card/80 backdrop-blur-md border border-border/80 shadow-lg flex items-center gap-2 text-xs font-semibold transition-all text-foreground ${borderColor}`}
                title={link.platform}
              >
                {Icon}
                <span className="whitespace-nowrap">{link.platform}</span>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          whileHover={{ x: 4 }}
          className="space-y-1 text-right transition-transform duration-500"
        >
          <p className="text-[10px] text-muted-foreground font-mono tracking-wider">
            Built with Next.js 16, React 19, Tailwind CSS, & Prisma.
          </p>
          <p className="text-[10px] text-muted-foreground font-mono tracking-wider">
            © {new Date().getFullYear()} Kishore R. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
