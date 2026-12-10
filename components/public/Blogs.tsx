"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { BlogPost, SocialLink } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BlogModal } from "@/components/public/BlogModal";
import {
  Calendar,
  Clock,
  ExternalLink,
  Sparkles,
  Eye,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface BlogsProps {
  blogs: BlogPost[];
  socialLinks?: SocialLink[];
}

export function LinkedInIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={`fill-current shrink-0 ${className}`} viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const cardHover = {
  hover: { y: -6, scale: 1.005 },
  tap: { scale: 0.98 },
};

export function Blogs({ blogs, socialLinks = [] }: BlogsProps) {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const displayBlogs = blogs && blogs.length > 0 ? blogs.filter((b) => b.published) : [];

  const linkedinLink = socialLinks.find(
    (l) => l.platform.toLowerCase() === "linkedin" || (l.iconSlug ?? "").toLowerCase() === "linkedin"
  )?.url;

  const handleOpenModal = (blog: BlogPost) => {
    setSelectedBlog(blog);
    setModalOpen(true);
  };

  return (
    <section
      id="blogs"
      className="section-padding bg-background relative border-t border-border overflow-hidden"
    >
      <div className="container-portfolio space-y-16">
        <SectionHeader
          badge="LinkedIn Articles"
          title="Blogs"
          subtitle="In-depth engineering deep-dives, architectural breakdowns, and AI case studies published on LinkedIn."
          delay={0}
        />

        {displayBlogs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 text-muted-foreground text-sm font-mono"
          >
            No published articles at the moment.
          </motion.div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {displayBlogs.map((blog, idx) => {
              const articleUrl = blog.canonicalUrl || `/blog/${blog.slug}`;

              return (
                <motion.div
                  key={blog.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { type: "spring", stiffness: 400, damping: 28 },
                    },
                  }}
                  transition={{ delay: idx * 0.06 }}
                  className="flex"
                >
                  <motion.div
                    whileHover={cardHover.hover}
                    whileTap={cardHover.tap}
                    className="card-glow-border border-border bg-card/90 h-full p-6 flex flex-col justify-between space-y-5 rounded-2xl group relative overflow-hidden"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0A66C2] dark:text-[#70B5F9] bg-[#0A66C2]/10 px-2.5 py-0.5 rounded-full border border-[#0A66C2]/20 font-mono">
                            <LinkedInIcon className="w-3 h-3" /> Post
                          </span>
                          {blog.featured && (
                            <Badge variant="default" className="text-[10px] px-2 py-0.5 shadow-xs">
                              Featured
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                          {blog.readTime && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-brand/80" /> {blog.readTime}
                            </span>
                          )}
                          {blog.publishedAt && (
                            <span className="flex items-center gap-1 text-muted-foreground/80">
                              <Calendar className="w-3 h-3" />
                              {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <a
                          href={articleUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-lg text-foreground group-hover:text-[#0A66C2] dark:group-hover:text-[#70B5F9] transition-colors leading-snug line-clamp-2 break-words block hover:underline"
                          title="Read article on LinkedIn"
                        >
                          {blog.title}
                        </a>

                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 break-words">
                          {blog.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {blog.tags.slice(0, 3).map((tag) => (
                          <motion.span
                            key={tag}
                            whileHover={{ scale: 1.05 }}
                            className="text-[10px] px-2 py-0.5 bg-secondary text-secondary-foreground border border-border font-mono"
                          >
                            <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-secondary text-secondary-foreground border border-border font-mono">
                              #{tag}
                            </Badge>
                          </motion.span>
                        ))}
                        {blog.tags.length > 3 && (
                          <span className="text-[10px] text-muted-foreground font-mono self-center">
                            +{blog.tags.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border/50 flex items-center justify-between gap-2 mt-auto">
                      {articleUrl !== "#" ? (
                        <a
                          href={articleUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 h-9 text-xs px-4 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white font-medium shadow-xs cursor-pointer hover:scale-105 transition-transform duration-300"
                        >
                          <LinkedInIcon className="w-3.5 h-3.5" /> Read on LinkedIn{" "}
                          <ExternalLink className="w-3 h-3 ml-0.5" />
                        </a>
                      ) : (
                        <div />
                      )}

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenModal(blog)}
                        className="h-9 text-xs px-3.5 rounded-full border-border/70 hover:border-brand/50 text-muted-foreground hover:text-brand gap-1.5 font-medium shadow-xs cursor-pointer hover:scale-105 transition-transform duration-300"
                        title="Quick preview summary on page"
                      >
                        <Eye className="w-3.5 h-3.5" /> Quick Read
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        )}

        {linkedinLink && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center pt-2"
          >
            <a
              href={linkedinLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-9 px-5 rounded-full text-xs font-mono border border-border/70 bg-card/60 hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/40 hover:text-[#0A66C2] dark:hover:text-[#70B5F9] transition-all shadow-xs hover:-translate-y-1 transition-transform duration-500"
            >
              <LinkedInIcon className="w-3.5 h-3.5 text-[#0A66C2] dark:text-[#70B5F9]" />
              Follow on LinkedIn for Latest AI Write-ups
              <ExternalLink className="w-3 h-3 text-muted-foreground" />
            </a>
          </motion.div>
        )}
      </div>

      <BlogModal blog={selectedBlog} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
}
