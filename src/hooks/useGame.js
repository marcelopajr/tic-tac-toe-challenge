import { useState, useEffect, useCallback, useMemo } from 'react';
import { PLAYERS, WINNING_COMBINATIONS } from '../constants';

const MATCH_WIN_SCORE = 11;
const TURN_DURATION = 5000; // 5 seconds

/**
 * @typedef {'X' | 'O' | null} Player
 * @typedef {Player[]} BoardState
 * @typedef {{X: number, O: number}} Scores
 * @typedef {string} GameStatus
 */

/**
 * Custom hook to manage the state and logic of a Tic-Tac-Toe game.
 * @returns {{
 *  board: BoardState,
 *  status: GameStatus,
 *  scores: Scores,
 *  isGameActive: boolean,
 *  timerKey: number,
 *  winner: Player,
 *  handleSquareClick: (index: number) => void,
 *  resetGame: () => void,
 *  resetScores: () => void,
 *  getWinningCombination: () => number[] | null
 * }}
 */
export const useGame = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState(PLAYERS.X);
  const [winner, setWinner] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [isGameActive, setIsGameActive] = useState(true);
  const [timerKey, setTimerKey] = useState(0);

  /**
   * Calculates the winner of the current board state.
   * @param {BoardState} currentBoard - The board to check.
   * @returns {Player} The winner ('X' or 'O') or null if no winner yet.
   */
  const calculateWinner = useCallback((currentBoard) => {
    for (let i = 0; i < WINNING_COMBINATIONS.length; i++) {
      const [a, b, c] = WINNING_COMBINATIONS[i];
      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return currentBoard[a];
      }
    }
    return null;
  }, []);

  const getWinningCombination = useCallback(() => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return combination;
      }
    }
    return null;
  }, [board]);

  const makeMove = useCallback(
    (index) => {
      if (!isGameActive || board[index]) return;

      const newBoard = [...board];
      newBoard[index] = currentPlayer;
      setBoard(newBoard);

      const newWinner = calculateWinner(newBoard);
      if (newWinner) {
        setWinner(newWinner);
        setScores((prev) => ({ ...prev, [newWinner]: prev[newWinner] + 1 }));
        setIsGameActive(false);
      } else if (newBoard.every((square) => square !== null)) {
        setWinner('Draw');
        setIsGameActive(false);
      } else {
        setCurrentPlayer((p) => (p === PLAYERS.X ? PLAYERS.O : PLAYERS.X));
        setTimerKey((prev) => prev + 1);
      }
    },
    [board, currentPlayer, isGameActive, calculateWinner]
  );

  // Timer effect for automatic moves
  useEffect(() => {
    if (!isGameActive) return;

    const timer = setTimeout(() => {
      const emptySquares = board
        .map((val, idx) => (val === null ? idx : -1))
        .filter((idx) => idx !== -1);

      if (emptySquares.length > 0) {
        const randomIndex =
          emptySquares[Math.floor(Math.random() * emptySquares.length)];
        makeMove(randomIndex);
      }
    }, TURN_DURATION);

    return () => clearTimeout(timer);
  }, [currentPlayer, isGameActive, board, makeMove]);

  const handleSquareClick = (index) => {
    makeMove(index);
  };

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsGameActive(true);
    // Winner of the last round starts the new round
    setCurrentPlayer(winner && winner !== 'Draw' ? winner : PLAYERS.X);
    setTimerKey((prev) => prev + 1);
  }, [winner]);

  const resetScores = useCallback(() => {
    setScores({ X: 0, O: 0 });
    resetGame();
  }, [resetGame]);

  const status = useMemo(() => {
    if (winner) {
      return winner === 'Draw' ? "It's a Draw!" : `Winner: ${winner}`;
    }
    return `Next Player: ${currentPlayer}`;
  }, [winner, currentPlayer]);

  return {
    board,
    status,
    scores,
    isGameActive,
    timerKey,
    winner,
    handleSquareClick,
    resetGame,
    resetScores,
    getWinningCombination,
  };
};
