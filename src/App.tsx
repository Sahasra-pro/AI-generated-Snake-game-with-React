import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Track } from './types';
import { motion } from 'motion/react';
import { Disc } from 'lucide-react';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Virtuoso',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'Neural Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'DeepBeat AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 flex flex-col items-center justify-center p-4 md:p-8 font-pixel transition-colors duration-1000 overflow-x-hidden selection:bg-magenta-500 selection:text-white">
      {/* System Overlays */}
      <div className="fixed inset-0 noise-overlay z-50 pointer-events-none" />
      <div className="fixed inset-0 scanline z-40 pointer-events-none" />
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-magenta-500/20 blur-sm animate-pulse" />
        <div className="absolute bottom-0 right-0 w-full h-1 bg-cyan-500/20 blur-sm animate-pulse [animation-delay:1.5s]" />
      </div>

      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 flex flex-col items-center mb-12 text-center"
      >
        <div className="flex items-center gap-4 mb-4">
          <Disc className="text-magenta-500 animate-spin-slow" size={40} />
          <h1 
            data-text="SYSTEM_RHYTHM_v2.0"
            className="text-4xl md:text-6xl font-black tracking-tighter uppercase glitch-text text-white"
          >
            SYSTEM_RHYTHM_v2.0
          </h1>
        </div>
        <div className="flex gap-4 text-zinc-500 text-xs md:text-sm tracking-[0.4em] uppercase border-y border-zinc-800 py-1">
          <span>STATUS: OPERATIONAL</span>
          <span className="text-magenta-500 animate-pulse">● SIGNAL_DETECTED</span>
        </div>
      </motion.header>

      <main className="relative z-10 w-full max-w-7xl flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center">
        {/* Sub-System 01: The Matrix */}
        <motion.section
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center lg:flex-1 order-1 lg:order-1 border-2 border-magenta-500/30 p-2 bg-zinc-900/10 backdrop-blur-sm"
        >
          <div className="w-full text-[10px] text-magenta-500 mb-2 uppercase tracking-widest pl-2">
            &gt; EXEC_ARCADE_PROCESS
          </div>
          <SnakeGame />
        </motion.section>

        {/* Sub-System 02: Auditory Stream */}
        <motion.section
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center lg:w-[450px] gap-8 order-2 lg:order-2"
        >
          <div className="w-full border-l-4 border-cyan-400 pl-4 bg-cyan-400/5 py-4">
            <MusicPlayer tracks={DUMMY_TRACKS} />
          </div>
          
          <div className="bg-black/80 border-2 border-white/10 p-8 w-full font-mono relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 text-[8px] text-zinc-700">COORD: 45.98 | 21.01</div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-magenta-400">
              [ SCHEMA_INSTRUCTIONS ]
            </h3>
            <ul className="space-y-4 text-cyan-500/80 text-sm">
              <li className="flex items-start gap-4">
                <span className="text-magenta-500 font-bold">[01]</span>
                <span>INPUT_VECTORS: ARROW_KEYS required for spatial re-orientation.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-magenta-500 font-bold">[02]</span>
                <span>OBJECTIVE: Consume CYAN_NODES to expand segment-buffers.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-magenta-500 font-bold">[03]</span>
                <span>CONSTRAINT: Collision with BOUNDARY or SELF results in terminal state.</span>
              </li>
              <li className="flex items-start gap-4 bg-magenta-500/10 p-2 border-l-2 border-magenta-500">
                <span className="text-magenta-500 font-bold">[04]</span>
                <span className="text-magenta-200">SYNCHRONIZATION: Maintain rhythmic flow with NEURAL_BEATS.</span>
              </li>
            </ul>
          </div>
        </motion.section>
      </main>

      <footer className="mt-16 text-zinc-800 text-[10px] tracking-[0.8em] uppercase text-center w-full border-t border-zinc-900 pt-8 italic">
        [ END_OF_LINE ] :: RECONSTRUCTION_COMPLETE :: 0x77AF
      </footer>
    </div>
  );
}
