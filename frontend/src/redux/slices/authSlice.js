import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// ==========================================
// GET USER FROM LOCAL STORAGE
// ==========================================

const storedUser = localStorage.getItem("userInfo");

const userFromStorage = storedUser
  ? JSON.parse(storedUser)
  : null;

// ==========================================
// GUEST ID
// ==========================================

const initialGuestId =
  localStorage.getItem("guestId") ||
  `guest_${new Date().getTime()}`;

localStorage.setItem("guestId", initialGuestId);

// ==========================================
// INITIAL STATE
// ==========================================

const initialState = {
  user: userFromStorage,
  guestId: initialGuestId,
  loading: false,
  error: null,
};

// ==========================================
// LOGIN
// ==========================================

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/login`,
        userData
      );

      console.log(
        "LOGIN RESPONSE:",
        response.data
      );

      const user = response.data.user;

      console.log(
        "USER FROM BACKEND:",
        user
      );

      console.log(
        "TOKEN FROM BACKEND:",
        user?.token
      );

      if (!user?.token) {
        return rejectWithValue({
          message: "Token was not returned by server",
        });
      }

      localStorage.setItem(
        "userInfo",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "userToken",
        user.token
      );

      return user;

    } catch (error) {
      console.error(
        "LOGIN ERROR:",
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data || {
          message: "Login failed",
        }
      );
    }
  }
);

// ==========================================
// REGISTER
// ==========================================

export const registerUser = createAsyncThunk(
  "auth/registerUser",

  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/register`,
        userData
      );

      console.log(
        "REGISTER RESPONSE:",
        response.data
      );

      const user = response.data.user;

      console.log(
        "REGISTER USER:",
        user
      );

      console.log(
        "REGISTER TOKEN:",
        user?.token
      );

      if (!user?.token) {
        throw new Error(
          "Token was not returned by server"
        );
      }

      localStorage.setItem(
        "userInfo",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "userToken",
        user.token
      );

      return user;

    } catch (error) {
      console.error(
        "REGISTER ERROR:",
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data || {
          message: "Registration failed",
        }
      );
    }
  }
);

// ==========================================
// SLICE
// ==========================================

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {

    logout: (state) => {
      state.user = null;

      state.guestId =
        `guest_${new Date().getTime()}`;

      localStorage.removeItem("userInfo");
      localStorage.removeItem("userToken");

      localStorage.setItem(
        "guestId",
        state.guestId
      );
    },

    generateNewGuestId: (state) => {
      state.guestId =
        `guest_${new Date().getTime()}`;

      localStorage.setItem(
        "guestId",
        state.guestId
      );
    },
  },

  extraReducers: (builder) => {

    // ==============================
    // LOGIN
    // ==============================

    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          "Login failed";
      })

      // ==============================
      // REGISTER
      // ==============================

      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          "Registration failed";
      });
  },
});

export const {
  logout,
  generateNewGuestId,
} = authSlice.actions;

export default authSlice.reducer;