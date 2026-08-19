import React, {
  useEffect,
  useState,
} from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { useNavigate } from "react-router-dom";

// ==========================================
// RAZORPAY
// ==========================================

import RazorpayButton from "../Cart/RazorpayButton";

// ==========================================
// CHECKOUT REDUX
// ==========================================

import {
  createCheckout,
  finalizeCheckout,
} from "../../redux/slices/checkoutSlice";

// ==========================================
// COMPONENT
// ==========================================

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ==========================================
  // REDUX STATE
  // ==========================================

  const { user } = useSelector(
    (state) => state.auth
  );

  const { cart } = useSelector(
    (state) => state.cart
  );

  const {
    checkout,
    loading,
  } = useSelector(
    (state) => state.checkout
  );

  // ==========================================
  // SHIPPING ADDRESS
  // ==========================================

  const [
    shippingAddress,
    setShippingAddress,
  ] = useState({
    fullName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    country: "",
    phone: "",
  });

  // ==========================================
  // DEBUG CHECKOUT STATE
  // ==========================================

  console.log(
    "CHECKOUT REDUX STATE:",
    checkout
  );

  console.log(
    "CHECKOUT ID:",
    checkout?._id
  );

  // ==========================================
  // AUTH CHECK
  // ==========================================

  useEffect(() => {
    if (!user) {
      navigate("/login", {
        replace: true,
        state: {
          from: "/checkout",
        },
      });
    }
  }, [user, navigate]);

  // ==========================================
  // CREATE CHECKOUT
  // ==========================================

  const handleCreateCheckout = async (e) => {
    e.preventDefault();

    // ------------------------------------------
    // PREVENT DUPLICATE CHECKOUT
    // ------------------------------------------

    if (checkout?._id) {
      console.log(
        "Checkout already exists:",
        checkout._id
      );

      return;
    }

    // ------------------------------------------
    // VALIDATE CART
    // ------------------------------------------

    if (
      !cart ||
      !cart.products ||
      cart.products.length === 0
    ) {
      alert("Your cart is empty");
      return;
    }

    // ------------------------------------------
    // VALIDATE USER
    // ------------------------------------------

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      // ========================================
      // CHECKOUT DATA
      // ========================================

      const checkoutData = {
        checkoutItems:
          cart.products,

        shippingAddress: {
          address:
            shippingAddress.address,

          city:
            shippingAddress.city,

          postalCode:
            shippingAddress.pinCode,

          country:
            shippingAddress.country,
        },

        // ======================================
        // RAZORPAY
        // ======================================

        paymentMethod:
          "Razorpay",

        totalPrice:
          Number(cart.totalPrice),
      };

      console.log(
        "CREATING CHECKOUT WITH:",
        checkoutData
      );

      // ========================================
      // CREATE CHECKOUT
      // ========================================

      const result =
        await dispatch(
          createCheckout(
            checkoutData
          )
        );

      // ========================================
      // CHECK REJECTED
      // ========================================

      if (
        createCheckout.rejected.match(
          result
        )
      ) {
        console.error(
          "CREATE CHECKOUT FAILED:",
          result.payload
        );

        alert(
          result.payload?.message ||
            "Unable to create checkout"
        );

        return;
      }

      // ========================================
      // CHECK SUCCESS
      // ========================================

      console.log(
        "CHECKOUT CREATED SUCCESSFULLY:",
        result.payload
      );

      console.log(
        "CREATED CHECKOUT ID:",
        result.payload?._id
      );

    } catch (error) {
      console.error(
        "CHECKOUT CREATION ERROR:",
        error
      );

      alert(
        error.message ||
          "Unable to create checkout"
      );
    }
  };

  // ==========================================
  // RAZORPAY PAYMENT SUCCESS
  // ==========================================

  const handlePaymentSuccess =
    async (paymentData) => {
      try {
        console.log(
          "================================="
        );

        console.log(
          "RAZORPAY PAYMENT SUCCESS:"
        );

        console.log(
          "PAYMENT DATA:",
          paymentData
        );

        console.log(
          "================================="
        );

        // ======================================
        // MAKE SURE CHECKOUT EXISTS
        // ======================================

        if (!checkout?._id) {
          throw new Error(
            "Checkout ID is missing"
          );
        }

        console.log(
          "FINALIZING CHECKOUT:",
          checkout._id
        );

        // ======================================
        // FINALIZE CHECKOUT
        // ======================================
        //
        // RazorpayButton has already:
        //
        // 1. Created Razorpay order
        // 2. Opened Razorpay checkout
        // 3. Received payment response
        // 4. Verified payment on backend
        //
        // Therefore, at this point we can
        // safely finalize the checkout.
        // ======================================

        const finalizeResult =
          await dispatch(
            finalizeCheckout(
              checkout._id
            )
          );

        // ======================================
        // FINALIZE FAILED
        // ======================================

        if (
          finalizeCheckout.rejected.match(
            finalizeResult
          )
        ) {
          console.error(
            "FINALIZE CHECKOUT FAILED:",
            finalizeResult.payload
          );

          throw new Error(
            finalizeResult.payload
              ?.message ||
              "Failed to create order"
          );
        }

        // ======================================
        // FINALIZE SUCCESS
        // ======================================

        console.log(
          "ORDER CREATED SUCCESSFULLY:",
          finalizeResult.payload
        );

        // ======================================
        // CART
        // ======================================
        //
        // DO NOT call clearCart() here.
        //
        // The backend finalize route already
        // clears the cart after creating the
        // order.
        // ======================================

        // ======================================
        // NAVIGATE
        // ======================================

        navigate(
          "/order-confirmation"
        );

      } catch (error) {
        console.error(
          "CHECKOUT PAYMENT FLOW FAILED:",
          error
        );

        alert(
          error.message ||
            "Payment processing failed"
        );
      }
    };

  // ==========================================
  // RAZORPAY ERROR
  // ==========================================

  const handlePaymentError =
    (error) => {
      console.error(
        "RAZORPAY PAYMENT ERROR:",
        error?.response?.data ||
          error?.message ||
          error
      );

      alert(
        error?.response?.data
          ?.message ||
          error?.message ||
          "Razorpay payment failed"
      );
    };

  // ==========================================
  // EMPTY CART
  // ==========================================

  if (
    !cart ||
    !cart.products ||
    cart.products.length === 0
  ) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold">
          Your cart is empty
        </h2>

        <button
          onClick={() =>
            navigate("/")
          }
          className="mt-5 bg-black text-white px-6 py-3 rounded"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6">

      {/* ======================================
          LEFT - CHECKOUT FORM
      ======================================= */}

      <div className="bg-white rounded-lg p-6">

        <h2 className="text-2xl uppercase mb-6">
          Checkout
        </h2>

        <form
          onSubmit={
            handleCreateCheckout
          }
        >

          {/* ==================================
              CONTACT DETAILS
          ================================== */}

          <h3 className="text-lg mb-4">
            Contact Details
          </h3>

          <div className="mb-4">

            <label className="block mb-1">
              Email
            </label>

            <input
              type="email"
              disabled
              value={
                user?.email || ""
              }
              className="w-full border rounded p-2 bg-gray-100"
            />

          </div>

          {/* ==================================
              DELIVERY
          ================================== */}

          <h3 className="text-lg mb-4">
            Delivery
          </h3>

          {/* ==================================
              NAME
          ================================== */}

          <div className="grid grid-cols-2 gap-4 mb-4">

            <input
              placeholder="First Name"
              value={
                shippingAddress.fullName
              }
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  fullName:
                    e.target.value,
                })
              }
              className="border rounded p-2"
              required
              disabled={
                Boolean(
                  checkout?._id
                )
              }
            />

            <input
              placeholder="Last Name"
              value={
                shippingAddress.lastName
              }
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  lastName:
                    e.target.value,
                })
              }
              className="border rounded p-2"
              required
              disabled={
                Boolean(
                  checkout?._id
                )
              }
            />

          </div>

          {/* ==================================
              ADDRESS
          ================================== */}

          <input
            placeholder="Address"
            className="border rounded p-2 w-full mb-4"
            value={
              shippingAddress.address
            }
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                address:
                  e.target.value,
              })
            }
            required
            disabled={
              Boolean(
                checkout?._id
              )
            }
          />

          {/* ==================================
              CITY / STATE / PIN
          ================================== */}

          <div className="grid grid-cols-3 gap-4 mb-4">

            <input
              placeholder="City"
              className="border rounded p-2"
              value={
                shippingAddress.city
              }
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  city:
                    e.target.value,
                })
              }
              required
              disabled={
                Boolean(
                  checkout?._id
                )
              }
            />

            <input
              placeholder="State"
              className="border rounded p-2"
              value={
                shippingAddress.state
              }
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  state:
                    e.target.value,
                })
              }
              required
              disabled={
                Boolean(
                  checkout?._id
                )
              }
            />

            <input
              placeholder="Pin Code"
              className="border rounded p-2"
              value={
                shippingAddress.pinCode
              }
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  pinCode:
                    e.target.value,
                })
              }
              required
              disabled={
                Boolean(
                  checkout?._id
                )
              }
            />

          </div>

          {/* ==================================
              COUNTRY
          ================================== */}

          <input
            placeholder="Country"
            className="border rounded p-2 w-full mb-4"
            value={
              shippingAddress.country
            }
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                country:
                  e.target.value,
              })
            }
            required
            disabled={
              Boolean(
                checkout?._id
              )
            }
          />

          {/* ==================================
              PHONE
          ================================== */}

          <input
            type="tel"
            placeholder="Phone"
            className="border rounded p-2 w-full mb-5"
            value={
              shippingAddress.phone
            }
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                phone:
                  e.target.value,
              })
            }
            required
            disabled={
              Boolean(
                checkout?._id
              )
            }
          />

          {/* ==================================
              PAYMENT SECTION
          ================================== */}

          {!checkout?._id ? (

            <button
              type="submit"
              disabled={loading}
              className="bg-black text-white py-3 rounded w-full hover:bg-gray-800 disabled:opacity-50"
            >
              {loading
                ? "Creating Checkout..."
                : "Proceed To Payment"}
            </button>

          ) : (

            <div>

              <h3 className="text-lg mb-4">
                Pay with Razorpay
              </h3>

              <div className="border rounded-lg p-4">

                <RazorpayButton
                  checkoutId={
                    checkout._id
                  }
                  onSuccess={
                    handlePaymentSuccess
                  }
                  onError={
                    handlePaymentError
                  }
                />

              </div>

            </div>

          )}

        </form>

      </div>

      {/* ======================================
          RIGHT - ORDER SUMMARY
      ======================================= */}

      <div className="bg-gray-50 rounded-lg p-6">

        <h3 className="text-xl font-semibold mb-5">
          Order Summary
        </h3>

        {cart.products.map(
          (item) => (
            <div
              key={`${item.productId}-${item.size}-${item.color}`}
              className="flex items-center border-b py-4"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-24 object-cover rounded"
              />

              <div className="ml-4 flex-1">

                <h4 className="font-semibold">
                  {item.name}
                </h4>

                <p className="text-sm text-gray-500">
                  {item.color} |{" "}
                  {item.size}
                </p>

                <p className="text-sm">
                  Qty:{" "}
                  {item.quantity}
                </p>

              </div>

              <p className="font-semibold">
                ₹
                {(
                  item.price *
                  item.quantity
                ).toFixed(2)}
              </p>

            </div>
          )
        )}

        {/* ==================================
            TOTAL
        ================================== */}

        <div className="border-t mt-5 pt-5 space-y-2">

          <div className="flex justify-between">

            <span>
              Subtotal
            </span>

            <span>
              ₹
              {Number(
                cart.totalPrice
              ).toFixed(2)}
            </span>

          </div>

          <div className="flex justify-between">

            <span>
              Shipping
            </span>

            <span>
              Free
            </span>

          </div>

          <div className="flex justify-between text-lg font-bold">

            <span>
              Total
            </span>

            <span>
              ₹
              {Number(
                cart.totalPrice
              ).toFixed(2)}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;