import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
    return (
        <>
            <Navbar />

            <section className="max-w-6xl mx-auto px-6 py-16">
                <h1 className="text-4xl font-bold mb-6">
                    About Electronics Hub
                </h1>

                <p className="text-gray-600 leading-8">
                    Electronics Hub is your trusted destination for premium smart gadgets.
                    We provide high-quality smart watches, earbuds, headphones, and
                    speakers with modern designs and reliable performance.
                </p>

                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    <div className="shadow rounded-xl p-6">
                        <h3 className="font-bold text-xl mb-2">Our Mission</h3>
                        <p>Deliver innovative technology at affordable prices.</p>
                    </div>

                    <div className="shadow rounded-xl p-6">
                        <h3 className="font-bold text-xl mb-2">Our Vision</h3>
                        <p>Become a trusted destination for smart electronics.</p>
                    </div>

                    <div className="shadow rounded-xl p-6">
                        <h3 className="font-bold text-xl mb-2">Why Us?</h3>
                        <p>Premium products, secure shopping, and great support.</p>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}

export default About;