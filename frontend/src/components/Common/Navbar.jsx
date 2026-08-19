import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiBars3BottomRight,
} from "react-icons/hi2";
import SearchBar from "./SearchBar";
import CartDrawer from "../Layout/CartDrawer";
import { IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart } from "../../redux/slices/cartSlice";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  const dispatch = useDispatch();

  const { cart } = useSelector((state) => state.cart);
  const { user, guestId } = useSelector((state) => state.auth);

  const cartCount =
    cart?.products?.reduce(
      (total, item) => total + item.quantity,
      0
    ) || 0;

  /* =====================================================
     FETCH CART
  ====================================================== */

  useEffect(() => {
    dispatch(
      fetchCart({
        userId: user?._id,
        guestId,
      })
    );
  }, [dispatch, user, guestId]);

  /* =====================================================
     NAV DRAWER
  ====================================================== */

  const toggleNavDrawer = () => {
    setNavDrawerOpen((prev) => !prev);
  };

  const closeNavDrawer = () => {
    setNavDrawerOpen(false);
  };

  /* =====================================================
     CART DRAWER
  ====================================================== */

  const toggleCartDrawer = () => {
    if (!drawerOpen) {
      dispatch(
        fetchCart({
          userId: user?._id,
          guestId,
        })
      );
    }

    setDrawerOpen((prev) => !prev);
  };

  /* =====================================================
     PREVENT BODY SCROLL WHEN MOBILE MENU IS OPEN
  ====================================================== */

  useEffect(() => {
    if (navDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [navDrawerOpen]);

  return (
    <>
      {/* =================================================
          NAVBAR
      ================================================== */}

      <nav className="w-full border-b border-gray-100 bg-white">
        <div
          className="
            max-w-[1440px]
            mx-auto
            flex
            items-center
            justify-between
            gap-3
            px-3
            sm:px-5
            md:px-6
            lg:px-8
            py-3
            sm:py-4
          "
        >
          {/* =================================================
              LOGO
          ================================================== */}

          <div className="flex-shrink-0">
            <Link
              to="/"
              className="
                text-lg
                sm:text-xl
                md:text-2xl
                font-bold
                tracking-tight
                text-gray-900
              "
            >
              CLOTHING.
            </Link>
          </div>

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================== */}

          <div
            className="
              hidden
              md:flex
              items-center
              gap-5
              lg:gap-7
            "
          >
            <Link
              to="/collection/all?gender=Men"
              className="
                text-gray-700
                hover:text-black
                text-xs
                lg:text-sm
                font-medium
                uppercase
                tracking-wide
                transition
              "
            >
              Men
            </Link>

            <Link
              to="/collection/all?gender=Women"
              className="
                text-gray-700
                hover:text-black
                text-xs
                lg:text-sm
                font-medium
                uppercase
                tracking-wide
                transition
              "
            >
              Women
            </Link>

            <Link
              to="/collection/all?category=Top Wear"
              className="
                text-gray-700
                hover:text-black
                text-xs
                lg:text-sm
                font-medium
                uppercase
                tracking-wide
                transition
              "
            >
              Top Wear
            </Link>

            <Link
              to="/collection/all?category=Bottom Wear"
              className="
                text-gray-700
                hover:text-black
                text-xs
                lg:text-sm
                font-medium
                uppercase
                tracking-wide
                transition
              "
            >
              Bottom Wear
            </Link>
          </div>

          {/* =================================================
              RIGHT SIDE
          ================================================== */}

          <div
            className="
              flex
              items-center
              gap-2
              sm:gap-3
              md:gap-4
            "
          >
            {/* ADMIN */}

            <Link
              to="/admin"
              className="
                hidden
                md:inline-flex
                items-center
                justify-center
                bg-black
                text-white
                px-3
                py-1.5
                rounded-full
                text-xs
                font-medium
                hover:bg-gray-800
                transition
              "
            >
              Admin
            </Link>

            {/* USER */}

            <Link
              to={user ? "/profile" : "/login"}
              aria-label={user ? "Profile" : "Login"}
              className="
                flex
                items-center
                justify-center
                w-9
                h-9
                rounded-full
                hover:bg-gray-100
                transition
              "
            >
              <HiOutlineUser
                className="
                  w-5
                  h-5
                  sm:w-6
                  sm:h-6
                  text-gray-700
                "
              />
            </Link>

            {/* CART */}

            <button
              type="button"
              onClick={toggleCartDrawer}
              aria-label="Shopping cart"
              className="
                relative
                flex
                items-center
                justify-center
                w-9
                h-9
                rounded-full
                hover:bg-gray-100
                transition
              "
            >
              <HiOutlineShoppingBag
                className="
                  w-5
                  h-5
                  sm:w-6
                  sm:h-6
                  text-gray-700
                "
              />

              {cartCount > 0 && (
                <span
                  className="
                    absolute
                    -top-0.5
                    -right-0.5
                    min-w-[17px]
                    h-[17px]
                    px-1
                    flex
                    items-center
                    justify-center
                    bg-[#ea2e0e]
                    text-white
                    text-[9px]
                    font-semibold
                    rounded-full
                  "
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            {/* SEARCH */}

            <div className="flex-shrink-0">
              <SearchBar />
            </div>

            {/* MOBILE MENU */}

            <button
              type="button"
              onClick={toggleNavDrawer}
              aria-label="Open menu"
              className="
                md:hidden
                flex
                items-center
                justify-center
                w-9
                h-9
                rounded-full
                hover:bg-gray-100
                transition
              "
            >
              <HiBars3BottomRight
                className="
                  w-6
                  h-6
                  text-gray-700
                "
              />
            </button>
          </div>
        </div>
      </nav>

      {/* =================================================
          CART DRAWER
      ================================================== */}

      <CartDrawer
        drawerOpen={drawerOpen}
        toggleCartDrawer={toggleCartDrawer}
      />

      {/* =================================================
          MOBILE MENU OVERLAY
      ================================================== */}

      {navDrawerOpen && (
        <div
          className="
            fixed
            inset-0
            bg-black/40
            z-40
            md:hidden
          "
          onClick={closeNavDrawer}
        />
      )}

      {/* =================================================
          MOBILE NAVIGATION DRAWER
      ================================================== */}

      <div
        className={`
          fixed
          top-0
          left-0
          bottom-0
          z-50
          w-[280px]
          max-w-[82vw]
          bg-white
          shadow-2xl
          md:hidden
          transition-transform
          duration-300
          ease-in-out

          ${
            navDrawerOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* =================================================
            DRAWER HEADER
        ================================================== */}

        <div
          className="
            h-16
            px-5
            border-b
            border-gray-100
            flex
            items-center
            justify-between
          "
        >
          <Link
            to="/"
            onClick={closeNavDrawer}
            className="
              text-lg
              font-bold
              tracking-tight
              text-gray-900
            "
          >
            CLOTHING.
          </Link>

          <button
            type="button"
            onClick={closeNavDrawer}
            aria-label="Close menu"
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
            <IoMdClose className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* =================================================
            MOBILE MENU
        ================================================== */}

        <div className="px-5 py-6">
          <p
            className="
              text-[10px]
              uppercase
              tracking-[3px]
              text-gray-400
              mb-4
            "
          >
            Menu
          </p>

          <nav className="space-y-1">
            <Link
              to="/collection/all?gender=Men"
              onClick={closeNavDrawer}
              className="
                flex
                items-center
                w-full
                py-3
                text-sm
                font-medium
                text-gray-800
                border-b
                border-gray-100
                hover:text-black
                transition
              "
            >
              Men
            </Link>

            <Link
              to="/collection/all?gender=Women"
              onClick={closeNavDrawer}
              className="
                flex
                items-center
                w-full
                py-3
                text-sm
                font-medium
                text-gray-800
                border-b
                border-gray-100
                hover:text-black
                transition
              "
            >
              Women
            </Link>

            <Link
              to="/collection/all?category=Top Wear"
              onClick={closeNavDrawer}
              className="
                flex
                items-center
                w-full
                py-3
                text-sm
                font-medium
                text-gray-800
                border-b
                border-gray-100
                hover:text-black
                transition
              "
            >
              Top Wear
            </Link>

            <Link
              to="/collection/all?category=Bottom Wear"
              onClick={closeNavDrawer}
              className="
                flex
                items-center
                w-full
                py-3
                text-sm
                font-medium
                text-gray-800
                border-b
                border-gray-100
                hover:text-black
                transition
              "
            >
              Bottom Wear
            </Link>
          </nav>

          {/* =================================================
              MOBILE ADMIN
          ================================================== */}

          <div className="mt-7 pt-6 border-t border-gray-100">
            <Link
              to="/admin"
              onClick={closeNavDrawer}
              className="
                flex
                items-center
                justify-center
                w-full
                h-10
                rounded-full
                bg-black
                text-white
                text-sm
                font-medium
                hover:bg-gray-800
                transition
              "
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;