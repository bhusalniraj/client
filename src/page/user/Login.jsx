
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // LOGIN API
    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // Validation
        if (!email.trim() || !password.trim()) {
            setError("Please enter email and password.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                "http://localhost:3000/api/user/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.status) {
                setError(data.message || "Login failed.");
                return;
            }

            // Save JWT Token
            if (rememberMe) {
                localStorage.setItem("token", data.token);
                sessionStorage.removeItem("token");
            } else {
                sessionStorage.setItem("token", data.token);
                localStorage.removeItem("token");
            }

            // Save User Email
            sessionStorage.setItem("userEmail", email.trim());

            setSuccess("Login successful!");

            // Redirect to Home Page
            setTimeout(() => {
                navigate("/");
            }, 1000);

        } catch (err) {
            console.error("Login Error:", err);
            setError("Unable to connect to server. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">

            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">

                {/* Heading */}
                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-white">
                        Welcome Back!
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Login to your TECHSTORE account
                    </p>

                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-6">

                    {/* Email */}
                    <div>

                        <label className="block text-white font-semibold mb-2">
                            Email Address
                        </label>

                        <div className="flex items-center border border-slate-700 rounded-xl bg-slate-950 overflow-hidden focus-within:border-blue-500">

                            <span className="px-4 text-gray-400 text-xl">
                                ✉
                            </span>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                className="w-full bg-transparent text-white py-4 pr-4 outline-none placeholder-gray-500"
                            />

                        </div>

                    </div>

                    {/* Password */}
                    <div>

                        <label className="block text-white font-semibold mb-2">
                            Password
                        </label>

                        <div className="flex items-center border border-slate-700 rounded-xl bg-slate-950 overflow-hidden focus-within:border-blue-500">

                            <span className="px-4 text-gray-400 text-xl">
                                🔒
                            </span>

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                className="w-full bg-transparent text-white py-4 outline-none placeholder-gray-500"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="px-4 text-gray-400 hover:text-white"
                            >
                                {showPassword ? "🙈" : "👁"}
                            </button>

                        </div>

                    </div>

                    {/* Remember Me / Forgot Password */}
                    <div className="flex items-center justify-between gap-3">

                        <label className="flex items-center gap-2 text-gray-300 cursor-pointer">

                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="w-4 h-4 accent-blue-500"
                            />

                            Remember Me

                        </label>

                        <Link
                            to="/forgot-password"
                            className="text-blue-400 hover:text-blue-300 text-sm font-semibold"
                        >
                            Forgot Password?
                        </Link>

                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-950 border border-red-800 text-red-300 p-4 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div className="bg-green-950 border border-green-800 text-green-300 p-4 rounded-xl text-sm">
                            {success}
                        </div>
                    )}

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 rounded-xl transition duration-300 flex items-center justify-center gap-3"
                    >

                        {loading ? (
                            <>
                                <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
                                Logging in...
                            </>
                        ) : (
                            <>
                                Login
                                <span className="text-xl">➜</span>
                            </>
                        )}

                    </button>

                </form>

                {/* Register Link */}
                <div className="text-center mt-7 text-gray-400">

                    Don't have an account?

                    <Link
                        to="/signup"
                        className="text-blue-400 hover:text-blue-300 font-semibold ml-2"
                    >
                        Sign Up
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default Login;

