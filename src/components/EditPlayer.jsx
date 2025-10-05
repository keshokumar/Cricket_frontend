import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updatePlayer } from "../redux/playerSlice";
import { useParams, useNavigate } from "react-router-dom";
import "./Form.css";

function EditPlayer() {
  const { id } = useParams();
  const player = useSelector((state) => state.players.list.find((p) => p._id === id));
  const [form, setForm] = useState(player || {});
  const [image, setImage] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

    if (!player) return <p>Player not found</p>;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (let key in form) formData.append(key, form[key]);
    if (image) formData.append("image", image);
    dispatch(updatePlayer({ id, formData }));
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Edit Player</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} />
        <input name="team" value={form.team} onChange={handleChange} />
        <select name="role" value={form.role} onChange={handleChange}>
          <option>Batsman</option>
          <option>Bowler</option>
          <option>All-Rounder</option>
          <option>Wicket-Keeper</option>
        </select>
        <input name="matches" type="number" value={form.matches} onChange={handleChange} />
        <input name="runs" type="number" value={form.runs} onChange={handleChange} />
        <input name="wickets" type="number" value={form.wickets} onChange={handleChange} />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
{player.image && <img src={player.image} alt={player.name} width="100" />}
        <button type="submit">Update Player</button>
      </form>
    </div>
  );
}

export default EditPlayer;
