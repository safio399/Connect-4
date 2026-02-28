import {
  BOARD_COLS,
  BOARD_ROWS,
  CONNECT_TARGET,
  type AnalysisSnapshot,
  type CellValue,
  type Coordinate,
  type EvaluationSnapshot,
  type MoveQuality,
  type Player,
  PLAYER_PROFILE,
} from './types';
import { formatScore } from './utils';

const DIRECTIONS: Coordinate[] = [
  { row: 0, col: 1 },
  { row: 1, col: 0 },
  { row: 1, col: 1 },
  { row: 1, col: -1 },
];

const MAX_SCORE = 120;

export const getOpponent = (player: Player): Player =>
  player === 'aurora' ? 'nebula' : 'aurora';

export const createEmptyBoard = (): CellValue[][] =>
  Array.from({ length: BOARD_ROWS }, () => Array<CellValue>(BOARD_COLS).fill(null));

export const cloneBoard = (board: CellValue[][]) => board.map((row) => [...row]);

export const getAvailableRow = (board: CellValue[][], column: number): number | null => {
  for (let row = BOARD_ROWS - 1; row >= 0; row -= 1) {
    if (!board[row][column]) {
      return row;
    }
  }

  return null;
};

export const listValidColumns = (board: CellValue[][]) =>
  Array.from({ length: BOARD_COLS }, (_, col) => col).filter(
    (col) => board[0][col] === null,
  );

export const applyMove = (
  board: CellValue[][],
  column: number,
  player: Player,
): { board: CellValue[][]; row: number } | null => {
  const row = getAvailableRow(board, column);

  if (row === null) {
    return null;
  }

  const next = cloneBoard(board);
  next[row][column] = player;

  return { board: next, row };
};

const inBounds = (row: number, col: number) =>
  row >= 0 && row < BOARD_ROWS && col >= 0 && col < BOARD_COLS;

export const checkWin = (board: CellValue[][], player: Player) => {
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      if (board[row][col] !== player) continue;

      for (const dir of DIRECTIONS) {
        let count = 1;

        for (let step = 1; step < CONNECT_TARGET; step += 1) {
          const r = row + dir.row * step;
          const c = col + dir.col * step;
          if (!inBounds(r, c) || board[r][c] !== player) {
            break;
          }
          count += 1;
        }

        if (count === CONNECT_TARGET) {
          return true;
        }
      }
    }
  }

  return false;
};

export const getWinner = (board: CellValue[][]): Player | null => {
  if (checkWin(board, 'aurora')) return 'aurora';
  if (checkWin(board, 'nebula')) return 'nebula';
  return null;
};

export const findWinningCells = (
  board: CellValue[][],
  player: Player,
): Coordinate[] | null => {
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      if (board[row][col] !== player) continue;
      for (const dir of DIRECTIONS) {
        const cells: Coordinate[] = [{ row, col }];

        for (let step = 1; step < CONNECT_TARGET; step += 1) {
          const r = row + dir.row * step;
          const c = col + dir.col * step;

          if (!inBounds(r, c) || board[r][c] !== player) {
            break;
          }
          cells.push({ row: r, col: c });
        }

        if (cells.length === CONNECT_TARGET) {
          return cells;
        }
      }
    }
  }

  return null;
};

export const isBoardFull = (board: CellValue[][]) =>
  listValidColumns(board).length === 0;

const evaluateWindow = (window: CellValue[], player: Player) => {
  const opponent = getOpponent(player);
  const countPlayer = window.filter((c) => c === player).length;
  const countOpponent = window.filter((c) => c === opponent).length;
  const emptySlots = window.filter((c) => c === null).length;
  let score = 0;

  if (countPlayer === 4) score += 1000;
  else if (countPlayer === 3 && emptySlots === 1) score += 50;
  else if (countPlayer === 2 && emptySlots === 2) score += 8;

  if (countOpponent === 3 && emptySlots === 1) score -= 60;
  if (countOpponent === 4) score -= 1000;

  return score;
};

export const evaluateBoardBase = (board: CellValue[][]) => {
  let score = 0;
  const centerColumn = Math.floor(BOARD_COLS / 2);
  const centerCount = board.reduce((acc, row) => acc + (row[centerColumn] === 'aurora' ? 1 : row[centerColumn] === 'nebula' ? -1 : 0), 0);
  score += centerCount * 8;

  const windows: CellValue[][] = [];

  // Horizontal windows
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col <= BOARD_COLS - 4; col += 1) {
      windows.push([board[row][col], board[row][col + 1], board[row][col + 2], board[row][col + 3]]);
    }
  }

  // Vertical
  for (let col = 0; col < BOARD_COLS; col += 1) {
    for (let row = 0; row <= BOARD_ROWS - 4; row += 1) {
      windows.push([board[row][col], board[row + 1][col], board[row + 2][col], board[row + 3][col]]);
    }
  }

  // Positive sloped diagonals
  for (let row = 0; row <= BOARD_ROWS - 4; row += 1) {
    for (let col = 0; col <= BOARD_COLS - 4; col += 1) {
      windows.push([
        board[row][col],
        board[row + 1][col + 1],
        board[row + 2][col + 2],
        board[row + 3][col + 3],
      ]);
    }
  }

  // Negative
  for (let row = 3; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col <= BOARD_COLS - 4; col += 1) {
      windows.push([
        board[row][col],
        board[row - 1][col + 1],
        board[row - 2][col + 2],
        board[row - 3][col + 3],
      ]);
    }
  }

  for (const window of windows) {
    score += evaluateWindow(window, 'aurora');
  }

  return Math.max(-MAX_SCORE, Math.min(MAX_SCORE, score));
};

export const evaluateRelative = (board: CellValue[][], perspective: Player) => {
  const base = evaluateBoardBase(board);
  return perspective === 'aurora' ? base : -base;
};

const minimax = (
  board: CellValue[][],
  depth: number,
  activePlayer: Player,
  perspective: Player,
  alpha = -Infinity,
  beta = Infinity,
): { score: number } => {
  const winner = getWinner(board);
  if (winner) {
    const value = winner === 'aurora' ? MAX_SCORE : -MAX_SCORE;
    return { score: perspective === 'aurora' ? value : -value };
  }

  if (depth === 0 || isBoardFull(board)) {
    return { score: evaluateRelative(board, perspective) };
  }

  const validColumns = listValidColumns(board);
  let bestScore = activePlayer === perspective ? -Infinity : Infinity;

  for (const column of validColumns) {
    const result = applyMove(board, column, activePlayer);
    if (!result) continue;
    const { board: nextBoard } = result;
    const child = minimax(
      nextBoard,
      depth - 1,
      getOpponent(activePlayer),
      perspective,
      alpha,
      beta,
    );

    if (activePlayer === perspective) {
      if (child.score > bestScore) {
        bestScore = child.score;
      }
      alpha = Math.max(alpha, child.score);
    } else {
      if (child.score < bestScore) {
        bestScore = child.score;
      }
      beta = Math.min(beta, child.score);
    }

    if (beta <= alpha) break;
  }

  return { score: bestScore };
};

const describeBestMove = (bestColumn: number | null, score: number) => {
  if (bestColumn === null) return 'Board is solved.';
  const prefix =
    score > 40
      ? 'Forcing line found'
      : score < -40
        ? 'Position under pressure'
        : 'Balanced idea detected';
  return `${prefix} · Column ${bestColumn + 1}`;
};

export const analyzePosition = (
  board: CellValue[][],
  player: Player,
  depth: number,
): AnalysisSnapshot => {
  const validColumns = listValidColumns(board);
  const columnScores: Record<number, number> = {};
  let bestScore = -Infinity;
  let bestColumn: number | null = null;

  for (const column of validColumns) {
    const moveResult = applyMove(board, column, player);
    if (!moveResult) continue;
    const { board: nextBoard } = moveResult;
    let columnScore: number;

    if (checkWin(nextBoard, player)) {
      columnScore = MAX_SCORE;
    } else {
      const opponent = getOpponent(player);
      const result = minimax(
        nextBoard,
        depth - 1,
        opponent,
        player,
        -Infinity,
        Infinity,
      );
      columnScore = result.score;
    }

    columnScores[column] = columnScore;
    if (columnScore > bestScore) {
      bestScore = columnScore;
      bestColumn = column;
    }
  }

  if (bestColumn === null) {
    return {
      bestColumn: null,
      bestScore: 0,
      columnScores: {},
      reason: 'Board locked.',
    };
  }

  return {
    bestColumn,
    bestScore,
    columnScores,
    reason: describeBestMove(bestColumn, bestScore),
  };
};

const clampScore = (score: number) => {
  if (score > MAX_SCORE) return MAX_SCORE;
  if (score < -MAX_SCORE) return -MAX_SCORE;
  return score;
};

export const getEvaluationSnapshot = (board: CellValue[][]): EvaluationSnapshot => {
  const score = clampScore(evaluateBoardBase(board));
  const normalized = (score + MAX_SCORE) / (2 * MAX_SCORE);
  const leader =
    score > 6 ? 'aurora' : score < -6 ? 'nebula' : 'even';
  const label =
    leader === 'even'
      ? 'Perfect equilibrium'
      : `${PLAYER_PROFILE[leader].label} pressing (+${formatScore(Math.abs(score))})`;

  return {
    dominance: score,
    leader,
    normalized,
    caption: label,
  };
};

const QUALITY_THRESHOLDS: { threshold: number; quality: MoveQuality }[] = [
  { threshold: 60, quality: 'brilliant' },
  { threshold: 25, quality: 'great' },
  { threshold: 10, quality: 'good' },
  { threshold: -10, quality: 'inaccurate' },
  { threshold: -35, quality: 'mistake' },
  { threshold: -1000, quality: 'blunder' },
];

const detectImmediateThreat = (board: CellValue[][], player: Player) => {
  for (const column of listValidColumns(board)) {
    const result = applyMove(board, column, player);
    if (!result) continue;
    if (checkWin(result.board, player)) {
      return column;
    }
  }
  return null;
};

const columnToHuman = (column: number | null) =>
  column === null ? '—' : `column ${column + 1}`;

export const classifyMove = (
  bestScore: number | null,
  actualScore: number | null,
): { quality: MoveQuality; delta: number } => {
  if (bestScore === null || actualScore === null) {
    return { quality: 'good', delta: 0 };
  }

  const delta = actualScore - bestScore;
  const entry = QUALITY_THRESHOLDS.find((item) => delta >= item.threshold);
  return { quality: entry?.quality ?? 'blunder', delta };
};

export const explainMove = ({
  quality,
  column,
  recommended,
  delta,
  boardAfterMove,
  player,
}: {
  quality: MoveQuality;
  column: number;
  recommended: number | null;
  delta: number;
  boardAfterMove: CellValue[][];
  player: Player;
}) => {
  const opponent = getOpponent(player);
  const threat = detectImmediateThreat(boardAfterMove, opponent);
  const swing = Math.abs(Math.round(delta));

  if (quality === 'brilliant') {
    return `Beautiful foresight! This forces attention on ${
      columnToHuman(column)
    } and keeps dual threats alive.`;
  }

  if (quality === 'great') {
    return `Solid execution — it preserves initiative and pressures ${
      columnToHuman(recommended)
    }.`;
  }

  if (quality === 'good') {
    return `Keeps the balance steady. ${
      recommended !== null && recommended !== column
        ? `The engine preferred ${columnToHuman(recommended)}, but this line is still playable.`
        : 'Continue reinforcing the center lanes.'
    }`;
  }

  if (threat !== null) {
    return `This move opened a direct threat for ${PLAYER_PROFILE[opponent].label} in ${columnToHuman(threat)}.`;
  }

  if (quality === 'inaccurate') {
    return `A small slip (${swing} eval pts) — ${columnToHuman(recommended)} kept more pressure.`;
  }

  if (quality === 'mistake') {
    return `This allowed ${PLAYER_PROFILE[opponent].label} to activate vertical pressure in ${columnToHuman(
      column,
    )} (−${swing}).`;
  }

  return `Severe oversight: ${columnToHuman(
    recommended,
  )} was winning. Re-evaluate the tactical motifs in this column (−${swing}).`;
};


