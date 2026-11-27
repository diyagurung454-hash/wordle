export default function Tile({ letter, color }) {
  const classes = `tile ${color || ""} ${letter && !color ? "filled" : ""}`;
  return <div className={classes}>{letter}</div>;
}