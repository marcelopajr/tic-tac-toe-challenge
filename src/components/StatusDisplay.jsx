
import React from 'react';

/**
 * @param {{ status: string }} props
 * @returns {React.ReactNode}
 */
export const StatusDisplay = ({ status }) => {
  return (
    <div className="text-center mb-2 h-10 flex items-center justify-center">
      <p className="text-xl sm:text-2xl font-semibold text-slate-300 tracking-wide">
        {status}
      </p>
    </div>
  );
};
