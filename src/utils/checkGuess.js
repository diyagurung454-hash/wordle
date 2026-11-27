export function checkGuess(guess, solution) {
  const colors = ["absent", "absent", "absent", "absent", "absent"];
  const leftover = solution.split("");

  // Step 1: find exact matches (green)
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      colors[i] = "correct";
      leftover[i] = null;
    }
  }

  // Step 2: find letters in the wrong spot (yellow)
  for (let i = 0; i < 5; i++) {
    if (colors[i] === "correct") continue;
    const found = leftover.indexOf(guess[i]);
    if (found !== -1) {
      colors[i] = "present";
      leftover[found] = null;
    }
  }

  return colors;
}