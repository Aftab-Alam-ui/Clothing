import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/orders`;

const initialState = {
  orders: [],
  orderDetails: null,

  loading: false,
  success: false,
  error: null,
};
// Fetch Logged-in User Orders
export const fetchUserOrders = createAsyncThunk(
  "orders/fetchUserOrders",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.user?.token;

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await axios.get(`${API_URL}/my-orders`, config);

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to fetch orders",
        },
      );
    }
  },
);
// Fetch Order Details
export const fetchOrderDetails = createAsyncThunk(
  "orders/fetchOrderDetails",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.user?.token;

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await axios.get(`${API_URL}/${orderId}`, config);

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to fetch order details",
        },
      );
    }
  },
);

const orderSlice = createSlice({
  name: "orders",

  initialState,

  reducers: {
    clearOrderDetails: (state) => {
      state.orderDetails = null;
      state.success = false;
      state.error = null;
    },
    clearOrders: (state) => {
      state.orders = [];
      state.orderDetails = null;
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // ===========================
      // Fetch User Orders
      // ===========================

      .addCase(fetchUserOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.orders = action.payload.orders;
      })

      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload?.message || "Unable to fetch orders";
      })

      // ===========================
      // Fetch Order Details
      // ===========================

      .addCase(fetchOrderDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchOrderDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.orderDetails = action.payload.order;
      })

      .addCase(fetchOrderDetails.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error =
          action.payload?.message || "Unable to fetch order details";
      });
  },
});

export const { clearOrders, clearOrderDetails } = orderSlice.actions;

export default orderSlice.reducer;
