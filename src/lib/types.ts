export const BOARD_ROWS = 6;
export const BOARD_COLS = 7;
export const CONNECT_TARGET = 4;

export type Player = 'aurora' | 'nebula';

export type CellValue = Player | null;

export type GameMode = 'pvp' | 'ai';

export interface Coordinate {
  row: number;
  col: number;
}

export type MoveQuality =
  | 'brilliant'
  | 'great'
  | 'good'
  | 'inaccurate'
  | 'mistake'
  | 'blunder';

export interface MoveRecord {
  id: string;
  player: Player;
  column: number;
  row: number;
  board: CellValue[][];
  quality: MoveQuality;
  explanation: string;
  delta: number;
  scoreAfter: number;
  createdAt: number;
}

export interface AnalysisSnapshot {
  bestColumn: number | null;
  bestScore: number;
  columnScores: Record<number, number>;
  reason: string;
}

export interface EvaluationSnapshot {
  dominance: number;
  leader: Player | 'even';
  normalized: number;
  caption: string;
}

export interface StockfishLikeInsight {
  recommendedColumn: number | null;
  recommendedScore: number;
  actualScore: number;
  quality: MoveQuality;
  explanation: string;
}

export interface GameMeta {
  mode: GameMode;
  hintsEnabled: boolean;
  aiDepth: 3 | 4 | 5;
}

export interface PlayerProfile {
  label: string;
  accent: string;
  disc: string;
  glow: string;
  gradient: string;
}

export const PLAYER_PROFILE: Record<Player, PlayerProfile> = {
  aurora: {
    label: 'Aurora',
    accent: 'text-rose-200',
    disc: 'from-neon-red via-rose-500 to-orange-400',
    glow: 'shadow-[0_0_30px_rgba(248,113,113,0.45)]',
    gradient: 'from-rose-500/90 to-orange-400/80',
  },
  nebula: {
    label: 'Nebula',
    accent: 'text-sky-200',
    disc: 'from-sky-400 via-cyan-400 to-blue-500',
    glow: 'shadow-[0_0_30px_rgba(56,189,248,0.45)]',
    gradient: 'from-sky-400/90 to-cyan-300/80',
  },
};

export const MOVE_QUALITY_META: Record<
  MoveQuality,
  { label: string; emoji: string; tone: string; badge: string }
> = {
  brilliant: {
    label: 'Brilliant',
    emoji: '⭐',
    tone: 'text-yellow-200',
    badge: 'bg-yellow-500/10 text-yellow-200 border-yellow-500/30',
  },
  great: {
    label: 'Great',
    emoji: '✅',
    tone: 'text-emerald-200',
    badge: 'bg-emerald-500/10 text-emerald-200 border-emerald-500/30',
  },
  good: {
    label: 'Good',
    emoji: '🙂',
    tone: 'text-sky-200',
    badge: 'bg-sky-500/10 text-sky-200 border-sky-500/30',
  },
  inaccurate: {
    label: 'Inaccurate',
    emoji: '⚠️',
    tone: 'text-amber-200',
    badge: 'bg-amber-500/10 text-amber-200 border-amber-500/30',
  },
  mistake: {
    label: 'Mistake',
    emoji: '❌',
    tone: 'text-red-200',
    badge: 'bg-red-500/10 text-red-200 border-red-500/30',
  },
  blunder: {
    label: 'Blunder',
    emoji: '💀',
    tone: 'text-fuchsia-200',
    badge: 'bg-fuchsia-500/10 text-fuchsia-200 border-fuchsia-500/30',
  },
};



