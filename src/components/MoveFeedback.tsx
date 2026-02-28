import { MOVE_QUALITY_META, type MoveRecord } from '@/lib/types';

interface MoveFeedbackProps {
  lastMove: MoveRecord | null;
}

export const MoveFeedback = ({ lastMove }: MoveFeedbackProps) => {
  if (!lastMove) {
    return (
      <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-4 text-sm text-slate-400">
        Play a move to unlock analysis.
      </div>
    );
  }

  const meta = MOVE_QUALITY_META[lastMove.quality];

  return (
    <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-4">
      <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
        Move quality
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-2xl">{meta.emoji}</span>
        <div>
          <div className="text-lg font-semibold text-slate-100">
            {meta.label}
          </div>
          <p className="text-sm text-slate-400">
            {lastMove.explanation}
          </p>
        </div>
      </div>
    </div>
  );
};



