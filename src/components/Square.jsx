
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { PLAYERS } from '../constants';

/**
 * @param {{
 *   value: 'X' | 'O' | null;
 *   onClick: () => void;
 *   isWinner: boolean;
 * }} props
 * @returns {React.ReactNode}
 */
export const Square = ({ value, onClick, isWinner }) => {
  const { colors } = useContext(ThemeContext);

  const playerColor = value === PLAYERS.X ? 'var(--color-x)' : 'var(--color-o)';

  const baseClasses = "aspect-square w-full rounded-lg flex items-center justify-center text-5xl sm:text-6xl font-extrabold transition-all duration-200 ease-in-out cursor-pointer";
  const bgClasses = "bg-slate-900/50 hover:bg-slate-900/75";
  const winnerClasses = isWinner ? `!bg-yellow-400/80 scale-105 shadow-lg` : "";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${bgClasses} ${winnerClasses}`}
      aria-label={`Square ${value ? `with value ${value}` : 'empty'}`}
    >
      <span
        style={{ color: playerColor, opacity: value ? 1 : 0, transform: value ? 'scale(1)' : 'scale(0.5)' }}
        className="transition-all duration-300 ease-out"
      >
        {value}
      </span>
    </button>
  );
};
