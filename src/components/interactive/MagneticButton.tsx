"use client";

import type { ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

interface MagneticButtonProps {
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function MagneticButton({
  href,
  target,
  rel,
  type = "button",
  onClick,
  className = "",
  children,
  ariaLabel,
}: MagneticButtonProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 320, damping: 22 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22 });

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.24;
    rawX.set(Math.max(-6, Math.min(6, offsetX)));
    rawY.set(Math.max(-6, Math.min(6, offsetY)));
  }

  function handleReset() {
    rawX.set(0);
    rawY.set(0);
  }

  const sharedMotionProps = {
    style: shouldReduceMotion ? undefined : { x, y },
    whileTap: shouldReduceMotion ? undefined : { scale: 0.96 },
    onPointerMove: handlePointerMove,
    onPointerLeave: handleReset,
    onPointerCancel: handleReset,
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        className={className}
        {...sharedMotionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      className={className}
      {...sharedMotionProps}
    >
      {children}
    </motion.button>
  );
}
