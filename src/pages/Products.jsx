import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

import products from "../data/products";

function Products() {
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState("All");

    const filteredProducts = products.filter((product) => {
        const matchSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            selected === "All" || product.category === selected;

        return matchSearch && matchCategory;
    });

    return (
        <>
            <Navbar />

            <section className="max-w-7xl mx-auto px-6 py-10">
                <h1 className="text-4xl font-bold mb-8">
                    Our Products
                </h1>

                <div className="flex flex-col md:flex-row gap-5 justify-between mb-10">
                    <SearchBar search={search} setSearch={setSearch} />

                    <FilterBar
                        selected={selected}
                        setSelected={setSelected}
                    />
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center mt-20 text-gray-500">
                        No products found.
                    </div>
                )}
            </section>

            <Footer />
        </>
    );
}

export default Products;