import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  clearAdminState,
} from "../../redux/slices/adminSlice";

const UserMangement = () => {
  const dispatch = useDispatch();

  const {
    users,
    loading,
    success,
    error,
  } = useSelector((state) => state.admin);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const [editingUserId, setEditingUserId] = useState(null);

  // ==========================================
  // Fetch Users
  // ==========================================

  useEffect(() => {
    dispatch(fetchUsers());

    return () => {
      dispatch(clearAdminState());
    };
  }, [dispatch]);

  // ==========================================
  // Handle Input Change
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // Reset Form
  // ==========================================

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "customer",
    });

    setEditingUserId(null);
  };

  // ==========================================
  // Create User
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      return;
    }

    if (!editingUserId && !formData.password) {
      return;
    }

    try {
      if (editingUserId) {
        // Update existing user
        const result = await dispatch(
          updateUser({
            id: editingUserId,
            userData: {
              name: formData.name,
              email: formData.email,
              role: formData.role,
            },
          })
        );

        if (updateUser.fulfilled.match(result)) {
          resetForm();
        }
      } else {
        // Create new user
        const result = await dispatch(
          createUser(formData)
        );

        if (createUser.fulfilled.match(result)) {
          resetForm();
        }
      }
    } catch (error) {
      console.error("User submit error:", error);
    }
  };

  // ==========================================
  // Edit User
  // ==========================================

  const handleEdit = (user) => {
    setEditingUserId(user._id);

    setFormData({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // Update Role
  // ==========================================

  const handleRoleChange = async (userId, newRole) => {
    const user = users.find(
      (item) => item._id === userId
    );

    if (!user) return;

    await dispatch(
      updateUser({
        id: userId,
        userData: {
          name: user.name,
          email: user.email,
          role: newRole,
        },
      })
    );
  };

  // ==========================================
  // Delete User
  // ==========================================

  const handleDelete = async (userId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    await dispatch(deleteUser(userId));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">
        User Management
      </h2>

      {/* ==========================================
          Error Message
      ========================================== */}

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 text-red-600 px-4 py-3">
          {error}
        </div>
      )}

      {/* ==========================================
          Success Message
      ========================================== */}

      {success && (
        <div className="mb-6 rounded-lg bg-green-50 border border-green-200 text-green-600 px-4 py-3">
          Operation completed successfully.
        </div>
      )}

      {/* ==========================================
          Add / Edit User Form
      ========================================== */}

      <div className="p-6 rounded-lg shadow-md mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">
            {editingUserId
              ? "Edit User"
              : "Add New User"}
          </h3>

          {editingUserId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-sm text-gray-500 hover:text-black"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Name */}

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter user name"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
              required
            />
          </div>

          {/* Email */}

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
              required
            />
          </div>

          {/* Password */}

          {!editingUserId && (
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                minLength={6}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
                required
              />
            </div>
          )}

          {/* Role */}

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Role
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
            >
              <option value="customer">
                Customer
              </option>

              <option value="admin">
                Admin
              </option>
            </select>
          </div>

          {/* Submit */}

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white py-2 px-4 rounded"
          >
            {loading
              ? "Processing..."
              : editingUserId
              ? "Update User"
              : "Add User"}
          </button>
        </form>
      </div>

      {/* ==========================================
          User List
      ========================================== */}

      <div className="overflow-x-auto sm:rounded-lg shadow-md">
        {loading && users.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            Loading users...
          </div>
        ) : (
          <table className="min-w-full text-left text-gray-500">
            <thead className="bg-gray-100 text-xs uppercase text-gray-700">
              <tr>
                <th className="py-3 px-4">
                  Name
                </th>

                <th className="py-3 px-4">
                  Email
                </th>

                <th className="py-3 px-4">
                  Role
                </th>

                <th className="py-3 px-4">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    {/* Name */}

                    <td className="py-3 px-4 font-medium text-gray-900">
                      {user.name}
                    </td>

                    {/* Email */}

                    <td className="py-3 px-4">
                      {user.email}
                    </td>

                    {/* Role */}

                    <td className="py-3 px-4">
                      <select
                        value={user.role}
                        onChange={(e) =>
                          handleRoleChange(
                            user._id,
                            e.target.value
                          )
                        }
                        disabled={loading}
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
                      >
                        <option value="customer">
                          Customer
                        </option>

                        <option value="admin">
                          Admin
                        </option>
                      </select>
                    </td>

                    {/* Actions */}

                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleEdit(user)
                        }
                        className="bg-yellow-500 hover:bg-yellow-600 text-white py-1 px-3 rounded mr-2"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleDelete(user._id)
                        }
                        disabled={loading}
                        className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white py-1 px-3 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="py-8 px-4 text-center text-gray-500"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserMangement;