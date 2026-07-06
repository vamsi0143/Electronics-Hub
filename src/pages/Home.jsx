import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import Categories from "../components/Categories";
import WhyChooseUs from "../components/WhyChooseUs";
import ThemeToggle from "../components/ThemeToggle";

// Import your hero image
import HeroImage from "../assets/images/hero-electronics.jpg";

function Home() {
    return (
        <>
            <Navbar />

            {/* Welcome Section */}
            <section className="bg-gradient-to-r from-slate-900 via-gray-900 to-black text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* Left Side */}
                        <div className="text-center lg:text-left">
                            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
                                Welcome to{" "}
                                <span className="text-cyan-400">
                                    Electronics Hub
                                </span>
                            </h1>

                            <p className="text-lg md:text-xl text-gray-300 leading-8 mb-8">
                                Discover the latest collection of premium electronics
                                designed to make your everyday life smarter and more
                                connected. From wireless earbuds and smartwatches to
                                speakers, gaming accessories, and innovative gadgets,
                                Electronics Hub offers everything you need in one place.
                            </p>

                            <Link
                                to="/products"
                                className="inline-block bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-lg text-lg font-semibold transition duration-300 hover:scale-105"
                            >
                                Shop Now
                            </Link>
                        </div>

                        {/* Right Side Image */}
                        <div className="flex justify-center">
                            <img
                                src={HeroImage}
                                alt="Electronics"
                                className="w-full max-w-lg drop-shadow-2xl rounded-full"
                            />
                        </div>

                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">

                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition duration-300">
                            <h3 className="text-2xl font-semibold mb-3">
                                Latest Technology
                            </h3>
                            <p className="text-gray-300">
                                Explore cutting-edge gadgets with advanced features,
                                stylish designs, and reliable performance.
                            </p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition duration-300">
                            <h3 className="text-2xl font-semibold mb-3">
                                Trusted Quality
                            </h3>
                            <p className="text-gray-300">
                                Every product is carefully selected to ensure
                                durability, premium quality, and customer
                                satisfaction.
                            </p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition duration-300">
                            <h3 className="text-2xl font-semibold mb-3">
                                Best Deals
                            </h3>
                            <p className="text-gray-300">
                                Enjoy exciting offers, exclusive discounts, and
                                affordable prices on all your favorite electronics.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Existing Components */}
            <Hero />

            <FeaturedProducts />

            <Categories />

            <WhyChooseUs />

            <Footer />
        </>
    );
}

export default Home;