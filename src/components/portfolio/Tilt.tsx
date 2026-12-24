import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * A glass card that leans towards the pointer in 3D, with a light that
 * follows the cursor. Content sits slightly above the surface for depth.
 */
export function Tilt({
  children,
  className = "",
  innerClassName = "p-6",
  max = 9,
  depth = 28,
  delay = 0,
  reveal = true,
  glow = false,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  max?: number;
  depth?: number;
  delay?: number;
  reveal?: boolean;
  glow?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * max);
    rx.set(-(py - 0.5) * 2 * max);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tilt-root ${className}`}
      style={{ perspective: 1100 }}
      {...(reveal
        ? {
            initial: { opacity: 0, y: 40, rotateX: 14 },
            whileInView: { opacity: 1, y: 0, rotateX: 0 },
            viewport: { once: true, margin: "-60px" },
            transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
          }
        : {})}
    >
      <motion.div
        className="relative h-full rounded-2xl"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      >
        <div className={`absolute inset-0 rounded-2xl glass ${glow ? "glow-border" : ""}`} />
        <div className="tilt-glare absolute inset-0 rounded-2xl" />
        <div
          className={`tilt-content relative h-full ${innerClassName}`}
          style={{ transform: `translateZ(${depth}px)` }}
        >
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
