import { Brain, RotateCcw, UserRound } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { type GameMode } from '@/lib/types';

interface ControlsProps {
  mode: GameMode;
  aiDepth: 3 | 4 | 5;
  hintsEnabled: boolean;
  aiThinking: boolean;
  onReset: () => void;
  onModeChange: (mode: GameMode) => void;
  onDepthChange: (depth: 3 | 4 | 5) => void;
  onToggleHints: () => void;
}

const depthOptions: Array<3 | 4 | 5> = [3, 4, 5];

export const Controls = ({
  mode,
  aiDepth,
  hintsEnabled,
  aiThinking,
  onReset,
  onModeChange,
  onDepthChange,
  onToggleHints,
}: ControlsProps) => {
  return (
    <div className="glass-panel flex flex-col gap-5 rounded-3xl p-5">
      <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
        Controls
      </div>

      <div>
        <p className="mb-2 text-xs text-slate-400">Mode</p>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={mode === 'pvp' ? 'default' : 'ghost'}
            size="sm"
            className="gap-2"
            onClick={() => onModeChange('pvp')}
          >
            <UserRound className="h-4 w-4" />
            PvP
          </Button>
          <Button
            variant={mode === 'ai' ? 'default' : 'ghost'}
            size="sm"
            className="gap-2"
            onClick={() => onModeChange('ai')}
          >
            <Brain className="h-4 w-4" />
            Vs AI
          </Button>
        </div>
      </div>

      {mode === 'ai' && (
        <div>
          <p className="mb-2 text-xs text-slate-400">AI depth</p>
          <div className="flex gap-2">
            {depthOptions.map((depth) => (
              <button
                key={depth}
                type="button"
                onClick={() => onDepthChange(depth)}
                className={cn(
                  'flex-1 rounded-2xl border px-4 py-2 text-sm transition',
                  aiDepth === depth
                    ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-200'
                    : 'border-white/5 bg-slate-900/40 text-slate-400 hover:bg-slate-900/60',
                )}
              >
                Depth {depth}
              </button>
            ))}
          </div>
          {aiThinking && (
            <p className="mt-2 text-xs text-cyan-200">AI thinking…</p>
          )}
        </div>
      )}

      <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-900/60 px-4 py-3">
        <div>
          <p className="text-sm text-slate-200">AI hints</p>
          <p className="text-xs text-slate-500">Toggle recommendations & glow</p>
        </div>
        <Switch checked={hintsEnabled} onCheckedChange={onToggleHints} />
      </div>

      <Button variant="outline" size="lg" className="gap-2" onClick={onReset}>
        <RotateCcw className="h-4 w-4" />
        Reset board
      </Button>
    </div>
  );
};


