import React from "react";

export default function About() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Inventory Management System - MERN CRUD App
        </h1>
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
          This Inventory Management System is built using the MERN stack
          (MongoDB, Express, React, Node.js). It allows users to manage products
          efficiently with features like adding, editing, and deleting items,
          along with tracking product quantities, prices, and barcodes. The
          responsive design ensures the app works seamlessly across mobile,
          tablet, and desktop devices.
        </p>
      </div>
    </div>
  );
}
