import { Slider, Collections, Products } from '../components';

export default function Home () {
    return (
        <div>
            <Slider />
            <Collections />
            <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-10">
                    <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">Featured</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Featured Products</h2>
                    <p className="text-gray-500 mt-2 max-w-md mx-auto">Our most popular picks, handpicked for you</p>
                </div>
                <Products limit={8} />
            </section>
        </div>
    );
}
