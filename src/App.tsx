import { useMemo } from 'react';
import { Trophy } from 'lucide-react';

import { Controls } from '@/components/Controls';
import { EvaluationBar } from '@/components/EvaluationBar';
import { ExplanationPanel } from '@/components/ExplanationPanel';
import { GameBoard } from '@/components/GameBoard';
import { HistoryPanel } from '@/components/HistoryPanel';
import { MoveFeedback } from '@/components/MoveFeedback';
import { useConnectFour } from '@/hooks/useConnectFour';
import { PLAYER_PROFILE } from '@/lib/types';

const StatusBanner = ({
  winner,
}: {
  winner: ReturnType<typeof useConnectFour>['winner'];
}) => {
  if (!winner) return null;

  if (winner === 'draw') {
    return (
      <div className="rounded-2xl border border-white/5 bg-slate-900/70 px-4 py-2 text-center text-sm text-slate-200">
        Deadlock detected — the grid is full.
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-100">
      <Trophy className="h-4 w-4" />
      {PLAYER_PROFILE[winner].label} wins the match!
    </div>
  );
};

const App = () => {
  const {
    board,
    currentPlayer,
    winner,
    winningCells,
    evaluation,
    history,
    lastMove,
    aiThinking,
    mode,
    aiDepth,
    hintsEnabled,
    hoverColumn,
    hoverRow,
    recommendedColumn,
    analysis,
    actions,
  } = useConnectFour();

  const heroSubtitle = useMemo(() => {
    if (winner === 'draw') return 'Balanced stalemate — open a new line.';
    if (winner) return `${PLAYER_PROFILE[winner].label} closed the position.`;
    return `${PLAYER_PROFILE[currentPlayer].label} to move · ${analysis.reason}`;
  }, [analysis.reason, currentPlayer, winner]);

  return (
    <div className="min-h-screen bg-slate-950 pb-10 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-10 flex flex-col gap-4">
          <div className="token-chip text-rose-200">Connect 4 analyzer</div>
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Futuristic Connect 4
            <span className="block text-lg font-normal text-slate-300 md:text-xl">
              {heroSubtitle}
            </span>
          </h1>
          <StatusBanner winner={winner} />
        </header>

        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <GameBoard
              board={board}
              winningCells={winningCells}
              hoverColumn={hoverColumn}
              hoverRow={hoverRow}
              currentPlayer={currentPlayer}
              lastMoveRow={lastMove?.row}
              lastMoveCol={lastMove?.column}
              recommendedColumn={recommendedColumn}
              hintsEnabled={hintsEnabled}
              disabled={Boolean(winner) || (mode === 'ai' && currentPlayer === 'nebula')}
              onColumnSelect={actions.playColumn}
              onColumnHover={actions.handleHover}
            />
            <div className="grid gap-6 md:grid-cols-2">
              <MoveFeedback lastMove={lastMove} />
              <ExplanationPanel lastMove={lastMove} evaluation={evaluation} />
            </div>
          </div>

          <div className="space-y-6">
            <EvaluationBar evaluation={evaluation} analysis={analysis} />
            <Controls
              mode={mode}
              aiDepth={aiDepth}
              hintsEnabled={hintsEnabled}
              aiThinking={aiThinking}
              onReset={actions.resetGame}
              onModeChange={actions.setMode}
              onDepthChange={actions.setAiDepth}
              onToggleHints={actions.toggleHints}
            />
            <HistoryPanel history={history} onJump={actions.jumpToMove} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;



