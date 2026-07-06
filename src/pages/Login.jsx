import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FiMail, FiLock } from "react-icons/fi";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.email || !form.password) {
            toast.error("All fields are required");
            return;
        }

        if (!/\S+@\S+\.\S+/.test(form.email)) {
            toast.error("Enter a valid email");
            return;
        }

        toast.success("Login Successful");
    };

    return (
        <>
            <Navbar />

            <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black flex items-center justify-center px-6 py-16">

                <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-10">

                    <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white">
                        Welcome Back
                    </h2>

                    <p className="text-center text-gray-500 dark:text-gray-300 mt-3 mb-8">
                        Sign in to your Electronics Hub account
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="relative">
                            <FiMail className="absolute left-4 top-4 text-gray-500" />

                            <input
                                type="email"
                                placeholder="Enter your email"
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
                                placeholder="Enter your password"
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

                        <button
                            type="submit"
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold text-lg hover:scale-105 transition"
                        >
                            Login
                        </button>

                    </form>

                    <p className="text-center mt-8 text-gray-600 dark:text-gray-300">
                        Don't have an account?{" "}
                        <Link
                            to="/signup"
                            className="text-cyan-600 font-semibold hover:underline"
                        >
                            Sign Up
                        </Link>
                    </p>

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Login;