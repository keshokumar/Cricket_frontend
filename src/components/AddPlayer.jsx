import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addPlayer } from "../redux/playerSlice";
import { useNavigate } from "react-router-dom";
import "./Form.css";

function AddPlayer() {
  const [form, setForm] = useState({ name: "", team: "", role: "Batsman", matches: 0, runs: 0, wickets: 0 });
  const [image, setImage] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  const formData = new FormData();
  for (let key in form) formData.append(key, form[key]);
  if (image) formData.append("image", image); // must match multer field
  dispatch(addPlayer(formData)); // pass FormData directly
  navigate("/");
};

  return (
   <div className="form-container">
      <h2>Add New Player</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="team" placeholder="Team" onChange={handleChange} required />
        <select name="role" onChange={handleChange}>
          <option>Batsman</option>
          <option>Bowler</option>
          <option>All-Rounder</option>
          <option>Wicket-Keeper</option>
        </select>
        <input name="matches" type="number" placeholder="Matches" onChange={handleChange} />
        <input name="runs" type="number" placeholder="Runs" onChange={handleChange} />
        <input name="wickets" type="number" placeholder="Wickets" onChange={handleChange} />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit">Add Player</button>
      </form>
    </div>
  );
}

export default AddPlayer;

