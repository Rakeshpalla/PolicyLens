import { Check, AlertTriangle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-primary/[0.04] to-background pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="mb-4 inline-flex items-center rounded-full border border-border/80 bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
              Free analysis (limited)
            </p>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[2.75rem] xl:text-5xl">
              Your insurance might not cover what you think it does.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Upload your policy and instantly see what&apos;s covered, what&apos;s excluded, and where
              you&apos;re at risk — in plain English.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild size="lg" className="h-11 px-6 text-base shadow-sm">
                <a href="#upload">Analyze my policy free</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 border-border/80 bg-card/80 px-6 text-base backdrop-blur-sm">
                <a href="#sample">View sample analysis</a>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              No payment details required. Your file is analyzed in-browser for this demo flow.
            </p>
          </div>

          <div className="relative lg:justify-self-end">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-primary/15 via-transparent to-emerald-500/10 blur-2xl" />
            <Card className="rounded-2xl border-border/80 shadow-lg shadow-primary/5 transition-shadow duration-300 hover:shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-muted-foreground">
                  Sample readout
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-200">
                    <Check className="size-4" aria-hidden />
                    Covered
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-emerald-600" aria-hidden>
                        •
                      </span>
                      Hospitalization
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl border border-destructive/25 bg-destructive/[0.04] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-destructive">
                    <X className="size-4" aria-hidden />
                    Not covered
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-destructive/80" aria-hidden>
                        •
                      </span>
                      Pre-existing conditions
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.07] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
                    <AlertTriangle className="size-4" aria-hidden />
                    Risk
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-amber-600" aria-hidden>
                        •
                      </span>
                      Waiting period applies
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
