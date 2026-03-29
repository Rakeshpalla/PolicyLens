import {
  AlertCircle,
  Ban,
  BookOpen,
  FileQuestion,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Upload,
  User,
  UserRound,
  Users,
} from "lucide-react";

import { CTASection } from "@/components/landing/CTASection";
import { FeatureCard } from "@/components/landing/FeatureCard";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { OutputPreviewCard } from "@/components/landing/OutputPreviewCard";
import { PolicyAnalyzerDemo } from "@/components/landing/PolicyAnalyzerDemo";
import { StepCard } from "@/components/landing/StepCard";
import { TestimonialCard } from "@/components/landing/TestimonialCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />

        <section className="border-b border-border/60 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="mx-auto max-w-3xl text-balance text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Most people discover gaps only after a claim is rejected.
            </h2>
            <ul className="mx-auto mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Complex policy language",
                  body: "Dense definitions and cross-references hide what actually applies.",
                  icon: <BookOpen className="size-5" aria-hidden />,
                },
                {
                  title: "Hidden exclusions",
                  body: "Critical limits live in riders and footnotes — easy to skim past.",
                  icon: <FileQuestion className="size-5" aria-hidden />,
                },
                {
                  title: "Misleading assumptions",
                  body: "What sounds covered in conversation may not match the contract wording.",
                  icon: <AlertCircle className="size-5" aria-hidden />,
                },
                {
                  title: "Late discovery of gaps",
                  body: "You often learn the boundary when you need help most.",
                  icon: <ShieldCheck className="size-5" aria-hidden />,
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-xl border border-border/80 bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-border/60 bg-muted/25 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              We turn complex policies into clear decisions.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
              Three focused lenses — so you know what to trust, what to verify, and what to plan for.
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <FeatureCard
                title="Coverage clarity"
                description="See what the policy actually pays for — rewritten in plain language you can act on."
                icon={<Sparkles className="size-5" aria-hidden />}
              />
              <FeatureCard
                title="Exclusion detection"
                description="Surface the carve-outs and limits that most often surprise people at claim time."
                icon={<Ban className="size-5" aria-hidden />}
              />
              <FeatureCard
                title="Claim reality check"
                description="Connect coverage to real situations — where you are protected and where you are exposed."
                icon={<HeartHandshake className="size-5" aria-hidden />}
              />
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-28 border-b border-border/60 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How it works
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              Three simple steps — from document to structured clarity.
            </p>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              <StepCard
                step={1}
                title="Upload PDF or paste link"
                description="Bring your policy document or paste a secure link to the file you want decoded."
                icon={<Upload className="size-5" aria-hidden />}
              />
              <StepCard
                step={2}
                title="AI analyzes the policy"
                description="Our system parses clauses, definitions, and cross-references in minutes — not hours."
                icon={<Sparkles className="size-5" aria-hidden />}
              />
              <StepCard
                step={3}
                title="Get a structured report"
                description="Receive a scannable summary: covered items, exclusions, and risk flags to discuss with an advisor."
                icon={<BookOpen className="size-5" aria-hidden />}
              />
            </div>
          </div>
        </section>

        <section id="sample" className="scroll-mt-28 border-b border-border/60 bg-muted/20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Sample output
              </h2>
              <p className="mt-4 text-muted-foreground">
                This is the level of clarity you can expect from your own policy breakdown.
              </p>
            </div>
            <div className="mx-auto mt-12 max-w-lg">
              <OutputPreviewCard />
            </div>
          </div>
        </section>

        <PolicyAnalyzerDemo />

        <section className="border-b border-border/60 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built for people who need clarity fast
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Individuals",
                  body: "Decode personal policies before renewal or a major life change.",
                  icon: <User className="size-5" aria-hidden />,
                },
                {
                  title: "Families",
                  body: "Align household coverage so everyone understands the same plan.",
                  icon: <Users className="size-5" aria-hidden />,
                },
                {
                  title: "Employees",
                  body: "Understand group benefits from work without drowning in paperwork.",
                  icon: <UserRound className="size-5" aria-hidden />,
                },
                {
                  title: "Advisors",
                  body: "Give clients an unbiased readout they can compare across options.",
                  icon: <HeartHandshake className="size-5" aria-hidden />,
                },
              ].map((u) => (
                <div
                  key={u.title}
                  className="rounded-xl border border-border/80 bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    {u.icon}
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{u.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trust" className="scroll-mt-28 border-b border-border/60 bg-primary/[0.03] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Trust and transparency
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Your documents are private and secure",
                  body: "Encryption in transit and strict access controls for anything you choose to upload.",
                },
                {
                  title: "No data stored without consent",
                  body: "You decide what we keep. Delete requests are honored — we do not monetize your files.",
                },
                {
                  title: "Built for transparency, not selling policies",
                  body: "We are not an insurer. Insurance Decoder explains coverage — it does not push a specific product.",
                },
              ].map((t) => (
                <div key={t.title} className="rounded-xl border border-border/80 bg-card p-6 shadow-sm">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="size-5" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What people say
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              Honest feedback from early users — nothing flashy, just useful.
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <TestimonialCard
                quote="I assumed a rider covered routine visits. The decoder flagged an exception I would have missed."
                name="Maya Okonkwo"
                role="Consultant"
              />
              <TestimonialCard
                quote="We compared two family plans. The side-by-side exclusions made the decision much less stressful."
                name="Daniel Reeves"
                role="Parent of two"
              />
              <TestimonialCard
                quote="The waiting-period note saved me from scheduling a procedure too early. Clear and direct."
                name="Lin Andersson"
                role="Self-employed"
              />
            </div>
          </div>
        </section>

        <CTASection
          headline="Don&apos;t guess your coverage. Know it."
          subtext="No credit card required"
          urgency={
            <Badge variant="secondary" className="font-medium">
              Free analysis (limited)
            </Badge>
          }
        >
          <Button asChild size="lg" className="h-11 px-8 text-base">
            <a href="#upload">Upload policy free</a>
          </Button>
        </CTASection>
      </main>
      <Footer />
    </>
  );
}
