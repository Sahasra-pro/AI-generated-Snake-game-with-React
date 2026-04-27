import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

interface MusicPlayerProps {
  tracks: Track[];
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ tracks }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border-x-2 border-cyan-400 group relative p-6">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400" />
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400" />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex flex-col items-center space-y-8">
        <div className="relative w-56 h-56 bg-zinc-900 border border-white/10 overflow-hidden">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full h-full"
          >
            <img
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-full h-full object-cover sepia-[.5] brightness-[.7] group-hover:sepia-0 group-hover:brightness-100 transition-all duration-700 image-rendering-pixelated"
            />
          </motion.div>
          
          <div className="absolute inset-0 noise-overlay pointer-events-none opacity-20" />
          
          {isPlaying && (
            <div className="absolute top-2 left-2 flex items-center gap-1">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
              <span className="text-[8px] text-white font-bold bg-red-600 px-1">REC_STREAM</span>
            </div>
          )}
        </div>

        <div className="text-left w-full border-b border-white/5 pb-4">
          <h2 className="text-2xl font-bold text-white tracking-widest uppercase truncate">{currentTrack.title}</h2>
          <p className="text-cyan-400/70 text-xs font-mono uppercase tracking-[0.5em] mt-2">
            SOURCE: {currentTrack.artist}
          </p>
        </div>

        <div className="w-full space-y-4">
          <div className="relative w-full h-4 bg-zinc-900 border border-white/10 overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-cyan-400/80 shadow-[0_0_10px_#22d3ee]"
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
            />
            <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
              <span className="text-[8px] text-white/40">BUFFER_MAP</span>
              <span className="text-[8px] text-white/40">{Math.floor(progress)}%</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between w-full">
          <button
            onClick={prevTrack}
            className="p-4 text-zinc-600 hover:text-cyan-400 border border-zinc-900 hover:border-cyan-400/20 transition-all"
          >
            <SkipBack size={20} />
          </button>
          
          <button
            onClick={togglePlay}
            className="flex-1 mx-4 h-14 bg-white text-black flex items-center justify-center hover:bg-magenta-500 hover:text-white transition-all font-bold tracking-[.3em] uppercase group"
          >
            {isPlaying ? (
              <div className="flex items-center gap-2">
                <Pause size={20} fill="currentColor" />
                <span>HALT_STREAM</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Play size={20} fill="currentColor" />
                <span>INIT_STREAM</span>
              </div>
            )}
          </button>

          <button
            onClick={nextTrack}
            className="p-4 text-zinc-600 hover:text-cyan-400 border border-zinc-900 hover:border-cyan-400/20 transition-all"
          >
            <SkipForward size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
