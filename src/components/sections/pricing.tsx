"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Info, Calculator as CalcIcon, ShieldCheck } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PricingSection() {
  // EPF Calculator State
  const [pfBalance, setPfBalance] = useState<number>(300000);
  const [calcVisible, setCalcVisible] = useState(false);

  // Success fee calculation logic
  const calculateEpfFees = (balance: number) => {
    let successFee = 0;
    if (balance <= 500000) {
      successFee = balance * 0.02;
    } else {
      successFee = 500000 * 0.02 + (balance - 500000) * 0.01;
    }

    // Apply minimum and maximum constraints
    const minFee = 5000;
    const maxFee = 100000;
    let finalFee = Math.max(minFee, Math.min(maxFee, successFee));

    // Milestone details
    const caseInitiationFee = 2000;
    const remainingSuccessFee = Math.max(0, finalFee - caseInitiationFee);
    const requiresMilestone = finalFee > 20000;
    const fullPaymentDiscounted = finalFee * 0.9;
    const advancePayment = finalFee * 0.5;
    const milestonePayment = finalFee * 0.5;

    return {
      finalFee,
      caseInitiationFee,
      remainingSuccessFee,
      requiresMilestone,
      fullPaymentDiscounted,
      advancePayment,
      milestonePayment,
    };
  };

  const epfDetails = calculateEpfFees(pfBalance);

  const softwarePlans = [
    {
      name: "TallyPrime Accounting",
      subtitle: "Powerful SMB ERP Solutions",
      pricing: [
        { label: "Single User License", price: "₹22,500", detail: "One-time cost" },
        { label: "Multi-User Gold License", price: "₹67,500", detail: "One-time cost" },
      ],
      description: "GST-compliant invoicing, multi-godown inventory, multi-currency support & 400+ reports.",
      features: [
        "Create & share GST invoices via WhatsApp",
        "Auto-filled GSTR-1 & GSTR-3B registers",
        "Connected e-Invoice & bulk E-way bills",
        "Track batches, inventory aging & expiry lots",
        "Renew TSS for value-added digital services",
      ],
      cta: "Request Tally Demo",
      popular: false,
    },
    {
      name: "School Management ERP",
      subtitle: "Streamline Administrative Systems",
      pricing: [
        { label: "Basic Version (On-Premise)", price: "₹18,000", detail: "Admission & Fees" },
        { label: "Premium Version (On-Premise)", price: "₹25,000", detail: "Full Suite + Payroll" },
      ],
      description: "Pre-admission registrations, routes management, exams result sheets, and payroll utilities.",
      features: [
        "Class, category, and concession fee rules",
        "Class/timing route processes & timing sheets",
        "Teacher & student birthday alerts",
        "Exam subject assignments & report cards",
        "Additional add-on modules from ₹4,000",
        "Online Cloud Version available on request",
      ],
      cta: "Schedule ERP Demo",
      popular: true,
    },
    {
      name: "EPF Issue Resolution",
      subtitle: "Withdrawals, Transfers & KYC Updates",
      pricing: [
        { label: "Case Initiation Deposit", price: "₹2,000", detail: "Deducted from success fee" },
        { label: "Percentage Success Fee", price: "2% / 1%", detail: "Success-based model" },
      ],
      description: "Hassle-free recovery of stuck withdrawals and old account transfers. 100% guarantee — if unresolved, we refund fully.",
      features: [
        "Resolves pending withdrawals & old accounts",
        "Corrects name mismatches & blocked UANs",
        "100% Refund Guarantee if issue remains stuck",
        "Case initiation fee deducted from success fee",
        "Minimum fee ₹5,000 · Maximum fee ₹1,00,000",
        "Use interactive calculator below to find costs",
      ],
      cta: "Initiate EPF Case",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="mb-4">Transparent Commercials</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Clear pricing.{" "}
            <span className="gradient-text">Results-driven value.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From single-user licenses to success-based compliance resolution, we stand by transparent billing with absolute guarantees.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-8 lg:grid-cols-3">
          {softwarePlans.map((plan) => (
            <StaggerItem key={plan.name}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300",
                  plan.popular
                    ? "border-primary bg-card shadow-xl shadow-primary/10 scale-[1.02]"
                    : "border-border bg-card hover:border-primary/30"
                )}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2" variant="glow">
                    Most Popular ERP
                  </Badge>
                )}
                
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="text-xs font-semibold text-primary mt-1">{plan.subtitle}</p>
                
                <div className="mt-6 space-y-4 border-y border-border py-4">
                  {plan.pricing.map((tier) => (
                    <div key={tier.label} className="flex justify-between items-baseline">
                      <span className="text-xs text-muted-foreground font-medium">{tier.label}:</span>
                      <div className="text-right">
                        <span className="text-xl font-bold">{tier.price}</span>
                        <span className="text-[10px] block text-muted-foreground">{tier.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm leading-tight text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                {plan.name.includes("EPF") ? (
                  <Button
                    variant="outline"
                    className="mt-8 w-full border-primary/50 text-primary hover:bg-primary/5"
                    size="lg"
                    onClick={() => setCalcVisible(!calcVisible)}
                  >
                    <CalcIcon className="mr-2 h-4 w-4" />
                    {calcVisible ? "Hide Calculator" : "Use Fee Calculator"}
                  </Button>
                ) : (
                  <Button
                    variant={plan.popular ? "gradient" : "outline"}
                    className="mt-8 w-full"
                    size="lg"
                    asChild
                  >
                    <Link href="/demo">
                      {plan.cta}
                    </Link>
                  </Button>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Dynamic Interactive EPF Success Fee Calculator */}
        {calcVisible && (
          <FadeIn className="mt-12 max-w-2xl mx-auto rounded-2xl border border-primary/30 bg-card p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <CalcIcon size={120} />
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="glow">EPF Calculator</Badge>
              <h3 className="text-lg font-bold">EPF Success Fee & Payment Planner</h3>
            </div>
            
            <p className="text-xs text-muted-foreground mb-6">
              Enter your current stuck EPF balance to calculate dynamic success fees, initiation deposits, and milestone payment schedules.
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold block mb-1">
                  Stuck EPF Balance: <span className="text-primary font-bold">₹{pfBalance.toLocaleString("en-IN")}</span>
                </label>
                <input
                  type="range"
                  min="20000"
                  max="3000000"
                  step="10000"
                  value={pfBalance}
                  onChange={(e) => setPfBalance(parseInt(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>₹20,000 (Min)</span>
                  <span>₹5 Lakhs (2% limit)</span>
                  <span>₹15 Lakhs</span>
                  <span>₹30 Lakhs (Max cap)</span>
                </div>
              </div>

              {/* Outputs display */}
              <div className="grid gap-3 grid-cols-2 mt-6 border-t border-border pt-4 bg-muted/20 p-4 rounded-xl">
                <div>
                  <span className="text-[10px] text-muted-foreground block font-medium">Estimated Success Fee:</span>
                  <span className="text-lg font-bold text-foreground">₹{epfDetails.finalFee.toLocaleString("en-IN")}</span>
                  <span className="text-[9px] block text-muted-foreground">Clamped (Min: ₹5k, Max: ₹1L)</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground block font-medium">Upfront Case Initiation:</span>
                  <span className="text-lg font-bold text-primary">₹{epfDetails.caseInitiationFee.toLocaleString("en-IN")}</span>
                  <span className="text-[9px] block text-muted-foreground">Deducted from final success fee</span>
                </div>
                
                <div className="col-span-full border-t border-dashed border-border pt-3 mt-1">
                  {epfDetails.requiresMilestone ? (
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-amber-500 block">Milestone Payment Option Available (&gt; ₹20,000):</span>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-card p-2 rounded border border-border">
                          <p className="text-[9px] text-muted-foreground">Milestone 1 (Advance)</p>
                          <p className="font-semibold text-foreground">₹{epfDetails.advancePayment.toLocaleString("en-IN")} (50%)</p>
                        </div>
                        <div className="bg-card p-2 rounded border border-border">
                          <p className="text-[9px] text-muted-foreground">Milestone 2 (On completion)</p>
                          <p className="font-semibold text-foreground">₹{epfDetails.milestonePayment.toLocaleString("en-IN")} (50%)</p>
                        </div>
                      </div>
                      <div className="bg-emerald-500/10 p-2 rounded border border-emerald-500/30 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                        💡 Save 10% on upfront full payment: Pay only <span className="font-bold">₹{epfDetails.fullPaymentDiscounted.toLocaleString("en-IN")}</span> at initiation!
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-muted-foreground">
                      <span>Full payment collected upfront for total fees up to ₹20,000. Balance success fee due: <span className="font-bold text-foreground">₹{epfDetails.remainingSuccessFee.toLocaleString("en-IN")}</span>.</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Guarantee assurance */}
              <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3.5 mt-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Our Bulletproof 100% Refund Guarantee</h4>
                  <p className="text-[10px] text-muted-foreground mt-0.5 leading-relaxed">
                    If we are unable to resolve your EPF issue, we guarantee a full, immediate 100% refund of all case initiation deposits and payments. No hidden admin fees, no questions asked.
                  </p>
                </div>
              </div>

              <Button variant="gradient" className="w-full mt-2" asChild>
                <Link href="/demo">
                  Initiate My EPF Case Now
                </Link>
              </Button>
            </div>
          </FadeIn>
        )}

        <div className="mt-16 text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5 bg-muted/30 py-4 px-6 rounded-2xl max-w-xl mx-auto border border-border">
          <Info className="h-4 w-4 shrink-0 text-primary" />
          <span>Statutory payroll outsourcing, accounts bookkeeping, compliance audits & customized development are billed on request.</span>
        </div>
      </div>
    </section>
  );
}
