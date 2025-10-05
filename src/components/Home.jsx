import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deletePlayer } from "../redux/playerSlice";
import { Link } from "react-router-dom";
import PlayerCard from "./PlayerCard";
import "./Home.css";

export default function Home() {
  const players = useSelector((state) => state.players.list);
  const dispatch = useDispatch();

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Cricket Players</h1>
        <Link to="/add" className="btn add-btn">+ Add Player</Link>
      </div>

      {players.length === 0 ? (
        <p className="no-players">No players found. Add some players!</p>
      ) : (
        <div className="players-grid">
          {players.map((p) => (
            <div key={p._id} className="player-card-wrapper">
              <PlayerCard player={p} />
              <div className="player-actions">
                <Link to={`/edit/${p._id}`} className="btn edit-btn">✏ Edit</Link>
                <button onClick={() => dispatch(deletePlayer(p._id))} className="btn delete-btn">🗑 Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
