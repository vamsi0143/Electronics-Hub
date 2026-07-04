import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import Categories from "../components/Categories";
import WhyChooseUs from "../components/WhyChooseUs";
import ThemeToggle from "../components/ThemeToggle";

function Home() {
    return (
        <>

            <p className="ramesh">ramesh is asoftware employee</p>
            <Navbar />
            <main className="min-h-screen flex items-center justify-center">
                <h1 className="text-4xl font-bold">
                    Welcome to Electronics Hub
                </h1>
            </main>
            <Hero />

            <FeaturedProducts />

            <Categories />

            <WhyChooseUs />

            <Footer />
        </>
    );
}

export default Home;