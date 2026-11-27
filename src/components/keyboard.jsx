const KEY_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
export default function Keyboard({ onKey, keyColors }) {
  const handleClick = (e, value) => {
    e.currentTarget.blur(); // so pressing Enter doesn't re-click this button
    onKey(value);
  };

  return (
    <div className="keyboard">
      {KEY_ROWS.map((letters, rowIndex) => (
        <div className="keyboard-row" key={letters}>
          {rowIndex === 2 && (
            <button className="key wide" onClick={(e) => handleClick(e, "ENTER")}>
              Enter
            </button>
          )}
          {letters.split("").map((letter) => (
            <button
              key={letter}
              className={`key ${keyColors[letter] || ""}`}
              onClick={(e) => handleClick(e, letter)}
            >
              {letter}
            </button>
          ))}
          {rowIndex === 2 && (
            <button className="key wide" onClick={(e) => handleClick(e, "BACKSPACE")}>
              Del
            </button>
          )}
        </div>
      ))}
    </div>
  );
}