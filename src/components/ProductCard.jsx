import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart } from "react-icons/fi";

import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { addWishlist } = useWishlist();
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
            <img
                src={product.images[0]}
                alt={product.name}
                className="h-60 w-full object-cover"
            />

            <div className="p-5">
                <p className="text-sm text-blue-600">{product.category}</p>

                <h2 className="font-bold text-lg mt-2">
                    {product.name}
                </h2>

                <p className="text-yellow-500">
                    ⭐ {product.rating}
                </p>

                <h3 className="text-2xl font-bold mt-3">
                    ₹{product.price}
                </h3>

                <div className="flex justify-between mt-5">
                    <button
                        onClick={() => {
                            addWishlist(product);
                            toast.success("Added to Wishlist");

                        }}
                    >
                        <FiHeart size={22} />
                    </button>

                    <button
                        onClick={() => {

                            addToCart(product);
                            toast.success("Added to Cart");
                        }}
                    >
                        <FiShoppingCart size={22} />
                    </button>
                </div>

                <Link
                    to={`/products/${product.id}`}
                    className="block text-center bg-blue-600 text-white py-2 rounded-lg mt-5 hover:bg-blue-700 transition"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}

export default ProductCard;