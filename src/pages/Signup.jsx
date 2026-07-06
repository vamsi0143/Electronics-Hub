import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
    FiUser,
    FiMail,
    FiLock,
} from "react-icons/fi";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !form.name ||
            !form.email ||
            !form.password ||
            !form.confirmPassword
        ) {
            toast.error("All fields are required");
            return;
        }

        if (!/\S+@\S+\.\S+/.test(form.email)) {
            toast.error("Enter a valid email");
            return;
        }

        if (form.password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        if (form.password !== form.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        toast.success("Account Created Successfully");
    };

    return (
        <>
            <Navbar />

            <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black flex items-center justify-center px-6 py-16">

                <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-10">

                    <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white">
                        Create Account
                    </h2>

                    <p className="text-center text-gray-500 dark:text-gray-300 mt-3 mb-8">
                        Join Electronics Hub and explore premium gadgets.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="relative">
                            <FiUser className="absolute left-4 top-4 text-gray-500" />

                            <input
                                type="text"
                                placeholder="Full Name"
                                value={form.name}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        name: e.target.value,
                                    })
                                }
                                className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                        </div>

                        <div className="relative">
                            <FiMail className="absolute left-4 top-4 text-gray-500" />

                            <input
                                type="email"
                                placeholder="Email Address"
                                value={form.email}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        email: e.target.value,
                                    })
                                }
                                className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                        </div>

                        <div className="relative">
                            <FiLock className="absolute left-4 top-4 text-gray-500" />

                            <input
                                type="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        password: e.target.value,
                                    })
                                }
                                className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                        </div>

                        <div className="relative">
                            <FiLock className="absolute left-4 top-4 text-gray-500" />

                            <input
                                type="password"
                                placeholder="Confirm Password"
                                value={form.confirmPassword}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        confirmPassword: e.target.value,
                                    })
                                }
                                className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold text-lg hover:scale-105 transition duration-300"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="text-center mt-8 text-gray-600 dark:text-gray-300">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-cyan-600 font-semibold hover:underline"
                        >
                            Login
                        </Link>
                    </p>

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Signup;