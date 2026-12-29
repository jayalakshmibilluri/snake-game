import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, AlertTriangle } from 'lucide-react';
import { Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };
const GAME_SPEED = 100;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused]);

  const generateFood = (currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some((s) => s.x === newFood.x && s.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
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
      ctx.fillStyle = isHead ? '#ffffff' : '#00ffff';
      ctx.shadowBlur = isHead ? 10 : 5;
      ctx.shadowColor = isHead ? '#ffffff' : '#00ffff';
      
      const x = segment.x * cellSize + 2;
      const y = segment.y * cellSize + 2;
      const size = cellSize - 4;
      
      ctx.fillRect(x, y, size, size);
      
      // Add a small glitch effect to the head
      if (isHead && Math.random() > 0.95) {
        ctx.fillStyle = '#ff00ff';
        ctx.fillRect(x + (Math.random() - 0.5) * 10, y + (Math.random() - 0.5) * 10, size, size);
      }
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    const fx = food.x * cellSize + 4;
    const fy = food.y * cellSize + 4;
    const fSize = cellSize - 8;
    ctx.fillRect(fx, fy, fSize, fSize);

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [snake, food]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
    const scoreEl = document.getElementById('ui-score');
    const highScoreEl = document.getElementById('ui-high-score');
    if (scoreEl) scoreEl.textContent = score.toString().padStart(6, '0');
    if (highScoreEl) highScoreEl.textContent = highScore.toString().padStart(6, '0');
  }, [score, highScore]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  return (
    <div className="relative group p-4 bg-black border-4 border-[var(--cyan)] shadow-[8px_8px_0_var(--magenta)]">
      <canvas
        ref={canvasRef}
        width={440}
        height={440}
        className="relative bg-black"
      />

      <AnimatePresence>
        {(gameOver || isPaused) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <div className="text-center p-8 glitch-border bg-black max-w-[300px]">
              {gameOver ? (
                <>
                  <AlertTriangle className="w-12 h-12 text-[var(--magenta)] mx-auto mb-4 animate-bounce" />
                  <h2 className="text-lg font-pixel mb-4 text-[var(--magenta)] glitch-text">FATAL_ERROR</h2>
                  <p className="text-white/60 mb-8 font-pixel text-[10px]">SCORE_RECOVERED: {score}</p>
                  <button
                    onClick={resetGame}
                    className="w-full py-4 bg-[var(--cyan)] text-black font-pixel text-[10px] hover:bg-white transition-all active:scale-95"
                  >
                    RETRY_INIT
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-lg font-pixel mb-8 text-[var(--cyan)] glitch-text">HALTED</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="w-full py-4 bg-[var(--magenta)] text-black font-pixel text-[10px] hover:bg-white transition-all active:scale-95"
                  >
                    RESUME_LINK
                  </button>
                  <p className="mt-6 text-[8px] font-pixel text-white/40 uppercase tracking-widest">PRESS_SPACE_TO_EXEC</p>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
