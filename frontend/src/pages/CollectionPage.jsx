import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import { HiXMark } from "react-icons/hi2";
import FilterSidebar from "../components/Products/FilterSidebar";
import SortOptions from "../components/Products/SortOptions";
import ProductGrid from "../components/Products/ProductGrid";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters } from "../redux/slices/productsSlice";

const CollectionPage = () => {
  const { collection } = useParams();
  const [searchParams] = useSearchParams();

  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  /* =====================================================
     FETCH PRODUCTS
  ====================================================== */

  useEffect(() => {
    dispatch(
      fetchProductsByFilters({
        collections: collection,

        gender: searchParams.get("gender"),
        category: searchParams.get("category"),
        color: searchParams.get("color"),
        size: searchParams.get("size"),
        material: searchParams.get("material"),
        brand: searchParams.get("brand"),

        minPrice: searchParams.get("minPrice"),
        maxPrice: searchParams.get("maxPrice"),

        sortBy: searchParams.get("sortBy"),
        search: searchParams.get("search"),

        page: 1,
        limit: 12,
      })
    );
  }, [dispatch, collection, searchParams]);

  /* =====================================================
     TOGGLE SIDEBAR
  ====================================================== */

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  /* =====================================================
     CLOSE SIDEBAR
  ====================================================== */

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  /* =====================================================
     CLOSE WHEN CLICKING OUTSIDE
  ====================================================== */

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isSidebarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSidebarOpen]);

  /* =====================================================
     PREVENT BODY SCROLL WHEN SIDEBAR OPEN
  ====================================================== */

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    <div className="w-full bg-white">
      <div
        className="
          max-w-[1400px]
          mx-auto
          px-3
          sm:px-5
          md:px-6
          lg:px-8
          py-5
          sm:py-7
          lg:py-10
        "
      >
        {/* =================================================
            MOBILE FILTER BUTTON
        ================================================== */}

        <div className="lg:hidden mb-5">
          <button
            type="button"
            onClick={toggleSidebar}
            className="
              w-full
              h-11
              flex
              items-center
              justify-center
              gap-2
              border
              border-gray-300
              rounded-full
              text-sm
              font-medium
              text-gray-800
              hover:border-black
              transition
            "
          >
            <FaFilter className="text-xs" />

            <span>Filters</span>
          </button>
        </div>

        {/* =================================================
            MOBILE SIDEBAR OVERLAY
        ================================================== */}

        {isSidebarOpen && (
          <div
            className="
              fixed
              inset-0
              bg-black/40
              z-40
              lg:hidden
            "
            onClick={closeSidebar}
          />
        )}

        {/* =================================================
            MAIN CONTENT
        ================================================== */}

        <div className="flex items-start gap-5 lg:gap-8">
          {/* =================================================
              FILTER SIDEBAR
          ================================================== */}

          <aside
            ref={sidebarRef}
            className={`
              fixed
              top-0
              left-0
              bottom-0
              z-50
              w-[290px]
              max-w-[85vw]
              bg-white
              overflow-y-auto
              shadow-2xl
              transition-transform
              duration-300
              ease-in-out

              ${
                isSidebarOpen
                  ? "translate-x-0"
                  : "-translate-x-full"
              }

              lg:static
              lg:z-auto
              lg:w-[220px]
              lg:max-w-none
              lg:flex-shrink-0
              lg:translate-x-0
              lg:shadow-none
              lg:overflow-visible
            `}
          >
            {/* MOBILE SIDEBAR HEADER */}

            <div
              className="
                lg:hidden
                sticky
                top-0
                z-10
                bg-white
                border-b
                border-gray-200
                px-5
                h-16
                flex
                items-center
                justify-between
              "
            >
              <h2 className="text-base font-semibold text-gray-900">
                Filters
              </h2>

              <button
                type="button"
                onClick={closeSidebar}
                className="
                  w-9
                  h-9
                  rounded-full
                  flex
                  items-center
                  justify-center
                  hover:bg-gray-100
                  transition
                "
              >
                <HiXMark className="w-5 h-5" />
              </button>
            </div>

            {/* FILTER CONTENT */}

            <div className="p-4 lg:p-0">
              <FilterSidebar />
            </div>
          </aside>

          {/* =================================================
              PRODUCTS SECTION
          ================================================== */}

          <main className="flex-1 min-w-0">
            {/* =================================================
                TOP BAR
            ================================================== */}

            <div
              className="
                flex
                items-center
                justify-between
                gap-3
                mb-5
                sm:mb-6
              "
            >
              {/* PRODUCT COUNT */}

              <div className="text-xs sm:text-sm text-gray-500">
                {loading
                  ? "Loading..."
                  : `${products?.length || 0} products`}
              </div>

              {/* SORT */}

              <div className="flex-shrink-0">
                <SortOptions />
              </div>
            </div>

            {/* =================================================
                PRODUCT GRID
            ================================================== */}

            <ProductGrid
              products={products}
              loading={loading}
              error={error}
            />

            {/* =================================================
                ERROR
            ================================================== */}

            {error && (
              <div className="mt-5 text-center">
                <p className="text-sm text-red-500">
                  {error}
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default CollectionPage;