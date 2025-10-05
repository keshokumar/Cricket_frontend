import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://cricket-backend-1-nfzf.onrender.com/api/players"; // Change to deployed backend later

export const fetchPlayers = createAsyncThunk("players/fetch", async () => {
  const res = await axios.get(API_URL);
  return res.data;
});
// addPlayer
export const addPlayer = createAsyncThunk("players/add", async (formData) => {
  // formData is already created in AddPlayer.jsx
  const res = await axios.post(API_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
});


export const updatePlayer = createAsyncThunk(
  "players/update",
  async ({ id, formData }) => {
    const res = await axios.put(`${API_URL}/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  }
);


export const deletePlayer = createAsyncThunk("players/delete", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const playerSlice = createSlice({
  name: "players",
  initialState: { list: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlayers.fulfilled, (state, action) => { state.list = action.payload; })
      .addCase(addPlayer.fulfilled, (state, action) => { state.list.push(action.payload); })
      .addCase(updatePlayer.fulfilled, (state, action) => {
        const i = state.list.findIndex(p => p._id === action.payload._id);
        state.list[i] = action.payload;
      })
      .addCase(deletePlayer.fulfilled, (state, action) => {
        state.list = state.list.filter(p => p._id !== action.payload);
      });
  }
});

export default playerSlice.reducer;
