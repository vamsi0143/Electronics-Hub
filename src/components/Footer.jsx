import { Link } from "react-router-dom";
import {
    FiFacebook,
    FiInstagram,
    FiTwitter,
    FiYoutube,
} from "react-icons/fi";

function Footer() {
    return (
        <footer className="bg-slate-900 text-white mt-16">
            <div className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-4 gap-10">

                <div>
                    <h2 className="text-2xl font-bold text-blue-400">
                        Electronics Hub
                    </h2>

                    <p className="mt-4 text-gray-400">
                        Smart Gadgets. Smarter Living.
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">
                        Quick Links
                    </h3>

                    <div className="space-y-2">
                        <Link to="/">Home</Link><br />
                        <Link to="/products">Products</Link><br />
                        <Link to="/about">About</Link><br />
                        <Link to="/contact">Contact</Link>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">
                        Support
                    </h3>

                    <div className="space-y-2 text-gray-400">
                        <p>FAQ</p>
                        <p>Privacy Policy</p>
                        <p>Terms & Conditions</p>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">
                        Follow Us
                    </h3>

                    <div className="flex gap-4 text-2xl">
                        <FiFacebook className="cursor-pointer hover:text-blue-400" />
                        <FiInstagram className="cursor-pointer hover:text-pink-500" />
                        <FiTwitter className="cursor-pointer hover:text-sky-400" />
                        <FiYoutube className="cursor-pointer hover:text-red-500" />
                    </div>
                </div>

            </div>

            <div className="border-t border-slate-700 py-5 text-center text-gray-400">
                © {new Date().getFullYear()} Electronics Hub. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;