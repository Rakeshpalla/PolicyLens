import { Check, AlertTriangle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type OutputPreviewCardProps = {
  className?: string;
  variant?: "marketing" | "compact";
};

const covered = ["Emergency care", "Hospital stays"];
const notCovered = ["Certain pre-existing conditions"];
const risks = ["Limits and waiting periods"];

function ListBlock({
  label,
  icon: Icon,
  items,
  iconClass,
}: {
  label: string;
  icon: typeof Check;
  items: string[];
  iconClass: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon className={cn("size-4 shrink-0", iconClass)} aria-hidden />
        {label}
      </div>
      <ul className="space-y-1.5 pl-6 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="list-disc">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OutputPreviewCard({ className, variant = "marketing" }: OutputPreviewCardProps) {
  return (
    <Card
      className={cn(
        "rounded-xl border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md",
        className,
      )}
    >
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold tracking-tight">
          {variant === "marketing" ? "Example Policy Analysis" : "Quick readout"}
        </CardTitle>
        {variant === "marketing" ? (
          <p className="text-sm text-muted-foreground">
            Illustrative summary — wording depends on your actual policy.
          </p>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-5">
        <ListBlock label="Covered" icon={Check} items={covered} iconClass="text-emerald-600" />
        <Separator />
        <ListBlock label="Not covered" icon={X} items={notCovered} iconClass="text-destructive" />
        <Separator />
        <ListBlock label="Risks" icon={AlertTriangle} items={risks} iconClass="text-amber-600" />
        {variant === "marketing" ? (
          <Button asChild size="lg" className="mt-2 h-11 px-6 text-base">
            <a href="#upload">Analyze your policy</a>
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
