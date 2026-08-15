import React from "react";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      category: "Electronics",
      icon: "💻",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 25000,
      category: "Electronics",
      icon: "📱",
    },
    {
      id: 3,
      name: "Headphones",
      price: 2500,
      category: "Accessories",
      icon: "🎧",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      category: "Accessories",
      icon: "⌨️",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-purple-100 px-6 py-12">

      {/* Main Container */}
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-800">
            🛍️ Product Collection
          </h1>

          <p className="mt-2 text-slate-500">
            Explore our latest products
          </p>
        </div>

        {/* Horizontal Product List */}
        <div className="flex gap-6 overflow-x-auto pb-6">

          {products.map((product) => (
            <div
              key={product.id}
              className="min-w-[280px] flex-1 rounded-3xl border border-white bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
            >

              {/* Product Icon */}
              <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 text-5xl shadow-inner">
                {product.icon}
              </div>

              {/* Product Name */}
              <h2 className="text-2xl font-extrabold text-slate-800">
                {product.name}
              </h2>

              {/* Category */}
              <span className="mt-3 inline-block rounded-full bg-indigo-100 px-4 py-1 text-xs font-bold text-indigo-600">
                {product.category}
              </span>

              {/* Price */}
              <p className="mt-5 text-3xl font-black text-indigo-600">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              {/* Buy Button */}
              <button
                className="mt-5 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 font-bold text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
              >
                🛒 Buy Now
              </button>

            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-sm font-medium text-slate-400">
            ✨ Quality Products • Great Prices • Happy Shopping ✨
          </p>
        </div>

      </div>
    </div>
  );
}

export default ProductList;