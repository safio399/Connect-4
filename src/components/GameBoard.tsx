import { Sparkles, Telescope } from 'lucide-react';

import { Cell } from '@/components/Cell';
import { cn } from '@/lib/utils';
import {
  type CellValue,
  type Coordinate,
  PLAYER_PROFILE,
  type Player,
} from '@/lib/types';

interface GameBoardProps {
  board: CellValue[][];
  winningCells: Coordinate[] | null;
  hoverColumn: number | null;
  hoverRow: number | null;
  currentPlayer: Player;
  lastMoveRow?: number;
  lastMoveCol?: number;
  recommendedColumn: number | null;
  hintsEnabled: boolean;
  disabled?: boolean;
  onColumnSelect: (col: number) => void;
  onColumnHover: (col: number | null) => void;
}

export const GameBoard = ({
  board,
  winningCells,
  hoverColumn,
  hoverRow,
  currentPlayer,
  lastMoveRow,
  lastMoveCol,
  recommendedColumn,
  hintsEnabled,
  disabled,
  onColumnSelect,
  onColumnHover,
}: GameBoardProps) => {
  const winningSignature = new Set(
    winningCells?.map((cell) => `${cell.row}-${cell.col}`) ?? [],
  );

  const handleClick = (col: number) => {
    if (disabled) return;
    onColumnSelect(col);
  };

  return (
    <div className="relative w-full">
      <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
        <span>{PLAYER_PROFILE[currentPlayer].label} to move</span>
        {hintsEnabled && recommendedColumn !== null && (
          <span className="flex items-center gap-1 text-cyan-200">
            <Sparkles className="h-3.5 w-3.5" />
            Column {recommendedColumn + 1}
          </span>
        )}
      </div>

      <div className="glass-panel rounded-[2.5rem] p-4 shadow-glow">
        <div className="grid grid-cols-7 gap-2">
          {board[0].map((_, colIndex) => (
            <button
              key={`header-${colIndex}`}
              type="button"
              onClick={() => handleClick(colIndex)}
              onMouseEnter={() => onColumnHover(colIndex)}
              onMouseLeave={() => onColumnHover(null)}
              disabled={disabled}
              className={cn(
                'relative flex flex-col items-center rounded-2xl border border-white/5 bg-slate-900/40 pb-2 pt-2 transition',
                hoverColumn === colIndex && 'bg-slate-800/60',
                recommendedColumn === colIndex &&
                  hintsEnabled &&
                  'ring-1 ring-cyan-400/60 shadow-[0_0_20px_rgba(56,189,248,0.45)]',
              )}
            >
              <div className="mb-2 text-[0.65rem] font-semibold text-slate-400">
                {colIndex + 1}
              </div>
              <div className="grid w-full grid-rows-6 gap-2">
                {board.map((row, rowIndex) => {
                  const coordKey = `${rowIndex}-${colIndex}`;
                  const isWinningCell = winningSignature.has(coordKey);
                  const isRecent =
                    rowIndex === lastMoveRow && colIndex === lastMoveCol;
                  const showGhost =
                    hoverColumn === colIndex && hoverRow === rowIndex && !row[colIndex];
                  return (
                    <Cell
                      key={coordKey}
                      value={board[rowIndex][colIndex]}
                      isWinning={isWinningCell}
                      isRecent={isRecent}
                      ghostOwner={showGhost ? currentPlayer : null}
                      highlight={
                        recommendedColumn === colIndex &&
                        hintsEnabled &&
                        rowIndex === hoverRow
                      }
                    />
                  );
                })}
              </div>
              {hintsEnabled && recommendedColumn === colIndex && (
                <div className="mt-2 flex items-center gap-1 rounded-full bg-cyan-500/10 px-3 py-1 text-[0.65rem] text-cyan-200">
                  <Telescope className="h-3 w-3" />
                  Recommended
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};



