import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCategoriesApi } from "../../api/categoryApi";

const cached = localStorage.getItem("categories");

const initialState = {
  items: cached ? JSON.parse(cached) : [],
  loading: false,
};

export const fetchCategories = createAsyncThunk("categories/fetch", async () => {
  const res = await getCategoriesApi();
  return res.data.data;
});

const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        localStorage.setItem("categories", JSON.stringify(action.payload));
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default categorySlice.reducer;
