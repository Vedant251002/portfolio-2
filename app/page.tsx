"use client";

import dynamic from "next/dynamic";
import TerminalWindow from "@/components/terminal/TerminalWindow";

const ParticleBackground = dynamic(() => import("@/components/three/ParticleBackground"), {
  ssr: false,
});

export default function Home() {
  return (
    <main
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg)",
        overflow: "hidden",
      }}
    >
      <ParticleBackground />
      <div style={{ position: "relative", zIndex: 1 }}>
        <TerminalWindow />
      </div>
    </main>
  );
}
