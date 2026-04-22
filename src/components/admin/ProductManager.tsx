import { useState, useEffect } from "react";
import { supabase } from '../../integrations/supabase/client';
import { Plus, Edit2, Trash2, Save, X, Package } from "lucide-react";
import { Input } from '../../components/ui/input';
import { useToast } from '../../hooks/use-toast';

const departments = ["ركن المكفوفين", "ركن أبطال الإشارة", "ركن التحدي الحركي", "القسم العام"];

interface Product {
  id: string;
  name: string;
  name_ar: string | null;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string;
  department: string;
  stock: number;
  is_active: boolean;
}

const ProductManager = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<Product>>({});
  const [showAdd, setShowAdd] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", name_ar: "", price: 0, category: "كتب", department: "القسم العام", stock: 10, image_url: "" });
  const { toast } = useToast();

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    if (data) setProducts(data as unknown as Product[]);
    setLoading(false);
  };

  const addProduct = async () => {
    if (!newProduct.name) return;
    const { error } = await supabase.from("products").insert({
      name: newProduct.name,
      name_ar: newProduct.name_ar || null,
      price: newProduct.price,
      category: newProduct.category,
      department: newProduct.department,
      stock: newProduct.stock,
      image_url: newProduct.image_url || null,
    });
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "تم إضافة المنتج" });
      setShowAdd(false);
      setNewProduct({ name: "", name_ar: "", price: 0, category: "كتب", department: "القسم العام", stock: 10, image_url: "" });
      fetchProducts();
    }
  };

  const saveEdit = async () => {
    if (!editingId) return;
    const { error } = await supabase.from("products").update(editData).eq("id", editingId);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "تم التحديث" });
      setEditingId(null);
      fetchProducts();
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("هل أنت متأكد؟")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "تم الحذف" });
      fetchProducts();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{products.length} منتج</span>
        <button onClick={() => setShowAdd(!showAdd)} className="flex items-center gap-2 px-4 py-2 bg-[#622599] text-white rounded-xl text-sm font-bold hover:bg-[#4a1b75]">
          <Plus size={14} /> إضافة منتج
        </button>
      </div>

      {showAdd && (
        <div className="bg-[#622599]/5 rounded-xl p-4 space-y-3 border border-[#622599]/20">
          <div className="grid grid-cols-2 gap-3">
            <Input placeholder="اسم المنتج (EN)" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
            <Input placeholder="اسم المنتج (AR)" value={newProduct.name_ar} onChange={(e) => setNewProduct({ ...newProduct, name_ar: e.target.value })} />
            <Input type="number" placeholder="السعر" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })} />
            <Input type="number" placeholder="المخزون" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: Number(e.target.value) })} />
            <Input placeholder="رابط الصورة" value={newProduct.image_url} onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })} />
            <select
              value={newProduct.department}
              onChange={(e) => setNewProduct({ ...newProduct, department: e.target.value })}
              className="px-3 py-2 border border-gray-200 rounded-md text-sm"
            >
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <button onClick={addProduct} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-bold">حفظ</button>
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 bg-gray-200 text-gray-600 rounded-lg text-sm">إلغاء</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {loading ? (
          <div className="text-center py-8 text-gray-400">جاري التحميل...</div>
        ) : products.length === 0 ? (
          <div className="text-center py-8">
            <Package size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="text-gray-400">لا توجد منتجات</p>
          </div>
        ) : products.map((p) => (
          <div key={p.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
            {p.image_url ? (
              <img src={p.image_url} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center"><Package size={16} className="text-gray-300" /></div>
            )}
            {editingId === p.id ? (
              <div className="flex-1 grid grid-cols-3 gap-2">
                <Input value={editData.name_ar || ""} onChange={(e) => setEditData({ ...editData, name_ar: e.target.value })} placeholder="الاسم" />
                <Input type="number" value={editData.price || 0} onChange={(e) => setEditData({ ...editData, price: Number(e.target.value) })} />
                <Input type="number" value={editData.stock || 0} onChange={(e) => setEditData({ ...editData, stock: Number(e.target.value) })} />
                <div className="col-span-3 flex gap-2">
                  <button onClick={saveEdit} className="p-1.5 text-green-600 hover:bg-green-50 rounded"><Save size={14} /></button>
                  <button onClick={() => setEditingId(null)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><X size={14} /></button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1">
                  <p className="font-bold text-sm">{p.name_ar || p.name}</p>
                  <p className="text-xs text-gray-400">{p.department} • {p.stock} في المخزون</p>
                </div>
                <span className="font-bold text-[#622599]">{p.price} EGP</span>
                <div className="flex gap-1">
                  <button onClick={() => { setEditingId(p.id); setEditData({ name_ar: p.name_ar, price: p.price, stock: p.stock }); }} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={14} /></button>
                  <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductManager;
