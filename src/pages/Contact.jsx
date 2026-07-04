import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success("Message Sent Successfully");
    };

    return (
        <>
            <Navbar />

            <section className="max-w-5xl mx-auto px-6 py-16">
                <h1 className="text-4xl font-bold mb-8">Contact Us</h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 bg-white p-8 shadow rounded-xl"
                >
                    <input
                        className="w-full border p-3 rounded-lg"
                        placeholder="Name"
                    />

                    <input
                        className="w-full border p-3 rounded-lg"
                        placeholder="Email"
                    />

                    <textarea
                        rows="5"
                        className="w-full border p-3 rounded-lg"
                        placeholder="Message"
                    />

                    <button className="bg-blue-600 text-white px-8 py-3 rounded-lg">
                        Send Message
                    </button>
                </form>
            </section>

            <Footer />
        </>
    );
}

export default Contact;