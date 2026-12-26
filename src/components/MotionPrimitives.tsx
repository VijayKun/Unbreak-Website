"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealMaskProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Mask-based vertical headline reveal.
 * Never traps content invisible on scroll: always uses high baseline legibility
 * for below-the-fold sections and fast GPU-only transform animations.
 */
export function RevealMask({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: RevealMaskProps) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={immediate ? { y: "100%", opacity: 0.01 } : { y: "28%", opacity: 0.99 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: 0.05 },
            })}
        transition={{
          duration: immediate ? 0.62 : 0.45,
          delay,
          ease: EASE_OUT,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  y?: number;
  className?: string;
}

/**
 * Safe scroll reveal that never hides sections at opacity 0 during fast scroll.
 */
export function RevealBlock({
  children,
  delay = 0,
  immediate = false,
  y = 12,
  className = "",
}: RevealBlockProps) {
  return (
    <motion.div
      className={className}
      initial={immediate ? { opacity: 0.01, y } : { opacity: 0.99, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.05 },
          })}
      transition={{
        duration: immediate ? 0.48 : 0.42,
        delay,
        ease: EASE_OUT,
      }}
    >
      {children}
    </motion.div>
  );
}

interface LogoAssembleMarkProps {
  size?: number;
  className?: string;
}

/**
 * Assembles the exact supplied Unbreak interlocking U mark once on load
 * using two complementary clip-path sweeps so final geometry is 100% preserved.
 */
export function LogoAssembleMark({
  size = 30,
  className = "",
}: LogoAssembleMarkProps) {
  return (
    <span
      className={`relative inline-block shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <motion.img
        src="/brand/unbreak-logo-white.svg"
        alt=""
        width={size}
        height={size}
        className="absolute inset-0 w-full h-full object-contain"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.52, delay: 0.06, ease: EASE_OUT }}
      />
      <motion.img
        src="/brand/unbreak-logo-white.svg"
        alt=""
        width={size}
        height={size}
        className="absolute inset-0 w-full h-full object-contain"
        initial={{ clipPath: "inset(100% 0 0 48%)" }}
        animate={{ clipPath: "inset(0% 0 0 48%)" }}
        transition={{ duration: 0.48, delay: 0.22, ease: EASE_OUT }}
      />
    </span>
  );
}
