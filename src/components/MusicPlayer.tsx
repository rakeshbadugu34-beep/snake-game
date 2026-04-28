/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Song } from '../types';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MusicPlayerProps {
  songs: Song[];
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ songs, isPlaying, setIsPlaying }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentSong = songs[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex, setIsPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % songs.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full h-20 bg-black/80 backdrop-blur-2xl border border-fuchsia-500/40 flex items-center px-8 shadow-[0_0_40px_rgba(240,0,255,0.15)] relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <audio
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      {/* Current Song Info */}
      <div className="flex flex-col flex-1 min-w-0 z-10">
        <div className="flex justify-between items-end mb-2">
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-digital font-bold truncate pr-4 text-white uppercase tracking-tighter glitch">{currentSong.title}</span>
            <span className="text-[9px] text-fuchsia-400 uppercase tracking-widest truncate pr-4 opacity-70 font-mono">CODEC: {currentSong.artist}.SYS</span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 shrink-0 opacity-80">
            {audioRef.current ? formatTime(audioRef.current.currentTime) : '0:00'} [SYNC] {formatTime(currentSong.duration)}
          </span>
        </div>
        <div className="w-full h-1 bg-white/5 rounded-none overflow-hidden border border-white/5">
          <motion.div 
            className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 shadow-[0_0_15px_rgba(240,0,255,0.8)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-6 ml-10 shrink-0 z-10">
        <button id="prev-song" onClick={handlePrev} className="text-zinc-500 hover:text-fuchsia-500 transition-colors">
          <SkipBack size={20} fill="currentColor" />
        </button>
        
        <motion.button
          id="play-pause"
          whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 bg-fuchsia-600 text-white rounded-none flex items-center justify-center shadow-[0_0_20px_rgba(240,0,255,0.4)] hover:bg-white hover:text-black transition-all border border-white/20"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </motion.button>

        <button id="next-song" onClick={handleNext} className="text-zinc-500 hover:text-fuchsia-500 transition-colors">
          <SkipForward size={20} fill="currentColor" />
        </button>
      </div>

      {/* Volume Placeholder */}
      <div className="flex items-center space-x-3 ml-10 hidden md:flex shrink-0 z-10">
        <Volume2 size={16} className="text-cyan-500 opacity-60" />
        <div className="w-20 h-0.5 bg-cyan-900 rounded-none border border-cyan-500/20">
          <div className="h-full w-3/4 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]"></div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
