import React, { useEffect, useState } from "react";
import { NavLink, useParams, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant";

export default function InsertProduct() {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState();
  const [productBarcode, setProductBarcode] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate("");

  const setName = (e) => setProductName(e.target.value);
  const setPrice = (e) => setProductPrice(e.target.value);
  const setBarcode = (e) => setProductBarcode(e.target.value.slice(0, 12));

  const { id } = useParams("");

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/products/${id}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();

        if (res.status === 201) {
          setProductName(data.ProductName);
          setProductPrice(data.ProductPrice);
          setProductBarcode(data.ProductBarcode);
        } else {
          console.log("Something went wrong. Please try again.");
        }
      } catch (err) {
        console.log(err);
      }
    };

    getProduct();
  }, [id]);

  const updateProduct = async (e) => {
    e.preventDefault();

    if (!productName || !productPrice || !productBarcode) {
      setError("*Please fill in all the required fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${BASE_URL}/api/updateproduct/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ProductName: productName,
          ProductPrice: productPrice,
          ProductBarcode: productBarcode,
        }),
      });

      await response.json();

      if (response.status === 201) {
        alert("Data Updated");
        navigate("/products");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-800 sm:text-3xl">
        Enter Product Information
      </h1>

      <form className="max-w-lg space-y-6">
        {/* Product Name */}
        <div>
          <label
            htmlFor="product_name"
            className="block text-lg font-semibold text-gray-700"
          >
            Product Name
          </label>
          <input
            type="text"
            onChange={setName}
            value={productName}
            id="product_name"
            placeholder="Enter Product Name"
            required
            className="block w-full px-3 py-2 mt-1 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Product Price */}
        <div>
          <label
            htmlFor="product_price"
            className="block text-lg font-semibold text-gray-700"
          >
            Product Price
          </label>
          <input
            type="number"
            onChange={setPrice}
            value={productPrice}
            id="product_price"
            placeholder="Enter Product Price"
            required
            className="block w-full px-3 py-2 mt-1 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Product Barcode */}
        <div>
          <label
            htmlFor="product_barcode"
            className="block text-lg font-semibold text-gray-700"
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
            required
            className="block w-full px-3 py-2 mt-1 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-4">
          <NavLink
            to="/products"
            className="px-5 py-2 text-lg text-white bg-gray-400 rounded-lg hover:bg-gray-500"
          >
            Cancel
          </NavLink>
          <button
            type="submit"
            onClick={updateProduct}
            disabled={loading}
            className={`px-5 py-2 rounded-lg text-lg text-white ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Updating..." : "Update"}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-3 font-semibold text-red-600">{error}</div>
        )}
      </form>
    </div>
  );
}
