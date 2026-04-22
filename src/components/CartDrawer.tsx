import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Shield, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const CartDrawer = () => {
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { state, removeItem, updateQuantity, closeCart, clearCart, subtotal, totalItems } = useCart();

    const shippingThreshold = 100;
    const shippingCost = subtotal >= shippingThreshold ? 0 : 15;
    const total = subtotal + shippingCost;

    return (
        <AnimatePresence>
            {state.isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: isAr ? '-100%' : '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: isAr ? '-100%' : '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className={`fixed top-0 ${isAr ? 'left-0' : 'right-0'} h-full w-full max-w-md bg-slate-950 border-${isAr ? 'r' : 'l'} border-white/10 z-[101] flex flex-col shadow-2xl`}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="text-purple-400" size={24} />
                                <h2 className={`text-xl font-bold text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {isAr ? 'سلة التسوق' : 'Shopping Cart'}
                                </h2>
                                <span className="px-2.5 py-0.5 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">
                                    {totalItems} {isAr ? 'عنصر' : 'items'}
                                </span>
                            </div>
                            <button onClick={closeCart} className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/10">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {state.items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <ShoppingBag className="text-gray-600 mb-4" size={64} />
                                    <p className="text-gray-400 text-lg mb-2">{isAr ? 'سلتك فارغة' : 'Your cart is empty'}</p>
                                    <p className="text-gray-500 text-sm">{isAr ? 'أضف بعض المنتجات للبدء' : 'Add some products to get started'}</p>
                                </div>
                            ) : (
                                <AnimatePresence>
                                    {state.items.map((item: import('../contexts/CartContext').CartItem) => (
                                        <motion.div
                                            key={item.product.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -100 }}
                                            className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10"
                                        >
                                            <img
                                                src={item.product.image}
                                                alt={item.product.name[isAr ? 'ar' : 'en']}
                                                className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <h3 className={`text-white font-medium text-sm truncate ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                                    {item.product.name[isAr ? 'ar' : 'en']}
                                                </h3>
                                                <p className="text-purple-400 font-semibold mt-1">
                                                    ${item.product.price.toFixed(2)}
                                                </p>

                                                <div className="flex items-center gap-3 mt-3">
                                                    <div className="flex items-center bg-white/10 rounded-lg overflow-hidden">
                                                        <button
                                                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                            className="p-1.5 text-gray-400 hover:text-white transition-colors"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="px-3 text-white text-sm font-medium min-w-[32px] text-center">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                            className="p-1.5 text-gray-400 hover:text-white transition-colors"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>

                                                    <button
                                                        onClick={() => removeItem(item.product.id)}
                                                        className="p-1.5 text-red-400 hover:text-red-300 transition-colors ms-auto"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            )}
                        </div>

                        {/* Footer */}
                        {state.items.length > 0 && (
                            <div className="border-t border-white/10 p-6 space-y-4">
                                {/* Promo Code */}
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder={isAr ? 'كود الخصم' : 'Promo code'}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 text-sm"
                                    />
                                    <button className="absolute end-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-xs font-medium hover:bg-purple-500/30 transition-colors">
                                        {isAr ? 'تطبيق' : 'Apply'}
                                    </button>
                                </div>

                                {/* Summary */}
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between text-gray-400">
                                        <span>{isAr ? 'المجموع الفرعي' : 'Subtotal'}</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span className="flex items-center gap-1">
                                            <Truck size={14} />
                                            {shippingCost === 0 ? (isAr ? 'شحن مجاني' : 'Free Shipping') : `${isAr ? 'الشحن' : 'Shipping'}`}
                                        </span>
                                        <span className={shippingCost === 0 ? 'text-green-400' : ''}>
                                            {shippingCost === 0 ? (isAr ? 'مجاني!' : 'FREE!') : `$${shippingCost.toFixed(2)}`}
                                        </span>
                                    </div>
                                    {shippingCost > 0 && (
                                        <p className="text-xs text-yellow-400">
                                            {isAr ? `أضف $${(shippingThreshold - subtotal).toFixed(2)} آخر للحصول على الشحن المجاني` : `Add $${(shippingThreshold - subtotal).toFixed(2)} more for free shipping`}
                                        </p>
                                    )}
                                    <div className="border-t border-white/10 pt-2 flex justify-between text-white font-bold text-base">
                                        <span>{isAr ? 'الإجمالي' : 'Total'}</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>
                                </div>

                                {/* Checkout Button */}
                                <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-violet-600 text-white font-bold rounded-xl hover:from-purple-500 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2">
                                    {isAr ? 'إتمام الشراء' : 'Checkout'}
                                    <ArrowRight size={18} />
                                </button>

                                {/* Trust Badges */}
                                <div className="flex justify-center gap-4 pt-2">
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <Shield size={12} />
                                        <span>{isAr ? 'دفع آمن' : 'Secure Payment'}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <Truck size={12} />
                                        <span>{isAr ? 'شحن سريع' : 'Fast Shipping'}</span>
                                    </div>
                                </div>

                                {/* Clear Cart */}
                                <button
                                    onClick={clearCart}
                                    className="w-full text-center text-red-400 hover:text-red-300 text-sm transition-colors"
                                >
                                    {isAr ? 'إفراغ السلة' : 'Clear Cart'}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
