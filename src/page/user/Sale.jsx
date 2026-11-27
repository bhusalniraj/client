import { useState } from "react";
import {
  FaShoppingCart,
  FaStar,
  FaSearch,
  FaFire,
  FaTag,
} from "react-icons/fa";

const saleProducts = [
  {
    id: 401,
    name: "Dell Inspiron 15",
    brand: "Dell",
    category: "Laptop",
    price: 49999,
    oldPrice: 59999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    id: 402,
    name: "iPhone 15",
    brand: "Apple",
    category: "Mobile",
    price: 59999,
    oldPrice: 69999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600",
  },
  {
    id: 403,
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    category: "Mobile",
    price: 54999,
    oldPrice: 64999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  },
  {
    id: 404,
    name: "Apple iPad Air",
    brand: "Apple",
    category: "Tablet",
    price: 49999,
    oldPrice: 59999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
  },
  {
    id: 405,
    name: "HP Pavilion Laptop",
    brand: "HP",
    category: "Laptop",
    price: 45999,
    oldPrice: 54999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
  },
  {
    id: 406,
    name: "Lenovo Tab P12",
    brand: "Lenovo",
    category: "Tablet",
    price: 24999,
    oldPrice: 29999,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600",
  },
];

function Sale() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Calculate discount percentage
  const getDiscount = (oldPrice, price) => {
    return Math.round(((oldPrice - price) / oldPrice) * 100);
  };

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

  // Search and category filter
  let filteredProducts = saleProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sorting
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "discount") {
    filteredProducts.sort(
      (a, b) =>
        getDiscount(b.oldPrice, b.price) -
        getDiscount(a.oldPrice, a.price)
    );
  } else if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-700 to-orange-500 px-5 py-20 text-center text-white">
        <FaFire className="mx-auto mb-4 text-5xl" />

        <h1 className="text-4xl font-extrabold md:text-6xl">
          Mega Sale!
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
          Amazing deals on laptops, smartphones, and tablets.
          Shop your favourite technology at discounted prices.
        </p>

        <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-red-600">
          <FaTag />
          Save Up to 30%
        </div>
      </section>

      {/* Sale Products */}
      <section className="mx-auto max-w-7xl px-5 py-14">

        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            Special Offers
          </h2>

          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Grab your favourite products before the deals end.
          </p>
        </div>

        {/* Search */}
        <div className="mb-6 flex max-w-md items-center gap-3 rounded-lg border border-gray-300 bg-white px-4 dark:border-gray-700 dark:bg-gray-900">
          <FaSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search sale products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent py-3 outline-none"
          />
        </div>

        {/* Filters */}
        <div className="mb-9 flex flex-col gap-4 sm:flex-row">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
          >
            <option value="All">All Categories</option>
            <option value="Laptop">Laptops</option>
            <option value="Mobile">Mobiles</option>
            <option value="Tablet">Tablets</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900"
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
            <option value="rating">Top Rated</option>
          </select>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
              >

                {/* Discount Badge */}
                <div className="absolute left-4 top-4 z-10 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white">
                  {getDiscount(product.oldPrice, product.price)}% OFF
                </div>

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

                  <p className="text-sm font-medium text-red-600 dark:text-red-400">
                    {product.brand} | {product.category}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="mt-3 flex items-center gap-2">
                    <FaStar className="text-yellow-400" />
                    <span>{product.rating}</span>
                  </div>

                  {/* Price */}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className="text-2xl font-bold">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-green-600 dark:text-green-400">
                    You save ₹
                    {(product.oldPrice - product.price).toLocaleString("en-IN")}
                  </p>

                  {/* Add to Cart */}
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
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
              No Sale Products Found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another search or category.
            </p>
          </div>
        )}

      </section>

    </div>
  );
}

export default Sale;