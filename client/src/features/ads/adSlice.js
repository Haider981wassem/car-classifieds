import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAdsApi, getLatestAdsApi, createAdApi, getMyAdsApi, updateAdApi, deleteAdApi } from "../../api/adApi";

const initialState = {
  items: [],
  latest: [],
  myAds: [],
  total: 0,
  page: 1,
  totalPages: 1,
  loading: false,
};

// Not persisted to localStorage - ad data changes frequently, always fetch fresh
export const fetchAds = createAsyncThunk("ads/fetchAds", async (params) => {
  const res = await getAdsApi(params);
  return res.data.data; // { ads, total, page, totalPages }
});

export const fetchLatestAds = createAsyncThunk("ads/fetchLatestAds", async () => {
  const res = await getLatestAdsApi();
  return res.data.data;
});

export const fetchMyAds = createAsyncThunk("ads/fetchMyAds", async () => {
  const res = await getMyAdsApi();
  return res.data.data;
});

export const createAd = createAsyncThunk("ads/createAd", async (formData, { rejectWithValue }) => {
  try {
    const res = await createAdApi(formData);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to post ad");
  }
});

export const updateAd = createAsyncThunk(
  "ads/updateAd",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await updateAdApi(id, formData);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to update ad");
    }
  }
);

export const removeAd = createAsyncThunk("ads/removeAd", async (id, { rejectWithValue }) => {
  try {
    await deleteAdApi(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete ad");
  }
});

const adSlice = createSlice({
  name: "ads",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAds.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAds.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.ads;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchAds.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchLatestAds.fulfilled, (state, action) => {
        state.latest = action.payload;
      })
      .addCase(fetchMyAds.fulfilled, (state, action) => {
        state.myAds = action.payload;
      })
      .addCase(updateAd.fulfilled, (state, action) => {
        state.myAds = state.myAds.map((ad) => (ad._id === action.payload._id ? action.payload : ad));
      })
      .addCase(removeAd.fulfilled, (state, action) => {
        state.myAds = state.myAds.filter((ad) => ad._id !== action.payload);
      });
  },
});

export default adSlice.reducer;
