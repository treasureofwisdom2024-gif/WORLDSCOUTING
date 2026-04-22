import { useState } from "react";
import { Link2, Package, ShoppingCart, LogOut, Shield } from "lucide-react";
import LinkManager from '../components/admin/LinkManager';
import ProductManager from '../components/admin/ProductManager';
import OrdersManager from '../components/admin/OrdersManager';
import SubscriptionManager from '../components/admin/SubscriptionManager';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useSignLanguage } from '../hooks/useSignLanguage';

const tabs = [
  { id: "links", label: "مدير الروابط", icon: Link2 },
  { id: "products", label: "مدير المنتجات", icon: Package },
  { id: "orders", label: "الطلبات", icon: ShoppingCart },
  { id: "subscriptions", label: "الاشتراكات", icon: Shield },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("links");
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { getSignProps } = useSignLanguage();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-cairo" dir="rtl">
      
      <div className="pt-32 pb-12 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-10 bg-white/80 backdrop-blur-xl p-8 rounded-[3rem] border border-white/50 shadow-xl"
        >
          <div>
            <h1 className="text-3xl font-black text-slate-900" {...getSignProps("scouting")}>لوحة التحكم <span className="text-primary italic">الإدارية</span></h1>
            <p className="text-slate-400 font-bold">{user?.email}</p>
          </div>
          <button onClick={handleSignOut} className="flex items-center gap-2 px-6 py-3 text-sm font-black text-white bg-red-500 hover:bg-red-600 rounded-2xl shadow-lg shadow-red-500/20 transition-all">
            <LogOut size={16} /> تسجيل الخروج
          </button>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-4 mb-10 overflow-x-auto no-scrollbar pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-8 py-5 rounded-[1.5rem] text-sm font-black whitespace-nowrap transition-all border-2 ${
                activeTab === tab.id
                  ? "bg-slate-900 border-slate-900 text-white shadow-2xl scale-105"
                  : "bg-white text-slate-500 border-white hover:border-primary/30 hover:bg-slate-50"
              }`}
              {...getSignProps("scouting")}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "links" && <LinkManager />}
        {activeTab === "products" && <ProductManager />}
        {activeTab === "orders" && <OrdersManager />}
        {activeTab === "subscriptions" && <SubscriptionManager />}
      </div>
    </div>
  );
};

export default AdminDashboard;
