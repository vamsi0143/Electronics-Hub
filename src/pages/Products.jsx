import { useEffect, useState } from "react";
import Loader from "../components/Loader";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

import products from "../data/products";

function Products() {
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState("All");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1500);
    }, []);

    const filteredProducts = products.filter((product) => {
        const matchSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            selected === "All" ||
            product.category === selected;

        return matchSearch && matchCategory;
    });

    return (
        <>
            <Navbar />

            <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black py-16">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <h1 className="text-5xl font-extrabold text-white">
                            Our Products
                        </h1>

                        <p className="text-gray-300 mt-4 text-lg max-w-2xl mx-auto">
                            Explore our premium collection of smart gadgets,
                            headphones, earbuds, speakers, and smart watches.
                        </p>

                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-6 mb-10">

                        <div className="flex flex-col lg:flex-row justify-between items-center gap-5">

                            <SearchBar
                                search={search}
                                setSearch={setSearch}
                            />

                            <FilterBar
                                selected={selected}
                                setSelected={setSelected}
                            />

                        </div>

                    </div>

                    <div className="flex justify-between items-center mb-8">

                        <h2 className="text-2xl font-bold text-white">
                            Featured Collection
                        </h2>

                        <p className="text-gray-300">
                            {filteredProducts.length} Products Found
                        </p>

                    </div>

                    {filteredProducts.length > 0 ? (

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}

                        </div>

                    ) : (

                        <div className="bg-white dark:bg-slate-900 rounded-2xl p-16 text-center shadow-lg">

                            <h3 className="text-3xl font-bold text-slate-800 dark:text-white">
                                No Products Found
                            </h3>

                            <p className="text-gray-500 dark:text-gray-300 mt-4">
                                Try searching with another keyword or choose a different category.
                            </p>

                        </div>

                    )}

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Products;