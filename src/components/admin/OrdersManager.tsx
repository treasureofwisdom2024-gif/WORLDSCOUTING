import { useState, useEffect } from "react";
import { supabase } from '../../integrations/supabase/client';
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";

interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  items: any[];
  total: number;
  status: string;
  payment_method: string;
  created_at: string;
}

const OrdersManager = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    const channel = supabase
      .channel("orders-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, () => fetchOrders())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const fetchOrders = async () => {
    const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(50);
    if (data) setOrders(data as unknown as Order[]);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
  };

  const statusIcon = (s: string) => {
    if (s === "completed") return <CheckCircle size={14} className="text-green-500" />;
    if (s === "cancelled") return <XCircle size={14} className="text-red-500" />;
    return <Clock size={14} className="text-yellow-500" />;
  };

  if (loading) return <div className="text-center py-8 text-gray-400">جاري التحميل...</div>;

  return (
    <div className="space-y-3">
      {orders.length === 0 ? (
        <div className="text-center py-8">
          <Package size={32} className="mx-auto text-gray-300 mb-2" />
          <p className="text-gray-400">لا توجد طلبات</p>
        </div>
      ) : orders.map((order) => (
        <div key={order.id} className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {statusIcon(order.status)}
              <span className="font-bold text-sm">{order.customer_name}</span>
              <span className="text-xs text-gray-400">{order.customer_phone}</span>
            </div>
            <span className="font-bold text-[#622599]">{order.total} EGP</span>
          </div>
          <div className="text-xs text-gray-400 mb-2">
            {new Date(order.created_at).toLocaleDateString("ar-EG")} • {order.payment_method}
          </div>
          <div className="flex gap-2">
            <select
              value={order.status}
              onChange={(e) => updateStatus(order.id, e.target.value)}
              className="px-2 py-1 border rounded text-xs"
            >
              <option value="pending">قيد الانتظار</option>
              <option value="confirmed">مؤكد</option>
              <option value="completed">مكتمل</option>
              <option value="cancelled">ملغي</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrdersManager;
