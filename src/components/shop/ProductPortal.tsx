import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from '../../contexts/CartContext';
import { useCurrency, CurrencyCode } from '../../contexts/CurrencyContext';
import productsData from '../../data/products.json';
import { 
  ShoppingCart, 
  ChevronRight, 
  ShieldCheck, 
  Info,
  MessageCircle,
  Eye,
  Ear,
  Accessibility,
  LayoutGrid,
  AlertCircle,
  CheckCircle2,
  Users
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Link, useParams } from "react-router-dom";
import settings from '../../data/settings.json';

interface Product {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  price: { EGP: number; USD: number; EUR: number };
  productionCost: number;
  image: string;
  category: string;
  mainDepartment: string;
  inclusionCorner: string;
  stock: number;
  sizes?: string[];
  technicalSpecs?: Record<string, Record<string, string>>;
}

const ProductPortal = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const isRTL = lang === "ar";
  const { dept, corner } = useParams();
  const { addItem } = useCart();
  const { targetCurrency, geoData } = useCurrency();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const filteredProducts = useMemo(() => {
    return (productsData as unknown as Product[]).filter(p => {
      const matchDept = p.mainDepartment === dept;
      const matchCorner = p.inclusionCorner === corner;
      return matchDept && matchCorner;
    });
  }, [dept, corner]);

  const formatCurrency = (amount: number, code: CurrencyCode) => {
    const symbols: Record<CurrencyCode, string> = { EGP: "ج.م", USD: "$", EUR: "€" };
    return isRTL ? `${amount} ${symbols[code]}` : `${symbols[code]}${amount}`;
  };

  const handleAddToCart = (product: Product) => {
    if (product.stock === 0) return;
    
    const size = selectedSizes[product.id];
    if (product.category === "Uniforms" && !size) {
      alert(isRTL ? "يرجى اختيار المقاس أولاً" : "Please select a size first");
      return;
    }

    addItem({ 
      id: product.id as any, 
      title: product.name[lang] || product.name.en, 
      prices: { ...product.price, productionCost: product.productionCost }, 
      image: product.image,
      size: size
    } as any);
  };

  const getDeptLabel = (d?: string) => {
    switch(d) {
      case 'land': return isRTL ? "الكشافة البرية" : "Land Scouting";
      case 'sea': return isRTL ? "الكشافة البحرية" : "Sea Scouting";
      case 'air': return isRTL ? "الكشافة الجوية" : "Air Scouting";
      case 'girls': return isRTL ? "المرشدات" : "Girl Guides";
      default: return d;
    }
  };

  const getCornerLabel = (c?: string) => {
    switch(c) {
      case 'standard': return isRTL ? "القسم العام" : "Standard Corner";
      case 'visual': return isRTL ? "ركن المكفوفين" : "Visual Corner";
      case 'hearing': return isRTL ? "ركن الصم" : "Hearing Corner";
      case 'mobility': return isRTL ? "ركن التحدي" : "Mobility Corner";
      default: return c;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Dynamic Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest mb-12 overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/store" className="hover:text-primary transition-colors">{isRTL ? "المستودع" : "Depot"}</Link>
        <ChevronRight size={12} className={isRTL ? "rotate-180" : ""} />
        <span className="text-secondary">{getDeptLabel(dept)}</span>
        <ChevronRight size={12} className={isRTL ? "rotate-180" : ""} />
        <span className="text-primary">{getCornerLabel(corner)}</span>
      </nav>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest mb-2">
            <ShieldCheck size={14} />
            {isRTL ? "منظومة الإمداد الاحترافية" : "Professional Supply System"}
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-foreground tracking-tighter leading-[0.9]" style={{ fontFamily: isRTL ? "Cairo" : "Inter" }}>
            {getDeptLabel(dept)}
            <span className="block text-primary text-3xl md:text-4xl mt-2">{getCornerLabel(corner)}</span>
          </h1>
        </div>

        <div className="flex items-center gap-4 bg-white p-3 rounded-3xl border border-border/50 shadow-sm">
           <div className="bg-muted px-8 py-5 rounded-2xl flex flex-col items-center">
              <span className="text-[10px] font-black text-muted-foreground uppercase mb-1">{isRTL ? "الأدوات المتاحة" : "Available Tools"}</span>
              <span className="text-4xl font-black text-primary leading-none">{filteredProducts.length}</span>
           </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center space-y-6 bg-white rounded-[3rem] border-2 border-dashed border-border/60">
           <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto opacity-30">
              <AlertCircle size={48} />
           </div>
           <div>
             <h2 className="text-2xl font-black">{isRTL ? "المخزن فارغ حالياً" : "Depot Section Empty"}</h2>
             <p className="text-muted-foreground font-medium mt-2">{isRTL ? "جاري تجهيز المعدات لهذا الركن التخصصي" : "Acquiring specialized gear for this inclusion corner"}</p>
           </div>
           <Link to="/store" className="inline-block bg-primary text-white px-10 py-4 rounded-2xl font-black text-sm">
             {isRTL ? "العودة للمستودع الرئيسي" : "Back to Main Depot"}
           </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className={`bg-white rounded-[2.5rem] border border-border/60 hover:shadow-2xl hover:border-primary/30 transition-all duration-500 overflow-hidden flex flex-col group h-full ${product.stock === 0 ? 'opacity-75 grayscale-[0.5]' : ''}`}
            >
              <div className="aspect-[4/3] bg-muted/10 relative overflow-hidden flex items-center justify-center p-8">
                <img 
                  src={product.image} 
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl text-[10px] font-black text-primary shadow-sm border border-border/40 uppercase tracking-widest">
                    {product.category}
                  </div>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-black text-foreground leading-tight group-hover:text-primary transition-colors mb-4">
                  {product.name[lang] || product.name.en}
                </h3>
                
                <p className="text-muted-foreground font-medium text-sm line-clamp-2 mb-6 leading-relaxed">
                  {product.description[lang] || product.description.en}
                </p>

                {product.category === "Uniforms" && product.sizes && (
                  <div className="mb-6 space-y-3">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider block">
                      {isRTL ? "اختر المقاس" : "Select Size"}
                    </span>
                    <Select 
                      onValueChange={(val) => setSelectedSizes(prev => ({ ...prev, [product.id]: val }))}
                      disabled={product.stock === 0}
                    >
                      <SelectTrigger className="w-full h-12 rounded-2xl border-2 border-border/40 font-bold focus:ring-primary">
                        <SelectValue placeholder={isRTL ? "المقاس" : "Size"} />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-none shadow-2xl">
                        {product.sizes.map((s) => (
                          <SelectItem key={s} value={s} className="font-bold py-3 hover:bg-muted cursor-pointer transition-colors">
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="mt-auto pt-6 border-t border-border/50">
                    <div className="flex flex-col gap-1 mb-6">
                      {[targetCurrency].map(code => (
                        <div key={code} className="flex items-center justify-between">
                          <span className={`font-black ${code === (geoData.isInternational ? 'USD' : 'EGP') ? 'text-2xl text-primary' : 'text-sm text-muted-foreground'}`}>
                            {formatCurrency(product.price[code as keyof typeof product.price], code)}
                          </span>
                        </div>
                      ))}
                    </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className={`py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                        product.stock > 0 
                        ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/20 scale-100 hover:scale-[1.02]" 
                        : "bg-muted text-muted-foreground cursor-not-allowed shadow-none"
                      }`}
                    >
                      <ShoppingCart size={18} />
                      {product.stock > 0 ? t("store.addToCart") : (isRTL ? "نفذ" : "Sold Out")}
                    </button>
                    <a 
                      href={`https://wa.me/${settings.whatsapp.number.replace("+", "")}?text=Hello%20Scouting%20World,%20I%20am%20interested%20in%20${encodeURIComponent(product.name[lang]||product.name.en)}.%20Please%20provide%20more%20details.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border-2 border-primary/10 text-primary py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-primary/5 transition-all"
                    >
                      <MessageCircle size={18} />
                      {isRTL ? "استفسار" : "Inquiry"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductPortal;
