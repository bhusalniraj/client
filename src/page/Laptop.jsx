
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaShoppingCart,
  FaLaptop,
  FaStar,
  FaFilter,
} from "react-icons/fa";

const laptopProducts = [
  {
    id: 101,
    name: "Apple MacBook Air M2",
    brand: "Apple",
    price: 89999,
    oldPrice: 99999,
    rating: 4.9,
    processor: "Apple M2",
    ram: "8GB",
    storage: "256GB SSD",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
  },
  {
    id: 102,
    name: "Dell Inspiron 15",
    brand: "Dell",
    price: 58999,
    oldPrice: 64999,
    rating: 4.5,
    processor: "Intel Core i5",
    ram: "8GB",
    storage: "512GB SSD",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
  },
  {
    id: 103,
    name: "HP Pavilion 15",
    brand: "HP",
    price: 65999,
    oldPrice: 72999,
    rating: 4.6,
    processor: "Intel Core i5",
    ram: "16GB",
    storage: "512GB SSD",
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
  },
  {
    id: 104,
    name: "Lenovo IdeaPad Slim 5",
    brand: "Lenovo",
    price: 62999,
    oldPrice: 69999,
    rating: 4.4,
    processor: "AMD Ryzen 5",
    ram: "16GB",
    storage: "512GB SSD",
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
  },
  {
    id: 105,
    name: "Asus VivoBook 15",
    brand: "Asus",
    price: 54999,
    oldPrice: 59999,
    rating: 4.3,
    processor: "Intel Core i5",
    ram: "8GB",
    storage: "512GB SSD",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
  },
  {
    id: 106,
    name: "Acer Aspire 7",
    brand: "Acer",
    price: 69999,
    oldPrice: 75999,
    rating: 4.5,
    processor: "AMD Ryzen 5",
    ram: "16GB",
    storage: "512GB SSD",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
  },
];

const Laptop = () => {
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showFilter, setShowFilter] = useState(false);

  const brands = ["All", "Apple", "Dell", "HP", "Lenovo", "Asus", "Acer"];

  // Search, Filter and Sorting
  const filteredProducts = useMemo(() => {
    let result = laptopProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase());

      const matchesBrand =
        selectedBrand === "All" || product.brand === selectedBrand;

      return matchesSearch && matchesBrand;
    });

    if (sortBy === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, selectedBrand, sortBy]);

  // Add to Cart
  const addToCart = (product) => {
    const oldCart = JSON.parse(
      localStorage.getItem("shopping_cart") || "[]"
    );

    const existingProduct = oldCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = oldCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      updatedCart = [...oldCart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("shopping_cart", JSON.stringify(updatedCart));

    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-gray-100 px-5 py-14 text-center dark:bg-gray-900">
        <FaLaptop className="mx-auto mb-4 text-5xl" />

        <h1 className="text-4xl font-extrabold md:text-5xl">
          Explore Laptops
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
          Discover powerful laptops for students, professionals,
          creators and gamers at TECHSTORE.
        </p>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-5 py-12">

        {/* Heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">Our Laptops</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              {filteredProducts.length} products available
            </p>
          </div>

          {/* Search */}
          <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-4 py-3 dark:border-gray-700">
            <FaSearch className="text-gray-500" />

            <input
              type="text"
              placeholder="Search laptops..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent outline-none md:w-60"
            />
          </div>
        </div>

        {/* Filter and Sorting */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-900"
          >
            <FaFilter /> Filter Brands
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none dark:border-gray-700 dark:bg-gray-900"
          >
            <option value="default">Sort By: Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Brand Filter */}
        {showFilter && (
          <div className="mb-8 flex flex-wrap gap-3 rounded-xl bg-gray-100 p-5 dark:bg-gray-900">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`rounded-lg px-5 py-2 font-semibold transition ${
                  selectedBrand === brand
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-white hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        )}

        {/* Product Cards */}
        {filteredProducts.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">

                  <span className="text-sm font-semibold text-gray-500">
                    {product.brand}
                  </span>

                  <h3 className="mb-3 mt-2 text-xl font-bold">
                    {product.name}
                  </h3>

                  {/* Specifications */}
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <p>Processor: {product.processor}</p>
                    <p>RAM: {product.ram}</p>
                    <p>Storage: {product.storage}</p>
                  </div>

                  {/* Rating */}
                  <div className="mt-4 flex items-center gap-2">
                    <FaStar className="text-yellow-500" />
                    <span>{product.rating}</span>
                  </div>

                  {/* Price */}
                  <div className="mt-4 flex items-center gap-3">
                    <span className="text-xl font-bold">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-sm text-gray-500 line-through">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Add to Cart */}
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-4 py-3 font-semibold text-white transition hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-300"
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
            <h3 className="text-2xl font-bold">No Laptops Found!</h3>
            <p className="mt-2 text-gray-500">
              Try another search or brand.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedBrand("All");
              }}
              className="mt-5 rounded-lg bg-black px-5 py-3 text-white dark:bg-white dark:text-black"
            >
              Clear Filters
            </button>
          </div>
        )}

      </section>

      {/* Bottom Banner */}
      <section className="bg-gray-100 px-5 py-12 text-center dark:bg-gray-900">
        <h2 className="text-3xl font-bold">
          Find Your Perfect Laptop
        </h2>

        <p className="mt-3 text-gray-600 dark:text-gray-400">
          Shop smarter with TECHSTORE.
        </p>

        <Link
          to="/blogs"
          className="mt-6 inline-block rounded-lg bg-black px-7 py-3 font-semibold text-white dark:bg-white dark:text-black"
        >
          Read Buying Guides
        </Link>
      </section>

    </div>
  );
};

export default Laptop;
