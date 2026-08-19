import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchAdminOrders,
  updateOrderStatus,
  deleteOrder,
  resetAdminOrderState,
} from "../../redux/slices/adminOrderSlice";

const OrderMangement = () => {
  const dispatch = useDispatch();

  const { orders, loading, error, success, message } = useSelector(
    (state) => state.adminOrders,
  );

  // ======================================================
  // Fetch Orders
  // ======================================================

  useEffect(() => {
    dispatch(fetchAdminOrders());

    return () => {
      dispatch(resetAdminOrderState());
    };
  }, [dispatch]);

  // ======================================================
  // Update Order Status
  // ======================================================

  const handleStatusChange = async (orderId, newStatus) => {
    await dispatch(
      updateOrderStatus({
        id: orderId,
        status: newStatus,
      }),
    );
  };

  // ======================================================
  // Mark Order as Delivered
  // ======================================================

  const handleMarkDelivered = async (orderId) => {
    await dispatch(
      updateOrderStatus({
        id: orderId,
        status: "Delivered",
      }),
    );
  };

  // ======================================================
  // Delete Order
  // ======================================================

  const handleDelete = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?",
    );

    if (!confirmed) return;

    await dispatch(deleteOrder(orderId));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* ==================================================
          Header
      ================================================== */}

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Order Management</h2>

        <div className="text-sm text-gray-500">
          Total Orders: {orders.length}
        </div>
      </div>

      {/* ==================================================
          Error Message
      ================================================== */}

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-600">
          {error}
        </div>
      )}

      {/* ==================================================
          Success Message
      ================================================== */}

      {success && message && (
        <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-600">
          {message}
        </div>
      )}

      {/* ==================================================
          Loading
      ================================================== */}

      {loading && orders.length === 0 ? (
        <div className="py-10 text-center text-gray-500">Loading orders...</div>
      ) : (
        <div className="overflow-x-auto shadow-md sm:rounded-lg">
          <table className="min-w-full text-left text-gray-500">
            <thead className="bg-gray-100 text-xs uppercase text-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Order ID
                </th>

                <th scope="col" className="px-6 py-3">
                  Customer
                </th>

                <th scope="col" className="px-6 py-3">
                  Total Price
                </th>

                <th scope="col" className="px-6 py-3">
                  Payment
                </th>

                <th scope="col" className="px-6 py-3">
                  Status
                </th>

                <th scope="col" className="px-6 py-3">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order._id} className="border-b hover:bg-gray-50">
                    {/* ==================================================
                        Order ID
                    ================================================== */}

                    <td className="py-4 px-6 font-medium text-gray-900 whitespace-nowrap">
                      #{order._id}
                    </td>

                    {/* ==================================================
                        Customer
                    ================================================== */}

                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {order.user ? (
                            <div>
                              <p className="font-medium text-gray-900">
                                {order.user.name}
                              </p>

                              <p className="text-xs text-gray-500">
                                {order.user.email}
                              </p>
                            </div>
                          ) : (
                            <span className="text-red-500">Unknown User</span>
                          )}
                        </p>

                        <p className="text-sm text-gray-500">
                          {order.user?.email || "No email"}
                        </p>
                      </div>
                    </td>

                    {/* ==================================================
                        Total Price
                    ================================================== */}

                    <td className="px-6 py-4 font-medium text-gray-900">
                      ${Number(order.totalPrice).toFixed(2)}
                    </td>

                    {/* ==================================================
                        Payment
                    ================================================== */}

                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium">
                          {order.paymentMethod}
                        </span>

                        <span
                          className={`inline-flex w-fit rounded-full px-2 py-1 text-xs font-medium ${
                            order.isPaid
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {order.isPaid ? "Paid" : "Pending"}
                        </span>
                      </div>
                    </td>

                    {/* ==================================================
                        Status
                    ================================================== */}

                    <td className="px-6 py-4">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        disabled={loading}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                      >
                        <option value="Processing">Processing</option>

                        <option value="Shipped">Shipped</option>

                        <option value="Delivered">Delivered</option>

                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    {/* ==================================================
                        Actions
                    ================================================== */}

                    <td className="px-6 py-4 whitespace-nowrap">
                      {order.status !== "Delivered" &&
                        order.status !== "Cancelled" && (
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() => handleMarkDelivered(order._id)}
                            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-4 py-2 rounded mr-2"
                          >
                            Mark as Delivered
                          </button>
                        )}

                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => handleDelete(order._id)}
                        className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="py-10 px-6 text-center text-gray-500"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderMangement;
