import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { FloatingShapes } from "./FloatingShapes";

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [15, -15]), { stiffness: 120, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-15, 15]), { stiffness: 120, damping: 15 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
      style={{ perspective: 1200 }}
    >
      <FloatingShapes />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139,63,232,0.25), transparent 60%)",
        }}
      />
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative z-10 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-block rounded-full border border-cyan-400/40 bg-cyan-400/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-cyan-300"
        >
          Asia's Largest Science & Tech Festival
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-black uppercase leading-[0.9] tracking-tight md:text-8xl lg:text-9xl"
          style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            background: "linear-gradient(135deg, #ffffff 0%, #8B3FE8 50%, #00d4ff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 0 80px rgba(139,63,232,0.5)",
          }}
        >
          TECHFEST
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-lg font-medium tracking-widest text-white/70 md:text-2xl"
        >
          IIT BOMBAY · 30<sup>TH</sup> EDITION
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#events"
            className="rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #8B3FE8, #00d4ff)",
              boxShadow: "0 0 40px rgba(139,63,232,0.6)",
            }}
          >
            Explore Events
          </a>
          <a
            href="#about"
            className="rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur transition hover:bg-white/10"
          >
            Learn More
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}