// 2D Arcade Football physics and constants

export const VIRTUAL_WIDTH = 800;
export const VIRTUAL_HEIGHT = 400;
export const GROUND_Y = 350;

export const GOAL_WIDTH = 64;
export const GOAL_HEIGHT = 140;
export const POST_THICKNESS = 8;
export const GOAL_TOP_Y = GROUND_Y - GOAL_HEIGHT;

export const BALL_RADIUS = 12;
export const PLAYER_RADIUS = 26;

export const GRAVITY = 0.42;
export const BALL_BOUNCE = 0.74;
export const BALL_FRICTION = 0.988;

export interface Vec2 {
  x: number;
  y: number;
}

export interface Player {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isGrounded: boolean;
  score: number;
  name: string;
  isKicking: boolean;
  kickCooldown: number;
  facing: 1 | -1;
  color: string;
  accentColor: string;
}

export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  decay: number;
}

export interface GameState {
  player1: Player; // You
  player2: Player; // Anup (AI)
  ball: Ball;
  particles: Particle[];
  mode: "idle" | "playing" | "goal" | "gameover";
  winner: string | null;
  goalTimer: number;
  lastScorer: string | null;
}

export const createInitialState = (): GameState => ({
  player1: {
    x: 180,
    y: GROUND_Y - PLAYER_RADIUS,
    vx: 0,
    vy: 0,
    radius: PLAYER_RADIUS,
    isGrounded: true,
    score: 0,
    name: "YOU",
    isKicking: false,
    kickCooldown: 0,
    facing: 1,
    color: "#3b82f6", // Royal blue
    accentColor: "#60a5fa",
  },
  player2: {
    x: VIRTUAL_WIDTH - 180,
    y: GROUND_Y - PLAYER_RADIUS,
    vx: 0,
    vy: 0,
    radius: PLAYER_RADIUS,
    isGrounded: true,
    score: 0,
    name: "ANUP",
    isKicking: false,
    kickCooldown: 0,
    facing: -1,
    color: "#10b981", // Emerald accent
    accentColor: "#34d399",
  },
  ball: {
    x: VIRTUAL_WIDTH / 2,
    y: 160,
    vx: 0,
    vy: 0,
    radius: BALL_RADIUS,
    rotation: 0,
  },
  particles: [],
  mode: "idle",
  winner: null,
  goalTimer: 0,
  lastScorer: null,
});

export const resetPositionsAfterGoal = (state: GameState, servingSide: 1 | -1 = 1) => {
  state.player1.x = 180;
  state.player1.y = GROUND_Y - PLAYER_RADIUS;
  state.player1.vx = 0;
  state.player1.vy = 0;
  state.player1.isGrounded = true;

  state.player2.x = VIRTUAL_WIDTH - 180;
  state.player2.y = GROUND_Y - PLAYER_RADIUS;
  state.player2.vx = 0;
  state.player2.vy = 0;
  state.player2.isGrounded = true;

  state.ball.x = VIRTUAL_WIDTH / 2;
  state.ball.y = 170;
  state.ball.vx = servingSide * 1.5;
  state.ball.vy = -3.5;
};

// Spawn celebratory confetti particles upon goal
export const spawnGoalParticles = (x: number, y: number, colors: string[]): Particle[] => {
  const particles: Particle[] = [];
  const count = 48;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = 2.5 + Math.random() * 5.5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.5,
      color: colors[Math.floor(Math.random() * colors.length)] ?? "#ffffff",
      size: 3 + Math.random() * 4,
      alpha: 1,
      decay: 0.015 + Math.random() * 0.01,
    });
  }
  return particles;
};
