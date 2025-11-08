import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { axiosBaseUrl } from "../../configs/axios-config";
import toast from "react-hot-toast";

const axios = axiosBaseUrl();

export const GetTournament = createAsyncThunk(
  "tournament/GetTournament",
  async (params, thunkAPI) => {
    try {
      const { data } = await axios.get("/tournament", { params });
      return data;
    } catch (err) {
      if (err.response && err.response.data) {
        return thunkAPI.rejectWithValue({
          err: err.response.data,
          status: err.response.status,
        });
      }
      return thunkAPI.rejectWithValue({
        err: {
          error: "Network Error",
        },
      });
    }
  }
);

export const AddTournament = createAsyncThunk(
  "tournament/AddTournament",
  async (payload, thunkAPI) => {
    try {
      const { data } = await axios.post("/tournament", payload);
      return data;
    } catch (err) {
      if (err.response && err.response.data) {
        return thunkAPI.rejectWithValue({
          err: err.response.data,
          status: err.response.status,
        });
      }
      return thunkAPI.rejectWithValue({
        err: {
          error: "Network Error",
        },
      });
    }
  }
);

const tournament = createSlice({
  name: "tournament",
  initialState: {
    tournaments: [],
    mismatchPlayers: [],
    openMismatchPlayersModal: false,
    message: "",
    err: "",
    success: false,
    loading: false,
  },
  reducers: {
    SetTournamentState(state, { payload: { field, value } }) {
      state[field] = value;
    },
  },
  extraReducers: {
    [GetTournament.pending]: (state) => ({
      ...state,
      loading: true,
    }),
    [GetTournament.fulfilled]: (state, action) => {
      state.tournaments = action.payload.tournaments;
      state.loading = false;
    },
    [GetTournament.rejected]: (state, action) => ({
      ...state,
      err: action.payload.err?.error,
      loading: false,
    }),
    [AddTournament.pending]: (state) => ({
      ...state,
      loading: true,
    }),
    [AddTournament.fulfilled]: (state, action) => {
      state.message = action.payload?.message;
      console.log("ddddd", action.payload);

      state.mismatchPlayers = action.payload?.misMatchPlayers || [];
      state.openMismatchPlayersModal =
        action.payload?.misMatchPlayers?.length > 0;
      state.success = true;
      state.loading = false;
      state.err = "";
      toast.success(action.payload?.message || "Tournament Added Successfully");
    },
    [AddTournament.rejected]: (state, action) => {
      state.err = action.payload.err?.error;
      state.loading = false;
      state.success = false;
      toast.error(action.payload?.err?.error || "Adding Tournament Failed");
    },
  },
});

const { reducer, actions } = tournament;

export const { SetTournamentState } = actions;

export default reducer;
