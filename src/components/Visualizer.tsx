/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface VisualizerProps {
  isPlaying: boolean;
  vertical?: boolean;
}

const Visualizer: React.FC<VisualizerProps> = ({ isPlaying, vertical = false }) => {
  const bars = Array.from({ length: vertical ? 12 : 40 });

  return (
    <div className={`flex items-end justify-center gap-1.5 overflow-hidden ${vertical ? 'flex-col items-center h-full w-4' : 'h-24 w-full mask-fade'}`}>
      {bars.map((_, i) => (
        <motion.div
          key={i}
          initial={vertical ? { width: 4 } : { height: 4 }}
          animate={vertical ? { 
            width: isPlaying ? [4, Math.random() * 40 + 10, 4] : 4 
          } : { 
            height: isPlaying ? [4, Math.random() * 80 + 10, 4] : 4 
          }}
          transition={{ 
            duration: isPlaying ? 0.2 + Math.random() * 0.4 : 0, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={`${vertical ? 'h-1.5' : 'w-1'} rounded-full ${
            i % 5 === 0 ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 
            i % 3 === 0 ? 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]' : 
            'bg-white/20'
          }`}
        />
      ))}
    </div>
  );
};

export default Visualizer;
