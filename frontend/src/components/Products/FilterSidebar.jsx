import React from "react";
import { useSearchParams } from "react-router-dom";

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = React.useState({
    category: "",
    gender: "",
    color: "",
    size: [],
    material: [],
    brand: [],
    minPrice: 0,
    maxPrice: 1000,
  });

  const [priceRange, setPriceRange] = React.useState([0, 1000]);

  const categories = [
    "Top Wear",
    "Bottom Wear",
    "Footwear",
    "Accessories",
  ];

  const colors = [
    "Red",
    "Blue",
    "Green",
    "Black",
    "White",
    "Yellow",
    "Pink",
    "Purple",
    "Orange",
    "Gray",
  ];

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const materials = [
    "Cotton",
    "Polyester",
    "Wool",
    "Silk",
    "Denim",
    "linen",
    "viscose",
    "leather",
    "rayon",
    "spandex",
  ];

  const brands = [
    "Nike",
    "Adidas",
    "Puma",
    "Reebok",
    "Under Armour",
    "New Balance",
    "Asics",
    "Converse",
    "Vans",
    "Fila",
  ];

  const genders = ["Men", "Women"];

  // Sync local filter state with URL
  React.useEffect(() => {
    const category = searchParams.get("category") || "";
    const gender = searchParams.get("gender") || "";
    const color = searchParams.get("color") || "";

    const size = searchParams.get("size")
      ? searchParams.get("size").split(",")
      : [];

    const material = searchParams.get("material")
      ? searchParams.get("material").split(",")
      : [];

    const brand = searchParams.get("brand")
      ? searchParams.get("brand").split(",")
      : [];

    const minPrice = searchParams.get("minPrice")
      ? Number(searchParams.get("minPrice"))
      : 0;

    const maxPrice = searchParams.get("maxPrice")
      ? Number(searchParams.get("maxPrice"))
      : 1000;

    setFilters({
      category,
      gender,
      color,
      size,
      material,
      brand,
      minPrice,
      maxPrice,
    });

    setPriceRange([minPrice, maxPrice]);
  }, [searchParams]);

  // Update URL
  const updateSearchParams = (updatedFilters) => {
    const params = new URLSearchParams(searchParams);

    // Category
    if (updatedFilters.category) {
      params.set("category", updatedFilters.category);
    } else {
      params.delete("category");
    }

    // Gender
    if (updatedFilters.gender) {
      params.set("gender", updatedFilters.gender);
    } else {
      params.delete("gender");
    }

    // Color
    if (updatedFilters.color) {
      params.set("color", updatedFilters.color);
    } else {
      params.delete("color");
    }

    // Size
    if (updatedFilters.size.length > 0) {
      params.set("size", updatedFilters.size.join(","));
    } else {
      params.delete("size");
    }

    // Material
    if (updatedFilters.material.length > 0) {
      params.set("material", updatedFilters.material.join(","));
    } else {
      params.delete("material");
    }

    // Brand
    if (updatedFilters.brand.length > 0) {
      params.set("brand", updatedFilters.brand.join(","));
    } else {
      params.delete("brand");
    }

    // Price
    if (updatedFilters.minPrice > 0) {
      params.set("minPrice", updatedFilters.minPrice);
    } else {
      params.delete("minPrice");
    }

    if (updatedFilters.maxPrice < 1000) {
      params.set("maxPrice", updatedFilters.maxPrice);
    } else {
      params.delete("maxPrice");
    }

    // Reset pagination whenever filters change
    params.set("page", "1");

    // Only React Router navigation
    setSearchParams(params);
  };

  // Handle normal filters
  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;

    let updatedFilters = { ...filters };

    if (type === "checkbox") {
      if (checked) {
        updatedFilters[name] = [
          ...updatedFilters[name],
          value,
        ];
      } else {
        updatedFilters[name] = updatedFilters[name].filter(
          (item) => item !== value
        );
      }
    } else {
      updatedFilters[name] = value;
    }

    setFilters(updatedFilters);
    updateSearchParams(updatedFilters);
  };

  // Handle color
  const handleColorChange = (color) => {
    const updatedFilters = {
      ...filters,
      color:
        filters.color === color
          ? ""
          : color,
    };

    setFilters(updatedFilters);
    updateSearchParams(updatedFilters);
  };

  // Handle price
  const handlePriceChange = (e) => {
    const newMaxPrice = Number(e.target.value);

    const updatedFilters = {
      ...filters,
      minPrice: 0,
      maxPrice: newMaxPrice,
    };

    setPriceRange([0, newMaxPrice]);
    setFilters(updatedFilters);
    updateSearchParams(updatedFilters);
  };

  return (
    <div className="p-4 bg-white">
      <h2 className="text-xl font-semibold mb-6">
        Filter
      </h2>

      {/* Categories */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">
          Category
        </label>

        {categories.map((category) => (
          <div
            key={category}
            className="flex items-center mb-2"
          >
            <input
              type="radio"
              id={`category-${category}`}
              name="category"
              value={category}
              checked={filters.category === category}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />

            <label
              htmlFor={`category-${category}`}
              className="text-gray-400 cursor-pointer"
            >
              {category}
            </label>
          </div>
        ))}
      </div>

      {/* Gender */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">
          Gender
        </label>

        {genders.map((gender) => (
          <div
            key={gender}
            className="flex items-center mb-2"
          >
            <input
              type="radio"
              id={`gender-${gender}`}
              name="gender"
              value={gender}
              checked={filters.gender === gender}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />

            <label
              htmlFor={`gender-${gender}`}
              className="text-gray-400 cursor-pointer"
            >
              {gender}
            </label>
          </div>
        ))}
      </div>

      {/* Colors */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">
          Color
        </label>

        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => handleColorChange(color)}
              className={`w-8 h-8 rounded-full border border-gray-300 transition hover:scale-110 ${
                filters.color === color
                  ? "ring-2 ring-blue-500"
                  : ""
              }`}
              style={{
                backgroundColor: color.toLowerCase(),
              }}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">
          Size
        </label>

        {sizes.map((size) => (
          <div
            key={size}
            className="flex items-center mb-1"
          >
            <input
              type="checkbox"
              name="size"
              value={size}
              checked={filters.size.includes(size)}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />

            <span className="text-gray-400">
              {size}
            </span>
          </div>
        ))}
      </div>

      {/* Materials */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">
          Material
        </label>

        {materials.map((material) => (
          <div
            key={material}
            className="flex items-center mb-1"
          >
            <input
              type="checkbox"
              name="material"
              value={material}
              checked={filters.material.includes(material)}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />

            <span className="text-gray-400">
              {material}
            </span>
          </div>
        ))}
      </div>

      {/* Brands */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">
          Brand
        </label>

        {brands.map((brand) => (
          <div
            key={brand}
            className="flex items-center mb-1"
          >
            <input
              type="checkbox"
              name="brand"
              value={brand}
              checked={filters.brand.includes(brand)}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />

            <span className="text-gray-400">
              {brand}
            </span>
          </div>
        ))}
      </div>

      {/* Price */}
      <div className="mb-8">
        <label className="block text-gray-600 font-medium mb-2">
          Price Range
        </label>

        <input
          type="range"
          name="priceRange"
          min={0}
          max={1000}
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />

        <div className="flex justify-between text-gray-600 mt-2">
          <span>$0</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;