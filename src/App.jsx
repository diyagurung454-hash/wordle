import useWordle from "./hooks/useWordle";
import Board from "./components/board";
import Keyboard from "./components/keyboard";
import Modal from "./components/modal";
import "./App.css";

export default function App() {
  const {
    solutionWord, currentGuess, pastGuesses,
    gameStatus, message, keyColors, handleKey, restart,
  } = useWordle();

  return (
    <div className="app">
      <h1>Word Guess</h1>
      <p className="message">{message}</p>
      <Board
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
      />
      <Keyboard onKey={handleKey} keyColors={keyColors} />
      <Modal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        onRestart={restart}
      />
    </div>
  );
}