import images from "../assets";
import { collectionItems } from "../assets/constants";
import { Link } from "react-router-dom";

const Collections = () => {
    if (collectionItems.length === 0) return null;

    return (
        <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-10">
                <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">Collections</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Shop by Category</h2>
                <p className="text-gray-500 mt-2 max-w-md mx-auto">Find exactly what you're looking for</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {collectionItems.map(item => (
                    <Link
                        key={item.id}
                        to={`/products/${item.cat}`}
                        className="group relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4]"
                    >
                        <img
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            alt={item.title}
                            src={(images as any)["collections"][item.img]}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                            <h3 className="text-white text-lg md:text-xl font-bold capitalize mb-1">
                                {item.title}
                            </h3>
                            <span className="text-white/80 text-sm font-medium inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                Shop Now →
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Collections;
