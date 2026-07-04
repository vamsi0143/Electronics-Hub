import { useState } from "react";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.email || !form.password) {
            toast.error("All fields are required");
            return;
        }

        if (!/\S+@\S+\.\S+/.test(form.email)) {
            toast.error("Enter a valid email");
            return;
        }

        toast.success("Login Successful");
    };

    return (
        <>
            <Navbar />

            <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-xl shadow">
                <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full border p-3 rounded-lg"
                        value={form.email}
                        onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                        }
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full border p-3 rounded-lg"
                        value={form.password}
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                    />

                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                        Login
                    </button>
                </form>
            </div>

            <Footer />
        </>
    );
}

export default Login;