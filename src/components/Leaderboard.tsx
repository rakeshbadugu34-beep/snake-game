/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LeaderboardEntry } from '../types';
import { motion } from 'motion/react';
import { Trophy, User, Calendar } from 'lucide-react';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-[10px] font-digital font-bold uppercase tracking-[0.2em] text-fuchsia-500 glitch">ELITE_ARCHIVE_LOGS</h2>
      
      <div className="space-y-2 overflow-y-auto max-h-[400px] pr-2 scrollbar-hide">
        {entries.length === 0 ? (
          <div className="p-8 text-center bg-black border border-white/5">
            <p className="text-[10px] font-mono uppercase tracking-widest opacity-40">LOGS_NOT_FOUND_NULL</p>
          </div>
        ) : (
          entries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-3 rounded-none border flex items-center gap-3 transition-all ${
                idx === 0 
                  ? 'bg-fuchsia-500/10 border-fuchsia-500 shadow-[0_0_15px_rgba(240,0,255,0.2)]' 
                  : 'bg-black border-zinc-800 hover:border-cyan-500/50'
              }`}
            >
              <div className={`w-6 h-6 rounded-none flex items-center justify-center text-[10px] font-black ${
                idx < 3 ? 'bg-fuchsia-600 text-white shadow-[0_0_10px_rgba(240,0,255,0.5)]' : 'bg-zinc-900 text-zinc-500'
              }`}>
                {idx + 1}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 overflow-hidden">
                  <p className={`text-xs font-bold truncate pr-1 uppercase tracking-widest ${idx === 0 ? 'text-white' : 'text-zinc-400'}`}>{entry.username}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <p className="text-[8px] opacity-30 font-mono uppercase tracking-tighter">
                    TS_{new Date(entry.date).toLocaleDateString([], { month: '2-digit', day: '2-digit' }).replace('/', '_')}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-sm font-digital font-black flex items-center justify-end gap-1 ${idx === 0 ? 'text-fuchsia-400 glitch' : 'text-cyan-400'}`}>
                  {entry.score}
                  <Trophy size={11} className={idx === 0 ? 'text-fuchsia-500 animate-pulse' : 'opacity-20'} />
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
