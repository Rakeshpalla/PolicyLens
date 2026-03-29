import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CTASectionProps = {
  id?: string;
  headline: string;
  subtext?: string;
  urgency?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function CTASection({ id, headline, subtext, urgency, children, className }: CTASectionProps) {
  return (
    <section
      id={id}
      className={cn("bg-gradient-to-b from-primary/5 via-background to-background py-20 sm:py-24", className)}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {headline}
          </h2>
          {subtext ? (
            <p className="mt-4 text-pretty text-lg text-muted-foreground">{subtext}</p>
          ) : null}
          {urgency ? <div className="mt-3">{urgency}</div> : null}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
