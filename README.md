<h1 align="center">
  Tic Tac Toe Challenge #️⃣
</h1>

<p align="center">
  <a href="#-screenshots">Screenshots</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-about">About</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-project">Project</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-technologies">Technologies</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-how-to-run">How to run</a>
</p>

## 📷 Screenshots

### Game Board

<p align="center">
  <img alt="Tic Tac Toe Board" src=".github/tic-tac-toe-board.png" width="100%">
</p>

### Customization

<p align="center">
  <img alt="Customization Menu" src=".github/tic-tac-toe-settings.png" width="100%">
</p>

## 🧠 About

**Tic Tac Toe Challenge** is a fully interactive, customizable, and persistent implementation of the classic game, developed with React and JavaScript. The application features a unique turn timer, real-time color personalization, and a scoreboard that tracks cumulative results, all built without any external UI libraries.

## 🚀 Project

🌟 **Situation**:

Build a classic game from scratch using modern front-end skills while demonstrating clean architecture, state control, and UI customization, all without relying on external libraries.

🎯 **Task**:

Create a fully functional **Tic Tac Toe** game that includes:

- A real-time 5-second turn timer that plays automatically if time runs out.
- A floating menu to customize the game's visual style (X, O, background, board).
- A persistent scoreboard that tracks total wins, draws, and allows reset.
- Game ends when one player wins **11 rounds**.

🚀 **Action**:

- **Custom Hook**: Implemented a hook to manage game state transitions, turns, timer, and automatic plays.
- **UI Personalization**: Developed a floating settings menu using TailwindCSS to dynamically change the color of the board and players.
- **Timer Logic**: Used `setTimeout` and `useEffect` to control automatic plays and pass turns when the user doesn’t act.
- **State Management**: Used pure React hooks and component composition for a clean, maintainable architecture.
- **Responsiveness & UX**: Designed the layout to be responsive with feedback animations and a simple UX.
- **Strict Requirements**: No third-party UI or state libraries — just React + Tailwind.

🏆 **Result**:

- ⚙️ Functional and interactive game logic with automatic play
- 🎨 Real-time UI customization
- 🧮 Cumulative score tracking and game reset options
- 🧼 Clean separation of logic, UI, and styles — ready to scale or enhance

## 🌐 Deployment

🚀 Visit the app and have some fun:

<h3 align="center"><a href="https://tic-tac-toe-the-challenge.vercel.app/" target="_blank">https://tic-tac-toe-the-challenge.vercel.app/</a> 🌐</h3>

## 🛠️ Technologies

- [React.js](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Tailwind CSS](https://tailwindcss.com/)

## 💡 Technical Decisions

- **No External UI Libraries**: To follow the challenge constraints, all elements and logic were custom-built using raw React and Tailwind.
- **Custom Hook**: Game state logic was encapsulated in a custom hook for maintainability and separation of concerns.
- **Persistence with useState**: State is held as long as the tab is open, as no backend or local storage was required.

## 🗂️ Folder Structure

```
tic-tac-toe-challenge/
├── .github/ # Screenshots for README
├── public/
├── src/
│ ├── components/ # Reusable components (e.g., board, timer, scoreboard, etc.)
│ ├── contexts/ # React contexts for global state
│ ├── hooks/ # Custom hooks (e.g., game logic, timer)
│ ├── constants.js # Constants used in the app
│ ├── App.jsx # Main app component
│ ├── index.css # Global styles
│ ├── index.jsx # App entry point
└── README.md
```

---

## 🧪 How to run

Before starting, make sure you have [Git](https://git-scm.com) and [Node.js](https://nodejs.org/) installed on your machine.

```sh
# Clone this repository:
$ git clone https://github.com/marcelopajr/tic-tac-toe-challenge

# Enter the project directory:
$ cd tic-tac-toe-challenge

# Install the dependencies:
$ npm install

# Run the development server:
$ npm run dev
```
