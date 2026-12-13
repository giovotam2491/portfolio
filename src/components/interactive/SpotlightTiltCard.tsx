"use client";

import type { ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function SpotlightTiltCard({
  children,
  className = "",
  maxTilt = 6,
}: SpotlightTiltCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotOpacity = useMotionValue(0);

  const springX = useSpring(normX, { stiffness: 260, damping: 24 });
  const springY = useSpring(normY, { stiffness: 260, damping: 24 });
  const smoothOpacity = useSpring(spotOpacity, { stiffness: 220, damping: 26 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const spotlightBackground = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, rgba(56, 189, 248, 0.14), transparent 72%)`;

  function updateCoords(clientX: number, clientY: number, rect: DOMRect) {
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    spotX.set(localX);
    spotY.set(localY);
    spotOpacity.set(1);

    if (!shouldReduceMotion && rect.width > 0 && rect.height > 0) {
      normX.set(localX / rect.width - 0.5);
      normY.set(localY / rect.height - 0.5);
    }
  }

  function resetCoords() {
    normX.set(0);
    normY.set(0);
    spotOpacity.set(0);
  }

  return (
    <div className="perspective-1000">
      <motion.div
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          updateCoords(event.clientX, event.clientY, rect);
        }}
        onPointerDown={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          updateCoords(event.clientX, event.clientY, rect);
        }}
        onPointerLeave={resetCoords}
        onPointerCancel={resetCoords}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#0E1219]/90 transition-colors hover:border-[#38BDF8]/35 ${className}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: spotlightBackground,
            opacity: smoothOpacity,
          }}
        />
        <div className="relative z-20">{children}</div>
      </motion.div>
    </div>
  );
}
