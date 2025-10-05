import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddPlayer from "./components/AddPlayer";
import EditPlayer from "./components/EditPlayer";
import PlayerDetail from "./components/PlayerDetail";
import { useDispatch } from "react-redux";
import { fetchPlayers } from "./redux/playerSlice";

function App() {
  const dispatch = useDispatch();
  useEffect(() => { dispatch(fetchPlayers()); }, [dispatch]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddPlayer />} />
        <Route path="/edit/:id" element={<EditPlayer />} />
        <Route path="/player/:id" element={<PlayerDetail />} />
      </Routes>
    </>
  );
}

export default App;
