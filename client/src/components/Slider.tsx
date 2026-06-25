import { useState, useCallback } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { sliderItems } from "../assets/constants";
import images from "../assets";
import { Link } from "react-router-dom";

const Slider = () => {
    const [slideIndex, setSlideIndex] = useState(0);

    const handleClick = useCallback((direction: "left" | "right") => {
        setSlideIndex(prev =>
            direction === "left"
                ? prev === 0 ? sliderItems.length - 1 : prev - 1
                : prev === sliderItems.length - 1 ? 0 : prev + 1
        );
    }, []);

    if (sliderItems.length === 0) return null;

    const current = sliderItems[slideIndex];

    return (
        <div className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden bg-gray-100 group">
            <div
                className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
                {sliderItems.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`relative min-w-full h-full flex items-center ${
                            index % 2 === 0 ? "bg-gradient-to-r from-gray-50 to-white" : "bg-gradient-to-l from-gray-50 to-white"
                        }`}
                    >
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-10 left-10 w-72 h-72 bg-gray-900 rounded-full blur-3xl" />
                            <div className="absolute bottom-10 right-10 w-96 h-96 bg-gray-800 rounded-full blur-3xl" />
                        </div>
                        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <div className="order-2 md:order-1">
                                    <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-gray-600 bg-gray-200 rounded-full uppercase mb-4">
                                        New Collection
                                    </span>
                                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-4 capitalize">
                                        {slide.title}
                                    </h2>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-md mb-8">
                                        {slide.desc}
                                    </p>
                                    <Link
                                        to="/products/all"
                                        className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white font-medium text-sm uppercase tracking-wider hover:bg-gray-800 transition-all rounded-full"
                                    >
                                        Shop Now
                                        <FiChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                                <div className="order-1 md:order-2 flex justify-center md:justify-end">
                                    <div className="relative w-64 h-64 md:w-96 md:h-96">
                                        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full blur-2xl opacity-60" />
                                        <img
                                            src={(images as any)[slide.img]}
                                            alt={slide.title}
                                            className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                onClick={() => handleClick("left")}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white shadow-lg rounded-full flex items-center justify-center text-gray-700 hover:text-gray-900 transition-all opacity-0 group-hover:opacity-100"
                aria-label="Previous slide"
            >
                <FiChevronLeft className="w-5 h-5" />
            </button>
            <button
                onClick={() => handleClick("right")}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white shadow-lg rounded-full flex items-center justify-center text-gray-700 hover:text-gray-900 transition-all opacity-0 group-hover:opacity-100"
                aria-label="Next slide"
            >
                <FiChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {sliderItems.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setSlideIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                            index === slideIndex ? "bg-gray-900 w-6" : "bg-gray-400 hover:bg-gray-600"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Slider;
