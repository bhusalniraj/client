import { useState } from "react";
import { FaShoppingCart, FaStar, FaSearch } from "react-icons/fa";

const ipadProducts = [
  {
    id: 301,
    name: "Apple iPad Pro M4",
    brand: "Apple",
    price: 99999,
    oldPrice: 109999,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
    specs: "256GB | M4 Chip | 11-inch Display",
  },
  {
    id: 302,
    name: "Apple iPad Air",
    brand: "Apple",
    price: 59999,
    oldPrice: 64999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600",
    specs: "128GB | M2 Chip | 11-inch Display",
  },
  {
    id: 303,
    name: "Samsung Galaxy Tab S10",
    brand: "Samsung",
    price: 79999,
    oldPrice: 84999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1589739900243-4b52cd9dd8df?w=600",
    specs: "256GB | 12GB RAM | AMOLED Display",
  },
  {
    id: 304,
    name: "Lenovo Tab P12",
    brand: "Lenovo",
    price: 29999,
    oldPrice: 34999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=600",
    specs: "128GB | 8GB RAM | 12.7-inch Display",
  },
  {
    id: 305,
    name: "Xiaomi Pad 7",
    brand: "Xiaomi",
    price: 27999,
    oldPrice: 31999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1623126908029-58cb08a2b272?w=600",
    specs: "128GB | 8GB RAM | 11.2-inch Display",
  },
  {
    id: 306,
    name: "Samsung Galaxy Tab A9+",
    brand: "Samsung",
    price: 21999,
    oldPrice: 24999,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=600",
    specs: "128GB | 8GB RAM | 11-inch Display",
  },
];

function Ipad() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("default");

  // Add product to cart
  const addToCart = (product) => {
    const existingCart =
      JSON.parse(localStorage.getItem("shopping_cart")) || [];

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        { ...product, quantity: 1 },
      ];
    }

    localStorage.setItem("shopping_cart", JSON.stringify(updatedCart));

    alert(`${product.name} added to cart!`);
  };

  // Search and filter products
  let filteredProducts = ipadProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBrand =
      brand === "All" || product.brand === brand;

    return matchesSearch && matchesBrand;
  });

  // Sort products
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-purple-700 px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">
          Latest iPads & Tablets
        </h1>

        <p className="mt-4 text-gray-200">
          Explore powerful tablets for work, study, and entertainment.
        </p>
      </section>

      {/* Product Section */}
      <section className="mx-auto max-w-7xl px-5 py-12">

        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>
            <h2 className="text-3xl font-bold">
              iPad & Tablet Collection
            </h2>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Find your perfect tablet at the best price.
            </p>
          </div>

          {/* Search */}
          <div className="flex items-center rounded-lg border border-gray-300 bg-white px-4 dark:border-gray-700 dark:bg-gray-900">
            <FaSearch className="text-gray-400" />

            <input
              type="text"
              placeholder="Search tablets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent p-3 outline-none"
            />
          </div>

        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">

          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
          >
            <option value="All">All Brands</option>
            <option value="Apple">Apple</option>
            <option value="Samsung">Samsung</option>
            <option value="Lenovo">Lenovo</option>
            <option value="Xiaomi">Xiaomi</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

        </div>

        {/* Product Cards */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
              >

                {/* Product Image */}
                <div className="flex h-64 items-center justify-center bg-gray-100 p-5 dark:bg-gray-800">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="p-5">

                  <p className="text-sm font-medium text-purple-600 dark:text-purple-400">
                    {product.brand}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {product.specs}
                  </p>

                  {/* Rating */}
                  <div className="mt-3 flex items-center gap-2">
                    <FaStar className="text-yellow-400" />
                    <span>{product.rating}</span>
                  </div>

                  {/* Price */}
                  <div className="mt-4 flex items-center gap-3">
                    <span className="text-2xl font-bold">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Add to Cart */}
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
                  >
                    <FaShoppingCart />
                    Add to Cart
                  </button>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="py-16 text-center">
            <h3 className="text-2xl font-bold">
              No Products Found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another search or brand.
            </p>
          </div>
        )}

      </section>
    </div>
  );
}

export default Ipad;