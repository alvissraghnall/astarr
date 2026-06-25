import { useEffect, useState } from "react";
import { FiShoppingCart, FiHeart, FiEye } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { ProductDTO } from "../api/api";
import { api } from "../api/client";
import { useAuth } from "../providers/auth.provider";

interface ProductsProps {
    cat?: string;
    filters?: {
        color: string;
        size: string;
    };
    sort?: string;
    limit?: number;
}

const getSortedProducts = (products: ProductDTO[], sort?: string) => {
    const sorted = [...products];
    return sorted.sort((a, b) =>
        sort === "newest"
            ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
            : sort === "asc"
                ? a.price - b.price
                : b.price - a.price
    );
};

const getFilteredProducts = (products: ProductDTO[], filters?: ProductsProps["filters"]) => {
    if (!filters || (!filters.color && !filters.size)) return products;
    return products.filter(prod => {
        const matchColor = !filters.color || (prod.colors && prod.colors.some(c => c.toLowerCase().includes(filters.color.toLowerCase())));
        const matchSize = !filters.size || (prod.sizes && prod.sizes.some(s => s.toLowerCase() === filters.size.toLowerCase()));
        return matchColor && matchSize;
    });
};

const Products = ({ cat, filters, sort, limit }: ProductsProps) => {
    const [products, setProducts] = useState<ProductDTO[]>([]);
    const [loading, setLoading] = useState(true);
    const auth = useAuth();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const data = await api.api.productControllerGetProducts({
                    new: false,
                    category: cat ?? "",
                });
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [cat]);

    const handleAddToCart = async (product: ProductDTO) => {
        if (!auth?.user) {
            toast.error("Please login to add items to your cart.");
            return;
        }
        try {
            await api.api.cartControllerAddProductToCart({
                productId: product.id,
                quantity: 1,
            });
            toast.success(`${product.title} added to cart!`);
        } catch (error) {
            toast.error("Failed to add product to cart.");
            console.error(error);
        }
    };

    const filteredProducts = getFilteredProducts(products, filters);
    const sortedProducts = getSortedProducts(filteredProducts, sort);
    const displayProducts = limit ? sortedProducts.slice(0, limit) : sortedProducts;

    if (loading) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="animate-pulse">
                        <div className="bg-gray-200 rounded-2xl aspect-square mb-3" />
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                        <div className="h-3 bg-gray-200 rounded w-1/2" />
                    </div>
                ))}
            </div>
        );
    }

    if (displayProducts.length === 0) {
        return (
            <div className="text-center py-16">
                <p className="text-gray-500 text-lg">No products found</p>
                <Link to="/" className="text-gray-900 underline mt-2 inline-block">Browse all products</Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {displayProducts.map(product => (
                <div key={product.id} className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <Link to={`/product/${product.id}`} className="block aspect-square overflow-hidden bg-gray-50">
                        <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.discountIsActive && product.discountPercentage > 0 && (
                            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                -{product.discountPercentage}%
                            </span>
                        )}
                    </Link>
                    <div className="p-3 md:p-4">
                        <Link to={`/product/${product.id}`}>
                            <h3 className="text-sm md:text-base font-medium text-gray-900 truncate group-hover:text-gray-600 transition-colors">
                                {product.title}
                            </h3>
                        </Link>
                        <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1.5">
                                {product.discountIsActive && product.discountPercentage > 0 ? (
                                    <>
                                        <span className="text-sm md:text-base font-bold text-gray-900">
                                            ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
                                        </span>
                                        <span className="text-xs text-gray-400 line-through">
                                            ${product.price.toFixed(2)}
                                        </span>
                                    </>
                                ) : (
                                    <span className="text-sm md:text-base font-bold text-gray-900">
                                        ${product.price.toFixed(2)}
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
                                    title="Add to cart"
                                >
                                    <FiShoppingCart className="w-4 h-4" />
                                </button>
                                <Link
                                    to={`/product/${product.id}`}
                                    className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
                                    title="View details"
                                >
                                    <FiEye className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Products;
