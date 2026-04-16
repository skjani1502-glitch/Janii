import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Play } from 'lucide-react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';
import { Point, Direction } from '../types';

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateTimeRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        setIsPaused(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, score, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const runGame = (time: number) => {
      if (time - lastUpdateTimeRef.current > GAME_SPEED) {
        moveSnake();
        lastUpdateTimeRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(runGame);
    };

    gameLoopRef.current = requestAnimationFrame(runGame);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Score Overlays */}
      <div className="absolute bottom-10 left-10 font-mono">
        <div className="text-[0.7rem] text-text-dim uppercase tracking-wider">Current_Score</div>
        <div className="text-2xl text-neon-cyan font-bold">{score.toLocaleString().padStart(7, '0')}</div>
      </div>
      
      <div className="absolute top-10 right-10 font-mono text-right">
        <div className="text-[0.7rem] text-text-dim uppercase tracking-wider">High_Score</div>
        <div className="text-2xl text-neon-yellow font-bold">{highScore.toLocaleString().padStart(7, '0')}</div>
      </div>

      <div className="relative">
        <div 
          className="grid bg-[#080808] border-2 border-neon-cyan shadow-[0_0_30px_rgba(0,243,255,0.2),inset_0_0_20px_rgba(0,243,255,0.1)]"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            width: '440px',
            height: '440px',
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(s => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`w-full h-full ${
                  isHead 
                    ? 'bg-white shadow-[0_0_12px_#fff] z-10' 
                    : isSnake 
                    ? 'bg-neon-cyan shadow-[0_0_8px_#00f3ff] rounded-[2px]' 
                    : isFood 
                    ? 'bg-neon-pink shadow-[0_0_12px_#ff00ff] rounded-full m-[2px]' 
                    : ''
                }`}
              />
            );
          })}
        </div>

        {(isPaused || isGameOver) && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-20">
            <div className="text-center space-y-6">
              {isGameOver ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="space-y-2"
                >
                  <h3 className="text-4xl font-black text-neon-pink uppercase italic tracking-tighter drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]">Game Over</h3>
                  <p className="text-text-dim font-mono text-sm">Final Score: {score}</p>
                </motion.div>
              ) : (
                <h3 className="text-2xl font-bold text-neon-cyan uppercase tracking-[0.3em] drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">Paused</h3>
              )}
              
              <button
                onClick={isGameOver ? resetGame : () => setIsPaused(false)}
                className="mx-auto flex items-center gap-2 px-10 py-3 bg-transparent border border-neon-pink text-neon-pink font-bold rounded-sm hover:bg-neon-pink hover:text-black transition-all shadow-[0_0_15px_rgba(255,0,255,0.2)] active:scale-95 uppercase tracking-widest text-xs"
              >
                {isGameOver ? <RotateCcw size={16} /> : <Play size={16} />}
                {isGameOver ? 'Reset System' : 'Resume Link'}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-10 right-10 text-text-dim/30 text-[9px] font-mono uppercase tracking-[0.3em]">
        Input: Arrows • Pause: Space
      </div>
    </div>
  );
};
