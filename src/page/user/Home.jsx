
import { Link } from "react-router-dom";
import {
  FaLaptop,
  FaMobileAlt,
  FaTabletAlt,
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaShoppingCart,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";

const categories = [
  {
    name: "Laptops",
    path: "/laptop",
    icon: <FaLaptop />,
    description: "Powerful laptops for work and gaming",
  },
  {
    name: "Mobiles",
    path: "/mobile",
    icon: <FaMobileAlt />,
    description: "Latest smartphones and accessories",
  },
  {
    name: "iPads",
    path: "/ipad",
    icon: <FaTabletAlt />,
    description: "Smart tablets for everyday use",
  },
];

const products = [
  {
    id: 101,
    name: "Apple MacBook Air",
    category: "Laptop",
    price: 89999,
    oldPrice: 99999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700",
  },
  {
    id: 201,
    name: "Samsung Galaxy Smartphone",
    category: "Mobile",
    price: 45999,
    oldPrice: 49999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
  },
  {
    id: 301,
    name: "Apple iPad",
    category: "Tablet",
    price: 39999,
    oldPrice: 44999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700",
  },
];

const Home = () => {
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
      <section className="bg-gray-100 dark:bg-gray-900">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">

          <div>
            <p className="mb-4 font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              Welcome to TECHSTORE
            </p>

            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Discover the Latest
              <span className="block text-gray-500 dark:text-gray-400">
                Technology
              </span>
            </h1>

            <p className="mb-8 mt-5 max-w-lg leading-7 text-gray-600 dark:text-gray-400">
              Find the best laptops, smartphones and tablets at
              great prices. Upgrade your technology with TECHSTORE.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/laptop"
                className="rounded-lg bg-black px-7 py-3 font-semibold text-white transition hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-300"
              >
                Shop Now <FaArrowRight className="ml-2 inline" />
              </Link>

              <Link
                to="/blogs"
                className="rounded-lg border border-gray-400 px-7 py-3 font-semibold transition hover:bg-gray-200 dark:border-gray-600 dark:hover:bg-gray-800"
              >
                Explore Blogs
              </Link>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000"
              alt="Latest technology laptop"
              className="h-72 w-full rounded-2xl object-cover shadow-xl md:h-96"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">

        <div className="flex items-center gap-4 rounded-xl bg-gray-100 p-6 dark:bg-gray-900">
          <FaShippingFast className="text-3xl" />
          <div>
            <h3 className="font-bold">Free Delivery</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              On selected orders
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl bg-gray-100 p-6 dark:bg-gray-900">
          <FaShieldAlt className="text-3xl" />
          <div>
            <h3 className="font-bold">Secure Shopping</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Safe shopping experience
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl bg-gray-100 p-6 dark:bg-gray-900">
          <FaHeadset className="text-3xl" />
          <div>
            <h3 className="font-bold">Customer Support</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              We're here to help
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Shop By Category
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Explore our technology collections.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              to={category.path}
              key={category.name}
              className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="mb-5 flex justify-center text-5xl">
                {category.icon}
              </div>

              <h3 className="text-xl font-bold">
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {category.description}
              </p>

              <span className="mt-5 inline-block font-semibold">
                Explore Now <FaArrowRight className="ml-1 inline" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-5">

          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">
                Featured Products
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Explore our popular technology products.
              </p>
            </div>

            <Link
              to="/laptop"
              className="font-semibold hover:underline"
            >
              View All <FaArrowRight className="ml-1 inline" />
            </Link>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-950"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <span className="text-sm text-gray-500">
                    {product.category}
                  </span>

                  <h3 className="mt-2 text-xl font-bold">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <FaStar className="text-yellow-500" />
                    {product.rating}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <span className="text-xl font-bold">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-sm text-gray-500 line-through">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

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
        </div>
      </section>

      {/* Blog Banner */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="rounded-2xl bg-gray-100 px-6 py-12 text-center dark:bg-gray-900 md:px-12">
          <h2 className="text-3xl font-bold">
            Explore Our Technology Blogs
          </h2>

          <p className="mx-auto mb-7 mt-4 max-w-xl text-gray-600 dark:text-gray-400">
            Read technology news, product reviews, buying guides
            and helpful tips.
          </p>

          <Link
            to="/blogs"
            className="inline-block rounded-lg bg-black px-7 py-3 font-semibold text-white hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-300"
          >
            Read Our Blogs <FaArrowRight className="ml-2 inline" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
