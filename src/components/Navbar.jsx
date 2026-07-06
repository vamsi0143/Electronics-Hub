import { Link, NavLink } from "react-router-dom";
import {
    FiHeart,
    FiMenu,
    FiShoppingCart,
    FiX,
} from "react-icons/fi";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import logo from "../assets/images/logo.webp";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const { cart } = useCart();
    const { wishlist } = useWishlist();

    const navLinkStyle = ({ isActive }) =>
        `font-medium transition-all duration-300 ${isActive
            ? "text-cyan-500"
            : "text-gray-700 dark:text-gray-200 hover:text-cyan-500"
        }`;

    return (
        <header className="sticky top-0 z-50 bg-white dark:bg-slate-900/95 border-b border-gray-200 dark:border-slate-700 shadow-lg transition-all duration-300">
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

                {/* Logo */}
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3">

                    <img
                        src={logo}
                        alt="Electronics Hub"
                        className="w-20 h-20 object-contain hover:scale-150 transition duration-300"
                    />

                    <div>
                        <h1 className="text-3xl font-extrabold text-cyan-400 dark:text-white leading-none">
                            Electronics Hub
                        </h1>

                        <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
                            Smart Gadgets. Smarter Living.
                        </p>
                    </div>

                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10 text-lg">

                    <NavLink to="/" className={navLinkStyle}>
                        Home
                    </NavLink>

                    <NavLink to="/products" className={navLinkStyle}>
                        Products
                    </NavLink>

                    <NavLink to="/about" className={navLinkStyle}>
                        About
                    </NavLink>

                    <NavLink to="/contact" className={navLinkStyle}>
                        Contact
                    </NavLink>

                </div>

                {/* Right Side */}
                <div className="hidden md:flex items-center gap-6">

                    <ThemeToggle />

                    {/* Wishlist */}
                    {/* Wishlist */}
                    <Link
                        to="/wishlist"
                        className="relative cursor-pointer hover:scale-110 transition"
                    >
                        <FiHeart className="text-2xl text-gray-700 dark:text-gray-200 hover:text-red-500 transition" />

                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                            {wishlist.length}
                        </span>
                    </Link>

                    {/* Cart */}
                    <Link
                        to="/cart"
                        className="relative cursor-pointer hover:scale-110 transition"
                    >
                        <FiShoppingCart className="text-2xl text-gray-700 dark:text-gray-200 hover:text-cyan-500 transition" />

                        <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                            {cart.length}
                        </span>
                    </Link>
                    <Link
                        to="/login"
                        className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-xl font-semibold shadow hover:scale-105 transition"
                    >
                        Login
                    </Link>

                </div>

                {/* Mobile Button */}
                <button
                    className="md:hidden text-3xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>

            </nav>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t shadow-lg px-6 py-5 space-y-4">

                    <NavLink
                        to="/"
                        className="block font-medium"
                        onClick={() => setIsOpen(false)}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/products"
                        className="block font-medium"
                        onClick={() => setIsOpen(false)}
                    >
                        Products
                    </NavLink>

                    <NavLink
                        to="/about"
                        className="block font-medium"
                        onClick={() => setIsOpen(false)}
                    >
                        About
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className="block font-medium"
                        onClick={() => setIsOpen(false)}
                    >
                        Contact
                    </NavLink>

                    <NavLink
                        to="/login"
                        className="block font-medium"
                        onClick={() => setIsOpen(false)}
                    >
                        Login
                    </NavLink>

                    <ThemeToggle />

                </div>
            )}
        </header>
    );
}

export default Navbar;