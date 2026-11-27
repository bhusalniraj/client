
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api/user";

const Signup = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        gender: "male",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // OTP States
    const [otpStep, setOtpStep] = useState(false);
    const [otp, setOtp] = useState("");

    // Input Change
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // SIGNUP API
    const handleSignup = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !form.firstName.trim() ||
            !form.lastName.trim() ||
            !form.email.trim() ||
            !form.password
        ) {
            setError("Please fill all required fields.");
            return;
        }

        if (form.password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(`${API}/create_user`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    firstName: form.firstName.trim(),
                    lastName: form.lastName.trim(),
                    gender: form.gender,
                    email: form.email.trim(),
                    password: form.password
                })
            });

            const data = await response.json();

            if (!response.ok || !data.status) {
                setError(data.message || "Signup failed.");
                return;
            }

            setSuccess(
                data.message || "Registration successful. Verify your OTP."
            );

            setOtpStep(true);

        } catch (err) {
            console.error(err);
            setError("Server connection failed.");
        } finally {
            setLoading(false);
        }
    };

    // VERIFY OTP API
    const handleVerifyOTP = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!/^\d{6}$/.test(otp)) {
            setError("Please enter a valid 6 digit OTP.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(`${API}/verify_otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: form.email.trim(),
                    devotp: Number(otp)
                })
            });

            const data = await response.json();

            if (!response.ok || !data.status) {
                setError(data.message || "Invalid OTP.");
                return;
            }

            setSuccess("Email verified successfully!");

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (err) {
            console.error(err);
            setError("OTP verification failed.");
        } finally {
            setLoading(false);
        }
    };

    // RESEND OTP API
    const handleResendOTP = async () => {
        setError("");
        setSuccess("");

        try {
            setLoading(true);

            const response = await fetch(`${API}/resend_otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: form.email.trim()
                })
            });

            const data = await response.json();

            if (!response.ok || !data.status) {
                setError(data.message || "Unable to resend OTP.");
                return;
            }

            setSuccess(data.message || "New OTP sent successfully.");

        } catch (err) {
            console.error(err);
            setError("Server connection failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8">

                {/* Heading */}
                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-white">
                        {otpStep ? "Verify Your Email" : "Create Account"}
                    </h1>

                    <p className="text-gray-400 mt-2">
                        {otpStep
                            ? `Enter the OTP sent to ${form.email}`
                            : "Join TECHSTORE and explore latest products."}
                    </p>

                </div>

                {/* Messages */}
                {error && (
                    <div className="bg-red-950 border border-red-800 text-red-300 p-3 rounded-xl mb-5">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-950 border border-green-800 text-green-300 p-3 rounded-xl mb-5">
                        {success}
                    </div>
                )}

                {/* OTP FORM */}
                {otpStep ? (

                    <form onSubmit={handleVerifyOTP} className="space-y-6">

                        <div>

                            <label className="block text-white font-semibold mb-2">
                                Enter 6 Digit OTP
                            </label>

                            <input
                                type="text"
                                inputMode="numeric"
                                maxLength="6"
                                placeholder="Enter OTP"
                                value={otp}
                                onChange={(e) =>
                                    setOtp(e.target.value.replace(/\D/g, ""))
                                }
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-4 text-white text-center text-2xl tracking-[10px] outline-none focus:border-blue-500"
                            />

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition disabled:opacity-50"
                        >
                            {loading ? "Verifying..." : "Verify OTP"}
                        </button>

                        <button
                            type="button"
                            onClick={handleResendOTP}
                            disabled={loading}
                            className="w-full text-blue-400 hover:text-blue-300 font-semibold"
                        >
                            Resend OTP
                        </button>

                    </form>

                ) : (

                    /* SIGNUP FORM */
                    <form onSubmit={handleSignup} className="space-y-5">

                        {/* First and Last Name */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>
                                <label className="block text-white mb-2 font-semibold">
                                    First Name
                                </label>

                                <input
                                    type="text"
                                    name="firstName"
                                    placeholder="First Name"
                                    value={form.firstName}
                                    onChange={handleChange}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-white mb-2 font-semibold">
                                    Last Name
                                </label>

                                <input
                                    type="text"
                                    name="lastName"
                                    placeholder="Last Name"
                                    value={form.lastName}
                                    onChange={handleChange}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
                                />
                            </div>

                        </div>

                        {/* Gender */}
                        <div>

                            <label className="block text-white mb-2 font-semibold">
                                Gender
                            </label>

                            <select
                                name="gender"
                                value={form.gender}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
                            >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>

                        </div>

                        {/* Email */}
                        <div>

                            <label className="block text-white mb-2 font-semibold">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={handleChange}
                                autoComplete="email"
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
                            />

                        </div>

                        {/* Password */}
                        <div>

                            <label className="block text-white mb-2 font-semibold">
                                Password
                            </label>

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Create password"
                                value={form.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
                            />

                        </div>

                        {/* Confirm Password */}
                        <div>

                            <label className="block text-white mb-2 font-semibold">
                                Confirm Password
                            </label>

                            <input
                                type={showPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm password"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                autoComplete="new-password"
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
                            />

                        </div>

                        {/* Show Password */}
                        <label className="flex items-center gap-2 text-gray-300 cursor-pointer">

                            <input
                                type="checkbox"
                                checked={showPassword}
                                onChange={(e) => setShowPassword(e.target.checked)}
                                className="accent-blue-500 w-4 h-4"
                            />

                            Show Password

                        </label>

                        {/* Signup Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition duration-300"
                        >
                            {loading ? "Creating Account..." : "Create Account →"}
                        </button>

                    </form>

                )}

                {/* Login Link */}
                <div className="text-center mt-7 text-gray-400">

                    Already have an account?

                    <Link
                        to="/login"
                        className="text-blue-400 hover:text-blue-300 font-semibold ml-2"
                    >
                        Login
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default Signup;

