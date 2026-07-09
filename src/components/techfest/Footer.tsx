import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin, Youtube, Facebook } from "lucide-react";

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl"
      >
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <h3
              className="text-3xl font-black"
              style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                background: "linear-gradient(135deg, #8B3FE8, #00d4ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              TECHFEST
            </h3>
            <p className="mt-2 text-sm text-white/50">IIT Bombay · Powai, Mumbai 400076</p>
          </div>
          <div className="flex gap-3">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:scale-110 hover:border-cyan-400 hover:text-cyan-300"
                  style={{ boxShadow: "0 0 20px rgba(0,212,255,0.1)" }}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
        <div className="mt-12 border-t border-white/5 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Techfest, IIT Bombay. All rights reserved.
        </div>
      </motion.div>
    </footer>
  );
}