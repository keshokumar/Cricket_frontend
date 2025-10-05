import React from "react";
import { Link } from "react-router-dom";
import "./Player.css";


function PlayerCard({ player }) {
  const imageUrl = player.image ? `https://cricket-backend-1-nfzf.onrender.com${player.image}` : null;

  return (
    <div style={{ padding: "10px", margin: "10px",  }}>
     {imageUrl && <img src={imageUrl} alt={player.name} className="player-image" />}
      <h3>{player.name}</h3>
      <p>Team: {player.team}</p>
      <p>Role: {player.role}</p>
      <p>Matches: {player.matches}</p>
      <p>Runs: {player.runs} </p>
      <p> Wickets: {player.wickets}</p>
      <Link to={`/player/${player._id}`}>View</Link>
    </div>
  );
}

export default PlayerCard;
