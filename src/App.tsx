/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import Visualizer from './components/Visualizer';
import Leaderboard from './components/Leaderboard';
import { DUMMY_SONGS } from './constants';
import { LeaderboardEntry } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Gamepad2, Settings, Zap, Trophy, List } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [activeTab, setActiveTab] = useState<'queue' | 'scores'>('queue');

  // Load leaderboard from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('neon_pulse_leaderboard');
    if (saved) {
      try {
        setLeaderboard(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load leaderboard', e);
      }
    }
  }, []);

  const handleGameOver = (finalScore: number, username: string) => {
    const newEntry: LeaderboardEntry = {
      id: crypto.randomUUID(),
      username,
      score: finalScore,
      date: Date.now(),
    };

    const updatedLeaderboard = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10); // Keep top 10

    setLeaderboard(updatedLeaderboard);
    localStorage.setItem('neon_pulse_leaderboard', JSON.stringify(updatedLeaderboard));
    setActiveTab('scores');
  };

  return (
    <div className="h-screen bg-[#050505] text-white font-digital overflow-hidden relative selection:bg-fuchsia-500 selection:text-black">
      {/* Background Mesh Gradients */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Protocol Overlay */}
      <div className="scanlines" />

      {/* Top Header */}
      <header className="absolute top-0 left-0 w-full h-16 flex items-center justify-between px-8 bg-black/40 backdrop-blur-xl border-b border-fuchsia-500/30 z-20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-fuchsia-500 rounded-md rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(240,0,255,0.4)]">
            <Zap size={16} className="text-white fill-white -rotate-45 animate-pulse" />
          </div>
          <span className="text-xl font-digital font-bold tracking-tighter uppercase glitch text-white">
            <span className="text-fuchsia-500">NEURAL</span>_SNAKE.exe
          </span>
        </div>
        <div className="flex items-center space-x-6 text-[10px] font-bold tracking-widest uppercase opacity-80">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 animate-ping" />
            <span className="text-fuchsia-500">UPLINK: ACTIVE</span>
          </div>
          <span className="text-cyan-400 border border-cyan-400 px-2 py-0.5 rounded shadow-[0_0_5px_rgba(34,211,238,0.5)]">MEMORY_BUFFER_OK</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full h-full pt-16 flex relative z-10">
        {/* Left Sidebar: Playlist & Score */}
        <aside className="w-80 h-full p-8 flex flex-col hidden lg:flex border-r border-fuchsia-500/10 bg-black/40 backdrop-blur-sm">
          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b border-white/5 pb-2">
            <button 
              onClick={() => setActiveTab('queue')}
              className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeTab === 'queue' ? 'text-fuchsia-500 glitch' : 'text-zinc-600 hover:text-zinc-300'
              }`}
            >
              <List size={14} />
              DATA_CHUNKS
            </button>
            <button 
              onClick={() => setActiveTab('scores')}
              className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeTab === 'scores' ? 'text-cyan-400 glitch' : 'text-zinc-600 hover:text-zinc-300'
              }`}
            >
              <Trophy size={14} />
              ELITE_LOGS
            </button>
          </div>
          
          <div className="flex-1 overflow-hidden relative">
            <AnimatePresence mode="wait">
              {activeTab === 'queue' ? (
                <motion.div 
                  key="queue"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4 overflow-y-auto h-full pr-2 scrollbar-hide"
                >
                  {DUMMY_SONGS.map((song, idx) => (
                    <div 
                      key={song.id}
                      className={`p-3 rounded-none flex items-center space-x-3 transition-all duration-300 border ${
                        idx === 0 ? 'bg-fuchsia-500/10 border-fuchsia-500 ring-1 ring-fuchsia-500/50' : 'bg-black/40 border-zinc-800 opacity-60 hover:opacity-100 hover:border-cyan-500/50'
                      }`}
                    >
                      <div className="w-10 h-10 overflow-hidden bg-zinc-900 border border-white/5">
                        <img src={song.coverUrl} alt="" className="w-full h-full object-cover grayscale brightness-125" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-bold truncate ${idx === 0 ? 'text-fuchsia-400' : ''}`}>{song.title}</p>
                        <p className="text-[10px] opacity-40 truncate font-mono uppercase">ID: {song.id}_INFECT</p>
                      </div>
                      {idx === 0 && isPlaying && (
                        <div className="flex gap-0.5 items-end h-3">
                          {[1,2,3].map(i => <div key={i} className="w-0.5 bg-fuchsia-500 animate-bounce" style={{ height: `${Math.random()*100}%` }} />)}
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  key="scores"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="h-full"
                >
                  <Leaderboard entries={leaderboard} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 mb-24">
            <div className="p-6 bg-black border border-fuchsia-500/30 text-center shadow-[0_0_30px_rgba(240,0,255,0.1)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-fuchsia-500 animate-[pulse_2s_infinite]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-fuchsia-500 font-bold">NODE_PULSE_COUNT</span>
              <div className="text-7xl font-digital font-black text-white mt-4 glitch">
                {score.toLocaleString().padStart(5, '0')}
              </div>
            </div>
          </div>
        </aside>

        {/* Center: Game Area */}
        <section className="flex-1 flex flex-col items-center justify-center p-8 bg-[radial-gradient(circle_at_50%_50%,rgba(240,0,255,0.03),transparent_70%)] relative">
          <div className="absolute top-10 left-10 text-[8px] text-fuchsia-500/30 font-mono uppercase select-none">
            STRATEGY: CONSUME_ALL_DATA<br />LIMITS: NON_EXISTENT<br />ERROR_RATE: 0.00%
          </div>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative screen-tear"
          >
            <SnakeGame onScoreChange={setScore} onGameOver={handleGameOver} />
          </motion.div>
        </section>

        {/* Right Sidebar: Spectrum */}
        <aside className="w-48 h-full hidden xl:flex flex-col items-center justify-center space-y-4 border-l border-cyan-500/10 bg-black/40 backdrop-blur-sm">
          <div className="h-[400px] flex items-center justify-center">
            <Visualizer isPlaying={isPlaying} vertical />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-cyan-400 [writing-mode:vertical-lr] rotate-180 opacity-50">WAVEFORM_NULL</span>
        </aside>
      </main>

      {/* Footer Music Player */}
      <footer className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-[900px] px-6 z-30">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <MusicPlayer songs={DUMMY_SONGS} isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
        </motion.div>
      </footer>
    </div>
  );
}
