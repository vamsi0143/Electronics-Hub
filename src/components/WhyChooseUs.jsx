function WhyChooseUs() {
    const features = [
        {
            title: "Premium Quality",
            description: "Top-notch products with modern design.",
        },
        {
            title: "Fast Delivery",
            description: "Quick shipping across the country.",
        },
        {
            title: "Secure Payments",
            description: "100% safe and encrypted transactions.",
        },
    ];

    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-4xl font-bold text-center mb-12">
                Why Choose Electronics Hub?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
                {features.map((item) => (
                    <div
                        key={item.title}
                        className="bg-white shadow-md rounded-xl p-8 text-center hover:shadow-xl transition"
                    >
                        <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WhyChooseUs;