import Row from "./row";
import { checkGuess } from "../utils/checkGuess";

export default function Board({ pastGuesses, currentGuess, solutionWord }) {
  const rows = [];

  for (let i = 0; i < 6; i++) {
    if (i < pastGuesses.length) {
      rows.push(
        <Row
          key={i}
          word={pastGuesses[i]}
          colors={checkGuess(pastGuesses[i], solutionWord)}
        />
      );
    } else if (i === pastGuesses.length) {
      rows.push(<Row key={i} word={currentGuess} />);
    } else {
      rows.push(<Row key={i} />);
    }
  }

  return <div className="board">{rows}</div>;
}