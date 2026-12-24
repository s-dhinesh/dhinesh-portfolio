import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  const [show, setShow] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        setShow((v) => {
          const next = window.scrollY > 400;
          return next === v ? v : next;
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX, right: 0 }} />
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full text-primary-foreground shadow-lg hover:scale-110 transition"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Icon name="arrow-up" />
        </button>
      )}
    </>
  );
}
