import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  analyzePosition,
  applyMove,
  cloneBoard,
  createEmptyBoard,
  explainMove,
  findWinningCells,
  getEvaluationSnapshot,
  getOpponent,
  getWinner,
  classifyMove,
  getAvailableRow,
  isBoardFull,
} from '@/lib/connect4';
import {
  type AnalysisSnapshot,
  type CellValue,
  type Coordinate,
  type GameMode,
  type MoveRecord,
  type Player,
} from '@/lib/types';

const makeId = () => `${Date.now().toString(36)}-${Math.random().toString(16).slice(2)}`;

export const useConnectFour = () => {
  const [board, setBoard] = useState<CellValue[][]>(() => createEmptyBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Player>('aurora');
  const [winner, setWinner] = useState<Player | 'draw' | null>(null);
  const [winningCells, setWinningCells] = useState<Coordinate[] | null>(null);
  const [mode, setMode] = useState<GameMode>('ai');
  const [aiDepth, setAiDepth] = useState<3 | 4 | 5>(4);
  const [hintsEnabled, setHintsEnabled] = useState(true);
  const [history, setHistory] = useState<MoveRecord[]>([]);
  const [lastMove, setLastMove] = useState<MoveRecord | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [hoverColumn, setHoverColumn] = useState<number | null>(null);

  const analysis: AnalysisSnapshot = useMemo(
    () => analyzePosition(board, currentPlayer, aiDepth),
    [board, currentPlayer, aiDepth],
  );

  const evaluation = useMemo(() => getEvaluationSnapshot(board), [board]);
  const hoverRow = useMemo(
    () => (hoverColumn !== null ? getAvailableRow(board, hoverColumn) : null),
    [board, hoverColumn],
  );
  const recommendedColumn = hintsEnabled ? analysis.bestColumn : null;

  const hydrateWinner = useCallback(
    (nextBoard: CellValue[][]) => {
      const detectedWinner = getWinner(nextBoard);
      if (detectedWinner) {
        setWinner(detectedWinner);
        setWinningCells(findWinningCells(nextBoard, detectedWinner));
        return detectedWinner;
      }

      if (isBoardFull(nextBoard)) {
        setWinner('draw');
        setWinningCells(null);
        return 'draw';
      }

      setWinningCells(null);
      setWinner(null);
      return null;
    },
    [],
  );

  const commitMove = useCallback(
    (column: number) => {
      if (winner) return false;
      if (analysis.columnScores && analysis.columnScores[column] === undefined) {
        // column may be full
        if (getAvailableRow(board, column) === null) return false;
      }

      const move = applyMove(board, column, currentPlayer);
      if (!move) return false;
      const { board: nextBoard, row } = move;

      const { quality, delta } = classifyMove(
        analysis.bestScore,
        analysis.columnScores[column],
      );
      const explanation = explainMove({
        quality,
        column,
        recommended: analysis.bestColumn,
        delta,
        boardAfterMove: nextBoard,
        player: currentPlayer,
      });

      const resultingWinner = hydrateWinner(nextBoard);
      const snapshot = getEvaluationSnapshot(nextBoard);
      const record: MoveRecord = {
        id: makeId(),
        player: currentPlayer,
        column,
        row,
        board: nextBoard,
        quality,
        explanation,
        delta,
        scoreAfter: snapshot.dominance,
        createdAt: Date.now(),
      };

      setHistory((prev: MoveRecord[]) => [...prev, record]);
      setBoard(nextBoard);
      setLastMove(record);

      if (!resultingWinner) {
        setCurrentPlayer(getOpponent(currentPlayer));
      }

      return true;
    },
    [analysis, board, currentPlayer, hydrateWinner, winner],
  );

  useEffect(() => {
    if (
      mode === 'ai' &&
      currentPlayer === 'nebula' &&
      !winner &&
      analysis.bestColumn !== null
    ) {
      setAiThinking(true);
      const timer = setTimeout(() => {
        commitMove(analysis.bestColumn as number);
        setAiThinking(false);
      }, 550);

      return () => clearTimeout(timer);
    }

    setAiThinking(false);
    return undefined;
  }, [analysis.bestColumn, commitMove, currentPlayer, mode, winner]);

  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setCurrentPlayer('aurora');
    setWinner(null);
    setWinningCells(null);
    setHistory([]);
    setLastMove(null);
    setAiThinking(false);
  }, []);

  const toggleHints = useCallback(() => {
    setHintsEnabled((prev) => !prev);
  }, []);

  const handleHover = useCallback((column: number | null) => {
    setHoverColumn(column);
  }, []);

  const jumpToMove = useCallback(
    (index: number) => {
      if (index < 0 || index >= history.length) return;
      const target = history[index];
      const trimmedHistory = history.slice(0, index + 1);
      setHistory(trimmedHistory);
      setBoard(cloneBoard(target.board));
      hydrateWinner(target.board);
      setCurrentPlayer(getOpponent(target.player));
      setLastMove(target);
    },
    [history, hydrateWinner],
  );

  const changeMode = useCallback((value: GameMode) => {
    setMode(value);
  }, []);

  const changeDepth = useCallback((value: 3 | 4 | 5) => {
    setAiDepth(value);
  }, []);

  return {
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
    actions: {
      playColumn: commitMove,
      resetGame,
      setMode: changeMode,
      setAiDepth: changeDepth,
      toggleHints,
      handleHover,
      jumpToMove,
    },
  };
};


