import { motion } from "framer-motion";
import { Bot, Sparkles, Users, Trophy } from "lucide-react";

const events = [
  {
    title: "Robowars",
    icon: Bot,
    desc: "Combat robots crash, spark and battle in an armored arena for the ultimate mechanical crown.",
    color: "#8B3FE8",
  },
  {
    title: "Technoholix",
    icon: Sparkles,
    desc: "A cinematic showcase of light, sound and drone performances that redefine live spectacle.",
    color: "#00d4ff",
  },
  {
    title: "Summits",
    icon: Users,
    desc: "Global thought leaders, Nobel laureates and industry pioneers share the ideas shaping tomorrow.",
    color: "#8B3FE8",
  },
  {
    title: "Competitions",
    icon: Trophy,
    desc: "300+ challenges spanning AI, aerospace, coding and design — with prizes worth crores.",
    color: "#00d4ff",
  },
];

export function Events() {
  return (
    <section id="events" className="relative px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-16 max-w-3xl text-center"
      >
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-300">Highlights</p>
        <h2
          className="text-4xl font-black md:text-6xl"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          Signature Experiences
        </h2>
      </motion.div>

      <div
        className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4"
        style={{ perspective: 1500 }}
      >
        {events.map((e, i) => {
          const Icon = e.icon;
          return (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 60, rotateY: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ rotateY: 12, rotateX: -8, scale: 1.05 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative cursor-pointer rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 backdrop-blur"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${e.color}33, transparent 70%)`,
                  boxShadow: `0 0 40px ${e.color}55`,
                }}
              />
              <div className="relative" style={{ transform: "translateZ(40px)" }}>
                <div
                  className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, ${e.color}44, transparent)`,
                    border: `1px solid ${e.color}`,
                    boxShadow: `0 0 20px ${e.color}66`,
                  }}
                >
                  <Icon className="h-7 w-7" style={{ color: e.color }} />
                </div>
                <h3
                  className="mb-3 text-2xl font-bold"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  {e.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/60">{e.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}