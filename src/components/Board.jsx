import React from 'react';
import { Square } from './Square';

/**
 * Renders the game board.
 * @param {{
 *   board: ('X' | 'O' | null)[];
 *   onSquareClick: (index: number) => void;
 *   winnerInfo: number[] | null;
 * }} props
 * @returns {React.ReactNode}
 */
export const Board = ({ board, onSquareClick, winnerInfo }) => {
  return (
    <div 
      className="grid grid-cols-3 gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl transition-colors duration-500" 
      style={{ backgroundColor: 'var(--color-board)' }}
    >
      {board.map((value, index) => {
         const isWinnerSquare = winnerInfo?.includes(index);
         return (
             <Square
                 key={index}
                 value={value}
                 onClick={() => onSquareClick(index)}
                 isWinner={isWinnerSquare}
            />
         );
      })}
    </div>
  );
};