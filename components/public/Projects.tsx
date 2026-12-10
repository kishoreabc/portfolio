"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Project } from "@prisma/client";
import { ProjectModal } from "@/components/public/ProjectModal";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, GitFork, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface ProjectsProps {
  projects: Project[];
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 400, damping: 28 },
  },
};

const cardHover = {
  hover: { y: -10, scale: 1.01 },
  tap: { scale: 0.98 },
};

export function Projects({ projects }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const publishedProjects = projects.filter((p) => p.published);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <section id="projects" className="section-padding bg-card/30 relative border-t border-border overflow-hidden">
      <div className="container-portfolio space-y-16">
        <SectionHeader
          badge="Featured Work"
          title="Projects"
          subtitle="Production-oriented systems spanning RAG pipelines, multimodal semantic search, and voice-first assistive AI."
          delay={0}
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {publishedProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={cardVariants}
              transition={{ delay: idx * 0.08 }}
              className="flex"
            >
              <motion.div
                whileHover={cardHover.hover}
                whileTap={cardHover.tap}
                className="card-glow-border border-border bg-card/90 flex flex-col justify-between group w-full rounded-3xl overflow-hidden"
              >
                <Card className="border-none bg-transparent p-0 flex flex-col justify-between h-full m-0 shadow-none">
                  <CardHeader className="space-y-4 pb-0">
                    <div className="flex items-center justify-between gap-3">
                      <Badge variant={project.featured ? "default" : "secondary"} className="text-[10px] px-2.5 py-0.5">
                        {project.featured ? "Featured" : "Project"}
                      </Badge>

                      {(project.githubStars ?? 0) > 0 && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                          <span className="flex items-center gap-1 text-amber-500 font-medium">
                            <Star className="w-3 h-3 fill-amber-500" /> {project.githubStars}
                          </span>
                          {(project.githubForks ?? 0) > 0 && (
                            <span className="flex items-center gap-1">
                              <GitFork className="w-2.5 h-2.5" /> {project.githubForks}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <motion.h3
                      whileHover={{ x: 4 }}
                      className="text-lg font-bold group-hover:text-brand transition-colors"
                    >
                      {project.title}
                    </motion.h3>

                    <CardDescription className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {project.shortDescription}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-0">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ scale: 1.05, y: -1 }}
                          className="px-2.5 py-1 text-[10px] border border-border/80 rounded-md hover:border-brand/50 hover:bg-brand hover:text-brand-foreground text-muted-foreground font-medium transition-all duration-300 shrink-0"
                        >
                          {tech}
                        </motion.span>
                      ))}
                      {project.technologies.length > 5 && (
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0.5 text-muted-foreground">
                          +{project.technologies.length - 5}
                        </Badge>
                      )}
                    </div>

                    {project.metrics && (
                      <div className="text-[11px] text-brand/90 font-medium bg-brand/5 p-2.5 rounded-lg border border-brand/10">
                        ⚡ {project.metrics}
                      </div>
                    )}
                  </CardContent>

                  <CardFooter className="pt-3 border-t border-border/50 flex items-center justify-between">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs font-medium text-brand hover:text-brand hover:bg-brand/5 px-3.5 group/btn"
                      onClick={() => handleOpenModal(project)}
                    >
                      View Details <ArrowUpRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors p-1.5 hover:scale-110 transition-transform duration-300"
                        title="View GitHub Repository"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </a>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
