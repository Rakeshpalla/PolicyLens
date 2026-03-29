import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
  className?: string;
};

export function TestimonialCard({ quote, name, role, className }: TestimonialCardProps) {
  return (
    <Card
      className={cn(
        "flex h-full flex-col rounded-xl border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md",
        className,
      )}
    >
      <CardHeader className="flex-1 pb-2">
        <p className="text-[0.95rem] leading-relaxed text-foreground/90">&ldquo;{quote}&rdquo;</p>
      </CardHeader>
      <CardFooter className="mt-auto flex flex-col items-start gap-0.5 border-t border-border/60 pt-4">
        <span className="font-medium text-foreground">{name}</span>
        <span className="text-sm text-muted-foreground">{role}</span>
      </CardFooter>
    </Card>
  );
}
