import { toast } from "react-hot-toast";
import {
    FiMapPin,
    FiPhone,
    FiMail,
    FiClock,
} from "react-icons/fi";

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

            <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black py-16">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}

                    <div className="text-center mb-14">

                        <h1 className="text-5xl font-bold text-white">
                            Contact Us
                        </h1>

                        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
                            We'd love to hear from you. Reach out for product
                            inquiries, support, or any feedback.
                        </p>

                    </div>

                    <div className="grid lg:grid-cols-2 gap-10">

                        {/* Contact Information */}

                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 shadow-xl">

                            <h2 className="text-3xl font-bold mb-8 dark:text-white">
                                Get In Touch
                            </h2>

                            <div className="space-y-8">

                                <div className="flex items-start gap-5">

                                    <FiMapPin
                                        size={30}
                                        className="text-cyan-600 mt-1"
                                    />

                                    <div>
                                        <h3 className="font-bold text-xl dark:text-white">
                                            Address
                                        </h3>

                                        <p className="text-gray-600 dark:text-gray-300">
                                            Hyderabad, Telangana, India
                                        </p>
                                    </div>

                                </div>

                                <div className="flex items-start gap-5">

                                    <FiPhone
                                        size={30}
                                        className="text-cyan-600 mt-1"
                                    />

                                    <div>
                                        <h3 className="font-bold text-xl dark:text-white">
                                            Phone
                                        </h3>

                                        <p className="text-gray-600 dark:text-gray-300">
                                            +91 98665 34523
                                        </p>
                                    </div>

                                </div>

                                <div className="flex items-start gap-5">

                                    <FiMail
                                        size={30}
                                        className="text-cyan-600 mt-1"
                                    />

                                    <div>
                                        <h3 className="font-bold text-xl dark:text-white">
                                            Email
                                        </h3>

                                        <p className="text-gray-600 dark:text-gray-300">
                                            support@electronicshub.com
                                        </p>
                                    </div>

                                </div>

                                <div className="flex items-start gap-5">

                                    <FiClock
                                        size={30}
                                        className="text-cyan-600 mt-1"
                                    />

                                    <div>
                                        <h3 className="font-bold text-xl dark:text-white">
                                            Working Hours
                                        </h3>

                                        <p className="text-gray-600 dark:text-gray-300">
                                            Monday - Saturday
                                        </p>

                                        <p className="text-gray-600 dark:text-gray-300">
                                            9:00 AM - 7:00 PM
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Contact Form */}

                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 shadow-xl">

                            <h2 className="text-3xl font-bold mb-8 dark:text-white">
                                Send a Message
                            </h2>

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6"
                            >

                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    required
                                />

                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Subject"
                                    className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                />

                                <textarea
                                    rows="6"
                                    placeholder="Write your message..."
                                    className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    required
                                ></textarea>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 rounded-xl text-lg font-semibold hover:scale-105 transition duration-300"
                                >
                                    Send Message
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Contact;