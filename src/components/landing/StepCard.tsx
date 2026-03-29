import type { ReactNode } from "react";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StepCardProps = {
  step: number;
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
};

export function StepCard({ step, title, description, icon, className }: StepCardProps) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-xl border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md",
        className,
      )}
    >
      <div className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary">
        {step}
      </div>
      <CardHeader className="gap-3 pr-14">
        <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
          {icon}
        </div>
        <CardTitle className="text-base font-semibold tracking-tight sm:text-lg">{title}</CardTitle>
        <CardDescription className="pb-6 text-sm leading-relaxed sm:text-base">{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}
