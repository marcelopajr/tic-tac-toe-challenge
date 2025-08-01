
import React from 'react';

/**
 * @param {{
 *  isRunning: boolean;
 * }} props
 * @returns {React.ReactNode}
 */
export const TimerBar = ({ isRunning }) => {
  const animationClass = isRunning ? 'timer-bar-animate' : '';

  return (
    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
      <div
        className={`bg-indigo-500 h-2 rounded-full transition-all duration-200 ${animationClass}`}
        style={{ width: isRunning ? '100%' : '0%' }}
      ></div>
    </div>
  );
};
