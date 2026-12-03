"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function FadeUpReveal({
  children,
  delay = 0,
  yOffset = 22,
  className,
  ...rest
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SlideInRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}

export function SlideInReveal({
  children,
  direction = "up",
  delay = 0,
  className,
  ...rest
}: SlideInRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const initialPos =
    direction === "left"
      ? { opacity: 0, x: -24, y: 0 }
      : direction === "right"
      ? { opacity: 0, x: 24, y: 0 }
      : { opacity: 0, x: 0, y: 24 };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1, x: 0, y: 0 } : initialPos}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface HeroBackdropMotionProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroBackdropMotion({
  children,
  className,
}: HeroBackdropMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.04 }}
      animate={{ scale: 1 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export type StaggerContainerElement = "div" | "ul" | "ol" | "dl";

export interface StaggerContainerProps {
  children: React.ReactNode;
  as?: StaggerContainerElement;
  staggerDelay?: number;
  className?: string;
  ariaLabel?: string;
}

export function StaggerContainer({
  children,
  as = "div",
  staggerDelay = 0.07,
  className,
  ariaLabel,
}: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
          },
        },
      }}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </Component>
  );
}

export type StaggerItemElement = "div" | "li" | "article";

export interface StaggerItemProps {
  children: React.ReactNode;
  as?: StaggerItemElement;
  className?: string;
  hoverLift?: boolean;
}

export function StaggerItem({
  children,
  as = "div",
  className,
  hoverLift = false,
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      variants={{
        hidden: shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: shouldReduceMotion ? 0 : 0.4,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      whileHover={
        hoverLift && !shouldReduceMotion
          ? { y: -5, transition: { duration: 0.22, ease: "easeOut" } }
          : undefined
      }
      className={className}
    >
      {children}
    </Component>
  );
}

interface TactileButtonProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export function TactileScale({
  children,
  className,
  ...rest
}: TactileButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  suffix = "",
  durationMs = 1100,
}: AnimatedCounterProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState<string>(
    `${target.toFixed(decimals)}${suffix}`
  );

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      setDisplayValue(`${target.toFixed(decimals)}${suffix}`);
      return;
    }

    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplayValue(`${current.toFixed(decimals)}${suffix}`);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(`${target.toFixed(decimals)}${suffix}`);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, shouldReduceMotion, target, decimals, suffix, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
}
