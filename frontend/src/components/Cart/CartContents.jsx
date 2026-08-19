import React from "react";
import { RiDeleteBin3Line } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import {
  updateCartItem,
  removeCartItem,
} from "../../redux/slices/cartSlice";

const CartContents = () => {
  const dispatch = useDispatch();

  const { cart, loading } = useSelector((state) => state.cart);

  const cartProducts = cart?.products || [];

  // Get the actual product ID safely
  const getProductId = (product) => {
    if (!product?.productId) return null;

    // If populated object
    if (typeof product.productId === "object") {
      return product.productId._id;
    }

    // If normal ObjectId/string
    return product.productId;
  };

  // Increase quantity
  const increaseQuantity = (product) => {
    const productId = getProductId(product);

    if (!productId) {
      console.error("Product ID missing:", product);
      return;
    }

    dispatch(
      updateCartItem({
        productId,
        quantity: product.quantity + 1,
        size: product.size,
        color: product.color,
      }),
    );
  };

  // Decrease quantity
  const decreaseQuantity = (product) => {
    if (product.quantity <= 1) return;

    const productId = getProductId(product);

    if (!productId) {
      console.error("Product ID missing:", product);
      return;
    }

    dispatch(
      updateCartItem({
        productId,
        quantity: product.quantity - 1,
        size: product.size,
        color: product.color,
      }),
    );
  };

  // Delete product
  const deleteProduct = (product) => {
    const productId = getProductId(product);

    if (!productId) {
      console.error("Product ID missing:", product);
      return;
    }

    dispatch(
      removeCartItem({
        productId,
        size: product.size,
        color: product.color,
      }),
    );
  };

  // Empty cart
  if (!cartProducts.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          🛍️
        </div>

        <h3 className="text-lg font-semibold text-gray-900">
          Your cart is empty
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Add some products to your cart.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {cartProducts.map((product) => {
        const productId = getProductId(product);

        return (
          <div
            key={`${productId}-${product.size}-${product.color}`}
            className="flex gap-4 border-b border-gray-100 pb-5"
          >
            {/* IMAGE */}
            <div className="w-[90px] h-[110px] sm:w-[110px] sm:h-[130px] bg-gray-100 rounded-2xl overflow-hidden shrink-0">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                  No Image
                </div>
              )}
            </div>

            {/* CONTENT */}
            <div className="flex-1 flex flex-col justify-between min-w-0">
              {/* TOP */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                    {product.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Size: {product.size || "N/A"}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-500">
                    Color: {product.color || "N/A"}
                  </p>
                </div>

                {/* DELETE */}
                <button
                  type="button"
                  onClick={() => deleteProduct(product)}
                  disabled={loading}
                  className="text-gray-400 hover:text-red-500 transition shrink-0 disabled:opacity-50"
                  aria-label="Remove product"
                >
                  <RiDeleteBin3Line className="w-5 h-5" />
                </button>
              </div>

              {/* BOTTOM */}
              <div className="flex items-center justify-between mt-4 gap-3">
                {/* QUANTITY */}
                <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(product)}
                    disabled={loading || product.quantity <= 1}
                    className="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    −
                  </button>

                  <span className="w-8 text-center text-sm font-medium">
                    {product.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => increaseQuantity(product)}
                    disabled={loading}
                    className="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    +
                  </button>
                </div>

                {/* PRICE */}
                <p className="text-sm sm:text-base font-semibold text-black whitespace-nowrap">
                  ${Number(product.price || 0).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CartContents;