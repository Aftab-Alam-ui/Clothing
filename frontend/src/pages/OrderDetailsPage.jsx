import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  fetchOrderDetails,
  clearOrderDetails,
} from "../redux/slices/orderSlice";

const OrderDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { orderDetails, loading, error } = useSelector(
    (state) => state.orders
  );

  useEffect(() => {
    dispatch(fetchOrderDetails(id));

    return () => {
      dispatch(clearOrderDetails());
    };
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <p>Loading order details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!orderDetails) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <p>No order details found.</p>
      </div>
    );
  }

  // API returns { success:true, order:{} }
  const order = orderDetails.order;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">
        Order Details
      </h2>

      <div className="p-4 sm:p-6 rounded-lg border">

        {/* Order Info */}
        <div className="flex flex-col sm:flex-row justify-between mb-8">
          <div>
            <h3 className="text-lg md:text-xl font-semibold mb-2">
              Order ID: {order._id}
            </h3>

            <p className="text-gray-600">
              Date: {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0">

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                order.isPaid
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {order.isPaid ? "Paid" : "Pending"}
            </span>

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                order.isDelivered
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {order.isDelivered ? "Delivered" : "Not Delivered"}
            </span>

          </div>
        </div>

        {/* Payment + Shipping */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">

          <div>
            <h4 className="text-lg font-semibold mb-2">
              Payment Information
            </h4>

            <p>
              Method: {order.paymentMethod || "PayPal"}
            </p>

            <p>
              Status: {order.isPaid ? "Paid" : "Pending"}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-2">
              Shipping Address
            </h4>

            <p>{order.shippingAddress.address}</p>

            <p>
              {order.shippingAddress.city},{" "}
              {order.shippingAddress.state}
            </p>

            <p>
              {order.shippingAddress.zipCode}
            </p>

            <p>{order.shippingAddress.country}</p>
          </div>

        </div>

        {/* Products */}
        <div className="overflow-x-auto">
          <h4 className="text-lg font-semibold mb-4">
            Products
          </h4>

          <table className="min-w-full text-gray-700">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 text-left">Product</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Qty</th>
                <th className="py-3 px-4">Total</th>
              </tr>
            </thead>

            <tbody>
              {order.orderItems.map((item) => (
                <tr
                  key={item.productId._id || item.productId}
                  className="border-b"
                >
                  <td className="py-3 px-4">
                    <Link
                      to={`/product/${
                        item.productId._id || item.productId
                      }`}
                      className="flex items-center gap-4"
                    >
                      <img
                        src={
                          item.productId?.images?.[0]?.url ||
                          "/placeholder.png"
                        }
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded"
                      />

                      <span className="hover:underline">
                        {item.name}
                      </span>
                    </Link>
                  </td>

                  <td className="text-center">
                    ${item.price.toFixed(2)}
                  </td>

                  <td className="text-center">
                    {item.quantity}
                  </td>

                  <td className="text-center">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link
          to="/my-orders"
          className="inline-block mt-6 px-6 py-2 bg-black text-white rounded hover:bg-gray-800"
        >
          Back to My Orders
        </Link>

      </div>
    </div>
  );
};

export default OrderDetailsPage;