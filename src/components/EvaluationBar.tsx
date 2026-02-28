import { BarChart3, TrendingUp } from 'lucide-react';

import { cn, formatScore } from '@/lib/utils';
import { PLAYER_PROFILE, type AnalysisSnapshot, type EvaluationSnapshot } from '@/lib/types';

interface EvaluationBarProps {
  evaluation: EvaluationSnapshot;
  analysis: AnalysisSnapshot;
}

export const EvaluationBar = ({ evaluation, analysis }: EvaluationBarProps) => {
  const gradient =
    evaluation.leader === 'aurora'
      ? 'from-rose-500/80 to-cyan-400/40'
      : evaluation.leader === 'nebula'
        ? 'from-cyan-400/90 to-rose-500/30'
        : 'from-slate-500/40 to-slate-700/60';

  return (
    <div className="glass-panel flex flex-col gap-4 rounded-3xl p-5">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
        <BarChart3 className="h-4 w-4 text-slate-300" />
        Evaluation
      </div>
      <div className="flex items-center gap-4">
        <div className="relative h-48 w-5 overflow-hidden rounded-full bg-slate-900/60">
          <div
            className={cn('absolute inset-x-1 bottom-1 rounded-full bg-gradient-to-b', gradient)}
            style={{ height: `${evaluation.normalized * 100}%` }}
          />
          <div className="absolute inset-x-0 top-1 flex flex-col items-center text-[0.6rem] text-slate-500">
            <span>+{formatScore(Math.abs(evaluation.dominance))}</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <p className="text-sm text-slate-300">{evaluation.caption}</p>
          <div className="space-y-2 text-xs text-slate-400">
            <div className="flex items-center justify-between">
              <span>{PLAYER_PROFILE.aurora.label}</span>
              <span className="text-rose-200">
                {evaluation.dominance >= 0 ? '+' : ''}
                {formatScore(evaluation.dominance)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>{PLAYER_PROFILE.nebula.label}</span>
              <span className="text-sky-200">
                {evaluation.dominance <= 0 ? '+' : ''}
                {formatScore(-evaluation.dominance)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {analysis.bestColumn !== null && (
        <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-3">
          <div className="mb-1 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
            <TrendingUp className="h-4 w-4 text-cyan-200" />
            Engine preference
          </div>
          <p className="text-sm text-slate-300">
            Column {analysis.bestColumn + 1} · {analysis.reason}
          </p>
        </div>
      )}
    </div>
  );
};



