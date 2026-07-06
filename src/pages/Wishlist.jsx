import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {

    const {
        wishlist,
        removeWishlist,
        clearWishlist,
    } = useWishlist();

    return (
        <>
            <Navbar />

            <section className="max-w-7xl mx-auto px-6 py-16">

                <h1 className="text-4xl font-bold mb-10">
                    Wishlist
                </h1>

                {wishlist.length === 0 ? (
                    <h2 className="text-center text-2xl">
                        Wishlist is Empty
                    </h2>
                ) : (
                    <>
                        <div className="space-y-6">

                            {wishlist.map((item) => (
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

                                            <p>
                                                ₹{item.price}
                                            </p>

                                        </div>

                                    </div>

                                    <button
                                        onClick={() =>
                                            removeWishlist(item.id)
                                        }
                                        className="bg-red-500 text-white px-5 py-2 rounded-lg"
                                    >
                                        Remove
                                    </button>

                                </div>
                            ))}

                        </div>

                        <button
                            onClick={clearWishlist}
                            className="mt-10 bg-red-600 text-white px-6 py-3 rounded-lg"
                        >
                            Clear Wishlist
                        </button>
                    </>
                )}

            </section>

            <Footer />
        </>
    );
}

export default Wishlist;