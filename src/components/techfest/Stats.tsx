import { motion, useInView, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 2000, bounce: 0 });
  const rounded = useTransform(spring, (v) => Math.floor(v).toLocaleString() + suffix);
  const [text, setText] = useState("0" + suffix);

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, mv, to]);

  useEffect(() => rounded.on("change", (v) => setText(v)), [rounded]);

  return <span ref={ref}>{text}</span>;
}

const stats = [
  { value: 180000, suffix: "+", label: "Footfall" },
  { value: 300, suffix: "+", label: "Events" },
  { value: 30, suffix: "th", label: "Edition" },
  { value: 75, suffix: "+", label: "Countries" },
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const yFront = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-32">
      <motion.div
        style={{ y: yBack }}
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full opacity-40 blur-3xl"
      >
        <div className="h-full w-full" style={{ background: "#8B3FE8" }} />
      </motion.div>
      <motion.div
        style={{ y: yMid }}
        className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full opacity-30 blur-3xl"
      >
        <div className="h-full w-full" style={{ background: "#00d4ff" }} />
      </motion.div>

      <motion.div style={{ y: yFront }} className="relative mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-300">By the numbers</p>
          <h2
            className="text-4xl font-black md:text-6xl"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            A festival of scale.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur"
              style={{ boxShadow: "0 0 40px rgba(139,63,232,0.15)" }}
            >
              <div
                className="text-5xl font-black md:text-6xl"
                style={{
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  background: "linear-gradient(135deg, #00d4ff, #8B3FE8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/60">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}