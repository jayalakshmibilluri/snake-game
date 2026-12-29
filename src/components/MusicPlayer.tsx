import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Generator',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/400/400',
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'AI Generator',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/400/400',
  },
  {
    id: '3',
    title: 'Synth Horizon',
    artist: 'AI Generator',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/400/400',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <footer className="h-20 border-t-2 border-[var(--cyan)] bg-black px-10 flex items-center justify-between z-20 relative">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="w-[250px] flex flex-col gap-1">
        <div className="text-xs font-pixel truncate text-white glitch-text">{currentTrack.title}</div>
        <div className="text-[8px] font-pixel text-[var(--magenta)] uppercase tracking-widest">{currentTrack.artist}</div>
      </div>

      <div className="flex items-center gap-8">
        <button onClick={handlePrev} className="text-white hover:text-[var(--cyan)] transition-colors">
          <SkipBack className="w-5 h-5" />
        </button>
        <button
          onClick={togglePlay}
          className="w-12 h-12 flex items-center justify-center bg-[var(--magenta)] text-black glitch-border hover:bg-white transition-all active:scale-95"
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </button>
        <button onClick={handleNext} className="text-white hover:text-[var(--cyan)] transition-colors">
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 mx-12 flex flex-col gap-3">
        <div className="h-2 w-full bg-white/10 border border-white/20 relative overflow-hidden">
          <motion.div
            className="h-full bg-[var(--cyan)] shadow-[0_0_10px_var(--cyan)]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
          {/* Progress glitch effect */}
          {isPlaying && Math.random() > 0.9 && (
            <div className="absolute top-0 left-0 h-full w-4 bg-white animate-ping opacity-50"></div>
          )}
        </div>
        <div className="flex justify-between text-[8px] font-pixel text-white/40 uppercase tracking-widest">
          <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : '00:00'}</span>
          <span>{audioRef.current ? formatTime(audioRef.current.duration) : '00:00'}</span>
        </div>
      </div>

      <div className="w-[120px] text-right">
        <button className="text-[var(--cyan)] hover:text-white transition-colors flex items-center gap-3 justify-end ml-auto font-pixel text-[8px]">
          <Volume2 className="w-4 h-4" />
          <span>VOL_80%</span>
        </button>
      </div>
    </footer>
  );
}

function formatTime(seconds: number) {
  if (isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
