"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

const MotionButton = motion(Button);
import { Badge } from "@/components/ui/badge";
import { ArrowDown, ArrowRight, FileText, Sparkles, Code2, Mail, ExternalLink } from "lucide-react";
import { SiteConfig, SocialLink } from "@prisma/client";

interface HeroProps {
  config: SiteConfig | null;
  socialLinks: SocialLink[];
}

const buttonHover = {
  hover: { scale: 1.02 },
  tap: { scale: 0.96 },
};

const floatingBadgeHover = {
  hover: { y: -4, scale: 1.05 },
  tap: { scale: 0.95 },
};

export function Hero({ config, socialLinks }: HeroProps) {
  const heroSubtitle =
    config?.heroSubtitle ??
    "Building production-grade AI systems with RAG pipelines, LLMs, and multimodal intelligence.";
  const availability = config?.availabilityStatus ?? "Open to opportunities";
  const resumeUrl = config?.resumeUrl;
  const avatarUrl = config?.avatarUrl || "";
  const hasAvatar = Boolean(avatarUrl);
  const name = config?.name || "Kishore R";

  const githubLink =
    socialLinks.find(
      (l) => l.platform.toLowerCase() === "github" || (l.iconSlug ?? "").toLowerCase() === "github"
    )?.url;

  const linkedinLink =
    socialLinks.find(
      (l) => l.platform.toLowerCase() === "linkedin" || (l.iconSlug ?? "").toLowerCase() === "linkedin"
    )?.url;

  const leetcodeLink =
    socialLinks.find(
      (l) =>
        l.platform.toLowerCase() === "leetcode" ||
        (l.iconSlug ?? "").toLowerCase() === "leetcode" ||
        (l.iconSlug ?? "").toLowerCase() === "code"
    )?.url;

  const emailLink =
    socialLinks.find(
      (l) =>
        l.platform.toLowerCase() === "email" ||
        l.platform.toLowerCase() === "mail" ||
        (l.iconSlug ?? "").toLowerCase() === "mail" ||
        (l.iconSlug ?? "").toLowerCase() === "email" ||
        l.url.startsWith("mailto:")
    )?.url;

  const renderSocialIcon = (link: SocialLink) => {
    const platform = link.platform.toLowerCase();
    const slug = (link.iconSlug ?? "").toLowerCase();

    if (platform === "github" || slug === "github") {
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    }

    if (platform === "linkedin" || slug === "linkedin") {
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    }

    if (platform === "leetcode" || slug === "code" || slug === "leetcode") {
      return <Code2 className="w-4 h-4" />;
    }

    if (
      platform === "email" ||
      platform === "mail" ||
      slug === "mail" ||
      slug === "email" ||
      link.url.startsWith("mailto:")
    ) {
      return <Mail className="w-4 h-4" />;
    }

    if (platform === "twitter" || platform === "x" || slug === "twitter" || slug === "x") {
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    }

    return <ExternalLink className="w-4 h-4" />;
  };

  return (
    <section className="relative min-h-dvh flex flex-col items-center justify-center pt-28 sm:pt-32 pb-12 sm:pb-16 overflow-hidden bg-grid">
      {/* Background ambient glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-[#8b5cf6]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[20%] w-[400px] h-[400px] bg-[#06b6d4]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container-portfolio relative z-10 flex flex-col lg:flex-row items-center gap-12 sm:gap-14 lg:gap-16 my-auto">
        {/* Left: Content */}
        <div className="flex-1 space-y-8 w-full min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <Badge
              variant="outline"
              className="px-4 py-1.5 rounded-full border-brand/30 bg-brand/5 text-brand text-xs font-medium gap-2 shadow-xs hover:border-brand/50 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {availability}
            </Badge>

            <motion.a
              whileHover={buttonHover.hover}
              whileTap={buttonHover.tap}
              href="#projects"
              className="group inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-brand/40 bg-brand/10 hover:bg-brand hover:text-brand-foreground backdrop-blur text-xs font-semibold text-brand transition-all shadow-xs hover:shadow-brand/20 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand group-hover:text-brand-foreground group-hover:rotate-12 transition-all" />
              <span>Explore Work</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2"
          >
            <motion.p
              whileHover={{ x: 4 }}
              className="text-sm font-semibold text-brand font-mono tracking-wide uppercase flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>Hi, I&apos;m Kishore R</span>
            </motion.p>
            <motion.h1
              whileHover={{ x: 4 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-foreground"
            >
              Building <span className="text-gradient">Intelligent Systems</span> That Scale.
            </motion.h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            {heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <MotionButton
              size="lg"
              whileHover={buttonHover.hover}
              whileTap={buttonHover.tap}
              className="rounded-full px-8 py-3 shadow-md btn-shimmer cursor-pointer"
              render={<a href="#projects" />}
            >
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              Explore Projects
            </MotionButton>

            <MotionButton
              size="lg"
              variant="outline"
              whileHover={buttonHover.hover}
              whileTap={buttonHover.tap}
              className="rounded-full px-8 py-3 border-border/80 hover:border-brand/50 hover:bg-brand/5 hover:shadow-brand/10 cursor-pointer"
              render={<a href="#contact" />}
            >
              Get in Touch
            </MotionButton>

            {resumeUrl && (
              <MotionButton
                size="lg"
                variant="secondary"
                whileHover={buttonHover.hover}
                whileTap={buttonHover.tap}
                className="rounded-full px-7 py-3 cursor-pointer"
                render={<a href={resumeUrl} target="_blank" rel="noreferrer" />}
              >
                <FileText className="w-4 h-4" />
                Resume
              </MotionButton>
            )}
          </motion.div>

          {/* Social bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 pt-2"
          >
            {socialLinks.map((link) => (
              <motion.a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                whileHover={floatingBadgeHover.hover}
                whileTap={floatingBadgeHover.tap}
                className="w-10 h-10 rounded-full border border-border/60 bg-card/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-brand/50 hover:scale-110 transition-all shadow-xs"
                title={link.platform}
              >
                {renderSocialIcon(link)}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right: Avatar + Floating Badges */}
        <div className="flex-1 flex justify-center lg:justify-end pt-6 pb-8 lg:py-0 w-full">
          <div className="relative w-full max-w-xs sm:max-w-sm flex items-center justify-center">
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-brand/30 via-blue-500/20 to-purple-600/20 blur-[80px] opacity-80 pointer-events-none animate-pulse-halo" />

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-brand via-blue-500 to-purple-600 opacity-80 blur-md group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow pointer-events-none" />
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-brand to-cyan-400 opacity-60 pointer-events-none" />

              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-2 border-background shadow-2xl bg-muted/30">
                {hasAvatar ? (
                  <img
                    src={avatarUrl}
                    alt={name}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-border flex items-center justify-center">
                    <span className="text-2xl font-bold text-brand">{name.charAt(0)}</span>
                  </div>
                )}
              </div>
            </motion.div>

            {githubLink && (
              <motion.div
                whileHover={floatingBadgeHover.hover}
                whileTap={floatingBadgeHover.tap}
                className="absolute top-[-10%] left-0 sm:top-[-8%] sm:left-[-12%] z-20 animate-float"
              >
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-card/90 dark:bg-card/80 backdrop-blur-md border border-border/80 shadow-lg flex items-center gap-2 text-xs font-semibold hover:border-brand/60 hover:scale-105 hover:shadow-brand/20 transition-all text-foreground group/pill"
                  title="GitHub Profile"
                >
                  <svg className="w-4 h-4 fill-current group-hover/pill:text-brand transition-colors" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>
              </motion.div>
            )}

            {linkedinLink && (
              <motion.div
                whileHover={floatingBadgeHover.hover}
                whileTap={floatingBadgeHover.tap}
                className="absolute top-[-10%] right-0 sm:top-[-8%] sm:right-[-12%] z-20 animate-float-delayed"
              >
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-card/90 dark:bg-card/80 backdrop-blur-md border border-border/80 shadow-lg flex items-center gap-2 text-xs font-semibold hover:border-blue-500/60 hover:scale-105 hover:shadow-blue-500/20 transition-all text-foreground group/pill"
                  title="LinkedIn Profile"
                >
                  <svg className="w-4 h-4 fill-current text-[#0A66C2]" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </motion.div>
            )}

            {leetcodeLink && (
              <motion.div
                whileHover={floatingBadgeHover.hover}
                whileTap={floatingBadgeHover.tap}
                className="absolute bottom-[-12%] left-0 sm:bottom-[-14%] sm:left-[-12%] z-20 animate-float-slow"
              >
                <a
                  href={leetcodeLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-card/90 dark:bg-card/80 backdrop-blur-md border border-border/80 shadow-lg flex items-center gap-2 text-xs font-semibold hover:border-amber-500/60 hover:scale-105 hover:shadow-amber-500/20 transition-all text-foreground group/pill whitespace-nowrap"
                  title="LeetCode Profile"
                >
                  <Code2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>LeetCode</span>
                </a>
              </motion.div>
            )}

            {emailLink && (
              <motion.div
                whileHover={floatingBadgeHover.hover}
                whileTap={floatingBadgeHover.tap}
                className="absolute bottom-[-12%] right-0 sm:bottom-[-14%] sm:right-[-12%] z-20 animate-float-delayed"
              >
                <a
                  href={`mailto:${emailLink}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-card/90 dark:bg-card/80 backdrop-blur-md border border-border/80 shadow-lg flex items-center gap-2 text-xs font-semibold hover:border-emerald-500/60 hover:scale-105 hover:shadow-emerald-500/20 transition-all text-foreground group/pill whitespace-nowrap"
                  title="Send Email"
                >
                  <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Email</span>
                </a>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pt-12 sm:pt-16 relative z-10 flex justify-center"
      >
        <a href="#about" aria-label="Scroll down">
          <ArrowDown className="w-5 h-5 text-muted-foreground animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
