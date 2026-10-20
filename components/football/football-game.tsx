"use client";

import { useTheme } from "next-themes";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Volume2Icon, VolumeXIcon, RotateCcwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  BALL_BOUNCE,
  BALL_FRICTION,
  BALL_RADIUS,
  createInitialState,
  GOAL_HEIGHT,
  GOAL_TOP_Y,
  GOAL_WIDTH,
  GRAVITY,
  GROUND_Y,
  PLAYER_RADIUS,
  POST_THICKNESS,
  resetPositionsAfterGoal,
  spawnGoalParticles,
  VIRTUAL_HEIGHT,
  VIRTUAL_WIDTH,
  type GameState,
} from "./physics";
import { sound } from "./sound";

interface FootballGameProps {
  onClose?: () => void;
  isModal?: boolean;
}

export const FootballGame: React.FC<FootballGameProps> = ({ onClose, isModal = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<GameState>(createInitialState());

  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [scores, setScores] = useState({ p1: 0, p2: 0 });
  const [matchStatus, setMatchStatus] = useState<"idle" | "playing" | "goal" | "gameover">("idle");
  const [winnerName, setWinnerName] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Active inputs
  const keysRef = useRef<{
    left: boolean;
    right: boolean;
    jump: boolean;
    kick: boolean;
  }>({
    left: false,
    right: false,
    jump: false,
    kick: false,
  });

  // Sound toggle handler
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
    if (next) sound.playKick();
  };

  // Detect touch screens
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouchDevice(
        "ontouchstart" in window || navigator.maxTouchPoints > 0 || window.matchMedia("(pointer: coarse)").matches
      );
    }
  }, []);

  // Keyboard handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if typing in inputs
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;

      const keys = keysRef.current;
      if (e.code === "ArrowLeft" || e.code === "KeyA") {
        keys.left = true;
        e.preventDefault();
      } else if (e.code === "ArrowRight" || e.code === "KeyD") {
        keys.right = true;
        e.preventDefault();
      } else if (e.code === "ArrowUp" || e.code === "KeyW") {
        keys.jump = true;
        e.preventDefault();
      } else if (e.code === "Space" || e.code === "KeyX") {
        keys.kick = true;
        e.preventDefault();
      } else if (e.code === "KeyR") {
        restartGame();
      } else if (e.code === "Escape" && onClose) {
        onClose();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keys = keysRef.current;
      if (e.code === "ArrowLeft" || e.code === "KeyA") {
        keys.left = false;
      } else if (e.code === "ArrowRight" || e.code === "KeyD") {
        keys.right = false;
      } else if (e.code === "ArrowUp" || e.code === "KeyW") {
        keys.jump = false;
      } else if (e.code === "Space" || e.code === "KeyX") {
        keys.kick = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [onClose]);

  const restartGame = useCallback(() => {
    const state = createInitialState();
    state.mode = "playing";
    stateRef.current = state;
    setScores({ p1: 0, p2: 0 });
    setMatchStatus("playing");
    setWinnerName(null);
  }, []);

  // Start match
  const handleStartKickoff = () => {
    const state = stateRef.current;
    state.mode = "playing";
    setMatchStatus("playing");
    sound.playGoal();
  };

  // Main game animation & physics loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const gameLoop = () => {
      const state = stateRef.current;
      const { p1, p2, ball } = {
        p1: state.player1,
        p2: state.player2,
        ball: state.ball,
      };

      // 1. UPDATE PHYSICS (if playing or goal transition)
      if (state.mode === "playing" || state.mode === "goal") {
        // --- Player 1 (You) Movement ---
        const moveSpeed = 4.2;
        const jumpSpeed = -10.5;

        if (keysRef.current.left) {
          p1.vx = -moveSpeed;
        } else if (keysRef.current.right) {
          p1.vx = moveSpeed;
        } else {
          p1.vx *= 0.72; // damping
        }

        if (keysRef.current.jump && p1.isGrounded) {
          p1.vy = jumpSpeed;
          p1.isGrounded = false;
          sound.playBounce();
        }

        // Apply kick state
        if (keysRef.current.kick && p1.kickCooldown <= 0) {
          p1.isKicking = true;
          p1.kickCooldown = 18; // frames
        } else if (p1.kickCooldown > 0) {
          p1.kickCooldown--;
          if (p1.kickCooldown < 10) p1.isKicking = false;
        }

        // --- Player 2 (Anup AI) Movement ---
        // AI tracks ball when in right half; defends goal when close
        const aiTargetX = ball.x > VIRTUAL_WIDTH * 0.4 ? ball.x + 18 : VIRTUAL_WIDTH - 150;
        const aiDistX = aiTargetX - p2.x;

        if (Math.abs(aiDistX) > 8) {
          p2.vx = Math.sign(aiDistX) * 3.6;
        } else {
          p2.vx *= 0.7;
        }

        // AI Jump: jump if ball is high and threatening or within header range
        const ballDistToAnup = Math.hypot(ball.x - p2.x, ball.y - p2.y);
        if (
          p2.isGrounded &&
          ((ball.x > VIRTUAL_WIDTH * 0.55 && ball.y < GROUND_Y - 40 && ballDistToAnup < 110) ||
            (ball.vx > 3 && ball.x > VIRTUAL_WIDTH - 240 && ball.y < GROUND_Y - 30))
        ) {
          p2.vy = jumpSpeed * 0.96;
          p2.isGrounded = false;
        }

        // AI Kick: kick when ball is in front of Anup
        if (ballDistToAnup < PLAYER_RADIUS + BALL_RADIUS + 22 && ball.x < p2.x && p2.kickCooldown <= 0) {
          p2.isKicking = true;
          p2.kickCooldown = 22;
        } else if (p2.kickCooldown > 0) {
          p2.kickCooldown--;
          if (p2.kickCooldown < 12) p2.isKicking = false;
        }

        // Gravity & Position updates for players
        [p1, p2].forEach((p, idx) => {
          p.vy += GRAVITY;
          p.x += p.vx;
          p.y += p.vy;

          // Ground collision
          if (p.y >= GROUND_Y - p.radius) {
            p.y = GROUND_Y - p.radius;
            p.vy = 0;
            p.isGrounded = true;
          }

          // Wall / Post boundaries
          const minX = GOAL_WIDTH + p.radius;
          const maxX = VIRTUAL_WIDTH - GOAL_WIDTH - p.radius;
          if (p.x < minX) {
            p.x = minX;
            p.vx = 0;
          }
          if (p.x > maxX) {
            p.x = maxX;
            p.vx = 0;
          }

          // Restrict players to their general halves (soft invisible midfield buffer)
          if (idx === 0 && p.x > VIRTUAL_WIDTH * 0.68) {
            p.x = VIRTUAL_WIDTH * 0.68;
            p.vx = 0;
          }
          if (idx === 1 && p.x < VIRTUAL_WIDTH * 0.32) {
            p.x = VIRTUAL_WIDTH * 0.32;
            p.vx = 0;
          }
        });

        // --- Ball Physics ---
        ball.vy += GRAVITY * 0.72; // slight floatiness for fun arcade play
        ball.vx *= BALL_FRICTION;
        ball.vy *= BALL_FRICTION;

        ball.x += ball.vx;
        ball.y += ball.vy;
        ball.rotation += ball.vx * 0.05;

        // Ground collision
        if (ball.y >= GROUND_Y - ball.radius) {
          ball.y = GROUND_Y - ball.radius;
          ball.vy = -ball.vy * BALL_BOUNCE;
          if (Math.abs(ball.vy) < 1) ball.vy = 0;
          if (Math.abs(ball.vy) > 2) sound.playBounce();
        }

        // Ceiling collision
        if (ball.y <= ball.radius + 10) {
          ball.y = ball.radius + 10;
          ball.vy = Math.abs(ball.vy) * 0.8;
        }

        // Goal Post Collisions (Left and Right Crossbars)
        const checkCrossbar = (postX: number) => {
          const dx = ball.x - postX;
          const dy = ball.y - GOAL_TOP_Y;
          const dist = Math.hypot(dx, dy);
          if (dist < ball.radius + POST_THICKNESS) {
            const angle = Math.atan2(dy, dx);
            ball.vx = Math.cos(angle) * (Math.abs(ball.vx) + 4) * 0.9;
            ball.vy = Math.sin(angle) * 6;
            sound.playCrossbar();
          }
        };
        checkCrossbar(GOAL_WIDTH);
        checkCrossbar(VIRTUAL_WIDTH - GOAL_WIDTH);

        // Player to Ball Collisions (Player 1 & 2)
        [p1, p2].forEach((p, idx) => {
          const dx = ball.x - p.x;
          const dy = ball.y - p.y;
          const dist = Math.hypot(dx, dy);
          const minDist = p.radius + ball.radius;

          if (dist < minDist) {
            // Overlap resolution
            const overlap = minDist - dist;
            const nx = dx / (dist || 1);
            const ny = dy / (dist || 1);

            ball.x += nx * overlap;
            ball.y += ny * overlap;

            // Base impulse from player velocity + normal
            let impulseX = nx * 5.5 + p.vx * 0.75;
            let impulseY = ny * 5.5 + p.vy * 0.65;

            // If player is kicking, add massive explosive kick vector!
            if (p.isKicking) {
              const forwardDir = idx === 0 ? 1 : -1;
              impulseX = forwardDir * (9.5 + Math.random() * 2.5);
              impulseY = -6.5 - Math.random() * 2.5;
              sound.playKick();
            } else {
              sound.playBounce();
            }

            ball.vx = impulseX;
            ball.vy = impulseY;
          }
        });

        // --- Goal Detection ---
        // Left goal net: ball inside x <= GOAL_WIDTH & y > GOAL_TOP_Y
        if (state.mode === "playing") {
          // Check Goal for Player 2 (Anup scores on Left)
          if (ball.x <= GOAL_WIDTH - 4 && ball.y > GOAL_TOP_Y) {
            state.player2.score++;
            triggerGoal("ANUP", 1);
          }
          // Check Goal for Player 1 (You score on Right)
          else if (ball.x >= VIRTUAL_WIDTH - GOAL_WIDTH + 4 && ball.y > GOAL_TOP_Y) {
            state.player1.score++;
            triggerGoal("YOU", -1);
          }
          // Outer Left / Right Back Net Walls
          else if (ball.x < ball.radius) {
            ball.x = ball.radius;
            ball.vx = -ball.vx * 0.5;
          } else if (ball.x > VIRTUAL_WIDTH - ball.radius) {
            ball.x = VIRTUAL_WIDTH - ball.radius;
            ball.vx = -ball.vx * 0.5;
          }
        }

        // Goal timeout handling
        if (state.mode === "goal") {
          state.goalTimer--;
          if (state.goalTimer <= 0) {
            if (p1.score >= 3 || p2.score >= 3) {
              state.mode = "gameover";
              const winner = p1.score >= 3 ? "YOU" : "ANUP";
              state.winner = winner;
              setMatchStatus("gameover");
              setWinnerName(winner);
            } else {
              state.mode = "playing";
              setMatchStatus("playing");
              resetPositionsAfterGoal(state, state.lastScorer === "YOU" ? -1 : 1);
            }
          }
        }
      }

      // Update Particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.15; // particle gravity
        pt.alpha -= pt.decay;
        if (pt.alpha <= 0) {
          state.particles.splice(i, 1);
        }
      }

      // 2. RENDER CANVAS
      renderFrame(ctx, state, isDark);

      animId = requestAnimationFrame(gameLoop);
    };

    const triggerGoal = (scorer: string, nextServingDir: 1 | -1) => {
      const state = stateRef.current;
      state.mode = "goal";
      state.goalTimer = 110; // ~1.8 seconds of celebration
      state.lastScorer = scorer;
      setMatchStatus("goal");
      setScores({
        p1: state.player1.score,
        p2: state.player2.score,
      });
      sound.playGoal();

      const goalX = scorer === "YOU" ? VIRTUAL_WIDTH - GOAL_WIDTH : GOAL_WIDTH;
      state.particles = spawnGoalParticles(goalX, GOAL_TOP_Y + 40, [
        "#3b82f6",
        "#10b981",
        "#f59e0b",
        "#ffffff",
      ]);
    };

    animId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animId);
  }, [isDark]);

  // Clean canvas drawing routine
  const renderFrame = (ctx: CanvasRenderingContext2D, state: GameState, dark: boolean) => {
    ctx.clearRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

    // Color definitions based on theme
    const bgSky = dark ? "#0a0c10" : "#f8fafc";
    const bgPitch = dark ? "#0d1813" : "#edf5ef";
    const chalkColor = dark ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.1)";
    const netColor = dark ? "rgba(255, 255, 255, 0.22)" : "rgba(0, 0, 0, 0.18)";
    const postColor = dark ? "#e4e4e7" : "#52525b";
    const ballColor = "#ffffff";
    const ballPatternColor = dark ? "#18181b" : "#3f3f46";

    // 1. Sky / Stadium Background
    ctx.fillStyle = bgSky;
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

    // Subtle crowd lights / pixel fans pattern at top
    ctx.fillStyle = dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)";
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, GROUND_Y - GOAL_HEIGHT - 30);

    // 2. Pitch / Grass
    ctx.fillStyle = bgPitch;
    ctx.fillRect(0, GROUND_Y - 20, VIRTUAL_WIDTH, VIRTUAL_HEIGHT - (GROUND_Y - 20));

    // Ground baseline
    ctx.strokeStyle = dark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(VIRTUAL_WIDTH, GROUND_Y);
    ctx.stroke();

    // 3. Chalk Lines
    ctx.strokeStyle = chalkColor;
    ctx.lineWidth = 2.5;

    // Midfield Line
    ctx.beginPath();
    ctx.moveTo(VIRTUAL_WIDTH / 2, GROUND_Y);
    ctx.lineTo(VIRTUAL_WIDTH / 2, GROUND_Y - 140);
    ctx.stroke();

    // Center Circle
    ctx.beginPath();
    ctx.arc(VIRTUAL_WIDTH / 2, GROUND_Y, 60, Math.PI, 0, false);
    ctx.stroke();

    // Penalty Areas (Left & Right)
    ctx.strokeRect(0, GROUND_Y - 120, 140, 120);
    ctx.strokeRect(VIRTUAL_WIDTH - 140, GROUND_Y - 120, 140, 120);

    // 4. Goals & Nets
    const drawGoal = (x: number, isLeft: boolean) => {
      // Net mesh
      ctx.strokeStyle = netColor;
      ctx.lineWidth = 1;
      const netX = isLeft ? 0 : VIRTUAL_WIDTH - GOAL_WIDTH;
      for (let nx = netX; nx <= netX + GOAL_WIDTH; nx += 10) {
        ctx.beginPath();
        ctx.moveTo(nx, GOAL_TOP_Y);
        ctx.lineTo(nx, GROUND_Y);
        ctx.stroke();
      }
      for (let ny = GOAL_TOP_Y; ny <= GROUND_Y; ny += 10) {
        ctx.beginPath();
        ctx.moveTo(netX, ny);
        ctx.lineTo(netX + GOAL_WIDTH, ny);
        ctx.stroke();
      }

      // Goal Frame & Posts
      ctx.strokeStyle = postColor;
      ctx.lineWidth = POST_THICKNESS;
      ctx.lineCap = "round";

      ctx.beginPath();
      if (isLeft) {
        ctx.moveTo(0, GOAL_TOP_Y);
        ctx.lineTo(GOAL_WIDTH, GOAL_TOP_Y);
        ctx.lineTo(GOAL_WIDTH, GROUND_Y);
      } else {
        ctx.moveTo(VIRTUAL_WIDTH, GOAL_TOP_Y);
        ctx.lineTo(VIRTUAL_WIDTH - GOAL_WIDTH, GOAL_TOP_Y);
        ctx.lineTo(VIRTUAL_WIDTH - GOAL_WIDTH, GROUND_Y);
      }
      ctx.stroke();
    };

    drawGoal(0, true);
    drawGoal(VIRTUAL_WIDTH - GOAL_WIDTH, false);

    // 5. Draw Players
    const drawPlayer = (p: typeof state.player1, isYou: boolean) => {
      ctx.save();
      ctx.translate(p.x, p.y);

      // Player shadow
      ctx.fillStyle = dark ? "rgba(0,0,0,0.35)" : "rgba(0,0,0,0.08)";
      ctx.beginPath();
      ctx.ellipse(0, GROUND_Y - p.y, p.radius * 0.9, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body Capsule / Circle
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();

      // Border contour
      ctx.strokeStyle = dark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.25)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Jersey Accent Stripe
      ctx.fillStyle = p.accentColor;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius - 4, Math.PI * 0.2, Math.PI * 0.8, false);
      ctx.fill();

      // Eye / Face direction
      const eyeX = p.facing * 10;
      const eyeY = -6;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#18181b";
      ctx.beginPath();
      ctx.arc(eyeX + p.facing * 2, eyeY, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Kick Leg / Boot Animation
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      if (p.isKicking) {
        ctx.moveTo(0, p.radius - 4);
        ctx.lineTo(p.facing * (p.radius + 14), p.radius - 2);
      } else {
        ctx.moveTo(0, p.radius - 4);
        ctx.lineTo(p.facing * 8, p.radius + 4);
      }
      ctx.stroke();

      // Player Label on top
      ctx.font = "600 11px var(--font-geist, sans-serif)";
      ctx.textAlign = "center";
      ctx.fillStyle = dark ? "#d4d4d8" : "#3f3f46";
      ctx.fillText(isYou ? "YOU" : "ANUP", 0, -p.radius - 8);

      ctx.restore();
    };

    drawPlayer(state.player1, true);
    drawPlayer(state.player2, false);

    // 6. Draw Ball
    const { ball } = state;
    ctx.save();
    ctx.translate(ball.x, ball.y);
    ctx.rotate(ball.rotation);

    // Ball shadow on ground
    const ballDistGround = GROUND_Y - ball.y;
    const shadowScale = Math.max(0.2, 1 - ballDistGround / 240);
    ctx.fillStyle = dark ? "rgba(0,0,0,0.35)" : "rgba(0,0,0,0.08)";
    ctx.beginPath();
    ctx.ellipse(0, ballDistGround, ball.radius * shadowScale, 4 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ball sphere
    ctx.fillStyle = ballColor;
    ctx.beginPath();
    ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = dark ? "#27272a" : "#71717a";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Classic pentagon geometric pattern
    ctx.fillStyle = ballPatternColor;
    for (let a = 0; a < 5; a++) {
      const angle = (Math.PI * 2 * a) / 5;
      const px = Math.cos(angle) * (ball.radius * 0.45);
      const py = Math.sin(angle) * (ball.radius * 0.45);
      ctx.beginPath();
      ctx.arc(px, py, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 7. Draw Goal Confetti Particles
    state.particles.forEach((pt) => {
      ctx.save();
      ctx.globalAlpha = pt.alpha;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 8. Overlays (Goal Banner & Match State)
    if (state.mode === "goal") {
      ctx.save();
      ctx.fillStyle = dark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.7)";
      ctx.fillRect(0, 80, VIRTUAL_WIDTH, 70);

      ctx.font = "800 34px var(--font-geist, sans-serif)";
      ctx.textAlign = "center";
      ctx.fillStyle = state.lastScorer === "YOU" ? "#3b82f6" : "#10b981";
      ctx.fillText(`GOAL! ${state.lastScorer} SCORES!`, VIRTUAL_WIDTH / 2, 126);
      ctx.restore();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full select-none overflow-hidden rounded-xl border border-border bg-card shadow-sm ${
        isModal ? "p-4 sm:p-6" : "p-3 sm:p-4"
      }`}
    >
      {/* Top Header / Scoreboard Bar */}
      <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
        {/* Left: Player 1 (You) */}
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-blue-500 shadow-sm" />
          <span className="font-mono text-sm font-semibold tracking-wider">YOU</span>
          <span className="rounded bg-muted px-2 py-0.5 font-mono text-lg font-bold text-foreground">
            {scores.p1}
          </span>
        </div>

        {/* Center: First to 3 Target */}
        <div className="flex flex-col items-center">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            First to 3
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {matchStatus === "playing" ? "MATCH LIVE" : matchStatus === "gameover" ? "FULL TIME" : "READY"}
          </span>
        </div>

        {/* Right: Player 2 (Anup) + Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded bg-muted px-2 py-0.5 font-mono text-lg font-bold text-foreground">
              {scores.p2}
            </span>
            <span className="font-mono text-sm font-semibold tracking-wider">ANUP</span>
            <span className="h-3 w-3 rounded-full bg-emerald-500 shadow-sm" />
          </div>

          <div className="ml-2 flex items-center gap-1 border-l border-border pl-2">
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={toggleSound}
              title={soundEnabled ? "Mute sound" : "Enable sound"}
              className="text-muted-foreground hover:text-foreground"
            >
              {soundEnabled ? <Volume2Icon className="h-4 w-4" /> : <VolumeXIcon className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={restartGame}
              title="Restart Match"
              className="text-muted-foreground hover:text-foreground"
            >
              <RotateCcwIcon className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-lg border border-border bg-muted/40">
        <canvas
          ref={canvasRef}
          width={VIRTUAL_WIDTH}
          height={VIRTUAL_HEIGHT}
          className="h-full w-full object-contain"
        />

        {/* Overlay: Kick-off Button when Idle */}
        {matchStatus === "idle" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm transition-all">
            <div className="space-y-2 text-center">
              <h3 className="font-sans text-xl font-bold tracking-tight sm:text-2xl">
                Ready for Kick-Off?
              </h3>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Play a quick 1v1 football match against Anup AI. First to 3 wins!
              </p>
            </div>
            <Button
              onClick={handleStartKickoff}
              size="lg"
              className="mt-4 gap-2 font-mono text-sm tracking-wide shadow-md"
            >
              ⚽ Start Match
            </Button>
          </div>
        )}

        {/* Overlay: Game Over Screen */}
        {matchStatus === "gameover" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/85 backdrop-blur-sm transition-all">
            <div className="space-y-2 text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Match Result
              </span>
              <h3 className="font-sans text-2xl font-black tracking-tight sm:text-3xl">
                {winnerName === "YOU" ? "🎉 Victory! You Won!" : "Anup Defended the Pitch!"}
              </h3>
              <p className="font-mono text-sm text-muted-foreground">
                Final Score: You {scores.p1} - {scores.p2} Anup
              </p>
            </div>
            <Button
              onClick={restartGame}
              size="default"
              className="mt-4 gap-2 font-mono text-sm shadow-md"
            >
              <RotateCcwIcon className="h-4 w-4" /> Play Again
            </Button>
          </div>
        )}
      </div>

      {/* Controls Bar / Mobile Virtual D-Pad */}
      <div className="mt-3">
        {/* Mobile / Touch Screen Controls (Always available on mobile viewports & touch devices) */}
        <div className="flex flex-col gap-2 md:hidden">
          <div className="grid grid-cols-2 gap-3 pt-1">
            {/* Left Thumb: Directional */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex h-11 flex-1 items-center justify-center rounded-lg border border-border bg-muted/70 text-sm font-semibold active:bg-accent select-none touch-none"
                onPointerDown={(e) => {
                  e.preventDefault();
                  keysRef.current.left = true;
                }}
                onPointerUp={(e) => {
                  e.preventDefault();
                  keysRef.current.left = false;
                }}
                onPointerLeave={() => {
                  keysRef.current.left = false;
                }}
              >
                ◀ Left
              </button>
              <button
                type="button"
                className="flex h-11 flex-1 items-center justify-center rounded-lg border border-border bg-muted/70 text-sm font-semibold active:bg-accent select-none touch-none"
                onPointerDown={(e) => {
                  e.preventDefault();
                  keysRef.current.right = true;
                }}
                onPointerUp={(e) => {
                  e.preventDefault();
                  keysRef.current.right = false;
                }}
                onPointerLeave={() => {
                  keysRef.current.right = false;
                }}
              >
                Right ▶
              </button>
            </div>

            {/* Right Thumb: Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex h-11 flex-1 items-center justify-center rounded-lg border border-border bg-muted/70 text-sm font-semibold active:bg-accent select-none touch-none"
                onPointerDown={(e) => {
                  e.preventDefault();
                  keysRef.current.jump = true;
                }}
                onPointerUp={(e) => {
                  e.preventDefault();
                  keysRef.current.jump = false;
                }}
                onPointerLeave={() => {
                  keysRef.current.jump = false;
                }}
              >
                ▲ Jump
              </button>
              <button
                type="button"
                className="flex h-11 flex-1 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-sm font-bold text-emerald-500 active:bg-emerald-500/30 select-none touch-none"
                onPointerDown={(e) => {
                  e.preventDefault();
                  keysRef.current.kick = true;
                }}
                onPointerUp={(e) => {
                  e.preventDefault();
                  keysRef.current.kick = false;
                }}
                onPointerLeave={() => {
                  keysRef.current.kick = false;
                }}
              >
                ⚽ Kick
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Keyboard Guide */}
        <div className="hidden md:flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">A</kbd> /{" "}
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">D</kbd> Move
            </span>
            <span>
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">W</kbd> Jump
            </span>
            <span>
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">Space</kbd> /{" "}
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">X</kbd> Kick
            </span>
          </div>
          <div className="font-mono text-[11px]">
            <kbd className="rounded border bg-muted px-1.5 py-0.5">R</kbd> Restart
          </div>
        </div>
      </div>
    </div>
  );
};
