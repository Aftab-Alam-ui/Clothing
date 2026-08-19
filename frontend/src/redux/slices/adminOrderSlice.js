import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/admin/orders`;

// ======================================================
// Helper Function
// ======================================================

const getAuthConfig = () => {
  const token = localStorage.getItem("userToken");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

// ======================================================
// Fetch All Orders
// GET /api/admin/orders
// ======================================================

export const fetchAdminOrders = createAsyncThunk(
  "adminOrders/fetchAdminOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL, getAuthConfig());

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to fetch orders",
        },
      );
    }
  },
);

// ======================================================
// Update Order Status
// PUT /api/admin/orders/:id
// ======================================================

export const updateOrderStatus = createAsyncThunk(
  "adminOrders/updateOrderStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/${id}`,
        { status },
        getAuthConfig(),
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to update order status",
        },
      );
    }
  },
);

// ======================================================
// Delete Order
// DELETE /api/admin/orders/:id
// ======================================================

export const deleteOrder = createAsyncThunk(
  "adminOrders/deleteOrder",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${API_URL}/${id}`, getAuthConfig());

      return {
        id,
        ...response.data,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to delete order",
        },
      );
    }
  },
);

// ======================================================
// Initial State
// ======================================================

const initialState = {
  orders: [],

  loading: false,

  error: null,

  success: false,

  message: null,

  // Pagination
  page: 1,

  totalPages: 1,

  totalOrders: 0,
};

// ======================================================
// Slice
// ======================================================

const adminOrderSlice = createSlice({
  name: "adminOrders",

  initialState,

  reducers: {
    resetAdminOrderState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = null;
    },

    clearAdminOrderError: (state) => {
      state.error = null;
    },

    clearAdminOrderSuccess: (state) => {
      state.success = false;
      state.message = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // ==================================================
      // FETCH ORDERS
      // ==================================================

      .addCase(fetchAdminOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAdminOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.orders = action.payload.orders || [];
      })

      .addCase(fetchAdminOrders.rejected, (state, action) => {
        state.loading = false;
        state.success = false;

        state.error = action.payload?.message || "Failed to fetch orders";
      })

      // ==================================================
      // UPDATE ORDER STATUS
      // ==================================================

      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.message =
          action.payload?.message || "Order status updated successfully";

        const updatedOrder = action.payload?.order;

        if (!updatedOrder) {
          return;
        }

        const index = state.orders.findIndex(
          (order) => order._id === updatedOrder._id,
        );

        if (index !== -1) {
          state.orders[index] = updatedOrder;
        }
      })

      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false;
        state.success = false;

        state.error =
          action.payload?.message || "Failed to update order status";
      })

      // ==================================================
      // DELETE ORDER
      // ==================================================

      .addCase(deleteOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.message = action.payload?.message || "Order deleted successfully";

        state.orders = state.orders.filter(
          (order) => order._id !== action.payload.id,
        );

        // Keep total count correct
        if (state.totalOrders > 0) {
          state.totalOrders -= 1;
        }
      })

      .addCase(deleteOrder.rejected, (state, action) => {
        state.loading = false;
        state.success = false;

        state.error = action.payload?.message || "Failed to delete order";
      });
  },
});

// ======================================================
// Actions
// ======================================================

export const {
  resetAdminOrderState,
  clearAdminOrderError,
  clearAdminOrderSuccess,
} = adminOrderSlice.actions;

// ======================================================
// Reducer
// ======================================================

export default adminOrderSlice.reducer;
