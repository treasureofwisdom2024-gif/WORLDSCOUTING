import { X, Minus, Plus, ShoppingBag, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { useCart } from '../contexts/CartContext';
import { useCurrency, CurrencyCode } from '../contexts/CurrencyContext';
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import settings from '../data/settings.json';

const CartSidebar = () => {
  const { 
    state: { items, isOpen },
    closeCart,
    removeItem, 
    updateQuantity, 
    subtotal: total,
    totalItems: itemCount
  } = useCart();
  const setIsOpen = (v: boolean) => { if (!v) closeCart(); };
  const { protectPrice, getShippingFee, geoData } = useCurrency();
  const currency = geoData.currency;
  const shippingFee = getShippingFee().amount;
  const isInternational = geoData.isInternational;
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const isRTL = lang === "ar";

  const formatCurrency = (amount: number, code: CurrencyCode) => {
    const symbols: Record<CurrencyCode, string> = { EGP: "ج.م", USD: "$", EUR: "€" };
    return isRTL ? `${amount} ${symbols[code]}` : `${symbols[code]}${amount}`;
  };

  const handleWhatsAppCheckout = () => {
    const divider = "──────────";
    const itemList = items.map((i: any) => 
      `- ${i.title} ${i.size ? `(${i.size})` : ""} (×${i.quantity}) → ${formatCurrency(protectPrice(i.prices).finalPrice * i.quantity, currency)}`
    ).join("\n");
    
    const finalMessage = encodeURIComponent(
      `🦁 *Scout World - New Order*\n${divider}\n${itemList}\n${divider}\n🚢 Shipping: ${formatCurrency(shippingFee, "USD")}\n💰 Total: ${formatCurrency(total, currency)}`
    );
    window.open(`https://wa.me/${settings.whatsapp.number.replace("+", "")}?text=${finalMessage}`, "_blank");
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-foreground/30 z-50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-xl text-primary">
              <ShoppingBag size={20} />
            </div>
            <h2 className="font-black text-xl tracking-tight">{isRTL ? "سلة المشتريات" : "Your Gear Bag"} ({itemCount})</h2>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-muted rounded-xl transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-24 flex flex-col items-center gap-6">
              <div className="w-24 h-24 bg-muted rounded-[2rem] flex items-center justify-center opacity-40">
                <ShoppingBag size={48} />
              </div>
              <div>
                <p className="font-black text-xl text-muted-foreground">{isRTL ? "السلة فارغة" : "Bag is Empty"}</p>
                <p className="text-muted-foreground text-sm mt-2">{isRTL ? "تصفح المتجر وأضف منتجات" : "Explore and add professional gear"}</p>
              </div>
            </div>
          ) : (
            items.map((item: any) => {
              const { finalPrice, finalCurrency } = protectPrice(item.prices);
              
              return (
                <div key={`${item.id}-${item.size}`} className="flex gap-4 bg-muted/30 border border-border/40 rounded-[2rem] p-4 group">
                  <div className="w-20 h-24 bg-white rounded-2xl overflow-hidden flex items-center justify-center p-2 shadow-sm">
                    {item.image ? (
                      <img src={item.image} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
                    ) : (
                      <ShoppingBag size={24} className="opacity-10" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                    <div>
                      <h4 className="font-black text-sm truncate uppercase tracking-tight">{item.title}</h4>
                      <div className="flex gap-2 mt-1">
                        {item.size && (
                          <span className="bg-primary/5 text-primary text-[8px] font-black px-2 py-0.5 rounded-md uppercase border border-primary/10">
                            {item.size}
                          </span>
                        )}
                        {item.isDigital && (
                          <span className="bg-emerald-50 text-emerald-600 text-[8px] font-black px-2 py-0.5 rounded-md uppercase border border-emerald-100">
                            Digital Asset
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-0.5 my-2">
                       {([currency]).map(code => (
                         <span key={code} className={`font-black text-[10px] ${code === finalCurrency ? "text-primary text-sm" : "text-muted-foreground opacity-60"}`}>
                           {formatCurrency(item.prices[code] * item.quantity, code)}
                         </span>
                       ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center bg-white rounded-xl border border-border/50 p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-muted transition-all"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-black w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-muted transition-all"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[10px] font-black text-destructive uppercase tracking-widest hover:underline"
                      >
                        {isRTL ? "حذف" : "Remove"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-6 bg-white space-y-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-muted-foreground font-bold uppercase tracking-widest">
                <span>{isRTL ? "مصاريف الشحن" : "Logistics/Shipping"}</span>
                <span className="flex items-center gap-1">
                  <Truck size={12} />
                  {shippingFee > 0 ? formatCurrency(shippingFee, "USD") : (isRTL ? "مجاني" : "FREE")}
                </span>
              </div>
              <div className="flex justify-between items-start pt-2 border-t border-dashed">
                <div className="flex flex-col">
                   <span className="font-black text-xl uppercase tracking-tighter">{isRTL ? "الإجمالي" : "Total Amount"}</span>
                   <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                      <ShieldCheck size={12} />
                      {isRTL ? "حماية الأسعار نشطة" : "Price Protection Active"}
                   </div>
                </div>
                <div className="flex flex-col items-end">
                   {([currency]).map(code => (
                     <span key={code} className={`font-black ${code === currency ? "text-2xl text-primary" : "text-xs text-muted-foreground opacity-60"}`}>
                       {formatCurrency(total * (code === "USD" ? 1 : 1), code)} {/* This is a simplification, in real usage we'd convert total if needed */}
                       {code === currency && <span className="text-[10px] ml-1 uppercase">{code}</span>}
                     </span>
                   ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2">
              <Link
                to="/checkout"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-2xl font-black text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20"
              >
                <ShieldCheck size={18} />
                {isRTL ? "إتمام الشراء الآمن" : "Secure Global Checkout"}
              </Link>
              <button
                onClick={handleWhatsAppCheckout}
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 rounded-2xl font-black text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-[#25D366]/20"
              >
                <MessageCircle size={18} />
                {isRTL ? "تأكيد الطلب WhatsApp" : "Confirm via WhatsApp"}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
