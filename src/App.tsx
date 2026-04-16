import React from 'react';
import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="h-screen flex flex-col bg-bg-dark overflow-hidden">
      {/* App Header */}
      <header className="px-10 py-5 flex justify-between items-center border-bottom border-white/10 bg-gradient-to-b from-[#0a0a0a] to-bg-dark">
        <div className="font-mono font-extrabold text-xl tracking-[2px] text-neon-cyan uppercase drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
          NEON_GRID.OS
        </div>
        <div className="px-2 py-1 border border-neon-cyan text-neon-cyan text-[10px] font-mono rounded-sm">
          SYSTEM_STABLE // 120 FPS
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 grid grid-cols-[280px_1fr_280px] gap-[1px] bg-white/5">
        {/* Sidebar Left: Playlist Info */}
        <section className="bg-bg-dark p-[30px] flex flex-col">
          <h2 className="panel-title">Library</h2>
          <div className="space-y-4">
            <div className="group cursor-pointer">
              <div className="font-medium text-[0.9rem] text-neon-pink">Electric Dreams</div>
              <div className="text-[0.75rem] text-text-dim uppercase">AI GENERATED / SYNTHWAVE</div>
            </div>
            <div className="group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
              <div className="font-medium text-[0.9rem]">Cyber Corridor</div>
              <div className="text-[0.75rem] text-text-dim uppercase">AI GENERATED / INDUSTRIAL</div>
            </div>
            <div className="group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
              <div className="font-medium text-[0.9rem]">Binary Sunset</div>
              <div className="text-[0.75rem] text-text-dim uppercase">AI GENERATED / AMBIENT</div>
            </div>
          </div>
          
          <div className="mt-auto pt-8 border-t border-white/5">
            <div className="text-[0.65rem] text-text-dim font-mono uppercase tracking-widest mb-2">System Log</div>
            <div className="text-[0.6rem] font-mono text-neon-cyan/40 leading-relaxed">
              [OK] GRID_SYNC_SUCCESS<br/>
              [OK] AUDIO_BUFFER_LOADED<br/>
              [OK] NEURAL_LINK_ESTABLISHED
            </div>
          </div>
        </section>

        {/* Center: Snake Game */}
        <section className="bg-[radial-gradient(circle_at_center,#101010_0%,#050505_100%)] relative flex items-center justify-center">
          <SnakeGame />
        </section>

        {/* Sidebar Right: Player & Controls */}
        <section className="bg-bg-dark p-[30px] flex flex-col">
          <h2 className="panel-title">Now Playing</h2>
          <MusicPlayer />
        </section>
      </main>
    </div>
  );
}
