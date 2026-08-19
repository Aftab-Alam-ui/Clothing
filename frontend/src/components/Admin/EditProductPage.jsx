import React, { useEffect, useState } from "react";
import { FiUploadCloud, FiX, FiArrowLeft } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import {
  fetchProductDetails,
  updateProduct,
} from "../../redux/slices/productsSlice";

const EditProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedProduct, loading, error } = useSelector(
    (state) => state.products,
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    discountPrice: "",
    countInStock: "",
    sku: "",
    category: "",
    brand: "",
    sizes: [],
    colors: [],
    collections: "",
    materials: [],
    gender: "",
    images: [],
  });

  const [newImages, setNewImages] = useState([]);

  const availableSizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const availableColors = [
    "Black",
    "White",
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Pink",
    "Gray",
    "Navy",
    "Brown",
    "Beige",
    "Purple",
  ];

  const categories = [
    "T-Shirts",
    "Shirts",
    "Bottom Wear",
    "Jeans",
    "Jackets",
    "Sweaters",
    "Dresses",
    "Footwear",
    "Accessories",
  ];

  const materials = [
    "Cotton",
    "Polyester",
    "Wool",
    "Leather",
    "Denim",
    "Linen",
    "Viscose",
    "Nylon",
    "Silk",
  ];

  const genders = ["Men", "Women", "Unisex"];

  /*
  |--------------------------------------------------------------------------
  | FETCH PRODUCT
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!id) return;

    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  /*
  |--------------------------------------------------------------------------
  | SET PRODUCT DATA
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!selectedProduct) return;

    setProductData({
      name: selectedProduct.name || "",
      description: selectedProduct.description || "",
      price: selectedProduct.price ?? "",
      discountPrice: selectedProduct.discountPrice ?? "",
      countInStock: selectedProduct.countInStock ?? "",
      sku: selectedProduct.sku || "",
      category: selectedProduct.category || "",
      brand: selectedProduct.brand || "",
      sizes: selectedProduct.sizes || [],
      colors: selectedProduct.colors || [],
      collections: selectedProduct.collections || "",
      materials: selectedProduct.materials || selectedProduct.material || [],
      gender: selectedProduct.gender || "",
      images: selectedProduct.image || [],
    });

    setNewImages([]);
  }, [selectedProduct]);

  /*
  |--------------------------------------------------------------------------
  | HANDLE INPUT
  |--------------------------------------------------------------------------
  */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProductData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | TOGGLE SIZE
  |--------------------------------------------------------------------------
  */

  const toggleSize = (size) => {
    setProductData((prev) => {
      const exists = prev.sizes.includes(size);

      return {
        ...prev,
        sizes: exists
          ? prev.sizes.filter((item) => item !== size)
          : [...prev.sizes, size],
      };
    });
  };

  /*
  |--------------------------------------------------------------------------
  | TOGGLE COLOR
  |--------------------------------------------------------------------------
  */

  const toggleColor = (color) => {
    setProductData((prev) => {
      const exists = prev.colors.includes(color);

      return {
        ...prev,
        colors: exists
          ? prev.colors.filter((item) => item !== color)
          : [...prev.colors, color],
      };
    });
  };

  /*
  |--------------------------------------------------------------------------
  | TOGGLE MATERIAL
  |--------------------------------------------------------------------------
  */

  const toggleMaterial = (material) => {
    setProductData((prev) => {
      const exists = prev.materials.includes(material);

      return {
        ...prev,
        materials: exists
          ? prev.materials.filter((item) => item !== material)
          : [...prev.materials, material],
      };
    });
  };

  /*
  |--------------------------------------------------------------------------
  | REMOVE EXISTING IMAGE
  |--------------------------------------------------------------------------
  */

  const removeExistingImage = (index) => {
    setProductData((prev) => ({
      ...prev,
      images: prev.images.filter((_, imageIndex) => imageIndex !== index),
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | SELECT NEW IMAGES
  |--------------------------------------------------------------------------
  */

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);

    if (!files.length) return;

    const validFiles = files.filter((file) => {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not an image.`);
        return false;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is larger than 5MB.`);
        return false;
      }

      return true;
    });

    const previews = validFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setNewImages((prev) => [...prev, ...previews]);

    // reset input so same file can be selected again
    e.target.value = "";
  };

  /*
  |--------------------------------------------------------------------------
  | REMOVE NEW IMAGE
  |--------------------------------------------------------------------------
  */

  const removeNewImage = (index) => {
    setNewImages((prev) => {
      const image = prev[index];

      if (image?.preview) {
        URL.revokeObjectURL(image.preview);
      }

      return prev.filter((_, imageIndex) => imageIndex !== index);
    });
  };

  /*
  |--------------------------------------------------------------------------
  | UPLOAD IMAGES TO CLOUDINARY
  |--------------------------------------------------------------------------
  */

  const uploadImages = async () => {
    if (!newImages.length) {
      return [];
    }

    const uploadedImages = [];

    try {
      setIsUploading(true);

      for (const image of newImages) {
        const formData = new FormData();

        formData.append("image", image.file);

        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/upload`,
          {
            method: "POST",
            body: formData,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || "Image upload failed");
        }

        // Your backend returns imageURL
        if (!data.imageURL) {
          throw new Error("Image uploaded but image URL was not returned.");
        }

        uploadedImages.push({
          url: data.imageURL,
          altText: productData.name,
        });
      }

      return uploadedImages;
    } finally {
      setIsUploading(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | SUBMIT
  |--------------------------------------------------------------------------
  */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) {
      toast.error("Product ID is missing.");
      return;
    }

    if (!productData.name.trim()) {
      toast.error("Product name is required.");
      return;
    }

    if (!productData.description.trim()) {
      toast.error("Product description is required.");
      return;
    }

    if (!productData.price || Number(productData.price) <= 0) {
      toast.error("Please enter a valid price.");
      return;
    }

    if (
      productData.discountPrice !== "" &&
      Number(productData.discountPrice) >= Number(productData.price)
    ) {
      toast.error("Discount price must be lower than the original price.");
      return;
    }

    if (productData.sizes.length === 0) {
      toast.error("Please select at least one size.");
      return;
    }

    if (productData.colors.length === 0) {
      toast.error("Please select at least one color.");
      return;
    }

    try {
      setIsSubmitting(true);

      /*
       * Upload newly selected images first.
       */

      const uploadedImages = await uploadImages();

      /*
       * Combine existing images + new Cloudinary images.
       */

      const finalImages = [...productData.images, ...uploadedImages];

      /*
       * Product payload.
       */

      const updatedProduct = {
        name: productData.name.trim(),
        description: productData.description.trim(),

        price: Number(productData.price),

        discountPrice:
          productData.discountPrice === ""
            ? 0
            : Number(productData.discountPrice),

        countInStock: Number(productData.countInStock),

        sku: productData.sku.trim(),

        category: productData.category,

        brand: productData.brand.trim(),

        sizes: productData.sizes,

        colors: productData.colors,

        collections: productData.collections,

        materials: productData.materials,

        gender: productData.gender,

        image: finalImages,
      };

      console.log("UPDATED PRODUCT DATA:", updatedProduct);

      await dispatch(
        updateProduct({
          id,
          productData: updatedProduct,
        }),
      ).unwrap();

      toast.success("Product updated successfully!");

      /*
       * Clean preview URLs.
       */

      newImages.forEach((image) => {
        if (image.preview) {
          URL.revokeObjectURL(image.preview);
        }
      });

      setNewImages([]);

      /*
       * Go back to admin products.
       */

      navigate("/admin/products");
    } catch (err) {
      console.error("UPDATE PRODUCT ERROR:", err);

      toast.error(err?.message || err || "Failed to update product.");
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (loading && !selectedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-gray-200 border-t-black rounded-full animate-spin mx-auto mb-4" />

          <p className="text-gray-500 text-sm">Loading product...</p>
        </div>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | ERROR
  |--------------------------------------------------------------------------
  */

  if (error && !selectedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-600">
            Failed to load product
          </h2>

          <p className="text-sm text-gray-500 mt-2">{error}</p>

          <button
            onClick={() => navigate("/admin/products")}
            className="mt-5 bg-black text-white px-5 py-2.5 rounded-lg"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | UI
  |--------------------------------------------------------------------------
  */

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Edit Product
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Update product information and images
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:border-black transition"
          >
            <FiArrowLeft size={16} />
            <span className="hidden sm:block">Back</span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-8"
        >
          {/* BASIC INFORMATION */}

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-5">
              Basic Information
            </h2>

            <div className="grid grid-cols-1 gap-5">
              {/* NAME */}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Product Name
                </label>

                <input
                  name="name"
                  value={productData.name}
                  onChange={handleChange}
                  placeholder="Product Name"
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black"
                  required
                />
              </div>

              {/* DESCRIPTION */}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={productData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Product Description"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-black resize-none"
                  required
                />
              </div>
            </div>
          </div>

          {/* PRICE */}

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-5">
              Pricing & Stock
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price
                </label>

                <input
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={productData.price}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Discount Price
                </label>

                <input
                  name="discountPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={productData.discountPrice}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Stock
                </label>

                <input
                  name="countInStock"
                  type="number"
                  min="0"
                  value={productData.countInStock}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black"
                  required
                />
              </div>
            </div>
          </div>

          {/* PRODUCT INFORMATION */}

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-5">
              Product Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* SKU */}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  SKU
                </label>

                <input
                  name="sku"
                  value={productData.sku}
                  onChange={handleChange}
                  placeholder="SKU"
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black"
                  required
                />
              </div>

              {/* CATEGORY */}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={productData.category}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black bg-white"
                >
                  <option value="">Select Category</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* BRAND */}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Brand
                </label>

                <input
                  name="brand"
                  value={productData.brand}
                  onChange={handleChange}
                  placeholder="Brand"
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black"
                />
              </div>

              {/* COLLECTION */}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Collection
                </label>

                <input
                  name="collections"
                  value={productData.collections}
                  onChange={handleChange}
                  placeholder="Collection"
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black"
                />
              </div>

              {/* GENDER */}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Gender
                </label>

                <select
                  name="gender"
                  value={productData.gender}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-lg border border-gray-300 outline-none focus:border-black bg-white"
                >
                  <option value="">Select Gender</option>

                  {genders.map((gender) => (
                    <option key={gender} value={gender}>
                      {gender}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* SIZES */}

          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-800 mb-3">
              Available Sizes
            </h2>

            <div className="flex flex-wrap gap-2">
              {availableSizes.map((size) => {
                const selected = productData.sizes.includes(size);

                return (
                  <button
                    type="button"
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={`px-5 h-10 rounded-lg border text-sm font-medium transition ${
                      selected
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-700 border-gray-300 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* COLORS */}

          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-800 mb-3">
              Available Colors
            </h2>

            <div className="flex flex-wrap gap-2">
              {availableColors.map((color) => {
                const selected = productData.colors.includes(color);

                return (
                  <button
                    type="button"
                    key={color}
                    onClick={() => toggleColor(color)}
                    className={`flex items-center gap-2 px-3 h-10 rounded-lg border text-sm transition ${
                      selected
                        ? "bg-black text-white border-black"
                        : "bg-white border-gray-300 hover:border-black"
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-gray-300"
                      style={{
                        backgroundColor: color.toLowerCase(),
                      }}
                    />

                    {color}
                  </button>
                );
              })}
            </div>
          </div>

          {/* MATERIALS */}

          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-800 mb-3">
              Materials
            </h2>

            <div className="flex flex-wrap gap-2">
              {materials.map((material) => {
                const selected = productData.materials.includes(material);

                return (
                  <button
                    type="button"
                    key={material}
                    onClick={() => toggleMaterial(material)}
                    className={`px-3 h-9 rounded-lg border text-sm transition ${
                      selected
                        ? "bg-black text-white border-black"
                        : "bg-white border-gray-300 hover:border-black"
                    }`}
                  >
                    {material}
                  </button>
                );
              })}
            </div>
          </div>

          {/* IMAGES */}

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Product Images
            </h2>

            {/* UPLOAD */}

            <label
              htmlFor="images"
              className="flex flex-col items-center justify-center w-full h-40 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 cursor-pointer hover:border-black hover:bg-gray-100 transition"
            >
              <FiUploadCloud className="text-4xl text-gray-500 mb-3" />

              <p className="text-sm font-semibold text-gray-800">
                Click to upload images
              </p>

              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG, JPEG — Maximum 5MB each
              </p>

              <input
                id="images"
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>

            {/* EXISTING IMAGES */}

            {productData.images.length > 0 && (
              <div className="mt-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  Existing Images
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {productData.images.map((image, index) => (
                    <div
                      key={`${image.url}-${index}`}
                      className="relative group aspect-square rounded-xl overflow-hidden border bg-gray-100"
                    >
                      <img
                        src={image.url}
                        alt={image.altText || productData.name}
                        className="w-full h-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition"
                      >
                        <FiX size={16} />
                      </button>

                      <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded">
                        Existing
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* NEW IMAGES */}

            {newImages.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  New Images
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {newImages.map((image, index) => (
                    <div
                      key={`${image.file.name}-${index}`}
                      className="relative group aspect-square rounded-xl overflow-hidden border bg-gray-100"
                    >
                      <img
                        src={image.preview}
                        alt={productData.name}
                        className="w-full h-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition"
                      >
                        <FiX size={16} />
                      </button>

                      <span className="absolute bottom-2 left-2 bg-green-600/90 text-white text-[10px] px-2 py-1 rounded">
                        New
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* SUBMIT */}

          <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate("/admin/products")}
              className="w-full sm:w-auto px-6 h-11 rounded-lg border border-gray-300 text-sm font-semibold hover:border-black transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting || isUploading || loading}
              className="w-full sm:flex-1 h-11 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 disabled:bg-gray-300 disabled:text-gray-500 transition"
            >
              {isUploading
                ? "Uploading Images..."
                : isSubmitting
                  ? "Updating Product..."
                  : "Update Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProductPage;
