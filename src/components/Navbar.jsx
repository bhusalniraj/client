
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaLaptop,
  FaMobileAlt,
  FaTabletAlt,
  FaBlog,
  FaUser,
  FaShoppingCart,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { useTheme } from "../content/DarkLightMode";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, toggleTheme } = useTheme();

  const navLinks = [
    { name: "Laptop", path: "/laptop", icon: <FaLaptop /> },
    { name: "Mobile", path: "/mobile", icon: <FaMobileAlt /> },
    { name: "Ipad", path: "/ipad", icon: <FaTabletAlt /> },
    { name: "Blogs", path: "/blogs", icon: <FaBlog /> },
  ];

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 font-medium transition ${
      isActive
        ? "bg-black text-white dark:bg-white dark:text-black"
        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm transition-colors duration-300 dark:border-gray-800 dark:bg-gray-950">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide text-gray-900 dark:text-white"
        >
          TECH<span className="text-gray-500">STORE</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-2 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={linkStyle}
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* Dark / Light Mode */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full border border-gray-300 p-2.5 text-gray-800 transition hover:bg-gray-100 dark:border-gray-700 dark:text-yellow-400 dark:hover:bg-gray-800"
          >
            {darkMode ? (
              <FaSun className="text-lg" />
            ) : (
              <FaMoon className="text-lg" />
            )}
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative rounded-full border border-gray-300 p-2.5 text-gray-800 hover:bg-gray-100 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
          >
            <FaShoppingCart className="text-lg" />
          </Link>

          {/* Login */}
          <Link
            to="/login"
            className="hidden items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-800 transition hover:bg-gray-100 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800 sm:flex"
          >
            <FaUser />
            Login
          </Link>

          {/* Signup */}
          <Link
            to="/register"
            className="hidden rounded-lg bg-black px-4 py-2 font-semibold text-white transition hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-300 sm:block"
          >
            Sign Up
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-gray-300 p-2 text-gray-800 dark:border-gray-700 dark:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-950 lg:hidden">

          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={linkStyle}
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <FaUser /> Login
            </Link>

            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-black px-3 py-2 text-center font-semibold text-white dark:bg-white dark:text-black"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

