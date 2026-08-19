import React, { useEffect, useState } from "react";
import Hero from "../components/Layout/Hero";
import { GenderCollectionSection } from "../components/Products/GenderCollectionSection";
import NewArrivals from "../components/Products/NewArrivals";
import ProductDetails from "../components/Products/ProductDetails";
import ProductGrid from "../components/Products/ProductGrid";
import FeaturedCollection from "../components/Products/FeaturedCollection";
import FeaturesSection from "../components/Products/FeaturesSection";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters } from "../redux/slices/productsSlice";
import axios from "axios";

const Home = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [bestSellerProduct, setBestSellerProduct] = useState(null);

  /* =====================================================
     FETCH PRODUCTS
  ====================================================== */

  useEffect(() => {
    // Fetch products for Women → Bottom Wear
    dispatch(
      fetchProductsByFilters({
        gender: "women",
        category: "Bottom Wear",
        limit: 8,
      })
    );

    // Fetch best seller
    const fetchBestSeller = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/best-sellers`
        );

        if (response.data.length > 0) {
          setBestSellerProduct(response.data[0]);
        }
      } catch (error) {
        console.error("Failed to fetch best seller:", error);
      }
    };

    fetchBestSeller();
  }, [dispatch]);

  return (
    <div className="bg-white overflow-x-hidden">
      {/* =================================================
          HERO
      ================================================== */}

      <Hero />

      {/* =================================================
          MAIN CONTENT
      ================================================== */}

      <main
        className="
          w-full
          max-w-[1440px]
          mx-auto
          px-3
          sm:px-5
          md:px-6
          lg:px-10
          xl:px-14
        "
      >
        {/* =================================================
            GENDER COLLECTION
        ================================================== */}

        <section
          className="
            py-8
            sm:py-10
            md:py-14
            lg:py-16
          "
        >
          <GenderCollectionSection />
        </section>

        {/* =================================================
            NEW ARRIVALS
        ================================================== */}

        <section
          className="
            py-8
            sm:py-10
            md:py-14
            lg:py-16
            border-t
            border-gray-200
          "
        >
          <NewArrivals />
        </section>

        {/* =================================================
            BEST SELLERS
        ================================================== */}

        <section
          className="
            py-10
            sm:py-12
            md:py-16
            lg:py-20
            border-t
            border-gray-100
          "
        >
          {/* Heading */}

          <div
            className="
              text-center
              mb-7
              sm:mb-9
              md:mb-12
            "
          >
            <p
              className="
                text-[10px]
                sm:text-xs
                md:text-sm
                uppercase
                tracking-[2.5px]
                sm:tracking-[3px]
                md:tracking-[4px]
                text-gray-500
                mb-2
                sm:mb-3
              "
            >
              Most Loved
            </p>

            <h2
              className="
                text-2xl
                sm:text-3xl
                md:text-4xl
                lg:text-5xl
                font-bold
                text-gray-900
                tracking-tight
              "
            >
              Best Sellers
            </h2>

            <div
              className="
                w-12
                sm:w-16
                md:w-24
                h-[2px]
                bg-black
                mx-auto
                mt-3
                sm:mt-4
                md:mt-5
              "
            />
          </div>

          {/* Best Seller */}

          {bestSellerProduct ? (
            <div
              className="
                w-full
                max-w-[1100px]
                mx-auto
              "
            >
              <ProductDetails
                productId={bestSellerProduct._id}
              />
            </div>
          ) : (
            <div
              className="
                text-center
                py-8
                sm:py-10
                text-sm
                text-gray-500
              "
            >
              Loading Best Seller...
            </div>
          )}
        </section>

        {/* =================================================
            WOMEN SECTION
        ================================================== */}

        <section
          className="
            py-10
            sm:py-12
            md:py-16
            lg:py-20
            border-t
            border-gray-100
          "
        >
          {/* Section Header */}

          <div
            className="
              flex
              flex-col
              md:flex-row
              md:items-end
              md:justify-between
              mb-7
              sm:mb-9
              md:mb-12
              gap-3
              sm:gap-4
            "
          >
            {/* Heading */}

            <div className="min-w-0">
              <p
                className="
                  text-[10px]
                  sm:text-xs
                  md:text-sm
                  uppercase
                  tracking-[2.5px]
                  sm:tracking-[3px]
                  md:tracking-[4px]
                  text-gray-500
                  mb-2
                  sm:mb-3
                "
              >
                Premium Fashion
              </p>

              <h2
                className="
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  lg:text-5xl
                  font-bold
                  text-gray-900
                  tracking-tight
                  leading-tight
                "
              >
                Top Wears For Women
              </h2>
            </div>

            {/* Description */}

            <p
              className="
                text-xs
                sm:text-sm
                md:text-base
                text-gray-500
                leading-6
                md:leading-7
                max-w-md
              "
            >
              Discover elegant fashion pieces crafted with
              premium fabrics and modern designs for
              everyday luxury.
            </p>
          </div>

          {/* Product Grid */}

          <div className="w-full min-w-0">
            <ProductGrid
              products={products}
              loading={loading}
              error={error}
            />
          </div>
        </section>

        {/* =================================================
            FEATURED COLLECTION
        ================================================== */}

        <section
          className="
            py-4
            sm:py-6
            md:py-8
          "
        >
          <FeaturedCollection />
        </section>

        {/* =================================================
            FEATURES
        ================================================== */}

        <section
          className="
            py-8
            sm:py-10
            md:py-14
            border-t
            border-gray-100
          "
        >
          <FeaturesSection />
        </section>
      </main>
    </div>
  );
};

export default Home;