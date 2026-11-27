import { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-gray-900 px-5 py-16 text-center text-white">
        <p className="font-semibold uppercase tracking-widest text-blue-400">
          Get In Touch
        </p>

        <h1 className="mt-3 text-4xl font-bold md:text-5xl">
          Contact TechStore
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-gray-300">
          Have a question about our products or services?
          We would love to hear from you.
        </p>
      </section>

      {/* Contact Section */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-16 lg:grid-cols-2">

        {/* Contact Information */}
        <div>
          <h2 className="text-3xl font-bold">
            Let's Talk
          </h2>

          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
            Contact our team for product information, orders,
            technical support, or any other questions.
            We are happy to help.
          </p>

          {/* Contact Details */}
          <div className="mt-9 space-y-6">

            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-4 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
                <FaPhone size={22} />
              </div>

              <div>
                <h3 className="font-bold">Phone Number</h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">
                  +91 9876543210
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-4 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
                <FaEnvelope size={22} />
              </div>

              <div>
                <h3 className="font-bold">Email Address</h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">
                  support@techstore.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-4 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
                <FaMapMarkerAlt size={22} />
              </div>

              <div>
                <h3 className="font-bold">Our Location</h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">
                  India
                </p>
              </div>
            </div>

          </div>

          {/* Social Media */}
          <div className="mt-10">
            <h3 className="mb-4 text-xl font-bold">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-lg bg-blue-600 p-3 text-white transition hover:bg-blue-700"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-lg bg-pink-600 p-3 text-white transition hover:bg-pink-700"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="rounded-lg bg-sky-500 p-3 text-white transition hover:bg-sky-600"
              >
                <FaTwitter size={20} />
              </a>

            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-800 dark:bg-gray-900 md:p-8">

          <h2 className="text-2xl font-bold">
            Send Us a Message
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Fill out the form below and our team will get back to you.
          </p>

          {success && (
            <div className="mt-5 rounded-lg bg-green-100 p-3 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              Your message has been submitted successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">

            {/* Name */}
            <div>
              <label className="mb-2 block font-medium">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block font-medium">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="mb-2 block font-medium">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter message subject"
                required
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800"
              />
            </div>

            {/* Message */}
            <div>
              <label className="mb-2 block font-medium">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                required
                className="w-full resize-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <FaPaperPlane />
              Send Message
            </button>

          </form>
        </div>

      </section>
    </div>
  );
}

export default Contact;