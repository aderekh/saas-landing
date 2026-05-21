"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HexLogo } from "@/components/ui/HexLogo";
import { cn } from "@/lib/cn";

const links = [
  { label: "Platform", href: "#platform" },
  { label: "Security", href: "#security" },
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2.5" : "py-4",
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-3.5 py-2 transition-all duration-300",
            scrolled
              ? "glass shadow-[0_8px_32px_-16px_rgba(0,0,0,0.6)]"
              : "border border-transparent",
          )}
        >
          <Link href="/" className="flex items-center gap-2 pl-1.5">
            <HexLogo size={22} />
            <span className="text-[15px] font-medium tracking-[-0.01em] text-ink-primary">
              Meridian
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="rounded-full px-3 py-1.5 text-[13.5px] text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
            <Button variant="primary" size="sm" trailingArrow>
              Book demo
            </Button>
          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="rounded-full border border-line p-2 text-ink-primary md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-bg-base/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <Link href="/" className="flex items-center gap-2">
                <HexLogo size={22} />
                <span className="text-[15px] font-medium text-ink-primary">
                  Meridian
                </span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="rounded-full border border-line p-2 text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05 } },
              }}
              className="flex flex-col gap-1 px-6 pt-4"
            >
              {links.map((l) => (
                <motion.div
                  key={l.label}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 text-[24px] font-medium tracking-[-0.02em] text-ink-primary"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6">
              <Button variant="primary" size="lg" trailingArrow>
                Book demo
              </Button>
              <Button variant="secondary" size="lg">
                Sign in
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
