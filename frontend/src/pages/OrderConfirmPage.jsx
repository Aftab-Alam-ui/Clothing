import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const OrderConfirmPage = () => {
  const { order } = useSelector((state) => state.checkout);

  if (!order) {
    return <Navigate to="/" replace />;
  }

  const calculateEstimatedDelivery = (date) => {
    const deliveryDate = new Date(date);
    deliveryDate.setDate(deliveryDate.getDate() + 5);
    return deliveryDate.toLocaleDateString();
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold text-center text-green-600 mb-10">
        Thank You For Your Order!
      </h1>

      <div className="border rounded-lg p-8 bg-white shadow-sm">

        {/* HEADER */}

        <div className="flex justify-between flex-wrap gap-6 mb-10">

          <div>
            <h2 className="text-xl font-semibold">
              Order ID
            </h2>

            <p className="text-gray-600">
              {order._id}
            </p>

            <p className="text-gray-500 mt-2">
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="text-green-600 font-semibold">
            Estimated Delivery
            <br />

            {calculateEstimatedDelivery(order.createdAt)}
          </div>

        </div>

        {/* ORDER ITEMS */}

        <div className="space-y-5 mb-10">

          {order.orderItems.map((item) => (
            <div
              key={`${item.productId}-${item.size}-${item.color}`}
              className="flex items-center border-b pb-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-24 rounded object-cover"
              />

              <div className="ml-5 flex-1">

                <h3 className="font-semibold">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.color} | {item.size}
                </p>

                <p className="text-sm text-gray-500">
                  Quantity : {item.quantity}
                </p>

              </div>

              <div className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}

        </div>

        {/* PAYMENT */}

        <div className="grid md:grid-cols-2 gap-8">

          <div>

            <h3 className="text-lg font-semibold mb-2">
              Payment
            </h3>

            <p>{order.paymentMethod}</p>

            <p className="text-green-600 mt-2">
              Paid
            </p>

          </div>

          <div>

            <h3 className="text-lg font-semibold mb-2">
              Delivery Address
            </h3>

            <p>{order.shippingAddress.fullName}</p>

            <p>{order.shippingAddress.address}</p>

            <p>
              {order.shippingAddress.city},{" "}
              {order.shippingAddress.state}
            </p>

            <p>{order.shippingAddress.pinCode}</p>

            <p>{order.shippingAddress.country}</p>

            <p>{order.shippingAddress.phone}</p>

          </div>

        </div>

        {/* TOTAL */}

        <div className="border-t mt-10 pt-6 flex justify-between text-xl font-bold">

          <span>Total Paid</span>

          <span>${order.totalPrice.toFixed(2)}</span>

        </div>

      </div>
    </div>
  );
};

export default OrderConfirmPage;