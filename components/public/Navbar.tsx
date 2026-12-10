"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import {
  Sun,
  Moon,
  Menu,
  Sparkles,
  MessageSquare,
  ChevronRight,
  Mail,
  MapPin,
} from "lucide-react";
import { VisitorCounter } from "@/components/public/VisitorCounter";

const navItems = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Certifications", href: "/#certifications", id: "certifications" },
  { label: "Blogs", href: "/#blogs", id: "blogs" },
  { label: "Coding", href: "/#coding", id: "coding" },
  { label: "Journey", href: "/#journey", id: "journey" },
];

const emptySubscribe = () => () => {};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [transitionState, setTransitionState] = useState<{
    mode: "sunrise" | "sunset";
  } | null>(null);
  const transitionIdRef = useRef(0);

  const pathname = usePathname();
  const router = useRouter();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = mounted ? resolvedTheme === "dark" : false;

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
          setScrollProgress(Math.min(100, Math.max(0, progress)));
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = ["about", "skills", "projects", "certifications", "blogs", "coding", "journey", "contact"];
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    setActiveSection(sectionId);
    const navOffset = 84;
    const targetY = el.getBoundingClientRect().top + window.scrollY - navOffset;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: "smooth",
    });

    el.classList.add("section-highlight-pulse");
    setTimeout(() => el.classList.remove("section-highlight-pulse"), 1600);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id?: string
  ) => {
    if (pathname === "/" && id) {
      e.preventDefault();
      scrollToSection(id);
      window.history.pushState(null, "", `#${id}`);
    } else if (pathname !== "/" && href.startsWith("/#")) {
      router.push(href);
    }
  };

  // Smooth sunrise (dark -> light) and sunset/twilight (light -> dark) theme transition
  const handleToggleTheme = () => {
    const currentlyDark = resolvedTheme === "dark";
    const nextTheme = currentlyDark ? "light" : "dark";
    const mode: "sunrise" | "sunset" = nextTheme === "light" ? "sunrise" : "sunset";

    // Fallback if View Transitions API is not supported or user prefers reduced motion
    if (
      typeof document === "undefined" ||
      !("startViewTransition" in document) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    const myTransitionId = ++transitionIdRef.current;
    const root = document.documentElement;
    root.dataset.themeTransition = mode;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Wide horizon arc: sunrise rises smoothly from below the bottom edge; sunset descends from above the top edge
    const x = Math.round(vw / 2);
    const y = mode === "sunrise" ? Math.round(vh * 1.35) : Math.round(-vh * 0.35);
    const startRadius = mode === "sunrise" ? Math.max(0, y - vh - 20) : Math.max(0, -y - 20);
    const radius =
      Math.ceil(
        Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y))
      ) + 100;

    const doc = document as Document & {
      startViewTransition: (updateCallback: () => void | Promise<void>) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    const duration = mode === "sunrise" ? 1050 : 950;
    const easing = "cubic-bezier(0.42, 0, 0.58, 1)";

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setTransitionState({ mode });
        setTheme(nextTheme);
      });
      root.classList.remove("light", "dark");
      root.classList.add(nextTheme);
      root.style.colorScheme = nextTheme;
    });

    transition.ready
      .then(() => {
        // Reveal the new theme along a wide, sweeping horizon arc
        root.animate(
          {
            clipPath: [
              `circle(${startRadius}px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration,
            easing,
            pseudoElement: "::view-transition-new(root)",
            fill: "forwards",
          }
        );

        // Soft viewport-bounded dawn/twilight glow sweeping with the horizon (screen blend on sunrise = pure sunlight)
        root.animate(
          mode === "sunrise"
            ? [
                { transform: "translateY(38vh)", opacity: 0.4, offset: 0 },
                { transform: "translateY(-8vh)", opacity: 1, offset: 0.42 },
                { transform: "translateY(-55vh)", opacity: 0.75, offset: 0.78 },
                { transform: "translateY(-95vh)", opacity: 0, offset: 1 },
              ]
            : [
                { transform: "translateY(-45vh)", opacity: 0.35, offset: 0 },
                { transform: "translateY(4vh)", opacity: 0.9, offset: 0.42 },
                { transform: "translateY(50vh)", opacity: 0.6, offset: 0.78 },
                { transform: "translateY(90vh)", opacity: 0, offset: 1 },
              ],
          {
            duration,
            easing,
            pseudoElement: "::view-transition-new(sunrise-glow)",
            fill: "forwards",
          }
        );
      })
      .catch(() => {
        // Ignore AbortError if user toggles rapidly before the previous transition finishes
      });

    transition.finished
      .catch(() => {})
      .finally(() => {
        if (transitionIdRef.current === myTransitionId) {
          setTransitionState(null);
          delete root.dataset.themeTransition;
        }
      });
  };

  return (
    <>
      {transitionState && (
        <div
          aria-hidden="true"
          style={{
            viewTransitionName: "sunrise-glow",
            background:
              transitionState.mode === "sunrise"
                ? "radial-gradient(ellipse 115% 42% at 50% 72%, rgba(255, 250, 224, 0.9) 0%, rgba(253, 224, 71, 0.72) 28%, rgba(251, 146, 60, 0.4) 56%, transparent 82%)"
                : "radial-gradient(ellipse 115% 42% at 50% 28%, rgba(99, 102, 241, 0.65) 0%, rgba(168, 85, 247, 0.42) 34%, rgba(244, 63, 94, 0.22) 62%, transparent 84%)",
          }}
          className="fixed inset-0 pointer-events-none z-[9999]"
        />
      )}

      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-brand via-brand/50 to-cyan-500 z-[110] transition-all duration-75 ease-out pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 pointer-events-none",
          scrolled
            ? "bg-background/80 backdrop-blur-md shadow-sm py-3 sm:py-3.5"
            : "bg-transparent py-4 sm:py-5"
        )}
      >
        <div className="container-portfolio flex items-center justify-between gap-2 pointer-events-auto">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                setActiveSection("");
                window.history.pushState(null, "", "/");
              }
            }}
            className="flex items-center gap-2.5 group shrink-0 bg-card/60 dark:bg-card/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/60 shadow-xs hover:border-brand/50 transition-all cursor-pointer"
          >
            <motion.div
              whileHover={{ scale: 1.08, rotate: 3 }}
              whileTap={{ scale: 0.94 }}
              className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-brand-foreground font-bold text-sm shadow-sm group-hover:shadow-brand/30 transition-shadow shrink-0"
            >
              K
            </motion.div>
            <div className="flex flex-col shrink-0 pr-1">
              <span className="font-bold text-xs sm:text-sm tracking-tight leading-none group-hover:text-brand transition-colors whitespace-nowrap">
                Kishore R
              </span>
              <span className="text-[9px] sm:text-[10px] text-muted-foreground font-mono mt-0.5 whitespace-nowrap">
                AI / ML Engineer
              </span>
            </div>
          </Link>

          <nav
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-card/60 dark:bg-card/30 backdrop-blur-md px-3 xl:px-4 py-1.5 rounded-full border border-border/60 shrink-0 shadow-xs relative"
          >
            {navItems.map((item) => {
              const isActive = pathname === "/" && activeSection === item.id;
              const isHovered = hoveredNav === item.id;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  className={cn(
                    "relative px-2.5 xl:px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap select-none cursor-pointer",
                    isActive ? "text-brand-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 rounded-full bg-brand shadow-xs z-0"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      className="absolute inset-0 rounded-full bg-secondary/70 dark:bg-muted/60 z-0"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="hidden sm:block"><VisitorCounter /></div>

            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
                <Button
                  variant="outline"
                  size="icon"
                  className="w-10 h-10 rounded-full border-border/60 shrink-0 hover:border-brand/50 transition-colors cursor-pointer relative overflow-hidden shadow-xs"
                  onClick={handleToggleTheme}
                  aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {mounted ? (
                      <motion.div
                        key={isDark ? "dark" : "light"}
                        initial={{ y: 11, rotate: isDark ? 35 : -45, scale: 0.5, opacity: 0 }}
                        animate={{ y: 0, rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ y: 10, rotate: isDark ? -35 : 45, scale: 0.5, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center justify-center"
                      >
                        {isDark ? (
                          <Sun className="w-4 h-4 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
                        ) : (
                          <Moon className="w-4 h-4 text-indigo-500 drop-shadow-[0_0_8px_rgba(99,102,241,0.4)]" />
                        )}
                      </motion.div>
                    ) : (
                      <span className="w-4 h-4 block" aria-hidden="true" />
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.94 }}>
              <Button
                size="sm"
                className="hidden sm:inline-flex rounded-full text-xs font-medium px-3.5 sm:px-4 shadow-xs btn-shimmer transition-all cursor-pointer"
                render={
                  <a
                    href="/#contact"
                    onClick={(e) => handleNavClick(e, "/#contact", "contact")}
                  />
                }
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5 text-brand-foreground/90 animate-pulse" />
                Let&apos;s Talk
              </Button>
            </motion.div>

            <div className="lg:hidden shrink-0">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger
                  render={
                    <Button variant="outline" size="icon" className="w-10 h-10 rounded-lg" aria-label="Open menu">
                      <Menu className="w-5 h-5" />
                    </Button>
                  }
                />
                <SheetContent
                  side="right"
                  className="w-[85vw] max-w-sm sm:max-w-md p-6 pt-6 flex flex-col justify-between h-full bg-card/95 backdrop-blur-2xl border-l border-border/80 shadow-2xl z-[200]"
                >
                  <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Navigate through Kishore&apos;s portfolio sections and contact information.
                  </SheetDescription>

                  <div>
                    <div className="flex items-center gap-3 pb-5 border-b border-border/70 pr-10">
                      <div className="w-11 h-11 rounded-2xl bg-brand flex items-center justify-center text-brand-foreground font-bold text-lg shadow-sm shrink-0">
                        K
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-base leading-tight truncate">Kishore R</p>
                        <p className="text-xs text-muted-foreground font-mono truncate">AI / ML & GenAI Engineer</p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-medium w-fit">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Open to opportunities
                      </div>
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-10 h-10 rounded-full border-border/60 hover:border-brand/50 text-muted-foreground hover:text-foreground cursor-pointer shrink-0 relative overflow-hidden"
                          onClick={handleToggleTheme}
                          aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {mounted ? (
                              <motion.div
                                key={isDark ? "dark" : "light"}
                                initial={{ y: 11, rotate: isDark ? 35 : -45, scale: 0.5, opacity: 0 }}
                                animate={{ y: 0, rotate: 0, scale: 1, opacity: 1 }}
                                exit={{ y: 10, rotate: isDark ? -35 : 45, scale: 0.5, opacity: 0 }}
                                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                                className="flex items-center justify-center"
                              >
                                {isDark ? (
                                  <Sun className="w-4 h-4 text-amber-400" />
                                ) : (
                                  <Moon className="w-4 h-4 text-indigo-500" />
                                )}
                              </motion.div>
                            ) : (
                              <span className="w-4 h-4 block" aria-hidden="true" />
                            )}
                          </AnimatePresence>
                        </Button>
                    </div>

                    <nav className="mt-6 flex flex-col space-y-1">
                      {navItems.map((item, idx) => {
                        const isActive = pathname === "/" && activeSection === item.id;
                        return (
                          <motion.a
                            key={item.href}
                            href={item.href}
                            initial={{ opacity: 0, x: -14 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.04 * idx, duration: 0.2 }}
                            onClick={(e) => {
                              setMobileOpen(false);
                              handleNavClick(e, item.href, item.id);
                            }}
                            className={cn(
                              "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group",
                              isActive
                                ? "bg-brand text-brand-foreground font-semibold shadow-xs"
                                : "text-foreground/80 hover:text-foreground hover:bg-accent active:bg-accent"
                            )}
                          >
                            <span>{item.label}</span>
                            <ChevronRight
                              className={cn(
                                "w-4 h-4 transition-all",
                                isActive
                                  ? "text-brand-foreground translate-x-0.5"
                                  : "text-muted-foreground/50 group-hover:text-brand group-hover:translate-x-0.5"
                              )}
                            />
                          </motion.a>
                        );
                      })}
                    </nav>
                  </div>

                  <div className="pt-5 border-t border-border/70 space-y-3 mt-auto">
                    <Button
                      size="default"
                      className="w-full rounded-xl font-medium shadow-sm text-sm"
                      render={
                        <a
                          href="/#contact"
                          onClick={(e) => {
                            setMobileOpen(false);
                            handleNavClick(e, "/#contact", "contact");
                          }}
                        />
                      }
                    >
                      <MessageSquare className="w-4 h-4 mr-2" /> Let&apos;s Talk
                    </Button>

                    <div className="flex items-center justify-center gap-4 pt-1">
                      <a
                        href="https://github.com/kishoreabc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-muted/60 hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="GitHub Profile"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </a>
                      <a
                        href="https://linkedin.com/in/kishore-r"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-muted/60 hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="LinkedIn Profile"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                      <a
                        href="mailto:Kishorehp134@gmail.com"
                        className="w-10 h-10 rounded-full bg-muted/60 hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Send Email"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>

                    <div className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground font-mono">
                      <MapPin className="w-3 h-3 text-brand/70" />
                      Salem, Tamil Nadu, India
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
