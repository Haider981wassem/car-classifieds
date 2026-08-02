import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCitiesApi } from "../../api/cityApi";

const cached = localStorage.getItem("cities");

const initialState = {
  items: cached ? JSON.parse(cached) : [],
  loading: false,
};

export const fetchCities = createAsyncThunk("cities/fetch", async () => {
  const res = await getCitiesApi();
  return res.data.data;
});

const citySlice = createSlice({
  name: "cities",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCities.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        localStorage.setItem("cities", JSON.stringify(action.payload));
      })
      .addCase(fetchCities.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default citySlice.reducer;
