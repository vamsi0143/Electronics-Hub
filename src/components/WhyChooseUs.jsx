import {
    FiAward,
    FiTruck,
    FiShield,
} from "react-icons/fi";

function WhyChooseUs() {
    const features = [
        {
            icon: <FiAward size={42} />,
            title: "Premium Quality",
            description:
                "Every product is carefully selected to deliver exceptional performance, durability, and modern design.",
        },
        {
            icon: <FiTruck size={42} />,
            title: "Fast Delivery",
            description:
                "Get your favorite gadgets delivered quickly with reliable shipping across India.",
        },
        {
            icon: <FiShield size={42} />,
            title: "Secure Payments",
            description:
                "Shop with confidence using our safe and encrypted payment methods.",
        },
    ];

    return (
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 py-20">
            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-4xl font-bold text-center text-white">
                    Why Choose Electronics Hub?
                </h2>

                <p className="text-center text-gray-400 mt-4 mb-14 max-w-3xl mx-auto">
                    We are committed to providing premium electronics with
                    outstanding quality, trusted service, and a seamless shopping
                    experience.
                </p>

                <div className="grid md:grid-cols-3 gap-8">

                    {features.map((item) => (
                        <div
                            key={item.title}
                            className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:-translate-y-3 hover:shadow-cyan-500/30 transition-all duration-300 text-center group"
                        >

                            <div className="flex justify-center text-cyan-600 mb-6 group-hover:scale-110 transition">
                                {item.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
                                {item.title}
                            </h3>

                            <p className="text-gray-600 dark:text-gray-300 leading-7">
                                {item.description}
                            </p>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default WhyChooseUs;