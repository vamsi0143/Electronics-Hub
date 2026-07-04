import { useParams } from "react-router-dom";
import { useState } from "react";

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

            <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">

                <ProductSlider images={product.images} />

                <div>

                    <p className="text-blue-600 font-semibold">
                        {product.brand}
                    </p>

                    <h1 className="text-4xl font-bold mt-2">
                        {product.name}
                    </h1>

                    <p className="text-yellow-500 text-lg mt-3">
                        ⭐ {product.rating}
                    </p>

                    <h2 className="text-3xl font-bold text-blue-600 mt-5">
                        ₹{product.price}
                    </h2>

                    <p className="text-gray-600 mt-6">
                        {product.description}
                    </p>

                    <h3 className="text-xl font-bold mt-8">
                        Specifications
                    </h3>

                    <ul className="list-disc ml-5 mt-3 space-y-2">
                        {product.specifications.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-5 mt-8">

                        <button
                            onClick={() =>
                                quantity > 1 &&
                                setQuantity(quantity - 1)
                            }
                            className="bg-gray-200 w-10 h-10 rounded"
                        >
                            -
                        </button>

                        <span className="text-xl font-bold">
                            {quantity}
                        </span>

                        <button
                            onClick={() =>
                                setQuantity(quantity + 1)
                            }
                            className="bg-gray-200 w-10 h-10 rounded"
                        >
                            +
                        </button>

                    </div>

                    <div className="flex gap-5 mt-10">

                        <button
                            onClick={() => {
                                addToCart(product);
                                toast.success("Added to Cart");
                            }}
                            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
                        >
                            Add To Cart
                        </button>

                        <button
                            onClick={() => {
                                addWishlist(product);
                                toast.success("Added to Wishlist");
                            }}
                            className="border border-blue-600 px-8 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
                        >
                            Wishlist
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