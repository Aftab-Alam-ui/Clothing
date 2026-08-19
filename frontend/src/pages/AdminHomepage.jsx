import React, { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchUsers } from "../redux/slices/adminSlice";
import { fetchAdminProducts } from "../redux/slices/adminProductSlice";
import { fetchAdminOrders } from "../redux/slices/adminOrderSlice";

const AdminHomepage = () => {
  const dispatch = useDispatch();

  // ======================================
  // Redux State
  // ======================================

  const {
    users = [],
    loading: usersLoading,
    error: usersError,
  } = useSelector((state) => state.admin);

  const {
    products = [],
    loading: productsLoading,
    error: productsError,
  } = useSelector((state) => state.adminProducts);

  const {
    orders = [],
    loading: ordersLoading,
    error: ordersError,
  } = useSelector((state) => state.adminOrders);

  // ======================================
  // Fetch Dashboard Data
  // ======================================

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchAdminProducts());
    dispatch(fetchAdminOrders());
  }, [dispatch]);

  // ======================================
  // Loading
  // ======================================

  const loading = usersLoading || productsLoading || ordersLoading;

  // ======================================
  // Errors
  // ======================================

  const error = usersError || productsError || ordersError;

  // ======================================
  // Calculate Revenue
  // ======================================

  const revenue = useMemo(() => {
    return orders
      .filter((order) => order.isPaid === true && order.status !== "Cancelled")
      .reduce((total, order) => total + Number(order.totalPrice || 0), 0);
  }, [orders]);

  // ======================================
  // Recent Orders
  // ======================================

  const recentOrders = useMemo(() => {
    return [...orders]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [orders]);

  // ======================================
  // Loading UI
  // ======================================

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  // ======================================
  // Error UI
  // ======================================

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
          {error}
        </div>
      </div>
    );
  }

  // ======================================
  // Dashboard
  // ======================================

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* ======================================
          Header
      ====================================== */}

      <div className="mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        <p className="text-gray-500 mt-1">Overview of your store</p>
      </div>

      {/* ======================================
          Statistics Cards
      ====================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Revenue */}

        <div className="p-5 bg-white shadow-md rounded-lg border">
          <h2 className="text-lg font-semibold text-gray-700">Revenue</h2>

          <p className="text-2xl font-bold mt-2">${revenue.toFixed(2)}</p>

          <p className="text-sm text-gray-500 mt-1">From paid orders</p>
        </div>

        {/* Orders */}

        <div className="p-5 bg-white shadow-md rounded-lg border">
          <h2 className="text-lg font-semibold text-gray-700">Total Orders</h2>

          <p className="text-2xl font-bold mt-2">{orders.length}</p>

          <Link
            to="/admin/orders"
            className="inline-block mt-2 text-blue-500 hover:underline"
          >
            View Orders
          </Link>
        </div>

        {/* Products */}

        <div className="p-5 bg-white shadow-md rounded-lg border">
          <h2 className="text-lg font-semibold text-gray-700">
            Total Products
          </h2>

          <p className="text-2xl font-bold mt-2">{products.length}</p>

          <Link
            to="/admin/products"
            className="inline-block mt-2 text-blue-500 hover:underline"
          >
            View Products
          </Link>
        </div>

        {/* Users */}

        <div className="p-5 bg-white shadow-md rounded-lg border">
          <h2 className="text-lg font-semibold text-gray-700">Total Users</h2>

          <p className="text-2xl font-bold mt-2">{users.length}</p>

          <Link
            to="/admin/users"
            className="inline-block mt-2 text-blue-500 hover:underline"
          >
            View Users
          </Link>
        </div>
      </div>

      {/* ======================================
          Recent Orders
      ====================================== */}

      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Recent Orders</h2>

          <Link to="/admin/orders" className="text-blue-500 hover:underline">
            View All
          </Link>
        </div>

        <div className="overflow-x-auto shadow-md rounded-lg">
          <table className="min-w-full text-left text-gray-500">
            <thead className="bg-gray-100 text-xs uppercase text-gray-700">
              <tr>
                <th className="py-3 px-4">Order ID</th>

                <th className="py-3 px-4">User</th>

                <th className="py-3 px-4">Total Price</th>

                <th className="py-3 px-4">Payment</th>

                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => {
                  console.log("ORDER:", order);
                  console.log("ORDER USER:", order.user);

                  return (
                    <tr
                      key={order._id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">#{order._id}</td>

                      <td className="py-3 px-4">
                        {order.user?.name || "Unknown User"}
                      </td>

                      <td className="py-3 px-4">
                        ${order.totalPrice?.toFixed(2)}
                      </td>

                      <td className="py-3 px-4">{order.status}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="4" className="py-6 text-center text-gray-500">
                    No recent orders
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ======================================
          Quick Actions
      ====================================== */}

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            to="/admin/users"
            className="p-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition"
          >
            <h3 className="font-semibold">Manage Users</h3>

            <p className="text-sm text-gray-500 mt-1">
              Add, edit and manage users.
            </p>
          </Link>

          <Link
            to="/admin/products"
            className="p-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition"
          >
            <h3 className="font-semibold">Manage Products</h3>

            <p className="text-sm text-gray-500 mt-1">
              View and manage your products.
            </p>
          </Link>

          <Link
            to="/admin/orders"
            className="p-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition"
          >
            <h3 className="font-semibold">Manage Orders</h3>

            <p className="text-sm text-gray-500 mt-1">
              Track and update customer orders.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminHomepage;
