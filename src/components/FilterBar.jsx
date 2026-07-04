const categories = [
    "All",
    "Smart Watch",
    "Earbuds",
    "Headphones",
    "Speaker",
];

function FilterBar({ selected, setSelected }) {
    return (
        <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => setSelected(category)}
                    className={`px-4 py-2 rounded-lg transition ${selected === category
                            ? "bg-blue-600 text-white"
                            : "bg-gray-200 hover:bg-blue-100"
                        }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}

export default FilterBar;