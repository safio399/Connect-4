import { History } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { MOVE_QUALITY_META, type MoveRecord } from '@/lib/types';

interface HistoryPanelProps {
  history: MoveRecord[];
  onJump: (index: number) => void;
}

export const HistoryPanel = ({ history, onJump }: HistoryPanelProps) => {
  if (!history.length) {
    return (
      <div className="glass-panel rounded-3xl p-5">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
          <History className="h-4 w-4" />
          Timeline
        </div>
        <p className="mt-3 text-sm text-slate-400">Your move history will appear here.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel flex h-full flex-col rounded-3xl p-5">
      <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
        <History className="h-4 w-4" />
        Timeline
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto pr-2">
        {history.map((move, index) => {
          const meta = MOVE_QUALITY_META[move.quality];
          return (
            <div
              key={move.id}
              className="rounded-2xl border border-white/5 bg-slate-900/60 p-3 text-sm text-slate-200"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">#{index + 1}</span>
                <span className="text-xs text-slate-400">
                  Col {move.column + 1}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span>{meta.emoji}</span>
                <span className="text-slate-300">{meta.label}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{move.explanation}</p>
              <Button
                variant="ghost"
                size="sm"
                className="mt-3 text-xs text-cyan-200"
                onClick={() => onJump(index)}
              >
                Replay position
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};



