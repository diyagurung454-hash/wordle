import Tile from "./tile";

export default function Row({ word = "", colors = [] }) {
  const tiles = [];
  for (let i = 0; i < 5; i++) {
    tiles.push(<Tile key={i} letter={word[i]} color={colors[i]} />);
  }
  return <div className="row">{tiles}</div>;
}