import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/admin/users`;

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
// Initial State
// ======================================================

const initialState = {
  users: [],
  loading: false,
  success: false,
  error: null,
};

// ======================================================
// FETCH ALL USERS
// GET /api/admin/users
// ======================================================

export const fetchUsers = createAsyncThunk(
  "admin/fetchUsers",

  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(
        API_URL,
        getAuthConfig()
      );

      return data;
    } catch (error) {
      console.error(
        "FETCH USERS ERROR:",
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data || {
          message: "Failed to fetch users",
        }
      );
    }
  }
);

// ======================================================
// CREATE USER
// POST /api/admin/users
// ======================================================

export const createUser = createAsyncThunk(
  "admin/createUser",

  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(
        API_URL,
        userData,
        getAuthConfig()
      );

      return data;
    } catch (error) {
      console.error(
        "CREATE USER ERROR:",
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data || {
          message: "Failed to create user",
        }
      );
    }
  }
);

// ======================================================
// UPDATE USER
// PUT /api/admin/users/:id
// ======================================================

export const updateUser = createAsyncThunk(
  "admin/updateUser",

  async (
    { id, userData },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await axios.put(
        `${API_URL}/${id}`,
        userData,
        getAuthConfig()
      );

      return data;
    } catch (error) {
      console.error(
        "UPDATE USER ERROR:",
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data || {
          message: "Failed to update user",
        }
      );
    }
  }
);

// ======================================================
// DELETE USER
// DELETE /api/admin/users/:id
// ======================================================

export const deleteUser = createAsyncThunk(
  "admin/deleteUser",

  async (id, { rejectWithValue }) => {
    try {
      const { data } = await axios.delete(
        `${API_URL}/${id}`,
        getAuthConfig()
      );

      return {
        id,
        ...data,
      };
    } catch (error) {
      console.error(
        "DELETE USER ERROR:",
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data || {
          message: "Failed to delete user",
        }
      );
    }
  }
);

// ======================================================
// SLICE
// ======================================================

const adminSlice = createSlice({
  name: "admin",

  initialState,

  reducers: {
    clearAdminState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.users = [];
    },

    clearAdminError: (state) => {
      state.error = null;
    },

    clearAdminSuccess: (state) => {
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // ==================================================
      // FETCH USERS
      // ==================================================

      .addCase(
        fetchUsers.pending,
        (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      )

      .addCase(
        fetchUsers.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;

          // Backend:
          // {
          //   success: true,
          //   count: ...,
          //   users: [...]
          // }

          state.users =
            action.payload?.users || [];
        }
      )

      .addCase(
        fetchUsers.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to fetch users";
        }
      )

      // ==================================================
      // CREATE USER
      // ==================================================

      .addCase(
        createUser.pending,
        (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      )

      .addCase(
        createUser.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;

          // Backend returns:
          // {
          //   success: true,
          //   message: "...",
          //   user: {...}
          // }

          if (action.payload?.user) {
            state.users.unshift(
              action.payload.user
            );
          }
        }
      )

      .addCase(
        createUser.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to create user";
        }
      )

      // ==================================================
      // UPDATE USER
      // ==================================================

      .addCase(
        updateUser.pending,
        (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      )

      .addCase(
        updateUser.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;

          const updatedUser =
            action.payload?.user;

          if (!updatedUser) {
            return;
          }

          const index =
            state.users.findIndex(
              (user) =>
                user._id === updatedUser._id
            );

          if (index !== -1) {
            state.users[index] =
              updatedUser;
          }
        }
      )

      .addCase(
        updateUser.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to update user";
        }
      )

      // ==================================================
      // DELETE USER
      // ==================================================

      .addCase(
        deleteUser.pending,
        (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      )

      .addCase(
        deleteUser.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;

          const deletedUserId =
            action.payload?.id;

          state.users =
            state.users.filter(
              (user) =>
                user._id !==
                deletedUserId
            );
        }
      )

      .addCase(
        deleteUser.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to delete user";
        }
      );
  },
});

// ======================================================
// ACTIONS
// ======================================================

export const {
  clearAdminState,
  clearAdminError,
  clearAdminSuccess,
} = adminSlice.actions;

// ======================================================
// REDUCER
// ======================================================

export default adminSlice.reducer;