"use client";

import { Upload } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { OutputPreviewCard } from "@/components/landing/OutputPreviewCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const STAGE_LABELS = [
  "Reading document structure",
  "Extracting key clauses",
  "Preparing your summary",
] as const;

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function PolicyAnalyzerDemo() {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const unlockedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);

  const resetFlow = useCallback(() => {
    unlockedRef.current = false;
    setProgress(0);
    setStageIndex(0);
    setIsRunning(false);
    setDialogOpen(false);
    setEmail("");
    setEmailError(null);
    setUnlocked(false);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const start = Date.now();
    const duration = 2600;
    let frame = 0;

    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      const idx = Math.min(STAGE_LABELS.length - 1, Math.floor((pct / 100) * STAGE_LABELS.length));
      setStageIndex(idx);

      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setIsRunning(false);
        setDialogOpen(true);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isRunning]);

  const onFileChange = () => {
    const input = fileRef.current;
    if (!input?.files?.length) return;
    unlockedRef.current = false;
    setUnlocked(false);
    setProgress(0);
    setStageIndex(0);
    setIsRunning(true);
    input.value = "";
  };

  const openPicker = () => {
    fileRef.current?.click();
  };

  const onEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError(null);
    unlockedRef.current = true;
    setUnlocked(true);
    setDialogOpen(false);
  };

  const onDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open && !unlockedRef.current) {
      setProgress(0);
      setStageIndex(0);
    }
  };

  return (
    <section id="upload" className="scroll-mt-28 border-b border-border/60 bg-muted/20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-3 border border-border/60 font-medium">
            Free analysis (limited)
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Upload your policy to start
          </h2>
          <p className="mt-3 text-muted-foreground">
            PDF upload with a short preview flow. No account required for this demo.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-border/80 bg-card p-6 shadow-sm sm:p-8">
          <input
            ref={fileRef}
            type="file"
            accept="application/pdf,.pdf"
            className="sr-only"
            onChange={onFileChange}
            aria-hidden
          />

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              type="button"
              size="lg"
              className="h-11 w-full gap-2 text-base sm:w-auto sm:px-8"
              disabled={isRunning}
              onClick={openPicker}
            >
              <Upload className="size-4" aria-hidden />
              {isRunning ? "Working…" : "Upload policy PDF"}
            </Button>
            {unlocked ? (
              <Button type="button" variant="outline" size="lg" className="h-11" onClick={resetFlow}>
                Reset demo
              </Button>
            ) : null}
          </div>

          {(isRunning || progress > 0) && !unlocked ? (
            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{STAGE_LABELS[stageIndex]}</span>
                <span className="tabular-nums text-muted-foreground">{progress}%</span>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-label="Analysis progress"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-500 transition-[width] duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                This is a demonstration progress animation — not a live analysis.
              </p>
            </div>
          ) : null}

          {unlocked ? (
            <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-center text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Your preview is ready — here is an example of the structured summary.
              </p>
              <OutputPreviewCard variant="compact" />
            </div>
          ) : null}
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={onDialogOpenChange}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={onEmailSubmit}>
            <DialogHeader>
              <DialogTitle>Email to unlock your preview</DialogTitle>
              <DialogDescription>
                Enter your email so we can send your full report when it&apos;s ready. We do not store
                documents without consent.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 py-2">
              <div className="grid gap-2">
                <Label htmlFor={inputId}>Email</Label>
                <Input
                  id={inputId}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(ev) => {
                    setEmail(ev.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  aria-invalid={!!emailError}
                  aria-describedby={emailError ? `${inputId}-error` : undefined}
                />
                {emailError ? (
                  <p id={`${inputId}-error`} className="text-sm text-destructive">
                    {emailError}
                  </p>
                ) : null}
              </div>
              <p className="text-xs text-muted-foreground">
                By continuing, you agree to receive product updates about Insurance Decoder. You can
                unsubscribe anytime.
              </p>
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Show preview</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
