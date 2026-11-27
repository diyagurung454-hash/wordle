export default function Modal({ gameStatus, solutionWord, onRestart }) {
  if (gameStatus === "IN_PROGRESS") return null;

  return (
    <div className="overlay">
      <div className="modal">
        <h2>{gameStatus === "WON" ? "You won! 🎉" : "Game over"}</h2>
        <p>
          The word was <strong>{solutionWord}</strong>
        </p>
        <button onClick={onRestart}>Play again</button>
      </div>
    </div>
  );
}