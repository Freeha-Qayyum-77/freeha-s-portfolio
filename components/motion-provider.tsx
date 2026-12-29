"use client";

import { MotionConfig } from "motion/react";

/** Turns off movement for visitors who asked their device for less motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
