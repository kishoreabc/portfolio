"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactSchema, ContactFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SiteConfig } from "@prisma/client";

const MotionButton = motion.create(Button);

interface ContactProps {
  config: SiteConfig | null;
}

export function Contact({ config }: ContactProps) {
  const [loading, setLoading] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to send message");
      }

      setSentSuccess(true);
      toast.success("Thanks for reaching out! Your message has been sent successfully.");
      reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-card/30 relative border-t border-border overflow-hidden">
      <div className="container-portfolio space-y-16">
        <SectionHeader
          badge="Get In Touch"
          title="Let&apos;s Connect"
          subtitle="Open to AI/ML & Generative AI opportunities, collaborations, and discussions."
          delay={0}
        />

        <div className="grid gap-12 lg:grid-cols-12 max-w-5xl mx-auto items-start">
          {/* Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              whileHover={{ x: 4 }}
              className="card-glow-border rounded-2xl border border-border bg-card/80 p-8 space-y-6 hover:border-brand/50 hover:shadow-brand/10 transition-all duration-500"
            >
              <h3 className="font-bold text-lg text-foreground">Contact Information</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Feel free to send a message regarding AI/ML engineer roles, project collaborations, or technical questions.
              </p>

              <div className="space-y-5 pt-2 text-xs">
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center text-brand shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <a href={`mailto:${config?.contactEmail ?? "Kishorehp134@gmail.com"}`} className="text-muted-foreground hover:text-brand transition-colors">
                      {config?.contactEmail ?? "Kishorehp134@gmail.com"}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center text-brand shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">{config?.location ?? "Salem, Tamil Nadu, India"}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="card-glow-border rounded-2xl border border-border bg-card/80 p-8 sm:p-10 hover:border-brand/50 hover:shadow-brand/10 transition-all duration-500">
              {sentSuccess ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-center py-12 space-y-4"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500"
                    >
                      <CheckCircle2 className="w-8 h-8" />
                    </motion.div>
                    <h3 className="text-xl font-bold">Message Sent Successfully!</h3>
                    <p className="text-xs text-muted-foreground max-w-md mx-auto">
                      Thanks for reaching out! Your message has been sent to Kishore R. You will receive a response shortly.
                    </p>
                    <MotionButton
                      variant="outline"
                      size="sm"
                      className="rounded-full mt-4 cursor-pointer hover:scale-105 transition-transform duration-300"
                      onClick={() => setSentSuccess(false)}
                    >
                      Send Another Message
                    </MotionButton>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <input
                    type="text"
                    tabIndex={-1}
                    aria-hidden="true"
                    autoComplete="off"
                    className="hidden"
                    {...register("website")}
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-name" className="text-xs font-semibold text-foreground">
                        Your Name *
                      </label>
                      <Input
                        id="contact-name"
                        {...register("name")}
                        autoComplete="name"
                        placeholder="Jane Doe"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className="h-10 rounded-xl bg-background/50 border-border/80 px-3.5 text-sm"
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="text-xs text-destructive">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-email" className="text-xs font-semibold text-foreground">
                        Your Email *
                      </label>
                      <Input
                        id="contact-email"
                        type="email"
                        {...register("email")}
                        autoComplete="email"
                        placeholder="jane@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className="h-10 rounded-xl bg-background/50 border-border/80 px-3.5 text-sm"
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="text-xs text-destructive">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-subject" className="text-xs font-semibold text-foreground">
                      Subject *
                    </label>
                    <Input
                      id="contact-subject"
                      {...register("subject")}
                      placeholder="AI Engineering Opportunity / Project Discussion"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                      className="h-10 rounded-xl bg-background/50 border-border/80 px-3.5 text-sm"
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" role="alert" className="text-xs text-destructive">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-message" className="text-xs font-semibold text-foreground">
                      Message *
                    </label>
                    <Textarea
                      id="contact-message"
                      {...register("message")}
                      rows={5}
                      placeholder="Write your message here..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className="min-h-[132px] rounded-xl bg-background/50 border-border/80 px-3.5 py-2.5 text-sm resize-y"
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="text-xs text-destructive">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <MotionButton
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    size="lg"
                    className="w-full rounded-full btn-shimmer cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" /> Send Message
                      </>
                    )}
                  </MotionButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
