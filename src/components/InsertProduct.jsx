import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant";

export default function InsertProduct() {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productBarcode, setProductBarcode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const setBarcode = (e) => {
    const value = e.target.value.slice(0, 12);
    setProductBarcode(value);
  };

  const addProduct = async (e) => {
    e.preventDefault();

    if (!productName || !productPrice || !productBarcode) {
      setError("*Please fill in all the required fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${BASE_URL}/api/insertproduct`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ProductName: productName,
          ProductPrice: productPrice,
          ProductBarcode: productBarcode,
        }),
      });

      await res.json();

      if (res.status === 201) {
        alert("Data Inserted");
        setProductName("");
        setProductPrice("");
        setProductBarcode("");
        navigate("/products");
      } else if (res.status === 422) {
        alert("Product is already added with that barcode.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again later.");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center w-full min-h-screen px-4 bg-gray-50">
      <div className="w-full max-w-xl p-6 bg-white rounded-lg shadow-lg md:p-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 md:text-3xl">
          Enter Product Information
        </h1>

        <form className="mt-6 space-y-4">
          {/* Product Name */}
          <div>
            <label
              htmlFor="product_name"
              className="block text-sm font-medium text-gray-700"
            >
              Product Name
            </label>
            <input
              type="text"
              onChange={(e) => setProductName(e.target.value)}
              value={productName}
              id="product_name"
              placeholder="Enter Product Name"
              className="block w-full px-3 py-2 mt-1 text-gray-700 border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
              required
            />
          </div>

          {/* Product Price */}
          <div>
            <label
              htmlFor="product_price"
              className="block text-sm font-medium text-gray-700"
            >
              Product Price
            </label>
            <input
              type="number"
              onChange={(e) => setProductPrice(e.target.value)}
              value={productPrice}
              id="product_price"
              placeholder="Enter Product Price"
              className="block w-full px-3 py-2 mt-1 text-gray-700 border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
              required
            />
          </div>

          {/* Product Barcode */}
          <div>
            <label
              htmlFor="product_barcode"
              className="block text-sm font-medium text-gray-700"
            >
              Product Barcode
            </label>
            <input
              type="number"
              onChange={setBarcode}
              value={productBarcode}
              maxLength={12}
              id="product_barcode"
              placeholder="Enter Product Barcode"
              className="block w-full px-3 py-2 mt-1 text-gray-700 border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-sm font-semibold text-red-600">{error}</p>
          )}

          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-6">
            <NavLink
              to="/products"
              className="px-5 py-2 font-medium text-white transition-colors bg-gray-500 rounded-lg hover:bg-gray-600"
            >
              Cancel
            </NavLink>
            <button
              type="submit"
              onClick={addProduct}
              disabled={loading}
              className={`px-5 py-2 rounded-lg font-medium text-white transition-colors ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Inserting..." : "Insert"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
