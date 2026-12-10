"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Certification } from "@prisma/client";
import { Award, ExternalLink, Calendar, ShieldCheck, Eye } from "lucide-react";
import { CertificateModal } from "@/components/public/CertificateModal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface CertificationsProps {
  certifications: Certification[];
}

export function Certifications({ certifications }: CertificationsProps) {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = (cert: Certification) => {
    setSelectedCert(cert);
    setModalOpen(true);
  };

  return (
    <section
      id="certifications"
      className="section-padding bg-background relative border-t border-border overflow-hidden"
    >
      <div className="container-portfolio space-y-16">
        <SectionHeader
          badge="Credentials"
          title="Certifications"
          subtitle="Recognized technical certifications and verified academic excellence."
          delay={0}
        />

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.08 + idx * 0.06, type: "spring", stiffness: 400, damping: 26 }}
              className="flex"
            >
              <motion.div
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="card-glow-border border-border bg-card/90 h-full p-6 flex flex-col justify-between space-y-5 w-full overflow-hidden min-w-0 group rounded-2xl"
              >
                <div className="space-y-5 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.15 }}
                      className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0 shadow-sm transition-transform duration-500"
                    >
                      <Award className="w-6 h-6" />
                    </motion.div>

                    <div className="flex items-center gap-2 flex-wrap justify-end">
                      {(cert.imageUrl || cert.credentialUrl) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenModal(cert)}
                          className="h-8 text-xs px-3 rounded-full border-brand/30 bg-brand/10 hover:bg-brand/20 hover:scale-105 text-brand hover:text-brand-foreground gap-1.5 font-medium transition-all shadow-xs cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Certificate
                        </Button>
                      )}

                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-muted-foreground hover:text-brand transition-colors flex items-center gap-1 font-medium px-1.5 py-0.5 hover:underline hover:translate-x-1 transition-transform"
                          title="Verify credential online"
                        >
                          Verify <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1 min-w-0">
                    <motion.h3
                      whileHover={{ x: 4 }}
                      className="font-bold text-lg text-foreground break-words leading-snug"
                    >
                      {cert.title}
                    </motion.h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                      <span className="font-medium text-foreground/80">{cert.issuer}</span>
                      {cert.issueDate && (
                        <span className="flex items-center gap-1 font-mono">
                          • <Calendar className="w-3 h-3" />
                          {new Date(cert.issueDate).getFullYear()}
                        </span>
                      )}
                    </div>
                  </div>

                  {cert.description && (
                    <p className="text-xs text-muted-foreground leading-relaxed break-words line-clamp-4 hover:line-clamp-none transition-all">
                      {cert.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-border/50 flex items-center justify-between gap-2 text-[11px] font-mono text-muted-foreground mt-auto">
                  {cert.credentialId ? (
                    <div className="flex items-center gap-1.5 truncate group-hover:text-emerald-500 transition-colors">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="truncate">ID: {cert.credentialId}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-muted-foreground/70">
                      <Award className="w-3.5 h-3.5 text-amber-500/70 shrink-0" />
                      Verified Credential
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <CertificateModal
        certification={selectedCert}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
