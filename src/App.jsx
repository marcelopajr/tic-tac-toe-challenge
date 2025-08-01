import React, { useState, useCallback } from 'react';
import { Board } from './components/Board';
import { Scoreboard } from './components/Scoreboard';
import { StatusDisplay } from './components/StatusDisplay';
import { SettingsPanel } from './components/SettingsPanel';
import { ResetControls } from './components/ResetControls';
import { TimerBar } from './components/TimerBar';
import { useGame } from './hooks/useGame';
import { ThemeContext } from './contexts/ThemeContext';
import { INITIAL_COLORS } from './constants';

function App() {
  const game = useGame();
  const [colors, setColors] = useState(INITIAL_COLORS);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleColorChange = useCallback((colorName, value) => {
    setColors((prevColors) => ({ ...prevColors, [colorName]: value }));
  }, []);

  const themeContextValue = { colors, handleColorChange };

  const winnerInfo = game.winner ? game.getWinningCombination() : null;

  // Prepare CSS variables for the wrapper div
  const colorVars = {
    '--color-bg': colors.background,
    '--color-board': colors.board,
    '--color-x': colors.x,
    '--color-o': colors.o,
  };

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <div
        className="min-h-screen text-white font-sans transition-colors duration-500"
        style={colorVars}
      >
        <div className="container mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center min-h-screen">
          <header className="text-center mb-6">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-wider text-slate-100">
              Tic Tac Toe
            </h1>
            <p className="text-slate-400 mt-2">
              The first to win 11 rounds wins the match!
            </p>
          </header>

          <main className="w-full max-w-md bg-slate-800/50 rounded-2xl shadow-2xl p-6 backdrop-blur-sm">
            <Scoreboard scores={game.scores} />
            <StatusDisplay status={game.status} />

            <div className="relative mb-4">
              <TimerBar key={game.timerKey} isRunning={game.isGameActive} />
            </div>

            <Board
              board={game.board}
              onSquareClick={game.handleSquareClick}
              winnerInfo={winnerInfo}
            />

            <ResetControls
              onResetGame={game.resetGame}
              onResetScores={game.resetScores}
            />
          </main>

          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="fixed bottom-5 right-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
            aria-label="Open color settings"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>

          <SettingsPanel
            isOpen={isSettingsOpen}
            onClose={() => setIsSettingsOpen(false)}
          />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
