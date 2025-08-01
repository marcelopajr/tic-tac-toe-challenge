
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { PLAYERS } from '../constants';

/**
 * @param {{ scores: { X: number, O: number } }} props
 * @returns {React.ReactNode}
 */
export const Scoreboard = ({ scores }) => {
  const { colors } = useContext(ThemeContext);
  
  return (
    <div className="flex justify-around items-center mb-4 p-3 bg-slate-900/50 rounded-lg">
      <div className="text-center">
        <p className="text-xl sm:text-2xl font-bold" style={{ color: colors.x }}>
          Player {PLAYERS.X}
        </p>
        <p className="text-2xl sm:text-3xl font-light tracking-wider">{scores.X}</p>
      </div>
      <div className="text-2xl text-slate-500">vs</div>
      <div className="text-center">
        <p className="text-xl sm:text-2xl font-bold" style={{ color: colors.o }}>
          Player {PLAYERS.O}
        </p>
        <p className="text-2xl sm:text-3xl font-light tracking-wider">{scores.O}</p>
      </div>
    </div>
  );
};
