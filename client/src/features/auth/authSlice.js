import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { signupApi, verifyOtpApi, loginApi, resendOtpApi, updateMeApi } from "../../api/authApi";

const storedUser = localStorage.getItem("user");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};

const extractError = (err) =>
  err.response?.data?.message || "Something went wrong";

export const signup = createAsyncThunk("auth/signup", async (data, { rejectWithValue }) => {
  try {
    const res = await signupApi(data);
    return res.data.message;
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

export const verifyOtp = createAsyncThunk("auth/verifyOtp", async (data, { rejectWithValue }) => {
  try {
    const res = await verifyOtpApi(data);
    return res.data.message;
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

export const login = createAsyncThunk("auth/login", async (data, { rejectWithValue }) => {
  try {
    const res = await loginApi(data);
    return res.data.data; // { token, user }
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

export const resendOtp = createAsyncThunk("auth/resendOtp", async (data, { rejectWithValue }) => {
  try {
    const res = await resendOtpApi(data);
    return res.data.message;
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

export const updateMe = createAsyncThunk("auth/updateMe", async (formData, { rejectWithValue }) => {
  try {
    const res = await updateMeApi(formData);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signup.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateMe.fulfilled, (state, action) => {
        state.user = action.payload;
        localStorage.setItem("user", JSON.stringify(action.payload));
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
