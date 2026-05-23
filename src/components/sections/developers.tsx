"use client";

import Link from "next/link";
import { Copy, Check, Terminal, Webhook, Code2, Zap } from "lucide-react";
import { useState } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const codeSnippet = `curl https://api.avi.hr/v1/employees \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Priya Sharma",
    "department": "Engineering",
    "salary": { "amount": 1200000, "currency": "INR" }
  }'`;

const devFeatures = [
  { icon: Code2, title: "REST APIs", desc: "Predictable, versioned endpoints" },
  { icon: Terminal, title: "SDKs", desc: "Node, Python, Java, Go" },
  { icon: Webhook, title: "Webhooks", desc: "Real-time event streaming" },
  { icon: Zap, title: "< 100ms", desc: "P99 API latency globally" },
];

export function DevelopersSection() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="developers" className="border-y border-border bg-muted/20 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <Badge variant="secondary" className="mb-4">Developer Platform</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Build on AVI.{" "}
              <span className="gradient-text">Ship in days.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Developer-first APIs inspired by Stripe and Razorpay. Integrate payroll,
              KYC, and workforce data into your stack with elegant SDKs and docs.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {devFeatures.map((f) => (
                <div key={f.title} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <f.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{f.title}</p>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="gradient" className="mt-8" asChild>
              <Link href="/demo">Explore API Docs</Link>
            </Button>
          </FadeIn>

          <FadeIn delay={0.2} direction="left">
            <div className="overflow-hidden rounded-2xl border border-border shadow-2xl">
              <div className="flex items-center justify-between border-b border-border bg-[#0c0f1a] px-4 py-3">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <button
                  onClick={copyCode}
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="overflow-x-auto bg-[#0c0f1a] p-6 text-sm leading-relaxed">
                <code className="text-emerald-400/90">
                  {codeSnippet.split("\n").map((line, i) => (
                    <span key={i} className="block">
                      <span className="mr-4 inline-block w-6 select-none text-white/20">
                        {i + 1}
                      </span>
                      <span className="text-white/80">{line}</span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
