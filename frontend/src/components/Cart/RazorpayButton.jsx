import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

const RazorpayButton = ({
  checkoutId,
  onSuccess,
  onError,
}) => {
  const { user } = useSelector(
    (state) => state.auth
  );

  const [isLoading, setIsLoading] =
    useState(false);

  const API_URL =
    `${import.meta.env.VITE_BACKEND_URL}/api/checkout`;

  const token = user?.token;

  const razorpayKeyId =
    import.meta.env.VITE_RAZORPAY_KEY_ID;

  // =====================================================
  // LOAD RAZORPAY SCRIPT
  // =====================================================

  useEffect(() => {
    const loadRazorpayScript = () => {
      // Razorpay already loaded
      if (window.Razorpay) {
        return;
      }

      const script =
        document.createElement("script");

      script.src =
        "https://checkout.razorpay.com/v1/checkout.js";

      script.async = true;

      script.onload = () => {
        console.log(
          "RAZORPAY SDK LOADED"
        );
      };

      script.onerror = () => {
        console.error(
          "FAILED TO LOAD RAZORPAY SDK"
        );
      };

      document.body.appendChild(script);
    };

    loadRazorpayScript();
  }, []);

  // =====================================================
  // HANDLE RAZORPAY PAYMENT
  // =====================================================

  const handlePayment = async () => {
    try {
      setIsLoading(true);

      // -----------------------------------------
      // VALIDATE TOKEN
      // -----------------------------------------

      if (!token) {
        throw new Error(
          "Authentication token is missing"
        );
      }

      // -----------------------------------------
      // VALIDATE CHECKOUT ID
      // -----------------------------------------

      if (!checkoutId) {
        throw new Error(
          "Checkout ID is missing"
        );
      }

      // -----------------------------------------
      // VALIDATE RAZORPAY KEY
      // -----------------------------------------

      if (!razorpayKeyId) {
        throw new Error(
          "Razorpay Key ID is missing"
        );
      }

      // -----------------------------------------
      // WAIT FOR RAZORPAY SDK
      // -----------------------------------------

      if (!window.Razorpay) {
        throw new Error(
          "Razorpay SDK is not loaded yet. Please try again."
        );
      }

      console.log(
        "================================="
      );

      console.log(
        "RAZORPAY PAYMENT STARTED"
      );

      console.log(
        "CHECKOUT ID:",
        checkoutId
      );

      console.log(
        "USER ID:",
        user?._id
      );

      console.log(
        "================================="
      );

      // =================================================
      // 1. CREATE RAZORPAY ORDER
      // =================================================

      console.log(
        "CREATING RAZORPAY ORDER..."
      );

      const { data } =
        await axios.post(
          `${API_URL}/${checkoutId}/razorpay/create-order`,
          {},
          {
            headers: {
              Authorization:
                `Bearer ${token}`,

              "Content-Type":
                "application/json",
            },
          }
        );

      console.log(
        "RAZORPAY CREATE ORDER RESPONSE:",
        data
      );

      if (
        !data?.success ||
        !data?.order?.id
      ) {
        throw new Error(
          data?.message ||
            "Failed to create Razorpay order"
        );
      }

      const razorpayOrder =
        data.order;

      // =================================================
      // 2. RAZORPAY CHECKOUT OPTIONS
      // =================================================

      const options = {
        key: razorpayKeyId,

        amount:
          razorpayOrder.amount,

        currency:
          razorpayOrder.currency,

        name: "Your Store",

        description:
          "Order Payment",

        order_id:
          razorpayOrder.id,

        // -----------------------------------------
        // CUSTOMER DETAILS
        // -----------------------------------------

        prefill: {
          name:
            user?.name || "",

          email:
            user?.email || "",

          contact:
            user?.phone || "",
        },

        // -----------------------------------------
        // THEME
        // -----------------------------------------

        theme: {
          color: "#000000",
        },

        // =================================================
        // PAYMENT SUCCESS
        // =================================================

        handler: async function (
          response
        ) {
          console.log(
            "================================="
          );

          console.log(
            "RAZORPAY PAYMENT SUCCESS CALLBACK"
          );

          console.log(
            "RAZORPAY RESPONSE:",
            response
          );

          console.log(
            "================================="
          );

          try {
            // -----------------------------------------
            // VALIDATE RESPONSE
            // -----------------------------------------

            if (
              !response?.razorpay_payment_id ||
              !response?.razorpay_order_id ||
              !response?.razorpay_signature
            ) {
              throw new Error(
                "Incomplete Razorpay payment response"
              );
            }

            // =================================================
            // 3. VERIFY PAYMENT ON BACKEND
            // =================================================

            console.log(
              "VERIFYING RAZORPAY PAYMENT..."
            );

            const verifyResponse =
              await axios.post(
                `${API_URL}/${checkoutId}/razorpay/verify`,

                {
                  razorpay_payment_id:
                    response.razorpay_payment_id,

                  razorpay_order_id:
                    response.razorpay_order_id,

                  razorpay_signature:
                    response.razorpay_signature,
                },

                {
                  headers: {
                    Authorization:
                      `Bearer ${token}`,

                    "Content-Type":
                      "application/json",
                  },
                }
              );

            console.log(
              "RAZORPAY VERIFY RESPONSE:",
              verifyResponse.data
            );

            // -----------------------------------------
            // CHECK VERIFICATION RESULT
            // -----------------------------------------

            if (
              !verifyResponse.data?.success
            ) {
              throw new Error(
                verifyResponse.data?.message ||
                  "Payment verification failed"
              );
            }

            console.log(
              "================================="
            );

            console.log(
              "RAZORPAY PAYMENT VERIFIED"
            );

            console.log(
              "PAYMENT ID:",
              response.razorpay_payment_id
            );

            console.log(
              "ORDER ID:",
              response.razorpay_order_id
            );

            console.log(
              "================================="
            );

            // -----------------------------------------
            // PAYMENT SUCCESS
            // -----------------------------------------

            onSuccess?.(
              verifyResponse.data
            );

          } catch (error) {
            console.error(
              "RAZORPAY PAYMENT VERIFICATION ERROR:",

              error.response?.data ||
                error.message ||
                error
            );

            onError?.(error);
          }
        },

        // =================================================
        // PAYMENT MODAL CLOSED
        // =================================================

        modal: {
          ondismiss: function () {
            console.log(
              "RAZORPAY PAYMENT MODAL CLOSED"
            );

            setIsLoading(false);
          },
        },
      };

      // =================================================
      // 4. CREATE RAZORPAY INSTANCE
      // =================================================

      console.log(
        "OPENING RAZORPAY CHECKOUT..."
      );

      const razorpay =
        new window.Razorpay(options);

      // =================================================
      // PAYMENT FAILED
      // =================================================

      razorpay.on(
        "payment.failed",

        function (response) {
          console.error(
            "================================="
          );

          console.error(
            "RAZORPAY PAYMENT FAILED"
          );

          console.error(
            "RAZORPAY FAILURE RESPONSE:",
            response
          );

          console.error(
            "================================="
          );

          setIsLoading(false);

          onError?.(
            response
          );
        }
      );

      // =================================================
      // 5. OPEN RAZORPAY
      // =================================================

      razorpay.open();

    } catch (error) {
      console.error(
        "================================="
      );

      console.error(
        "RAZORPAY PAYMENT ERROR"
      );

      console.error(
        error.response?.data ||
          error.message ||
          error
      );

      console.error(
        "================================="
      );

      setIsLoading(false);

      onError?.(error);
    }
  };

  // =====================================================
  // VALIDATION UI
  // =====================================================

  if (!token) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
        Authentication token is missing.
      </div>
    );
  }

  if (!checkoutId) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
        Checkout ID is missing.
      </div>
    );
  }

  if (!razorpayKeyId) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
        Razorpay Key ID is missing.
      </div>
    );
  }

  // =====================================================
  // BUTTON
  // =====================================================

  return (
    <button
      type="button"
      onClick={handlePayment}
      disabled={isLoading}
      className="w-full rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isLoading
        ? "Processing Payment..."
        : "Pay with Razorpay"}
    </button>
  );
};

export default RazorpayButton;