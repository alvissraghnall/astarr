import { FormEvent, useEffect, useState } from "react";
import { FiSearch, FiUser, FiLogOut } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import ShoppingCartIcon from "./icons/ShoppingCartIcon";
import { useAuth } from "../providers/auth.provider";
import { api } from "../api/client";

const ShoppingCartBadge = () => {
    const auth = useAuth();
    const [itemCount, setItemCount] = useState(0);

    useEffect(() => {
        if (!auth?.user) {
            setItemCount(0);
            return;
        }
        api.api.cartControllerGetCartForUser()
            .then(cart => {
                const count = cart?.products?.reduce((sum, item) => sum + (item.quantity || 0), 0) ?? 0;
                setItemCount(count);
            })
            .catch(() => setItemCount(0));
    }, [auth?.user]);

    return (
        <Link to="/cart" className="relative p-2 text-gray-700 hover:text-black transition-colors">
            <ShoppingCartIcon />
            {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                    {itemCount > 99 ? "99+" : itemCount}
                </span>
            )}
        </Link>
    );
};

const NavBar = () => {
    const auth = useAuth();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 0);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/products/${searchTerm.trim()}`);
        }
    };

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center flex-1">
                        <form onSubmit={handleSubmit} className="relative max-w-md w-full">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="search"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                            />
                        </form>
                    </div>

                    <Link to="/" className="flex-shrink-0 mx-8">
                        <span className="text-2xl font-bold tracking-widest text-gray-900">ASTARR.</span>
                    </Link>

                    <div className="flex items-center gap-2 flex-1 justify-end">
                        {auth?.user ? (
                            <div className="flex items-center gap-3">
                                <span className="hidden sm:block text-sm text-gray-600 font-medium">
                                    {auth.user.username}
                                </span>
                                <button
                                    onClick={() => auth.logout()}
                                    className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-100"
                                >
                                    <FiLogOut className="w-4 h-4" />
                                    <span className="hidden sm:inline">Logout</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-1">
                                <Link
                                    to="/login"
                                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-100"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors rounded-lg"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                        <div className="ml-2">
                            <ShoppingCartBadge />
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
