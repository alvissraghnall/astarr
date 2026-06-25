import { ChangeEvent, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FiChevronDown, FiGrid, FiList } from 'react-icons/fi';
import { Products } from '../components';

const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest' },
    { value: 'asc', label: 'Price: Low to High' },
    { value: 'desc', label: 'Price: High to Low' },
];

const ProductList = () => {
    const location = useLocation();
    const [filters, setFilters] = useState({ color: '', size: '' });
    const [sort, setSort] = useState('newest');
    const [showFilters, setShowFilters] = useState(false);

    const category = location.pathname.split('/')[2];

    const handleFilterChange = (ev: ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = ev.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
                <span>/</span>
                <span className="text-gray-900 capitalize">{category || 'All Products'}</span>
            </nav>

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 capitalize">
                        {category || 'All Products'}
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Browse our collection</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="md:hidden px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        Filters
                    </button>
                    <select
                        value={sort}
                        onChange={ev => setSort(ev.target.value)}
                        className="px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900 cursor-pointer"
                    >
                        {SORT_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className={`md:flex gap-6 ${showFilters ? 'block' : 'hidden'} md:block`}>
                <div className="md:w-56 flex-shrink-0 mb-6 md:mb-0">
                    <div className="bg-white border border-gray-100 rounded-xl p-5 sticky top-24">
                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Filters</h3>
                        <div className="space-y-5">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Color</label>
                                <select
                                    name="color"
                                    value={filters.color}
                                    onChange={handleFilterChange}
                                    className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900 cursor-pointer"
                                >
                                    <option value="">All Colors</option>
                                    {['Red', 'Green', 'Blue', 'Pink', 'Yellow', 'Orange', 'Black', 'White'].map(color => (
                                        <option key={color} value={color.toLowerCase()}>{color}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Size</label>
                                <select
                                    name="size"
                                    value={filters.size}
                                    onChange={handleFilterChange}
                                    className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900 cursor-pointer"
                                >
                                    <option value="">All Sizes</option>
                                    {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                                        <option key={size} value={size}>{size}</option>
                                    ))}
                                </select>
                            </div>
                            {(filters.color || filters.size) && (
                                <button
                                    onClick={() => setFilters({ color: '', size: '' })}
                                    className="w-full py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    Clear filters
                                </button>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <Products cat={category} filters={filters} sort={sort} />
                </div>
            </div>
        </div>
    );
};

export default ProductList;
