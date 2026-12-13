"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  tilt?: boolean;
}

export function SpotlightTiltCard({
  children,
  className = "",
  maxTilt = 6,
  tilt = true,
}: SpotlightTiltCardProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const rectRef = useRef<DOMRect | null>(null);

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

  function updateCoords(
    clientX: number,
    clientY: number,
    rect: DOMRect,
    pointerType: string
  ) {
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    spotX.set(localX);
    spotY.set(localY);
    spotOpacity.set(1);

    if (
      tilt &&
      pointerType === "mouse" &&
      !shouldReduceMotion &&
      rect.width > 0 &&
      rect.height > 0
    ) {
      normX.set(localX / rect.width - 0.5);
      normY.set(localY / rect.height - 0.5);
    }
  }

  function resetCoords() {
    rectRef.current = null;
    normX.set(0);
    normY.set(0);
    spotOpacity.set(0);
  }

  const applyTilt = tilt && !shouldReduceMotion;

  return (
    <div className={applyTilt ? "perspective-1000" : undefined}>
      <motion.div
        onPointerEnter={(event) => {
          rectRef.current = event.currentTarget.getBoundingClientRect();
        }}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const rect =
            rectRef.current ?? event.currentTarget.getBoundingClientRect();
          rectRef.current = rect;
          updateCoords(event.clientX, event.clientY, rect, event.pointerType);
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") return;
          const rect =
            rectRef.current ?? event.currentTarget.getBoundingClientRect();
          rectRef.current = rect;
          updateCoords(event.clientX, event.clientY, rect, event.pointerType);
        }}
        onPointerUp={resetCoords}
        onPointerLeave={resetCoords}
        onPointerCancel={resetCoords}
        style={applyTilt ? { rotateX, rotateY } : undefined}
        className={`relative overflow-hidden rounded-xl border border-line bg-[#0E1219]/90 transition-colors hover:border-[#38BDF8]/35 ${className}`}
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
