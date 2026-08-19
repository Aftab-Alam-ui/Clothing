import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/cart`;

// 1. Helper - Load Cart from LocalStorage
const loadCartFromStorage = () => {
  try {
    const storedCart = localStorage.getItem("cart");

    if (!storedCart || storedCart === "undefined") {
      return {
        products: [],
        totalPrice: 0,
        totalQuantity: 0,
      };
    }

    return JSON.parse(storedCart);
  } catch (error) {
    console.error("Invalid cart in localStorage:", error);

    localStorage.removeItem("cart");

    return {
      products: [],
      totalPrice: 0,
      totalQuantity: 0,
    };
  }
};
// 2. Helper - Save Cart to LocalStorage
const saveCartToStorage = (cart) => {
  try {
    if (!cart) return;

    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (error) {
    console.error(error);
  }
};

const initialState = {
  cart: loadCartFromStorage(),
  loading: false,
  error: null,
};
// 3. Fetch Cart
export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async ({ userId, guestId }, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(API_URL, {
        params: { userId, guestId },
      });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to fetch cart",
        },
      );
    }
  },
);
// 4. Add Item
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (
    { productId, quantity, size, color },
    { getState, rejectWithValue },
  ) => {
    try {
      const state = getState();

      const user = state.auth.user;
      const guestId = state.auth.guestId;

      const body = {
        productId,
        quantity,
        size,
        color,
        guestId: !user ? guestId : undefined,
        userId: user?._id,
      };

      const config = {
        headers: {},
      };

      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }

      const { data } = await axios.post(API_URL, body, config);

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Unable to add product",
        },
      );
    }
  },
);
// 5. Update Quantity
export const updateCartItem = createAsyncThunk(
  "cart/updateCartItem",
  async (
    { productId, quantity, size, color },
    { getState, rejectWithValue },
  ) => {
    try {
      const state = getState();

      const user = state.auth.user;
      const guestId = state.auth.guestId;

      const body = {
        productId,
        quantity,
        size,
        color,
        guestId: !user ? guestId : undefined,
        userId: user?._id,
      };

      const config = {
        headers: {},
      };

      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }

      const { data } = await axios.put(API_URL, body, config);

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to update cart",
        },
      );
    }
  },
);
// 6. Remove Item
export const removeCartItem = createAsyncThunk(
  "cart/removeCartItem",
  async ({ productId, size, color }, { getState, rejectWithValue }) => {
    try {
      const state = getState();

      const user = state.auth.user;
      const guestId = state.auth.guestId;

      const config = {
        data: {
          productId,
          size,
          color,
          guestId: !user ? guestId : undefined,
          userId: user?._id,
        },
        headers: {},
      };

      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }

      const { data } = await axios.delete(API_URL, config);

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to remove product",
        },
      );
    }
  },
);
// 7. Merge Guest Cart
export const mergeCart = createAsyncThunk(
  "cart/mergeCart",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState();

      const user = state.auth.user;
      const guestId = state.auth.guestId;

      const token = user.token;

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await axios.post(
        `${API_URL}/merge`,
        {
          guestId,
          userId: user._id,
        },
        config,
      );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Merge failed",
        },
      );
    }
  },
);

// Cart Slice
const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    clearCart: (state) => {
      state.cart = { products: [] };
      localStorage.removeItem("cart");
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToStorage(action.payload);
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Add
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToStorage(action.payload);
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Update
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToStorage(action.payload);
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          action.error?.message ||
          "Failed to update cart";
      })

      // Remove
      .addCase(removeCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToStorage(action.payload);
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          action.error?.message ||
          "Failed to remove product";
      })

      // Merge
      .addCase(mergeCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(mergeCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToStorage(action.payload);
      })
      .addCase(mergeCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  },
});

export const { clearCart } = cartSlice.actions;

export default cartSlice.reducer;
