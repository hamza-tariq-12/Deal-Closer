/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";

const API_BASE = `https://immo.thedevapp.online/api/auth/v1/user`;

export const loginUser = createAsyncThunk(
  "signin",
  async (
    credentials: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await axios.post(`${API_BASE}/signin`, credentials);
      // //console.log("data.response.data.token",data.response.data.token);
      localStorage.setItem("token", data.response.data.token);
      localStorage.setItem("userID", data.response.data.userID);
      return data; // or localStorage.setItem('user', JSON.stringify(data));
    } catch (err) {
      const e = err as AxiosError<any>;
      const errorMessage =
        e.response?.data?.response?.message || "Unable to sign in";
      return rejectWithValue(errorMessage);
    }
  }
);
export const signupUser = createAsyncThunk(
  "signup",
  async (
    credentials: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await axios.post(`${API_BASE}/signup`, credentials);
      return data;
    } catch (err) {
      const e = err as AxiosError<any>;
      const errorMessage =
        e.response?.data?.response?.message || "Unable to sign up.";
      return rejectWithValue(errorMessage);
    }
  }
);

export const verifyOTPUser = createAsyncThunk(
  "varify-signup",
  async (
    credentials: { email: string | null; otp: number },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await axios.post(
        `${API_BASE}/verify-signup-otp`,
        credentials
      );
      localStorage.setItem("token", data.response.data.token);
      localStorage.setItem("userID", data.response.data.userID);
      return data; // or localStorage.setItem('user', JSON.stringify(data));
    } catch (err) {
      const e = err as AxiosError<any>;
      const errorMessage =
        e.response?.data?.response?.message || "Unable to verify OTP";
      return rejectWithValue(errorMessage);
    }
  }
);
export const resendVerifyOTPUser = createAsyncThunk(
  "resend-OTP",
  async (credentials: { email: string | null }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${API_BASE}/send-otp`, credentials);
      return data;
    } catch (err) {
      const e = err as AxiosError<any>;
      const message =
        e.response?.data?.response?.message ?? "Unable to resend OTP.";
      return rejectWithValue(message);
    }
  }
);

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  loading: boolean;
  user: User | null;
  error: string | null;
}

const initialState: AuthState = {
  loading: false,
  user: null,
  error: null,
};

const authSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.user = null;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload as string;
      });
    //signup
    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.user = null;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload as string;
      });
    //verify otp signup
    builder
      .addCase(verifyOTPUser.pending, (state) => {
        state.loading = true;
        state.user = null;
        state.error = null;
      })
      .addCase(verifyOTPUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(verifyOTPUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload as string;
      });
    //resend OTP
    builder
      .addCase(resendVerifyOTPUser.pending, (state) => {
        state.loading = true;
        state.user = null;
        state.error = null;
      })
      .addCase(resendVerifyOTPUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(resendVerifyOTPUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error =
          action.payload === "Request failed with status code 401"
            ? "Your credentials are invalid for Resend OTP"
            : (action.payload as string);
      });
  },
});

export default authSlice.reducer;
