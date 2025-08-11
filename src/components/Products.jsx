// Products.jsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { BASE_URL } from "../utils/constant";

export default function Products() {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts();
  }, []);

  // Robust fetch - handles several possible response shapes
  const getProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${BASE_URL}/api/products`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      console.log("GET /api/products", res.status, data);

      if (res.ok) {
        // If backend returns an array directly
        if (Array.isArray(data)) {
          setProductData(data);
        }
        // If backend returns { getProducts: [...] } or { products: [...] }
        else if (Array.isArray(data.getProducts)) {
          setProductData(data.getProducts);
        } else if (Array.isArray(data.products)) {
          setProductData(data.products);
        }
        // If backend wraps array under another key, try to find it
        else {
          const maybeArray = Object.values(data).find((v) => Array.isArray(v));
          if (maybeArray) {
            setProductData(maybeArray);
          } else {
            // fallback: empty array (prevents .map crash)
            console.warn("Unexpected /api/products response shape:", data);
            setProductData([]);
            setError("No product list found in API response.");
          }
        }
      } else {
        // non-2xx response
        console.error("GET failed:", res.status, res.statusText);
        setProductData([]);
        setError(`Server error: ${res.status}`);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setProductData([]);
      setError("Network error while fetching products.");
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const response = await fetch(`${BASE_URL}/api/deleteproduct/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        console.error("Delete failed:", response.status);
        setError("Failed to delete product.");
        return;
      }

      const deletedata = await response.json();
      console.log("Product deleted:", deletedata);
      getProducts();
    } catch (err) {
      console.error("Delete error:", err);
      setError("Network error while deleting product.");
    }
  };

  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
      {/* Title + Add Button */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
          Products Inventory
        </h1>
        <NavLink
          to="/insertproduct"
          className="px-4 py-2 text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          + Add New Product
        </NavLink>
      </div>

      {/* Status */}
      <div className="mt-4">
        {loading && (
          <div className="text-sm text-gray-600">Loading products...</div>
        )}
        {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
        {!loading && !error && (
          <div className="mt-1 text-sm text-gray-500">
            Showing {productData.length} product
            {productData.length !== 1 ? "s" : ""}.
          </div>
        )}
      </div>

      {/* Table */}
      <div className="mt-6 overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 font-semibold">#</th>
              <th className="px-4 py-3 font-semibold">Product Name</th>
              <th className="px-4 py-3 font-semibold">Product Price</th>
              <th className="px-4 py-3 font-semibold">Product Barcode</th>
              <th className="px-4 py-3 font-semibold">Update</th>
              <th className="px-4 py-3 font-semibold">Delete</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(productData) && productData.length > 0 ? (
              productData.map((element, index) => (
                <tr
                  key={element._id ?? index}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{element.ProductName}</td>
                  <td className="px-4 py-3">{element.ProductPrice}</td>
                  <td className="px-4 py-3">{element.ProductBarcode}</td>
                  <td className="px-4 py-3">
                    <NavLink
                      to={`/updateproduct/${element._id}`}
                      className="px-3 py-1 text-white bg-green-500 rounded-lg hover:bg-green-600"
                    >
                      <i className="fa-solid fa-pen-to-square"></i>
                    </NavLink>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => deleteProduct(element._id)}
                      className="px-3 py-1 text-white bg-red-500 rounded-lg hover:bg-red-600"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-6 text-center text-gray-500">
                  {loading ? "Loading..." : "No products found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
