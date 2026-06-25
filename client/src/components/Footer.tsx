import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from "react-icons/fi";
import { TiLocation } from "react-icons/ti";
import { AiOutlinePhone, AiOutlineMail } from "react-icons/ai";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    <div>
                        <h3 className="text-white text-xl font-bold tracking-widest mb-4">ASTARR.</h3>
                        <p className="text-sm leading-relaxed text-gray-400">
                            Premium fashion destination curated for those who refuse to compromise on style. Quality clothing for every occasion.
                        </p>
                        <div className="flex gap-3 mt-5">
                            <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all">
                                <FiFacebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all">
                                <FiTwitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all">
                                <FiInstagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all">
                                <FiLinkedin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop</h4>
                        <ul className="space-y-2.5">
                            {["Men's Collection", "Women's Collection", "New Arrivals", "Sale", "Gift Cards"].map(link => (
                                <li key={link}>
                                    <Link to="/products/all" className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Support</h4>
                        <ul className="space-y-2.5">
                            {["Order Status", "Shipping & Delivery", "Returns & Exchanges", "FAQ", "Contact Us"].map(link => (
                                <li key={link}>
                                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2.5 text-sm text-gray-400">
                                <TiLocation className="mt-0.5 flex-shrink-0 w-4 h-4" />
                                <span>93 Sam Toby Route, Wellington Brown's, Queenstown</span>
                            </li>
                            <li className="flex items-center gap-2.5 text-sm text-gray-400">
                                <AiOutlinePhone className="flex-shrink-0 w-4 h-4" />
                                <span>+738 379 121</span>
                            </li>
                            <li className="flex items-center gap-2.5 text-sm text-gray-400">
                                <AiOutlineMail className="flex-shrink-0 w-4 h-4" />
                                <span>contact@astarr.shop</span>
                            </li>
                        </ul>
                        <img
                            src="https://i.ibb.co/Qfvn4z6/payment.png"
                            alt="Accepted payment methods"
                            className="mt-5 h-8 object-contain opacity-75"
                        />
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-10 pt-8 text-center">
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} ASTARR. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
