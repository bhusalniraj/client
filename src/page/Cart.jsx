import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaShoppingCart,
  FaArrowLeft,
  FaCreditCard,
} from "react-icons/fa";

function Cart() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopping_cart")) || [];
    } catch {
      return [];
    }
  });

  // Save cart in localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "shopping_cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Increase quantity
  const increaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeProduct = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Clear cart
  const clearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      setCartItems([]);
    }
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  const shipping = cartItems.length > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-gray-900 px-5 py-12 text-center text-white">
        <FaShoppingCart className="mx-auto mb-4 text-4xl text-blue-400" />

        <h1 className="text-4xl font-bold">
          Shopping Cart
        </h1>

        <p className="mt-3 text-gray-300">
          Review your products before checkout.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12">

        {cartItems.length === 0 ? (

          /* Empty Cart */
          <div className="rounded-2xl bg-white px-5 py-16 text-center shadow-sm dark:bg-gray-900">

            <FaShoppingCart className="mx-auto text-6xl text-gray-400" />

            <h2 className="mt-6 text-2xl font-bold">
              Your Cart is Empty!
            </h2>

            <p className="mt-3 text-gray-500 dark:text-gray-400">
              You haven't added any products to your cart yet.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <FaArrowLeft />
              Continue Shopping
            </Link>

          </div>

        ) : (

          /* Cart Products */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

            {/* Product List */}
            <div className="space-y-5 lg:col-span-2">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold">
                  Cart Items ({cartItems.length})
                </h2>

                <button
                  onClick={clearCart}
                  className="flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  <FaTrash />
                  Clear Cart
                </button>
              </div>

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center"
                >

                  {/* Product Image */}
                  <div className="flex h-36 w-full items-center justify-center rounded-lg bg-gray-100 p-3 dark:bg-gray-800 sm:w-36 sm:shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">

                    <h3 className="text-lg font-bold">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-xl font-bold text-blue-600 dark:text-blue-400">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </p>

                    {/* Quantity */}
                    <div className="mt-4 flex items-center gap-4">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="rounded-lg border border-gray-300 p-2 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                        aria-label="Decrease quantity"
                      >
                        <FaMinus size={12} />
                      </button>

                      <span className="font-bold">
                        {item.quantity || 1}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="rounded-lg border border-gray-300 p-2 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                        aria-label="Increase quantity"
                      >
                        <FaPlus size={12} />
                      </button>

                    </div>

                  </div>

                  {/* Total and Remove */}
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">

                    <p className="font-bold">
                      ₹
                      {(
                        Number(item.price) * (item.quantity || 1)
                      ).toLocaleString("en-IN")}
                    </p>

                    <button
                      onClick={() => removeProduct(item.id)}
                      className="flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700"
                    >
                      <FaTrash />
                      Remove
                    </button>

                  </div>

                </div>

              ))}

              <Link
                to="/"
                className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                <FaArrowLeft />
                Continue Shopping
              </Link>

            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">

              <h2 className="text-2xl font-bold">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Products</span>
                  <span>{cartItems.length}</span>
                </div>

                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span>
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">
                    FREE
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-blue-600 dark:text-blue-400">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

              </div>

              <button
                onClick={() =>
                  alert("Checkout feature is not connected yet.")
                }
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                <FaCreditCard />
                Proceed to Checkout
              </button>

              <p className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
                Secure checkout coming soon.
              </p>

            </div>

          </div>

        )}

      </section>
    </div>
  );
}

export default Cart;