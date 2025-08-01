export const PLAYERS = {
  X: 'X',
  O: 'O',
};

export const WINNING_COMBINATIONS = [
  // Rows
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // Columns
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // Diagonals
  [0, 4, 8],
  [2, 4, 6],
];

export const INITIAL_COLORS = {
  background: '#111827', // slate-900
  board: '#1f2937', // slate-800
  x: '#4ade80', // green-400
  o: '#f87171', // red-400
};
