import { Link, NavLink } from "react-router-dom";
import { FiHeart, FiMenu, FiShoppingCart, FiX } from "react-icons/fi";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar() {

    const [isOpen, setIsOpen] = useState(false);
    const { cart } = useCart();
    const { wishlist } = useWishlist();



    const navLinkStyle = ({ isActive }) =>
        `transition hover:text-blue-600 ${isActive ? "text-blue-600 font-semibold" : ""
        }`;

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <nav className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold text-blue-600">
                    Electronics Hub
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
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
                <div className="hidden md:flex items-center gap-5">
                    <ThemeToggle />

                    <div className="relative cursor-pointer">
                        <FiHeart className="text-2xl hover:text-red-500" />

                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                            {wishlist.length}
                        </span>
                    </div>

                    <div className="relative cursor-pointer">
                        <FiShoppingCart className="text-2xl hover:text-blue-600" />

                        <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                            {cart.length}
                        </span>
                    </div>

                    <Link
                        to="/login"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        Login
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-3xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t px-5 py-4 space-y-4 shadow">
                    <NavLink
                        to="/"
                        className="block"
                        onClick={() => setIsOpen(false)}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/products"
                        className="block"
                        onClick={() => setIsOpen(false)}
                    >
                        Products
                    </NavLink>

                    <NavLink
                        to="/about"
                        className="block"
                        onClick={() => setIsOpen(false)}
                    >
                        About
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className="block"
                        onClick={() => setIsOpen(false)}
                    >
                        Contact
                    </NavLink>

                    <NavLink
                        to="/login"
                        className="block"
                        onClick={() => setIsOpen(false)}
                    >
                        Login
                    </NavLink>
                    {/* <Loader /> */}
                    <ThemeToggle />
                </div>
            )}
        </header>
    );
}

export default Navbar;