"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";

const wisdomQuotes = [
  {
    quote: "Knowledge becomes wisdom when applied with compassion.",
    detail: "Data and metrics are empty without contextual empathy. We build HR systems that treat employees as human beings, not payroll numbers.",
    color: "from-pink-500/20 to-rose-500/20",
    text: "text-rose-400",
  },
  {
    quote: "Insight is not about seeing more, but about seeing deeper.",
    detail: "We look beyond raw check-in logs to identify attrition risks, overtime trends, and operational bottlenecks across plants.",
    color: "from-indigo-500/20 to-purple-500/20",
    text: "text-indigo-400",
  },
  {
    quote: "True learning begins when curiosity replaces certainty.",
    detail: "Compliance regulations change continuously. We remain curious, adapting to the latest EPF amendments and GST schemas ahead of the market.",
    color: "from-cyan-500/20 to-blue-500/20",
    text: "text-cyan-400",
  },
  {
    quote: "Information fills the mind, but insight lights the path.",
    detail: "400+ Tally reports are only useful if they illuminate cash flow gaps. We translate raw ledger entries into clear, strategic action items.",
    color: "from-emerald-500/20 to-teal-500/20",
    text: "text-emerald-400",
  },
  {
    quote: "Knowledge is power, but wisdom is peace.",
    detail: "Having regulatory compliance is power; having a 100% money-back EPF resolution guarantee is peace of mind. We stand behind our results.",
    color: "from-violet-500/20 to-fuchsia-500/20",
    text: "text-violet-400",
  },
  {
    quote: "The greatest insight is knowing that growth never ends.",
    detail: "From custom Python backends to Flutter mobile apps, our technical skills adapt constantly to keep your platforms state-of-the-art.",
    color: "from-amber-500/20 to-orange-500/20",
    text: "text-amber-400",
  },
  {
    quote: "Clarity comes not from answers, but from asking better questions.",
    detail: "Instead of asking 'how do we file PF?', we ask 'how do we eliminate all manual steps from salaries to statutory filings?'",
    color: "from-sky-500/20 to-blue-500/20",
    text: "text-sky-400",
  },
  {
    quote: "A mind stretched by insight never returns to its old dimensions.",
    detail: "Once an enterprise transitions from archaic spreadsheets to real-time Matrix COSEC biometrics, they never go back to manual calculations.",
    color: "from-fuchsia-500/20 to-pink-500/20",
    text: "text-fuchsia-400",
  },
  {
    quote: "Knowledge tells you what is; insight shows you what can be.",
    detail: "A simple card reader tells you who entered. Dynamic access sync tells you how to automatically secure plants when roles update.",
    color: "from-teal-500/20 to-green-500/20",
    text: "text-teal-400",
  },
  {
    quote: "The more you know yourself, the clearer the world becomes.",
    detail: "Understanding our core competency as software experts and statutory compliance partners lets us deliver bulletproof customer outcomes.",
    color: "from-purple-500/20 to-pink-500/20",
    text: "text-purple-400",
  },
];

export default function InsightKnowledgePage() {
  const [selectedWisdom, setSelectedWisdom] = useState<number>(0);
  const activeWisdom = wisdomQuotes[selectedWisdom];

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="blob absolute -top-40 right-1/4 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <div className="blob absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <FadeIn className="text-center mx-auto max-w-3xl mb-16">
            <Badge variant="glow" className="mb-4">Ecosystem Philosophy</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Insight{" "}
              <span className="gradient-text">Knowledge</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              At AVI HR Software, we believe data becomes wisdom only when put into real-world action. Discover the 10 custom principles guiding our software and service paradigms.
            </p>
          </FadeIn>

          <div className="grid gap-12 lg:grid-cols-3 lg:items-start mt-10">
            {/* Cards Grid */}
            <StaggerContainer className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
              {wisdomQuotes.map((item, index) => {
                const isActive = selectedWisdom === index;
                return (
                  <StaggerItem key={item.quote}>
                    <motion.button
                      onClick={() => setSelectedWisdom(index)}
                      whileHover={{ y: -3 }}
                      className={cn(
                        "w-full text-left rounded-xl border p-5 transition-all duration-300 relative overflow-hidden glass",
                        isActive
                          ? "border-primary bg-card ring-2 ring-primary/40 shadow-xl"
                          : "border-border bg-card/65 hover:border-primary/30"
                      )}
                    >
                      <div
                        className={cn(
                          "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300",
                          isActive ? "opacity-100" : "group-hover:opacity-100",
                          item.color
                        )}
                      />
                      <div className="relative">
                        <span className={cn("text-xs font-bold uppercase tracking-wider block mb-2", item.text)}>
                          Principle {index + 1}
                        </span>
                        <p className="font-semibold text-sm leading-relaxed text-foreground">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>
                    </motion.button>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Central Details Showcase Card */}
            <FadeIn className="sticky top-28">
              <div className="rounded-2xl border border-primary/30 bg-card p-8 shadow-2xl relative overflow-hidden ai-glow backdrop-blur-sm">
                <div className="absolute top-0 right-0 p-4 text-primary/10">
                  <Sparkles size={80} />
                </div>
                
                <div className="relative">
                  <Badge variant="glow" className="mb-4">Active Wisdom</Badge>
                  <div className="h-0.5 w-12 bg-primary mb-6" />
                  
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedWisdom}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
                        Core Philosophy
                      </span>
                      <blockquote className="mt-2 text-xl font-bold leading-relaxed text-foreground italic border-l-2 border-primary pl-4 py-1">
                        &ldquo;{activeWisdom.quote}&rdquo;
                      </blockquote>
                      <h4 className="mt-8 text-xs font-semibold text-primary uppercase tracking-wider">
                        Business & Personal Application
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {activeWisdom.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </FadeIn>
          </div>
          
          <div className="mt-20 text-center">
            <Badge variant="glow" className="gap-1.5 py-1.5 px-4 text-xs font-semibold text-rose-500 border border-rose-500/30">
              <Heart className="h-3.5 w-3.5 fill-rose-500" />
              Wisdom Applied with Compassion — AVI HR Software Pvt. Ltd.
            </Badge>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
