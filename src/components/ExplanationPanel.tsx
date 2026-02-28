import { formatScore } from '@/lib/utils';
import { MOVE_QUALITY_META, PLAYER_PROFILE, type EvaluationSnapshot, type MoveRecord } from '@/lib/types';

interface ExplanationPanelProps {
  lastMove: MoveRecord | null;
  evaluation: EvaluationSnapshot;
}

export const ExplanationPanel = ({ lastMove, evaluation }: ExplanationPanelProps) => {
  if (!lastMove) {
    return (
      <div className="glass-panel rounded-3xl p-5">
        <div className="text-sm text-slate-400">
          No move played yet. Once you start, this panel will narrate the strategy.
        </div>
      </div>
    );
  }

  const meta = MOVE_QUALITY_META[lastMove.quality];

  return (
    <div className="glass-panel rounded-3xl p-5">
      <div className="mb-2 text-xs uppercase tracking-[0.3em] text-slate-500">
        Strategic story
      </div>
      <div className="flex flex-col gap-3 text-sm text-slate-300">
        <div className="flex items-center gap-2">
          <span className="text-xl">{meta.emoji}</span>
          <span>{PLAYER_PROFILE[lastMove.player].label} played column {lastMove.column + 1}.</span>
        </div>
        <p className="leading-relaxed text-slate-400">{lastMove.explanation}</p>
        <div className="rounded-2xl border border-white/5 bg-slate-900/60 px-4 py-3 text-xs text-slate-400">
          Evaluation shifted to <span className="text-slate-100">{evaluation.caption}</span>
          {' '}({formatScore(lastMove.scoreAfter)} cp).
        </div>
      </div>
    </div>
  );
};



