import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import productsData from '../data/products.json';
import { useCart } from '../contexts/CartContext';
import { useCurrency, CurrencyCode } from '../contexts/CurrencyContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { useSignLanguage } from '../hooks/useSignLanguage';
import { 
  ShoppingCart, 
  Trees, 
  Anchor, 
  Plane, 
  Star, 
  Plus,
  ShieldCheck,
  X,
  CreditCard,
  PackageCheck
} from "lucide-react";

interface StoreProduct {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  price: { EGP: number; USD: number; EUR: number };
  image: string;
  mainDepartment: string;
}

const CATEGORIES = [
  { id: "all", label: "common.all", icon: PackageCheck, color: "text-slate-600 bg-slate-100", border: "border-slate-500", glow: "shadow-slate-500/50" },
  { id: "land", label: "shop.land_scouting", icon: Trees, color: "text-emerald-600 bg-emerald-100", border: "border-emerald-500", glow: "shadow-emerald-500/50" },
  { id: "sea", label: "shop.sea_scouting", icon: Anchor, color: "text-blue-600 bg-blue-100", border: "border-blue-500", glow: "shadow-blue-500/50" },
  { id: "air", label: "shop.air_scouting", icon: Plane, color: "text-cyan-600 bg-cyan-100", border: "border-cyan-500", glow: "shadow-cyan-500/50" },
  { id: "guides", label: "shop.girl_guides", icon: Star, color: "text-purple-600 bg-purple-100", border: "border-purple-500", glow: "shadow-purple-500/50" }
];

const Store = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { state: { items }, addItem, removeItem, totalItems: itemCount, subtotal: total } = useCart();
  const { protectPrice, formatPrice } = useCurrency();
  const { getSignProps } = useSignLanguage();
  
  const [activeCategory, setActiveCategory] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Parse products
  const products = useMemo(() => productsData as unknown as StoreProduct[], []);
  
  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products.slice(0, 16); 
    return products.filter(p => p.mainDepartment === activeCategory).slice(0, 16);
  }, [products, activeCategory]);

  const handleAddToCart = (product: StoreProduct) => {
    addItem({
      id: product.id as any,
      title: isRTL ? product.name.ar : product.name.en,
      prices: product.price,
      image: product.image
    } as any);
    setIsCartOpen(true);
  };

  return (
    <div className="bg-slate-50 font-cairo overflow-x-hidden min-h-screen">
      <main className="pb-24 max-w-[1400px] w-full mx-auto px-6 pt-10" dir={isRTL ? "rtl" : "ltr"}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4" {...getSignProps("scouts")}>
              {t("shop.title")}
            </h1>
            <p className="text-lg text-slate-500 font-bold">
              {t("shop.subtitle")}
            </p>
          </div>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-[2rem] font-black uppercase tracking-wider hover:bg-primary hover:scale-105 transition-all shadow-xl shadow-slate-900/20"
          >
            <ShoppingCart size={24} />
            <span className="bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
              {itemCount}
            </span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-4 mb-12">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-4 rounded-[1.5rem] font-black uppercase tracking-wider transition-all duration-300 border-2 ${
                  isActive 
                    ? `${cat.color} ${cat.border} scale-105 shadow-xl` 
                    : "border-transparent bg-white text-slate-500 hover:bg-slate-100 shadow-sm"
                }`}
              >
                <Icon size={18} />
                {t(cat.label)}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => {
              const catData = CATEGORIES.find(c => c.id === product.mainDepartment) || CATEGORIES[0];
              
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-[3.5rem] p-6 shadow-lg border border-slate-100 hover:shadow-2xl transition-all flex flex-col group"
                >
                  <div className="relative aspect-square mb-6 rounded-[2.5rem] overflow-hidden bg-slate-100">
                    <img src={product.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 z-10 bg-emerald-500 text-white text-[10px] uppercase font-black tracking-widest px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1">
                      <ShieldCheck size={12} /> {t("shop.freeShipping")}
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-black text-xl mb-2 text-slate-900 group-hover:text-primary transition-colors line-clamp-2">
                       {isRTL ? product.name.ar : product.name.en}
                    </h3>
                    <p className="text-slate-500 font-bold text-sm mb-6 line-clamp-2 leading-relaxed">
                       {isRTL ? product.description.ar : product.description.en}
                    </p>
                    
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50">
                      <span className="text-2xl font-black text-slate-900">
                         {formatPrice(protectPrice(product.price).finalPrice)}
                      </span>
                      <button 
                        onClick={() => handleAddToCart(product)}
                        className={`w-14 h-14 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 shadow-xl ${catData.border.replace('border', 'bg')}`}
                      >
                        <Plus size={24} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[110] flex justify-end" dir={isRTL ? "rtl" : "ltr"}>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ x: isRTL ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col z-10"
            >
              <div className="p-8 border-b flex items-center justify-between bg-slate-50">
                <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                  <ShoppingCart className="text-primary" />
                  {t("shop.cart")}
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="bg-white hover:bg-slate-200 text-slate-500 w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm border">
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 space-y-6">
                {items.length === 0 ? (
                  <div className="text-center text-slate-400 py-24 flex flex-col items-center">
                    <PackageCheck size={64} className="mb-4 opacity-20" />
                    <p className="font-bold text-lg">{t("shop.cartEmpty")}</p>
                  </div>
                ) : (
                  items.map((item: any) => (
                    <motion.div layout key={item.id} className="flex gap-4 p-4 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <img src={item.image} alt="" className="w-20 h-20 rounded-2xl object-cover" />
                      <div className="flex-1 flex flex-col justify-center">
                         <h4 className="font-black text-slate-900 text-sm mb-1 line-clamp-1">{item.title}</h4>
                         <p className="text-primary font-black">{formatPrice(protectPrice(item.prices).finalPrice)}</p>
                      </div>
                      <div className="flex items-center">
                        <button onClick={() => removeItem(item.id)} className="w-8 h-8 rounded-full bg-white text-red-500 flex items-center justify-center hover:bg-red-50 border shadow-sm">
                          <X size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
              
              <div className="p-8 bg-slate-50 border-t">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-slate-500 font-bold">{t("shop.total")}</span>
                  <span className="text-3xl font-black text-slate-900">{formatPrice(total)}</span>
                </div>
                <Link
                  to="/checkout"
                  className={`w-full bg-slate-900 text-white py-5 rounded-[2.5rem] font-black text-lg uppercase tracking-wider flex items-center justify-center gap-3 shadow-xl hover:bg-primary transition-all ${items.length === 0 ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <CreditCard size={24} />
                  {t("shop.checkout")}
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Store;
