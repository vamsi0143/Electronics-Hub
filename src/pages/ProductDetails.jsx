import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";


import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductSlider from "../components/ProductSlider";
import ProductCard from "../components/ProductCard";

import products from "../data/products";

function ProductDetails() {
    const { id } = useParams();

    const { addToCart } = useCart();
    const { addWishlist } = useWishlist();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    const [quantity, setQuantity] = useState(1);
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [id]);

    if (!product) {
        return (
            <>
                <Navbar />

                <div className="text-center py-20 text-3xl">
                    Product Not Found
                </div>

                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-16 items-start">

                <ProductSlider images={product.images} />

                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-8">

                    <p className="text-cyan-600 font-semibold uppercase tracking-wider">
                        {product.brand}
                    </p>

                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mt-3">
                        {product.name}
                    </h1>

                    <div className="flex items-center gap-3 mt-4">
                        <span className="text-yellow-500 text-2xl">★★★★★</span>

                        <span className="text-lg font-semibold text-slate-700 dark:text-gray-300">
                            {product.rating}
                        </span>
                    </div>

                    <h2 className="text-4xl font-bold text-cyan-600 mt-6">
                        ₹{product.price}
                    </h2>

                    <p className="text-gray-600 dark:text-gray-300 leading-8 mt-6">
                        {product.description}
                    </p>

                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-5">
                        Key Features
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {product.specifications.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-3"
                            >
                                <span className="text-green-500 text-xl">✓</span>

                                <span className="text-slate-700 dark:text-gray-200">
                                    {item}
                                </span>
                            </div>
                        ))}

                    </div>

                    <div className="flex items-center gap-5 mt-10">

                        <span className="font-semibold text-slate-700 dark:text-gray-200">
                            Quantity
                        </span>

                        <button
                            onClick={() =>
                                quantity > 1 &&
                                setQuantity(quantity - 1)
                            }
                            className="w-11 h-11 rounded-xl bg-gray-200 hover:bg-gray-300 font-bold text-xl"
                        >
                            −
                        </button>

                        <span className="text-xl font-bold text-slate-900 dark:text-white">
                            {quantity}
                        </span>

                        <button
                            onClick={() =>
                                setQuantity(quantity + 1)
                            }
                            className="w-11 h-11 rounded-xl bg-gray-200 hover:bg-gray-300 font-bold text-xl"
                        >
                            +
                        </button>

                    </div>

                    <div className="flex flex-col sm:flex-row gap-5 mt-10">

                        <button
                            onClick={() => {
                                addToCart(product);
                                toast.success("Added to Cart");
                            }}
                            className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:scale-105 transition"
                        >
                            Add To Cart
                        </button>

                        <button
                            onClick={() => {
                                addWishlist(product);
                                toast.success("Added to Wishlist");
                            }}
                            className="flex-1 border-2 border-cyan-600 text-cyan-600 dark:text-cyan-400 py-4 rounded-xl font-semibold text-lg hover:bg-cyan-600 hover:text-white transition"
                        >
                            Add To Wishlist
                        </button>

                    </div>

                </div>

            </section>
            <section className="max-w-7xl mx-auto px-6 pb-20">

                <h2 className="text-3xl font-bold mb-10">
                    Related Products
                </h2>

                <div className="grid md:grid-cols-4 gap-8">

                    {products
                        .filter(
                            (item) =>
                                item.category === product.category &&
                                item.id !== product.id
                        )
                        .slice(0, 4)
                        .map((item) => (
                            <ProductCard
                                key={item.id}
                                product={item}
                            />
                        ))}

                </div>

            </section>
            <Footer />
        </>
    );
}

export default ProductDetails;