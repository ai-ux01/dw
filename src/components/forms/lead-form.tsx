"use client";

import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface LeadFormProps {
  type: "demo" | "trial";
  className?: string;
}

const employeeRanges = [
  "1–50",
  "51–200",
  "201–1,000",
  "1,001–5,000",
  "5,000+",
];

export function LeadForm({ type, className }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong. Please email hello@avi.hr directly.");
    }
  }

  if (status === "success") {
    return (
      <div className={cn("rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center", className)}>
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-4 text-xl font-semibold">You&apos;re on the list</h3>
        <p className="mt-2 text-muted-foreground">
          Our team will reach out within 24 hours to {type === "demo" ? "schedule your demo" : "activate your trial"}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" required placeholder="Priya Sharma" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" name="email" type="email" required placeholder="you@company.com" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" required placeholder="Acme Corp" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" required placeholder="+91 98765 43210" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="employees">Team size</Label>
        <select
          id="employees"
          name="employees"
          required
          className="flex h-11 w-full rounded-lg border border-border bg-background px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">Select range</option>
          {employeeRanges.map((r) => (
            <option key={r} value={r}>{r} employees</option>
          ))}
        </select>
      </div>
      {type === "demo" && (
        <div className="space-y-2">
          <Label htmlFor="message">What are you looking to solve? (optional)</Label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Payroll automation, compliance, KYC APIs..."
            className="flex w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      )}
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : type === "demo" ? (
          "Book Demo"
        ) : (
          "Start Free Trial"
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        By submitting, you agree to our privacy policy. We never share your data.
      </p>
    </form>
  );
}
