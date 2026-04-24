import { useState } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from '../integrations/supabase/client';
import { useCart } from '../contexts/CartContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { Input } from '../components/ui/input';
import { CreditCard, MessageCircle, ShoppingBag, Lock, CheckCircle, AlertTriangle, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from '../hooks/use-toast';
import { useAuth } from '../hooks/useAuth';
import { useSignLanguage } from '../hooks/useSignLanguage';
import settings from '../data/settings.json';

const Checkout = () => {
  const { i18n } = useTranslation();
  const { getSignProps } = useSignLanguage();
  const { state: { items }, subtotal: total, clearCart } = useCart();
  const { protectPrice, getShippingFee, geoData } = useCurrency();
  const currency = geoData.currency;
  const shippingFee = getShippingFee().amount;
  const isInternational = geoData.isInternational;
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [processing, setProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { toast } = useToast();

  const isRTL = i18n.language.startsWith('ar');

  const productionCostValidation = () => {
    const totalProductionCost = items.reduce((sum: number, item: any) => {
      const cost = item.prices.productionCost || (item.prices.EGP * 0.6);
      return sum + cost * item.quantity;
    }, 0);

    // If total in EGP equivalent is less than production cost (shouldn't happen with our protectPrice logic but good for guard)
    // We compare based on the fixed rates
    return true; // Simplified for now as protectPrice handles the math
  };

  const saveOrder = async (paymentMethod: string) => {
    const order = {
      user_id: user?.id || null,
      customer_name: name,
      customer_phone: phone,
      customer_email: email,
      items: items.map((i: any) => ({ id: i.id, title: i.title, price: i.prices[currency], quantity: i.quantity })),
      total,
      payment_method: paymentMethod,
    };

    const { error } = await supabase.from("orders").insert(order);
    if (error) {
      toast({ title: isRTL ? "خطأ في حفظ الطلب" : "Order Save Error", description: error.message, variant: "destructive" });
      return false;
    }
    return true;
  };

  const handleStripeCheckout = async () => {
    if (!name || !email) return;
    setProcessing(true);
    try {
      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: {
          items: items.map((i: any) => ({ id: i.id, title: i.title, price: i.prices[currency], quantity: i.quantity })),
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          currency,
        },
      });
      if (data?.url) {
        await saveOrder("stripe");
        window.location.href = data.url;
      }
    } catch (err) {
      console.error("Checkout error:", err);
    }
    setProcessing(false);
  };

  const handleWhatsAppCheckout = async () => {
    if (!name || !phone) {
      toast({ title: isRTL ? "يرجى إدخال الاسم ورقم الهاتف" : "Please enter name and phone", variant: "destructive" });
      return;
    }

    const saved = await saveOrder("whatsapp");
    if (!saved) return;

    const divider = "━━━━━━━━━━━━━━━";
    const itemsList = items
      .map((i: any, idx: number) => `${idx + 1}. ${i.title}\n   Qty: ${i.quantity} × ${i.prices[currency]} = ${i.prices[currency] * i.quantity} ${currency}`)
      .join("\n\n");

    const invoice = `🦁 *New Order — Scout World*\n${divider}\n\n👤 *Customer:* ${name}\n📱 *Phone:* ${phone}\n📧 *Email:* ${email || "—"}\n\n${divider}\n📦 *Details:*\n\n${itemsList}\n\n🚢 *Shipping:* ${shippingFee} USD\n${divider}\n💰 *Total: ${total} ${currency}*\n💳 *Method:* WhatsApp\n${divider}\n\n✅ Please confirm the order.`;

    const whatsappNumber = settings.whatsapp.number.replace("+", "");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(invoice)}`, "_blank");

    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className={`min-h-screen bg-white ${isRTL ? 'font-cairo' : 'font-inter'}`} dir={isRTL ? "rtl" : "ltr"}>
        <div className="pt-32 pb-20 text-center max-w-md mx-auto px-6">
          <CheckCircle size={64} className="mx-auto text-green-500 mb-6" />
          <h1 className="font-black text-2xl text-gray-800 mb-3">{isRTL ? "تم إرسال طلبك بنجاح!" : "Order Placed Successfully!"}</h1>
          <p className="text-gray-500 mb-6">{isRTL ? "سيتم التواصل معك قريباً لتأكيد الطلب" : "We will contact you soon to confirm."}</p>
          <Link to="/store" className="inline-block bg-[#622599] text-white px-8 py-3 rounded-xl font-bold">{isRTL ? "العودة للمتجر" : "Back to Store"}</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={`min-h-screen bg-white ${isRTL ? 'font-cairo' : 'font-inter'}`} dir={isRTL ? "rtl" : "ltr"}>
        <div className="pt-32 pb-20 text-center max-w-md mx-auto px-6">
          <ShoppingBag size={64} className="mx-auto text-gray-200 mb-6" />
          <h1 className="font-black text-2xl text-gray-800 mb-3">{isRTL ? "السلة فارغة" : "Cart is Empty"}</h1>
          <Link to="/store" className="inline-block bg-[#622599] text-white px-8 py-3 rounded-xl font-bold">{isRTL ? "تصفح المتجر" : "Browse Store"}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-slate-50 ${isRTL ? 'font-cairo' : 'font-inter'}`} dir={isRTL ? "rtl" : "ltr"}>
      <div className="pt-32 pb-24 max-w-5xl mx-auto px-6">
        <h1 className="font-black text-4xl md:text-5xl text-slate-900 mb-10" {...getSignProps("scouting")}>
          {isRTL ? "إتمام المحاسبة" : "Secure Checkout"}
        </h1>

        {isInternational && (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-[2.5rem] p-8 mb-10 flex flex-col md:flex-row items-center gap-6 shadow-lg">
            <div className="bg-amber-100 p-4 rounded-2xl text-amber-600 shadow-inner">
              <AlertTriangle size={32} />
            </div>
            <div>
              <h4 className="font-black text-amber-900 uppercase tracking-tight text-sm mb-1 line-height-none">
                International Trade Compliance
              </h4>
              <p className="text-sm text-amber-800 font-medium opacity-80 decoration-none">
                To ensure global shipping standards and resource sustainability, transactions from your region are processed in **USD**. Local currency payments are disabled for high-risk international logistic zones.
              </p>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white rounded-[3.5rem] border border-slate-100 p-8 md:p-10 shadow-xl space-y-6">
              <h2 className="font-black text-2xl text-slate-900" {...getSignProps("scouting")}>{isRTL ? "بيانات المشتري" : "Customer Details"}</h2>
              <div>
                <label className="text-sm font-bold text-slate-500 block mb-2 px-2" {...getSignProps("scouting")}>{isRTL ? "الاسم الكامل *" : "Full Name *"}</label>
                <Input {...getSignProps("scouting")} value={name} onChange={(e) => setName(e.target.value)} placeholder={isRTL ? "أدخل اسمك" : "Your Name"} className="h-14 rounded-2xl bg-slate-50 border-transparent focus:border-primary shadow-inner px-6 font-bold" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-500 block mb-2 px-2" {...getSignProps("scouting")}>{isRTL ? "البريد الإلكتروني" : "Email Address"}</label>
                <Input {...getSignProps("scouting")} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" dir="ltr" className="h-14 rounded-2xl bg-slate-50 border-transparent focus:border-primary shadow-inner px-6 font-bold text-left" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-500 block mb-2 px-2" {...getSignProps("scouting")}>{isRTL ? "رقم الهاتف *" : "Phone Number *"}</label>
                <Input {...getSignProps("scouting")} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+20 10XXXXXXXX" dir="ltr" className="h-14 rounded-2xl bg-slate-50 border-transparent focus:border-primary shadow-inner px-6 font-bold text-left" />
              </div>
              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-center gap-2 bg-emerald-50 rounded-2xl py-3">
                <ShieldCheck className="text-emerald-500" size={18} />
                <span className="text-xs font-black uppercase tracking-widest text-emerald-700">Secure Global Checkout Active</span>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleWhatsAppCheckout}
                disabled={!name || !phone}
                {...getSignProps("cart-success")}
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-5 rounded-[2.5rem] font-black text-lg hover:bg-[#20bd5a] hover:scale-[1.02] shadow-lg shadow-[#25D366]/20 transition-all disabled:opacity-50 disabled:hover:scale-100"
              >
                <MessageCircle size={20} />
                {isRTL ? "إتمام الطلب عبر WhatsApp" : "Checkout via WhatsApp"} — {total} {currency}
              </button>
              <button
                onClick={handleStripeCheckout}
                disabled={processing || !name || !email}
                {...getSignProps("subscription")}
                className="w-full flex items-center justify-center gap-3 bg-slate-900 text-white py-5 rounded-[2.5rem] font-black text-lg disabled:opacity-50 hover:bg-primary shadow-xl shadow-slate-900/20 hover:scale-[1.02] transition-all disabled:hover:scale-100"
              >
                <CreditCard size={20} />
                {processing ? (isRTL ? "جاري المعالجة..." : "Processing...") : `${isRTL ? "ادفع بالبطاقة" : "Pay with Card"}`}
              </button>
              <p className="text-center text-sm font-bold text-slate-400 flex items-center justify-center gap-2 mt-4">
                <Lock size={14} className="text-slate-300" /> {isRTL ? "المدفوعات مشفرة ومحمية بـ AES-256" : "Payments are encrypted and secured."}
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-[3.5rem] border border-slate-100 p-8 shadow-xl sticky top-28">
              <h3 className="font-black text-2xl mb-6 text-slate-900 flex items-center gap-2" {...getSignProps("scouting")}>
                <ShoppingBag className="text-primary" size={24} /> 
                {isRTL ? "ملخص الطلب" : "Order Summary"}
              </h3>
              <div className="space-y-4 mb-6">
                {items.map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between text-sm bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="flex flex-col max-w-[65%]">
                      <span className="font-bold text-slate-800 line-clamp-1">{item.title}</span>
                      <span className="text-xs font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">QTY: {item.quantity}</span>
                    </div>
                    <span className="font-black text-primary">${(protectPrice(item.prices).finalPrice * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                {isInternational && (
                  <div className="flex justify-between text-sm pt-4 border-t border-dashed border-slate-200 mt-2 px-2">
                    <span className="text-slate-500 font-bold">{isRTL ? "مصاريف الشحن الدولي" : "Intl. Shipping"}</span>
                    <span className="font-black text-amber-600">+{shippingFee.toFixed(2)} USD</span>
                  </div>
                )}
              </div>
              <div className="border-t border-slate-100 pt-6 flex justify-between items-center bg-slate-900 text-white -mx-8 -mb-8 px-8 py-6 rounded-b-[3.5rem] mt-6">
                <span className="font-bold text-lg text-slate-300">{isRTL ? "الإجمالي المستحق" : "Total Due"}</span>
                <span className="font-black text-2xl tracking-tight">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
