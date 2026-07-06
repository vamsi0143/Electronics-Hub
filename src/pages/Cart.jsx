import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

function Cart() {
    const { cart, removeFromCart, clearCart } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    return (
        <>
            <Navbar />

            <section className="max-w-7xl mx-auto px-6 py-16">

                <h1 className="text-4xl font-bold mb-10">
                    Shopping Cart
                </h1>

                {cart.length === 0 ? (
                    <h2 className="text-center text-2xl">
                        Your Cart is Empty
                    </h2>
                ) : (
                    <>
                        <div className="space-y-6">

                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between bg-white shadow rounded-xl p-5"
                                >
                                    <div className="flex items-center gap-5">

                                        <img
                                            src={item.images[0]}
                                            className="w-28 h-28 rounded-lg object-cover"
                                        />

                                        <div>
                                            <h2 className="text-xl font-bold">
                                                {item.name}
                                            </h2>

                                            <p>₹{item.price}</p>

                                            <p>
                                                Quantity : {item.qty}
                                            </p>
                                        </div>

                                    </div>

                                    <button
                                        onClick={() =>
                                            removeFromCart(item.id)
                                        }
                                        className="bg-red-500 text-white px-5 py-2 rounded-lg"
                                    >
                                        Remove
                                    </button>

                                </div>
                            ))}

                        </div>

                        <div className="mt-10 flex justify-between items-center">

                            <h2 className="text-3xl font-bold">
                                Total : ₹{total}
                            </h2>

                            <button
                                onClick={clearCart}
                                className="bg-red-600 text-white px-6 py-3 rounded-lg"
                            >
                                Clear Cart
                            </button>

                        </div>
                    </>
                )}

            </section>

            <Footer />
        </>
    );
}

export default Cart;