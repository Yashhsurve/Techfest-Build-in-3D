import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/techfest/Hero";
import { About } from "@/components/techfest/About";
import { Events } from "@/components/techfest/Events";
import { Stats } from "@/components/techfest/Stats";
import { Footer } from "@/components/techfest/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div
      className="relative min-h-screen overflow-x-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #0a0118 0%, #1B0A3F 50%, #0a0118 100%)",
      }}
    >
      <Hero />
      <About />
      <Events />
      <Stats />
      <Footer />
    </div>
  );
}
