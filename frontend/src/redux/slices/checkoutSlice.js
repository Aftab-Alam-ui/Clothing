import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import axios from "axios";

const API_URL =
  `${import.meta.env.VITE_BACKEND_URL}/api/checkout`;

// =====================================================
// INITIAL STATE
// =====================================================

const initialState = {
  checkout: null,
  order: null,

  loading: false,

  success: false,

  error: null,
};

// =====================================================
// CREATE CHECKOUT
// =====================================================

export const createCheckout =
  createAsyncThunk(
    "checkout/createCheckout",

    async (
      checkoutData,
      { getState, rejectWithValue }
    ) => {
      try {
        const state = getState();

        // -----------------------------------------
        // GET TOKEN
        // -----------------------------------------

        const reduxToken =
          state.auth.user?.token;

        const storageToken =
          localStorage.getItem(
            "userToken"
          );

        const token =
          reduxToken || storageToken;

        console.log(
          "CREATE CHECKOUT AUTH USER:",
          state.auth.user
        );

        console.log(
          "CREATE CHECKOUT TOKEN:",
          token
        );

        // -----------------------------------------
        // CHECK TOKEN
        // -----------------------------------------

        if (!token) {
          return rejectWithValue({
            message:
              "Authentication token is missing",
          });
        }

        // -----------------------------------------
        // CREATE CHECKOUT
        // -----------------------------------------

        const { data } =
          await axios.post(
            API_URL,
            checkoutData,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,

                "Content-Type":
                  "application/json",
              },
            }
          );

        console.log(
          "CHECKOUT CREATED RESPONSE:",
          data
        );

        // -----------------------------------------
        // RETURN CHECKOUT
        // -----------------------------------------

        return data.checkout;

      } catch (error) {
        console.error(
          "CREATE CHECKOUT ERROR:",

          error.response?.data ||
            error.message
        );

        return rejectWithValue(
          error.response?.data || {
            message:
              "Failed to create checkout",
          }
        );
      }
    }
  );

// =====================================================
// FINALIZE CHECKOUT
// CREATE FINAL ORDER
// =====================================================

export const finalizeCheckout =
  createAsyncThunk(
    "checkout/finalizeCheckout",

    async (
      checkoutId,
      { getState, rejectWithValue }
    ) => {
      try {
        const state = getState();

        // -----------------------------------------
        // GET TOKEN
        // -----------------------------------------

        const reduxToken =
          state.auth.user?.token;

        const storageToken =
          localStorage.getItem(
            "userToken"
          );

        const token =
          reduxToken || storageToken;

        console.log(
          "FINALIZE AUTH USER:",
          state.auth.user
        );

        console.log(
          "FINALIZE TOKEN:",
          token
        );

        // -----------------------------------------
        // CHECK TOKEN
        // -----------------------------------------

        if (!token) {
          return rejectWithValue({
            message:
              "Authentication token is missing",
          });
        }

        // -----------------------------------------
        // CHECK CHECKOUT ID
        // -----------------------------------------

        if (!checkoutId) {
          return rejectWithValue({
            message:
              "Checkout ID is missing",
          });
        }

        console.log(
          "FINALIZING CHECKOUT:",
          checkoutId
        );

        // -----------------------------------------
        // FINALIZE CHECKOUT
        // -----------------------------------------

        const { data } =
          await axios.post(
            `${API_URL}/${checkoutId}/finalize`,
            {},

            {
              headers: {
                Authorization:
                  `Bearer ${token}`,

                "Content-Type":
                  "application/json",
              },
            }
          );

        console.log(
          "FINALIZE CHECKOUT RESPONSE:",
          data
        );

        // -----------------------------------------
        // RETURN ORDER
        // -----------------------------------------

        return data.order;

      } catch (error) {
        console.error(
          "FINALIZE CHECKOUT ERROR:",

          error.response?.data ||
            error.message
        );

        return rejectWithValue(
          error.response?.data || {
            message:
              "Failed to finalize checkout",
          }
        );
      }
    }
  );

// =====================================================
// CHECKOUT SLICE
// =====================================================

const checkoutSlice = createSlice({
  name: "checkout",

  initialState,

  reducers: {
    // -----------------------------------------
    // CLEAR CHECKOUT
    // -----------------------------------------

    clearCheckout: (state) => {
      state.checkout = null;

      state.order = null;

      state.loading = false;

      state.success = false;

      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // =========================================
      // CREATE CHECKOUT - PENDING
      // =========================================

      .addCase(
        createCheckout.pending,

        (state) => {
          state.loading = true;

          state.error = null;

          state.success = false;
        }
      )

      // =========================================
      // CREATE CHECKOUT - SUCCESS
      // =========================================

      .addCase(
        createCheckout.fulfilled,

        (state, action) => {
          state.loading = false;

          state.success = true;

          state.error = null;

          state.checkout =
            action.payload;

          console.log(
            "REDUX CHECKOUT CREATED:",
            action.payload
          );
        }
      )

      // =========================================
      // CREATE CHECKOUT - FAILED
      // =========================================

      .addCase(
        createCheckout.rejected,

        (state, action) => {
          state.loading = false;

          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to create checkout";
        }
      )

      // =========================================
      // FINALIZE CHECKOUT - PENDING
      // =========================================

      .addCase(
        finalizeCheckout.pending,

        (state) => {
          state.loading = true;

          state.error = null;
        }
      )

      // =========================================
      // FINALIZE CHECKOUT - SUCCESS
      // =========================================

      .addCase(
        finalizeCheckout.fulfilled,

        (state, action) => {
          state.loading = false;

          state.success = true;

          state.error = null;

          state.order =
            action.payload;

          console.log(
            "REDUX ORDER CREATED:",
            action.payload
          );
        }
      )

      // =========================================
      // FINALIZE CHECKOUT - FAILED
      // =========================================

      .addCase(
        finalizeCheckout.rejected,

        (state, action) => {
          state.loading = false;

          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to finalize checkout";
        }
      );
  },
});

// =====================================================
// ACTIONS
// =====================================================

export const {
  clearCheckout,
} = checkoutSlice.actions;

// =====================================================
// REDUCER
// =====================================================

export default checkoutSlice.reducer;