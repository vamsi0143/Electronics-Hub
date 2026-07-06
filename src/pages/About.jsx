import {
    FiTarget,
    FiEye,
    FiAward,
    FiUsers,
} from "react-icons/fi";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
    return (
        <>
            <Navbar />

            <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black py-16">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Hero Section */}
                    <div className="text-center mb-16">

                        <h1 className="text-5xl font-extrabold text-white">
                            About Electronics Hub
                        </h1>

                        <p className="text-gray-300 mt-6 max-w-3xl mx-auto text-lg leading-8">
                            Electronics Hub is your trusted destination for
                            premium smart gadgets. We bring together innovation,
                            quality, and affordability to deliver the latest
                            technology for your everyday lifestyle.
                        </p>

                    </div>

                    {/* Mission / Vision / Why Us */}
                    <div className="grid md:grid-cols-3 gap-8">

                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 hover:-translate-y-2 transition-all duration-300">

                            <FiTarget
                                size={45}
                                className="text-cyan-500 mb-5"
                            />

                            <h3 className="text-2xl font-bold mb-4 dark:text-white">
                                Our Mission
                            </h3>

                            <p className="text-gray-600 dark:text-gray-300 leading-7">
                                To deliver innovative electronics with premium
                                quality, cutting-edge technology, and affordable
                                pricing for every customer.
                            </p>

                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 hover:-translate-y-2 transition-all duration-300">

                            <FiEye
                                size={45}
                                className="text-cyan-500 mb-5"
                            />

                            <h3 className="text-2xl font-bold mb-4 dark:text-white">
                                Our Vision
                            </h3>

                            <p className="text-gray-600 dark:text-gray-300 leading-7">
                                To become one of the most trusted online
                                destinations for smart electronics and modern
                                lifestyle gadgets.
                            </p>

                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 hover:-translate-y-2 transition-all duration-300">

                            <FiAward
                                size={45}
                                className="text-cyan-500 mb-5"
                            />

                            <h3 className="text-2xl font-bold mb-4 dark:text-white">
                                Why Choose Us
                            </h3>

                            <p className="text-gray-600 dark:text-gray-300 leading-7">
                                Premium products, secure shopping, fast
                                delivery, reliable customer support, and the
                                latest technology—all in one place.
                            </p>

                        </div>

                    </div>

                    {/* Statistics */}
                    <div className="mt-20 bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-10">

                        <h2 className="text-3xl font-bold text-center dark:text-white mb-10">
                            Our Achievements
                        </h2>

                        <div className="grid md:grid-cols-4 gap-8 text-center">

                            <div>
                                <h3 className="text-4xl font-bold text-cyan-600">
                                    10K+
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 mt-2">
                                    Happy Customers
                                </p>
                            </div>

                            <div>
                                <h3 className="text-4xl font-bold text-cyan-600">
                                    500+
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 mt-2">
                                    Premium Products
                                </p>
                            </div>

                            <div>
                                <h3 className="text-4xl font-bold text-cyan-600">
                                    4.8★
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 mt-2">
                                    Customer Rating
                                </p>
                            </div>

                            <div>
                                <FiUsers
                                    size={45}
                                    className="mx-auto text-cyan-600"
                                />

                                <p className="text-gray-600 dark:text-gray-300 mt-3">
                                    Trusted Across India
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            <Footer />
        </>
    );
}

export default About;