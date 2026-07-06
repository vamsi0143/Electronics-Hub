import { Link } from "react-router-dom";
import {
    FiFacebook,
    FiInstagram,
    FiTwitter,
    FiYoutube,
} from "react-icons/fi";

import logo from "../assets/images/logo.webp";

function Footer() {
    return (
        <footer className="bg-slate-900 text-white ">

            <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Logo & About */}
                <div>
                    <Link to="/" className="flex items-center gap-3">

                        <img
                            src={logo}
                            alt="Electronics Hub"
                            className="w-16 h-16 object-contain hover:scale-150 transition duration-300"
                        />

                        <div>
                            <h2 className="text-2xl font-bold text-cyan-400">
                                Electronics Hub
                            </h2>

                            <p className="text-sm text-gray-400">
                                Smart Gadgets. Smarter Living.
                            </p>
                        </div>

                    </Link>

                    <p className="mt-5 text-gray-400 leading-7">
                        Discover premium electronics, smart gadgets,
                        and innovative accessories designed to make
                        your everyday life smarter and more connected.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">
                        Quick Links
                    </h3>

                    <div className="space-y-3 text-gray-400">
                        <Link
                            to="/"
                            className="block hover:text-cyan-400 transition"
                        >
                            Home
                        </Link>

                        <Link
                            to="/products"
                            className="block hover:text-cyan-400 transition"
                        >
                            Products
                        </Link>

                        <Link
                            to="/about"
                            className="block hover:text-cyan-400 transition"
                        >
                            About
                        </Link>

                        <Link
                            to="/contact"
                            className="block hover:text-cyan-400 transition"
                        >
                            Contact
                        </Link>
                    </div>
                </div>

                {/* Support */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">
                        Support
                    </h3>

                    <div className="space-y-3 text-gray-400">
                        <p className="hover:text-cyan-400 cursor-pointer transition">
                            FAQ
                        </p>

                        <p className="hover:text-cyan-400 cursor-pointer transition">
                            Privacy Policy
                        </p>

                        <p className="hover:text-cyan-400 cursor-pointer transition">
                            Terms & Conditions
                        </p>
                    </div>
                </div>

                {/* Follow Us */}
                <div className="md:pl-8">
                    <h3 className="font-semibold text-lg mb-4">
                        Follow Us
                    </h3>

                    <div className="flex gap-5 text-2xl">
                        <FiFacebook className="cursor-pointer hover:text-blue-500 transition" />
                        <FiInstagram className="cursor-pointer hover:text-pink-500 transition" />
                        <FiTwitter className="cursor-pointer hover:text-sky-400 transition" />
                        <FiYoutube className="cursor-pointer hover:text-red-500 transition" />
                    </div>
                </div>

            </div>

            <div className="border-t border-slate-700 py-5 text-center text-gray-400">
                © {new Date().getFullYear()} Electronics Hub. All Rights Reserved.
            </div>

        </footer>
    );
}

export default Footer;