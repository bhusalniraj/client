
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaLaptop,
  FaMobileAlt,
  FaTabletAlt,
  FaFacebookF,
  FaInstagram,
//   FaXTwitter,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaRegCopyright,
} from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect a newsletter API to save subscribers.
    setMessage("Newsletter signup UI is ready. Connect your API to subscribe.");
    setEmail("");
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      {/* Newsletter */}
      <div className="border-b border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-10 md:flex-row md:items-center md:px-8">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Stay in the Loop
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Get updates about new products, special offers and more.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-md gap-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
              placeholder="Enter your email"
              aria-label="Email address for newsletter"
              required
              className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white"
            />

            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-bold text-black transition hover:bg-gray-200"
            >
              Join <FaArrowRight />
            </button>
          </form>

          {message && (
            <p role="status" className="text-xs text-gray-300">
              {message}
            </p>
          )}
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
        {/* Brand */}
        <div>
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight"
          >
            TECH<span className="text-gray-400">STORE.</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Your destination for laptops, smartphones, tablets and
            everyday technology. Discover quality products at great prices.
          </p>

          <div className="mt-6 flex gap-3">
            {[
              {
                name: "Facebook",
                icon: <FaFacebookF />,
                url: "https://www.facebook.com/",
              },
              {
                name: "Instagram",
                icon: <FaInstagram />,
                url: "https://www.instagram.com/",
              },
             
              {
                name: "YouTube",
                icon: <FaYoutube />,
                url: "https://www.youtube.com/",
              },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-300 transition hover:border-white hover:bg-white hover:text-black"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/blogs" className="transition hover:text-white">
                Our Blogs
              </Link>
            </li>
            
            <li>
              <Link to="/sale" className="transition hover:text-white">
                Special Offers
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Categories</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li>
              <Link
                to="/laptop"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <FaLaptop /> Laptops
              </Link>
            </li>
            <li>
              <Link
                to="/mobile"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <FaMobileAlt /> Smartphones
              </Link>
            </li>
            <li>
              <Link
                to="/ipad"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <FaTabletAlt /> Tablets
              </Link>
            </li>
            <li>
              <Link
                to="/accessories"
                className="transition hover:text-white"
              >
                Accessories
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Get in Touch</h3>

          <ul className="space-y-5 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <FaEnvelope className="mt-1 shrink-0 text-white" />
              <a
                href="mailto:support@techstore.example"
                className="break-all transition hover:text-white"
              >
                support@techstore.example
              </a>
            </li>

            <li className="flex items-start gap-3">
              <FaPhoneAlt className="mt-1 shrink-0 text-white" />
              <a
                href="tel:+910000000000"
                className="transition hover:text-white"
              >
                +91 00000 00000
              </a>
            </li>

            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-white" />
              <span>India</span>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-2 text-xs text-gray-400">
            <Link to="/login" className="hover:text-white">
              Login
            </Link>
            <span>·</span>
            <Link to="/register" className="hover:text-white">
              Sign Up
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center text-xs text-gray-500 sm:flex-row sm:text-left md:px-8">
          <p className="flex flex-wrap items-center justify-center gap-1">
            <FaRegCopyright />
            {currentYear} TECHSTORE. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>

          <p>Designed for your everyday tech needs.</p>
        </div>
      </div>
    </footer>
  );
}
