"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ChevronDown, Phone, Sparkles, HeartHandshake, Briefcase } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { productList } from "@/lib/products";
import { serviceList } from "@/lib/services";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"company" | "ecosystem" | null>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full transition-all duration-300">
      {/* Top Phone Announcement Bar */}
      <div className="bg-indigo-950/95 dark:bg-[#060814]/95 text-white/90 text-xs border-b border-white/10 backdrop-blur-md">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5 font-medium">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span>Authorized Partner: Matrix COSEC & TallyPrime</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3 w-3 text-emerald-400" />
            <span className="font-semibold tracking-wide">
              Need help? Call Us Now : <a href="tel:+919212171218" className="hover:text-emerald-400 transition-colors">+91 92121 71218</a>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={cn(
          "w-full transition-all duration-300",
          scrolled ? "glass border-b shadow-sm" : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo variant="horizontal" size="md" className="hidden sm:block" />
          <Logo variant="icon" size="md" className="sm:hidden" />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("company")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="flex items-center gap-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground py-2"
                onClick={() => setOpenDropdown(openDropdown === "company" ? null : "company")}
              >
                Company
                <ChevronDown className={cn("h-4 w-4 transition-transform", openDropdown === "company" && "rotate-180")} />
              </button>
              {openDropdown === "company" && (
                <div className="absolute left-0 top-full pt-1">
                  <div
                    className="glass w-64 rounded-xl border border-border p-2 shadow-xl"
                    style={{ backgroundColor: "var(--card)" }}
                  >
                    <Link
                      href="/about"
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="font-bold block">About Us</span>
                      <span className="text-xs text-muted-foreground block mt-0.5">Our Story and leadership blend</span>
                    </Link>
                    <Link
                      href="/insight-knowledge"
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="font-bold block">Insight Knowledge</span>
                      <span className="text-xs text-muted-foreground block mt-0.5">Wisdom principles with compassion</span>
                    </Link>
                    <Link
                      href="/careers"
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="font-bold block flex items-center gap-1">
                        Careers <Briefcase className="h-3 w-3 text-primary" />
                      </span>
                      <span className="text-xs text-muted-foreground block mt-0.5">Join our highly talented team</span>
                    </Link>
                    <Link
                      href="/csr"
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="font-bold block flex items-center gap-1">
                        CSR <HeartHandshake className="h-3 w-3 text-rose-500" />
                      </span>
                      <span className="text-xs text-muted-foreground block mt-0.5">Education & eco-social initiatives</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Solutions Dropdown Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("ecosystem")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="flex items-center gap-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground py-2"
                onClick={() => setOpenDropdown(openDropdown === "ecosystem" ? null : "ecosystem")}
              >
                Solutions
                <ChevronDown className={cn("h-4 w-4 transition-transform", openDropdown === "ecosystem" && "rotate-180")} />
              </button>
              {openDropdown === "ecosystem" && (
                <div className="absolute -left-48 top-full pt-1">
                  <div
                    className="glass w-[580px] rounded-2xl border border-border p-5 shadow-2xl grid grid-cols-2 gap-6"
                    style={{ backgroundColor: "var(--card)" }}
                  >
                    {/* Left Column: Our Products */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Our Products</h4>
                      <div className="space-y-1">
                        {productList.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/products/${p.slug}`}
                            className="block rounded-lg p-2 text-xs transition-colors hover:bg-muted"
                            onClick={() => setOpenDropdown(null)}
                          >
                            <span className="font-bold block text-foreground leading-snug">{p.title}</span>
                            <span className="text-[10px] text-muted-foreground block line-clamp-1 mt-0.5">{p.headline}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    {/* Right Column: Our Services */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Our Services</h4>
                      <div className="space-y-1">
                        {serviceList.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className="block rounded-lg p-2 text-xs transition-colors hover:bg-muted"
                            onClick={() => setOpenDropdown(null)}
                          >
                            <span className="font-bold block text-foreground leading-snug">{s.title}</span>
                            <span className="text-[10px] text-muted-foreground block line-clamp-1 mt-0.5">{s.headline}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    {/* Bottom Bar */}
                    <div className="col-span-full border-t border-border pt-3 mt-1 flex justify-between text-xs font-semibold text-muted-foreground">
                      <Link href="/#tech-focus" className="hover:text-primary transition-colors" onClick={() => setOpenDropdown(null)}>
                        Technology Focus &rarr;
                      </Link>
                      <Link href="/#industries" className="hover:text-primary transition-colors" onClick={() => setOpenDropdown(null)}>
                        Industries Served &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Flat links */}
            <Link
              href="/resources/cosec-device-api"
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Blog
            </Link>
            <Link
              href="/demo"
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden items-center gap-3 md:flex">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            )}
            <Button variant="outline" size="sm" asChild>
              <Link href="/trial">Start Free Trial</Link>
            </Button>
            <Button variant="gradient" size="sm" asChild>
              <Link href="/demo">Book Demo</Link>
            </Button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 md:hidden">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass border-b md:hidden"
          >
            <nav className="flex max-h-[70vh] flex-col gap-1 overflow-y-auto px-4 py-4">
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                Corporate Directory
              </p>
              
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-muted block text-foreground"
              >
                About Us
              </Link>
              <Link
                href="/insight-knowledge"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-muted block text-foreground"
              >
                Insight Knowledge
              </Link>
              
              {/* Mobile Products heading */}
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary mt-2">
                Our Products
              </p>
              {productList.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-6 py-1 text-xs font-semibold hover:bg-muted block text-muted-foreground"
                >
                  • {p.title}
                </Link>
              ))}

              {/* Mobile Services heading */}
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary mt-2">
                Our Services
              </p>
              {serviceList.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-6 py-1 text-xs font-semibold hover:bg-muted block text-muted-foreground"
                >
                  • {s.title}
                </Link>
              ))}

              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary mt-2">
                Ecosystem & Socials
              </p>
              <Link
                href="/#tech-focus"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-muted block text-foreground"
              >
                Technology Focus
              </Link>
              <Link
                href="/#industries"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-muted block text-foreground"
              >
                Industries Served
              </Link>
              <Link
                href="/careers"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-muted block text-foreground flex items-center gap-1.5"
              >
                Careers
              </Link>
              <Link
                href="/csr"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-muted block text-foreground flex items-center gap-1.5"
              >
                CSR
              </Link>
              <Link
                href="/resources/cosec-device-api"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-muted block text-foreground"
              >
                Blog
              </Link>
              <Link
                href="/demo"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-muted block text-foreground"
              >
                Contact
              </Link>

              <div className="mt-4 flex flex-col gap-2 pt-2 border-t border-border">
                <div className="flex items-center gap-2 justify-center py-2 text-xs font-semibold text-foreground bg-muted/40 rounded-lg">
                  <Phone className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Call Support: +91 92121 71218</span>
                </div>
                <Button variant="outline" asChild>
                  <Link href="/trial" onClick={() => setMobileOpen(false)}>Start Free Trial</Link>
                </Button>
                <Button variant="gradient" asChild>
                  <Link href="/demo" onClick={() => setMobileOpen(false)}>Book Demo</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
