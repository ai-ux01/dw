"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { productList } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductsMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        onClick={() => setOpen(!open)}
      >
        Products
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 pt-3">
          <div className="glass w-72 rounded-xl border border-border p-2 shadow-xl">
            {productList.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="block rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                <span className="font-medium">{p.title}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground line-clamp-1">
                  {p.outcomes[0]}
                </span>
              </Link>
            ))}
            <Link
              href="/#products"
              className="mt-1 block rounded-lg border-t border-border px-3 py-2.5 text-xs font-medium text-primary"
              onClick={() => setOpen(false)}
            >
              View all products →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
