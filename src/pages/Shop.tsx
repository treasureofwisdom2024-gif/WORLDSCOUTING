import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, SlidersHorizontal, Grid3X3, List,
    Star, Heart, Eye, ShoppingCart, ChevronDown,
    Truck, ShieldCheck, RotateCcw, Award, TrendingUp
} from 'lucide-react';
import { products as staticProducts, shopCategories, searchProducts } from '../data/shopProducts';
import { useCart } from '../context/CartContext';
import ProductModal from '../components/ProductModal';
import { useSanityData } from '../hooks/useSanity';
import { Product } from '../data/shopProducts';

const Shop = () => {
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { addItem, openCart } = useCart();

    // Fetch products from Sanity
    const { data: sanityProducts, loading } = useSanityData<Product[]>(`
        *[_type == "product"] {
            "id": _id,
            "name": {
                "ar": nameAr,
                "en": nameEn
            },
            "description": {
                "ar": descriptionAr,
                "en": descriptionEn
            },
            price,
            oldPrice,
            "image": image.asset->url,
            category,
            badge,
            rating,
            reviews,
            inStock,
            "features": {
                "ar": featuresAr,
                "en": featuresEn
            }
        }
    `);

    const products = useMemo(() => {
        if (sanityProducts && sanityProducts.length > 0) {
            return sanityProducts;
        }
        return staticProducts;
    }, [sanityProducts, staticProducts]);

    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<string>('popularity');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [selectedProduct, setSelectedProduct] = useState<null | typeof products[0]>(null);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
    const [showFilters, setShowFilters] = useState(false);

    // Filter and sort products
    const filteredProducts = useMemo(() => {
        let result: typeof products = [...products];

        // Category filter
        if (activeCategory !== 'all') {
            result = result.filter(p => p.category === activeCategory);
        }

        // Search filter
        if (searchQuery) {
            result = searchProducts(searchQuery, isAr ? 'ar' : 'en').filter(p =>
                activeCategory === 'all' || p.category === activeCategory
            );
        }

        // Price filter
        result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Sort
        switch (sortBy) {
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            default:
                result.sort((a, b) => b.reviews - a.reviews);
                break;
        }

        return result;
    }, [activeCategory, searchQuery, sortBy, priceRange, isAr]);

    const getBadgeInfo = (badge?: string) => {
        if (!badge) return null;
        const badges: Record<string, { label: string; cls: string }> = {
            bestseller: { label: isAr ? 'الأكثر مبيعاً' : 'Bestseller', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
            sale: { label: isAr ? 'تخفيض' : 'Sale', cls: 'bg-red-500/20 text-red-300 border-red-500/30' },
            new: { label: isAr ? 'جديد' : 'New', cls: 'bg-green-500/20 text-green-300 border-green-500/30' },
            featured: { label: isAr ? 'مميز' : 'Featured', cls: 'bg-purple-500/20 text-purple-300 border-purple-500/30' }
        };
        return badges[badge];
    };

    const getCategoryName = (catId: string) => {
        if (catId === 'all') return isAr ? 'الكل' : 'All';
        const cat = shopCategories.find(c => c.id === catId);
        return cat ? cat.name[isAr ? 'ar' : 'en'] : catId;
    };

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/images/scout-hero.jpg" alt="Scout Shop" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/80" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/30 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-300 text-sm font-medium mb-6">
                            <ShoppingCart size={16} />
                            <span>{isAr ? 'المتجر الرسمي للكشافة' : 'Official Scout Store'}</span>
                        </div>

                        <h1 className={`text-5xl sm:text-6xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {isAr ? 'المتجر الكشفي' : 'Scout Shop'}
                        </h1>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            {isAr
                                ? 'تسوق منتجات الكشافة الأصلية والمعتمدة من منظمة الكشافة العالمية'
                                : 'Shop authentic and approved Scouting products from WOSM'}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Features Bar */}
            <section className="py-6 bg-slate-900/80 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { icon: Truck, title: isAr ? 'شحن مجاني' : 'Free Shipping', desc: isAr ? 'للطلبات فوق $100' : 'On orders over $100' },
                            { icon: ShieldCheck, title: isAr ? 'دفع آمن' : 'Secure Payment', desc: isAr ? 'حماية 100%' : '100% Protected' },
                            { icon: RotateCcw, title: isAr ? 'إرجاع سهل' : 'Easy Returns', desc: isAr ? 'خلال 30 يوم' : 'Within 30 days' },
                            { icon: Award, title: isAr ? 'منتجات أصلية' : 'Authentic Products', desc: isAr ? 'معتمدة من WOSM' : 'WOSM Approved' },
                        ].map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <feature.icon className="text-purple-400" size={20} />
                                </div>
                                <div>
                                    <p className={`text-white font-medium text-sm ${isAr ? 'font-cairo' : 'font-inter'}`}>{feature.title}</p>
                                    <p className="text-gray-500 text-xs">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-8 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Search & Filters Bar */}
                    <div className="flex flex-col lg:flex-row gap-4 mb-8">
                        <div className="relative flex-1">
                            <Search className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-gray-400`} size={18} />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={isAr ? 'ابحث عن منتج...' : 'Search for a product...'}
                                className={`w-full ${isAr ? 'pr-11 pl-4' : 'pl-11 pr-4'} py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all`}
                            />
                        </div>

                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="appearance-none px-4 py-3.5 pe-10 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50 cursor-pointer min-w-[180px]"
                            >
                                <option value="popularity">{isAr ? 'الأكثر شعبية' : 'Most Popular'}</option>
                                <option value="rating">{isAr ? 'التقييم الأعلى' : 'Highest Rated'}</option>
                                <option value="price-asc">{isAr ? 'السعر: من الأقل' : 'Price: Low to High'}</option>
                                <option value="price-desc">{isAr ? 'السعر: من الأعلى' : 'Price: High to Low'}</option>
                            </select>
                            <ChevronDown className={`absolute ${isAr ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none`} size={16} />
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-3 rounded-xl transition-colors ${viewMode === 'grid' ? 'bg-purple-500 text-white' : 'bg-white/5 text-gray-400 hover:text-white'}`}
                            >
                                <Grid3X3 size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-3 rounded-xl transition-colors ${viewMode === 'list' ? 'bg-purple-500 text-white' : 'bg-white/5 text-gray-400 hover:text-white'}`}
                            >
                                <List size={18} />
                            </button>
                        </div>

                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="lg:hidden flex items-center gap-2 px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:text-white"
                        >
                            <SlidersHorizontal size={18} />
                            {isAr ? 'فلتر' : 'Filter'}
                        </button>
                    </div>

                    <div className="flex gap-8">
                        {/* Sidebar Filters */}
                        <aside className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                            <div className="sticky top-28 space-y-6">
                                {/* Categories */}
                                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                                    <h3 className={`text-white font-semibold mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {isAr ? 'الفئات' : 'Categories'}
                                    </h3>
                                    <div className="space-y-1">
                                        <button
                                            onClick={() => setActiveCategory('all')}
                                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeCategory === 'all' ? 'bg-purple-500/20 text-purple-300' : 'text-gray-400 hover:text-white hover:bg-white/5'
                                                }`}
                                        >
                                            <span>🛒</span>
                                            <span>{isAr ? 'جميع المنتجات' : 'All Products'}</span>
                                            <span className="ms-auto text-xs opacity-60">{products.length}</span>
                                        </button>
                                        {shopCategories.map((cat) => (
                                            <button
                                                key={cat.id}
                                                onClick={() => setActiveCategory(cat.id)}
                                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeCategory === cat.id ? 'bg-purple-500/20 text-purple-300' : 'text-gray-400 hover:text-white hover:bg-white/5'
                                                    }`}
                                            >
                                                <span>{cat.icon}</span>
                                                <span>{cat.name[isAr ? 'ar' : 'en']}</span>
                                                <span className="ms-auto text-xs opacity-60">
                                                    {products.filter(p => p.category === cat.id).length}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                                    <h3 className={`text-white font-semibold mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {isAr ? 'نطاق السعر' : 'Price Range'}
                                    </h3>
                                    <div className="space-y-3">
                                        <input
                                            type="range"
                                            min="0"
                                            max="500"
                                            value={priceRange[1]}
                                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                            className="w-full accent-purple-500"
                                        />
                                        <div className="flex justify-between text-sm text-gray-400">
                                            <span>${priceRange[0]}</span>
                                            <span>${priceRange[1]}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* On Sale */}
                                <div className="p-5 rounded-2xl bg-gradient-to-br from-red-900/20 to-orange-900/10 border border-red-500/20">
                                    <div className="flex items-center gap-2 mb-3">
                                        <TrendingUp className="text-red-400" size={18} />
                                        <h3 className={`text-red-300 font-semibold ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                            {isAr ? 'عروض خاصة' : 'Special Offers'}
                                        </h3>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-3">
                                        {isAr ? `${products.filter(p => p.oldPrice).length} منتج بتخفيض` : `${products.filter(p => p.oldPrice).length} items on sale`}
                                    </p>
                                    <button
                                        onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                                        className="w-full py-2 bg-red-500/20 text-red-300 rounded-lg text-sm font-medium hover:bg-red-500/30 transition-colors"
                                    >
                                        {isAr ? 'عرض كل العروض' : 'View All Offers'}
                                    </button>
                                </div>
                            </div>
                        </aside>

                        {/* Products Grid/List */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-6">
                                <p className="text-gray-400 text-sm">
                                    {isAr ? `عرض ${filteredProducts.length} منتج` : `Showing ${filteredProducts.length} products`}
                                </p>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${activeCategory}-${sortBy}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-4'}
                                >
                                    {filteredProducts.map((product, idx) => {
                                        const badgeInfo = getBadgeInfo(product.badge);
                                        const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

                                        return (
                                            <motion.div
                                                key={product.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.05, duration: 0.4 }}
                                                className={`group rounded-2xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 overflow-hidden hover:border-purple-500/30 transition-all duration-500 ${viewMode === 'list' ? 'flex gap-6' : ''}`}
                                            >
                                                {/* Image Container */}
                                                <div className={`relative overflow-hidden ${viewMode === 'grid' ? 'h-52' : 'w-48 h-48 flex-shrink-0'}`}>
                                                    <img
                                                        src={product.image}
                                                        alt={product.name[isAr ? 'ar' : 'en']}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                                                    {/* Badges */}
                                                    <div className="absolute top-3 start-3 flex flex-col gap-1.5">
                                                        {badgeInfo && (
                                                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${badgeInfo.cls}`}>
                                                                <Award size={12} />
                                                                {badgeInfo.label}
                                                            </span>
                                                        )}
                                                        {discount > 0 && (
                                                            <span className="px-2.5 py-1 bg-red-500 text-white rounded-lg text-xs font-bold">
                                                                -{discount}%
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Quick Actions */}
                                                    <div className="absolute top-3 end-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
                                                            className="w-9 h-9 bg-slate-900/80 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-purple-500 transition-colors"
                                                        >
                                                            <Eye size={16} />
                                                        </button>
                                                        <button className="w-9 h-9 bg-slate-900/80 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-red-500 transition-colors">
                                                            <Heart size={16} />
                                                        </button>
                                                    </div>

                                                    {!product.inStock && (
                                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                                            <span className={`px-4 py-2 bg-red-500 text-white rounded-lg font-bold text-sm ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                                                {isAr ? 'نفذ المخزون' : 'Out of Stock'}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Content */}
                                                <div className={viewMode === 'grid' ? 'p-5' : 'p-5 flex-1 flex flex-col justify-center'}>
                                                    <span className="text-purple-400 text-xs font-medium mb-1">
                                                        {getCategoryName(product.category)}
                                                    </span>

                                                    <h3
                                                        onClick={() => setSelectedProduct(product)}
                                                        className={`text-lg font-semibold text-white mb-2 line-clamp-2 cursor-pointer group-hover:text-purple-300 transition-colors ${isAr ? 'font-cairo' : 'font-inter'}`}
                                                    >
                                                        {product.name[isAr ? 'ar' : 'en']}
                                                    </h3>

                                                    <div className="flex items-center gap-2 mb-3">
                                                        <div className="flex items-center gap-0.5">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'} />
                                                            ))}
                                                        </div>
                                                        <span className="text-gray-500 text-xs">({product.reviews})</span>
                                                    </div>

                                                    <div className="flex items-baseline gap-2 mb-4">
                                                        <span className="text-xl font-bold text-white">${product.price.toFixed(2)}</span>
                                                        {product.oldPrice && (
                                                            <span className="text-sm text-gray-500 line-through">${product.oldPrice.toFixed(2)}</span>
                                                        )}
                                                    </div>

                                                    <button
                                                        onClick={() => { addItem(product); openCart(); }}
                                                        disabled={!product.inStock}
                                                        className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${product.inStock
                                                                ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white hover:from-purple-500 hover:to-violet-500 shadow-lg shadow-purple-500/25'
                                                                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                                                            }`}
                                                    >
                                                        <ShoppingCart size={16} />
                                                        {isAr ? 'أضف إلى السلة' : 'Add to Cart'}
                                                    </button>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </motion.div>
                            </AnimatePresence>

                            {/* No Results */}
                            {filteredProducts.length === 0 && (
                                <div className="text-center py-20">
                                    <Search className="mx-auto text-gray-600 mb-4" size={64} />
                                    <h3 className={`text-xl font-bold text-white mb-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {isAr ? 'لا توجد نتائج' : 'No Results Found'}
                                    </h3>
                                    <p className="text-gray-400 mb-6">
                                        {isAr ? 'حاول تغيير معايير البحث أو الفلتر' : 'Try adjusting your search or filters'}
                                    </p>
                                    <button
                                        onClick={() => { setSearchQuery(''); setActiveCategory('all'); setPriceRange([0, 500]); }}
                                        className="px-6 py-3 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-400 transition-colors"
                                    >
                                        {isAr ? 'مسح الفلاتر' : 'Clear Filters'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Modal */}
            <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        </div>
    );
};

export default Shop;
