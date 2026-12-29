"use client";

import { motion } from "motion/react";
import { site } from "@/data/site";

const ease = [0.2, 0.7, 0.2, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
});

export function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[min(700px,calc(100svh-4rem))] flex-col overflow-hidden lg:grid lg:grid-cols-[1fr_32%]"
    >
      <div className="flex flex-1 flex-col justify-center px-[clamp(1.25rem,5vw,2.5rem)] py-16 lg:pl-[max(2.5rem,calc((100vw-1080px)/2))]">
        <motion.p {...rise(0.1)} className="font-script text-[clamp(2.5rem,4.6vw,3.75rem)] leading-none">
          Portfolio {site.year}
        </motion.p>
        <h1 aria-label={site.firstName} className="mt-3 -ml-0.5 text-[clamp(3.5rem,10vw,8rem)] leading-none">
          {/* Each letter rises from behind the line. */}
          <span aria-hidden="true" className="flex overflow-hidden pb-[0.08em]">
            {site.firstName.split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.25 + index * 0.06 }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </h1>
        <motion.p {...rise(0.75)} className="mt-4 text-lg">
          {site.role}
        </motion.p>
        <motion.div {...rise(0.9)} className="mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="bg-maroon px-6 py-3 font-semibold text-cream transition-colors duration-300 hover:bg-sky hover:text-maroon"
          >
            See my work
          </a>
          <a
            href="#contact"
            className="border border-maroon px-6 py-3 font-semibold transition-colors duration-300 hover:bg-maroon hover:text-cream"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      {/* The blue stripes unroll from the top, one after another. */}
      <div aria-hidden="true" className="grid h-28 grid-cols-9 sm:h-36 lg:h-auto">
        {Array.from({ length: 9 }, (_, index) => (
          <motion.span
            key={index}
            className={`origin-top ${index % 2 === 0 ? "bg-sky" : ""}`}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.2 + index * 0.07 }}
          />
        ))}
      </div>
    </section>
  );
}
