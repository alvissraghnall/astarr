import { useEffect, useState } from "react";
import { FiMinus, FiPlus, FiTrash2, FiArrowLeft, FiShoppingBag } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../providers/auth.provider";
import { api } from "../api/client";
import { CartDTO, CartObjectDTO } from "../api/api";

const Cart = () => {
    const [cart, setCart] = useState<CartDTO | null>(null);
    const [loading, setLoading] = useState(false);
    const [updatingItems, setUpdatingItems] = useState<Set<string>>(new Set());
    const navigate = useNavigate();
    const auth = useAuth();

    useEffect(() => {
        if (auth?.user) {
            fetchCart();
        }
    }, [auth?.user]);

    const fetchCart = async () => {
        try {
            setLoading(true);
            const backendCart = await api.api.cartControllerGetCartForUser();
            setCart(backendCart);
        } catch (error) {
            console.error("Failed to sync cart:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleQuantityChange = async (productId: string, newQuantity: number) => {
        if (newQuantity < 0) return;
        setUpdatingItems(prev => new Set(prev).add(productId));
        try {
            if (newQuantity === 0) {
                await api.api.cartControllerRemoveProductFromCart(productId, { quantity: 0 });
            } else {
                await api.api.cartControllerAddProductToCart({ productId, quantity: newQuantity });
            }
            await fetchCart();
        } catch (error) {
            console.error("Failed to update quantity:", error);
            toast.error("Failed to update cart.");
        } finally {
            setUpdatingItems(prev => {
                const next = new Set(prev);
                next.delete(productId);
                return next;
            });
        }
    };

    const handleCheckout = () => {
        if (!auth?.user) {
            toast.error("Please login to checkout");
            navigate("/login");
            return;
        }
        toast.info("Checkout flow coming soon");
    };

    const totalQuantity = cart?.products?.reduce((sum, item) => sum + (item.quantity || 0), 0) ?? 0;
    const subtotal = cart?.products?.reduce((sum, item) => sum + ((item.product?.price || 0) * (item.quantity || 0)), 0) ?? 0;
    const shipping = subtotal >= 200 ? 0 : 10;
    const discount = subtotal >= 200 ? 2 : 0;
    const total = subtotal + shipping - discount;

    if (!auth?.user) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                <FiShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign in to view your cart</h2>
                <p className="text-gray-500 mb-6">You need to be logged in to see your cart items.</p>
                <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
                >
                    Sign In
                </Link>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="animate-pulse space-y-6">
                    <div className="h-8 bg-gray-200 rounded w-48" />
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex gap-6">
                            <div className="w-24 h-24 bg-gray-200 rounded-lg" />
                            <div className="flex-1 space-y-2">
                                <div className="h-4 bg-gray-200 rounded w-1/4" />
                                <div className="h-3 bg-gray-200 rounded w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (!cart || cart.products?.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                <FiShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
                <Link
                    to="/products/all"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Shopping Cart</h1>
                <span className="text-sm text-gray-500">{totalQuantity} {totalQuantity === 1 ? "item" : "items"}</span>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {cart.products.map((cartItem: CartObjectDTO) => {
                        const product = cartItem.product;
                        const isUpdating = updatingItems.has(product.id);
                        return (
                            <div key={product.id} className="flex gap-4 md:gap-6 p-4 bg-white rounded-xl border border-gray-100">
                                <Link to={`/product/${product.id}`} className="flex-shrink-0">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg bg-gray-50"
                                    />
                                </Link>
                                <div className="flex-1 min-w-0">
                                    <Link to={`/product/${product.id}`}>
                                        <h3 className="font-medium text-gray-900 truncate hover:text-gray-600 transition-colors">
                                            {product.title}
                                        </h3>
                                    </Link>
                                    <p className="text-sm text-gray-500 mt-0.5 capitalize">{product.category}</p>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center border border-gray-200 rounded-lg">
                                            <button
                                                onClick={() => handleQuantityChange(product.id, (cartItem.quantity || 0) - 1)}
                                                disabled={isUpdating}
                                                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors disabled:opacity-50"
                                            >
                                                <FiMinus className="w-3 h-3" />
                                            </button>
                                            <span className="px-4 py-2 text-sm font-medium text-gray-900 min-w-[2rem] text-center">
                                                {isUpdating ? "..." : cartItem.quantity}
                                            </span>
                                            <button
                                                onClick={() => handleQuantityChange(product.id, (cartItem.quantity || 0) + 1)}
                                                disabled={isUpdating}
                                                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors disabled:opacity-50"
                                            >
                                                <FiPlus className="w-3 h-3" />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-semibold text-gray-900">
                                                ${((product.price || 0) * (cartItem.quantity || 0)).toFixed(2)}
                                            </span>
                                            <button
                                                onClick={() => handleQuantityChange(product.id, 0)}
                                                disabled={isUpdating}
                                                className="p-2 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
                                            >
                                                <FiTrash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    <div className="pt-4">
                        <Link
                            to="/products/all"
                            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            <FiArrowLeft className="w-4 h-4" />
                            Continue Shopping
                        </Link>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl border border-gray-100 p-6 sticky top-24">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Subtotal</span>
                                <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Shipping</span>
                                <span className={shipping === 0 ? "text-green-600 font-medium" : "font-medium text-gray-900"}>
                                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                                </span>
                            </div>
                            {discount > 0 && (
                                <div className="flex justify-between text-green-600">
                                    <span>Shipping Discount</span>
                                    <span>-${discount.toFixed(2)}</span>
                                </div>
                            )}
                            {subtotal < 200 && (
                                <p className="text-xs text-gray-400">
                                    Add ${(200 - subtotal).toFixed(2)} more for free shipping
                                </p>
                            )}
                            <div className="border-t border-gray-100 pt-3 mt-3">
                                <div className="flex justify-between text-base">
                                    <span className="font-semibold text-gray-900">Total</span>
                                    <span className="font-bold text-gray-900">${total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={handleCheckout}
                            className="w-full mt-6 px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
