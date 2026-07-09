import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 60, rotateX: -15 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl text-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-300">About</p>
        <h2
          className="text-4xl font-black leading-tight md:text-6xl"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          Where the{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #8B3FE8, #00d4ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            future
          </span>{" "}
          is engineered.
        </h2>
        <p className="mt-8 text-lg leading-relaxed text-white/70 md:text-xl">
          Hosted at IIT Bombay, Techfest brings together the brightest engineers, innovators, and
          dreamers from across the globe. Three days of competitions, keynote lectures from Nobel
          laureates, robotics wars, immersive shows and cutting-edge exhibitions — one relentless
          celebration of technology.
        </p>
      </motion.div>
    </section>
  );
}