import React from "react";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

function PlayerDetail() {
  const { id } = useParams();
  const player = useSelector((state) => state.players.list.find((p) => p._id === id));

  if (!player) return <p>Player not found</p>;

  const imageUrl = player.image ? `https://cricket-backend-1-nfzf.onrender.com${player.image}` : null;

  return (
    <div style={{ padding: "20px" }}>
      {imageUrl && <img src={imageUrl} alt={player.name} width="250" style={{ borderRadius: "8px" }} />}
      <h2>{player.name}</h2>
      <p>Team: {player.team}</p>
      <p>Role: {player.role}</p>
      <p>Matches: {player.matches}</p>
      <p>Runs: {player.runs}</p>
      <p>Wickets: {player.wickets}</p>
      <Link to="/">Back</Link>
    </div>
  );
}

export default PlayerDetail;
