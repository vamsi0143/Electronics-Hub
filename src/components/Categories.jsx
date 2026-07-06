import { useNavigate } from "react-router-dom";

const categories = [
    {
        name: "Smart Watches",
        icon: "⌚",
    },
    {
        name: "Earbuds",
        icon: "🎧",
    },
    {
        name: "Headphones",
        icon: "🎵",
    },
    {
        name: "Speakers",
        icon: "🔊",
    },
];

function Categories() {
    const navigate = useNavigate();

    return (
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 py-20">
            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-4xl font-bold text-center text-white mb-4">
                    Shop by Category
                </h2>

                <p className="text-center text-gray-400 mb-14">
                    Explore our latest collection of premium electronic gadgets.
                </p>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

                    {categories.map((category) => (
                        <div
                            key={category.name}
                            onClick={() => navigate("/products")}
                            className="cursor-pointer bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-3 transition-all duration-300 text-center group"
                        >

                            <div className="text-6xl mb-5 group-hover:scale-125 transition">
                                {category.icon}
                            </div>

                            <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                                {category.name}
                            </h3>

                            <p className="text-gray-500 dark:text-gray-300 mt-3 text-sm">
                                Premium quality products
                            </p>

                            <button className="mt-6 px-5 py-2 rounded-full bg-cyan-600 text-white font-medium hover:bg-cyan-700 transition">
                                Explore
                            </button>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Categories;