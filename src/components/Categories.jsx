const categories = [
    "⌚ Smart Watches",
    "🎧 Earbuds",
    "🎵 Headphones",
    "🔊 Speakers",
];

function Categories() {
    return (
        <section className="bg-gray-100 py-20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-12">
                    Shop by Category
                </h2>

                <div className="grid md:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <div
                            key={category}
                            className="bg-white rounded-xl shadow-md p-10 text-center font-semibold hover:bg-blue-600 hover:text-white transition"
                        >
                            {category}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Categories;