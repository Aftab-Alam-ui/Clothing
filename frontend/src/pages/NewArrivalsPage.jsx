
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiHeart,
  FiShoppingBag,
  FiStar,
} from "react-icons/fi";

const NewArrivalsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
        );

        setProducts(data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to fetch new arrivals"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNewArrivals();
  }, []);

  // Loading Skeleton
  if (loading) {
    return (
      <section className="bg-[#fafafa] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          <div className="animate-pulse mb-12">
            <div className="h-4 bg-gray-200 rounded w-24 mb-4" />
            <div className="h-10 bg-gray-200 rounded w-72 mb-4" />
            <div className="h-4 bg-gray-200 rounded w-96 max-w-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[3/4] bg-gray-200 rounded-sm" />

                <div className="mt-4">
                  <div className="h-3 bg-gray-200 rounded w-20 mb-3" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
                  <div className="h-4 bg-gray-200 rounded w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Error State
  if (error) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-4">
            Something went wrong
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-3">
            We couldn't load the collection
          </h2>

          <p className="text-gray-500 mb-6">
            {error}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="bg-black text-white px-7 py-3 text-sm font-medium hover:bg-gray-800 transition"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <main className="bg-[#fafafa] min-h-screen">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#f1f0ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[360px] md:min-h-[430px] flex items-center">

            <div className="max-w-2xl py-16 md:py-20">

              <p className="text-xs uppercase tracking-[0.35em] text-gray-500 mb-5">
                The latest edit
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-gray-900 mb-7">
                New
                <br />
                Arrivals
              </h1>

              <p className="text-sm md:text-base text-gray-600 leading-7 max-w-lg mb-8">
                Discover our latest pieces, thoughtfully designed
                for effortless everyday style. Fresh silhouettes,
                refined details, and timeless essentials.
              </p>

              <Link
                to="/collections/all"
                className="inline-flex items-center gap-3 bg-black text-white px-7 py-3.5 text-sm font-medium hover:bg-gray-800 transition group"
              >
                Explore Collection

                <FiArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  size={17}
                />
              </Link>
            </div>

            {/* Decorative Element */}
            <div className="hidden md:block absolute right-[-80px] top-1/2 -translate-y-1/2">
              <div className="w-[420px] h-[420px] rounded-full border border-gray-300 flex items-center justify-center">
                <div className="w-[300px] h-[300px] rounded-full border border-gray-300 flex items-center justify-center">
                  <span className="text-xs tracking-[0.4em] uppercase text-gray-400 rotate-[-25deg]">
                    New Season
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-3">
              Just in
            </p>

            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Latest Pieces
            </h2>
          </div>

          <div className="text-sm text-gray-500">
            {products.length}{" "}
            {products.length === 1 ? "product" : "products"}
          </div>
        </div>

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="py-24 text-center">
            <FiShoppingBag
              size={35}
              className="mx-auto text-gray-300 mb-5"
            />

            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No new arrivals yet
            </h3>

            <p className="text-gray-500 text-sm mb-6">
              Check back soon for our latest collection.
            </p>

            <Link
              to="/collections/all"
              className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 text-sm"
            >
              Shop All Products
              <FiArrowRight size={16} />
            </Link>
          </div>
        ) : (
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

                  {/* Product Image */}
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

                    {/* New Badge */}
                    <span className="absolute top-3 left-3 bg-white px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium">
                      New
                    </span>

                    {/* Discount Badge */}
                    {discount > 0 && (
                      <span className="absolute top-3 left-3 mt-8 bg-black text-white px-3 py-1.5 text-[10px] uppercase tracking-[0.15em]">
                        -{discount}%
                      </span>
                    )}

                    {/* Wishlist */}
                    <button
                      type="button"
                      className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white"
                      aria-label="Add to wishlist"
                    >
                      <FiHeart size={16} />
                    </button>

                    {/* Quick Shop */}
                    <Link
                      to={`/product/${product._id}`}
                      className="absolute bottom-0 left-0 right-0 bg-black text-white text-center py-3 text-xs uppercase tracking-[0.15em] translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                    >
                      View Product
                    </Link>
                  </div>

                  {/* Product Information */}
                  <div className="pt-4">

                    {/* Brand */}
                    {product.brand && (
                      <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2">
                        {product.brand}
                      </p>
                    )}

                    <Link
                      to={`/product/${product._id}`}
                      className="block"
                    >
                      <h3 className="text-sm font-medium text-gray-900 leading-5 hover:underline underline-offset-4 line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Rating */}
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

                    {/* Price */}
                    <div className="flex items-center gap-2 mt-3">
                      {product.discountPrice ? (
                        <>
                          <span className="text-sm font-semibold text-gray-900">
                            $
                            {product.discountPrice.toFixed(2)}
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
        )}
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">

          <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">
            Keep exploring
          </p>

          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-5">
            Find your next favorite
          </h2>

          <p className="text-sm text-gray-500 max-w-md mx-auto leading-6 mb-7">
            Explore our complete collection of carefully
            selected essentials and statement pieces.
          </p>

          <Link
            to="/collection/all"
            className="inline-flex items-center gap-3 border border-black px-7 py-3 text-sm font-medium hover:bg-black hover:text-white transition group"
          >
            Shop All

            <FiArrowRight
              size={17}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default NewArrivalsPage;

