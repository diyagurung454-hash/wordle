import { useState, useEffect, useCallback, useMemo } from "react";
import { getRandomWord } from "../data/words";
import { checkGuess } from "../utils/checkGuess";

const PRIORITY = { absent: 1, present: 2, correct: 3 };

export default function useWordle() {
  const [solutionWord, setSolutionWord] = useState(getRandomWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [message, setMessage] = useState("");

  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== "IN_PROGRESS") return;

      if (key === "BACKSPACE") {
        setCurrentGuess((prev) => prev.slice(0, -1));
        setMessage("");
      } else if (key === "ENTER") {
        if (currentGuess.length < 5) {
          setMessage("Not enough letters");
          return;
        }
        const newGuesses = [...pastGuesses, currentGuess];
        setPastGuesses(newGuesses);
        setCurrentGuess("");
        setMessage("");

        if (currentGuess === solutionWord) {
          setGameStatus("WON");
        } else if (newGuesses.length === 6) {
          setGameStatus("LOST");
        }
      } else if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((prev) => (prev.length < 5 ? prev + key : prev));
      }
    },
    [gameStatus, currentGuess, pastGuesses, solutionWord]
  );

  // physical keyboard
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      handleKey(e.key.toUpperCase());
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);

  // best color for each letter, used by the on-screen keyboard
  const keyColors = useMemo(() => {
    const result = {};
    pastGuesses.forEach((guess) => {
      const colors = checkGuess(guess, solutionWord);
      colors.forEach((color, i) => {
        const letter = guess[i];
        if (!result[letter] || PRIORITY[color] > PRIORITY[result[letter]]) {
          result[letter] = color;
        }
      });
    });
    return result;
  }, [pastGuesses, solutionWord]);

  const restart = () => {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  };

  return {
    solutionWord, currentGuess, pastGuesses,
    gameStatus, message, keyColors, handleKey, restart,
  };
}