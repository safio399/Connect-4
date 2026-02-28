import type { Key } from 'react';

import { cn } from '@/lib/utils';
import { PLAYER_PROFILE, type CellValue, type Player } from '@/lib/types';

interface CellProps {
  key?: Key;
  value: CellValue;
  isWinning?: boolean;
  isRecent?: boolean;
  ghostOwner?: Player | null;
  highlight?: boolean;
}

export const Cell = ({
  value,
  isWinning,
  isRecent,
  ghostOwner,
  highlight,
}: CellProps) => {
  return (
    <div
      className={cn(
        'relative aspect-square p-1 transition',
        highlight ? 'scale-[1.03]' : 'scale-100',
      )}
    >
      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-slate-900/50 shadow-inner">
        {value && (
          <div
            className={cn(
              'h-[78%] w-[78%] rounded-full border border-white/5 bg-gradient-to-br',
              'flex items-center justify-center text-xs font-semibold uppercase tracking-widest text-white/70',
              isRecent ? 'disc-drop' : 'transition-transform duration-300',
              PLAYER_PROFILE[value].glow,
              PLAYER_PROFILE[value].gradient,
              isWinning && 'ring-2 ring-yellow-300/80 shadow-[0_0_35px_rgba(251,191,36,0.6)]',
            )}
          />
        )}

        {!value && ghostOwner && (
          <div
            className={cn(
              'h-[72%] w-[72%] rounded-full border-2 border-dashed opacity-50',
              ghostOwner === 'aurora'
                ? 'border-rose-300/70'
                : 'border-sky-300/70',
            )}
          />
        )}
      </div>
    </div>
  );
};


