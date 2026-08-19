import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  fetchAdminProducts,
  deleteProduct,
  resetAdminProductState,
} from "../../redux/slices/adminProductSlice";

const ProductMangement = () => {
  const dispatch = useDispatch();

  const {
    products,
    loading,
    error,
    success,
  } = useSelector((state) => state.adminProducts);

  // ==========================================
  // Fetch Products
  // ==========================================

  useEffect(() => {
    dispatch(fetchAdminProducts());

    return () => {
      dispatch(resetAdminProductState());
    };
  }, [dispatch]);

  // ==========================================
  // Delete Product
  // ==========================================

  const handleDelete = async (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    await dispatch(deleteProduct(productId));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* ==========================================
          Header
      ========================================== */}

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          Product Management
        </h2>

        <Link
          to="/admin/products/new"
          className="bg-black hover:bg-gray-800 text-white py-2 px-4 rounded"
        >
          Add Product
        </Link>
      </div>

      {/* ==========================================
          Error
      ========================================== */}

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 text-red-600 px-4 py-3">
          {error}
        </div>
      )}

      {/* ==========================================
          Success
      ========================================== */}

      {success && (
        <div className="mb-6 rounded-lg bg-green-50 border border-green-200 text-green-600 px-4 py-3">
          Operation completed successfully.
        </div>
      )}

      {/* ==========================================
          Loading
      ========================================== */}

      {loading && products.length === 0 ? (
        <div className="py-10 text-center text-gray-500">
          Loading products...
        </div>
      ) : (
        <div className="overflow-x-auto shadow-md sm:rounded-lg">
          <table className="min-w-full text-left text-gray-500">
            <thead className="bg-gray-100 text-xs uppercase text-gray-700">
              <tr>
                <th
                  scope="col"
                  className="py-3 px-6"
                >
                  Product Name
                </th>

                <th
                  scope="col"
                  className="py-3 px-6"
                >
                  Price
                </th>

                <th
                  scope="col"
                  className="py-3 px-6"
                >
                  SKU
                </th>

                <th
                  scope="col"
                  className="py-3 px-6"
                >
                  Stock
                </th>

                <th
                  scope="col"
                  className="py-3 px-6"
                >
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {products.length > 0 ? (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="bg-white border-b hover:bg-gray-50"
                  >
                    {/* Product Name */}

                    <td className="py-4 px-6 font-medium text-gray-900">
                      {product.name}
                    </td>

                    {/* Price */}

                    <td className="py-4 px-6">
                      ${Number(product.price).toFixed(2)}
                    </td>

                    {/* SKU */}

                    <td className="py-4 px-6">
                      {product.sku || "N/A"}
                    </td>

                    {/* Stock */}

                    <td className="py-4 px-6">
                      {product.countInStock ?? 0}
                    </td>

                    {/* Actions */}

                    <td className="py-4 px-6">
                      <Link
                        to={`/admin/products/${product._id}/edit`}
                        className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded mr-2 inline-block"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        disabled={loading}
                        onClick={() =>
                          handleDelete(product._id)
                        }
                        className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white py-1 px-3 rounded"
                      >
                        {loading
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="py-8 px-6 text-center text-gray-500"
                  >
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProductMangement;