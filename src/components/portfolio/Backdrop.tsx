import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Drifting colour clouds plus a soft light that follows the pointer. */
export function Backdrop() {
  const x = useSpring(useMotionValue(-600), { stiffness: 60, damping: 20 });
  const y = useSpring(useMotionValue(-600), { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="aurora-blob aurora-blob-1 -top-40 -left-40 h-[34rem] w-[34rem]" />
      <div className="aurora-blob aurora-blob-2 top-1/3 -right-40 h-[30rem] w-[30rem]" />
      <div className="aurora-blob aurora-blob-3 -bottom-48 left-1/4 h-[32rem] w-[32rem]" />
      <motion.div
        className="absolute h-[500px] w-[500px] rounded-full"
        style={{
          x,
          y,
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--primary) 22%, transparent), transparent 65%)",
        }}
      />
    </div>
  );
}
