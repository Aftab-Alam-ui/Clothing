
import React from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiStar } from "react-icons/fi";

const ProductGrid = ({ products = [], loading, error }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="aspect-[3/4] bg-gray-200" />

            <div className="mt-4">
              <div className="h-3 bg-gray-200 rounded w-20 mb-3" />
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-4 bg-gray-200 rounded w-24" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-sm text-red-500 mb-2">
            Something went wrong
          </p>

          <p className="text-gray-500 text-sm">
            {error}
          </p>
        </div>
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-500">
          No products found.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-12">

      {products.map((product) => {
        const image =
          product.image?.[0]?.url ||
          product.images?.[0]?.url ||
          "https://via.placeholder.com/500";

        const secondImage =
          product.image?.[1]?.url ||
          product.images?.[1]?.url ||
          image;

        const discount =
          product.discountPrice &&
          product.price > product.discountPrice
            ? Math.round(
                ((product.price - product.discountPrice) /
                  product.price) *
                  100
              )
            : 0;

        return (
          <article
            key={product._id}
            className="group"
          >
            {/* IMAGE */}
            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">

              <Link to={`/product/${product._id}`}>
                <img
                  src={image}
                  alt={
                    product.image?.[0]?.altText ||
                    product.name
                  }
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.04]"
                />

                {secondImage !== image && (
                  <img
                    src={secondImage}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                )}
              </Link>

              {/* NEW BADGE */}
              <span className="absolute top-3 left-3 bg-white px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium">
                New
              </span>

              {/* DISCOUNT */}
              {discount > 0 && (
                <span className="absolute top-11 left-3 bg-black text-white px-3 py-1.5 text-[10px] uppercase tracking-[0.15em]">
                  -{discount}%
                </span>
              )}

              {/* WISHLIST */}
              <button
                type="button"
                className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white"
              >
                <FiHeart size={16} />
              </button>

              {/* QUICK VIEW */}
              <Link
                to={`/product/${product._id}`}
                className="absolute bottom-0 left-0 right-0 bg-black text-white text-center py-3 text-xs uppercase tracking-[0.15em] translate-y-full group-hover:translate-y-0 transition-transform duration-300"
              >
                View Product
              </Link>
            </div>

            {/* INFO */}
            <div className="pt-4">

              {product.brand && (
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2">
                  {product.brand}
                </p>
              )}

              <Link to={`/product/${product._id}`}>
                <h3 className="text-sm font-medium text-gray-900 leading-5 hover:underline underline-offset-4 line-clamp-2">
                  {product.name}
                </h3>
              </Link>

              {/* RATING */}
              <div className="flex items-center gap-1 mt-2">
                <FiStar
                  size={12}
                  className="fill-current"
                />

                <span className="text-xs text-gray-500">
                  {product.rating
                    ? product.rating.toFixed(1)
                    : "0.0"}
                </span>

                <span className="text-xs text-gray-300">
                  ({product.numReviews || 0})
                </span>
              </div>

              {/* PRICE */}
              <div className="flex items-center gap-2 mt-3">

                {product.discountPrice ? (
                  <>
                    <span className="text-sm font-semibold text-gray-900">
                      ${product.discountPrice.toFixed(2)}
                    </span>

                    <span className="text-xs text-gray-400 line-through">
                      ${product.price.toFixed(2)}
                    </span>
                  </>
                ) : (
                  <span className="text-sm font-semibold text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                )}

              </div>

            </div>
          </article>
        );
      })}

    </div>
  );
};

export default ProductGrid;

