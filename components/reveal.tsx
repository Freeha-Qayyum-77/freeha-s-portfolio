"use client";

import { motion, type Variants } from "motion/react";

const ease = [0.2, 0.7, 0.2, 1] as const;

const container: Variants = { show: { transition: { staggerChildren: 0.08 } } };

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

type Props = { children: React.ReactNode; className?: string };

/** Fades and slides its content in when it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: Props & { delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px" }}
      transition={{ duration: 0.65, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A list whose items appear one after another. Put StaggerItem inside it. */
export function Stagger({ children, className }: Props) {
  return (
    <motion.ul
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -80px" }}
    >
      {children}
    </motion.ul>
  );
}

export function StaggerItem({ children, className }: Props) {
  return (
    <motion.li className={className} variants={item}>
      {children}
    </motion.li>
  );
}

/** A picture tile that grows into place. */
export function PopIn({ children, className, style, index = 0 }: Props & { style?: React.CSSProperties; index?: number }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px" }}
      transition={{ duration: 0.55, ease, delay: index * 0.07 }}
    >
      {children}
    </motion.div>
  );
}

/** The handwritten project label, which drops in with a small bounce. */
export function Sticker({ children, className }: Props) {
  return (
    <motion.p
      className={className}
      initial={{ opacity: 0, scale: 1.5, rotate: 8 }}
      animate={{ opacity: 1, scale: 1, rotate: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 17, delay: 0.65 }}
    >
      {children}
    </motion.p>
  );
}
