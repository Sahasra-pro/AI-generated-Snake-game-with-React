import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { GameState, Point, Direction } from '../types';
import { Trophy, RotateCcw, Pause, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

const SnakeGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
    food: { x: 5, y: 5 },
    direction: 'UP',
    score: 0,
    isGameOver: false,
    isPaused: true,
  });

  const [highScore, setHighScore] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState({
      snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
      food: { x: 5, y: 5 },
      direction: 'UP',
      score: 0,
      isGameOver: false,
      isPaused: false,
    });
  };

  const moveSnake = useCallback(() => {
    if (gameState.isPaused || gameState.isGameOver) return;

    setGameState(prev => {
      const head = prev.snake[0];
      const newHead = { ...head };

      switch (prev.direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Wall collision
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        return { ...prev, isGameOver: true };
      }

      // Self collision
      if (prev.snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        return { ...prev, isGameOver: true };
      }

      const newSnake = [newHead, ...prev.snake];
      let newScore = prev.score;
      let newFood = prev.food;

      // Food collision
      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newScore += 10;
        newFood = generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return {
        ...prev,
        snake: newSnake,
        food: newFood,
        score: newScore,
      };
    });
  }, [gameState.isPaused, gameState.isGameOver, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setGameState(prev => {
        if (prev.isGameOver) return prev;
        
        const newDirection = e.key.replace('Arrow', '').toUpperCase() as Direction;
        const validDirections: Direction[] = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
        
        if (!validDirections.includes(newDirection)) return prev;

        // Prevent 180 degree turns
        if (
          (newDirection === 'UP' && prev.direction === 'DOWN') ||
          (newDirection === 'DOWN' && prev.direction === 'UP') ||
          (newDirection === 'LEFT' && prev.direction === 'RIGHT') ||
          (newDirection === 'RIGHT' && prev.direction === 'LEFT')
        ) {
          return prev;
        }

        return { ...prev, direction: newDirection, isPaused: false };
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const speed = Math.max(50, INITIAL_SPEED - (gameState.score / 10) * SPEED_INCREMENT);
    
    const loop = (time: number) => {
      if (time - lastUpdateRef.current > speed) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake, gameState.score]);

  useEffect(() => {
    if (gameState.score > highScore) {
      setHighScore(gameState.score);
    }
  }, [gameState.score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid details
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw snake
    gameState.snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#c026d3' : '#701a75'; // Fuchsia head, dark purple body
      
      // Glow effect for head
      if (isHead) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#d946ef';
      } else {
        ctx.shadowBlur = 0;
      }

      ctx.beginPath();
      ctx.roundRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2, 4);
      ctx.fill();
    });

    // Reset shadow for food
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#22d3ee';
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(
      gameState.food.x * size + size / 2,
      gameState.food.y * size + size / 2,
      size / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [gameState]);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-black border-4 border-magenta-500/40 shadow-[0_0_30px_rgba(255,0,255,0.1)] relative">
      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-4 border-l-4 border-cyan-400" />
      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-4 border-r-4 border-magenta-500" />

      <div className="w-full flex justify-between items-center px-2 font-pixel">
        <div className="flex flex-col">
          <span className="text-magenta-500 text-[10px] uppercase tracking-widest">Buffer_Score</span>
          <span className="text-4xl font-bold text-white tracking-tighter shadow-magenta-500/50">
            {gameState.score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2 text-cyan-500 text-[10px] uppercase tracking-widest">
            <Trophy size={10} className="text-cyan-400" />
            <span>Top_Node</span>
          </div>
          <span className="text-4xl font-bold text-zinc-500 tracking-tighter">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative border-2 border-white/5 bg-zinc-950 p-1">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="bg-black cursor-crosshair block"
        />
        
        {(gameState.isGameOver || gameState.isPaused) && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/90 backdrop-blur-sm transition-all duration-300">
            <div className="text-center space-y-8 p-8 border border-magenta-500/50 animate-glitch">
              {gameState.isGameOver ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="space-y-6"
                >
                  <h3 className="text-5xl font-black text-magenta-500 uppercase glitch-text" data-text="FATAL_ERROR">
                    FATAL_ERROR
                  </h3>
                  <div className="text-magenta-400/60 text-xs uppercase tracking-[0.3em]">Kernel Panic: Segfault at 0x00FF</div>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-2 mx-auto px-8 py-4 bg-magenta-600 hover:bg-magenta-500 text-white font-bold transition-all border-b-4 border-magenta-900 active:border-b-0 active:translate-y-1"
                  >
                    <RotateCcw size={20} />
                    REBOOT_SYSTEM
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <p className="text-cyan-400 font-bold tracking-widest animate-pulse">AWAITING_USER_INPUT...</p>
                  <button
                    onClick={() => setGameState(p => ({ ...p, isPaused: false }))}
                    className="w-16 h-16 bg-white text-black flex items-center justify-center mx-auto hover:bg-cyan-400 transition-colors"
                  >
                    <Play fill="currentColor" size={24} />
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="w-full flex justify-center gap-6">
        <button
          onClick={() => setGameState(p => ({ ...p, isPaused: !p.isPaused }))}
          className="p-4 bg-zinc-900 text-zinc-500 hover:text-cyan-400 border border-zinc-800 transition-all active:scale-95"
          disabled={gameState.isGameOver}
        >
          {gameState.isPaused ? <Play size={20} /> : <Pause size={20} />}
        </button>
        <button
          onClick={resetGame}
          className="p-4 bg-zinc-900 text-zinc-500 hover:text-magenta-500 border border-zinc-800 transition-all active:scale-95"
        >
          <RotateCcw size={20} />
        </button>
      </div>
    </div>
  );
};

export default SnakeGame;
