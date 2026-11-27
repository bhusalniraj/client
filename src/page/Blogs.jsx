import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaCalendarAlt,
  FaUser,
  FaArrowRight,
  FaLaptop,
  FaMobileAlt,
  FaTabletAlt,
} from "react-icons/fa";

const blogs = [
  {
    id: 1,
    title: "Best Laptops for Students in 2026",
    description:
      "Discover the best affordable laptops for students, programming, online classes, and everyday use.",
    category: "Laptop",
    author: "TechStore Team",
    date: "November 01, 2026",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Top 5 Smartphones to Buy in 2026",
    description:
      "Explore powerful smartphones with excellent cameras, performance, battery life, and design.",
    category: "Mobile",
    author: "TechStore Team",
    date: "October 28, 2026",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Best Tablets for Study and Work",
    description:
      "Find the right tablet for note-taking, entertainment, online learning, and professional work.",
    category: "Tablet",
    author: "TechStore Team",
    date: "October 25, 2026",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Laptop Buying Guide for Beginners",
    description:
      "Learn how to choose a laptop by checking processor, RAM, storage, display, and battery.",
    category: "Tips",
    author: "TechStore Team",
    date: "October 20, 2026",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "How to Protect Your Smartphone",
    description:
      "Simple tips to protect your smartphone from damage, viruses, data loss, and security threats.",
    category: "Tips",
    author: "TechStore Team",
    date: "October 15, 2026",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "iPad vs Android Tablet: Which Is Better?",
    description:
      "Compare iPads and Android tablets to understand their features, performance, and value.",
    category: "Tablet",
    author: "TechStore Team",
    date: "October 10, 2026",
    image:
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800",
    readTime: "6 min read",
  },
];

const categories = ["All", "Laptop", "Mobile", "Tablet", "Tips"];

function Blogs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });

  const featuredBlog = blogs[0];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-gray-900 px-5 py-20 text-center text-white">
        <p className="mb-3 font-semibold uppercase tracking-widest text-blue-400">
          TechStore Blog
        </p>

        <h1 className="text-4xl font-bold md:text-5xl">
          Explore the World of Technology
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-gray-300">
          Read the latest technology news, product reviews,
          buying guides, and useful tech tips.
        </p>
      </section>

      {/* Featured Blog */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <h2 className="mb-7 text-3xl font-bold">
          Featured Article
        </h2>

        <div className="grid overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-gray-900 md:grid-cols-2">

          <img
            src={featuredBlog.image}
            alt={featuredBlog.title}
            className="h-72 w-full object-cover md:h-full"
          />

          <div className="flex flex-col justify-center p-7 md:p-10">
            <span className="w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
              {featuredBlog.category}
            </span>

            <h2 className="mt-5 text-2xl font-bold md:text-3xl">
              {featuredBlog.title}
            </h2>

            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
              {featuredBlog.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-2">
                <FaUser />
                {featuredBlog.author}
              </span>

              <span className="flex items-center gap-2">
                <FaCalendarAlt />
                {featuredBlog.date}
              </span>
            </div>

            <Link
              to={`/blogs/${featuredBlog.id}`}
              className="mt-7 flex w-fit items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Read Article
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Collection */}
      <section className="mx-auto max-w-7xl px-5 pb-16">

        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            Latest Articles
          </h2>

          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Discover our latest technology articles and guides.
          </p>
        </div>

        {/* Search */}
        <div className="mb-6 flex max-w-md items-center gap-3 rounded-lg border border-gray-300 bg-white px-4 dark:border-gray-700 dark:bg-gray-900">
          <FaSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent py-3 outline-none"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-9 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2 font-medium transition ${
                category === item
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Blog Cards */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredBlogs.map((blog) => (
              <article
                key={blog.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">

                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                    {blog.category}
                  </span>

                  <h3 className="mt-4 text-xl font-bold">
                    {blog.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {blog.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt />
                      {blog.date}
                    </span>

                    <span>{blog.readTime}</span>
                  </div>

                  <Link
                    to={`/blogs/${blog.id}`}
                    className="mt-6 flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400"
                  >
                    Read More
                    <FaArrowRight />
                  </Link>

                </div>
              </article>
            ))}

          </div>
        ) : (
          <div className="py-16 text-center">
            <h3 className="text-2xl font-bold">
              No Articles Found
            </h3>

            <p className="mt-2 text-gray-500">
              Try searching with another keyword.
            </p>
          </div>
        )}

      </section>

      {/* Newsletter Section */}
      <section className="bg-blue-700 px-5 py-14 text-center text-white">
        <h2 className="text-3xl font-bold">
          Stay Updated with TechStore
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-blue-100">
          Get the latest technology news, product updates,
          and buying guides.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Newsletter subscription feature is not connected yet.");
          }}
          className="mx-auto mt-7 flex max-w-lg flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            className="min-w-0 flex-1 rounded-lg bg-white px-5 py-3 text-gray-900 outline-none"
          />

          <button
            type="submit"
            className="rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-black"
          >
            Subscribe
          </button>
        </form>
      </section>

    </div>
  );
}

export default Blogs;