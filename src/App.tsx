/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import ThreeCanvas from "./components/ThreeCanvas";
import HtmlOverlay from "./components/HtmlOverlay";
import { PreloaderState } from "./types";
import { Sparkles, HelpCircle } from "lucide-react";

export default function App() {
  // Preloader progress and display state
  const [progressState, setProgressState] = useState<PreloaderState>({
    progress: 0,
    loaded: false,
    active: true,
  });

  // Highlight state triggered by hovering items in HTML
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeProjectHover, setActiveProjectHover] = useState<string | null>(null);

  // Normalized mouse coordinates (-1 to 1) for physics tracking
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalise to -1.0 to 1.0
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Action starting the introduction animations
  const handleEnterApp = () => {
    setProgressState((prev) => ({ ...prev, active: false }));
  };

  return (
    <main className="relative min-h-screen bg-[#050508] text-white overflow-x-hidden selection:bg-pink-500/30 selection:text-white">
      {/* 3D WebGL Canvas fixed in background */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
        <ThreeCanvas
          progressState={progressState}
          setProgressState={setProgressState}
          activeCategory={activeCategory}
          activeProjectHover={activeProjectHover}
          mouseX={mousePos.x}
          mouseY={mousePos.y}
        />
      </div>

      {/* HTML Layout overlaying ThreeJS */}
      <div className="relative w-full z-10 flex flex-col">
        <HtmlOverlay
          progressState={progressState}
          onEnterApp={handleEnterApp}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          activeProjectHover={activeProjectHover}
          setActiveProjectHover={setActiveProjectHover}
        />
      </div>

      {/* Cinematic Ambient Space Dust effect bottom grid overlay */}
      <div className="fixed bottom-4 left-4 z-30 pointer-events-auto hidden md:flex items-center gap-2 px-3 py-1.5 bg-black/40 border border-zinc-800/40 rounded-full font-mono text-[9px] text-[#00f0ff] backdrop-blur-sm">
        <Sparkles className="w-3 h-3 text-pink-500 animate-pulse" />
        <span>THREEJS ENGINE RUNNING • 60FPS STABLE</span>
      </div>

      {/* Floating explanation helper of logical architecture in top-left corners */}
      <div className="fixed bottom-4 right-4 z-30 pointer-events-auto">
        <div className="group relative">
          <button className="p-2.5 bg-zinc-950 border border-zinc-800 rounded-full hover:border-[#00f0ff] hover:text-[#00f0ff] transition-all cursor-pointer">
            <HelpCircle className="w-4 h-4 text-zinc-400 group-hover:text-[#00f0ff] transition-colors" />
          </button>
          
          <div className="absolute bottom-12 right-0 w-80 p-5 bg-[#08080f]/95 border border-zinc-800 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-300 z-50">
            <h4 className="font-display font-medium text-xs text-white uppercase tracking-widest mb-1.5 text-pink-500">
              Loyiha Arxitekturasi:
            </h4>
            <p className="text-zinc-400 font-sans text-[11px] leading-relaxed mb-3">
              Ushbu portfolio bitta universal WebGL canvasga qurilgan. Scroll-trigger yordamida sahifalar o'zgarishi mantiqiy ssenariy bo'yicha silliq interpolatsiya qilinadi.
            </p>
            <div className="flex flex-col gap-1 text-[10px] text-zinc-350 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
                S0: Holographic Aggregations
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                S1: 3D Page Flip vertex warp
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                S2: Glassmorphism Rubik Cube
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                S3: Liquid Metal Portals Shader
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                S4: Newtonian Gravity Attractor
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
