import { useState } from "react";
import { FaShoppingCart, FaStar, FaSearch } from "react-icons/fa";

const mobileProducts = [
  {
    id: 201,
    name: "iPhone 16 Pro",
    brand: "Apple",
    price: 119999,
    oldPrice: 129999,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600",
    specs: "256GB | 8GB RAM | 48MP Camera",
  },
  {
    id: 202,
    name: "Samsung Galaxy S25",
    brand: "Samsung",
    price: 89999,
    oldPrice: 99999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    specs: "256GB | 12GB RAM | 50MP Camera",
  },
  {
    id: 203,
    name: "Redmi Note 14 Pro",
    brand: "Redmi",
    price: 24999,
    oldPrice: 27999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    specs: "128GB | 8GB RAM | 200MP Camera",
  },
  {
    id: 204,
    name: "OnePlus 13",
    brand: "OnePlus",
    price: 69999,
    oldPrice: 74999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    specs: "256GB | 12GB RAM | 50MP Camera",
  },
  {
    id: 205,
    name: "Vivo V50",
    brand: "Vivo",
    price: 34999,
    oldPrice: 38999,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600",
    specs: "256GB | 8GB RAM | 50MP Camera",
  },
  {
    id: 206,
    name: "Oppo Reno 13",
    brand: "Oppo",
    price: 37999,
    oldPrice: 41999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600",
    specs: "256GB | 12GB RAM | 50MP Camera",
  },
];

function Mobile() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("default");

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

  let filteredProducts = mobileProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBrand =
      brand === "All" || product.brand === brand;

    return matchesSearch && matchesBrand;
  });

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
      <section className="bg-blue-700 px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">
          Latest Smartphones
        </h1>

        <p className="mt-4 text-gray-200">
          Discover the latest smartphones at the best prices.
        </p>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-5 py-12">

        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>
            <h2 className="text-3xl font-bold">
              Mobile Collection
            </h2>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Explore our latest mobile phones.
            </p>
          </div>

          {/* Search */}
          <div className="flex items-center rounded-lg border border-gray-300 bg-white px-4 dark:border-gray-700 dark:bg-gray-900">
            <FaSearch className="text-gray-400" />

            <input
              type="text"
              placeholder="Search mobile..."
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
            <option value="Redmi">Redmi</option>
            <option value="OnePlus">OnePlus</option>
            <option value="Vivo">Vivo</option>
            <option value="Oppo">Oppo</option>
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

                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {product.brand}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {product.specs}
                  </p>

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
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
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

export default Mobile;