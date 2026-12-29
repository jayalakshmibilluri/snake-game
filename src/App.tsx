import React from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, AlertTriangle, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden relative">
      {/* CRT Effects */}
      <div className="crt-overlay"></div>
      <div className="scanline"></div>

      {/* Header */}
      <header className="h-16 px-8 flex items-center justify-between border-b-2 border-[var(--cyan)] bg-black z-20">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-4"
        >
          <Terminal className="w-6 h-6 text-[var(--magenta)]" />
          <h1 className="text-xl font-pixel glitch-text">
            NEON_VOID <span className="opacity-50 text-xs tracking-tighter">[SYS_V.0.9]</span>
          </h1>
        </motion.div>
        
        <div className="flex gap-10 text-xs font-pixel text-[var(--cyan)]">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 animate-pulse" />
            <span>ERR_SYNC: 128BPM</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4" />
            <span>CPU_LOAD: 99%</span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 grid grid-cols-[300px_1fr_300px] gap-0 overflow-hidden">
        {/* Left Panel: Data Stream */}
        <motion.aside
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="border-r-2 border-[var(--cyan)] p-6 flex flex-col gap-8 bg-black/80"
        >
          <h2 className="text-xs font-pixel text-[var(--magenta)] glitch-text">DATA_STREAM</h2>
          <div className="space-y-4">
            {[
              { name: 'PULSE_01', status: 'ACTIVE', color: 'cyan' },
              { name: 'DRIFT_02', status: 'SYNCING', color: 'magenta' },
              { name: 'VOID_03', status: 'LOCKED', color: 'white' },
            ].map((node, i) => (
              <div 
                key={i} 
                className="p-4 glitch-border bg-black/50 flex flex-col gap-2"
              >
                <div className="text-sm font-pixel text-white">{node.name}</div>
                <div className={`text-[10px] font-pixel ${node.color === 'cyan' ? 'text-[var(--cyan)]' : node.color === 'magenta' ? 'text-[var(--magenta)]' : 'text-white/40'}`}>
                  STATUS: {node.status}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto p-4 border-2 border-[var(--magenta)] bg-black">
            <h4 className="text-[10px] font-pixel text-[var(--cyan)] mb-4">KERNEL_LOG</h4>
            <div className="text-xs font-mono text-white/60 space-y-2">
              <p className="animate-pulse">{'>'} BREACH_DETECTED...</p>
              <p>{'>'} OVERRIDING_PROTOCOLS...</p>
              <p className="text-[var(--magenta)]">{'>'} SYSTEM_UNSTABLE</p>
            </div>
          </div>
        </motion.aside>

        {/* Center: Neural Interface */}
        <div className="flex flex-col items-center justify-center relative bg-[radial-gradient(circle_at_center,rgba(255,0,255,0.1)_0%,transparent_70%)]">
          <SnakeGame />
          <div className="mt-8 text-xs font-pixel text-[var(--cyan)] animate-bounce">
            [INPUT_REQUIRED: ARROWS]
          </div>
        </div>

        {/* Right Panel: Metrics */}
        <motion.aside
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="border-l-2 border-[var(--cyan)] p-6 flex flex-col gap-6 bg-black/80"
        >
          <div className="space-y-6">
            <div className="glitch-border p-4 bg-black">
              <div className="text-[10px] font-pixel text-[var(--cyan)] mb-2">SCORE_INT</div>
              <div className="text-2xl font-pixel text-white tracking-tighter" id="ui-score">000000</div>
            </div>
            <div className="glitch-border p-4 bg-black">
              <div className="text-[10px] font-pixel text-[var(--magenta)] mb-2">MAX_INT</div>
              <div className="text-2xl font-pixel text-white tracking-tighter" id="ui-high-score">000000</div>
            </div>
            <div className="p-4 border-2 border-white/20 bg-black">
              <div className="text-[10px] font-pixel text-white/40 mb-2">MODIFIERS</div>
              <div className="flex flex-col gap-3 mt-2">
                <span className="text-xs font-pixel text-[var(--magenta)]">X_SPEED: 2.5</span>
                <span className="text-xs font-pixel text-[var(--cyan)]">SYNC_MODE: ON</span>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <button className="w-full py-4 glitch-border bg-[var(--magenta)] text-black font-pixel text-[10px] hover:bg-white transition-all active:scale-95">
              REBOOT_SESSION
            </button>
          </div>
        </motion.aside>
      </main>

      {/* Footer: Audio Interface */}
      <MusicPlayer />
    </div>
  );
}
