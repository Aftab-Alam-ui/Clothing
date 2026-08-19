import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  FiHeart,
  FiTruck,
  FiRefreshCcw,
  FiShield,
  FiMinus,
  FiPlus,
  FiCheck,
} from "react-icons/fi";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import ProductGrid from "./ProductGrid";

import {
  fetchProductDetails,
  fetchSimilarProducts,
} from "../../redux/slices/productsSlice";

import { addToCart } from "../../redux/slices/cartSlice";

const ProductDetails = ({ productId }) => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selectedProduct, loading, error, similarProducts } = useSelector(
    (state) => state.products,
  );

  const { user, guestId } = useSelector((state) => state.auth);

  // --------------------------------------------------
  // LOCAL STATE
  // --------------------------------------------------

  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const productFetchId = productId || id;

  // --------------------------------------------------
  // FETCH PRODUCT
  // --------------------------------------------------

  useEffect(() => {
    if (!productFetchId) return;

    dispatch(fetchProductDetails(productFetchId));
    dispatch(fetchSimilarProducts(productFetchId));
  }, [dispatch, productFetchId]);

  // --------------------------------------------------
  // DERIVED VALUES
  // --------------------------------------------------

  const currentImage = mainImage || selectedProduct?.image?.[0]?.url || "";

  const currentColor = selectedColor || selectedProduct?.colors?.[0] || "";

  const currentSize = selectedSize || selectedProduct?.sizes?.[0] || "";

  const stock = selectedProduct?.countInStock || 0;

  const hasDiscount =
    selectedProduct?.discountPrice &&
    selectedProduct.discountPrice < selectedProduct.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((selectedProduct.price - selectedProduct.discountPrice) /
          selectedProduct.price) *
          100,
      )
    : 0;

  // --------------------------------------------------
  // QUANTITY
  // --------------------------------------------------

  const increaseQuantity = () => {
    setQuantity((prev) => Math.min(prev + 1, stock));
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // --------------------------------------------------
  // ADD TO CART
  // --------------------------------------------------

  const handleAddToCart = async () => {
    if (!selectedProduct) return;

    if (stock <= 0) {
      toast.error("This product is out of stock.");
      return;
    }

    if (!currentSize) {
      toast.error("Please select a size.");
      return;
    }

    if (!currentColor) {
      toast.error("Please select a color.");
      return;
    }

    try {
      setIsAddingToCart(true);

      await dispatch(
        addToCart({
          productId: productFetchId,
          quantity,
          size: currentSize,
          color: currentColor,
          guestId,
          userId: user?._id,
        }),
      ).unwrap();

      toast.success("Product added to cart!");
    } catch (err) {
      toast.error(err?.message || err || "Failed to add product to cart.");
    } finally {
      setIsAddingToCart(false);
    }
  };

  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (loading && !selectedProduct) {
    return (
      <section className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-gray-200 border-t-black rounded-full animate-spin mx-auto mb-4" />

          <p className="text-sm text-gray-500">Loading product...</p>
        </div>
      </section>
    );
  }

  // --------------------------------------------------
  // ERROR
  // --------------------------------------------------

  if (error && !selectedProduct) {
    return (
      <section className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
            <span className="text-red-500 text-xl">!</span>
          </div>

          <h2 className="text-xl font-semibold text-gray-900">
            Something went wrong
          </h2>

          <p className="text-sm text-gray-500 mt-2">{error}</p>
        </div>
      </section>
    );
  }

  // --------------------------------------------------
  // PRODUCT NOT FOUND
  // --------------------------------------------------

  if (!selectedProduct) {
    return (
      <section className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-500">Product not found.</p>
      </section>
    );
  }

  // --------------------------------------------------
  // MAIN UI
  // --------------------------------------------------

  return (
    <section className="bg-white min-h-screen">
      <div
        className="
          max-w-[1200px]
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          py-6
          sm:py-8
          lg:py-10
        "
      >
        {/* =====================================================
            PRODUCT SECTION
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)]
            gap-8
            lg:gap-10
            xl:gap-12
            items-start
          "
        >
          {/* =================================================
              LEFT SIDE
          ================================================== */}

          <div className="w-full min-w-0">
            <div
              className="
                flex
                flex-col-reverse
                sm:flex-row
                gap-3
                sm:gap-4
                items-start
              "
            >
              {/* ---------------------------------------------
                  THUMBNAILS
              ---------------------------------------------- */}

              {selectedProduct.image?.length > 0 && (
                <div
                  className="
                    flex
                    sm:flex-col
                    gap-2.5
                    w-full
                    sm:w-auto
                    overflow-x-auto
                    sm:overflow-visible
                    scrollbar-hide
                  "
                >
                  {selectedProduct.image.map((image, index) => (
                    <button
                      key={`${image.url}-${index}`}
                      type="button"
                      onClick={() => setMainImage(image.url)}
                      className={`
                          flex-shrink-0
                          w-[58px]
                          h-[72px]
                          sm:w-[62px]
                          sm:h-[78px]
                          overflow-hidden
                          rounded-lg
                          bg-gray-100
                          border
                          transition-all
                          duration-200
                          ${
                            currentImage === image.url
                              ? "border-black ring-1 ring-black"
                              : "border-gray-200 hover:border-gray-500"
                          }
                        `}
                    >
                      <img
                        src={image.url}
                        alt={image.altText || selectedProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* ---------------------------------------------
                  MAIN IMAGE
              ---------------------------------------------- */}

              <div
                className="
                  relative
                  w-full
                  max-w-[480px]
                  mx-auto
                  sm:mx-0
                "
              >
                <div
                  className="
                    relative
                    overflow-hidden
                    rounded-xl
                    sm:rounded-2xl
                    bg-[#f5f5f5]
                    aspect-[4/5]
                    max-h-[580px]
                  "
                >
                  {currentImage ? (
                    <img
                      src={currentImage}
                      alt={selectedProduct.name}
                      className="
                        w-full
                        h-full
                        object-cover
                        transition-transform
                        duration-500
                        hover:scale-[1.03]
                      "
                    />
                  ) : (
                    <div
                      className="
                        w-full
                        h-full
                        flex
                        items-center
                        justify-center
                        text-gray-400
                      "
                    >
                      No Image Available
                    </div>
                  )}

                  {/* SALE */}

                  {hasDiscount && (
                    <div className="absolute top-4 left-4">
                      <span
                        className="
                          inline-flex
                          items-center
                          px-3
                          py-1.5
                          rounded-full
                          bg-black
                          text-white
                          text-[10px]
                          font-semibold
                          tracking-[1.3px]
                          uppercase
                        "
                      >
                        Sale
                      </span>
                    </div>
                  )}

                  {/* WISHLIST */}

                  <button
                    type="button"
                    className="
                      absolute
                      top-4
                      right-4
                      w-10
                      h-10
                      rounded-full
                      bg-white/95
                      shadow-md
                      flex
                      items-center
                      justify-center
                      text-gray-700
                      hover:bg-black
                      hover:text-white
                      transition-all
                      duration-300
                    "
                    aria-label="Add to wishlist"
                  >
                    <FiHeart size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              RIGHT SIDE
          ================================================== */}

          <div
            className="
    w-full
    max-w-[420px]
    lg:max-w-[420px]
    xl:max-w-[440px]
    mx-auto
    lg:mx-0
  "
          >
            {/* COLLECTION */}
            <div className="mb-1.5">
              <span
                className="
        text-[9px]
        sm:text-[10px]
        uppercase
        tracking-[2px]
        text-gray-500
      "
              >
                {selectedProduct.collections || "Premium Collection"}
              </span>
            </div>

            {/* PRODUCT NAME */}
            <h1
              className="
      text-xl
      sm:text-2xl
      lg:text-[30px]
      xl:text-[32px]
      font-semibold
      tracking-tight
      leading-[1.1]
      text-gray-950
    "
            >
              {selectedProduct.name}
            </h1>

            {/* RATING */}
            <div className="flex items-center gap-2 mt-2.5">
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold">
                  {selectedProduct.rating?.toFixed(1) || "0.0"}
                </span>

                <span className="text-yellow-500 text-xs">★</span>
              </div>

              <span className="text-xs text-gray-400">
                ({selectedProduct.numReviews || 0} reviews)
              </span>
            </div>

            {/* PRICE */}
            <div className="flex items-center flex-wrap gap-2 mt-3">
              {hasDiscount ? (
                <>
                  <span
                    className="
            text-xl
            sm:text-2xl
            font-semibold
            text-gray-950
          "
                  >
                    ${selectedProduct.discountPrice.toFixed(2)}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ${selectedProduct.price.toFixed(2)}
                  </span>

                  <span
                    className="
            text-[10px]
            font-semibold
            text-green-700
            bg-green-50
            px-2
            py-1
            rounded-full
          "
                  >
                    {discountPercentage}% OFF
                  </span>
                </>
              ) : (
                <span
                  className="
          text-xl
          sm:text-2xl
          font-semibold
          text-gray-950
        "
                >
                  ${selectedProduct.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* DESCRIPTION */}
            <p
              className="
      mt-3
      text-xs
      sm:text-sm
      text-gray-600
      leading-5
      max-w-md
    "
            >
              {selectedProduct.description}
            </p>

            {/* DIVIDER */}
            <div
              className="
      border-t
      border-gray-200
      mt-4
      pt-4
    "
            >
              {/* COLOR */}
              {selectedProduct.colors?.length > 0 && (
                <div>
                  <div className="mb-2">
                    <h3 className="text-xs font-semibold text-gray-900">
                      Color
                    </h3>

                    <p className="text-[10px] text-gray-500 mt-0.5">
                      Selected: {currentColor}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        title={color}
                        onClick={() => setSelectedColor(color)}
                        className={`
                w-8
                h-8
                rounded-full
                border-2
                transition-all
                duration-200
                ${
                  currentColor === color
                    ? "border-black scale-110 ring-1 ring-white ring-offset-1"
                    : "border-gray-300 hover:scale-105"
                }
              `}
                        style={{
                          backgroundColor: color.toLowerCase(),
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* SIZE */}
              {selectedProduct.sizes?.length > 0 && (
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-semibold text-gray-900">
                      Select Size
                    </h3>

                    <button
                      type="button"
                      className="
              text-[10px]
              text-gray-500
              underline
              underline-offset-2
              hover:text-black
            "
                    >
                      Size Guide
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`
                min-w-[42px]
                h-8
                px-2.5
                rounded-md
                border
                text-xs
                font-medium
                transition-all
                duration-200
                ${
                  currentSize === size
                    ? "bg-black text-white border-black"
                    : "border-gray-300 text-gray-700 hover:border-black"
                }
              `}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STOCK */}
              <div className="mt-4">
                {stock > 0 ? (
                  <div
                    className="
            flex
            items-center
            gap-1.5
            text-xs
            text-green-700
          "
                  >
                    <FiCheck size={13} />

                    <span>
                      {stock <= 5
                        ? `Only ${stock} left in stock`
                        : "In stock and ready to ship"}
                    </span>
                  </div>
                ) : (
                  <div className="text-xs text-red-600">Out of stock</div>
                )}
              </div>

              {/* QUANTITY */}
              <div className="mt-4">
                <h3 className="text-xs font-semibold text-gray-900 mb-1.5">
                  Quantity
                </h3>

                <div
                  className="
          inline-flex
          items-center
          border
          border-gray-300
          rounded-full
          overflow-hidden
        "
                >
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    className="
            w-8
            h-8
            flex
            items-center
            justify-center
            hover:bg-gray-100
            disabled:opacity-40
            transition
          "
                  >
                    <FiMinus size={12} />
                  </button>

                  <span className="w-8 text-center text-xs font-semibold">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    disabled={quantity >= stock || stock === 0}
                    className="
            w-8
            h-8
            flex
            items-center
            justify-center
            hover:bg-gray-100
            disabled:opacity-40
            transition
          "
                  >
                    <FiPlus size={12} />
                  </button>
                </div>
              </div>

              {/* BUTTONS */}
              <div
                className="
        grid
        grid-cols-1
        sm:grid-cols-2
        gap-2
        mt-4
      "
              >
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isAddingToCart || stock === 0}
                  className={`
          h-10
          rounded-full
          text-xs
          font-semibold
          flex
          items-center
          justify-center
          transition-all
          duration-300
          ${
            isAddingToCart || stock === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-black text-white hover:bg-gray-800 active:scale-[0.98]"
          }
        `}
                >
                  {isAddingToCart
                    ? "Adding..."
                    : stock === 0
                      ? "Out of Stock"
                      : "Add to Cart"}
                </button>

                <button
                  type="button"
                  disabled={stock === 0}
                  className="
          h-10
          rounded-full
          border
          border-black
          text-xs
          font-semibold
          flex
          items-center
          justify-center
          hover:bg-black
          hover:text-white
          disabled:border-gray-300
          disabled:text-gray-400
          disabled:hover:bg-transparent
          transition-all
          duration-300
        "
                >
                  Buy Now
                </button>
              </div>
            </div>

            {/* SERVICE FEATURES */}
            <div
              className="
      grid
      grid-cols-1
      sm:grid-cols-3
      gap-3
      mt-4
      pt-4
      border-t
      border-gray-200
    "
            >
              {/* SHIPPING */}
              <div className="flex items-center gap-2">
                <div
                  className="
          w-7
          h-7
          rounded-full
          bg-gray-100
          flex
          items-center
          justify-center
          flex-shrink-0
        "
                >
                  <FiTruck size={13} />
                </div>

                <div>
                  <p className="text-[10px] font-semibold text-gray-900">
                    Free Shipping
                  </p>

                  <p className="text-[9px] text-gray-500 mt-0.5">
                    Orders over $50
                  </p>
                </div>
              </div>

              {/* RETURNS */}
              <div className="flex items-center gap-2">
                <div
                  className="
          w-7
          h-7
          rounded-full
          bg-gray-100
          flex
          items-center
          justify-center
          flex-shrink-0
        "
                >
                  <FiRefreshCcw size={13} />
                </div>

                <div>
                  <p className="text-[10px] font-semibold text-gray-900">
                    Easy Returns
                  </p>

                  <p className="text-[9px] text-gray-500 mt-0.5">
                    30-day policy
                  </p>
                </div>
              </div>

              {/* PAYMENT */}
              <div className="flex items-center gap-2">
                <div
                  className="
          w-7
          h-7
          rounded-full
          bg-gray-100
          flex
          items-center
          justify-center
          flex-shrink-0
        "
                >
                  <FiShield size={13} />
                </div>

                <div>
                  <p className="text-[10px] font-semibold text-gray-900">
                    Secure Payment
                  </p>

                  <p className="text-[9px] text-gray-500 mt-0.5">
                    Secure checkout
                  </p>
                </div>
              </div>
            </div>

            {/* PRODUCT DETAILS */}
            <div
              className="
      mt-4
      pt-4
      border-t
      border-gray-200
    "
            >
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Product Details
              </h3>

              <div className="divide-y divide-gray-100">
                {/* BRAND */}
                <div className="flex justify-between gap-3 py-1.5">
                  <span className="text-xs text-gray-500">Brand</span>

                  <span className="text-xs font-medium text-gray-900 text-right">
                    {selectedProduct.brand || "—"}
                  </span>
                </div>

                {/* CATEGORY */}
                <div className="flex justify-between gap-3 py-1.5">
                  <span className="text-xs text-gray-500">Category</span>

                  <span className="text-xs font-medium text-gray-900 text-right">
                    {selectedProduct.category || "—"}
                  </span>
                </div>

                {/* MATERIAL */}
                <div className="flex justify-between gap-3 py-1.5">
                  <span className="text-xs text-gray-500">Material</span>

                  <span className="text-xs font-medium text-gray-900 text-right">
                    {selectedProduct.materials?.join(", ") ||
                      selectedProduct.material?.join(", ") ||
                      "—"}
                  </span>
                </div>

                {/* COLLECTION */}
                <div className="flex justify-between gap-3 py-1.5">
                  <span className="text-xs text-gray-500">Collection</span>

                  <span className="text-xs font-medium text-gray-900 text-right">
                    {selectedProduct.collections || "—"}
                  </span>
                </div>

                {/* SKU */}
                <div className="flex justify-between gap-3 py-1.5">
                  <span className="text-xs text-gray-500">SKU</span>

                  <span className="text-xs font-medium text-gray-900 text-right">
                    {selectedProduct.sku || "—"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            RELATED PRODUCTS
        ====================================================== */}

        {similarProducts?.length > 0 && (
          <div className="mt-16 sm:mt-20 lg:mt-24">
            <div className="text-center mb-8">
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[2.5px]
                  text-gray-500
                  mb-2
                "
              >
                Discover More
              </p>

              <h2
                className="
                  text-2xl
                  sm:text-3xl
                  font-semibold
                  tracking-tight
                  text-gray-950
                "
              >
                You May Also Like
              </h2>

              <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                Explore pieces selected to complement your style.
              </p>
            </div>

            <ProductGrid
              products={similarProducts}
              loading={false}
              error={null}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductDetails;
