import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/admin/products`;

// ======================================================
// Helper: Get Authentication Config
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
// Fetch All Products
// GET /api/admin/products
// ======================================================

export const fetchAdminProducts = createAsyncThunk(
  "adminProducts/fetchAdminProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        API_URL,
        getAuthConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to fetch products",
        }
      );
    }
  }
);

// ======================================================
// Create Product
// POST /api/admin/products
// ======================================================

export const createProduct = createAsyncThunk(
  "adminProducts/createProduct",
  async (productData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        API_URL,
        productData,
        getAuthConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to create product",
        }
      );
    }
  }
);

// ======================================================
// Update Product
// PUT /api/admin/products/:id
// ======================================================

export const updateProduct = createAsyncThunk(
  "adminProducts/updateProduct",
  async (
    { id, productData },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.put(
        `${API_URL}/${id}`,
        productData,
        getAuthConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to update product",
        }
      );
    }
  }
);

// ======================================================
// Delete Product
// DELETE /api/admin/products/:id
// ======================================================

export const deleteProduct = createAsyncThunk(
  "adminProducts/deleteProduct",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.delete(
        `${API_URL}/${id}`,
        getAuthConfig()
      );

      return {
        id,
        ...response.data,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Failed to delete product",
        }
      );
    }
  }
);

// ======================================================
// Initial State
// ======================================================

const initialState = {
  products: [],
  loading: false,
  error: null,
  success: false,
  message: null,
};

// ======================================================
// Slice
// ======================================================

const adminProductSlice = createSlice({
  name: "adminProducts",

  initialState,

  reducers: {
    resetAdminProductState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = null;
    },

    clearAdminProductError: (state) => {
      state.error = null;
    },

    clearAdminProductSuccess: (state) => {
      state.success = false;
      state.message = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // ==================================================
      // FETCH PRODUCTS
      // ==================================================

      .addCase(
        fetchAdminProducts.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        fetchAdminProducts.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;

          state.products =
            action.payload?.products || [];
        }
      )

      .addCase(
        fetchAdminProducts.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to fetch products";
        }
      )

      // ==================================================
      // CREATE PRODUCT
      // ==================================================

      .addCase(
        createProduct.pending,
        (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      )

      .addCase(
        createProduct.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;

          state.message =
            action.payload?.message ||
            "Product created successfully";

          const product =
            action.payload?.product;

          if (product) {
            state.products.unshift(product);
          }
        }
      )

      .addCase(
        createProduct.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to create product";
        }
      )

      // ==================================================
      // UPDATE PRODUCT
      // ==================================================

      .addCase(
        updateProduct.pending,
        (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      )

      .addCase(
        updateProduct.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;

          state.message =
            action.payload?.message ||
            "Product updated successfully";

          const updatedProduct =
            action.payload?.product;

          if (!updatedProduct) {
            return;
          }

          const index =
            state.products.findIndex(
              (product) =>
                product._id ===
                updatedProduct._id
            );

          if (index !== -1) {
            state.products[index] =
              updatedProduct;
          }
        }
      )

      .addCase(
        updateProduct.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to update product";
        }
      )

      // ==================================================
      // DELETE PRODUCT
      // ==================================================

      .addCase(
        deleteProduct.pending,
        (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      )

      .addCase(
        deleteProduct.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;

          state.message =
            action.payload?.message ||
            "Product deleted successfully";

          state.products =
            state.products.filter(
              (product) =>
                product._id !== action.payload.id
            );
        }
      )

      .addCase(
        deleteProduct.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to delete product";
        }
      );
  },
});

// ======================================================
// Actions
// ======================================================

export const {
  resetAdminProductState,
  clearAdminProductError,
  clearAdminProductSuccess,
} = adminProductSlice.actions;

// ======================================================
// Reducer
// ======================================================

export default adminProductSlice.reducer;