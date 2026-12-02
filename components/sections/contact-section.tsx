"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  Shield,
  Sparkles,
  AlertCircle,
  Workflow,
  Globe,
  Compass,
} from "lucide-react";
import { personalData } from "@/lib/personal-data";

type FormMode = "study" | "signup";

const GOAL_OPTIONS = [
  {
    id: "automate",
    label: "Automate Operations",
    hint: "n8n, CRM, WhatsApp & order sync",
    icon: Workflow,
  },
  {
    id: "build",
    label: "Build Custom Tool / Site",
    hint: "Web app, storefront or internal portal",
    icon: Globe,
  },
  {
    id: "study",
    label: "Not Sure — Study My Brand",
    hint: "20-min audit to pick the highest ROI path",
    icon: Compass,
  },
] as const;

const BOTTLENECK_CHIPS = [
  "Manual data entry",
  "Disconnected tools",
  "Slow or outdated site",
  "Missed lead follow-ups",
  "Order & inventory delays",
] as const;

export function ContactSection(): ReactNode {
  const [mode, setMode] = useState<FormMode>("study");
  const [step, setStep] = useState<1 | 2>(1);
  const [submittedMode, setSubmittedMode] = useState<FormMode | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Brand Study State
  const [selectedGoal, setSelectedGoal] = useState<string>(GOAL_OPTIONS[2].label);
  const [selectedBottlenecks, setSelectedBottlenecks] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [honeypot, setHoneypot] = useState("");

  // Quick Sign-Up State
  const [signupEmail, setSignupEmail] = useState("");
  const [signupName, setSignupName] = useState("");

  const toggleBottleneck = (item: string) => {
    setSelectedBottlenecks((prev) =>
      prev.includes(item) ? prev.filter((b) => b !== item) : [...prev, item]
    );
  };

  const switchMode = (nextMode: FormMode) => {
    setMode(nextMode);
    setErrorMessage(null);
    setFieldErrors({});
  };

  const resetAll = (nextMode: FormMode = mode) => {
    setSubmittedMode(null);
    setMode(nextMode);
    setStep(1);
    setErrorMessage(null);
    setFieldErrors({});
    setSelectedBottlenecks([]);
    setNote("");
    setName("");
    setEmail("");
    setWhatsapp("");
    setSignupEmail("");
    setSignupName("");
  };

  const validateStudyContact = (): boolean => {
    const errors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      errors.name = "Please enter your name (min 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateSignup = (): boolean => {
    const errors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!signupEmail.trim() || !emailRegex.test(signupEmail.trim())) {
      errors.signupEmail = "Please enter a valid email address.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleStudySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!validateStudyContact()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "study",
          name,
          email,
          whatsapp,
          goal: selectedGoal,
          bottlenecks: selectedBottlenecks,
          service: selectedGoal,
          description: note.trim() || selectedBottlenecks.join(", ") || selectedGoal,
          hp: honeypot,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorMessage(
          data?.error ||
            "Unable to send right now. Please message directly via WhatsApp."
        );
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setSubmittedMode("study");
    } catch {
      setErrorMessage(
        `Network issue. Please message directly on WhatsApp (${personalData.phone}).`
      );
      setIsSubmitting(false);
    }
  };

  const handleSignupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!validateSignup()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "signup",
          name: signupName,
          email: signupEmail,
          hp: honeypot,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        if (data?.fieldErrors?.email) {
          setFieldErrors({ signupEmail: data.fieldErrors.email });
        }
        setErrorMessage(
          data?.error || "Unable to sign up right now. Please try again."
        );
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setSubmittedMode("signup");
    } catch {
      setErrorMessage("Network issue. Please try again in a moment.");
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative w-full py-20 sm:py-28 border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Cols: Narrative CTA */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
              Brand &amp; Systems Study
            </p>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-6 text-balance">
              Let&apos;s build something that makes your business work better.
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
              Pick what&apos;s slowing you down and leave your details. No long
              briefs or technical specs required.
            </p>

            <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 text-xs text-foreground/90 leading-relaxed mb-4">
              <span className="font-bold text-accent block mb-1">
                Complimentary Brand &amp; Systems Study:
              </span>
              We review your brand, current tools, and manual bottlenecks — then
              recommend whether automation, an internal tool, or a custom web
              app gives you the highest ROI.
            </div>

            <div className="p-5 rounded-2xl bg-surface border border-border shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-accent/10 text-accent">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Not hiring right now?
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Even if we don&apos;t work together, sign up for our personal{" "}
                <strong className="text-foreground">email workflow drops</strong>{" "}
                and practical business automation tips — zero fluff.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedMode(null);
                  switchMode("signup");
                  setTimeout(() => {
                    document.getElementById("signup-email")?.focus();
                  }, 260);
                }}
                className="focus-ring inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-surface-muted hover:bg-accent hover:text-white text-foreground text-xs font-semibold border border-border hover:border-accent transition-all cursor-pointer"
              >
                <span>Sign Up for Workflow Drops</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right 7 Cols: Unified Morphing Card (Option A + Option C) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-border bg-surface shadow-xs overflow-hidden">
            {submittedMode ? (
              <motion.div
                key="submitted-state"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                role="status"
                aria-live="polite"
                className="py-10 text-center flex flex-col items-center"
              >
                <div className="p-3.5 rounded-full bg-emerald-500/10 text-emerald-500 mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {submittedMode === "signup"
                    ? "You're on the list"
                    : "Study request received"}
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mb-6 leading-relaxed">
                  {submittedMode === "signup" ? (
                    <>
                      We&apos;ll send workflow breakdowns and open study slots to{" "}
                      <strong className="text-foreground">{signupEmail}</strong>.
                    </>
                  ) : (
                    <>
                      Thanks <strong className="text-foreground">{name}</strong>. I&apos;ll
                      review your bottleneck and reply to{" "}
                      <strong className="text-foreground">{email}</strong> within 24
                      hours with next steps.
                    </>
                  )}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  {submittedMode === "signup" && (
                    <button
                      type="button"
                      onClick={() => resetAll("study")}
                      className="focus-ring min-h-[44px] px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
                    >
                      Book the 20-min Brand Study too
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => resetAll(submittedMode)}
                    className="focus-ring min-h-[44px] px-4 py-2 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-surface-muted transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                {/* Segmented Pill Mode Toggle (Option A) */}
                <div
                  role="tablist"
                  aria-label="Choose form mode"
                  className="grid grid-cols-2 p-1 rounded-xl bg-surface-muted/80 border border-border mb-6"
                >
                  {(
                    [
                      { id: "study", label: "Book Brand Study", icon: Sparkles },
                      { id: "signup", label: "Quick Sign-Up", icon: Mail },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => switchMode(tab.id)}
                        className={`relative min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer z-10 ${
                          active
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="contact-mode-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-lg bg-surface border border-border shadow-xs -z-10"
                          />
                        )}
                        <Icon className="h-3.5 w-3.5 text-accent shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Global Error Banner */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="mb-5 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <AnimatePresence mode="wait" initial={false}>
                  {mode === "study" ? (
                    <motion.div
                      key={`study-step-${step}`}
                      initial={{ opacity: 0, x: step === 1 ? -16 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: step === 1 ? -16 : 16 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                    >
                      {step === 1 ? (
                        <div className="space-y-5">
                          {/* Step Indicator */}
                          <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                            <span>STEP 01 / 02</span>
                            <span>Takes 20 seconds</span>
                          </div>

                          {/* Goal Pills */}
                          <div>
                            <p className="text-xs font-semibold text-foreground mb-2.5">
                              1. What should we focus on?
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              {GOAL_OPTIONS.map((goal) => {
                                const Icon = goal.icon;
                                const isSelected = selectedGoal === goal.label;
                                return (
                                  <button
                                    key={goal.id}
                                    type="button"
                                    onClick={() => setSelectedGoal(goal.label)}
                                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer min-h-[44px] ${
                                      isSelected
                                        ? "border-accent bg-accent/8 shadow-xs"
                                        : "border-border bg-background hover:border-accent/40"
                                    }`}
                                  >
                                    <Icon
                                      className={`h-4 w-4 mb-1.5 ${
                                        isSelected ? "text-accent" : "text-muted-foreground"
                                      }`}
                                    />
                                    <span className="block text-xs font-semibold text-foreground leading-snug">
                                      {goal.label}
                                    </span>
                                    <span className="block text-[11px] text-muted-foreground mt-0.5 leading-snug">
                                      {goal.hint}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* What's slowing you down? */}
                          <div>
                            <p className="text-xs font-semibold text-foreground mb-2">
                              2. What&apos;s slowing you down right now?{" "}
                              <span className="text-muted-foreground font-normal">
                                (pick any or type below)
                              </span>
                            </p>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {BOTTLENECK_CHIPS.map((chip) => {
                                const active = selectedBottlenecks.includes(chip);
                                return (
                                  <button
                                    key={chip}
                                    type="button"
                                    onClick={() => toggleBottleneck(chip)}
                                    className={`min-h-[38px] px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                                      active
                                        ? "bg-accent text-white border-accent"
                                        : "bg-background text-foreground/85 border-border hover:border-accent/50"
                                    }`}
                                  >
                                    {chip}
                                  </button>
                                );
                              })}
                            </div>

                            <input
                              type="text"
                              value={note}
                              onChange={(e) => setNote(e.target.value)}
                              placeholder="Optional: e.g., Orders from Shopify aren't syncing to WhatsApp..."
                              aria-label="What's slowing you down?"
                              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setErrorMessage(null);
                              setStep(2);
                            }}
                            className="focus-ring w-full min-h-[46px] py-3 px-5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                          >
                            <span>Continue to Contact Details</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleStudySubmit} noValidate className="space-y-4">
                          {/* Step Indicator & Summary */}
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-border/70">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer min-h-[36px]"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" />
                              <span>Back</span>
                            </button>
                            <span className="text-[11px] font-mono text-accent truncate">
                              {selectedGoal}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="study-name"
                                className="block text-xs font-medium text-foreground mb-1.5"
                              >
                                Your Name <span className="text-accent">*</span>
                              </label>
                              <input
                                id="study-name"
                                type="text"
                                required
                                autoComplete="name"
                                value={name}
                                onChange={(e) => {
                                  setName(e.target.value);
                                  if (fieldErrors.name) {
                                    setFieldErrors({ ...fieldErrors, name: "" });
                                  }
                                }}
                                placeholder="Arif / Rahul"
                                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border bg-background text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all ${
                                  fieldErrors.name ? "border-red-500" : "border-border"
                                }`}
                              />
                              {fieldErrors.name && (
                                <p className="mt-1 text-[11px] text-red-500">
                                  {fieldErrors.name}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="study-email"
                                className="block text-xs font-medium text-foreground mb-1.5"
                              >
                                Email Address <span className="text-accent">*</span>
                              </label>
                              <input
                                id="study-email"
                                type="email"
                                required
                                autoComplete="email"
                                value={email}
                                onChange={(e) => {
                                  setEmail(e.target.value);
                                  if (fieldErrors.email) {
                                    setFieldErrors({ ...fieldErrors, email: "" });
                                  }
                                }}
                                placeholder="you@company.com"
                                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border bg-background text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all ${
                                  fieldErrors.email ? "border-red-500" : "border-border"
                                }`}
                              />
                              {fieldErrors.email && (
                                <p className="mt-1 text-[11px] text-red-500">
                                  {fieldErrors.email}
                                </p>
                              )}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="study-whatsapp"
                              className="block text-xs font-medium text-foreground mb-1.5"
                            >
                              WhatsApp / Phone{" "}
                              <span className="text-muted-foreground font-normal">
                                (optional, for faster scheduling)
                              </span>
                            </label>
                            <input
                              id="study-whatsapp"
                              type="tel"
                              autoComplete="tel"
                              value={whatsapp}
                              onChange={(e) => setWhatsapp(e.target.value)}
                              placeholder="+91 98XXX XXXXX"
                              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="focus-ring w-full min-h-[46px] py-3.5 px-6 rounded-lg bg-accent text-white font-sans text-sm font-semibold hover:bg-accent-hover transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Sending request...</span>
                              </>
                            ) : (
                              <>
                                <span>Book Brand &amp; Systems Study</span>
                                <Send className="h-4 w-4" />
                              </>
                            )}
                          </button>

                          <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground/80 text-center">
                            <Shield className="h-3 w-3 text-accent" />
                            <span>Standard NDA available. No spam, ever.</span>
                          </div>
                        </form>
                      )}
                    </motion.div>
                  ) : (
                    <motion.form
                      key="signup-mode"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      onSubmit={handleSignupSubmit}
                      noValidate
                      className="space-y-4"
                    >
                      <div className="p-3.5 rounded-xl bg-surface-muted/60 border border-border text-xs text-muted-foreground leading-relaxed">
                        <strong className="text-foreground block mb-0.5">
                          Not ready for a call yet?
                        </strong>
                        Sign up to get real n8n workflow breakdowns, video demos,
                        and open Brand Study slots as they drop.
                      </div>

                      <div>
                        <label
                          htmlFor="signup-email"
                          className="block text-xs font-medium text-foreground mb-1.5"
                        >
                          Email Address <span className="text-accent">*</span>
                        </label>
                        <input
                          id="signup-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={signupEmail}
                          onChange={(e) => {
                            setSignupEmail(e.target.value);
                            if (fieldErrors.signupEmail) {
                              setFieldErrors({ ...fieldErrors, signupEmail: "" });
                            }
                          }}
                          placeholder="you@company.com"
                          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border bg-background text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all ${
                            fieldErrors.signupEmail ? "border-red-500" : "border-border"
                          }`}
                        />
                        {fieldErrors.signupEmail && (
                          <p className="mt-1 text-[11px] text-red-500">
                            {fieldErrors.signupEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="signup-name"
                          className="block text-xs font-medium text-foreground mb-1.5"
                        >
                          First Name{" "}
                          <span className="text-muted-foreground font-normal">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="signup-name"
                          type="text"
                          autoComplete="given-name"
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          placeholder="Your name"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-border bg-background text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="focus-ring w-full min-h-[46px] py-3.5 px-6 rounded-lg bg-accent text-white font-sans text-sm font-semibold hover:bg-accent-hover transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Signing up...</span>
                          </>
                        ) : (
                          <>
                            <span>Sign Up for Workflow Drops</span>
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>

                      <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground/80 text-center">
                        <Shield className="h-3 w-3 text-accent" />
                        <span>Unsubscribe anytime. Zero spam.</span>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
