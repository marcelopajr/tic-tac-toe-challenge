
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

/**
 * A floating panel for color customization.
 * @param {{
 *   isOpen: boolean;
 *   onClose: () => void;
 * }} props
 * @returns {React.ReactNode}
 */
export const SettingsPanel = ({ isOpen, onClose }) => {
  const { colors, handleColorChange } = useContext(ThemeContext);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 w-11/12 max-w-sm relative"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-3 right-3 text-slate-400 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold mb-6 text-center text-slate-100">Customize Colors</h2>
        <div className="space-y-4">
          {Object.entries(colors).map(([name, value]) => (
            <div key={name} className="flex items-center justify-between">
              <label htmlFor={`${name}-color`} className="capitalize text-slate-300 text-lg">{name}</label>
              <input
                id={`${name}-color`}
                type="color"
                value={value}
                onChange={(e) => handleColorChange(name, e.target.value)}
                className="w-16 h-10 p-1 bg-slate-700 border border-slate-600 rounded-md cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
