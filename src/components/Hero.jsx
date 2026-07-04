import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Hero() {
    return (
        <section className="bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 items-center gap-10">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-5xl font-bold leading-tight">
                        Discover the Future of Smart Electronics
                    </h1>

                    <p className="mt-6 text-gray-300 text-lg">
                        Explore premium smart watches, earbuds, headphones, and speakers
                        with modern design and powerful performance.
                    </p>

                    <Link
                        to="/products"
                        className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Shop Now
                    </Link>
                </motion.div>

                <motion.img
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"
                    alt="Hero"
                    className="rounded-2xl shadow-xl"
                />
            </div>
        </section>
    );
}

export default Hero;