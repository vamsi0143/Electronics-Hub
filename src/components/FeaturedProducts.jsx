import products from "../data/products";
import ProductCard from "./ProductCard";

function FeaturedProducts() {
    return (
        <section className="bg-gradient-to-r from-slate-900 via-gray-900 to-black py-20">
            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-4xl font-bold text-center text-white">
                    Featured Products
                </h2>

                <p className="text-center text-gray-400 mt-4 mb-14 max-w-2xl mx-auto">
                    Discover our latest collection of premium electronics designed
                    for performance, style, and everyday convenience.
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {products.slice(0, 4).map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            </div>
        </section>
    );
}

export default FeaturedProducts;