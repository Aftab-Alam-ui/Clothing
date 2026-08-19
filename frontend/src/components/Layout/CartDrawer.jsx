import React from "react";
import { IoMdClose } from "react-icons/io";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CartContents from "../Cart/CartContents";

const CartDrawer = ({ drawerOpen, toggleCartDrawer }) => {
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.cart);

  const subtotal = cart?.totalPrice || 0;

  const cartCount =
    cart?.products?.reduce((total, item) => total + item.quantity, 0) || 0;
  const handleCheckout = () => {
    if (!cartCount) return;

    toggleCartDrawer();
    navigate("/checkout");
  };
  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={toggleCartDrawer}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300
        ${drawerOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      {/* DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full
        w-full sm:w-[420px] lg:w-[460px]
        bg-white z-50 shadow-2xl
        flex flex-col
        transition-transform duration-500 ease-out
        ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-gray-100">
          <div>
            <p className="text-[11px] uppercase tracking-[3px] text-gray-500 mb-1">
              Shopping Bag
            </p>

            <h2 className="text-xl font-semibold text-gray-900">
              Your Cart ({cartCount})
            </h2>
          </div>

          {/* CLOSE BUTTON */}
          <button
            onClick={toggleCartDrawer}
            className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
          >
            <IoMdClose className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* CART CONTENT */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 scrollbar-hide">
          <CartContents />
        </div>

        {/* FOOTER */}
        <div className="border-t border-gray-200 bg-white p-4 sm:p-6 space-y-4">
          {/* TOTAL */}
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm">Subtotal</span>

            <span className="text-lg font-semibold text-black">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          {/* CHECKOUT BUTTON */}
          <button
            onClick={handleCheckout}
            disabled={!cartCount}
            className={`w-full h-12 sm:h-14 rounded-full text-sm sm:text-base font-semibold transition-all duration-300
    ${
      cartCount
        ? "bg-black text-white hover:bg-gray-900 active:scale-[0.98]"
        : "bg-gray-300 text-gray-500 cursor-not-allowed"
    }`}
          >
            Proceed to Checkout
          </button>

          {/* CONTINUE SHOPPING */}
          <button
            onClick={toggleCartDrawer}
            className="w-full h-12 rounded-full border border-gray-300
            text-sm font-medium
            hover:border-black hover:text-black
            transition-all duration-300"
          >
            Continue Shopping
          </button>

          {/* NOTE */}
          <p className="text-xs leading-5 text-gray-500 text-center px-2">
            Shipping, taxes, and discount codes calculated at checkout.
          </p>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
