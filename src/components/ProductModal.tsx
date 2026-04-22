import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingCart, Heart, CheckCircle, Truck, Shield, RotateCcw, Minus, Plus } from 'lucide-react';
import { Product } from '../data/shopProducts';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

interface ProductModalProps {
    product: Product | null;
    onClose: () => void;
}

const ProductModal = ({ product, onClose }: ProductModalProps) => {
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [addedToCart, setAddedToCart] = useState(false);

    if (!product) return null;

    const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
    const savings = product.oldPrice ? product.oldPrice - product.price : 0;

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addItem(product);
        }
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2000);
    };

    return (
        <AnimatePresence>
            {product && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                    >
                        {/* Modal */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-slate-900 rounded-3xl border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2">
                                {/* Image Section */}
                                <div className="relative bg-slate-800">
                                    <img
                                        src={product.image}
                                        alt={product.name[isAr ? 'ar' : 'en']}
                                        className="w-full aspect-square object-cover"
                                    />

                                    {/* Badge */}
                                    {product.badge && (
                                        <div className="absolute top-4 start-4">
                                            <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${product.badge === 'bestseller' ? 'bg-amber-500 text-white' :
                                                    product.badge === 'sale' ? 'bg-red-500 text-white' :
                                                        product.badge === 'new' ? 'bg-green-500 text-white' :
                                                            'bg-purple-500 text-white'
                                                }`}>
                                                {product.badge === 'bestseller' ? (isAr ? 'الأكثر مبيعاً' : 'Bestseller') :
                                                    product.badge === 'sale' ? (isAr ? 'تخفيض' : 'Sale') :
                                                        product.badge === 'new' ? (isAr ? 'جديد' : 'New') :
                                                            (isAr ? 'مميز' : 'Featured')}
                                            </span>
                                        </div>
                                    )}

                                    {/* Discount Badge */}
                                    {discount > 0 && (
                                        <div className="absolute top-4 end-4">
                                            <span className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-bold">
                                                -{discount}%
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Details Section */}
                                <div className="p-8 overflow-y-auto max-h-[90vh]">
                                    {/* Close Button */}
                                    <button
                                        onClick={onClose}
                                        className="float-end p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/10"
                                    >
                                        <X size={20} />
                                    </button>

                                    {/* Category */}
                                    <span className="inline-block px-3 py-1 bg-purple-500/10 text-purple-300 rounded-full text-xs font-medium mb-3">
                                        {isAr ? 'منتجات المتجر' : 'Shop Products'}
                                    </span>

                                    {/* Title */}
                                    <h2 className={`text-2xl font-bold text-white mb-3 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {product.name[isAr ? 'ar' : 'en']}
                                    </h2>

                                    {/* Rating */}
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={16}
                                                    className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-gray-400 text-sm">
                                            {product.rating} ({product.reviews} {isAr ? 'تقييم' : 'reviews'})
                                        </span>
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-baseline gap-3 mb-6">
                                        <span className="text-3xl font-bold text-white">
                                            ${product.price.toFixed(2)}
                                        </span>
                                        {product.oldPrice && (
                                            <>
                                                <span className="text-xl text-gray-500 line-through">
                                                    ${product.oldPrice.toFixed(2)}
                                                </span>
                                                <span className="px-2 py-0.5 bg-green-500/20 text-green-300 rounded text-sm font-medium">
                                                    {isAr ? 'وفر' : 'Save'} ${savings.toFixed(2)}
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-300 leading-relaxed mb-6">
                                        {product.description[isAr ? 'ar' : 'en']}
                                    </p>

                                    {/* Features */}
                                    {product.features && (
                                        <div className="mb-6">
                                            <h3 className={`text-white font-semibold mb-3 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                                {isAr ? 'المميزات:' : 'Features:'}
                                            </h3>
                                            <ul className="space-y-2">
                                                {product.features[isAr ? 'ar' : 'en'].map((feature, idx) => (
                                                    <li key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                                                        <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Stock Status */}
                                    <div className={`flex items-center gap-2 mb-6 p-3 rounded-xl ${product.inStock ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                                        <CheckCircle size={18} className={product.inStock ? 'text-green-400' : 'text-red-400'} />
                                        <span className={product.inStock ? 'text-green-300' : 'text-red-300'}>
                                            {product.inStock ? (isAr ? 'متوفر في المخزون' : 'In Stock') : (isAr ? 'نفذ من المخزون' : 'Out of Stock')}
                                        </span>
                                    </div>

                                    {/* Quantity & Add to Cart */}
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <span className="text-gray-400 text-sm">{isAr ? 'الكمية' : 'Quantity'}:</span>
                                            <div className="flex items-center bg-white/10 rounded-xl overflow-hidden">
                                                <button
                                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                    className="p-3 text-gray-400 hover:text-white transition-colors hover:bg-white/10"
                                                >
                                                    <Minus size={18} />
                                                </button>
                                                <span className="px-6 text-white font-semibold text-lg min-w-[48px] text-center">
                                                    {quantity}
                                                </span>
                                                <button
                                                    onClick={() => setQuantity(quantity + 1)}
                                                    className="p-3 text-gray-400 hover:text-white transition-colors hover:bg-white/10"
                                                >
                                                    <Plus size={18} />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            <button
                                                onClick={handleAddToCart}
                                                disabled={!product.inStock || addedToCart}
                                                className={`flex-1 py-4 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 ${addedToCart
                                                        ? 'bg-green-500'
                                                        : product.inStock
                                                            ? 'bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 shadow-lg shadow-purple-500/25'
                                                            : 'bg-gray-700 cursor-not-allowed'
                                                    }`}
                                            >
                                                {addedToCart ? (
                                                    <><CheckCircle size={20} /> {isAr ? 'تمت الإضافة!' : 'Added!'}</>
                                                ) : (
                                                    <><ShoppingCart size={20} /> {isAr ? 'أضف إلى السلة' : 'Add to Cart'}</>
                                                )}
                                            </button>

                                            <button
                                                onClick={() => setIsWishlisted(!isWishlisted)}
                                                className={`p-4 rounded-xl border transition-all duration-300 ${isWishlisted
                                                        ? 'bg-red-500/20 border-red-500/30 text-red-400'
                                                        : 'border-white/10 text-gray-400 hover:border-red-500/30 hover:text-red-400'
                                                    }`}
                                            >
                                                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Trust Badges */}
                                    <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/10">
                                        {[
                                            { icon: Truck, label: isAr ? 'شحن مجاني' : 'Free Shipping' },
                                            { icon: Shield, label: isAr ? 'دفع آمن' : 'Secure Pay' },
                                            { icon: RotateCcw, label: isAr ? 'إرجاع سهل' : 'Easy Returns' },
                                        ].map((badge, idx) => (
                                            <div key={idx} className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white/5">
                                                <badge.icon size={20} className="text-purple-400" />
                                                <span className="text-xs text-gray-400 text-center">{badge.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ProductModal;
