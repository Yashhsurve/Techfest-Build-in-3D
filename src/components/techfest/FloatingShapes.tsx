import { motion } from "framer-motion";

export function FloatingShapes() {
  const shapes = [
    { type: "sphere", size: 120, top: "10%", left: "8%", duration: 22, delay: 0 },
    { type: "cube", size: 90, top: "60%", left: "5%", duration: 28, delay: 2 },
    { type: "torus", size: 160, top: "20%", left: "80%", duration: 32, delay: 1 },
    { type: "sphere", size: 70, top: "75%", left: "85%", duration: 26, delay: 3 },
    { type: "cube", size: 60, top: "40%", left: "50%", duration: 30, delay: 1.5 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
          animate={{
            rotate: [0, 360],
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {s.type === "sphere" && (
            <div
              className="h-full w-full rounded-full opacity-30 blur-sm"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, #8B3FE8, transparent 70%)",
                border: "1px solid rgba(139,63,232,0.5)",
              }}
            />
          )}
          {s.type === "cube" && (
            <div
              className="h-full w-full opacity-40"
              style={{
                border: "1px solid #00d4ff",
                boxShadow: "0 0 30px rgba(0,212,255,0.4), inset 0 0 20px rgba(0,212,255,0.2)",
                transform: "rotateX(45deg) rotateY(45deg)",
              }}
            />
          )}
          {s.type === "torus" && (
            <div
              className="h-full w-full rounded-full opacity-40"
              style={{
                border: "2px solid #8B3FE8",
                boxShadow: "0 0 40px rgba(139,63,232,0.5)",
                transform: "rotateX(70deg)",
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}