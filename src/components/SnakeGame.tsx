/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Point, GameStatus } from '../types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Play, RotateCcw, Send } from 'lucide-react';

interface SnakeGameProps {
  onScoreChange?: (score: number) => void;
  onGameOver?: (score: number, username: string) => void;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange, onGameOver }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [status, setStatus] = useState<GameStatus>('IDLE');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [username, setUsername] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 });
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setStatus('PLAYING');
    setSubmitted(false);
    if (onScoreChange) onScoreChange(0);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (direction.y === 0) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (direction.y === 0) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (direction.x === 0) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (direction.x === 0) setDirection({ x: 1, y: 0 });
        break;
    }
  }, [direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = useCallback((time: number) => {
    if (status !== 'PLAYING') return;

    if (time - lastUpdateRef.current > speed) {
      lastUpdateRef.current = time;

      setSnake(prevSnake => {
        const head = {
          x: (prevSnake[0].x + direction.x + GRID_SIZE) % GRID_SIZE,
          y: (prevSnake[0].y + direction.y + GRID_SIZE) % GRID_SIZE,
        };

        // Collision with self
        if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setStatus('GAMEOVER');
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Eat food
        if (head.x === food.x && head.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          setHighScore(prev => Math.max(prev, newScore));
          if (onScoreChange) onScoreChange(newScore);
          setFood(generateFood(newSnake));
          setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }

    gameLoopRef.current = requestAnimationFrame(update);
  }, [direction, food, status, speed, score, generateFood, onScoreChange]);

  useEffect(() => {
    if (status === 'PLAYING') {
      gameLoopRef.current = requestAnimationFrame(update);
    } else {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [status, update]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid (subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.shadowBlur = isHead ? 25 : 10;
      ctx.shadowColor = isHead ? '#f000ff' : '#00ffff';
      ctx.fillStyle = isHead ? '#f000ff' : '#00e5e5';
      
      const padding = 2;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });

    // Draw food (Neural Pulse)
    ctx.shadowBlur = 30;
    ctx.shadowColor = '#00ffff';
    ctx.fillStyle = '#00ffff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative group">
      {/* Decorative Glow */}
      <div className="absolute -inset-4 bg-fuchsia-500/10 rounded-none blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative w-[500px] h-[500px] bg-black border-2 border-fuchsia-500/30 rounded-none overflow-hidden shadow-[0_0_50px_rgba(240,0,255,0.1)] ring-1 ring-white/5">
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#f000ff 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
        
        <canvas
          id="game-canvas"
          ref={canvasRef}
          width={800}
          height={800}
          className="w-full h-full relative z-10 brightness-110 contrast-125"
        />

        <AnimatePresence>
          {status !== 'PLAYING' && (
            <motion.div
              id="game-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
            >
              {status === 'GAMEOVER' && (
                <>
                  <motion.h2
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-6xl font-digital font-black text-white mb-4 uppercase tracking-tighter glitch"
                  >
                    System <span className="text-fuchsia-500">Halt</span>
                  </motion.h2>
                  
                  <div className="flex flex-col items-center gap-4 mb-4">
                    <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Final Score: <span className="text-fuchsia-500 font-digital text-2xl glitch inline-block ml-2">{score}</span></p>
                    
                    {!submitted && score > 0 ? (
                      <div className="flex flex-col gap-2 w-64">
                        <input
                          type="text"
                          placeholder="SIGN_IDENTITY"
                          value={username}
                          onChange={(e) => setUsername(e.target.value.toUpperCase().slice(0, 10))}
                          className="bg-black border border-fuchsia-500/30 rounded-none px-4 py-2 text-xs font-mono text-fuchsia-400 focus:outline-none focus:border-fuchsia-500 placeholder:opacity-20 uppercase tracking-widest w-full"
                          maxLength={10}
                        />
                        <button
                          onClick={() => {
                            if (username.trim() && onGameOver) {
                              onGameOver(score, username.trim());
                              setSubmitted(true);
                            }
                          }}
                          disabled={!username.trim()}
                          className="flex items-center justify-center gap-2 bg-fuchsia-600 hover:bg-white hover:text-black disabled:opacity-30 text-white text-[10px] font-bold uppercase tracking-widest py-2 rounded-none border border-fuchsia-500/50 w-full transition-all"
                        >
                          <Send size={12} />
                          LOG_DATA_UPLINK
                        </button>
                      </div>
                    ) : submitted ? (
                      <p className="text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse">STORAGE_COMMIT_SUCCESS</p>
                    ) : null}
                  </div>
                </>
              )}
              
              <motion.button
                id="play-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetGame}
                className="mt-4 flex items-center gap-3 px-10 py-4 bg-fuchsia-600 text-white font-black uppercase rounded-none border border-fuchsia-400 shadow-[0_0_30px_rgba(240,0,255,0.4)] hover:bg-white hover:text-black transition-all"
              >
                {status === 'IDLE' ? (
                  <>
                    <Play size={20} fill="currentColor" />
                    INIT_CORE
                  </>
                ) : (
                  <>
                    <RotateCcw size={20} />
                    REBOOT_CORE
                  </>
                )}
              </motion.button>
              
              <div className="absolute bottom-12 flex gap-4">
                <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-none border border-fuchsia-500/20 text-[8px] font-bold uppercase tracking-widest text-fuchsia-500 opacity-60">Arrows: NAVIGATE</div>
                <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-none border border-cyan-500/20 text-[8px] font-bold uppercase tracking-widest text-cyan-400 opacity-60">Collect: PULSE_NODE</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SnakeGame;
