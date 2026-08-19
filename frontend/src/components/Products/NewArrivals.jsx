import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const NewArrivals = () => {
  const scrollRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);

  const [newArrivals, setNewArrivals] = useState([]);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`,
        );
        setNewArrivals(response.data);
        // console.log(response);
        // console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchNewArrivals();
  }, []);
  // Mouse Drag
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    e.preventDefault();

    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2;

    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Scroll buttons
  const scroll = (direction) => {
    const scrollAmount = direction === "left" ? -400 : 400;

    scrollRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  // Update arrows
  const updateScrollButtons = () => {
    const container = scrollRef.current;

    if (container) {
      const leftScroll = container.scrollLeft;

      const rightScrollable =
        container.scrollWidth > leftScroll + container.clientWidth + 10;

      setCanScrollLeft(leftScroll > 0);
      setCanScrollRight(rightScrollable);
    }
  };

  useEffect(() => {
    const container = scrollRef.current;

    if (container) {
      container.addEventListener("scroll", updateScrollButtons);

      updateScrollButtons();

      return () => container.removeEventListener("scroll", updateScrollButtons);
    }
  }, [newArrivals]);
  // newArrivals.map((product) => {
  //   console.log(product.image);
  // });
  return (
    <section className="py-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 mb-12">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <p className="text-sm uppercase tracking-[4px] text-gray-500 mb-3">
              Latest Collection
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              New Arrivals
            </h2>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300
              ${
                canScrollLeft
                  ? "bg-white hover:bg-black hover:text-white border-gray-300"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              <FiChevronLeft size={22} />
            </button>

            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300
              ${
                canScrollRight
                  ? "bg-white hover:bg-black hover:text-white border-gray-300"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              <FiChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className={`flex gap-6 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-12 scroll-smooth snap-x snap-mandatory cursor-${
          isDragging ? "grabbing" : "grab"
        }`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {newArrivals.map((product) => (
          <div
            key={product._id}
            className="min-w-[85%] sm:min-w-[45%] lg:min-w-[30%] snap-start group"
          >
            <Link to={`/product/${product._id}`}>
              <div className="relative overflow-hidden rounded-3xl bg-gray-100">
                {/* Image */}
                {/* console.log(product.image?.[0]?.url);{" "} */}
                <img
                  src={
                    product.image?.[0]?.url ||
                    "https://via.placeholder.com/500x700?text=No+Image"
                  }
                  alt={product.image?.[0]?.altText || product.name}
                  draggable={false}
                  className="w-full h-[500px] object-cover group-hover:scale-105 transition duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-sm uppercase tracking-[3px] text-gray-300 mb-2">
                    Premium Collection
                  </p>

                  <div className="flex items-end justify-between">
                    <div>
                      <h4 className="text-2xl font-semibold mb-1">
                        {product.name}
                      </h4>

                      <p className="text-lg text-gray-200">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>

                    <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-black hover:text-white border border-white transition-all duration-300">
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
