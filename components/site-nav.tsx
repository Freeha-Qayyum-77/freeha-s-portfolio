"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";

/** Finds which home page section is in the middle of the screen. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["home", ...nav.map((item) => item.id), "contact"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

export function SiteNav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const section = useActiveSection(onHome);
  const active = onHome ? section : pathname.startsWith("/work") ? "work" : null;

  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-maroon/15 bg-cream/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link
          href="/#home"
          onClick={() => setOpen(false)}
          className="font-display text-lg font-semibold tracking-tight [font-stretch:125%]"
        >
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className="relative py-2 text-[0.95rem] font-medium transition-opacity hover:opacity-65"
            >
              {item.label}
              {active === item.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 bottom-0.5 h-0.5 bg-maroon"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </Link>
          ))}
          <Link
            href="#contact"
            className="bg-maroon px-5 py-2 text-[0.95rem] font-semibold text-cream transition-colors duration-300 hover:bg-sky hover:text-maroon"
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2.5 grid size-11 place-items-center md:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <motion.path d="M4 8h16" animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
            <motion.path d="M4 16h16" animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-maroon/15 bg-cream md:hidden"
          >
            <ul className="shell py-3">
              {[...nav.map((item) => ({ label: item.label, href: `/#${item.id}` })), { label: "Contact", href: "#contact" }].map(
                (item) => (
                  <li key={item.label} className="border-b border-maroon/10 last:border-0">
                    <Link href={item.href} onClick={() => setOpen(false)} className="block py-3 font-medium">
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Shows how far down the page you are. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-maroon"
      />
    </header>
  );
}
