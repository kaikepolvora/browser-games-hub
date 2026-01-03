import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";

/**
 * Design Philosophy: Arcade Retrô Futurista
 * - Jogo simples de plataforma com visual neon
 * - Mecânicas clássicas: pular, coletar, evitar inimigos
 * - Canvas para renderização de gráficos
 * - Feedback visual com cores neon
 */

interface Player {
  x: number;
  y: number;
  width: number;
  height: number;
  velocityY: number;
  velocityX: number;
  isJumping: boolean;
}

interface Platform {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Collectible {
  x: number;
  y: number;
  width: number;
  height: number;
  collected: boolean;
}

interface Enemy {
  x: number;
  y: number;
  width: number;
  height: number;
  velocityX: number;
}

export default function PixelJump() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<"menu" | "playing" | "gameOver">(
    "menu"
  );
  const [score, setScore] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const gameStateRef = useRef({
    player: {
      x: 150,
      y: 300,
      width: 20,
      height: 20,
      velocityY: 0,
      velocityX: 0,
      isJumping: false,
    } as Player,
    platforms: [
      { x: 0, y: 400, width: 400, height: 20 },
      { x: 100, y: 320, width: 150, height: 20 },
      { x: 250, y: 240, width: 150, height: 20 },
      { x: 50, y: 160, width: 150, height: 20 },
      { x: 200, y: 80, width: 150, height: 20 },
    ] as Platform[],
    collectibles: [
      { x: 125, y: 280, width: 15, height: 15, collected: false },
      { x: 275, y: 200, width: 15, height: 15, collected: false },
      { x: 125, y: 120, width: 15, height: 15, collected: false },
      { x: 275, y: 40, width: 15, height: 15, collected: false },
    ] as Collectible[],
    enemies: [
      { x: 150, y: 350, width: 20, height: 20, velocityX: 2 },
      { x: 300, y: 270, width: 20, height: 20, velocityX: -2 },
    ] as Enemy[],
    score: 0,
    gameOver: false,
  });

  const keysPressed = useRef<{ [key: string]: boolean }>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  const startGame = () => {
    gameStateRef.current = {
      player: {
        x: 150,
        y: 300,
        width: 20,
        height: 20,
        velocityY: 0,
        velocityX: 0,
        isJumping: false,
      },
      platforms: [
        { x: 0, y: 400, width: 400, height: 20 },
        { x: 100, y: 320, width: 150, height: 20 },
        { x: 250, y: 240, width: 150, height: 20 },
        { x: 50, y: 160, width: 150, height: 20 },
        { x: 200, y: 80, width: 150, height: 20 },
      ],
      collectibles: [
        { x: 125, y: 280, width: 15, height: 15, collected: false },
        { x: 275, y: 200, width: 15, height: 15, collected: false },
        { x: 125, y: 120, width: 15, height: 15, collected: false },
        { x: 275, y: 40, width: 15, height: 15, collected: false },
      ],
      enemies: [
        { x: 150, y: 350, width: 20, height: 20, velocityX: 2 },
        { x: 300, y: 270, width: 20, height: 20, velocityX: -2 },
      ],
      score: 0,
      gameOver: false,
    };
    setScore(0);
    setGameState("playing");
  };

  useEffect(() => {
    if (gameState !== "playing") return;

    const gameLoop = setInterval(() => {
      const state = gameStateRef.current;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Update player position
      if (keysPressed.current["arrowleft"] || keysPressed.current["a"]) {
        state.player.velocityX = -5;
      } else if (keysPressed.current["arrowright"] || keysPressed.current["d"]) {
        state.player.velocityX = 5;
      } else {
        state.player.velocityX *= 0.8;
      }

      state.player.x += state.player.velocityX;
      state.player.velocityY += 0.3; // Gravity
      state.player.y += state.player.velocityY;

      // Wrap around screen
      if (state.player.x < 0) state.player.x = canvas.width;
      if (state.player.x > canvas.width) state.player.x = 0;

      // Check platform collision
      state.platforms.forEach((platform) => {
        if (
          state.player.velocityY > 0 &&
          state.player.y + state.player.height >= platform.y &&
          state.player.y + state.player.height <= platform.y + platform.height + 5 &&
          state.player.x + state.player.width > platform.x &&
          state.player.x < platform.x + platform.width
        ) {
          state.player.velocityY = -12;
          state.player.isJumping = true;
          if (soundEnabled) playSound();
        }
      });

      // Check collectible collision
      state.collectibles.forEach((collectible) => {
        if (!collectible.collected) {
          if (
            state.player.x < collectible.x + collectible.width &&
            state.player.x + state.player.width > collectible.x &&
            state.player.y < collectible.y + collectible.height &&
            state.player.y + state.player.height > collectible.y
          ) {
            collectible.collected = true;
            state.score += 10;
            setScore(state.score);
            if (soundEnabled) playCollectSound();
          }
        }
      });

      // Update enemies
      state.enemies.forEach((enemy) => {
        enemy.x += enemy.velocityX;
        if (enemy.x < 0 || enemy.x > canvas.width) {
          enemy.velocityX *= -1;
        }

        // Check enemy collision
        if (
          state.player.x < enemy.x + enemy.width &&
          state.player.x + state.player.width > enemy.x &&
          state.player.y < enemy.y + enemy.height &&
          state.player.y + state.player.height > enemy.y
        ) {
          state.gameOver = true;
          setGameState("gameOver");
        }
      });

      // Game over if fell
      if (state.player.y > canvas.height) {
        state.gameOver = true;
        setGameState("gameOver");
      }

      // Draw
      ctx.fillStyle = "#0A0E27";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw scanlines
      ctx.strokeStyle = "rgba(0, 217, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.height; i += 2) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw platforms
      ctx.fillStyle = "#9D4EDD";
      ctx.shadowColor = "#9D4EDD";
      ctx.shadowBlur = 10;
      state.platforms.forEach((platform) => {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
      });
      ctx.shadowBlur = 0;

      // Draw collectibles
      state.collectibles.forEach((collectible) => {
        if (!collectible.collected) {
          ctx.fillStyle = "#FFB703";
          ctx.shadowColor = "#FFB703";
          ctx.shadowBlur = 10;
          ctx.fillRect(
            collectible.x,
            collectible.y,
            collectible.width,
            collectible.height
          );
          ctx.shadowBlur = 0;
        }
      });

      // Draw enemies
      ctx.fillStyle = "#FF006E";
      ctx.shadowColor = "#FF006E";
      ctx.shadowBlur = 10;
      state.enemies.forEach((enemy) => {
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
      });
      ctx.shadowBlur = 0;

      // Draw player
      ctx.fillStyle = "#00D9FF";
      ctx.shadowColor = "#00D9FF";
      ctx.shadowBlur = 15;
      ctx.fillRect(
        state.player.x,
        state.player.y,
        state.player.width,
        state.player.height
      );
      ctx.shadowBlur = 0;
    }, 1000 / 60); // 60 FPS

    return () => clearInterval(gameLoop);
  }, [gameState, soundEnabled]);

  const playSound = () => {
    // Simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext ||
      (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 400;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.1
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  const playCollectSound = () => {
    const audioContext = new (window.AudioContext ||
      (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.15
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.15);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Game Info */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black neon-text text-accent">
            PIXEL JUMP
          </h2>
          <p className="text-sm font-mono text-muted-foreground">
            Pule entre plataformas e colete moedas
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black neon-text text-secondary">
            {score}
          </div>
          <p className="text-xs font-mono text-muted-foreground">PONTOS</p>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative bg-black border-2 border-accent rounded-sm overflow-hidden mb-4">
        <canvas
          ref={canvasRef}
          width={400}
          height={500}
          className="w-full border-2 border-accent"
        />

        {/* Menu Overlay */}
        {gameState === "menu" && (
          <div className="absolute inset-0 bg-background/90 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-3xl font-black neon-text text-accent mb-4">
                PIXEL JUMP
              </h3>
              <p className="text-sm font-mono text-muted-foreground mb-6">
                Use as setas ou WASD para se mover
                <br />
                Colete as moedas e evite os inimigos
              </p>
              <Button
                onClick={startGame}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold"
              >
                COMEÇAR
              </Button>
            </div>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === "gameOver" && (
          <div className="absolute inset-0 bg-background/90 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-3xl font-black neon-text text-secondary mb-2">
                GAME OVER
              </h3>
              <p className="text-2xl font-black neon-text text-accent mb-6">
                {score} PONTOS
              </p>
              <Button
                onClick={startGame}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                JOGAR NOVAMENTE
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
        <div>
          <p>⬅️ ➡️ ou A D - Mover</p>
          <p>Pule automaticamente ao tocar plataformas</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="text-muted-foreground hover:text-accent"
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
