import React from 'react';

/**
 * @param {{
 *  onResetGame: () => void;
 *  onResetScores: () => void;
 * }} props
 * @returns {React.ReactNode}
 */
export const ResetControls = ({ onResetGame, onResetScores }) => {
  return (
    <div className="flex items-center justify-center space-x-4 mt-6">
      <button
        onClick={onResetScores}
        className="px-6 py-2 bg-rose-600 text-white font-semibold rounded-lg shadow-md hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-opacity-75 transition-all"
      >
        Reset Match
      </button>
      <button
        onClick={onResetGame}
        className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75 transition-all"
      >
        Next Round
      </button>
    </div>
  );
};
