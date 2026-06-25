import { useState, FormEvent } from "react";
import { FiSend } from "react-icons/fi";
import { toast } from "react-toastify";

const OurNewsletter = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please enter your email");
            return;
        }
        toast.success("Subscribed to newsletter!");
        setEmail("");
    };

    return (
        <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-20 px-4">
            <div className="max-w-2xl mx-auto text-center">
                <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">Stay Connected</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-3">
                    Join Our Newsletter
                </h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                    Get exclusive updates on new arrivals, sales, and limited-edition drops delivered to your inbox.
                </p>
                <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                    />
                    <button
                        type="submit"
                        className="px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
                    >
                        <FiSend className="w-4 h-4" />
                        <span className="hidden sm:inline">Subscribe</span>
                    </button>
                </form>
            </div>
        </section>
    );
};

export default OurNewsletter;
