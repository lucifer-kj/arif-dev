"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  Send,
  CheckCircle2,
  Loader2,
  Shield,
  AlertCircle,
} from "lucide-react";
import { personalData } from "@/lib/personal-data";

const SERVICE_OPTIONS = [
  "Brand & Systems Study (Complimentary 20-min analysis)",
  "Business process automation",
  "Website or web application",
  "E-commerce storefront",
  "API integration & webhooks",
  "AI business solution",
  "Technical SEO audit",
  "Not sure yet — need guidance",
];

const BUDGET_OPTIONS = [
  "Under ₹10,000 (~$120)",
  "₹10,000–₹25,000 (~$120–$300)",
  "₹25,000–₹50,000 (~$300–$600)",
  "₹50,000–₹1,00,000 (~$600–$1,200)",
  "Above ₹1,00,000 ($1,200+)",
  "Need guidance",
];

const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 2–4 weeks",
  "Within 1–2 months",
  "Flexible",
];

export function ContactSection(): ReactNode {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    whatsapp: "",
    service: SERVICE_OPTIONS[0],
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[1],
    description: "",
    hp: "", // Honeypot
  });

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Please enter your name (min 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      errors.description =
        "Please describe your project or requirement (min 10 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!validateClient()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMessage(
          data?.error ||
            "Unable to send enquiry right now. Please message directly via WhatsApp."
        );
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setSubmitted(true);
    } catch {
      setErrorMessage(
        `Network connection issue. Please message directly on WhatsApp (${personalData.phone}) or email.`
      );
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative w-full py-20 sm:py-28 border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 Cols: Narrative CTA */}
          <div className="lg:col-span-5">
            {/* Kicker */}
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
              Project Discovery
            </p>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-6 text-balance">
              Let&apos;s build something that makes your business work better.
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
              Tell me what you are trying to improve, what tools you currently
              use, or what you want to build. You don&apos;t need a complete technical
              specification. A clear explanation of the problem is enough to
              start.
            </p>

            <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 text-xs text-foreground/90 leading-relaxed mb-4">
              <span className="font-bold text-accent block mb-1">
                Complimentary Brand & Systems Study:
              </span>
              We review your brand, current software stack, and manual bottlenecks—then advise whether an automation, an internal tool, or a custom web app will give you the highest ROI.
            </div>

            <div className="p-4 rounded-xl bg-surface-muted/60 border border-border text-xs text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Zero high-pressure sales.</strong> Just a practical conversation
              about what you need, trade-offs, feasibility, and how it can be built
              pragmatically.
            </div>
          </div>

          {/* Right 7 Cols: The Project Intake Form */}
          <div className="lg:col-span-7 p-7 sm:p-9 rounded-2xl border border-border bg-surface shadow-xs">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-12 text-center flex flex-col items-center"
              >
                <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Enquiry Received
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed mb-6">
                  Thank you for sharing your project details. I will review your requirements and respond within 24 hours with initial thoughts and next steps.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      businessName: "",
                      email: "",
                      whatsapp: "",
                      service: SERVICE_OPTIONS[0],
                      budget: BUDGET_OPTIONS[1],
                      timeline: TIMELINE_OPTIONS[1],
                      description: "",
                      hp: "",
                    });
                  }}
                  className="focus-ring px-4 py-2 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-surface-muted transition-colors cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-border pb-4 mb-2">
                  <h3 className="text-lg font-bold text-foreground">
                    Tell me about your project
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Fill out what you know. We can figure out the rest together.
                  </p>
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-400 flex items-start gap-2.5"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Honeypot field (hidden from screen & readers) */}
                <div style={{ display: "none" }} aria-hidden="true">
                  <label htmlFor="form-website-field">Website</label>
                  <input
                    id="form-website-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.hp}
                    onChange={(e) =>
                      setFormData({ ...formData, hp: e.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-foreground mb-1.5"
                    >
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-required="true"
                      aria-invalid={!!fieldErrors.name}
                      aria-describedby={fieldErrors.name ? "name-error" : undefined}
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (fieldErrors.name) {
                          setFieldErrors({ ...fieldErrors, name: "" });
                        }
                      }}
                      placeholder="Jane Doe"
                      className={`w-full px-3.5 py-2.5 rounded-lg border bg-background text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all ${
                        fieldErrors.name ? "border-red-500" : "border-border"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-medium text-foreground mb-1.5"
                    >
                      Business or Project Name
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          businessName: e.target.value,
                        })
                      }
                      placeholder="Acme Brands"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-foreground mb-1.5"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      aria-required="true"
                      aria-invalid={!!fieldErrors.email}
                      aria-describedby={fieldErrors.email ? "email-error" : undefined}
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) {
                          setFieldErrors({ ...fieldErrors, email: "" });
                        }
                      }}
                      placeholder="jane@company.com"
                      className={`w-full px-3.5 py-2.5 rounded-lg border bg-background text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all ${
                        fieldErrors.email ? "border-red-500" : "border-border"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="email-error" className="text-[11px] text-red-600 dark:text-red-400 mt-1">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-whatsapp"
                      className="block text-xs font-medium text-foreground mb-1.5"
                    >
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={formData.whatsapp}
                      onChange={(e) =>
                        setFormData({ ...formData, whatsapp: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-medium text-foreground mb-1.5"
                  >
                    What primary area can I help you with?
                  </label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-xs font-medium text-foreground mb-1.5"
                  >
                    Brief description of the problem or requirement{" "}
                    <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    rows={3}
                    required
                    aria-required="true"
                    aria-invalid={!!fieldErrors.description}
                    aria-describedby={
                      fieldErrors.description ? "desc-error" : undefined
                    }
                    value={formData.description}
                    onChange={(e) => {
                      setFormData({ ...formData, description: e.target.value });
                      if (fieldErrors.description) {
                        setFieldErrors({ ...fieldErrors, description: "" });
                      }
                    }}
                    placeholder="e.g. We have orders coming in through WooCommerce and customer messages on WhatsApp, but our team manually re-types invoice data into spreadsheets..."
                    className={`w-full px-3.5 py-2.5 rounded-lg border bg-background text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent resize-none transition-all ${
                      fieldErrors.description ? "border-red-500" : "border-border"
                    }`}
                  />
                  {fieldErrors.description && (
                    <p id="desc-error" className="text-[11px] text-red-600 dark:text-red-400 mt-1">
                      {fieldErrors.description}
                    </p>
                  )}
                </div>

                {/* Budget & Timeline Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-medium text-foreground mb-1.5"
                    >
                      Approximate Budget
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block text-xs font-medium text-foreground mb-1.5"
                    >
                      Desired Timeline
                    </label>
                    <select
                      id="contact-timeline"
                      value={formData.timeline}
                      onChange={(e) =>
                        setFormData({ ...formData, timeline: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                    >
                      {TIMELINE_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Action with Loading State */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-lg bg-accent text-white font-sans text-sm font-semibold hover:bg-accent-hover transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending enquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Enquiry</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground/80 text-center">
                  <Shield className="h-3 w-3 text-accent" />
                  <span>Protected by standard NDAs. No spam, ever.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
