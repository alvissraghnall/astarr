import { useEffect, useState } from "react";
import { FiShoppingCart, FiMinus, FiPlus, FiChevronDown } from "react-icons/fi";
import { useLocation, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "../api/client";
import { useAuth } from "../providers/auth.provider";
import { ProductDTO } from "../api/api";

const Product = () => {
    const location = useLocation();
    const id = location.pathname.split("/")[2];

    const [product, setProduct] = useState<ProductDTO | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState<string>("");
    const [selectedSize, setSelectedSize] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const [addingToCart, setAddingToCart] = useState(false);

    const auth = useAuth();

    const addToCart = async () => {
        if (!auth?.user) {
            toast.error("Please login to add items to your cart.");
            return;
        }
        if (!product?.id) return;
        setAddingToCart(true);
        try {
            await api.api.cartControllerAddProductToCart({
                productId: product.id,
                quantity,
            });
            toast.success(`${product.title} added to cart!`);
        } catch (error) {
            toast.error("Failed to add product to cart.");
        } finally {
            setAddingToCart(false);
        }
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const prod = await api.api.productControllerGetProduct(id);
                setProduct(prod);
                if (prod.colors?.length) setSelectedColor(prod.colors[0]);
                if (prod.sizes?.length) setSelectedSize(prod.sizes[0]);
            } catch (error) {
                console.error(error);
                toast.error("Failed to load product");
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-2 gap-12 animate-pulse">
                    <div className="bg-gray-200 rounded-2xl aspect-square" />
                    <div className="space-y-4">
                        <div className="h-8 bg-gray-200 rounded w-3/4" />
                        <div className="h-4 bg-gray-200 rounded w-1/4" />
                        <div className="h-24 bg-gray-200 rounded" />
                        <div className="h-10 bg-gray-200 rounded w-1/3" />
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
                <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
                <Link to="/" className="text-gray-900 underline">Return home</Link>
            </div>
        );
    }

    const discountedPrice = product.discountIsActive && product.discountPercentage > 0
        ? product.price * (1 - product.discountPercentage / 100)
        : null;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
                <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
                <span>/</span>
                <Link to={`/products/${product.category}`} className="hover:text-gray-900 transition-colors capitalize">{product.category}</Link>
                <span>/</span>
                <span className="text-gray-900 truncate max-w-[200px]">{product.title}</span>
            </nav>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                <div className="relative">
                    <div className="bg-gray-50 rounded-2xl overflow-hidden aspect-square">
                        <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {product.discountIsActive && product.discountPercentage > 0 && (
                        <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full">
                            -{product.discountPercentage}%
                        </span>
                    )}
                </div>

                <div className="flex flex-col justify-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                        {product.title}
                    </h1>

                    <div className="flex items-center gap-2 mb-4">
                        <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <span key={i} className={`text-sm ${i < Math.round(product.rating) ? "text-yellow-400" : "text-gray-200"}`}>★</span>
                            ))}
                        </div>
                        <span className="text-sm text-gray-500">({product.rating})</span>
                    </div>

                    <div className="flex items-baseline gap-3 mb-6">
                        {discountedPrice ? (
                            <>
                                <span className="text-3xl font-bold text-gray-900">${discountedPrice.toFixed(2)}</span>
                                <span className="text-xl text-gray-400 line-through">${product.price.toFixed(2)}</span>
                            </>
                        ) : (
                            <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                        )}
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-8">
                        {product.desc}
                    </p>

                    {product.sizes && product.sizes.length > 0 && (
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                            <div className="flex flex-wrap gap-2">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${
                                            selectedSize === size
                                                ? "border-gray-900 bg-gray-900 text-white"
                                                : "border-gray-200 text-gray-700 hover:border-gray-400"
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {product.colors && product.colors.length > 0 && (
                        <div className="mb-8">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                            <div className="flex gap-3">
                                {product.colors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                                            selectedColor === color ? "border-gray-900 scale-110" : "border-gray-200"
                                        }`}
                                        style={{ backgroundColor: color }}
                                        title={color}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex items-center gap-4 mb-8">
                        <div className="flex items-center border border-gray-200 rounded-lg">
                            <button
                                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                                className="p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                            >
                                <FiMinus className="w-4 h-4" />
                            </button>
                            <span className="px-6 py-3 text-gray-900 font-medium min-w-[3rem] text-center">
                                {quantity}
                            </span>
                            <button
                                onClick={() => setQuantity(prev => prev + 1)}
                                className="p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                            >
                                <FiPlus className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={addToCart}
                        disabled={addingToCart}
                        className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <FiShoppingCart className="w-5 h-5" />
                        {addingToCart ? "Adding..." : "Add to Cart"}
                    </button>

                    {product.inStock && (
                        <p className="mt-4 text-sm text-green-600 font-medium flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full inline-block" />
                            In Stock
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Product;
